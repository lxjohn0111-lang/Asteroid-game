// ============================================================================
//  CrazyGames SDK v3 wrapper — defensive: game works with or without the SDK.
//  Script tag lives in index.html: https://sdk.crazygames.com/crazygames-sdk-v3.js
// ============================================================================

const SAVE_KEY = 'jellynauts_save_v1';

class CrazySDK {
  constructor() {
    this.sdk = null;
    this.env = 'none';
    this.ready = false;
    this.inGameplay = false;
    this.inLoading = false;
    this.adPlaying = false;
    this.onMuteChange = null; // (muted:boolean) => void
    this.onAdState = null;    // (playing:boolean) => void
    this.settingsMuted = false;
  }

  async init() {
    const w = window;
    // Wait (briefly) for the external script in case it is still loading.
    for (let i = 0; i < 20 && !(w.CrazyGames && w.CrazyGames.SDK); i++) await new Promise((r) => setTimeout(r, 50));
    if (!(w.CrazyGames && w.CrazyGames.SDK)) { this.ready = true; return; }
    try {
      const sdk = w.CrazyGames.SDK;
      await Promise.race([sdk.init(), new Promise((_, rej) => setTimeout(() => rej(new Error('sdk init timeout')), 6000))]);
      this.sdk = sdk;
      this.env = sdk.environment || 'unknown';
      if (this.env === 'disabled') { this.sdk = null; }
    } catch (e) {
      console.warn('[CrazyGames SDK] init failed, continuing without it', e);
      this.sdk = null;
    }
    if (this.sdk) {
      try {
        const st = this.sdk.game && this.sdk.game.settings;
        this.settingsMuted = !!(st && st.muteAudio);
        if (this.sdk.game && this.sdk.game.addSettingsChangeListener) {
          this.sdk.game.addSettingsChangeListener((s) => {
            this.settingsMuted = !!(s && s.muteAudio);
            if (this.onMuteChange) this.onMuteChange(this.settingsMuted);
          });
        }
      } catch (e) { /* ignore */ }
    }
    this.ready = true;
  }

  get available() { return !!this.sdk; }

  _call(path, ...args) {
    if (!this.sdk) return undefined;
    try {
      const parts = path.split('.');
      let obj = this.sdk;
      for (let i = 0; i < parts.length - 1; i++) { obj = obj[parts[i]]; if (!obj) return undefined; }
      const fn = obj[parts[parts.length - 1]];
      if (typeof fn === 'function') return fn.apply(obj, args);
    } catch (e) { console.warn('[CrazyGames SDK]', path, e); }
    return undefined;
  }

  loadingStart() { if (this.inLoading) return; this.inLoading = true; this._call('game.loadingStart'); }
  loadingStop() { if (!this.inLoading) return; this.inLoading = false; this._call('game.loadingStop'); }
  gameplayStart() { if (this.inGameplay) return; this.inGameplay = true; this._call('game.gameplayStart'); }
  gameplayStop() { if (!this.inGameplay) return; this.inGameplay = false; this._call('game.gameplayStop'); }
  happytime() { this._call('game.happytime'); }

  _ad(type) {
    return new Promise((resolve) => {
      if (!this.sdk || !this.sdk.ad || this.adPlaying) { resolve(type === 'rewarded' ? false : true); return; }
      let done = false;
      const finish = (ok) => {
        if (done) return; done = true;
        this.adPlaying = false;
        if (this.onAdState) this.onAdState(false);
        resolve(ok);
      };
      try {
        this.sdk.ad.requestAd(type, {
          adStarted: () => { this.adPlaying = true; if (this.onAdState) this.onAdState(true); },
          adFinished: () => finish(true),
          adError: (err) => { console.info('[CrazyGames SDK] ad error/no-fill', err); finish(type === 'rewarded' ? false : true); },
        });
      } catch (e) { finish(type === 'rewarded' ? false : true); }
      // Safety net in case no callback ever fires
      setTimeout(() => { if (!this.adPlaying) finish(type === 'rewarded' ? false : true); }, 15000);
    });
  }
  midgameAd() { return this._ad('midgame'); }
  rewardedAd() { return this._ad('rewarded'); }

  // ---------------- persistence ----------------
  save(obj) {
    const str = JSON.stringify(obj);
    let ok = false;
    if (this.sdk && this.sdk.data && typeof this.sdk.data.setItem === 'function') {
      try { this.sdk.data.setItem(SAVE_KEY, str); ok = true; } catch (e) { /* ignore */ }
    }
    try { localStorage.setItem(SAVE_KEY, str); ok = true; } catch (e) { /* ignore */ }
    return ok;
  }
  load() {
    let str = null;
    if (this.sdk && this.sdk.data && typeof this.sdk.data.getItem === 'function') {
      try { str = this.sdk.data.getItem(SAVE_KEY); } catch (e) { str = null; }
    }
    if (!str) { try { str = localStorage.getItem(SAVE_KEY); } catch (e) { str = null; } }
    if (!str) return null;
    try { return JSON.parse(str); } catch (e) { return null; }
  }
  wipe() {
    if (this.sdk && this.sdk.data && typeof this.sdk.data.removeItem === 'function') {
      try { this.sdk.data.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    }
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  }
}

export const SDK = new CrazySDK();
