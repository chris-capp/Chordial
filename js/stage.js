/* The stage: one keyboard that stays on screen for the whole lesson. Each voice is a light that
   glides to its next key, so you see voice leading instead of a list of notes. */
(function () {
  const WHITE = [0, 2, 4, 5, 7, 9, 11], isW = m => WHITE.includes(((m % 12) + 12) % 12), esc = Draw.esc;
  let el, lo = 48, hi = 84, whites = [], lights = [], cur = null, marks = null, W = 0, tone = 'degrees';
  const H = 96;
  function build() {
    el = document.getElementById('stage'); W = el.clientWidth - 24 || 340; const ww = W / whites.length, bw = ww * 0.62;
    let s = '';
    whites.forEach((m, i) => { s += `<rect data-k="${m}" x="${i * ww + 0.5}" y="0" width="${ww - 1}" height="${H}" rx="4" class="kw"/>`; });
    for (let m = lo; m <= hi; m++) if (!isW(m)) s += `<rect data-k="${m}" x="${xOf(m) - bw / 2}" y="-1" width="${bw}" height="${H * 0.6}" rx="3" class="kb"/>`;
    el.innerHTML = `<div class="cap"><b></b><i></i><button type="button" data-lab aria-label="Switch the keys between scale degrees and note names"></button></div><div class="board" style="height:${H}px"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${s}</svg></div>`;
    lights = []; lab(); if (marks) scale(marks);
  }
  const sym = s => String(s).replace(/^bb/, '𝄫').replace(/^b/, '♭').replace(/^#/, '♯');
  const lab = () => { el.querySelector('[data-lab]').textContent = tone === 'degrees' ? 'Degrees' : 'Notes'; };
  function xOf(m) { const ww = W / whites.length, i = whites.indexOf(m); return i >= 0 ? (i + 0.5) * ww : (whites.indexOf(m - 1) + 1) * ww; }
  function setup(chords) {
    const ms = chords.flatMap(c => c.notes.map(n => n.midi)); lo = Math.min(...ms) - 1; hi = Math.max(...ms) + 1;
    while (!isW(lo)) lo--; while (!isW(hi)) hi++; while (hi - lo < 28) hi++; while (!isW(hi)) hi++;
    whites = []; for (let m = lo; m <= hi; m++) if (isW(m)) whites.push(m);
    marks = null; cur = null; build();
  }
  function place(L, n) {
    const ww = W / whites.length, w = Math.max(15, Math.min(24, ww * 1.02)), y = isW(n.midi) ? H - 37 : H * 0.6 - 35;
    L.style.width = w + 'px'; L.style.transform = `translate(${xOf(n.midi) - w / 2}px, ${y}px)`;
  }
  // split: voices below this index are the lower chord, the rest the upper one
  function show(c, o) {
    o = o || {}; if (!el || !whites.length) return; cur = c;
    const board = el.querySelector('.board'), free = lights.slice(), used = [];
    // pair every new note with the closest light still free
    const pairs = []; c.notes.forEach((n, i) => free.forEach(L => pairs.push([Math.abs(L.midi - n.midi), i, L]))); pairs.sort((a, b) => a[0] - b[0]);
    const got = {}; pairs.forEach(([d, i, L]) => { if (d <= 12 && got[i] == null && free.includes(L)) { got[i] = L; free.splice(free.indexOf(L), 1); } });
    free.forEach(L => { L.classList.add('gone'); setTimeout(() => L.remove(), 400); });
    c.notes.forEach((n, i) => {
      let L = got[i]; const fresh = !L;
      if (fresh) { L = document.createElement('div'); place(L, n); board.appendChild(L); }
      L.midi = n.midi; L.className = 'light ' + (o.split != null ? (i < o.split ? 'low' : 'high') : Theory.degClass(n.deg)) + (fresh ? ' fresh' : '');
      // scale degree on top, place in the chord below; or the note name on top
      const top = tone === 'degrees' ? Theory.romanNote(n.deg) : n.name, low = tone === 'degrees' ? sym(n.role || '') : Theory.romanNote(n.deg);
      L.innerHTML = `<b class="w${Math.min(4, top.length)}">${esc(top)}</b><i>${esc(low)}</i>`;
      L.getBoundingClientRect(); place(L, n); L.classList.remove('fresh');
      if (o.hit) { L.classList.add('hit'); setTimeout(() => L.classList.remove('hit'), 260); }
      used.push(L);
    });
    lights = used; el.querySelector('.cap b').textContent = c.name || ''; el.querySelector('.cap i').textContent = c.rn && c.rn !== c.name ? c.rn : '';
  }
  function scale(pcs) { marks = pcs; el.querySelectorAll('[data-k]').forEach(k => k.classList.toggle('in', !!pcs && pcs.includes(+k.dataset.k % 12))); }
  function ping(m) { const k = el.querySelector(`[data-k="${m}"]`); if (!k) return; k.classList.add('ping'); setTimeout(() => k.classList.remove('ping'), 260); }
  // Widen the keyboard only when a chord would fall off it
  function fit(chords) { const ms = chords.flatMap(c => c.notes.map(n => n.midi)); if (!whites.length || Math.min(...ms) < lo || Math.max(...ms) > hi) { const c = cur; setup(chords); if (c && c.notes.every(n => n.midi >= lo && n.midi <= hi)) show(c); } }
  window.Stage = { fit, tone(t) { if (t) { tone = t; if (el) lab(); if (cur) show(cur); } return tone; }, setup, show, scale, ping, current: () => cur, redraw() { const c = cur; build(); if (c) show(c); } };
})();
