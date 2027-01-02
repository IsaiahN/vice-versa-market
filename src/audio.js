/**
 * CC0 1.0 music from nullrights.com + synthesized WebAudio SFX.
 * All tracks are in assets/audio/ and are public domain (no attribution required).
 */
const TRACKS = {
  market: `${import.meta.env.BASE_URL || './'}assets/audio/market_loop.ogg`,
  upbeat: `${import.meta.env.BASE_URL || './'}assets/audio/upbeat_loop.ogg`,
  vice: `${import.meta.env.BASE_URL || './'}assets/audio/vice_tension.ogg`,
  vendor: `${import.meta.env.BASE_URL || './'}assets/audio/vendor_sting.mp3`,
  march: `${import.meta.env.BASE_URL || './'}assets/audio/march.mp3`,
  victories: `${import.meta.env.BASE_URL || './'}assets/audio/victories.mp3`,
};

export function createAudio() {
  let ctx = null;
  let musicOn = false; // muted by default for testing
  let current = null;
  const els = {};
  for (const [k, url] of Object.entries(TRACKS)) {
    const a = new Audio(url);
    a.loop = true;
    a.volume = k === 'market' ? 0.28 : 0.25;
    els[k] = a;
  }

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function play(track) {
    if (!musicOn) return;
    ensureCtx();
    if (current === track && els[track].paused === false) return;
    for (const [k, a] of Object.entries(els)) {
      if (k !== track) { a.pause(); a.currentTime = 0; }
    }
    current = track;
    els[track].play().catch(() => {});
  }

  function stop() {
    for (const a of Object.values(els)) a.pause();
    current = null;
  }

  function toggle() {
    musicOn = !musicOn;
    if (!musicOn) stop();
    else if (current) els[current].play().catch(() => {});
    return musicOn;
  }

  function tone(freq, dur, type = 'triangle', gain = 0.12, slide = 0) {
    if (!musicOn && gain > 0) return;
    ensureCtx();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + dur);
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  }

  function noise(dur = 0.08, gain = 0.16) {
    ensureCtx();
    if (!ctx) return;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    g.gain.value = gain;
    src.buffer = buf; src.connect(g); g.connect(ctx.destination);
    src.start();
  }

  return {
    play, stop, toggle,
    get enabled() { return musicOn; },
    sfx: {
      card: () => { noise(0.06, 0.12); tone(280, 0.07, 'triangle', 0.07, -80); },
      slap: () => { noise(0.12, 0.28); tone(160, 0.12, 'square', 0.09, -90); },
      match: () => { tone(523, 0.14, 'triangle', 0.14); setTimeout(() => tone(784, 0.22, 'triangle', 0.14), 90); },
      win: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.24, 'triangle', 0.13), i * 85)); },
      fail: () => { tone(220, 0.22, 'sawtooth', 0.09, -90); },
      register: () => { tone(1046, 0.10, 'sine', 0.12); setTimeout(() => tone(1318, 0.14, 'sine', 0.1), 70); },
      job: () => { tone(440, 0.1, 'triangle', 0.12); setTimeout(() => tone(660, 0.16, 'triangle', 0.12), 70); },
      wheel: () => { for (let i = 0; i < 6; i++) setTimeout(() => tone(360 + i * 55, 0.05, 'square', 0.05), i * 60); },
      jobStart: () => { tone(330, 0.09, 'square', 0.07); setTimeout(() => tone(494, 0.14, 'triangle', 0.09), 85); },
      tension: () => { tone(880, 0.04, 'square', 0.045); },
      taunt: () => { tone(196, 0.18, 'sawtooth', 0.06, 40); },
    },
  };
}
