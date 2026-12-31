/* Day 10: the minor 7th. */
(window.DECKS = window.DECKS || []).push({
  id: 'm7', day: 10,
  teaser: 'Minor, but relaxed. The chord that makes sad sound cool.',
  name: '{1}m7', full: 'Minor 7th', formula: '1 b3 5 b7',
  hero: { n: '{1}m7', d: ['1@-1', '5@-1', 'b3', 'b7'] },
  chords: {
    m7: { n: '{1}m7', d: ['1@-1', '5@-1', 'b3', 'b7'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '1@1'] },
    min: { n: '{1}m', d: ['1@-1', '5@-1', 'b3', '1@1'] },
    m7c: { n: '{1}m7', d: ['1@-1', 'b7@-1', 'b3', '5'] },
    m9: { n: '{1}m9', d: ['1@-1', 'b7@-1', 'b3', '5', '2@1'] },
    m11: { n: '{1}m11', d: ['1@-1', 'b7@-1', 'b3', '4', '5'] },
    m6: { n: '{1}m6', d: ['1@-1', '5@-1', 'b3', '6'] },
    I7: { n: '{1}7', d: ['1@-1', '5@-1', '3', 'b7'] },
    maj7: { n: '{1}maj7', d: ['1@-1', '5@-1', '3', '7'] },
    bIII: { n: '{b3}', d: ['b3@-1', 'b3', '5', 'b7'] },
    bIIImaj7: { n: '{b3}maj7', d: ['b3@-1', '5@-1', 'b7@-1', '2'] },
    iv7: { n: '{4}m7', d: ['4@-2', 'b3@0', 'b6', '1@1'] },
    IV: { n: '{4}', d: ['4@-2', '4@-1', '6@-1', '1'] },
    v7: { n: '{5}m7', d: ['5@-2', '4@-1', 'b7@-1', '2'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    m7a: { n: '{1}m7', d: ['1@-1', 'b3@0', '5', 'b7'] },
    iv7a: { n: '{4}m7', d: ['4@-2', 'b3@0', '4', 'b6'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Sad, then smooth', p: 'Hear plain minor, then the same chord with a soft note added on top.',
          ex: [{ l: '{1}m, then {1}m7', seq: ['min', 'm7'], note: 'The top note dropped two keys to {b7}. Sad turned into mellow.' }, { l: '{1}m7 alone', seq: ['m7'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'm9', 'bIII', 'v7'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}m with {1} on top too.', to: ['1@-1', '5@-1', 'b3', '1@1'] },
          { p: 'Lower that top {1} by two keys, a whole tone, to {b7}.', from: ['1@-1', '5@-1', 'b3', '1@1'], to: ['1@-1', '5@-1', 'b3', 'b7'] }],
          p: 'That’s {1}m7. The extra note softens the sadness.' },
        { k: 'list', h: 'Four notes, four jobs', items: [
          ['{1}', 'The root.'],
          ['{b3}', 'Makes it minor.'],
          ['{5}', 'Support.'],
          ['{b7}', 'The softener. Two keys below the octave.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'No sharp edges', p: 'Unlike maj7, no two notes in {1}m7 sit one key apart. Nothing rubs. That’s why it sounds so smooth.' },
        { k: 'text', h: 'A major chord inside', p: '{b3} {5} {b7} is {b3}^, a major triad. So {1}m7 is a minor chord with a bright one hiding in its top three notes.' },
        { k: 'practice', why: 'm7 is the default chord of R&B, house, funk and neo-soul.',
          apply: 'Swap every minor chord in a loop for m7 and hear the whole loop relax.',
          watch: 'Too many m7s in a row can sound like elevator music. Use a plain triad for contrast.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Built from stacked thirds', p: '{1} to {b3}: minor third. {b3} to {5}: major third. {5} to {b7}: minor third. Small, big, small. The pattern is symmetrical, which is part of why it feels balanced.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'bIII', 'm6', 'maj7'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Relaxing', ex: [{ l: '{1}m, {1}m7', seq: ['min', 'm7'] }], t: [0.25, 0.2],
          what: 'The top {1} slides down a whole tone to {b7}.',
          means: 'The chord stays minor, but it no longer feels final.',
          feels: 'Sadness turning into a shrug. Cool instead of crushed.' },
        { k: 'move', h: 'The minor groove', ex: [{ l: '{1}m7, {4}m7', seq: ['m7a', 'iv7a'] }], t: [0.2, 0.3],
          what: '{b3} stays. {5} lifts to {b6}, {b7} lifts to {1}. The bass jumps up a fourth.',
          means: 'Two minor 7ths a fourth apart. A small push and a return.',
          feels: 'A nodding, deep groove. Late-night and smoky.' },
        { k: 'move', h: 'The Dorian lift', ex: [{ l: '{1}m7, {4}', seq: ['m7', 'IV'] }], t: [0.2, 0.15],
          what: 'The second chord is major, so a raised {6} appears where minor would have {b6}.',
          means: 'A brighter colour borrowed from the Dorian mode.',
          feels: 'Sunlight through the clouds. Funky and hopeful.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'A disco-funk loop', p: 'A minor 7th home chord, then three bright chords. Shapes like this power a lot of disco and funk.', ex: [{ l: '{1}m7, {b3}, {5}m7, {4}', seq: ['m7', 'bIII', 'v7', 'IV'] }] },
        { k: 'practice', why: 'm7 does not pull anywhere, so it loops for minutes without tiring.',
          apply: 'Write a 2-bar loop of {1}m7 and {4}m7 and build a house track on it.',
          watch: 'In a minor key a strong ending still wants a {5}7. m7 alone will feel open.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['iv7', 'IV', 'bVII', 'v7'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{b7}', h: '{b7} is the softener', p: 'Up one key it becomes minor-major 7th. Down one key it becomes m6.' },
        { k: 'voice', voice: '{b3}', h: '{b3} sets the mood', p: 'Raise it and the chord turns into a dominant 7th.' },
        { k: 'voice', voice: '{1}', h: '{1} can vanish', p: 'Drop the root and {b3}^ is left.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'm7 vs dominant 7', p: 'They share {1}, {5} and {b7}. Only the third differs. {b3} relaxes, {3} pulls.',
          ex: [{ l: '{1}m7', seq: ['m7'] }, { l: '{1}7', seq: ['I7'] }] },
        { k: 'principle', h: 'Add more on top', p: 'm7 takes extensions easily: add {2} for m9, {4} for m11. Each one gets lusher without getting tense.',
          ex: [{ l: 'm7', seq: ['m7c'] }, { l: 'm9', seq: ['m9'] }, { l: 'm11', seq: ['m11'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Where it lives in a key', p: 'In a major key, m7 chords appear on {2}, {3} and {6}. Tomorrow’s {2}m7 is the most used of them.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7', 'm6', 'm9', 'm11'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'A rainy night that you’re actually enjoying.', words: 'Mellow, cool, smoky, laid-back' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Sad, but comfortable', p: 'Minor gives it shade. {b7} takes the edge off. The result is moody without hurting.' },
        { k: 'mood', h: 'On the mood map', tense: 0.25, bright: 0.38 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'm9', 'bIII'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds that way.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds smooth', items: [
          ['No rubs', 'No notes one key apart.'],
          ['Two moods', 'A minor chord and a major chord overlap.'],
          ['Habit', 'Soul, funk and house made it sound cool.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Neither tense nor final', p: 'There is no tritone (the tense gap you met in {5}7), so it doesn’t pull. But {b7} keeps it from sounding finished. It sits in the middle.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I7', 'min'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['House', 'Stabs and pads on m7 and m9.'],
          ['R&B and neo-soul', 'Almost every minor chord is a m7.'],
          ['Funk and disco', 'Choppy guitar on one m7 for a whole verse.'],
          ['Lo-fi', 'Dusty Rhodes m9s.'],
          ['Jazz', 'The {2}m7 in every ii–V–I.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Daft Punk, “Get Lucky”', p: 'The whole song loops four chords, and it starts on a minor 7th: {1}m7, {b3}, {5}m7, {4}. You heard this shape in Motion.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Get%20Lucky%20Daft%20Punk' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bIII', 'v7', 'IV'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Open', seq: ['m7'] }, { l: 'Compact', seq: ['m7c'] }, { l: 'm9', seq: ['m9'] }, { l: 'm11', seq: ['m11'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Stabs', 'Short m7 or m9 stabs, filtered. Classic house.'],
          ['Pads', 'Long m9 pads sit behind vocals without clashing.'],
          ['808', 'Plays {1}. The chord can leave the root out.'],
          ['Sidechain', 'Pump the pad with the kick and the m7 breathes.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Low {b3}', 'Below about C3, {b3} muddies. Move it up.'],
          ['All the same', 'Vary the top note so a one-chord loop keeps moving.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['m9', 'm11', 'm7c'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 1', p: 'A funk loop with its first chord missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['min', 'I7', 'm9', 'iv7', 'bIII'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Deep house', seq: ['m7a', 'iv7a', 'm7a', 'iv7a'], groove: 'house', p: 'Two minor 7ths. Endless.' },
        { k: 'prog', h: 'Disco funk', seq: ['m7', 'bIII', 'v7', 'IV'], groove: 'rnb', p: 'One dark chord, three bright ones.' },
        { k: 'prog', h: 'Dorian vamp', seq: ['m7', 'IV', 'm7', 'IV'], groove: 'lofi', p: 'Minor with a sunny {6}.' },
        { k: 'prog', h: 'Night drive', seq: ['m9', 'bIIImaj7', 'bVII', 'm7'], groove: 'cinematic', p: 'Lush and moving.' },
        { k: 'song', h: 'Daft Punk, “Get Lucky”', p: 'A four-chord loop starting on m7.', u: 'https://open.spotify.com/search/Get%20Lucky%20Daft%20Punk' },
        { k: 'prompt', h: 'Write with it', p: 'Make an 8-bar track that stays on {1}m7 the whole time. Change only the top note and the rhythm.' },
        { k: 'prompt', h: 'Write with it', p: 'Take a sad minor loop you’ve made and turn every chord into m7 or m9.' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', 'b3', '5', 'b7'],
  atlas: [
    { v: '{b3}', mv: 'up 1', to: ['1@0', '3', '5', 'b7'], n: '{1}7', fx: 'Dominant. Starts pulling toward {4}^.', star: true },
    { v: '{b7}', mv: 'up 1', to: ['1@0', 'b3', '5', '7'], n: '{1}m(maj7)', fx: 'Spy-film mystery.', star: true },
    { v: '{b7}', mv: 'down 1', to: ['1@0', 'b3', '5', '6'], n: '{1}m6', fx: 'Dark-jazz elegance.', star: true },
    { v: '{b7}', mv: 'up 2', to: ['1@0', 'b3', '5', '1@1'], n: '{1}m', fx: 'Plain minor. The softness goes.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', 'b3', 'b5', 'b7'], n: '{1}ø7', fx: 'Half-diminished. Uneasy. Day 12.' },
    { v: '{b3}', mv: 'up 2', to: ['1@0', '4', '5', 'b7'], n: '{1}7sus4', fx: 'Open and floating.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', 'b3', '5', 'b7'], n: '{1}m7 over {7}', fx: 'Very tense. A passing sound only.' },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', 'b3', '5', 'b7'], n: '{1}m7/{b7}', fx: 'The 7th in the bass. Sinks downward.' }
  ],
  quiz: [
    { q: "A plain {1}m feels too heavy for your R&B verse. What do you add?", o: ["{b7}", "{7}", "{b2}"], a: 0, w: "{b7} loosens it. {7} would make it tense, like a spy film." },
    { q: "You have {2}m7 and want to head home. What goes in between?", o: ["{3}m7", "{4}maj7", "{5}7"], a: 2, w: "{2}, {5}, {1}. Only {1} has to fall, one semitone to {7}." },
    { q: "The bass plays {1}. Which chord on your keys gives you {1}m7 with less work?", o: ["{b3}^", "{4}^", "{5}^"], a: 0, w: "{b3}^ is {b3}, {5} and {b7}: the top three notes of {1}m7." }
  ],
  tryit: { loop: [null, 'bIII', 'v7', 'IV'], options: [
    { k: 'm7', l: '{1}m7', fx: 'Smooth and funky. Exactly right.' },
    { k: 'min', l: '{1}m', fx: 'Works, but sadder and stiffer.' },
    { k: 'm9', l: '{1}m9', fx: 'Lusher still. Very neo-soul.' }
  ] },
  rel: {
    min: '{b7} back up to {1}', m9: 'Adds {2}', m11: 'Adds {4}', bIII: 'The major chord inside', v7: 'Minor 7th on {5}', IV: 'Dorian lift',
    iv7: 'Minor 7th on {4}', I7: '{b3} raised', m6: '{b7} lowered', maj7: 'Major cousin', bVII: 'Borrowed from minor', m7c: 'Compact voicing'
  },
  vault: {},
  nodes: { min: 'Minor', m9: 'm9', m11: 'm11', bIII: '♭III', v7: 'v7', IV: 'IV', iv7: 'iv7', I7: 'Dominant 7', m6: 'm6', maj7: 'maj7', bVII: '♭VII', m7c: 'Compact' }
});
