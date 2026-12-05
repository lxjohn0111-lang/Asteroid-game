// ============================================================================
//  Effects: GPU point particles, physical rock debris, shockwaves, FX lights,
//  world-anchored floating text.
// ============================================================================
import * as THREE from 'three';
import { rockGeo } from '../models/kit.js';
import { Tex } from '../render/textures.js';
import { rand, clamp } from '../core/util.js';
import { ISO } from '../world/terrain.js';

const PVS = /* glsl */`
attribute float aSize; attribute vec4 aColor; attribute float aRot;
uniform float uScale;
varying vec4 vColor; varying float vRot;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  vColor = aColor; vRot = aRot;
}`;
const PFS_SOFT = /* glsl */`
uniform sampler2D tMap; uniform float uAdd;
varying vec4 vColor; varying float vRot;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float s = sin(vRot), co = cos(vRot);
  c = vec2(c.x * co - c.y * s, c.x * s + c.y * co) + 0.5;
  vec4 t = texture2D(tMap, c);
  float a = t.a * vColor.a;
  if (a < 0.003) discard;
  gl_FragColor = uAdd > 0.5 ? vec4(vColor.rgb * a, 1.0) : vec4(vColor.rgb * t.rgb, a);
}`;

class PointPool {
  constructor(n, additive, map) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.size = new Float32Array(n);
    this.rot = new Float32Array(n);
    this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n);
    this.max = new Float32Array(n);
    this.s0 = new Float32Array(n); this.s1 = new Float32Array(n);
    this.a0 = new Float32Array(n);
    this.grav = new Float32Array(n);
    this.drag = new Float32Array(n);
    this.spin = new Float32Array(n);
    this.base = new Float32Array(n * 3);
    this.cursor = 0;
    const g = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage);
    this.aRot = new THREE.BufferAttribute(this.rot, 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos); g.setAttribute('aColor', this.aCol); g.setAttribute('aSize', this.aSize); g.setAttribute('aRot', this.aRot);
    this.uniforms = { uScale: { value: 600 }, tMap: { value: map }, uAdd: { value: additive ? 1 : 0 } };
    const m = new THREE.ShaderMaterial({ vertexShader: PVS, fragmentShader: PFS_SOFT, uniforms: this.uniforms, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 20 : 15;
    this.active = 0;
  }
  emit(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav = 0, drag = 0, spin = 0) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.n;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life; this.max[i] = life; this.s0[i] = s0; this.s1[i] = s1;
    this.base[i * 3] = r; this.base[i * 3 + 1] = g; this.base[i * 3 + 2] = b; this.a0[i] = a;
    this.grav[i] = grav; this.drag[i] = drag; this.spin[i] = spin; this.rot[i] = Math.random() * 6.28;
  }
  update(dt) {
    const n = this.n;
    for (let i = 0; i < n; i++) {
      let l = this.life[i];
      if (l <= 0) { if (this.size[i] !== 0) { this.size[i] = 0; this.col[i * 4 + 3] = 0; } continue; }
      l -= dt; this.life[i] = l;
      const t = 1 - Math.max(0, l) / this.max[i];
      const o = i * 3;
      const x = this.pos[o], y = this.pos[o + 1];
      const g = this.grav[i];
      if (g !== 0) {
        const d = Math.hypot(x, y) || 1;
        this.vel[o] -= (x / d) * g * dt; this.vel[o + 1] -= (y / d) * g * dt;
      }
      const dr = Math.exp(-this.drag[i] * dt);
      this.vel[o] *= dr; this.vel[o + 1] *= dr; this.vel[o + 2] *= dr;
      this.pos[o] += this.vel[o] * dt; this.pos[o + 1] += this.vel[o + 1] * dt; this.pos[o + 2] += this.vel[o + 2] * dt;
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * t;
      this.rot[i] += this.spin[i] * dt;
      const fade = t < 0.1 ? t / 0.1 : 1 - (t - 0.1) / 0.9;
      this.col[i * 4] = this.base[o]; this.col[i * 4 + 1] = this.base[o + 1]; this.col[i * 4 + 2] = this.base[o + 2];
      this.col[i * 4 + 3] = this.a0[i] * Math.max(0, fade);
    }
    this.aPos.needsUpdate = true; this.aCol.needsUpdate = true; this.aSize.needsUpdate = true; this.aRot.needsUpdate = true;
  }
  clear() { this.life.fill(0); }
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.add = new PointPool(2600, true, Tex.glow());
    this.soft = new PointPool(1600, false, Tex.smoke());
    this.dust = new PointPool(1600, false, Tex.glow());
    scene.add(this.add.points, this.soft.points, this.dust.points);
    // debris
    this.debrisN = 420;
    const geo = rockGeo(0.12, 0, 0.35, 5);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.05, flatShading: true });
    this.debris = new THREE.InstancedMesh(geo, mat, this.debrisN);
    this.debris.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debris.castShadow = true; this.debris.receiveShadow = false;
    this.debris.frustumCulled = false;
    this.dCol = new THREE.Color();
    for (let i = 0; i < this.debrisN; i++) this.debris.setColorAt(i, this.dCol.setRGB(0.5, 0.5, 0.5));
    this.dState = [];
    for (let i = 0; i < this.debrisN; i++) this.dState.push({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, sx: 0, sy: 0, sz: 0, s: 1 });
    this.dCursor = 0;
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._v = new THREE.Vector3(); this._sc = new THREE.Vector3();
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.debrisN; i++) this.debris.setMatrixAt(i, this.zero);
    scene.add(this.debris);
    // shockwave rings
    this.rings = [];
    const ringMat = new THREE.MeshBasicMaterial({ map: Tex.ring(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), ringMat.clone());
      m.visible = false; m.renderOrder = 25;
      scene.add(m);
      this.rings.push({ m, life: 0, max: 1, size: 1 });
    }
    // fx lights (constant count — never added/removed to avoid shader recompiles)
    this.lights = [];
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xffaa66, 0, 10, 2);
      scene.add(l);
      this.lights.push({ l, life: 0, max: 1, peak: 0 });
    }
    this.terrain = null;
  }

  setScale(h, fov) { const s = h / (2 * Math.tan((fov * Math.PI) / 360)); this.add.uniforms.uScale.value = s; this.soft.uniforms.uScale.value = s; this.dust.uniforms.uScale.value = s; }

  spark(x, y, z, vx, vy, color, life = 0.4, size = 0.12, grav = 8) {
    const c = color;
    this.add.emit(x, y, z, vx, vy, rand(-1, 1), life, size, size * 0.3, c.r * 2.2, c.g * 2.2, c.b * 2.2, 1, grav, 1.5, 0);
  }
  glow(x, y, z, size, color, life = 0.3, intensity = 2) {
    this.add.emit(x, y, z, 0, 0, 0, life, size, size * 1.6, color.r * intensity, color.g * intensity, color.b * intensity, 1, 0, 0, 0);
  }
  puff(x, y, z, vx, vy, size, color, life = 1.2, alpha = 0.6) {
    this.soft.emit(x, y, z, vx, vy, rand(-0.3, 0.3), life, size * 0.5, size, color.r, color.g, color.b, alpha, 0.5, 2.2, rand(-1, 1));
  }
  mote(x, y, z, vx, vy, size, color, life = 0.8, alpha = 0.8, grav = 4) {
    this.dust.emit(x, y, z, vx, vy, rand(-0.5, 0.5), life, size, size * 0.2, color.r, color.g, color.b, alpha, grav, 1.0, 0);
  }

  debrisBurst(x, y, nx, ny, count, color, speed = 4, size = 1) {
    for (let k = 0; k < count; k++) {
      const d = this.dState[this.dCursor];
      const idx = this.dCursor;
      this.dCursor = (this.dCursor + 1) % this.debrisN;
      const a = Math.atan2(ny, nx) + rand(-1.1, 1.1);
      const sp = speed * rand(0.4, 1.2);
      d.x = x + rand(-0.2, 0.2); d.y = y + rand(-0.2, 0.2); d.z = rand(0.2, 1.1);
      d.vx = Math.cos(a) * sp; d.vy = Math.sin(a) * sp; d.vz = rand(-1, 2.5);
      d.rx = rand(0, 6); d.ry = rand(0, 6); d.rz = rand(0, 6);
      d.sx = rand(-8, 8); d.sy = rand(-8, 8); d.sz = rand(-8, 8);
      d.s = size * rand(0.45, 1.25);
      d.life = d.max = rand(1.2, 2.6);
      this.dCol.setRGB(color.r * rand(0.75, 1.15), color.g * rand(0.75, 1.15), color.b * rand(0.75, 1.15));
      this.debris.setColorAt(idx, this.dCol);
    }
    if (this.debris.instanceColor) this.debris.instanceColor.needsUpdate = true;
  }

  shockwave(x, y, size, color = 0xffffff, life = 0.5) {
    const r = this.rings.find((q) => q.life <= 0) || this.rings[0];
    r.m.position.set(x, y, 1.3);
    r.m.material.color.set(color);
    r.life = r.max = life; r.size = size;
    r.m.visible = true;
  }
  flashLight(x, y, color, intensity = 40, life = 0.35, dist = 10) {
    const L = this.lights.reduce((a, b) => (a.life < b.life ? a : b));
    L.l.position.set(x, y, 2.2);
    L.l.color.set(color); L.l.distance = dist;
    L.life = L.max = life; L.peak = intensity;
  }

  explosion(x, y, radius, color = new THREE.Color(1, 0.55, 0.2)) {
    const n = Math.round(18 + radius * 10);
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), s = rand(2, 9) * radius * 0.6;
      this.add.emit(x, y, rand(0.4, 1.6), Math.cos(a) * s, Math.sin(a) * s, rand(-2, 3), rand(0.25, 0.6), rand(0.5, 1.2) * radius * 0.5, 0.05, color.r * 2.2, color.g * 1.8, color.b * 1.5, 1, 0, 3, 0);
    }
    for (let i = 0; i < 10 + radius * 3; i++) {
      const a = rand(0, Math.PI * 2), s = rand(0.5, 3) * radius * 0.5;
      this.soft.emit(x, y, rand(0.5, 1.5), Math.cos(a) * s, Math.sin(a) * s, rand(0, 1), rand(1.2, 2.4), radius * 0.5, radius * 1.4, 0.22, 0.2, 0.2, 0.75, 0, 1.5, rand(-1, 1));
    }
    for (let i = 0; i < 26; i++) {
      const a = rand(0, Math.PI * 2), s = rand(6, 16);
      this.spark(x, y, 1.2, Math.cos(a) * s, Math.sin(a) * s, color, rand(0.3, 0.8), 0.14, 10);
    }
    this.glow(x, y, 1.4, radius * 2.2, color, 0.3, 2);
    this.shockwave(x, y, radius * 3.2, color.getHex(), 0.45);
    this.flashLight(x, y, color, 22 * Math.min(2, radius / 2), 0.4, radius * 4);
  }

  update(dt) {
    this.add.update(dt); this.soft.update(dt); this.dust.update(dt);
    // debris physics
    const T = this.terrain;
    let any = false;
    for (let i = 0; i < this.debrisN; i++) {
      const d = this.dState[i];
      if (d.life <= 0) continue;
      any = true;
      d.life -= dt;
      if (d.life <= 0) { this.debris.setMatrixAt(i, this.zero); continue; }
      const r = Math.hypot(d.x, d.y) || 1;
      const g = 18;
      d.vx -= (d.x / r) * g * dt; d.vy -= (d.y / r) * g * dt;
      d.vz -= d.z > 0.2 ? 6 * dt : -2 * dt;
      let nx = d.x + d.vx * dt, ny = d.y + d.vy * dt;
      if (T && T.densityAt(nx, ny) >= ISO && d.z > -0.8 && d.z < 1.1) {
        const n = { x: 0, y: 0 };
        T.normalAt(nx, ny, n);
        if (n.x === 0 && n.y === 0) { n.x = d.x / r; n.y = d.y / r; }
        const vn = d.vx * n.x + d.vy * n.y;
        if (vn < 0) { d.vx -= 1.5 * vn * n.x; d.vy -= 1.5 * vn * n.y; d.vx *= 0.7; d.vy *= 0.7; d.sx *= 0.6; d.sy *= 0.6; }
        nx = d.x; ny = d.y;
      }
      d.x = nx; d.y = ny; d.z += d.vz * dt;
      if (d.z < -0.9) { d.z = -0.9; d.vz = Math.abs(d.vz) * 0.3; }
      d.rx += d.sx * dt; d.ry += d.sy * dt; d.rz += d.sz * dt;
      const sc = d.s * clamp(d.life / 0.5, 0, 1);
      this._e.set(d.rx, d.ry, d.rz); this._q.setFromEuler(this._e); this._v.set(d.x, d.y, d.z); this._sc.set(sc, sc, sc);
      this._m.compose(this._v, this._q, this._sc);
      this.debris.setMatrixAt(i, this._m);
    }
    if (any) this.debris.instanceMatrix.needsUpdate = true;
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const t = 1 - Math.max(0, r.life) / r.max;
      const s = r.size * (0.2 + 0.8 * Math.pow(t, 0.5));
      r.m.scale.set(s, s, s);
      r.m.material.opacity = (1 - t) * 0.9;
      if (r.life <= 0) r.m.visible = false;
    }
    for (const L of this.lights) {
      if (L.life <= 0) { L.l.intensity = 0; continue; }
      L.life -= dt;
      L.l.intensity = L.peak * Math.max(0, L.life / L.max);
    }
  }
  faceCamera(cam) { for (const r of this.rings) if (r.m.visible) r.m.quaternion.copy(cam.quaternion); }
  clear() {
    this.add.clear(); this.soft.clear(); this.dust.clear();
    for (let i = 0; i < this.debrisN; i++) { this.dState[i].life = 0; this.debris.setMatrixAt(i, this.zero); }
    this.debris.instanceMatrix.needsUpdate = true;
    for (const r of this.rings) { r.life = 0; r.m.visible = false; }
    for (const L of this.lights) { L.life = 0; L.l.intensity = 0; }
  }
}

// ---------------------------------------------------------------------------
// World-anchored floating text (HTML pool)
// ---------------------------------------------------------------------------
export class FloatText {
  constructor(container) {
    this.root = document.createElement('div');
    this.root.className = 'floaters';
    container.appendChild(this.root);
    this.pool = [];
    for (let i = 0; i < 48; i++) {
      const e = document.createElement('div');
      e.className = 'floater';
      e.style.display = 'none';
      this.root.appendChild(e);
      this.pool.push({ e, life: 0, max: 1, x: 0, y: 0, vy: 0, scale: 1 });
    }
    this.cursor = 0;
    this._v = new THREE.Vector3();
  }
  spawn(x, y, text, cls = '', life = 1.1, scale = 1) {
    const f = this.pool[this.cursor]; this.cursor = (this.cursor + 1) % this.pool.length;
    f.x = x + rand(-0.15, 0.15); f.y = y; f.life = f.max = life; f.scale = scale; f.vy = 1.6;
    f.e.textContent = text;
    f.e.className = 'floater ' + cls;
    f.e.style.display = 'block';
  }
  update(dt, camera, w, h, up) {
    for (const f of this.pool) {
      if (f.life <= 0) continue;
      f.life -= dt;
      if (f.life <= 0) { f.e.style.display = 'none'; continue; }
      f.x += up.x * f.vy * dt; f.y += up.y * f.vy * dt; f.vy *= Math.exp(-2.5 * dt);
      this._v.set(f.x, f.y, 1.2).project(camera);
      const sx = (this._v.x * 0.5 + 0.5) * w, sy = (-this._v.y * 0.5 + 0.5) * h;
      const t = 1 - f.life / f.max;
      const pop = t < 0.12 ? 0.6 + (t / 0.12) * 0.6 : t < 0.2 ? 1.2 - ((t - 0.12) / 0.08) * 0.2 : 1;
      f.e.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%) scale(${(pop * f.scale).toFixed(3)})`;
      f.e.style.opacity = t > 0.7 ? ((1 - t) / 0.3).toFixed(2) : '1';
    }
  }
  clear() { for (const f of this.pool) { f.life = 0; f.e.style.display = 'none'; } }
}
