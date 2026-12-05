// Radio chatter: queued lines with a live 3D talking portrait and typewriter text.
import { SPEAKERS } from '../data.js';

export class Dialogue {
  constructor(root, portraits, audio) {
    this.portraits = portraits;
    this.audio = audio;
    this.el = document.createElement('div');
    this.el.className = 'dlg';
    this.el.innerHTML = `<div class="dlg-portrait"><div class="dlg-static"></div></div><div class="dlg-body"><div class="dlg-name"></div><div class="dlg-text"></div><div class="dlg-sig"><i></i><i></i><i></i><i></i></div></div>`;
    root.appendChild(this.el);
    this.el.querySelector('.dlg-portrait').prepend(portraits.canvas);
    this.nameEl = this.el.querySelector('.dlg-name');
    this.textEl = this.el.querySelector('.dlg-text');
    this.queue = [];
    this.cur = null;
    this.visible = false;
    this.el.addEventListener('pointerdown', (e) => { e.stopPropagation(); this.skip(); });
  }
  say(speaker, text, opts = {}) {
    const pr = opts.priority || 0;
    if (this.queue.length >= 3) {
      // drop lowest priority entries
      const minP = Math.min(...this.queue.map((q) => q.pr));
      if (pr < minP) return;
      const i = this.queue.findIndex((q) => q.pr === minP);
      this.queue.splice(i, 1);
    }
    if (this.cur && pr === 0 && this.queue.length >= 1) return;
    this.queue.push({ speaker, text, pr });
  }
  skip() {
    if (!this.cur) return;
    if (this.cur.shown < this.cur.text.length) this.cur.shown = this.cur.text.length;
    else this.cur.hold = 0;
  }
  clear() { this.queue = []; this.cur = null; this._hide(); }
  _show() { if (!this.visible) { this.visible = true; this.el.classList.add('show'); } }
  _hide() { if (this.visible) { this.visible = false; this.el.classList.remove('show'); this.portraits.setTalking(0); } }
  update(dt) {
    if (!this.cur && this.queue.length) {
      const q = this.queue.shift();
      this.cur = { ...q, shown: 0, hold: 1.6 + q.text.length * 0.035, acc: 0 };
      const sp = SPEAKERS[q.speaker] || { name: q.speaker, color: '#fff' };
      this.nameEl.textContent = sp.name;
      this.nameEl.style.color = sp.color;
      this.el.style.setProperty('--spk', sp.color);
      this.textEl.textContent = '';
      this.portraits.show(q.speaker);
      this._show();
      this.audio.beep();
    }
    const c = this.cur;
    if (!c) { this._hide(); return; }
    if (c.shown < c.text.length) {
      c.acc += dt * 52;
      const n = Math.floor(c.acc);
      if (n > 0) {
        c.acc -= n;
        const prev = c.shown;
        c.shown = Math.min(c.text.length, c.shown + n);
        this.textEl.textContent = c.text.slice(0, c.shown);
        if (/[a-z]/i.test(c.text[prev] || '')) this.audio.voice(c.speaker);
      }
      this.portraits.setTalking(1);
    } else {
      this.textEl.textContent = c.text;
      this.portraits.setTalking(0);
      c.hold -= dt;
      if (c.hold <= 0) { this.cur = null; if (!this.queue.length) this._hide(); }
    }
    if (this.visible) this.portraits.render(dt);
  }
}
