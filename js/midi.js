/* Minimal Standard MIDI File writer (format 0) for exporting progressions to FL Studio. */
(function () {
  function vlq(n) { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; }
  function str(s) { return Array.from(s).map(c => c.charCodeAt(0)); }
  function u32(n) { return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]; }

  // chords: [{notes:[{midi}], beats}], bpm
  function build(chords, bpm, name) {
    const PPQ = 480, ev = [];
    const mpqn = Math.round(60000000 / (bpm || 90));
    ev.push(0, 0xff, 0x51, 3, (mpqn >> 16) & 255, (mpqn >> 8) & 255, mpqn & 255);
    const nm = str(name || 'Chordial');
    ev.push(0, 0xff, 0x03, ...vlq(nm.length), ...nm);
    chords.forEach(c => {
      const len = (c.beats || 4) * PPQ;
      const ms = c.notes.map(n => n.midi);
      ms.forEach(m => ev.push(0, 0x90, m, 92));
      ms.forEach((m, i) => ev.push(...vlq(i === 0 ? len : 0), 0x80, m, 0));
    });
    ev.push(0, 0xff, 0x2f, 0);
    const bytes = [...str('MThd'), ...u32(6), 0, 0, 0, 1, (PPQ >> 8) & 255, PPQ & 255, ...str('MTrk'), ...u32(ev.length), ...ev];
    return new Blob([new Uint8Array(bytes)], { type: 'audio/midi' });
  }

  window.Midi = { build };
})();
