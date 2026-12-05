// ============================================================================
//  36 collectible artifacts — each a unique procedural model (~0.8u size).
// ============================================================================
import * as THREE from 'three';
import { TeapotGeometry } from 'three/examples/jsm/geometries/TeapotGeometry.js';
import { G, mesh, group, rockGeo, crystalGeo } from './kit.js';
import { M, shared } from '../render/materials.js';
import { Tex } from '../render/textures.js';
import { glassHelmetMaterial } from './jelly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const P = (key, pts, r, seg = 40, rs = 10) => G.tube(key, pts, r, seg, rs);

function canvasMat(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, ...opts });
}

const B = {
  sock() {
    const tex = Tex.sockStripes(); tex.repeat.set(1, 3);
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
    return group([
      mesh(P('sock', [[0, 0.35, 0], [0, 0.05, 0], [0.04, -0.1, 0], [0.2, -0.17, 0], [0.33, -0.17, 0]], 0.1, 48, 16), m),
      mesh(G.sphere(0.1, 16, 12), M.matte(0xff4d6d, 0.9), { p: [0.33, -0.17, 0] }),
      mesh(G.torus(0.1, 0.025, 8, 24), M.matte(0xffffff, 0.9), { p: [0, 0.35, 0], r: [Math.PI / 2, 0, 0] }),
      mesh(G.sphere(0.05, 8, 6), M.matte(0x6b8e23, 1), { p: [0.15, -0.1, 0.08], s: [1, 0.6, 0.3] }),
    ]);
  },
  duck() {
    const y = M.plastic(0xffd21a, 0.25), o = M.plastic(0xff7a00, 0.3);
    const eye = group([mesh(G.sphere(0.035, 12, 8), M.plastic(0x050505, 0.1)), mesh(G.sphere(0.012, 6, 4), M.glow(0xffffff, 2), { p: [0.01, 0.012, 0.03] })]);
    return group([
      mesh(G.sphere(0.25, 28, 20), y, { s: [1.25, 0.85, 1] }),
      mesh(G.sphere(0.16, 24, 18), y, { p: [-0.2, 0.25, 0] }),
      mesh(G.sphere(0.07, 14, 10), o, { p: [-0.35, 0.23, 0], s: [1.3, 0.45, 1] }),
      mesh(G.cone(0.08, 0.16, 12), y, { p: [0.3, 0.1, 0], r: [0, 0, -1.2] }),
      mesh(G.sphere(0.12, 16, 12), y, { p: [0.02, 0.06, 0.2], s: [1.4, 0.7, 0.4] }),
      mesh(G.sphere(0.12, 16, 12), y, { p: [0.02, 0.06, -0.2], s: [1.4, 0.7, 0.4] }),
      group([eye], { p: [-0.29, 0.31, 0.08] }), group([eye.clone()], { p: [-0.29, 0.31, -0.08] }),
    ], { s: 1.15 });
  },
  dentures() {
    const gum = M.plastic(0xff8fa3, 0.2), tooth = M.plastic(0xfffbf0, 0.15);
    const g = new THREE.Group();
    for (const [yy, rot] of [[0.06, 0], [-0.06, Math.PI]]) {
      const jaw = new THREE.Group(); jaw.position.y = yy; jaw.rotation.x = rot === 0 ? -0.2 : 0.2;
      jaw.add(mesh(G.torus(0.25, 0.06, 12, 32, Math.PI), gum, { r: [Math.PI / 2, 0, 0], s: [1, 1, 0.7] }));
      for (let i = 0; i < 10; i++) {
        const a = (i / 9) * Math.PI;
        jaw.add(mesh(G.rbox(0.06, 0.09, 0.05, 0.02, 2), i === 2 ? M.gold() : tooth, { p: [Math.cos(a) * 0.25, rot === 0 ? -0.06 : 0.06, Math.sin(a) * 0.25], r: [0, -a + Math.PI / 2, 0] }));
      }
      g.add(jaw);
    }
    g.rotation.x = 0.4;
    return g;
  },
  remote() {
    const g = group([mesh(G.rbox(0.2, 0.7, 0.07, 0.05, 4), M.plastic(0x1a1c20, 0.4))]);
    g.add(mesh(G.cyl(0.035, 0.035, 0.02, 16), M.plastic(0xff2020, 0.3, { emissive: new THREE.Color(0.4, 0, 0) }), { p: [0, 0.26, 0.04], r: [Math.PI / 2, 0, 0] }));
    const cols = [0xd0d0d0, 0xd0d0d0, 0xd0d0d0, 0xff4040, 0x40ff40, 0xffff40, 0x4080ff];
    for (let i = 0; i < 12; i++) g.add(mesh(G.rbox(0.04, 0.03, 0.02, 0.008, 2), M.plastic(i < 9 ? 0x9aa0a6 : cols[i - 6], 0.4), { p: [-0.05 + (i % 3) * 0.05, 0.15 - Math.floor(i / 3) * 0.06, 0.04] }));
    g.add(mesh(G.cyl(0.05, 0.05, 0.02, 20), M.plastic(0x3a3d42, 0.4), { p: [0, -0.15, 0.04], r: [Math.PI / 2, 0, 0] }));
    g.add(mesh(G.rbox(0.07, 0.02, 0.06, 0.01, 2), M.glow(0xff3030, 2), { p: [0, 0.35, 0], cast: false }));
    g.rotation.z = 0.5;
    return g;
  },
  keys() {
    const brass = M.metal(0xd4a94a, 0.25), silver = M.chrome();
    const keyShape = () => { const s = new THREE.Shape(); s.absarc(0, 0, 0.07, 0, Math.PI * 2); const h = new THREE.Path(); h.absarc(0, 0.02, 0.02, 0, Math.PI * 2); s.holes.push(h); return s; };
    const mk = (mat, key) => group([
      mesh(G.extrude('keyhead', keyShape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 }), mat),
      mesh(G.box(0.3, 0.035, 0.022), mat, { p: [0.21, -0.01, 0] }),
      ...[0, 1, 2].map((i) => mesh(G.box(0.03, 0.03 + (i % 2) * 0.02, 0.022), mat, { p: [0.18 + i * 0.07, -0.04 - (i % 2) * 0.01, 0] })),
    ]);
    return group([
      mesh(G.torus(0.09, 0.012, 8, 28), silver, { p: [-0.1, 0.12, 0] }),
      group([mk(brass)], { p: [-0.05, 0.05, 0.02], r: [0, 0, -0.5] }),
      group([mk(silver)], { p: [-0.05, 0.05, -0.02], r: [0, 0.2, -1.4] }),
      mesh(G.rbox(0.16, 0.24, 0.05, 0.04, 3), M.plastic(0x15171a, 0.35), { p: [-0.2, -0.12, 0], r: [0, 0, 0.3] }),
      mesh(G.cyl(0.025, 0.025, 0.01, 12), M.plastic(0x9aa0a6, 0.4), { p: [-0.21, -0.08, 0.03], r: [Math.PI / 2, 0, 0] }),
      mesh(G.cyl(0.025, 0.025, 0.01, 12), M.plastic(0xff4040, 0.4), { p: [-0.18, -0.16, 0.03], r: [Math.PI / 2, 0, 0] }),
    ], { s: 1.3 });
  },
  earbud() {
    const w = M.plastic(0xffffff, 0.12);
    return group([
      mesh(G.sphere(0.14, 24, 18), w, { s: [1, 1, 0.85] }),
      mesh(G.capsule(0.045, 0.32, 6, 14), w, { p: [0.02, -0.25, -0.02], r: [0, 0, 0.12] }),
      mesh(G.sphere(0.08, 16, 12), M.plastic(0x9aa3ad, 0.6), { p: [-0.1, 0.04, 0.06], s: [1, 1, 0.7] }),
      mesh(G.cyl(0.03, 0.03, 0.01, 12), M.metal(0xb0b6bd, 0.2), { p: [0.04, -0.42, -0.01], r: [0, 0, 0.12] }),
      mesh(G.circle(0.04, 16), M.darkMetal(), { p: [0.05, 0.05, 0.12], cast: false }),
    ], { s: 1.3 });
  },
  satellite() {
    const g = group([mesh(G.sphere(0.18, 32, 24), M.chrome())]);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const dir = V(Math.cos(a) * 0.4, -0.3, Math.sin(a) * 0.4).normalize();
      const ant = mesh(G.cyl(0.008, 0.004, 0.7, 6), M.steel(), {});
      ant.position.copy(dir.clone().multiplyScalar(0.5));
      ant.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
      g.add(ant);
    }
    g.add(mesh(G.torus(0.18, 0.012, 8, 32), M.gold(), { r: [Math.PI / 2, 0, 0] }));
    g.add(mesh(G.sphere(0.03, 8, 6), M.glow(0xff4040, 3), { p: [0, 0.19, 0], cast: false }));
    return group([g], { r: [0.3, 0, 0.6] });
  },
  glove() {
    const w = M.matte(0xeceef1, 0.7), blue = M.matte(0x2a5bd7, 0.6);
    const g = group([mesh(G.rbox(0.26, 0.28, 0.12, 0.06, 3), w)]);
    for (let i = 0; i < 4; i++) g.add(mesh(G.capsule(0.04, 0.14 + (i === 1 || i === 2 ? 0.03 : 0), 4, 10), w, { p: [-0.09 + i * 0.06, 0.24, 0] }));
    g.add(mesh(G.capsule(0.045, 0.1, 4, 10), w, { p: [0.16, 0.05, 0.02], r: [0, 0, -0.9] }));
    g.add(mesh(G.cyl(0.15, 0.14, 0.16, 24), w, { p: [0, -0.2, 0] }));
    g.add(mesh(G.torus(0.15, 0.02, 8, 24), blue, { p: [0, -0.13, 0], r: [Math.PI / 2, 0, 0] }));
    g.add(mesh(G.circle(0.05, 16), blue, { p: [0, 0.0, 0.061], cast: false }));
    g.rotation.z = -0.3;
    return g;
  },
  toiletseat() {
    const w = M.plastic(0xffffff, 0.15);
    return group([
      mesh(G.torus(0.26, 0.06, 14, 36), w, { r: [Math.PI / 2, 0, 0], s: [1, 1.25, 1] }),
      mesh(G.custom('tlid', () => { const g = new THREE.CylinderGeometry(0.31, 0.31, 0.03, 36); g.scale(1, 1, 1.25); return g; }), w, { p: [0, 0.3, -0.36], r: [-1.2, 0, 0] }),
      mesh(G.cyl(0.03, 0.03, 0.3, 12), M.chrome(), { p: [0, 0.04, -0.36], r: [0, 0, Math.PI / 2] }),
      mesh(G.box(0.62, 0.02, 0.05), M.plastic(0xffd21a, 0.5), { p: [0, 0.07, 0.05] }),
      mesh(G.plane(0.2, 0.08), M.tex(Tex.label('ZERO-G', '#ffd21a', '#111', 256, 96, 'bold 54px Arial Black'), 0.5), { p: [0, 0.2, -0.33], r: [-1.2 + Math.PI, Math.PI, 0], cast: false }),
    ], { r: [0.5, 0, 0], s: 1.1 });
  },
  floppy() {
    const label = canvasMat(256, 160, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#ff3366'; g.fillRect(0, 0, 256, 24); g.fillStyle = '#222'; g.font = 'bold 34px Comic Sans MS, Arial'; g.fillText('MEMES', 20, 80); g.font = '22px Arial'; g.fillText('DO NOT DELETE', 20, 120); });
    return group([
      mesh(G.rbox(0.6, 0.62, 0.05, 0.02, 2), M.plastic(0x1f4fd1, 0.35)),
      mesh(G.box(0.3, 0.2, 0.056), M.metal(0xc8ccd2, 0.2), { p: [0.02, 0.21, 0] }),
      mesh(G.box(0.07, 0.12, 0.06), M.plastic(0x1f4fd1, 0.35), { p: [0.08, 0.21, 0] }),
      mesh(G.plane(0.44, 0.28), label, { p: [0, -0.12, 0.027], cast: false }),
      mesh(G.box(0.05, 0.05, 0.056), M.plastic(0x111111, 0.4), { p: [-0.24, -0.27, 0] }),
    ], { r: [0, 0.3, 0.1] });
  },
  golfball() {
    let geo = new THREE.IcosahedronGeometry(0.22, 4);
    const p = geo.attributes.position; const v = new THREE.Vector3();
    const dimples = []; for (let i = 0; i < 90; i++) { const y = 1 - (i / 89) * 2; const r = Math.sqrt(1 - y * y); const a = i * 2.39996; dimples.push(V(Math.cos(a) * r, y, Math.sin(a) * r)); }
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let d = 0; for (const dd of dimples) { const k = v.distanceTo(dd); if (k < 0.12) d = Math.max(d, 1 - k / 0.12); } v.multiplyScalar(0.22 * (1 - d * d * 0.05)); p.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals();
    return group([
      mesh(geo, M.plastic(0xfafafa, 0.25), { p: [0, 0.12, 0] }),
      mesh(G.cyl(0.07, 0.015, 0.2, 16), M.gold(), { p: [0, -0.18, 0] }),
      mesh(G.cyl(0.075, 0.075, 0.015, 16), M.gold(), { p: [0, -0.08, 0] }),
    ], { s: 1.4 });
  },
  flag() {
    const flagTex = canvasMat(256, 160, (g) => { g.fillStyle = '#7d4dff'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#ffd21a'; g.beginPath(); g.arc(128, 80, 46, 0, 7); g.fill(); g.fillStyle = '#6ef04a'; g.beginPath(); g.ellipse(128, 86, 28, 34, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(118, 76, 8, 0, 7); g.arc(138, 76, 8, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(119, 77, 4, 0, 7); g.arc(139, 77, 4, 0, 7); g.fill(); }, { side: THREE.DoubleSide, roughness: 0.8 });
    const fg = new THREE.PlaneGeometry(0.5, 0.32, 16, 4);
    const pp = fg.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i); pp.setZ(i, Math.sin((x + 0.25) * 9) * 0.03 * (x + 0.25)); }
    fg.computeVertexNormals();
    return group([
      mesh(G.cyl(0.012, 0.012, 0.9, 8), M.steel(), { p: [0, 0, 0] }),
      mesh(G.sphere(0.03, 12, 8), M.gold(), { p: [0, 0.46, 0] }),
      mesh(fg, flagTex, { p: [0.26, 0.28, 0] }),
      mesh(G.rockGeo ? G.sphere(0.1) : G.sphere(0.1, 12, 8), M.matte(0x6a625c, 0.9), { p: [0, -0.44, 0], s: [1.4, 0.4, 1.4] }),
    ]);
  },
  trilobite() {
    const stone = M.matte(0x8a6a4a, 0.75), metal = M.metal(0xaab4bf, 0.25);
    const g = group([mesh(G.sphere(0.2, 24, 12), stone, { p: [0, 0.22, 0], s: [1.3, 0.6, 0.35] })]);
    for (let i = 0; i < 7; i++) {
      const w = 0.24 - i * 0.022;
      g.add(mesh(G.capsule(0.04, w * 1.6, 4, 10), stone, { p: [0, 0.08 - i * 0.07, 0.02], r: [0, 0, Math.PI / 2] }));
      g.add(mesh(G.sphere(0.012, 6, 4), metal, { p: [w * 0.9, 0.08 - i * 0.07, 0.05] }));
      g.add(mesh(G.sphere(0.012, 6, 4), metal, { p: [-w * 0.9, 0.08 - i * 0.07, 0.05] }));
    }
    g.add(mesh(G.cone(0.05, 0.12, 8), stone, { p: [0, -0.46, 0], r: [Math.PI, 0, 0] }));
    for (const s of [-1, 1]) g.add(mesh(G.sphere(0.04, 12, 8), M.glow(0xff3030, 3), { p: [s * 0.1, 0.27, 0.06], cast: false }));
    g.add(mesh(G.cyl(0.005, 0.005, 0.2, 4), metal, { p: [0.06, 0.4, 0], r: [0, 0, -0.4] }));
    return group([g], { r: [0.2, 0, 0], s: 1.1 });
  },
  dinoegg() {
    const geo = G.lathe('egg', [[0, -0.32], [0.16, -0.27], [0.22, -0.12], [0.22, 0.05], [0.17, 0.2], [0.09, 0.3], [0, 0.33]], 40);
    const spotTex = canvasMat(256, 256, (g) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${110 + Math.random() * 40},70,0.7)`; g.beginPath(); g.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 12, 3 + Math.random() * 8, Math.random() * 3, 0, 7); g.fill(); } }, { roughness: 0.6 });
    const crack = P('eggcrack', [[-0.2, 0.05, 0.1], [-0.12, 0.1, 0.18], [-0.05, 0.02, 0.21], [0.03, 0.1, 0.2], [0.1, 0.03, 0.19], [0.18, 0.09, 0.12]], 0.012, 30, 5);
    return group([mesh(geo, spotTex), mesh(crack, M.glow(0xffa030, 4), { cast: false })], { s: 1.2 });
  },
  amber() {
    const amber = new THREE.MeshPhysicalMaterial({ color: 0xffa020, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, emissive: 0x552200, emissiveIntensity: 0.6, depthWrite: false });
    const bug = group([
      mesh(G.capsule(0.03, 0.1, 4, 8), M.matte(0x1a120a, 0.6), { r: [0, 0, Math.PI / 2] }),
      mesh(G.sphere(0.03, 8, 6), M.matte(0x1a120a, 0.6), { p: [-0.09, 0, 0] }),
      mesh(G.plane(0.12, 0.05), new THREE.MeshStandardMaterial({ color: 0xccddff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }), { p: [0.02, 0.04, 0.03], r: [0.3, 0, 0.3], cast: false }),
      mesh(G.plane(0.12, 0.05), new THREE.MeshStandardMaterial({ color: 0xccddff, transparent: true, opacity: 0.5, side: THREE.DoubleSide }), { p: [0.02, 0.04, -0.03], r: [-0.3, 0, 0.3], cast: false }),
      ...[0, 1, 2].map((i) => mesh(G.cyl(0.004, 0.004, 0.1, 4), M.matte(0x1a120a), { p: [-0.03 + i * 0.03, -0.04, 0], r: [0, 0, 0.4] })),
    ]);
    return group([bug, mesh(rockGeo(0.25, 3, 0.12, 21, [1.2, 0.9, 0.8]), amber, { cast: false })], { s: 1.2 });
  },
  tooth() {
    const ivory = M.plastic(0xf4ecd8, 0.3);
    return group([
      mesh(G.lathe('fang', [[0, 0.45], [0.06, 0.38], [0.12, 0.2], [0.15, 0.0], [0.14, -0.12], [0.1, -0.2], [0, -0.24]], 32), ivory, { r: [0, 0, 0.25] }),
      mesh(G.lathe('root', [[0, -0.18], [0.12, -0.2], [0.1, -0.35], [0.05, -0.42], [0, -0.43]], 24), M.plastic(0xd9c9a8, 0.5), { p: [0.03, -0.02, 0], r: [0, 0, 0.25] }),
    ], { s: 1.15 });
  },
  squidskull() {
    const bone = M.plastic(0xe9e2cf, 0.45);
    const g = group([mesh(G.sphere(0.25, 28, 20), bone, { p: [0, 0.12, 0], s: [1, 1.25, 1] })]);
    for (const s of [-1, 1]) g.add(mesh(G.sphere(0.09, 16, 12), M.plastic(0x120c08, 0.6), { p: [s * 0.12, 0.08, 0.17], s: [1, 1.2, 0.6] }));
    for (const s of [-1, 1]) g.add(mesh(G.sphere(0.025, 8, 6), M.glow(0x40ffd0, 3), { p: [s * 0.12, 0.08, 0.21], cast: false }));
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.add(mesh(P('tent' + i, [[Math.cos(a) * 0.15, -0.12, Math.sin(a) * 0.12], [Math.cos(a) * 0.22, -0.28, Math.sin(a) * 0.17], [Math.cos(a) * 0.14, -0.4, Math.sin(a) * 0.1], [Math.cos(a) * 0.2, -0.46, Math.sin(a) * 0.14]], 0.03, 20, 6), bone)); }
    return g;
  },
  fern() {
    const slab = mesh(rockGeo(0.35, 2, 0.08, 31, [1.1, 1.2, 0.3]), M.matte(0x9a8f80, 0.9));
    const leaf = M.matte(0x4f4436, 0.85);
    const g = group([slab]);
    g.add(mesh(P('fernstem', [[0, -0.3, 0.1], [0.03, 0, 0.11], [0.0, 0.3, 0.1]], 0.012, 16, 4), leaf));
    for (let i = 0; i < 10; i++) for (const s of [-1, 1]) g.add(mesh(G.sphere(0.06 - i * 0.004, 8, 6), leaf, { p: [s * (0.08 - i * 0.004), -0.26 + i * 0.06, 0.1], r: [0, 0, s * 0.6], s: [1.6, 0.4, 0.25] }));
    return g;
  },
  raygun() {
    const red = M.plastic(0xe3261f, 0.25), chrome = M.chrome();
    const g = new THREE.Group();
    g.add(mesh(G.lathe('raybody', [[0, -0.2], [0.1, -0.15], [0.14, 0.0], [0.1, 0.12], [0.05, 0.2], [0.04, 0.45], [0.0, 0.45]], 32), red, { r: [0, 0, -Math.PI / 2] }));
    for (let i = 0; i < 3; i++) g.add(mesh(G.torus(0.05 + i * 0.012, 0.012, 8, 20), chrome, { p: [0.25 + i * 0.07, 0, 0], r: [0, Math.PI / 2, 0] }));
    g.add(mesh(G.sphere(0.04, 16, 12), M.glow(0x40ff80, 4), { p: [0.47, 0, 0], cast: false }));
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; g.add(mesh(G.box(0.16, 0.012, 0.09), chrome, { p: [-0.12, Math.cos(a) * 0.12, Math.sin(a) * 0.12], r: [a, 0, 0] })); }
    g.add(mesh(G.capsule(0.045, 0.16, 4, 10), M.plastic(0x2a2a2a, 0.4), { p: [-0.06, -0.18, 0], r: [0, 0, 0.3] }));
    g.add(mesh(G.torus(0.04, 0.008, 6, 14, Math.PI), chrome, { p: [0.01, -0.12, 0], r: [0, 0, Math.PI] }));
    return group([g], { s: 1.3 });
  },
  pocketpet() {
    const screen = canvasMat(64, 64, (g) => { g.fillStyle = '#9bbc0f'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#0f380f'; const px = [[24, 20], [28, 20], [32, 20], [36, 20], [20, 24], [40, 24], [20, 28], [26, 28], [34, 28], [40, 28], [20, 32], [40, 32], [24, 36], [28, 38], [32, 38], [36, 36], [22, 40], [38, 40]]; for (const [x, y] of px) g.fillRect(x, y, 4, 4); g.fillText('HUNGRY', 12, 56); }, { emissive: new THREE.Color(0.2, 0.25, 0.05), roughness: 0.3 });
    const geo = G.lathe('pet', [[0, -0.3], [0.2, -0.26], [0.26, -0.05], [0.22, 0.18], [0.12, 0.3], [0, 0.32]], 40);
    const g = group([mesh(geo, M.plastic(0xff7ac8, 0.2), { s: [1, 1, 0.45] })]);
    g.add(mesh(G.rbox(0.2, 0.18, 0.02, 0.02, 2), M.plastic(0x222222, 0.3), { p: [0, 0.04, 0.11] }));
    g.add(mesh(G.plane(0.16, 0.14), screen, { p: [0, 0.04, 0.122], cast: false }));
    for (let i = 0; i < 3; i++) g.add(mesh(G.cyl(0.025, 0.025, 0.02, 12), M.plastic(0xfff07a, 0.3), { p: [-0.06 + i * 0.06, -0.14 - (i === 1 ? 0.02 : 0), 0.11], r: [Math.PI / 2, 0, 0] }));
    g.add(mesh(G.torus(0.04, 0.01, 6, 16), M.chrome(), { p: [0, 0.34, 0] }));
    return group([g], { s: 1.2 });
  },
  lavalamp() {
    const g = new THREE.Group();
    g.add(mesh(G.lathe('llbase', [[0, -0.42], [0.17, -0.42], [0.09, -0.12], [0.1, -0.1], [0, -0.1]], 32), M.metal(0x9a7cf0, 0.2)));
    g.add(mesh(G.lathe('llglass', [[0, -0.1], [0.1, -0.1], [0.13, 0.1], [0.08, 0.32], [0.0, 0.32]], 32), glassHelmetMaterial(), { cast: false }));
    g.add(mesh(G.lathe('llfluid', [[0, -0.09], [0.09, -0.09], [0.115, 0.1], [0.07, 0.3], [0.0, 0.3]], 32), new THREE.MeshPhysicalMaterial({ color: 0xff7ab0, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }), { cast: false }));
    const blobMat = M.glow(0xff8a20, 2.2);
    for (let i = 0; i < 4; i++) g.add(mesh(G.sphere(0.035 + (i % 2) * 0.02, 12, 10), blobMat, { p: [Math.sin(i) * 0.03, -0.04 + i * 0.08, Math.cos(i) * 0.02], s: [1, 1.3, 1], cast: false }));
    g.add(mesh(G.cyl(0.05, 0.08, 0.08, 24), M.metal(0x9a7cf0, 0.2), { p: [0, 0.35, 0] }));
    return group([g], { s: 1.25 });
  },
  discoball() {
    return group([
      mesh(new THREE.IcosahedronGeometry(0.28, 3), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, flatShading: true, envMapIntensity: 3 })),
      mesh(G.cyl(0.01, 0.01, 0.3, 6), M.steel(), { p: [0, 0.42, 0] }),
      mesh(G.cyl(0.04, 0.04, 0.04, 12), M.steel(), { p: [0, 0.28, 0] }),
    ]);
  },
  hoverboard() {
    const g = group([mesh(G.rbox(0.9, 0.06, 0.26, 0.03, 4), M.plastic(0xff3c9a, 0.25))]);
    g.add(mesh(G.box(0.88, 0.065, 0.06), M.plastic(0x40ff9a, 0.25), { p: [0, 0, 0] }));
    for (const s of [-1, 1]) {
      g.add(mesh(G.cyl(0.1, 0.11, 0.05, 24), M.plastic(0x2a2a2a, 0.4), { p: [s * 0.3, -0.05, 0] }));
      g.add(mesh(G.cyl(0.08, 0.08, 0.02, 24), M.glow(0x40e0ff, 3), { p: [s * 0.3, -0.085, 0], cast: false }));
    }
    g.add(mesh(G.plane(0.3, 0.1), M.tex(Tex.label('ZOOM', '#ff3c9a', '#fff', 256, 96, 'italic bold 60px Arial Black'), 0.4), { p: [0, 0.031, 0], r: [-Math.PI / 2, 0, 0], cast: false }));
    return group([g], { r: [0.6, 0.3, 0.2] });
  },
  crystalskull() {
    const crys = new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, roughness: 0.02, transparent: true, opacity: 0.6, clearcoat: 1, iridescence: 0.6, emissive: 0x2050a0, emissiveIntensity: 0.6, depthWrite: false, envMapIntensity: 3 });
    const g = group([mesh(G.sphere(0.24, 28, 20), crys, { p: [0, 0.08, 0], s: [0.95, 1, 1.05], cast: false })]);
    g.add(mesh(G.rbox(0.28, 0.14, 0.22, 0.05, 3), crys, { p: [0, -0.14, 0.05], cast: false }));
    for (const s of [-1, 1]) g.add(mesh(G.sphere(0.065, 14, 10), M.glow(0x80c0ff, 2.5), { p: [s * 0.09, 0.05, 0.18], cast: false }));
    g.add(mesh(G.cone(0.03, 0.06, 3), M.glow(0x80c0ff, 1.5), { p: [0, -0.03, 0.22], r: [Math.PI, 0, 0], cast: false }));
    for (let i = 0; i < 5; i++) g.add(mesh(G.box(0.035, 0.05, 0.02), crys, { p: [-0.08 + i * 0.04, -0.12, 0.17], cast: false }));
    return group([g], { s: 1.3 });
  },
  burger() {
    const bun = M.plastic(0xd98a36, 0.5);
    const g = new THREE.Group();
    g.add(mesh(G.hemi(0.3, 32, 12), bun, { p: [0, 0.12, 0], s: [1, 0.7, 1] }));
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.08 + (i % 4) * 0.05; g.add(mesh(G.sphere(0.015, 6, 4), M.plastic(0xfff3d0, 0.4), { p: [Math.cos(a) * r, 0.12 + Math.sqrt(Math.max(0, 0.09 - r * r)) * 0.7, Math.sin(a) * r], s: [1.6, 0.6, 1] })); }
    g.add(mesh(G.cyl(0.33, 0.33, 0.03, 20), M.plastic(0x5cc23a, 0.6), { p: [0, 0.1, 0], s: [1, 1, 1] }));
    g.add(mesh(G.box(0.48, 0.02, 0.48), M.plastic(0xffc21a, 0.4), { p: [0, 0.08, 0], r: [0, 0.6, 0] }));
    g.add(mesh(G.cyl(0.3, 0.3, 0.09, 32), M.matte(0x5a2e16, 0.8), { p: [0, 0.02, 0] }));
    g.add(mesh(G.cyl(0.27, 0.27, 0.03, 24), M.plastic(0xe3261f, 0.3), { p: [0, -0.04, 0] }));
    g.add(mesh(G.cyl(0.3, 0.28, 0.1, 32), bun, { p: [0, -0.1, 0] }));
    return group([g], { r: [0.35, 0, 0] });
  },
  pizza() {
    const sh = () => { const s = new THREE.Shape(); s.moveTo(0, -0.35); s.lineTo(0.25, 0.25); s.quadraticCurveTo(0, 0.33, -0.25, 0.25); s.lineTo(0, -0.35); return s; };
    const geo = G.extrude('pizza', sh, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 });
    const top = new THREE.MeshStandardMaterial({ map: Tex.pizza(), roughness: 0.6 });
    const g = group([mesh(geo, top)]);
    g.add(mesh(P('crust', [[-0.25, 0.25, 0], [0, 0.32, 0], [0.25, 0.25, 0]], 0.04, 20, 8), M.matte(0xc9852f, 0.7)));
    for (let i = 0; i < 4; i++) g.add(mesh(G.cyl(0.04, 0.04, 0.012, 16), M.plastic(0xa8201a, 0.5), { p: [-0.08 + (i % 2) * 0.12, -0.05 + Math.floor(i / 2) * 0.15, 0.032], r: [Math.PI / 2, 0, 0] }));
    for (let i = 0; i < 3; i++) g.add(mesh(G.box(0.04, 0.03, 0.02), M.plastic(0xffe14d, 0.4), { p: [0.05 - i * 0.05, 0.12 - i * 0.12, 0.035], r: [0, 0, i] }));
    return group([g], { r: [-0.4, 0.2, 0] });
  },
  donut() {
    const sprCols = [0xff4d6d, 0x40c0ff, 0xffe14d, 0x6ef04a, 0xffffff];
    const g = group([mesh(G.torus(0.2, 0.11, 20, 40), M.matte(0xd99a4a, 0.7), { r: [Math.PI / 2, 0, 0] })]);
    g.add(mesh(G.torus(0.2, 0.1, 20, 40), M.plastic(0xff8fc8, 0.25), { p: [0, 0.03, 0], r: [Math.PI / 2, 0, 0], s: [1.03, 1.03, 0.75] }));
    for (let i = 0; i < 30; i++) { const a = i * 0.7, r = 0.15 + (i % 3) * 0.05; g.add(mesh(G.capsule(0.008, 0.025, 2, 4), M.plastic(sprCols[i % 5], 0.3), { p: [Math.cos(a) * r, 0.1, Math.sin(a) * r], r: [Math.PI / 2, i, 0] })); }
    return group([g], { r: [0.7, 0, 0] });
  },
  bubbletea() {
    const g = new THREE.Group();
    g.add(mesh(G.lathe('btcup', [[0, -0.32], [0.17, -0.32], [0.21, 0.25], [0, 0.25]], 32), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, depthWrite: false }), { cast: false }));
    g.add(mesh(G.lathe('bttea', [[0, -0.3], [0.16, -0.3], [0.195, 0.18], [0, 0.18]], 32), M.plastic(0xc89a6a, 0.3)));
    for (let i = 0; i < 12; i++) g.add(mesh(G.sphere(0.035, 10, 8), M.plastic(0x1d120c, 0.15), { p: [Math.cos(i * 1.7) * 0.1, -0.27 + (i % 3) * 0.04, Math.sin(i * 1.7) * 0.1] }));
    g.add(mesh(G.custom('btlid', () => new THREE.SphereGeometry(0.21, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false }), { p: [0, 0.25, 0], s: [1, 0.4, 1], cast: false }));
    g.add(mesh(G.cyl(0.025, 0.025, 0.6, 12), M.plastic(0xff4d9a, 0.3), { p: [0.05, 0.25, 0], r: [0, 0, -0.2] }));
    return group([g], { s: 1.15 });
  },
  taco() {
    const shell = M.metal(0xffc843, 0.25);
    const g = new THREE.Group();
    g.add(mesh(G.custom('tacoshell', () => { const c = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 32, 1, true, Math.PI / 2, Math.PI); c.rotateX(Math.PI / 2); return c; }), shell, { s: [1.3, 1, 1] }));
    const fill = [0x5cc23a, 0xe3261f, 0xffe14d, 0x7a3a1a];
    for (let i = 0; i < 16; i++) g.add(mesh(G.rbox(0.05, 0.05, 0.05, 0.015, 1), M.plastic(fill[i % 4], 0.5), { p: [-0.22 + (i % 8) * 0.06, 0.02 + Math.floor(i / 8) * 0.04, 0], r: [i, i * 2, 0] }));
    const shell2 = shell.clone(); shell2.side = THREE.DoubleSide;
    g.children[0].material = shell2;
    return group([g], { r: [0.2, 0.3, Math.PI], s: 1.3 });
  },
  icecream() {
    const g = group([mesh(G.rbox(0.42, 0.5, 0.1, 0.03, 3), M.tex(Tex.foil(), 0.3, 0.9, { color: 0xc0d8ff }))]);
    g.add(mesh(G.plane(0.3, 0.12), M.tex(Tex.label('ASTRO', '#ffffff', '#2050ff', 256, 96, 'bold 60px Arial Black'), 0.4), { p: [0, 0.14, 0.052], cast: false }));
    const cols = [0x6b3a1e, 0xfff3e0, 0xff8fa3];
    for (let i = 0; i < 3; i++) g.add(mesh(G.rbox(0.08, 0.2, 0.08, 0.01, 2), M.matte(cols[i], 0.9), { p: [-0.08 + i * 0.08, 0.32, 0.0] }));
    return group([g], { r: [0, 0.3, 0.15] });
  },
  goldtoilet() {
    const gold = M.gold();
    const g = new THREE.Group();
    g.add(mesh(G.lathe('tbowl', [[0, -0.3], [0.14, -0.3], [0.12, -0.15], [0.22, 0.0], [0.24, 0.05], [0, 0.05]], 32), gold, { s: [1, 1, 1.3] }));
    g.add(mesh(G.torus(0.2, 0.04, 10, 28), gold, { p: [0, 0.07, 0], r: [Math.PI / 2, 0, 0], s: [1, 1.3, 1] }));
    g.add(mesh(G.rbox(0.42, 0.36, 0.14, 0.04, 3), gold, { p: [0, 0.22, -0.3] }));
    g.add(mesh(G.cyl(0.02, 0.02, 0.1, 8), M.chrome(), { p: [0.18, 0.34, -0.22], r: [0, 0, Math.PI / 2] }));
    g.add(mesh(G.octa(0.04), M.gem(0xff2350, 0.3), { p: [0, 0.3, -0.22] }));
    return group([g], { r: [0.3, -0.4, 0], s: 1.1 });
  },
  crown() {
    const gold = M.gold();
    const g = group([mesh(G.cyl(0.25, 0.22, 0.16, 40, true), gold)]);
    g.children[0].material = gold.clone(); g.children[0].material.side = THREE.DoubleSide;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.add(mesh(G.cone(0.06, 0.18, 4), gold, { p: [Math.cos(a) * 0.24, 0.16, Math.sin(a) * 0.24] })); g.add(mesh(G.sphere(0.022, 8, 6), gold, { p: [Math.cos(a) * 0.24, 0.26, Math.sin(a) * 0.24] })); }
    const gems = [0xff2350, 0x2f6bff, 0x28e07a];
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.add(mesh(G.octa(0.035), M.gem(gems[i % 3], 0.3), { p: [Math.cos(a) * 0.245, 0.0, Math.sin(a) * 0.245], s: [1, 1, 0.6] })); }
    g.add(mesh(G.sphere(0.09, 24, 16), M.matte(0xb9a89a, 0.85), { p: [0, 0.32, 0] }));
    g.add(mesh(G.circle(0.03, 16), M.matte(0xf0e6dc, 0.8), { p: [0.03, 0.34, 0.088], cast: false }));
    return group([g], { r: [0.35, 0, 0], s: 1.2 });
  },
  teapot() {
    const porcelain = canvasMat(256, 256, (g) => { g.fillStyle = '#f8f8f4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#2a50c8'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(32 + (i % 4) * 64, 64 + Math.floor(i / 4) * 128, 22, 0, 7); g.stroke(); g.beginPath(); g.moveTo(32 + (i % 4) * 64 - 10, 64 + Math.floor(i / 4) * 128); g.lineTo(32 + (i % 4) * 64 + 10, 64 + Math.floor(i / 4) * 128); g.stroke(); } }, { roughness: 0.15, metalness: 0 });
    const geo = G.custom('teapot', () => new TeapotGeometry(0.2, 8));
    return group([
      mesh(geo, porcelain),
      mesh(G.torus(0.42, 0.006, 6, 64), M.glow(0x9fd8ff, 2.5), { r: [1.2, 0.3, 0], cast: false }),
      mesh(G.sphere(0.03, 8, 6), M.glow(0xffffff, 3), { p: [0.42, 0, 0], cast: false }),
    ]);
  },
  trophy() {
    const gold = M.gold();
    const g = new THREE.Group();
    g.add(mesh(G.lathe('tcup', [[0, 0.0], [0.08, 0.02], [0.2, 0.15], [0.22, 0.35], [0.2, 0.36], [0.06, 0.15], [0, 0.14]], 32), gold));
    for (const s of [-1, 1]) g.add(mesh(G.torus(0.08, 0.018, 8, 20, Math.PI * 1.2), gold, { p: [s * 0.22, 0.24, 0], r: [0, 0, s > 0 ? -1.3 : Math.PI + 1.3] }));
    g.add(mesh(G.cyl(0.03, 0.05, 0.12, 16), gold, { p: [0, -0.05, 0] }));
    g.add(mesh(G.rbox(0.3, 0.12, 0.2, 0.02, 2), M.plastic(0x2a1a10, 0.3), { p: [0, -0.16, 0] }));
    g.add(mesh(G.plane(0.2, 0.06), M.tex(Tex.label('#1 JELLY', '#d4a94a', '#2a1a10', 256, 80, 'bold 44px Arial Black'), 0.3, 0.6), { p: [0, -0.16, 0.101], cast: false }));
    const mini = mesh(G.lathe('minijelly', [[0, 0], [0.06, 0.01], [0.07, 0.05], [0.05, 0.1], [0, 0.12]], 16), gold, { p: [0, 0.36, 0] });
    g.add(mini);
    return group([g], { s: 1.2 });
  },
  mixtape() {
    const g = group([mesh(G.rbox(0.6, 0.38, 0.07, 0.025, 2), M.plastic(0x2a2a30, 0.3))]);
    g.add(mesh(G.plane(0.52, 0.28), new THREE.MeshStandardMaterial({ map: Tex.cassette(), roughness: 0.6 }), { p: [0, 0.02, 0.036], cast: false }));
    g.add(mesh(G.rbox(0.28, 0.09, 0.02, 0.02, 2), M.glass(0xffffff, 0.35), { p: [0, -0.01, 0.04], cast: false }));
    for (const s of [-1, 1]) {
      g.add(mesh(G.cyl(0.035, 0.035, 0.02, 16), M.plastic(0xfafafa, 0.3), { p: [s * 0.09, -0.01, 0.038], r: [Math.PI / 2, 0, 0] }));
      g.add(mesh(G.cyl(0.05, 0.05, 0.01, 20), M.plastic(0x3a2a20, 0.6), { p: [s * 0.09, -0.01, 0.03], r: [Math.PI / 2, 0, 0] }));
    }
    for (const [x, y] of [[-0.27, 0.16], [0.27, 0.16], [-0.27, -0.16], [0.27, -0.16]]) g.add(mesh(G.cyl(0.012, 0.012, 0.01, 8), M.chrome(), { p: [x, y, 0.036], r: [Math.PI / 2, 0, 0] }));
    return group([g], { r: [0, 0.25, 0.1] });
  },
  spoon() {
    const handlePts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; handlePts.push([t * 0.6 - 0.45, Math.sin(t * Math.PI * 6) * 0.015, Math.cos(t * Math.PI * 6) * 0.015]); }
    const rainbow = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, iridescence: 1, iridescenceIOR: 2.2, iridescenceThicknessMinimum: 100, iridescenceThicknessMaximum: 800, envMapIntensity: 2.5, side: THREE.DoubleSide });
    return group([
      mesh(P('infspoon', handlePts, 0.025, 80, 8), M.metal(0xd8dde6, 0.1)),
      mesh(G.custom('infbowl', () => new THREE.SphereGeometry(0.13, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), rainbow, { p: [0.25, 0, 0], s: [1.5, 0.35, 1] }),
      mesh(G.torus(0.035, 0.008, 6, 20), M.glow(0xff80ff, 3), { p: [-0.47, 0, 0], r: [0, Math.PI / 2, 0], cast: false }),
      mesh(G.sphere(0.02, 8, 6), M.glow(0x80ffff, 3), { p: [0.25, 0.05, 0], cast: false }),
    ], { r: [0, 0, 0.5], s: 1.3 });
  },
};

export function buildArtifact(key) {
  const fn = B[key];
  const g = fn ? fn() : group([mesh(G.sphere(0.2), M.gold())]);
  g.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) o.castShadow = false; });
  const wrap = new THREE.Group();
  wrap.add(g);
  return wrap;
}
