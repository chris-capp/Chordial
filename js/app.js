/* Chordial app: a deck renders as topics (swipe sideways) made of screens (scroll down).
   Screens get darker with depth: surface → deeper → abyss, then the connection map. */
{
  const T = window.Theory, $ = s => document.querySelector(s);
  const esc = window.Draw.esc;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('chordial.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('chordial.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  /* ---------- days ---------- */
  const DECKS = (window.DECKS || []).slice().sort((a, b) => a.day - b.day);
  const START = new Date(2026, 11, 2); // Day 1 = 2 Dec 2026, local time
  const now = new Date();
  const midnight = x => new Date(x.getFullYear(), x.getMonth(), x.getDate());
  const RESUME = 24; // Day 15 lands on 26 Dec 2026 (24 days after Day 1), then one a day
  const since = Math.round((midnight(now) - START) / 864e5);
  const dayNum = since < RESUME ? Math.min(14, since + 1) : since - RESUME + 15;
  const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const dateOf = day => new Date(START.getFullYear(), START.getMonth(), START.getDate() + (day < 15 ? day - 1 : RESUME + day - 15));
  const fmtDate = d => d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  const early = () => store.get('early', []);
  const isOpen = d => d.day <= dayNum || early().includes(d.id);
  const saved = store.get('deckOn', '') === todayKey ? store.get('deck', null) : null; // each morning opens on the new day
  let D = DECKS.find(d => d.id === saved && isOpen(d)) || [...DECKS].reverse().find(d => d.day <= dayNum) || DECKS[0];
  D = Lesson.compile(D);
  const nextDeck = () => DECKS.find(d => d.day > D.day);
  let h = 0;
  function seed() { h = 0; for (const c of todayKey + D.id) h = (h * 31 + c.charCodeAt(0)) >>> 0; }
  seed();
  const S = {
    keyMode: store.get('keyMode', 'daily'), inst: store.get('inst', 'piano'), mode: store.get('mode', 'strum'),
    strum: store.get('strum', 0.025), groove: store.get('groove', 'lofi'), bpm: store.get('bpm', 0),
    view: store.get('view', 'roll'), names: store.get('naming', 'numerals'), topic: 0, prog: null
  };
  const K = () => T.KEYS[D.build ? Build.state.key : S.keyMode === 'daily' ? h % 12 : S.keyMode];
  // Text: F = prose with note/chord chips and tappable terms; FP = plain text; FL = button label
  const TERM = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
  // First use of a glossary word in each topic becomes a tappable term (only while rendering).
  let linkSet = null;
  const LINKS = Object.entries(window.GLOSSARY || {}).flatMap(([t, g]) => (g.match || []).map(m => [t, m])).sort((a, b) => b[1].length - a[1].length);
  function autolink(s) {
    if (!linkSet || !s) return s;
    for (const [t, m] of LINKS) {
      if (linkSet.has(t)) continue;
      const re = new RegExp(`(?<![\\w{\\[|'’])(${m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\w}\\]])`, 'i');
      if (re.test(s)) { s = s.replace(re, `[[${t}|$1]]`); linkSet.add(t); }
    }
    return s;
  }
  const F = (s, ctx) => T.fmt(K(), autolink(s), { names: S.names, ctx, out: 'html' }).replace(TERM, (m, t, shown) =>
    window.GLOSSARY && GLOSSARY[t] ? `<button type="button" class="word" data-term="${t}">${shown || t}</button>` : (shown || t));
  // Chips but no tappable terms: for text that sits inside a button
  const FB = (s, ctx) => T.fmt(K(), String(s || '').replace(TERM, (m, t, shown) => shown || t), { names: S.names, ctx, out: 'html' });
  const FP = (s, ctx) => T.fmt(K(), String(s || '').replace(TERM, (m, t, shown) => shown || t), { names: S.names, ctx });
  const FL = s => {
    const main = esc(FP(s, 'chord'));
    if (S.names === 'numerals') { const r = Lesson.relative(s); return r ? `${main}<small class="rn rel">${r}</small>` : main; }
    if (S.names !== 'both' || !/\{/.test(s)) return main;
    return `${main}<small class="rn">${esc(T.fmt(K(), s, { names: 'numerals', ctx: 'chord' }))}</small>`;
  };
  const chord = id => { const sp = typeof id === 'string' ? D.chords[id] : id; return { name: FP(sp.n, 'chord'), rn: S.names === 'numerals' ? Lesson.inOrder((sp.r || []).filter(Boolean)) : S.names === 'both' && /\{/.test(sp.n) ? T.fmt(K(), sp.n, { names: 'numerals', ctx: 'chord' }) : '', beats: sp.t || 4, notes: T.voice(K(), sp) }; };
  const TIER = { surface: 'Surface', deep: 'Deeper', abyss: 'Abyss', map: 'Connections' };
  const feedScreens = () => D.v2 ? D.progs : D.topics.find(t => t.feed).layers[0].screens;
  const headOf = s => ({ hero: '', practice: 'In practice', quote: 'The feeling', map: 'What it connects to', tomorrow: 'Tomorrow' }[s.k] ?? FP(s.h || ''));

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
  function unlockAudio() { return Audio2.init(); }

  // Chords are started one at a time, so a new tap replaces whatever was still queued
  let playing = 0;
  function playSeq(chords, onEach, o) {
    unlockAudio(); Audio2.stopLoop(); markLoop(null);
    const id = ++playing, gap = (o && o.gap) || (S.mode === 'arp' ? 1.9 : 1.5), step = i => {
      if (id !== playing) return; const c = chords[i];
      Audio2.playChord(c.notes, { inst: S.inst, mode: S.mode, strum: S.strum, dur: gap + 0.4 });
      if (D.v2 && !(o && o.blind)) Stage.show(c, { hit: true });
      if (onEach) onEach(i);
      if (i + 1 < chords.length) setTimeout(() => step(i + 1), gap * 1000);
    };
    step(0);
  }

  /* ---------- screens ---------- */
  function meter(seq, t) {
    const names = seq.map(id => chord(id).name);
    return `<div class="meter"><div class="bar">${t.map((v, i) => `<span class="dot ${i === t.length - 1 ? 'last' : ''}" style="left:${(1 - v) * 92 + 4}%"><b>${esc(names[i] || '')}</b></span>`).join('')}</div><div class="lab"><span>Tense</span><span>Settled</span></div></div>`;
  }
  const REG = {}; let rc = 0, mapsSeen = 0;
  const reg = v => { const id = 'r' + (rc++); REG[id] = v; return id; };
  const plays = (list, id) => `<div class="plays">${list.map((e, i) => `<button class="play" type="button" data-ex="${id}:${i}">${FL(e.l)}</button>`).join('')}</div>`;

  Object.assign(window.LessonUI, { F, FB, FP, FL, esc, D: () => D, K, S, T });
  const SCREEN = {
    ...window.Views,
    hero() {
      const big = T.fmt(K(), D.name, { names: S.names === 'numerals' ? 'numerals' : 'letters', ctx: 'chord' });
      const rn = S.names === 'both' ? `<span class="rn">${T.fmt(K(), D.name, { names: 'numerals', ctx: 'chord' })} in ${esc(K().n)}</span>` : '';
      return `<div class="chordname">${esc(big)}</div>${rn}
        <p class="chordsub">${esc(D.full)}. ${D.formula.split(' ').map(t => F('{' + t + '}')).join(', ')}.</p>
        <div class="fig" id="heroRoll"><svg></svg></div>
        <div class="seg" role="group" aria-label="Playback">${['block', 'strum', 'arp'].map(m => `<button type="button" class="${S.mode === m ? 'on' : ''}" data-mode="${m}">${{ block: 'Block', strum: 'Strum', arp: 'Arpeggio' }[m]}</button>`).join('')}</div>
        <div class="taphint">Tap anywhere to play</div>`;
    },
    text: s => `<h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p>${s.link ? `<a class="out" href="${esc(s.link.u)}" target="_blank" rel="noopener">${esc(s.link.l)}</a>` : ''}`,
    list: s => `<h2>${esc(FP(s.h))}</h2><dl>${s.items.map(([a, b]) => `<div><dt>${F(a)}</dt><dd>${F(b)}</dd></div>`).join('')}</dl>`,
    quote: s => `<p class="quote">${F(s.p)}</p><div class="words">${F(s.words)}</div>`,
    practice: s => `<div class="practice"><div><b>Why it matters</b><p>${F(s.why)}</p></div><div><b>How to use it</b><p>${F(s.apply)}</p></div><div><b>Watch out</b><p>${F(s.watch)}</p></div></div>`,
    move(s) {
      const id = s.ex ? reg(s.ex) : null;
      return `<h2>${esc(FP(s.h))}</h2>${id ? plays(s.ex, id) : ''}${id ? `<svg class="kbd" data-kbmove="${id}"></svg>` : ''}
        <div class="trio"><div><span class="ic down"></span><p><em>What happens</em>${F(s.what)}</p></div><div><span class="ic mean"></span><p><em>What it means</em>${F(s.means)}</p></div><div><span class="ic feel"></span><p><em>How it feels</em>${F(s.feels)}</p></div></div>
        ${s.t && id ? meter(s.ex[0].seq, s.t) : ''}`;
    },
    build(s) {
      return `<h2>${esc(FP(s.h))}</h2><div class="steps">${s.steps.map((st, i) => `<div class="step"><span class="k">${i + 1}</span><div><p>${F(st.p)}</p><svg class="kbd" data-kbstep='${JSON.stringify(st.from ? { from: st.from, to: st.to } : { to: st.to })}'></svg></div></div>`).join('')}</div>${s.p ? `<p>${F(s.p)}</p>` : ''}`;
    },
    listen(s) {
      const id = reg(s.ex);
      return `<h2>${esc(FP(s.h))}</h2>${s.p ? `<p>${F(s.p)}</p>` : ''}${plays(s.ex, id)}<div class="fig" data-fig="${id}"><svg></svg></div><p class="note" data-note="${id}"></p>`;
    },
    principle(s) {
      const id = reg(s.ex);
      return `<h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p>${plays(s.ex, id)}<div class="fig sm" data-fig="${id}"><svg></svg></div>${s.vault ? `<div class="vault">From your Vault: ${esc(s.vault)}</div>` : ''}`;
    },
    voice(s) {
      return `<h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p><div class="moves">${D.atlas.map((a, i) => a.v !== s.voice ? '' :
        `<button class="mv" type="button" data-atlas="${i}"><span class="d">${esc(a.mv)}</span><span class="nm ${a.star ? 'star' : ''}">${FL(a.n)}</span><span class="f">${FB(a.fx)}</span></button>`).join('')}</div>
`;
    },
    mood: s => `<h2>${esc(FP(s.h))}</h2><div class="mood"><span style="left:50%;top:6px;transform:translateX(-50%)">Tense</span><span style="left:50%;bottom:6px;transform:translateX(-50%)">Relaxed</span><span style="left:8px;top:50%;transform:translateY(-50%)">Dark</span><span style="right:8px;top:50%;transform:translateY(-50%)">Bright</span><div class="dot" style="left:${s.bright * 100}%;top:${(1 - s.tense) * 100}%"></div></div>`,
    tryit: s => `<h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p><div class="opts">${D.tryit.options.map((o, i) => `<button class="opt" type="button" data-try="${i}">${FL(o.l)}</button>`).join('')}<button class="opt" type="button" data-try="stop">Stop</button></div>
      <div class="fig" data-tryfig><svg></svg></div><p class="note" data-tryfx></p>`,
    quiz: s => `<h2>${esc(FP(s.h))}</h2><p class="small">${F(s.p)}</p>${D.quiz.map((q, i) => `<div class="q"><p class="qt">${F(q.q)}</p>${q.audio ? `<div class="plays">${q.audio.map((a, k) => `<button class="play" type="button" data-qa="${i}:${k}">Clip ${'AB'[k]}</button>`).join('')}</div>` : ''}<div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-qo="${i}:${k}">${FB(o)}</button>`).join('')}</div></div>`).join('')}<div class="result" id="quizResult"></div>`,
    map(s) {
      const nodes = s.ids.map(id => id.startsWith('v:') ? { id, label: id.slice(2), kind: 'vault', short: id.slice(2).split(/[:(]/)[0].replace(' and ', ' & ').trim() } : { id, label: D.nodes[id] || id, kind: 'chord' });
      const id = reg(nodes);
      return `<h2>What it connects to</h2><div class="fig mapfig" data-map="${id}"><svg></svg></div><p class="relation" data-rel="${id}">${mapsSeen++ ? 'Tap a chord to hear the move.' : 'Tap a chord to hear the move. Dashed ones are ideas from your Vault.'}</p>`;
    },
    prog(s, i) {
      return `<div class="kind">Progression</div><h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p>
        <div class="plays"><button class="play" type="button" data-feed="${i}">Loop with ${esc(Audio2.GROOVES[s.groove].label.toLowerCase())}</button><button class="opt" type="button" data-feedstop>Stop</button></div>
        <div class="fig" data-feedfig="${i}"><svg></svg></div>
        <button class="mid" type="button" draggable="true" data-midi="${i}">Export MIDI</button>`;
    },
    song: s => `<div class="kind">Song</div><h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p><a class="out" href="${esc(s.u)}" target="_blank" rel="noopener">Open in Spotify</a>`,
    prompt: s => `<div class="kind">Prompt</div><h2>${esc(FP(s.h))}</h2><p>${F(s.p)}</p>`,
    tomorrow() {
      const n = nextDeck();
      if (!n) return `<h2>You’re up to date</h2><p>That’s the newest day so far. More are on the way.</p>`;
      const open = isOpen(n);
      return `<div class="kind">Day ${n.day}</div><h2>Tomorrow: ${esc(FP(n.name, 'chord'))}</h2><p>${F(n.teaser || '')}</p>
        ${open ? `<button class="opt on" type="button" data-open="${n.id}">Open Day ${n.day} now</button>`
               : `<p class="small">Opens ${esc(fmtDate(dateOf(n.day)))}. ${D.v2 ? 'Pass the check above' : 'Pass today’s check in Use it'} to open it early.</p>`}`;
    }
  };

  function render() {
    rc = 0; for (const k in REG) delete REG[k];
    $('#today').textContent = D.build ? `In ${K().n}` : `Day ${D.day}, in ${K().n}`;
    $('#buildbtn').textContent = D.build ? 'Lesson' : 'Build'; $('#buildbtn').classList.toggle('on', !!D.build);
    renderDays();
    $('#tabs').innerHTML = D.topics.map((t, i) => `<button class="tab ${i === S.topic ? 'on' : ''}" type="button" data-tab="${i}">${esc(t.t)}</button>`).join('');
    mapsSeen = 0;
    $('#pager').innerHTML = D.topics.map((t, ti) => {
      linkSet = new Set();
      const list = t.layers.flatMap(L => L.screens.map((s, si) => ({ s, si, tier: L.tier })));
      if (t.feed) list.push({ s: { k: 'tomorrow' }, si: list.length, tier: 'feed' });
      return `<section class="topic" data-topic="${ti}" aria-label="${esc(t.t)}">${list.map((x, i) => {
        const { s, si, tier } = x, nx = list[i + 1], nt = D.topics[ti + 1];
        const cls = ['scr', tier, s.k === 'hero' ? 'hero' : '', !nx && nt ? 'end' : ''].join(' ');
        const label = !D.v2 && !t.feed && (i === 0 || list[i - 1].tier !== tier) && s.k !== 'hero' ? `<div class="tier">${TIER[tier]}</div>` : '';
        let next = '';
        if (nx) next = `<button class="next" type="button" data-goto="${ti}:${i + 1}"><span>${nx.tier !== tier && TIER[nx.tier] ? TIER[nx.tier] : 'Next'}</span>${esc(headOf(nx.s))}</button>`;
        else if (nt) next = `<button class="next nexttopic" type="button" data-tabnext="${ti + 1}"><span>Next topic</span>${esc(nt.t)}<small>${FB(nt.bridge || '')}</small></button>`;
        return `<article class="${cls}${D.v2 ? ' l' : ''}" ${s.k === 'hero' ? 'id="hero"' : ''}><div class="in">${label}${SCREEN[s.k](s, si)}</div>${next}</article>`;
      }).join('')}</section>`;
    }).join('');
    linkSet = null;
    document.body.classList.toggle('v2', !!D.v2);
    requestAnimationFrame(() => { if (D.v2) { Stage.setup(Object.entries(D.chords).filter(([k]) => k !== 'old').map(([, c]) => chord(c))); Stage.show(chord(D.hero)); } drawAll(); goTopic(S.topic, false); });
    renderSheet();
  }

  function drawAll() {
    const c = chord(D.hero);
    const hr = $('#heroRoll svg'); if (hr) Draw.pianoRoll(hr, [c], { names: false });
    document.querySelectorAll('[data-map]').forEach(f => Draw.map(f.querySelector('svg'), T.fmt(K(), D.name, { names: S.names === 'letters' ? 'letters' : 'numerals', ctx: 'chord' }), REG[f.dataset.map].map(n => ({ ...n, label: n.short || n.label }))));
    document.querySelectorAll('[data-fig]').forEach(f => Draw.pianoRoll(f.querySelector('svg'), REG[f.dataset.fig][0].seq.map(chord), { lines: true }));
    document.querySelectorAll('[data-feedfig]').forEach(f => Draw.pianoRoll(f.querySelector('svg'), feedScreens()[+f.dataset.feedfig].seq.map(chord), { lines: true }));
    document.querySelectorAll('[data-kbmove]').forEach(svg => drawMove(svg, REG[svg.dataset.kbmove][0].seq.map(chord), -1));
    document.querySelectorAll('[data-kbstep]').forEach(svg => { const o = JSON.parse(svg.dataset.kbstep); drawMove(svg, o.from ? [chord({ n: '', d: o.from }), chord({ n: '', d: o.to })] : [chord({ n: '', d: o.to })], -1); });
    const tf = $('[data-tryfig] svg'); if (tf) Draw.pianoRoll(tf, D.tryit.loop.map(id => id ? chord(id) : { name: '?', notes: [] }), {});
  }

  // Keyboard for a move: the notes of chord k (default: the last), ghosts and arrows for the voices that moved into it.
  // The bass is left off when it only doubles a note above, to keep the picture readable.
  function upper(c) { const n = c.notes; return n.length > 2 && n[1].midi - n[0].midi >= 12 && n.slice(1).some(x => (x.midi - n[0].midi) % 12 === 0) ? n.slice(1) : n; }
  function drawMove(svg, seq, k) {
    if (k < 0) k = seq.length - 1;
    const b = upper(seq[k]), a = k > 0 ? upper(seq[k - 1]) : null;
    const ghost = [], arrows = [];
    if (a) a.forEach(n => { if (!b.some(x => x.midi === n.midi)) { ghost.push(n); const t = b.filter(x => !a.some(y => y.midi === x.midi)).sort((p, q) => Math.abs(p.midi - n.midi) - Math.abs(q.midi - n.midi))[0]; if (t && Math.abs(t.midi - n.midi) <= 4) arrows.push([n.midi, t.midi]); } });
    Draw.keys(svg, { lit: b, ghost, arrows });
  }

  /* ---------- navigation ---------- */
  let navLock = 0;
  function goTopic(i, smooth) {
    S.topic = i; navLock = smooth ? Date.now() + 900 : 0;
    const p = $('#pager');
    p.scrollTo({ left: i * p.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    syncTabs(); updateRail();
  }
  function syncTabs() {
    document.querySelectorAll('.tab').forEach((t, k) => t.classList.toggle('on', k === S.topic));
    const tab = document.querySelector(`.tab[data-tab="${S.topic}"]`), bar = $('#tabs');
    if (tab) bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }
  function updateRail() {
    const sec = document.querySelector(`.topic[data-topic="${S.topic}"]`); if (!sec) return;
    const scr = [...sec.querySelectorAll('.scr')];
    let cur = 0; scr.forEach((l, i) => { if (l.offsetTop - sec.scrollTop < sec.clientHeight * 0.5) cur = i; });
    $('#rail').innerHTML = D.v2 || scr.length > 16 ? '' : scr.map((_, i) => `<span class="${i === cur ? 'on' : ''}"></span>`).join('');
  }
  $('#pager').addEventListener('scroll', () => {
    const p = $('#pager'), i = Math.round(p.scrollLeft / p.clientWidth);
    if (navLock && (Date.now() < navLock && i !== S.topic)) return;
    navLock = 0;
    if (i !== S.topic) { S.topic = i; syncTabs(); }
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
    const c = chord(D.hero), hero = $('#hero'), svg = $('#heroRoll svg');
    playSeq([c]);
    hero.classList.add('sounding'); Draw.pianoRoll(svg, [c], { names: false, active: 0 });
    setTimeout(() => { hero.classList.remove('sounding'); Draw.pianoRoll(svg, [c], { names: false }); }, 650);
  }
  let loopBtn = null;
  function markLoop(btn) { if (loopBtn) loopBtn.classList.remove('on'); loopBtn = btn; if (btn) btn.classList.add('on'); }
  function loop(chords, groove, btn, svg, onChord) {
    const id = ++playing; unlockAudio(); markLoop(btn);
    Audio2.startLoop(chords, { groove, inst: S.inst, mode: S.mode, strum: S.strum, bpm: S.bpm || 0,
      onChord: ci => { if (id !== playing) return; if (D.v2) Stage.show(chords[ci], { hit: true }); if (svg) Draw.pianoRoll(svg, chords, { lines: true, active: ci }); if (onChord) onChord(ci); } });
  }

  /* ---------- lesson taps ---------- */
  const seqOf = path => path.split('.').reduce((o, k) => o[k], D.L).seq;
  function lessonTap(b, d) {
    const scr = b.closest('.scr');
    if (d.play) { // play a sequence; its chips light up in turn
      const chips = b.querySelectorAll('.cn'), seq = seqOf(d.play).map(chord);
      playSeq(seq, i => chips.forEach((c, k) => c.classList.toggle('on', k === i))); return true;
    }
    if (d.view != null) {
      const v = D.L.views[+d.view], low = D.L.views[+d.view].at, X = chord('X');
      playSeq(v.seq.map(chord), i => Stage.show(i === 2 ? X : chord(v.seq[i]), { hit: true, split: i === 0 ? 99 : i === 1 ? 0 : low })); return true;
    }
    if (d.note != null) { // take a note out and listen to what it was doing
      b.classList.toggle('off'); const off = [...scr.querySelectorAll('.nrow.off')].map(x => x.dataset.deg), X = chord('X'), notes = X.notes.filter(n => !off.includes(n.deg));
      if (!notes.length) { b.classList.remove('off'); toast('Leave at least one note.'); return true; }
      playSeq([{ name: X.name + (off.length ? ', edited' : ''), notes }]); return true;
    }
    if (d.scale != null) {
      unlockAudio(); Audio2.stopLoop(); markLoop(null); const id = ++playing, R = T.rootMidi(K()), r = T.spell(K(), D.L.root).pc, run = [];
      const pcs = D.L.scale.pcs.map(x => (x + T.keyPc(K())) % 12); let m = R; while (m % 12 !== r) m++; const m0 = m; for (; m <= m0 + 12; m++) if (pcs.includes(m % 12)) run.push(m);
      const X = chord('X'); Audio2.playChord(X.notes, { inst: S.inst, mode: 'block', dur: run.length * 0.24 + 1, vel: 0.45 }); Stage.show(X, { hit: true }); Stage.scale(pcs);
      run.forEach((n, i) => setTimeout(() => { if (id !== playing) return; Audio2.playChord([{ midi: n }], { inst: S.inst, mode: 'block', dur: 0.5 }); Stage.ping(n); }, 350 + i * 240)); return true;
    }
    if (d.loop) {
      const which = d.loop === 'plain' ? D.L.dry : D.L.loop, chords = bars(which.seq), row = scr.querySelector('.chain');
      scr.querySelectorAll('[data-loop]').forEach(x => x.classList.toggle('on', x === b));
      row.querySelectorAll('.cn').forEach((c, i) => { c.innerHTML = FL(D.chords[which.seq[i]].n); });
      if (Audio2.isLooping()) Audio2.swapLoop(chords);
      else loop(chords, D.L.groove, null, null, ci => row.querySelectorAll('.cn').forEach((c, i) => c.classList.toggle('on', i === ci)));
      return true;
    }
    if (d.loopstop != null) { playing++; Audio2.stopLoop(); scr.querySelectorAll('[data-loop],.cn').forEach(x => x.classList.remove('on')); return true; }
    return false;
  }
  const bars = seq => seq.map(chord);

  let quizScore = {};
  document.getElementById('pager').addEventListener('click', e => {
    const b = e.target.closest('button, .mapnode, #hero');
    if (!b) return;
    const d = b.dataset;
    if (d.b != null) { e.preventDefault(); Build.tap(d.b); return; }
    if (d.build) { const [str, name] = d.build.split('|'); enterBuild(() => Build.fromLesson(str, D.L.src, T.KEYS.indexOf(K()), name)); return; }
    if (D.v2 && !D.build && lessonTap(b, d)) return;
    if (d.mode) { S.mode = d.mode; store.set('mode', S.mode); document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === S.mode)); if (D.v2) playSeq([chord('X')]); else playHero(); return; }
    if (d.term) {
      const host = b.closest('p, dd, li') || b.parentElement, open = host.nextElementSibling && host.nextElementSibling.dataset.def === d.term;
      b.closest('.scr').querySelectorAll('[data-def]').forEach(x => x.remove());
      b.closest('.scr').querySelectorAll('.word.on').forEach(x => x.classList.remove('on'));
      if (open) return;
      const g = GLOSSARY[d.term], box = document.createElement('div');
      box.className = 'define'; box.dataset.def = d.term;
      box.innerHTML = `<b>${esc(g.h)}</b><p>${F(g.p)}</p>${g.show ? '<svg class="kbd"></svg>' : ''}`;
      host.after(box); b.classList.add('on');
      if (g.show) drawMove(box.querySelector('svg'), g.show.map(d => chord({ n: '', d })), -1);
      if (g.show) playSeq(g.show.map(d => chord({ n: '', d })));
      return;
    }
    if (d.ex) {
      const [id, i] = d.ex.split(':'), ex = REG[id][+i], seq = ex.seq.map(chord), scr = b.closest('.scr');
      scr.querySelectorAll('[data-ex]').forEach(x => x.classList.toggle('on', x === b));
      const svg = scr.querySelector(`[data-fig="${id}"] svg`);
      const note = scr.querySelector(`[data-note="${id}"]`); if (note) note.innerHTML = ex.note ? F(ex.note) : '';
      const kb = scr.querySelector(`[data-kbmove="${id}"]`);
      playSeq(seq, k => { if (svg) Draw.pianoRoll(svg, seq, { lines: true, active: k }); if (kb) drawMove(kb, seq, k); });
      return;
    }
    if (d.atlas != null) {
      const a = D.atlas[+d.atlas], scr = b.closest('.scr');
      const seq = [chord({ n: D.name, d: D.atlasFrom }), chord({ n: a.n, d: a.to })];
      scr.querySelectorAll('[data-atlas]').forEach(x => x.classList.toggle('on', x === b));
      playSeq(seq); return;
    }
    if (d.try != null) {
      if (d.try === 'stop') { Audio2.stopLoop(); markLoop(null); return; }
      const o = D.tryit.options[+d.try];
      loop(bars(D.tryit.loop.map(id => id || o.k)), 'lofi', b, $('[data-tryfig] svg'));
      $('[data-tryfx]').innerHTML = F(o.fx); return;
    }
    if (d.qa) { const [i, k] = d.qa.split(':'); if (D.v2) Stage.show({ name: `Clip ${'AB'[k]}: ears only`, notes: [] }); playSeq(D.quiz[+i].audio[+k].map(chord), null, { blind: true }); return; }
    if (d.qo) {
      const [i, k] = d.qo.split(':').map(Number), q = D.quiz[i], box = b.closest('.q');
      box.querySelectorAll('[data-qo]').forEach(x => x.classList.remove('ok', 'no'));
      b.classList.add(k === q.a ? 'ok' : 'no'); if (k !== q.a) box.querySelector(`[data-qo="${i}:${q.a}"]`).classList.add('ok');
      if (quizScore[i] == null) quizScore[i] = k === q.a;
      if (q.w && !box.querySelector('.qwhy')) { const w = document.createElement('p'); w.className = 'qwhy'; w.innerHTML = F(q.w); box.append(w); }
      const right = Object.values(quizScore).filter(Boolean).length;
      if (Object.keys(quizScore).length === D.quiz.length) {
        const all = D.quiz.length, pass = right >= all - 1; store.set('mastered.' + D.id, pass);
        const n = nextDeck(), used = store.get('extras.' + todayKey, 0);
        let msg = `${right} of ${all}. Read the reasons above, then try them in Build.`;
        if (pass && n && isOpen(n)) msg = `${right} of ${all}. Day ${n.day} is already open.`;
        else if (pass && n && used < 2) { store.set('early', [...early(), n.id]); store.set('extras.' + todayKey, used + 1); msg = `${right} of ${all}. Day ${n.day} unlocked early.`; }
        else if (pass && n) msg = `${right} of ${all}. You’ve used today’s two early unlocks.`;
        else if (pass) msg = `${right} of ${all}. Mastered.`;
        $('#quizResult').innerHTML = esc(msg) + (pass && n && isOpen(n) ? ` <button class="opt" type="button" data-open="${n.id}">Open Day ${n.day}</button>` : '');
      }
      return;
    }
    if (d.feed != null) { const s = feedScreens()[+d.feed]; loop(bars(s.seq), s.groove, b, b.closest('.scr').querySelector('[data-feedfig] svg')); return; }
    if (d.feedstop != null) { Audio2.stopLoop(); markLoop(null); return; }
    if (d.midi != null) { const s = feedScreens()[+d.midi]; exportMidi(bars(s.seq), D.build && Build.state.name || s.h); return; }
    if (b.classList.contains('mapnode')) {
      const fig = b.closest('[data-map]'), n = REG[fig.dataset.map][+b.dataset.i], rel = document.querySelector(`[data-rel="${fig.dataset.map}"]`);
      if (n.kind === 'vault') { rel.innerHTML = `<b>${esc(n.label)}</b><br>${F(D.vault[n.label] || '')}`; return; }
      const dk = DECKS.find(x => x.id === n.id && x.id !== D.id);
      rel.innerHTML = `<b>${esc(n.label)}</b><br>${F(D.rel[n.id] || '')}` + (dk && isOpen(dk) ? `<br><button class="opt" type="button" data-open="${dk.id}">Open Day ${dk.day}</button>` : '');
      if (D.chords[n.id]) playSeq([chord(D.hero), chord(n.id)]);
      return;
    }
    if (d.goto) { const [ti, i] = d.goto.split(':').map(Number); const sec = document.querySelector(`.topic[data-topic="${ti}"]`); sec.scrollTo({ top: sec.querySelectorAll('.scr')[i].offsetTop, behavior: 'smooth' }); return; }
    if (d.tabnext) { goTopic(+d.tabnext, true); return; }
    if (d.open) { openDeck(d.open); return; }
    if (b.id === 'hero') playHero();
  });

  /* ---------- MIDI ---------- */
  const fileName = name => `chordial-${D.id}-${String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${K().n.replace('♭', 'b').replace('♯', 's')}.mid`;
  const midiBlob = (chords, name) => Midi.build(chords, S.bpm || 90, 'Chordial ' + name);
  function exportMidi(chords, name) {
    const file = new File([midiBlob(chords, name)], fileName(name), { type: 'audio/midi' });
    if (/iPhone|iPad/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; } // share sheet: AirDrop to the Mac
    const url = URL.createObjectURL(file);
    const a = document.createElement('a'); a.href = url; a.download = fileName(name);
    document.body.appendChild(a);
    try { a.click(); toast('MIDI exported.'); } catch (err) { toast('Export works in the installed app.'); }
    a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  document.addEventListener('dragstart', e => {
    const b = e.target.closest('[data-midi], [data-dawmidi]'); if (!b) return;
    const s = b.dataset.midi != null ? feedScreens()[+b.dataset.midi] : S.prog;
    const url = URL.createObjectURL(midiBlob(bars(s.seq), s.h));
    e.dataTransfer.setData('DownloadURL', `audio/midi:${fileName(s.h)}:${url}`);
    e.dataTransfer.setData('text/uri-list', url);
  });

  /* ---------- mini-DAW ---------- */
  const dawProgs = () => D.v2 ? D.progs : [{ h: 'This chord', seq: [D.id, 'maj'] }, ...feedScreens().filter(s => s.k === 'prog')];
  function renderSheet() {
    const progs = dawProgs();
    $('#sheet').innerHTML = `<div class="grab"></div>
      <div class="sheethead"><b>Mini-DAW</b><button class="close" type="button" data-close>Close</button></div>
      <div class="fields">
        <label class="field">Sound<select id="inst">${Object.entries(Audio2.INST).map(([k, v]) => `<option value="${k}" ${S.inst === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></label>
        <label class="field">Groove<select id="groove">${Object.entries(Audio2.GROOVES).map(([k, v]) => `<option value="${k}" ${S.groove === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></label>
        <label class="field">Key<select id="keysel">${D.build ? '' : `<option value="daily" ${S.keyMode === 'daily' ? 'selected' : ''}>Today (${T.KEYS[h % 12].n})</option>`}${T.KEYS.map((k, i) => `<option value="${i}" ${(D.build ? Build.state.key : S.keyMode) === i ? 'selected' : ''}>${k.n}</option>`).join('')}</select></label>
        <label class="field">Playback<select id="modesel">${['block', 'strum', 'arp'].map(m => `<option value="${m}" ${S.mode === m ? 'selected' : ''}>${{ block: 'Block', strum: 'Strum', arp: 'Arpeggio' }[m]}</option>`).join('')}</select></label>
        <label class="field">Chord names<select id="namesel">${[['numerals', 'Scale degrees'], ['both', 'Notes + degrees'], ['letters', 'Notes']].map(([k, l]) => `<option value="${k}" ${S.names === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="field">Strum amount<input id="strum" type="range" min="0" max="0.12" step="0.005" value="${S.strum}"></label>
        <label class="field"><span id="bpmv">Tempo: ${S.bpm ? S.bpm + ' bpm' : 'groove default'}</span><input id="bpm" type="range" min="0" max="170" step="1" value="${S.bpm}"></label>
      </div>
      <div class="progs">${progs.map((p, i) => `<button class="pbtn" type="button" data-prog="${i}"><span>${esc(FP(p.h))}</span><small>${p.seq.map(id => esc(chord(id).name)).join(', ')}</small></button>`).join('')}</div>
      <div class="seg" role="group" aria-label="View"><button type="button" data-view="roll" class="${S.view === 'roll' ? 'on' : ''}">Piano roll</button><button type="button" data-view="score" class="${S.view === 'score' ? 'on' : ''}">Score</button></div>
      <div class="fig" id="dawFig"><svg></svg></div>
      <div class="transport"><button class="stop" type="button" data-dawstop>Stop</button><button class="mid" type="button" draggable="true" data-dawmidi>Export MIDI</button></div>`;
  }
  function drawDaw(ci) {
    if (!S.prog) return;
    const cs = S.prog.seq.map(chord), svg = $('#dawFig svg');
    if (S.view === 'score') Draw.staff(svg, cs); else Draw.pianoRoll(svg, cs, { lines: true, active: ci });
  }
  function startDaw() { drawDaw(0); markLoop(null); unlockAudio(); Audio2.startLoop(bars(S.prog.seq), { groove: S.groove, inst: S.inst, mode: S.mode, strum: S.strum, bpm: S.bpm || 0, onChord: ci => drawDaw(ci) }); }
  $('#dawbtn').addEventListener('click', () => { $('#sheet').classList.add('open'); if (!S.prog) S.prog = dawProgs()[0]; requestAnimationFrame(() => drawDaw(-1)); });
  $('#sheet').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.close != null) $('#sheet').classList.remove('open');
    if (d.prog != null) { S.prog = dawProgs()[+d.prog]; $('#sheet').querySelectorAll('[data-prog]').forEach(x => x.classList.toggle('on', x === b)); startDaw(); }
    if (d.view) { S.view = d.view; store.set('view', S.view); $('#sheet').querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x === b)); drawDaw(-1); }
    if (d.dawstop != null) { Audio2.stopLoop(); markLoop(null); }
    if (d.dawmidi != null && S.prog) exportMidi(bars(S.prog.seq), S.prog.h);
  });
  $('#sheet').addEventListener('input', e => {
    if (e.target.id === 'strum') { S.strum = +e.target.value; store.set('strum', S.strum); }
    if (e.target.id === 'bpm') { S.bpm = +e.target.value; store.set('bpm', S.bpm); $('#bpmv').textContent = 'Tempo: ' + (S.bpm ? S.bpm + ' bpm' : 'groove default'); }
  });
  $('#sheet').addEventListener('change', e => {
    const v = e.target.value;
    if (e.target.id === 'inst') { S.inst = v; store.set('inst', v); playSeq([chord(D.hero)]); }
    if (e.target.id === 'groove') { S.groove = v; store.set('groove', v); if (Audio2.isLooping() && S.prog) startDaw(); }
    if (e.target.id === 'modesel') { S.mode = v; store.set('mode', v); }
    if (e.target.id === 'namesel') { S.names = v; store.set('naming', v); render(); $('#sheet').classList.add('open'); requestAnimationFrame(() => drawDaw(-1)); }
    if (e.target.id === 'keysel' && D.build) { Build.select('key', v); return; }
    if (e.target.id === 'keysel') { S.keyMode = v === 'daily' ? 'daily' : +v; store.set('keyMode', S.keyMode); playing++; Audio2.stopLoop(); render(); $('#sheet').classList.add('open'); requestAnimationFrame(() => drawDaw(-1)); }
  });

  /* ---------- build ---------- */
  function markPlaying(i) { document.querySelectorAll('.track').forEach(t => t.querySelectorAll('[data-b^="at:"]').forEach((c, k) => c.classList.toggle('now', k === i))); }
  let loopShape = '';
  const shapeOf = () => D.progs[0].seq.map(id => D.chords[id].t).join(), progBars = () => bars(D.progs[0].seq);
  function startBuildLoop(groove) { loopShape = shapeOf(); loop(progBars(), groove, null, null, markPlaying); }
  Build.host({
    store, toast,
    play: ids => { playSeq(ids.map(chord), i => markPlaying(+ids[i].slice(1))); refreshBuild(); },
    playSpecs: sp => { const c = sp.map(chord); Stage.fit(c); playSeq(c); refreshBuild(); },
    loop: groove => { if (Audio2.isLooping()) { playing++; Audio2.stopLoop(); markPlaying(-1); } else startBuildLoop(groove); refreshBuild(); },
    regroove: groove => { if (Audio2.isLooping()) startBuildLoop(groove); },
    // After an edit: swap the notes under a running loop, or restart it if its length changed
    changed: id => {
      if (Audio2.isLooping()) { if (loopShape === shapeOf()) Audio2.swapLoop(progBars()); else startBuildLoop(Build.state.groove); }
      else if (id) playSeq([chord(id)]); else Stage.show(chord(D.hero));
    },
    refresh: refreshBuild, go: i => goTopic(i, true)
  });
  // Redraw the pages in place, keeping scroll, focus and open sections
  function refreshBuild() {
    if (!D.build) return;
    $('#today').textContent = `In ${K().n}`; S.prog = null; renderSheet();
    const act = document.activeElement, key = act && act.dataset ? (act.dataset.b ? `[data-b="${act.dataset.b}"]` : act.dataset.bs ? `[data-bs="${act.dataset.bs}"]` : '') : '';
    D.topics.forEach((t, i) => {
      const sec = document.querySelector(`.topic[data-topic="${i}"]`), box = sec.querySelector('.in'), top = sec.scrollTop, side = [...box.querySelectorAll('.track,.cats')].map(x => x.scrollLeft), open = [...box.querySelectorAll('details')].map(x => x.open);
      const typed = box.querySelector('[data-bname]'), val = typed && typed.value;
      linkSet = null; box.innerHTML = SCREEN[t.layers[0].screens[0].k]();
      box.querySelectorAll('.track,.cats').forEach((x, k) => { x.scrollLeft = side[k] || 0; }); const ds = box.querySelectorAll('details'); if (ds.length === open.length) ds.forEach((x, k) => { x.open = open[k]; });
      const nt = box.querySelector('[data-bname]'); if (nt && val && !nt.value) nt.value = val;
      sec.scrollTop = top;
    });
    if (key) { const f = document.querySelector(`.topic[data-topic="${S.topic}"] ${key}`); if (f) f.focus({ preventScroll: true }); }
    document.querySelectorAll('.track').forEach(t => { const s = t.querySelector('.sel'); if (s && (s.offsetLeft < t.scrollLeft || s.offsetLeft + s.offsetWidth > t.scrollLeft + t.clientWidth)) t.scrollLeft = s.offsetLeft - 40; });
    Stage.fit(D.progs[0].seq.map(chord));
  }
  let lessonBack = null;
  function enterBuild(prep) {
    playing++; Audio2.stopLoop(); if (!D.build) lessonBack = { D, topic: S.topic };
    if (prep) prep(); D = Build.deck(); S.topic = 0; S.prog = null; $('#days').classList.remove('open'); $('#sheet').classList.remove('open'); render();
  }
  function leaveBuild() { playing++; Audio2.stopLoop(); D = lessonBack.D; S.topic = lessonBack.topic; S.prog = null; $('#sheet').classList.remove('open'); render(); }
  $('#buildbtn').addEventListener('click', () => (D.build ? leaveBuild() : enterBuild()));
  $('#pager').addEventListener('change', e => { if (e.target.dataset.bs) Build.select(e.target.dataset.bs, e.target.value); });

  /* ---------- days ---------- */
  function openDeck(id) {
    const n = DECKS.find(x => x.id === id); if (!n || !isOpen(n)) return;
    playing++; Audio2.stopLoop(); // playing++ drops chords still queued from the last lesson
    D = Lesson.compile(n); store.set('deck', id); store.set('deckOn', todayKey); seed(); S.topic = 0; S.prog = null; quizScore = {};
    $('#days').classList.remove('open'); $('#sheet').classList.remove('open');
    render(); document.querySelectorAll('.topic').forEach(t => { t.scrollTop = 0; });
  }
  function renderDays() {
    const row = d => {
      const open = isOpen(d), nm = d.lesson ? FP(d.name, 'chord') : '';
      return `<button class="pbtn ${d.id === D.id ? 'on' : ''}" type="button" ${open ? `data-open="${d.id}"` : 'disabled'}><span>${d.day}. ${esc(FP(d.full))}${nm ? ` <i>${esc(nm)}</i>` : ''}</span><small>${open ? (store.get('mastered.' + d.id, false) ? 'Mastered' : d.day === dayNum ? 'Today' : 'Open') : esc(fmtDate(dateOf(d.day)))}</small></button>`;
    };
    const cur = D.week || 0, groups = [{ week: 0, theme: 'Foundations', about: 'The first two weeks.' }, ...WEEKS];
    $('#days').innerHTML = `<div class="grab"></div><div class="sheethead"><b>Your days</b><button class="close" type="button" data-closedays>Close</button></div>
      ${groups.map(g => { const ds = DECKS.filter(d => (d.week || 0) === g.week); const done = ds.filter(d => store.get('mastered.' + d.id, false)).length;
        return `<details class="wk" ${g.week === cur ? 'open' : ''}><summary><b>${g.week ? `Week ${g.week}: ` : ''}${esc(g.theme)}</b><small>${done ? `${done} of ${ds.length} mastered` : `Days ${ds[0].day} to ${ds[ds.length - 1].day}`}</small></summary><p>${esc(FP(g.about))}</p><div class="progs">${ds.map(row).join('')}</div></details>`; }).join('')}`;
  }
  // iOS only starts audio inside a user gesture: warm it up on the first touch anywhere.
  document.addEventListener('pointerdown', () => Audio2.init(), { once: true, capture: true });
  $('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) goTopic(+t.dataset.tab, true); });
  $('#today').addEventListener('click', () => { renderDays(); $('#days').classList.add('open'); });
  $('#days').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.closedays != null) $('#days').classList.remove('open'); if (b.dataset.open) openDeck(b.dataset.open); });
  $('#sheet').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openDeck(b.dataset.open); });

  $('#stage').addEventListener('click', e => {
    if (e.target.closest('[data-lab]')) { store.set('lights', Stage.tone(Stage.tone() === 'degrees' ? 'notes' : 'degrees')); return; }
    const c = Stage.current(); if (c && c.notes.length) playSeq([c]); });

  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (D.v2) Stage.redraw(); drawAll(); goTopic(S.topic, false); }, 150); });
  Stage.tone(store.get('lights', 'degrees'));
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
