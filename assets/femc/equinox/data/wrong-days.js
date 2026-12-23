/* Persona 3: Equinox · wrong days (Nov 23 2026; Kat: "darker, more horror and creepiness").
   Small, rare, never-explained things in ordinary days: the world fraying at the edges. Purely cosmetic. Nothing here sets a
   flag, a stat, a rank or a choice; the only thing remembered is which wrong was shown on which day (S.eqxWrong, see below).
   Behaviour: assets/femc/equinox/wrong.js (loaded after equinox/ui.js). Look: the end of assets/femc/equinox/ui.css.

   Rules (wrong.js reads `gaps`, `start`, `stop`; the rest are fixed there):
   - About one wrong every 5-8 in-game days, more often as the year darkens: after one is shown, the next comes `gaps[month]`
     days later (a whole number between the two, picked by a seeded roll from the run id and the day, so a reload doesn't
     change it). April-May are the rarest, December-March the most often.
   - Only on ordinary days: never on a story day (core.js storyDay: a dated story event, a full-moon operation or a forced
     rank due), never before `start` or after `stop`, never during the prologue (S.phase !== 'play'). On a wrong day nothing
     fires over a rank-up, a choice, a fight, the Dark Hour layer, a date card that isn't its own, or a rank scene (label
     "… · Rank n" / MAX); scenes in the Theater (replays) never.
   - Never two in a row: one per wrong day at most, the next at least `gaps` days on, and never the same id twice running.
   - A day is armed with one wrong (seeded pick, `weight`, between `from` and `to`); it fires the first time its trigger comes
     up that day. If it never does, it doesn't count, and the next ordinary day is armed again.
   - Motion: `motion: true` wrongs need the moving layers (skipped under reduced motion / Performance, html.eqx-still), and
     a still one is picked instead. Nothing flickers: every wrong is one swap and one swap back (Reduce flashes is safe).
   - ?nowrong=1 on the page turns all of it off (tests). Test hook: window.__eqxWrong('<id>') arms that wrong now, ignoring
     the rules, and fires it at once when its screen is already up; window.__eqxWrong() returns the state.
   - The save: S.eqxWrong = { next: day, armed: { d, id } | null, last: { d, id } | null, shown: [[d, id], …] (last 40) }.
     core.js migrate keeps unknown keys, so old saves are fine; nothing else reads it.

   Kinds (trigger → what happens):
     date      the date card (or, with the date card off, the HUD's date on the day's first paint) shows a date that doesn't
               exist (4/31, 6/31, 2/29 in 2011, or 2/30 in a 31-day month) for a blink, then the real one.
     clock     a few seconds into the field, the HUD clock's second hand runs backwards for about a second (still: it stands
               at the wrong mark for a second).
     slot      the HUD's part of the day briefly reads the next part of the day, then corrects itself.
     wipe      (motion) the time-passes wipe overshoots into the next part of the day, then snaps back.
     place     a scene's place tag names somewhere else for a moment (`names`), then the right place.
     whisper   a one-line caption above the dialogue box, in narration's voice, fades out (`lines`, matched to the scene's
               place tag by `at`, a case-insensitive regex; `at: ''` fits anywhere).
     ghost     on the menu screen, the big ghost word reads something else (`words`) for a moment.
     forecast  in the phone's forecast, one of the coming days is only "—".
   Writing rules (DO-NOT-OPEN-equinox-plot.md §0, §16): the wrongness is the world fraying, never a clue. Keep off the page
   anything the story plants: no flour, rice cakes, gloves, knocking or doors, hills, tigers, ropes or threads, the word
   "stay", humming or lullabies, smiles, roots, shadows at noon, reflections, coffins, ringing phones, a dead person's voice. */
window.FEMC_EQX_WRONG = {
  start: '4/12',
  stop: '3/3',
  // Days between wrongs, by month: [fewest, most].
  gaps: { 4: [7, 8], 5: [7, 8], 6: [6, 8], 7: [6, 8], 8: [6, 7], 9: [5, 7], 10: [5, 7], 11: [5, 6], 12: [5, 6], 1: [4, 6], 2: [4, 5], 3: [4, 5] },
  list: [
    { id: 'date-none', kind: 'date', weight: 3 },
    { id: 'clock-back', kind: 'clock', weight: 3 },
    { id: 'slot-ahead', kind: 'slot', weight: 2 },
    { id: 'wipe-skip', kind: 'wipe', motion: true, weight: 2, from: '5/1' },
    { id: 'place-wrong', kind: 'place', weight: 3,
      names: ['Gekkoukan High · Classroom 3-0', 'Iwatodai Station · Platform 0', 'Iwatodai Dorm · Fifth Floor', 'Paulownia Mall · Basement 2',
        'Port Island Station · Last Stop', 'Naganaki Shrine · Inner Room', 'Somewhere else'] },
    { id: 'ghost-word', kind: 'ghost', weight: 2, from: '6/1', words: ['Again', 'Awake?', 'Hello', 'Wait', 'Still here'] },
    { id: 'forecast-blank', kind: 'forecast', weight: 2 },
    { id: 'whisper-desk', kind: 'whisper', weight: 2, at: 'classroom|gekkoukan|school',
      lines: ['One desk at the back has been turned the wrong way round, facing the wall. Later it faces the right way again, and nobody turned it.'] },
    { id: 'whisper-clock', kind: 'whisper', weight: 2, at: 'dorm|lounge|boarding house',
      lines: ['The clock on the wall says a time that hasn\'t come yet. Nobody else looks at it. When Solar looks again, it\'s right.'] },
    { id: 'whisper-board', kind: 'whisper', weight: 2, at: 'station|platform|monorail|train',
      lines: ['The departures board lists a train with no destination. Then it doesn\'t.'] },
    { id: 'whisper-crowd', kind: 'whisper', weight: 2, at: 'mall|street|strip|fountain|plaza|shopping|arcade|café|cafe',
      lines: ['Somebody in the crowd is walking backwards, unhurried, the way people walk forwards. When Solar looks again, there\'s nobody.'] },
    { id: 'whisper-hush', kind: 'whisper', weight: 1, at: '', from: '7/1',
      lines: ['For a moment every sound in the place stops at once, the way a record stops. Then it all starts again mid-word, and nobody noticed.'] },
    { id: 'whisper-lights', kind: 'whisper', weight: 1, at: 'street|strip|road|bridge|station|park|beach|outside', from: '10/1',
      lines: ['Every streetlight on the block goes out at once, then comes back on, one at a time, in a line toward her.'] },
    { id: 'whisper-minute', kind: 'whisper', weight: 1, at: 'dorm|lounge|dining|kitchen|boarding house', from: '12/1',
      lines: ['Every clock in the house is a minute behind the one in the next room, as if the minute were walking from room to room.'] },
    // New Game+ only (Dec 23 2026, EQUINOX-NGPLUS-PLAN.md §5.3, "the game knows you're back"): `need: 'ngplus'` (wrong.js).
    { id: 'ngp-book', kind: 'whisper', weight: 2, need: 'ngplus', at: 'dorm|lounge|boarding house|oka|hall|entry|genkan',
      lines: ['The sign-out book by the door is open to a page from last year. Solar\'s own name is on it, struck through in someone else\'s hand. When she looks again, the page is blank.'] },
    { id: 'ngp-forecast', kind: 'whisper', weight: 2, need: 'ngplus', at: '',
      lines: ['A radio somewhere gives the weather for tomorrow, and reads out a date from last year. Nobody else seems to hear the date.'] },
    { id: 'ngp-ending', kind: 'whisper', weight: 1, need: 'ngplus', at: '', from: '6/1',
      needFn: S => !!(S.eqxPrev && S.eqxPrev.ending),
      get lines() { let e = ''; try { e = window.FemcGame.S.eqxPrev.ending || ''; } catch (x) {} return [e ? `Behind her, close, someone says \u201c${e}\u201d quietly, the way you'd say a name you'd been keeping. There is nobody there.` : 'Behind her, close, someone says her name the way you would on a second meeting. There is nobody there.']; } },
    { id: 'ngp-ghost', kind: 'ghost', weight: 2, need: 'ngplus', words: ['Again', 'Back', 'Once more', 'Welcome back'] }
  ]
};
