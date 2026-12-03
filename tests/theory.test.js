// Verifies every chord/atlas voicing in all 12 keys: correct pitch classes, letter spelling, bass note.
global.window = {};
require('../js/theory.js'); require('../content/sus4.js');
const T = window.Theory, D = window.DECK;
const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const ACC = { '': 0, '♭': -1, '♯': 1, '𝄫': -2, '𝄪': 2 };
let fails = 0, checks = 0;
function check(key, spec, label) {
  const v = T.voice(key, spec);
  const want = spec.d.map(t => t.split('@')[0]);
  // bass = first listed degree
  const bassDeg = want[0];
  if (v[0].deg !== bassDeg) { fails++; console.log(`BASS ${label} in ${key.n}: got ${v[0].deg} want ${bassDeg}`); }
  v.forEach(n => {
    checks++;
    const pcName = (NAT[n.letter] + ACC[n.name.slice(1)] + 120) % 12;
    const pc = (T.keyPc(key) + T.DEG[n.deg][0]) % 12;
    if (pcName !== pc || n.midi % 12 !== pc) { fails++; console.log(`PITCH ${label} ${n.deg} in ${key.n}: ${n.name} midi ${n.midi}`); }
    if (n.name.includes('?')) { fails++; console.log(`SPELL ${label}`); }
    const oct = T.octaveOf(n);
    if ((oct + 1) * 12 + NAT[n.letter] + n.acc !== n.midi) { fails++; console.log(`OCT ${label} ${n.name}${oct} vs ${n.midi}`); }
  });
}
T.KEYS.forEach(k => {
  Object.entries(D.chords).forEach(([id, sp]) => check(k, sp, id));
  D.atlas.forEach((a, i) => check(k, { d: a.to }, 'atlas' + i));
  // text tokens fully resolved
  const txt = JSON.stringify(D);
  const out = T.fmt(k, txt);
  const left = out.match(/\{(bb|b|#)?\d{1,2}\}/g);
  if (left) { fails++; console.log('Unresolved tokens', left); }
});
// sanity: C key sus4 is C F G
const c = T.voice(T.KEYS[0], D.chords.sus4).map(n => n.name).join(' ');
console.log('C sus4 =', c, '| D♭ sus4 =', T.voice(T.KEYS[1], D.chords.sus4).map(n => n.name).join(' '), '| F♯ v7 =', T.voice(T.KEYS[6], D.chords.v7).map(n => n.name).join(' '));
console.log(`${checks} note checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
