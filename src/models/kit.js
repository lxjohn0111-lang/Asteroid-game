// Small modelling DSL used to assemble every procedural model in the game.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const gcache = new Map();
function cg(key, fn) { if (!gcache.has(key)) gcache.set(key, fn()); return gcache.get(key); }

export const G = {
  sphere: (r = 1, w = 32, h = 24) => cg(`s${r},${w},${h}`, () => new THREE.SphereGeometry(r, w, h)),
  hemi: (r = 1, w = 32, h = 12) => cg(`hemi${r},${w},${h}`, () => new THREE.SphereGeometry(r, w, h, 0, Math.PI * 2, 0, Math.PI / 2)),
  box: (w, h, d) => cg(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)),
  rbox: (w, h, d, r = 0.05, seg = 3) => cg(`rb${w},${h},${d},${r},${seg}`, () => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) / 2 - 1e-4))),
  cyl: (rt, rb, h, seg = 24, open = false) => cg(`c${rt},${rb},${h},${seg},${open}`, () => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open)),
  cone: (r, h, seg = 24) => cg(`cn${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)),
  torus: (r, t, rs = 12, ts = 32, arc = Math.PI * 2) => cg(`t${r},${t},${rs},${ts},${arc}`, () => new THREE.TorusGeometry(r, t, rs, ts, arc)),
  capsule: (r, len, cs = 6, rs = 16) => cg(`cap${r},${len},${cs},${rs}`, () => new THREE.CapsuleGeometry(r, len, cs, rs)),
  ico: (r, d = 0) => cg(`ico${r},${d}`, () => new THREE.IcosahedronGeometry(r, d)),
  octa: (r, d = 0) => cg(`oct${r},${d}`, () => new THREE.OctahedronGeometry(r, d)),
  dodeca: (r, d = 0) => cg(`dod${r},${d}`, () => new THREE.DodecahedronGeometry(r, d)),
  lathe: (key, pts, seg = 32) => cg(`l${key}`, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg)),
  tube: (key, pts, r, seg = 32, rs = 8, closed = false) => cg(`tb${key}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), seg, r, rs, closed)),
  extrude: (key, shapeFn, opts) => cg(`ex${key}`, () => { const g = new THREE.ExtrudeGeometry(shapeFn(), { curveSegments: 16, ...opts }); g.center(); return g; }),
  plane: (w, h) => cg(`p${w},${h}`, () => new THREE.PlaneGeometry(w, h)),
  circle: (r, seg = 32) => cg(`ci${r},${seg}`, () => new THREE.CircleGeometry(r, seg)),
  ring: (r1, r2, seg = 32) => cg(`ri${r1},${r2},${seg}`, () => new THREE.RingGeometry(r1, r2, seg)),
  custom: (key, fn) => cg(`cu${key}`, fn),
};

// mesh(geo, mat, {p, r, s, cast, recv})
export function mesh(geo, mat, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  if (o.p) m.position.set(...o.p);
  if (o.r) m.rotation.set(...o.r);
  if (o.s !== undefined) { if (Array.isArray(o.s)) m.scale.set(...o.s); else m.scale.setScalar(o.s); }
  m.castShadow = o.cast !== false;
  m.receiveShadow = o.recv !== false;
  if (o.name) m.name = o.name;
  return m;
}
export function group(children = [], o = {}) {
  const g = new THREE.Group();
  for (const c of children) if (c) g.add(c);
  if (o.p) g.position.set(...o.p);
  if (o.r) g.rotation.set(...o.r);
  if (o.s !== undefined) { if (Array.isArray(o.s)) g.scale.set(...o.s); else g.scale.setScalar(o.s); }
  if (o.name) g.name = o.name;
  return g;
}
// radial array of a builder
export function radial(n, r, fn, axis = 'y') {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = fn(i, a);
    if (axis === 'y') { c.position.x += Math.cos(a) * r; c.position.z += Math.sin(a) * r; }
    else if (axis === 'z') { c.position.x += Math.cos(a) * r; c.position.y += Math.sin(a) * r; }
    else { c.position.y += Math.cos(a) * r; c.position.z += Math.sin(a) * r; }
    g.add(c);
  }
  return g;
}
export function setShadows(obj, cast = true, recv = true) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = recv; } });
  return obj;
}
// Displaced rock geometry (unique per seed)
export function rockGeo(r, detail = 2, rough = 0.25, seed = 1, squash = [1, 1, 1]) {
  return cg(`rock${r},${detail},${rough},${seed},${squash}`, () => {
    let g = new THREE.IcosahedronGeometry(r, detail);
    const p = g.attributes.position; const v = new THREE.Vector3();
    const f = (x, y, z) => Math.sin(x * 3.1 + seed) * Math.sin(y * 2.7 + seed * 1.7) * Math.sin(z * 3.3 + seed * 0.3) + 0.5 * Math.sin(x * 7.1 - seed) * Math.sin(y * 6.3 + seed) * Math.sin(z * 5.9);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = v.clone().normalize();
      const d = 1 + rough * f(n.x / r * r, n.y, n.z);
      p.setXYZ(i, v.x * d * squash[0], v.y * d * squash[1], v.z * d * squash[2]);
    }
    g.computeVertexNormals();
    return g;
  });
}
// Brilliant-cut style gem
export function gemGeo(r = 0.2, h = 0.26, facets = 8) {
  return cg(`gem${r},${h},${facets}`, () => {
    const pts = [[0, -h * 0.62], [r, 0], [r * 0.62, h * 0.38 * 0.6], [0, h * 0.38 * 0.6]];
    const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), facets);
    return g.toNonIndexed();
  });
}
export function crystalGeo(r = 0.08, h = 0.4, sides = 6) {
  return cg(`cry${r},${h},${sides}`, () => {
    const pts = [[0, 0], [r, 0.02], [r, h * 0.75], [0, h]];
    const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), sides);
    return g.toNonIndexed();
  });
}
