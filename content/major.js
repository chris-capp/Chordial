/* Day 5: the major triad. Format: see content/sus4.js. Words in GLOSSARY become tappable on first use. */
(window.DECKS = window.DECKS || []).push({
  id: 'major', day: 5,
  teaser: 'The chord every other chord is built from. Why does it sound so finished?',
  name: '{1}', full: 'Major triad', formula: '1 3 5',
  hero: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
  chords: {
    major: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    min: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    sus4: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },
    power: { n: '{1}5', d: ['1@-1', '5@-1', '1'] },
    close: { n: '{1}', d: ['1@0', '3', '5'] },
    spread: { n: '{1} spread', d: ['1@-1', '5@-1', '3'] },
    inv1: { n: '{1}/{3}', d: ['3@-1', '5@-1', '1', '3'] },
    inv2: { n: '{1}/{5}', d: ['5@-2', '5@-1', '1', '3'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    V: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    vi: { n: '{6}m', d: ['6@-2', '6@-1', '1', '3'] },
    IVclose: { n: '{4}/{1}', d: ['1@0', '4', '6'] },
    Vclose: { n: '{5}/{7}', d: ['7@-1', '2', '5'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    add9: { n: '{1}add9', d: ['1@-1', '5@-1', '3', '2@1'] },
    maj7: { n: '{1}maj7', d: ['1@-1', '5@-1', '7@-1', '3'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Bright and finished', p: 'The most stable chord there is. Hear it on its own, then next to its darker twin.',
          ex: [{ l: '{1}', seq: ['major'] }, { l: '{1}, then {1}m', seq: ['major', 'min'], note: 'Only one note changed: {3} became {b3}.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'sus4', 'power', 'add9', 'maj7'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it from the root', steps: [
          { p: 'Start on the root, {1}.', to: ['1@0'] },
          { p: 'Count up 4 semitones to {3}. That gap is the bright part.', from: ['1@0'], to: ['1@0', '3'] },
          { p: 'Count up 3 more to {5}. That’s {1}^.', from: ['1@0', '3'], to: ['1@0', '3', '5'] }] },
        { k: 'list', h: 'Three notes, three jobs', items: [
          ['{1}', 'The root. The name and the anchor.'],
          ['{3}', 'The mood. Four semitones up from the root makes it bright.'],
          ['{5}', 'The support. Blends with the root and adds weight.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Why “major”?', p: 'The gap from {1} to {3} is 4 semitones, called a major 3rd. Make it 3 semitones and the whole chord turns minor.' },
        { k: 'listen', h: 'Same notes, different spacing', ex: [
          { l: 'Close', seq: ['close'], note: 'All three notes inside one octave. Compact and punchy.' },
          { l: 'Spread', seq: ['spread'], note: '{1} low, {5} above it, then {3} on top. Wide and rich: the piano-ballad sound.' },
          { l: '{3} in the bass', seq: ['inv1'], note: 'The same chord feels lighter, as if it is on its way somewhere.' }] },
        { k: 'practice', why: 'Every other chord in this app is this one with something added or changed.',
          apply: 'When a loop sounds busy, strip it back to plain triads, then add colour one note at a time.',
          watch: 'A triad played low on the piano turns muddy. Keep {3} above about {1}3.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Hidden inside one note', p: 'Play a low {1} and its overtones include {1}, {5} and {3}. A major triad is a sound already inside a single note.' },
        { k: 'text', h: 'The 4 : 5 : 6 ratio', p: 'Overtones 4, 5 and 6 of a low {1} spell {1}, {3}, {5}. Their speeds are in the ratio 4 : 5 : 6, the simplest three-note ratio there is.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'sus4', 'power', 'inv1', 'v:Bass as Harmonic Coordinate System'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Leaving home', ex: [{ l: '{1}, {5}/{7}', seq: ['close', 'Vclose'] }], t: [0.05, 0.6],
          what: '{1} slips down to {7}, {3} steps down to {2}, and {5} stays. Nothing jumps.',
          means: 'You have moved to the dominant, the chord that most wants to come back.',
          feels: 'Stepping out of the front door. Tension starts to build.' },
        { k: 'move', h: 'Coming back', ex: [{ l: '{5}/{7}, {1}', seq: ['Vclose', 'close'] }], t: [0.6, 0.05],
          what: '{7} rises a semitone to {1}. {2} rises to {3}.',
          means: 'The strongest ending in music. {7} sits one key below {1}, so it snaps into place.',
          feels: 'Arriving. A full stop at the end of a sentence.' },
        { k: 'move', h: 'A step sideways', ex: [{ l: '{1}, {4}/{1}', seq: ['close', 'IVclose'] }], t: [0.05, 0.3],
          what: '{1} stays. {3} rises to {4}, {5} rises to {6}.',
          means: 'The four chord keeps {1}, so it feels like a step sideways rather than away.',
          feels: 'Opening up. Warm and hopeful.' },
        { k: 'move', h: 'Turning minor', ex: [{ l: '{1}, {1}m', seq: ['major', 'min'] }], t: [0.05, 0.2],
          what: '{3} drops one semitone to {b3}.',
          means: 'One note changes the mood completely. That is how much the 3rd matters.',
          feels: 'The sun going behind a cloud.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The four-chord loop', p: 'I, V, vi, IV: the loop behind a huge number of pop songs.', ex: [{ l: '{1}, {5}, {6}m, {4}', seq: ['major', 'V', 'vi', 'IV'] }] },
        { k: 'practice', why: 'I, IV and V together contain every note of the major scale.',
          apply: 'Hum any melody, then try to accompany it with only these three chords.',
          watch: 'Three-chord loops can feel predictable. Add {6}m for a sad turn.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V', 'IV', 'vi', 'min', 'v:Harmonic Fragility and Tonic Withholding'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in on each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{3}', h: '{3} sets the mood', p: 'Lower it a semitone and the chord turns minor. Raise it and you get sus4.' },
        { k: 'voice', voice: '{5}', h: '{5} adds colour', p: 'Moving it changes the colour, but rarely the mood.' },
        { k: 'voice', voice: '{1}', h: '{1} renames the chord', p: 'Slide the root and the same other two notes make a new chord.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Which note is in the bass', p: 'With {1} in the bass it sounds grounded. Put {3} or {5} there and it feels lighter, more in motion.',
          ex: [{ l: 'Root', seq: ['major'] }, { l: '{3} in bass', seq: ['inv1'] }, { l: '{5} in bass', seq: ['inv2'] }], vault: 'Bass as Harmonic Coordinate System' },
        { k: 'principle', h: 'A stack of two 3rds', p: 'Major: 4 semitones, then 3. Minor: 3, then 4. Same total, opposite order, opposite mood.',
          ex: [{ l: 'Major', seq: ['major'] }, { l: 'Minor', seq: ['min'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'One chord, three keys', p: '{1}^ belongs to three major keys: as I in {1}, IV in {5} and V in {4}. That is why it can be a doorway between them.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'sus4', 'inv1', 'inv2', 'power'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'Sunlight on a white wall.', words: 'Bright, stable, open, honest' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: '“Happy” is too simple', p: 'Slow and quiet, a major chord can feel nostalgic. Loud and fast, triumphant. The chord is bright; the arrangement decides the emotion.' },
        { k: 'mood', h: 'On the mood map', tense: 0.08, bright: 0.85 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'add9', 'maj7'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds bright: part physics, part habit.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds bright', items: [
          ['Overtones', 'The chord is built into every note’s own sound.'],
          ['Simple ratio', 'Its notes vibrate at 4 : 5 : 6. Easy for the ear to lock onto.'],
          ['Habit', 'Nursery rhymes, anthems, happy endings: we learned it young.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Some of it is learned', p: 'The simple ratio makes major sound smooth everywhere. Calling it “happy” comes from the music you grew up with.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The piano’s 3rd is slightly off', p: 'A piano’s major 3rd is about 14 cents wider than the pure 5 : 4 ratio. That tiny shimmer is part of the modern keyboard sound.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['power', 'min', 'v:Logarithmic Nature of Pitch Perception'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Pop', 'Four-chord loops of plain triads.'],
          ['Rock and folk', 'Strummed open chords. Three chords and a story.'],
          ['Film', 'Brass on big major triads for triumph.'],
          ['Games', 'Victory fanfares and level-clear jingles.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The Beatles, “Let It Be”', p: 'Built from plain triads: I, V, vi and IV. No extra notes, and it still sounds huge.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Let%20It%20Be%20The%20Beatles' } },
        { k: 'listen', h: 'Three chords, any melody', p: 'I, IV and V can accompany almost any melody in the key.', ex: [{ l: '{1}, {4}, {5}, {1}', seq: ['major', 'IV', 'V', 'major'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['IV', 'V', 'vi', 'bVII'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Close', seq: ['close'] }, { l: 'Spread', seq: ['spread'] }, { l: '{3} in bass', seq: ['inv1'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Register', 'Keep {3} above about {1}3 to avoid mud.'],
          ['Doubling', 'Double {1} or {5}, not {3}: a doubled 3rd sounds thin and loud.'],
          ['Bass', 'Let the bass play {1}. The keys can leave it out.'],
          ['Layers', 'A pad holds the triad while a pluck plays it broken up.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Too plain', 'Triads alone can sound like a demo. Add a 7th or 9th to one chord.'],
          ['Melody clash', 'If the melody sits on {4}, a held triad rubs against it.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['add9', 'maj7', 'inv1', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 4', p: 'A pop loop with its last chord missing. Pick one and hear how the loop restarts.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'V', 'IV', 'vi', 'inv1'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Four-chord pop', seq: ['major', 'V', 'vi', 'IV'], groove: 'cinematic', p: 'The most used loop in pop. Make it yours with rhythm and sound.' },
        { k: 'prog', h: 'Three-chord rock', seq: ['major', 'IV', 'V', 'IV'], groove: 'fusion', p: 'Home, away, further, back.' },
        { k: 'prog', h: 'Rock lift', seq: ['major', 'bVII', 'IV', 'major'], groove: 'game', p: '{b7}^ is borrowed from minor. A bright, slightly rebellious twist.' },
        { k: 'prog', h: 'Plain to colour', seq: ['major', 'add9', 'maj7', 'major'], groove: 'rnb', p: 'The same chord three ways: plain, add9, maj7.' },
        { k: 'song', h: 'The Beatles, “Let It Be”', p: 'Plain triads: I, V, vi, IV.', u: 'https://open.spotify.com/search/Let%20It%20Be%20The%20Beatles' },
        { k: 'prompt', h: 'Write with it', p: 'Make an 8-bar loop using only I, IV and V. Make it interesting with rhythm alone.' },
        { k: 'prompt', h: 'Write with it', p: 'Take a loop you made and replace every chord with a plain triad. What did the colour notes add?' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', '3', '5'],
  atlas: [
    { v: '{3}', mv: 'down 1', to: ['1@0', 'b3', '5'], n: '{1}m', fx: 'Minor. Darker.', star: true },
    { v: '{3}', mv: 'up 1', to: ['1@0', '4', '5'], n: '{1}sus4', fx: 'Suspended. Waiting.' },
    { v: '{3}', mv: 'down 2', to: ['1@0', '2', '5'], n: '{1}sus2', fx: 'Open and floating.' },
    { v: '{5}', mv: 'up 2', to: ['1@0', '3', '6'], n: '{6}m/{1}', fx: 'A minor chord over {1}. Soft.', star: true },
    { v: '{5}', mv: 'up 1', to: ['1@0', '3', '#5'], n: '{1}+', fx: 'Augmented. Dreamy and unresolved.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', '3', 'b5'], n: '{1}(♭5)', fx: 'Strange and unstable.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '3', '5'], n: '{3}m/{7}', fx: 'A minor chord on {3}. Gentle.', star: true },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', '3', '5'], n: '{3}°/{b7}', fx: 'Diminished. Tense, wants to move to {4}^.' }
  ],
  quiz: [
    { q: "Your loop is {4}, {5}, then something. You want it to feel finished. What goes last?", o: ["{1}^", "{2}m", "{5}^ again"], a: 0, w: "{4} and {5} both lean toward {1}." },
    { q: "The mix is crowded and the bass already plays {1}. Which note of the chord can you drop first?", o: ["{3}", "{5}"], a: 1, w: "{5} only supports. {3} is what makes it major." },
    { q: "Your next track is in D. Which notes make its home chord?", o: ["D, F, A", "D, G, A", "D, F♯, A"], a: 2, w: "Count 4 semitones up from D to F♯, then 3 more to A." }
  ],
  tryit: { loop: ['major', 'vi', 'IV', null], options: [
    { k: 'V', l: '{5}', fx: 'Classic. Bar 4 pushes you back to the start.' },
    { k: 'major', l: '{1}', fx: 'Stays home. Calm, but the loop loses its pull.' },
    { k: 'bVII', l: '{b7}', fx: 'A rock twist. Bright and a bit rebellious.' }
  ] },
  rel: {
    min: '{3} drops a semitone', sus4: '{3} rises to {4}', power: 'Leaves out the 3rd', add9: 'Adds {2} on top', maj7: 'Adds {7}',
    inv1: '{3} in the bass', inv2: '{5} in the bass', IV: 'Shares {1}', V: 'Shares {5}; the dominant', vi: 'Shares {1} and {3}', bVII: 'Borrowed from minor'
  },
  vault: {
    'Bass as Harmonic Coordinate System': 'The bass note decides how stable the chord feels.',
    'Harmonic Fragility and Tonic Withholding': 'Delaying home makes arriving feel bigger.',
    'Logarithmic Nature of Pitch Perception': 'We hear pitch as ratios, not distances.',
    'Low-Interval Limit': 'Why close 3rds turn to mud down low.'
  },
  nodes: { min: 'Minor', sus4: 'sus4', power: 'Power chord', add9: 'add9', maj7: 'maj7', inv1: '1st inversion', inv2: '2nd inversion', IV: 'IV', V: 'V', vi: 'vi', bVII: '♭VII' }
});
