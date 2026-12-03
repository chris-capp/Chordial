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
- Run `node tests/theory.test.js` after every content change (spelling, pitch, bass, unresolved tokens in all 12 keys).

## Status
- [x] Prototype deck: sus4 (all topics, Mechanics section, mini-DAW, MIDI, quiz, maps)
- [ ] User test on iPhone → feedback
- [ ] 100-day curriculum draft (user wants to test first)
- [ ] Library/Collection, knowledge-graph view, review system, streaks, recap reel
- [ ] Hosting (GitHub Pages) + push notifications
- [ ] Sampled instruments to replace synthesized ones
