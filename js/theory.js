/* Chordial theory core: spelling, transposition, voicing.
   Every chord in the content is written as scale degrees relative to the
   current key root, so text, audio, piano roll and staff always agree. */
(function () {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  // degree -> [semitones above root, letter steps above root]
  const DEG = {
    '1': [0, 0], 'b2': [1, 1], '2': [2, 1], '#2': [3, 1], 'b3': [3, 2], '3': [4, 2],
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
      out.push({ midi: m, deg: p.deg, name: sp.name, letter: sp.letter, li: sp.li, acc: sp.acc });
    });
    out.sort((a, b) => a.midi - b.midi);
    return out;
  }

  // Octave number of a spelled note (handles B♯/C♭ crossings)
  function octaveOf(n) { return Math.round((n.midi - n.acc - NAT[n.li]) / 12) - 1; }

  // Replace {deg} tokens with note names in the current key
  function fmt(key, s) {
    if (!s) return '';
    return String(s).replace(/\{(bb|b|#)?(\d{1,2})\}/g, (m, a, n) => {
      const deg = (a || '') + n;
      if (!DEG[deg]) return m;
      const sp = spell(key, deg);
      // keep the theoretically correct spelling, but show the plain key you press next to rare spellings
      const odd = Math.abs(sp.acc) === 2 || ['F♭', 'C♭', 'E♯', 'B♯'].includes(sp.name);
      return odd ? `${sp.name} (=${PLAIN[sp.pc]})` : sp.name;
    });
  }

  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  window.Theory = { KEYS, DEG, spell, voice, fmt, rootMidi, octaveOf, midiHz, keyPc };
})();
