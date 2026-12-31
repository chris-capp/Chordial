# Chordial: product plan (living document)

One chord or concept per day, explored to absurd depth, for a producer (FL Studio on Mac, iPhone app).

## Decisions so far
- **Platform:** installable web app (PWA) on iPhone; offline; hosted free (GitHub Pages); updated by Claude sessions.
- **Navigation:** swipe **sideways** between topics; scroll **down** inside a topic to go deeper:
  Surface → Deep → Abyss → Connection map. No pop-ups.
- **Topics per chord deck:** Hear it · Anatomy · Motion · Mechanics · Feeling · Why · In the world · In production · Use it · Inspiration feed.
- **Concept days** use the same shell (Principle → Built from → Moves → Why → Genres → Mix → Apply → Check).
- **Writing format** mirrors the user's Music Vault graph: italic one-line summary, body, *Why it matters*, *How to apply it*, *Watch out*, typed connections.
- **Vault echoes:** maps may *name* ideas from the user's Drive "Music Vault (PDF Graph)" (read-only reference, never imported or modified).
- **Mechanics topic** (added by the user): gravity map (semitone/whole-tone neighbours of each voice), voice-by-voice tendencies, destination atlas (all ±1/±2 single-voice moves), "Same principle, elsewhere" (caveats as principles shared with other chords and voicings), set-class math.
- **Audio:** piano default; switchable instruments; block with subtle strum default; random daily key, lockable; genre grooves (lo-fi, trap, R&B, jazz brushes, slow jazz, cinematic, fusion, game).
- **Notation:** piano roll and grand staff side by side. MIDI export (drag on Mac in Chrome; AirDrop from iPhone).
- **Mastery:** forgiving (2/3), focused on hearing the chord's *use*. Passing unlocks up to 2 extra chords per day.
- **Habits:** 8 AM push notification (needs a small free server), streaks, weekly recap reel, profile Collection tab, knowledge graph across all chords.
- **Visual identity:** cool fog/slate grounds with one warm accent per chord; each chord gets its own colour and glow when played.
- **Content:** written ahead in batches (~10 decks per session), checked automatically in all 12 keys. Song timestamps marked unverified until checked. Social clips hand-curated, never invented.

## Content authoring rules
- Write notes as degree tokens (`{1}`, `{b3}`, `{#4}`…) so text follows the current key; chords are degree lists (first = bass, `deg@n` pins octave).
- Run `node tests/theory.test.js` after every content change (spelling, pitch, bass, unresolved tokens, missing chord ids; all decks in content/, all 12 keys).
- New deck: copy content/sus2.js, set `id` and `day`, add a `bridge` per topic and a `teaser`, add the script to index.html and sw.js FILES, bump sw VERSION.

## Status
- [x] Prototype deck: sus4 (all topics, Mechanics section, mini-DAW, MIDI, quiz, maps)
- [x] Day system: Day 1 = 2 Dec 2026; Day 2 sus4, Day 3 sus2, Day 4 add9. Days sheet (tap the date), early unlock on passing the check (max 2/day)
- [x] Flow: every screen ends with a "Next" cue; last screen of a topic links to the next topic with a bridge line; Ideas ends with tomorrow's teaser
- [x] Audio: iOS unlock (audio session, silent element, first-touch warm-up), offline render self-test per instrument, live level meter
- [x] Teaching style (approved from mock-up): numerals beside letters, Motion uses "What happens / What it means / How it feels" moves with keyboards + tension meter, Anatomy starts with step-by-step builds, tappable glossary terms
- [x] Days 5–14 written: major, minor, inversions, dominant 7th, major 7th, minor 7th, ii–V–I, diminished/half-diminished, augmented, borrowed ♭VI/♭VII. All pass the 12-key note test and a full-screen walkthrough
- [x] House groove added; tests reject unknown groove names
- [ ] User test on iPhone → feedback
- [ ] 100-day curriculum draft (user wants to test first)
- [ ] Library/Collection, knowledge-graph view, review system, streaks, recap reel
- [x] Hosting: GitHub Pages from main (https://chris-capp.github.io/chordial/)
- [ ] Push notifications
- [ ] Sampled instruments to replace synthesized ones

## Version 5: the daily lesson (from Day 15)

- **Schedule:** Day 15 = 26 Dec 2026, then one a day to Day 182 (11 June 2027). Days 2–14 keep the older topic format.
- **Pages:** Hear, Inside, Moves, Views, Use, Check. One keyboard ("the stage", `js/stage.js`) stays on screen and its lights glide between chords.
- **Lessons are rows**, compiled by `js/lesson.js`: `[id, chord, full name, voicing, scale, feel, why, moves, views, steps, loop, groove, plain version, display name?]`. `X` in a progression means today's chord. Voicings are chord roles from the bass up; a leading `^` lifts the lowest note an octave.
- **Files:** `content/weeks-01.js` (Weeks 1–6), `weeks-07.js` (7–12), `weeks-13.js` (13–18), `weeks-19.js` (19–24).
- **Checks:** `node tests/lesson.test.js` (names against voicings, scales, loops, spelling in 12 keys) and `node tests/theory.test.js`. Rows with a display name skip the name check, so read those by eye.
- After any change, bump `VERSION` in `sw.js` and push to both `main` and `gh-pages`.

## Version 6: Build, and deeper mechanics

- **Build** (`js/build.js`) is a deck with its own pages: Make, Notes, Moves, Next, Saved. Progressions and the current draft live in `localStorage` only.
- **`js/mech.js`** does all the analysis (tones, friction, root move, voices, tension, expectation) for Build and for the lessons’ Inside and Moves pages. Reasons are checked against the real notes; `node tests/build.test.js` covers every type on every root.
- **Convention:** plain numbers count from the chord’s root; Roman numerals count from the key. Tap the label on the keyboard to switch.

## Version 7: usable checks, degrees first

- **Checks ask about use, never listening:** next chord, semitone slide, what to change, another key, lead scale, what to drop, what to hold. Days 15+ are generated in `js/lesson.js` (`quiz`); Days 2–14 are written by hand. Every question needs a reason (`w`).
- **Chord names are scale degrees by default** (V7♯5), with the notes relative to the chord beneath (1 3 ♯5 ♭7). Letters are a setting in the DAW sheet; the label on the keyboard switches the keys.
