// ============================================================================
//  In-world entities: buried objects, Gobbler critters, thrown dynamite,
//  Pew-Pew satellites and the Dig Buddy drone.
// ============================================================================
import * as THREE from 'three';
import { ISO, ZF } from '../world/terrain.js';
import { Gobbler } from '../models/jelly.js';
import { buildChest, buildTNT, buildGas, buildFuel, buildTimeCrystal, buildMystery, buildDynamite, buildBomb, buildSatellite, buildDrone } from '../models/props.js';
import { buildArtifact } from '../models/artifacts.js';
import { ARTIFACTS, RARITY } from '../data.js';
import { Tex } from '../render/textures.js';
import { rand, clamp, easeOutBack, angleDiff, pick } from '../core/util.js';

const _info = {};
const _n = { x: 0, y: 0 };

// Simple radial-gravity rigid point with terrain bounce
export function stepBody(b, dt, terrain, r, opts = {}) {
  const grav = opts.grav ?? 18, bounce = opts.bounce ?? 0.25, coreR = opts.coreR ?? 0;
  const rr = Math.hypot(b.pos.x, b.pos.y) || 1;
  b.vel.x -= (b.pos.x / rr) * grav * dt; b.vel.y -= (b.pos.y / rr) * grav * dt;
  const sp = Math.hypot(b.vel.x, b.vel.y);
  const steps = Math.max(1, Math.ceil((sp * dt) / 0.15));
  let impact = 0; b.grounded = false;
  for (let s = 0; s < steps; s++) {
    const vx0 = b.vel.x, vy0 = b.vel.y;
    b.pos.x += b.vel.x * dt / steps; b.pos.y += b.vel.y * dt / steps;
    terrain.collideCircle(b.pos, b.vel, r, _info);
    let nx = 0, ny = 0, hit = _info.hit;
    if (hit) { nx = _info.nx; ny = _info.ny; }
    const cr = Math.hypot(b.pos.x, b.pos.y);
    if (coreR > 0 && cr < coreR + r) {
      nx = b.pos.x / (cr || 1); ny = b.pos.y / (cr || 1);
      b.pos.x = nx * (coreR + r); b.pos.y = ny * (coreR + r);
      const vn2 = b.vel.x * nx + b.vel.y * ny; if (vn2 < 0) { b.vel.x -= vn2 * nx; b.vel.y -= vn2 * ny; }
      hit = true;
    }
    if (hit) {
      const vn = vx0 * nx + vy0 * ny;
      if (vn < 0) { impact = Math.max(impact, -vn); b.vel.x += -vn * bounce * nx; b.vel.y += -vn * bounce * ny; }
      const upx = b.pos.x / (Math.hypot(b.pos.x, b.pos.y) || 1), upy = b.pos.y / (Math.hypot(b.pos.x, b.pos.y) || 1);
      if (nx * upx + ny * upy > 0.3) b.grounded = true;
    }
  }
  if (b.grounded) { const f = Math.exp(-(opts.friction ?? 6) * dt); const upx = b.pos.x / rr, upy = b.pos.y / rr; const tx = upy, ty = -upx; const vt = b.vel.x * tx + b.vel.y * ty; b.vel.x -= tx * vt * (1 - f); b.vel.y -= ty * vt * (1 - f); }
  return impact;
}

function orient(obj, x, y, extra = 0) { obj.rotation.z = Math.atan2(y, x) - Math.PI / 2 + extra; }

// ---------------------------------------------------------------------------
//  Buried objects
// ---------------------------------------------------------------------------
export class WorldObjects {
  constructor(m) {
    this.m = m;
    this.items = [];
    this.group = new THREE.Group();
    m.root.add(this.group);
    for (const o of m.gen.objects) this._create(o);
    this.scanT = 0;
  }
  _create(o) {
    let model;
    switch (o.kind) {
      case 'chest': model = buildChest(o.tier); break;
      case 'artifact': model = { group: buildArtifact(o.art) }; break;
      case 'tnt': model = buildTNT(); break;
      case 'gas': model = buildGas(); break;
      case 'fuel': model = buildFuel(); break;
      case 'time': model = buildTimeCrystal(); break;
      case 'mystery': model = buildMystery(); break;
      case 'bombs': model = buildDynamite(3); break;
      default: return;
    }
    const holder = new THREE.Group();
    const inner = new THREE.Group();
    inner.add(model.group);
    holder.add(inner);
    holder.position.set(o.x, o.y, 0);
    orient(holder, o.x, o.y);
    const sc = o.kind === 'artifact' ? 1.25 : o.kind === 'chest' ? 1.05 : 1;
    inner.scale.setScalar(sc);
    model.group.position.y = -0.25;
    this.group.add(holder);
    const it = { ...o, model, holder, inner, state: 'hidden', t: 0, pos: new THREE.Vector2(o.x, o.y), vel: new THREE.Vector2(), fuse: 0, spin: rand(-1, 1), done: false, lifted: 0 };
    this.items.push(it);
    // beacon for artifacts (visible once exposed)
    if (o.kind === 'artifact') {
      const a = ARTIFACTS.find((x) => x.key === o.art);
      const col = new THREE.Color(RARITY[a.rarity].color);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 6), new THREE.MeshBasicMaterial({ map: Tex.glow(), color: col.clone().multiplyScalar(1.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      beam.position.set(0, 2.6, 0.2); beam.scale.x = 0.6;
      holder.add(beam);
      it.beam = beam; it.rarity = a.rarity;
    }
    return it;
  }

  isExposed(it) {
    const T = this.m.terrain;
    const ux = it.pos.x / (it.pos.length() || 1), uy = it.pos.y / (it.pos.length() || 1);
    return T.densityAt(it.pos.x, it.pos.y) < ISO || T.densityAt(it.pos.x + ux * 0.35, it.pos.y + uy * 0.35) < ISO * 0.85;
  }

  onExplosion(x, y, r) {
    for (const it of this.items) {
      if (it.done) continue;
      const d = Math.hypot(it.pos.x - x, it.pos.y - y);
      if (d > r + 0.4) continue;
      if (it.kind === 'tnt' || it.kind === 'gas') {
        if (it.state !== 'fuse') { it.state = 'fuse'; it.fuse = 0.12 + d * 0.05; }
        else it.fuse = Math.min(it.fuse, 0.12 + d * 0.05);
      } else if (it.state === 'hidden') {
        this._expose(it, true);
      } else if (it.state === 'free') {
        it.vel.x += (it.pos.x - x) / (d || 1) * 8; it.vel.y += (it.pos.y - y) / (d || 1) * 8;
      }
    }
  }

  // tool hits exposed objects (chests open, tnt is triggered)
  onToolHit(x, y, r) {
    for (const it of this.items) {
      if (it.done || it.state === 'hidden') continue;
      if (Math.hypot(it.pos.x - x, it.pos.y - y) > r + 0.45) continue;
      if (it.kind === 'tnt' && it.state !== 'fuse') { it.state = 'fuse'; it.fuse = 1.1; this.m.audio.fuse(); }
    }
  }

  _expose(it, quick = false) {
    const m = this.m;
    it.t = 0;
    const up = it.pos.clone().normalize();
    switch (it.kind) {
      case 'chest':
        it.state = 'opening';
        m.fx.glow(it.pos.x, it.pos.y, 0.8, 2.2, new THREE.Color(1, 0.8, 0.3), 0.5, 2);
        break;
      case 'artifact':
        it.state = 'rise';
        it.vel.copy(up).multiplyScalar(3);
        m.audio.artifact();
        m.fx.shockwave(it.pos.x, it.pos.y, 3, RARITY[it.rarity].color, 0.6);
        m.fx.flashLight(it.pos.x, it.pos.y, new THREE.Color(RARITY[it.rarity].color), 30, 0.8, 8);
        m.bark(pick(m.data.BARKS.artifact));
        m.say('artifact', { chance: 0.6, item: (m.data.ARTIFACTS.find((a) => a.key === it.art) || { name: 'thing' }).name });
        break;
      case 'tnt':
        it.state = 'fuse'; it.fuse = quick ? 0.25 : 2.0;
        if (!quick) { m.floatText(it.pos.x, it.pos.y + 0.6, 'TNT!', 'warn', 1.4, 1.2); m.say('tnt', { chance: 0.5 }); }
        break;
      case 'gas':
        it.state = 'fuse'; it.fuse = quick ? 0.2 : 0.9;
        if (!quick) m.floatText(it.pos.x, it.pos.y + 0.6, 'GAS POCKET!', 'warn', 1.2, 1);
        break;
      default:
        it.state = 'free';
        it.vel.copy(up).multiplyScalar(3.5);
        m.audio.pop();
        m.fx.glow(it.pos.x, it.pos.y, 0.8, 1.5, new THREE.Color(1, 1, 0.8), 0.4, 2);
    }
  }

  update(dt) {
    const m = this.m, T = m.terrain, P = m.player;
    this.scanT += dt;
    for (const it of this.items) {
      if (it.done) continue;
      it.t += dt;
      if (it.state === 'hidden') {
        if (this.isExposed(it)) this._expose(it);
        continue;
      }
      const up = it.pos.clone().normalize();
      if (it.state === 'opening') {
        // shake then burst open
        const s = Math.sin(it.t * 60) * 0.06 * (1 - it.t / 0.45);
        it.inner.rotation.z = s;
        if (it.t > 0.45) {
          it.state = 'open'; it.t = 0;
          m.openChest(it);
        }
      } else if (it.state === 'open') {
        const k = Math.min(1, it.t / 0.35);
        it.model.lid.rotation.x = -easeOutBack(k) * 1.9;
        stepBody(it, dt, T, 0.35, { coreR: m.coreR, bounce: 0.1 });
        if (it.t > 9) { const f = Math.max(0, 1 - (it.t - 9) / 0.6); it.inner.scale.setScalar(1.05 * f); if (f <= 0) this._finish(it); }
      } else if (it.state === 'rise') {
        it.vel.multiplyScalar(Math.exp(-3 * dt));
        it.pos.addScaledVector(it.vel, dt);
        it.inner.rotation.y += dt * 3;
        it.beam.material.opacity = Math.min(0.9, it.t * 2);
        it.inner.position.y = Math.sin(it.t * 4) * 0.08;
        if (it.t > 1.1) { it.state = 'fly'; it.t = 0; }
        if (Math.random() < 0.5) m.fx.mote(it.pos.x + rand(-0.4, 0.4), it.pos.y + rand(-0.4, 0.4), 0.6, up.x * 1.5, up.y * 1.5, 0.12, new THREE.Color(RARITY[it.rarity].color), 0.8, 1, 0);
      } else if (it.state === 'fly') {
        const d = new THREE.Vector2(P.pos.x - it.pos.x, P.pos.y - it.pos.y);
        const dist = d.length();
        it.vel.addScaledVector(d.normalize(), (30 + it.t * 40) * dt);
        it.vel.multiplyScalar(Math.exp(-4 * dt));
        it.pos.addScaledVector(it.vel, dt);
        it.inner.rotation.y += dt * 8;
        it.beam.material.opacity *= Math.exp(-6 * dt);
        if (dist < 0.6 || it.t > 3) { m.collectArtifact(it.art, it.pos.x, it.pos.y); this._finish(it); }
      } else if (it.state === 'fuse') {
        it.fuse -= dt;
        const blink = Math.sin(it.t * (12 + 30 / Math.max(0.2, it.fuse))) > 0;
        if (it.model.spark) it.model.spark.visible = blink;
        it.inner.scale.setScalar(1 + (blink ? 0.06 : 0) + Math.max(0, 0.4 - it.fuse) * 0.4);
        if (Math.random() < 0.6) m.fx.spark(it.pos.x + up.x * 0.7, it.pos.y + up.y * 0.7, 0.4, rand(-2, 2), rand(-2, 2), new THREE.Color(1, 0.7, 0.2), 0.3, 0.06, 2);
        if (blink && m.audio) m.audio.fuse();
        if (it.kind === 'gas' && Math.random() < 0.5) m.fx.puff(it.pos.x, it.pos.y, 0.5, rand(-1, 1), rand(-1, 1), 0.8, new THREE.Color(0.4, 1, 0.3), 1.0, 0.35);
        if (it.fuse <= 0) {
          this._finish(it);
          if (it.kind === 'tnt') m.explode(it.pos.x, it.pos.y, 3.4, 3.2, { tier: 99, coreDmg: 0.12, source: 'tnt' });
          else m.explode(it.pos.x, it.pos.y, 4.4, 1.4, { tier: 99, coreDmg: 0.06, color: new THREE.Color(0.5, 1.0, 0.25), source: 'gas' });
        }
      } else if (it.state === 'free') {
        stepBody(it, dt, T, 0.3, { coreR: m.coreR, bounce: 0.35 });
        it.inner.position.y = Math.sin(it.t * 3) * 0.06 + 0.1;
        it.inner.rotation.y += dt * 1.5;
        const dx = P.pos.x - it.pos.x, dy = P.pos.y - it.pos.y; const dist = Math.hypot(dx, dy);
        if (it.t > 0.4 && dist < m.magnetRange * 0.75) { it.vel.x += dx / dist * 40 * dt; it.vel.y += dy / dist * 40 * dt; }
        if (it.t > 0.3 && dist < 0.8) { m.collectItem(it); this._finish(it); }
        if (Math.random() < 0.08) m.fx.glow(it.pos.x + rand(-0.3, 0.3), it.pos.y + rand(-0.3, 0.3), 0.7, 0.4, new THREE.Color(1, 1, 0.7), 0.4, 1.5);
      }
      it.holder.position.set(it.pos.x, it.pos.y, 0);
      orient(it.holder, it.pos.x, it.pos.y);
    }
  }
  _finish(it) { it.done = true; it.state = 'done'; this.group.remove(it.holder); }

  // scanner pings (hidden objects near the player)
  scanList(range) {
    const P = this.m.player.pos;
    return this.items.filter((it) => it.state === 'hidden' && Math.hypot(it.pos.x - P.x, it.pos.y - P.y) < range);
  }
  dispose() { this.m.root.remove(this.group); }
}

// ---------------------------------------------------------------------------
//  Gobblers — loot-stealing cave critters
// ---------------------------------------------------------------------------
export class Critters {
  constructor(m) {
    this.m = m;
    this.list = [];
    const spawns = m.gen.critterSpawns.slice(0, 7);
    for (const s of spawns) this.spawn(s.x, s.y, s.golden);
  }
  spawn(x, y, golden = false, dormant = true) {
    if (this.list.length >= 12) return null;
    const g = new Gobbler(golden);
    g.root.scale.setScalar(golden ? 1.15 : 1);
    this.m.root.add(g.root);
    const c = { g, pos: new THREE.Vector2(x, y), vel: new THREE.Vector2(), dir: Math.random() < 0.5 ? -1 : 1, hp: golden ? 2.2 : 1.1, maxHp: golden ? 2.2 : 1.1, golden, t: rand(0, 3), stuck: 0, hopT: rand(1, 3), eaten: 0, eatenN: 0, hurtT: 0, dead: false, dormant, flee: 0 };
    this.list.push(c);
    return c;
  }
  get alive() { return this.list.filter((c) => !c.dead).length; }

  hit(x, y, r, dmg, push = 5) {
    let any = false;
    for (const c of this.list) {
      if (c.dead) continue;
      const cx = c.pos.x + c.pos.x / (c.pos.length() || 1) * 0.3, cy = c.pos.y + c.pos.y / (c.pos.length() || 1) * 0.3;
      const d = Math.hypot(cx - x, cy - y);
      if (d > r + 0.4) continue;
      any = true;
      c.dormant = false;
      if (c.hurtT > 0 && dmg < 0.3) { c.hp -= dmg * 0.5; } else c.hp -= dmg;
      c.hurtT = 0.25;
      c.flee = 2.5;
      const nx = (cx - x) / (d || 1), ny = (cy - y) / (d || 1);
      c.vel.x += nx * push; c.vel.y += ny * push;
      this.m.audio.squeak(c.golden ? 1.4 : 1);
      this.m.fx.glow(cx, cy, 0.8, 0.8, new THREE.Color(1, 0.5, 1), 0.2, 2);
      if (c.hp <= 0) this.kill(c);
    }
    return any;
  }
  kill(c) {
    if (c.dead) return;
    c.dead = true;
    const m = this.m;
    this.m.root.remove(c.g.root);
    m.critterPopped(c);
  }
  onExplosion(x, y, r) {
    for (const c of this.list) { if (!c.dead && Math.hypot(c.pos.x - x, c.pos.y - y) < r + 0.6) this.kill(c); }
  }
  update(dt) {
    const m = this.m, T = m.terrain, P = m.player;
    for (const c of this.list) {
      if (c.dead) continue;
      c.t += dt; c.hurtT -= dt; c.flee -= dt;
      const r = c.pos.length() || 1;
      const ux = c.pos.x / r, uy = c.pos.y / r, tx = uy, ty = -ux;
      const dpx = P.pos.x - c.pos.x, dpy = P.pos.y - c.pos.y, dp = Math.hypot(dpx, dpy);
      if (c.dormant && dp < 9) c.dormant = false;
      if (c.dormant) { c.g.update(dt, false); this._place(c); continue; }
      // flee from player when close
      if (dp < 3.2 && c.flee < 0) c.flee = 1.5;
      if (c.flee > 0) { const side = dpx * tx + dpy * ty; c.dir = side > 0 ? -1 : 1; }
      // hunt loose pickups
      let target = null, bd = 6;
      for (const p of m.pickups.list) {
        if (p.dead || p.auto || p.age < 0.5) continue;
        const d = Math.hypot(p.x - c.pos.x, p.y - c.pos.y);
        if (d < bd) { bd = d; target = p; }
      }
      if (target && c.flee <= 0) {
        const side = (target.x - c.pos.x) * tx + (target.y - c.pos.y) * ty;
        if (Math.abs(side) > 0.2) c.dir = side > 0 ? 1 : -1;
        if (bd < 0.55) {
          target.dead = true; c.eaten += target.value; c.eatenN++;
          c.g.belly = Math.min(8, c.g.belly + 1);
          m.audio.squish();
          m.floatText(c.pos.x + ux * 0.8, c.pos.y + uy * 0.8, 'NOM!', 'nom', 0.8, 0.9);
        }
      }
      const speed = (c.flee > 0 ? 4.2 : target ? 3 : 1.6) * (c.golden ? 1.25 : 1);
      if (c.grounded) {
        const vt = c.vel.x * tx + c.vel.y * ty;
        const nv = vt + clamp(c.dir * speed - vt, -20 * dt, 20 * dt);
        c.vel.x += tx * (nv - vt); c.vel.y += ty * (nv - vt);
        if (Math.abs(vt) < 0.3) c.stuck += dt; else c.stuck = Math.max(0, c.stuck - dt);
        c.hopT -= dt;
        if (c.stuck > 0.35 || c.hopT < 0) {
          c.vel.x += ux * rand(5, 8); c.vel.y += uy * rand(5, 8);
          if (c.stuck > 0.35 && Math.random() < 0.6) c.dir *= -1;
          c.stuck = 0; c.hopT = rand(1.5, 4);
        }
      }
      stepBody(c, dt, T, 0.3, { coreR: m.coreR, bounce: 0.15, grav: 20, friction: 3 });
      c.g.update(dt, c.grounded);
      this._place(c);
      if (c.golden && Math.random() < 0.2) m.fx.glow(c.pos.x + rand(-0.3, 0.3), c.pos.y + rand(-0.1, 0.5), 0.5, 0.3, new THREE.Color(1, 0.85, 0.3), 0.4, 1.5);
    }
  }
  _place(c) {
    const r = c.pos.length() || 1;
    c.g.root.position.set(c.pos.x - c.pos.x / r * 0.3, c.pos.y - c.pos.y / r * 0.3, 0);
    orient(c.g.root, c.pos.x, c.pos.y);
    const yaw = c.dir > 0 ? Math.PI / 2 - 0.5 : -Math.PI / 2 + 0.5;
    c.g.inner.rotation.y += angleDiff(c.g.inner.rotation.y, yaw) * 0.2;
    if (c.hurtT > 0) c.g.inner.rotation.z = Math.sin(c.t * 50) * 0.2; else c.g.inner.rotation.z = 0;
  }
  dispose() { for (const c of this.list) this.m.root.remove(c.g.root); this.list = []; }
}

// ---------------------------------------------------------------------------
//  Thrown dynamite
// ---------------------------------------------------------------------------
export class Bombs {
  constructor(m) {
    this.m = m;
    this.pool = [];
    this.list = [];
    for (let i = 0; i < 6; i++) { const b = buildBomb(); b.group.visible = false; m.root.add(b.group); this.pool.push(b); }
  }
  throw(x, y, dx, dy, vx0, vy0) {
    const model = this.pool.find((b) => !b.group.visible);
    if (!model) return false;
    model.group.visible = true;
    const l = Math.hypot(dx, dy) || 1;
    const sp = 11;
    const b = { model, pos: new THREE.Vector2(x, y), vel: new THREE.Vector2(dx / l * sp + vx0 * 0.5, dy / l * sp + vy0 * 0.5), fuse: 1.5, t: 0, spin: rand(8, 14) * (dx > 0 ? -1 : 1) };
    const r = Math.hypot(x, y) || 1; b.vel.x += x / r * 3; b.vel.y += y / r * 3;
    this.list.push(b);
    this.m.audio.whoosh(0.8);
    return true;
  }
  update(dt) {
    const m = this.m;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const b = this.list[i];
      b.t += dt; b.fuse -= dt;
      const imp = stepBody(b, dt, m.terrain, 0.18, { coreR: m.coreR, bounce: 0.45, friction: 4 });
      if (imp > 2.5) m.audio.thud(Math.min(0.3, imp * 0.03));
      if (b.grounded) b.spin *= Math.exp(-5 * dt);
      b.model.group.position.set(b.pos.x, b.pos.y, 0.15);
      b.model.group.rotation.z += b.spin * dt;
      const blink = Math.sin(b.t * (20 + (1.5 - b.fuse) * 30)) > 0;
      b.model.spark.visible = blink;
      b.model.group.scale.setScalar(1.15 + Math.max(0, 0.35 - b.fuse) * 1.2);
      if (Math.random() < 0.7) { const sp = new THREE.Vector3(); b.model.spark.getWorldPosition(sp); m.fx.spark(sp.x, sp.y, sp.z, rand(-2, 2), rand(-2, 2), new THREE.Color(1, 0.75, 0.3), 0.25, 0.05, 0); }
      m.audio.fuse();
      if (b.fuse <= 0) {
        b.model.group.visible = false;
        this.list.splice(i, 1);
        m.explode(b.pos.x, b.pos.y, m.bombRadius, 3.6 + m.level * 0.12, { tier: 99, coreDmg: 0.1 + m.bombPowerLvl * 0.025, source: 'bomb' });
      }
    }
  }
  dispose() { for (const b of this.pool) this.m.root.remove(b.group); }
}

// ---------------------------------------------------------------------------
//  Helpers: orbiting satellites & the Dig Buddy drone
// ---------------------------------------------------------------------------
function makeBeam(color) {
  const mat = new THREE.MeshBasicMaterial({ map: Tex.glow(), color: color.clone().multiplyScalar(3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
  const g = new THREE.PlaneGeometry(1, 1); g.translate(0.5, 0, 0);
  const core = new THREE.Mesh(g, mat);
  core.renderOrder = 20; core.frustumCulled = false;
  return core;
}
function setBeam(beam, x0, y0, z0, x1, y1, z1, width) {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  beam.position.set(x0, y0, (z0 + z1) / 2);
  beam.rotation.set(0, 0, Math.atan2(dy, dx));
  beam.scale.set(len, width, 1);
}

export class Helpers {
  constructor(m, nSats, satPower, droneLvl) {
    this.m = m;
    this.sats = [];
    this.group = new THREE.Group();
    m.root.add(this.group);
    for (let i = 0; i < nSats; i++) {
      const s = buildSatellite();
      s.group.scale.setScalar(0.9);
      const beam = makeBeam(new THREE.Color(1, 0.2, 0.3));
      this.group.add(s.group, beam);
      this.sats.push({ model: s, beam, a: (i / Math.max(1, nSats)) * Math.PI * 2, cd: 1 + i * 0.35, beamT: 0, hx: 0, hy: 0, alt: rand(4.5, 6.5), speed: rand(0.09, 0.13) * (i % 2 ? -1 : 1) });
    }
    this.satPower = satPower;
    this.drone = null;
    if (droneLvl > 0) {
      const d = buildDrone();
      d.group.scale.setScalar(0.85);
      const beam = makeBeam(new THREE.Color(0.2, 0.9, 1));
      this.group.add(d.group, beam);
      this.drone = { model: d, beam, lvl: droneLvl, pos: new THREE.Vector2(m.player.pos.x, m.player.pos.y), vel: new THREE.Vector2(), cd: 1.2, beamT: 0, hx: 0, hy: 0, t: 0, target: -1 };
    }
  }
  update(dt) {
    const m = this.m, T = m.terrain, R = m.gen.R;
    const hit = { x: 0, y: 0, t: 0 };
    for (const s of this.sats) {
      s.a += s.speed * dt * (12 / (R + s.alt));
      const rr = R + s.alt;
      const x = Math.cos(s.a) * rr, y = Math.sin(s.a) * rr;
      s.model.group.position.set(x, y, 2.4);
      s.model.group.rotation.set(0.3, 0, s.a + Math.PI / 2);
      s.model.blink.visible = Math.sin(m.time * 6 + s.a) > 0.6;
      s.cd -= dt;
      if (s.cd <= 0 && m.state === 'play') {
        s.cd = rand(0.9, 1.4) / Math.sqrt(this.satPower);
        const aim = s.a + Math.PI + rand(-0.35, 0.35);
        const dx = Math.cos(aim), dy = Math.sin(aim);
        if (T.raycast(x, y, dx, dy, rr * 1.2, hit)) {
          s.hx = hit.x; s.hy = hit.y; s.beamT = 0.16;
          m.helperDig(hit.x + dx * 0.25, hit.y + dy * 0.25, 0.85, 0.9 * this.satPower, Math.min(7, 2 + Math.floor(this.satPower)), 'sat');
          m.audio.laserPew();
        }
      }
      if (s.beamT > 0) {
        s.beamT -= dt;
        const mp = new THREE.Vector3(); s.model.muzzle.getWorldPosition(mp);
        setBeam(s.beam, mp.x, mp.y, mp.z, s.hx, s.hy, 1.0, 0.35 * (0.6 + Math.random() * 0.4));
        s.beam.material.opacity = Math.min(1, s.beamT * 10);
        s.model.cannon.lookAt(s.hx, s.hy, 1);
      } else s.beam.material.opacity = 0;
    }
    const d = this.drone;
    if (d) {
      const P = m.player;
      d.t += dt;
      const up = P.up;
      const tx = P.pos.x + up.x * 2.0 + P.right.x * -1.1 * P.side, ty = P.pos.y + up.y * 2.0 + P.right.y * -1.1 * P.side;
      d.vel.x += (tx - d.pos.x) * 14 * dt; d.vel.y += (ty - d.pos.y) * 14 * dt;
      d.vel.multiplyScalar(Math.exp(-5 * dt));
      d.pos.addScaledVector(d.vel, dt);
      const bob = Math.sin(d.t * 3) * 0.1;
      d.model.group.position.set(d.pos.x + up.x * bob, d.pos.y + up.y * bob, 1.7);
      d.model.group.rotation.set(0, 0, P.root.rotation.z + clamp(-d.vel.dot(P.right) * 0.06, -0.4, 0.4));
      for (const r of d.model.rotors) r.rotation.y += dt * 40;
      d.model.pilot.update(dt);
      d.cd -= dt;
      if (d.cd <= 0 && m.state === 'play') {
        d.cd = Math.max(0.35, 1.15 - d.lvl * 0.15);
        // nearest visible embedded ore within reach of the player
        const k = m.nearestOre(P.pos.x, P.pos.y, 5 + d.lvl * 0.6);
        if (k >= 0) {
          const ox = T.sx(k % T.N), oy = T.sy((k / T.N) | 0);
          d.hx = ox; d.hy = oy; d.beamT = 0.2;
          m.helperDig(ox, oy, 0.55, 0.8 + d.lvl * 0.45, 2 + d.lvl, 'drone');
          m.audio.laserPew();
          d.model.pilot.say(0.4);
        }
      }
      if (d.beamT > 0) {
        d.beamT -= dt;
        const lp = new THREE.Vector3(); d.model.lens.getWorldPosition(lp);
        setBeam(d.beam, lp.x, lp.y, lp.z, d.hx, d.hy, ZF, 0.25 * (0.6 + Math.random() * 0.4));
        d.beam.material.opacity = Math.min(1, d.beamT * 10);
      } else d.beam.material.opacity = 0;
    }
  }
  dispose() { this.m.root.remove(this.group); }
}

