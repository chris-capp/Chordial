/* Chordial drawings: piano roll, grand staff, connection map.
   All are drawn from the voiced notes, so they can never disagree with the audio. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const VC = ['var(--v0)', 'var(--v1)', 'var(--v2)', 'var(--v3)', 'var(--v4)', 'var(--v5)'];
  const isBlack = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);

  // chords: [{notes:[{midi,name,deg}], name}] ; opts {lines:bool, active:index, labels:bool}
  function pianoRoll(svg, chords, opts) {
    opts = opts || {};
    const W = svg.clientWidth || 320, H = svg.clientHeight || 220;
    const all = chords.flatMap(c => c.notes.map(n => n.midi));
    let lo = Math.min(...all) - 2, hi = Math.max(...all) + 2;
    if (hi - lo < 14) { const pad = Math.ceil((14 - (hi - lo)) / 2); lo -= pad; hi += pad; }
    const rows = hi - lo + 1, rh = H / rows, kw = 34;
    const cw = (W - kw) / chords.length;
    let s = '';
    for (let m = lo; m <= hi; m++) {
      const y = H - (m - lo + 1) * rh;
      s += `<rect x="${kw}" y="${y}" width="${W - kw}" height="${rh}" fill="${isBlack(m) ? 'var(--rowb)' : 'var(--roww)'}"/>`;
      s += `<rect x="0" y="${y}" width="${kw - 4}" height="${rh}" fill="${isBlack(m) ? 'var(--keyb)' : 'var(--keyw)'}" rx="1.5"/>`;
      if (m % 12 === 0 && rh > 5) s += `<text x="3" y="${y + rh - 2}" font-size="${Math.min(10, rh)}" fill="var(--keyl)">C${m / 12 - 1}</text>`;
    }
    for (let i = 1; i < chords.length; i++) s += `<line x1="${kw + i * cw}" x2="${kw + i * cw}" y1="0" y2="${H}" stroke="var(--grid)" stroke-width="1"/>`;
    // voice-leading lines
    if (opts.lines && chords.length > 1) {
      for (let i = 0; i < chords.length - 1; i++) {
        const a = chords[i].notes, b = chords[i + 1].notes, n = Math.min(a.length, b.length);
        for (let v = 0; v < n; v++) {
          const y1 = H - (a[v].midi - lo + 0.5) * rh, y2 = H - (b[v].midi - lo + 0.5) * rh;
          const moved = a[v].midi !== b[v].midi;
          s += `<path d="M${kw + (i + 1) * cw - 8} ${y1} C ${kw + (i + 1) * cw} ${y1}, ${kw + (i + 1) * cw} ${y2}, ${kw + (i + 1) * cw + 8} ${y2}" fill="none" stroke="${moved ? 'var(--accent)' : 'var(--muted)'}" stroke-width="${moved ? 2.4 : 1.2}" stroke-dasharray="${moved ? '' : '3 3'}"/>`;
        }
      }
    }
    chords.forEach((c, i) => {
      const act = opts.active === i;
      c.notes.forEach((n, v) => {
        const y = H - (n.midi - lo + 1) * rh;
        const x = kw + i * cw + 8, w = cw - 16;
        s += `<rect class="${act ? 'nb on' : 'nb'}" x="${x}" y="${y + 1}" width="${w}" height="${Math.max(3, rh - 2)}" rx="3" fill="${VC[v % VC.length]}"/>`;
        if (opts.labels !== false && rh >= 5.5 && w > 34) { const fs = Math.max(9, Math.min(11, rh + 2)); s += `<text x="${x + 5}" y="${y + rh / 2 + fs * 0.36}" font-size="${fs}" fill="var(--nbt)" font-weight="700" stroke="var(--keyw)" stroke-width="2.4" paint-order="stroke">${esc(n.name)}</text>`; }
      });
      if (c.name && opts.names !== false) {
        let nm = c.name; if (nm.length * 7 > cw - 6) nm = nm.split(' (')[0];
        if (nm.length * 7 > cw - 6) nm = nm.split(' ')[0];
        s += `<text x="${kw + i * cw + cw / 2}" y="14" text-anchor="middle" font-size="12" fill="var(--ink)" font-weight="700">${esc(nm)}</text>`;
      }
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = s;
  }

  // Grand staff
  function staff(svg, chords) {
    const W = svg.clientWidth || 320, H = svg.clientHeight || 190;
    const sp = Math.min(9, H / 22); // line spacing
    const half = sp / 2;
    const trebleTop = H * 0.18, bassTop = trebleTop + sp * 4 + sp * 3; // treble F5 line at trebleTop
    // diatonic index: octave*7 + letter. Treble bottom line E4 = 30, top F5 = 38. Bass bottom G2 = 18, top A3 = 26
    const yT = idx => trebleTop + (38 - idx) * half;
    const yB = idx => bassTop + (26 - idx) * half;
    let s = '';
    const x0 = 6, x1 = W - 6;
    for (let i = 0; i < 5; i++) { s += `<line x1="${x0}" x2="${x1}" y1="${trebleTop + i * sp}" y2="${trebleTop + i * sp}" stroke="var(--staff)" stroke-width="1"/>`; s += `<line x1="${x0}" x2="${x1}" y1="${bassTop + i * sp}" y2="${bassTop + i * sp}" stroke="var(--staff)" stroke-width="1"/>`; }
    s += `<line x1="${x0}" x2="${x0}" y1="${trebleTop}" y2="${bassTop + 4 * sp}" stroke="var(--staff)" stroke-width="1.4"/>`;
    s += `<line x1="${x1}" x2="${x1}" y1="${trebleTop}" y2="${bassTop + 4 * sp}" stroke="var(--staff)" stroke-width="1.4"/>`;
    s += `<text x="${x0 + 4}" y="${trebleTop + sp * 3.6}" font-size="${sp * 5.2}" fill="var(--ink)" font-family="'Noto Music','Apple Symbols','Segoe UI Symbol',serif">𝄞</text>`;
    s += `<text x="${x0 + 5}" y="${bassTop + sp * 2.9}" font-size="${sp * 3.6}" fill="var(--ink)" font-family="'Noto Music','Apple Symbols','Segoe UI Symbol',serif">𝄢</text>`;
    const left = x0 + sp * 5, cw = (x1 - left) / chords.length;
    const accSym = { '-2': '𝄫', '-1': '♭', '1': '♯', '2': '𝄪' };
    chords.forEach((c, ci) => {
      const cx = left + ci * cw + cw / 2;
      const placed = c.notes.map(n => {
        const oct = Theory.octaveOf(n), idx = oct * 7 + n.li;
        const tre = n.midi >= 60;
        return { n, idx, tre, y: tre ? yT(idx) : yB(idx) };
      });
      // seconds: shift the upper of two adjacent notes on the same staff
      placed.sort((a, b) => a.idx - b.idx);
      let lastIdx = -99, lastShift = false, lastTre = null;
      placed.forEach(p => {
        p.shift = (p.idx - lastIdx === 1 && p.tre === lastTre && !lastShift);
        lastShift = p.shift; lastIdx = p.idx; lastTre = p.tre;
      });
      let accCol = 0;
      placed.forEach((p, v) => {
        const x = cx + (p.shift ? sp * 1.15 : 0);
        // ledger lines
        const led = [];
        if (p.tre) { for (let k = 28; k >= p.idx && k < 30; k -= 2) led.push(yT(k)); for (let k = 40; k <= p.idx; k += 2) led.push(yT(k)); }
        else { for (let k = 28; k <= p.idx && k > 26; k += 2) led.push(yB(k)); for (let k = 16; k >= p.idx; k -= 2) led.push(yB(k)); }
        led.forEach(y => { s += `<line x1="${x - sp * 1.1}" x2="${x + sp * 1.1}" y1="${y}" y2="${y}" stroke="var(--staff)" stroke-width="1"/>`; });
        s += `<ellipse cx="${x}" cy="${p.y}" rx="${sp * 0.68}" ry="${sp * 0.5}" transform="rotate(-18 ${x} ${p.y})" fill="${VC[c.notes.indexOf(p.n) % VC.length]}" stroke="var(--ink)" stroke-width="0.8"/>`;
        if (p.n.acc) { const col = accCol++ % 2; s += `<text x="${cx - sp * 1.9 - col * sp * 1.4}" y="${p.y + sp * 0.45}" font-size="${sp * 1.6}" fill="var(--ink)">${accSym[p.n.acc] || ''}</text>`; }
      });
      if (c.name && chords.length > 1) s += `<text x="${cx}" y="${H - 4}" text-anchor="middle" font-size="11" fill="var(--muted)">${esc(c.name)}</text>`;
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = s;
  }

  // Connection map: center node + ring. nodes [{id,label,kind}] ; returns positions
  function map(svg, center, nodes) {
    const W = svg.clientWidth || 320, H = svg.clientHeight || 300;
    const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 42;
    let s = '';
    const pos = nodes.map((n, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / nodes.length; return { n, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; });
    pos.forEach(p => { s += `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="${p.n.kind === 'vault' ? 'var(--cool)' : 'var(--accent)'}" stroke-width="1.4" stroke-dasharray="${p.n.kind === 'vault' ? '4 4' : ''}" opacity=".7"/>`; });
    s += `<circle cx="${cx}" cy="${cy}" r="30" fill="var(--accent)"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--onaccent)">${esc(center)}</text>`;
    pos.forEach((p, i) => {
      const vault = p.n.kind === 'vault';
      const words = String(p.n.label).split(' ');
      const lines = []; let cur = '';
      words.forEach(w => { if ((cur + ' ' + w).trim().length > 13 && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
      if (cur) lines.push(cur);
      const bw = Math.min(118, Math.max(...lines.map(l => l.length)) * 7 + 16), bh = lines.length * 14 + 10;
      s += `<g class="mapnode" data-i="${i}" tabindex="0" role="button"><rect x="${p.x - bw / 2}" y="${p.y - bh / 2}" width="${bw}" height="${bh}" rx="9" fill="${vault ? 'var(--card)' : 'var(--card2)'}" stroke="${vault ? 'var(--cool)' : 'var(--accent)'}" stroke-dasharray="${vault ? '4 3' : ''}" stroke-width="1.3"/>`;
      lines.forEach((l, k) => { s += `<text x="${p.x}" y="${p.y - bh / 2 + 18 + k * 14}" text-anchor="middle" font-size="11.5" fill="var(--ink)">${esc(l)}</text>`; });
      s += `</g>`;
    });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = s;
  }

  window.Draw = { pianoRoll, staff, map, esc };
})();
