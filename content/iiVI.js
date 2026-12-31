/* Day 11: ii–V–I (progression day). */
(window.DECKS = window.DECKS || []).push({
  id: 'iiVI', day: 11,
  teaser: 'Three chords that point home like an arrow. The sentence jazz is written in.',
  name: '{2}m7', full: 'The ii–V–I', formula: '2 4 6 1',
  hero: { n: '{2}m7', d: ['2@-1', '6@-1', '1', '4'] },
  chords: {
    iiVI: { n: '{2}m7', d: ['2@-1', '6@-1', '1', '4'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '1@1'] },
    ii7: { n: '{2}m7', d: ['2@-1', '4@0', '6', '1@1'] },
    V7: { n: '{5}7', d: ['5@-2', '4@0', '7', '2@1'] },
    Imaj7: { n: '{1}maj7', d: ['1@-1', '3@0', '5', '7'] },
    I: { n: '{1}', d: ['1@-1', '3@0', '5', '1@1'] },
    ii7s: { n: '{2}m7', d: ['2@-1', '1@0', '4'] },
    V7s: { n: '{5}7', d: ['5@-2', '7@-1', '4@0'] },
    Is: { n: '{1}maj7', d: ['1@-1', '7@-1', '3@0'] },
    ii: { n: '{2}m', d: ['2@-1', '2', '4', '6'] },
    V: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    V7a: { n: '{5}7', d: ['5@-2', '5@-1', '7@-1', '4'] },
    vi7: { n: '{6}m7', d: ['6@-2', '5@-1', '1', '3'] },
    iii7: { n: '{3}m7', d: ['3@-1', '7@-1', '2', '5'] },
    VI7: { n: '{6}7', d: ['6@-2', '#1@0', '5', '3@1'] },
    IVmaj7: { n: '{4}maj7', d: ['4@-2', '3@0', '6', '1@1'] },
    iiø: { n: '{2}ø7', d: ['2@-1', '4@0', 'b6', '1@1'] },
    V7b9: { n: '{5}7♭9', d: ['5@-2', '4@0', '7', 'b6'] },
    im7: { n: '{1}m7', d: ['1@-1', 'b3@0', '5', 'b7'] },
    sub: { n: '{b2}7', d: ['b2@-1', '4@0', '7', 'b6'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Three chords, one direction', p: 'Today is about a sequence, not one chord. It starts on {2}m7 and heads home.',
          ex: [{ l: '{2}m7, {5}7, {1}maj7', seq: ['ii7', 'V7', 'Imaj7'], note: 'Ready, steady, home.' }, { l: 'Just {5}7 to {1}', seq: ['V7a', 'I'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7', 'Imaj7', 'IV', 'iiø'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now see how it’s made.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Walk the bass down in fifths', steps: [
          { p: 'Start on {2}m7, played as a shell: bass {2}, then {1} (its 7th) and {4} (its 3rd).', to: ['2@-1', '1@0', '4'] },
          { p: 'The bass falls to {5}. Above it, only {1} moves, down one key to {7}. That’s {5}7.', from: ['2@-1', '1@0', '4'], to: ['5@-2', '7@-1', '4@0'] },
          { p: 'The bass falls to {1}. Only {4} moves, down one key to {3}. That’s {1}maj7.', from: ['5@-2', '7@-1', '4@0'], to: ['1@-1', '7@-1', '3@0'] }],
          p: 'Each bass step is a fifth down. Above it, one note moves one key at a time.' },
        { k: 'list', h: 'Three chords, three jobs', items: [
          ['{2}m7', 'Leaving home. Soft, sets things up.'],
          ['{5}7', 'Tension. Tells you home is next.'],
          ['{1}maj7', 'Home.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Why {2}, {5}, {1}?', p: 'Each root is a fifth above the next. Falling by fifths is the strongest pull a bass can have, and here it happens twice.' },
        { k: 'listen', h: 'Triads first, then 7ths', ex: [
          { l: 'Triads', seq: ['ii', 'V', 'maj'], note: 'Clear, a bit plain.' },
          { l: '7ths', seq: ['ii7', 'V7', 'Imaj7'], note: 'Smooth. Every note slides.' }] },
        { k: 'practice', why: 'This is the most common progression in jazz and very common in R&B, gospel and film.',
          apply: 'Before any {1}^ in your track, try putting {2}m7 then {5}7 in front of it.',
          watch: 'Use it to land somewhere. Looping it endlessly loses the arrival.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: '{2}m7 is a softer {4}', p: '{2}m7 has {2} {4} {6} {1}. {4}^ has {4} {6} {1}. Three shared notes. That’s why {2}m7 can stand in for {4}^, and why both lead well into {5}.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['IV', 'ii', 'V', 'iiø'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Each step, and what it feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Leaving home', ex: [{ l: '{1}maj7, {2}m7', seq: ['Is', 'ii7s'] }], t: [0.1, 0.3],
          what: 'The bass rises one step from {1} to {2}. {7} and {3} each rise one key.',
          means: 'You’ve stepped away. Nothing is urgent yet.',
          feels: 'Stepping out the door. Calm, but going somewhere.' },
        { k: 'move', h: 'Getting ready', ex: [{ l: '{2}m7, {5}7', seq: ['ii7s', 'V7s'] }], t: [0.3, 0.75],
          what: 'The bass falls a fifth to {5}. {1} slides down one key to {7}. {4} stays.',
          means: 'Now {4} and {7} sit together: the tritone. That gap is the tension.',
          feels: 'Taking a breath in. You know what’s coming.' },
        { k: 'move', h: 'Arriving', ex: [{ l: '{5}7, {1}maj7', seq: ['V7s', 'Is'] }], t: [0.75, 0.1],
          what: 'The bass falls a fifth to {1}. {4} falls one key to {3}. {7} stays.',
          means: 'The tritone opens up. {4} relaxes onto {3}, a home note.',
          feels: 'Breathing out. Arrival.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Full chords', p: 'The same moves with every note in. Richer, harder to follow.', ex: [{ l: 'Full', seq: ['ii7', 'V7', 'Imaj7'] }] },
        { k: 'listen', h: 'Chained', p: 'Put a {5}7-type chord before any chord and it becomes a mini home.', ex: [{ l: '{3}m7, {6}7, {2}m7, {5}7, {1}maj7', seq: ['iii7', 'VI7', 'ii7', 'V7', 'Imaj7'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7', 'VI7', 'iii7', 'sub'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{1}', h: '{1} steps down', p: 'In {2}m7, {1} is the 7th. It slides down one key to {7} and makes {5}7.' },
        { k: 'voice', voice: '{4}', h: '{4} stays, then falls', p: 'It holds through {2}m7 and {5}7, then drops to {3} at home.' },
        { k: 'voice', voice: '{7}', h: '{7} arrives and stays', p: 'It appears in {5}7 and holds into {1}maj7, where it becomes the 7th.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Guide tones', p: 'The 3rds and 7ths do the work. 7th of one chord falls to the 3rd of the next, every time.',
          ex: [{ l: 'Shells', seq: ['ii7s', 'V7s', 'Is'] }] },
        { k: 'principle', h: 'The minor version', p: 'In a minor key, {2}ø7 and a darker {5}7♭9 lead to {1}m7. Same direction, more shadow.',
          ex: [{ l: 'Minor ii–V–i', seq: ['iiø', 'V7b9', 'im7'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The tritone sub', p: '{b2}7 shares the same tritone as {5}7. Swap it in and the bass slides down by semitones: {2}, {b2}, {1}.' },
        { k: 'listen', h: 'Hear the sub', ex: [{ l: 'Normal', seq: ['ii7', 'V7', 'Imaj7'] }, { l: 'Tritone sub', seq: ['ii7', 'sub', 'Imaj7'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['iiø', 'V7b9', 'sub', 'im7'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'A sentence with a clear full stop.', words: 'Inevitable, smooth, satisfying, classy' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Satisfying', p: 'You can predict where it goes, and it goes there. That expectation being met is the pleasure.' },
        { k: 'mood', h: '{5}7 on the mood map', tense: 0.75, bright: 0.55 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7', 'Imaj7'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it works so well.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it pulls', items: [
          ['Fifths', 'The bass falls a fifth, twice.'],
          ['Small moves', 'Upper notes move one key or not at all.'],
          ['Tension', '{5}7 has a tritone, and it resolves.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Away, tense, home', p: 'Most music cycles through these three states. ii–V–I does all three in the shortest possible space.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['IV', 'V7'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Jazz standards', 'Chains of ii–V–Is, key after key.'],
          ['Gospel', 'Fast ii–Vs before every big chord.'],
          ['R&B and neo-soul', 'Smooth turnarounds at the end of sections.'],
          ['Film and games', 'Classy, “resolved” endings.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: '“Autumn Leaves”', p: 'The jazz standard is built almost entirely from ii–V–Is: a major one, then a minor one, back and forth.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Autumn%20Leaves%20jazz' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['iiø', 'im7'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to use it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Smooth', seq: ['ii7', 'V7', 'Imaj7'] }, { l: 'Shells', seq: ['ii7s', 'V7s', 'Is'] }, { l: 'Triads', seq: ['ii', 'V', 'maj'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the piano roll', items: [
          ['Voice leading', 'Keep the notes in the same area. Move as little as possible.'],
          ['Bass', 'Play {2}, {5}, {1}. The fifths do the work.'],
          ['Timing', '{2}m7 and {5}7 can share one bar, then {1} gets a full bar.'],
          ['Turnaround', 'Put a ii–V at the end of a loop to send it back to the start.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['ii7s', 'V7s', 'Is'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 1', p: 'A ii–V–I with the first chord missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7', 'Imaj7', 'IV', 'iiø', 'sub'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Classic', seq: ['ii7', 'V7', 'Imaj7', 'Imaj7'], groove: 'jazz', p: 'The basic sentence.' },
        { k: 'prog', h: 'Lo-fi turnaround', seq: ['Imaj7', 'vi7', 'ii7', 'V7'], groove: 'lofi', p: 'The ii–V sends it back to the start.' },
        { k: 'prog', h: 'Minor key', seq: ['iiø', 'V7b9', 'im7', 'im7'], groove: 'slowjazz', p: 'Darker and dramatic.' },
        { k: 'prog', h: 'Chromatic', seq: ['ii7', 'sub', 'Imaj7', 'IVmaj7'], groove: 'rnb', p: 'Tritone sub. The bass slides.' },
        { k: 'song', h: '“Autumn Leaves”', p: 'Major and minor ii–V–Is back to back.', u: 'https://open.spotify.com/search/Autumn%20Leaves%20jazz' },
        { k: 'prompt', h: 'Write with it', p: 'Take a loop you’ve made. Put {2}m7, {5}7 at the end of the last bar so it lands back on the first chord.' },
        { k: 'prompt', h: 'Write with it', p: 'Play a ii–V–I using only 3-note shells. Keep every move to one or two keys.' }
      ] }
    ] }
  ],
  atlasFrom: ['2@0', '4', '6', '1@1'],
  atlas: [
    { v: '{1}', mv: 'down 1', to: ['2@0', '4', '6', '7'], n: '{5}7 (no root)', fx: 'The next step: dominant. Now it pulls home.', star: true },
    { v: '{4}', mv: 'up 1', to: ['2@0', '#4', '6', '1@1'], n: '{2}7', fx: 'A secondary dominant. Pulls to {5}.', star: true },
    { v: '{6}', mv: 'down 1', to: ['2@0', '4', 'b6', '1@1'], n: '{2}ø7', fx: 'Half-diminished. The minor-key ii.', star: true },
    { v: '{1}', mv: 'up 2', to: ['2@0', '4', '6', '2@1'], n: '{2}m', fx: 'Plain minor triad.' },
    { v: '{2}', mv: 'up 2', to: ['3@0', '4', '6', '1@1'], n: '{4}maj7/{3}', fx: 'Dreamy. Hints at {4}maj7.' },
    { v: '{2}', mv: 'down 2', to: ['1@0', '4', '6', '1@1'], n: '{4}/{1}', fx: 'Plagal colour. A church-like sigh.' },
    { v: '{4}', mv: 'down 1', to: ['2@0', '3', '6', '1@1'], n: '{2}7sus2', fx: 'Floaty and open.' }
  ],
  quiz: [
    { q: "You want to arrive in a new key, D, and have it sound deliberate. What do you play first?", o: ["Em7, A7", "Dm7, G7", "F♯m7, B7"], a: 0, w: "The ii and V of D. Two chords are enough to set up a new home." },
    { q: "Going from {2}m7 to {5}7 with the smallest hand movement, what do you move?", o: ["{4} up to {5}", "{1} down to {7}", "{6} up to {7}"], a: 1, w: "{4} stays and becomes the 7th. Only {1} has to move, by one semitone." },
    { q: "Your ii–V–I should land in minor. What do you use?", o: ["{2}m7, {5}7, {1}maj7", "{2}m7, {4}^, {1}m", "{2}m7♭5, {5}7♭9, {1}m7"], a: 2, w: "Both chords gain {b6}, the dark note, so {1}m sounds prepared." }
  ],
  tryit: { loop: [null, 'V7', 'Imaj7', 'Imaj7'], options: [
    { k: 'ii7', l: '{2}m7', fx: 'The classic. Smooth and inevitable.' },
    { k: 'IV', l: '{4}', fx: 'Also works: three shared notes. Brighter.' },
    { k: 'vi7', l: '{6}m7', fx: 'Weaker. The bass doesn’t fall a fifth to {5}.' }
  ] },
  rel: {
    V7: 'Next step', Imaj7: 'Home', IV: 'Shares three notes', ii: 'Triad version', V: 'Triad version', iiø: 'Minor-key version', V7b9: 'Minor-key dominant', im7: 'Minor home',
    sub: 'Tritone sub', VI7: 'Secondary dominant', iii7: 'Starts a longer chain', ii7s: 'Shell', V7s: 'Shell', Is: 'Shell'
  },
  vault: {},
  nodes: { V7: 'V7', Imaj7: 'Imaj7', IV: 'IV', ii: 'ii triad', V: 'V triad', iiø: 'iiø7', V7b9: 'V7♭9', im7: 'i m7', sub: '♭II7', VI7: 'VI7', iii7: 'iii7', ii7s: 'ii shell', V7s: 'V shell', Is: 'I shell' }
});
