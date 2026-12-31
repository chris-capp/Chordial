/* Chordial lesson compiler. Compact lessons (content/weeks-*.js) name a chord, its voicing and
   its progressions; everything mechanical is worked out here: spelling, smooth voicings, each note's
   job in the chord and in the key, voice movement, interval content and the daily check.
   Output is an ordinary deck, so the app, MIDI export and tests treat it like any other.

   Chord syntax: "5:7b9" = degree:suffix, "4:/5" = slash bass, "1" = plain major, "X" = today's chord.
   Voicing syntax: roles above the chord's own root, bass first: "1 b7 3 b9 5". */
(function () {
  const T = window.Theory, DEG = T.DEG;
  // role -> [semitones, letter steps] above the chord root
  const ROLE = { '1': [0, 0], 'b9': [1, 1], '9': [2, 1], '2': [2, 1], '#9': [3, 1], 'b3': [3, 2], '3': [4, 2], '4': [5, 3], '11': [5, 3], '#11': [6, 3], 'b5': [6, 4], '5': [7, 4], '#5': [8, 4], 'b13': [8, 5], 'b6': [8, 5], '6': [9, 5], '13': [9, 5], '#6': [10, 5], 'bb7': [9, 6], 'b7': [10, 6], '7': [11, 6] };
  const PLAIN = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'];
  const sym = s => s.replace(/bb/g, '𝄫').replace(/b(?=\d)/g, '♭').replace(/#/g, '♯');
  const asc = s => s.replace(/𝄫/g, 'bb').replace(/♭/g, 'b').replace(/♯/g, '#');

  // A role above a root degree, spelled as a degree of the key
  function degOf(root, role) {
    const r = DEG[root], x = ROLE[role]; if (!r || !x) throw new Error(`Bad role ${role} on ${root}`);
    const semi = (r[0] + x[0]) % 12, step = (r[1] + x[1]) % 7;
    const hit = Object.keys(DEG).find(k => +k.replace(/\D/g, '') <= 7 && DEG[k][0] % 12 === semi && DEG[k][1] % 7 === step);
    return hit || PLAIN[semi];
  }

  // Suffix -> list of roles
  function roles(suffix) {
    let s = asc(suffix || '').replace(/[(),\s]/g, ''); const h = { 1: '1', 3: '3', 5: '5' };
    const eat = re => { const m = s.match(re); if (m) s = s.replace(re, ''); return m; };
    let m;
    if (eat(/^(°|dim)/)) { h[3] = 'b3'; h[5] = 'b5'; if (eat(/^7/)) h[7] = 'bb7'; }
    else if (eat(/^ø/)) { h[3] = 'b3'; h[5] = 'b5'; h[7] = 'b7'; eat(/^7/); if (eat(/^9/)) h[9] = '9'; if (eat(/^11/)) { h[9] = '9'; h[11] = '11'; } }
    else if (eat(/^m(?!aj)/)) h[3] = 'b3';
    if (eat(/^\+/)) h[5] = '#5';
    if (eat(/^5/)) delete h[3];
    if ((m = eat(/maj(7|9|11|13)/))) { h[7] = '7'; ext(m[1]); }
    else if (eat(/^6?9(?=$|[^0-9])/) && /69/.test(suffix)) { h[6] = '6'; h[9] = '9'; }
    else if (/^(9|11|13|7)/.test(asc(suffix || '').replace(/^(m|°|\+)/, '')) || (m = s.match(/^(9|11|13|7)/))) { m = asc(suffix).replace(/^(m|°|\+)/, '').match(/^(9|11|13|7)/); if (!h[7]) h[7] = 'b7'; ext(m[1]); eat(/^(9|11|13|7)/); }
    else if (eat(/^6/)) h[6] = '6';
    function ext(n) { if (+n >= 9) h[9] = '9'; if (n === '11') h[11] = '11'; if (n === '13') h[13] = '13'; }
    if (eat(/alt/)) { delete h[5]; h[9] = 'b9'; h['9x'] = '#9'; h[13] = 'b13'; }
    if (eat(/sus24/)) { delete h[3]; h[2] = '9'; h[4] = '4'; }
    if (eat(/sus4|sus$|sus(?=b)/)) { delete h[3]; h[4] = '4'; }
    if (eat(/sus2/)) { delete h[3]; h[2] = '9'; }
    while ((m = eat(/add(#11|b9|#9|b13|b6|b5|11|13|9|7|6|4|2|#5)/))) h['a' + m[1]] = m[1];
    if (eat(/b5/)) h[5] = 'b5';
    if (eat(/#5/)) h[5] = '#5';
    if (eat(/b9/)) h[9] = 'b9';
    if (eat(/#9/)) h['9x'] = '#9', h[9] === '9' && delete h[9];
    if (eat(/#11/)) h[11] = '#11';
    if (eat(/b13|b6/)) h[13] = 'b13';
    if (eat(/no3/)) delete h[3];
    if (eat(/no5/)) delete h[5];
    if (s) throw new Error(`Unread suffix "${s}" in "${suffix}"`);
    return Object.values(h);
  }

  function parse(str) {
    const m = str.match(/^((?:bb|b|#)?\d)(?::([^/]*))?(?:\/((?:bb|b|#)?\d))?$/);
    if (!m) throw new Error('Bad chord ' + str);
    const suf = m[2] || '';
    const label = `{${m[1]}}` + sym(suf).replace(/^dim/, '°').replace(/^69/, '6/9') + (m[3] ? `/{${m[3]}}` : '');
    return { root: m[1], suf, bass: m[3] || null, label: label === `{${m[1]}}` ? label + '^' : label };
  }
  const semiOf = d => DEG[d][0] % 12;
  const tok = (deg, midi) => `${deg}@${Math.round((midi - 60 - DEG[deg][0]) / 12)}`;
  const bassMidi = deg => { let m = 60 + semiOf(deg); while (m > 51) m -= 12; return m; };

  // Author's voicing: stack upward in the order written
  function stack(root, list) {
    const out = []; let prev = 0;
    list.forEach((r, i) => {
      const up = r[0] === '^'; if (up) r = r.slice(1); // ^ lifts the lowest note an octave, for close shapes
      const deg = degOf(root, r); let m;
      if (!i) m = bassMidi(deg) + (up ? 12 : 0); else { m = 48 + semiOf(deg); while (m < 52 || m <= prev) m += 12; }
      prev = m; out.push({ deg, midi: m, role: r });
    });
    while (out.length > 2 && out[out.length - 1].midi > 83 && out[1].midi - 12 > out[0].midi + 2) out.slice(1).forEach(n => { n.midi -= 12; });
    return out;
  }
  // Supporting chord: bass low, upper notes placed to move as little as possible from `prev`
  function lead(c, prev) {
    let rs = (c.roles || roles(c.suf)).map(r => ({ role: r, deg: degOf(c.root, r) }));
    const bassDeg = c.bass || c.root;
    if (rs.length > 5) rs = rs.filter(x => x.role !== '5');
    let up = rs.filter(x => semiOf(x.deg) !== semiOf(bassDeg)); if (up.length < 3) up = rs;
    up = up.slice().sort((a, b) => semiOf(a.deg) - semiOf(b.deg));
    const P = prev ? prev.slice(1).map(n => n.midi) : [57, 60, 64, 67]; let best = null;
    for (let k = 0; k < up.length; k++) for (let base = 50; base <= 72; base++) {
      const o = up.slice(k).concat(up.slice(0, k)); if ((base - semiOf(o[0].deg)) % 12) continue;
      const close = []; let m = base; o.forEach((x, i) => { if (i) { m++; while ((m - semiOf(x.deg)) % 12) m++; } close.push({ ...x, midi: m }); });
      const cands = [close]; if (close.length > 3) { const d = close.map(x => ({ ...x })); d[d.length - 2].midi -= 12; cands.push(d.sort((a, b) => a.midi - b.midi)); }
      cands.forEach(v => {
        const M = v.map(x => x.midi), near = (a, L) => Math.min(...L.map(b => Math.abs(a - b)));
        let cost = M.reduce((s, a) => s + near(a, P), 0) + P.reduce((s, a) => s + near(a, M), 0) + 0.3 * Math.abs(M[M.length - 1] - P[P.length - 1]);
        M.forEach(a => { if (a < 52) cost += (52 - a) * 2; if (a > 79) cost += (a - 79) * 2; });
        if (!best || cost < best.cost) best = { cost, v };
      });
    }
    let b = bassMidi(bassDeg); if (b >= best.v[0].midi) b -= 12;
    return [{ deg: bassDeg, midi: b, role: c.bass ? '' : '1' }, ...best.v];
  }

  /* ---------- plain-language jobs ---------- */
  const ROLE_NAME = { '1': 'root', 'b9': 'flat 9th', '9': '9th', '2': '2nd', '#9': 'sharp 9th', 'b3': 'minor 3rd', '3': 'major 3rd', '4': '4th', '11': '11th', '#11': 'sharp 11th', 'b5': 'flat 5th', '5': '5th', '#5': 'sharp 5th', 'b13': 'flat 13th', 'b6': 'flat 6th', '6': '6th', '13': '13th', '#6': 'augmented 6th', 'bb7': 'diminished 7th', 'b7': 'minor 7th', '7': 'major 7th' };
  const ROLE_JOB = { '1': 'Names the chord.', 'b9': 'Grinds one key above the root.', '9': 'Opens the chord out without changing its mood.', '2': 'Sits beside the root and blurs it.', '#9': 'Sounds like a minor 3rd laid over the chord: the bluesy bite.', 'b3': 'Makes it minor.', '3': 'Makes it major.', '4': 'Stands where the 3rd would be, so the chord hangs.', '11': 'Adds width and a floating, open feel.', '#11': 'Bright and lifted: the Lydian note.', 'b5': 'Takes away the solid 5th, so the chord wobbles.', '5': 'Support. The first note you can leave out.', '#5': 'Stretches the 5th upward and unsettles it.', 'b13': 'Dark weight leaning down on the 5th.', 'b6': 'Dark weight leaning down on the 5th.', '6': 'Sweetens it without the pull of a 7th.', '13': 'Warm colour on top.', '#6': 'Pushes outward, up to the next note, instead of sinking like a 7th.', 'bb7': 'Closes the ring of equal gaps.', 'b7': 'Loosens the chord so it wants to move on.', '7': 'One key below the root: the soft ache.' };
  const PULL = { '1': 'home', '#1': 'rises to {2}', 'b2': 'falls to {1}', '2': 'steps to {1} or {3}', '#2': 'rises to {3}', 'b3': 'the minor-key 3rd', '3': 'a home note', '4': 'leans down to {3}', '#4': 'rises to {5}', 'b5': 'falls to {4}', '5': 'a home note', '#5': 'rises to {6}', 'b6': 'falls to {5}', '6': 'relaxes to {5}', 'b7': 'falls to {6}', 'bb7': 'falls to {5}', '#6': 'rises to {7}', '7': 'rises to {1}', 'b1': 'falls to {b7}', 'b4': 'falls to {b3}', '#3': 'rises to {#4}' };
  const roleShow = r => sym(r === '1' ? 'R' : r);

  const SCALES = {
    ion: ['Major', '0 2 4 5 7 9 11'], dor: ['Dorian', '0 2 3 5 7 9 10'], phr: ['Phrygian', '0 1 3 5 7 8 10'], lyd: ['Lydian', '0 2 4 6 7 9 11'], mix: ['Mixolydian', '0 2 4 5 7 9 10'], aeo: ['Natural minor', '0 2 3 5 7 8 10'], loc: ['Locrian', '0 1 3 5 6 8 10'],
    mm: ['Melodic minor', '0 2 3 5 7 9 11'], hm: ['Harmonic minor', '0 2 3 5 7 8 11'], lydb7: ['Lydian dominant', '0 2 4 6 7 9 10'], alt: ['Altered', '0 1 3 4 6 8 10'], lydaug: ['Lydian augmented', '0 2 4 6 8 9 11'], mixb6: ['Mixolydian ♭6', '0 2 4 5 7 8 10'], phd: ['Phrygian dominant', '0 1 4 5 7 8 10'], locn2: ['Locrian natural 2', '0 2 3 5 6 8 10'], dorb2: ['Dorian ♭2', '0 1 3 5 7 9 10'], hmaj: ['Harmonic major', '0 2 4 5 7 8 11'],
    hw: ['Half-whole diminished', '0 1 3 4 6 7 9 10'], wh: ['Whole-half diminished', '0 2 3 5 6 8 9 11'], wt: ['Whole tone', '0 2 4 6 8 10'], aug: ['Augmented scale', '0 3 4 7 8 11'], blues: ['Blues', '0 3 5 6 7 10'], pent: ['Major pentatonic', '0 2 4 7 9'], mpent: ['Minor pentatonic', '0 3 5 7 10'], dhm: ['Double harmonic', '0 1 4 5 7 8 11'], lyds2: ['Lydian ♯2', '0 3 4 6 7 9 11'], ionaug: ['Major ♯5', '0 2 4 5 8 9 11'], dors4: ['Dorian ♯4', '0 2 3 6 7 9 10'], chr: ['Chromatic (any note)', '0 1 2 3 4 5 6 7 8 9 10 11']
  };
  const VIEW = { poly: 'Two chords at once', clas: 'Classical', jazz: 'Jazz', mode: 'Modal', line: 'Moving lines', over: 'Overtones', geo: 'Shape and symmetry', prod: 'Producer', film: 'Film and games', blues: 'Blues and gospel', stack: 'Stacks', pop: 'Pop and rock', ear: 'By ear' };

  function inside(notes) {
    const pcs = [...new Set(notes.map(n => semiOf(n.deg)))], c = [0, 0, 0, 0, 0, 0, 0];
    pcs.forEach((a, i) => pcs.slice(i + 1).forEach(b => { const d = Math.abs(a - b); c[Math.min(d, 12 - d)]++; }));
    return { size: pcs.length, rubs: c[1], tritones: c[6], fifths: c[5] };
  }
  // How each voice of a gets to b: nearest note, at most 4 keys away
  function moves(a, b) {
    return a.map(n => { const t = b.slice().sort((p, q) => Math.abs(p.midi - n.midi) - Math.abs(q.midi - n.midi))[0]; return { from: n.deg, to: t.deg, by: t.midi - n.midi }; }).filter(m => Math.abs(m.by) <= 2);
  }

  let cache = {}, LIST = [];
  function compile(L) {
    if (cache[L.i]) return cache[L.i];
    const X = parse(L.n), notes = stack(X.root, L.v.split(' ')), chords = {};
    const label = L.N || X.label.replace(/\^$/, '');
    const spec = (n, v, c) => ({ n, d: v.map(x => tok(x.deg, x.midi)), r: v.map(x => x.role || ''), root: (c || X).root, bass: (c || X).bass });
    chords[L.i] = chords.X = spec(label, notes);
    let pn = 0;
    const prog = (str, swap) => {
      const items = str.trim().split(/\s+/), id = 'p' + (pn++), at = Math.max(0, items.indexOf('X')), v = [];
      const cs = items.map(s => s === 'X' ? (swap ? parse(swap) : null) : parse(s));
      v[at] = cs[at] ? lead(cs[at], notes) : notes;
      for (let i = at + 1; i < cs.length; i++) v[i] = cs[i] ? lead(cs[i], v[i - 1]) : notes;
      for (let i = at - 1; i >= 0; i--) v[i] = cs[i] ? lead(cs[i], v[i + 1]) : notes;
      return { seq: v.map((x, i) => { const k = `${id}_${i}`; chords[k] = spec(cs[i] ? cs[i].label.replace(/\^$/, '') : label, x, cs[i]); return k; }), v, at, names: cs.map(c => c ? c.label : label) };
    };
    const plain = prog('X', L.x), plainName = parse(L.x).label;
    chords.maj = chords[plain.seq[0]];
    const go = L.g.map(([p, text]) => { const r = prog(p); if (r.v.length < 2) return { ...r, text, voices: [], from: 0 }; return { ...r, text, voices: r.at < r.v.length - 1 ? moves(r.v[r.at], r.v[r.at + 1]) : moves(r.v[r.at - 1], r.v[r.at]) , from: r.at < r.v.length - 1 ? r.at : r.at - 1 }; });
    const loop = prog(L.p), dry = prog(L.p, L.x);
    const rows = notes.map((n, i) => ({ i, deg: n.deg, role: roleShow(n.role), name: i === 0 && X.bass ? 'bass note' : ROLE_NAME[n.role], job: i === 0 && X.bass ? 'Sits under the chord and changes how you hear all of it.' : ROLE_JOB[n.role], pull: PULL[n.deg] || '' }))
      .filter((r, i, a) => a.findIndex(q => q.deg === r.deg) === i);
    const views = L.l.map(([k, text, at], i) => {
      let seq = null;
      if (at) { chords[`v${i}a`] = spec('Lower', notes.slice(0, at)); chords[`v${i}b`] = spec('Upper', notes.slice(at)); seq = [`v${i}a`, `v${i}b`, 'X']; }
      return { h: VIEW[k], text, seq, at };
    });
    const sc = SCALES[L.s], r0 = semiOf(X.root), scale = { name: sc[0], pcs: sc[1].split(' ').map(x => (+x + r0) % 12), root: X.root };
    return (cache[L.i] = {
      v2: true, id: L.i, day: L.day, week: L.week, theme: L.theme, teaser: L.feel, name: label, full: L.f, named: !!L.N, formula: rows.map(r => r.deg).join(' '),
      hero: chords.X, chords, topics: [
        ['hear', 'Hear'], ['inside', 'Inside'], ['moves', 'Moves'], ['views', 'Views'], ['use', 'Use'], ['check', 'Check']
      ].map(([id, t]) => ({ id, t, layers: [{ tier: 'surface', screens: [{ k: 'l_' + id }] }] })),
      L: { feel: L.feel, why: L.why, plain: { seq: plain.seq, name: plainName }, rows, src: { x: L.n, v: L.v, N: L.N, loop: L.p, go: L.g.map(g => g[0]) }, self: { seq: ['X'] }, ab: { seq: [plain.seq[0], 'X'] }, inside: inside(notes), go, views, use: L.u, loop, dry, groove: L.b, scale, root: X.root },
      progs: [{ h: 'Today’s loop', seq: loop.seq }, ...go.map((m, i) => ({ h: `Move ${i + 1}`, seq: m.seq }))],
      quiz: quiz(L, { label, rows, go, plain, chords, sc }), atlas: [], rel: {}, vault: {}, nodes: {}
    });
  }

  /* ---------- the daily check: could you use it? Every answer is worked out from the notes ---------- */
  function quiz(L, c) {
    let r = L.day * 7919; const M = window.Mech, rnd = n => (r = (r * 1103515245 + 12345) >>> 0, (r >>> 8) % n);
    const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    // One right answer and two wrong ones; null when the lesson can't support a fair question
    const ask = (q, good, bad, w) => { bad = [...new Set(bad)].filter(x => x !== good).slice(0, 2); if (bad.length < 2) return null; const o = mix([good, ...bad]); return { q: q[0].toUpperCase() + q.slice(1), o, a: o.indexOf(good), w }; };
    const mk = str => { const p = parse(str), v = lead(p, null); return { n: p.label.replace(/\^$/, ''), d: v.map(x => tok(x.deg, x.midi)), r: v.map(x => x.role), root: p.root, bass: p.bass }; };
    const chordTok = n => n.replace(/^(\{[^}]*\})$/, '$1^');
    const roman = n => T.fmt(T.KEYS[0], n, { names: 'numerals', ctx: 'chord' });

    function about(L) {
      const X = parse(L.n), v = stack(X.root, L.v.split(' ')), sp = { n: L.N || X.label.replace(/\^$/, ''), d: v.map(x => tok(x.deg, x.midi)), r: v.map(x => x.role), root: X.root, bass: X.bass };
      const name = /\{/.test(sp.n) ? chordTok(sp.n) : `this chord (${L.f})`, base = roles(parse(L.x).suf).map(x => ROLE[x][0] % 12), tones = M.tones(sp).map((t, i, a) => (t.role === '6' && a.some(x => x.semi > 9) ? { ...t, role: '13' } : t)), has = s => tones.some(t => t.semi === s), pcs = tones.map(t => semiOf(t.deg)), mode = /(^|\s)1:(m(?!aj)|ø|°)/.test(L.p + ' ' + L.g[0][0]) || /^(m(?!aj)|ø)/.test(X.suf) && X.root === '1' ? 'min' : 'maj';
      const want = M.next(sp, mode).filter(x => x[1] === 3), out = {}, RANK = ['#11', '#9', 'b9', 'b13', '#5', 'b5', 'b6', '11', '4', '13', '9', '2', '6', 'bb7', '7', 'b7'],
        special = tones.filter(t => RANK.includes(t.role)).sort((a, b) => base.includes(a.semi) - base.includes(b.semi) || RANK.indexOf(a.role) - RANK.indexOf(b.role))[0]; // the note you’d choose this chord for
      // 1. Where to go
      out.next = () => {
        const good = want[0]; if (!good || M.family(sp) === 'open') return null; const g = mk(good[0]);
        // The lesson's own moves are never marked wrong, and a chord with its own name must agree with its lesson
        const own = L.g.map(([p]) => { const s = p.trim().split(/\s+/), t = s[s.indexOf('X') + 1]; return t && t !== 'X' ? M.heard(mk(t)).root : -1; });
        const after = L.g.flatMap(([p]) => p.trim().split(/\s+/).slice(p.trim().split(/\s+/).indexOf('X') + 1)).filter(t => t !== 'X').map(t => M.heard(mk(t)).root);
        if (!/\{/.test(sp.n) && !after.includes(M.heard(g).root)) return null;
        const bad = mix(['1:maj9', '2:m9', '3:m7', '4:maj9', '5:13', '6:m9', 'b7:9', 'b3:maj9', '7:ø7']).map(mk).filter(b => M.expect(sp, b, mode, mk).level === 0 && !own.includes(M.heard(b).root) && M.heard(b).root !== M.heard(g).root && M.heard(b).root !== M.heard(sp).root);
        return ask(`You’re on ${name} and want the next chord to feel inevitable. Where do you go?`, chordTok(g.n), bad.map(b => chordTok(b.n)), good[2]);
      };
      // 2. How to get there by hand
      out.slide = () => {
        const seq = L.g[0][0].trim().split(/\s+/), at = seq.indexOf('X'), to = seq[at + 1]; if (!to || to === 'X') return null; const b = mk(to), k = M.link(sp, b); if (!k.half.length || M.heard(b).root === M.heard(sp).root) return null;
        const B = M.tones(b).map(t => semiOf(t.deg)), h = k.half[rnd(k.half.length)], say = (f, t, up) => `{${f}} ${up ? 'up' : 'down'} to {${t}}`, bad = [];
        mix(tones).forEach(t => [1, 11].forEach(d => { const x = (semiOf(t.deg) + d) % 12; if (!B.includes(x) && !pcs.includes(x)) bad.push(say(t.deg, PLAIN[x], d === 1)); }));
        const one = []; bad.forEach(x => { if (!one.some(y => y.split(' ')[0] === x.split(' ')[0])) one.push(x); });
        return ask(`You’re moving from ${name} to ${chordTok(b.n)}. Which semitone slide makes the change smooth?`, say(h.from.deg, h.to.deg, h.by > 0), one, `{${h.to.deg}} is the ${sym(h.to.role === '1' ? 'root' : h.to.role)} of ${chordTok(b.n)}. The other two would land outside it.`);
      };
      // 3. What to change in a plain loop
      out.change = () => {
        const p = parse(L.x); if (L.x === L.n || X.bass || p.bass || p.root !== X.root) return null; const S0 = roles(p.suf).map(x => ROLE[x][0] % 12), add = tones.filter(t => !S0.includes(t.semi)), S1 = tones.map(t => t.semi), gone = roles(p.suf).filter(x => !S1.includes(ROLE[x][0] % 12) && (x !== '5' || add.some(t => t.role === 'b5' || t.role === '#5')));
        if (!add.length || add.length > 2 || gone.length > 1) return null; const list = a => a.map(t => `{${t.deg}} (the ${sym(t.role)})`).join(' and ');
        const g = gone.length ? { deg: degOf(X.root, gone[0]), role: gone[0] } : null, act = a => (g ? `Swap {${g.deg}} (the ${sym(g.role)}) for ${list(a)}` : `Add ${list(a)}`);
        const other = mix(['b9', '9', '#9', '11', '#11', 'b13', '13', 'b7', '7', '6', '4', '#5', 'b5']).filter(x => { const s = ROLE[x][0] % 12; return !S1.includes(s) && !S0.includes(s); }).filter((x, i, a) => a.findIndex(y => ROLE[y][0] % 12 === ROLE[x][0] % 12) === i).map(x => ({ deg: degOf(X.root, x), role: x }));
        const bad = []; for (let i = 0; i + add.length <= other.length; i += add.length) { const pick = other.slice(i, i + add.length); if (new Set(pick.map(x => semiOf(x.deg))).size === pick.length) bad.push(act(pick)); }
        const top = add[add.length - 1], job = ROLE_JOB[top.role === '4' && tones.some(t => t.role === '3' || t.role === 'b3') ? '11' : top.role] || '';
        return ask(`Your loop has a plain ${parse(L.x).label} and you want ${name} instead. What do you do?`, act(add), bad, `That’s the ${sym(top.role)}. ${job}`);
      };
      // 4. The same chord in another track
      out.key = () => {
        if (!/\{/.test(sp.n) || X.bass) return null; const root = X.root !== '1', odd = x => Math.abs(x.acc) === 2 || ['F♭', 'C♭', 'E♯', 'B♯'].includes(x.name), t = root ? null : special || tones.find(x => x.role === '5'); if (!root && !t) return null;
        const deg = root ? X.root : t.deg, k = mix([1, 2, 3, 4, 5, 7, 8, 9, 10]).map(i => T.KEYS[i]).find(k => !odd(T.spell(k, deg))), good = T.spell(k, deg), bad = mix(['1', '2', 'b3', '3', '4', '5', 'b6', '6', 'b7', '7']).map(d => T.spell(k, d)).filter(x => x.pc !== good.pc && !odd(x) && (root || !pcs.map(p => (p + T.keyPc(k)) % 12).includes(x.pc))).map(x => x.name);
        const semis = semiOf(deg);
        return ask(root ? `Your next track is in ${k.n} and you want ${roman(sp.n)} there. Which note do you build it on?` : `Your next track is in ${k.n} and you want ${roman(sp.n)} there. Which note is its ${sym(t.role)}?`, good.name, bad, root ? `${T.romanNote(deg)} is ${semis} semitone${semis === 1 ? '' : 's'} above ${k.n}, in any key.` : `The ${sym(t.role)} sits ${semis} semitones above the root, wherever you play it.`);
      };
      // 5. What to play over it
      out.over = () => {
        const S = tones.map(t => t.semi), sc = SCALES[L.s], lacks = k => tones.find(t => !SCALES[k][1].split(' ').map(Number).includes(t.semi)); if (L.s === 'chr') return null;
        const bad = mix(['ion', 'dor', 'mix', 'aeo', 'lyd', 'alt', 'wt', 'phr', 'mm']).filter(k => k !== L.s && lacks(k)), miss = bad[0] && lacks(bad[0]);
        return miss && S.length > 2 ? ask(`You’re writing a lead line over ${name}. Which scale contains every note of the chord?`, sc[0], bad.map(k => SCALES[k][0]), `${sc[0]} fits, starting from {${X.root}}. ${SCALES[bad[0]][0]} has no {${miss.deg}}, the chord’s ${sym(miss.role === '1' ? 'root' : miss.role)}.`) : null;
      };
      // 6. What to leave out
      out.drop = () => {
        const f = tones.find(t => t.role === '5'), t3 = tones.find(t => t.role === '3' || t.role === 'b3'); if (!f || !t3 || !special || tones.length < 5 || X.bass || v[0].role !== '1') return null;
        const say = t => `{${t.deg}}, the ${sym(t.role)}`;
        return ask(`${name} sounds crowded in your mix, and the bass already has {${X.root}}. Which note do you take out first?`, say(f), [say(t3), say(special)], `The 5th only adds support. The ${sym(t3.role)} decides whether it’s major or minor, and the ${sym(special.role)} is why you picked this chord.`);
      };
      // 7. What the melody can lean on
      out.hold = () => {
        const near = PLAIN.map((d, x) => ({ d, x })).filter(o => !pcs.includes(o.x) && pcs.some(p => (p + 1) % 12 === o.x || (p + 11) % 12 === o.x)).sort((a, b) => pcs.some(p => (p + 1) % 12 === b.x) - pcs.some(p => (p + 1) % 12 === a.x)).slice(0, 4);
        const calm = tones.filter(t => t.semi && !tones.some(u => [1, 11].includes((u.semi - t.semi + 12) % 12))), safe = calm.length ? calm[rnd(calm.length)] : tones[tones.length - 1];
        return ask(`The singer wants to hold one long note over ${name}. Which is safest?`, `{${safe.deg}}`, mix(near).map(o => `{${o.d}}`), `{${safe.deg}} is already in the chord. The other two sit one semitone from a chord note, so they grind when held. Pass through them instead.`);
      };
      return out;
    }
    const mine = about(L), out = [], take = f => { const q = f && f(); if (q) out.push(q); return !!q; };
    take(mine.next); const rest = ['change', 'slide', 'key', 'over', 'drop', 'hold'], from = L.day % rest.length;
    for (let i = 0; i < rest.length && out.length < 3; i++) take(mine[rest[(from + i) % rest.length]]);
    // one from memory: a week ago, or yesterday
    const old = LIST.find(x => x.day === L.day - 7) || LIST.find(x => x.day === L.day - 1);
    if (old) { const o = about(old), q = [o.next, o.slide, o.change, o.hold, o.over, o.key, o.drop].map((f, i, a) => a[(i + L.day) % a.length]).reduce((g, f) => g || f(), null); if (q) out.push({ ...q, q: `From Day ${old.day}. ${q.q}` }); }
    return out;
  }

  // Weeks register themselves; days run on from Day 15
  window.WEEKS = [];
  window.WEEK = (theme, about, lessons) => {
    const week = WEEKS.length + 1; WEEKS.push({ week, theme, about });
    lessons.forEach(L => {
      L.week = week; L.theme = theme; L.day = 15 + LIST.length; LIST.push(L);
      const lite = { id: L.i, day: L.day, week, theme, teaser: L.feel, name: L.N || parse(L.n).label.replace(/\^$/, ''), full: L.f, lesson: L };
      (window.DECKS = window.DECKS || []).push(lite);
    });
  };
  // A chord's notes counted from its own root, read from its label: "{5}7♭9" gives 1 3 5 ♭7 ♭9
  function relative(label) {
    const m = asc(String(label)).replace('6/9', '69').match(/^\{([b#]*\d)\}([^{/]*)\^?(?:\/\{[b#]*\d\}\^?)?$/); if (!m) return '';
    const s = m[2].replace(/\^$/, ''); let list; if (s === '°7(maj7)') return inOrder(['1', 'b3', 'b5', 'bb7', '7']); try { list = /^\(([^a-z]*,.*|[b#]?\d+)\)$/.test(s) ? ['1', ...s.slice(1, -1).split(',')] : roles(s); } catch (e) { return ''; }
    return inOrder(list);
  }
  const inOrder = list => [...new Set(list)].sort((a, b) => a.replace(/\D/g, '') - b.replace(/\D/g, '') || ROLE[a][0] - ROLE[b][0]).map(sym).join(' ');
  window.Lesson = { relative, inOrder, compile: d => (d.lesson ? compile(d.lesson) : d), parse, roles, stack, lead, tok, degOf, bassMidi, ROLE_NAME, ROLE_JOB, ROLE, SCALES, semiOf };
})();
/* Row format used by content/weeks-*.js:
   [id, chord, full name, voicing, scale, feel, why, [[progression, text]…], [[view, text, split?]…], [steps…], loop, groove, plain version, display name?] */
window.R = a => ({ i: a[0], n: a[1], f: a[2], v: a[3], s: a[4], feel: a[5], why: a[6], g: a[7], l: a[8], u: a[9], p: a[10], b: a[11], x: a[12], N: a[13] });
