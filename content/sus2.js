/* Day 3: the suspended 2nd. Same format as content/sus4.js. */
(window.DECKS = window.DECKS || []).push({
  id: 'sus2', day: 3,
  teaser: 'Same shape as sus4, one step lower. Why does it float instead of lean?',
  name: '{1}sus2', full: 'Suspended second', formula: '1 2 5',
  hero: { n: '{1}sus2', d: ['1@-1', '1', '2', '5'] },

  chords: {
    sus2: { n: '{1}sus2', d: ['1@-1', '1', '2', '5'] },
    sus4: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    min: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    sus2close: { n: '{1}sus2 close', d: ['1@0', '2', '5'] },
    sus2spread: { n: '{1}sus2 spread', d: ['1@-1', '5@-1', '2'] },
    vsus4: { n: '{5}sus4', d: ['5@-2', '5@-1', '1', '2'] },
    power: { n: '{1}5', d: ['1@-1', '5@-1', '1'] },
    add9: { n: '{1}add9', d: ['1@-1', '5@-1', '3', '2@1'] },
    add9top: { n: '{1}add9', d: ['1@-1', '3', '5', '2@1'] },
    majtop: { n: '{1}', d: ['1@-1', '3', '5', '1@1'] },
    madd9: { n: '{1}m(add9)', d: ['1@-1', '1', '2', 'b3', '5'] },
    lyd: { n: '{2}/{1}', d: ['1@-1', '2', '#4', '6'] },
    ivsus2: { n: '{4}sus2', d: ['4@-1', '4', '5', '1@1'] },
    vim7: { n: '{6}m7', d: ['6@-2', '1', '3', '5'] },
    iim7: { n: '{2}m7', d: ['2@-1', '4', '6', '1@1'] },
    v7: { n: '{5}7', d: ['5@-2', '7@-1', '2', '4'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-1', '1', 'b3', '5'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    b6sus2: { n: '{b6}sus2', d: ['b6@-2', 'b6@-1', 'b7@-1', 'b3'] },
    b3sus2: { n: '{b3}sus2', d: ['b3@-1', 'b3', '4', 'b7'] },
    b7sus2: { n: '{b7}sus2', d: ['b7@-2', 'b7@-1', '1', '4'] },
    v6: { n: '{5}/{7}', d: ['7@-2', '5@-1', '2', '5'] }
  },

  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Hear where it goes', p: 'Follow the {2}. It rises to {3} for major, or a semitone to {b3} for minor.',
          ex: [{ l: 'To major', seq: ['sus2', 'maj'] }, { l: 'To minor', seq: ['sus2', 'min'] }, { l: 'sus2, then sus4', seq: ['sus2', 'sus4'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'maj', 'min', 'add9', 'v:Non-Chord Tone Taxonomy'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it float. Next, what it’s made of.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^: {1}, {3} and {5}.', to: ['1@0', '3', '5'] },
          { p: 'Drop {3} down two keys (a whole tone) to {2}.', from: ['1@0', '3', '5'], to: ['1@0', '2', '5'] }],
          p: 'That’s {1}sus2. Like sus4, it has no 3rd, but its {2} sits below where the 3rd was instead of above.' },
        { k: 'text', h: 'A 2nd and a 4th', p: '{1} up to {2} is a major 2nd. {2} up to {5} is a perfect 4th. Yesterday’s sus4 had the same two intervals in the other order.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Lower than the 3rd', p: 'sus4 sits above the 3rd and falls into it. sus2 sits below and rises into it. Same idea, opposite direction.' },
        { k: 'listen', h: 'Spacing changes the feeling', ex: [
          { l: 'Close', seq: ['sus2close'], note: '{1} and {2} a 2nd apart. A soft rub at the bottom.' },
          { l: 'Spread', seq: ['sus2spread'], note: '{1}, {5}, {2}: two stacked 5ths. Wide and clean.' },
          { l: 'As {5}sus4', seq: ['vsus4'], note: 'Same three notes with {5} in the bass. Now it’s a sus4.' }] },
        { k: 'practice', why: 'The spread voicing is just stacked 5ths, the most open sound in harmony.',
          apply: 'Voice it {1}, {5}, {2} with the {2} on top when you want width without colour.',
          watch: 'Voiced close and low, {1} and {2} turn to mud below about {1}3.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'A borrowed name', p: '{1}sus2 and {5}sus4 contain the same notes. With {5} in the bass you hear {5}sus4. The bass decides the name.' },
        { k: 'text', h: 'The overtone view', p: '{2} is the 9th overtone of {1}, so it sits inside {1}’s own sound. That is why it blends where {4} rivals.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'vsus4', 'power', 'add9', 'v:Bass as Harmonic Coordinate System', 'v:Low-Interval Limit'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Now where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'Up into major', ex: [{ l: '{1}sus2, {1}', seq: ['sus2', 'maj'] }],
          t: [0.35, 0.05], what: '{2} rises a whole tone to {3}.',
          means: 'A resolution that goes up. Most tense notes fall to settle; this one climbs, so it feels like lifting rather than landing.',
          feels: 'Gentle brightening, like the sun clearing a hill. Less relief than sus4, more lift.' },
        { k: 'move', h: 'Up into minor', ex: [{ l: '{1}sus2, {1}m', seq: ['sus2', 'min'] }],
          t: [0.35, 0.15], what: '{2} rises a semitone to {b3}.',
          means: 'A semitone is the tightest pull in music, so this resolution is stronger than the one into major.',
          feels: 'The calm cracks. The loop suddenly turns sad.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'move', h: 'Down to the root', ex: [{ l: '{1}add9, {1}', seq: ['add9top', 'majtop'] }],
          t: [0.25, 0.05], what: 'Over a full chord, {2} sits on top as a 9th and steps down to {1}.',
          means: 'The 9–8 suspension: the colour note drains away and the plain chord is left.',
          feels: 'Settling into a chair. Quieter and more final.' },
        { k: 'list', h: 'Rising suspensions', items: [
          ['Retardation', 'A suspension that resolves up instead of down.'],
          ['In sus2', '{2} rising to {3} is a retardation.'],
          ['Why it’s gentler', 'Counterpoint trained our ears to expect a fall. A rise sounds like an option, not a must.']] },
        { k: 'practice', why: 'In minor keys, {2} to {b3} is a semitone, so sus2 leans much harder there.',
          apply: 'Hold a sus2 under a minor verse, then let {2} rise to {b3} on the chorus downbeat.',
          watch: 'In major, {2} to {3} is a whole tone. Expect a nudge, not a pull.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'move', h: 'Staying put', ex: [{ l: '{1}sus2, {4}sus2, {1}sus2', seq: ['sus2', 'ivsus2', 'sus2'] }],
          what: 'Many songs never resolve {2} at all.',
          means: '{2} can go up to the 3rd or down to the root, and neither pull is strong. So the ear accepts sus2 as a place, not a step.',
          feels: 'Open-ended, like a question nobody needs answered.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['maj', 'min', 'madd9', 'add9', 'v:Non-Chord Tone Taxonomy', 'v:Fourth-Species Counterpoint and Suspensions'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note, and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{2}', h: '{2} leans up, gently', p: 'A whole tone below {3}, a semitone below {b3}. Its strongest pull is to minor.' },
        { k: 'voice', voice: '{5}', h: '{5} holds', p: 'Moving it up a tone gives {6}, the open sound of pentatonic music.' },
        { k: 'voice', voice: '{1}', h: '{1} renames the chord', p: 'Drop the bass a semitone to {7} and a full {5} major triad appears.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Whole tone vs semitone', p: 'sus4 is a semitone from major. sus2 is a whole tone from major. Bigger gap, weaker pull, more float.' },
        { k: 'principle', h: 'Stacked 5ths', p: '{1}, {5}, {2} is two perfect 5ths. Add {6} and {3} and you have the pentatonic scale, stacked the same way.',
          ex: [{ l: 'sus2 spread', seq: ['sus2spread'] }, { l: 'Power chord', seq: ['power'] }], vault: 'Low-Interval Limit' },
        { k: 'principle', h: 'Add the 3rd back', p: 'Keep {2} and add {3} and you get add9. Add {b3} and you get m(add9), where {2} rubs a semitone against it.',
          ex: [{ l: 'add9', seq: ['add9'] }, { l: 'm(add9)', seq: ['madd9'] }] },
        { k: 'principle', h: 'One bass, new chord', p: '{2}/{1} puts a major triad a step above the bass. {#4} appears and the sound turns Lydian.',
          ex: [{ l: 'sus2', seq: ['sus2'] }, { l: '{2}/{1}', seq: ['lyd'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Same set as sus4', p: '{1} {2} {5} reduces to [0, 2, 7], the same set as sus4. Two chords, one shape, read from different notes.' },
        { k: 'text', h: 'Fits five keys', p: 'A major triad fits three major keys. sus2 fits five, so it slides between keys without friction.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'vsus4', 'lyd', 'add9', 'madd9', 'v6', 'v:Bass as Harmonic Coordinate System'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'Enough mechanics. What does it feel like?', layers: [
      { tier: 'surface', screens: [
        { k: 'quote', p: 'Morning light before the colours arrive.', words: 'Open, airy, unhurried' }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Floats rather than leans', p: 'sus4 feels like a held breath. sus2 feels like there was nothing to hold. Brighter, calmer, less urgent.' },
        { k: 'mood', h: 'On the mood map', tense: 0.3, bright: 0.7 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'power', 'add9', 'maj', 'min'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it feels that way: part physics, part habit.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it feels that way', items: [
          ['No 3rd', 'No verdict on happy or sad.'],
          ['Whole-tone gap', 'Far from {3}, so little pull.'],
          ['Inside the overtones', '{2} blends into {1}’s own sound.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Expectation', p: 'After a sus4 your ear predicts the 3rd. After a sus2 the prediction is weaker, so waiting doesn’t hurt.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Where the rub lives', p: 'In C, close C4 and D4 are 32 Hz apart, inside one hearing filter. Spread to C3, G3, D4, nothing shares a filter.' },
        { k: 'text', h: 'Low and close', p: 'Drop the close voicing an octave and the 2nd turns to growl. Keep sus2 clusters above about {1}3.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'add9', 'v:Low-Interval Limit', 'v:Logarithmic Nature of Pitch Perception'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Guitar rock', 'Root, 5th and 9th shapes in riffs.'],
          ['Ambient and film', 'Wide pads that never commit.'],
          ['Worship and pop', 'Big open keys under a vocal.'],
          ['Trap and lo-fi', 'Pads that leave room for the 808.'],
          ['Games', 'Menus and open-world calm.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'Five keys, one chord', items: [
          ['Key of {1}', 'I, open and calm.'],
          ['Key of {5}', 'IV, a soft lift.'],
          ['Key of {4}', 'V, a dominant with no edge.'],
          ['Key of {b7}', 'II, modal.'],
          ['Key of {b3}', 'VI, minor territory.']] },
        { k: 'text', h: 'The Police', p: 'Andy Summers’ riff in “Message in a Bottle” moves root, 5th and 9th shapes around with no 3rd. The song’s mood comes from Sting’s line, not the guitar.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/Message%20in%20a%20Bottle%20The%20Police' } },
        { k: 'listen', h: 'Lydian lift', p: 'Film and game scores put {2}^ over a held {1} for wonder. Its {#4} is a note the key doesn’t have, so it feels like stepping somewhere magical without leaving home.',
          ex: [{ l: 'Play it', seq: ['sus2', 'lyd', 'sus2', 'lyd'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['lyd', 'vsus4', 'power', 'b6sus2'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Close', seq: ['sus2close'] }, { l: 'Spread', seq: ['sus2spread'] }, { l: 'As {5}sus4', seq: ['vsus4'] }] },
        { k: 'list', h: 'On guitar', items: [['Dsus2', 'x x 0 2 3 0'], ['Asus2', 'x 0 2 2 0 0'], ['Csus2', 'x 3 0 0 3 3']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Register', 'Spread low, close high.'],
          ['808', 'No 3rd, so the 808 decides major or minor.'],
          ['Pads', 'Long attack, wide stereo; it never fights the vocal.'],
          ['Layering', 'Add {3} in a separate high layer to brighten later.']] },
        { k: 'list', h: 'Watch for', items: [
          ['Topline', 'A vocal on {3} or {b3} decides the chord.'],
          ['Too many', 'All-sus loops can feel aimless. Add one 3rd.'],
          ['Mud', '{1} and {2} together below {1}3.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['power', 'add9', 'b6sus2', 'v:Harmonic Saturation: Even vs Odd'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 3', p: 'Same loop as yesterday. Compare sus2 with sus4 in the gap.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['sus4', 'maj', 'min', 'add9', 'madd9', 'lyd', 'vsus4'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Open road', seq: ['sus2', 'ivsus2', 'vim7', 'vsus4'], groove: 'lofi', p: 'Only bar 3 has a 3rd.' },
        { k: 'prog', h: 'Minor reveal', seq: ['sus2', 'min', 'bVImaj7', 'bVII'], groove: 'cinematic', p: '{2} rises a semitone to {b3}. The loop turns minor.' },
        { k: 'prog', h: 'Lydian float', seq: ['sus2', 'lyd', 'sus2', 'lyd'], groove: 'slowjazz', p: 'A held bass with a major triad a step above.' },
        { k: 'prog', h: 'Trap pad', seq: ['sus2', 'b6sus2', 'b3sus2', 'b7sus2'], groove: 'trap', p: 'Four sus2 chords. The 808 and topline set the mood.' },
        { k: 'prog', h: 'Settle', seq: ['iim7', 'v7', 'add9top', 'majtop'], groove: 'rnb', p: 'The 9th on top sinks to the root in the last bar.' },
        { k: 'song', h: 'The Police, “Message in a Bottle”', p: 'Root, 5th and 9th shapes, no 3rd.', u: 'https://open.spotify.com/search/Message%20in%20a%20Bottle%20The%20Police' },
        { k: 'prompt', h: 'Write with it', p: 'Make a 4-bar pad loop using only sus2 chords. Then let one 808 note decide it is minor.' },
        { k: 'prompt', h: 'Write with it', p: 'Take yesterday’s loop and swap every sus4 for sus2. Which one wants to move?' }
      ] }
    ] }
  ],

  // All single-voice moves by ±1 / ±2 semitones from {1} {2} {5}
  atlasFrom: ['1@0', '2', '5'],
  atlas: [
    { v: '{2}', mv: 'up 2', to: ['1@0', '3', '5'], n: '{1}', fx: 'Rises into major. A retardation.', star: true },
    { v: '{2}', mv: 'up 1', to: ['1@0', 'b3', '5'], n: '{1}m', fx: 'A semitone into minor. The strongest pull.', star: true },
    { v: '{2}', mv: 'down 2', to: ['1@0', '1@0', '5'], n: '{1}5', fx: 'Falls into the root: the 9–8. A bare 5th.' },
    { v: '{2}', mv: 'down 1', to: ['1@0', 'b2', '5'], n: '{1}sus♭2', fx: 'Phrygian. Dark and tight.' },
    { v: '{5}', mv: 'up 2', to: ['1@0', '2', '6'], n: '{1}6sus2', fx: 'Pentatonic and open. Folk and game music.' },
    { v: '{5}', mv: 'up 1', to: ['1@0', '2', 'b6'], n: 'Tritone over root', fx: '{2} and {b6} form a tritone. Unstable, cinematic.' },
    { v: '{5}', mv: 'down 1', to: ['1@0', '2', 'b5'], n: '{1}sus2♭5', fx: 'Whole-tone colour. Dreamlike.' },
    { v: '{5}', mv: 'down 2', to: ['1@0', '2', '4'], n: '{2}m7/{1}', fx: 'A soft, rootless lean.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '2', '5'], n: '{5}/{7}', fx: 'A full major triad appears.', star: true },
    { v: '{1}', mv: 'down 2', to: ['b7@-1', '2', '5'], n: '{5}m/{b7}', fx: 'The bass drifts down into minor colour.' },
    { v: '{1}', mv: 'up 1', to: ['b2@0', '2', '5'], n: 'Cluster', fx: '{b2} against {2}: a semitone rub.' },
    { v: '{1}', mv: 'up 2', to: ['2@0', '2', '5'], n: 'Bare 4th', fx: 'Only {2} and {5}. The chord dissolves.' }
  ],

  quiz: [
    { q: "You need a pad that is neither happy nor sad, so the vocal can decide. Which one?", o: ["{1}m", "{1}sus2", "{1}7"], a: 1, w: "With no 3rd in the chord, the singer’s {3} or {b3} sets the mood." },
    { q: "You have {1}sus2 and want it to turn dark. What do you do?", o: ["Raise {2} to {b3}", "Raise {2} to {3}", "Lower {5} to {4}"], a: 0, w: "{2} to {b3} is one semitone, and it lands on the minor 3rd." },
    { q: "Your bass player moves to {5} under your {1}sus2. What do people hear?", o: ["{5}sus4", "{5}7", "Still {1}sus2"], a: 0, w: "Same three notes. The lowest one decides which chord it is." }
  ],

  tryit: { loop: ['vim7', 'ivsus2', null, 'maj'], options: [
    { k: 'sus2', l: '{1}sus2', fx: 'Bar 3 floats. Bar 4 lands, but softly.' },
    { k: 'sus4', l: '{1}sus4', fx: 'Yesterday’s chord. A firmer lean into bar 4.' },
    { k: 'maj', l: '{1}', fx: 'Home arrives early, so bar 4 just repeats it.' }
  ] },

  rel: {
    sus4: 'Yesterday. Same shape, {4} instead of {2}', maj: '{2} rises a whole tone to {3}',
    min: '{2} rises a semitone to {b3}', add9: 'Keep {2}, add {3}', madd9: 'Keep {2}, add {b3}',
    vsus4: 'Same notes, {5} in the bass', power: 'Also leaves out the 3rd', lyd: 'A major triad a step above {1}',
    v6: 'Bass drops a semitone to {7}', b6sus2: 'All-sus loops for trap pads'
  },
  vault: {
    'Non-Chord Tone Taxonomy': 'A suspension that resolves up is a retardation.',
    'Fourth-Species Counterpoint and Suspensions': 'The 9–8 is a classic suspension.',
    'Bass as Harmonic Coordinate System': 'The bass decides sus2 versus {5}sus4.',
    'Low-Interval Limit': 'Why close 2nds turn to mud down low.',
    'Harmonic Saturation: Even vs Odd': '5ths and 4ths survive distortion.',
    'Logarithmic Nature of Pitch Perception': 'Hearing filters are relatively wider in the lows.'
  },
  nodes: {
    sus4: 'sus4', maj: 'Major', min: 'Minor', add9: 'add9', madd9: 'm(add9)', vsus4: 'V sus4',
    power: 'Power chord', lyd: 'II over I', v6: 'V over 7', b6sus2: 'sus2 loops'
  }
});
