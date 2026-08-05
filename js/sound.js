/**
 * Tombol Gabut — Web Audio SFX + background music
 */

const Sound = (() => {
  let ctx = null;
  let enabled = true;
  let bgm = null;
  let bgmStarted = false;

  const BGM_VOLUME = 0.28;

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    return ctx;
  }

  function resume() {
    const c = getCtx();
    if (c && c.state === "suspended") c.resume();
  }

  function initBgm() {
    if (bgm) return bgm;
    bgm = document.getElementById("bgm");
    if (bgm) bgm.volume = BGM_VOLUME;
    return bgm;
  }

  async function startBgm() {
    const audio = initBgm();
    if (!audio || !enabled) return;

    try {
      await audio.play();
      bgmStarted = true;
    } catch (_) {
      /* autoplay blocked until user gesture */
    }
  }

  function pauseBgm() {
    const audio = initBgm();
    if (audio && !audio.paused) audio.pause();
  }

  function resumeBgm() {
    if (!enabled || !bgmStarted) return;
    const audio = initBgm();
    if (!audio) return;
    audio.play().catch(() => {});
  }

  function syncBgm() {
    if (!enabled) {
      pauseBgm();
      return;
    }
    if (bgmStarted) resumeBgm();
  }

  function tone(freq, duration, type = "sine", gain = 0.08, when = 0) {
    if (!enabled) return;
    const c = getCtx();
    if (!c) return;
    resume();

    const t0 = c.currentTime + when;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function click() {
    tone(520, 0.08, "triangle", 0.07);
    tone(780, 0.06, "sine", 0.04, 0.04);
  }

  function pop() {
    tone(340, 0.1, "square", 0.04);
    tone(520, 0.12, "sine", 0.06, 0.05);
  }

  function levelUp() {
    tone(392, 0.1, "sine", 0.06);
    tone(523, 0.1, "sine", 0.06, 0.1);
    tone(659, 0.14, "sine", 0.07, 0.2);
  }

  function unlock() {
    tone(440, 0.08, "triangle", 0.05);
    tone(554, 0.08, "triangle", 0.05, 0.08);
    tone(659, 0.1, "triangle", 0.06, 0.16);
    tone(880, 0.16, "sine", 0.05, 0.26);
  }

  function secret() {
    tone(300, 0.15, "sine", 0.05);
    tone(450, 0.15, "sine", 0.05, 0.12);
    tone(600, 0.2, "triangle", 0.06, 0.28);
  }

  function setEnabled(v) {
    enabled = Boolean(v);
    syncBgm();
    try {
      localStorage.setItem("tombolGabut_sound", enabled ? "1" : "0");
    } catch (_) { /* ignore */ }
  }

  function loadPreference() {
    try {
      const v = localStorage.getItem("tombolGabut_sound");
      if (v === "0") enabled = false;
    } catch (_) { /* ignore */ }
    initBgm();
    syncBgm();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function onUserInteract() {
    resume();
    startBgm();
  }

  return {
    click,
    pop,
    levelUp,
    unlock,
    secret,
    setEnabled,
    loadPreference,
    isEnabled,
    resume,
    onUserInteract,
    startBgm,
    pauseBgm,
  };
})();
