/* Deck content: the suspended 4th.
   Notes are degree tokens ({1}, {4}, {b7}...) spelled in the current key.
   Chords are degree lists; the first degree is the bass; "deg@n" pins the octave.
   Each layer is a list of SCREENS. One screen = one idea:
     text     {h, p}                      heading + at most two sentences
     list     {h, items:[[term, desc]]}   at most five short lines
     listen   {h, p, ex:[{l, seq, note}]} buttons + piano roll
     quote    {p, words}
     practice {why, apply, watch}         one sentence each
     principle{h, p, ex, vault}
     voice    {voice, h, p}               moves for one note (Mechanics)
     hero / tryit / quiz / mood / map / prog / song / prompt
*/
(window.DECKS = window.DECKS || []).push({
  id: 'sus4', day: 2,
  teaser: 'Take the 3rd out and put {4} in its place. A chord that waits.',
  name: '{1}sus4', full: 'Suspended fourth', formula: '1 4 5',
  hero: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },

  chords: {
    sus4: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    min: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    sus2: { n: '{1}sus2', d: ['1@-1', '1', '2', '5'] },
    sus4close: { n: '{1}sus4 close', d: ['1@0', '4', '5'] },
    sus4spread: { n: '{1}sus4 spread', d: ['1@-1', '5@-1', '4'] },
    quartal: { n: 'Quartal stack', d: ['5@-1', '1', '4'] },
    power: { n: '{1}5', d: ['1@-1', '5@-1', '1'] },
    v7: { n: '{5}7', d: ['5@-2', '7@-1', '2', '4'] },
    v7shell: { n: '{5}7 shell', d: ['7@-1', '4', '5'] },
    v7sus: { n: '{5}7sus4', d: ['5@-2', '4@-1', '6@-1', '1'] },
    v: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    cad64: { n: '{1}/{5}', d: ['5@-2', '1', '3', '5'] },
    iv64: { n: '{4}/{1}', d: ['1@-1', '1', '4', '6'] },
    ivm64: { n: '{4}m/{1}', d: ['1@-1', '1', '4', 'b6'] },
    lyd: { n: '{1}sus♯4', d: ['1@-1', '1', '#4', '5'] },
    add9: { n: '{1}add9 close', d: ['1@-1', '1', '2', '3', '5'] },
    add9spread: { n: '{1}add9 spread', d: ['1@-1', '5@-1', '3', '2@1'] },
    maj7close: { n: '{1}maj7 close', d: ['1@-1', '5', '7', '1@1', '3@1'] },
    maj7spread: { n: '{1}maj7 spread', d: ['1@-1', '5@-1', '3', '7'] },
    madd9: { n: '{1}m(add9)', d: ['1@-1', '1', '2', 'b3', '5'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    bVI: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1', 'b3'] },
    bVIIoverI: { n: '{b7}/{1}', d: ['1@-1', 'b7@-1', '2', '4'] },
    vim7: { n: '{6}m7', d: ['6@-2', '1', '3', '5'] },
    ivsus2: { n: '{4}sus2', d: ['4@-1', '4', '5', '1@1'] },
    iim7: { n: '{2}m7', d: ['2@-1', '4', '6', '1@1'] },
    imaj9: { n: '{1}maj9', d: ['1@-1', '3', '5', '7', '2@1'] },
    vsus4: { n: '{5}sus4', d: ['5@-2', '5@-1', '1', '2'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-1', '1', 'b3', '5'] }
  },

  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Hear what’s missing', p: 'Follow the {4}. It falls to {3} for major, or to {b3} for minor.',
          ex: [{ l: 'To major', seq: ['sus4', 'maj'] }, { l: 'To minor', seq: ['sus4', 'min'] }, { l: 'Major, sus4, major', seq: ['maj', 'sus4', 'maj'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'sus2', 'v:Fourth-Species Counterpoint and Suspensions'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard the pull. Next, the note that causes it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^: {1}, {3} and {5}.', to: ['1@0', '3', '5'] },
          { p: 'Slide {3} up one key to {4}.', from: ['1@0', '3', '5'], to: ['1@0', '4', '5'] }],
          p: 'That’s {1}sus4. The 3rd is gone, so the chord is neither happy nor sad. It waits.' },
        { k: 'text', h: 'A 4th and a 2nd', p: '{1} up to {4} is a perfect 4th. {4} up to {5} is a major 2nd. Together they span a perfect 5th.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Quality lives in the 3rd', p: 'Major and minor triads share the same root and 5th. Only the 3rd differs, so without it the chord can be neither.' },
        { k: 'practice', why: 'Leaving notes out is a tool. Shell voicings, rootless voicings and power chords all use it.',
          apply: 'Use it where you want the listener to wait: the last bar of a pre-chorus, or under a held vocal.',
          watch: 'The melody can decide for the chord. A vocal on {3} turns it into plain major.' },
        { k: 'listen', h: 'Spacing changes the feeling', ex: [
          { l: 'Close', seq: ['sus4close'], note: '{4} and {5} are a 2nd apart and rub. Tight, bell-like.' },
          { l: 'Spread', seq: ['sus4spread'], note: 'Pull {4} and {5} apart and the rub is gone. Open and hollow.' },
          { l: 'In 4ths', seq: ['quartal'], note: 'Same notes stacked {5}, {1}, {4}. It stops sounding rooted.' }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Two possible roots', p: 'Hindemith gave every interval a root. A 5th’s root is its lower note. A 4th’s root is its upper note.' },
        { k: 'text', h: 'Both at once', p: '{1} to {5} points to {1}. {1} to {4} points to {4}. The chord holds both answers, and that is what “suspended” feels like.' },
        { k: 'text', h: 'The overtone view', p: '{1}’s overtones include {5} and {3}, never {4}. But {1} is an overtone of {4}. Dropping {4} to {3} removes the rival.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'sus2', 'quartal', 'power', 'v:Bass as Harmonic Coordinate System', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Now where it comes from, where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Into major', ex: [{ l: '{1}sus4, {1}', seq: ['sus4', 'maj'] }],
          t: [0.6, 0.05], what: '{4} steps down a semitone to {3}. Nothing else moves.',
          means: 'A resolution: a tense note settles onto a stable one. Your ear was waiting for {3}, and now it has it.',
          feels: 'A held breath let out. Relief and arrival.' },
        { k: 'move', h: 'Into minor', ex: [{ l: '{1}sus4, {1}m', seq: ['sus4', 'min'] }],
          t: [0.6, 0.15], what: '{4} drops a whole tone to {b3}.',
          means: 'Still a resolution, but the answer is minor. The wait ends somewhere darker than expected.',
          feels: 'Arrival with a twist, like opening a door onto a dimmer room.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'move', h: 'Held over', ex: [{ l: '{4}/{1}, {1}sus4, {1}', seq: ['iv64', 'sus4', 'maj'] }],
          t: [0.25, 0.6, 0.05], what: '{4} is already sounding in {4}/{1}. The chord changes, {4} stays and clashes, then falls to {3}.',
          means: 'This is a suspension: prepare, hold, release. The held note is left over from the last chord and has to catch up.',
          feels: 'A lingering echo, like the last word of a sentence hanging in the air.' },
        { k: 'move', h: 'Out of nowhere', ex: [{ l: '{5}, {1}sus4, {1}', seq: ['v', 'sus4', 'maj'] }],
          t: [0.35, 0.6, 0.05], what: 'From {5}^, {4} appears without being in the chord before.',
          means: 'Unprepared. The tension is added on purpose, not carried over.',
          feels: 'More of a jolt. A deliberate pause rather than a natural echo.' },
        { k: 'practice', why: 'This is the fourth-species rule from your Vault, frozen into one chord.',
          apply: 'End a loop on an unresolved sus4. The next downbeat becomes the release.',
          watch: 'Resolving up to {5} sounds like the question was ignored.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'move', h: 'The dominant sus', ex: [{ l: '{5}7sus4, {1}', seq: ['v7sus', 'maj'] }, { l: '{5}7sus4, {5}7, {1}', seq: ['v7sus', 'v7', 'maj'] }],
          t: [0.45, 0.05], what: '{5}7sus4 ({5}, {1}, {2}, {4}) sits where {5}7 would, right before home.',
          means: 'The dominant ({5}7) is the chord that points home: its {7} wants to rise to {1}. The sus version swaps {7} for {1}, so home is already sounding.',
          feels: 'Seeing home from the end of the street. A softer, warmer pull that can wait or slide straight in.' },
        { k: 'text', h: 'Gospel to fusion', p: 'Voiced as {4}/{5}, it is the gospel and R&B delay: the band leans on it while the singer holds the last word. Herbie Hancock’s “Maiden Voyage” uses 7sus4 chords as places to stay, so nothing feels like it has to land.' },
        { k: 'listen', h: 'Delay the dominant', p: 'The sus dominant stretches the moment before home by a whole bar.', ex: [{ l: '{2}m7, {5}7sus4, {5}7, {1}maj9', seq: ['iim7', 'v7sus', 'v7', 'imaj9'], note: '{2}m7 sets up, the sus dominant hovers, {5}7 tightens, {1}maj9 lands.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'v7sus', 'iv64', 'v:Fourth-Species Counterpoint and Suspensions', 'v:Harmonic Fragility and Tonic Withholding'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note, and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{4}', h: '{4} leans down', p: 'A semitone above {3}. The strongest pull in the chord.' },
        { k: 'voice', voice: '{5}', h: '{5} holds', p: 'Usually stays put. When it moves, it moves as a neighbour.' },
        { k: 'voice', voice: '{1}', h: '{1} changes the chord', p: 'Move the bass and the chord gets a new name.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'One note, two chords', p: '{4} is also the 7th of {5}7. In both chords it falls to {3}, which is why sus4, {5}7, {1}^ feels inevitable.' },
        { k: 'text', h: 'Pulls go both ways', p: '{7} rises to {1}. {4} falls to {3}, and {b6} falls to {5}. A semitone pulls in either direction.' },
        { k: 'principle', h: 'A 4th above the bass', p: 'Any exposed 4th creates a rival root. The cadential 6/4 ({1}/{5}) is really {5}^ with two suspensions on top.',
          ex: [{ l: '{1}/{5}, {5}7, {1}', seq: ['cad64', 'v7', 'maj'] }, { l: '{4}/{5}', seq: ['v7sus'] }], vault: 'Bass as Harmonic Coordinate System' },
        { k: 'principle', h: 'The close-2nd rub', p: 'Notes a 2nd apart, voiced close, rub. The same happens in add9, maj7 and m(add9). Spread them and it stops.',
          ex: [{ l: 'add9 close', seq: ['add9'] }, { l: 'add9 spread', seq: ['add9spread'] }, { l: 'maj7 close', seq: ['maj7close'] }, { l: 'maj7 spread', seq: ['maj7spread'] }], vault: 'Low-Interval Limit' },
        { k: 'principle', h: 'No 3rd, no verdict', p: 'Power chords and open 5ths share this. Jazz shells do the opposite: they keep {3} and {7} because those are the identity.',
          ex: [{ l: 'Power chord', seq: ['power'] }, { l: '{5}7 shell', seq: ['v7shell'] }] },
        { k: 'principle', h: 'Why distortion likes it', p: 'Tempered 3rds are about 14 cents off pure, so distortion turns them grainy. 4ths and 5ths are 2 cents off and stay clean.',
          ex: [{ l: 'sus4', seq: ['sus4'] }, { l: 'Major', seq: ['maj'] }], vault: 'Harmonic Saturation: Even vs Odd' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'One shape, three names', p: '{1} {4} {5} reduces to the set [0, 2, 7]. So do {1}sus2 and the stack {5} {1} {4}. Only the bass changes the name.' },
        { k: 'text', h: 'Made of what triads lack', p: '[0, 2, 7] holds one 2nd and two 4ths or 5ths, and no 3rds or 6ths at all. A triad is built almost entirely from 3rds.' },
        { k: 'text', h: 'Its own mirror', p: 'Turn major upside down and you get minor. Turn [0, 2, 7] upside down and you get [0, 2, 7]. There is no opposite, so it sounds neutral.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'lyd', 'iv64', 'ivm64', 'v7shell', 'cad64', 'v:Harmonic Saturation: Even vs Odd'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'Enough mechanics. What does it feel like?', layers: [
      { tier: 'surface', screens: [
        { k: 'quote', p: 'A question asked in a cathedral, while the echo decides the answer.', words: 'Anticipation, openness, a held breath' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Spacious, not happy or sad', p: 'Without a 3rd it borrows its mood from the arrangement. Brass makes it heroic, a choir sacred, a long pad vast, a high pluck playful.' },
        { k: 'mood', h: 'On the mood map', tense: 0.45, bright: 0.62 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['power', 'sus2', 'add9', 'maj', 'min'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it feels that way: part physics, part habit.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it feels that way', items: [
          ['No 3rd', 'Your ear can’t file it as happy or sad.'],
          ['A 4th and a 2nd', 'Mild, bright tension rather than dark.'],
          ['Habit', 'You’ve heard {4} fall to {3} thousands of times.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Expectation', p: 'Your brain predicts what comes next, and after a sus4 it predicts the 3rd. The pull is the gap between that prediction and now.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Roughness', p: 'In C, close F4 and G4 are 43 Hz apart, inside one hearing filter about 65 Hz wide. They beat gently, and you hear shimmer.' },
        { k: 'text', h: 'Where roughness peaks', p: 'Plomp and Levelt (1965) found roughness peaks near a quarter of that filter width. Move the 5th up an octave and it disappears.' },
        { k: 'text', h: 'Why lows get muddy', p: 'Those filters are relatively wider in the low register. The same voicing an octave or two down turns to mud: your Vault’s Low-Interval Limit.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['add9', 'maj7close', 'v:Low-Interval Limit', 'v:Logarithmic Nature of Pitch Perception'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Rock and folk', 'Hammered-on inside strummed open chords.'],
          ['Gospel', 'The {5}7sus4 delay before home.'],
          ['Film and games', 'Heroic brass, title screens, wide vistas.'],
          ['Jazz and fusion', '7sus4 chords as destinations.'],
          ['Trap and lo-fi', 'Keys that let the 808 and vocal choose the mood.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'Five keys, one chord', items: [
          ['Key of {1}', 'I, waiting to settle.'],
          ['Key of {4}', 'V, the delayed dominant.'],
          ['Key of {b7}', 'II, modal and floating.'],
          ['Key of {b3}', 'VI, minor territory without the sadness.'],
          ['Key of {b6}', 'III, bright and unusual.']] },
        { k: 'text', h: 'A natural pivot', p: 'A major triad fits three major keys. This chord fits five, which is why sus chords are a smooth way to change key.' },
        { k: 'list', h: 'A short history', items: [
          ['1700s', 'The 4–3 suspension is a counterpoint rule (Fux, 1725).'],
          ['Hymns', 'It becomes a cadence signature.'],
          ['1960s', 'Modal jazz and rock guitar use it as a colour.'],
          ['Now', 'Lo-fi, ambient and game music leave it unresolved.']] },
        { k: 'text', h: 'Herbie Hancock', p: '“Maiden Voyage” (1965) is built almost entirely on 7sus4 chords that never resolve. The harmony glides instead of pulling.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Maiden%20Voyage%20Herbie%20Hancock' } },
        { k: 'listen', h: 'The Mario cadence', p: '{b6}^, {b7}^, {1}^: the lift from Super Mario Bros.’ level-clear fanfare. The bass climbs in whole tones from chords borrowed from minor, so home arrives as a victory. Here a sus4 opens it.',
          ex: [{ l: 'Play it', seq: ['sus4', 'maj', 'bVI', 'bVII', 'maj'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['v7sus', 'bVII', 'bVI', 'quartal'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Close', seq: ['sus4close'] }, { l: 'Spread', seq: ['sus4spread'] }, { l: 'In 4ths', seq: ['quartal'] }, { l: '{4}/{5}', seq: ['v7sus'] }] },
        { k: 'list', h: 'On guitar', items: [['Dsus4', 'x x 0 2 3 3'], ['Asus4', 'x 0 2 2 3 0'], ['Esus4', '0 2 2 2 0 0']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Register', 'Keep {4} and {5} above about {1}3.'],
          ['808', 'No 3rd in the keys, so the 808 can slide freely.'],
          ['Saturation', 'Takes distortion cleanly.'],
          ['Stereo', 'Pan {4} and {5} apart in a pad for width that stays mono-safe.']] },
        { k: 'list', h: 'Sound pairing', items: [
          ['Vast', 'Wide pad or brass, hall reverb, 40–80 ms pre-delay.'],
          ['Sacred', 'Choir or organ, long plate.'],
          ['Playful', 'Dry pluck or square wave, high and short.'],
          ['Lo-fi', 'Rhodes, tape wobble, dull top end.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Topline', 'A vocal on {3} cancels the sus.'],
          ['Overuse', 'Resolve at least once so the ear remembers.'],
          ['Tempo', 'Give it two beats or more, or it passes unnoticed.'],
          ['Minor keys', '{4} to {b3} pulls less than {4} to {3}.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['quartal', 'v7sus', 'power', 'v:Harmonic Saturation: Even vs Odd', 'v:Haas Effect Stereo Widening and Its Mono Phase Trap'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 3', p: 'A lo-fi loop with a gap. Pick a chord and hear how the whole phrase changes.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'sus2', 'v7sus', 'quartal', 'power', 'iv64', 'v:Fourth-Species Counterpoint and Suspensions'] }] }
    ] },

    { id: 'feed', t: 'Ideas', bridge: 'Ideas to take into FL Studio.', feed: true, layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Lo-fi turn', seq: ['ivsus2', 'sus4', 'maj', 'vim7'], groove: 'lofi', p: 'Resolve only on the third chord.' },
        { k: 'prog', h: 'Gospel delay', seq: ['iim7', 'v7sus', 'v7', 'imaj9'], groove: 'rnb', p: 'The sus dominant pushes arrival back a full bar.' },
        { k: 'prog', h: 'Trap, uncommitted', seq: ['sus4', 'min', 'bVImaj7', 'vsus4'], groove: 'trap', p: 'Let the 808 and topline set the mood.' },
        { k: 'prog', h: 'Modal hover', seq: ['sus4', 'bVIIoverI', 'sus4', 'sus2'], groove: 'fusion', p: 'A pedal on {1}, and no 3rd anywhere.' },
        { k: 'prog', h: 'Victory lap', seq: ['sus4', 'maj', 'bVI', 'bVII', 'maj'], groove: 'game', p: 'Suspension, then the ♭VI ♭VII lift.' },
        { k: 'prog', h: 'Minor plagal sigh', seq: ['sus4', 'maj', 'ivm64', 'maj'], groove: 'cinematic', p: 'Two falls in a row: {4} to {3}, then {b6} to {5}.' },
        { k: 'song', h: 'The Who, “Pinball Wizard”', p: 'The acoustic intro is built on strummed suspended chords.', u: 'https://open.spotify.com/search/Pinball%20Wizard%20The%20Who' },
        { k: 'song', h: 'Herbie Hancock, “Maiden Voyage”', p: '7sus4 chords as destinations.', u: 'https://open.spotify.com/search/Maiden%20Voyage%20Herbie%20Hancock' },
        { k: 'prompt', h: 'Write with it', p: 'Make an 8-bar loop where the only 3rd appears in bar 8.' },
        { k: 'prompt', h: 'Write with it', p: 'Start a chorus on a sus4 and resolve on beat 3. Compare it with starting on the plain chord.' }
      ] }
    ] }
  ],

  // All single-voice moves by ±1 / ±2 semitones from {1} {4} {5}
  atlasFrom: ['1@0', '4', '5'],
  atlas: [
    { v: '{4}', mv: 'down 1', to: ['1@0', '3', '5'], n: '{1}', fx: 'The classic release into major.', star: true },
    { v: '{4}', mv: 'down 2', to: ['1@0', 'b3', '5'], n: '{1}m', fx: 'A darker release into minor.' },
    { v: '{4}', mv: 'up 1', to: ['1@0', '#4', '5'], n: '{1}sus♯4', fx: 'Lydian. The pull disappears.' },
    { v: '{4}', mv: 'up 2', to: ['1@0', '5', '5@0'], n: '{1}5', fx: 'Merges into the 5th. A power chord.' },
    { v: '{5}', mv: 'up 1', to: ['1@0', '4', 'b6'], n: '{4}m/{1}', fx: 'Minor plagal over a pedal. An ache.', star: true },
    { v: '{5}', mv: 'up 2', to: ['1@0', '4', '6'], n: '{4}/{1}', fx: 'The plagal “amen” over a pedal.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', '4', 'b5@0'], n: '{1}sus4♭5', fx: 'Locrian cluster. Eerie.' },
    { v: '{5}', mv: 'down 2', to: ['1@0', '4', '4@0'], n: 'Bare 4th', fx: 'Just {1} and {4}. Maximum ambiguity.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '4', '5'], n: '{5}7 shell', fx: 'The dominant appears. Two notes now pull home.', star: true },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', '4', '5'], n: '{5}m7 shell', fx: 'The bass drifts down. Modal colour.' },
    { v: '{1}', mv: 'up 1', to: ['b2@0', '4', '5'], n: '{5}7♭5 shell', fx: 'A tritone in the bass. The door to tritone subs.' },
    { v: '{1}', mv: 'up 2', to: ['2@0', '4', '5'], n: '{5}7, no 3rd', fx: 'A dominant that is still suspended.' }
  ],

  quiz: [
    { q: "Bar 4 lands on {1}^. You want bar 3 to make people wait for it. What goes there?", o: ["{1}sus4", "{1}^", "{1}5"], a: 0, w: "{4} hangs one semitone above {3}, so bar 4 feels like an answer." },
    { q: "Your {1}sus4 pad needs to settle. What do you move?", o: ["{5} up to {6}", "{4} down to {3}", "{1} up to {2}"], a: 1, w: "Only the hanging note has to move. The rest can ring on." },
    { q: "The singer is holding {3} while you play {1}sus4. What happens?", o: ["It clashes with {4}", "It blends in", "It turns minor"], a: 0, w: "{3} and {4} are one semitone apart. Wait for the singer to leave {3}, or use {1}^." }
  ],

  tryit: { loop: ['ivsus2', 'vim7', null, 'maj'], options: [
    { k: 'sus4', l: '{1}sus4', fx: 'Bar 3 asks, bar 4 answers. The loop breathes.' },
    { k: 'maj', l: '{1}', fx: 'Home arrives early, so bar 4 just repeats it.' },
    { k: 'v7sus', l: '{5}7sus4', fx: 'A stronger gospel lean into bar 4.' }
  ] },

  rel: {
    maj: '{4} falls a semitone to {3}', min: '{4} falls a whole tone to {b3}',
    sus2: 'Same shape [0, 2, 7], different bass', quartal: 'Same notes stacked in 4ths',
    power: 'Also leaves out the 3rd', v7sus: 'The dominant version',
    iv64: '{5} moves up to {6} over {1}', ivm64: '{5} moves up to {b6} over {1}',
    lyd: '{4} raised a semitone', v7shell: 'Bass drops a semitone to {7}',
    cad64: 'Also has a 4th above the bass', add9: 'Also has a close 2nd',
    maj7close: 'Also rubs, {7} against {1}', bVII: 'Contains {4}', bVI: 'Partner in the ♭VI ♭VII lift'
  },
  vault: {
    'Fourth-Species Counterpoint and Suspensions': 'Prepare, hold, resolve down by step.',
    'Bass as Harmonic Coordinate System': 'A 4th above the bass is what makes second inversion unstable.',
    'Low-Interval Limit': 'Why close voicings turn to mud down low.',
    'Harmonic Fragility and Tonic Withholding': 'An unresolved sus withholds the tonic inside one chord.',
    'Harmonic Saturation: Even vs Odd': 'Why 4ths and 5ths survive distortion.',
    'Logarithmic Nature of Pitch Perception': 'Hearing filters are relatively wider in the lows.',
    'Haas Effect Stereo Widening and Its Mono Phase Trap': 'Widen with panning, not short delays.'
  },
  nodes: {
    maj: 'Major', min: 'Minor', sus2: 'sus2', quartal: 'Quartal', power: 'Power chord',
    v7sus: '7sus4', iv64: 'IV over I', ivm64: 'iv over I', lyd: 'sus♯4', v7shell: 'V7 shell',
    cad64: 'Cadential 6/4', add9: 'add9', maj7close: 'maj7', bVII: '♭VII', bVI: '♭VI'
  }
});
