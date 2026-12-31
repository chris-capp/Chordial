/* Day 14: borrowed chords, ♭VI and ♭VII. */
(window.DECKS = window.DECKS || []).push({
  id: 'borrowed', day: 14,
  teaser: 'Steal two chords from the minor key. The ending sounds like you just won.',
  name: '{b6}', full: 'Borrowed chords', formula: 'b6 1 b3',
  hero: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1', 'b3'] },
  chords: {
    borrowed: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1', 'b3'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '1', '3'] },
    bVI: { n: '{b6}', d: ['b6@-2', '1@0', 'b3', 'b6'] },
    bVII: { n: '{b7}', d: ['b7@-2', '2@0', '4', 'b7'] },
    I: { n: '{1}', d: ['1@-1', '3@0', '5', '1@1'] },
    IV: { n: '{4}', d: ['4@-2', '1@0', '4', '6'] },
    iv: { n: '{4}m', d: ['4@-2', '1@0', '4', 'b6'] },
    V: { n: '{5}', d: ['5@-2', '2@0', '5', '7'] },
    vi: { n: '{6}m', d: ['6@-2', '1@0', '3', '6'] },
    bIII: { n: '{b3}', d: ['b3@-1', 'b3@0', '5', 'b7'] },
    bVIs: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1@0', 'b3'] },
    bVIIs: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2@0', '4'] },
    Is: { n: '{1}', d: ['1@-1', '1@0', '3', '5'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-2', '1@0', 'b3', '5'] },
    ii: { n: '{2}m', d: ['2@-1', '2@0', '4', '6'] },
    IVc: { n: '{4}', d: ['4@-2', '1@0', '4', '6'] },
    ivc: { n: '{4}m', d: ['4@-2', '1@0', '4', 'b6'] },
    Ic: { n: '{1}', d: ['1@-1', '1@0', '3', '5'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The victory ending', p: 'Two chords that don’t belong to the key, then home.',
          ex: [{ l: '{b6}, {b7}, {1}', seq: ['bVI', 'bVII', 'I'], note: 'Big, bright and triumphant.' }, { l: 'Normal: {4}, {5}, {1}', seq: ['IV', 'V', 'I'], note: 'Correct, but less epic.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVII', 'iv', 'bIII', 'IV'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now see where it comes from.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Borrow from minor', steps: [
          { p: 'In a major key, the chord on {6} is {6}m: {6}, {1}, {3}.', to: ['6@-1', '1@0', '3'] },
          { p: 'Use the minor key’s notes instead: {6} drops to {b6}, {3} drops to {b3}.', from: ['6@-1', '1@0', '3'], to: ['b6@-1', '1@0', 'b3'] }],
          p: 'That’s {b6}^. A major chord built on a note the major key doesn’t have.' },
        { k: 'list', h: 'What “borrowed” means', items: [
          ['Parallel minor', 'Same home note, minor scale. {1}m instead of {1}^.'],
          ['Borrowing', 'Taking a chord from that minor key into your major song.'],
          ['{b6}^', 'Uses {b6} and {b3}, both from minor.'],
          ['{b7}^', 'Uses {b7}, also from minor.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Same home, different colours', p: 'You stay in the major key. You just briefly use a darker palette. The ear notices the shade, then you come back to the light.' },
        { k: 'listen', h: 'Normal vs borrowed', ex: [
          { l: '{4}', seq: ['IVc'], note: 'In the key.' },
          { l: '{4}m', seq: ['ivc'], note: 'Borrowed. One note darker.' }] },
        { k: 'practice', why: 'Borrowed chords add emotion without changing key.',
          apply: 'In any major loop, replace {4}^ with {4}m once. Then try {b6}^ before {5}^.',
          watch: 'Borrowed chords stand out. One or two per section is plenty.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Modal mixture', p: 'Classical theory calls this modal mixture. It goes back centuries, but rock and film music made {b6} and {b7} famous.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['iv', 'bIII', 'bVImaj7'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'The climb', ex: [{ l: '{b6}, {b7}', seq: ['bVIs', 'bVIIs'] }], t: [0.3, 0.5],
          what: 'Every note rises one whole tone. The whole chord shifts up.',
          means: 'Parallel motion. Like lifting something with both hands.',
          feels: 'Building. Charging up.' },
        { k: 'move', h: 'The landing', ex: [{ l: '{b7}, {1}', seq: ['bVIIs', 'Is'] }], t: [0.5, 0.05],
          what: 'Everything rises one more whole tone. The bass lands on {1}.',
          means: 'You arrive home from below, not from {5}. No tritone, no leading tone.',
          feels: 'Triumph. Fists in the air.' },
        { k: 'move', h: 'The sigh', ex: [{ l: '{4}, {4}m, {1}', seq: ['IV', 'iv', 'I'] }], t: [0.15, 0.3, 0.05],
          what: '{6} drops one key to {b6}, then {b6} falls to {5}.',
          means: 'One borrowed note adds a shadow just before home.',
          feels: 'Bittersweet. A sigh before a smile.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Full Mario cadence', p: 'The common voicing climbs as a block.', ex: [{ l: '{b6}, {b7}, {1}', seq: ['bVIs', 'bVIIs', 'Is'] }] },
        { k: 'practice', why: '{b6} {b7} {1} is the strongest ending that doesn’t use {5}.',
          apply: 'End a chorus with it. Hold {1} for two bars.',
          watch: 'It’s very recognisable. Use it for big moments only.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVII', 'iv', 'bVImaj7'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{b6}', h: '{b6} wants down', p: 'It falls one key to {5}. That’s the shadow that pulls toward home.' },
        { k: 'voice', voice: '{b3}', h: '{b3} is pure minor', p: 'Inside {b6}^ it’s the note that sounds most foreign.' },
        { k: 'voice', voice: '{b7}', h: '{b7} is the rock note', p: 'It falls to {6}, or rises past {7} to {1}.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Shared notes', p: '{b6}^ and {1}^ share only {1}. That’s why the jump sounds so bold.',
          ex: [{ l: '{b6}, {1}', seq: ['bVI', 'I'] }] },
        { k: 'principle', h: 'Home from below', p: 'Normally home is reached from {5}. Here it’s reached from {b7}, a step below. It sounds brighter and less churchy.',
          ex: [{ l: 'From {5}', seq: ['V', 'I'] }, { l: 'From {b7}', seq: ['bVII', 'I'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'The rest of the family', p: 'Minor also lends {b3}^ and {4}m. Together with {b6}^ and {b7}^, these four are the most common borrowed chords in pop, rock and film.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bIII', 'iv', 'V'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'The flag at the top of the hill.', words: 'Triumphant, epic, heroic, nostalgic' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Dark, then bright', p: 'The borrowed chords bring a shadow, so arriving home feels brighter than usual. Contrast does the work.' },
        { k: 'mood', h: '{b6}^ on the mood map', tense: 0.35, bright: 0.45 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVII', 'iv'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds that way.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds epic', items: [
          ['Surprise', 'Notes from outside the key.'],
          ['Parallel climb', 'The chords rise as solid blocks.'],
          ['Contrast', 'Darker chords make home sound brighter.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Major chords, minor notes', p: '{b6}^ and {b7}^ are major chords, so they sound strong. But their notes come from minor, so they sound dark. Strong and dark: heroic.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bIII', 'IV'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Games', 'Level-clear and victory fanfares.'],
          ['Rock', '{b7}^ in riffs and choruses.'],
          ['Film', 'Heroic endings and big reveals.'],
          ['Pop', '{4}m for a bittersweet turn.'],
          ['Anthems', '{b6} {b7} {1} for the final chorus.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Super Mario Bros.', p: 'The classic level-complete fanfare finishes {b6}, {b7}, {1}. That’s why this ending is nicknamed the “Mario cadence”.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Super%20Mario%20Bros%20Course%20Clear' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVII', 'bVI'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Block', seq: ['bVIs', 'bVIIs', 'Is'] }, { l: 'Smooth', seq: ['bVI', 'bVII', 'I'] }, { l: 'With maj7', seq: ['bVImaj7', 'bVII', 'I'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Brass or saws', 'Big, bright, parallel. The block voicing.'],
          ['Drums', 'A snare roll under {b6} {b7}, crash on {1}.'],
          ['Timing', 'Two beats each for {b6} and {b7}, then hold {1}.'],
          ['Melody', 'Land the top note on {1} or {3} at the end.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Melody clashes', 'A held {3} or {6} in the melody rubs against {b6}^.'],
          ['Too often', 'Use it once per song for the biggest moment.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVImaj7', 'bVII'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 3', p: 'An ending with one chord missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock your next day early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bVII', 'iv', 'bIII', 'IV', 'V'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Victory', seq: ['bVIs', 'bVIIs', 'Is', 'Is'], groove: 'game', p: 'The Mario cadence.' },
        { k: 'prog', h: 'Anthem', seq: ['I', 'bVII', 'IV', 'I'], groove: 'cinematic', p: 'Rock’s favourite borrowed chord.' },
        { k: 'prog', h: 'Bittersweet', seq: ['I', 'IV', 'iv', 'I'], groove: 'lofi', p: 'The minor {4} sigh.' },
        { k: 'prog', h: 'Epic minor colour', seq: ['I', 'bIII', 'bVI', 'bVII'], groove: 'trap', p: 'Three borrowed chords in a row.' },
        { k: 'song', h: 'Super Mario Bros.', p: 'The level-clear fanfare.', u: 'https://open.spotify.com/search/Super%20Mario%20Bros%20Course%20Clear' },
        { k: 'prompt', h: 'Write with it', p: 'End your next chorus with {b6}, {b7}, {1}. Add a snare roll.' },
        { k: 'prompt', h: 'Write with it', p: 'Take a happy loop and change one {4}^ to {4}m.' }
      ] }
    ] }
  ],
  atlasFrom: ['b6@-1', '1@0', 'b3'],
  atlas: [
    { v: '{b6}', mv: 'up 1', to: ['6@-1', '1@0', 'b3'], n: '{6}°', fx: 'Diminished. Tense.' },
    { v: '{b3}', mv: 'up 1', to: ['b6@-1', '1@0', '3'], n: '{b6}+', fx: 'Augmented. Day 13.' },
    { v: '{1}', mv: 'down 1', to: ['b6@-1', '7@-1', 'b3'], n: '{b6}m', fx: 'Very dark. Far from home.' },
    { v: '{b6}', mv: 'down 1', to: ['5@-1', '1@0', 'b3'], n: '{1}m/{5}', fx: 'Home, but minor.', star: true },
    { v: '{b3}', mv: 'down 1', to: ['b6@-1', '1@0', '2'], n: '{b6}(♯11)', fx: 'Bright and floating. A Lydian colour.' },
    { v: '{b6}', mv: 'up 2', to: ['b7@-1', '1@0', 'b3'], n: '{1}m/{b7}', fx: 'Minor home over a {b7} bass. Sinking.', star: true },
    { v: '{1}', mv: 'up 2', to: ['b6@-1', '2@0', 'b3'], n: '{b6} with ♯4', fx: 'Clashing. A passing sound.' }
  ],
  quiz: [
    { q: "Your bright chorus needs a heroic ending. What leads into {1}^?", o: ["{b6}^, {b7}^", "{2}m, {3}m", "{6}m, {5}^"], a: 0, w: "Whole steps up into home, borrowed from minor." },
    { q: "You have {4}^ going to {1}^ and want a bittersweet sigh. What goes in between?", o: ["{4}m", "{5}^", "{b7}^"], a: 0, w: "{6} falls to {b6}, then to {5}. Two small steps down." },
    { q: "Your melody holds {6} over a borrowed {b6}^. What’s the problem?", o: ["It’s too high", "It clashes with {b6}", "There’s no problem"], a: 1, w: "They’re one semitone apart. Bend the melody to {b6}, or pick a chord that contains {6}." }
  ],
  tryit: { loop: ['I', 'bVI', null, 'I'], options: [
    { k: 'bVII', l: '{b7}', fx: 'The full climb. Triumphant.' },
    { k: 'V', l: '{5}', fx: 'Works, but more classical. Less epic.' },
    { k: 'IV', l: '{4}', fx: 'Falls back instead of climbing.' }
  ] },
  rel: {
    bVII: 'Climbs from {b6}', iv: 'Borrowed {4}', bIII: 'Borrowed {b3}', IV: 'The normal {4}', V: 'The normal path home', bVImaj7: 'Adds {5}', bVI: 'Smooth voicing', I: 'Home'
  },
  vault: {},
  nodes: { bVII: '♭VII', iv: 'iv', bIII: '♭III', IV: 'IV', V: 'V', bVImaj7: '♭VImaj7', bVI: '♭VI', I: 'Home' }
});
