/* Day 4: the added 9th. Same format as content/sus4.js. */
(window.DECKS = window.DECKS || []).push({
  id: 'add9', day: 4,
  teaser: 'Put the 3rd back into sus2. Colour without tension.',
  name: '{1}add9', full: 'Added ninth', formula: '1 3 5 9',
  hero: { n: '{1}add9', d: ['1@-1', '5@-1', '3', '2@1'] },

  chords: {
    add9: { n: '{1}add9', d: ['1@-1', '5@-1', '3', '2@1'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '1@1'] },
    sus2: { n: '{1}sus2', d: ['1@-1', '1', '2', '5'] },
    min: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    add9top: { n: '{1}add9', d: ['1@-1', '3', '5', '2@1'] },
    majtop: { n: '{1}', d: ['1@-1', '3', '5', '1@1'] },
    add2: { n: '{1}add2 close', d: ['1@-1', '1', '2', '3', '5'] },
    add9low: { n: '{1}add9 low', d: ['1@-2', '1@-1', '2', '3'] },
    madd9: { n: '{1}m(add9)', d: ['1@-1', '1', '2', 'b3', '5'] },
    madd9spread: { n: '{1}m(add9) spread', d: ['1@-1', '5@-1', 'b3', '2@1'] },
    maj9: { n: '{1}maj9', d: ['1@-1', '5@-1', '3', '7', '2@1'] },
    six9: { n: '{1}6/9', d: ['1@-1', '5@-1', '3', '6', '2@1'] },
    dom9: { n: '{1}9', d: ['1@-1', '3', 'b7', '2@1'] },
    v: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    vsus4: { n: '{5}sus4', d: ['5@-2', '5@-1', '1', '2'] },
    vim7: { n: '{6}m7', d: ['6@-2', '1', '3', '5'] },
    vimadd9: { n: '{6}m(add9)', d: ['6@-2', '6@-1', '7@-1', '1', '3'] },
    ivadd9: { n: '{4}add9', d: ['4@-2', '4@-1', '6@-1', '1', '5'] },
    iim7: { n: '{2}m7', d: ['2@-1', '4', '6', '1@1'] },
    v7sus: { n: '{5}7sus4', d: ['5@-2', '4@-1', '6@-1', '1'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-1', '1', 'b3', '5'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] }
  },

  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Hear the extra note', p: 'Same chord, with and without {2} on top. Listen for the sparkle.',
          ex: [{ l: 'Plain, then add9', seq: ['maj', 'add9'] }, { l: 'sus2, then add9', seq: ['sus2', 'add9'] }, { l: 'Major, then minor add9', seq: ['add9', 'madd9spread'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus2', 'maj', 'madd9', 'maj9', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard the sparkle. Next, where it comes from.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^, spread out: {1} low, then {5}, then {3}.', to: ['1@-1', '5@-1', '3'] },
          { p: 'Add {2} on top, above {3}.', from: ['1@-1', '5@-1', '3'], to: ['1@-1', '5@-1', '3', '2@1'] }],
          p: 'That’s {1}add9. It’s still a happy major chord, with one extra note that sparkles.' },
        { k: 'text', h: '“Add” means no 7th', p: 'add9 is a triad plus a 9th. Add the 7th as well and it becomes maj9, which is a different, jazzier sound.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'add9 or add2?', p: 'Same notes. add2 usually means {2} sits next to {3} in a cluster. add9 means it sits on top, an octave higher.' },
        { k: 'listen', h: 'Where you put {2} matters', ex: [
          { l: 'On top', seq: ['add9'], note: '{2} a 7th above {3}. Clear, bright, expensive.' },
          { l: 'Clustered', seq: ['add2'], note: '{1}, {2}, {3} in a row. Warm and a little smudged.' },
          { l: 'Too low', seq: ['add9low'], note: 'The same cluster an octave down. Mud.' }] },
        { k: 'practice', why: 'add9 is the cheapest way to make a triad sound produced.',
          apply: 'Keep {2} as the highest note of your chord, and leave the 7th out.',
          watch: 'In the bass register, {2} and {3} blur. Keep them above about {1}3.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The mu chord', p: 'Steely Dan’s Walter Becker and Donald Fagen called the clustered add2 the “mu major”. It is one of their signature sounds.' },
        { k: 'text', h: 'The overtone view', p: '{3} is the 5th overtone of {1} and {2} is the 9th. add9 is just more of {1}’s own spectrum, which is why it sounds settled.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus2', 'add2', 'maj9', 'six9', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Now where it goes, if it goes anywhere, and what that feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Staying put', ex: [{ l: '{1}, then {1}add9', seq: ['maj', 'add9'] }],
          t: [0.05, 0.1], what: 'Usually nothing moves. add9 is a destination.',
          means: 'The 9th is colour, not tension, so it has nowhere it needs to go.',
          feels: 'Home, but nicer. Settled, with a little sparkle.' },
        { k: 'move', h: 'Arriving from sus2', ex: [{ l: '{1}sus2, {1}add9', seq: ['sus2', 'add9'] }],
          t: [0.35, 0.1], what: '{2} holds and {3} arrives underneath it.',
          means: 'The missing verdict arrives: the chord becomes major and keeps its colour.',
          feels: 'The sun coming out. The float turns warm.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'move', h: '9 to 8', ex: [{ l: '{1}add9, {1}', seq: ['add9top', 'majtop'] }],
          t: [0.15, 0.03], what: '{2} on top steps down to {1}.',
          means: 'The old counterpoint resolution: the 9th was a suspension and now it settles.',
          feels: 'A tidy ending, like a full stop after a comma.' },
        { k: 'text', h: 'A stable dissonance', p: 'In 1700s counterpoint a 9th had to resolve. In pop, jazz and film it can stay, because {2} sits a 7th above {3}, not a 2nd.' },
        { k: 'practice', why: 'Once a 9th stops needing resolution, it becomes colour.',
          apply: 'Put add9 on every chord of a slow loop and keep {2} as a common tone where you can.',
          watch: 'On a dominant chord, {2} adds tension instead. That is a 9 chord, not add9.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'move', h: 'Common-tone chains', ex: [{ l: '{1}add9, {5}, {6}m7, {4}add9', seq: ['add9', 'v', 'vim7', 'ivadd9'] }],
          what: '{1}add9 and {5}^ share {2}. {1}add9 and {6}m7 share {1}, {3} and {5}.',
          means: 'When chords share notes, only one or two voices move at each change.',
          feels: 'Smooth, like one long chord changing colour instead of four separate chords.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus2', 'maj', 'v', 'vim7', 'ivadd9', 'v:Fourth-Species Counterpoint and Suspensions'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note, and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{2}', h: '{2} can fall, or stay', p: 'A whole tone above {1}. It falls to the root if you want closure.' },
        { k: 'voice', voice: '{3}', h: '{3} sets the mood', p: 'Lower it a semitone and you have m(add9), one of the most bittersweet sounds in pop.' },
        { k: 'voice', voice: '{5}', h: '{5} can become {6}', p: 'Move it up a tone and add9 becomes 6/9, the jazz and bossa tonic.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Major vs minor add9', p: 'In major, {2} is a whole tone below {3}. In minor it is a semitone below {b3}. The semitone is the ache.',
          ex: [{ l: 'add9', seq: ['add9'] }, { l: 'm(add9)', seq: ['madd9spread'] }, { l: 'm(add9) close', seq: ['madd9'] }] },
        { k: 'principle', h: 'Colour notes vs function notes', p: 'The 3rd and 7th decide what a chord is. 9ths, 11ths and 13ths only colour it. add9 is the first step into colour.',
          ex: [{ l: 'add9', seq: ['add9'] }, { l: 'maj9', seq: ['maj9'] }, { l: '6/9', seq: ['six9'] }] },
        { k: 'principle', h: 'Low-interval limit', p: 'Small intervals get muddy as they go lower. Your Vault idea, applied: 2nds want to live above about {1}3.',
          ex: [{ l: 'High cluster', seq: ['add2'] }, { l: 'Low cluster', seq: ['add9low'] }], vault: 'Low-Interval Limit' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'A pentatonic chord', p: '{1}, {2}, {3}, {5} are four of the five notes of the major pentatonic scale. Add {6} and you have all five: the 6/9.' },
        { k: 'text', h: 'No avoid notes', p: 'The pentatonic has no semitones, so add9 has nothing that clashes. That is why it suits any melody in the key.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['madd9', 'maj9', 'six9', 'dom9', 'add2', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'Enough mechanics. What does it feel like?', layers: [
      { tier: 'surface', screens: [
        { k: 'quote', p: 'Sun through a window, catching the dust.', words: 'Warm, settled, a little sparkle' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Happy, but softer', p: 'A plain major chord can sound naive. The 9th adds a touch of longing without changing the mood.' },
        { k: 'mood', h: 'On the mood map', tense: 0.2, bright: 0.8 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'sus2', 'madd9', 'maj9'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it feels that way: part physics, part habit.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it feels that way', items: [
          ['Major 3rd', 'The verdict is in: bright.'],
          ['9th on top', 'A high, gentle dissonance that sparkles.'],
          ['Pentatonic', 'No semitones, so nothing grates.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Habit', p: 'Decades of pop ballads and worship songs have taught your ear that add9 means warmth. Context carries the meaning.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Spacing and roughness', p: 'Spread out, {2} is a 7th above {3} and they sit in separate hearing filters. Clustered, they share one, and you hear a soft beat.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['add2', 'six9', 'v:Low-Interval Limit', 'v:Logarithmic Nature of Pitch Perception'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Pop ballads', 'Piano intros on add9 shapes.'],
          ['R&B and neo-soul', 'Keys where every chord has a 9th.'],
          ['Worship', 'Big open add9 guitars.'],
          ['Lo-fi', 'Rhodes add9 with a dull top.'],
          ['Games', 'Menus and safe places.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The Police', p: 'Andy Summers’ guitar part in “Every Breath You Take” stretches a 9th into each shape. It is why the arpeggio rings instead of thudding.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Every%20Breath%20You%20Take%20The%20Police' } },
        { k: 'text', h: 'Steely Dan', p: 'Their “mu major” is add2 voiced as a cluster. Listen to their keys and you will hear it everywhere.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Steely%20Dan' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['add2', 'maj9', 'ivadd9', 'vimadd9'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: '9th on top', seq: ['add9'] }, { l: 'Cluster', seq: ['add2'] }, { l: 'Minor', seq: ['madd9spread'] }] },
        { k: 'list', h: 'On guitar', items: [['Cadd9', 'x 3 2 0 3 3'], ['Gadd9', '3 x 0 2 0 3'], ['Eadd9', '0 2 2 1 0 2']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Top note', 'Let {2} be the highest note. It catches the ear.'],
          ['Vocal', 'If the melody sits on {2}, leave it out of the keys.'],
          ['Low end', 'Bass plays {1}. Never {2}.'],
          ['Brightness', 'A gentle high shelf brings the 9th forward.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Sameness', 'add9 on every chord turns to syrup. Leave one plain.'],
          ['Mud', '{2} beside {3} in the low mids.'],
          ['Dominants', 'On {5}7, a 9th is tension, not colour.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['add2', 'six9', 'maj9', 'v:Harmonic Saturation: Even vs Odd'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 1', p: 'A pop loop with its first chord missing. Pick one and hear the whole loop change.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus2', 'maj', 'madd9', 'maj9', 'six9', 'add2'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Pop, but expensive', seq: ['add9', 'v', 'vim7', 'ivadd9'], groove: 'cinematic', p: 'The most common loop in pop, with 9ths on the {1} and {4}.' },
        { k: 'prog', h: 'Neo-soul keys', seq: ['maj9', 'vimadd9', 'iim7', 'v7sus'], groove: 'rnb', p: 'Every chord carries a colour note.' },
        { k: 'prog', h: 'Bittersweet', seq: ['madd9', 'bVImaj7', 'bVII', 'madd9'], groove: 'slowjazz', p: 'Minor add9 makes the loop ache.' },
        { k: 'prog', h: 'Lo-fi glow', seq: ['ivadd9', 'add9', 'vimadd9', 'v'], groove: 'lofi', p: 'Start on {4}add9 and let {1}add9 feel like arrival.' },
        { k: 'prog', h: 'Safe room', seq: ['add9', 'ivadd9', 'add9', 'vsus4'], groove: 'game', p: 'A menu theme: calm, bright, never resolving hard.' },
        { k: 'song', h: 'The Police, “Every Breath You Take”', p: 'The guitar arpeggio rings with added 9ths.', u: 'https://open.spotify.com/search/Every%20Breath%20You%20Take%20The%20Police' },
        { k: 'prompt', h: 'Write with it', p: 'Take any 4-chord loop you made this month and put a 9th on top of two chords. Keep one plain.' },
        { k: 'prompt', h: 'Write with it', p: 'Write a melody that lands on {2} over {1}add9. Then move it to {3} and compare.' }
      ] }
    ] }
  ],

  // Single-voice moves by ±1 / ±2 semitones from {1} {3} {5} {2}
  atlasFrom: ['1@0', '3', '5', '2@1'],
  atlas: [
    { v: '{2}', mv: 'down 2', to: ['1@0', '3', '5', '1@1'], n: '{1}', fx: 'The 9–8. Colour drains to plain major.', star: true },
    { v: '{2}', mv: 'down 1', to: ['1@0', '3', '5', 'b2@1'], n: '{1}add♭9', fx: 'Phrygian bite. Dark and Spanish.' },
    { v: '{2}', mv: 'up 1', to: ['1@0', '3', '5', '#2@1'], n: '{1}add♯9', fx: 'Major and minor 3rds at once. Bluesy grit.' },
    { v: '{2}', mv: 'up 2', to: ['1@0', '3', '5', '3@1'], n: '{1}', fx: 'Doubles the 3rd. Bright but plain.' },
    { v: '{3}', mv: 'down 1', to: ['1@0', 'b3', '5', '2@1'], n: '{1}m(add9)', fx: 'Bittersweet. The semitone ache.', star: true },
    { v: '{3}', mv: 'down 2', to: ['1@0', '2', '5', '2@1'], n: '{1}sus2', fx: 'The 3rd leaves. Back to yesterday.', star: true },
    { v: '{3}', mv: 'up 1', to: ['1@0', '4', '5', '2@1'], n: '{1}sus4(add9)', fx: 'Both suspensions at once. Open and modern.' },
    { v: '{5}', mv: 'up 2', to: ['1@0', '3', '6', '2@1'], n: '{1}6/9', fx: 'The full pentatonic. Jazz and bossa home.', star: true },
    { v: '{5}', mv: 'up 1', to: ['1@0', '3', '#5', '2@1'], n: '{1}+add9', fx: 'Augmented. Dreamy, whole-tone.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', '3', 'b5', '2@1'], n: '{1}add9♭5', fx: 'Whole-tone colour. Floating.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '3', '5', '2@1'], n: '{3}m7/{7}', fx: 'The bass slips and a minor 7th appears.' },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', '3', '5', '2@1'], n: '{1}9/{b7}', fx: 'A dominant 9th. Bluesy, wants {4}.' }
  ],

  quiz: [
    { q: "A plain {1}^ sounds too basic at the end of a chorus, but it must still feel finished. What do you add?", o: ["{b7}", "{2} up high", "{4}"], a: 1, w: "{2} adds shine without any pull. {b7} would make it want to leave." },
    { q: "Your add9 sounds muddy. What is the first fix?", o: ["Move {2} up an octave", "Add {7}", "Double {1} lower"], a: 0, w: "{1}, {2} and {3} crowd each other when they’re low. Give {2} space." },
    { q: "You want the same shimmer in a sad verse. What do you change?", o: ["{3} to {b3}", "{2} to {b2}", "{5} to {4}"], a: 0, w: "That gives you {1}m(add9): the 9th stays, the mood flips." }
  ],

  tryit: { loop: [null, 'v', 'vim7', 'ivadd9'], options: [
    { k: 'add9', l: '{1}add9', fx: 'Warm and finished. The loop sounds produced.' },
    { k: 'maj', l: '{1}', fx: 'Correct, but plain next to {4}add9.' },
    { k: 'sus2', l: '{1}sus2', fx: 'Floats. The loop never quite starts.' }
  ] },

  rel: {
    sus2: 'Yesterday. add9 puts the 3rd back', maj: '{2} falls to {1}', madd9: '{3} lowered a semitone',
    maj9: 'Add the 7th as well', six9: '{5} rises to {6}', dom9: 'Add {b7}: tension instead of colour',
    add2: 'Same notes, {2} beside {3}', v: 'Shares {2}', vim7: 'Shares {1}, {3}, {5}',
    ivadd9: 'The same colour on {4}', vimadd9: 'The same colour in minor'
  },
  vault: {
    'Low-Interval Limit': 'Why 2nds must live above the low mids.',
    'Fourth-Species Counterpoint and Suspensions': 'Where the 9–8 comes from.',
    'Harmonic Saturation: Even vs Odd': 'Saturation makes close 2nds rougher.',
    'Logarithmic Nature of Pitch Perception': 'Hearing filters are relatively wider in the lows.'
  },
  nodes: {
    sus2: 'sus2', maj: 'Major', madd9: 'm(add9)', maj9: 'maj9', six9: '6/9', dom9: '9',
    add2: 'add2 cluster', v: 'V', vim7: 'vi7', ivadd9: 'IV add9', vimadd9: 'vi add9'
  }
});
