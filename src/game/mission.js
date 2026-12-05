// ============================================================================
//  Mission — one asteroid: intro, digging, loot, combo, events, core, ending.
// ============================================================================
import * as THREE from 'three';
import { generateAsteroid, buildDome, pickType } from '../world/asteroidGen.js';
import { ISO, ZF } from '../world/terrain.js';
import { EmbeddedOres, Pickups } from './loot.js';
import { WorldObjects, Critters, Bombs, Helpers } from './entities.js';
import { EventDirector } from './events.js';
import * as DATA from '../data.js';
import { MATS, ORES, ORE, ORE_TABLE, LINES, BARKS, ARTIFACTS, ARTIFACT_SETS, RARITY, AST_TYPES } from '../data.js';
import { RNG } from '../core/noise.js';
import { rand, pick, clamp, lerp, easeInCubic, easeOutCubic, smoothstep, fmtMoney } from '../core/util.js';
import { shared } from '../render/materials.js';

const COMBO_T = [0, 10, 25, 50, 100, 200];
const COMBO_M = [1, 1.5, 2, 3, 4, 5];
const COIN = Pickups.COIN;
const tmpC = new THREE.Color();

function rayCircle(ox, oy, dx, dy, r) {
  // ray vs circle at origin; returns t or Infinity
  const b = ox * dx + oy * dy, c = ox * ox + oy * oy - r * r;
  const disc = b * b - c;
  if (disc < 0) return Infinity;
  const t = -b - Math.sqrt(disc);
  return t >= 0 ? t : (c < 0 ? 0 : Infinity);
}

export class Mission {
  constructor(app, level, seed) {
    this.app = app;
    this.level = level;
    this.data = DATA;
    this.audio = app.audio; this.fx = app.fx; this.sky = app.sky; this.pickups = app.pickups; this.player = app.player;
    this.d = app.progress.derived();
    const rngT = new RNG(seed ^ 0x9e3779b9);
    const type = pickType(level, rngT);
    this.gen = generateAsteroid({ level, type, seed, luck: this.d.luck, owned: app.progress.ownedSet(), scannerLvl: this.d.scanner });
    this.terrain = this.gen.terrain;
    this.coreR = this.gen.coreR;
    this.type = type;
    this.isBoss = type === 'boss';
    this.root = new THREE.Group();
    app.scene.add(this.root);
    this.terrain.finalizeGeneration(app.mats.terrain, app.mats.back);
    this.root.add(this.terrain.group);
    this.dome = buildDome(this.gen, app.mats.dome);
    this.root.add(this.dome);
    this.embedded = new EmbeddedOres(this.root, this.terrain);
    app.fx.terrain = this.terrain;
    // core (persistent model)
    this.core = app.core;
    this.core.group.position.set(0, 0, 0);
    this.core.group.visible = true;
    this.core.group.scale.setScalar(this.coreR / 1.1);
    this.root.add(this.core.group);
    this.coreMax = Math.round(60 * Math.pow(level, 1.25) * (this.isBoss ? 2 : 1));
    this.coreHP = this.coreMax;
    this.coreSeen = false;
    // economy
    this.levelMult = 1 + 0.14 * (level - 1);
    this.coinValue = Math.max(1, Math.round(2 * this.levelMult));
    this.COIN = COIN;
    this.typeMult = type === 'golden' ? 2 : 1;
    this.magnetRange = this.d.magnet;
    this.bombRadius = this.d.bombRadius;
    this.bombPowerLvl = app.progress.upLevel('bombPower');
    this.luck = this.d.luck;
    this.bombsLeft = this.d.bombs;
    // state
    this.timeTotal = this.gen.params.time + this.d.timeBonus;
    this.timeLeft = this.timeTotal;
    this.time = 0;
    this.state = 'intro'; this.stateT = 0;
    this.earned = 0;
    this.combo = 0; this.comboT = 0; this.comboMoney = 0; this.bestCombo = 0;
    this.frenzy = false;
    this.stats = { ores: 0, blocks: 0, artifacts: [], chests: 0, critters: 0, bombs: 0, events: 0, coreDamage: 0, oreValue: 0 };
    this.flags = {};
    this.revived = false;
    this.rocket = 0;
    this.idleT = 0;
    this.pendingMoney = 0; this.pendingT = 0;
    this.barkT = 0; this.blockedT = 0; this.coreFxT = 0;
    this.swingP = 0; this.swingActive = false;
    this.hitstop = 0;
    this._dig = { broken: [] };
    this._hit = { x: 0, y: 0, t: 0 };
    this.aim = new THREE.Vector2();
    this.digPoint = new THREE.Vector2(9999, 9999);
    this.beamOn = false;
    // entities
    this.objects = new WorldObjects(this);
    this.critters = new Critters(this);
    this.bombs = new Bombs(this);
    // player setup
    const P = this.player;
    P.speed = this.d.speed; P.thrust = this.d.thrust; P.fuelMax = this.d.fuel; P.fuel = P.fuelMax;
    P.setTool(this.d.tool.key);
    P.control = false; P.alive = true; P.stun = 0; P.vel.set(0, 0);
    P.root.visible = false;
    this.root.add(P.root);
    this.helpers = new Helpers(this, this.d.sats, this.d.satPower, this.d.drone);
    this.events = new EventDirector(this);
    // spawn point on the surface (top)
    const a0 = Math.PI / 2 + rand(-0.25, 0.25);
    const dir = new THREE.Vector2(Math.cos(a0), Math.sin(a0));
    const start = dir.clone().multiplyScalar(this.gen.R * 1.4 + 6);
    if (this.terrain.raycast(start.x, start.y, -dir.x, -dir.y, this.gen.R * 2, this._hit)) this.spawn = new THREE.Vector2(this._hit.x, this._hit.y);
    else this.spawn = dir.clone().multiplyScalar(this.gen.R);
    this.spawnDir = dir;
    P.pos.copy(this.spawn).addScaledVector(dir, 0.6);
    // pod
    this.pod = app.pod;
    this.pod.group.visible = true;
    this.root.add(this.pod.group);
    this.podPos = this.spawn.clone().addScaledVector(dir, 22);
    // tool beam visuals
    this.beam = app.toolBeam;
    this.root.add(this.beam.group);
    this.beam.group.visible = false;
    // camera start: wide shot
    const rig = app.rig;
    rig.tPos.set(0, 0); rig.tDist = this.gen.R * 3.1 + 10; rig.tRoll = a0 - Math.PI / 2;
    rig.snap();
    rig.tPos.copy(this.spawn);
    this.sky.setApproach(0);
    // track ore count for scanner / stats
    this.totalOre = 0;
    for (let k = 0; k < this.terrain.ore.length; k++) if (this.terrain.ore[k]) this.totalOre++;
  }

  // ------------------------------------------------------------- helpers ----
  get timeFrac() { return 1 - this.timeLeft / this.timeTotal; }
  get comboMult() { let m = 1; for (let i = 0; i < COMBO_T.length; i++) if (this.combo >= COMBO_T[i]) m = COMBO_M[i]; return m; }
  get comboTier() { let t = 0; for (let i = 0; i < COMBO_T.length; i++) if (this.combo >= COMBO_T[i]) t = i; return t; }
  get digMult() { return this.d.digMult * (this.events.flare ? 2 : 1) * (this.frenzy ? 1.6 : 1); }
  oreValue(t) { return Math.max(1, Math.round(ORES[t].value * this.levelMult * this.d.oreMult * this.typeMult)); }

  shake(v) { this.app.rig.addTrauma(v * this.app.progress.s.settings.shake); }
  floatText(x, y, text, cls = '', life = 1.1, scale = 1) { this.app.ft.spawn(x, y, text, cls, life, scale); }
  bubble(x, y, text, cls = '') { const r = Math.hypot(x, y) || 1; this.app.ft.spawn(x + x / r * 2.4, y + y / r * 2.4, text, 'bubble ' + cls, 2.4, 1); }
  bark(text, force = false) {
    if (!force && this.barkT > 0) return;
    this.barkT = 1.6;
    const P = this.player;
    this.app.ft.spawn(P.pos.x + P.up.x * 1.3, P.pos.y + P.up.y * 1.3, text, 'bark', 1.5, 1);
    P.jelly.say(0.5);
    this.audio.voice('gus');
  }
  say(key, opts = {}) {
    if (opts.chance !== undefined && Math.random() > opts.chance) return;
    if (opts.once) { if (this.flags['say_' + key]) return; this.flags['say_' + key] = true; }
    const pool = LINES[key]; if (!pool) return;
    const line = pick(pool);
    const tool = this.d.tool.name;
    this.app.dialogue.say(line[0], line[1].replace('{name}', this.gen.name).replace('{tool}', tool).replace('{item}', opts.item || 'shiny thing'), { priority: opts.priority || 0 });
  }
  banner(title, sub, color) { this.app.hud.banner(title, sub, color); }

  // ------------------------------------------------------------- money -----
  addMoney(v, x, y, color = null, show = true) {
    v = Math.round(v * this.comboMult * this.d.incomeMult);
    this.earned += v;
    this.pendingMoney += v;
    if (show && v >= 40 * this.levelMult) { this.floatText(x, y, '+' + fmtMoney(v), 'money big', 1.2, 1.15); this.pendingMoney -= v; }
    this.app.hud.pulseMoney();
    return v;
  }
  bumpCombo(n = 1) {
    const before = this.comboTier;
    this.combo += n; this.comboT = 2.6;
    if (this.combo > this.bestCombo) this.bestCombo = this.combo;
    const after = this.comboTier;
    if (after > before) {
      const P = this.player;
      const mult = COMBO_M[after];
      this.floatText(P.pos.x + P.up.x * 1.6, P.pos.y + P.up.y * 1.6, `COMBO x${mult}!`, 'combo t' + after, 1.4, 1.3);
      this.audio.pickup(after * 6, true);
      if (after >= 4 && !this.frenzy) {
        this.frenzy = true;
        this.banner('🔥 FRENZY MODE! 🔥', 'Dig speed x1.6 — keep it going!', '#ff5ad8');
        this.bark(pick(BARKS.frenzy), true);
        this.say('frenzy', { chance: 0.5 });
        this.audio.fanfareWin();
        this.shake(0.3);
      }
    }
  }

  // ---------------------------------------------------- digging results ----
  onBroken(broken, ctx) {
    if (!broken.length) return;
    const T = this.terrain, N = T.N;
    let fxN = 0;
    for (const k of broken) {
      const t = T.ore[k];
      const x = T.sx(k % N), y = T.sy((k / N) | 0);
      this.stats.blocks++;
      if (t) {
        this.embedded.remove(k);
        T.ore[k] = 0;
        const v = this.oreValue(t);
        const nx = ctx.nx ?? x, ny = ctx.ny ?? y; const l = Math.hypot(nx, ny) || 1;
        this.pickups.spawn(t, x, y, nx / l * rand(2, 5) + rand(-2, 2), ny / l * rand(2, 5) + rand(-2, 2), v, { auto: ctx.auto, delay: ctx.auto ? 0.15 : 0.25 });
        if (ORES[t].value >= 90) { this.fx.glow(x, y, 0.8, 1.6, tmpC.set(ORES[t].color), 0.4, 2.5); this.fx.flashLight(x, y, tmpC.set(ORES[t].color), 14, 0.3, 5); }
        for (let i = 0; i < 5; i++) this.fx.spark(x, y, 0.8, rand(-5, 5), rand(-5, 5), tmpC.set(ORES[t].color), 0.5, 0.08, 4);
        if (!this.flags.firstOre) { this.flags.firstOre = true; this.say('firstOre', { priority: 1 }); }
      } else if (Math.random() < 0.055 + this.luck * 0.01) {
        this.pickups.spawn(COIN, x, y, rand(-3, 3), rand(-3, 3), this.coinValue, { auto: ctx.auto, delay: 0.2 });
      }
      if (fxN < 4 && !ctx.quiet) {
        fxN++;
        const m = T.mat[k] || 1;
        this.fx.puff(x, y, 0.8, rand(-1, 1), rand(-1, 1), rand(0.5, 0.9), tmpC.set(MATS[m].color).multiplyScalar(1.2), 1.2, 0.35);
      }
    }
    if (!ctx.auto) {
      this.blocksSinceCombo = (this.blocksSinceCombo || 0) + broken.length;
      this.comboT = Math.max(this.comboT, 1.2);
      if (this.combo > 0) this.comboT = 2.6;
      while (this.blocksSinceCombo >= 5) { this.blocksSinceCombo -= 5; this.bumpCombo(1); }
    }
  }

  collectPickup(p) {
    const P = this.player;
    if (p.type === COIN) { this.audio.coin(); }
    else { this.audio.pickup(this.combo, ORES[p.type].value >= 90); this.stats.ores++; this.stats.oreValue += p.value; }
    const got = this.addMoney(p.value, P.pos.x, P.pos.y + 1, null, ORES[p.type] && ORES[p.type].value >= 90);
    this.bumpCombo(1);
    P.jelly.impulse(rand(-0.3, 0.3), -0.4);
    this.fx.glow(P.pos.x, P.pos.y, 0.6, 0.7, p.type === COIN ? tmpC.setRGB(1, 0.8, 0.3) : tmpC.set(ORES[p.type].color), 0.2, 2);
    if (ORES[p.type] && ORES[p.type].value >= 150 && Math.random() < 0.5) this.bark(pick(BARKS.bigOre));
    else if (Math.random() < 0.025) this.bark(pick(BARKS.ore));
    void got;
  }

  nearestOre(x, y, range) {
    const T = this.terrain, N = T.N;
    const ci = Math.round(T.toI(x)), cj = Math.round(T.toJ(y)), rr = Math.ceil(range / 0.5);
    let best = -1, bd = range * range;
    for (let j = Math.max(1, cj - rr); j <= Math.min(N - 2, cj + rr); j++) for (let i = Math.max(1, ci - rr); i <= Math.min(N - 2, ci + rr); i++) {
      const k = j * N + i;
      if (!T.ore[k] || T.D[k] < ISO || this.embedded.inst[k] < 0) continue;
      const dx = T.sx(i) - x, dy = T.sy(j) - y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    }
    return best;
  }

  helperDig(x, y, radius, power, tier, src) {
    const out = this._dig; out.broken.length = 0;
    this.terrain.dig(x, y, radius, power, tier, out, { tierFloor: 0.3 });
    if (out.touched) {
      const col = src === 'sat' ? tmpC.setRGB(1, 0.3, 0.35) : tmpC.setRGB(0.3, 0.9, 1);
      for (let i = 0; i < 6; i++) this.fx.spark(x, y, 0.9, rand(-5, 5), rand(-5, 5), col, 0.35, 0.08, 6);
      this.fx.glow(x, y, 0.9, 1.0, col, 0.15, 2.5);
      if (out.mat) this.fx.debrisBurst(x, y, x, y, 3, tmpC.set(MATS[out.mat].color), 4, 0.7);
    }
    this.onBroken(out.broken, { auto: true, x, y, nx: x, ny: y, quiet: true });
    this.objects.onToolHit(x, y, radius);
  }

  // ------------------------------------------------------------- core ------
  damageCore(amount, x, y) {
    if (this.coreHP <= 0 || this.state !== 'play') return;
    amount = Math.min(amount, this.coreHP);
    this.coreHP -= amount;
    this.stats.coreDamage += amount;
    this.core.uniforms.uFlash.value = Math.min(1, 0.45 + amount * 0.04);
    this.core.uniforms.uDamage.value = 1 - this.coreHP / this.coreMax;
    this.events.bossHurt();
    if (this.coreFxT <= 0) {
      this.coreFxT = 0.09;
      this.audio.coreHit();
      const l = Math.hypot(x, y) || 1;
      for (let i = 0; i < 10; i++) this.fx.spark(x, y, 0.6, x / l * rand(2, 8) + rand(-4, 4), y / l * rand(2, 8) + rand(-4, 4), tmpC.setRGB(0.4, 1, 1), 0.5, 0.1, 3);
      this.fx.glow(x, y, 0.8, 1.1, tmpC.setRGB(0.3, 0.9, 1.1), 0.16, 1.4);
      this.shake(0.12);
      this.floatText(x, y, '-' + Math.max(1, Math.round(amount)), 'coredmg', 0.7, 0.8);
      if (Math.random() < 0.15) this.bark(pick(BARKS.core));
    }
    if (!this.flags.coreHalf && this.coreHP < this.coreMax * 0.5) { this.flags.coreHalf = true; this.say('coreHalf', { priority: 1 }); }
    if (this.coreHP <= 0) this.win();
  }

  // ------------------------------------------------------------ explosions --
  explode(x, y, radius, power, opts = {}) {
    const T = this.terrain;
    const out = this._dig; out.broken.length = 0;
    T.dig(x, y, radius, power, opts.tier ?? 99, out, { tierFloor: 0.45 });
    const color = opts.color || new THREE.Color(1, 0.55, 0.2);
    this.fx.explosion(x, y, radius * 0.75, color);
    const mc = out.mat ? tmpC.set(MATS[out.mat].color) : tmpC.setRGB(0.5, 0.45, 0.4);
    this.fx.debrisBurst(x, y, x, y, Math.round(10 + radius * 6), mc.clone(), 9, 1.3);
    this.audio.explosion(radius / 2.5);
    this.shake(0.35 + radius * 0.1);
    this.hitstop = Math.max(this.hitstop, 0.045);
    this.app.post.u.uFlash.value = Math.max(this.app.post.u.uFlash.value, 0.18);
    this.app.post.u.uFlashColor.value.setRGB(1, 0.8, 0.6);
    this.app.post.u.uChroma.value = Math.max(this.app.post.u.uChroma.value, 1.2);
    this.onBroken(out.broken, { x, y, nx: 0, ny: 0, auto: false });
    // core damage
    const dc = Math.hypot(x, y) - this.coreR;
    if (opts.coreDmg && dc < radius) this.damageCore(this.coreMax * opts.coreDmg * (1 - Math.max(0, dc) / radius * 0.5), x * 0.6, y * 0.6);
    // player knockback
    const P = this.player;
    const dx = P.pos.x - x, dy = P.pos.y - y, dp = Math.hypot(dx, dy);
    if (dp < radius * 1.7 && P.control) {
      const f = (1 - dp / (radius * 1.7)) * 14 + 4;
      P.applyImpulse(dx / (dp || 1) * f, dy / (dp || 1) * f, 0.3);
      if (dp < radius) { this.bark(pick(BARKS.hurt), true); P.jelly.land(6); }
    }
    // pickups get flung
    for (const p of this.pickups.list) { const ddx = p.x - x, ddy = p.y - y, d = Math.hypot(ddx, ddy); if (d < radius * 1.5) { p.vx += ddx / (d || 1) * 8; p.vy += ddy / (d || 1) * 8; } }
    this.critters.onExplosion(x, y, radius);
    this.objects.onExplosion(x, y, radius);
    if (opts.source === 'bomb') this.stats.bombs++;
  }

  meteorImpact(x, y, vel) {
    this.explode(x, y, 1.5, 2.2, { tier: 99, coreDmg: 0, source: 'meteor' });
    const tier = Math.min(7, this.gen.params.maxTier);
    const table = ORE_TABLE[tier];
    const r = Math.hypot(x, y) || 1;
    for (let i = 0; i < 2 + (Math.random() < 0.5 ? 1 : 0); i++) {
      const t = ORE[this.events.rng.weighted(table)];
      this.pickups.spawn(t, x + x / r * 0.6, y + y / r * 0.6, x / r * rand(3, 6) + rand(-3, 3), y / r * rand(3, 6) + rand(-3, 3), this.oreValue(t), { delay: 0.35 });
    }
    void vel;
  }

  openChest(it) {
    const tier = it.tier || 1;
    const up = it.pos.clone().normalize();
    this.audio.artifact(); this.audio.coin();
    this.fx.glow(it.pos.x, it.pos.y, 0.9, 3, tmpC.setRGB(1, 0.85, 0.4), 0.6, 3);
    this.fx.flashLight(it.pos.x, it.pos.y, tmpC.setRGB(1, 0.8, 0.4), 20, 0.6, 8);
    this.fx.shockwave(it.pos.x, it.pos.y, 3, 0xffd36b, 0.5);
    const nCoins = 6 + tier * 5, nOre = 2 + tier * 2;
    for (let i = 0; i < nCoins; i++) {
      const a = Math.atan2(up.y, up.x) + rand(-0.8, 0.8), s = rand(4, 9);
      this.pickups.spawn(COIN, it.pos.x + up.x * 0.4, it.pos.y + up.y * 0.4, Math.cos(a) * s, Math.sin(a) * s, this.coinValue * (2 + tier), { delay: 0.5 + i * 0.02 });
    }
    const table = ORE_TABLE[Math.min(7, this.gen.params.maxTier + tier - 1)];
    for (let i = 0; i < nOre; i++) {
      const t = ORE[this.events.rng.weighted(table)];
      const a = Math.atan2(up.y, up.x) + rand(-0.6, 0.6), s = rand(4, 8);
      this.pickups.spawn(t, it.pos.x + up.x * 0.4, it.pos.y + up.y * 0.4, Math.cos(a) * s, Math.sin(a) * s, this.oreValue(t), { delay: 0.6 });
    }
    this.floatText(it.pos.x + up.x, it.pos.y + up.y, ['', 'TREASURE CHEST!', 'GOLDEN CHEST!', 'LEGENDARY CHEST!'][tier], 'chest', 1.6, 1.25);
    this.stats.chests++;
    this.say('chest', { chance: 0.45 });
    this.shake(0.2);
  }

  collectArtifact(key, x, y) {
    const prog = this.app.progress;
    const value = Math.round(prog.artifactValue(key, this.level));
    const res = prog.addArtifact(key);
    this.earned += value;
    this.stats.artifacts.push(key);
    this.audio.artifact();
    this.audio.fanfareWin();
    this.fx.shockwave(x, y, 4, 0xffffff, 0.6);
    this.app.hud.artifactPopup(key, res.isNew, value);
    this.app.hud.pulseMoney();
    if (res.newSet) {
      const set = ARTIFACT_SETS.find((s) => s.key === res.newSet);
      setTimeout(() => this.banner('🏆 SET COMPLETE: ' + set.name.toUpperCase(), 'Permanent bonus: ' + set.bonus, set.color), 1800);
    }
    prog.save(true);
  }

  collectItem(it) {
    const P = this.player;
    const x = it.pos.x, y = it.pos.y;
    this.audio.buy();
    this.fx.shockwave(x, y, 2.2, 0xffffff, 0.4);
    switch (it.kind) {
      case 'fuel':
        P.fuel = P.fuelMax; this.rocket = 6;
        this.floatText(x, y + 0.6, 'ROCKET FUEL! ∞ JETPACK', 'item', 1.6, 1.1);
        break;
      case 'time':
        this.timeLeft += 10;
        this.floatText(x, y + 0.6, '+10 SECONDS!', 'time', 1.6, 1.25);
        this.app.hud.flashTimer();
        break;
      case 'bombs':
        this.bombsLeft += 3;
        this.floatText(x, y + 0.6, '+3 DYNAMITE', 'item', 1.4, 1.1);
        break;
      case 'mystery': this._mystery(x, y); break;
    }
  }

  _mystery(x, y) {
    const r = Math.floor(Math.random() * 7);
    const up = new THREE.Vector2(x, y).normalize();
    switch (r) {
      case 0: // coin fountain
        for (let i = 0; i < 30; i++) { const a = Math.atan2(up.y, up.x) + rand(-1, 1); this.pickups.spawn(COIN, x, y, Math.cos(a) * rand(4, 10), Math.sin(a) * rand(4, 10), this.coinValue * 3, { delay: 0.4 }); }
        this.floatText(x, y + 0.6, 'COIN FOUNTAIN!', 'item', 1.6, 1.2); break;
      case 1: this.bombsLeft += 5; this.floatText(x, y + 0.6, 'DYNAMITE PARTY! +5', 'item', 1.6, 1.2); break;
      case 2: this.combo = Math.max(this.combo, 100); this.bumpCombo(1); this.floatText(x, y + 0.6, 'INSTANT FRENZY!', 'combo t4', 1.6, 1.2); break;
      case 3: this.timeLeft += 15; this.app.hud.flashTimer(); this.floatText(x, y + 0.6, '+15 SECONDS!', 'time', 1.6, 1.2); break;
      case 4: { const t = ORE[pick(['diamond', 'sapphire', 'ruby', 'opal'])]; for (let i = 0; i < 5; i++) this.pickups.spawn(t, x, y, rand(-5, 5), rand(-5, 5), this.oreValue(t), { delay: 0.4 }); this.floatText(x, y + 0.6, 'GEM SURPRISE!', 'item', 1.6, 1.2); break; }
      case 5: this.floatText(x, y + 0.6, "It's... a single sock.", 'info', 1.8, 1.1); this.addMoney(5, x, y); this.bark('...thanks?', true); break;
      default: this.events._trigger('supply'); this.floatText(x, y + 0.6, 'PRIORITY SUPPLY DROP!', 'item', 1.6, 1.2);
    }
  }

  critterPopped(c) {
    const p = c.pos, up = p.clone().normalize();
    this.audio.pop(); this.audio.squeak(1.6);
    this.stats.critters++;
    for (let i = 0; i < 24; i++) { const a = rand(0, 6.28); this.fx.spark(p.x, p.y, 0.8, Math.cos(a) * rand(3, 9), Math.sin(a) * rand(3, 9), tmpC.setHSL(Math.random(), 0.9, 0.6), 0.7, 0.1, 6); }
    this.fx.puff(p.x, p.y, 0.6, 0, 0, 1.2, c.golden ? tmpC.setRGB(1, 0.85, 0.3) : tmpC.setRGB(0.7, 0.45, 1), 0.7, 0.6);
    this.fx.shockwave(p.x, p.y, 2.5, c.golden ? 0xffd34a : 0xc58cff, 0.4);
    const n = c.golden ? 16 : 5;
    const v = this.coinValue * (c.golden ? 10 : 4);
    for (let i = 0; i < n; i++) { const a = Math.atan2(up.y, up.x) + rand(-1.2, 1.2); this.pickups.spawn(COIN, p.x, p.y, Math.cos(a) * rand(4, 8), Math.sin(a) * rand(4, 8), v, { delay: 0.35 }); }
    if (c.eaten > 0) {
      const k = Math.min(10, c.eatenN);
      for (let i = 0; i < k; i++) { const a = Math.atan2(up.y, up.x) + rand(-1, 1); this.pickups.spawn(COIN, p.x, p.y, Math.cos(a) * rand(4, 8), Math.sin(a) * rand(4, 8), Math.ceil(c.eaten / k * 1.2), { delay: 0.35 }); }
    }
    if (c.golden) { const t = ORE.diamond; for (let i = 0; i < 3; i++) this.pickups.spawn(t, p.x, p.y, rand(-5, 5), rand(-5, 5), this.oreValue(t), { delay: 0.4 }); }
    this.floatText(p.x + up.x, p.y + up.y, c.golden ? 'GOLDEN POP!' : 'POP!', 'pop', 1.2, c.golden ? 1.3 : 1);
    this.shake(0.15);
  }

  openSupplyPod(x, y) {
    const up = new THREE.Vector2(x, y).normalize();
    this.audio.buy(); this.audio.pop();
    for (let i = 0; i < 16; i++) { const a = Math.atan2(up.y, up.x) + rand(-1, 1); this.pickups.spawn(COIN, x, y, Math.cos(a) * rand(4, 9), Math.sin(a) * rand(4, 9), this.coinValue * 4, { delay: 0.3 }); }
    this.bombsLeft += 2; this.player.fuel = this.player.fuelMax; this.timeLeft += 5;
    this.floatText(x + up.x, y + up.y, 'SUPPLIES! +2 💣 +5s', 'item', 1.8, 1.2);
    this.app.hud.flashTimer();
    this.fx.shockwave(x, y, 3, 0x4aa8ff, 0.5);
  }

  cometCaught(x, y) {
    const v = Math.round(45 * this.levelMult);
    this.audio.fanfareWin(); this.audio.artifact();
    for (let i = 0; i < 14; i++) { const a = rand(0, 6.28); this.pickups.spawn(COIN, x, y, Math.cos(a) * rand(3, 8), Math.sin(a) * rand(3, 8), v, { auto: true, delay: 0.2 }); }
    this.fx.explosion(x, y, 1.6, new THREE.Color(1, 0.85, 0.3));
    this.floatText(x, y + 0.6, 'COMET CAUGHT!', 'chest', 1.6, 1.3);
    this.bumpCombo(10);
  }

  // ------------------------------------------------------------- update ----
  update(dt, input) {
    this.time += dt;
    shared.time.value += dt;
    this.barkT -= dt; this.blockedT -= dt; this.coreFxT -= dt;
    this.core.uniforms.uFlash.value *= Math.exp(-14 * dt);
    this.core.group.rotation.y += dt * 0.4;
    this.core.cage.rotation.x += dt * 0.3; this.core.cage.rotation.z -= dt * 0.2;
    this.core.spikes.rotation.y -= dt * 0.25;
    this.core.light.intensity = 2.2 + Math.sin(this.time * 5) * 0.5 + this.core.uniforms.uFlash.value * 4;
    switch (this.state) {
      case 'intro': this.updateIntro(dt, input); break;
      case 'play': this.updatePlay(dt, input); break;
      case 'win': this.updateWin(dt); break;
      case 'lose': this.updateLose(dt); break;
      case 'done': this.updateDone(dt); break;
    }
    this.objects.update(dt);
    this.critters.update(dt);
    this.bombs.update(dt);
    this.helpers.update(dt);
    this.events.update(dt);
    const P = this.player;
    this.pickups.update(dt, this.terrain, P, this.magnetRange, (p) => this.collectPickup(p), this.fx);
    this.embedded.twinkle(dt, this.fx, P.pos.x, P.pos.y);
    this.terrain.update();
    // flush accumulated money popups
    this.pendingT -= dt;
    if (this.pendingT <= 0 && this.pendingMoney > 0) {
      this.pendingT = 0.22;
      this.floatText(P.pos.x + P.up.x * 1.1, P.pos.y + P.up.y * 1.1, '+' + fmtMoney(this.pendingMoney), 'money', 1.0, 0.9);
      this.pendingMoney = 0;
    }
  }

  updateIntro(dt, input) {
    this.stateT += dt;
    const t = this.stateT;
    const P = this.player, rig = this.app.rig;
    const dir = this.spawnDir;
    if (t > 0.35 && (input.dig || input.jumpPressed) && t < 1.75) this.stateT = 1.75;
    // pod descent
    const land = 1.6;
    const g = this.pod.group;
    if (t < land) {
      const k = easeInCubic(Math.min(1, t / land));
      const p = this.podPos.clone().lerp(this.spawn, k);
      g.position.set(p.x - dir.x * 0.12, p.y - dir.y * 0.12, -0.1);
      this.pod.flame.visible = true; this.pod.flame.scale.set(1, 0.7 + Math.random() * 0.5, 1);
      if (Math.random() < 0.8) this.fx.puff(p.x, p.y, 0, -dir.x * 3 + rand(-1, 1), -dir.y * 3 + rand(-1, 1), 0.8, tmpC.setRGB(1, 0.6, 0.3), 0.6, 0.5);
    } else {
      if (!this.flags.landed) {
        this.flags.landed = true;
        g.position.set(this.spawn.x - dir.x * 0.12, this.spawn.y - dir.y * 0.12, -0.1);
        this.pod.flame.visible = false;
        this.shake(0.5); this.audio.thud(0.7); this.audio.explosion(0.3);
        this.fx.debrisBurst(this.spawn.x, this.spawn.y, dir.x, dir.y, 18, new THREE.Color(0.55, 0.5, 0.45), 6, 1);
        for (let i = 0; i < 14; i++) this.fx.puff(this.spawn.x, this.spawn.y, 0.3, rand(-6, 6), rand(-6, 6), rand(0.8, 1.5), new THREE.Color(0.6, 0.55, 0.5), 1.6, 0.6);
        this.fx.shockwave(this.spawn.x, this.spawn.y, 5, 0xffe0b0, 0.5);
      }
    }
    g.rotation.z = Math.atan2(dir.y, dir.x) - Math.PI / 2;
    this.pod.beacon.visible = Math.sin(t * 10) > 0;
    if (t > 1.9 && !P.root.visible) {
      P.root.visible = true;
      P.pos.copy(this.spawn).addScaledVector(dir, 1.2).addScaledVector(new THREE.Vector2(dir.y, -dir.x), 0.9);
      P.vel.set(dir.x * 7 + dir.y * 3, dir.y * 7 - dir.x * 3);
      this.audio.jump(); this.audio.squeak(1.2);
      P.jelly.stretch(6);
      this.bark(pick(['Let\'s DIG!', 'Wheee!', 'Gus is here!', 'Time to dig!']), true);
    }
    if (P.root.visible) P.update(dt, { moveX: 0, jump: false, jumpPressed: false }, this.aim, this.terrain, this.coreR, this.audio);
    rig.tPos.copy(t < 1.2 ? this.spawn.clone().multiplyScalar(0.55) : this.spawn);
    rig.tDist = t < 1.0 ? this.gen.R * 2.6 + 8 : 12.5 * this.app.zoomMul;
    rig.tRoll = Math.atan2(dir.y, dir.x) - Math.PI / 2;
    if (t > 2.35) this.startPlay();
  }

  startPlay() {
    this.state = 'play'; this.stateT = 0;
    this.player.control = true;
    this.podLeave = 0;
    const prog = this.app.progress;
    if (this.level === 1 && !prog.s.seenIntro) {
      for (const l of LINES.intro1) this.app.dialogue.say(l[0], l[1], { priority: 2 });
      prog.s.seenIntro = true; prog.save();
    } else if (this.isBoss) {
      for (const l of LINES.boss) this.app.dialogue.say(l[0], l[1].replace('{name}', this.gen.name), { priority: 2 });
    } else this.say('start', { priority: 1 });
    this.app.onPlayStart(this);
  }

  updatePlay(dt, input) {
    const P = this.player, app = this.app;
    this.stateT += dt;
    // pod flies away
    if (this.podLeave !== null && this.podLeave !== undefined) {
      this.podLeave += dt;
      const dir = this.spawnDir, g = this.pod.group;
      if (this.podLeave > 0.6) {
        const k = easeInCubic(Math.min(1, (this.podLeave - 0.6) / 1.6));
        g.position.set(this.spawn.x + dir.x * k * 30, this.spawn.y + dir.y * k * 30, -0.1);
        this.pod.flame.visible = true;
        if (Math.random() < 0.6) this.fx.puff(g.position.x, g.position.y, 0, -dir.x * 3, -dir.y * 3, 0.8, tmpC.setRGB(1, 0.6, 0.3), 0.5, 0.5);
        if (k >= 1) { g.visible = false; this.podLeave = null; }
      }
    }
    // timer
    const before = this.timeLeft;
    this.timeLeft -= dt;
    const half = this.timeTotal / 2;
    if (before > half && this.timeLeft <= half) this.say('half', { priority: 1 });
    if (before > 30 && this.timeLeft <= 30 && this.timeTotal > 40) { this.say('t30', { priority: 1 }); this.audio.alarm(); }
    if (before > 10 && this.timeLeft <= 10) { this.say('t10', { priority: 2 }); this.audio.alarm(); }
    if (this.timeLeft < 10 && Math.floor(before) !== Math.floor(this.timeLeft)) this.audio.tick();
    if (this.timeLeft <= 0) { this.timeLeft = 0; this.lose(); return; }
    // modifiers
    P.gravity = 22 * (this.events.lowgrav ? 0.4 : 1);
    this.rocket -= dt;
    if (this.rocket > 0) P.fuel = P.fuelMax;
    // player
    P.update(dt, input, this.aim, this.terrain, this.coreR, this.audio);
    if (P.jetting && Math.random() < dt * 0.4) this.bark(pick(BARKS.jet));
    // fall off into space safety
    if (P.pos.length() > this.gen.R + 30) { P.vel.multiplyScalar(0.9); P.vel.addScaledVector(P.pos.clone().normalize(), -40 * dt); }
    // tool + dig
    this.updateTool(dt, input);
    // bombs
    if (input.bombPressed && P.control) {
      if (this.bombsLeft > 0) {
        const tip = P.toolTipWorld(new THREE.Vector3());
        if (this.bombs.throw(tip.x, tip.y, this.aim.x - tip.x, this.aim.y - tip.y, P.vel.x, P.vel.y)) { this.bombsLeft--; this.app.hud.bombsChanged(); P.recoil = 1; }
      } else { this.audio.error(); this.floatText(P.pos.x, P.pos.y + 1.2, 'Out of dynamite!', 'info', 1, 0.8); }
    }
    // combo decay
    if (this.combo > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0) {
        if (this.combo >= 10) this.floatText(P.pos.x + P.up.x * 1.6, P.pos.y + P.up.y * 1.6, `Combo ended: ${Math.floor(this.combo)}`, 'info', 1.2, 0.9);
        this.combo = 0; this.frenzy = false;
      }
    }
    // core discovery
    if (!this.coreSeen && P.pos.length() < this.coreR + 7) { this.coreSeen = true; this.say('coreSeen', { priority: 1 }); this.app.hud.showCore(true); }
    // idle chatter
    this.idleT = input.dig || input.moveX ? 0 : this.idleT + dt;
    if (this.idleT > 14) { this.idleT = -10; this.say('idle'); }
    // sky approach + music intensity
    this.sky.setApproach(this.timeFrac);
    const urgency = smoothstep(0.5, 1, this.timeFrac);
    this.audio.setIntensity(0.25 + urgency * 0.45 + this.comboTier * 0.06 + (this.frenzy ? 0.2 : 0));
    // camera
    const rig = app.rig;
    const look = new THREE.Vector2(this.aim.x - P.pos.x, this.aim.y - P.pos.y);
    if (look.length() > 4) look.setLength(4);
    rig.tPos.set(P.pos.x + P.up.x * 1.4 + look.x * 0.22 + P.vel.x * 0.12, P.pos.y + P.up.y * 1.4 + look.y * 0.22 + P.vel.y * 0.12);
    rig.tRoll = Math.atan2(P.up.y, P.up.x) - Math.PI / 2;
    const speed = P.vel.length();
    rig.tDist = (12.5 + clamp(speed - 6, 0, 10) * 0.3 + (this.frenzy ? 1 : 0)) * app.zoomMul;
    // post fx
    const u = app.post.u;
    u.uRed.value = this.timeLeft < 10 ? (0.45 + 0.45 * Math.sin(this.time * 7)) * (1 - this.timeLeft / 10) + 0.2 : 0;
    u.uFrenzy.value += ((this.frenzy ? 1 : 0) - u.uFrenzy.value) * Math.min(1, dt * 4);
    u.uSat.value = 1.08 + (this.events.flare ? 0.15 : 0);
  }

  updateTool(dt, input) {
    const P = this.player, T = this.terrain, tool = this.d.tool, fx = this.fx;
    const digging = input.dig && P.control && P.stun <= 0;
    const ox = P.pos.x + P.up.x * 0.15, oy = P.pos.y + P.up.y * 0.15;
    let dx = this.aim.x - ox, dy = this.aim.y - oy;
    const al = Math.hypot(dx, dy) || 1; dx /= al; dy /= al;
    const range = tool.range;
    const hit = this._hit;
    const tTerrain = T.raycast(ox, oy, dx, dy, range + 0.3, hit) ? hit.t : Infinity;
    const tCore = rayCircle(ox, oy, dx, dy, this.coreR * 0.95);
    const coreFirst = tCore < tTerrain && tCore <= range + 0.3;
    const tEnd = Math.min(tTerrain, tCore, range);
    const ex = ox + dx * tEnd, ey = oy + dy * tEnd;
    const contact = tTerrain <= range + 0.3 || coreFirst;
    const style = tool.style;
    const continuous = style !== 'swing';
    const mult = this.digMult;
    this.digPoint.set(9999, 9999);
    if (digging) { P.effort = 1; this.idleT = 0; }
    // comet catching by pointing at it
    if (digging && this.events.comet) this.events.hitComet(this.aim.x, this.aim.y, 0.5) || this.events.hitComet(ex, ey, tool.radius);

    if (!continuous) {
      // ---- swing tools ----
      if (digging || this.swingP > 0) {
        const prev = this.swingP;
        this.swingP += dt * tool.rate;
        if (prev < 0.5 && this.swingP >= 0.5) this._swingImpact(ox, oy, dx, dy, contact, coreFirst, tTerrain, tCore, tool, mult);
        if (this.swingP >= 1) this.swingP = digging ? this.swingP - 1 : 0;
      }
      const s = this.swingP;
      P.swing = s < 0.4 ? -Math.sin((s / 0.4) * Math.PI / 2) * 0.95 : s < 0.55 ? -0.95 + ((s - 0.4) / 0.15) * 1.5 : 0.55 * (1 - (s - 0.55) / 0.45);
      this.audio.loop('drill', false); this.audio.loop('beam', false); this.audio.loop('hole', false);
      this.beam.group.visible = false;
      shared.heat.value *= Math.exp(-5 * dt);
      return;
    }
    // ---- continuous tools ----
    P.swing = 0;
    const tool3 = P.tool;
    const beamy = style === 'beam' || style === 'plasma' || style === 'blackhole' || style === 'cosmic';
    if (tool3.spin) tool3.spin.rotation.x += dt * (digging ? 40 : 3);
    if (tool3.bit) tool3.bit.position.x = digging ? 0.62 + Math.sin(this.time * 110) * 0.05 : 0.62;
    if (digging && style === 'jitter') { P.recoil = 0.6 + Math.random() * 0.4; }
    this.audio.loop(style === 'jitter' || style === 'spin' ? 'drill' : 'beam', digging && (beamy || contact), digging ? 1 : 0);
    this.audio.loop('hole', digging && style === 'blackhole');
    if (digging && beamy) this._showBeam(P, ex, ey, style, dt); else this.beam.group.visible = false;
    if (!digging || !contact) { shared.heat.value *= Math.exp(-5 * dt); return; }
    const px = ex + dx * tool.radius * 0.3, py = ey + dy * tool.radius * 0.3;
    this.digPoint.set(px, py);
    if (coreFirst) {
      this.damageCore(tool.dps * dt * 6 * mult, ex, ey);
      if (Math.random() < 0.5) fx.spark(ex, ey, 0.6, -dx * 6 + rand(-3, 3), -dy * 6 + rand(-3, 3), tmpC.setRGB(0.5, 1, 1), 0.3, 0.08, 4);
      this.shake(0.06);
      return;
    }
    const out = this._dig; out.broken.length = 0;
    T.dig(px, py, tool.radius, tool.dps * dt * mult, tool.tier, out, { tierFloor: 0.3 });
    this.onBroken(out.broken, { x: px, y: py, nx: -dx, ny: -dy });
    this.objects.onToolHit(px, py, tool.radius);
    this.critters.hit(px, py, tool.radius, dt * 1.6, 2);
    // continuous fx
    if (out.touched) {
      const md = MATS[out.mat] || MATS[1];
      shared.heatPos.value.set(ex, ey, ZF);
      shared.heat.value += ((beamy ? 1 : 0.4) - shared.heat.value) * Math.min(1, dt * 8);
      if (Math.random() < 0.9) fx.spark(ex, ey, 0.7, -dx * rand(3, 8) + rand(-3, 3), -dy * rand(3, 8) + rand(-3, 3), tmpC.set(md.spark), 0.35, 0.08, 6);
      if (Math.random() < 0.25) fx.puff(ex, ey, 0.6, -dx * 1.5 + rand(-1, 1), -dy * 1.5 + rand(-1, 1), rand(0.4, 0.8), tmpC.set(md.color).multiplyScalar(1.3), 1.1, 0.35);
      if (out.broken.length) fx.debrisBurst(ex, ey, -dx, -dy, Math.min(4, out.broken.length * 2), tmpC.set(md.color), 4, 0.8);
      if (Math.random() < dt * 8) this.audio.dig(md.key, 0.6);
      this.shake(style === 'jitter' ? 0.09 : 0.05);
      if (out.blocked) this._blocked(ex, ey, out);
    }
    if (style === 'blackhole' || style === 'cosmic') {
      // pull loose pickups toward the player faster
      for (const p of this.pickups.list) if (Math.hypot(p.x - ex, p.y - ey) < 3.5) p.auto = true;
    }
  }

  _swingImpact(ox, oy, dx, dy, contact, coreFirst, tTerrain, tCore, tool, mult) {
    const P = this.player, fx = this.fx, T = this.terrain;
    const tHit = Math.min(tTerrain, tCore);
    // also bonk critters along the swing
    const sx = ox + dx * Math.min(tool.range, tHit), sy = oy + dy * Math.min(tool.range, tHit);
    const bonk = this.critters.hit(sx, sy, tool.radius + 0.3, 0.55, 6);
    if (bonk) { this.shake(0.12); this.hitstop = Math.max(this.hitstop, 0.04); }
    if (this.events.comet) this.events.hitComet(sx, sy, tool.radius + 0.4);
    if (!contact) { this.audio.whoosh(0.35); return; }
    const power = (tool.dps / tool.rate) * mult;
    const ex = ox + dx * tHit, ey = oy + dy * tHit;
    P.recoil = 1;
    this.app.rig.punch(dx * 0.06, dy * 0.06);
    if (coreFirst) {
      this.damageCore(power * 6, ex, ey);
      this.audio.hitStone(1.2);
      this.hitstop = Math.max(this.hitstop, 0.05);
      return;
    }
    const px = ex + dx * tool.radius * 0.35, py = ey + dy * tool.radius * 0.35;
    const out = this._dig; out.broken.length = 0;
    T.dig(px, py, tool.radius, power, tool.tier, out, { tierFloor: 0.3 });
    this.onBroken(out.broken, { x: px, y: py, nx: -dx, ny: -dy });
    this.objects.onToolHit(px, py, tool.radius);
    const md = MATS[out.mat] || MATS[1];
    const col = tmpC.set(md.color);
    fx.debrisBurst(ex, ey, -dx, -dy, 4 + Math.min(8, out.broken.length * 2), col.clone(), 5.5, 1);
    for (let i = 0; i < 7; i++) fx.spark(ex, ey, 0.7, -dx * rand(3, 9) + rand(-4, 4), -dy * rand(3, 9) + rand(-4, 4), new THREE.Color(md.spark), 0.35, 0.09, 8);
    fx.puff(ex, ey, 0.7, -dx * 2, -dy * 2, rand(0.6, 1.0), col.clone().multiplyScalar(1.3), 1.2, 0.45);
    this.audio.dig(md.key, 1);
    if (out.broken.length >= 3) this.audio.hitStone(0.6);
    this.shake(0.1 + Math.min(0.15, out.broken.length * 0.02));
    if (out.broken.length >= 4) this.hitstop = Math.max(this.hitstop, 0.025);
    if (out.blocked) this._blocked(ex, ey, out);
  }

  _blocked(x, y, out) {
    if (this.blockedT > 0) return;
    this.blockedT = 0.5;
    for (let i = 0; i < 6; i++) this.fx.spark(x, y, 0.8, rand(-6, 6), rand(-6, 6), tmpC.setRGB(1, 0.9, 0.6), 0.25, 0.07, 3);
    this.audio.clink();
    this.flags.blockedCount = (this.flags.blockedCount || 0) + 1;
    if (this.flags.blockedCount % 4 === 1) {
      this.floatText(x, y + 0.5, 'TOO HARD!', 'warn', 1.0, 0.9);
      this.bark(pick(BARKS.tooHard));
    }
    if (this.flags.blockedCount === 3) { this.say('tooHard', { priority: 1 }); this.app.hud.hint('bomb'); }
  }

  _showBeam(P, ex, ey, style, dt) {
    const b = this.beam;
    b.group.visible = true;
    const tip = P.toolTipWorld(new THREE.Vector3());
    const dx = ex - tip.x, dy = ey - tip.y, len = Math.hypot(dx, dy);
    b.group.position.set(tip.x, tip.y, tip.z);
    b.group.rotation.set(0, 0, Math.atan2(dy, dx));
    const w = style === 'plasma' ? 0.55 : style === 'cosmic' ? 0.7 : style === 'blackhole' ? 0.3 : 0.32;
    const flick = 0.85 + Math.random() * 0.3;
    b.outer.scale.set(len, w * flick, 1);
    b.inner.scale.set(len, w * 0.35 * flick, 1);
    const col = P.tool.beamColor || new THREE.Color(1, 0.3, 0.2);
    if (style === 'cosmic') col.setHSL((this.time * 0.6) % 1, 1, 0.6);
    if (style === 'blackhole') col.setRGB(0.6, 0.3, 1);
    b.outer.material.color.copy(col).multiplyScalar(3);
    b.end.position.set(len, 0, 0);
    b.end.scale.setScalar((style === 'blackhole' ? 2.6 : style === 'plasma' || style === 'cosmic' ? 2.2 : 1.3) * flick);
    b.end.material.color.copy(col).multiplyScalar(2.5);
    b.hole.visible = style === 'blackhole';
    if (b.hole.visible) { b.hole.position.set(len, 0, 0.1); b.hole.rotation.z += dt * 8; }
    const fx = this.fx;
    if (style === 'plasma' && Math.random() < 0.9) fx.add.emit(tip.x, tip.y, tip.z, dx / len * 14 + rand(-1.5, 1.5), dy / len * 14 + rand(-1.5, 1.5), 0, len / 14, 0.35, 0.6, col.r * 2, col.g * 2, col.b * 2, 1, 0, 0, 0);
    if (style === 'blackhole') for (let i = 0; i < 3; i++) { const a = rand(0, 6.28), r = rand(1.2, 2.4); fx.add.emit(ex + Math.cos(a) * r, ey + Math.sin(a) * r, 0.7, -Math.cos(a) * r * 2.5 - Math.sin(a) * 3, -Math.sin(a) * r * 2.5 + Math.cos(a) * 3, 0, 0.4, 0.15, 0.02, 0.7, 0.4, 1.5, 1, 0, 0, 0); }
    if (style === 'cosmic' && Math.random() < 0.8) fx.spark(ex, ey, 0.8, rand(-7, 7), rand(-7, 7), tmpC.setHSL(Math.random(), 1, 0.6), 0.5, 0.1, 2);
    this.app.fxLightAt(ex, ey, col, style === 'beam' ? 10 : 16);
  }

  // ------------------------------------------------------------- endings ---
  win() {
    if (this.state !== 'play') return;
    this.state = 'win'; this.stateT = 0;
    const P = this.player, app = this.app;
    P.control = false;
    this.audio.stopAllLoops();
    this.audio.shatter(); this.audio.explosion(2.2);
    this.audio.setMusicFilter(false);
    app.sdk.happytime();
    app.post.u.uFlash.value = 1; app.post.u.uFlashColor.value.setRGB(0.8, 1, 1);
    this.shake(1);
    this.hitstop = 0.35;
    this.beam.group.visible = false;
    this.say('win', { priority: 3 });
    // build fragments
    const frags = this.terrain.buildFragments(10 + Math.round(this.gen.R / 4), this.gen.rng);
    this.frags = [];
    for (const f of frags) {
      const m = new THREE.Mesh(f.geometry, app.mats.terrain);
      m.position.copy(f.center);
      m.castShadow = false; m.receiveShadow = true;
      this.root.add(m);
      const dir = f.center.clone(); dir.z = 0; const l = dir.length() || 1; dir.divideScalar(l);
      this.frags.push({ m, vel: new THREE.Vector3(dir.x * rand(5, 10), dir.y * rand(5, 10), rand(-4, 6)), spin: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(0.5, 1.5)) });
    }
    this.terrain.group.visible = false;
    this.dome.visible = false;
    for (const im of this.embedded.meshes) if (im) im.visible = false;
    this.objects.group.visible = false;
    this.critters.dispose();
    // core explodes into a mega loot burst
    this.core.group.visible = false;
    this.fx.explosion(0, 0, 4, new THREE.Color(0.4, 1, 1.2));
    this.fx.shockwave(0, 0, this.gen.R * 2.4, 0x9ff8ff, 1.2);
    this.fx.flashLight(0, 0, new THREE.Color(0.5, 1, 1), 150, 1.5, this.gen.R * 3);
    const bonusOre = Math.min(40, 10 + this.level * 2);
    const table = ORE_TABLE[Math.min(7, this.gen.params.maxTier)];
    for (let i = 0; i < bonusOre; i++) {
      const t = ORE[this.events.rng.weighted(table)];
      const a = rand(0, 6.28), s = rand(6, 16);
      this.pickups.spawn(t, Math.cos(a), Math.sin(a), Math.cos(a) * s, Math.sin(a) * s, this.oreValue(t), { auto: true, delay: 0.8 + i * 0.03 });
    }
    this.fx.terrain = null;
    P.vel.set(P.up.x * 4, P.up.y * 4);
  }

  updateWin(dt) {
    this.stateT += dt;
    const t = this.stateT, P = this.player, rig = this.app.rig;
    for (const f of this.frags) {
      f.m.position.addScaledVector(f.vel, dt);
      f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; f.m.rotation.z += f.spin.z * dt;
      f.vel.multiplyScalar(Math.exp(-0.3 * dt));
    }
    // player floats in zero-g, jetpack wiggle
    P.vel.multiplyScalar(Math.exp(-1.2 * dt));
    P.pos.addScaledVector(P.vel, dt);
    P.jelly.thrust = 0.4;
    P.jelly.mouthT = 0.9;
    P.jelly.update(dt, { x: 0, y: 0 });
    P.root.position.set(P.pos.x, P.pos.y, 0);
    P.root.rotation.z += dt * 0.6;
    this.pickups.list.forEach((p) => { p.auto = true; });
    rig.tPos.set(P.pos.x * 0.5, P.pos.y * 0.5);
    rig.tDist = Math.min(80, this.gen.R * 2.2 + 18);
    rig.zoomK = 1.2;
    this.sky.setApproach(Math.max(0, this.timeFrac - t * 0.15));
    if (t > 1.0 && !this.flags.photo) { this.flags.photo = true; this.app.photoReq = true; }
    if (t > 1.2 && !this.flags.fanfare) { this.flags.fanfare = true; this.audio.fanfareWin(); this.banner('🌍 EARTH SAVED!', `${this.gen.name} has been cancelled`, '#6ef04a'); }
    if (t > 4.2 && this.pickups.list.length === 0 || t > 6.5) this.finish('win');
  }

  lose() {
    if (this.state !== 'play') return;
    this.state = 'lose'; this.stateT = 0;
    const P = this.player;
    P.control = false;
    this.audio.stopAllLoops();
    this.audio.alarm();
    this.beam.group.visible = false;
    this.say('lose', { priority: 3 });
    this.approach0 = this.timeFrac;
    this.app.rig.zoomK = 1.5;
  }

  updateLose(dt) {
    this.stateT += dt;
    const t = this.stateT, rig = this.app.rig, u = this.app.post.u;
    const P = this.player;
    P.update(dt, { moveX: 0, jump: false, jumpPressed: false }, this.aim, this.terrain, this.coreR, this.audio);
    P.jelly.mouthT = 1;
    // camera pulls back, asteroid hurtles toward Earth
    rig.tPos.set(0, 0);
    rig.tDist = this.gen.R * 3 + 12;
    const k = smoothstep(0.4, 2.6, t);
    this.sky.setApproach(lerp(this.approach0, 1, k));
    this.root.position.z = -easeInCubic(clamp((t - 0.8) / 1.9, 0, 1)) * this.gen.R * 30;
    this.root.rotation.z += dt * 0.15 * k;
    if (t > 0.8 && t < 2.7) this.shake(0.25);
    if (t > 2.7 && !this.flags.impact) {
      this.flags.impact = true;
      this.root.visible = false;
      u.uFlash.value = 1; u.uFlashColor.value.setRGB(1, 0.85, 0.6);
      this.shake(1);
      this.audio.explosion(3); this.audio.thud(1);
      const prog = this.app.progress;
      prog.s.earthDamage = Math.min(12, prog.s.earthDamage + 1);
      this.sky.setDamage(prog.s.earthDamage);
      this.sky.flashEarth(1);
    }
    if (t > 3.6 && !this.flags.photo) { this.flags.photo = true; this.app.photoReq = true; }
    if (t > 2.7) { this.sky.flashEarth(Math.max(0, 1 - (t - 2.7) / 1.5)); this.sky.setApproach(0.55); }
    if (t > 3.4 && !this.flags.trombone) { this.flags.trombone = true; this.audio.sadTrombone(); this.banner('💥 IMPACT!', 'Earth needs a band-aid. Again.', '#ff4f4f'); }
    if (t > 5.2) this.finish('lose');
  }

  // Revive after a rewarded ad
  revive(seconds = 30) {
    this.state = 'play'; this.stateT = 0;
    this.timeLeft = seconds;
    this.timeTotal = Math.max(this.timeTotal, seconds);
    this.root.visible = true; this.root.position.z = 0; this.root.rotation.z = 0;
    this.player.control = true;
    this.flags.impact = false; this.flags.trombone = false;
    this.revived = true;
    const prog = this.app.progress;
    prog.s.earthDamage = Math.max(0, prog.s.earthDamage - 1);
    this.sky.setDamage(prog.s.earthDamage);
    this.app.rig.zoomK = 2.4;
    this.banner('⏪ TIME REWOUND!', `+${seconds} seconds — finish the job!`, '#6ef04a');
    this.app.hud.flashTimer();
  }

  finish(result) {
    if (this.state === 'done') return;
    this.result = result;
    this.state = 'done'; this.stateT = 0;
    this.app.onMissionEnd(this, result);
  }
  updateDone(dt) {
    this.stateT += dt;
    if (this.result === 'win') {
      for (const f of this.frags || []) { f.m.position.addScaledVector(f.vel, dt); f.m.rotation.x += f.spin.x * dt; f.m.rotation.y += f.spin.y * dt; }
      this.player.jelly.update(dt, { x: 0, y: 0 });
      this.player.root.rotation.z += dt * 0.6;
    }
  }

  // planet-saved bonus etc.
  rewards() {
    const win = this.result === 'win';
    const bonus = win ? Math.round(60 * Math.pow(this.level, 1.35) * (this.isBoss ? 3 : 1) * this.d.incomeMult) : 0;
    const timeBonus = win ? Math.round(this.timeLeft * this.levelMult) : 0;
    return { loot: this.earned, bonus, timeBonus, total: this.earned + bonus + timeBonus };
  }

  scanTargets() {
    const lvl = this.d.scanner;
    if (!lvl || this.state !== 'play') return [];
    const range = lvl >= 3 ? 60 : 13;
    const out = [];
    for (const it of this.objects.items) {
      if (it.state !== 'hidden') continue;
      const d = Math.hypot(it.pos.x - this.player.pos.x, it.pos.y - this.player.pos.y);
      if (d < range || (lvl >= 2 && it.kind === 'artifact')) out.push(it);
    }
    return out;
  }

  dispose() {
    const app = this.app;
    this.audio.stopAllLoops();
    this.objects.dispose(); this.critters.dispose(); this.bombs.dispose(); this.helpers.dispose(); this.events.dispose();
    this.embedded.dispose();
    this.terrain.dispose();
    this.dome.geometry.dispose();
    for (const f of this.frags || []) { this.root.remove(f.m); f.m.geometry.dispose(); }
    this.root.remove(this.core.group, this.player.root, this.pod.group, this.beam.group);
    app.scene.remove(this.root);
    this.pickups.clear();
    app.fx.clear();
    app.ft.clear();
    shared.heat.value = 0;
  }
}

export { AST_TYPES, RARITY, ARTIFACTS };
