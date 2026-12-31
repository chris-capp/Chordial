// Build and the mechanics engine: every type on every root, in every spacing, compiles, spells and analyses cleanly.
global.window = globalThis; const fs = require('fs'), path = require('path'), R = f => require('../js/' + f);
R('theory.js'); global.Audio2 = window.Audio2 = { GROOVES: {} }; R('lesson.js'); R('mech.js'); window.LessonUI = {}; window.Views = {}; R('build.js');
fs.readdirSync(path.join(__dirname, '../content')).filter(f => /^weeks-/.test(f)).sort().forEach(f => require('../content/' + f));
const T = Theory, M = Mech; let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 25) console.log(m); } };
const txt = s => ok(!/undefined|NaN|\{undefined/.test(s), 'text: ' + s);
const types = Object.values(Build.TYPES).flat().map(t => t[0]);
ok(new Set(types).size === types.length, 'duplicate type');
for (const r of M.PLAIN) for (const s of types) for (const v of ['smooth', 'close', 'open']) for (const b of [null, '1', '5', 'b7']) {
  const it = { ...Build.item(s ? `${r}:${s}` : r), v, b: b && M.sd(b) !== M.sd(r) ? b : null }, sp = Build.spec(it, Build.voicing(it, null)), id = `${r}:${s} ${v} /${it.b}`;
  const got = new Set(M.notes(sp).map(x => x.semi)); let want = Build.setOf(it); if (v === 'smooth' && want.length > 5) want = want.filter(x => x !== 7);
  want.forEach(x => ok(got.has(x), `${id} lacks ${x}`)); got.forEach(x => ok(Build.setOf(it).includes(x) || it.b, `${id} extra ${x}`));
  const N = T.voice(T.KEYS[0], sp); if (it.b) ok(T.DEG[N[0].deg][0] % 12 === M.sd(it.b), `${id} bass ${N[0].deg}`); else ok(M.sd(N[0].deg) === M.sd(r), `${id} bass ${N[0].deg}`);
  T.KEYS.forEach(k => T.voice(k, sp).forEach(x => ok(x.midi >= 28 && x.midi <= 96 && !/\?/.test(x.name), `${id} ${k.n} ${x.name} ${x.midi}`)));
  for (const m of ['maj', 'min']) { const t = M.tension(sp, m); ok(t >= 0 && t <= 10, id + ' tension'); const nx = M.next(sp, m); ok(nx.length, id + ' no next'); if (v === 'smooth') nx.forEach(([c, w, why]) => { txt(why); const q = Build.mk(c); const e = M.expect(sp, q, m, Build.mk); ok(e.level >= 1, `${id} → ${c} should read as expected`);
    // the reason must not claim a semitone that isn't there
    if (!it.b) M.claims(why).forEach(d => ok(M.tones(sp).some(y => M.sd(y.deg) === M.sd(d)), `${id} → ${c}: claims ${d}`)); for (const x of why.matchAll(/keeps \{([b#]?\d)\}|with \{([b#]?\d)\} held|\{([b#]?\d)\} stays/g)) ok(M.tones(q).some(y => M.sd(y.deg) === M.sd(x[1] || x[2] || x[3])), `${id} → ${c}: ${x[0]} lost`); const L = [...M.tones(sp)], Q = M.tones(q); const claims = [...why.matchAll(/\{([b#]?\d)\}[^{.]*?(rises|falls) (?:one semitone|a whole step) to (?:the 3rd, )?\{([b#]?\d)\}/g)]; claims.forEach(x => { const d = (M.sd(x[3]) - M.sd(x[1]) + 12) % 12, n = /whole step/.test(x[0]) ? 2 : 1; ok(d === (x[2] === 'rises' ? n : 12 - n), `${id} → ${c}: "${x[0]}"`); if (!it.b) { ok(L.some(y => M.sd(y.deg) === M.sd(x[1])), `${id} → ${c}: ${x[1]} not in chord`); ok(Q.some(y => M.sd(y.deg) === M.sd(x[3])), `${id} → ${c}: ${x[3]} not in target`); } }); }); }
}
DECKS.forEach(d => { const D = Lesson.compile(d); D.L.go.forEach(m => m.seq.slice(1).forEach((id, i) => { const a = D.chords[m.seq[i]], b = D.chords[id]; const e = M.expect(a, b, 'maj', Build.mk); txt(e.why + e.head); M.voices(a, b).forEach(v => ok(v.from || v.to, d.id)); })); });
console.log(`${n} build checks, ${bad} failures`);
