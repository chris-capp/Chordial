/* Deck content: the suspended 4th.
   Notes are written as degrees in braces ({1}, {4}, {b7}...) and are spelled
   in whatever key the app is currently in. Chords are degree lists; the first
   degree is the bass. "deg@n" pins a note to an octave relative to the key's root octave. */
window.DECK = {
  id: 'sus4', day: 2,
  name: '{1}sus4', full: 'Suspended fourth', formula: '1 – 4 – 5',
  palette: { accent: '#e0954f', glow: 'rgba(224,149,79,.55)' },
  hero: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },

  chords: {
    sus4: { n: '{1}sus4', d: ['1@-1', '1', '4', '5'] },
    maj: { n: '{1}', d: ['1@-1', '1', '3', '5'] },
    min: { n: '{1}m', d: ['1@-1', '1', 'b3', '5'] },
    sus2: { n: '{1}sus2', d: ['1@-1', '1', '2', '5'] },
    sus4close: { n: '{1}sus4 close', d: ['1@0', '4', '5'] },
    sus4spread: { n: '{1}sus4 spread', d: ['1@-1', '5@-1', '4'] },
    quartal: { n: 'Quartal {5}–{1}–{4}', d: ['5@-1', '1', '4'] },
    power: { n: '{1}5 (power)', d: ['1@-1', '5@-1', '1'] },
    v7: { n: '{5}7', d: ['5@-2', '7@-1', '2', '4'] },
    v7shell: { n: '{5}7 shell / {7}', d: ['7@-1', '4', '5'] },
    v7sus: { n: '{5}7sus4 ({4}/{5})', d: ['5@-2', '4@-1', '6@-1', '1'] },
    cad64: { n: '{1}/{5} (cadential 6/4)', d: ['5@-2', '1', '3', '5'] },
    iv64: { n: '{4}/{1}', d: ['1@-1', '1', '4', '6'] },
    ivm64: { n: '{4}m/{1}', d: ['1@-1', '1', '4', 'b6'] },
    lyd: { n: '{1}sus♯4', d: ['1@-1', '1', '#4', '5'] },
    add9: { n: '{1}add9 (close)', d: ['1@-1', '1', '2', '3', '5'] },
    add9spread: { n: '{1}add9 (spread)', d: ['1@-1', '5@-1', '3', '2@1'] },
    maj7close: { n: '{1}maj7 (close)', d: ['1@-1', '5', '7', '1@1', '3@1'] },
    maj7spread: { n: '{1}maj7 (drop-2)', d: ['1@-1', '5@-1', '3', '7'] },
    madd9: { n: '{1}m(add9)', d: ['1@-1', '1', '2', 'b3', '5'] },
    bVII: { n: '{b7}', d: ['b7@-2', 'b7@-1', '2', '4'] },
    bVI: { n: '{b6}', d: ['b6@-2', 'b6@-1', '1', 'b3'] },
    bVIIoverI: { n: '{b7}/{1}', d: ['1@-1', 'b7@-1', '2', '4'] },
    vim7: { n: '{6}m7', d: ['6@-2', '1', '3', '5'] },
    ivsus2: { n: '{4}sus2', d: ['4@-1', '4', '5', '1@1'] },
    iim7: { n: '{2}m7', d: ['2@-1', '4', '6', '1@1'] },
    imaj9: { n: '{1}maj9', d: ['1@-1', '3', '5', '7', '2@1'] },
    vsus4: { n: '{5}sus4', d: ['5@-2', '5@-1', '1', '2'] },
    vmaj: { n: '{5}', d: ['5@-1', '5', '7', '2@1'] },
    bVImaj7: { n: '{b6}maj7', d: ['b6@-1', '1', 'b3', '5'] }
  },

  topics: [
    /* ───────────────────────── 1 HEAR IT ───────────────────────── */
    { id: 'hear', t: 'Hear it', layers: [
      { tier: 'surface', widget: 'hero' },
      { tier: 'deep', h: 'Hear the difference',
        lede: 'The sus4 is a question. Its answer is whichever 3rd comes next.',
        body: ['Play each pair. Listen to <b>one voice</b> only: the {4}. In the first pair it sinks a semitone to {3} and the chord “exhales” into major. In the second it sinks a whole tone to {b3} and the same breath lands in shadow.'],
        ex: [
          { l: 'sus4 → major', seq: ['sus4', 'maj'] },
          { l: 'sus4 → minor', seq: ['sus4', 'min'] },
          { l: 'major → sus4 → major', seq: ['maj', 'sus4', 'maj'] }
        ],
        watch: 'Your ear names the sus4 by what it is <i>missing</i>. If you can hear the gap where the 3rd should be, you have already learned it.' },
      { tier: 'map', map: ['maj', 'min', 'sus2', 'v:Fourth-Species Counterpoint and Suspensions'] }
    ] },

    /* ───────────────────────── 2 ANATOMY ───────────────────────── */
    { id: 'anatomy', t: 'Anatomy', layers: [
      { tier: 'surface', h: 'How it is made',
        lede: 'A triad whose 3rd has been replaced by the 4th: the chord’s identity removed, its skeleton left standing.',
        rows: [
          ['Bass (1)', '{1}', 'The floor. Every interval is measured up from here.'],
          ['Guide tone (3)', '— missing —', 'The only note that says major or minor. Its absence is the whole effect.'],
          ['Replacement (4)', '{4}', 'Sits one semitone above {3}. It leans downward.'],
          ['Body (5)', '{5}', 'The frame. Stable, consonant with the bass.'],
          ['Colour (9+)', 'none yet', 'Add {2} or {b7} later to get sus2-sus4 or {1}7sus4.']
        ],
        body: ['Formula <b>1 – 4 – 5</b>. Inside it: a perfect 4th ({1}→{4}, 5 semitones) plus a major 2nd ({4}→{5}, 2 semitones). The outer frame is a perfect 5th (7 semitones).'] },
      { tier: 'deep', h: 'Why removing one note changes everything',
        lede: 'Quality lives in the 3rd. Take it away and the chord is literally suspended between major and minor.',
        body: ['A major triad stacks M3 + m3; a minor triad stacks m3 + M3. Both contain the same perfect 5th; the only thing that differs is <b>where the 3rd sits</b>. The sus4 keeps the 5th and swaps the 3rd for a note that cannot be heard as either.'],
        why: 'This is the first chord where <i>absence</i> is the expressive device. Every later “omit” trick (shells, rootless voicings, power chords) uses the same lever.',
        apply: 'Put a sus4 where you want the listener to <b>wait</b>: last bar of a pre-chorus, under a held vocal before the drop, on the downbeat of a chorus that resolves on beat 3.',
        watch: 'The melody decides the quality later. A topline that sings {3} collapses the suspension into plain major; singing {b3} makes it minor.' },
      { tier: 'deep', h: 'Voice separation: same notes, three feelings',
        lede: 'Spacing is a second harmony. The notes stay, the emotion moves.',
        ex: [
          { l: 'Close: {1}–{4}–{5}', seq: ['sus4close'], note: 'The {4}–{5} major 2nd sits inside one critical band and rubs: a tight, chime-like shimmer.' },
          { l: 'Spread: {1}–{5}–{4}', seq: ['sus4spread'], note: 'Separate {4} and {5} by a 7th and the rub disappears: open, hollow, horizon-like.' },
          { l: 'Quartal: {5}–{1}–{4}', seq: ['quartal'], note: 'Stacked 4ths. The same three pitch classes now sound like a different family: modern, modal, unrooted.' }
        ],
        watch: 'Below about {1}3 the close voicing turns to mud. That is the Low-Interval Limit from your Vault.' },
      { tier: 'abyss', h: 'Two candidate roots',
        lede: 'The sus4 carries an argument inside it about where home is.',
        body: [
          'Paul Hindemith (<i>The Craft of Musical Composition</i>, 1937) assigned every interval a “root”. For a perfect 5th the root is the <b>lower</b> note; for a perfect 4th it is the <b>upper</b> note (a 4th is an inverted 5th).',
          'So inside {1}sus4: the 5th {1}–{5} votes for <b>{1}</b>. The 4th {1}–{4} votes for <b>{4}</b>. Two strong intervals, two different roots. Your ear holds both hypotheses at once, and that unresolved vote is felt as “suspension”.',
          'The overtone view agrees. {1}’s harmonic series contains {1}, {5}, {3}, {b7}, {2}… but never {4} in its low partials. Meanwhile {1} <i>is</i> the 3rd partial of {4}. Acoustically, {4} half-claims the bass.',
          'This is why the sus4 resolves so convincingly: dropping {4} to {3} removes the rival root and puts back a partial that {1} itself generates (the 5th harmonic).'
        ],
        why: 'Root ambiguity is a resource. Quartal harmony, slash chords like {4}/{5}, and the cadential 6/4 all run on this same mechanism (see Mechanics).' },
      { tier: 'map', map: ['maj', 'min', 'sus2', 'quartal', 'power', 'v:Bass as Harmonic Coordinate System', 'v:Low-Interval Limit'] }
    ] },

    /* ───────────────────────── 3 MOTION ───────────────────────── */
    { id: 'motion', t: 'Motion', layers: [
      { tier: 'surface', h: 'Comes from, leads to',
        lede: 'Classically, the {4} is prepared, held, then released downward.',
        rows: [
          ['Comes from', '{4}/{1} or {4}', 'The {4} is already sounding, so it can be held over.'],
          ['Comes from', '{5}', 'Shares only {5}. The {4} enters unprepared: the modern, more abrupt way.'],
          ['Leads to', '{1}', '4 → 3, the classic sigh.'],
          ['Leads to', '{1}m', '4 → ♭3, the darker sigh.'],
          ['Leads to', 'itself', 'Unresolved: the modern “sus as a colour”.']
        ],
        ex: [{ l: '{4}/{1} → {1}sus4 → {1}', seq: ['iv64', 'sus4', 'maj'] }] },
      { tier: 'deep', h: 'The 4–3 suspension',
        lede: 'Preparation → suspension → resolution. Three beats of physics wearing a 500-year-old costume.',
        body: [
          '<b>Preparation:</b> {4} is consonant in the previous chord (e.g. the root of {4}/{1}).',
          '<b>Suspension:</b> the harmony moves underneath while {4} is <i>held</i>. Now it clashes with the expected {3}.',
          '<b>Resolution:</b> {4} steps down one semitone to {3}. Stepwise, downward, onto a consonance.'
        ],
        why: 'Fourth-species counterpoint in your Vault is exactly this rule. The sus4 chord is that rule frozen into a single vertical sound.',
        apply: 'Modern production often keeps the sound and skips the resolution. Leave a sus4 hanging at the end of a loop and the next loop’s downbeat becomes the resolution.',
        watch: 'Resolving upward ({4} → {5}) is legal but sounds like the question was ignored rather than answered.' },
      { tier: 'abyss', h: 'The dominant sus',
        lede: '{5}7sus4 delays the dominant itself: a suspension stacked on a tension.',
        body: [
          '{5}7sus4 = {5}–{1}–{2}–{4}. Notice it contains <b>{1}</b>, the very note the dominant is supposed to resolve to. It is a dominant that already half-arrived home.',
          'Voice it as {4}/{5} (a {4} major triad over a {5} bass) and you get the gospel/R&B “sus dominant”. In fusion it becomes a destination of its own (Herbie Hancock, “Maiden Voyage”, 1965, is built almost entirely on 7sus4 chords).',
          'Lineage: Bach chorale suspension → gospel V7sus4–V7–I → modal jazz sus as colour → neo-soul {4}/{5} pads.'
        ],
        ex: [{ l: '{2}m7 → {5}7sus4 → {5}7 → {1}maj9', seq: ['iim7', 'v7sus', 'v7', 'imaj9'] }] },
      { tier: 'map', map: ['maj', 'min', 'v7sus', 'iv64', 'v:Fourth-Species Counterpoint and Suspensions', 'v:Harmonic Fragility and Tonic Withholding'] }
    ] },

    /* ───────────────────────── 4 MECHANICS (new) ───────────────────────── */
    { id: 'mechanics', t: 'Mechanics', layers: [
      { tier: 'surface', h: 'The gravity map',
        lede: 'Every note has neighbours one and two semitones away. Semitone moves pull hardest; whole tones change colour; held notes are glue.',
        widget: 'gravity',
        body: ['Tap a voice to see where it can go. Strongest tendency is marked. Semitone = <b>pull</b>, whole tone = <b>shift</b>, common tone = <b>anchor</b>.'] },
      { tier: 'deep', h: 'Voice by voice',
        lede: 'Three voices, three different personalities.',
        rows: [
          ['{4} (the suspension)', '↓ semitone to {3}', 'Strongest pull. A <b>downward leading tone</b>: it sits a semitone above a chord tone, like {7} sits a semitone below {1}.'],
          ['', '↓ whole tone to {b3}', 'Lands in minor. Softer, sadder pull (a whole step has less gravity).'],
          ['', '↑ semitone to {#4}', 'Lydian float. Removes all downward pull; the chord stops wanting anything.'],
          ['{5} (the frame)', 'stays', 'Usually the anchor. Common tone in almost every destination.'],
          ['', '↑ semitone to {b6}', 'Neighbour motion into {4}m/{1}: the minor plagal, cinematic melancholy.'],
          ['', '↑ whole tone to {6}', 'Neighbour motion into {4}/{1}: the plagal “amen” colour.'],
          ['{1} (the bass)', '↓ semitone to {7}', 'Creates {5}7 in first inversion. The sus4 is one semitone away from the dominant of its own resolution.'],
          ['', '↓ whole tone to {b7}', 'Mixolydian/Dorian drift. Bass walks down; the chord becomes a {5}m7 shell.']
        ],
        why: 'Notice that {4} here is the <b>same pitch</b> that is the 7th of {5}7, and it wants the same thing: to fall to {3}. One tendency tone, two chords. That is why sus4 → {5}7 → {1} feels inevitable.' },
      { tier: 'deep', h: 'Destination atlas', widget: 'atlas',
        lede: 'All twelve one-voice moves (±1 and ±2 semitones), heard and seen. Tap any destination.' },
      { tier: 'deep', h: 'Same principle, elsewhere',
        lede: 'The sus4’s caveats are not quirks. Each one is a principle that runs other chords and voicings too.',
        principles: [
          { t: 'Root ambiguity of the 4th',
            b: 'Any exposed 4th above the bass creates a rival root. The <b>cadential 6/4</b> ({1}/{5}) is the most famous case: over the {5} bass, {1} is a 4th and {3} is a 6th. It is really a <b>{5} chord with a double suspension</b> (6–5 and 4–3). Stacked 4ths (quartal voicings) spread this ambiguity across every voice, and slash chords like {4}/{5} hand the bass to one root and the triad to another.',
            ex: [{ l: 'Cadential 6/4 → {5}7 → {1}', seq: ['cad64', 'v7', 'maj'] }, { l: 'Quartal stack', seq: ['quartal'] }, { l: '{4}/{5}', seq: ['v7sus'] }],
            v: 'Bass as Harmonic Coordinate System (2nd inversion = “Tonal Vertigo”)' },
          { t: 'The critical-band rub',
            b: 'Two notes a 2nd apart in close position sit inside one critical band of your cochlea, producing roughness: shimmer at best, grit at worst. The sus4’s {4}–{5}, the add9’s {1}–{2}–{3} cluster, the maj7’s {7}–{1} and the m(add9)’s {2}–{b3} semitone are all the same phenomenon. Spread them an octave apart and the roughness disappears, along with the tension.',
            ex: [{ l: 'add9 close', seq: ['add9'] }, { l: 'add9 spread', seq: ['add9spread'] }, { l: 'maj7 close', seq: ['maj7close'] }, { l: 'maj7 drop-2', seq: ['maj7spread'] }, { l: 'm(add9) rub', seq: ['madd9'] }],
            v: 'Low-Interval Limit; Frequency Accumulation and the Chord-Stacking Problem' },
          { t: 'No 3rd, no verdict',
            b: 'Remove the 3rd and the chord stops taking an emotional position. Power chords ({1}–{5}), open 5ths in film scores, and quartal pads all live here. The opposite strategy is the jazz <b>shell voicing</b>: drop the 5th and root, but <i>keep</i> {3} and {7}, because they are the identity. sus4 says “undecided”; a shell says “decided, minimum notes”.',
            ex: [{ l: 'Power chord', seq: ['power'] }, { l: '{5}7 shell', seq: ['v7shell'] }] },
          { t: 'Downward leading tones',
            b: 'Most people learn the leading tone as {7} rising to {1}. Its mirror is a note a semitone <i>above</i> a chord tone, falling: {4} → {3} (this chord, and the 7th of {5}7), and {b6} → {5} (the minor iv chord). Semitone tendencies exist in both directions; the sus4 is the purest showcase of the downward kind.',
            ex: [{ l: '{1}sus4 → {1}', seq: ['sus4', 'maj'] }, { l: '{4}m/{1} → {1}', seq: ['ivm64', 'maj'] }, { l: '{5}7 → {1}', seq: ['v7', 'maj'] }] },
          { t: 'Saturation and the missing 3rd',
            b: 'Distortion creates sum and difference tones. Equal-tempered 3rds are ~14 cents off pure, so their products land between the chord’s harmonics and sound grainy. 4ths and 5ths are only ~2 cents off pure, so their products stay close to the harmonic series. That is the physics behind why sus and power chords survive heavy saturation and 3rds do not.',
            ex: [{ l: 'sus4', seq: ['sus4'] }, { l: 'major', seq: ['maj'] }],
            v: 'Harmonic Saturation: Even vs Odd Order Harmonics' }
        ] },
      { tier: 'abyss', h: 'The math of the shape',
        lede: 'Set class 3-9 [0,2,7]: the sus4, the sus2 and the three-note quartal stack are the same object.',
        body: [
          'Reduce the chord to pitch classes and the smallest span: {1}, {4}, {5} → <b>[0, 2, 7]</b> (Forte number 3-9). {1}sus2 ({1}–{2}–{5}) is also [0,2,7]. So is {5}–{1}–{4} stacked in 4ths. One shape, three spellings, three moods: the difference is only which note your ear takes as the bass.',
          'Interval vector of [0,2,7]: <b>&lt;010020&gt;</b>. One major 2nd, two perfect 4ths/5ths, and <b>no</b> 3rds or 6ths at all. Compare the major/minor triad [0,3,7] = &lt;001110&gt;: one minor 3rd, one major 3rd, one 4th/5th. The sus4 is literally made of the intervals that the triad lacks.',
          'Symmetry: [0,2,7] is inversionally symmetric (invert it and you get the same set). Major and minor are each other’s inversions; the sus chord is its own. That is a formal reason it sounds “neutral”: there is no mirror version with the opposite emotion.',
          'Tuning: with just ratios, {1}:{4}:{5} = 6:8:9. Those are low integers but not adjacent members of one harmonic series (the major triad is the adjacent 4:5:6), so fusion into a single perceived tone is weaker.'
        ] },
      { tier: 'map', map: ['maj', 'min', 'lyd', 'iv64', 'ivm64', 'v7shell', 'cad64', 'v:Harmonic Saturation: Even vs Odd'] }
    ] },

    /* ───────────────────────── 5 FEELING ───────────────────────── */
    { id: 'feeling', t: 'Feeling', layers: [
      { tier: 'surface', h: 'Anticipation · openness · breath held',
        lede: '“A question asked in a cathedral, while the echo is still deciding the answer.”',
        ex: [{ l: 'Hear it', seq: ['sus4'] }] },
      { tier: 'deep', h: 'The inhale',
        lede: 'Major is a statement. Minor is a confession. The sus4 is the inhale before either.',
        body: ['Because it refuses an emotional verdict, the sus4 borrows its meaning from <b>scale</b> and <b>space</b>: voiced wide in brass it feels heroic; in a choir, sacred; in a pad with long reverb, vast; plucked short and high, playful. It feels spacious rather than happy or sad. Spaciousness is its native emotion.'],
        mood: { tense: 0.45, bright: 0.62 } },
      { tier: 'map', map: ['power', 'sus2', 'add9', 'maj', 'min'] }
    ] },

    /* ───────────────────────── 6 WHY ───────────────────────── */
    { id: 'why', t: 'Why', layers: [
      { tier: 'surface', h: 'Why it feels that way',
        rows: [
          ['No 3rd', 'No emotional label: your ear can’t file it as happy or sad.'],
          ['4th + 2nd', 'Mild, bright tension rather than dark dissonance.'],
          ['Learned pull', 'You have heard {4} fall to {3} thousands of times, so you expect it.']
        ] },
      { tier: 'deep', h: 'Expectation is half the chord',
        lede: 'Tension is partly acoustic and partly statistical learning.',
        body: ['Your auditory system tracks which events tend to follow which. Centuries of 4–3 resolutions (hymns, pop, film) have trained a strong prediction: <i>after sus4 comes the 3rd</i>. The “pull” you feel is the gap between that prediction and the present moment. Withhold the resolution and you are manipulating the prediction, not the physics.'],
        why: 'This is why an unresolved sus4 at a loop point creates forward motion: the resolution has been pushed into the future.' },
      { tier: 'abyss', h: 'Critical bands and the Plomp–Levelt curve',
        lede: 'Roughness peaks when two tones sit about a quarter of a critical band apart.',
        body: [
          'In C, close position puts F4 (≈349 Hz) and G4 (≈392 Hz) 43 Hz apart. The equivalent rectangular bandwidth of the ear around 370 Hz is roughly 65 Hz, so the pair overlaps inside one auditory filter. That produces gentle beating and roughness, which you hear as shimmer.',
          'Plomp & Levelt (1965) measured that perceived dissonance of two pure tones peaks near 25% of the critical bandwidth and fades beyond it. Move the {5} up an octave and the two partials are ~435 Hz apart: no shared filter, no roughness, much less tension.',
          'Because critical bands are wider in Hz (and much wider relative to pitch) in the low register, the same voicing played an octave or two down crosses into mud. Same mechanism as your Vault’s Low-Interval Limit.'
        ],
        v: 'Logarithmic Nature of Pitch Perception; Low-Interval Limit' },
      { tier: 'map', map: ['add9', 'maj7close', 'v:Low-Interval Limit', 'v:Logarithmic Nature of Pitch Perception'] }
    ] },

    /* ───────────────────────── 7 IN THE WORLD ───────────────────────── */
    { id: 'world', t: 'In the world', layers: [
      { tier: 'surface', h: 'Where it is used',
        rows: [
          ['Rock / folk guitar', 'sus4 hammer-ons and flicks inside a strummed major chord.'],
          ['Gospel / church', 'Hymn cadences and the {5}7sus4 → {5}7 delay.'],
          ['Film & game', 'Heroic brass, title screens, open-world “vista” moments.'],
          ['Jazz / fusion', '7sus4 as a destination, modal vamps.'],
          ['Lo-fi / ambient', 'Unresolved pads that never commit.'],
          ['Trap / R&B', 'Melodies over an 808 that let the topline pick major or minor.']
        ] },
      { tier: 'deep', h: 'Same chord, different homes',
        lede: 'With no 3rd, this exact chord belongs to five major keys. A major triad belongs to only three.',
        rows: [
          ['Key of {1}', 'I sus4', 'Home, waiting to settle.'],
          ['Key of {4}', 'V sus4', 'The dominant, delayed. Gospel’s favourite.'],
          ['Key of {b7}', 'II sus4', 'A pre-dominant with no minor colour: modal, floating.'],
          ['Key of {b3}', 'VI sus4', 'The relative-minor area without the sadness.'],
          ['Key of {b6}', 'III sus4', 'Mediant colour, unusual and bright.']
        ],
        why: 'Fewer constraints means more possible homes. That is why sus chords are the classic pivot for modulating: they don’t contradict either key.' },
      { tier: 'deep', h: 'History and origin',
        body: [
          '<b>Renaissance & Baroque:</b> the 4–3 suspension is a rule of counterpoint, codified as fourth species in Fux’s <i>Gradus ad Parnassum</i> (1725). The 4th is a dissonance against the bass that must be prepared and resolved.',
          '<b>Hymn & gospel:</b> the suspension becomes a cadence signature; the {5}7sus4 delay grows into an idiom.',
          '<b>1960s:</b> two revolutions at once. Modal jazz treats the sus chord as a stable colour, and rock guitarists find that sus4 shapes ring beautifully on open strings and under distortion.',
          '<b>Now:</b> neo-soul, lo-fi, ambient and game music use it as a default “open” sound, often never resolved.'
        ] },
      { tier: 'deep', h: 'Artist spotlight: Herbie Hancock',
        body: ['“Maiden Voyage” (1965) is built almost entirely on 7sus4 chords that move by step, with none of them resolving in the classical sense. Hancock turned a suspension into a landscape: the harmony glides instead of pulling. Listen for how the lack of 3rds keeps the tune floating and lets the melody colour each chord.'],
        links: [{ l: 'Open in Spotify', u: 'https://open.spotify.com/search/Maiden%20Voyage%20Herbie%20Hancock' }] },
      { tier: 'deep', h: 'Pop-culture hook: the Mario cadence',
        lede: '♭VI → ♭VII → I: the triumphant ending you know from Super Mario Bros.’ course-clear fanfare.',
        body: ['It connects to today’s chord through the {4}: the ♭VII chord ({b7}–{2}–{4}) contains it, and it rises to {5} as the progression lands home. Below, a sus4 opens the phrase, then the borrowed ♭VI and ♭VII lift into the tonic. Borrowed chords get their own day later; this is a preview.'],
        ex: [{ l: '{1}sus4 → {1} → {b6} → {b7} → {1}', seq: ['sus4', 'maj', 'bVI', 'bVII', 'maj'] }] },
      { tier: 'map', map: ['v7sus', 'bVII', 'bVI', 'quartal'] }
    ] },

    /* ───────────────────────── 8 IN PRODUCTION ───────────────────────── */
    { id: 'production', t: 'In production', layers: [
      { tier: 'surface', h: 'Voicings',
        ex: [
          { l: 'Close triad', seq: ['sus4close'] }, { l: 'Spread pad', seq: ['sus4spread'] },
          { l: 'Quartal', seq: ['quartal'] }, { l: '7sus4 as {4}/{5}', seq: ['v7sus'] }
        ],
        body: ['Guitar: the classic open shapes are Dsus4 (x-x-0-2-3-3), Asus4 (x-0-2-2-3-0) and Esus4 (0-2-2-2-0-0). They ring because open strings supply the {5} and {1}.'] },
      { tier: 'deep', h: 'In the mix',
        rows: [
          ['Register', 'Keep the {4}–{5} pair above ~{1}3. Below that, use only {1} and {5}.'],
          ['808 / bass', 'No 3rd in the chord, so the 808 can slide freely without clashing with a 3rd in the keys.'],
          ['Saturation', 'Sus voicings take distortion cleanly (see Mechanics → Saturation).'],
          ['Stereo', 'Spread voicings widen naturally; pan {4} and {5} apart in a pad for a wide shimmer that collapses safely to mono.']
        ],
        v: 'Harmonic Saturation: Even vs Odd; Low-Interval Limit; Haas Effect Stereo Widening' },
      { tier: 'deep', h: 'Sound design pairing',
        rows: [
          ['Vast / heroic', 'Wide detuned pad or brass, hall reverb with 40–80 ms pre-delay so the attack stays defined.'],
          ['Sacred', 'Choir or organ-like sine stack, long plate.'],
          ['Playful / game', 'Dry pluck or square wave, short and high, almost no reverb.'],
          ['Lo-fi', 'Rhodes with tape wobble and low-passed top end.']
        ] },
      { tier: 'deep', h: 'Caveats and situationalism',
        rows: [
          ['Topline clash', 'A vocal on {3} kills the sus. A vocal on {4} doubles it (fine), on {2} adds colour.'],
          ['Overuse', 'Unresolved sus everywhere = no tension anywhere. Resolve at least once so the ear remembers the rule.'],
          ['Tempo', 'At fast tempos the suspension passes too quickly to register; give it at least two beats.'],
          ['Minor keys', 'Resolving to {b3} works, but the {4}→{b3} whole step pulls less than {4}→{3}.']
        ] },
      { tier: 'map', map: ['quartal', 'v7sus', 'power', 'v:Harmonic Saturation: Even vs Odd', 'v:Haas Effect Stereo Widening and Its Mono Phase Trap'] }
    ] },

    /* ───────────────────────── 9 USE IT ───────────────────────── */
    { id: 'use', t: 'Use it', layers: [
      { tier: 'surface', h: 'Try it', widget: 'tryit',
        lede: 'Here is a lo-fi loop with a hole in bar 3. Choose what fills it and listen to what changes in the whole phrase.' },
      { tier: 'deep', h: 'Mastery check', widget: 'quiz',
        lede: 'Forgiving: two of three unlocks a bonus chord. It is about hearing the sus4’s use, not trivia.' },
      { tier: 'map', map: ['maj', 'min', 'sus2', 'v7sus', 'quartal', 'power', 'iv64', 'v:Fourth-Species Counterpoint and Suspensions'] }
    ] },

    /* ───────────────────────── 10 INSPIRATION ───────────────────────── */
    { id: 'feed', t: 'Inspiration', feed: true, layers: [
      { tier: 'feed', kind: 'prog', h: 'Lo-fi turn', seq: ['ivsus2', 'sus4', 'maj', 'vim7'], groove: 'lofi', note: 'The sus4 is the hinge between two open chords; resolve it only on the third chord.' },
      { tier: 'feed', kind: 'prog', h: 'Gospel delay', seq: ['iim7', 'v7sus', 'v7', 'imaj9'], groove: 'rnb', note: 'The sus dominant pushes the arrival back by a whole bar.' },
      { tier: 'feed', kind: 'prog', h: 'Trap, uncommitted', seq: ['sus4', 'min', 'bVImaj7', 'vsus4'], groove: 'trap', note: 'The 808 and topline decide the mood; the keys never do.' },
      { tier: 'feed', kind: 'prog', h: 'Modal hover', seq: ['sus4', 'bVIIoverI', 'sus4', 'sus2'], groove: 'fusion', note: 'Pedal on {1}. Mixolydian colour without ever stating a 3rd.' },
      { tier: 'feed', kind: 'prog', h: 'Victory lap', seq: ['sus4', 'maj', 'bVI', 'bVII', 'maj'], groove: 'game', note: 'Suspension, then the borrowed ♭VI–♭VII lift.' },
      { tier: 'feed', kind: 'prog', h: 'Minor plagal sigh', seq: ['sus4', 'maj', 'ivm64', 'maj'], groove: 'cinematic', note: 'Two downward tendencies in a row: {4}→{3}, then {b6}→{5}.' },
      { tier: 'feed', kind: 'song', h: 'The Who: “Pinball Wizard”', note: 'Acoustic intro built on suspended chords strummed with rhythmic urgency. Listen for the sus colour inside each chord.', u: 'https://open.spotify.com/search/Pinball%20Wizard%20The%20Who' },
      { tier: 'feed', kind: 'song', h: 'Herbie Hancock: “Maiden Voyage”', note: '7sus4 chords as a destination, never resolved.', u: 'https://open.spotify.com/search/Maiden%20Voyage%20Herbie%20Hancock' },
      { tier: 'feed', kind: 'prompt', h: 'Write with it', note: 'Make an 8-bar loop where the only 3rd in the whole loop appears on bar 8. Everything before it is sus2, sus4 or power chords.' },
      { tier: 'feed', kind: 'prompt', h: 'Write with it', note: 'Put a sus4 on beat 1 of your chorus and resolve it on beat 3. Compare against starting the chorus on the plain major chord.' },
      { tier: 'feed', kind: 'clip', h: 'Clips', note: 'Hand-curated social clips will appear here in the full content pass. No placeholder links are invented.' }
    ] }
  ],

  // Destination atlas: all single-voice moves by ±1 / ±2 semitones from {1}–{4}–{5}
  atlas: [
    { v: '{4}', mv: '↓ 1', to: ['1@0', '3', '5'], n: '{1}', fx: 'Resolution. The classic 4–3 sigh into major.', star: true },
    { v: '{4}', mv: '↓ 2', to: ['1@0', 'b3', '5'], n: '{1}m', fx: 'Darker resolution: minor arrives.' },
    { v: '{4}', mv: '↑ 1', to: ['1@0', '#4', '5'], n: '{1}sus♯4', fx: 'Lydian float. Pull disappears; it now hangs upward.' },
    { v: '{4}', mv: '↑ 2', to: ['1@0', '5', '5@0'], n: '{1}5', fx: 'The 4th merges into the 5th: a bare power chord.' },
    { v: '{5}', mv: '↑ 1', to: ['1@0', '4', 'b6'], n: '{4}m/{1}', fx: 'Minor plagal over a pedal. Cinematic ache.', star: true },
    { v: '{5}', mv: '↑ 2', to: ['1@0', '4', '6'], n: '{4}/{1}', fx: 'Plagal “amen” over the pedal.' },
    { v: '{5}', mv: '↓ 1', to: ['1@0', '4', 'b5@0'], n: '{1}sus4(♭5)', fx: 'Locrian cluster. Unstable and eerie.' },
    { v: '{5}', mv: '↓ 2', to: ['1@0', '4', '4@0'], n: '{1}–{4} (bare 4th)', fx: 'Just the bare 4th: maximal root ambiguity.' },
    { v: '{1}', mv: '↓ 1', to: ['7@-1', '4', '5'], n: '{5}7 shell / {7}', fx: 'The dominant appears. Now {4}→{3} and {7}→{1} both pull home.', star: true },
    { v: '{1}', mv: '↓ 2', to: ['b7@-1', '4', '5'], n: '{5}m7 shell / {b7}', fx: 'Modal drift down the bass. Dorian/Mixolydian colour.' },
    { v: '{1}', mv: '↑ 1', to: ['b2@0', '4', '5'], n: '{b2}(add♯11) / {5}7♭5 shell', fx: 'Tritone {b2}–{5}: the door to tritone substitution.' },
    { v: '{1}', mv: '↑ 2', to: ['2@0', '4', '5'], n: '{5}7(no 3) / {2}', fx: 'Bass climbs to {2}: a dominant with no 3rd, still suspended.' }
  ],

  quiz: [
    { q: 'Which note has replaced the 3rd?', o: ['{2}', '{4}', '{6}'], a: 1 },
    { q: 'Listen to A and B. In which one does the sus4 delay the arrival of home?', audio: [['maj', 'maj', 'maj'], ['sus4', 'sus4', 'maj']], o: ['A', 'B'], a: 1 },
    { q: 'The {4} most naturally moves…', o: ['up a semitone to {#4}', 'down a semitone to {3}', 'up a whole tone to {5}'], a: 1 }
  ],

  tryit: { loop: ['ivsus2', 'vim7', null, 'maj'], options: [
    { k: 'sus4', l: '{1}sus4', fx: 'Bar 3 now asks a question; bar 4 answers it. The loop gains a breath.' },
    { k: 'maj', l: '{1}', fx: 'Arrives early. Bar 4 repeats the answer, so the loop sounds static.' },
    { k: 'v7sus', l: '{5}7sus4', fx: 'A stronger, gospel-style delay: the whole loop leans into bar 4.' }
  ] },

  rel: {
    maj: 'resolves to it: {4} falls a semitone to {3}', min: 'resolves to it: {4} falls a whole tone to {b3}',
    sus2: 'same set class [0,2,7]; {1}sus2 is {5}sus4 re-voiced', quartal: 'same three notes restacked in 4ths',
    power: 'also refuses the 3rd', v7sus: 'the dominant version: suspension stacked on tension',
    iv64: 'neighbour motion {5}→{6} over the {1} pedal', ivm64: 'neighbour motion {5}→{b6}: minor plagal',
    lyd: '{4} raised a semitone: the pull disappears', v7shell: 'bass falls a semitone and the dominant appears',
    cad64: 'shares the exposed 4th above the bass (a double suspension)', add9: 'shares the close 2nd rub',
    maj7close: 'shares the critical-band rub ({7} against {1})', bVII: 'contains the {4}; lifts into {1}',
    bVI: 'borrowed partner in the ♭VI–♭VII–I lift'
  },
  vault: {
    'Fourth-Species Counterpoint and Suspensions': 'The rule this chord is made of: prepare, hold, resolve down by step.',
    'Bass as Harmonic Coordinate System': 'Second inversion’s “Tonal Vertigo” comes from the same exposed 4th above the bass.',
    'Low-Interval Limit': 'Why the close {4}–{5} rub turns to mud in the low register.',
    'Harmonic Fragility and Tonic Withholding': 'An unresolved sus is tonic withholding inside a single chord.',
    'Harmonic Saturation: Even vs Odd': 'Why 4ths and 5ths survive distortion and 3rds go grainy.',
    'Logarithmic Nature of Pitch Perception': 'Critical bands are wider in the lows, so close voicings fail there first.',
    'Haas Effect Stereo Widening and Its Mono Phase Trap': 'Widen sus pads with panning, not short delays, to stay mono-safe.'
  },
  nodes: {
    maj: 'Major triad', min: 'Minor triad', sus2: 'sus2', quartal: 'Quartal stack', power: 'Power chord',
    v7sus: '7sus4', iv64: 'IV/I pedal', ivm64: 'iv/I pedal', lyd: 'sus♯4 (Lydian)', v7shell: 'V7 shell',
    cad64: 'Cadential 6/4', add9: 'add9', maj7close: 'maj7 close', bVII: '♭VII', bVI: '♭VI'
  }
};
