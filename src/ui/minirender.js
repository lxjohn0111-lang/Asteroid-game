// ============================================================================
//  Secondary renderers: cached 3D thumbnails (artifacts, tools, upgrades) and
//  live animated character portraits for dialogue.
// ============================================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildArtifact } from '../models/artifacts.js';
import { buildTool } from '../models/tools.js';
import { Jelly } from '../models/jelly.js';
import { SPEAKERS } from '../data.js';

function makeRenderer(w, h) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  r.setPixelRatio(1);
  r.setSize(w, h, false);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.setClearColor(0x000000, 0);
  return r;
}

function studio(r) {
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  const key = new THREE.DirectionalLight(0xfff0dd, 2.6); key.position.set(-2, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x88bbff, 2.0); rim.position.set(3, 1, -3); scene.add(rim);
  scene.add(new THREE.AmbientLight(0x404858, 0.6));
  return scene;
}

export class Thumbs {
  constructor() {
    this.size = 192;
    this.r = makeRenderer(this.size, this.size);
    this.scene = studio(this.r);
    this.cam = new THREE.PerspectiveCamera(28, 1, 0.05, 50);
    this.cache = new Map();
    this.queue = [];
    this._box = new THREE.Box3(); this._sph = new THREE.Sphere();
  }
  _render(obj, yaw = 0.6, pitch = 0.25) {
    const holder = new THREE.Group();
    holder.add(obj);
    holder.rotation.set(pitch, yaw, 0);
    this.scene.add(holder);
    holder.updateMatrixWorld(true);
    this._box.setFromObject(holder);
    this._box.getBoundingSphere(this._sph);
    const d = this._sph.radius / Math.sin((this.cam.fov * Math.PI) / 360) * 1.02;
    this.cam.position.set(this._sph.center.x, this._sph.center.y, this._sph.center.z + d);
    this.cam.lookAt(this._sph.center);
    this.r.render(this.scene, this.cam);
    const url = this.r.domElement.toDataURL('image/png');
    this.scene.remove(holder);
    return url;
  }
  get(kind, key) {
    const id = kind + ':' + key;
    if (this.cache.has(id)) return this.cache.get(id);
    let url = '';
    try {
      if (kind === 'artifact') url = this._render(buildArtifact(key), 0.5, 0.2);
      else if (kind === 'tool') { const t = buildTool(key); t.group.rotation.z = 0.7; url = this._render(t.group, 0.25, 0.15); }
      else if (kind === 'object') url = this._render(key(), 0.5, 0.25);
    } catch (e) { console.warn('thumb failed', id, e); }
    this.cache.set(id, url);
    return url;
  }
  // async fill of <img> elements (keeps the UI responsive)
  request(kind, key, img) {
    const id = kind + ':' + key;
    if (this.cache.has(id)) { img.src = this.cache.get(id); return; }
    this.queue.push({ kind, key, img });
    if (!this._pumping) { this._pumping = true; requestAnimationFrame(() => this._pump()); }
  }
  _pump() {
    const t0 = performance.now();
    while (this.queue.length && performance.now() - t0 < 12) {
      const q = this.queue.shift();
      const url = this.get(q.kind, q.key);
      if (url) q.img.src = url;
    }
    if (this.queue.length) requestAnimationFrame(() => this._pump()); else this._pumping = false;
  }
}

// Live talking-head portraits
export class Portraits {
  constructor() {
    this.w = 200; this.h = 200;
    this.r = makeRenderer(this.w, this.h);
    this.r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.r.setSize(this.w, this.h, false);
    this.canvas = this.r.domElement;
    this.canvas.className = 'portrait-canvas';
    this.scene = studio(this.r);
    this.cam = new THREE.PerspectiveCamera(26, 1, 0.05, 50);
    this.cam.position.set(0, 0.62, 3.0);
    this.cam.lookAt(0, 0.5, 0);
    this.chars = {};
    const defs = {
      cmd: { color: 0xa070ff, accessory: 'commander', eyeColor: 0x3a2a7a },
      doc: { color: 0x3fe0d0, accessory: 'doctor', eyeColor: 0x1a5a50 },
      barry: { color: 0xffa040, accessory: 'barry', eyeColor: 0x6a3a10 },
      gus: { color: 0x6ef04a, helmet: true, antenna: true, eyeColor: 0x2b7bff },
    };
    for (const k in defs) {
      const j = new Jelly(defs[k]);
      j.root.visible = false;
      this.scene.add(j.root);
      this.chars[k] = j;
    }
    this.active = null;
    this.talk = 0;
    this.t = 0;
  }
  show(speaker) {
    for (const k in this.chars) this.chars[k].root.visible = k === speaker;
    this.active = this.chars[speaker] || null;
    if (this.active) { this.active.impulse(0.6, 0); this.active.land(4); }
  }
  setTalking(v) { this.talk = v; }
  render(dt) {
    const j = this.active;
    if (!j) return;
    this.t += dt;
    if (this.talk > 0) { j.say(0.2); if (Math.random() < dt * 6) j.impulse((Math.random() - 0.5) * 0.4, -0.2); }
    j.setLook(Math.sin(this.t * 0.7) * 0.4, Math.sin(this.t * 0.45) * 0.2);
    j.yaw.rotation.y = Math.sin(this.t * 0.5) * 0.25 + 0.15;
    j.update(dt, { x: 0, y: 0 });
    this.r.render(this.scene, this.cam);
  }
}

export { SPEAKERS };
