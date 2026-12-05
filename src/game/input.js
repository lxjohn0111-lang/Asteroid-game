// Keyboard / mouse / touch input
export class Input {
  constructor(canvas, ui) {
    this.keys = new Set();
    this.pressed = new Set();
    this.mouse = { x: 0, y: 0, down: false, right: false, rightPressed: false, moved: false };
    this.touch = { active: false, moveX: 0, jet: false, dig: false, digX: 0, digY: 0, bomb: false };
    this.isTouch = false;
    this.enabled = true;
    this.onFirstInput = null;
    const first = () => { if (this.onFirstInput) { const f = this.onFirstInput; this.onFirstInput = null; f(); } };
    const block = ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    window.addEventListener('keydown', (e) => {
      first();
      if (block.includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); this.mouse.down = false; this.mouse.right = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    ui.addEventListener('contextmenu', (e) => e.preventDefault());
    const onDown = (e) => {
      if (e.pointerType === 'touch') return;
      first();
      if (e.button === 0) this.mouse.down = true;
      if (e.button === 2) { this.mouse.right = true; this.mouse.rightPressed = true; }
      this.mouse.x = e.clientX; this.mouse.y = e.clientY;
    };
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') return; if (e.button === 0) this.mouse.down = false; if (e.button === 2) this.mouse.right = false; });
    window.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.moved = true; });
    this._setupTouch(canvas, ui, first);
  }

  _setupTouch(canvas, ui, first) {
    const tc = document.createElement('div');
    tc.className = 'touch-controls';
    tc.innerHTML = `
      <div class="tc-stick"><div class="tc-knob"></div></div>
      <div class="tc-btn tc-jet">JET</div>
      <div class="tc-btn tc-bomb">💣</div>`;
    ui.appendChild(tc);
    this.tcEl = tc;
    const stick = tc.querySelector('.tc-stick'), knob = tc.querySelector('.tc-knob');
    const jet = tc.querySelector('.tc-jet'), bomb = tc.querySelector('.tc-bomb');
    let stickId = null, digId = null; let sx = 0, sy = 0;
    const showTouch = () => { if (!this.isTouch) { this.isTouch = true; document.body.classList.add('is-touch'); } };
    // phones & tablets: switch to touch layout straight away, not on first tap
    if (window.matchMedia && matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) showTouch();
    stick.addEventListener('touchstart', (e) => { first(); showTouch(); const t = e.changedTouches[0]; stickId = t.identifier; const r = stick.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; e.preventDefault(); }, { passive: false });
    jet.addEventListener('touchstart', (e) => { first(); showTouch(); this.touch.jet = true; this.pressed.add('Space'); e.preventDefault(); }, { passive: false });
    jet.addEventListener('touchend', (e) => { this.touch.jet = false; e.preventDefault(); }, { passive: false });
    bomb.addEventListener('touchstart', (e) => { first(); showTouch(); this.mouse.rightPressed = true; e.preventDefault(); }, { passive: false });
    canvas.addEventListener('touchstart', (e) => {
      first(); showTouch();
      for (const t of e.changedTouches) { if (digId === null) { digId = t.identifier; this.touch.dig = true; this.touch.digX = t.clientX; this.touch.digY = t.clientY; this.mouse.x = t.clientX; this.mouse.y = t.clientY; } }
      e.preventDefault();
    }, { passive: false });
    window.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) {
          const dx = t.clientX - sx, dy = t.clientY - sy; const l = Math.min(50, Math.hypot(dx, dy)); const a = Math.atan2(dy, dx);
          knob.style.transform = `translate(${Math.cos(a) * l}px, ${Math.sin(a) * l}px)`;
          this.touch.moveX = Math.abs(dx) > 10 ? Math.max(-1, Math.min(1, dx / 45)) : 0;
          this.touch.stickUp = dy < -30;
        } else if (t.identifier === digId) { this.touch.digX = t.clientX; this.touch.digY = t.clientY; this.mouse.x = t.clientX; this.mouse.y = t.clientY; }
      }
    }, { passive: true });
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) { stickId = null; knob.style.transform = ''; this.touch.moveX = 0; this.touch.stickUp = false; }
        if (t.identifier === digId) { digId = null; this.touch.dig = false; }
      }
    };
    window.addEventListener('touchend', end); window.addEventListener('touchcancel', end);
  }

  get moveX() {
    let x = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.touch.moveX) x = this.touch.moveX;
    return x;
  }
  get jump() { return this.keys.has('Space') || this.keys.has('KeyW') || this.keys.has('ArrowUp') || this.touch.jet || this.touch.stickUp; }
  get jumpPressed() { return this.pressed.has('Space') || this.pressed.has('KeyW') || this.pressed.has('ArrowUp'); }
  get dig() { return this.mouse.down || this.touch.dig; }
  get bombPressed() { return this.mouse.rightPressed || this.pressed.has('KeyQ') || this.pressed.has('KeyE'); }
  get pausePressed() { return this.pressed.has('Escape') || this.pressed.has('KeyP'); }
  endFrame() { this.pressed.clear(); this.mouse.rightPressed = false; }
}
