/* Chordial audio engine: synthesized instruments + drum kit + groove sequencer.
   No samples needed, so it works offline and inside sandboxed previews.
   (The full build can swap in sampled instruments behind the same API.) */
(function () {
  const A = { ctx: null, out: null, rev: null, noise: null, listeners: [] };

  // Build the output graph on any context (live, or offline for tests)
  function setup(ctx) {
    A.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
    A.out = ctx.createGain(); A.out.gain.value = 0.7;
    A.out.connect(comp); comp.connect(ctx.destination);
    A.meter = ctx.createAnalyser(); A.meter.fftSize = 2048; comp.connect(A.meter);
    const len = Math.floor(ctx.sampleRate * 2.4);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    A.rev = ctx.createConvolver(); A.rev.buffer = ir;
    A.revSend = ctx.createGain(); A.revSend.gain.value = 0.22;
    A.revSend.connect(A.rev); A.rev.connect(A.out);
    const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    A.noise = nb;
    return ctx;
  }

  // iPhone: route Web Audio as media playback so the ring/silent switch doesn't mute it.
  let unlocked = false;
  function unlockIOS(ctx) {
    if (unlocked) return; unlocked = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    try { // older iOS: a silent media element switches the session to playback
      const el = document.createElement('audio');
      el.setAttribute('playsinline', ''); el.muted = false; el.volume = 0.001;
      el.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
      const p = el.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
    try { const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0); } catch (e) {}
  }

  // Must be called from a tap/click handler the first time.
  function init() {
    if (!A.ctx || A.offline) {
      const C = window.AudioContext || window.webkitAudioContext;
      A.offline = false;
      setup(new C({ latencyHint: 'interactive' }));
    }
    unlockIOS(A.ctx);
    if (A.ctx.state !== 'running') { const r = A.ctx.resume(); if (r && r.catch) r.catch(() => {}); }
    return A.ctx;
  }

  // Live output level (0..1), used by tests and the play glow
  function level() {
    if (!A.meter) return 0;
    const d = new Float32Array(A.meter.fftSize); A.meter.getFloatTimeDomainData(d);
    let s = 0; for (const x of d) s += x * x; return Math.sqrt(s / d.length);
  }

  // Render one chord offline for every instrument and report peak/RMS (self-test, no speakers needed)
  async function selfTest(midis) {
    const res = {};
    for (const k of Object.keys(INST)) {
      const ctx = new OfflineAudioContext(2, 44100 * 3, 44100);
      setup(ctx); A.offline = true;
      playChord(midis.map(m => ({ midi: m })), { inst: k, mode: 'block', dur: 2, when: 0.05 });
      const buf = await ctx.startRendering();
      const d = buf.getChannelData(0); let pk = 0, s = 0;
      for (const x of d) { pk = Math.max(pk, Math.abs(x)); s += x * x; }
      res[k] = { peak: +pk.toFixed(3), rms: +Math.sqrt(s / d.length).toFixed(4) };
    }
    A.ctx = null; A.offline = false;
    return res;
  }

  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function bus(t, wet) {
    const g = A.ctx.createGain();
    g.connect(A.out);
    const s = A.ctx.createGain(); s.gain.value = wet; g.connect(s); s.connect(A.revSend);
    return g;
  }

  // ---------- instruments: each returns nothing, schedules at time t ----------
  const INST = {
    piano: { label: 'Grand piano', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.25);
      const decay = Math.max(0.6, 3.2 - (m - 48) * 0.035);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(9000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2.2), t + decay);
      lp.connect(out);
      const B = 0.00035;
      for (let n = 1; n <= 7; n++) {
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.value = f * n * Math.sqrt(1 + B * n * n);
        const g = ctx.createGain(); const a = v * 0.18 / Math.pow(n, 1.25);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.004);
        g.gain.setTargetAtTime(a * 0.35, t + 0.01, 0.18 / n + 0.05);
        g.gain.setTargetAtTime(0.0001, t + Math.min(dur, decay), 0.25);
        o.connect(g); g.connect(lp); o.start(t); o.stop(t + Math.min(dur, decay) + 1.5);
      }
    } },
    rhodes: { label: 'Rhodes', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.2);
      const c = ctx.createOscillator(), mo = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
      c.frequency.value = f; mo.frequency.value = f;
      mg.gain.setValueAtTime(f * 2.2, t); mg.gain.exponentialRampToValueAtTime(f * 0.25, t + 0.6);
      mo.connect(mg); mg.connect(c.frequency);
      const bell = ctx.createOscillator(), bg = ctx.createGain(); bell.frequency.value = f * 7.1;
      bg.gain.setValueAtTime(v * 0.03, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      bell.connect(bg); bg.connect(out);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.22, t + 0.006);
      g.gain.setTargetAtTime(v * 0.1, t + 0.02, 0.5); g.gain.setTargetAtTime(0.0001, t + dur, 0.3);
      c.connect(g); g.connect(out);
      [c, mo, bell].forEach(o => { o.start(t); o.stop(t + dur + 1.6); });
    } },
    pad: { label: 'Warm pad', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.45);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100 + f; lp.Q.value = 0.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.07, t + 0.45);
      g.gain.setTargetAtTime(0.0001, t + dur, 0.45);
      lp.connect(g); g.connect(out);
      [-8, 0, 7].forEach(dt => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; o.connect(lp); o.start(t); o.stop(t + dur + 2.5); });
    } },
    strings: { label: 'Strings', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.4);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.06, t + 0.25);
      g.gain.setTargetAtTime(0.0001, t + dur, 0.35);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.2; lg.gain.value = 6;
      lfo.connect(lg);
      lp.connect(g); g.connect(out);
      [-11, -3, 5, 12].forEach(dt => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; lg.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + dur + 2); });
      lfo.start(t); lfo.stop(t + dur + 2);
    } },
    pluck: { label: 'Synth pluck', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.3);
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3;
      lp.frequency.setValueAtTime(5000, t); lp.frequency.exponentialRampToValueAtTime(260, t + 0.35);
      const g = ctx.createGain(); g.gain.setValueAtTime(v * 0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t + 1);
    } },
    nylon: { label: 'Nylon guitar', fn(t, m, dur, v) {
      const ctx = A.ctx, f = hz(m), out = bus(t, 0.22);
      const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 220; body.gain.value = 6;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(f * 8, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + 1.2);
      const g = ctx.createGain(); g.gain.setValueAtTime(v * 0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(2.4, dur + 0.8));
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const o2 = ctx.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = f; const g2 = ctx.createGain(); g2.gain.value = 0.25;
      o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(body); body.connect(g); g.connect(out);
      [o, o2].forEach(x => { x.start(t); x.stop(t + 2.6); });
    } },
    chip: { label: 'Chiptune', fn(t, m, dur, v) {
      const ctx = A.ctx, out = bus(t, 0.08);
      const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = hz(m);
      const g = ctx.createGain(); g.gain.setValueAtTime(v * 0.05, t); g.gain.setTargetAtTime(v * 0.03, t + 0.05, 0.1); g.gain.setTargetAtTime(0.0001, t + dur * 0.9, 0.04);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.5);
    } }
  };

  // ---------- drums ----------
  function noiseSrc(t) { const s = A.ctx.createBufferSource(); s.buffer = A.noise; s.start(t); return s; }
  const DRUM = {
    k(t, v) { const ctx = A.ctx, o = ctx.createOscillator(), g = ctx.createGain(), out = bus(t, 0.02);
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
      g.gain.setValueAtTime(v * 0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.5); },
    s(t, v) { const ctx = A.ctx, out = bus(t, 0.18), n = noiseSrc(t), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
      g.gain.setValueAtTime(v * 0.45, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      n.connect(bp); bp.connect(g); g.connect(out); n.stop(t + 0.25);
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 190;
      og.gain.setValueAtTime(v * 0.3, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(og); og.connect(out); o.start(t); o.stop(t + 0.15); },
    c(t, v) { const ctx = A.ctx, out = bus(t, 0.25);
      [0, 0.011, 0.022].forEach(d => { const n = noiseSrc(t + d), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 1.2;
        g.gain.setValueAtTime(v * 0.4, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + (d === 0.022 ? 0.18 : 0.02));
        n.connect(bp); bp.connect(g); g.connect(out); n.stop(t + d + 0.2); }); },
    h(t, v) { const ctx = A.ctx, out = bus(t, 0.05), n = noiseSrc(t), hp = ctx.createBiquadFilter(), g = ctx.createGain();
      hp.type = 'highpass'; hp.frequency.value = 7500;
      g.gain.setValueAtTime(v * 0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      n.connect(hp); hp.connect(g); g.connect(out); n.stop(t + 0.06); },
    r(t, v) { const ctx = A.ctx, out = bus(t, 0.15), n = noiseSrc(t), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = 'bandpass'; bp.frequency.value = 5200; bp.Q.value = 2;
      g.gain.setValueAtTime(v * 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      n.connect(bp); bp.connect(g); g.connect(out); n.stop(t + 0.4); },
    b(t, v) { const ctx = A.ctx, out = bus(t, 0.2), n = noiseSrc(t), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      lp.type = 'bandpass'; lp.frequency.value = 2600; lp.Q.value = 0.5;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.18, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      n.connect(lp); lp.connect(g); g.connect(out); n.stop(t + 0.3); },
    t(t, v) { const ctx = A.ctx, o = ctx.createOscillator(), g = ctx.createGain(), out = bus(t, 0.5);
      o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.3);
      g.gain.setValueAtTime(v * 0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.8); }
  };

  function bass808(t, m, dur, v) {
    const ctx = A.ctx, out = bus(t, 0), o = ctx.createOscillator(), g = ctx.createGain(), sh = ctx.createWaveShaper();
    const curve = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(2.2 * x); }
    sh.curve = curve;
    o.frequency.setValueAtTime(hz(m) * 1.02, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.05);
    g.gain.setValueAtTime(v * 0.5, t); g.gain.setTargetAtTime(0.0001, t + Math.min(dur, 1.4), 0.15);
    o.connect(sh); sh.connect(g); g.connect(out); o.start(t); o.stop(t + Math.min(dur, 1.4) + 0.8);
  }

  // ---------- chord playback ----------
  // notes: [{midi}], opts: {inst, mode:'block'|'strum'|'arp', strum(sec), dur, vel, when}
  function playChord(notes, o) {
    if (!A.offline) init();
    const ctx = A.ctx, t0 = (o.when != null ? o.when : ctx.currentTime + 0.03);
    const inst = INST[o.inst] || INST.piano, dur = o.dur || 2.2, vel = o.vel || 0.9;
    const ms = notes.map(n => n.midi).sort((a, b) => a - b);
    ms.forEach((m, i) => {
      let t = t0;
      if (o.mode === 'strum') t += i * (o.strum != null ? o.strum : 0.03);
      else if (o.mode === 'arp') t += i * (o.arpStep || 0.18);
      else t += i * 0.008; // block, with a breath of humanisation
      inst.fn(t, m, Math.max(0.3, dur - (t - t0)), vel * (i === 0 ? 1 : 0.85));
    });
    return t0;
  }

  // ---------- groove sequencer ----------
  const GROOVES = {
    none: { label: 'No groove', bpm: 84, sw: 0, p: {} },
    lofi: { label: 'Lo-fi', bpm: 78, sw: 0.58, p: { k: 'x......x..x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' } },
    trap: { label: 'Trap', bpm: 140, sw: 0, half: true, bass: true, p: { k: 'x.....x...x.....', c: '........x.......', h: 'x.x.x.x.x.xxx.x.' } },
    rnb: { label: 'R&B', bpm: 72, sw: 0.55, bass: true, p: { k: 'x..x......x.....', c: '....x.......x...', h: 'x.x.x.x.x.x.xxx.' } },
    jazz: { label: 'Jazz brushes', bpm: 120, sw: 0.66, p: { r: 'x...x.x.x...x.x.', b: '....x.......x...', k: 'x...............' } },
    slowjazz: { label: 'Slow jazz', bpm: 62, sw: 0.64, p: { b: 'x...x...x...x...', r: 'x.....x.x.....x.' } },
    cinematic: { label: 'Cinematic', bpm: 88, sw: 0, p: { t: 'x.......x..x....', k: 'x...............' } },
    fusion: { label: 'Fusion', bpm: 112, sw: 0.52, bass: true, p: { k: 'x..x..x...x.x...', s: '....x.......x..x', h: 'xxxxxxxxxxxxxxxx' } },
    house: { label: 'House', bpm: 122, sw: 0, bass: true, p: { k: 'x...x...x...x...', c: '....x.......x...', h: '..x...x...x...x.' } },
    game: { label: 'Game', bpm: 150, sw: 0, p: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.' } }
  };

  const seq = { on: false, timer: null };
  // chords: [{notes:[{midi}], beats}], o: {groove, inst, mode, strum, bpm, onChord(i), onStep}
  function startLoop(chords, o) {
    init(); stopLoop();
    const ctx = A.ctx, gr = GROOVES[o.groove] || GROOVES.none;
    const bpm = o.bpm || gr.bpm;
    const spb = 60 / bpm, step = spb / 4;
    let total = 0; const starts = chords.map(c => { const s = total; total += (c.beats || 4) * 4; return s; });
    let i = 0, next = ctx.currentTime + 0.08;
    seq.on = true; seq.o = o; seq.chords = chords;
    function tick() {
      while (next < ctx.currentTime + 0.12) {
        const s = i % total;
        const ci = starts.findIndex((st, k) => s >= st && s < st + (chords[k].beats || 4) * 4);
        let t = next;
        if (gr.sw && (s % 2 === 1)) t += step * (gr.sw - 0.5) * 2;
        // drums
        const ds = gr.half ? s % 16 : s % 16;
        Object.keys(gr.p).forEach(k => { if (gr.p[k][ds] === 'x') DRUM[k](t, k === 'h' ? 0.7 + Math.random() * 0.3 : 0.9); });
        if (s === starts[ci]) {
          const c = chords[ci], dur = (c.beats || 4) * spb;
          playChord(c.notes, { inst: o.inst, mode: o.mode, strum: o.strum, dur: dur * 0.98, when: t, arpStep: spb / 2 });
          if (gr.bass) { const lo = Math.min(...c.notes.map(n => n.midi)); let b = lo; while (b > 40) b -= 12; bass808(t, b, dur * 0.9, 0.9); }
          const delay = Math.max(0, (t - ctx.currentTime) * 1000);
          setTimeout(() => { if (seq.on && o.onChord) o.onChord(ci); }, delay);
        }
        i++; next += step;
      }
    }
    tick();
    seq.timer = setInterval(tick, 25);
  }
  function stopLoop() { seq.on = false; if (seq.timer) clearInterval(seq.timer); seq.timer = null; }

  // Change the chords under a running loop without losing the beat
  function swapLoop(chords) { if (seq.on && seq.chords.length === chords.length) seq.chords.forEach((c, i) => { c.notes = chords[i].notes; c.name = chords[i].name; }); }

  window.Audio2 = { swapLoop, init, playChord, startLoop, stopLoop, INST, GROOVES, level, selfTest, isLooping: () => seq.on };
})();
