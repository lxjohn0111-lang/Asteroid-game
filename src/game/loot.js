// ============================================================================
//  Embedded ore veins (instanced) + flying loot pickups with magnet physics.
// ============================================================================
import * as THREE from 'three';
import { oreAssets } from '../models/ores.js';
import { ORES } from '../data.js';
import { ISO, ZF } from '../world/terrain.js';
import { rand } from '../core/util.js';
import { hash2 } from '../core/noise.js';

const COIN = ORES.length; // pickup type index for coins

let coinAsset = null;
function coinGeo() {
  if (coinAsset) return coinAsset;
  const g = new THREE.CylinderGeometry(0.13, 0.13, 0.035, 24);
  g.rotateX(Math.PI / 2);
  const rim = new THREE.TorusGeometry(0.125, 0.012, 6, 24);
  const merged = g; void rim;
  coinAsset = { geo: merged, mat: new THREE.MeshStandardMaterial({ color: 0xffcf40, metalness: 1, roughness: 0.18, emissive: 0x3a2200, envMapIntensity: 1.6 }) };
  return coinAsset;
}

export class EmbeddedOres {
  constructor(scene, terrain) {
    this.terrain = terrain;
    this.scene = scene;
    const assets = oreAssets();
    const counts = new Array(ORES.length).fill(0);
    const T = terrain;
    for (let k = 0; k < T.ore.length; k++) if (T.ore[k]) counts[T.ore[k]]++;
    this.meshes = [null];
    this.inst = new Int32Array(T.ore.length).fill(-1);
    this.samplesOf = [null];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let t = 1; t < ORES.length; t++) {
      if (!counts[t]) { this.meshes.push(null); this.samplesOf.push([]); continue; }
      const im = new THREE.InstancedMesh(assets[t].geo, assets[t].mat, counts[t]);
      im.castShadow = false; im.receiveShadow = true;
      this.meshes.push(im); this.samplesOf.push([]);
      scene.add(im);
    }
    const idx = new Array(ORES.length).fill(0);
    for (let k = 0; k < T.ore.length; k++) {
      const t = T.ore[k];
      if (!t) continue;
      const i = k % T.N, j = (k / T.N) | 0;
      const h = hash2(i, j), h2 = hash2(j + 5, i + 9);
      p.set(T.sx(i) + (h - 0.5) * 0.2, T.sy(j) + (h2 - 0.5) * 0.2, ZF + T.capH[k] - 0.02);
      e.set(h * 6.28, h2 * 6.28, (h + h2) * 3.1);
      q.setFromEuler(e);
      const sc = 0.85 + h * 0.5;
      s.set(sc, sc, sc);
      m.compose(p, q, s);
      const im = this.meshes[t];
      im.setMatrixAt(idx[t], m);
      this.inst[k] = idx[t];
      this.samplesOf[t].push(k);
      idx[t]++;
    }
    for (const im of this.meshes) if (im) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); }
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this.twinkleT = 0;
  }
  remove(k) {
    const t = this.terrain.ore[k];
    if (!t || this.inst[k] < 0) return;
    const im = this.meshes[t];
    im.setMatrixAt(this.inst[k], this.zero);
    im.instanceMatrix.needsUpdate = true;
    this.inst[k] = -1;
  }
  // gems twinkle with little star glints
  twinkle(dt, fx, cx, cy) {
    this.twinkleT -= dt;
    if (this.twinkleT > 0) return;
    this.twinkleT = 0.06;
    const T = this.terrain;
    for (let t = 7; t < ORES.length; t++) {
      const list = this.samplesOf[t];
      if (!list.length) continue;
      const k = list[(Math.random() * list.length) | 0];
      if (this.inst[k] < 0 || T.D[k] < ISO) continue;
      const x = T.sx(k % T.N), y = T.sy((k / T.N) | 0);
      if (Math.abs(x - cx) > 14 || Math.abs(y - cy) > 14) continue;
      const c = new THREE.Color(ORES[t].color);
      fx.glow(x + rand(-0.1, 0.1), y + rand(-0.1, 0.1), ZF + 0.15, 0.5, c, 0.35, 2.2);
    }
  }
  dispose() { for (const im of this.meshes) if (im) { this.scene.remove(im); im.dispose(); } }
}

export class Pickups {
  constructor(scene) {
    this.scene = scene;
    const assets = oreAssets();
    this.meshes = [null];
    const cap = 160;
    for (let t = 1; t <= COIN; t++) {
      const a = t === COIN ? coinGeo() : assets[t];
      const im = new THREE.InstancedMesh(a.geo, a.mat, cap);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = true; im.frustumCulled = false; im.count = 0;
      scene.add(im);
      this.meshes.push(im);
    }
    this.cap = cap;
    this.list = [];
    this.free = [];
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._p = new THREE.Vector3(); this._s = new THREE.Vector3();
    this.counts = new Array(COIN + 1).fill(0);
  }
  static get COIN() { return COIN; }

  spawn(type, x, y, vx, vy, value, opts = {}) {
    if (this.list.length > 700) return null;
    const p = this.free.pop() || {};
    p.type = type; p.x = x; p.y = y; p.z = opts.z ?? 0.6; p.vx = vx; p.vy = vy; p.vz = rand(-1, 2);
    p.rx = rand(0, 6); p.ry = rand(0, 6); p.sx = rand(-6, 6); p.sy = rand(-6, 6);
    p.age = 0; p.value = value; p.auto = !!opts.auto; p.delay = opts.delay ?? 0.3; p.dead = false; p.scale = opts.scale ?? 1; p.eaten = false;
    this.list.push(p);
    return p;
  }

  update(dt, terrain, player, magnetRange, onCollect, fx) {
    const px = player.pos.x, py = player.pos.y;
    const N = { x: 0, y: 0 };
    for (const p of this.list) {
      p.age += dt;
      const dx = px - p.x, dy = py - p.y;
      const d = Math.hypot(dx, dy);
      const attract = p.age > p.delay && (p.auto || d < magnetRange) && player.alive;
      if (attract) {
        const pull = (p.auto ? 34 : 26) + p.age * 14;
        p.vx += (dx / (d || 1)) * pull * dt; p.vy += (dy / (d || 1)) * pull * dt;
        const damp = Math.exp(-3.5 * dt); p.vx *= damp; p.vy *= damp;
        p.z += (0.4 - p.z) * Math.min(1, 6 * dt);
        if (p.auto && fx && Math.random() < 0.35) fx.glow(p.x, p.y, p.z, 0.35, new THREE.Color(ORES[p.type] ? ORES[p.type].color : 0xffcf40), 0.25, 1.6);
      } else {
        const r = Math.hypot(p.x, p.y) || 1;
        p.vx -= (p.x / r) * 16 * dt; p.vy -= (p.y / r) * 16 * dt;
        p.z += (0.5 - p.z) * Math.min(1, 2 * dt);
      }
      let nx = p.x + p.vx * dt, ny = p.y + p.vy * dt;
      if (!attract && terrain.densityAt(nx, ny) >= ISO) {
        terrain.normalAt(nx, ny, N);
        if (N.x === 0 && N.y === 0) { const r = Math.hypot(p.x, p.y) || 1; N.x = p.x / r; N.y = p.y / r; }
        const vn = p.vx * N.x + p.vy * N.y;
        if (vn < 0) { p.vx -= 1.45 * vn * N.x; p.vy -= 1.45 * vn * N.y; p.vx *= 0.6; p.vy *= 0.6; p.sx *= 0.7; p.sy *= 0.7; }
        nx = p.x; ny = p.y;
        if (terrain.densityAt(p.x, p.y) >= ISO) { p.x += N.x * 0.08; p.y += N.y * 0.08; }
      }
      p.x = nx; p.y = ny;
      p.rx += p.sx * dt; p.ry += p.sy * dt;
      if (attract && d < 0.62) { p.dead = true; onCollect(p); }
    }
    // compact + render
    this.counts.fill(0);
    let w = 0;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i];
      if (p.dead) { this.free.push(p); continue; }
      this.list[w++] = p;
      const im = this.meshes[p.type];
      const c = this.counts[p.type];
      if (c >= this.cap) continue;
      this._e.set(p.rx, p.ry, 0); this._q.setFromEuler(this._e);
      const pop = Math.min(1, p.age * 6) * p.scale * (p.type === COIN ? 1 : 1.1);
      this._p.set(p.x, p.y, p.z); this._s.set(pop, pop, pop);
      this._m.compose(this._p, this._q, this._s);
      im.setMatrixAt(c, this._m);
      this.counts[p.type] = c + 1;
    }
    this.list.length = w;
    for (let t = 1; t <= COIN; t++) { const im = this.meshes[t]; im.count = this.counts[t]; if (this.counts[t]) im.instanceMatrix.needsUpdate = true; }
  }
  clear() { for (const p of this.list) this.free.push(p); this.list.length = 0; for (let t = 1; t <= COIN; t++) this.meshes[t].count = 0; }
}
