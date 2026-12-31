/* Day 12: diminished and half-diminished. */
(window.DECKS = window.DECKS || []).push({
  id: 'dim', day: 12,
  teaser: 'Every gap the same size. The chord that sounds like a question with four answers.',
  name: '{7}°7', full: 'Diminished', formula: '7 2 4 b6',
  hero: { n: '{7}°7', d: ['7@-2', '4@-1', 'b6@-1', '2'] },
  chords: {
    dim: { n: '{7}°7', d: ['7@-2', '4@-1', 'b6@-1', '2'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '1@1'] },
    dimc: { n: '{7}°7', d: ['7@-1', '2', '4', 'b6'] },
    tri: { n: '{7}°', d: ['7@-1', '2', '4'] },
    half: { n: '{7}ø7', d: ['7@-2', '4@-1', '6@-1', '2'] },
    halfc: { n: '{7}ø7', d: ['7@-1', '2', '4', '6'] },
    Ic: { n: '{1}', d: ['1@0', '1', '3', '5'] },
    I: { n: '{1}', d: ['1@-1', '5@-1', '1', '3'] },
    Imin: { n: '{1}m', d: ['1@-1', '5@-1', '1', 'b3'] },
    V7: { n: '{5}7', d: ['5@-2', '4@-1', '7@-1', '2'] },
    V7b9: { n: '{5}7♭9', d: ['5@-2', '4@-1', '7@-1', 'b6'] },
    vi: { n: '{6}m', d: ['6@-2', '6@-1', '1', '3'] },
    iiø: { n: '{2}ø7', d: ['2@-1', '1@0', '4', 'b6'] },
    im: { n: '{1}m', d: ['1@-1', '5@-1', '1@0', 'b3'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    sdim: { n: '{#4}°7', d: ['#4@-2', '6@-1', '1', 'b3'] },
    I64: { n: '{1}/{5}', d: ['5@-2', '5@-1', '1', '3'] },
    pass: { n: '{#1}°7', d: ['#1@-1', 'b7@-1', '3', '5'] },
    ii: { n: '{2}m', d: ['2@-1', '6@-1', '2@0', '4'] },
    ivm: { n: '{4}m', d: ['4@-2', '1@0', '4', 'b6'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Tense, then home', p: 'On its own it sounds unsettled. It only makes sense when it lands.',
          ex: [{ l: '{7}°7 alone', seq: ['dim'], note: 'Spooky. Like a question.' }, { l: '{7}°7, then {1}', seq: ['dimc', 'Ic'], note: 'Every note steps to a home note.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['half', 'V7b9', 'sdim', 'tri'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Stack small thirds', steps: [
          { p: 'Start on {7}. Go up three semitones to {2}.', to: ['7@-1', '2'] },
          { p: 'Up three more to {4}. That’s the diminished triad, {7}°.', from: ['7@-1', '2'], to: ['7@-1', '2', '4'] },
          { p: 'Up three more to {b6}. That’s {7}°7, the full diminished 7th.', from: ['7@-1', '2', '4'], to: ['7@-1', '2', '4', 'b6'] }],
          p: 'Every gap is a minor third, three semitones. Nothing else in music is this even.' },
        { k: 'list', h: 'Two kinds', items: [
          ['{7}°7', 'Fully diminished: {7} {2} {4} {b6}. Very tense.'],
          ['{7}ø7', 'Half-diminished: {7} {2} {4} {6}. Sadder, softer.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Hear the difference', ex: [
          { l: 'Full', seq: ['dimc'], note: 'Horror-film tense.' },
          { l: 'Half', seq: ['halfc'], note: 'Moody and searching.' },
          { l: 'Triad', seq: ['tri'], note: 'Three notes. Thin and nervous.' }] },
        { k: 'text', h: 'Two tritones', p: '{7} and {4} are a tritone apart. So are {2} and {b6}. Two tense gaps in one chord: that’s why it can’t sit still.' },
        { k: 'practice', why: 'Diminished chords are the strongest way to point at the next chord.',
          apply: 'Put {#4}°7 between {4}^ and {1}/{5} and hear the bass climb.',
          watch: 'Don’t hold it long. It wants to move.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Only three exist', p: 'Because the gaps are equal, {7}°7 is the same four notes as {2}°7, {4}°7 and {b6}°7. All twelve diminished 7ths reduce to three sets of notes.' },
        { k: 'text', h: 'A {5}7 in disguise', p: 'Add {5} under {7}°7 and you get {5}7♭9. The diminished chord is a dominant without its root.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['half', 'V7b9', 'tri'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Collapsing home', ex: [{ l: '{7}°7, {1}', seq: ['dimc', 'Ic'] }], t: [0.9, 0.05],
          what: '{7} rises to {1}. {2} falls to {1}. {4} falls to {3}. {b6} falls to {5}.',
          means: 'Every note moves by one key at most, all toward home. Both tritones resolve.',
          feels: 'Tension snapping shut. Relief.' },
        { k: 'move', h: 'The climbing bass', ex: [{ l: '{4}, {#4}°7, {1}/{5}', seq: ['IV', 'sdim', 'I64'] }], t: [0.2, 0.8, 0.35],
          what: 'The bass climbs {4}, {#4}, {5}, one key at a time.',
          means: 'The diminished chord fills the gap between two chords and sharpens the arrival.',
          feels: 'Climbing stairs. Each step lifts you.' },
        { k: 'move', h: 'The passing chord', ex: [{ l: '{1}, {#1}°7, {2}m', seq: ['I', 'pass', 'ii'] }], t: [0.05, 0.8, 0.3],
          what: 'The bass slides {1}, {#1}, {2}.',
          means: '{#1}°7 is a stepping stone: it exists only to connect.',
          feels: 'A quick, sly slide. Old-school and theatrical.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The minor-key ii', p: 'Half-diminished on {2} is how a minor-key ii–V–i starts.', ex: [{ l: '{2}ø7, {5}7♭9, {1}m', seq: ['iiø', 'V7b9', 'im'] }] },
        { k: 'practice', why: 'A diminished chord can lead to four different places, because of its symmetry.',
          apply: 'Try {7}°7 into {1}^, then into {6}m. Both work.',
          watch: 'In low registers it gets muddy fast. Keep it above C3.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sdim', 'pass', 'iiø', 'V7b9'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{7}', h: '{7} wants up', p: 'The leading tone. It rises one key to {1}.' },
        { k: 'voice', voice: '{b6}', h: '{b6} wants down', p: 'It falls one key to {5}. Raise it to {6} instead and the chord becomes half-diminished.' },
        { k: 'voice', voice: '{4}', h: '{4} wants down', p: 'It falls one key to {3}.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Full vs half', p: 'Only the top note differs: {b6} or {6}. One key changes horror into melancholy.',
          ex: [{ l: '{7}°7', seq: ['dimc'] }, { l: '{7}ø7', seq: ['halfc'] }] },
        { k: 'principle', h: 'A dominant without its root', p: '{7}°7 has every note of {5}7♭9 except {5}. It does the same job, more nervously.',
          ex: [{ l: '{5}7♭9', seq: ['V7b9'] }, { l: '{7}°7', seq: ['dim'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The Tristan chord', p: 'The famous opening chord of Wagner’s “Tristan und Isolde” is spelled oddly, but sounds like a half-diminished 7th. It became a symbol of longing that never resolves.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7', 'V7b9', 'half'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'A creaking door at night.', words: 'Suspense, unease, drama, longing' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Full vs half', p: 'Fully diminished: alarm, suspense, silent-film villain. Half-diminished: aching, unresolved, beautiful sadness.' },
        { k: 'mood', h: 'On the mood map', tense: 0.9, bright: 0.2 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['half', 'tri'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds that way.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds tense', items: [
          ['Two tritones', 'The most unstable gap, twice.'],
          ['No root', 'Every gap is the same, so no note sounds like the bottom.'],
          ['Close to home', 'Every note is one key from a home note.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Lost on purpose', p: 'Your ear looks for the root to decide what a chord is. Here, it can’t find one. That confusion is the tension.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7b9', 'Ic'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Old films and cartoons', 'The villain-appears chord.'],
          ['Classical', 'Bach, Beethoven and Chopin use it at dramatic moments.'],
          ['Jazz and gospel', 'Passing chords between almost everything.'],
          ['Horror and games', 'Suspense stings.'],
          ['Trap and drill', 'Dark melodies outline diminished shapes.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Wagner, “Tristan und Isolde”', p: 'The opera opens on a half-diminished sound that keeps refusing to resolve. You heard its family in Mechanics.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Tristan%20und%20Isolde%20Prelude' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['half', 'pass'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Spread', seq: ['dim'] }, { l: 'Close', seq: ['dimc'] }, { l: 'Half', seq: ['half'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Timing', 'Half a bar or less, then resolve.'],
          ['Strings', 'Tremolo strings on a diminished chord: instant suspense.'],
          ['Melody', 'Arpeggiate it for dark trap melodies.'],
          ['Bass', 'Use {5} under it to turn it into {5}7♭9.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Low register', 'Below C3 it turns to mud.'],
          ['Overuse', 'More than once per section and it sounds like a cartoon.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V7b9', 'sdim'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 3', p: 'A loop with a gap before home.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['half', 'V7b9', 'sdim', 'pass', 'tri'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'The climb', seq: ['IV', 'sdim', 'I64', 'V7'], groove: 'slowjazz', p: 'Bass rises {4}, {#4}, {5}.' },
        { k: 'prog', h: 'Sly slide', seq: ['I', 'pass', 'ii', 'V7'], groove: 'jazz', p: 'A passing diminished chord.' },
        { k: 'prog', h: 'Minor drama', seq: ['im', 'iiø', 'V7b9', 'im'], groove: 'cinematic', p: 'Half-diminished leads the way.' },
        { k: 'prog', h: 'Dark trap', seq: ['im', 'ivm', 'dim', 'im'], groove: 'trap', p: 'A diminished chord before home.' },
        { k: 'song', h: 'Wagner, “Tristan” prelude', p: 'Half-diminished longing.', u: 'https://open.spotify.com/search/Tristan%20und%20Isolde%20Prelude' },
        { k: 'prompt', h: 'Write with it', p: 'Arpeggiate {7}°7 as a trap melody over a {1}m 808.' },
        { k: 'prompt', h: 'Write with it', p: 'Find a place in a loop where the bass jumps a whole tone. Fill the gap with a diminished chord.' }
      ] }
    ] }
  ],
  atlasFrom: ['7@-1', '2', '4', 'b6'],
  atlas: [
    { v: '{b6}', mv: 'up 1', to: ['7@-1', '2', '4', '6'], n: '{7}ø7', fx: 'Half-diminished. Sadder, softer.', star: true },
    { v: '{7}', mv: 'down 2', to: ['5@-1', '2', '4', 'b6'], n: '{5}7♭9 (no 3rd)', fx: 'A dominant appears.', star: true },
    { v: '{2}', mv: 'down 1', to: ['7@-1', 'b2', '4', 'b6'], n: '{b2}/{7}', fx: 'A major chord over a clashing bass. Strange and dark.' },
    { v: '{4}', mv: 'down 1', to: ['7@-1', '2', '3', 'b6'], n: '{3}7/{7}', fx: '{3}7 in disguise. Points toward {6}m.', star: true },
    { v: '{2}', mv: 'up 1', to: ['7@-1', 'b3', '4', 'b6'], n: '{4}ø7/{7}', fx: 'Another half-diminished, over {7}.' },
    { v: '{7}', mv: 'up 1', to: ['1@0', '2', '4', 'b6'], n: '{2}ø7/{1}', fx: 'Half-diminished over {1}.' },
    { v: '{b6}', mv: 'down 1', to: ['7@-1', '2', '4', '5'], n: '{5}7/{7}', fx: 'The plain dominant 7th.', star: true }
  ],
  quiz: [
    { q: "You go from {1}^ to {2}m and want a chord to slide between them. Which one?", o: ["{#1}°7", "{b7}^", "{5}sus4"], a: 0, w: "The bass climbs {1}, {#1}, {2}, one semitone at a time." },
    { q: "Your {5}7 needs more drama before home. What do you try in its place?", o: ["{4}maj7", "{7}°7", "{6}m7"], a: 1, w: "It’s {5}7♭9 without the {5}: the same pull with a darker edge." },
    { q: "How long should you usually stay on a diminished chord in a chill loop?", o: ["Two bars or more", "A beat or two", "The whole loop"], a: 1, w: "It wants to move, so use it as a step between chords. Staying is a horror-film choice." }
  ],
  tryit: { loop: ['IV', 'IV', null, 'I64'], options: [
    { k: 'sdim', l: '{#4}°7', fx: 'The bass climbs {4}, {#4}, {5}. Perfect.' },
    { k: 'V7', l: '{5}7', fx: 'Fine, but it lands too early.' },
    { k: 'vi', l: '{6}m', fx: 'Calm. The climb is gone.' }
  ] },
  rel: {
    half: '{b6} raised to {6}', V7b9: 'Add {5} below', tri: 'Three-note version', sdim: 'On {#4}, between {4} and {5}', pass: 'Passing between {1} and {2}',
    iiø: 'Half-diminished on {2}', V7: 'Dominant cousin', Ic: 'Where it resolves', dimc: 'Close voicing'
  },
  vault: {},
  nodes: { half: 'ø7', V7b9: 'V7♭9', tri: '° triad', sdim: '♯iv°7', pass: '♯i°7', iiø: 'iiø7', V7: 'V7', Ic: 'Home', dimc: 'Close' }
});
