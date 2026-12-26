// Verifies every chord/atlas voicing in all 12 keys: correct pitch classes, letter spelling, bass note.
global.window = {};
require('../js/theory.js');
const fs = require('fs'), path = require('path');
fs.readdirSync(path.join(__dirname, '../content')).filter(f => f.endsWith('.js') && !/^weeks-/.test(f)).forEach(f => require('../content/' + f));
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
  if (!ids.has(D.id) || !ids.has('maj')) { fails++; console.log('Deck needs chords.' + D.id + ' and chords.maj', D.id); }
  JSON.stringify(D.topics, (key, val) => { if (val && val.k === 'build') val.steps.forEach((st, i) => { check(k, { d: st.to }, D.id + ' build' + i); if (st.from) check(k, { d: st.from }, D.id + ' build' + i); }); return val; });
  JSON.stringify(D.topics, (key, val) => { if (key === 'groove' && !/(none|lofi|trap|rnb|jazz|slowjazz|cinematic|fusion|house|game)$/.test(val)) { fails++; console.log('Unknown groove', D.id, val); } return val; });
  if (!D.atlasFrom) { fails++; console.log('Missing atlasFrom', D.id); }
  refs.filter(r => r && !(r in D.nodes) && JSON.stringify(D.topics).includes(`'${r}'`) && false);
}));
require('../js/glossary.js');
T.KEYS.forEach(k => Object.entries(window.GLOSSARY).forEach(([n, g]) => {
  (g.show || []).forEach((d, i) => check(k, { d }, 'glossary ' + n + i));
  const left = T.fmt(k, g.p).match(/\{(bb|b|#)?\d{1,2}\}/g); if (left) { fails++; console.log('Glossary tokens', n, left); }
}));
const days = window.DECKS.map(d => d.day); if (new Set(days).size !== days.length) { fails++; console.log('Duplicate day numbers', days); }
const D = window.DECKS.find(d => d.id === 'sus4');
// sanity: C key sus4 is C F G
const c = T.voice(T.KEYS[0], D.chords.sus4).map(n => n.name).join(' ');
console.log('C sus4 =', c, '| D♭ sus4 =', T.voice(T.KEYS[1], D.chords.sus4).map(n => n.name).join(' '), '| F♯ v7 =', T.voice(T.KEYS[6], D.chords.v7).map(n => n.name).join(' '));
console.log(`${checks} note checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
