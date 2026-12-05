// ============================================================================
//  Jelly characters: gummy bodies with jiggle physics, expressive eyes,
//  fishbowl helmets, jetpacks and personality accessories.
// ============================================================================
import * as THREE from 'three';
import { G, mesh, group, rockGeo } from './kit.js';
import { M, createJellyMaterial, shared } from '../render/materials.js';
import { Tex } from '../render/textures.js';
import { rand } from '../core/util.js';

const BODY_PROFILE = [[0, 0], [0.26, 0.004], [0.37, 0.035], [0.43, 0.11], [0.452, 0.22], [0.45, 0.33], [0.43, 0.45], [0.39, 0.57], [0.32, 0.68], [0.22, 0.78], [0.1, 0.845], [0, 0.862]];
function bodyGeo() {
  return G.custom('jellybody', () => {
    const curve = new THREE.SplineCurve(BODY_PROFILE.map(([x, y]) => new THREE.Vector2(x, y)));
    const pts = curve.getPoints(40);
    pts[0].x = 0; pts[pts.length - 1].x = 0;
    return new THREE.LatheGeometry(pts, 56);
  });
}

export function glassHelmetMaterial() {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xdff2ff, roughness: 0.02, metalness: 0, transparent: true, opacity: 1, clearcoat: 1, clearcoatRoughness: 0,
    envMapIntensity: 2.6, depthWrite: false, side: THREE.FrontSide, iridescence: 0.35, iridescenceIOR: 1.25, specularIntensity: 1,
  });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      { vec3 Vv = normalize(vViewPosition); float fr = pow(1.0 - clamp(dot(normal, Vv), 0.0, 1.0), 3.0);
        diffuseColor.a = mix(0.06, 0.85, fr); outgoingLight += vec3(0.25, 0.45, 0.7) * fr * 0.35; }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'helmetglass';
  return m;
}

export function flameMaterial(color = new THREE.Color(1.0, 0.55, 0.15), invert = false) {
  return new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { uTime: shared.time, uPower: { value: 0 }, uColor: { value: color } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uTime; uniform float uPower; uniform vec3 uColor; varying vec2 vUv;
      void main(){
        float t = ${invert ? '1.0 - vUv.y' : 'vUv.y'}; // 1 at nozzle
        float flick = 0.75 + 0.25 * sin(uTime * 60.0 + vUv.x * 30.0) * sin(uTime * 37.0);
        float a = pow(t, 1.6) * flick * uPower;
        vec3 c = mix(uColor, vec3(1.0, 0.95, 0.8), pow(t, 4.0));
        gl_FragColor = vec4(c * a * 3.0, 1.0);
      }`,
  });
}

export class Jelly {
  constructor(opts = {}) {
    const color = opts.color ?? 0x6ef04a;
    this.opts = opts;
    this.root = new THREE.Group();          // owner positions/rotates this
    this.yaw = new THREE.Group();           // facing
    this.squash = new THREE.Group();        // squash & stretch around feet
    this.root.add(this.yaw); this.yaw.add(this.squash);
    this.mat = createJellyMaterial(color, { baseY: 0.05, height: 0.82, sss: opts.sss ?? 0.6 });
    this.darkMat = createJellyMaterial(new THREE.Color(color).multiplyScalar(0.7), { baseY: 0, height: 1, sss: 0.4 });
    const body = mesh(bodyGeo(), this.mat);
    this.body = body;
    this.squash.add(body);

    // ---- head features (follow jiggle) ----
    this.head = new THREE.Group();
    this.squash.add(this.head);
    const eyeWhite = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.2 });
    const irisMat = new THREE.MeshPhysicalMaterial({ color: opts.eyeColor ?? 0x2b7bff, roughness: 0.2, clearcoat: 1, emissive: new THREE.Color(opts.eyeColor ?? 0x2b7bff).multiplyScalar(0.15) });
    const pupilMat = M.plastic(0x050608, 0.1);
    const lidMat = this.mat;
    this.eyes = [];
    const eyeR = opts.eyeSize ?? 0.112;
    const eyeSpread = opts.eyeSpread ?? 0.135;
    const eyeY = opts.eyeY ?? 0.53;
    const nEyes = opts.cyclops ? 1 : 2;
    for (let e = 0; e < nEyes; e++) {
      const side = nEyes === 1 ? 0 : (e === 0 ? -1 : 1);
      const eg = new THREE.Group();
      eg.position.set(side * eyeSpread, eyeY, 0.34);
      const white = mesh(G.sphere(eyeR, 28, 20), eyeWhite);
      const look = new THREE.Group();
      const iris = mesh(G.sphere(eyeR * 0.56, 20, 14), irisMat, { p: [0, 0, eyeR * 0.72], s: [1, 1, 0.45] });
      const pupil = mesh(G.sphere(eyeR * 0.3, 16, 12), pupilMat, { p: [0, 0, eyeR * 0.88], s: [1, 1, 0.4] });
      const glint = mesh(G.sphere(eyeR * 0.12, 10, 8), M.glow(0xffffff, 2.5), { p: [eyeR * 0.22, eyeR * 0.26, eyeR * 0.97], cast: false });
      const glint2 = mesh(G.sphere(eyeR * 0.06, 8, 6), M.glow(0xffffff, 2), { p: [-eyeR * 0.15, -eyeR * 0.2, eyeR * 0.98], cast: false });
      look.add(iris, pupil);
      eg.add(white, look, glint, glint2);
      // eyelids (upper + lower hemispheres that close)
      const lidU = mesh(G.hemi(eyeR * 1.06, 24, 8), lidMat, { cast: false });
      const lidL = mesh(G.hemi(eyeR * 1.05, 24, 8), lidMat, { r: [Math.PI, 0, 0], cast: false });
      eg.add(lidU, lidL);
      this.head.add(eg);
      this.eyes.push({ g: eg, look, lidU, lidL, side });
    }
    // mouth
    this.mouth = new THREE.Group();
    this.mouth.position.set(0, opts.mouthY ?? 0.36, 0.445);
    const mouthMat = M.plastic(0x3a0610, 0.4);
    this.smile = mesh(G.torus(0.075, 0.016, 8, 24, Math.PI), mouthMat, { r: [0, 0, Math.PI], cast: false });
    this.mouthOpen = mesh(G.sphere(0.075, 20, 14), mouthMat, { s: [1, 0.3, 0.45], cast: false });
    const tongue = mesh(G.sphere(0.045, 12, 10), M.plastic(0xff6f8a, 0.4), { p: [0, -0.03, 0.01], s: [1, 0.5, 0.6], cast: false });
    this.mouthOpen.add(tongue);
    this.mouth.add(this.smile, this.mouthOpen);
    this.head.add(this.mouth);
    // cheeks
    const blush = new THREE.MeshStandardMaterial({ color: 0xff6b8b, transparent: true, opacity: 0.45, roughness: 0.6, depthWrite: false });
    for (const s of [-1, 1]) this.head.add(mesh(G.sphere(0.055, 14, 10), blush, { p: [s * 0.25, 0.42, 0.355], s: [1, 0.55, 0.3], cast: false }));

    // ---- limbs ----
    this.arms = [];
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(s * 0.4, 0.3, 0.05);
      const arm = mesh(G.capsule(0.06, 0.14, 6, 12), this.mat, { p: [0, -0.11, 0] });
      const hand = mesh(G.sphere(0.075, 16, 12), this.mat, { p: [0, -0.22, 0] });
      pivot.add(arm, hand);
      pivot.rotation.z = s * 0.35;
      const socket = new THREE.Group(); socket.position.set(0, -0.22, 0.02); pivot.add(socket);
      this.squash.add(pivot);
      this.arms.push({ pivot, hand, socket, side: s });
    }
    this.feet = [];
    for (const s of [-1, 1]) {
      const f = mesh(G.sphere(0.12, 18, 12), this.darkMat, { p: [s * 0.18, 0.035, 0.06], s: [1.15, 0.5, 1.35] });
      this.root.add(f);
      this.feet.push({ m: f, side: s, base: f.position.clone() });
    }

    // ---- optional gear ----
    if (opts.helmet) this._buildHelmet();
    if (opts.jetpack) this._buildJetpack();
    if (opts.antenna) this._buildAntenna(opts.helmet ? 0.97 : 0.86);
    if (opts.accessory) this._buildAccessory(opts.accessory);

    // ---- state ----
    this.jig = new THREE.Vector2(); this.jigV = new THREE.Vector2();
    this.sq = 0; this.sqV = 0;
    this.blinkT = rand(1, 4); this.blink = 0;
    this.lookT = new THREE.Vector2(); this.lookC = new THREE.Vector2();
    this.mouthT = 0; this.mouthC = 0; this.talk = 0;
    this.walkPhase = 0; this.walkAmt = 0;
    this.antV = new THREE.Vector2(); this.antP = new THREE.Vector2();
    this.thrust = 0;
    this.root.traverse((o) => { if (o.isMesh && o.material && o.material.transparent) o.castShadow = false; });
  }

  _buildHelmet() {
    const hg = new THREE.Group();
    const glass = mesh(G.custom('helmetglass', () => new THREE.SphereGeometry(0.56, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.69)), glassHelmetMaterial(), { p: [0, 0.43, 0], cast: false, recv: false });
    glass.renderOrder = 5;
    const collar = mesh(G.torus(0.45, 0.055, 16, 48), M.metal(0xd9dde3, 0.22), { p: [0, 0.12, 0], r: [Math.PI / 2, 0, 0] });
    const collar2 = mesh(G.torus(0.43, 0.025, 10, 48), M.metal(0x2a2f36, 0.35), { p: [0, 0.075, 0], r: [Math.PI / 2, 0, 0] });
    hg.add(glass, collar, collar2);
    // rivets + little status light
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      hg.add(mesh(G.sphere(0.016, 8, 6), M.metal(0xffffff, 0.2), { p: [Math.cos(a) * 0.45, 0.17, Math.sin(a) * 0.45] }));
    }
    const led = mesh(G.sphere(0.02, 10, 8), M.glow(0x40ff80, 3), { p: [0.3, 0.14, 0.36], cast: false });
    this.led = led;
    hg.add(led);
    this.helmet = hg; this.squash.add(hg);
  }

  _buildJetpack() {
    const jp = new THREE.Group();
    jp.position.set(0, 0.36, -0.42);
    const shell = mesh(G.rbox(0.42, 0.46, 0.2, 0.06, 4), M.plastic(0xf1f1f1, 0.3));
    const stripe = mesh(G.rbox(0.43, 0.08, 0.205, 0.02, 2), M.plastic(0xff3b3b, 0.3), { p: [0, 0.1, 0] });
    jp.add(shell, stripe);
    const tankMat = M.plastic(0xff4141, 0.25);
    this.flames = [];
    for (const s of [-1, 1]) {
      const tank = mesh(G.capsule(0.085, 0.3, 8, 16), tankMat, { p: [s * 0.16, -0.02, -0.12] });
      const band = mesh(G.torus(0.088, 0.012, 8, 24), M.metal(0xc8ccd2, 0.25), { p: [s * 0.16, 0.08, -0.12], r: [Math.PI / 2, 0, 0] });
      const nozzle = mesh(G.cyl(0.05, 0.085, 0.12, 20, true), M.metal(0x2b2f35, 0.4), { p: [s * 0.16, -0.28, -0.12] });
      const nozIn = mesh(G.cyl(0.04, 0.07, 0.1, 16, true), M.glow(0xff7a20, 1.2), { p: [s * 0.16, -0.285, -0.12], cast: false });
      const flame = mesh(G.custom('flamecone', () => { const g = new THREE.ConeGeometry(0.075, 0.6, 16, 1, true); g.translate(0, -0.3, 0); g.rotateX(Math.PI); g.translate(0, 0, 0); return g; }), flameMaterial(), { p: [s * 0.16, -0.34, -0.12], r: [Math.PI, 0, 0], cast: false, recv: false });
      flame.scale.set(1, 0.01, 1);
      jp.add(tank, band, nozzle, nozIn, flame);
      this.flames.push(flame);
    }
    // vents + gauge
    for (let i = 0; i < 4; i++) jp.add(mesh(G.box(0.2, 0.012, 0.02), M.metal(0x30343b, 0.4), { p: [0, -0.06 - i * 0.035, 0.1] }));
    const gauge = mesh(G.cyl(0.04, 0.04, 0.02, 20), M.metal(0xcfd3d9, 0.2), { p: [0.12, 0.17, 0.1], r: [Math.PI / 2, 0, 0] });
    const needle = mesh(G.box(0.004, 0.03, 0.004), M.glow(0xff2020, 2), { p: [0.12, 0.18, 0.112], cast: false });
    jp.add(gauge, needle);
    // straps
    for (const s of [-1, 1]) this.squash.add(mesh(G.torus(0.45, 0.02, 6, 32, Math.PI * 0.42), M.matte(0x2a2a30, 0.7), { p: [0, 0.32 + (s > 0 ? 0.02 : -0.02), 0], r: [Math.PI / 2, 0, s > 0 ? -0.05 : Math.PI + 0.05] }));
    this.jetpack = jp;
    this.squash.add(jp);
  }

  _buildAntenna(top) {
    const base = new THREE.Group();
    base.position.set(0.12, top - 0.04, -0.02);
    const stalk = new THREE.Group();
    stalk.add(mesh(G.cyl(0.008, 0.012, 0.26, 8), M.metal(0x9aa3ad, 0.3), { p: [0, 0.13, 0] }));
    const bulb = mesh(G.sphere(0.04, 16, 12), M.glow(this.opts.antennaColor ?? 0xff4060, 2.6), { p: [0, 0.27, 0], cast: false });
    stalk.add(bulb);
    base.add(mesh(G.cyl(0.03, 0.035, 0.03, 12), M.metal(0x2a2f36, 0.3)), stalk);
    this.antenna = stalk; this.bulb = bulb;
    this.squash.add(base);
  }

  _buildAccessory(kind) {
    const h = this.head;
    if (kind === 'commander') {
      // mustache
      const mm = M.matte(0x3b2214, 0.65);
      for (const s of [-1, 1]) {
        const pts = [[0, 0, 0], [s * 0.06, -0.015, 0.01], [s * 0.12, -0.005, 0.0], [s * 0.16, 0.035, -0.01], [s * 0.15, 0.06, -0.01]];
        h.add(mesh(G.tube('stache' + s, pts, 0.026, 24, 10), mm, { p: [0, 0.43, 0.43] }));
      }
      // cap
      const cap = new THREE.Group(); cap.position.set(0, 0.78, 0); cap.rotation.x = -0.12;
      cap.add(mesh(G.cyl(0.33, 0.27, 0.16, 32), M.matte(0x2f3b2a, 0.7)));
      cap.add(mesh(G.cyl(0.275, 0.275, 0.05, 32), M.matte(0x1a1f17, 0.6), { p: [0, -0.06, 0] }));
      const visor = mesh(G.cyl(0.3, 0.3, 0.025, 32, false), M.plastic(0x0d0f0c, 0.2), { p: [0, -0.07, 0.16], s: [1, 1, 0.55] });
      cap.add(visor);
      cap.add(mesh(G.octa(0.055), M.gold(), { p: [0, 0.01, 0.31], s: [1, 1, 0.4] }));
      cap.add(mesh(G.torus(0.06, 0.01, 6, 20), M.gold(), { p: [0, 0.01, 0.305] }));
      this.squash.add(cap);
      // headset
      const hs = new THREE.Group();
      hs.add(mesh(G.torus(0.47, 0.018, 8, 40, Math.PI), M.black(), { p: [0, 0.48, 0] }));
      hs.add(mesh(G.cyl(0.08, 0.08, 0.06, 20), M.black(), { p: [-0.46, 0.48, 0], r: [0, 0, Math.PI / 2] }));
      hs.add(mesh(G.tube('mic', [[-0.46, 0.45, 0.03], [-0.38, 0.36, 0.3], [-0.12, 0.33, 0.42]], 0.01, 16, 6), M.black()));
      hs.add(mesh(G.sphere(0.03, 12, 10), M.matte(0x222222, 0.9), { p: [-0.1, 0.33, 0.43] }));
      this.squash.add(hs);
      // medals
      for (let i = 0; i < 3; i++) this.squash.add(mesh(G.cyl(0.03, 0.03, 0.01, 16), [M.gold(), M.metal(0xc0c6cc, 0.2), M.copper()][i], { p: [-0.2 + i * 0.07, 0.15, 0.44], r: [Math.PI / 2 - 0.3, 0, 0] }));
    } else if (kind === 'doctor') {
      const rim = M.metal(0x1d1f22, 0.3);
      for (const s of [-1, 1]) {
        h.add(mesh(G.torus(0.095, 0.014, 10, 32), rim, { p: [s * 0.135, 0.53, 0.43] }));
        h.add(mesh(G.circle(0.09, 24), M.glass(0xd8f4ff, 0.18), { p: [s * 0.135, 0.53, 0.435], cast: false }));
        h.add(mesh(G.box(0.012, 0.012, 0.32), rim, { p: [s * 0.23, 0.55, 0.27], r: [0, -s * 0.25, 0] }));
      }
      h.add(mesh(G.torus(0.035, 0.01, 6, 12, Math.PI), rim, { p: [0, 0.54, 0.44] }));
      // wild hair
      const hm = M.matte(0xe8eef2, 0.8);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI - Math.PI / 2;
        const pts = [[0, 0, 0], [Math.sin(a) * 0.08, 0.07, 0.02], [Math.sin(a) * 0.16, 0.1, -0.02], [Math.sin(a) * 0.2, 0.06, 0.03]];
        this.squash.add(mesh(G.tube('hair' + i, pts, 0.025, 16, 6), hm, { p: [Math.sin(a) * 0.12, 0.8, -0.05] }));
      }
      // lab coat
      const coat = mesh(G.custom('coat', () => new THREE.CylinderGeometry(0.46, 0.5, 0.3, 40, 1, true, 0.35, Math.PI * 2 - 0.7)), M.matte(0xf4f6f8, 0.75), { p: [0, 0.15, 0], r: [0, Math.PI / 2 + Math.PI, 0] });
      coat.material = coat.material.clone(); coat.material.side = THREE.DoubleSide;
      this.squash.add(coat);
      this.squash.add(mesh(G.box(0.05, 0.08, 0.02), M.plastic(0x2a6bff, 0.3), { p: [0.2, 0.22, 0.43], r: [0, 0.4, 0] }));
    } else if (kind === 'barry') {
      const shades = M.plastic(0x0a0a0c, 0.05, { clearcoat: 1 });
      for (const s of [-1, 1]) h.add(mesh(G.rbox(0.17, 0.09, 0.04, 0.03, 3), shades, { p: [s * 0.11, 0.55, 0.43], r: [0, s * 0.15, s * -0.05] }));
      h.add(mesh(G.box(0.06, 0.015, 0.02), M.gold(), { p: [0, 0.57, 0.45] }));
      h.add(mesh(G.box(0.025, 0.03, 0.01), M.gold(), { p: [0.03, 0.345, 0.47] }));
      // backwards cap
      const cap = new THREE.Group(); cap.position.set(0, 0.74, -0.02); cap.rotation.set(-0.15, Math.PI, 0);
      cap.add(mesh(G.hemi(0.27, 28, 10), M.plastic(0x1f6bff, 0.5)));
      cap.add(mesh(G.cyl(0.25, 0.25, 0.02, 28), M.plastic(0x1f6bff, 0.5), { p: [0, 0, 0.22], s: [1, 1, 0.6] }));
      cap.add(mesh(G.sphere(0.03, 10, 8), M.plastic(0xffffff, 0.4), { p: [0, 0.27, 0] }));
      this.squash.add(cap);
      // gold chain + medallion
      this.squash.add(mesh(G.torus(0.42, 0.022, 8, 48), M.gold(), { p: [0, 0.2, 0.04], r: [Math.PI / 2 - 0.25, 0, 0] }));
      const med = mesh(G.cyl(0.07, 0.07, 0.02, 24), M.gold(), { p: [0, 0.13, 0.47], r: [Math.PI / 2, 0, 0] });
      med.add(mesh(G.plane(0.1, 0.1), new THREE.MeshStandardMaterial({ map: Tex.label('$', '#d9a42a', '#7a4d00', 128, 128, 'bold 110px Arial Black'), metalness: 1, roughness: 0.25 }), { p: [0, 0.011, 0], r: [-Math.PI / 2, 0, 0] }));
      this.squash.add(med);
    } else if (kind === 'buddy') {
      // little hard hat
      const hat = new THREE.Group(); hat.position.set(0, 0.76, 0);
      hat.add(mesh(G.hemi(0.3, 24, 10), M.plastic(0xffc400, 0.35)));
      hat.add(mesh(G.cyl(0.36, 0.36, 0.025, 28), M.plastic(0xffc400, 0.35)));
      hat.add(mesh(G.cyl(0.05, 0.06, 0.05, 12), M.glow(0xfff2b0, 2), { p: [0, 0.2, 0.22], r: [1.2, 0, 0] }));
      this.squash.add(hat);
    }
  }

  // Physics-ish animation update. accel: local-space Vector2 acceleration (for jiggle)
  update(dt, accel = null) {
    // jiggle spring: follows inverse of acceleration
    const k = 140, c = 7.5;
    const tx = accel ? -accel.x * 0.0035 : 0, ty = accel ? -accel.y * 0.0025 : 0;
    this.jigV.x += (-k * (this.jig.x - tx) - c * this.jigV.x) * dt;
    this.jigV.y += (-k * (this.jig.y - ty) - c * this.jigV.y) * dt;
    this.jig.x += this.jigV.x * dt; this.jig.y += this.jigV.y * dt;
    this.jig.x = Math.max(-0.18, Math.min(0.18, this.jig.x)); this.jig.y = Math.max(-0.15, Math.min(0.15, this.jig.y));
    const u = this.mat.userData.u;
    u.uJiggle.value.set(this.jig.x, this.jig.y, 0);
    u.uWobble.value = Math.min(1.5, Math.hypot(this.jigV.x, this.jigV.y) * 2 + 0.25);
    this.head.position.set(this.jig.x * 0.75, this.jig.y * 0.6, 0);
    if (this.helmet) this.helmet.position.set(this.jig.x * 0.25, this.jig.y * 0.2, 0);
    // squash spring
    this.sqV += (-260 * this.sq - 11 * this.sqV) * dt;
    this.sq += this.sqV * dt;
    const s = Math.max(-0.35, Math.min(0.45, this.sq));
    this.squash.scale.set(1 + s * 0.55, 1 - s, 1 + s * 0.55);
    // blink
    this.blinkT -= dt;
    if (this.blinkT <= 0) { this.blink = 0.14; this.blinkT = rand(1.8, 5); if (Math.random() < 0.2) this.blinkT = 0.25; }
    let lid = 0;
    if (this.blink > 0) { this.blink -= dt; lid = Math.sin((1 - this.blink / 0.14) * Math.PI); }
    const lidOpen = this.lidBase ?? 0.0;
    for (const e of this.eyes) {
      const closed = Math.max(lid, lidOpen);
      e.lidU.rotation.x = -1.35 + closed * 1.75;
      e.lidL.rotation.x = Math.PI + 1.45 - closed * 1.75;
    }
    // look
    this.lookC.lerp(this.lookT, 1 - Math.exp(-10 * dt));
    for (const e of this.eyes) { e.look.rotation.y = this.lookC.x * 0.55; e.look.rotation.x = -this.lookC.y * 0.45; }
    // mouth
    if (this.talk > 0) { this.talk -= dt; this.mouthT = 0.35 + 0.35 * Math.abs(Math.sin(performance.now() * 0.025)); }
    this.mouthC += (this.mouthT - this.mouthC) * (1 - Math.exp(-14 * dt));
    const mo = this.mouthC;
    this.smile.visible = mo < 0.25;
    this.mouthOpen.visible = mo >= 0.12;
    this.mouthOpen.scale.set(0.8 + mo * 0.3, 0.15 + mo * 0.9, 0.45);
    // walking feet
    this.walkPhase += dt * 14 * this.walkAmt;
    for (const f of this.feet) {
      const ph = this.walkPhase + (f.side > 0 ? Math.PI : 0);
      f.m.position.set(f.base.x, f.base.y + Math.max(0, Math.sin(ph)) * 0.09 * this.walkAmt, f.base.z + Math.cos(ph) * 0.06 * this.walkAmt);
    }
    this.squash.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.03 * this.walkAmt;
    // antenna spring
    if (this.antenna) {
      this.antV.x += (-90 * this.antP.x - 4 * this.antV.x - this.jigV.x * 12) * dt;
      this.antV.y += (-90 * this.antP.y - 4 * this.antV.y) * dt;
      this.antP.x += this.antV.x * dt; this.antP.y += this.antV.y * dt;
      this.antenna.rotation.z = this.antP.x; this.antenna.rotation.x = this.antP.y;
    }
    // flames
    if (this.flames) for (const f of this.flames) {
      f.material.uniforms.uPower.value = this.thrust;
      f.scale.set(1 + this.thrust * 0.25, Math.max(0.01, this.thrust * (0.9 + Math.random() * 0.25)), 1 + this.thrust * 0.25);
    }
    if (this.led) this.led.visible = (performance.now() % 1200) < 900;
  }
  impulse(x, y) { this.jigV.x += x; this.jigV.y += y; }
  land(v) { this.sqV += Math.min(9, v * 0.9); }
  stretch(v) { this.sqV -= v; }
  say(t = 0.6) { this.talk = Math.max(this.talk, t); }
  setLook(x, y) { this.lookT.set(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))); }
}

// ----------------------------------------------------------------------------
// Gobbler critter: rocky-shelled jelly with one huge eye and tiny teeth
// ----------------------------------------------------------------------------
export class Gobbler {
  constructor(golden = false) {
    this.root = new THREE.Group();
    this.inner = new THREE.Group();
    this.root.add(this.inner);
    const col = golden ? 0xffd34a : 0xa06bff;
    this.mat = createJellyMaterial(col, { baseY: 0, height: 0.6, sss: 0.6 });
    const body = mesh(G.sphere(0.34, 32, 24), this.mat, { p: [0, 0.3, 0], s: [1, 0.88, 0.95] });
    const shellMat = golden ? M.metal(0xffc843, 0.2) : new THREE.MeshStandardMaterial({ color: 0x6d6158, roughness: 0.9, flatShading: true });
    const shell = mesh(rockGeo(0.37, 1, 0.18, golden ? 7 : 3, [1, 0.7, 1]), shellMat, { p: [0, 0.42, -0.07], r: [-0.35, 0, 0] });
    // spikes on shell
    for (let i = 0; i < 5; i++) shell.add(mesh(G.cone(0.05, 0.14, 6), shellMat, { p: [-0.2 + i * 0.1, 0.22, -0.05 - Math.abs(i - 2) * 0.05], r: [-0.3, 0, (i - 2) * 0.25] }));
    const eyeWhite = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, clearcoat: 1 });
    const eye = new THREE.Group(); eye.position.set(0, 0.36, 0.25);
    eye.add(mesh(G.sphere(0.14, 24, 18), eyeWhite));
    this.pupilG = new THREE.Group();
    this.pupilG.add(mesh(G.sphere(0.08, 16, 12), M.plastic(golden ? 0xff5a00 : 0x18c16a, 0.2), { p: [0, 0, 0.1], s: [1, 1, 0.5] }));
    this.pupilG.add(mesh(G.sphere(0.045, 12, 10), M.plastic(0x020202, 0.1), { p: [0, 0, 0.125], s: [1, 1, 0.4] }));
    this.pupilG.add(mesh(G.sphere(0.018, 8, 6), M.glow(0xffffff, 2.5), { p: [0.03, 0.03, 0.14], cast: false }));
    eye.add(this.pupilG);
    this.eyeLid = mesh(G.hemi(0.148, 20, 8), this.mat, { r: [-1.2, 0, 0] });
    eye.add(this.eyeLid);
    const mouth = new THREE.Group(); mouth.position.set(0, 0.17, 0.29);
    mouth.add(mesh(G.sphere(0.09, 16, 10), M.plastic(0x2a0410, 0.4), { s: [1.2, 0.35, 0.5] }));
    for (let i = 0; i < 4; i++) mouth.add(mesh(G.cone(0.02, 0.045, 6), M.plastic(0xffffff, 0.3), { p: [-0.06 + i * 0.04, 0.025, 0.035], r: [Math.PI, 0, 0] }));
    this.mouth = mouth;
    this.legs = [];
    for (let i = 0; i < 4; i++) {
      const l = mesh(G.capsule(0.04, 0.06, 4, 8), this.mat, { p: [(i < 2 ? -1 : 1) * 0.18, 0.04, i % 2 ? 0.12 : -0.08] });
      this.legs.push(l); this.inner.add(l);
    }
    this.inner.add(body, shell, eye, mouth);
    this.t = Math.random() * 10;
    this.belly = 0;
  }
  update(dt, moving) {
    this.t += dt * (moving ? 14 : 3);
    for (let i = 0; i < this.legs.length; i++) this.legs[i].position.y = 0.04 + Math.max(0, Math.sin(this.t + i * 1.6)) * 0.06 * (moving ? 1 : 0.2);
    this.inner.position.y = Math.abs(Math.sin(this.t * 0.5)) * 0.04;
    const s = 1 + this.belly * 0.04;
    this.inner.scale.set(s * (1 + Math.sin(this.t * 0.7) * 0.03), s * (1 - Math.sin(this.t * 0.7) * 0.03), s);
    this.mouth.scale.y = 1 + Math.max(0, Math.sin(this.t * 0.9)) * 0.8;
    this.eyeLid.rotation.x = -1.2 + (Math.sin(this.t * 0.37) > 0.97 ? 1.3 : 0);
    this.mat.userData.u.uWobble.value = moving ? 1 : 0.3;
  }
}

// ----------------------------------------------------------------------------
// Space whale (background event): a huge friendly jelly whale with glow spots
// ----------------------------------------------------------------------------
export function buildSpaceWhale() {
  const g = new THREE.Group();
  const mat = createJellyMaterial(0x4f7dff, { baseY: -1, height: 2, sss: 0.8, inner: 0.6 });
  mat.transparent = true; mat.opacity = 0.92;
  const prof = [[0, -1.6], [0.35, -1.45], [0.7, -0.9], [0.85, -0.2], [0.8, 0.5], [0.6, 1.1], [0.3, 1.5], [0.12, 1.75], [0, 1.85]];
  const body = mesh(G.lathe('whale', prof, 40), mat, { r: [0, 0, Math.PI / 2], s: [1, 1, 0.8], cast: false });
  g.add(body);
  const belly = mesh(G.lathe('whalebelly', prof.map(([x, y]) => [x * 0.92, y * 0.95]), 40), M.plastic(0xbfd2ff, 0.4), { p: [0, -0.12, 0.05], r: [0, 0, Math.PI / 2], s: [0.9, 0.95, 0.75], cast: false });
  g.add(belly);
  // tail flukes
  const fluke = G.extrude('fluke', () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.6, 0.5, 0.9, 0.7); s.quadraticCurveTo(0.6, 0.15, 0.95, -0.1); s.quadraticCurveTo(0.4, 0.0, 0, 0); return s; }, { depth: 0.08, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 });
  const tail = new THREE.Group(); tail.position.set(1.8, 0, 0);
  tail.add(mesh(fluke, mat, { p: [0.4, 0.25, 0], r: [Math.PI / 2, 0, 0.3], cast: false }));
  tail.add(mesh(fluke, mat, { p: [0.4, -0.25, 0], r: [-Math.PI / 2, 0, -0.3], s: [1, -1, 1], cast: false }));
  g.add(tail);
  for (const s of [-1, 1]) {
    const fin = mesh(G.capsule(0.12, 0.5, 4, 10), mat, { p: [-0.4, -0.55, s * 0.55], r: [s * 0.8, 0, 0.6], s: [1, 1, 0.4], cast: false });
    g.add(fin);
  }
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    g.add(mesh(G.sphere(0.06, 10, 8), M.glow(0x9ff2ff, 3), { p: [-1 + (i % 7) * 0.4, 0.45 + Math.sin(a) * 0.1, (i < 7 ? 1 : -1) * 0.42], cast: false }));
  }
  const eye = mesh(G.sphere(0.12, 16, 12), M.plastic(0x0a0a18, 0.1), { p: [-1.15, 0.1, 0.55], cast: false });
  eye.add(mesh(G.sphere(0.03, 8, 6), M.glow(0xffffff, 3), { p: [0.03, 0.04, 0.1], cast: false }));
  g.add(eye);
  const eye2 = eye.clone(); eye2.position.z = -0.55; g.add(eye2);
  g.userData.tail = tail; g.userData.mat = mat;
  return g;
}
