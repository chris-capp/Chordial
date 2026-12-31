/* Mechanics: what a chord is made of, how one chord becomes the next, and what the ear expects.
   Works on chord specs {n, d:['deg@oct'], r:[roles], root, bass} so lessons and Build share it.
   Convention everywhere: plain numbers count from the chord's root, Roman numerals from the key. */
(function () {
  const T = window.Theory, DEG = T.DEG, PLAIN = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'];
  const sd = d => ((DEG[d][0] % 12) + 12) % 12, mod = n => ((n % 12) + 12) % 12;
  const sym = s => String(s).replace(/bb/g, '𝄫').replace(/b(?=\d)/g, '♭').replace(/#/g, '♯');

  // Name a distance above the root, given the other notes in the chord
  function roleAt(semi, set) {
    const has = n => set.includes(n), third = has(4) || has(3);
    return ['1', 'b9', '9', has(4) ? '#9' : 'b3', '3', third ? '11' : '4', has(7) ? '#11' : 'b5', '5', has(7) ? 'b13' : '#5', has(10) || has(11) ? '13' : has(3) && has(6) && !has(7) ? 'bb7' : '6', 'b7', '7'][semi];
  }
  function notes(sp) {
    const raw = sp.d.map((t, i) => { const [deg, o] = t.split('@'); return { deg, role: (sp.r && sp.r[i]) || '', midi: 60 + DEG[deg][0] + 12 * (+o || 0) }; });
    const set = raw.map(n => mod(sd(n.deg) - sd(sp.root)));
    raw.forEach((n, i) => { n.semi = set[i]; if (!n.role) n.role = roleAt(n.semi, set); });
    return raw.sort((a, b) => a.midi - b.midi);
  }
  // One entry per different note, in order above the root
  function tones(sp) { const out = []; notes(sp).forEach(n => { if (!out.some(x => x.semi === n.semi)) out.push(n); }); return out.sort((a, b) => a.semi - b.semi); }
  function gaps(sp) { const s = tones(sp).map(n => n.semi); return s.map((x, i) => (i + 1 < s.length ? s[i + 1] : 12 + s[0]) - x); }
  // Pairs that create friction or pull, as actually voiced
  function pairs(sp) {
    const N = notes(sp), out = [], seen = new Set();
    N.forEach((a, i) => N.slice(i + 1).forEach(b => {
      const g = b.midi - a.midi, c = mod(g), key = [a.semi, b.semi].sort().join(); if (![1, 6, 11].includes(c)) return;
      const kind = c === 6 ? 'tritone' : c === 11 ? 'maj7' : g === 1 ? 'semi' : 'b9', rank = { tritone: 0, semi: 1, b9: 2, maj7: 3 }[kind];
      if (seen.has(key)) { const o = out.find(x => x.key === key); if (rank < o.rank) Object.assign(o, { kind, rank, gap: g, a, b }); return; }
      seen.add(key); out.push({ key, kind, rank, gap: g, a, b });
    }));
    return out.sort((x, y) => x.rank - y.rank);
  }

  // The root the ear hears: a slash bass that isn't a chord tone takes over
  function heard(sp) {
    const S = tones(sp).map(n => n.semi), r = sd(sp.root);
    if (sp.bass) { const b = mod(sd(sp.bass) - r); if (![0, 3, 4, 6, 7, 8].includes(b)) return { root: sd(sp.bass), S: S.map(x => mod(x - b)) }; }
    return { root: r, S };
  }
  function family(sp) {
    const { S } = heard(sp), h = n => S.includes(n);
    if (h(3) && h(6) && !h(7) && !h(4)) return h(10) ? 'hdim' : 'dim';
    if (h(4) && h(10)) return 'dom';
    if (h(4) && h(8) && !h(7) && !h(9)) return 'aug';
    if (h(4)) return 'maj'; if (h(3)) return 'min';
    if (h(5) || h(2)) return h(10) ? 'domsus' : 'sus';
    return 'open';
  }
  const HOME = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10] };
  // 0 = home, 10 = as tense as it gets. A rule of thumb: distance from home, tritones, rubs, notes outside the key.
  function tension(sp, mode) {
    const { root } = heard(sp), P = pairs(sp), key = HOME[mode === 'min' ? 'min' : 'maj'];
    const base = mode === 'min' ? [0, 5.5, 3.5, 2, 4.5, 3, 6, 4.5, 3, 4, 3.5, 6] : [0, 5.5, 3.5, 3.5, 2.5, 3, 6, 4.5, 4, 2, 4, 6];
    const out = tones(sp).filter(n => !key.includes(sd(n.deg))).length;
    const v = base[root] + 1.3 * P.filter(p => p.kind === 'tritone').length + 0.6 * P.filter(p => p.kind === 'semi' || p.kind === 'b9').length + 0.2 * P.filter(p => p.kind === 'maj7').length + 0.4 * out;
    return Math.max(0, Math.min(10, Math.round(v * 10) / 10));
  }
  const tenseWord = v => v < 1.5 ? 'settled' : v < 3.6 ? 'gently away' : v < 5.4 ? 'leaning' : v < 7.2 ? 'tense' : 'very tense';

  const ROOTMOVE = {
    0: ['The root stays', 'Only the colour changes. The floor is still, so every note that moves above it is easy to hear.'],
    1: ['Up 1 semitone', 'The smallest step up there is. It feels like a push into the new chord.'],
    2: ['Up 2 semitones, a whole step', 'Climbing. Neighbouring roots usually share few notes, so it sounds like a clear new place.'],
    3: ['Up 3 semitones, a minor 3rd', 'A change of light more than a change of place.'],
    4: ['Up 4 semitones, a major 3rd', 'A change of light. If the new chord has notes from outside the key, it sounds cinematic.'],
    5: ['Up 5 semitones, a 4th (the same as down a 5th)', 'The strongest root move in tonal music. The old root is the 5th of the new one, so it sounds like a question being answered.'],
    6: ['6 semitones, a tritone', 'As far as a root can travel. It is usually held together by shared notes higher up.'],
    7: ['Up 7 semitones, a 5th (the same as down a 4th)', 'The strongest move in reverse: it opens outward or relaxes instead of arriving.'],
    8: ['Down 4 semitones, a major 3rd', 'A drop into deeper colour. With simple chords one or two notes can stay put.'],
    9: ['Down 3 semitones, a minor 3rd', 'A soft slide to a close relative.'],
    10: ['Down 2 semitones, a whole step', 'Stepping back. Common in rock, folk and modal music, where nothing needs to resolve.'],
    11: ['Down 1 semitone', 'The bass slides in from just above, which can pull as hard as a 5th.']
  };
  const rootMove = (a, b) => { const by = mod(heard(b).root - heard(a).root); return { by, name: ROOTMOVE[by][0], text: ROOTMOVE[by][1] }; };

  // Pair the voices the way the lights on the keyboard do: closest first, one to one
  function voices(a, b) {
    const A = notes(a), B = notes(b), P = []; A.forEach((x, i) => B.forEach((y, j) => P.push([Math.abs(x.midi - y.midi), i, j]))); P.sort((x, y) => x[0] - y[0]);
    const ua = new Set(), ub = new Set(), out = [];
    P.forEach(([d, i, j]) => { if (ua.has(i) || ub.has(j) || d > 9) return; ua.add(i); ub.add(j); out.push({ from: A[i], to: B[j], by: B[j].midi - A[i].midi }); });
    A.forEach((x, i) => { if (!ua.has(i)) out.push({ from: x, to: null, by: 0 }); }); B.forEach((y, j) => { if (!ub.has(j)) out.push({ from: null, to: y, by: 0 }); });
    return out.sort((x, y) => (x.from || x.to).midi - (y.from || y.to).midi);
  }
  // By note name, ignoring octaves: what is shared, and what can slide by one semitone
  function link(a, b) {
    const A = tones(a), B = tones(b), shared = A.filter(x => B.some(y => sd(y.deg) === sd(x.deg))), half = [];
    A.forEach(x => { if (shared.includes(x)) return; B.forEach(y => { if (A.some(z => sd(z.deg) === sd(y.deg))) return; const d = mod(sd(y.deg) - sd(x.deg)); if ((d === 1 || d === 11) && !half.some(h => h.from === x || h.to === y)) half.push({ from: x, to: y, by: d === 1 ? 1 : -1 }); }); });
    return { shared, half };
  }

  // Notes a sentence says are in the starting chord: "{4} falls…", "keeps {1}", "{1} and {b3} stay", "with {b3} held"
  function claims(s) {
    const out = [], t = '\\{([b#]?\\d)\\}';
    for (const re of [`${t},? (?:keeps )?(?:rises|falls|rising|rise|still rises|stays|pushes)`, `keeps ${t}`, `${t} and ${t} stay`, `with ${t} held`]) for (const m of s.matchAll(new RegExp(re, 'g'))) out.push(...m.slice(1).filter(Boolean));
    return out;
  }

  /* ---------- expectation ---------- */
  const Q = { maj: ['maj9', 'maj9', 'm9', 'maj9', 'm7', 'maj9', 'ø7', '9', 'maj9', 'm9', '9', 'ø7'], min: ['m9', 'maj9', 'ø7', 'maj9', 'm7', 'm9', 'ø7', '7b9', 'maj9', 'ø7', '9', '°7'] };
  // What usually follows a chord: [chord, strength 3..1, reason]. Common practice, not law.
  function next(sp, mode) {
    const { root, S } = heard(sp), f = family(sp), has = n => S.includes(n), out = [], m = mode === 'min' ? 'min' : 'maj', at = n => PLAIN[mod(root + n)], T1 = m === 'min' ? '1:m9' : '1:maj9';
    const add = (r, q, w, why) => { const c = q === '' ? r : `${r}:${q}`; if (!out.some(o => o[0] === c)) out.push([c, w, why]); }, dia = r => Q[m][sd(r)];
    const tok = n => `{${PLAIN[mod(root + n)]}}`;
    if (tones(sp).some(n => n.role === '#6')) { // augmented sixth: the outer notes push apart onto one note
      add(at(-1), '7', 3, `${tok(10)} rises one semitone to ${tok(11)}, and ${tok(0)} falls one semitone to ${tok(11)}. They push outward onto the same note.`);
    } else if (f === 'dom') {
      const t = at(5), dark = has(1) || has(8), q = t === '1' ? (m === 'min' ? 'm9' : 'maj9') : dark && !['4', 'b6', 'b3', 'b7'].includes(t) ? 'm9' : /^(7b9|9)$/.test(dia(t)) ? '9' : /ø|°/.test(dia(t)) ? 'm9' : dia(t);
      if (root === 10) add('1', m === 'min' ? 'm9' : 'maj9', 3, 'The backdoor. {b6} falls a semitone to {5}, and {b7} rises a whole step to {1}.');
      add(t, q, root === 10 ? 2 : 3, `Its 3rd, ${tok(4)}, rises one semitone to ${tok(5)}. Its 7th, ${tok(10)}, falls ${/^m(?!aj)/.test(q) ? 'a whole step' : 'one semitone'} to ${tok(/^m(?!aj)/.test(q) ? 8 : 9)}. Two pulls close on one chord.${/^maj/.test(q) ? ` (In a major 7th or 9th chord, ${tok(4)} can also stay put and glow there as the 7th.)` : ''}`);
      if (root === 7) { add('6', 'm9', 2, 'The deceptive move: {7} still rises to {1}, but {6} is in the bass, so home arrives with someone else sitting in it.'); add('b6', 'maj9', 1, '{5} pushes up one semitone to {b6}. A bigger surprise than {6}m, borrowed from minor.'); }
      if (root === 5) add('1', m === 'min' ? 'm9' : '9', 3, 'The blues move. {4}7 is colour here, so it falls back to {1} and does not chase {b7}.');
      const s = at(-1); add(s, s === '1' ? (m === 'min' ? 'm9' : 'maj9') : /^(7b9|9)$/.test(dia(s)) ? '9' : /ø|°/.test(dia(s)) ? 'm9' : dia(s), root === 1 ? 3 : 2, `The same tritone, ${tok(4)} and ${tok(10)}, also belongs to the dominant six semitones away. So the root can slide down one semitone.`);
    } else if (f === 'domsus') {
      add(at(0), '13', 3, `The hanging 4th, ${tok(5)}, falls one semitone to the 3rd, ${tok(4)}. The sus lets go but the chord still wants to move.`);
      const t = at(5); add(t, t === '1' ? (m === 'min' ? 'm9' : 'maj9') : /^m/.test(dia(t)) && !/ø|°/.test(dia(t)) ? dia(t) : 'maj9', 3, `Straight home without the 3rd: ${tok(5)} is already the new root, so nothing has to resolve. Softer than a normal dominant.`);
    } else if (f === 'dim') {
      [1, 4, 7, 10].forEach((n, i) => { const t = at(n), q = /^(7b9|9)$/.test(dia(t)) ? '' : /ø|°/.test(dia(t)) ? 'm7' : dia(t); if (t === '1' || i < 2) add(t, q, t === '1' || !i ? 3 : 2, `${tok(n - 1)} rises one semitone to ${tok(n)}. Every note of a diminished chord can act as a leading note like this.`); });
    } else if (f === 'hdim') {
      add(at(5), '7b9', 3, `Heard as the ii of a minor key: ${tok(10)} falls one semitone to ${tok(9)}, and ${tok(6)} waits to become the ♭9.`);
      add(at(1), ['1', '4'].includes(at(1)) && m === 'maj' ? 'maj9' : /^m/.test(dia(at(1))) ? dia(at(1)) : 'm9', root === 11 ? 3 : 1, `The root itself, ${tok(0)}, rises one semitone.`);
    } else if (f === 'aug') {
      add(at(5), at(5) === '1' && m === 'min' ? 'm9' : 'maj9', 3, `The raised 5th, ${tok(8)}, keeps rising one semitone to ${tok(9)}, and the 3rd rises one semitone to the new root.`);
      add(at(9), 'm7', 2, `${tok(8)} rises one semitone and the other two notes stay.`); add(at(0), '6', 2, `The raised 5th carries on up: 5, ♯5, 6.`);
    } else if (f === 'sus' || f === 'open') {
      add(at(0), has(5) || f === 'open' ? (['2', '3', '6'].includes(at(0)) || (m === 'min' && ['1', '4'].includes(at(0))) ? 'm' : '') : dia(at(0)), 3, f === 'open' ? 'There is no 3rd, so the ear is waiting to learn whether this is major or minor.' : `The hanging note settles onto the 3rd${has(5) ? `: ${tok(5)} falls to it` : ''}. The root need not move at all.`);
      if (root) add('1', m === 'min' ? 'm9' : 'maj9', 2, 'Or let the whole chord settle at home.');
    } else {
      const G = m === 'min' ? {
        0: [['4', 'm9', 2, 'Home has no pull of its own, so you choose. {4}m keeps {1} and stays dark.'], ['b6', 'maj9', 2, '{1} and {b3} stay. Only the floor drops.'], ['5', '7b9', 2, 'Sets up tension straight away: {b7} rises to {7}, the note that points home.']],
        3: [['b6', 'maj9', 3, 'Up a 4th, the strongest root move, with {b3} held.'], ['4', 'm9', 2, 'A step up into the dark side.']],
        5: [['5', '7b9', 3, 'From the away chord to the pulling one. {1} falls one semitone to {7}.'], ['1', 'm9', 2, '{b6} falls one semitone to {5}.'], ['b7', '9', 2, 'Up a 4th, toward {b3} major.']],
        8: [['b7', '9', 2, 'The climb: {b6}, {b7}, {1}.'], ['5', '7b9', 3, 'The bass falls one semitone onto {5}, the strongest set-up for home.'], ['4', 'm9', 1, 'A soft slide to a close relative.']],
        10: [['1', 'm9', 3, 'A whole step up to home, with no leading note. Modal and proud.'], ['b3', 'maj9', 3, 'Up a 4th, to the relative major.'], ['b6', 'maj9', 2, 'Stepping down.']]
      } : {
        0: [['4', 'maj9', 2, 'Home has no pull of its own, so you choose. {4} keeps {1} and opens outward.'], ['6', 'm9', 2, 'Most notes stay. The light changes.'], ['2', 'm9', 2, 'Everything steps up: the start of a journey back.'], ['5', '9sus4', 1, 'Straight to the edge of home.']],
        2: [['5', '13', 3, 'The ii to V move. {1} falls one semitone to {7}, while {4} stays and turns into the 7th.'], ['b2', '9', 2, 'The bass slides down by semitones instead: {2}, {b2}, {1}.'], ['4', 'maj9', 1, 'Same notes, warmer floor.']],
        4: [['6', 'm9', 3, 'Up a 4th, the strongest root move.'], ['4', 'maj9', 2, 'The bass rises one semitone and the notes above barely move.'], ['b3', '°7', 1, 'A semitone slide on the way down to {2}m.']],
        5: [['5', '13', 2, 'Away, then pulling: the set-up for home.'], ['1', 'maj9', 2, 'The “amen”: {4} falls one semitone to {3}.'], ['4', f === 'min' ? 'm6' : 'm9', 2, '{6} falls one semitone to {b6}: same root, sudden shadow.'], ['3', 'm7', 2, 'One semitone down, the start of a long descent.']],
        7: [['1', 'maj9', 3, '{7} rises one semitone to {1}. The most expected move there is.'], ['6', 'm9', 2, 'The deceptive move: {7} still rises to {1}, but the bass goes to {6}.'], ['4', 'maj9', 1, 'Backing away from home. A rock move more than a classical one.']],
        9: [['2', 'm9', 3, 'Up a 4th, and onward around the circle.'], ['4', 'maj9', 2, 'Most of the chord can stay. The floor drops and it brightens.'], ['5', '9sus4', 1, 'A step down toward the edge of home.']],
        3: [['b6', 'maj9', 3, 'Up a 4th, further into borrowed light.'], ['4', 'maj9', 2, 'A bold step up, common in rock.'], ['2', 'm9', 1, 'One semitone down in the bass, back into the key.']],
        8: [['b7', '', 3, 'The heroic climb: {b6}, {b7}, {1}.'], ['5', '7b9', 2, 'The bass falls one semitone onto {5}.'], ['1', 'maj9', 2, '{b6} falls one semitone to {5}, and {b3} rises one to {3}.']],
        10: [['1', 'maj9', 3, 'A whole step up to home, with no leading note.'], ['4', 'maj9', 2, 'The rock turn: down a 4th, then on to {1}.'], ['b3', 'maj9', 2, 'Up a 4th, deeper into borrowed colour.']],
        1: [['1', 'maj9', 3, 'Everything slides down one semitone onto home.'], ['5', '7b9', 2, 'The old classical route: {b2}, then {5}, then {1}.']]
      };
      if (f === 'min' && root === 5 && m === 'maj') { add('1', 'maj9', 3, 'The minor plagal move. {b6} falls one semitone to {5}: the sigh.'); add('b7', '9', 3, 'Up a 4th, into the backdoor.'); add('5', '7b9', 1, '{b6} stays and becomes the ♭9.'); }
      else if (f === 'min' && ![2, 4, 9].includes(root) && m === 'maj') add(at(5), '9', 3, `A minor chord outside the key sounds like the ii of somewhere else. Its 7th, ${tok(10)}, wants to fall one semitone to ${tok(9)}.`);
      else if (f === 'maj' && [2, 4, 9, 11].includes(root) && m === 'maj') { const q = Q.maj[mod(root + 5)]; add(at(5), /ø|°/.test(q) ? 'm9' : q, 3, `Major where the key has minor. The raised 3rd, ${tok(4)}, works as a leading note and rises one semitone to ${tok(5)}.`); }
      else (G[root] || []).forEach(x => add(...x));
      if (!out.length) { add(at(5), /ø|°/.test(dia(at(5))) ? 'm9' : dia(at(5)), 2, 'Up a 4th, the strongest root move from anywhere.'); add(T1.split(':')[0], T1.split(':')[1], 2, 'Back home, the longer way round.'); }
    }
    // A stock reason may name a note this version of the chord leaves out: then explain the root move instead
    const mine = new Set(S.map(x => mod(root + x)));
    out.forEach(o => { if (!claims(o[2]).every(d => mine.has(sd(d)))) { const x = ROOTMOVE[mod(sd(o[0].split(':')[0]) - root)]; o[2] = `${x[0]}. ${x[1]}`; } });
    return out.sort((a, b) => b[1] - a[1]);
  }

  // Was b what the ear wanted after a?
  const kin = f => ({ dom: 'maj', aug: 'maj', maj: 'maj', min: 'min', hdim: 'min', dim: 'min', domsus: 'sus', sus: 'sus', open: 'sus' }[f]);
  function expect(a, b, mode, mk) {
    const list = next(a, mode), R = heard(b).root, L = link(a, b), glue = [L.shared.length ? `${L.shared.length} shared note${L.shared.length > 1 ? 's' : ''}` : '', L.half.length ? `${L.half.length} semitone slide${L.half.length > 1 ? 's' : ''}` : ''].filter(Boolean).join(' and ');
    const hit = list.map(x => ({ x, sp: mk(x[0]) })).filter(o => heard(o.sp).root === R), same = hit.find(o => kin(family(o.sp)) === kin(family(b)) || kin(family(b)) === 'sus');
    if (heard(a).root === R && !same) return { level: 1, head: 'A change of colour', why: `The root hasn’t moved, so the ear doesn’t count this as going anywhere yet. The same expectations are still open${glue ? `, with ${glue}` : ''}.` };
    if (same) return { level: same.x[1], head: ['', 'Possible, not predicted', 'A natural next step', 'What the ear was waiting for'][same.x[1]], why: same.x[2] };
    if (hit.length) return { level: 1, head: 'Right place, different light', why: `The ear expected this root, but not this colour. That is how you surprise someone without losing them.` };
    const want = list[0] ? list[0][0] : null;
    return { level: 0, head: 'Not what the ear expected', want, why: glue ? `What makes it hold together: ${glue}.` : 'There are no shared notes and no semitone slides, so it lands like a cut in a film. Rhythm and a confident bass have to sell it.' };
  }
  // Total distance if every note takes the shortest way (octaves ignored)
  function travel(a, b) { const A = tones(a), B = tones(b), d = (x, y) => { const k = mod(sd(x.deg) - sd(y.deg)); return Math.min(k, 12 - k); }, n = (x, L) => Math.min(...L.map(y => d(x, y))); return A.reduce((s, x) => s + n(x, B), 0) + B.reduce((s, x) => s + n(x, A), 0); }

  window.Mech = { claims, PLAIN, sd, sym, roleAt, notes, tones, gaps, pairs, heard, family, tension, tenseWord, rootMove, voices, link, next, expect, travel };
})();
