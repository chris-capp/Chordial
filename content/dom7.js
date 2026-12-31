/* Day 8: the dominant 7th. Presented as V7 of the key, because that is its job. */
(window.DECKS = window.DECKS || []).push({
  id: 'dom7', day: 8,
  teaser: 'The chord that pulls hardest towards home. Two notes inside it are why.',
  name: '{5}7', full: 'Dominant 7th', formula: '5 7 2 4',
  hero: { n: '{5}7', d: ['5@-2', '5@-1', '7@-1', '2', '4'] },
  chords: {
    dom7: { n: '{5}7', d: ['5@-2', '5@-1', '7@-1', '2', '4'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    V: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    V7close: { n: '{5}7', d: ['5@-1', '7@-1', '2', '4'] },
    Iland: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    vi: { n: '{6}m', d: ['6@-2', '6@-1', '1', '3'] },
    ii: { n: '{2}m', d: ['2@-1', '2', '4', '6'] },
    V7sus: { n: '{5}7sus4', d: ['5@-2', '4@-1', '6@-1', '1'] },
    I7: { n: '{1}7', d: ['1@-1', '5@-1', 'b7@-1', '3'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    IV7: { n: '{4}7', d: ['4@-2', '4@-1', '6@-1', 'b3'] },
    shell: { n: '{5}7 shell', d: ['5@-2', '7@-1', '4'] },
    tritone: { n: 'The tritone', d: ['7@-1', '4'] },
    trires: { n: 'Resolved', d: ['1@0', '3'] },
    sub: { n: '{b2}7', d: ['b2@-1', '4@-1', '7@-1', 'b6@-1'] },
    V9: { n: '{5}9', d: ['5@-2', '7@-1', '4', '6'] },
    I1: { n: '{1}', d: ['1@-1', '5@-1', '3'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'A question that wants an answer', p: 'Hear it alone, then hear it land. Notice how unfinished it sounds by itself.',
          ex: [{ l: '{5}7 alone', seq: ['dom7'] }, { l: '{5}7, then {1}', seq: ['dom7', 'maj'], note: 'The pull is released. That release is the reason this chord exists.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V', 'maj', 'V7sus', 'vi', 'v:Harmonic Fragility and Tonic Withholding'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard the pull. Now see where it comes from.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {5}^, the chord on note 5 of the key: {5}, {7}, {2}.', to: ['5@-1', '7@-1', '2'] },
          { p: 'Add {4} on top. That’s {5}7.', from: ['5@-1', '7@-1', '2'], to: ['5@-1', '7@-1', '2', '4'] }],
          p: 'Four notes now. The new one, {4}, is what turns a strong chord into a magnet.' },
        { k: 'list', h: 'Four notes, four jobs', items: [
          ['{5}', 'The root. Note 5 of the key.'],
          ['{7}', 'Its 3rd, one key below home. Wants to rise to {1}.'],
          ['{2}', 'Its 5th. Fills it out.'],
          ['{4}', 'Its 7th, one key above {3}. Wants to fall.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Why “dominant”?', p: 'Note 5 of a key is called the dominant because it dominates the key: after home, it is the most important chord.' },
        { k: 'listen', h: 'The two magnets', p: '{7} and {4} are six semitones apart: a tritone. Hear them alone, then hear them close in.',
          ex: [{ l: 'The tritone', seq: ['tritone', 'trires'], note: '{7} rises to {1}, {4} falls to {3}. Both move one key.' }] },
        { k: 'practice', why: 'Whenever you want the next chord to feel like an arrival, put a dominant 7th before it.',
          apply: 'Before the chorus lands on {1}^, play {5}7 for the last bar of the pre-chorus.',
          watch: 'Using it everywhere makes music sound old-fashioned. Pop often uses plain {5}^ or {5}sus4.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The tritone splits the octave', p: 'Six semitones is exactly half an octave. Flip it upside down and it is still a tritone, so it never sounds settled.' },
        { k: 'text', h: 'The 7th partial', p: 'The 7th overtone of {5} is close to {4}, a little flat. Barbershop singers tune their dominant 7ths to it, and the chord rings.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['tritone', 'shell', 'V', 'V9'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Home', ex: [{ l: '{5}7, {1}', seq: ['V7close', 'Iland'] }], t: [0.75, 0.05],
          what: '{7} rises one key to {1}. {4} falls one key to {3}. The bass falls from {5} to {1}.',
          means: 'This is the perfect cadence: the strongest ending in Western music. Both magnets resolve by the smallest step.',
          feels: 'Click. A key turning in a lock.' },
        { k: 'move', h: 'The fake-out', ex: [{ l: '{5}7, {6}m', seq: ['dom7', 'vi'] }], t: [0.75, 0.3],
          what: 'Instead of {1}^, the dominant goes to {6}m.',
          means: 'A deceptive cadence. {6}m shares two notes with home, so it nearly works, but it is minor.',
          feels: 'Reaching for a hug and getting a handshake. Bittersweet surprise.' },
        { k: 'move', h: 'Borrowing the pull', ex: [{ l: '{1}, {1}7, {4}', seq: ['maj', 'I7', 'IV'] }], t: [0.05, 0.6, 0.15],
          what: 'Add {b7} to {1}^ and it becomes {1}7: a dominant 7th that points to {4}^.',
          means: 'Any chord can be made to feel like home for a moment by putting its own dominant before it.',
          feels: 'A push in a new direction. Gospel and blues do it constantly.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'move', h: 'The gospel delay', ex: [{ l: '{5}7sus4, {5}7, {1}', seq: ['V7sus', 'dom7', 'maj'] }], t: [0.45, 0.75, 0.05],
          what: 'The sus4 version comes first, then the full dominant, then home.',
          means: 'Remember sus4? Here it delays the dominant, stretching the moment before home.',
          feels: 'A long inhale before the release.' },
        { k: 'practice', why: 'V7 to I is the strongest resolution you have.',
          apply: 'Save it for the moment that matters, like the first chord of the chorus.',
          watch: 'In minor keys, use a major {5}7 (with {7}) to get the same pull.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The blues breaks the rule', p: 'In the blues, {1}7, {4}7 and {5}7 are all dominant 7ths, and none of them has to resolve. The tension becomes the colour.' },
        { k: 'listen', h: 'Hear the blues', ex: [{ l: '{1}7, {4}7, {1}7, {5}7', seq: ['I7', 'IV7', 'I7', 'dom7'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'vi', 'I7', 'V7sus', 'v:Harmonic Fragility and Tonic Withholding'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{7}', h: '{7} pulls up', p: 'One key below home. The leading tone.' },
        { k: 'voice', voice: '{4}', h: '{4} pulls down', p: 'One key above {3}. Lower it and the pull vanishes.' },
        { k: 'voice', voice: '{2}', h: '{2} adds edge', p: 'Bending it gives the altered colours jazz loves.' },
        { k: 'voice', voice: '{5}', h: '{5} is the anchor', p: 'Move the root and the chord changes family.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Shells: only what matters', p: 'Root, 3rd and 7th tell you everything. Jazz pianists often play just those three.',
          ex: [{ l: 'Full', seq: ['dom7'] }, { l: 'Shell', seq: ['shell'] }] },
        { k: 'principle', h: 'Add a 9th', p: '{5}9 adds {6} on top. Same pull, more colour: the R&B and gospel dominant.',
          ex: [{ l: '{5}7', seq: ['dom7'] }, { l: '{5}9', seq: ['V9'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The tritone substitute', p: '{b2}7 contains the same tritone, {7} and {4}, spelled differently. So it can replace {5}7, with the bass sliding down a semitone to {1}.' },
        { k: 'listen', h: 'Hear the substitute', ex: [{ l: '{2}m, {5}7, {1}', seq: ['ii', 'dom7', 'maj'] }, { l: '{2}m, {b2}7, {1}', seq: ['ii', 'sub', 'maj'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['shell', 'V9', 'sub', 'tritone'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'A hand on the door handle.', words: 'Expectant, restless, leaning, bluesy' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Tension with warmth', p: 'It is still a major chord underneath, so it never sounds dark. The tension is friendly: it promises that home is near.' },
        { k: 'mood', h: 'On the mood map', tense: 0.72, bright: 0.6 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V', 'V7sus', 'maj'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it pulls so hard.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it pulls', items: [
          ['Two semitones away', '{7} and {4} are each one key from a home note.'],
          ['The tritone', 'The most unstable interval sits inside it.'],
          ['Habit', 'Centuries of endings have trained our ears.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Prediction', p: 'Your brain has heard {5}7 go to {1}^ thousands of times. When it hears {5}7 it predicts home, and waiting creates tension.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['tritone', 'v:Harmonic Fragility and Tonic Withholding'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Blues', 'Every chord is a dominant 7th.'],
          ['Funk', 'One dominant chord vamped for minutes.'],
          ['Jazz', 'Every ii–V–I ends with one.'],
          ['Classical', 'The engine of nearly every ending.'],
          ['Gospel', 'Dominants with 9ths and sus delays.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The 12-bar blues', p: 'Twelve bars, three chords: {1}7, {4}7 and {5}7. It underpins blues, early rock’n’roll and much of jazz.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/12%20bar%20blues' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7', 'IV7', 'V9'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Full', seq: ['dom7'] }, { l: 'Shell', seq: ['shell'] }, { l: '{5}9', seq: ['V9'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Keys', 'Keep {7} and {4} close together in the middle register.'],
          ['808', 'Play {5}, then drop to {1} on the downbeat of home.'],
          ['Timing', 'One or two beats of dominant is enough before home.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Too classical', 'A plain {5}7 can sound like a school exercise. Add a 9th or a sus.'],
          ['Melody', 'A melody on {1} over {5}7 clashes with {7}.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['shell', 'V9', 'V7sus'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 4', p: 'Bar 4 leads back to bar 1. Pick how hard it pulls.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V', 'maj', 'vi', 'sub', 'V7sus'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Perfect landing', seq: ['IV', 'dom7', 'maj', 'maj'], groove: 'cinematic', p: 'Two bars of build, one big arrival.' },
        { k: 'prog', h: 'Blues loop', seq: ['I7', 'IV7', 'I7', 'dom7'], groove: 'slowjazz', p: 'All dominant, none resolving.' },
        { k: 'prog', h: 'Gospel lean', seq: ['ii', 'V7sus', 'V9', 'maj'], groove: 'rnb', p: 'Sus, then 9th, then home.' },
        { k: 'prog', h: 'Fake-out', seq: ['maj', 'IV', 'dom7', 'vi'], groove: 'lofi', p: 'The deceptive cadence: home never comes.' },
        { k: 'song', h: 'The 12-bar blues', p: 'Three dominant 7th chords.', u: 'https://open.spotify.com/search/12%20bar%20blues' },
        { k: 'prompt', h: 'Write with it', p: 'End an 8-bar loop on {5}7 so bar 1 feels like a landing every time it repeats.' },
        { k: 'prompt', h: 'Write with it', p: 'Put each chord’s own dominant 7th before it in a four-chord loop.' }
      ] }
    ] }
  ],
  atlasFrom: ['5@-1', '7@-1', '2', '4'],
  atlas: [
    { v: '{4}', mv: 'up 1', to: ['5@-1', '7@-1', '2', '#4'], n: '{5}maj7', fx: 'Dreamy. The pull disappears.', star: true },
    { v: '{4}', mv: 'down 1', to: ['5@-1', '7@-1', '2', '3'], n: '{5}6', fx: 'Soft and sweet. No pull.' },
    { v: '{7}', mv: 'down 1', to: ['5@-1', 'b7@-1', '2', '4'], n: '{5}m7', fx: 'Minor 7. Floats instead of pulling.', star: true },
    { v: '{7}', mv: 'up 1', to: ['5@-1', '1', '2', '4'], n: '{5}7sus4', fx: 'Suspended dominant. The gospel delay.', star: true },
    { v: '{2}', mv: 'up 1', to: ['5@-1', '7@-1', 'b3', '4'], n: '{5}7(♭13)', fx: 'Darker, pulls toward minor home.' },
    { v: '{2}', mv: 'down 1', to: ['5@-1', '7@-1', 'b2', '4'], n: '{5}7♭5', fx: 'Two tritones. Very unstable.' },
    { v: '{5}', mv: 'up 1', to: ['b6@-1', '7@-1', '2', '4'], n: '{7}°7/{b6}', fx: 'Diminished 7th. All minor 3rds, maximum tension.', star: true },
    { v: '{5}', mv: 'down 2', to: ['4@-1', '7@-1', '2', '4'], n: '{7}°/{4}', fx: 'Rootless dominant. Still pulls home.' }
  ],
  quiz: [
    { q: "Bar 4 has to pull the loop back to {1}^. What do you put there?", o: ["{4}^", "{6}m", "{5}7"], a: 2, w: "{7} rises to {1} and {4} falls to {3}. Two semitones point straight home." },
    { q: "Your {5}7 pulls too hard for a chilled track. How do you soften it?", o: ["Swap {7} for {1}, making {5}7sus4", "Add {b6}", "Play it louder"], a: 0, w: "Without {7} there’s no tritone, so it leans instead of pulling." },
    { q: "Only two notes fit in the mix, and the bass has {5}. Which two keep the pull?", o: ["{2} and {5}", "{7} and {4}", "{5} and {7}"], a: 1, w: "They’re the 3rd and 7th, and the tritone between them does all the work." }
  ],
  tryit: { loop: ['maj', 'vi', 'ii', null], options: [
    { k: 'dom7', l: '{5}7', fx: 'Strong pull back to bar 1.' },
    { k: 'V', l: '{5}', fx: 'Softer. Still leads home.' },
    { k: 'V7sus', l: '{5}7sus4', fx: 'The gospel version. Warm, delayed pull.' }
  ] },
  rel: {
    V: 'The plain triad', maj: 'Where it resolves', V7sus: 'The suspended version', vi: 'The fake-out target',
    tritone: '{7} and {4}: the engine', shell: 'Just root, 3rd, 7th', V9: 'Adds {6} on top', sub: 'Same tritone, different root',
    I7: '{1}^ made dominant', IV7: '{4}^ made dominant'
  },
  vault: { 'Harmonic Fragility and Tonic Withholding': 'Holding back home makes the dominant feel stronger.' },
  nodes: { V: 'V', maj: 'I', V7sus: '7sus4', vi: 'vi', tritone: 'Tritone', shell: 'Shell', V9: 'V9', sub: 'Tritone sub', I7: 'I7', IV7: 'IV7' }
});
