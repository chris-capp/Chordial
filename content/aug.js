/* Day 13: augmented. */
(window.DECKS = window.DECKS || []).push({
  id: 'aug', day: 13,
  teaser: 'Push one note of a major chord up a key. Suddenly the floor tilts.',
  name: '{1}+', full: 'Augmented', formula: '1 3 #5',
  hero: { n: '{1}+', d: ['1@-1', '#5@-1', '3', '#5'] },
  chords: {
    aug: { n: '{1}+', d: ['1@-1', '#5@-1', '3', '#5'] },
    maj: { n: '{1}', d: ['1@-1', '5@-1', '3', '5'] },
    augc: { n: '{1}+', d: ['1@0', '3', '#5'] },
    I: { n: '{1}', d: ['1@0', '3', '5'] },
    I6: { n: '{1}6', d: ['1@0', '3', '6'] },
    I7: { n: '{1}7', d: ['1@0', '3', 'b7'] },
    IV: { n: '{4}/{1}', d: ['1@0', '4', '6'] },
    IVr: { n: '{4}', d: ['4@-1', '1@0', '4', '6'] },
    Vaug: { n: '{5}+', d: ['5@-1', '7@-1', '#2@0'] },
    V: { n: '{5}', d: ['5@-1', '7@-1', '2@0'] },
    Ib: { n: '{1}', d: ['1@-1', '1@0', '3'] },
    im: { n: '{1}m', d: ['1@0', 'b3', '5'] },
    imaug: { n: '{1}m♯5', d: ['1@0', 'b3', '#5'] },
    im6: { n: '{1}m6', d: ['1@0', 'b3', '6'] },
    vi: { n: '{6}m', d: ['6@-1', '1@0', '3'] },
    ii: { n: '{2}m', d: ['2@-1', '2@0', '4', '6'] },
    augmaj7: { n: '{1}maj7♯5', d: ['1@-1', '3@0', '#5', '7'] },
    bVI: { n: '{b6}', d: ['b6@-1', '1@0', 'b3'] }
  },
  topics: [
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', screens: [{ k: 'hero' }] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'Major, then tilted', p: 'Hear plain major, then the same chord with its {5} pushed up one key.',
          ex: [{ l: '{1}, then {1}+', seq: ['maj', 'aug'], note: 'One key, and the chord loses its balance.' }, { l: '{1}+ alone', seq: ['aug'] }] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I', 'I6', 'Vaug', 'augmaj7'] }] }
    ] },

    { id: 'anatomy', t: 'Anatomy', bridge: 'You’ve heard it. Now build it.', layers: [
      { tier: 'surface', screens: [
        { k: 'build', h: 'Build it in two moves', steps: [
          { p: 'Play {1}^: {1}, {3}, {5}.', to: ['1@0', '3', '5'] },
          { p: 'Push {5} up one key to {#5}.', from: ['1@0', '3', '5'], to: ['1@0', '3', '#5'] }],
          p: 'That’s {1}+, “augmented”. The fifth got bigger.' },
        { k: 'list', h: 'Three notes, three jobs', items: [
          ['{1}', 'The root, though you can barely tell.'],
          ['{3}', 'Keeps a hint of major.'],
          ['{#5}', 'The tilt. It wants to keep rising.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Big thirds only', p: '{1} to {3}: four semitones. {3} to {#5}: four. {#5} up to the next {1}: four again. Like diminished, every gap is equal, just bigger.' },
        { k: 'listen', h: 'Augmented vs major', ex: [
          { l: 'Augmented', seq: ['augc'], note: 'Dreamy and floating.' },
          { l: 'Major', seq: ['I'], note: 'Stable.' }] },
        { k: 'practice', why: 'Augmented chords are the smoothest way to move one note while the rest stays put.',
          apply: 'Between {1}^ and {4}^, slip in {1}+. The top note rises {5}, {#5}, {6}.',
          watch: 'It almost never works as a destination. Use it to get somewhere.' }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Only four exist', p: 'Equal gaps mean {1}+, {3}+ and {#5}+ are the same three notes. All twelve augmented chords reduce to four sets.' },
        { k: 'text', h: 'The whole-tone world', p: 'Stack augmented chords a whole tone apart and you get the whole-tone scale: the classic dream-sequence sound.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I', 'I6', 'augmaj7'] }] }
    ] },

    { id: 'motion', t: 'Motion', bridge: 'Where it goes, and what each move feels like.', layers: [
      { tier: 'surface', screens: [
        { k: 'move', h: 'The rising line', ex: [{ l: '{1}, {1}+, {1}6, {1}7', seq: ['I', 'augc', 'I6', 'I7'] }], t: [0.05, 0.6, 0.25, 0.55],
          what: 'One note climbs a key at a time: {5}, {#5}, {6}, {b7}. Everything else holds.',
          means: 'A line cliché. The chord barely changes, but the moving note tells a story.',
          feels: 'Something slowly opening. Hopeful, a little old-fashioned.' },
        { k: 'move', h: 'The push into {4}', ex: [{ l: '{1}, {1}+, {4}', seq: ['I', 'augc', 'IV'] }], t: [0.05, 0.6, 0.15],
          what: '{#5} rises to {6}. {1} stays. {3} rises to {4}.',
          means: '{1}+ is a ramp: its odd note is already halfway to the next chord.',
          feels: 'A lean forward, then landing.' },
        { k: 'move', h: 'The dominant push', ex: [{ l: '{5}, {5}+, {1}', seq: ['V', 'Vaug', 'Ib'] }], t: [0.55, 0.75, 0.05],
          what: '{2} rises to {#2}, then on to {3}.',
          means: 'An augmented {5} chord adds a second leading tone on the way home.',
          feels: 'An extra push before arriving. A bit theatrical.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'listen', h: 'The minor version', p: 'Same idea in minor: one note climbs over a minor chord.', ex: [{ l: '{1}m, {1}m♯5, {1}m6, {1}m♯5', seq: ['im', 'imaug', 'im6', 'imaug'] }] },
        { k: 'practice', why: 'Line clichés make one chord last four bars without getting boring.',
          apply: 'Hold {1}^ for 4 bars and let a single synth line climb {5}, {#5}, {6}, {b7}.',
          watch: 'Keep the moving note clearly on top so the ear can follow it.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I6', 'I7', 'IV', 'Vaug', 'imaug'] }] }
    ] },

    { id: 'mechanics', t: 'Mechanics', bridge: 'Zoom in: each note and every move it can make.', layers: [
      { tier: 'surface', screens: [
        { k: 'voice', voice: '{#5}', h: '{#5} wants up', p: 'It rises one key to {6}. Lower it back to {5} and the tilt vanishes.' },
        { k: 'voice', voice: '{3}', h: '{3} can rise', p: 'Up one key to {4}, toward {4}^.' },
        { k: 'voice', voice: '{1}', h: '{1} can hold', p: 'It stays put while the rest moves around it.' }
      ] },
      { tier: 'deep', screens: [
        { k: 'principle', h: 'No root you can hear', p: 'Because all gaps are equal, any of the three notes could be the root. Your ear can’t decide, which is why it floats.',
          ex: [{ l: '{1}+', seq: ['augc'] }] },
        { k: 'principle', h: 'Add {7} for a lush version', p: '{1}maj7♯5 is softer and dreamier. Common in neo-soul and film.',
          ex: [{ l: '{1}maj7♯5', seq: ['augmaj7'] }] }
      ] },
      { tier: 'abyss', screens: [
        { k: 'text', h: 'Hiding in minor', p: 'In a minor key with a raised 7th, the chord on {b3} is naturally augmented. It appears in classical minor-key music for that reason.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['augmaj7', 'bVI', 'I'] }] }
    ] },

    { id: 'feeling', t: 'Feeling', bridge: 'What does it feel like?', layers: [
      { tier: 'surface', screens: [{ k: 'quote', p: 'The moment a dream starts, when the room goes wavy.', words: 'Dreamy, uneasy, floating, expectant' }] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'Wonder or worry', p: 'Slow and soft, it sounds like wonder. Loud and held, it sounds like something is wrong.' },
        { k: 'mood', h: 'On the mood map', tense: 0.7, bright: 0.55 }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I', 'augmaj7'] }] }
    ] },

    { id: 'why', t: 'Why', bridge: 'Why it sounds that way.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Why it floats', items: [
          ['No perfect fifth', 'The strongest anchor in a chord is gone.'],
          ['Equal gaps', 'No note stands out as the root.'],
          ['Leading tone', '{#5} leans hard into {6}.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The missing fifth', p: 'Almost every stable chord has a perfect fifth. Remove it and the ground disappears.' }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I', 'I6'] }] }
    ] },

    { id: 'world', t: 'In the world', bridge: 'Where real music uses it.', layers: [
      { tier: 'surface', screens: [
        { k: 'list', h: 'Where you’ll hear it', items: [
          ['Pop and rock ballads', 'The rising line {1}, {1}+, {1}6.'],
          ['Old film and TV', 'Dream sequences and flashbacks.'],
          ['Spy themes', 'The minor version, creeping upward.'],
          ['Jazz', '{5}+ before {1}.'],
          ['Neo-soul', 'maj7♯5 colour chords.']] }
      ] },
      { tier: 'deep', screens: [
        { k: 'text', h: 'The James Bond theme', p: 'The famous creeping figure is a minor line cliché: one note moving {5}, {#5}, {6}, {#5} over a minor chord. You heard it in Motion.',
          link: { l: 'Open in Spotify', u: 'https://open.spotify.com/search/James%20Bond%20Theme' } }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['imaug', 'im6'] }] }
    ] },

    { id: 'production', t: 'In production', bridge: 'How to voice and mix it in your tracks.', layers: [
      { tier: 'surface', screens: [
        { k: 'listen', h: 'Voicings', ex: [{ l: 'Close', seq: ['augc'] }, { l: 'Spread', seq: ['aug'] }, { l: 'maj7♯5', seq: ['augmaj7'] }] }
      ] },
      { tier: 'deep', screens: [
        { k: 'list', h: 'In the mix', items: [
          ['Timing', 'Two beats or less, unless you want a dream state.'],
          ['Pads', 'An augmented pad with slow filter sweep: instant flashback.'],
          ['Bass', 'Keep {1} in the bass so the listener isn’t lost.'],
          ['Melody', 'Let the moving note be the hook.']] }
      ] },
      { tier: 'map', screens: [{ k: 'map', ids: ['augmaj7', 'I6'] }] }
    ] },

    { id: 'use', t: 'Use it', bridge: 'Your turn: fill a loop, then a quick check.', layers: [
      { tier: 'surface', screens: [{ k: 'tryit', h: 'Fill bar 2', p: 'A rising line with one step missing.' }] },
      { tier: 'deep', screens: [{ k: 'quiz', h: 'Could you use it?', p: 'Get two of three to unlock tomorrow early.' }] },
      { tier: 'map', screens: [{ k: 'map', ids: ['I', 'I6', 'I7', 'Vaug', 'imaug'] }] }
    ] },

    { id: 'feed', t: 'Ideas', feed: true, bridge: 'Ideas to take into FL Studio.', layers: [
      { tier: 'feed', screens: [
        { k: 'prog', h: 'Rising line', seq: ['I', 'augc', 'I6', 'I7'], groove: 'slowjazz', p: 'One note climbs.' },
        { k: 'prog', h: 'Spy creep', seq: ['im', 'imaug', 'im6', 'imaug'], groove: 'cinematic', p: 'The minor line cliché.' },
        { k: 'prog', h: 'Push to IV', seq: ['I', 'augc', 'IVr', 'IVr'], groove: 'lofi', p: 'A ramp into {4}^.' },
        { k: 'prog', h: 'Dominant push', seq: ['ii', 'V', 'Vaug', 'Ib'], groove: 'jazz', p: 'An extra lean before home.' },
        { k: 'song', h: 'The James Bond theme', p: 'The minor line cliché.', u: 'https://open.spotify.com/search/James%20Bond%20Theme' },
        { k: 'prompt', h: 'Write with it', p: 'Hold {1}^ for four bars. Make a single note climb {5}, {#5}, {6}, {b7} on top.' },
        { k: 'prompt', h: 'Write with it', p: 'Make a 4-second “dream transition” using {1}+ and a filter sweep.' }
      ] }
    ] }
  ],
  atlasFrom: ['1@0', '3', '#5'],
  atlas: [
    { v: '{#5}', mv: 'down 1', to: ['1@0', '3', '5'], n: '{1}', fx: 'Plain major. Balance returns.', star: true },
    { v: '{#5}', mv: 'up 1', to: ['1@0', '3', '6'], n: '{6}m/{1}', fx: 'Calm minor colour. The line continues.', star: true },
    { v: '{3}', mv: 'up 1', to: ['1@0', '4', '#5'], n: '{4}m/{1}', fx: 'Minor {4} over {1}. Moody.' },
    { v: '{3}', mv: 'down 1', to: ['1@0', 'b3', '#5'], n: '{b6}/{1}', fx: 'Borrowed {b6} over {1}. Epic. Day 14.', star: true },
    { v: '{1}', mv: 'up 1', to: ['#1@0', '3', '#5'], n: '{#1}m', fx: 'A distant minor chord.' },
    { v: '{1}', mv: 'down 1', to: ['7@-1', '3', '#5'], n: '{3}/{7}', fx: '{3}^ pointing to {6}m.', star: true }
  ],
  quiz: [
    { q: "You go from {1}^ to {4}^ and want more lift. What do you put between them?", o: ["{1}+", "{1}m", "{1}sus2"], a: 0, w: "{5} climbs to {#5} and then to {6}, which is in {4}^." },
    { q: "You have {1}+. Which note do you move to land on {6}m?", o: ["{1} down to {7}", "{3} up to {4}", "{#5} up to {6}"], a: 2, w: "{1} and {3} stay. One semitone does it." },
    { q: "Your {5}7 leads to {1}^. How do you make it reach harder?", o: ["Lower {4} to {3}", "Raise {2} to {#2}", "Take out {7}"], a: 1, w: "{#2} is one semitone below {3}, so a third voice now pushes home." }
  ],
  tryit: { loop: ['I', null, 'I6', 'I7'], options: [
    { k: 'augc', l: '{1}+', fx: 'The line climbs smoothly: {5}, {#5}, {6}, {b7}.' },
    { k: 'I', l: '{1}', fx: 'The line stalls for a bar.' },
    { k: 'IV', l: '{4}/{1}', fx: 'Jumps ahead too early.' }
  ] },
  rel: {
    I: '{#5} back to {5}', I6: 'Next step of the line', I7: 'Line continues', IV: 'Where it pushes', Vaug: 'Augmented on {5}', augmaj7: 'Adds {7}',
    imaug: 'Minor version', im6: 'Minor line', bVI: 'Shares two notes', IVr: 'Where it leads'
  },
  vault: {},
  nodes: { I: 'Major', I6: '6th', I7: 'Dominant 7', IV: 'IV', Vaug: 'V+', augmaj7: 'maj7♯5', imaug: 'm♯5', im6: 'm6', bVI: '♭VI', IVr: 'IV' }
});
