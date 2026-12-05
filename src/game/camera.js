// Camera rig: smooth follow, roll-to-gravity, zoom, trauma-based shake.
import * as THREE from 'three';
import { angleDiff } from '../core/util.js';

function n1(t) { return Math.sin(t * 1.0) * 0.5 + Math.sin(t * 2.31 + 1.3) * 0.3 + Math.sin(t * 4.77 + 2.1) * 0.2; }

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.pos = new THREE.Vector2(); this.tPos = new THREE.Vector2();
    this.roll = 0; this.tRoll = 0;
    this.dist = 15; this.tDist = 15;
    this.trauma = 0; this.shakeMul = 1;
    this.t = 0;
    this.followK = 7; this.rollK = 3.2; this.zoomK = 2.4;
    this.shakeOff = new THREE.Vector2();
    this.kick = new THREE.Vector2();
  }
  snap() { this.pos.copy(this.tPos); this.roll = this.tRoll; this.dist = this.tDist; }
  addTrauma(v) { this.trauma = Math.min(1, this.trauma + v); }
  punch(x, y) { this.kick.x += x; this.kick.y += y; }
  update(dt) {
    this.t += dt;
    this.pos.lerp(this.tPos, 1 - Math.exp(-this.followK * dt));
    this.roll += angleDiff(this.roll, this.tRoll) * (1 - Math.exp(-this.rollK * dt));
    this.dist += (this.tDist - this.dist) * (1 - Math.exp(-this.zoomK * dt));
    this.trauma = Math.max(0, this.trauma - dt * 1.5);
    this.kick.multiplyScalar(Math.exp(-12 * dt));
    const s = this.trauma * this.trauma * this.shakeMul;
    const f = this.t * 23;
    const sx = n1(f) * 0.7 * s + this.kick.x, sy = n1(f + 17.3) * 0.7 * s + this.kick.y, sr = n1(f + 41.1) * 0.035 * s;
    this.shakeOff.set(sx, sy);
    const c = this.camera;
    c.position.set(this.pos.x + sx, this.pos.y + sy, this.dist);
    c.rotation.set(0, 0, this.roll + sr);
    c.updateMatrixWorld();
  }
}
