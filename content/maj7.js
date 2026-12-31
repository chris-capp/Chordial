/* Day 9: the major 7th. */
(window.DECKS = window.DECKS || []).push({
  id: 'maj7', day: 9,
  teaser: 'Add the note just below the octave. Happy turns into golden-hour wistful.',
  name: '{1}maj7', full: 'Major 7th', formula: '1 3 5 7',
  hero: { n: '{1}maj7', d: ['1@-1', '5@-1', '3', '7'] },
  chords: {
    maj7: { n: '{1}maj7', d: ['1@-1', '5@-1', '3', '7'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '1@1'] },
    maj7b: { n: '{1}maj7', d: ['1@-1', '5@-1', '7@-1', '3'] },
    rub: { n: '{1}maj7 close', d: ['1@-1', '5@-1', '7@-1', '1', '3'] },
    maj9: { n: '{1}maj9', d: ['1@-1', '5@-1', '3', '7', '2@1'] },
    I7: { n: '{1}7', d: ['1@-1', '5@-1', '3', 'b7'] },
    I6: { n: '{1}6', d: ['1@-1', '5@-1', '3', '6'] },
    m7: { n: '{1}m7', d: ['1@-1', '5@-1', 'b3', 'b7'] },
    Ic: { n: '{1}maj7', d: ['1@-1', '3@0', '5', '7'] },
    IVc: { n: '{4}maj7', d: ['4@-2', '3@0', '6', '1@1'] },
    IV: { n: '{4}', d: ['4@-1', '1@0', '4', '6'] },
    IVmaj7: { n: '{4}maj7', d: ['4@-2', '1', '3', '6'] },
    ii7: { n: '{2}m7', d: ['2@-1', '4', '6', '1@1'] },
    iii7: { n: '{3}m7', d: ['3@-1', '7@-1', '2', '5'] },
    vi7: { n: '{6}m7', d: ['6@-2', '1', '3', '5'] },
    V7: { n: '{5}7', d: ['5@-2', '7@-1', '2', '4'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-1', '1', 'b3', '5'] },
    mmaj7: { n: '{1}m(maj7)', d: ['1@-1', '5@-1', 'b3', '7'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Happy, but softer', p: 'Hear plain major, then the same chord with one extra note on top.',
          ex: [{ l: '{1}, then {1}maj7', seq: ['maj', 'maj7'], note: 'The top note dropped from {1} to {7}. The chord went from bright to dreamy.' }, { l: '{1}maj7 alone', seq: ['maj7'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'I7', 'maj9', 'IVmaj7', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^ with {1} on top too.', to: ['1@-1', '5@-1', '3', '1@1'] },
          { p: 'Lower that top {1} by one key to {7}.', from: ['1@-1', '5@-1', '3', '1@1'], to: ['1@-1', '5@-1', '3', '7'] }],
          p: 'That’s {1}maj7. Still major, but {7} sits one key below the root and adds a soft ache.' },
        { k: 'list', h: 'Four notes, four jobs', items: [
          ['{1}', 'The root.'],
          ['{3}', 'Makes it major.'],
          ['{5}', 'Support.'],
          ['{7}', 'The colour. One key below the octave.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: '“Major 7th” means the gap', p: '{1} up to {7} is 11 semitones, a major 7th. Lower {7} to {b7} (10 semitones) and you get the dominant 7th from yesterday: a different chord entirely.' },
        { k: 'listen', h: 'Where you put {7} matters', ex: [
          { l: 'On top', seq: ['maj7'], note: '{7} far above {1}. Clear and shimmering.' },
          { l: 'Rubbing', seq: ['rub'], note: '{7} right next to {1}. A semitone rub: tense, almost wrong.' }] },
        { k: 'practice', why: 'maj7 is the signature chord of lo-fi, neo-soul and bossa nova.',
          apply: 'Turn any major chord in a chill loop into maj7. Keep {7} on top.',
          watch: 'Don’t put {7} directly next to {1} unless you want that rub.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Two triads in one', p: '{1}maj7 contains {1}^ ({1} {3} {5}) and {3}m ({3} {5} {7}). Happy and sad, stacked. That overlap is the bittersweet feeling.' },
        { k: 'text', h: 'A far overtone', p: '{7} is the 15th overtone of {1}: there, but far up and faint. It blends, but not completely.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'iii7', 'I7', 'rub', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Softening', ex: [{ l: '{1}, {1}maj7', seq: ['maj', 'maj7'] }], t: [0.05, 0.15],
          what: 'The top {1} slips down one key to {7}.',
          means: 'Nothing about the chord’s identity changes. It is still home, just coloured.',
          feels: 'A smile turning wistful.' },
        { k: 'move', h: 'The lo-fi sway', ex: [{ l: '{1}maj7, {4}maj7', seq: ['Ic', 'IVc'] }], t: [0.15, 0.15],
          what: '{5} rises to {6}, {7} rises to {1}, and {3} stays, becoming the 7th of {4}maj7.',
          means: 'Two maj7 chords that share a note. Neither pulls, so they can swap forever.',
          feels: 'Swaying. A slow, warm loop that never needs to end.' },
        { k: 'move', h: 'The falling line', ex: [{ l: '{1}, {1}maj7, {1}7, {4}', seq: ['maj', 'maj7', 'I7', 'IV'] }], t: [0.05, 0.15, 0.55, 0.15],
          what: 'The top note falls one key at a time: {1}, {7}, {b7}, then {6} in {4}^.',
          means: 'A line cliché: one voice moves while the chord underneath barely changes.',
          feels: 'Something gently sliding. Nostalgic and very Beatles.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'A neo-soul loop', p: 'Every chord is a 7th chord. Nothing fully resolves.', ex: [{ l: '{1}maj7, {6}m7, {2}m7, {5}7', seq: ['maj7', 'vi7', 'ii7', 'V7'] }] },
        { k: 'practice', why: 'maj7 is a resting chord: it can begin or end a phrase.',
          apply: 'End a song on {1}maj7 instead of {1}^ for an open, unfinished ending.',
          watch: 'In a busy rock mix, the 7th can disappear. It needs space.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['IVmaj7', 'vi7', 'I7', 'bVImaj7'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{7}', h: '{7} is the colour', p: 'Down one key makes it dominant. Down two makes it a 6th chord.' },
        { k: 'voice', voice: '{3}', h: '{3} sets the mood', p: 'Lower it and you get the spy-film minor-major 7th.' },
        { k: 'voice', voice: '{1}', h: '{1} can vanish', p: 'Drop the root and a minor chord is hiding inside.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'The semitone rub', p: '{7} and {1} are one key apart. Spread far apart they shimmer; side by side they grind.',
          ex: [{ l: 'Spread', seq: ['maj7'] }, { l: 'Rubbing', seq: ['rub'] }], vault: 'Low-Interval Limit' },
        { k: 'principle', h: 'maj7 vs dominant 7', p: '{7} makes it dreamy and still. {b7} makes it pull toward {4}^. One key of difference, opposite jobs.',
          ex: [{ l: '{1}maj7', seq: ['maj7'] }, { l: '{1}7', seq: ['I7'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Where it lives in a key', p: 'In a major key, maj7 chords appear naturally on {1} and {4}. Everywhere else the 7th is minor.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7', 'I6', 'mmaj7', 'iii7', 'maj9'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'Late afternoon light, golden and a little wistful.', words: 'Dreamy, warm, nostalgic, relaxed' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Bittersweet', p: 'Because a minor chord is hiding inside it, maj7 sounds happy and a little sad at once.' },
        { k: 'mood', h: 'On the mood map', tense: 0.2, bright: 0.68 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'iii7', 'maj9'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds that way.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds dreamy', items: [
          ['Two moods', 'A major and a minor triad overlap inside it.'],
          ['A gentle rub', '{7} sits one key below the octave.'],
          ['Habit', 'Jazz, bossa nova and lo-fi made it sound relaxed.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Stable but not still', p: 'It does not pull anywhere, so it can rest. But {7} keeps a tiny tension alive, so it never sounds static.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['iii7', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Lo-fi', 'Rhodes maj7 chords with dusty drums.'],
          ['Neo-soul and R&B', 'maj7 and maj9 on almost every bar.'],
          ['Bossa nova', 'Soft maj7 chords on nylon guitar.'],
          ['City pop', 'Bright maj7s with funky bass.'],
          ['Games', 'Calm towns and save rooms.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The Beatles, “Something”', p: 'The opening chord slides from {1}^ to {1}maj7 to {1}7 before reaching {4}^: the falling line you heard in Motion.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Something%20The%20Beatles' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7', 'IVmaj7', 'maj9'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: '{7} on top', seq: ['maj7'] }, { l: 'Compact', seq: ['maj7b'] }, { l: 'maj9', seq: ['maj9'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Rhodes', 'The classic maj7 instrument. A little chorus, soft attack.'],
          ['Register', 'Keep {7} and {1} at least an octave apart.'],
          ['808', 'Plays {1}. Leaves the colour to the keys.'],
          ['Top note', 'Let {7} or a 9th be highest so it catches the ear.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Melody', 'A sung {1} over a maj7 rubs against {7}.'],
          ['Everything maj7', 'Without one darker chord, the loop turns syrupy.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj9', 'rub', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 1', p: 'A neo-soul loop with its first chord missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'I7', 'maj9', 'IVmaj7', 'vi7'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Lo-fi sway', seq: ['Ic', 'IVc', 'Ic', 'IVc'], groove: 'lofi', p: 'Two maj7 chords, forever.' },
        { k: 'prog', h: 'Neo-soul turn', seq: ['maj7', 'vi7', 'ii7', 'V7'], groove: 'rnb', p: 'Every chord a 7th.' },
        { k: 'prog', h: 'Falling line', seq: ['maj', 'maj7', 'I7', 'IV'], groove: 'slowjazz', p: 'The top note slides down a key at a time.' },
        { k: 'prog', h: 'Dream to dark', seq: ['maj7', 'IVmaj7', 'bVImaj7', 'maj7'], groove: 'cinematic', p: '{b6}maj7 is borrowed from minor. A shadow passes.' },
        { k: 'song', h: 'The Beatles, “Something”', p: 'The falling line {1}, {1}maj7, {1}7.', u: 'https://open.spotify.com/search/Something%20The%20Beatles' },
        { k: 'prompt', h: 'Write with it', p: 'Make a 2-chord loop of {1}maj7 and {4}maj7 and spend your effort on the drums and texture.' },
        { k: 'prompt', h: 'Write with it', p: 'Write a melody that lands on {7} over {1}maj7. Hold it.' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', '3', '5', '7'],
  atlas: [
    { v: '{7}', mv: 'down 1', to: ['1@0', '3', '5', 'b7'], n: '{1}7', fx: 'Dominant. A bluesy pull toward {4}^.', star: true },
    { v: '{7}', mv: 'down 2', to: ['1@0', '3', '5', '6'], n: '{1}6', fx: 'Sweet and retro.', star: true },
    { v: '{7}', mv: 'up 1', to: ['1@0', '3', '5', '1@1'], n: '{1}', fx: 'Plain major. The colour drains.' },
    { v: '{3}', mv: 'down 1', to: ['1@0', 'b3', '5', '7'], n: '{1}m(maj7)', fx: 'Minor-major 7th. Spy-film mystery.', star: true },
    { v: '{3}', mv: 'up 1', to: ['1@0', '4', '5', '7'], n: '{1}maj7sus4', fx: 'Open and modern.' },
    { v: '{5}', mv: 'up 1', to: ['1@0', '3', '#5', '7'], n: '{1}maj7♯5', fx: 'Dreamy and unsettled.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', '3', 'b5', '7'], n: '{1}maj7♭5', fx: 'A Lydian shimmer.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '3', '5', '7'], n: '{3}m/{7}', fx: 'The root falls away: a minor chord was inside.', star: true }
  ],
  quiz: [
    { q: "Your last chord is {1}^ but it sounds like a nursery rhyme. What makes it wistful and still home?", o: ["Add {b7}", "Add {7}", "Add {4}"], a: 1, w: "{7} glows next to {1}. {b7} would push it toward {4}." },
    { q: "Your melody lands on {1}, right next to the {7} in your chord, and it stings. What do you do?", o: ["Use {1}6 instead", "Turn up the reverb", "Add {b7} too"], a: 0, w: "{6} is sweet as well, and sits a comfortable distance from {1}." },
    { q: "You want two dreamy chords to rock between all day. Which pair?", o: ["{1}maj7 and {5}7", "{1}maj7 and {4}maj7", "{1}maj7 and {7}°"], a: 1, w: "Neither one has a tritone, so nothing forces an ending." }
  ],
  tryit: { loop: [null, 'vi7', 'ii7', 'V7'], options: [
    { k: 'maj7', l: '{1}maj7', fx: 'Warm and smooth. Fits the 7th-chord world.' },
    { k: 'maj', l: '{1}', fx: 'Correct but plain next to the other 7ths.' },
    { k: 'maj9', l: '{1}maj9', fx: 'Even lusher. Neo-soul.' }
  ] },
  rel: {
    maj: '{7} back up to {1}', I7: '{7} lowered to {b7}', maj9: 'Adds {2} on top', IVmaj7: 'The other maj7 in the key', vi7: 'Shares three notes',
    iii7: 'The minor chord inside', rub: '{7} next to {1}', I6: '{7} lowered to {6}', mmaj7: '{3} lowered', bVImaj7: 'Borrowed from minor', ii7: 'Minor 7th on {2}'
  },
  vault: { 'Low-Interval Limit': 'Semitone rubs get ugly fast in low registers.' },
  nodes: { maj: 'Major', I7: 'I7', maj9: 'maj9', IVmaj7: 'IVmaj7', vi7: 'vi7', iii7: 'iii7', rub: 'Close rub', I6: '6th chord', mmaj7: 'm(maj7)', bVImaj7: '♭VImaj7' }
});
