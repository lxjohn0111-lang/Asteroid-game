// ============================================================================
//  Props: asteroid core, chests, TNT, gas, fuel, crystals, pods, satellites,
//  dig-buddy drone, dynamite, meteors, boss face.
// ============================================================================
import * as THREE from 'three';
import { G, mesh, group, rockGeo, crystalGeo, radial } from './kit.js';
import { M, shared, createJellyMaterial } from '../render/materials.js';
import { Tex } from '../render/textures.js';
import { Jelly, flameMaterial } from './jelly.js';

// ---------------------------------------------------------------- core -----
export function buildCore() {
  const g = new THREE.Group();
  const uniforms = { uTime: shared.time, uDamage: { value: 0 }, uFlash: { value: 0 } };
  const coreMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 vN; varying vec3 vP; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vP = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime; uniform float uDamage; uniform float uFlash; varying vec3 vN; varying vec3 vP; varying vec3 vV;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
      float vn(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){
        vec3 n = normalize(vN); vec3 v = normalize(vV);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 2.0);
        vec3 p = vP * 3.0;
        float sw = vn(p + vec3(uTime * 0.6, -uTime * 0.4, uTime * 0.3)) * 0.6 + vn(p * 2.3 - uTime * 0.5) * 0.4;
        vec3 hot = mix(vec3(0.2, 0.9, 1.0), vec3(1.0, 0.35, 0.9), sw);
        hot = mix(hot, vec3(1.0, 0.25, 0.1), uDamage * 0.85);
        float cracks = smoothstep(0.47, 0.5, vn(vP * 7.0)) * smoothstep(0.53, 0.5, vn(vP * 7.0));
        vec3 col = hot * (0.32 + sw * 0.55) + vec3(1.0, 0.9, 0.6) * cracks * uDamage * 3.5 + hot * fr * 1.1;
        col *= 1.0 + 0.2 * sin(uTime * (4.0 + uDamage * 18.0));
        col += hot * uFlash * (0.25 + fr * 1.4);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const orb = mesh(G.ico(0.85, 5), coreMat, { cast: false });
  g.add(orb);
  // armoured cage
  const cage = new THREE.Group();
  const cageMat = M.metal(0x3a4048, 0.3);
  for (let i = 0; i < 3; i++) cage.add(mesh(G.torus(1.08, 0.06, 12, 48), cageMat, { r: [i * Math.PI / 3, i * 0.5, 0] }));
  const ringGlow = M.glow(0x5ff6ff, 1.5);
  for (let i = 0; i < 3; i++) cage.add(mesh(G.torus(1.08, 0.015, 6, 48), ringGlow, { r: [i * Math.PI / 3, i * 0.5, 0], s: 1.001, cast: false }));
  // crystal spikes
  const spikes = new THREE.Group();
  const cm = M.gem(0x7ff3ff, 0.6);
  for (let i = 0; i < 14; i++) {
    const s = mesh(crystalGeo(0.09, 0.55, 6), cm, {});
    const dir = new THREE.Vector3(Math.cos(i * 2.4) * Math.sin(i * 1.3 + 1), Math.sin(i * 2.4) * Math.sin(i * 1.3 + 1), Math.cos(i * 1.3 + 1)).normalize();
    s.position.copy(dir).multiplyScalar(0.7);
    s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    spikes.add(s);
  }
  g.add(cage, spikes);
  const light = new THREE.PointLight(0x66f0ff, 2.2, 7, 2);
  light.position.z = 0.6;
  g.add(light);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: Tex.glow(), color: new THREE.Color(0.12, 0.42, 0.65), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.setScalar(2.8);
  g.add(halo);
  return { group: g, uniforms, cage, spikes, light, halo, orb };
}

// -------------------------------------------------------------- chest ------
export function buildChest(tier = 1) {
  const g = new THREE.Group();
  const woodM = M.tex(Tex.wood(), 0.65, 0, { color: tier === 3 ? 0x8a6a8a : 0xffffff });
  const trim = tier === 1 ? M.metal(0x8c939b, 0.35) : tier === 2 ? M.gold() : M.metal(0xe8eef5, 0.06);
  g.add(mesh(G.rbox(0.9, 0.45, 0.55, 0.04, 3), woodM, { p: [0, 0.22, 0] }));
  const lid = new THREE.Group(); lid.position.set(0, 0.45, -0.27);
  lid.add(mesh(G.custom('chestlid', () => { const g2 = new THREE.CylinderGeometry(0.28, 0.28, 0.9, 24, 1, false, 0, Math.PI); g2.rotateZ(Math.PI / 2); g2.rotateX(-Math.PI / 2); return g2; }), woodM, { p: [0, 0, 0.27] }));
  for (const x of [-0.38, 0, 0.38]) lid.add(mesh(G.custom('lidband', () => { const g2 = new THREE.TorusGeometry(0.285, 0.025, 6, 20, Math.PI); g2.rotateY(Math.PI / 2); return g2; }), trim, { p: [x, 0, 0.27] }));
  g.add(lid);
  for (const x of [-0.38, 0, 0.38]) g.add(mesh(G.box(0.06, 0.46, 0.57), trim, { p: [x, 0.22, 0] }));
  g.add(mesh(G.rbox(0.14, 0.16, 0.06, 0.02, 2), trim, { p: [0, 0.4, 0.29] }));
  g.add(mesh(G.torus(0.04, 0.012, 6, 16, Math.PI), trim, { p: [0, 0.33, 0.31], r: [0, 0, Math.PI] }));
  // peeking gold
  for (let i = 0; i < 7; i++) g.add(mesh(G.cyl(0.05, 0.05, 0.015, 16), M.gold(), { p: [-0.3 + i * 0.1, 0.47, 0.05 + (i % 2) * 0.08], r: [0.3 * (i % 3), 0, 0.2 * i] }));
  g.add(mesh(G.octa(0.06), M.gem(0xff2350, 0.3), { p: [0.15, 0.5, 0.0] }));
  return { group: g, lid };
}

// ---------------------------------------------------------------- TNT ------
export function buildTNT() {
  const g = new THREE.Group();
  const woodM = M.tex(Tex.wood(), 0.7, 0, { color: 0xd19a6a });
  g.add(mesh(G.rbox(0.7, 0.55, 0.55, 0.03, 2), woodM, { p: [0, 0.27, 0] }));
  for (const y of [0.05, 0.5]) g.add(mesh(G.box(0.72, 0.06, 0.57), M.tex(Tex.wood(), 0.7, 0, { color: 0x9a6a40 }), { p: [0, y, 0] }));
  g.add(mesh(G.plane(0.5, 0.25), M.tex(Tex.label('TNT', '#c4161c', '#fff3d0'), 0.6), { p: [0, 0.28, 0.281], cast: false }));
  g.add(mesh(G.plane(0.5, 0.25), M.tex(Tex.label('TNT', '#c4161c', '#fff3d0'), 0.6), { p: [0, 0.28, -0.281], r: [0, Math.PI, 0], cast: false }));
  const stick = M.plastic(0xd8261e, 0.45);
  for (let i = 0; i < 4; i++) {
    g.add(mesh(G.cyl(0.055, 0.055, 0.38, 14), stick, { p: [-0.18 + i * 0.12, 0.62, 0.05 * (i % 2)] }));
    g.add(mesh(G.tube('fuse' + i, [[0, 0, 0], [0.02, 0.06, 0], [-0.01, 0.12, 0.02]], 0.007, 8, 4), M.matte(0x222222, 0.9), { p: [-0.18 + i * 0.12, 0.81, 0.05 * (i % 2)] }));
  }
  const spark = mesh(G.sphere(0.04, 8, 6), M.glow(0xffd080, 4), { p: [-0.18, 0.95, 0.02], cast: false });
  spark.visible = false;
  g.add(spark);
  return { group: g, spark };
}

// --------------------------------------------------------------- gas -------
export function buildGas() {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({ color: 0x7dff4a, roughness: 0.05, transparent: true, opacity: 0.55, emissive: 0x2aff3a, emissiveIntensity: 0.9, clearcoat: 1, depthWrite: false });
  for (let i = 0; i < 6; i++) g.add(mesh(G.sphere(0.12 + (i % 3) * 0.07, 20, 16), mat, { p: [Math.cos(i * 1.7) * 0.22, 0.25 + Math.sin(i * 2.3) * 0.18, Math.sin(i * 1.7) * 0.12], cast: false }));
  g.add(mesh(G.sphere(0.3, 24, 18), mat, { p: [0, 0.25, 0], cast: false }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: Tex.glow(), color: new THREE.Color(0.4, 1.6, 0.3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
  halo.scale.setScalar(1.6); halo.position.set(0, 0.25, 0.3);
  g.add(halo);
  return { group: g, halo };
}

// -------------------------------------------------------------- fuel -------
export function buildFuel() {
  const g = new THREE.Group();
  const red = M.plastic(0xe3261f, 0.35);
  g.add(mesh(G.rbox(0.42, 0.56, 0.2, 0.05, 3), red, { p: [0, 0.28, 0] }));
  g.add(mesh(G.rbox(0.2, 0.08, 0.1, 0.03, 2), red, { p: [-0.08, 0.6, 0] }));
  g.add(mesh(G.cyl(0.04, 0.05, 0.12, 12), M.plastic(0xffd21a, 0.3), { p: [0.13, 0.6, 0], r: [0, 0, -0.5] }));
  g.add(mesh(G.box(0.3, 0.02, 0.21), M.plastic(0xa01510, 0.4), { p: [0, 0.18, 0] }));
  g.add(mesh(G.box(0.3, 0.02, 0.21), M.plastic(0xa01510, 0.4), { p: [0, 0.38, 0] }));
  g.add(mesh(G.plane(0.24, 0.12), M.tex(Tex.label('FUEL', '#ffd21a', '#151515', 256, 128, 'bold 64px Arial Black'), 0.5), { p: [0, 0.29, 0.106], cast: false }));
  return { group: g };
}

// -------------------------------------------------------------- time -------
export function buildTimeCrystal() {
  const g = new THREE.Group();
  const cm = M.gem(0x58c8ff, 0.7);
  const main = mesh(crystalGeo(0.12, 0.7, 6), cm, { p: [0, 0.05, 0] });
  g.add(main);
  for (let i = 0; i < 5; i++) {
    const c = mesh(crystalGeo(0.06, 0.35 + i * 0.03, 6), cm, { p: [Math.cos(i * 1.3) * 0.12, 0.02, Math.sin(i * 1.3) * 0.08], r: [Math.sin(i) * 0.5, 0, Math.cos(i * 1.3) * 0.6] });
    g.add(c);
  }
  // hourglass sigil
  g.add(mesh(G.torus(0.2, 0.012, 6, 32), M.glow(0x9fe8ff, 3), { p: [0, 0.4, 0], cast: false }));
  return { group: g };
}

// ------------------------------------------------------------ mystery ------
export function buildMystery() {
  const g = new THREE.Group();
  const m = M.tex(Tex.question(), 0.35, 0.1, { emissive: new THREE.Color(0.25, 0.12, 0), emissiveMap: Tex.question() });
  g.add(mesh(G.rbox(0.55, 0.55, 0.55, 0.07, 4), m, { p: [0, 0.3, 0] }));
  g.add(mesh(G.torus(0.42, 0.02, 6, 32), M.glow(0xffc040, 2.5), { p: [0, 0.3, 0], cast: false }));
  return { group: g };
}

// ------------------------------------------------------- dynamite pack -----
export function buildDynamite(n = 3) {
  const g = new THREE.Group();
  const stick = M.plastic(0xd8261e, 0.45);
  for (let i = 0; i < n; i++) {
    g.add(mesh(G.cyl(0.06, 0.06, 0.42, 14), stick, { p: [(i - (n - 1) / 2) * 0.125, 0.21, 0] }));
    g.add(mesh(G.cyl(0.062, 0.062, 0.05, 14), M.plastic(0xf3e6c8, 0.6), { p: [(i - (n - 1) / 2) * 0.125, 0.3, 0] }));
  }
  g.add(mesh(G.torus(0.21, 0.015, 6, 24), M.matte(0x3a2a1a, 0.9), { p: [0, 0.2, 0], r: [Math.PI / 2, 0, 0], s: [1, 0.45, 1] }));
  g.add(mesh(G.tube('dynfuse', [[0, 0.42, 0], [0.04, 0.5, 0], [0.0, 0.56, 0.02]], 0.008, 8, 4), M.matte(0x222222, 0.9)));
  return { group: g };
}

// Thrown dynamite (single stick w/ sparking fuse)
export function buildBomb() {
  const g = new THREE.Group();
  g.add(mesh(G.cyl(0.08, 0.08, 0.42, 16), M.plastic(0xd8261e, 0.4), { r: [0, 0, Math.PI / 2] }));
  for (const s of [-1, 1]) g.add(mesh(G.cyl(0.082, 0.082, 0.04, 16), M.plastic(0xf3e6c8, 0.6), { p: [s * 0.17, 0, 0], r: [0, 0, Math.PI / 2] }));
  g.add(mesh(G.plane(0.18, 0.1), M.tex(Tex.label('BOOM', '#d8261e', '#fff3d0', 256, 128, 'bold 64px Arial Black'), 0.5), { p: [0, 0, 0.081], cast: false }));
  g.add(mesh(G.tube('bfuse', [[0.21, 0, 0], [0.27, 0.04, 0], [0.3, 0.09, 0.01]], 0.01, 8, 4), M.matte(0x222222, 0.9)));
  const spark = mesh(G.sphere(0.05, 8, 6), M.glow(0xffc060, 5), { p: [0.3, 0.1, 0.01], cast: false });
  g.add(spark);
  return { group: g, spark };
}

// ------------------------------------------------------------ drop pod -----
export function buildPod() {
  const g = new THREE.Group();
  const shell = M.plastic(0xc9ced6, 0.32), orange = M.plastic(0xff7a1a, 0.35);
  g.add(mesh(G.lathe('pod', [[0, 0], [0.55, 0.05], [0.7, 0.35], [0.66, 1.1], [0.45, 1.6], [0.2, 1.85], [0, 1.9]], 40), shell));
  g.add(mesh(G.torus(0.69, 0.05, 10, 40), orange, { p: [0, 0.35, 0], r: [Math.PI / 2, 0, 0] }));
  g.add(mesh(G.torus(0.6, 0.04, 10, 40), orange, { p: [0, 1.3, 0], r: [Math.PI / 2, 0, 0] }));
  g.add(mesh(G.sphere(0.3, 24, 16), M.glass(0x9fd8ff, 0.5), { p: [0, 0.95, 0.5], s: [1, 1, 0.5], cast: false }));
  g.add(mesh(G.torus(0.3, 0.035, 8, 28), M.chrome(), { p: [0, 0.95, 0.56] }));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = new THREE.Group(); leg.position.set(Math.cos(a) * 0.55, 0.25, Math.sin(a) * 0.55); leg.rotation.y = -a;
    leg.add(mesh(G.cyl(0.03, 0.03, 0.5, 8), M.darkMetal(), { p: [0.15, -0.15, 0], r: [0, 0, 0.9] }));
    leg.add(mesh(G.cyl(0.1, 0.12, 0.04, 12), M.darkMetal(), { p: [0.33, -0.33, 0] }));
    g.add(leg);
  }
  const thruster = mesh(G.cyl(0.25, 0.35, 0.18, 20, true), M.darkMetal(), { p: [0, -0.05, 0] });
  g.add(thruster);
  const fm = flameMaterial(new THREE.Color(1.0, 0.5, 0.15), true); fm.uniforms.uPower.value = 1;
  const flame = new THREE.Group(); flame.position.set(0, -0.08, 0);
  flame.add(mesh(G.cone(0.3, 1.8, 24, 1, true), fm, { p: [0, -0.9, 0], r: [Math.PI, 0, 0], cast: false }));
  flame.add(mesh(G.cone(0.17, 1.0, 20, 1, true), fm, { p: [0, -0.5, 0], r: [Math.PI, 0, 0], cast: false }));
  g.add(flame);
  g.add(mesh(G.plane(0.5, 0.18), M.tex(Tex.label('JDF-01', '#f2f4f7', '#ff7a1a', 256, 96, 'bold 60px Arial Black'), 0.4), { p: [0, 0.62, 0.66], r: [-0.1, 0, 0], cast: false }));
  const beacon = mesh(G.sphere(0.06, 10, 8), M.glow(0xff3030, 4), { p: [0, 1.92, 0], cast: false });
  g.add(beacon);
  return { group: g, flame, beacon };
}

export function buildSupplyPod() {
  const g = new THREE.Group();
  const body = M.plastic(0x2b84ff, 0.35);
  g.add(mesh(G.rbox(0.8, 0.7, 0.6, 0.08, 4), body, { p: [0, 0.35, 0] }));
  g.add(mesh(G.box(0.82, 0.08, 0.62), M.tex(Tex.stripes(), 0.5), { p: [0, 0.12, 0] }));
  g.add(mesh(G.plane(0.5, 0.2), M.tex(Tex.label('SUPPLY', '#ffffff', '#2b84ff', 256, 96, 'bold 56px Arial Black'), 0.4), { p: [0, 0.45, 0.305], cast: false }));
  g.add(mesh(G.cyl(0.02, 0.02, 0.5, 8), M.steel(), { p: [0.3, 0.95, 0] }));
  const beacon = mesh(G.sphere(0.06, 10, 8), M.glow(0x40ff80, 5), { p: [0.3, 1.22, 0], cast: false });
  g.add(beacon);
  const chute = mesh(G.custom('chute', () => new THREE.SphereGeometry(0.9, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.4)), M.plastic(0xff7a1a, 0.6), { p: [0, 2.2, 0], cast: false });
  chute.material = chute.material.clone(); chute.material.side = THREE.DoubleSide;
  const lines = new THREE.Group();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; lines.add(mesh(G.tube('chl' + i, [[Math.cos(a) * 0.35, 0.7, Math.sin(a) * 0.25], [Math.cos(a) * 0.75, 1.7, Math.sin(a) * 0.75]], 0.006, 4, 3), M.matte(0xffffff, 0.8), { cast: false })); }
  const chuteG = new THREE.Group(); chuteG.add(chute, lines);
  g.add(chuteG);
  return { group: g, beacon, chute: chuteG };
}

// ---------------------------------------------------------- satellite ------
export function buildSatellite() {
  const g = new THREE.Group();
  const body = mesh(G.rbox(0.6, 0.5, 0.5, 0.04, 2), M.tex(Tex.foil(), 0.35, 0.9), {});
  g.add(body);
  for (const s of [-1, 1]) {
    g.add(mesh(G.cyl(0.02, 0.02, 0.35, 8), M.steel(), { p: [s * 0.45, 0, 0], r: [0, 0, Math.PI / 2] }));
    const panel = mesh(G.box(0.9, 0.02, 0.45), M.tex(Tex.solar(), 0.25, 0.4), { p: [s * 1.05, 0, 0] });
    g.add(panel);
    g.add(mesh(G.box(0.92, 0.03, 0.03), M.steel(), { p: [s * 1.05, 0, 0.23] }));
    g.add(mesh(G.box(0.92, 0.03, 0.03), M.steel(), { p: [s * 1.05, 0, -0.23] }));
  }
  const dish = mesh(G.custom('dish', () => new THREE.SphereGeometry(0.28, 24, 8, 0, Math.PI * 2, 0, Math.PI * 0.35)), M.white(), { p: [0, 0.5, 0], r: [Math.PI, 0, 0] });
  dish.material = dish.material.clone(); dish.material.side = THREE.DoubleSide;
  g.add(dish, mesh(G.cyl(0.015, 0.015, 0.3, 6), M.steel(), { p: [0, 0.38, 0] }));
  const cannon = new THREE.Group();
  cannon.position.set(0, -0.3, 0);
  cannon.add(mesh(G.sphere(0.13, 16, 12), M.darkMetal()));
  cannon.add(mesh(G.cyl(0.04, 0.05, 0.4, 12), M.darkMetal(), { p: [0, -0.22, 0] }));
  const muzzle = mesh(G.sphere(0.04, 8, 6), M.glow(0xff3050, 4), { p: [0, -0.43, 0], cast: false });
  cannon.add(muzzle);
  g.add(cannon);
  const blink = mesh(G.sphere(0.03, 8, 6), M.glow(0x40ff80, 4), { p: [0.25, 0.27, 0.2], cast: false });
  g.add(blink);
  return { group: g, cannon, muzzle, blink };
}

// -------------------------------------------------------- dig buddy ------
export function buildDrone() {
  const g = new THREE.Group();
  const shell = M.plastic(0xffb21a, 0.3);
  g.add(mesh(G.custom('droneBase', () => new THREE.SphereGeometry(0.3, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), shell, { p: [0, 0, 0] }));
  g.add(mesh(G.torus(0.3, 0.035, 8, 32), M.darkMetal(), { r: [Math.PI / 2, 0, 0] }));
  const pilot = new Jelly({ color: 0xff6fb0, eyeColor: 0x8a2be2, accessory: 'buddy' });
  pilot.root.scale.setScalar(0.38);
  pilot.root.position.set(0, -0.02, 0);
  g.add(pilot.root);
  g.add(mesh(G.custom('droneDome', () => new THREE.SphereGeometry(0.3, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2)), M.glass(0xcfefff, 0.22), { cast: false }));
  const rotors = [];
  for (const s of [-1, 1]) {
    const arm = mesh(G.cyl(0.02, 0.02, 0.3, 8), M.darkMetal(), { p: [s * 0.4, -0.02, 0], r: [0, 0, Math.PI / 2] });
    const hub = new THREE.Group(); hub.position.set(s * 0.55, 0.02, 0);
    hub.add(mesh(G.cyl(0.04, 0.04, 0.05, 10), M.darkMetal()));
    const blades = new THREE.Group();
    for (let i = 0; i < 3; i++) blades.add(mesh(G.box(0.3, 0.008, 0.05), M.plastic(0x222222, 0.4), { r: [0, (i / 3) * Math.PI * 2, 0], p: [0, 0.03, 0] }));
    hub.add(blades);
    rotors.push(blades);
    g.add(arm, hub);
  }
  const laser = mesh(G.cyl(0.03, 0.04, 0.12, 10), M.darkMetal(), { p: [0, -0.3, 0] });
  const lens = mesh(G.sphere(0.03, 8, 6), M.glow(0x40e0ff, 4), { p: [0, -0.37, 0], cast: false });
  g.add(laser, lens);
  return { group: g, rotors, pilot, lens };
}

// ------------------------------------------------------------- meteor ------
export function buildMeteor(seed = 1) {
  const g = new THREE.Group();
  const rock = mesh(rockGeo(0.35, 2, 0.3, seed), new THREE.MeshStandardMaterial({ color: 0x3a2a22, roughness: 0.8, emissive: 0xff4a10, emissiveIntensity: 0.35, flatShading: true }));
  g.add(rock);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: Tex.glow(), color: new THREE.Color(3, 1.2, 0.3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.setScalar(1.6);
  g.add(glow);
  return { group: g, rock };
}

// ------------------------------------------------------------ comet -------
export function buildComet() {
  const g = new THREE.Group();
  g.add(mesh(rockGeo(0.3, 2, 0.25, 9), M.metal(0xffd24a, 0.15, { emissive: new THREE.Color(0.5, 0.35, 0.05) })));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: Tex.star4(), color: new THREE.Color(3, 2.4, 0.8), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.setScalar(2.4);
  g.add(glow);
  return { group: g, glow };
}

// --------------------------------------------------------- boss face -------
export function buildBossFace() {
  const g = new THREE.Group();
  const eyes = [];
  const white = new THREE.MeshPhysicalMaterial({ color: 0xfff4e6, roughness: 0.2, clearcoat: 1, emissive: 0x221100, emissiveIntensity: 0.3 });
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 2.1, 0, 0);
    e.add(mesh(G.sphere(1.0, 32, 24), white));
    const look = new THREE.Group();
    look.add(mesh(G.sphere(0.48, 24, 18), M.plastic(0xff3c1a, 0.2, { emissive: new THREE.Color(0.6, 0.1, 0.0) }), { p: [0, 0, 0.72], s: [1, 1, 0.45] }));
    look.add(mesh(G.sphere(0.24, 16, 12), M.plastic(0x050505, 0.1), { p: [0, 0, 0.9], s: [1, 1, 0.35] }));
    look.add(mesh(G.sphere(0.08, 8, 6), M.glow(0xffffff, 3), { p: [0.15, 0.18, 0.96], cast: false }));
    e.add(look);
    const brow = mesh(rockGeo(0.6, 1, 0.2, 4 + s, [1.8, 0.45, 0.7]), new THREE.MeshStandardMaterial({ color: 0x4a423c, roughness: 0.95, flatShading: true }), { p: [0, 1.05, 0.35], r: [0, 0, s * -0.35] });
    e.add(brow);
    const lid = mesh(G.hemi(1.03, 28, 10), new THREE.MeshStandardMaterial({ color: 0x5c534c, roughness: 0.9 }), { r: [-1.2, 0, 0] });
    e.add(lid);
    g.add(e);
    eyes.push({ g: e, look, brow, lid, side: s });
  }
  const mouth = new THREE.Group(); mouth.position.set(0, -2.1, 0.2);
  mouth.add(mesh(G.sphere(1.3, 28, 16), M.plastic(0x1a0505, 0.6), { s: [1.4, 0.38, 0.4] }));
  for (let i = 0; i < 6; i++) mouth.add(mesh(G.rbox(0.32, 0.32, 0.2, 0.06, 2), M.plastic(0xf2ead8, 0.4), { p: [-1.1 + i * 0.44, 0.3, 0.32], r: [0, 0, (i % 2 ? 0.1 : -0.1)] }));
  g.add(mouth);
  return { group: g, eyes, mouth };
}
