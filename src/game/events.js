// ============================================================================
//  Event director — keeps something exciting happening every few seconds.
//  Meteor showers, supply pods, solar flares, low gravity, space whales,
//  golden comets, quakes, gobbler parades — plus the sentient boss face.
// ============================================================================
import * as THREE from 'three';
import { ISO, ZF } from '../world/terrain.js';
import { buildMeteor, buildSupplyPod, buildComet, buildBossFace } from '../models/props.js';
import { buildSpaceWhale } from '../models/jelly.js';
import { ORE, ORE_TABLE, BARKS } from '../data.js';
import { RNG } from '../core/noise.js';
import { rand, pick, clamp, angleDiff, lerp } from '../core/util.js';

const EVENTS = [
  { key: 'meteors', w: 1.3, min: 1 },
  { key: 'supply', w: 1.0, min: 1 },
  { key: 'flare', w: 1.0, min: 1 },
  { key: 'lowgrav', w: 0.9, min: 2 },
  { key: 'whale', w: 0.8, min: 2 },
  { key: 'comet', w: 0.9, min: 1 },
  { key: 'quake', w: 0.9, min: 2 },
  { key: 'critters', w: 0.8, min: 3 },
];

export class EventDirector {
  constructor(m) {
    this.m = m;
    this.timer = m.level === 1 ? 14 : 9;
    this.last = null;
    this.active = new Map(); // key -> remaining
    this.meteors = [];
    this.meteorPool = [];
    for (let i = 0; i < 8; i++) { const mm = buildMeteor(i + 1); mm.group.visible = false; m.root.add(mm.group); this.meteorPool.push(mm); }
    this.pods = [];
    this.podModel = buildSupplyPod(); this.podModel.group.visible = false; m.root.add(this.podModel.group);
    this.cometModel = buildComet(); this.cometModel.group.visible = false; m.root.add(this.cometModel.group);
    this.comet = null;
    this.shower = 0; this.showerT = 0;
    this.coinRain = 0;
    this.quake = 0;
    this.count = 0;
    this.rng = new RNG((m.gen.seed * 13) | 0);
    // boss
    this.boss = null;
    if (m.gen.face) this._buildBoss(m.gen.face);
  }

  get flare() { return this.active.get('flare') > 0; }
  get lowgrav() { return this.active.get('lowgrav') > 0; }

  _buildBoss(face) {
    const m = this.m;
    const f = buildBossFace();
    const s = clamp(m.gen.R / 26, 0.9, 1.5);
    f.group.scale.setScalar(s);
    const r = face.edge - 3.2 * s;
    f.group.position.set(Math.cos(face.angle) * r, Math.sin(face.angle) * r, ZF + 0.35);
    f.group.rotation.z = face.angle - Math.PI / 2;
    m.root.add(f.group);
    this.boss = { model: f, angle: face.angle, talk: 0, mood: 0, attackT: 10, hurtT: 0, blink: 0, t: 0, scale: s };
  }

  bossHurt() {
    const b = this.boss; if (!b) return;
    if (b.hurtT > 0.6) return;
    b.hurtT = 1.2; b.mood = 1;
    if (Math.random() < 0.5) { const pos = b.model.group.position; this.m.bubble(pos.x, pos.y, pick(BARKS.bossHurt), 'boss'); b.talk = 0.8; }
  }

  update(dt) {
    const m = this.m;
    if (m.state !== 'play') { this._updateObjects(dt); return; }
    for (const [k, v] of this.active) { const nv = v - dt; if (nv <= 0) { this.active.delete(k); this._end(k); } else this.active.set(k, nv); }
    this.timer -= dt;
    if (this.timer <= 0 && m.timeLeft > 8) {
      this.timer = this.rng.range(10, 16) * (m.level > 6 ? 0.85 : 1);
      this._trigger();
    }
    this._updateObjects(dt);
  }

  _trigger(forceKey = null) {
    const m = this.m;
    const opts = EVENTS.filter((e) => e.key !== this.last && m.level >= e.min && !this.active.has(e.key));
    if (!opts.length) return;
    const e = forceKey ? EVENTS.find((x) => x.key === forceKey) : this.rng.weighted(opts.map((o) => [o, o.w]));
    this.last = e.key; this.count++;
    m.stats.events++;
    switch (e.key) {
      case 'meteors':
        this.shower = 6.5; this.showerT = 0.8;
        m.banner('☄️ METEOR SHOWER!', 'Free ore from the sky — mind your head', '#ff9a4a');
        m.say('meteors'); m.audio.alarm();
        break;
      case 'supply': this._dropPod(); m.banner('📦 SUPPLY DROP!', 'Grab the pod for loot & dynamite', '#4aa8ff'); m.say('supply'); break;
      case 'flare':
        this.active.set('flare', 10);
        m.banner('☀️ SOLAR FLARE!', 'DIG POWER x2 for 10 seconds', '#ffcf3a');
        m.say('flare'); m.audio.whoosh(1.4);
        break;
      case 'lowgrav':
        this.active.set('lowgrav', 11);
        m.banner('🪶 LOW GRAVITY!', 'Boing boing boing', '#b48cff');
        m.say('lowgrav');
        break;
      case 'whale': this._whale(); m.banner('🐋 SPACE WHALE!', 'It dropped its lunch money', '#5fd8ff'); m.say('whale'); break;
      case 'comet': this._comet(); m.banner('🌠 GOLDEN COMET!', 'Hit it with your tool before it escapes!', '#ffd24a'); m.say('comet'); break;
      case 'quake':
        this.quake = 3.2;
        m.banner('💥 ASTEROID QUAKE!', 'Gems shaken loose!', '#ff6a4a');
        m.say('quake'); m.audio.explosion(0.6);
        break;
      case 'critters': {
        const P = m.player.pos; const up = P.clone().normalize();
        let n = 0;
        for (let i = 0; i < 4; i++) {
          const a = Math.atan2(up.y, up.x) + rand(-0.3, 0.3);
          const r = P.length() + rand(1, 3);
          const x = Math.cos(a) * r, y = Math.sin(a) * r;
          if (m.terrain.densityAt(x, y) < ISO) { const c = m.critters.spawn(x, y, Math.random() < 0.15 + m.luck * 0.03, false); if (c) { n++; m.fx.puff(x, y, 0.5, 0, 0, 1, new THREE.Color(0.8, 0.6, 1), 0.8, 0.5); } }
        }
        if (n === 0) { this.timer = 2; return; }
        m.banner('👾 GOBBLER PARADE!', 'Bonk them — they are full of loot', '#c58cff');
        m.say('critters');
        break;
      }
    }
  }

  _end(k) {
    const m = this.m;
    if (k === 'flare') m.floatText(m.player.pos.x, m.player.pos.y + 1, 'Flare faded', 'info', 1, 0.8);
    if (k === 'lowgrav') m.floatText(m.player.pos.x, m.player.pos.y + 1, 'Gravity is back', 'info', 1, 0.8);
  }

  // ---------------------------------------------------------------- meteors
  _spawnMeteor() {
    const m = this.m;
    const mm = this.meteorPool.find((x) => !x.group.visible);
    if (!mm) return;
    const P = m.player.pos;
    const pa = Math.atan2(P.y, P.x);
    const a = pa + rand(-0.45, 0.45);
    const R = m.gen.R;
    const start = new THREE.Vector2(Math.cos(a + rand(-0.2, 0.2)) * (R + 26), Math.sin(a + rand(-0.2, 0.2)) * (R + 26));
    const target = new THREE.Vector2(Math.cos(a) * (R * 0.6), Math.sin(a) * (R * 0.6));
    const vel = target.clone().sub(start).normalize().multiplyScalar(rand(20, 26));
    mm.group.visible = true;
    mm.group.scale.setScalar(rand(0.8, 1.4));
    this.meteors.push({ mm, pos: start, vel, t: 0, spin: new THREE.Vector3(rand(-4, 4), rand(-4, 4), rand(-4, 4)) });
    m.audio.meteorFall();
  }

  _dropPod() {
    const m = this.m;
    const P = m.player.pos; const a = Math.atan2(P.y, P.x) + rand(-0.15, 0.15);
    const R = m.gen.R;
    const g = this.podModel.group;
    g.visible = true;
    this.pods.push({ pos: new THREE.Vector2(Math.cos(a) * (R + 22), Math.sin(a) * (R + 22)), vel: new THREE.Vector2(), landed: false, t: 0, life: 30 });
  }

  _whale() {
    const m = this.m;
    const whale = buildSpaceWhale();
    whale.scale.setScalar(26);
    const dir = Math.random() < 0.5 ? 1 : -1;
    const z = -420;
    m.sky.addFlyby(whale, (t) => {
      const x = lerp(-dir * 420, dir * 420, t / 16);
      whale.position.set(x, 80 + Math.sin(t * 0.4) * 20, z);
      whale.rotation.set(0, dir > 0 ? Math.PI : 0, Math.sin(t * 0.8) * 0.06);
      whale.userData.tail.rotation.y = Math.sin(t * 2.2) * 0.4;
      return t < 16;
    });
    m.audio.whaleSong?.();
    this.coinRain = 6;
  }

  _comet() {
    const m = this.m;
    this.cometModel.group.visible = true;
    this.comet = { t: 0, a: rand(0, Math.PI * 2), r: 3.6, life: 7, caught: false, pos: new THREE.Vector2() };
  }

  hitComet(x, y, radius) {
    const c = this.comet;
    if (!c || c.caught) return false;
    if (Math.hypot(c.pos.x - x, c.pos.y - y) < radius + 0.9) {
      c.caught = true;
      const m = this.m;
      m.cometCaught(c.pos.x, c.pos.y);
      this.cometModel.group.visible = false;
      this.comet = null;
      return true;
    }
    return false;
  }

  _updateObjects(dt) {
    const m = this.m, T = m.terrain;
    // meteor shower spawner
    if (this.shower > 0 && m.state === 'play') {
      this.shower -= dt; this.showerT -= dt;
      if (this.showerT <= 0) { this.showerT = rand(0.28, 0.55); this._spawnMeteor(); }
    }
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const me = this.meteors[i];
      me.t += dt;
      me.pos.addScaledVector(me.vel, dt);
      const g = me.mm.group;
      g.position.set(me.pos.x, me.pos.y, 0.3);
      g.rotation.x += me.spin.x * dt; g.rotation.y += me.spin.y * dt;
      m.fx.puff(me.pos.x, me.pos.y, 0.3, -me.vel.x * 0.05, -me.vel.y * 0.05, 0.7, new THREE.Color(0.35, 0.3, 0.28), 0.9, 0.45);
      m.fx.spark(me.pos.x, me.pos.y, 0.4, -me.vel.x * 0.2 + rand(-2, 2), -me.vel.y * 0.2 + rand(-2, 2), new THREE.Color(1, 0.5, 0.15), 0.35, 0.12, 0);
      const dp = Math.hypot(me.pos.x - m.player.pos.x, me.pos.y - m.player.pos.y);
      const hitT = T.densityAt(me.pos.x, me.pos.y) >= ISO || me.pos.length() < m.coreR + 0.5;
      if (hitT || dp < 0.8 || me.t > 4) {
        g.visible = false;
        this.meteors.splice(i, 1);
        if (me.t > 4) continue;
        m.meteorImpact(me.pos.x, me.pos.y, me.vel);
      }
    }
    // supply pods
    for (let i = this.pods.length - 1; i >= 0; i--) {
      const p = this.pods[i];
      p.t += dt;
      const g = this.podModel.group;
      if (!p.landed) {
        const r = p.pos.length();
        const ux = p.pos.x / r, uy = p.pos.y / r;
        p.vel.set(-ux * 6.5, -uy * 6.5);
        p.pos.addScaledVector(p.vel, dt);
        if (T.densityAt(p.pos.x - ux * 0.1, p.pos.y - uy * 0.1) >= ISO || r < m.coreR + 1) {
          p.landed = true;
          m.fx.puff(p.pos.x, p.pos.y, 0.5, 0, 0, 2, new THREE.Color(0.6, 0.55, 0.5), 1.2, 0.5);
          m.audio.thud(0.4); m.shake(0.15);
          this.podModel.chute.visible = false;
        }
        this.podModel.chute.visible = !p.landed;
        this.podModel.chute.rotation.z = Math.sin(p.t * 2) * 0.1;
      } else {
        p.life -= dt;
        const r = p.pos.length();
        if (T.densityAt(p.pos.x - p.pos.x / r * 0.1, p.pos.y - p.pos.y / r * 0.1) < ISO) { p.pos.x -= p.pos.x / r * 3 * dt; p.pos.y -= p.pos.y / r * 3 * dt; }
      }
      g.position.set(p.pos.x, p.pos.y, 0);
      g.rotation.z = Math.atan2(p.pos.y, p.pos.x) - Math.PI / 2;
      this.podModel.beacon.visible = Math.sin(p.t * 8) > 0;
      const dp = Math.hypot(p.pos.x - m.player.pos.x, p.pos.y - m.player.pos.y);
      if ((p.landed && dp < 1.6) || (!p.landed && dp < 1.3)) {
        m.openSupplyPod(p.pos.x, p.pos.y);
        g.visible = false; this.pods.splice(i, 1);
      } else if (p.life <= 0) { g.visible = false; this.pods.splice(i, 1); }
    }
    // coin rain from the whale
    if (this.coinRain > 0) {
      this.coinRain -= dt;
      if (Math.random() < dt * 14) {
        const P = m.player.pos; const a = Math.atan2(P.y, P.x) + rand(-0.35, 0.35);
        const r = Math.max(P.length() + 9, m.gen.R + 3);
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        m.pickups.spawn(m.COIN, x, y, -Math.cos(a) * 4, -Math.sin(a) * 4, m.coinValue * 3, { delay: 0.6 });
      }
    }
    // quake: gems pop from walls around the player
    if (this.quake > 0) {
      this.quake -= dt;
      m.shake(0.35);
      if (Math.random() < dt * 4) {
        const P = m.player.pos;
        for (let tries = 0; tries < 10; tries++) {
          const x = P.x + rand(-5, 5), y = P.y + rand(-5, 5);
          if (T.densityAt(x, y) >= ISO && T.densityAt(x, y) < 0.95) {
            const n = { x: 0, y: 0 }; T.normalAt(x, y, n);
            const table = ORE_TABLE[Math.min(7, m.gen.params.maxTier + 1)];
            const ore = ORE[this.rng.weighted(table)];
            m.pickups.spawn(ore, x + n.x * 0.4, y + n.y * 0.4, n.x * 5, n.y * 5, m.oreValue(ore), { delay: 0.4 });
            m.fx.debrisBurst(x, y, n.x, n.y, 4, new THREE.Color(0.5, 0.45, 0.4), 4, 0.8);
            break;
          }
        }
      }
    }
    // golden comet circles the player
    if (this.comet) {
      const c = this.comet;
      c.t += dt; c.life -= dt;
      const P = m.player.pos;
      c.a += dt * 1.25;
      const rr = c.r + Math.sin(c.t * 1.7) * 1.2;
      c.pos.set(P.x + Math.cos(c.a) * rr, P.y + Math.sin(c.a) * rr);
      this.cometModel.group.position.set(c.pos.x, c.pos.y, 1.5);
      this.cometModel.glow.material.rotation += dt * 3;
      m.fx.add.emit(c.pos.x, c.pos.y, 1.5, rand(-0.5, 0.5), rand(-0.5, 0.5), 0, 0.6, 0.35, 0.05, 3, 2.2, 0.6, 1, 0, 1, 0);
      if (c.life <= 0) { this.cometModel.group.visible = false; this.comet = null; m.floatText(c.pos.x, c.pos.y, 'It got away...', 'info', 1.2, 0.9); }
    }
    // boss face
    const b = this.boss;
    if (b) {
      b.t += dt; b.hurtT -= dt; b.talk -= dt;
      const f = b.model;
      const fp = f.group.position;
      const P = m.player.pos;
      const lx = P.x - fp.x, ly = P.y - fp.y;
      const ca = Math.cos(-f.group.rotation.z), sa = Math.sin(-f.group.rotation.z);
      const llx = lx * ca - ly * sa, lly = lx * sa + ly * ca;
      for (const e of f.eyes) {
        e.look.rotation.y += angleDiff(e.look.rotation.y, clamp(Math.atan2(llx, 8) * 0.9, -0.6, 0.6)) * 0.15;
        e.look.rotation.x += angleDiff(e.look.rotation.x, clamp(-Math.atan2(lly, 8) * 0.9, -0.5, 0.5)) * 0.15;
        const angry = b.hurtT > 0 ? 0.55 : 0.25;
        e.brow.rotation.z = e.side * -(0.35 + angry);
        e.brow.position.y = 1.05 - (b.hurtT > 0 ? 0.15 : 0);
        b.blink -= dt;
        const blink = b.blink < 0.12 && b.blink > 0;
        if (b.blink < 0) b.blink = rand(2, 5);
        e.lid.rotation.x = -1.2 + (blink ? 1.25 : b.hurtT > 0 ? 0.55 : 0.15);
      }
      f.mouth.scale.y = 1 + (b.talk > 0 ? Math.abs(Math.sin(b.t * 18)) * 0.9 : 0) + (b.hurtT > 0 ? 0.4 : 0);
      f.group.position.z = ZF + 0.35 + (b.hurtT > 0 ? Math.sin(b.t * 60) * 0.05 : 0);
      if (m.state === 'play') {
        b.attackT -= dt;
        if (b.attackT <= 0) {
          b.attackT = rand(9, 13);
          b.talk = 1;
          m.bubble(fp.x, fp.y, pick(['TAKE THIS!', 'PTOOEY!', 'GET OFF MY FACE!', 'ACHOO!', 'I SPIT ON YOU!']), 'boss');
          this._bossSpit(fp);
        } else if (Math.random() < dt * 0.06) {
          b.talk = 1.2;
          m.bubble(fp.x, fp.y, pick(['You call that digging?', 'I am VERY big.', 'Earth looks crunchy.', 'Stop tickling me!', 'My mom was a moon!', 'Nice tiny shovel.']), 'boss');
        }
      }
    }
  }

  _bossSpit(fp) {
    const m = this.m;
    for (let i = 0; i < 3; i++) {
      const mm = this.meteorPool.find((x) => !x.group.visible);
      if (!mm) return;
      mm.group.visible = true; mm.group.scale.setScalar(0.9);
      const pos = new THREE.Vector2(fp.x, fp.y).multiplyScalar(1.08);
      const P = m.player.pos;
      const vel = new THREE.Vector2(P.x - pos.x + rand(-3, 3), P.y - pos.y + rand(-3, 3)).normalize().multiplyScalar(14 + i * 2);
      this.meteors.push({ mm, pos, vel, t: -i * 0.15, spin: new THREE.Vector3(rand(-4, 4), rand(-4, 4), 0) });
    }
    m.audio.whoosh(1.2);
  }

  dispose() {
    const m = this.m;
    for (const mm of this.meteorPool) m.root.remove(mm.group);
    m.root.remove(this.podModel.group, this.cometModel.group);
    if (this.boss) m.root.remove(this.boss.model.group);
  }
}
