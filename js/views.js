/* The six pages of a lesson. Each returns HTML; taps are handled in app.js (lessonTap). */
(function () {
  const U = window.LessonUI = {}; const D = () => U.D();
  const chain = names => names.map(n => `<span class="cn">${U.FL(n)}</span>`).join('');
  const line = (path, names) => `<button class="line" type="button" data-play="${path}"><span class="go" aria-hidden="true"></span><span class="chain">${chain(names)}</span></button>`;
  const plural = (n, w) => `${n || 'no'} ${w}${n === 1 ? '' : 's'}`;

  const L2 = d => Lesson.inOrder(d.chords.X.r.filter(Boolean));
  window.Views = {
    l_hear() {
      const d = D(), L = d.L, both = U.S.names === 'both', big = U.T.fmt(U.K(), d.name, { names: U.S.names === 'numerals' ? 'numerals' : 'letters', ctx: 'chord' });
      const rel = U.S.names === 'letters' ? '' : L2(d);
      return `<p class="wk-tag">Week ${d.week}: ${U.esc(d.theme)}</p>
        <h1 class="big" style="--n:${Math.max(4, [...big].length)}">${U.esc(big)}</h1>
        <p class="sub">${U.esc(U.FP(d.full))}${both && !d.named ? `, <b>${U.esc(U.T.fmt(U.K(), d.name, { names: 'numerals', ctx: 'chord' }))}</b> in ${U.esc(U.K().n)}` : ''}</p>
        ${rel ? `<p class="relbig">${rel}</p>` : ''}
        <p class="feel">${U.F(L.feel)}</p>
        <button class="main" type="button" data-play="self"><span class="go" aria-hidden="true"></span>Play the chord</button>
        <h3>Against the plain version</h3>
        <p>Same place in the music. Listen for what changes.</p>
        ${line('ab', [L.plain.name, d.name])}
        <div class="seg" role="group" aria-label="Playback">${['block', 'strum', 'arp'].map(m => `<button type="button" class="${U.S.mode === m ? 'on' : ''}" data-mode="${m}">${{ block: 'Block', strum: 'Strum', arp: 'Arpeggio' }[m]}</button>`).join('')}</div>`;
    },
    l_inside() {
      const L = D().L, i = L.inside;
      return `<h2>How it works</h2><p>${U.F(L.why)}</p>
        <h3>The shape</h3><p>Plain numbers count from the chord’s root. Roman numerals count from the key.</p>${Build.formula(D().chords.X)}
        <h3>Each note’s job</h3><p class="hint">Tap a note to take it out and hear what it was doing.</p>
        <div class="nrows">${L.rows.map(r => `<button class="nrow" type="button" data-note="${r.i}" data-deg="${r.deg}" aria-label="Take out this note"><span class="chip">${U.FB(`{${r.deg}}`)}</span><span class="what"><b>${r.name[0].toUpperCase() + r.name.slice(1)}</b> ${U.FB(r.job)}<small>In the key: ${r.pull === 'home' ? 'home' : U.FB(r.pull)}</small></span></button>`).join('')}</div>
        <h3>What’s rubbing</h3>
        <p>${i.size} different notes, with ${plural(i.tritones, 'tritone')}, ${plural(i.rubs, 'semitone rub')} and ${plural(i.fifths, 'clean fifth')}. ${i.tritones > 1 ? 'More than one tritone: it badly wants to move.' : i.tritones ? 'The tritone is the part that wants to move.' : i.rubs > 1 ? 'No tritone, so the tension is all texture, not direction.' : i.rubs ? 'One rub and no tritone: colour without urgency.' : 'Nothing rubs and nothing pulls. It can stay as long as you like.'}</p>
        ${Build.friction(D().chords.X)}
        <h3>What to play over it</h3><p>${U.esc(L.scale.name)} from ${U.F(`{${L.scale.root}}`)}. Its notes light up on the keyboard.</p>
        <button class="line" type="button" data-scale><span class="go" aria-hidden="true"></span>Hear the scale over the chord</button>`;
    },
    l_moves() {
      const L = D().L;
      return `<h2>Where it goes</h2><p>Watch the lights: a small slide is what makes a change feel smooth.</p>
        ${L.go.map((m, i) => `<section class="mv2">${line(`go.${i}`, m.names)}
          <p>${U.F(m.text)}</p>${m.voices.length ? `<ul class="voices" aria-label="How each note moves">${m.voices.map(v => `<li>${U.FB(`{${v.from}}`)}<span class="${v.by > 0 ? 'up' : v.by < 0 ? 'dn' : 'eq'}">${v.by ? Math.abs(v.by) : ''}</span>${v.by ? U.FB(`{${v.to}}`) : '<em>stays</em>'}</li>`).join('')}</ul>` : ''}${m.seq.length > 1 ? `<details class="mech"><summary>The mechanics</summary>${Build.change(D().chords[m.seq[m.from]], D().chords[m.seq[m.from + 1]], Build.modeOf(m.seq.map(k => D().chords[k])))}</details>` : ''}<button class="take" type="button" data-build="${U.esc(L.src.go[i])}|Move ${i + 1}">Change this in Build</button></section>`).join('')}`;
    },
    l_views() {
      const L = D().L;
      return `<h2>${['', '', 'Two', 'Three', 'Four'][L.views.length] || 'More'} ways to see it</h2><p>Same notes, different maps. Keep the one that helps you find it again.</p>
        ${L.views.map((v, i) => `<section class="vw"><h3>${U.esc(v.h)}</h3><p>${U.F(v.text)}</p>${v.at ? `<button class="line split" type="button" data-view="${i}"><span class="go" aria-hidden="true"></span><span><i class="lo"></i>lower, <i class="hi"></i>upper, then both</span></button>` : ''}</section>`).join('')}`;
    },
    l_use() {
      const L = D().L, g = Audio2.GROOVES[L.groove].label.toLowerCase();
      return `<h2>Use it today</h2>
        <p>A four-bar loop${L.groove === 'none' ? ', no drums' : `, ${U.esc(g)} groove`}. Switch between the two while it plays.</p>
        <div class="chain bars">${chain(L.loop.names)}</div>
        <div class="ab"><button type="button" data-loop="plain">Plain</button><button type="button" data-loop="with">With today’s chord</button><button type="button" class="stopb" data-loopstop>Stop</button></div>
        <h3>Ten minutes in FL Studio</h3>
        <ol class="do">${L.use.map(u => `<li>${U.F(u)}</li>`).join('')}</ol>
        <button class="mid" type="button" draggable="true" data-midi="0">Send the loop as MIDI</button>
        <button class="take" type="button" data-build="${U.esc(L.src.loop)}|Today’s loop">Change this loop in Build</button>`;
    },
    l_check() { return `${this.quiz({ h: 'Could you use it?', p: 'Real situations, no listening tests. Miss no more than one and tomorrow opens early.' })}<div class="tom">${this.tomorrow()}</div>`; }
  };
})();
