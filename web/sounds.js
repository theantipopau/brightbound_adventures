/**
 * BrightBound Adventures – Web Audio Synthesiser
 * Generates real-time audio feedback using the Web Audio API.
 * Loaded by index.html and called from Flutter via dart:js.
 */
(function () {
  'use strict';

  let _ctx = null;

  function getCtx() {
    if (!_ctx) {
      _ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Browsers suspend context until a user gesture; resume here
    if (_ctx.state === 'suspended') {
      _ctx.resume();
    }
    return _ctx;
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  function note(ctx, type, freq, startTime, duration, gainPeak) {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(gainPeak, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function chord(type, freqs, spacing, duration, gainPeak) {
    const ctx = getCtx();
    freqs.forEach(function (f, i) {
      note(ctx, type, f, ctx.currentTime + i * spacing, duration, gainPeak);
    });
  }

  function noise(ctx, startTime, duration, gainPeak, filterFreqStart, filterFreqEnd) {
    const samples   = Math.floor(ctx.sampleRate * duration);
    const buffer    = ctx.createBuffer(1, samples, ctx.sampleRate);
    const data      = buffer.getChannelData(0);
    for (let i = 0; i < samples; i++) { data[i] = Math.random() * 2 - 1; }
    const src    = ctx.createBufferSource();
    src.buffer   = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type  = 'bandpass';
    filter.frequency.setValueAtTime(filterFreqStart, startTime);
    filter.frequency.exponentialRampToValueAtTime(filterFreqEnd, startTime + duration);
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(gainPeak, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  // ── Sound Definitions ────────────────────────────────────────────────────

  function playClick() {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    note(ctx, 'sine', 900, t,        0.04, 0.18);
    note(ctx, 'sine', 450, t + 0.03, 0.04, 0.10);
  }

  function playCorrect() {
    // C5 – E5 – G5 ascending major arpeggio
    chord('triangle', [523.25, 659.25, 783.99], 0.10, 0.22, 0.30);
  }

  function playWrong() {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(100, t + 0.30);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  function playStreak() {
    // C5 – E5 – G5 – C6 rapid arpeggio
    chord('sine', [523.25, 659.25, 783.99, 1046.50], 0.08, 0.20, 0.32);
  }

  function playLevelUp() {
    // Full fanfare: C5 E5 G5 C6 E6
    chord('triangle', [523.25, 659.25, 783.99, 1046.50, 1318.51], 0.07, 0.30, 0.38);
  }

  function playUnlock() {
    // Rising fifth then octave leap
    chord('sine', [392, 523.25, 784], 0.12, 0.25, 0.30);
  }

  function playWhoosh() {
    const ctx = getCtx();
    noise(ctx, ctx.currentTime, 0.20, 0.28, 2000, 200);
  }

  function playPopup() {
    const ctx = getCtx();
    const t = ctx.currentTime;
    note(ctx, 'sine', 600, t,       0.06, 0.20);
    note(ctx, 'sine', 900, t + 0.05, 0.12, 0.18);
  }

  function playPerfect() {
    // Perfect-score fanfare
    chord('triangle', [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98], 0.06, 0.35, 0.40);
  }

  // ── Music ────────────────────────────────────────────────────────────────
  // One piece at a time. Each fades into the next, and loops with no gap.

  const FADE = 0.9;
  let playing = null; // { url, gain, source }
  let wanted = null;

  function hush(piece) {
    const ctx = getCtx();
    piece.gain.gain.cancelScheduledValues(ctx.currentTime);
    piece.gain.gain.setTargetAtTime(0, ctx.currentTime, FADE / 3);
    if (piece.source) piece.source.stop(ctx.currentTime + FADE * 2);
  }

  async function playMusic(url, volume) {
    wanted = url;
    if (playing && playing.url === url) {
      playing.gain.gain.setTargetAtTime(volume, getCtx().currentTime, 0.1);
      return;
    }
    if (playing) hush(playing);
    playing = null;
    if (!url) return;
    const answer = await fetch(url);
    if (!answer.ok) return;
    const ctx = getCtx();
    const buffer = await ctx.decodeAudioData(await answer.arrayBuffer());
    if (wanted !== url || playing) return; // something else was chosen while this loaded
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.setTargetAtTime(volume, ctx.currentTime, FADE / 3);
    source.start();
    playing = { url: url, gain: gain, source: source };
  }

  ['pointerup', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { window.BBSounds.wake(); }, true);
  });

  // Quiet while the page is out of sight.
  document.addEventListener('visibilitychange', function () {
    if (!_ctx) return;
    if (document.hidden) _ctx.suspend(); else _ctx.resume();
  });

  // ── Public API ────────────────────────────────────────────────────────────

  window.BBSounds = {
    /** Plays [url] over and over, or nothing when it is empty. */
    music: function (url, volume) {
      playMusic(url || null, volume).catch(function () { /* audio never crashes the app */ });
    },
    /** Browsers only start sound after a tap or a key. */
    wake: function () {
      try { getCtx(); } catch (e) { /* audio never crashes the app */ }
    },
    /** One soft syllable of a character's voice. [pitch] is 1 for a middle voice, [tone] a waveform. */
    voice: function (pitch, tone) {
      try {
        const ctx = getCtx();
        // A robot keeps to one of two notes, everyone else wanders a little.
        const lilt = tone ? 1 + Math.round(Math.random()) * 0.25 : 0.92 + Math.random() * 0.16;
        note(ctx, tone || 'triangle', 300 * pitch * lilt, ctx.currentTime, 0.07, tone ? 0.018 : 0.045);
      } catch (e) {
        // Silently ignore – audio never crashes the app
      }
    },
    /** A soft footstep, a little different each time. */
    step: function () {
      try {
        const ctx = getCtx();
        noise(ctx, ctx.currentTime, 0.06, 0.05, 420 + Math.random() * 160, 160);
      } catch (e) { /* audio never crashes the app */ }
    },
    /** Leaves moving. */
    rustle: function () {
      try {
        const ctx = getCtx();
        [0, 0.11, 0.2].forEach(function (d) { noise(ctx, ctx.currentTime + d, 0.12, 0.12, 5200, 2600); });
      } catch (e) { /* audio never crashes the app */ }
    },
    /** A small animal's chirp. */
    creature: function () {
      try {
        const ctx = getCtx();
        const t = ctx.currentTime;
        [0, 0.12, 0.3].forEach(function (d, i) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(900 + i * 160, t + d);
          osc.frequency.exponentialRampToValueAtTime(1700 + i * 120, t + d + 0.07);
          gain.gain.setValueAtTime(0.12, t + d);
          gain.gain.exponentialRampToValueAtTime(0.001, t + d + 0.1);
          osc.start(t + d);
          osc.stop(t + d + 0.12);
        });
      } catch (e) { /* audio never crashes the app */ }
    },
    play: function (type) {
      try {
        switch (type) {
          case 'click':    playClick();   break;
          case 'correct':  playCorrect(); break;
          case 'wrong':    playWrong();   break;
          case 'streak':   playStreak();  break;
          case 'levelup':  playLevelUp(); break;
          case 'unlock':   playUnlock();  break;
          case 'whoosh':   playWhoosh();  break;
          case 'popup':    playPopup();   break;
          case 'perfect':  playPerfect(); break;
        }
      } catch (e) {
        // Silently ignore – audio never crashes the app
      }
    }
  };
})();
