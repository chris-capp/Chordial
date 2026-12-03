// Verifies every chord/atlas voicing in all 12 keys: correct pitch classes, letter spelling, bass note.
global.window = {};
require('../js/theory.js');
const fs = require('fs'), path = require('path');
fs.readdirSync(path.join(__dirname, '../content')).filter(f => f.endsWith('.js')).forEach(f => require('../content/' + f));
const T = window.Theory;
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
window.DECKS.forEach(D => T.KEYS.forEach(k => {
  Object.entries(D.chords).forEach(([id, sp]) => check(k, sp, id));
  D.atlas.forEach((a, i) => check(k, { d: a.to }, 'atlas' + i));
  // text tokens fully resolved
  const txt = JSON.stringify(D);
  const out = T.fmt(k, txt);
  const left = out.match(/\{(bb|b|#)?\d{1,2}\}/g);
  if (left) { fails++; console.log('Unresolved tokens', D.id, left); }
  // every chord id referenced in screens/progs/quiz/tryit/maps exists
  const ids = new Set(Object.keys(D.chords));
  const refs = [];
  JSON.stringify(D.topics, (key, val) => { if ((key === 'seq') && Array.isArray(val)) refs.push(...val); if (key === 'ids') refs.push(...val.filter(x => !x.startsWith('v:'))); return val; });
  D.quiz.forEach(q => (q.audio || []).forEach(a => refs.push(...a)));
  D.tryit.loop.forEach(x => x && refs.push(x)); D.tryit.options.forEach(o => refs.push(o.k));
  refs.forEach(r => { if (!ids.has(r)) { fails++; console.log('Missing chord', D.id, r); } });
  refs.filter(r => r && !(r in D.nodes) && JSON.stringify(D.topics).includes(`'${r}'`) && false);
}));
const D = window.DECKS.find(d => d.id === 'sus4');
// sanity: C key sus4 is C F G
const c = T.voice(T.KEYS[0], D.chords.sus4).map(n => n.name).join(' ');
console.log('C sus4 =', c, '| D♭ sus4 =', T.voice(T.KEYS[1], D.chords.sus4).map(n => n.name).join(' '), '| F♯ v7 =', T.voice(T.KEYS[6], D.chords.v7).map(n => n.name).join(' '));
console.log(`${checks} note checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
