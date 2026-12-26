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

  // ── The way out ──────────────────────────────────────────────────────────
  // Every effect goes through here: a little echo, so it sounds as if it
  // happened somewhere, and a limiter, so a pile of them is never too loud.

  let bus = null; // { dry, echo, music }

  function out() {
    const ctx = getCtx();
    if (bus) return bus;
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -14;
    limit.ratio.value = 5;
    limit.connect(ctx.destination);
    const long = Math.floor(ctx.sampleRate * 1.1), room = ctx.createBuffer(2, long, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = room.getChannelData(c);
      for (let i = 0; i < long; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / long, 3.2);
    }
    const hall = ctx.createConvolver();
    hall.buffer = room;
    const dry = ctx.createGain(), echo = ctx.createGain(), music = ctx.createGain();
    echo.gain.value = 0.16;
    dry.connect(limit);
    dry.connect(echo);
    echo.connect(hall);
    hall.connect(limit);
    music.connect(ctx.destination);
    bus = { dry: dry, music: music };
    return bus;
  }

  /** Music steps back for [seconds] so a fanfare can be heard. */
  function dip(seconds) {
    const g = out().music.gain, t = getCtx().currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(0.3, t, 0.05);
    g.setTargetAtTime(1, t + seconds, 0.35);
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  function note(ctx, type, freq, startTime, duration, gainPeak) {
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(out().dry);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    // A moment to rise, so that no note starts with a tick.
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.006 + duration);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  /** A wooden bar struck with a soft stick. [at] is seconds from now. */
  function wood(freq, at, gain) {
    const ctx = getCtx(), t = ctx.currentTime + at;
    note(ctx, 'sine', freq, t, 0.42, gain);
    note(ctx, 'sine', freq * 3.93, t, 0.09, gain * 0.3);
    note(ctx, 'triangle', freq * 2, t, 0.05, gain * 0.2);
  }

  /** A small bell. */
  function bell(freq, at, gain, long) {
    const ctx = getCtx(), t = ctx.currentTime + at, d = long || 0.9;
    note(ctx, 'sine', freq, t, d, gain);
    note(ctx, 'sine', freq * 2.01, t, d * 0.6, gain * 0.34);
    note(ctx, 'sine', freq * 3.03, t, d * 0.32, gain * 0.16);
  }

  /** Soft brass: a few voices a hair apart, opening as they swell. */
  function horn(freq, at, long, peak) {
    const ctx = getCtx(), t = ctx.currentTime + at;
    const gain = ctx.createGain(), open = ctx.createBiquadFilter();
    open.type = 'lowpass';
    open.frequency.setValueAtTime(freq * 1.6, t);
    open.frequency.linearRampToValueAtTime(freq * 5, t + Math.min(0.14, long * 0.5));
    open.frequency.linearRampToValueAtTime(freq * 2, t + long);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.04);
    gain.gain.setValueAtTime(peak, t + long * 0.65);
    gain.gain.linearRampToValueAtTime(0.0001, t + long);
    open.connect(gain);
    gain.connect(out().dry);
    [-5, 5].forEach(function (cents) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = cents;
      osc.connect(open);
      osc.start(t);
      osc.stop(t + long + 0.02);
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
    gain.connect(out().dry);
    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  // ── Sound Definitions ────────────────────────────────────────────────────
  // All in C major with the tunes in mind, on wood, bells and soft brass.

  const C = 523.25, D = 587.33, E = 659.25, F = 698.46, G = 783.99, A = 880;
  const LADDER = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2]; // right answers in a row climb it
  let run = 0;

  function playClick() { wood(620 + Math.random() * 60, 0, 0.13); }

  function playCorrect() {
    const up = LADDER[Math.min(run++, LADDER.length - 1)];
    [C, E, G].forEach(function (f, i) { wood(f * up, i * 0.085, 0.26); });
    bell(C * 2 * up, 0.255, 0.13);
  }

  /** Two soft notes down. It says "not that one", and nothing worse. */
  function playWrong() {
    run = 0;
    wood(329.63, 0, 0.2);
    wood(277.18, 0.15, 0.17);
  }

  function playStreak() {
    [C, E, G, C * 2].forEach(function (f, i) { wood(f, i * 0.07, 0.24); bell(f * 2, i * 0.07, 0.06); });
  }

  /** One star landing. Each of a few in a row is a step higher. */
  function playStar(n) {
    const up = LADDER[Math.min(n || 0, LADDER.length - 1)];
    bell(G * up, 0, 0.17, 0.5);
    bell(C * 2 * up, 0.07, 0.2, 1.3);
    bell(E * 4 * up, 0.13, 0.05, 0.8);
  }

  function playCoin() {
    const lift = 1 + Math.random() * 0.06;
    bell(987.77 * lift, 0, 0.12, 0.16);
    bell(1318.51 * lift, 0.065, 0.15, 0.55);
  }

  /** A lost letter caught: a run up and a sparkle. */
  function playLetter() {
    [G, A, C * 2, E * 2].forEach(function (f, i) { wood(f, i * 0.055, 0.17); });
    bell(G * 2, 0.24, 0.12);
  }

  /** A piece knocked into place. */
  function playMend() {
    const ctx = getCtx();
    noise(ctx, ctx.currentTime, 0.09, 0.3, 900, 240);
    wood(196, 0, 0.34);
    wood(261.63, 0.13, 0.26);
    bell(C, 0.26, 0.15);
    bell(G, 0.34, 0.13);
  }

  /** A quest begins: a call across the island. */
  function playQuest() {
    dip(1.3);
    horn(261.63, 0, 0.2, 0.09);
    horn(392, 0.2, 0.2, 0.09);
    horn(523.25, 0.4, 0.75, 0.1);
    horn(329.63, 0.4, 0.75, 0.07);
    bell(C * 2, 0.45, 0.1, 1.2);
  }

  function playLevelUp() {
    dip(2.4);
    [[261.63, 0, 0.16], [329.63, 0.16, 0.16], [392, 0.32, 0.16], [523.25, 0.48, 0.42], [466.16, 0.9, 0.2], [523.25, 1.1, 1.1]]
      .forEach(function (n) { horn(n[0], n[1], n[2], 0.1); });
    [329.63, 392].forEach(function (f) { horn(f, 1.1, 1.1, 0.065); });
    [C, E, G, C * 2, E * 2, G * 2].forEach(function (f, i) { bell(f, 1.12 + i * 0.07, 0.1, 1.1); });
  }

  /** Something new: a shimmer upwards. */
  function playUnlock() {
    [C, D, G, A, D * 2, G * 2].forEach(function (f, i) { bell(f, i * 0.06, 0.12, 0.7); });
  }

  /** The crystal takes light. */
  function playCrystal() {
    dip(1.6);
    [C, G, D * 2, E * 2, A * 2, C * 4].forEach(function (f, i) { bell(f, i * 0.11, 0.13, 1.7); });
    horn(261.63, 0.1, 1.5, 0.05);
    horn(392, 0.1, 1.5, 0.045);
  }

  function playWhoosh() {
    hiss(0, 0.24, 0.24, 1500 + Math.random() * 500, 260);
  }

  function playPopup() {
    wood(F * 0.75, 0, 0.13);
    wood(A * 0.75, 0.06, 0.14);
  }

  /** A quest finished: the tune everybody will hum. */
  function playPerfect() {
    dip(2.2);
    [[392, 0, 0.13], [392, 0.15, 0.13], [523.25, 0.3, 0.28], [493.88, 0.6, 0.14], [523.25, 0.75, 0.14], [659.25, 0.9, 1]]
      .forEach(function (n) { horn(n[0], n[1], n[2], 0.1); });
    [[261.63, 0.3, 0.5], [261.63, 0.9, 1], [392, 0.9, 1]].forEach(function (n) { horn(n[0], n[1], n[2], 0.06); });
    [C, E, G, C * 2, E * 2].forEach(function (f, i) { wood(f, 0.9 + i * 0.075, 0.18); bell(f * 2, 0.9 + i * 0.075, 0.06, 1); });
  }

  /** A boss steps up. Cheeky, not frightening. */
  function playBoss() {
    dip(1.3);
    [[196, 0], [185, 0.17], [174.61, 0.34]].forEach(function (n) { horn(n[0], n[1], 0.15, 0.11); wood(n[0], n[1], 0.2); });
    horn(130.81, 0.54, 0.6, 0.13);
    wood(E, 0.86, 0.14);
    wood(C, 0.98, 0.14);
  }

  /** A pitch that slides: [from] to [to] in [long] seconds. */
  function slide(type, from, to, at, long, peak) {
    const ctx = getCtx(), t = ctx.currentTime + at, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + long);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak, t + Math.min(0.02, long / 4));
    gain.gain.linearRampToValueAtTime(0.0001, t + long);
    osc.connect(gain);
    gain.connect(out().dry);
    osc.start(t);
    osc.stop(t + long + 0.02);
  }

  /** Filtered noise. The filter takes most of it away, so it is made up here. */
  function hiss(at, long, peak, from, to) { const ctx = getCtx(); noise(ctx, ctx.currentTime + at, long, peak * 3, from, to); }

  function playJump() { slide('sine', 260, 560, 0, 0.16, 0.13); hiss(0, 0.1, 0.05, 1800, 700); }

  function playLand() { hiss(0, 0.1, 0.3, 500, 120); slide('sine', 170, 75, 0, 0.12, 0.32); }

  /** Off a toadstool: a stretch and a wobble. */
  function playBoing() {
    slide('triangle', 170, 620, 0, 0.18, 0.2);
    [0, 1, 2].forEach(function (i) { slide('triangle', 620 - i * 90, 500 - i * 80, 0.18 + i * 0.09, 0.09, 0.1 - i * 0.025); });
  }

  function playSplash() {
    hiss(0, 0.5, 0.3, 3800, 500);
    hiss(0.12, 0.6, 0.12, 5200, 1200);
    [0.1, 0.18, 0.29, 0.41].forEach(function (at, i) { slide('sine', 340 + i * 60, 900 + i * 110, at, 0.08, 0.07); });
  }

  /** One pull through the water. */
  function playStroke() {
    hiss(0, 0.42, 0.3, 700 + Math.random() * 200, 1500);
    slide('sine', 300 + Math.random() * 160, 760, 0.16, 0.07, 0.07);
    slide('sine', 380 + Math.random() * 160, 900, 0.25, 0.06, 0.05);
  }

  /** The hero lands a hit: a comic thump and a sparkle. */
  function playHit() {
    hiss(0, 0.14, 0.32, 1400, 180);
    slide('triangle', 420, 90, 0, 0.18, 0.26);
    [G, C * 2, E * 2].forEach(function (f, i) { bell(f, 0.12 + i * 0.06, 0.13, 0.7); });
  }

  /** The other side does: a soft bump. */
  function playBump() { slide('triangle', 260, 95, 0, 0.22, 0.2); hiss(0, 0.12, 0.14, 600, 160); wood(277.18, 0.2, 0.12); }

  function playHeal() { [C, E, G, C * 2].forEach(function (f, i) { bell(f, i * 0.1, 0.14, 1.2); }); horn(261.63, 0, 0.8, 0.04); }

  /** A new island: a rumble, the bridge knocking down plank by plank, and a big chord. */
  function playIsland() {
    dip(3.4);
    hiss(0, 1.1, 0.3, 90, 260);
    [0, 1, 2, 3, 4, 5].forEach(function (i) { wood(174.61 * LADDER[i], 0.25 + i * 0.13, 0.28); });
    [[196, 0.95, 0.18], [261.63, 1.13, 0.18], [329.63, 1.31, 0.18], [392, 1.49, 0.4], [349.23, 1.89, 0.18], [392, 2.07, 1.3]]
      .forEach(function (n) { horn(n[0], n[1], n[2], 0.1); });
    [261.63, 329.63, 523.25].forEach(function (f) { horn(f, 2.07, 1.3, 0.06); });
    [C, E, G, C * 2, E * 2, G * 2, C * 4].forEach(function (f, i) { bell(f, 2.1 + i * 0.08, 0.09, 1.3); });
  }

  /** Through to another place and back. */
  function playTravel() {
    hiss(0, 0.7, 0.14, 300, 2600);
    [C, D, G, A, C * 2].forEach(function (f, i) { bell(f, 0.08 + i * 0.09, 0.08, 0.9); });
  }

  /** Paper: the map, a note, the book. */
  function playPage() { hiss(0, 0.13, 0.13, 2600, 5200); hiss(0.12, 0.1, 0.1, 4600, 1900); }

  /** What a foot sounds like on each ground. */
  const FEET = {
    grass: function () { hiss(0, 0.09, 0.2, 520 + Math.random() * 200, 200); },
    wood: function () { slide('sine', 190 + Math.random() * 45, 120, 0, 0.08, 0.2); hiss(0, 0.04, 0.1, 900, 400); },
    sand: function () { hiss(0, 0.13, 0.11, 1900 + Math.random() * 500, 800); },
    snow: function () { hiss(0, 0.07, 0.15, 2600 + Math.random() * 600, 1300); hiss(0.06, 0.09, 0.15, 1500, 600); },
    ice: function () { slide('sine', 1500 + Math.random() * 400, 900, 0, 0.05, 0.05); hiss(0, 0.18, 0.07, 4200, 2600); },
    water: function () { hiss(0, 0.16, 0.13, 700 + Math.random() * 400, 1500); slide('sine', 380 + Math.random() * 120, 620, 0.02, 0.07, 0.05); },
    ski: function () { hiss(0, 0.36, 0.1, 2400 + Math.random() * 900, 1500); },
  };

  // ── Recorded lines ───────────────────────────────────────────────────────

  const clips = new Map(); // address: a promise of the sound, the last few only
  let talking = null;

  function hushVoice() {
    if (!talking) return;
    const was = talking;
    talking = null;
    if (was.source) { was.source.onended = null; was.source.stop(); }
    out().music.gain.cancelScheduledValues(getCtx().currentTime);
    out().music.gain.setTargetAtTime(1, getCtx().currentTime, 0.3);
  }

  function load(url) {
    if (!clips.has(url)) {
      const got = fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).then(function (b) { return getCtx().decodeAudioData(b); });
      got.catch(function () { clips.delete(url); });
      clips.set(url, got);
      if (clips.size > 8) clips.delete(clips.keys().next().value);
    }
    return clips.get(url);
  }

  /** [started] hears a clock for the line and how long it is, or nothing if it cannot be played in time. [ended] hears when it is over. */
  function playLine(url, started, ended) {
    hushVoice();
    const mine = talking = {};
    const giveUp = function () { if (talking === mine && !mine.source) { talking = null; started(null); } };
    setTimeout(giveUp, 1800);
    load(url).then(function (buffer) {
      const ctx = getCtx();
      if (talking !== mine) return;
      if (ctx.state !== 'running') { giveUp(); return; }
      const source = mine.source = ctx.createBufferSource(), gain = ctx.createGain(), t = ctx.currentTime;
      gain.gain.value = 1.15;
      source.buffer = buffer;
      source.connect(gain);
      gain.connect(ctx.destination); // clear of the echo
      source.onended = function () { if (talking === mine) { talking = null; ended(); } };
      dip(buffer.duration);
      source.start();
      started(function () { return ctx.currentTime - t; }, buffer.duration);
    }).catch(giveUp);
  }

  // ── The air ─────────────────────────────────────────────────────────────
  // What a place sounds like when nobody is talking. Very quiet.

  const AIR = { // [wind or water level, its pitch, seconds between swells, who calls]
    day: [0.016, 520, 7, 'bird'], night: [0.009, 380, 9, 'cricket'], space: [0.012, 240, 11, 'twinkle'],
    reef: [0.03, 300, 6, 'bubble'], outback: [0.02, 700, 9, 'bird'], snow: [0.026, 900, 8, ''], rainforest: [0.026, 480, 5, 'frog'],
  };
  let air = null; // { kind, gain, stop }

  const CALLS = {
    // Two or three warbles that fall and rise, a little different every time.
    bird: function () {
      const ctx = getCtx(), low = 1500 + Math.random() * 900;
      let t = ctx.currentTime;
      for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), d = 0.09 + Math.random() * 0.12;
        const from = low * (0.85 + Math.random() * 0.5), to = low * (0.85 + Math.random() * 0.5);
        osc.frequency.setValueAtTime(from, t);
        osc.frequency.exponentialRampToValueAtTime(to, t + d);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.022, t + d * 0.3);
        gain.gain.linearRampToValueAtTime(0.0001, t + d);
        osc.connect(gain);
        gain.connect(out().dry);
        osc.start(t);
        osc.stop(t + d + 0.01);
        t += d + 0.03 + Math.random() * 0.08;
      }
    },
    // One frog asks and another answers, or a bird does.
    frog: function () {
      if (Math.random() < 0.4) return CALLS.bird();
      const low = 170 + Math.random() * 150, times = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < times; i++) { slide('triangle', low, low * 1.7, i * 0.17, 0.07, 0.03); slide('triangle', low * 1.5, low * 2.1, 0.75 + i * 0.17, 0.06, 0.014); }
    },
    cricket: function () {
      const ctx = getCtx();
      for (let i = 0; i < 5; i++) note(ctx, 'sine', 4100 + Math.random() * 60, ctx.currentTime + i * 0.07, 0.035, 0.012);
    },
    twinkle: function () { bell([C, D, G, A][Math.floor(Math.random() * 4)] * 4, 0, 0.012, 1.4); },
    bubble: function () {
      const ctx = getCtx();
      for (let i = 0; i < 3; i++) {
        const t = ctx.currentTime + i * 0.09 + Math.random() * 0.05, osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.frequency.setValueAtTime(300 + Math.random() * 200, t);
        osc.frequency.exponentialRampToValueAtTime(900 + Math.random() * 300, t + 0.08);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.035, t + 0.01);
        gain.gain.linearRampToValueAtTime(0.0001, t + 0.08);
        osc.connect(gain);
        gain.connect(out().dry);
        osc.start(t);
        osc.stop(t + 0.1);
      }
    },
  };

  function playAir(kind) {
    if ((air && air.kind) === (kind || null) || !kind && !air) return;
    if (air) air.stop();
    air = null;
    const it = AIR[kind];
    if (!it) return;
    const ctx = getCtx(), src = ctx.createBufferSource(), low = ctx.createBiquadFilter(), gain = ctx.createGain();
    const swell = ctx.createOscillator(), depth = ctx.createGain();
    const n = ctx.sampleRate * 4, join = Math.floor(ctx.sampleRate / 2), buffer = ctx.createBuffer(1, n, ctx.sampleRate), data = buffer.getChannelData(0);
    const raw = new Float32Array(n + join);
    for (let i = 0, last = 0; i < raw.length; i++) raw[i] = last = last * 0.97 + (Math.random() * 2 - 1) * 0.25;
    for (let i = 0; i < n; i++) data[i] = raw[i];
    for (let i = 0; i < join; i++) data[i] = raw[i] * Math.sqrt(i / join) + raw[n + i] * Math.sqrt(1 - i / join); // no join to hear
    src.buffer = buffer;
    src.loop = true;
    low.type = 'lowpass';
    low.frequency.value = it[1];
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.setTargetAtTime(it[0], ctx.currentTime, 1.2);
    swell.frequency.value = 1 / it[2];
    depth.gain.value = it[0] * 0.6;
    swell.start();
    swell.connect(depth);
    src.connect(low);
    low.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    let timer = 0;
    const call = function () {
      timer = setTimeout(call, 4000 + Math.random() * 9000);
      if (ctx.state === 'running' && CALLS[it[3]]) CALLS[it[3]]();
    };
    timer = setTimeout(call, 3000);
    setTimeout(function () { if (air && air.gain === gain) depth.connect(gain.gain); }, 3500);
    air = {
      kind: kind, gain: gain, stop: function () {
        clearTimeout(timer);
        depth.disconnect();
        swell.stop();
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
        src.stop(ctx.currentTime + 2);
      },
    };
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
    gain.connect(out().music);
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

  const PLAY = {
    click: playClick, correct: playCorrect, wrong: playWrong, streak: playStreak, levelup: playLevelUp, unlock: playUnlock,
    whoosh: playWhoosh, popup: playPopup, perfect: playPerfect, star: playStar, coin: playCoin, letter: playLetter,
    mend: playMend, quest: playQuest, crystal: playCrystal, boss: playBoss, jump: playJump, land: playLand, boing: playBoing,
    splash: playSplash, stroke: playStroke, hit: playHit, bump: playBump, heal: playHeal, island: playIsland, travel: playTravel, page: playPage,
  };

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
    /** A footstep on [ground]: a key of FEET. */
    step: function (ground) {
      try { (FEET[ground] || FEET.grass)(); } catch (e) { /* audio never crashes the app */ }
    },
    /** One soft note, in hertz. */
    tone: function (freq) {
      try { wood(freq, 0, 0.2); bell(freq, 0, 0.09, 0.6); } catch (e) { /* audio never crashes the app */ }
    },
    /** Plays a recorded line. See playLine. */
    say: function (url, started, ended) {
      try { playLine(url, started, ended); } catch (e) { started(null); }
    },
    /** Stops it. */
    hush: function () {
      try { hushVoice(); } catch (e) { /* audio never crashes the app */ }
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
          gain.connect(out().dry);
          osc.frequency.setValueAtTime(900 + i * 160, t + d);
          osc.frequency.exponentialRampToValueAtTime(1700 + i * 120, t + d + 0.07);
          gain.gain.setValueAtTime(0.12, t + d);
          gain.gain.exponentialRampToValueAtTime(0.001, t + d + 0.1);
          osc.start(t + d);
          osc.stop(t + d + 0.12);
        });
      } catch (e) { /* audio never crashes the app */ }
    },
    /** What the place around the hero sounds like: a key of AIR, or nothing. */
    air: function (kind) {
      try { playAir(kind); } catch (e) { /* audio never crashes the app */ }
    },
    /** Plays one effect by name. [n] is which of a few in a row it is. */
    play: function (type, n) {
      try {
        if (PLAY[type]) PLAY[type](n);
      } catch (e) {
        // Silently ignore – audio never crashes the app
      }
    }
  };
})();
