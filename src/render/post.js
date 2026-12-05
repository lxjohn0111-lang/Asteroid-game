// Post-processing: layered render (sky + world), bloom, ACES output, cinematic FX
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

class LayeredRenderPass extends Pass {
  constructor(layers) { super(); this.layers = layers; this.needsSwap = false; }
  render(renderer, writeBuffer, readBuffer) {
    const old = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(this.renderToScreen ? null : readBuffer);
    renderer.setClearColor(0x000000, 1);
    renderer.clear(true, true, true);
    for (const [scene, cam] of this.layers) {
      if (!scene.visible) continue;
      renderer.clearDepth();
      renderer.render(scene, cam);
    }
    renderer.autoClear = old;
  }
}

const FinalShader = {
  uniforms: {
    tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 1 }, uChroma: { value: 0 }, uFlash: { value: 0 },
    uFlashColor: { value: new THREE.Color(1, 1, 1) }, uRed: { value: 0 }, uGrain: { value: 0.035 }, uSat: { value: 1.08 },
    uRes: { value: new THREE.Vector2(1, 1) }, uWarp: { value: 0 }, uFrenzy: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uVig, uChroma, uFlash, uRed, uGrain, uSat, uWarp, uFrenzy;
    uniform vec3 uFlashColor; uniform vec2 uRes;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv; vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      uv += c * r2 * uWarp * 0.25;
      float ca = (uChroma * 0.012 + 0.0012) * sqrt(r2) * 2.0;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ca).b;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, uSat);
      // subtle teal/orange grade
      col = mix(col, col * vec3(1.04, 1.0, 0.95), smoothstep(0.3, 0.9, l));
      col = mix(col, col * vec3(0.93, 1.0, 1.08), smoothstep(0.4, 0.0, l));
      float vig = smoothstep(1.15, 0.35, length(c * vec2(1.0, 0.8)) * 1.6);
      col *= mix(1.0, vig, 0.5 * uVig);
      float edge = smoothstep(0.32, 0.78, length(c * vec2(1.0, 0.75)));
      col = mix(col, vec3(0.9, 0.04, 0.03), edge * uRed * 0.55);
      // frenzy rainbow edge glow
      vec3 rb = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + uTime * 0.8 + atan(c.y, c.x) * 0.159));
      col += rb * edge * uFrenzy * 0.35;
      col = mix(col, uFlashColor, clamp(uFlash, 0.0, 1.0));
      float n = fract(sin(dot(vUv * uRes + fract(uTime * 7.31) * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
      col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export class Post {
  constructor(renderer, layers, quality) {
    this.renderer = renderer;
    this.composer = new EffectComposer(renderer);
    this.layerPass = new LayeredRenderPass(layers);
    this.composer.addPass(this.layerPass);
    const size = renderer.getSize(new THREE.Vector2());
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.62, 0.55, 0.78);
    this.composer.addPass(this.bloom);
    this.output = new OutputPass();
    this.composer.addPass(this.output);
    this.fx = new ShaderPass(FinalShader);
    this.composer.addPass(this.fx);
    this.u = this.fx.uniforms;
    this.setQuality(quality);
  }
  setQuality(q) {
    this.bloom.enabled = q !== 'low';
    this.bloom.strength = q === 'high' ? 0.62 : 0.5;
  }
  setSize(w, h, pr) {
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.u.uRes.value.set(w * pr, h * pr);
  }
  render(dt) {
    this.u.uTime.value += dt;
    this.composer.render(dt);
  }
}
