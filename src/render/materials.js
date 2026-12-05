// Materials: triplanar PBR rock, gummy jelly, glass, metals, glows.
import * as THREE from 'three';

export const shared = { time: { value: 0 }, heatPos: { value: new THREE.Vector3(9999, 0, 0) }, heat: { value: 0 }, detail: { value: null } };

const TRIPLANAR = /* glsl */`
uniform sampler2D tDetail;
uniform float uTime;
uniform vec3 uHeatPos;
uniform float uHeat;
uniform float uBump;
uniform float uDetailScale;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec3 vSurf;
varying float vDmg;
vec4 triSample(vec3 p, vec3 n, float s) {
  vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z + 1e-5);
  vec4 a = texture2D(tDetail, p.yz * s);
  vec4 b = texture2D(tDetail, p.xz * s + 0.31);
  vec4 c = texture2D(tDetail, p.xy * s + 0.67);
  return a * w.x + b * w.y + c * w.z;
}
vec3 perturbNormalArbJ(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir) {
  vec3 vSigmaX = normalize(dFdx(surf_pos.xyz));
  vec3 vSigmaY = normalize(dFdy(surf_pos.xyz));
  vec3 vN = surf_norm;
  vec3 R1 = cross(vSigmaY, vN);
  vec3 R2 = cross(vN, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDir;
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(fDet) * surf_norm - vGrad);
}
`;

export function createTerrainMaterial(detailTex, opts = {}) {
  shared.detail.value = detailTex;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.0, envMapIntensity: opts.envIntensity ?? 0.6 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.tDetail = shared.detail;
    shader.uniforms.uTime = shared.time;
    shader.uniforms.uHeatPos = shared.heatPos;
    shader.uniforms.uHeat = shared.heat;
    shader.uniforms.uBump = { value: opts.bump ?? 1.6 };
    shader.uniforms.uDetailScale = { value: opts.scale ?? 0.22 };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aSurf; attribute float aDmg;
        varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vSurf; varying float vDmg;`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vWNrm = normalize(mat3(modelMatrix) * objectNormal);`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vSurf = aSurf; vDmg = aDmg;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${TRIPLANAR}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec4 dtl = triSample(vWPos, vWNrm, uDetailScale);
        vec4 dtl2 = triSample(vWPos, vWNrm, uDetailScale * 3.7);
        float alb = mix(dtl.r, dtl2.r, 0.45);
        diffuseColor.rgb *= (0.5 + alb * 1.0);
        float crack = max(dtl.b, dtl2.b * 0.8);
        diffuseColor.rgb *= 1.0 - crack * (0.22 + vDmg * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.15, 1.05, 0.9), vDmg * 0.4);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(vSurf.x * (0.7 + dtl2.g * 0.6), 0.04, 1.0);`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = vSurf.y;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float hgt = dtl.a + dtl2.a * 0.45 - crack * (0.25 + vDmg * 0.8);
        vec2 dHdxy = vec2(dFdx(hgt), dFdy(hgt)) * uBump;
        normal = perturbNormalArbJ(-vViewPosition, normal, dHdxy, faceDirection);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float pulse = 0.75 + 0.25 * sin(uTime * 2.0 + vWPos.x * 0.7 + vWPos.y * 0.5);
        totalEmissiveRadiance += vColor.rgb * vSurf.z * pulse * (0.5 + alb * 0.9 + crack * 1.5);
        float hd = distance(vWPos, uHeatPos);
        totalEmissiveRadiance += vec3(1.0, 0.32, 0.06) * uHeat * exp(-hd * hd * 1.4) * (0.6 + crack * 2.0);`);
  };
  mat.customProgramCacheKey = () => 'terrain-v1';
  return mat;
}

// ---------------------------------------------------------------------------
// Jelly / gummy material with jiggle deformation + fake subsurface scattering
// ---------------------------------------------------------------------------
export function createJellyMaterial(color, opts = {}) {
  const c = new THREE.Color(color);
  const mat = new THREE.MeshPhysicalMaterial({
    color: c,
    roughness: opts.roughness ?? 0.18,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    sheen: 0.6,
    sheenColor: c.clone().lerp(new THREE.Color(1, 1, 1), 0.4),
    sheenRoughness: 0.3,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    envMapIntensity: 1.2,
    iridescence: opts.iridescence ?? 0.15,
    iridescenceIOR: 1.3,
  });
  const u = {
    uJiggle: { value: new THREE.Vector3() },
    uWobble: { value: 0 },
    uBaseY: { value: opts.baseY ?? 0 },
    uHeight: { value: opts.height ?? 1 },
    uSSS: { value: c.clone().multiplyScalar(opts.sss ?? 0.55).lerp(new THREE.Color(1, 1, 0.9), 0.08) },
    uTime: shared.time,
    uInner: { value: opts.inner ?? 0.35 },
  };
  mat.userData.u = u;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uJiggle; uniform float uWobble; uniform float uBaseY; uniform float uHeight; uniform float uTime;
        varying vec3 vObjPos;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float jh = clamp((position.y - uBaseY) / uHeight, 0.0, 1.0);
        transformed += uJiggle * jh * jh;
        transformed += normal * sin(uTime * 9.0 + position.y * 7.0 + position.x * 5.0) * 0.012 * uWobble;
        vObjPos = position;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uSSS; uniform float uInner; uniform float uTime; varying vec3 vObjPos;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          vec3 V = normalize(vViewPosition);
          float ndv = clamp(dot(normal, V), 0.0, 1.0);
          float rim = pow(1.0 - ndv, 2.2);
          // fake transmission: light that soaks through the gummy body
          float inner = pow(ndv, 1.5) * uInner;
          float bub = smoothstep(0.55, 1.0, sin(vObjPos.x * 23.0 + uTime * 0.7) * sin(vObjPos.y * 19.0 - uTime * 0.5) * sin(vObjPos.z * 21.0));
          totalEmissiveRadiance += uSSS * (rim * 0.75 + inner * 0.55) + uSSS * bub * 0.12;
        }`);
  };
  mat.customProgramCacheKey = () => 'jelly-v1';
  return mat;
}

// ---------------------------------------------------------------------------
// Simple cached PBR presets
// ---------------------------------------------------------------------------
const cache = new Map();
function key(...a) { return a.join('|'); }
export const M = {
  metal(color = 0xb8bec6, rough = 0.3, opts = {}) {
    const k = key('metal', color, rough, JSON.stringify(opts));
    if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 1, envMapIntensity: 1.2, ...opts }));
    return cache.get(k);
  },
  plastic(color = 0xffffff, rough = 0.4, opts = {}) {
    const k = key('plastic', color, rough, JSON.stringify(opts));
    if (!cache.has(k)) cache.set(k, new THREE.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 1, ...opts }));
    return cache.get(k);
  },
  matte(color = 0x888888, rough = 0.85, opts = {}) {
    const k = key('matte', color, rough, JSON.stringify(opts));
    if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...opts }));
    return cache.get(k);
  },
  glass(color = 0xcfe8ff, opacity = 0.25) {
    const k = key('glass', color, opacity);
    if (!cache.has(k)) cache.set(k, new THREE.MeshPhysicalMaterial({
      color, roughness: 0.02, metalness: 0, transparent: true, opacity, clearcoat: 1, clearcoatRoughness: 0,
      envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide, iridescence: 0.25,
    }));
    return cache.get(k);
  },
  gem(color, emissive = 0.2) {
    const k = key('gem', color, emissive);
    if (!cache.has(k)) {
      const c = new THREE.Color(color);
      cache.set(k, new THREE.MeshPhysicalMaterial({
        color: c, roughness: 0.03, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0, flatShading: true,
        emissive: c.clone().multiplyScalar(emissive), envMapIntensity: 2.5, iridescence: 0.4, specularIntensity: 1, ior: 2.0,
      }));
    }
    return cache.get(k);
  },
  glow(color, intensity = 2) {
    const k = key('glow', color, intensity);
    if (!cache.has(k)) cache.set(k, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: true }));
    return cache.get(k);
  },
  additive(color, opacity = 1, map = null) {
    const k = key('add', color, opacity, map ? map.uuid : '');
    if (!cache.has(k)) cache.set(k, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, map }));
    return cache.get(k);
  },
  tex(map, rough = 0.6, metal = 0, opts = {}) {
    const k = key('tex', map.uuid, rough, metal, JSON.stringify(opts));
    if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: metal, ...opts }));
    return cache.get(k);
  },
  rubber(color = 0x222222) { return M.matte(color, 0.75); },
  gold() { return M.metal(0xffc44d, 0.18); },
  chrome() { return M.metal(0xe8eef5, 0.06); },
  steel() { return M.metal(0x9aa3ad, 0.32); },
  darkMetal() { return M.metal(0x3a3f47, 0.38); },
  copper() { return M.metal(0xd9844f, 0.25); },
  white() { return M.plastic(0xf2f2f2, 0.35); },
  black() { return M.plastic(0x15171a, 0.4); },
};
