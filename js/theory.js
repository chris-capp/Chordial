/* Chordial theory core: spelling, transposition, voicing.
   Every chord in the content is written as scale degrees relative to the
   current key root, so text, audio, piano roll and staff always agree. */
(function () {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  // degree -> [semitones above root, letter steps above root]
  const DEG = {
    '1': [0, 0], '#1': [1, 0], 'b1': [11, 7], 'b4': [4, 3], '#3': [5, 2], '#6': [10, 5], 'b2': [1, 1], '2': [2, 1], '#2': [3, 1], 'b3': [3, 2], '3': [4, 2],
    '4': [5, 3], '#4': [6, 3], 'b5': [6, 4], '5': [7, 4], '#5': [8, 4], 'b6': [8, 5],
    '6': [9, 5], 'bb7': [9, 6], 'b7': [10, 6], '7': [11, 6],
    '9': [14, 8], 'b9': [13, 8], '11': [17, 10], '#11': [18, 10], '13': [21, 12]
  };
  // Key roots the app can pick from (conventional spellings)
  const KEYS = [
    { n: 'C', l: 0, a: 0 }, { n: 'D♭', l: 1, a: -1 }, { n: 'D', l: 1, a: 0 },
    { n: 'E♭', l: 2, a: -1 }, { n: 'E', l: 2, a: 0 }, { n: 'F', l: 3, a: 0 },
    { n: 'F♯', l: 3, a: 1 }, { n: 'G', l: 4, a: 0 }, { n: 'A♭', l: 5, a: -1 },
    { n: 'A', l: 5, a: 0 }, { n: 'B♭', l: 6, a: -1 }, { n: 'B', l: 6, a: 0 }
  ];
  const PLAIN = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
  const ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

  function keyPc(k) { return (NAT[k.l] + k.a + 12) % 12; }

  // Spell a degree in a key: returns {letter, acc, name, pc}
  function spell(key, deg) {
    const d = DEG[deg];
    if (!d) throw new Error('Unknown degree ' + deg);
    const letterIdx = (key.l + d[1]) % 7;
    const pc = (keyPc(key) + d[0]) % 12;
    let acc = pc - NAT[letterIdx];
    if (acc > 6) acc -= 12;
    if (acc < -6) acc += 12;
    return { letter: LETTERS[letterIdx], li: letterIdx, acc, name: LETTERS[letterIdx] + (ACC[acc] !== undefined ? ACC[acc] : '?'), pc };
  }

  // Root MIDI for the "4th octave" of the key, kept between F#3 and F4
  function rootMidi(key) { const pc = keyPc(key); return pc <= 5 ? 60 + pc : 48 + pc; }

  // Parse "deg" or "deg@oct". Returns {deg, oct|null}
  function parseTok(t) { const m = String(t).split('@'); return { deg: m[0], oct: m.length > 1 ? parseInt(m[1], 10) : null }; }

  // Voice a chord spec: first token is the bass (an octave down by default),
  // the rest stack upward in close position unless an octave is given.
  function voice(key, spec) {
    const R = rootMidi(key);
    const out = [];
    let prev = -Infinity;
    spec.d.forEach((t, i) => {
      const p = parseTok(t);
      const semi = DEG[p.deg][0];
      let m;
      if (p.oct !== null) m = R + semi + 12 * p.oct;
      else if (i === 0) m = R + (semi % 12) - 12;
      else { m = R + (semi % 12); while (m <= prev) m += 12; }
      prev = Math.max(prev, m);
      const sp = spell(key, p.deg);
      out.push({ midi: m, deg: p.deg, role: (spec.r && spec.r[i]) || '', name: sp.name, letter: sp.letter, li: sp.li, acc: sp.acc });
    });
    out.sort((a, b) => a.midi - b.midi);
    return out;
  }

  // Octave number of a spelled note (handles B♯/C♭ crossings)
  function octaveOf(n) { return Math.round((n.midi - n.acc - NAT[n.li]) / 12) - 1; }

  // ---------- text ----------
  // Tokens like {4} are scale degrees. A token followed by a chord suffix ({6}m7, {5}7sus4,
  // {4}/{1}) or marked with ^ ({1}^) is a chord. A bare token followed by 0-4 is a register ({1}3 = C3).
  // opts.names: 'both' | 'numerals' | 'letters'
  // opts.ctx:   'prose' (bare token = note) | 'chord' (bare token = chord: labels, chord names)
  // opts.out:   'html' (coloured chips) | 'plain' (text for SVG, buttons, headings)
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const SYM = d => d.replace(/^bb/, '𝄫').replace(/^b/, '♭').replace(/^#/, '♯');
  const TOK = /\{(bb|b|#)?(\d{1,2})\}(\^?)((?:\([^)\s]*\)|[^\s,.;:!?()\]|’'“”—–{<]|\{(?:bb|b|#)?\d{1,2}\})*)/g;
  const H = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Colour family of a degree: root, 3rds, 5ths, 7ths, everything else (the colour/tension notes)
  function degClass(deg) {
    const n = +String(deg).replace(/\D/g, '');
    return { 1: 'v1', 8: 'v1', 3: 'v4', 10: 'v4', 5: 'v3', 12: 'v3', 7: 'v5' }[n] || (n === 4 || n === 11 ? 'v2' : 'v0');
  }
  function letterOf(key, deg) {
    const sp = spell(key, deg);
    const odd = Math.abs(sp.acc) === 2 || ['F♭', 'C♭', 'E♯', 'B♯'].includes(sp.name);
    return { name: sp.name, odd, plain: PLAIN[sp.pc] };
  }
  function roman(deg, suffix) {
    const m = deg.match(/^(bb|b|#)?(\d+)$/), acc = m[1] || '', n = (+m[2] - 1) % 7;
    let num = ROMAN[n], suf = suffix || '';
    if (/^m(?!aj)/.test(suf)) { num = num.toLowerCase(); suf = suf.slice(1); }
    else if (/^[°ø]/.test(suf)) num = num.toLowerCase();
    suf = suf.replace(/\{(bb|b|#)?(\d{1,2})\}/g, (x, a, d) => SYM((a || '') + d));
    return SYM(acc) + num + suf;
  }
  const romanNote = deg => roman(deg.replace(/\d+$/, n => ((+n - 1) % 7) + 1), '');
  function fmt(key, s, opts) {
    if (!s) return '';
    opts = opts || {};
    const names = opts.names || 'both', ctx = opts.ctx || 'prose', html = opts.out === 'html';
    const text = html ? H(String(s)) : String(s);
    return text.replace(TOK, (m, a, n, caret, suffix) => {
      const deg = (a || '') + n;
      if (!DEG[deg]) return m;
      const register = /^[0-4]$/.test(suffix);
      const isChord = !register && (caret || suffix || ctx === 'chord');
      if (register) return letterOf(key, deg).name + suffix;
      if (!isChord) {
        const L = letterOf(key, deg), lt = L.odd ? `${L.name} (=${L.plain})` : L.name;
        if (!html) return names === 'numerals' ? romanNote(deg) : lt;
        const tip = L.odd ? ` title="Same key as ${L.plain}"` : '';
        const inner = names === 'letters' ? L.name : names === 'numerals' ? romanNote(deg) : `${L.name}<i>${romanNote(deg)}</i>`;
        return `<span class="n ${degClass(deg)}"${tip}>${inner}</span>`;
      }
      const letters = letterOf(key, deg).name + suffix.replace(/\{(bb|b|#)?(\d{1,2})\}/g, (x, b, d) => letterOf(key, (b || '') + d).name);
      const r = roman(deg, suffix);
      if (!html) return names === 'numerals' ? r : letters;
      if (names === 'letters') return `<span class="ch"><b>${letters}</b></span>`;
      if (names === 'numerals') return `<span class="ch"><b>${r}</b></span>`;
      return `<span class="ch"><b>${letters}</b><i>${r}</i></span>`;
    });
  }

  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  window.Theory = { KEYS, DEG, spell, voice, fmt, roman, romanNote, degClass, rootMidi, octaveOf, midiHz, keyPc };
})();
