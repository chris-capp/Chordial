/* Build: make your own progression. It behaves like a lesson with its own pages, so the keyboard,
   swiping, MIDI export and mini-DAW all work the same way.
   An item: {r root, s suffix, c [semitones] when notes were edited by hand, b slash bass, v voicing, t beats, fx fixed voicing, N name} */
(function () {
  const M = window.Mech, L = window.Lesson, U = window.LessonUI, sym = M.sym, PLAIN = M.PLAIN;
  const TYPES = {
    Simple: [['', 'Major'], ['m', 'Minor'], ['°', 'Diminished'], ['+', 'Augmented'], ['sus4', 'Suspended 4th'], ['sus2', 'Suspended 2nd'], ['5', 'Power chord'], ['6', 'Major 6'], ['m6', 'Minor 6']],
    Sevenths: [['maj7', 'Major 7'], ['m7', 'Minor 7'], ['7', 'Dominant 7'], ['mmaj7', 'Minor major 7'], ['ø7', 'Half-diminished'], ['°7', 'Diminished 7'], ['7sus4', 'Dominant 7 sus 4'], ['7#5', 'Dominant 7 sharp 5'], ['7b5', 'Dominant 7 flat 5']],
    Rich: [['maj9', 'Major 9'], ['m9', 'Minor 9'], ['9', 'Dominant 9'], ['add9', 'Add 9'], ['madd9', 'Minor add 9'], ['69', 'Six nine'], ['m69', 'Minor six nine'], ['9sus4', 'Nine sus 4'], ['m11', 'Minor 11'], ['13', 'Dominant 13'], ['maj13', 'Major 13'], ['13sus4', 'Thirteen sus 4'], ['ø9', 'Half-diminished 9'], ['mmaj9', 'Minor major 9']],
    Spiky: [['7b9', 'Dominant 7 flat 9'], ['7#9', 'Dominant 7 sharp 9'], ['7#11', 'Dominant 7 sharp 11'], ['7b13', 'Dominant 7 flat 13'], ['9#11', 'Nine sharp 11'], ['13b9', 'Thirteen flat 9'], ['13#9', 'Thirteen sharp 9'], ['13#11', 'Thirteen sharp 11'], ['7b9b13', 'Flat 9 flat 13'], ['7alt', 'Altered'], ['7sus4b9', 'Sus 4 flat 9']],
    Strange: [['maj7#11', 'Major 7 sharp 11'], ['maj9#11', 'Major 9 sharp 11'], ['maj7#5', 'Major 7 sharp 5'], ['maj7b5', 'Major 7 flat 5'], ['maj7#9', 'Major 7 sharp 9'], ['addb6', 'Major add flat 6'], ['add#11', 'Major add sharp 11'], ['maddb6', 'Minor add flat 6'], ['m7#5', 'Minor 7 sharp 5'], ['m7b9', 'Minor 7 flat 9'], ['m7add#11', 'Minor 7 sharp 11'], ['maj7sus2', 'Major 7 sus 2']]
  };
  const ALL = Object.values(TYPES).flat(), semis = s => [...new Set(L.roles(s).map(r => L.ROLE[r][0] % 12))].sort((a, b) => a - b), same = (a, b) => a.join() === b.join();
  const STARTERS = [['Two, five, home', '2:m9 5:13 1:maj9 1:69', 'maj'], ['Neo-soul circle', '4:maj9 3:7#9 6:m9 1:9', 'maj'], ['The backdoor', '4:maj9 4:m9 b7:13 1:maj9', 'maj'], ['Four big chords', '1 5 6:m 4', 'maj'], ['The heroic climb', 'b6:add9 b7:add9 1:add9 1:add9', 'maj'], ['Dark loop', '1:m9 b6:maj9 b3:maj9 b7:9', 'min'], ['Falling staircase', '1:m b7 b6 5:7', 'min'], ['Three keys in a ring', '1:maj7 b3:7 b6:maj7 7:7 3:maj7 5:7', 'maj'], ['One shape, moving', '1:maj9 b3:maj9 b6:maj9 b2:maj9', 'maj']];

  let P = null, H = null, cat = null, undo = [], D = null;
  const item = (str, x) => { const p = L.parse(str); return { r: p.root, s: p.suf, b: p.bass, v: 'smooth', t: 4, ...x }; };
  const rolesOf = it => { if (!it.c) return L.roles(it.s); return it.c.map(x => M.roleAt(x, it.c)); };
  const setOf = it => it.c || semis(it.s);
  function label(it) {
    if (it.N) return it.N;
    const s = it.c ? `(${rolesOf(it).slice(1).map(sym).join(',')})` : sym(it.s).replace(/^69/, '6/9').replace(/^m69/, 'm6/9');
    return `{${it.r}}${s}${it.b ? `/{${it.b}}` : ''}`;
  }
  const typeName = it => it.c ? 'Your own chord' : (ALL.find(t => t[0] === it.s) || [0, sym(it.s)])[1];

  /* ---------- voicing ---------- */
  function voicing(it, prev) {
    const roles = rolesOf(it), bassRole = it.b ? M.roleAt((M.sd(it.b) - M.sd(it.r) + 12) % 12, setOf(it)) : '1';
    if (it.fx) return L.stack(it.r, it.fx.split(' '));
    if (it.v === 'smooth') return L.lead({ root: it.r, suf: it.s, bass: it.b, roles }, prev);
    const up = roles.filter(r => r !== '1' || it.b).filter(r => L.ROLE[r][0] % 12 !== L.ROLE[bassRole][0] % 12);
    if (it.v === 'open') { const o = r => [7, 6, 8].includes(L.ROLE[r][0] % 12) && !/11|13/.test(r) ? 0 : /7|^6$/.test(r) ? 1 : /3$|^4$/.test(r) && r !== 'b13' && r !== '13' ? 2 : r === '1' ? -1 : 3; const list = [bassRole, ...up.sort((a, b) => o(a) - o(b) || L.ROLE[a][0] - L.ROLE[b][0])]; if (it.b) list[0] = bassRole; const out = L.stack(it.r, list); if (it.b) out[0].deg = it.b; while (out[out.length - 1].midi > 84 && out[1].midi - 12 > out[0].midi) out.slice(1).forEach(n => { n.midi -= 12; }); for (let k = 0; k < 4 && out[out.length - 1].midi > 88; k++) { out[out.length - 1].midi -= 12; out.sort((a, b) => a.midi - b.midi); } return out; }
    // close: everything packed inside one octave above a low bass
    let base = 48 + M.sd(it.r); while (base < 53) base += 12;
    return [{ deg: it.b || it.r, midi: L.bassMidi(it.b || it.r), role: bassRole }, ...up.map(r => ({ deg: L.degOf(it.r, r), midi: base + L.ROLE[r][0] % 12, role: r })).sort((a, b) => a.midi - b.midi)];
  }
  const spec = (it, v) => ({ n: label(it), d: v.map(x => L.tok(x.deg, x.midi)), r: v.map(x => x.role || ''), root: it.r, bass: it.b, t: it.t });
  function specs(items) { let prev = null; return items.map(it => { prev = voicing(it, prev); return spec(it, prev); }); }
  const mk = str => { const it = item(str); return spec(it, voicing(it, null)); }; // a chord on its own, for comparisons

  function sync() {
    const S = specs(P.items); D.chords = {}; S.forEach((s, i) => { D.chords['c' + i] = s; });
    P.at = Math.min(P.at, P.items.length - 1); D.hero = D.chords['c' + P.at]; D.name = D.hero.n;
    D.progs = [{ h: 'Your progression', seq: S.map((_, i) => 'c' + i) }]; H.store.set('build', P);
  }
  function deck() {
    if (!P) { P = H.store.get('build', null); if (!P || !P.items || !P.items.length) P = { items: STARTERS[0][1].split(' ').map(x => item(x)), at: 0, key: 0, mode: 'maj', groove: 'lofi' }; }
    D = { v2: true, build: true, id: 'build', full: 'Your progression', topics: [['make', 'Make'], ['notes', 'Notes'], ['moves', 'Moves'], ['next', 'Next'], ['saved', 'Saved']].map(([id, t]) => ({ id, t, layers: [{ tier: 'surface', screens: [{ k: 'b_' + id }] }] })) };
    sync(); return D;
  }
  // Load a lesson's loop or move, with today's chord voiced exactly as in the lesson
  function fromLesson(str, src, key, name) {
    P = P || (deck(), P); undo.push(JSON.stringify(P));
    P.items = str.trim().split(/\s+/).map(x => x === 'X' ? item(src.x, { fx: src.v, N: src.N || undefined }) : item(x)); P.at = Math.max(0, str.trim().split(/\s+/).indexOf('X')); P.key = key; P.from = name;
    P.mode = P.items.some(i => i.r === '1' && setOf(i).includes(3)) ? 'min' : 'maj'; cat = null;
  }

  /* ---------- pieces shared with the lessons ---------- */
  const chip = deg => U.FB(`{${deg}}`), cls = deg => U.T.degClass(deg), role = r => `<b class="role">${sym(r)}</b>`;
  // The chord three ways: counted from its root, counted from the key, and as a ruler of semitones
  function formula(sp) {
    const t = M.tones(sp), g = M.gaps(sp), at = n => t.find(x => x.semi === n);
    return `<div class="ruler" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => { const n = at(i % 12); return `<span class="${n ? 'v ' + cls(n.deg) : ''}">${n ? sym(n.role) : ''}<small>${i}</small></span>`; }).join('')}</div>
      <table class="form"><tbody>
        <tr><th>In the key</th>${t.map(n => `<td><b>${U.T.romanNote(n.deg)}</b></td>`).join('')}</tr>
        <tr><th>In the chord</th>${t.map(n => `<td>${sym(n.role)}</td>`).join('')}</tr>
        <tr><th>Semitones up</th>${t.map(n => `<td>${n.semi}</td>`).join('')}</tr>
        <tr><th>In ${U.esc(U.K().n)}</th>${t.map(n => `<td>${U.esc(U.T.spell(U.K(), n.deg).name)}</td>`).join('')}</tr></tbody></table>
      <p class="hint">${t[0].semi === 0 ? `To build it on any note, count up ${g.slice(0, -1).join(', ')} semitones.` : 'The root is left out, so count each note from where the root would be.'}</p>`;
  }
  const KIND = {
    tritone: p => `6 semitones apart: a tritone. It splits the octave in half, so neither note sounds settled. This is where the pull comes from.`,
    semi: () => '1 semitone apart: they rub directly. Sharp up close.',
    b9: p => `${p.gap} semitones apart: a semitone rub, spread wider. Still the harshest gap there is, so it needs a reason.`,
    maj7: p => `${p.gap} semitones apart: a semitone turned inside out. It glows more than it bites.`
  };
  function friction(sp) {
    const P = M.pairs(sp);
    return P.length ? `<ul class="fric">${P.slice(0, 6).map(p => `<li><span>${role(p.a.role)}${role(p.b.role)}</span><p>${chip(p.a.deg)} and ${chip(p.b.deg)} are ${KIND[p.kind](p)}</p></li>`).join('')}</ul>` : '<p>No tritone and no semitones. Nothing in it needs to go anywhere.</p>';
  }
  // Everything about one change
  function change(a, b, mode) {
    const rm = M.rootMove(a, b), V = M.voices(a, b), lk = M.link(a, b), ta = M.tension(a, mode), tb = M.tension(b, mode), ex = M.expect(a, b, mode, mk), d = tb - ta;
    const line = v => `<tr><td>${v.from ? `${chip(v.from.deg)} ${role(v.from.role)}` : '<em>new</em>'}</td><td class="by">${!v.from || !v.to ? '' : v.by ? `<span class="${v.by > 0 ? 'up' : 'dn'} ${Math.abs(v.by) === 1 ? 'half' : ''}">${v.by > 0 ? '↑' : '↓'}${Math.abs(v.by)}</span>` : 'stays'}</td><td>${v.to ? `${chip(v.to.deg)} ${role(v.to.role)}` : '<em>drops out</em>'}</td></tr>`;
    return `<h4>What the ear expects</h4><p><b>${ex.head}.</b> ${ex.want ? `It was leaning toward ${U.F(mk(ex.want).n.replace(/^(\{[^}]*\})$/, '$1^'))}. ` : ''}${U.F(ex.why)}</p>
      <div class="tens" role="img" aria-label="Tension goes from ${ta} to ${tb} out of 10"><i style="left:${ta * 10}%" class="a"></i><i style="left:${tb * 10}%" class="b"></i></div><p class="tl">${M.tenseWord(ta)[0].toUpperCase() + M.tenseWord(ta).slice(1)} ${M.tenseWord(ta) === M.tenseWord(tb) ? (Math.abs(d) < 0.8 ? 'and staying there' : d > 0 ? 'and a little more so' : 'and a little less so') : `to ${M.tenseWord(tb)}`}</p>
      <h4>The root</h4><p><b>${rm.name}.</b> ${rm.text}</p>
      <h4>Each voice, in semitones</h4><table class="vt"><tbody>${V.map(line).join('')}</tbody></table>
      <p>${lk.half.length ? `Semitone pull${lk.half.length > 1 ? 's' : ''}: ${lk.half.slice(0, 4).map(h => `${chip(h.from.deg)} ${h.by > 0 ? 'up' : 'down'} to ${chip(h.to.deg)}`).join(', ')}. A semitone is the smallest move there is, so the ear hears it as something being resolved.` : 'No semitone slides, so nothing is pushed. It feels like drifting or stepping, not resolving.'}
      ${lk.shared.length ? `Held in common: ${lk.shared.map(n => { const o = M.tones(b).find(x => M.sd(x.deg) === M.sd(n.deg)); return `${chip(n.deg)} ${o.role === n.role ? `stays the ${sym(n.role)}` : `turns from the ${sym(n.role)} into the ${sym(o.role)}`}`; }).join(', ')}.` : 'No notes in common.'}</p>`;
  }

  /* ---------- pages ---------- */
  const nm = sp => U.FL(sp.n), sel = () => P.items[P.at], C = i => D.chords['c' + i];
  const strip = () => `<div class="track" role="group" aria-label="Your progression">${P.items.map((it, i) => `<button type="button" class="tk ${i === P.at ? 'sel' : ''}" data-b="at:${i}" ${i === P.at ? 'aria-pressed="true"' : ''}>${nm(C(i))}<small class="len">${{ 2: 'half bar', 4: '1 bar', 8: '2 bars' }[it.t]}</small></button>`).join('')}<button type="button" class="tk add" data-b="add" aria-label="Add a chord after this one">+</button></div>`;
  const opt = (v, l, on) => `<option value="${v}" ${on ? 'selected' : ''}>${l}</option>`;
  const letter = d => U.esc(U.T.spell(U.K(), d).name);
  Object.assign(window.Views, {
    b_make() {
      const it = sel(), set = setOf(it), g = Audio2.GROOVES; if (!cat) cat = Object.keys(TYPES).find(k => TYPES[k].some(t => t[0] === it.s)) || 'Simple';
      return `<h2>Make your own</h2>${strip()}
        <div class="ab"><button type="button" class="pl ${Audio2.isLooping() ? 'on' : ''}" data-b="loop">${Audio2.isLooping() ? 'Stop' : 'Play loop'}</button><button type="button" data-b="undo" ${undo.length ? '' : 'disabled'}>Undo</button><button type="button" data-midi="0">MIDI</button></div>
        <div class="trio3"><label>Key<select data-bs="key">${U.T.KEYS.map((k, i) => opt(i, k.n, i === P.key)).join('')}</select></label><label>Home<select data-bs="mode">${opt('maj', 'Major', P.mode === 'maj')}${opt('min', 'Minor', P.mode === 'min')}</select></label><label>Groove<select data-bs="groove">${Object.entries(g).map(([k, v]) => opt(k, v.label, k === P.groove)).join('')}</select></label></div>
        <h3>Chord ${P.at + 1}: ${U.F(C(P.at).n.replace(/^(\{[^}]*\})$/, '$1^'))}</h3><p class="hint">${typeName(it)}. Changes play straight away, even inside a running loop.</p>
        <h4>Root, counted in the key</h4><div class="grid12">${PLAIN.map(d => `<button type="button" class="${M.sd(it.r) === M.sd(d) ? 'on' : ''}" data-b="root:${d}"><b>${U.T.romanNote(d)}</b><small>${letter(d)}</small></button>`).join('')}</div>
        <h4>Type</h4><div class="cats" role="group" aria-label="Kinds of chord">${Object.keys(TYPES).map(k => `<button type="button" class="${k === cat ? 'on' : ''}" data-b="cat:${k}">${k}</button>`).join('')}</div>
        <div class="types">${TYPES[cat].map(([s, n]) => `<button type="button" class="${!it.c && it.s === s ? 'on' : ''}" data-b="type:${s}" aria-label="${n}">${sym(s).replace(/^69/, '6/9').replace(/^m69/, 'm6/9') || 'major'}</button>`).join('')}</div>
        <h4>Notes, counted from the root</h4><p class="hint">Switch any note on or off to invent a chord.</p>
        <div class="grid12 tones">${PLAIN.map((_, x) => { const on = set.includes(x), d = L.degOf(it.r, M.roleAt(x, set)); return `<button type="button" class="${on ? 'v ' + cls(d) : ''}" data-b="tone:${x}" ${x ? '' : 'disabled'} aria-pressed="${on}"><b>${sym(M.roleAt(x, set.includes(x) ? set : [...set, x]))}</b><small>${letter(d)}</small></button>`; }).join('')}</div>
        <div class="trio3"><label>Bass<select data-bs="bass">${opt('', 'Root', !it.b)}${PLAIN.filter(d => M.sd(d) !== M.sd(it.r)).map(d => opt(d, `${U.T.romanNote(d)} (${letter(d)})`, it.b && M.sd(it.b) === M.sd(d))).join('')}</select></label><label>Spacing<select data-bs="v">${it.fx ? opt('fx', 'Lesson', true) : ''}${[['smooth', 'Smooth'], ['close', 'Close'], ['open', 'Open']].map(([k, l]) => opt(k, l, !it.fx && it.v === k)).join('')}</select></label><label>Length<select data-bs="t">${[[2, 'Half bar'], [4, '1 bar'], [8, '2 bars']].map(([k, l]) => opt(k, l, it.t === k)).join('')}</select></label></div>
        <div class="ab"><button type="button" data-b="left" ${P.at ? '' : 'disabled'}>Move left</button><button type="button" data-b="right" ${P.at < P.items.length - 1 ? '' : 'disabled'}>Move right</button><button type="button" data-b="copy">Copy</button><button type="button" data-b="del" ${P.items.length > 1 ? '' : 'disabled'}>Remove</button></div>`;
    },
    b_notes() {
      const it = sel(), sp = C(P.at);
      return `<h2>What it’s made of</h2>${strip()}<p>Plain numbers count from the chord’s root. Roman numerals count from the key. Learn both and you can move this anywhere.</p>
        <h3>${U.F(sp.n.replace(/^(\{[^}]*\})$/, '$1^'))}</h3>${formula(sp)}
        <h3>Each note’s job</h3><ul class="fric jobs">${M.tones(sp).map(n => `<li><span>${role(n.role)}</span><p>${chip(n.deg)} <b>${(s => s[0].toUpperCase() + s.slice(1))(L.ROLE_NAME[n.role] || 'note')}.</b> ${L.ROLE_JOB[n.role] || ''}</p></li>`).join('')}</ul>
        <h3>Friction and pull</h3>${friction(sp)}
        <h3>The whole progression</h3><div class="wide"><table class="all"><thead><tr><th>Chord</th><th>In the key</th><th>In the chord</th></tr></thead><tbody>${P.items.map((_, i) => `<tr><td>${U.F(C(i).n.replace(/^(\{[^}]*\})$/, '$1^'))}</td><td>${M.tones(C(i)).map(n => U.T.romanNote(n.deg)).join(' ')}</td><td>${M.tones(C(i)).map(n => sym(n.role)).join(' ')}</td></tr>`).join('')}</tbody></table></div>`;
    },
    b_moves() {
      const n = P.items.length; if (n < 2) return `<h2>How it moves</h2><p>Add a second chord and this page explains the change between them.</p>`;
      return `<h2>How it moves</h2><p>Every change in your progression. The keyboard shows the same slides as you listen.</p>
        ${P.items.map((_, i) => { const j = (i + 1) % n; return `<details class="mech" ${i === Math.min(P.at, n - 2) ? 'open' : ''}><summary><button class="go" type="button" data-b="pair:${i}" aria-label="Play this change"></button><span class="chain"><span class="cn">${nm(C(i))}</span><span class="cn">${nm(C(j))}</span></span>${j ? '' : '<small>back to the start</small>'}</summary>${change(C(i), C(j), P.mode)}</details>`; }).join('')}`;
    },
    b_next() {
      const a = C(P.at), list = M.next(a, P.mode), taken = new Set(list.map(x => x[0]));
      const rows = xs => xs.map(([c, , why]) => { const sp = mk(c), k = M.link(a, sp); return `<div class="nx"><button class="line" type="button" data-b="try:${c}"><span class="go" aria-hidden="true"></span><span class="chain"><span class="cn">${nm(sp)}</span></span></button><button type="button" class="addb" data-b="put:${c}" aria-label="Add ${U.esc(U.FP(sp.n, 'chord'))} after this chord">Add</button><p>${U.F(why)} <span class="tl">${k.shared.length} note${k.shared.length === 1 ? '' : 's'} can stay, ${k.half.length} semitone slide${k.half.length === 1 ? '' : 's'}.</span></p></div>`; }).join('');
      // everything else in reach, ranked by how little has to move
      const far = []; PLAIN.forEach(r => ['maj7', 'm7', '7', 'm6'].forEach(q => { const c = `${r}:${q}`; if (taken.has(c) || list.some(x => M.sd(L.parse(x[0]).root) === M.sd(r)) || M.sd(r) === M.heard(a).root) return; const sp = mk(c); far.push([c, M.travel(a, sp), sp]); }));
      far.sort((x, y) => x[1] - y[1]); const pick = [], seen = new Set(); far.forEach(f => { const r = f[0].split(':')[0]; if (!seen.has(r) && pick.length < 4) { seen.add(r); pick.push(f); } });
      const s = pick.map(([c, , sp]) => { const k = M.link(a, sp), rm = M.rootMove(a, sp); return [c, 0, `${rm.name}. ${k.shared.length ? `Held: ${k.shared.map(n => `{${n.deg}}`).join(', ')}.` : 'Nothing held.'}`]; });
      const strong = list.filter(x => x[1] === 3), soft = list.filter(x => x[1] < 3);
      return `<h2>Where could it go?</h2>${strip()}<p>From ${U.F(a.n.replace(/^(\{[^}]*\})$/, '$1^'))}, which sounds <b>${M.tenseWord(M.tension(a, P.mode))}</b> in this key. These are habits of the ear, built up from the music we grow up with. Follow them to satisfy and break them to surprise.</p>
        ${strong.length ? `<h3>What the ear expects</h3>${rows(strong)}` : ''}${soft.length ? `<h3>${strong.length ? 'Also natural' : 'Natural next steps'}</h3>${rows(soft)}` : ''}<h3>Unexpected, but smooth</h3><p class="hint">Less predictable, chosen because the notes barely move.</p>${rows(s)}`;
    },
    b_saved() {
      const S = H.store.get('saved', []);
      return `<h2>Keep it</h2><p>${P.items.map((_, i) => U.F(C(i).n.replace(/^(\{[^}]*\})$/, '$1^'))).join(' ')}</p>
        <label class="namef">Name<input type="text" data-bname maxlength="40" value="${U.esc(P.name || '')}" placeholder="Late train loop" autocomplete="off"></label>
        <div class="ab"><button type="button" class="on" data-b="save">Save progression</button><button type="button" data-midi="0">MIDI</button></div>
        <h3>Your progressions</h3>${S.length ? S.map((x, i) => `<div class="sv"><button type="button" class="svb" data-b="load:${i}"><b>${U.esc(x.name)}</b><small>${specs(x.items).map(s => U.esc(U.T.fmt(U.T.KEYS[x.key], s.n, { names: 'numerals', ctx: 'chord' }))).join(', ')}</small></button><button type="button" class="svx" data-b="drop:${i}" aria-label="Delete ${U.esc(x.name)}">Delete</button></div>`).join('') : '<p class="hint">Nothing saved yet. They’re kept on this phone only.</p>'}
        <h3>Start from something</h3>${STARTERS.map(([n, s], i) => `<div class="sv"><button type="button" class="svb" data-b="start:${i}"><b>${n}</b><small>${s.split(' ').map(c => U.esc(U.T.fmt(U.K(), mk(c).n, { names: 'numerals', ctx: 'chord' }))).join(', ')}</small></button></div>`).join('')}`;
    }
  });

  /* ---------- changes ---------- */
  function edit(fn, play) { undo.push(JSON.stringify(P)); if (undo.length > 40) undo.shift(); fn(); commit(play); }
  function commit(play) { sync(); H.refresh(); H.changed(play === false ? null : 'c' + P.at); }
  const touch = it => { delete it.fx; delete it.N; };
  const load = (items, key, mode, name) => edit(() => { P.items = items; P.at = 0; P.key = key; P.mode = mode; P.name = name; cat = null; });
  function tap(v) {
    const i = v.indexOf(':'), k = i < 0 ? v : v.slice(0, i), a = i < 0 ? '' : v.slice(i + 1), it = sel();
    const full = () => { if (P.items.length < 16) return false; H.toast('Sixteen chords is the limit.'); return true; };
    if (k === 'at') { P.at = +a; cat = null; sync(); H.refresh(); if (!Audio2.isLooping()) H.play(['c' + a]); }
    else if (k === 'add') { if (!full()) edit(() => { const n = M.next(C(P.at), P.mode)[0]; P.items.splice(P.at + 1, 0, item(n[0])); P.at++; cat = null; }); }
    else if (k === 'put') { if (!full()) { edit(() => { P.items.splice(P.at + 1, 0, item(a)); P.at++; cat = null; }, false); H.toast('Added.'); } }
    else if (k === 'copy') { if (!full()) edit(() => { P.items.splice(P.at + 1, 0, JSON.parse(JSON.stringify(it))); P.at++; }); }
    else if (k === 'del') edit(() => { P.items.splice(P.at, 1); P.at = Math.max(0, P.at - 1); cat = null; });
    else if (k === 'left' || k === 'right') edit(() => { const j = P.at + (k === 'left' ? -1 : 1); [P.items[P.at], P.items[j]] = [P.items[j], P.items[P.at]]; P.at = j; }, false);
    else if (k === 'root') edit(() => { it.r = a; delete it.N; if (it.b && M.sd(it.b) === M.sd(a)) it.b = null; });
    else if (k === 'cat') { cat = a; H.refresh(); }
    else if (k === 'type') edit(() => { it.s = a; delete it.c; touch(it); });
    else if (k === 'tone') { const x = +a, now = setOf(it), nx = now.includes(x) ? now.filter(y => y !== x) : [...now, x].sort((p, q) => p - q); if (nx.length < 2) return H.toast('Leave at least two notes.'); edit(() => { touch(it); const t = ALL.find(q => same(semis(q[0]), nx)); if (t) { it.s = t[0]; delete it.c; cat = null; } else it.c = nx; }); }
    else if (k === 'undo') { if (undo.length) { P = JSON.parse(undo.pop()); cat = null; commit(); } }
    else if (k === 'loop') H.loop(P.groove);
    else if (k === 'pair') H.play(['c' + a, 'c' + (+a + 1) % P.items.length]);
    else if (k === 'try') H.playSpecs([C(P.at), spec(item(a), voicing(item(a), voicing(it, null)))]);
    else if (k === 'save') { const S = H.store.get('saved', []), e = document.querySelector('[data-bname]'), name = (e && e.value.trim()) || `Progression ${S.length + 1}`; P.name = name; const o = { name, items: P.items, key: P.key, mode: P.mode, groove: P.groove }, j = S.findIndex(x => x.name === name); if (j >= 0) S[j] = o; else S.unshift(o); H.store.set('saved', S); sync(); H.refresh(); H.toast(j >= 0 ? 'Updated.' : 'Saved.'); }
    else if (k === 'load') { const x = H.store.get('saved', [])[+a]; load(JSON.parse(JSON.stringify(x.items)), x.key, x.mode, x.name); P.groove = x.groove || P.groove; sync(); H.go(0); }
    else if (k === 'drop') { const S = H.store.get('saved', []), gone = S.splice(+a, 1)[0]; H.store.set('saved', S); H.refresh(); H.toast(`Deleted ${gone.name}. It’s still in the editor if you had it open.`); }
    else if (k === 'start') { const s = STARTERS[+a]; load(s[1].split(' ').map(x => item(x)), P.key, s[2], ''); H.go(0); }
  }
  function change2(k, v) {
    const it = sel();
    if (k === 'key') edit(() => { P.key = +v; }); else if (k === 'mode') edit(() => { P.mode = v; }, false);
    else if (k === 'groove') { P.groove = v; sync(); H.regroove(v); }
    else if (k === 'bass') edit(() => { touch(it); it.b = v || null; }); else if (k === 'v') { if (v !== 'fx') edit(() => { touch(it); it.v = v; }); } else if (k === 't') edit(() => { it.t = +v; }, false);
  }
  const modeOf = S => S.some(s => M.sd(s.root) === 0 && M.family(s) === 'min') ? 'min' : 'maj';
  window.Build = { modeOf, deck, tap, select: change2, fromLesson, formula, friction, change, TYPES, STARTERS, mk, item, voicing, spec, specs, setOf, get state() { return P; }, host: h => { H = h; } };
})();
