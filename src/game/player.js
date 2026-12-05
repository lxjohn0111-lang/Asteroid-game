// ============================================================================
//  Player: Gus the Jellynaut — radial-gravity platforming, jetpack, aiming.
// ============================================================================
import * as THREE from 'three';
import { Jelly } from '../models/jelly.js';
import { buildTool } from '../models/tools.js';
import { clamp, angleDiff } from '../core/util.js';

export class Player {
  constructor() {
    this.jelly = new Jelly({ color: 0x6ef04a, helmet: true, jetpack: true, antenna: true, eyeColor: 0x2b7bff });
    this.root = this.jelly.root;
    this.pos = new THREE.Vector2(0, 10);
    this.vel = new THREE.Vector2();
    this.radius = 0.42;
    this.up = new THREE.Vector2(0, 1);
    this.right = new THREE.Vector2(1, 0);
    this.grounded = false; this.groundN = new THREE.Vector2(0, 1);
    this.coyote = 0; this.jumpBuf = 0; this.jetDelay = 0;
    this.fuel = 2; this.fuelMax = 2; this.fuelRegenDelay = 0;
    this.jetting = false;
    this.control = true; this.alive = true;
    this.stun = 0;
    this.gravity = 22;
    this.speed = 6.2;
    this.thrust = 36;
    this.aimAngle = 0; this.side = 1;
    this.toolPivot = new THREE.Group();
    this.root.add(this.toolPivot);
    this.tool = null; this.toolKey = null;
    this.swing = 0; this.swingT = 0; this.recoil = 0;
    this.prevVel = new THREE.Vector2();
    this.accelLocal = new THREE.Vector2();
    this.info = {};
    this.airTime = 0;
    this.lastLandSpeed = 0;
    this.facing = 0;
    this.digging = false;
    this.effort = 0;
  }

  setTool(key) {
    if (this.toolKey === key) return;
    if (this.tool) this.toolPivot.remove(this.tool.group);
    this.tool = buildTool(key);
    this.toolKey = key;
    this.tool.group.position.set(0.18, 0, 0);
    this.toolPivot.add(this.tool.group);
  }

  get center() { return this.pos; }

  toolTipWorld(out) {
    this.tool.tip.updateWorldMatrix(true, false);
    out.setFromMatrixPosition(this.tool.tip.matrixWorld);
    return out;
  }

  update(dt, input, aim, terrain, coreR, audio) {
    // ---- frame basis ----
    const r = this.pos.length();
    if (r > 1e-4) this.up.set(this.pos.x / r, this.pos.y / r); else this.up.set(0, 1);
    this.right.set(this.up.y, -this.up.x);
    const up = this.up, right = this.right;
    const ctrl = this.control && this.stun <= 0;
    const mx = ctrl ? input.moveX : 0;
    this.stun -= dt;

    // ---- horizontal control ----
    if (this.grounded) {
      const n = this.groundN;
      const tx = n.y, ty = -n.x;
      let vt = this.vel.x * tx + this.vel.y * ty;
      const vn = this.vel.x * n.x + this.vel.y * n.y;
      const target = mx * this.speed;
      const acc = 70 * dt;
      vt += clamp(target - vt, -acc, acc);
      if (mx === 0) vt *= Math.exp(-16 * dt);
      this.vel.set(tx * vt + n.x * vn, ty * vt + n.y * vn);
    } else {
      const vr = this.vel.x * right.x + this.vel.y * right.y;
      const target = mx * this.speed * 1.05;
      const nv = vr + clamp(target - vr, -26 * dt, 26 * dt);
      if (mx !== 0 || Math.abs(vr) > this.speed) this.vel.addScaledVector(right, nv - vr);
    }

    // ---- jump / jetpack ----
    if (ctrl && input.jumpPressed) this.jumpBuf = 0.14;
    this.jumpBuf -= dt; this.coyote -= dt; this.jetDelay -= dt;
    if (this.jumpBuf > 0 && this.coyote > 0) {
      const vu = this.vel.dot(up);
      this.vel.addScaledVector(up, 8.8 - Math.min(vu, 0) * 0 - vu);
      this.coyote = 0; this.jumpBuf = 0; this.jetDelay = 0.18; this.grounded = false;
      this.jelly.stretch(5); audio.jump();
    }
    this.jetting = ctrl && input.jump && !this.grounded && this.fuel > 0 && this.jetDelay <= 0;
    if (this.jetting) {
      this.vel.addScaledVector(up, this.thrust * dt);
      this.vel.addScaledVector(right, mx * this.thrust * 0.3 * dt);
      this.fuel = Math.max(0, this.fuel - dt);
      this.fuelRegenDelay = 0.3;
    }
    if (this.grounded) {
      this.fuelRegenDelay -= dt;
      if (this.fuelRegenDelay <= 0) this.fuel = Math.min(this.fuelMax, this.fuel + dt * this.fuelMax * 0.9);
    }
    this.jelly.thrust += ((this.jetting ? 1 : 0) - this.jelly.thrust) * Math.min(1, dt * 14);
    audio.loop('jet', this.jetting, 1);

    // ---- gravity ----
    this.vel.addScaledVector(up, -this.gravity * dt);
    const sp = this.vel.length();
    if (sp > 28) this.vel.multiplyScalar(28 / sp);

    // ---- integrate with substeps ----
    const steps = Math.max(1, Math.ceil((sp * dt) / 0.14));
    const sdt = dt / steps;
    let hitAny = false; const nAcc = new THREE.Vector2();
    const preVel = this.vel.clone();
    for (let s = 0; s < steps; s++) {
      this.pos.addScaledVector(this.vel, sdt);
      terrain.collideCircle(this.pos, this.vel, this.radius, this.info);
      if (this.info.hit) { hitAny = true; nAcc.x += this.info.nx; nAcc.y += this.info.ny; }
      // core is solid
      const cr = this.pos.length();
      const minR = coreR + this.radius;
      if (cr < minR) {
        const nx = cr > 1e-4 ? this.pos.x / cr : 0, ny = cr > 1e-4 ? this.pos.y / cr : 1;
        this.pos.set(nx * minR, ny * minR);
        const vn = this.vel.x * nx + this.vel.y * ny;
        if (vn < 0) this.vel.set(this.vel.x - vn * nx, this.vel.y - vn * ny);
        hitAny = true; nAcc.x += nx; nAcc.y += ny;
      }
    }
    const wasGrounded = this.grounded;
    this.grounded = false;
    if (hitAny) {
      nAcc.normalize();
      const r2 = this.pos.length() || 1;
      const upNow = new THREE.Vector2(this.pos.x / r2, this.pos.y / r2);
      if (nAcc.dot(upNow) > 0.35) { this.grounded = true; this.groundN.copy(nAcc); }
    }
    if (this.grounded) {
      this.coyote = 0.12;
      if (!wasGrounded) {
        const impact = -preVel.dot(this.groundN);
        if (impact > 3) { this.jelly.land(impact * 0.6); audio.land(Math.min(1.5, impact / 10)); this.lastLandSpeed = impact; }
      }
      this.airTime = 0;
    } else this.airTime += dt;

    // ---- visuals ----
    const r3 = this.pos.length() || 1;
    const ux = this.pos.x / r3, uy = this.pos.y / r3;
    const ang = Math.atan2(uy, ux) - Math.PI / 2;
    this.root.position.set(this.pos.x - ux * this.radius, this.pos.y - uy * this.radius, 0);
    this.root.rotation.z = ang;
    // acceleration in local space for jiggle
    const ax = (this.vel.x - this.prevVel.x) / Math.max(dt, 1e-3), ay = (this.vel.y - this.prevVel.y) / Math.max(dt, 1e-3);
    this.prevVel.copy(this.vel);
    const rx = uy, ry = -ux;
    this.accelLocal.set(ax * rx + ay * ry, ax * ux + ay * uy + this.gravity * (this.grounded ? 1 : 0));
    this.accelLocal.clampLength(0, 60);

    // aim in local frame
    const lx = (aim.x - this.pos.x) * rx + (aim.y - this.pos.y) * ry;
    const ly = (aim.x - this.pos.x) * ux + (aim.y - this.pos.y) * uy - 0.1;
    const targetAngle = Math.atan2(ly, lx);
    this.aimAngle += angleDiff(this.aimAngle, targetAngle) * Math.min(1, dt * 22);
    if (lx > 0.15) this.side = 1; else if (lx < -0.15) this.side = -1;
    const vt = this.vel.x * rx + this.vel.y * ry;
    const faceTarget = Math.abs(mx) > 0.1 ? Math.sign(mx) * 0.5 : this.side * 0.28;
    this.facing += (faceTarget - this.facing) * Math.min(1, dt * 10);
    this.jelly.yaw.rotation.y = this.facing;
    this.jelly.walkAmt += ((this.grounded && Math.abs(vt) > 0.6 ? Math.min(1, Math.abs(vt) / this.speed) : 0) - this.jelly.walkAmt) * Math.min(1, dt * 10);
    this.jelly.setLook(Math.cos(this.aimAngle) * 0.9, Math.sin(this.aimAngle) * 0.9);
    const falling = !this.grounded && this.vel.dot(this.up) < -9;
    this.jelly.mouthT = this.jetting || falling ? 0.75 : this.effort > 0.1 ? 0.3 : 0;
    this.jelly.lidBase = this.effort > 0.1 ? 0.25 : 0;
    this.effort *= Math.exp(-4 * dt);
    this.jelly.update(dt, this.accelLocal);

    // tool pivot at shoulder of the aiming side
    this.toolPivot.position.set(this.side * 0.3, 0.42 + this.jelly.squash.position.y, 0.32);
    let a = this.aimAngle;
    // swing animation for swing tools
    a += this.swing * this.side * -1 * (Math.cos(this.aimAngle) >= 0 ? 1 : -1);
    this.toolPivot.rotation.set(0, 0, a);
    const flip = Math.cos(this.aimAngle) < 0;
    this.toolPivot.scale.set(1, flip ? -1 : 1, 1);
    this.tool.group.position.x = 0.18 - this.recoil * 0.12;
    this.recoil *= Math.exp(-14 * dt);
    // arms: tool arm reaches toward the tool, other arm waves for balance
    for (const arm of this.jelly.arms) {
      const holding = arm.side === this.side;
      const target = holding ? a + Math.PI / 2 - this.facing * 0.2 : arm.side * (0.35 + (this.grounded ? 0 : 0.9) + Math.sin(performance.now() * 0.004) * 0.06);
      arm.pivot.rotation.z += angleDiff(arm.pivot.rotation.z, target) * Math.min(1, dt * 18);
    }
  }

  applyImpulse(x, y, stun = 0.25) {
    this.vel.x += x; this.vel.y += y;
    this.stun = Math.max(this.stun, stun);
    this.grounded = false;
    this.jelly.impulse(-x * 0.05, -y * 0.05);
  }
}
