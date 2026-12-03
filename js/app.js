/* Chordial app: renders a deck into horizontal topics with vertical depth layers. */
{
  const D = window.DECK, T = window.Theory, $ = s => document.querySelector(s);
  const esc = window.Draw.esc;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('chordial.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('chordial.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const today = new Date();
  const dayStr = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  let h = 0; for (const c of dayStr + D.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const S = {
    keyMode: store.get('keyMode', 'daily'), inst: store.get('inst', 'piano'), mode: store.get('mode', 'strum'),
    strum: store.get('strum', 0.025), groove: store.get('groove', 'lofi'), bpm: store.get('bpm', 0), topic: 0, prog: null
  };
  const K = () => T.KEYS[S.keyMode === 'daily' ? h % 12 : S.keyMode];
  const F = s => T.fmt(K(), s);
  const chord = id => { const sp = typeof id === 'string' ? D.chords[id] : id; return { name: F(sp.n), notes: T.voice(K(), sp) }; };
  const tierName = { surface: 'Surface', deep: 'Deep', abyss: 'Abyss', map: 'Connections', feed: 'Inspiration' };

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
  function unlockAudio() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} Audio2.init(); }

  // play a list of chords in sequence; returns total time
  function playSeq(chords, onEach) {
    unlockAudio(); Audio2.stopLoop(); markLoop(null);
    const gap = S.mode === 'arp' ? 1.9 : 1.5;
    chords.forEach((c, i) => {
      Audio2.playChord(c.notes, { inst: S.inst, mode: S.mode, strum: S.strum, dur: gap + 0.4, when: Audio2.init().currentTime + 0.05 + i * gap });
      if (onEach) setTimeout(() => onEach(i), i * gap * 1000 + 50);
    });
    return chords.length * gap;
  }

  /* ---------- rendering ---------- */
  function rows(r) {
    return `<div class="kv">${r.map(x => x.length === 3
      ? `<div class="r three"><div class="k">${F(x[0])}</div><div class="v">${F(x[1])}</div><div class="x">${F(x[2])}</div></div>`
      : `<div class="r"><div class="k">${F(x[0])}</div><div class="x" style="grid-column:2;color:var(--ink)">${F(x[1])}</div></div>`).join('')}</div>`;
  }
  function boxes(L) {
    let s = '';
    if (L.why) s += `<div class="box why"><b class="l">Why it matters</b>${F(L.why)}</div>`;
    if (L.apply) s += `<div class="box apply"><b class="l">How to apply it</b>${F(L.apply)}</div>`;
    if (L.watch) s += `<div class="box watch"><b class="l">Watch out</b>${F(L.watch)}</div>`;
    if (L.v) s += `<div class="box vault"><b class="l">Vault echo</b>${F(L.v)}</div>`;
    return s;
  }
  function exButtons(list, grp) {
    return `<div class="ex">${list.map((e, i) => `<button class="play" type="button" data-ex="${grp}:${i}">${F(e.l)}</button>`).join('')}</div>`;
  }
  const EX = {}; // registry of example sequences by group id
  let exCount = 0;
  function regEx(list) { const g = 'g' + (exCount++); EX[g] = list; return g; }

  function layerHTML(tp, L, li, n) {
    const dots = Array.from({ length: n }, (_, i) => `<span class="${i === li ? 'on' : ''}"></span>`).join('');
    let s = `<div class="tier"><span class="d">${dots}</span>${tierName[L.tier] || ''}</div>`;
    if (L.widget === 'hero') return heroHTML(dots);
    if (L.h) s += `<h2>${F(L.h)}</h2>`;
    if (L.lede) s += `<p class="lede">${F(L.lede)}</p>`;
    if (L.widget === 'gravity') s += gravityHTML();
    if (L.rows) s += rows(L.rows);
    (L.body || []).forEach(p => { s += `<p>${F(p)}</p>`; });
    if (L.ex) {
      const g = regEx(L.ex);
      s += exButtons(L.ex, g);
      L.ex.forEach((e, i) => { if (e.note) s += `<p class="exnote" data-note="${g}:${i}" hidden>${F(e.note)}</p>`; });
      s += `<div class="fig vl" data-fig="${g}"><svg></svg></div>`;
    }
    if (L.principles) L.principles.forEach(P => {
      const g = regEx(P.ex || []);
      s += `<div class="pr"><h3>${F(P.t)}</h3><p>${F(P.b)}</p>${exButtons(P.ex || [], g)}<div class="fig vl" data-fig="${g}" hidden><svg></svg></div>${P.v ? `<div class="box vault"><b class="l">Vault echo</b>${esc(P.v)}</div>` : ''}</div>`;
    });
    if (L.mood) s += `<div class="mood"><span style="left:8px;top:6px">tense</span><span style="left:8px;bottom:6px">relaxed</span><span style="right:8px;bottom:6px">bright</span><span style="left:50%;bottom:6px;transform:translateX(-50%)">dark ← → bright</span><div class="dot" style="left:${L.mood.bright * 100}%;top:${(1 - L.mood.tense) * 100}%"></div></div>`;
    if (L.widget === 'atlas') s += atlasHTML();
    if (L.widget === 'tryit') s += tryHTML();
    if (L.widget === 'quiz') s += quizHTML();
    if (L.links) s += L.links.map(k => `<a class="out" href="${esc(k.u)}" target="_blank" rel="noopener">${esc(k.l)} ↗</a>`).join(' ');
    s += boxes(L);
    if (L.map) s += mapHTML(L.map);
    return s;
  }

  function heroHTML(dots) {
    const c = chord(D.hero);
    return `<div class="glow"></div><div class="tier"><span class="d">${dots}</span>Day ${D.day} · in ${esc(K().n)}</div>
      <h1>${esc(c.name)}</h1>
      <div class="sub">${esc(D.full)} · <span class="formula">${esc(D.formula)}</span> · ${c.notes.slice(1).map(n => esc(n.name)).join(' – ')}</div>
      <div class="fig roll" id="heroRoll"><svg></svg></div>
      <div class="fig stf" id="heroStaff"><svg></svg></div>
      <div class="modes" role="group" aria-label="Playback">${['block', 'strum', 'arp'].map(m => `<button class="chip ${S.mode === m ? 'on' : ''}" type="button" data-mode="${m}">${{ block: 'Block', strum: 'Soft strum', arp: 'Arpeggio' }[m]}</button>`).join('')}</div>
      <div class="hint">Tap anywhere on this card to play · scroll down to go deeper · swipe sideways for the next topic</div>`;
  }

  const BASE = ['1@0', '4', '5'];
  function gravityHTML() {
    const voices = ['{4}', '{5}', '{1}'];
    const roles = { '{4}': 'The suspension: leans down', '{5}': 'The frame: usually holds', '{1}': 'The bass: the floor' };
    return `<div class="grav">${voices.map(v => `<div class="gv"><h3>${F(v)} <small style="color:var(--muted);font-weight:600">${roles[v]}</small></h3><div class="mv">${D.atlas.map((a, i) => a.v === v ? `<button class="chip" type="button" data-atlas="${i}">${esc(a.mv)} → ${F(a.n)}${a.star ? ' ★' : ''}</button>` : '').join('')}</div></div>`).join('')}</div>
      <div class="fig vl" data-atlasfig><svg></svg></div><p class="exnote" data-atlasfx></p>
      <div class="legend"><span><i></i>moving voice</span><span><i class="d"></i>held voice (anchor)</span></div>`;
  }
  function atlasHTML() {
    return `<div class="atl">${D.atlas.map((a, i) => `<button class="at ${a.star ? 'star' : ''}" type="button" data-atlas="${i}"><span class="m">${F(a.v)} ${esc(a.mv)}</span><span class="n">${F(a.n)}</span><span class="f">${F(a.fx)}</span></button>`).join('')}</div>
      <div class="fig vl" data-atlasfig><svg></svg></div><p class="exnote" data-atlasfx></p>`;
  }
  function tryHTML() {
    return `<div class="modes">${D.tryit.options.map((o, i) => `<button class="chip" type="button" data-try="${i}">Bar 3 = ${F(o.l)}</button>`).join('')}<button class="chip" type="button" data-try="stop">Stop</button></div>
      <div class="fig vl" data-tryfig><svg></svg></div><p class="exnote" data-tryfx>Pick a chord for bar 3.</p>`;
  }
  function quizHTML() {
    return D.quiz.map((q, i) => `<div class="q" data-q="${i}"><p>${i + 1}. ${F(q.q)}</p>${q.audio ? `<div class="ex">${q.audio.map((a, k) => `<button class="play" type="button" data-qa="${i}:${k}">Play ${'AB'[k]}</button>`).join('')}</div>` : ''}<div class="opts">${q.o.map((o, k) => `<button class="chip" type="button" data-qo="${i}:${k}">${F(o)}</button>`).join('')}</div></div>`).join('') + `<div class="result" id="quizResult"></div>`;
  }
  function mapHTML(ids) {
    const nodes = ids.map(id => id.startsWith('v:') ? { id, label: id.slice(2), kind: 'vault' } : { id, label: D.nodes[id] || id, kind: 'chord' });
    const key = 'm' + (exCount++);
    EX[key] = nodes;
    return `<div class="fig mapf" data-map="${key}"><svg></svg></div>
      <div class="legend"><span><i></i>chord in Chordial (tap to hear)</span><span><i class="d"></i>idea in your Music Vault</span></div>
      <ul class="conn">${nodes.map(n => n.kind === 'vault'
        ? `<li><b>${esc(n.label)}</b> <em>· Vault · ${F(D.vault[n.label] || 'echoes your Vault')}</em></li>`
        : `<li><b>${esc(n.label)}</b> <em>· ${F(D.rel[n.id] || '')}</em></li>`).join('')}</ul>`;
  }

  function feedHTML(L, li) {
    let s = `<div class="kind">${{ prog: 'Progression idea', song: 'Real song', prompt: 'Prompt', clip: 'Social clips' }[L.kind]}</div><h2>${F(L.h)}</h2>`;
    if (L.kind === 'prog') {
      const cs = L.seq.map(id => chord(id));
      s += `<p class="lede">${cs.map(c => esc(c.name)).join(' → ')}</p><p>${F(L.note)}</p>
        <div class="ex"><button class="play" type="button" data-feed="${li}">Loop with ${esc(Audio2.GROOVES[L.groove].label)}</button><button class="chip" type="button" data-feedstop>Stop</button>
        <button class="mid" type="button" draggable="true" data-midi="${li}">⇩ MIDI (drag on Mac)</button></div>
        <div class="fig vl" data-feedfig="${li}"><svg></svg></div>`;
    } else if (L.kind === 'song') {
      s += `<p>${F(L.note)}</p><a class="out" href="${esc(L.u)}" target="_blank" rel="noopener">Open in Spotify ↗</a><p class="exnote">Exact timestamps are added after verification.</p>`;
    } else s += `<p>${F(L.note)}</p>`;
    return s;
  }

  function render() {
    exCount = 0; for (const k in EX) delete EX[k];
    const k = K();
    $('#today').innerHTML = `<b>${esc(F(D.name))}</b>Day ${D.day} · key of ${esc(k.n)}${S.keyMode === 'daily' ? ' (today’s random key)' : ''}`;
    $('#tabs').innerHTML = D.topics.map((t, i) => `<button class="tab ${i === S.topic ? 'on' : ''}" type="button" data-tab="${i}">${esc(t.t)}</button>`).join('');
    $('#pager').innerHTML = D.topics.map((t, ti) => `<section class="topic" data-topic="${ti}" aria-label="${esc(t.t)}">${t.layers.map((L, li) => {
      if (t.feed) return `<article class="layer feedcard">${feedHTML(L, li)}</article>`;
      return `<article class="layer ${L.tier === 'abyss' ? 'abyss' : ''} ${L.widget === 'hero' ? 'hero' : ''}" ${L.widget === 'hero' ? 'id="hero"' : ''}>${layerHTML(t, L, li, t.layers.length)}</article>`;
    }).join('')}</section>`).join('');
    requestAnimationFrame(() => { drawAll(); goTopic(S.topic, false); });
    renderSheet();
  }

  function drawAll() {
    const c = chord(D.hero);
    const r = $('#heroRoll svg'), st = $('#heroStaff svg');
    if (r) Draw.pianoRoll(r, [c], { names: false });
    if (st) Draw.staff(st, [{ notes: c.notes }]);
    document.querySelectorAll('[data-map]').forEach(f => Draw.map(f.querySelector('svg'), F(D.name), EX[f.dataset.map]));
    document.querySelectorAll('[data-fig]').forEach(f => {
      const list = EX[f.dataset.fig]; if (!list || !list.length || f.hidden) return;
      Draw.pianoRoll(f.querySelector('svg'), list[0].seq.map(chord), { lines: true });
    });
    document.querySelectorAll('[data-atlasfig]').forEach(f => Draw.pianoRoll(f.querySelector('svg'), [chord({ n: D.name, d: BASE })], {}));
    document.querySelectorAll('[data-feedfig]').forEach(f => { const L = D.topics.find(t => t.feed).layers[+f.dataset.feedfig]; Draw.pianoRoll(f.querySelector('svg'), L.seq.map(chord), { lines: true }); });
    const tf = $('[data-tryfig] svg'); if (tf) Draw.pianoRoll(tf, D.tryit.loop.map(id => id ? chord(id) : { name: '?', notes: [] }), {});
  }

  /* ---------- navigation ---------- */
  function goTopic(i, smooth) {
    S.topic = i;
    const p = $('#pager');
    p.scrollTo({ left: i * p.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    document.querySelectorAll('.tab').forEach((t, k) => t.classList.toggle('on', k === i));
    const tab = document.querySelector(`.tab[data-tab="${i}"]`); if (tab) tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: smooth ? 'smooth' : 'auto' });
    updateRail();
  }
  function updateRail() {
    const sec = document.querySelector(`.topic[data-topic="${S.topic}"]`); if (!sec) return;
    const layers = [...sec.querySelectorAll('.layer')];
    let cur = 0; layers.forEach((l, i) => { if (l.offsetTop - sec.scrollTop < sec.clientHeight * 0.45) cur = i; });
    $('#rail').innerHTML = layers.length > 12 ? '' : layers.map((_, i) => `<span class="${i === cur ? 'on' : ''}"></span>`).join('');
  }
  $('#pager').addEventListener('scroll', () => {
    const p = $('#pager'), i = Math.round(p.scrollLeft / p.clientWidth);
    if (i !== S.topic) { S.topic = i; document.querySelectorAll('.tab').forEach((t, k) => t.classList.toggle('on', k === i)); const tab = document.querySelector(`.tab[data-tab="${i}"]`); if (tab) tab.scrollIntoView({ inline: 'center', block: 'nearest' }); }
    updateRail();
  }, { passive: true });
  document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('topic')) updateRail(); }, { capture: true, passive: true });
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,select')) return;
    if (e.key === 'ArrowRight') goTopic(Math.min(D.topics.length - 1, S.topic + 1), true);
    if (e.key === 'ArrowLeft') goTopic(Math.max(0, S.topic - 1), true);
  });

  /* ---------- interactions ---------- */
  function playHero() {
    const c = chord(D.hero), hero = $('#hero');
    playSeq([c]);
    hero.classList.add('sounding');
    Draw.pianoRoll($('#heroRoll svg'), [c], { names: false, active: 0 });
    setTimeout(() => { hero.classList.remove('sounding'); Draw.pianoRoll($('#heroRoll svg'), [c], { names: false }); }, 700);
  }

  function playAtlas(i, root) {
    const a = D.atlas[i];
    const seq = [chord({ n: D.name, d: BASE }), chord({ n: a.n, d: a.to })];
    playSeq(seq);
    const scope = root.closest('.layer');
    scope.querySelectorAll('[data-atlas]').forEach(b => b.classList.toggle('on', +b.dataset.atlas === i));
    Draw.pianoRoll(scope.querySelector('[data-atlasfig] svg'), seq, { lines: true });
    scope.querySelector('[data-atlasfx]').innerHTML = `<b>${F(a.v)} ${esc(a.mv)} semitone${a.mv.endsWith('1') ? '' : 's'} → ${F(a.n)}.</b> ${F(a.fx)}`;
  }

  let loopBtn = null;
  function markLoop(btn) { if (loopBtn) loopBtn.classList.remove('on'); loopBtn = btn; if (btn) btn.classList.add('on'); }
  function loop(chords, groove, btn, fig) {
    unlockAudio();
    markLoop(btn);
    Audio2.startLoop(chords, {
      groove, inst: S.inst, mode: S.mode === 'arp' ? 'arp' : S.mode, strum: S.strum, bpm: S.bpm || 0,
      onChord: ci => { if (fig) Draw.pianoRoll(fig, chords, { lines: true, active: ci }); }
    });
  }

  let quizScore = {};
  document.addEventListener('click', e => {
    const b = e.target.closest('button, .mapnode, #hero');
    if (!b) return;
    const d = b.dataset;
    if (d.tab != null) return goTopic(+d.tab, true);
    if (d.mode) { S.mode = d.mode; store.set('mode', S.mode); document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === S.mode)); e.stopPropagation(); if (b.closest('#hero')) playHero(); return; }
    if (d.ex) {
      const [g, i] = d.ex.split(':'), ex = EX[g][+i], seq = ex.seq.map(chord);
      const scope = b.closest('.pr') || b.closest('.layer');
      scope.querySelectorAll('[data-ex]').forEach(x => x.classList.toggle('on', x === b));
      const fig = scope.querySelector(`[data-fig="${g}"]`);
      if (fig) { fig.hidden = false; Draw.pianoRoll(fig.querySelector('svg'), seq, { lines: true, active: 0 }); }
      scope.querySelectorAll('[data-note]').forEach(n => { n.hidden = n.dataset.note !== d.ex; });
      playSeq(seq, k => { if (fig) Draw.pianoRoll(fig.querySelector('svg'), seq, { lines: true, active: k }); });
      return;
    }
    if (d.atlas != null) return playAtlas(+d.atlas, b);
    if (d.try != null) {
      const fig = $('[data-tryfig] svg'), fx = $('[data-tryfx]');
      if (d.try === 'stop') { Audio2.stopLoop(); markLoop(null); return; }
      const o = D.tryit.options[+d.try];
      const chords = D.tryit.loop.map(id => ({ ...chord(id || o.k), beats: 4 }));
      loop(chords, 'lofi', b, fig);
      fx.innerHTML = F(o.fx);
      return;
    }
    if (d.qa) { const [i, k] = d.qa.split(':'); playSeq(D.quiz[+i].audio[+k].map(chord)); return; }
    if (d.qo) {
      const [i, k] = d.qo.split(':').map(Number), q = D.quiz[i];
      const box = b.closest('.q'); box.querySelectorAll('[data-qo]').forEach(x => x.classList.remove('ok', 'no'));
      b.classList.add(k === q.a ? 'ok' : 'no'); if (k !== q.a) box.querySelector(`[data-qo="${i}:${q.a}"]`).classList.add('ok');
      if (quizScore[i] == null) quizScore[i] = k === q.a;
      const done = Object.keys(quizScore).length, right = Object.values(quizScore).filter(Boolean).length;
      if (done === D.quiz.length) {
        const pass = right >= 2; store.set('mastered.' + D.id, pass);
        $('#quizResult').textContent = pass ? `${right}/3: mastered. A bonus chord is unlocked for today (up to 2 extra per day).` : `${right}/3. Replay the Hear-the-difference layer, then try again tomorrow; it will come back in review.`;
      }
      return;
    }
    if (d.feed != null) { const L = D.topics.find(t => t.feed).layers[+d.feed]; const cs = L.seq.map(id => ({ ...chord(id), beats: 4 })); loop(cs, L.groove, b, b.closest('.layer').querySelector('[data-feedfig] svg')); return; }
    if (d.feedstop != null) { Audio2.stopLoop(); markLoop(null); return; }
    if (d.midi != null) { const L = D.topics.find(t => t.feed).layers[+d.midi]; exportMidi(L.seq.map(id => ({ ...chord(id), beats: 4 })), L.h); return; }
    if (b.classList.contains('mapnode')) {
      const nodes = EX[b.closest('[data-map]').dataset.map], n = nodes[+b.dataset.i];
      if (n.kind === 'vault') { toast('Vault: ' + n.label); return; }
      if (D.chords[n.id]) { const seq = [chord(D.hero), chord(n.id)]; playSeq(seq); toast(`${seq[0].name} → ${seq[1].name}`); }
      return;
    }
    if (b.id === 'hero') return playHero();
  });

  /* ---------- MIDI ---------- */
  function midiBlob(chords, name) { return Midi.build(chords, S.bpm || 90, 'Chordial ' + name); }
  function fileName(name) { return `chordial-${D.id}-${String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${K().n.replace('♭', 'b').replace('♯', 's')}.mid`; }
  function exportMidi(chords, name) {
    const url = URL.createObjectURL(midiBlob(chords, name));
    const a = document.createElement('a'); a.href = url; a.download = fileName(name);
    document.body.appendChild(a);
    try { a.click(); toast('MIDI saved. On iPhone: share it to your Mac with AirDrop.'); } catch (err) { toast('Download blocked in this preview. Works in the installed app.'); }
    a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  document.addEventListener('dragstart', e => {
    const b = e.target.closest('[data-midi], [data-dawmidi]'); if (!b) return;
    const L = b.dataset.midi != null ? D.topics.find(t => t.feed).layers[+b.dataset.midi] : null;
    const chords = L ? L.seq.map(id => ({ ...chord(id), beats: 4 })) : S.prog.seq.map(id => ({ ...chord(id), beats: 4 }));
    const url = URL.createObjectURL(midiBlob(chords, L ? L.h : S.prog.h));
    e.dataTransfer.setData('DownloadURL', `audio/midi:${fileName(L ? L.h : S.prog.h)}:${url}`);
    e.dataTransfer.setData('text/uri-list', url);
  });

  /* ---------- mini-DAW sheet ---------- */
  function dawProgs() {
    const list = [{ h: 'Today’s chord', seq: ['sus4', 'maj'], groove: S.groove }];
    D.topics.find(t => t.feed).layers.filter(L => L.kind === 'prog').forEach(L => list.push(L));
    return list;
  }
  function renderSheet() {
    const sh = $('#sheet'), progs = dawProgs();
    sh.innerHTML = `<div class="grab"></div>
      <div class="row" style="justify-content:space-between"><b>Mini-DAW</b><button class="chip" type="button" data-close>Close</button></div>
      <h3>Instrument</h3><div class="modes">${Object.entries(Audio2.INST).map(([k, v]) => `<button class="chip ${S.inst === k ? 'on' : ''}" type="button" data-inst="${k}">${v.label}</button>`).join('')}</div>
      <h3>Playback</h3><div class="modes">${['block', 'strum', 'arp'].map(m => `<button class="chip ${S.mode === m ? 'on' : ''}" type="button" data-mode="${m}">${{ block: 'Block', strum: 'Strum', arp: 'Arpeggio' }[m]}</button>`).join('')}</div>
      <div class="row"><label for="strum">Strum amount</label><input id="strum" type="range" min="0" max="0.12" step="0.005" value="${S.strum}"></div>
      <h3>Key</h3><div class="row"><select id="keysel" aria-label="Key"><option value="daily" ${S.keyMode === 'daily' ? 'selected' : ''}>Today’s random key (${T.KEYS[h % 12].n})</option>${T.KEYS.map((k, i) => `<option value="${i}" ${S.keyMode === i ? 'selected' : ''}>${k.n}</option>`).join('')}</select></div>
      <h3>Genre groove</h3><div class="modes">${Object.entries(Audio2.GROOVES).map(([k, v]) => `<button class="chip ${S.groove === k ? 'on' : ''}" type="button" data-groove="${k}">${v.label}</button>`).join('')}</div>
      <div class="row"><label for="bpm">Tempo</label><input id="bpm" type="range" min="0" max="170" step="1" value="${S.bpm}"><span id="bpmv">${S.bpm ? S.bpm + ' bpm' : 'groove default'}</span></div>
      <h3>Progressions</h3><div class="progs">${progs.map((p, i) => `<button class="pbtn" type="button" data-prog="${i}"><span>${esc(F(p.h))}</span><small>${p.seq.map(id => esc(chord(id).name)).join(' → ')}</small></button>`).join('')}</div>
      <div class="fig roll" id="dawRoll"><svg></svg></div>
      <div class="fig stf" id="dawStaff"><svg></svg></div>
      <div class="row"><button class="stop" type="button" data-dawstop>Stop</button><button class="mid" type="button" draggable="true" data-dawmidi>⇩ Export MIDI (drag on Mac)</button></div>`;
  }
  function drawDaw(ci) {
    if (!S.prog) return;
    const cs = S.prog.seq.map(chord);
    Draw.pianoRoll($('#dawRoll svg'), cs, { lines: true, active: ci });
    Draw.staff($('#dawStaff svg'), cs);
  }
  $('#dawbtn').addEventListener('click', () => { $('#sheet').classList.add('open'); if (!S.prog) { S.prog = dawProgs()[0]; } requestAnimationFrame(() => drawDaw(-1)); });
  $('#sheet').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.close != null) { $('#sheet').classList.remove('open'); return; }
    if (d.inst) { S.inst = d.inst; store.set('inst', S.inst); $('#sheet').querySelectorAll('[data-inst]').forEach(x => x.classList.toggle('on', x === b)); playSeq([chord(D.hero)]); }
    if (d.groove) { S.groove = d.groove; store.set('groove', S.groove); $('#sheet').querySelectorAll('[data-groove]').forEach(x => x.classList.toggle('on', x === b)); if (S.prog && Audio2.isLooping()) startDaw(); }
    if (d.prog != null) { S.prog = dawProgs()[+d.prog]; $('#sheet').querySelectorAll('[data-prog]').forEach(x => x.classList.toggle('on', x === b)); startDaw(); }
    if (d.dawstop != null) { Audio2.stopLoop(); markLoop(null); }
    if (d.dawmidi != null && S.prog) exportMidi(S.prog.seq.map(id => ({ ...chord(id), beats: 4 })), S.prog.h);
  });
  function startDaw() {
    const cs = S.prog.seq.map(id => ({ ...chord(id), beats: 4 }));
    drawDaw(0);
    unlockAudio(); markLoop(null);
    Audio2.startLoop(cs, { groove: S.groove, inst: S.inst, mode: S.mode, strum: S.strum, bpm: S.bpm || 0, onChord: ci => drawDaw(ci) });
  }
  $('#sheet').addEventListener('input', e => {
    if (e.target.id === 'strum') { S.strum = +e.target.value; store.set('strum', S.strum); }
    if (e.target.id === 'bpm') { S.bpm = +e.target.value; store.set('bpm', S.bpm); $('#bpmv').textContent = S.bpm ? S.bpm + ' bpm' : 'groove default'; }
  });
  $('#sheet').addEventListener('change', e => {
    if (e.target.id === 'keysel') { const v = e.target.value; S.keyMode = v === 'daily' ? 'daily' : +v; store.set('keyMode', S.keyMode); Audio2.stopLoop(); render(); $('#sheet').classList.add('open'); requestAnimationFrame(() => drawDaw(-1)); }
  });

  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { drawAll(); goTopic(S.topic, false); }, 150); });
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('claude.ai') && !location.hostname.includes('claudeusercontent')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
