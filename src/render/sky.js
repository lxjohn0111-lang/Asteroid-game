// ============================================================================
//  Background universe: baked nebula sky, stars, sun + flares, photoreal Earth,
//  moon, distant debris, shooting stars, environment map for PBR reflections.
// ============================================================================
import * as THREE from 'three';
import { SNOISE3, QUAD_VS, EQUIRECT_DIR } from './glsl.js';
import { Tex } from './textures.js';
import { rand, lerp, clamp } from '../core/util.js';

// Directions in the "unrolled" camera frame
export const SUN_DIR = new THREE.Vector3(-0.55, 0.58, 0.6).normalize();      // key light (front-left-top)
export const EARTH_LIGHT_DIR = new THREE.Vector3(0.5, 0.25, -0.83).normalize(); // blue rim from earth
const SUN_SKY_DIR = new THREE.Vector3(-0.72, 0.5, -0.48).normalize();          // where the sun disk is drawn
const EARTH_SKY_DIR = new THREE.Vector3(0.36, 0.22, -0.9).normalize();         // where Earth is drawn

function bake(renderer, frag, w, h, uniforms = {}, type = THREE.UnsignedByteType, mips = true) {
  const rt = new THREE.WebGLRenderTarget(w, h, {
    type, format: THREE.RGBAFormat, depthBuffer: false,
    generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping,
  });
  const mat = new THREE.ShaderMaterial({ vertexShader: QUAD_VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  scene.add(quad);
  const prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt);
  renderer.render(scene, cam);
  renderer.setRenderTarget(prev);
  mat.dispose(); quad.geometry.dispose();
  rt.texture.anisotropy = 8;
  return rt;
}

const SKY_FRAG = /* glsl */`
varying vec2 vUv;
${SNOISE3}
${EQUIRECT_DIR}
void main() {
  vec3 d = equirectDir(vUv);
  vec3 bandN = normalize(vec3(0.32, 0.86, 0.39));
  float bd = dot(d, bandN);
  float band = exp(-bd * bd * 11.0);
  float n1 = fbm3(d * 2.2 + 4.0, 6) * 0.5 + 0.5;
  float n2 = fbm3(d * 5.0 + 3.1, 5) * 0.5 + 0.5;
  float dust = smoothstep(0.45, 0.8, fbm3(d * 6.0 + 9.0, 5) * 0.5 + 0.5);
  vec3 mw = vec3(0.85, 0.85, 1.0) * band * (0.25 + 0.75 * n1) * (1.0 - dust * 0.85 * band);
  mw += vec3(1.0, 0.72, 0.5) * pow(band, 4.0) * 0.6 * n2 * (1.0 - dust * 0.7);
  float neb = smoothstep(0.45, 0.95, fbm3(d * 1.25 + 7.0, 6) * 0.5 + 0.5);
  float neb2 = smoothstep(0.5, 0.95, fbm3(d * 1.6 + 17.0, 6) * 0.5 + 0.5);
  float neb3 = smoothstep(0.55, 1.0, fbm3(d * 2.4 + 27.0, 5) * 0.5 + 0.5);
  vec3 col = vec3(0.004, 0.006, 0.014);
  col += vec3(0.5, 0.12, 0.65) * neb * 0.11;
  col += vec3(0.05, 0.35, 0.6) * neb2 * 0.09;
  col += vec3(0.7, 0.2, 0.25) * neb3 * neb * 0.08;
  col += mw * 0.085;
  float st = pow(max(snoise(d * 260.0), 0.0), 14.0);
  col += vec3(0.85, 0.9, 1.0) * st * (0.6 + band * 1.5);
  gl_FragColor = vec4(col, 1.0);
}`;

const ENV_FRAG = /* glsl */`
varying vec2 vUv;
uniform vec3 uSun; uniform vec3 uEarth;
${SNOISE3}
${EQUIRECT_DIR}
void main() {
  vec3 d = equirectDir(vUv);
  vec3 col = vec3(0.016, 0.018, 0.036);
  float s = max(dot(d, uSun), 0.0);
  col += vec3(1.0, 0.93, 0.82) * (pow(s, 90.0) * 60.0 + pow(s, 10.0) * 1.6 + pow(s, 2.0) * 0.18);
  float e = max(dot(d, uEarth), 0.0);
  col += vec3(0.22, 0.5, 1.0) * (pow(e, 8.0) * 1.3 + pow(e, 2.0) * 0.2);
  col += vec3(0.38, 0.12, 0.55) * pow(max(-d.y, 0.0), 2.0) * 0.18;
  // soft "studio" panels make glossy jelly + metal pop
  col += vec3(0.85, 0.92, 1.0) * smoothstep(0.93, 0.975, dot(d, normalize(vec3(0.7, 0.6, 0.4)))) * 1.4;
  col += vec3(1.0, 0.85, 0.7) * smoothstep(0.95, 0.985, dot(d, normalize(vec3(-0.2, 0.9, 0.3)))) * 1.0;
  col += vec3(0.6, 0.75, 1.0) * smoothstep(0.96, 0.99, dot(d, normalize(vec3(-0.8, -0.1, 0.55)))) * 0.6;
  col *= 0.85 + 0.15 * (fbm3(d * 3.0, 3) * 0.5 + 0.5);
  gl_FragColor = vec4(col, 1.0);
}`;

const EARTH_DAY_FRAG = /* glsl */`
varying vec2 vUv;
${SNOISE3}
${EQUIRECT_DIR}
void main() {
  vec3 d = sphereDir(vUv);
  float h = fbm3(d * 1.45 + vec3(3.1, 1.7, 9.2), 7) * 0.95 + fbm3(d * 4.5 + 2.0, 4) * 0.18;
  float land = smoothstep(0.035, 0.055, h);
  float lat = abs(d.y);
  vec3 deep = vec3(0.004, 0.02, 0.07), mid = vec3(0.01, 0.06, 0.16), shallow = vec3(0.03, 0.2, 0.3);
  vec3 ocean = mix(deep, mid, smoothstep(-0.35, -0.05, h));
  ocean = mix(ocean, shallow, smoothstep(0.0, 0.045, h));
  float moist = fbm3(d * 2.6 + 10.0, 5) * 0.5 + 0.5;
  float detail = fbm3(d * 18.0, 4) * 0.5 + 0.5;
  vec3 desert = vec3(0.62, 0.46, 0.27), steppe = vec3(0.42, 0.38, 0.2), grass = vec3(0.13, 0.26, 0.06), forest = vec3(0.03, 0.13, 0.035);
  vec3 tundra = vec3(0.32, 0.3, 0.24), mountain = vec3(0.33, 0.28, 0.22);
  float desertBand = smoothstep(0.18, 0.0, abs(lat - 0.33)) * smoothstep(0.65, 0.35, moist);
  vec3 lc = mix(grass, forest, smoothstep(0.4, 0.75, moist));
  lc = mix(lc, steppe, smoothstep(0.45, 0.25, moist) * 0.7);
  lc = mix(lc, desert, desertBand);
  lc = mix(lc, tundra, smoothstep(0.55, 0.7, lat));
  float mtn = smoothstep(0.2, 0.42, h + (detail - 0.5) * 0.15);
  lc = mix(lc, mountain, mtn);
  lc *= 0.8 + detail * 0.4;
  vec3 col = mix(ocean, lc, land);
  float ice = smoothstep(0.80, 0.86, lat + fbm3(d * 5.0, 4) * 0.06);
  col = mix(col, vec3(0.88, 0.92, 0.96), ice);
  col = mix(col, vec3(0.9, 0.92, 0.95), mtn * smoothstep(0.35, 0.5, h) * land * 0.7);
  gl_FragColor = vec4(col, (1.0 - land) * (1.0 - ice));
}`;

const EARTH_NIGHT_FRAG = /* glsl */`
varying vec2 vUv;
${SNOISE3}
${EQUIRECT_DIR}
void main() {
  vec3 d = sphereDir(vUv);
  float h = fbm3(d * 1.45 + vec3(3.1, 1.7, 9.2), 7) * 0.95 + fbm3(d * 4.5 + 2.0, 4) * 0.18;
  float land = smoothstep(0.04, 0.07, h);
  float lat = abs(d.y);
  float region = smoothstep(0.1, 0.5, fbm3(d * 3.5 + 40.0, 4) * 0.5 + 0.5 + 0.15);
  float cities = pow(max(snoise(d * 55.0) * 0.5 + 0.5, 0.0), 7.0) * 2.5 + pow(max(snoise(d * 140.0) * 0.5 + 0.5, 0.0), 10.0) * 2.0;
  float roads = pow(1.0 - abs(snoise(d * 22.0)), 18.0) * 0.6;
  float v = (cities + roads) * region * land * smoothstep(0.82, 0.6, lat);
  gl_FragColor = vec4(vec3(1.0, 0.66, 0.3) * v, 1.0);
}`;

const EARTH_CLOUD_FRAG = /* glsl */`
varying vec2 vUv;
${SNOISE3}
${EQUIRECT_DIR}
void main() {
  vec3 d = sphereDir(vUv);
  vec3 q = vec3(fbm3(d * 2.0, 4), fbm3(d * 2.0 + 5.2, 4), fbm3(d * 2.0 + 9.7, 4));
  float c = fbm3(d * 3.2 + q * 1.6, 7) * 0.5 + 0.5;
  float lat = abs(d.y);
  float bands = 0.75 + 0.25 * sin(lat * 14.0);
  c = smoothstep(0.48, 0.78, c * bands + 0.06);
  float wisps = smoothstep(0.55, 0.9, fbm3(vec3(d.x * 9.0, d.y * 30.0, d.z * 9.0), 4) * 0.5 + 0.5) * 0.4;
  gl_FragColor = vec4(vec3(clamp(c + wisps, 0.0, 1.0)), 1.0);
}`;

const EARTH_VS = /* glsl */`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const EARTH_FS = /* glsl */`
uniform sampler2D tDay; uniform sampler2D tNight; uniform sampler2D tCloud;
uniform vec3 uSun; uniform float uCloudShift; uniform float uFlash; uniform vec3 uFlashPos; uniform float uDamage;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); vec3 v = normalize(vV); vec3 L = normalize(uSun);
  vec4 day = texture2D(tDay, vUv);
  vec3 night = texture2D(tNight, vUv).rgb;
  vec2 cuv = vUv + vec2(uCloudShift, 0.0);
  float cl = texture2D(tCloud, cuv).r;
  float ndl = dot(n, L);
  float lit = smoothstep(-0.1, 0.2, ndl);
  vec3 col = day.rgb * (max(ndl, 0.0) * 1.9 + 0.012);
  vec3 hv = normalize(L + v);
  float spec = pow(max(dot(n, hv), 0.0), 70.0) * day.a * 2.2 * lit + pow(max(dot(n, hv), 0.0), 8.0) * day.a * 0.08 * lit;
  col += vec3(1.0, 0.88, 0.7) * spec;
  float cs = texture2D(tCloud, cuv + vec2(0.003, 0.004)).r;
  col *= 1.0 - cs * 0.45 * lit;
  col = mix(col, vec3(1.0) * (max(ndl, 0.0) * 1.7 + 0.015), cl * 0.9);
  col += night * (1.0 - lit) * (1.0 - cl * 0.85) * 2.6;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.6);
  vec3 atm = vec3(0.22, 0.5, 1.0);
  col = mix(col, atm * (smoothstep(-0.3, 0.6, ndl) * 1.4 + 0.03), fres * 0.7);
  col += vec3(1.0, 0.35, 0.1) * exp(-pow(ndl * 5.0, 2.0)) * 0.25 * fres;
  float fd = distance(normalize(vV * -1.0), normalize(uFlashPos));
  col += vec3(1.0, 0.6, 0.25) * uFlash * 3.0;
  gl_FragColor = vec4(col, 1.0);
}`;

const ATMO_FS = /* glsl */`
uniform vec3 uSun; uniform float uBoost;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); vec3 v = normalize(vV);
  float k = clamp(-dot(n, v) / 0.34, 0.0, 1.0);
  float glow = pow(k, 1.6) * (1.0 - smoothstep(0.92, 1.0, k));
  float sunSide = smoothstep(-0.5, 0.7, dot(n, normalize(uSun)));
  vec3 col = mix(vec3(0.1, 0.3, 1.0), vec3(0.45, 0.75, 1.0), sunSide) * glow * (0.25 + sunSide * 1.6) * uBoost;
  gl_FragColor = vec4(col, 1.0);
}`;

const STAR_VS = /* glsl */`
attribute float aSize; attribute vec3 aColor; attribute float aPhase;
uniform float uTime; uniform float uPR;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.7 + 0.3 * sin(uTime * (1.0 + aPhase * 3.0) + aPhase * 40.0);
  gl_PointSize = aSize * uPR * (0.8 + 0.35 * tw);
  vColor = aColor * tw;
}`;
const STAR_FS = /* glsl */`
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 5.0) + exp(-d * d * 60.0) * 1.5;
  gl_FragColor = vec4(vColor * a, 1.0);
}`;

export class Sky {
  constructor(renderer, quality = 'high') {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.5, 4000);
    this.time = 0;
    const hi = quality !== 'low';

    // --- baked sky + env ---
    const skyRT = bake(renderer, SKY_FRAG, hi ? 2048 : 1024, hi ? 1024 : 512, {}, THREE.HalfFloatType, false);
    skyRT.texture.mapping = THREE.EquirectangularReflectionMapping;
    skyRT.texture.colorSpace = THREE.LinearSRGBColorSpace;
    this.scene.background = skyRT.texture;
    this.scene.backgroundIntensity = 1.0;
    this.skyTexture = skyRT.texture;

    const envRT = bake(renderer, ENV_FRAG, 512, 256, { uSun: { value: SUN_DIR }, uEarth: { value: EARTH_LIGHT_DIR } }, THREE.HalfFloatType, false);
    envRT.texture.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envMap = pmrem.fromEquirectangular(envRT.texture).texture;
    pmrem.dispose(); envRT.dispose();

    // --- lights for bg objects ---
    this.sunLight = new THREE.DirectionalLight(0xfff1e0, 3.0);
    this.sunLight.position.copy(SUN_SKY_DIR).multiplyScalar(100);
    this.scene.add(this.sunLight);
    this.scene.add(new THREE.AmbientLight(0x223355, 0.25));
    this.scene.environment = this.envMap;

    this._buildStars(hi ? 7000 : 3500);
    this._buildSun();
    this._buildEarth(hi);
    this._buildMoon();
    this._buildDebris();
    this.shooting = [];
    this._shootTimer = 2;
    this.flybys = [];
    this.approach = 0;
    this.earthAngular = 0;
    this.roll = 0;
  }

  _buildStars(count) {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3), size = new Float32Array(count), ph = new Float32Array(count);
    const tmp = new THREE.Vector3(); const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      tmp.set(rand(-1, 1), rand(-1, 1), rand(-1, 1));
      if (tmp.lengthSq() > 1 || tmp.lengthSq() < 0.01) { i--; continue; }
      tmp.normalize().multiplyScalar(1500);
      pos.set([tmp.x, tmp.y, tmp.z], i * 3);
      const r = Math.random();
      const mag = Math.pow(Math.random(), 6);
      size[i] = 1.2 + mag * 7;
      const temp = r < 0.15 ? [1.0, 0.75, 0.55] : r < 0.3 ? [1.0, 0.92, 0.8] : r < 0.8 ? [0.92, 0.95, 1.0] : [0.7, 0.8, 1.0];
      const b = 0.35 + mag * 4.5;
      c.setRGB(temp[0] * b, temp[1] * b, temp[2] * b);
      col.set([c.r, c.g, c.b], i * 3);
      ph[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    g.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
    this.starUniforms = { uTime: { value: 0 }, uPR: { value: Math.min(window.devicePixelRatio || 1, 2) } };
    const m = new THREE.ShaderMaterial({ vertexShader: STAR_VS, fragmentShader: STAR_FS, uniforms: this.starUniforms, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    this.stars = new THREE.Points(g, m);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);
  }

  _buildSun() {
    const g = new THREE.Group();
    const dist = 1200;
    g.position.copy(SUN_SKY_DIR).multiplyScalar(dist);
    const glow = Tex.glow();
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: new THREE.Color(14, 12, 9), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    core.scale.setScalar(60);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: new THREE.Color(1.6, 1.1, 0.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 }));
    halo.scale.setScalar(380);
    const rays = new THREE.Sprite(new THREE.SpriteMaterial({ map: Tex.star4(), color: new THREE.Color(3, 2.6, 2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    rays.scale.setScalar(520);
    g.add(halo, core, rays);
    this.sunGroup = g; this.sunRays = rays;
    this.scene.add(g);
    // lens flare ghosts (screen-space placed)
    this.flares = [];
    const defs = [[0.25, 0.08, 0x99bbff, 'hex'], [0.45, 0.05, 0xffcc88, 'glow'], [0.7, 0.12, 0x88ffcc, 'hex'], [1.1, 0.05, 0xff88cc, 'glow'], [1.35, 0.18, 0x8899ff, 'ring'], [1.7, 0.07, 0xffeeaa, 'hex']];
    for (const [t, s, c, kind] of defs) {
      const map = kind === 'hex' ? Tex.flareHex() : kind === 'ring' ? Tex.ring() : Tex.glow();
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: c, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0.22 }));
      sp.userData = { t, s };
      sp.renderOrder = 10;
      this.flares.push(sp); this.scene.add(sp);
    }
  }

  _buildEarth(hi) {
    const W = hi ? 2048 : 1024, H = W / 2;
    const day = bake(this.renderer, EARTH_DAY_FRAG, W, H);
    const night = bake(this.renderer, EARTH_NIGHT_FRAG, W, H);
    const cloud = bake(this.renderer, EARTH_CLOUD_FRAG, W, H);
    this.earthUniforms = {
      tDay: { value: day.texture }, tNight: { value: night.texture }, tCloud: { value: cloud.texture },
      uSun: { value: new THREE.Vector3() }, uCloudShift: { value: 0 }, uFlash: { value: 0 }, uFlashPos: { value: new THREE.Vector3() }, uDamage: { value: 0 },
    };
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.ShaderMaterial({ vertexShader: EARTH_VS, fragmentShader: EARTH_FS, uniforms: this.earthUniforms }));
    this.atmoUniforms = { uSun: this.earthUniforms.uSun, uBoost: { value: 1 } };
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.07, 96, 64), new THREE.ShaderMaterial({
      vertexShader: EARTH_VS, fragmentShader: ATMO_FS, uniforms: this.atmoUniforms, side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    }));
    const pivot = new THREE.Group();
    pivot.add(earth, atmo);
    earth.rotation.z = 0.41; // axial tilt
    this.earth = earth; this.earthPivot = pivot;
    this.bandages = new THREE.Group();
    pivot.add(this.bandages);
    this.scene.add(pivot);
  }

  _buildMoon() {
    const g = new THREE.IcosahedronGeometry(1, 24);
    const p = g.attributes.position; const v = new THREE.Vector3();
    const craters = [];
    for (let i = 0; i < 40; i++) craters.push([new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), rand(0.05, 0.25)]);
    const colors = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      let h = 0; let dark = 0;
      for (const [c, r] of craters) {
        const d = v.distanceTo(c) / r;
        if (d < 1) h -= (1 - d * d) * r * 0.25; else if (d < 1.3) h += (1.3 - d) * r * 0.15;
        if (d < 1) dark += 0.15;
      }
      const mare = Math.max(0, Math.sin(v.x * 3.1 + v.y * 2.3) * Math.cos(v.z * 2.7)) * 0.35;
      v.multiplyScalar(1 + h);
      p.setXYZ(i, v.x, v.y, v.z);
      const b = 0.55 - mare - dark * 0.3 + Math.random() * 0.04;
      colors.set([b, b * 0.98, b * 0.95], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    this.moon = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
    this.scene.add(this.moon);
  }

  _buildDebris() {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * rand(0.7, 1.2), p.getY(i) * rand(0.7, 1.1), p.getZ(i) * rand(0.7, 1.2));
    geo.computeVertexNormals();
    const n = 46;
    this.debris = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0x5c5650, roughness: 0.95, flatShading: true }), n);
    this.debrisData = [];
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const s = new THREE.Vector3(); const pos = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const d = { pos: new THREE.Vector3(rand(-220, 220), rand(-140, 140), rand(-160, -420)), rot: new THREE.Euler(rand(0, 6), rand(0, 6), rand(0, 6)), spin: new THREE.Vector3(rand(-0.3, 0.3), rand(-0.3, 0.3), rand(-0.3, 0.3)), s: rand(0.6, 3.2), vel: new THREE.Vector3(rand(-1, 1), rand(-0.5, 0.5), 0) };
      this.debrisData.push(d);
      q.setFromEuler(d.rot); s.setScalar(d.s); pos.copy(d.pos); m.compose(pos, q, s); this.debris.setMatrixAt(i, m);
    }
    this.debris.frustumCulled = false;
    this.scene.add(this.debris);
  }

  // 0 = far away, 1 = impact
  setApproach(t) { this.approach = clamp(t, 0, 1); }

  setDamage(n) {
    // rebuild band-aids on Earth (comedic damage record)
    while (this.bandages.children.length) { const c = this.bandages.children.pop(); c.geometry.dispose(); }
    const count = Math.min(n, 12);
    const mat = new THREE.MeshStandardMaterial({ map: Tex.bandage(), roughness: 0.7, transparent: true });
    const craterMat = new THREE.MeshStandardMaterial({ color: 0x3a2a1f, roughness: 1, transparent: true, opacity: 0.85 });
    for (let i = 0; i < count; i++) {
      const a = (i * 2.399) % (Math.PI * 2);
      const r = 0.15 + ((i * 0.37) % 0.55);
      const dir = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 1).normalize();
      // crater
      const cg = new THREE.CircleGeometry(0.12, 20);
      const crater = new THREE.Mesh(cg, craterMat);
      crater.position.copy(dir).multiplyScalar(1.002);
      crater.lookAt(dir.clone().multiplyScalar(2));
      this.bandages.add(crater);
      for (let k = 0; k < 2; k++) {
        const g = new THREE.PlaneGeometry(0.42, 0.15, 10, 2);
        const p = g.attributes.position;
        for (let j = 0; j < p.count; j++) { const x = p.getX(j); p.setZ(j, -x * x * 0.45); }
        g.computeVertexNormals();
        const b = new THREE.Mesh(g, mat);
        b.position.copy(dir).multiplyScalar(1.012 + k * 0.004);
        b.lookAt(dir.clone().multiplyScalar(2));
        b.rotateZ(k === 0 ? 0.7 : -0.7);
        this.bandages.add(b);
      }
    }
  }

  flashEarth(v) { this.earthUniforms.uFlash.value = v; }

  update(dt, roll, offset, aspect) {
    this.time += dt;
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    this.camera.rotation.set(0, 0, roll * 0.12);
    this.camera.position.set(offset.x * 0.02, offset.y * 0.02, 0);
    this.starUniforms.uTime.value = this.time;

    // Earth size from approach (angular radius)
    const ang = lerp(0.035, 0.62, Math.pow(this.approach, 2.4)) + Math.pow(this.approach, 18) * 1.2;
    const D = 600;
    const r = D * Math.tan(Math.min(ang, 1.2));
    const dir = EARTH_SKY_DIR.clone().lerp(new THREE.Vector3(0.1, 0.05, -1).normalize(), Math.pow(this.approach, 3) * 0.7).normalize();
    this.earthPivot.position.copy(dir).multiplyScalar(D);
    this.earthPivot.scale.setScalar(r);
    this.earthPivot.lookAt(0, 0, 0);
    this.earth.rotation.y += dt * 0.012;
    this.earthUniforms.uCloudShift.value += dt * 0.0016;
    // sun direction in view space for Earth shader
    const sunView = SUN_SKY_DIR.clone().transformDirection(this.camera.matrixWorldInverse);
    // compute direction from earth to sun (approx: sun is far)
    this.earthUniforms.uSun.value.copy(SUN_SKY_DIR.clone().multiplyScalar(1200).sub(this.earthPivot.position).normalize().transformDirection(this.camera.matrixWorldInverse));
    void sunView;

    // moon orbits beside earth
    const ma = this.time * 0.01 + 2.2;
    this.moon.position.copy(this.earthPivot.position).add(new THREE.Vector3(Math.cos(ma) * r * 3.2, Math.sin(ma) * r * 1.2 - r * 0.6, Math.sin(ma) * r * 1.5));
    this.moon.scale.setScalar(r * 0.27);
    this.moon.rotation.y += dt * 0.01;

    // drifting debris
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const s = new THREE.Vector3();
    for (let i = 0; i < this.debrisData.length; i++) {
      const d = this.debrisData[i];
      d.rot.x += d.spin.x * dt; d.rot.y += d.spin.y * dt; d.rot.z += d.spin.z * dt;
      d.pos.addScaledVector(d.vel, dt);
      if (d.pos.x > 260) d.pos.x = -260; if (d.pos.x < -260) d.pos.x = 260;
      q.setFromEuler(d.rot); s.setScalar(d.s); m.compose(d.pos, q, s); this.debris.setMatrixAt(i, m);
    }
    this.debris.instanceMatrix.needsUpdate = true;

    // sun rays shimmer + lens flare ghosts
    this.sunRays.material.rotation = this.time * 0.02;
    const sp = this.sunGroup.position.clone().project(this.camera);
    const vis = sp.z < 1 && Math.abs(sp.x) < 1.3 && Math.abs(sp.y) < 1.3 ? 1 - Math.min(1, Math.hypot(sp.x, sp.y) / 1.6) : 0;
    for (const f of this.flares) {
      const t = f.userData.t;
      const nx = sp.x * (1 - t * 1.0), ny = sp.y * (1 - t * 1.0);
      const wp = new THREE.Vector3(nx, ny, 0.5).unproject(this.camera);
      wp.sub(this.camera.position).normalize().multiplyScalar(60).add(this.camera.position);
      f.position.copy(wp);
      f.scale.setScalar(f.userData.s * 60);
      f.material.opacity = 0.18 * vis;
      f.visible = vis > 0.01;
    }

    // shooting stars
    this._shootTimer -= dt;
    if (this._shootTimer <= 0) { this._shootTimer = rand(2.5, 7); this._spawnShootingStar(); }
    for (let i = this.shooting.length - 1; i >= 0; i--) {
      const s2 = this.shooting[i];
      s2.life -= dt;
      s2.mesh.position.addScaledVector(s2.vel, dt);
      s2.mesh.material.opacity = Math.max(0, Math.min(1, s2.life * 2)) * 0.9;
      if (s2.life <= 0) { this.scene.remove(s2.mesh); s2.mesh.geometry.dispose(); s2.mesh.material.dispose(); this.shooting.splice(i, 1); }
    }
    for (let i = this.flybys.length - 1; i >= 0; i--) {
      const f = this.flybys[i];
      f.t += dt;
      if (f.update(f.t, dt) === false) { this.scene.remove(f.obj); this.flybys.splice(i, 1); }
    }
  }

  _spawnShootingStar() {
    const g = new THREE.PlaneGeometry(40, 0.6);
    const m = new THREE.ShaderMaterial({
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { opacity: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform float opacity; varying vec2 vUv; void main(){ float a = pow(vUv.x, 3.0) * (1.0 - abs(vUv.y - 0.5) * 2.0); gl_FragColor = vec4(vec3(2.2, 2.0, 1.6) * a * opacity, 1.0); }',
    });
    Object.defineProperty(m, 'opacity', { get() { return this.uniforms.opacity.value; }, set(v) { if (this.uniforms) this.uniforms.opacity.value = v; } });
    const mesh = new THREE.Mesh(g, m);
    const z = -500;
    mesh.position.set(rand(-300, 300), rand(50, 260), z);
    const ang = rand(-0.9, -0.3) + (Math.random() < 0.5 ? Math.PI : 0);
    const vel = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0).multiplyScalar(rand(260, 420));
    mesh.rotation.z = Math.atan2(vel.y, vel.x);
    this.scene.add(mesh);
    this.shooting.push({ mesh, vel, life: rand(0.5, 0.9) });
  }

  addFlyby(obj, update) {
    this.scene.add(obj);
    this.flybys.push({ obj, update, t: 0 });
  }
}
