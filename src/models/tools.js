// ============================================================================
//  Digging tools — every tool is a detailed hand-assembled model.
//  Convention: origin = grip in the hand, +X = toward the aim direction.
// ============================================================================
import * as THREE from 'three';
import { G, mesh, group } from './kit.js';
import { M, shared } from '../render/materials.js';
import { Tex } from '../render/textures.js';

const wood = () => M.tex(Tex.wood(), 0.62, 0, { color: 0xc8936a });

function spadeShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.12, 0.0); s.lineTo(0.12, 0.0);
  s.quadraticCurveTo(0.15, 0.2, 0.1, 0.3);
  s.quadraticCurveTo(0.0, 0.4, -0.1, 0.3);
  s.quadraticCurveTo(-0.15, 0.2, -0.12, 0.0);
  return s;
}

export function buildTool(key) {
  const g = new THREE.Group();
  const tip = new THREE.Object3D();
  const r = { group: g, tip, spin: null, glow: null, key, swingAxis: 'z' };
  switch (key) {
    case 'shovel': {
      g.add(mesh(G.cyl(0.026, 0.03, 0.85, 14), wood(), { p: [0.2, 0, 0], r: [0, 0, Math.PI / 2] }));
      // D-grip
      g.add(mesh(G.torus(0.07, 0.016, 8, 20, Math.PI), M.plastic(0x222222, 0.5), { p: [-0.235, 0, 0], r: [0, 0, Math.PI / 2] }));
      g.add(mesh(G.cyl(0.02, 0.02, 0.14, 10), M.plastic(0x222222, 0.5), { p: [-0.3, 0, 0] }));
      // ferrule + rivets
      g.add(mesh(G.cyl(0.036, 0.04, 0.14, 16), M.steel(), { p: [0.66, 0, 0], r: [0, 0, Math.PI / 2] }));
      for (const s of [-1, 1]) g.add(mesh(G.sphere(0.012, 8, 6), M.chrome(), { p: [0.66, 0, s * 0.038] }));
      const blade = mesh(G.extrude('spade', spadeShape, { depth: 0.018, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2 }), M.metal(0x9aa6b2, 0.35), { p: [0.88, 0, 0], r: [0, 0, -Math.PI / 2], s: [1.3, 1.25, 1] });
      g.add(blade);
      // dirt smudges
      blade.add(mesh(G.circle(0.05, 12), M.matte(0x5a4632, 1), { p: [0.03, 0.05, 0.03], cast: false }));
      tip.position.set(1.08, 0, 0);
      break;
    }
    case 'pickaxe': {
      g.add(mesh(G.cyl(0.03, 0.034, 0.95, 14), wood(), { p: [0.25, 0, 0], r: [0, 0, Math.PI / 2] }));
      for (let i = 0; i < 4; i++) g.add(mesh(G.torus(0.034, 0.008, 6, 16), M.matte(0x5b3a1e, 0.8), { p: [-0.1 + i * 0.04, 0, 0], r: [0, Math.PI / 2, 0] }));
      const head = new THREE.Group(); head.position.set(0.7, 0, 0);
      head.add(mesh(G.tube('pickhead', [[0.08, -0.38, 0], [0.04, -0.2, 0], [0, 0, 0], [0.04, 0.2, 0], [0.08, 0.36, 0]], 0.038, 32, 10), M.metal(0x8f99a3, 0.3)));
      head.add(mesh(G.cone(0.04, 0.12, 12), M.chrome(), { p: [0.1, 0.42, 0], r: [0, 0, -0.35] }));
      head.add(mesh(G.cone(0.038, 0.1, 4), M.chrome(), { p: [0.1, -0.43, 0], r: [Math.PI, 0, 0.35] }));
      head.add(mesh(G.rbox(0.11, 0.12, 0.09, 0.02, 2), M.metal(0x4d5560, 0.35)));
      head.add(mesh(G.sphere(0.02, 8, 6), M.gold(), { p: [0, 0, 0.05] }));
      g.add(head);
      // "3000" sticker
      g.add(mesh(G.plane(0.16, 0.06), M.tex(Tex.label('3000', '#ff2e63', '#fff', 256, 96, 'bold 70px Arial Black'), 0.5), { p: [0.35, 0, 0.036], cast: false }));
      tip.position.set(0.82, 0.42, 0);
      r.headTip = true;
      break;
    }
    case 'jackhammer': {
      const yellow = M.plastic(0xffc21a, 0.35);
      g.add(mesh(G.cyl(0.1, 0.1, 0.38, 24), yellow, { p: [0.25, 0, 0], r: [0, 0, Math.PI / 2] }));
      g.add(mesh(G.cyl(0.104, 0.104, 0.08, 24, true), M.tex(Tex.stripes(), 0.5), { p: [0.13, 0, 0], r: [0, 0, Math.PI / 2] }));
      for (let i = 0; i < 6; i++) g.add(mesh(G.torus(0.104, 0.01, 6, 24), M.darkMetal(), { p: [0.3 + i * 0.035, 0, 0], r: [0, Math.PI / 2, 0] }));
      g.add(mesh(G.cyl(0.06, 0.08, 0.12, 20), M.darkMetal(), { p: [0.49, 0, 0], r: [0, 0, Math.PI / 2] }));
      const bit = new THREE.Group();
      bit.add(mesh(G.cyl(0.025, 0.025, 0.36, 12), M.steel(), { p: [0.7, 0, 0], r: [0, 0, Math.PI / 2] }));
      bit.add(mesh(G.cone(0.03, 0.08, 4), M.chrome(), { p: [0.91, 0, 0], r: [0, 0, -Math.PI / 2] }));
      g.add(bit); r.bit = bit;
      // T-handle
      g.add(mesh(G.cyl(0.03, 0.03, 0.5, 12), M.darkMetal(), { p: [-0.02, 0, 0] }));
      for (const s of [-1, 1]) g.add(mesh(G.capsule(0.04, 0.12, 4, 10), M.rubber(0x1a1a1a), { p: [-0.02, s * 0.22, 0] }));
      g.add(mesh(G.cyl(0.03, 0.03, 0.1, 10), M.darkMetal(), { p: [0.03, 0, 0], r: [0, 0, Math.PI / 2] }));
      // air hose
      g.add(mesh(G.tube('jhhose', [[0.2, -0.1, -0.05], [0.1, -0.3, -0.1], [-0.2, -0.45, -0.05], [-0.5, -0.4, 0.05]], 0.022, 24, 8), M.rubber(0x202428)));
      g.add(mesh(G.plane(0.16, 0.08), M.tex(Tex.label('JR.', '#151515', '#ffc21a', 256, 128), 0.5), { p: [0.3, 0, 0.102], cast: false }));
      tip.position.set(0.96, 0, 0);
      break;
    }
    case 'drill': {
      const body = M.plastic(0x18b4ff, 0.3), dark = M.plastic(0x1d2228, 0.45);
      g.add(mesh(G.rbox(0.42, 0.17, 0.15, 0.06, 4), body, { p: [0.18, 0.12, 0] }));
      g.add(mesh(G.rbox(0.1, 0.3, 0.12, 0.04, 3), dark, { p: [0.02, -0.06, 0], r: [0, 0, -0.25] }));
      g.add(mesh(G.rbox(0.2, 0.1, 0.17, 0.03, 3), M.plastic(0x2a2f36, 0.5), { p: [-0.02, -0.24, 0], r: [0, 0, -0.25] }));
      g.add(mesh(G.box(0.05, 0.03, 0.02), M.glow(0x40ff80, 2), { p: [-0.02, -0.21, 0.09], cast: false }));
      g.add(mesh(G.box(0.04, 0.05, 0.05), M.plastic(0xff3030, 0.3), { p: [0.09, -0.02, 0] }));
      for (let i = 0; i < 5; i++) g.add(mesh(G.box(0.012, 0.09, 0.155), M.plastic(0x0e6fa8, 0.4), { p: [0.02 + i * 0.03, 0.14, 0] }));
      g.add(mesh(G.cyl(0.07, 0.06, 0.12, 20), M.darkMetal(), { p: [0.44, 0.12, 0], r: [0, 0, Math.PI / 2] }));
      const spin = new THREE.Group(); spin.position.set(0.5, 0.12, 0);
      spin.add(mesh(G.cyl(0.05, 0.04, 0.1, 6), M.chrome(), { p: [0.05, 0, 0], r: [0, 0, Math.PI / 2] }));
      const bitPts = [];
      for (let i = 0; i <= 40; i++) { const t = i / 40; const a = t * Math.PI * 8; const rr = 0.045 * (1 - t * 0.85); bitPts.push([0.1 + t * 0.5, Math.cos(a) * rr, Math.sin(a) * rr]); }
      spin.add(mesh(G.tube('drillhelix', bitPts, 0.016, 120, 6), M.metal(0xe0b44a, 0.2)));
      spin.add(mesh(G.cone(0.026, 0.5, 12), M.metal(0xb88a2a, 0.25), { p: [0.36, 0, 0], r: [0, 0, -Math.PI / 2] }));
      g.add(spin); r.spin = spin;
      tip.position.set(1.1, 0.12, 0);
      break;
    }
    case 'laser': {
      const white = M.plastic(0xeef2f6, 0.25), dark = M.plastic(0x1f242b, 0.4);
      g.add(mesh(G.rbox(0.5, 0.16, 0.14, 0.05, 4), white, { p: [0.25, 0.08, 0] }));
      g.add(mesh(G.cyl(0.05, 0.06, 0.4, 24), M.darkMetal(), { p: [0.66, 0.1, 0], r: [0, 0, Math.PI / 2] }));
      for (let i = 0; i < 7; i++) g.add(mesh(G.cyl(0.08, 0.08, 0.012, 24), M.metal(0x9aa3ad, 0.25), { p: [0.52 + i * 0.035, 0.1, 0], r: [0, 0, Math.PI / 2] }));
      g.add(mesh(G.torus(0.065, 0.018, 10, 28), M.chrome(), { p: [0.86, 0.1, 0], r: [0, Math.PI / 2, 0] }));
      const lens = mesh(G.sphere(0.045, 16, 12), M.glow(0xff2a2a, 4), { p: [0.87, 0.1, 0], cast: false });
      g.add(lens); r.glow = lens;
      g.add(mesh(G.rbox(0.1, 0.26, 0.11, 0.04, 3), dark, { p: [0.05, -0.1, 0], r: [0, 0, -0.2] }));
      const cell = mesh(G.cyl(0.035, 0.035, 0.2, 16), M.glow(0xff3355, 2.2), { p: [0.25, 0.2, 0], r: [0, 0, Math.PI / 2], cast: false });
      g.add(cell, mesh(G.cyl(0.045, 0.045, 0.22, 16), M.glass(0xffd0d8, 0.25), { p: [0.25, 0.2, 0], r: [0, 0, Math.PI / 2], cast: false }));
      g.add(mesh(G.plane(0.18, 0.06), M.tex(Tex.label('MK-II', '#1f242b', '#ff3355', 256, 96, 'bold 64px Arial Black'), 0.4), { p: [0.25, 0.06, 0.072], cast: false }));
      tip.position.set(0.9, 0.1, 0);
      r.beamColor = new THREE.Color(1.0, 0.12, 0.08);
      break;
    }
    case 'plasma': {
      const body = M.plastic(0x2b2f36, 0.35), accent = M.plastic(0x9d4dff, 0.3);
      g.add(mesh(G.rbox(0.46, 0.2, 0.18, 0.06, 4), body, { p: [0.2, 0.06, 0] }));
      const tank = mesh(G.cyl(0.09, 0.09, 0.32, 24), M.glass(0xe0c8ff, 0.3), { p: [0.15, 0.24, 0], r: [0, 0, Math.PI / 2], cast: false });
      const plasmaCore = mesh(G.capsule(0.06, 0.22, 6, 12), M.glow(0xb26bff, 3), { p: [0.15, 0.24, 0], r: [0, 0, Math.PI / 2], cast: false });
      g.add(plasmaCore, tank); r.glow = plasmaCore;
      for (const s of [-1, 1]) g.add(mesh(G.cyl(0.1, 0.1, 0.03, 24), accent, { p: [0.15 + s * 0.17, 0.24, 0], r: [0, 0, Math.PI / 2] }));
      g.add(mesh(G.cyl(0.07, 0.13, 0.2, 24, true), M.metal(0x8a93a0, 0.25), { p: [0.55, 0.06, 0], r: [0, 0, -Math.PI / 2] }));
      g.add(mesh(G.torus(0.13, 0.02, 8, 28), accent, { p: [0.65, 0.06, 0], r: [0, Math.PI / 2, 0] }));
      g.add(mesh(G.tube('plasmapipe', [[0.0, 0.24, 0.05], [-0.05, 0.12, 0.1], [0.1, 0.0, 0.1], [0.4, 0.0, 0.09]], 0.018, 20, 8), accent));
      g.add(mesh(G.rbox(0.1, 0.26, 0.12, 0.04, 3), body, { p: [0.0, -0.12, 0], r: [0, 0, -0.2] }));
      tip.position.set(0.68, 0.06, 0);
      r.beamColor = new THREE.Color(0.6, 0.25, 1.0);
      break;
    }
    case 'singularity': {
      const gold = M.gold();
      g.add(mesh(G.cyl(0.03, 0.04, 0.8, 16), M.metal(0xd8dde6, 0.12), { p: [0.2, 0, 0], r: [0, 0, Math.PI / 2] }));
      for (let i = 0; i < 3; i++) g.add(mesh(G.torus(0.042, 0.01, 6, 18), gold, { p: [-0.05 + i * 0.18, 0, 0], r: [0, Math.PI / 2, 0] }));
      const bowl = mesh(G.custom('spoonbowl', () => new THREE.SphereGeometry(0.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), M.metal(0xe8eef5, 0.08), { p: [0.75, 0, 0], s: [1.4, 0.35, 1] });
      bowl.material = bowl.material.clone(); bowl.material.side = THREE.DoubleSide;
      g.add(bowl);
      const hole = new THREE.Group(); hole.position.set(0.75, 0.2, 0);
      hole.add(mesh(G.sphere(0.09, 24, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }), { cast: false }));
      const disk = mesh(G.ring(0.11, 0.24, 48), new THREE.ShaderMaterial({
        transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uTime: shared.time },
        vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform float uTime; varying vec3 vP; void main(){ float r = length(vP.xy); float a = atan(vP.y, vP.x); float sw = 0.5 + 0.5 * sin(a * 3.0 - uTime * 8.0 + r * 40.0); float f = smoothstep(0.24, 0.11, r) * smoothstep(0.105, 0.13, r); vec3 c = mix(vec3(1.0,0.4,0.1), vec3(1.0,0.9,0.6), sw) * 3.0; gl_FragColor = vec4(c * f * (0.6 + 0.4 * sw), 1.0); }',
      }), { r: [Math.PI / 2 - 0.35, 0, 0], cast: false });
      hole.add(disk);
      hole.add(mesh(G.torus(0.1, 0.006, 6, 40), M.glow(0xffd9a0, 4), { r: [0, 0, 0], cast: false }));
      g.add(hole); r.spin = disk; r.glow = hole;
      tip.position.set(0.75, 0.2, 0);
      break;
    }
    case 'spatula': {
      const handle = M.plastic(0x1b1030, 0.3);
      g.add(mesh(G.capsule(0.04, 0.5, 6, 14), handle, { p: [0.05, 0, 0], r: [0, 0, Math.PI / 2] }));
      for (let i = 0; i < 4; i++) g.add(mesh(G.torus(0.044, 0.008, 6, 18), M.gold(), { p: [-0.15 + i * 0.12, 0, 0], r: [0, Math.PI / 2, 0] }));
      g.add(mesh(G.cyl(0.03, 0.03, 0.3, 12), M.gold(), { p: [0.45, 0, 0], r: [0, 0, Math.PI / 2] }));
      const bladeShape = () => {
        const s = new THREE.Shape();
        s.moveTo(0, -0.08); s.lineTo(0.42, -0.22); s.quadraticCurveTo(0.5, 0, 0.42, 0.22); s.lineTo(0, 0.08); s.lineTo(0, -0.08);
        for (let i = 0; i < 3; i++) { const h = new THREE.Path(); h.moveTo(0.12 + i * 0.09, -0.1); h.lineTo(0.17 + i * 0.09, -0.1); h.lineTo(0.17 + i * 0.09, 0.1); h.lineTo(0.12 + i * 0.09, 0.1); h.lineTo(0.12 + i * 0.09, -0.1); s.holes.push(h); }
        return s;
      };
      const cosmic = new THREE.ShaderMaterial({
        uniforms: { uTime: shared.time },
        vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: `uniform float uTime; varying vec3 vP;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          void main(){
            vec2 p = vP.xy * 6.0;
            float neb = 0.5 + 0.5 * sin(p.x * 1.3 + uTime) * sin(p.y * 1.7 - uTime * 0.7);
            vec3 c = mix(vec3(0.15,0.02,0.4), vec3(0.9,0.2,0.7), neb) * 0.8 + vec3(0.1,0.4,1.0) * (1.0 - neb) * 0.4;
            vec2 g = floor(vP.xy * 40.0); float st = step(0.96, h(g)) * (0.6 + 0.4 * sin(uTime * 5.0 + h(g) * 50.0));
            c += vec3(2.5) * st;
            gl_FragColor = vec4(c * 1.4, 1.0);
          }`,
      });
      const blade = mesh(G.extrude('spatblade', bladeShape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), cosmic, { p: [0.82, 0, 0] });
      g.add(blade);
      g.add(mesh(G.torus(0.025, 0.008, 6, 16), M.gold(), { p: [0.6, 0, 0], r: [0, Math.PI / 2, 0] }));
      r.glow = blade;
      tip.position.set(1.05, 0, 0);
      r.beamColor = new THREE.Color(1.0, 0.5, 1.0);
      break;
    }
  }
  g.add(tip);
  g.traverse((o) => { if (o.isMesh && !o.material.transparent && o.castShadow !== false) o.castShadow = true; });
  return r;
}
