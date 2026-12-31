// Every lesson: does the voicing really spell the named chord, does the scale fit, do all chords compile and stay playable?
global.window = globalThis;
require('../js/theory.js'); require('../js/lesson.js'); require('../js/mech.js');
const fs = require('fs'), path = require('path'), T = Theory;
const files = fs.readdirSync(path.join(__dirname, '../content')).filter(f => /^weeks-/.test(f)).sort();
files.forEach(f => require('../content/' + f));
const S = r => Lesson.ROLE[r][0] % 12; let bad = 0; const say = (d, m) => { bad++; console.log(`Day ${d.day} ${d.id}: ${m}`); };
const ids = new Set(), names = new Map();
DECKS.forEach(d => {
  const L = d.lesson; if (ids.has(d.id)) say(d, 'duplicate id'); ids.add(d.id);
  let D; try { D = Lesson.compile(d); } catch (e) { return say(d, e.message); }
  const P = Lesson.parse(L.n), v = L.v.replace('^', '').split(' '), pcs = new Set(v.map(S));
  if (!L.N) {
    const want = Lesson.roles(P.suf), W = new Set(want.map(S));
    v.forEach((r, i) => { if (!W.has(S(r)) && !(i === 0 && P.bass)) say(d, `voicing has ${r}, not in ${L.n}`); });
    want.forEach(r => { if (!pcs.has(S(r)) && r !== '5') { const o = { '9': 1, '11': 1, '1': P.bass }[r]; if (!o) say(d, `voicing lacks ${r}`); } });
    if (P.bass) { const b = D.hero.d[0].split('@')[0]; if (Lesson.semiOf(b) !== Lesson.semiOf(P.bass)) say(d, `bass is ${b}, want ${P.bass}`); }
  }
  const sc = Lesson.SCALES[L.s]; if (!sc) return say(d, 'no scale ' + L.s);
  const sp = new Set(sc[1].split(' ').map(Number)); v.forEach(r => { if (!sp.has(S(r))) say(d, `${r} not in ${sc[0]}`); });
  if (!/^(none|lofi|trap|rnb|jazz|slowjazz|cinematic|fusion|house|game)$/.test(L.b)) say(d, 'groove ' + L.b);
  if (L.p.split(/\s+/).length !== 4) say(d, 'loop should be 4 bars');
  if (!/\bX\b/.test(L.p)) say(d, 'loop lacks X');
  if (L.g.length < 2 || L.l.length < 3 || L.u.length < 3) say(d, 'too thin');
  const txt = JSON.stringify([L.feel, L.why, L.g.map(x => x[1]), L.l.map(x => x[1]), L.u]);
  T.KEYS.forEach(k => {
    Object.entries(D.chords).forEach(([id, c]) => { const n = T.voice(k, c); if (n.some(x => x.name.includes('?'))) say(d, `spelling ${id} in ${k.n}`); if (n[0].midi < 28 || n[n.length - 1].midi > 92) say(d, `range ${id} in ${k.n}: ${n[0].midi}-${n[n.length - 1].midi}`); });
    if (/\{(bb|b|#)?\d+\}/.test(T.fmt(k, txt))) say(d, 'unresolved token');
  });
  if (D.quiz.some(q => q.audio || !q.w || /undefined|NaN|null/.test(JSON.stringify(q)))) say(d, 'quiz has audio, no reason, or a hole');
  if (/^(it6|fr6|ger6)$/.test(d.id) && !/\{5\}7/.test(D.quiz[0].o[D.quiz[0].a])) say(d, 'augmented sixth should lead to V');
  if (D.quiz.length < 3 || D.quiz.some(q => q.a < 0 || new Set(q.o).size !== q.o.length)) say(d, 'quiz');
  const nm = L.N || L.n; if (names.has(nm + L.v)) say(d, 'repeats ' + names.get(nm + L.v)); names.set(nm + L.v, d.id);
});
WEEKS.forEach(w => { const n = DECKS.filter(d => d.week === w.week).length; if (n !== 7) { bad++; console.log(`Week ${w.week} has ${n}`); } });
console.log(`${DECKS.length} lessons, ${WEEKS.length} weeks, ${bad} problems`); process.exitCode = bad ? 1 : 0;
