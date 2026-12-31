/* Day 7: inversions (concept day). */
(window.DECKS = window.DECKS || []).push({
  id: 'inversions', day: 7,
  teaser: 'Same three notes, different note at the bottom. Why does that change everything?',
  name: '{1}/{3}', full: 'Inversions', formula: '3 5 1',
  hero: { n: '{1}/{3}', d: ['3@-1', '5@-1', '1', '3'] },
  chords: {
    inversions: { n: '{1}/{3}', d: ['3@-1', '5@-1', '1', '3'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    root: { n: '{1}', d: ['1@-1', '5@-1', '1', '3'] },
    first: { n: '{1}/{3}', d: ['3@-1', '5@-1', '1', '3'] },
    second: { n: '{1}/{5}', d: ['5@-2', '5@-1', '1', '3'] },
    rclose: { n: '{1}', d: ['1@0', '3', '5'] },
    fclose: { n: '{1}/{3}', d: ['3@0', '5', '1@1'] },
    sclose: { n: '{1}/{5}', d: ['5@-1', '1', '3'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    IV6: { n: '{4}/{6}', d: ['6@-2', '4@-1', '6@-1', '1'] },
    IVclose: { n: '{4}/{1}', d: ['1@0', '4', '6'] },
    V: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    V6: { n: '{5}/{7}', d: ['7@-2', '5@-1', '7@-1', '2'] },
    Vclose: { n: '{5}/{7}', d: ['7@-1', '2', '5'] },
    V7: { n: '{5}7', d: ['5@-2', '7@-1', '2', '4'] },
    vi: { n: '{6}m', d: ['6@-2', '6@-1', '1', '3'] },
    vi5: { n: '{6}m/{5}', d: ['5@-2', '6@-1', '1', '3'] },
    I7b: { n: '{1}/{7}', d: ['7@-2', '5@-1', '1', '3'] },
    cad: { n: '{1}/{5}', d: ['5@-2', '5@-1', '1', '3'] },
    ii: { n: '{2}m', d: ['2@-1', '2', '4', '6'] },
    ii6: { n: '{2}m/{4}', d: ['4@-2', '4@-1', '6@-1', '2'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Same chord, three bass notes', p: 'All three are {1}^. Only the lowest note changes. Listen to how solid each one feels.',
          ex: [{ l: 'Root in bass', seq: ['root'], note: 'Grounded. Feels like home.' }, { l: '{3} in bass', seq: ['first'], note: 'Lighter, a little lifted.' }, { l: '{5} in bass', seq: ['second'], note: 'Floating, as if something must come next.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['root', 'second', 'V6', 'cad', 'v:Bass as Harmonic Coordinate System'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard the difference. Now see how it’s made.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Flip the bottom note up', steps: [
          { p: 'Root position: {1} at the bottom.', to: ['1@0', '3', '5'] },
          { p: 'Move {1} up an octave. Now {3} is lowest: first inversion.', from: ['1@0', '3', '5'], to: ['3@0', '5', '1@1'] },
          { p: 'Move {3} up too. Now {5} is lowest: second inversion.', from: ['3@0', '5', '1@1'], to: ['5@0', '1@1', '3@1'] }] },
        { k: 'list', h: 'How to write them', items: [
          ['{1}^', 'Root position.'],
          ['{1}/{3}', 'First inversion. Read “{1} over {3}”.'],
          ['{1}/{5}', 'Second inversion.'],
          ['In FL Studio', 'Same notes in the piano roll; only the lowest one moves.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The slash means “over”', p: 'In {1}/{3}, the left side is the chord and the right side is the bass note. The chord is unchanged; the floor moved.' },
        { k: 'practice', why: 'Inversions let the bass walk in small steps instead of jumping around.',
          apply: 'Pick any loop. Try putting the 3rd of one chord in the bass so the bass line moves by step.',
          watch: 'Second inversion ({1}/{5}) sounds unfinished. Use it on the way somewhere, not to end.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Why the bass is in charge', p: 'Low notes have the strongest overtones, and our ears build the chord upward from the bottom. Change the floor and the ear re-reads the whole chord.' },
        { k: 'text', h: 'The 4th above the bass', p: 'Second inversion puts {1} a 4th above the bass {5}. Exposed 4ths above the bass sound unstable, which is why {1}/{5} wants to move.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['first', 'second', 'cad', 'v:Bass as Harmonic Coordinate System'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'What inversions let the bass do, and how it feels.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'The step down to home', ex: [{ l: '{5}/{7}, {1}', seq: ['V6', 'root'] }], t: [0.6, 0.05],
          what: 'The bass rises one key, {7} to {1}, under {5}^ becoming {1}^.',
          means: 'The leading tone is in the bass now, so the whole band feels it pull home.',
          feels: 'A smooth, inevitable arrival. Like the last step onto a landing.' },
        { k: 'move', h: 'A walking bass', ex: [{ l: '{1}, {5}/{7}, {6}m', seq: ['root', 'V6', 'vi'] }], t: [0.05, 0.45, 0.25],
          what: 'The bass walks {1}, {7}, {6}: one key at a time downwards.',
          means: 'With inversions, the bass can move by step while the chords above still change.',
          feels: 'Gentle and flowing, like walking down a staircase.' },
        { k: 'move', h: 'The big cadence', ex: [{ l: '{1}/{5}, {5}7, {1}', seq: ['cad', 'V7', 'maj'] }], t: [0.55, 0.7, 0.05],
          what: 'The bass holds {5} while {1}/{5} becomes {5}7, then drops to {1}.',
          means: 'Here {1}/{5} works like a dressed-up {5}: its upper notes fall onto {5}7’s notes.',
          feels: 'The grand ending of a hymn or a concerto. Big build, big landing.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The descending bass line', p: 'The bass falls one step at a time while the chords stay simple. A classic for ballads.', ex: [{ l: '{1}, {1}/{7}, {6}m, {6}m/{5}, {4}', seq: ['root', 'I7b', 'vi', 'vi5', 'IV'] }] },
        { k: 'practice', why: 'Smooth bass lines make simple chords sound composed.',
          apply: 'Write a bass line first that moves by step, then choose inversions that fit over it.',
          watch: 'Too many inversions in a row can feel like the song never lands. End on root position.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['V6', 'vi5', 'I7b', 'cad', 'v:Bass as Harmonic Coordinate System'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: what moves, and what each bass note does.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{1}', h: 'Moving the bass', p: 'From root position, each bass move gives a new chord or a new inversion.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Closest notes win', p: 'From one chord to the next, use the inversion whose notes are nearest. The hand barely moves, and the change sounds smooth.',
          ex: [{ l: 'Jumping', seq: ['rclose', 'IV', 'V'] }, { l: 'Nearest', seq: ['rclose', 'IVclose', 'Vclose'] }] },
        { k: 'principle', h: 'First inversion is everywhere', p: 'It keeps the chord’s identity but frees the bass. Classical composers used it constantly; so does pop piano.',
          ex: [{ l: '{4}/{6}', seq: ['IV6'] }, { l: '{2}m/{4}', seq: ['ii6'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Figured bass', p: 'Baroque musicians wrote only a bass line plus numbers: 6 for first inversion, 6/4 for second. Players filled in the rest. That is where “cadential 6/4” comes from.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['IV6', 'ii6', 'first', 'second'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'How each inversion feels.', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'The same room, seen from the floor, the doorway and the stairs.', words: 'Grounded, lifted, floating' }] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'Three feelings', items: [
          ['Root', 'Grounded, finished, home.'],
          ['First', 'Lighter, moving, open.'],
          ['Second', 'Unstable, waiting, about to change.']] },
        { k: 'mood', h: 'First inversion on the mood map', tense: 0.25, bright: 0.65 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['root', 'first', 'second'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why the bass matters so much.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why the bottom note rules', items: [
          ['Loudest overtones', 'Low notes carry the richest overtone series.'],
          ['We listen up', 'Ears hear the lowest note as the foundation.'],
          ['Speakers too', 'Sub and bass carry the most energy in a mix.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Producers already know this', p: 'Change the 808 note under a held pad and the whole chord changes. That is an inversion, or a new chord, made with the bass alone.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['v:Bass as Harmonic Coordinate System', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Ballads', 'Descending bass lines under simple chords.'],
          ['Gospel', 'Walking basses full of inversions.'],
          ['Classical', 'First inversions on almost every page.'],
          ['Trap and R&B', '808 notes that aren’t the root, for tension.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Procol Harum, “A Whiter Shade of Pale”', p: 'The organ part rides on a bass line that steps steadily down, with the chords changing above it. Inversions make it possible.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/A%20Whiter%20Shade%20of%20Pale%20Procol%20Harum' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7b', 'vi5', 'V6'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to use it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Three bass notes', ex: [{ l: 'Root', seq: ['root'] }, { l: 'First', seq: ['first'] }, { l: 'Second', seq: ['second'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['808 and keys', 'The 808 note decides the inversion, whatever the keys play.'],
          ['Layering', 'If keys and 808 disagree on the bass, the 808 wins.'],
          ['Smooth pads', 'Choose pad voicings that move by the smallest steps.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Ending', 'Finish on root position so it feels done.'],
          ['Mud', 'A low {3} in the bass with a low {1} above it gets thick.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['first', 'second', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 2', p: 'The bass walks down. Pick the chord that keeps it walking.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['root', 'first', 'second', 'V6', 'cad'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Staircase', seq: ['root', 'I7b', 'vi', 'vi5'], groove: 'slowjazz', p: 'The bass steps down: {1}, {7}, {6}, {5}.' },
        { k: 'prog', h: 'Smooth pop', seq: ['root', 'V6', 'vi', 'IV'], groove: 'lofi', p: 'Four-chord pop with a walking bass.' },
        { k: 'prog', h: 'Hymn ending', seq: ['IV', 'cad', 'V7', 'maj'], groove: 'cinematic', p: 'The big classical cadence.' },
        { k: 'prog', h: 'Gospel climb', seq: ['root', 'ii6', 'cad', 'V7'], groove: 'rnb', p: 'The bass climbs {1}, {4}, {5}, {5}.' },
        { k: 'song', h: 'Procol Harum, “A Whiter Shade of Pale”', p: 'A famous stepping bass line.', u: 'https://open.spotify.com/search/A%20Whiter%20Shade%20of%20Pale%20Procol%20Harum' },
        { k: 'prompt', h: 'Write with it', p: 'Write an 8-note bass line that only moves by step, then fit chords above it.' },
        { k: 'prompt', h: 'Write with it', p: 'Hold one pad chord and change only the 808 note under it, four times.' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', '3', '5'],
  atlas: [
    { v: '{1}', mv: 'up 12', to: ['3@0', '5', '1@1'], n: '{1}/{3}', fx: 'First inversion. Lighter.', star: true },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '3', '5'], n: '{3}m/{7}', fx: 'A new chord: the bass made it.' },
    { v: '{1}', mv: 'down 3', to: ['6@-1', '3', '5'], n: '{6}m7 (no 3rd)', fx: 'With {6} under it, the notes read as a minor 7th chord.', star: true },
    { v: '{1}', mv: 'down 8', to: ['4@-1', '3', '5'], n: '{4}maj9 (no 3rd)', fx: 'With {4} under it, the notes read as a dreamy maj9.' }
  ],
  quiz: [
    { q: "Going from {1}^ to {6}m, you want the bass to step down smoothly. What goes in between?", o: ["{5}/{7}", "{5}^", "{4}^"], a: 0, w: "The bass walks {1}, {7}, {6} instead of jumping." },
    { q: "Your last chord sounds unfinished. It’s {1}/{5}. What do you change?", o: ["Add {b7}", "Put {1} in the bass", "Take out {3}"], a: 1, w: "With {5} in the bass it still feels like it’s about to move." },
    { q: "Two chords jump around on your keys. How do you smooth them without changing the harmony?", o: ["Turn one over so the shared notes stay put", "Play both an octave higher", "Take out the 3rds"], a: 0, w: "An inversion keeps the same chord and shortens the distance." }
  ],
  tryit: { loop: ['root', null, 'vi', 'vi5'], options: [
    { k: 'I7b', l: '{1}/{7}', fx: 'The bass steps down {1}, {7}, {6}, {5}. Smooth.' },
    { k: 'V', l: '{5}', fx: 'Works, but the bass jumps.' },
    { k: 'V6', l: '{5}/{7}', fx: 'Also steps down, with a brighter colour.' }
  ] },
  rel: {
    root: 'Root position', first: '{3} in the bass', second: '{5} in the bass', V6: 'Dominant with {7} in the bass',
    cad: 'The cadential 6/4', IV6: '{4}^ with {6} in the bass', ii6: '{2}m with {4} in the bass', I7b: '{1}^ with {7} in the bass', vi5: '{6}m with {5} in the bass'
  },
  vault: {
    'Bass as Harmonic Coordinate System': 'The bass note is the coordinate the ear reads every chord from.',
    'Low-Interval Limit': 'Close intervals low down turn to mud.'
  },
  nodes: { root: 'Root position', first: '1st inversion', second: '2nd inversion', V6: 'V over 7', cad: 'Cadential 6/4', IV6: 'IV over 6', ii6: 'ii over 4', I7b: 'I over 7', vi5: 'vi over 5' }
});
