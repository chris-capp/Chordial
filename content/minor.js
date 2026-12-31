/* Day 6: the minor triad. */
(window.DECKS = window.DECKS || []).push({
  id: 'minor', day: 6,
  teaser: 'One note lower, and the whole world turns darker. Why does one semitone matter so much?',
  name: '{1}m', full: 'Minor triad', formula: '1 b3 5',
  hero: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
  chords: {
    minor: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    close: { n: '{1}m', d: ['1@0', 'b3', '5'] },
    majclose: { n: '{1}', d: ['1@0', '3', '5'] },
    spread: { n: '{1}m spread', d: ['1@-1', '5@-1', 'b3'] },
    low: { n: '{1}m low', d: ['1@-2', 'b3@-2', '5@-2'] },
    inv1: { n: '{1}m/{b3}', d: ['b3@-1', '5@-1', '1', 'b3'] },
    m7: { n: '{1}m7', d: ['1@-1', '5@-1', 'b7@-1', 'b3'] },
    madd9: { n: '{1}m(add9)', d: ['1@-1', '5@-1', 'b3', '2@1'] },
    iv: { n: '{4}m', d: ['4@-2', '4@-1', 'b6@-1', '1'] },
    ivclose: { n: '{4}m/{1}', d: ['1@0', '4', 'b6'] },
    V: { n: '{5}', d: ['5@-2', '5@-1', '7@-1', '2'] },
    Vclose: { n: '{5}/{7}', d: ['7@-1', '2', '5'] },
    v: { n: '{5}m', d: ['5@-2', '5@-1', 'b7@-1', '2'] },
    bVI: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1', 'b3'] },
    bIII: { n: '{b3}', d: ['b3@-1', 'b3', '5', 'b7'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    bVIclose: { n: '{b6}/{1}', d: ['1@0', 'b3', 'b6'] },
    sus4: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Darker, not weaker', p: 'Just as stable as major, just darker. Flip between them and listen to the middle note.',
          ex: [{ l: '{1}m', seq: ['minor'] }, { l: '{1}, then {1}m', seq: ['maj', 'minor'], note: 'Only {3} moved, down one key to {b3}.' }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'm7', 'madd9', 'iv', 'bVI'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^: {1}, {3}, {5}.', to: ['1@0', '3', '5'] },
          { p: 'Lower {3} by one key to {b3}.', from: ['1@0', '3', '5'], to: ['1@0', 'b3', '5'] }],
          p: 'That’s {1}m. The root and 5th are the same as major. Only the middle note changed.' },
        { k: 'list', h: 'Three notes, three jobs', items: [
          ['{1}', 'The root. The name and the anchor.'],
          ['{b3}', 'The mood. Three semitones up from the root makes it dark.'],
          ['{5}', 'The support. Same as in major.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Upside-down major', p: 'Major stacks 4 semitones then 3. Minor stacks 3 then 4. Same ingredients, opposite order.' },
        { k: 'listen', h: 'Spacing changes the feeling', ex: [
          { l: 'Close', seq: ['close'], note: 'Compact, direct, a little heavy.' },
          { l: 'Spread', seq: ['spread'], note: '{1} low, {5}, then {b3} on top. Wide and cinematic.' },
          { l: 'Too low', seq: ['low'], note: 'The same chord low down. The 3rd blurs into a growl.' }] },
        { k: 'practice', why: 'Minor is the other half of almost all music. Most minor-key songs still borrow major chords.',
          apply: 'For a sad loop, start on {1}m and visit {b6}^ and {b7}^. They are the major chords that live in minor.',
          watch: 'Low minor chords get muddy faster than major ones. Spread them out.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Not in the overtones', p: 'A major triad sits inside one note’s overtones. Minor does not: its {b3} has to come from outside. Some think that is part of why it sounds less settled.' },
        { k: 'text', h: 'The 10 : 12 : 15 ratio', p: 'In pure tuning, minor is 10 : 12 : 15, a more complex ratio than major’s 4 : 5 : 6. Still smooth, but less simple.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'inv1', 'm7', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Brightening', ex: [{ l: '{1}m, {1}', seq: ['minor', 'maj'] }], t: [0.2, 0.05],
          what: '{b3} rises one key to {3}.',
          means: 'The same chord switches from minor to major. Ending a minor song this way is called a Picardy third.',
          feels: 'A sudden ray of light. Hope at the last moment.' },
        { k: 'move', h: 'To the sad four', ex: [{ l: '{1}m, {4}m/{1}', seq: ['close', 'ivclose'] }], t: [0.15, 0.4],
          what: '{1} stays. {b3} rises to {4}, {5} rises to {b6}.',
          means: 'The four chord in minor is also minor. {b6} is a semitone above {5}, so it leans back down.',
          feels: 'A sigh. Heavy and longing.' },
        { k: 'move', h: 'The minor dominant', ex: [{ l: '{5}/{7}, {1}m', seq: ['Vclose', 'close'] }], t: [0.65, 0.12],
          what: '{7} rises to {1}, {2} rises to {b3}.',
          means: 'Minor keys borrow a major V so they get {7}, the note one key below home. Without it the ending is weaker.',
          feels: 'A firm, dramatic arrival. The end of a classical piece.' },
        { k: 'move', h: 'Down to the six', ex: [{ l: '{1}m, {b6}/{1}', seq: ['close', 'bVIclose'] }], t: [0.15, 0.25],
          what: '{1} and {b3} stay. {5} rises a semitone to {b6}.',
          means: 'Two of three notes stay put, so the change is smooth, but the new chord is major.',
          feels: 'Warm sadness. Epic, like a film swelling.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The epic minor loop', p: 'i, ♭VI, ♭III, ♭VII: the minor loop behind countless film cues, pop ballads and trap beats.', ex: [{ l: '{1}m, {b6}, {b3}, {b7}', seq: ['minor', 'bVI', 'bIII', 'bVII'] }] },
        { k: 'practice', why: 'In a minor key, three of the main chords are major: {b3}^, {b6}^ and {b7}^.',
          apply: 'Alternate {1}m and {b6}^ for two bars each. Instant film-trailer.',
          watch: 'A minor v ({5}m) sounds softer and more modal than V. Choose on purpose.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'iv', 'V', 'bVI', 'bVII'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in on each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{b3}', h: '{b3} is the switch', p: 'Raise it one key and the chord is major. Lower it one key and the 3rd is gone.' },
        { k: 'voice', voice: '{5}', h: '{5} can lean', p: 'Up one key to {b6} is the sound of minor-key sadness.' },
        { k: 'voice', voice: '{1}', h: '{1} renames the chord', p: 'Drop the root a whole tone and the same notes make a major chord.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'Relative major', p: '{1}m shares two notes with {b3}^. Every minor chord has a major twin a minor 3rd above it.',
          ex: [{ l: '{1}m', seq: ['minor'] }, { l: '{b3}', seq: ['bIII'] }] },
        { k: 'principle', h: 'The 7th softens it', p: 'Add {b7} and minor becomes m7: still dark, but smoother and jazzier. Tomorrow’s territory.',
          ex: [{ l: '{1}m', seq: ['minor'] }, { l: '{1}m7', seq: ['m7'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Three kinds of minor', p: 'Natural minor uses {b7}. Harmonic minor raises it to {7} for a strong V. Melodic minor raises {b6} too, to smooth the line.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'bIII', 'm7', 'madd9', 'V'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'Rain on a window at night.', words: 'Dark, serious, inward, longing' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Sad is too simple', p: 'Slow and quiet, minor is melancholy. Fast and loud, it is aggressive or heroic. Minor is dark; the arrangement chooses the emotion.' },
        { k: 'mood', h: 'On the mood map', tense: 0.25, bright: 0.2 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'madd9', 'm7'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds dark: part physics, part habit.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it sounds dark', items: [
          ['Lower 3rd', 'The middle note sits closer to the root.'],
          ['Less simple', 'Its ratio is more complex than major’s.'],
          ['Habit', 'Laments, film tragedy and blues taught us its meaning.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Like a voice', p: 'Sad speech is lower and uses smaller steps. A minor 3rd is a smaller step than a major 3rd. Some research links the two.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'v:Logarithmic Nature of Pitch Perception'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Trap and drill', 'Dark minor loops under heavy 808s.'],
          ['Film', 'Tension, tragedy and epic battle cues.'],
          ['Pop ballads', 'Minor verses that open up into major choruses.'],
          ['Games', 'Boss fights and dungeons.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The Cranberries, “Zombie”', p: 'A four-chord loop that starts on a minor chord. The minor start sets the angry, grieving tone before a word is sung.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Zombie%20The%20Cranberries' } },
        { k: 'listen', h: 'Minor to its major twin', p: 'Swap between a minor chord and the major chord a minor 3rd above it. Same key, two moods.', ex: [{ l: '{1}m, {b3}', seq: ['minor', 'bIII', 'minor', 'bIII'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['bIII', 'bVI', 'bVII', 'iv'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Close', seq: ['close'] }, { l: 'Spread', seq: ['spread'] }, { l: '{b3} in bass', seq: ['inv1'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['808', 'Play the root, or slide to {b3} and back.'],
          ['Pads', 'Spread voicing, slow attack, dark filter.'],
          ['Melody', '{1}, {b3} and {5} are the safest landing notes.'],
          ['Brightness', 'A dark chord can still use bright sounds. The contrast is a style.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Mud', 'Minor 3rds below {1}3 blur fast.'],
          ['Topline', 'A melody on {3} clashes hard with {b3} in the chord.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['madd9', 'm7', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 2', p: 'A dark loop with its second chord missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'bVI', 'bVII', 'V', 'm7'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Epic minor', seq: ['minor', 'bVI', 'bIII', 'bVII'], groove: 'cinematic', p: 'i, ♭VI, ♭III, ♭VII. Film-trailer energy.' },
        { k: 'prog', h: 'Trap two-step', seq: ['minor', 'bVI', 'minor', 'bVI'], groove: 'trap', p: 'Two chords is plenty under a busy 808.' },
        { k: 'prog', h: 'Classic minor', seq: ['minor', 'iv', 'V', 'minor'], groove: 'slowjazz', p: 'The major V gives a strong pull home.' },
        { k: 'prog', h: 'Hope at the end', seq: ['minor', 'bVI', 'bVII', 'maj'], groove: 'game', p: 'Minor all the way, then a major ending.' },
        { k: 'song', h: 'The Cranberries, “Zombie”', p: 'A minor-led four-chord loop.', u: 'https://open.spotify.com/search/Zombie%20The%20Cranberries' },
        { k: 'prompt', h: 'Write with it', p: 'Take a major loop you made and make every chord minor. Which ones still work?' },
        { k: 'prompt', h: 'Write with it', p: 'Write a minor verse and a chorus that starts on {b3}^, its major twin.' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', 'b3', '5'],
  atlas: [
    { v: '{b3}', mv: 'up 1', to: ['1@0', '3', '5'], n: '{1}', fx: 'Major. Brighter.', star: true },
    { v: '{b3}', mv: 'down 1', to: ['1@0', '2', '5'], n: '{1}sus2', fx: 'Neither major nor minor.' },
    { v: '{b3}', mv: 'up 2', to: ['1@0', '4', '5'], n: '{1}sus4', fx: 'Suspended.' },
    { v: '{5}', mv: 'up 1', to: ['1@0', 'b3', 'b6'], n: '{b6}/{1}', fx: 'A major chord over {1}. Warm sadness.', star: true },
    { v: '{5}', mv: 'up 2', to: ['1@0', 'b3', '6'], n: '{6}°/{1}', fx: 'Diminished colour. Uneasy.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', 'b3', 'b5'], n: '{1}°', fx: 'Diminished. Tense.' },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', 'b3', '5'], n: '{b3}/{b7}', fx: 'The major twin, with a new bass.', star: true },
    { v: '{1}', mv: 'down 1', to: ['7@-1', 'b3', '5'], n: '{b3}+/{7}', fx: 'Augmented. Eerie.' }
  ],
  quiz: [
    { q: "Your loop sits on {1}^ and you want the bridge to darken without moving the bass. What do you do?", o: ["Lower {3} to {b3}", "Lower {5} to {4}", "Add {6}"], a: 0, w: "One semitone on the 3rd turns the whole mood." },
    { q: "Your loop is in {1}m. Which chord drops the floor but keeps {1} and {b3} ringing?", o: ["{5}^", "{b6}^", "{b7}^"], a: 1, w: "{b6}^ is {b6}, {1} and {b3}. Two notes stay, so it’s smooth." },
    { q: "Your next track is in A minor. Which notes make its home chord?", o: ["A, C, E", "A, C♯, E", "A, D, E"], a: 0, w: "Count 3 semitones up from A to C, then 4 more to E." }
  ],
  tryit: { loop: ['minor', null, 'bIII', 'bVII'], options: [
    { k: 'bVI', l: '{b6}', fx: 'The epic choice. Warm and sad.' },
    { k: 'iv', l: '{4}m', fx: 'Darker and heavier.' },
    { k: 'maj', l: '{1}', fx: 'A shock of brightness. Odd here.' }
  ] },
  rel: {
    maj: '{b3} rises to {3}', m7: 'Adds {b7}', madd9: 'Adds {2} on top', iv: 'The minor four', bVI: 'Major chord on {b6}',
    bIII: 'The relative major', bVII: 'Major chord on {b7}', V: 'Borrowed major dominant', inv1: '{b3} in the bass'
  },
  vault: {
    'Low-Interval Limit': 'Minor 3rds blur even faster than major ones down low.',
    'Logarithmic Nature of Pitch Perception': 'We hear pitch as ratios.'
  },
  nodes: { maj: 'Major', m7: 'm7', madd9: 'm(add9)', iv: 'iv', bVI: '♭VI', bIII: '♭III', bVII: '♭VII', V: 'V', inv1: '1st inversion' }
});
