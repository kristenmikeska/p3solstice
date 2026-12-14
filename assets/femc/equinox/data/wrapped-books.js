/* Persona 3: Equinox · Wrapped books (Nov 29 2026; Kat's yes to demo 49, mockups/equinox-ideas/life-books.html: "it seems sort
   of like a gacha but that gives you actual small bonuses. it going onto a shelf would be cool."). EQUINOX-TECH.md "Wrapped books".
   Loads on femc-equinox-game.html after core.js, scene.js and game/ui.js (anywhere after them; after equinox/data/seen.js is
   fine). No engine file changed. It loads its own look (equinox/wrapped-books.css). Equinox only (FEMC_GAME_CONFIG.id);
   femc-game.html never loads it, so Solstice is exactly as it was. `?nowb=1` turns it off.

   Kat's rulings (Nov 29):
     1. The margin stories connect: three strangers' hands run across many books (blue pen "h.", pencil "k.", red-pencil
        capitals), a thread the player pieces together over the year. Everyday and human, faintly uneasy; no lore, no plot.
     2. B, the echo (her own handwriting): ONE PER WORLD SHE HAS LIVED, a season apart (see ECHO_FROM). Why: the echo only
        works if it is rare and specific. "One a season" would repeat the same world's book four times for a player who lived
        one world, and the second copy of "she has never owned this book" is just a copy. One per world keeps each echo that
        world's own, and the season gaps keep the pacing for a player who lived all three (the true route).
     3. Bookworms keeps its normal books. The wrapped shelf is an extra section (a door under the shopkeeper's line).
     C (rare): some nights the notes keep going, and tonight's is about what Solar did today.

   How it hooks in (all from outside the engine):
     - Bookworms (game/ui.js openShop 'books'): a DOM watcher adds "The wrapped shelf" door to the shop; it opens its own overlay
       (FemcGameUI.overlay). Unwrapping costs yen (G.addYen) and pushes the id into S.books.owned, like a bought book.
     - Reading: the wrapped book is defined into FEMC_GAME_PLACES.books the moment it is owned (and for every owned one on load
       and on every save, G.onChange), so core.js readTonight reads it a night at a time and adds its stats when finished,
       exactly like the bookshop's books, and the evening "Read" option, the Items tab and New Game+ all see it. Books not yet
       owned are never in that list (so they never show among the normal stock or come as a rare reward).
     - G.readTonight is wrapped: it notes which margin notes tonight uncovered, rolls C, and on the last night gives the small
       extras (an item for the Well, +1 ♪ with someone who'd like the book). FemcScene.play is wrapped for that one read scene:
       a beat of narration, then the margin card (the page and its notes), then the evening goes on as before.
     - The shelf: a "Your shelf" button on the evening screen (doesn't use the evening) and under Books in the menu's Items tab.

   Rules:
     Parcels: 4 a game week (weeks turn on Sunday, as Mayoido's), drawn without repeats from the books she doesn't own yet,
       weighted by rarity (twine 6 · red string 3 · black string 1), seeded by the run and the week (a reload shows the same
       four), last week's unbought ones less likely. A book with `from` waits for that date. The pool runs dry only when she
       owns all of them. The echo, when due, is a fifth parcel and waits there every week until she takes it.
     Price: twine ¥400 · red ¥600 · black ¥800 · echo ¥400.
     Bonus: twine: its stat over 2 evenings (+3). Red: over 3 evenings (+3 to +4) and +1 ♪ with its fan (met, alive, not
       reversed / MAX: core.js bond). Black: +5 over 3 evenings, +1 ♪ with its fan, and a small item for the Well. Echo:
       +4 over 3 evenings. (The bookshop's own books: ¥900-2,000, +4-7.)
     Margin notes: 4-8 per book; each evening read uncovers that evening's share (round(notes × nights read / nights)), so the
       last evening uncovers the last of them.
     C: a wrapped (not echo) book with a note already showing, from 6/1, 40+ days after the last, at most 3 a year, 10% per
       evening read (seeded), never on a wrong day (S.eqxWrong.armed today). Its note is built from today: last night in the
       Well, where she was after school, a job, a club, a link, the rain. Kept in S.eqxWb.c.notes[id] (new ink on the shelf).
   Save: S.eqxWb = { wk: { n, ids }, prev: [ids], c: { last, n, notes: { id: [{ d, t }] } } } (core.js migrate keeps unknown keys).
     Progress, owned and finished live in the engine's S.books.
   Flags (end of flags.js `cosmetic`; only this file sets them, nothing reads them yet): wb.echo-syracuse, wb.echo-incheon,
     wb.echo-seoul (that echo finished), wb.c (a C night happened).
   Debug: window.__eqxWb
     .state()            S.eqxWb, this week's parcels, the echo due, the shelf count
     .give(id | n)       own that book now (or n random unowned ones), unwrapped, unread
     .restock()          draw this week's parcels again
     .finish(id)         finish a book now (stats, extras, every note shown)
     .echo(place)        the echo for 'syracuse' | 'incheon' | 'seoul' is due now (memory only)
     .c()                the next evening read is a C night
     .shelf() / .wrapped()  open the shelf / the wrapped shelf
     .reset()            clears S.eqxWb (owned books stay owned)
   Writing: invented titles and authors only; no novel titles; places only. [INVENTED — confirm]: everything here. */
(function () {
  'use strict';
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  if (/[?&]nowb=1\b/.test((window.location && window.location.search) || '')) return;

  /* ── Data ── */
  const RARITY = {
    c: { name: 'Twine', price: 400, w: 6 },
    u: { name: 'Red string', price: 600, w: 3 },
    r: { name: 'Black string', price: 800, w: 1 },
    e: { name: 'Twine, red ink', price: 400, w: 0 }
  };
  // The three hands that run through many books. at = their order in the year's story (the shelf's "The hands" sorts by it).
  const HANDS = {
    h: { name: 'Blue pen', sign: 'signs “h.”', about: 'Small, careful print. Dates her notes. Reads on night shifts.' },
    k: { name: 'Pencil', sign: 'signs “k.”', about: 'Quick and slanted. Writes back, years later.' },
    r: { name: 'Red pencil', sign: 'capitals, no name', about: 'Corrects things. Not only spelling.' }
  };
  // m: [hand, text, at]. hand x = a reader who is only in this book. A note in (parentheses) is something in the margin, not words.
  const BOOKS = [
    { id: 'wb-harbour', w: ['the sea', 'night shift', 'a promise'], name: 'Lamps of the Harbor', au: 'R. Ito', rar: 'u', nights: 3, stats: { courage: 3 }, fan: 'yunjin', bc: '#2a1e1c', bt: '#e9e0c8', // Dec 13 2026 (Kat's answers) (American spelling)
      lines: ['The lighthouse keeper counted the ships each night, out loud, to nobody.', 'In winter the lamp oil froze, and he warmed it in his hands.'],
      m: [['x', 'underlined: “to nobody.” not true. to me.'], ['h', '4/03. bought this for the night shifts. four hours of nothing between 2 and 6. — h.', 1],
        ['x', 'we read this on the ferry. you fell asleep at chapter 4.'], ['r', 'WRONG. THE LAST FERRY IS 23:40, NOT MIDNIGHT.', 1],
        ['k', 'found your notes. 2003?? whoever you are, the end of chapter 9 is worth it. — k.', 1]] },
    { id: 'wb-bread', w: ['flour', 'a war', 'comfort'], name: 'A Short History of Bread', au: 'M. Hart', rar: 'u', nights: 3, stats: { proficiency: 3 }, fan: 'shinjiro', bc: '#c9a26a', bt: '#2a1208',
      lines: ['Every city that has ever been besieged has, at some point, argued about bread.', 'The recipe on the next page is three hundred years old.'],
      m: [['h', '8/03. tried grandma’s bread from memory. it was a brick. the cat ate it anyway. — h.', 4],
        ['h', '2/04. attempt six. less salt. it ROSE. nobody to tell. telling you, book. — h.', 8],
        ['r', 'THE GIRL IN BLUE PEN WRITES IN THESE TOO. SHE GOT THE BREAD RIGHT IN THE END. I ASKED HER FOR THE RECIPE.', 10],
        ['h', '1/05. called her back. we talked about bread for an hour and nothing else. it was enough. — h.', 14],
        ['k', 'made the one on p.88. h. was right about the salt.', 11.5]] },
    { id: 'wb-detective', w: ['rain', 'a dog', 'confession'], name: 'The Kind Detective', au: 'H. Sato', rar: 'c', nights: 2, stats: { charm: 3 }, fan: 'fuuka-chenle', bc: '#4a0a12', bt: '#f6efe9',
      lines: ['The detective never raised his voice. People told him everything anyway.', 'The dog found the second letter before he did.'],
      m: [['x', 'it’s the gardener.'], ['x', 'ok it’s the sister. definitely the sister.'],
        ['k', 'I work the konbini till 2, so I’m up too. different years, same hours. — k.', 2],
        ['x', 'IT WAS THE DOG?? I want my money back. (five stars)'], ['r', 'WRONG. A DOG CANNOT OPEN A LATCH OF THAT KIND.', 2]] },
    { id: 'wb-letters', w: ['stamps', 'winter', 'a sister'], name: 'Letters to Nobody', au: 'J. Moon', rar: 'u', nights: 3, stats: { kindness: 3 }, fan: 'mitsuru', bc: '#e8dccf', bt: '#4a0a12',
      lines: ['She wrote to an address that had not existed for eleven years.', 'The post office returned every letter, unopened, with a kind note.'],
      m: [['x', '(a pressed plum blossom, flat and brown)'], ['h', '6/03. my sister would hate this chapter. I’m reading it twice, for her. — h.', 3],
        ['h', '(a phone number in blue pen, crossed out so hard the page has torn)', 5],
        ['h', '7/04. she called. I didn’t pick up. I watched it ring and ate a whole loaf. — h.', 10],
        ['k', 'did you call her back? you never say. I hope you called her.', 12]] },
    { id: 'wb-paths', w: ['maps', 'blisters', 'sky'], name: 'Walking the High Paths', au: 'K. Mori', rar: 'c', nights: 2, stats: { courage: 2, proficiency: 1 }, fan: 'akihiko', bc: '#3a2a18', bt: '#e9e0c8',
      lines: ['Do not trust a map drawn before you were born.', 'The best views are always one more hour up than you want to walk.'],
      m: [['x', 'did this with Dad, summer ’98.'], ['x', 'the hut on page 40 is gone now. went back.'],
        ['r', 'THE HUT BURNED IN 2001. IT IS NOT “GONE.” SAY WHAT HAPPENED TO THINGS.', 3], ['x', 'one more hour up. still true.']] },
    { id: 'wb-nightgarden', w: ['moths', 'a garden', 'a key'], name: 'The Night Garden', au: 'E. Vance', rar: 'r', nights: 3, stats: { knowledge: 3, kindness: 2 }, fan: 'mrsoka', item: { snuff_soul: 1 }, bc: '#120406', bt: '#ff8fbf',
      lines: ['Some flowers open only after dark, for the ones who stay up for them.', 'The gate key was buried under the third rose, wrapped in cloth.'],
      m: [['x', 'moonflowers. planted some on the roof.'], ['x', 'they opened! nobody else saw.'],
        ['h', '5/03. the cat on the fire escape ate the end of my sandwich. he isn’t mine. — h.', 2],
        ['k', 'there’s a cat on the fire escape behind the strip. gray, one ear bent. is he yours?', 3], // Dec 13 2026 (Kat's answers) (American spelling)
        ['k', 'bought cat food. he won’t come near me. he eats it if I walk away. relatable.', 4],
        ['x', 'leaving this at the shop for whoever stays up next.']] },
    { id: 'wb-radio', w: ['static', '2 a.m.', 'a voice'], name: 'The Late Request Hour', au: 'T. Aoyama', rar: 'u', nights: 3, stats: { charm: 3 }, fan: 'haechan', bc: '#2b1c1c', bt: '#ffd36b',
      lines: ['The station played whatever you asked for, as long as you asked after midnight.', 'Nobody ever found out who answered the phones.'],
      m: [['h', '12/03. christmas on nights. the ward is so quiet you can hear the lifts thinking. — h.', 6],
        ['k', 'the station this is about went off air in ’07. I checked.', 6], ['r', 'IT WAS ’06.', 4], ['k', 'it was ’07, grandpa.', 6.5],
        ['x', 'requested our song once. they played it after he’d fallen asleep. I didn’t wake him.']] },
    { id: 'wb-cats', w: ['a fire escape', 'gray', 'patience'], name: 'How to Befriend a Cat Who Isn’t Yours', au: 'N. Ueda', rar: 'c', nights: 2, stats: { kindness: 3 }, fan: 'hanni', bc: '#8a7f7a', bt: '#120406', // Dec 13 2026 (Kat's answers) (American spelling)
      lines: ['Do not look at the cat. The cat is looking at you, and that is enough for now.', 'Sit a little closer every week. Bring nothing but time.'],
      m: [['h', '9/04. I named the cat. you aren’t supposed to name things that aren’t yours. — h.', 11],
        ['k', 'he came one step closer tonight. I nearly cried at a cat. — k.', 5],
        ['h', '3/05. last night shift. if anyone reads these: the cat’s name is Tofu. feed him if you see him. — h.', 16],
        ['r', 'THE CAT IS CALLED TOFU. EVERYONE ON THE STRIP KNOWS THAT.', 5]] },
    { id: 'wb-ward', w: ['white shoes', '4 a.m.', 'tea'], name: 'A Year on Nights', au: 'A. Kiriyama', rar: 'u', nights: 3, stats: { kindness: 2, courage: 1 }, fan: 'jungwon', bc: '#e6ddd2', bt: '#2a3a44',
      lines: ['At four in the morning a hospital belongs to the people who are awake in it.', 'Make the tea before you need it. You will not have time after.'],
      m: [['h', '4/04. a year of nights. I’ve read every book on the third shelf by the window. — h.', 9],
        ['x', 'the tea trick on page 30 works.'],
        ['k', 'you’d be older now. I keep forgetting. you’re 2004 in here and it’s raining in 2010 out there.', 7],
        ['k', 'someone else is reading these this year. the corners I left flat come back bent.', 13]] },
    { id: 'wb-rain', w: ['umbrellas', 'a station', 'forty years'], name: 'Every Line with Rain in It', au: 'S. Nagai', rar: 'r', nights: 3, stats: { charm: 3, kindness: 2 }, fan: 'yukari', item: { revival_bead: 1 }, from: '9/1', bc: '#3b2e2a', bt: '#cfe0ef',
      lines: ['Poems, mostly short. One of them is only the word “wait,” and the rest of the page.', 'The rain in these is never weather. It is always someone coming home late.'],
      m: [['r', 'MY WIFE UNDERLINED THIS LINE. I DON’T KNOW WHY. FORTY-ONE YEARS AND I DON’T KNOW WHY.', 8],
        ['x', '(a line underlined in old pencil, very lightly, as if she didn’t want to hurt the page)'],
        ['r', 'SHE UNDERLINED EVERY LINE WITH RAIN IN IT. I’M COUNTING. 212 SO FAR.', 9],
        ['r', 'SHE UNDERLINED “HE NEVER ASKED HER.” I NEVER ASKED HER. NOTHING SMALL. WHAT SHE WANTED FOR LUNCH.', 12],
        ['k', 'grandpa. I’m sorry. I’m glad you’re asking now, even this late.', 15], ['r', 'DON’T CALL ME GRANDPA.', 13]] },
    { id: 'wb-wrap', w: ['brown paper', 'string', 'her idea'], name: 'The Shop on the Corner', au: 'F. Endo', rar: 'u', nights: 3, stats: { kindness: 3, knowledge: 1 }, fan: 'mrsoka', bc: '#6b4a2a', bt: '#f3e6cf',
      lines: ['The shop had no sign, only a bell, and everyone in the street knew the bell.', 'She never sold a book to someone who asked for it. She sold them the one beside it.'],
      m: [['x', 'the shop in this is the one on the strip. I swear it is.'],
        ['r', 'WE WRAP THEM NOW. MY WIFE’S IDEA, BEFORE. SO PEOPLE READ WHAT THEY WOULD NEVER PICK.', 11],
        ['h', '11/04. the man with the red pencil wraps them now. he says it was his wife’s idea. I’m giving mine back wrapped. — h.', 13],
        ['k', 'I asked at the counter about h. the old man said she still comes in. didn’t say when.', 11],
        ['x', 'who wraps these? I want to thank them. (it was a good one)']] },
    { id: 'wb-ferry', w: ['a timetable', 'salt', 'the last boat'], name: 'Island Hours', au: 'G. Matsuda', rar: 'c', nights: 2, stats: { courage: 3 }, fan: 'minji', bc: '#5a1a0f', bt: '#f6efe9',
      lines: ['Everyone on the island knew the timetable by heart, and still ran for the last boat.', 'The harbormaster wrote the weather on a chalkboard, and was wrong in good handwriting.'], // Dec 13 2026 (Kat's answers) (American spelling)
      m: [['r', 'THE BOAT IN CHAPTER 2 NEVER HAD A RED HULL. I CREWED HER.', 7], ['x', 'you missed the last boat on purpose. I knew.'],
        ['k', 'I’ve never been on a ferry. is that weird.', 9.5], ['x', 'not weird. go.']] },
    { id: 'wb-chess', w: ['a park bench', 'a draw', 'Sundays'], name: 'Endgames for Beginners', au: 'O. Fujita', rar: 'c', nights: 2, stats: { knowledge: 3 }, fan: 'jihoon', bc: '#e9e0c8', bt: '#1a0b05',
      lines: ['Most games are lost long before the end, by people who thought they had more time.', 'A draw is not nothing. A draw is two people refusing to leave.'],
      m: [['x', 'lost to the old man by the fountain again.'], ['x', 'lost again. he says I’m improving.'],
        ['x', 'a draw. he bought me a coffee and didn’t say a word. best day of the month.'],
        ['r', 'I AM THE OLD MAN BY THE FOUNTAIN. YOU WERE NOT IMPROVING. YOU ARE NOW.', 6]] },
    { id: 'wb-recipes', w: ['a notebook', 'burnt', 'grandmother'], name: 'Fifty Suppers', au: 'Y. Oda', rar: 'c', nights: 2, stats: { proficiency: 3 }, fan: 'shinjiro', bc: '#7a2e1c', bt: '#f3e6cf',
      lines: ['None of these will taste the way your family makes them. Make them anyway.', 'Supper 31 is for nights when nobody is speaking.'],
      m: [['x', 'too much salt.'], ['x', 'less salt. Grandma says it’s still wrong.'],
        ['x', 'Grandma’s real version is written on the back cover. DON’T lose it.'], ['x', '(the back cover has been torn off)']] },
    { id: 'wb-marathon', w: ['early', 'a stopwatch', 'knees'], name: 'The Long Run', au: 'B. Shimizu', rar: 'u', nights: 3, stats: { courage: 3, proficiency: 1 }, fan: 'akihiko', bc: '#d7102c', bt: '#fff',
      lines: ['The first kilometer lies to you. The fifth tells the truth.', 'Run slow enough to talk. If there is nobody to talk to, talk anyway.'], // Dec 13 2026 (Kat's answers) (American spelling)
      m: [['x', '5k. dying.'], ['x', '10k. still dying, but further away.'],
        ['k', 'I don’t run. I read about running at 2 a.m. eating crisps. same thing.', 8.5],
        ['x', 'half marathon. mom cried at the finish. I had something in my eye.'], // Dec 13 2026 (Kat's answers) (American spelling)
        ['x', 'the full one is in spring. if you’re reading this, wish me luck.']] },
    { id: 'wb-stars', w: ['a roof', 'cold tea', 'Orion'], name: 'A Pocket Guide to the Winter Sky', au: 'P. Hoshino', rar: 'u', nights: 3, stats: { knowledge: 3 }, fan: 'aigis', bc: '#1f0b0b', bt: '#cfe0ef',
      lines: ['Find the three stars in a row first. Everything else in winter hangs from them.', 'The light you are looking at left before you were born. Look anyway.'],
      m: [['h', '1/04. you can’t see stars from the ward. I look anyway. — h.', 7], ['x', 'found Orion from the school roof. didn’t tell anyone. it felt like mine.'],
        ['k', 'the sky in here is the 2004 sky. the stars don’t care. same ones. — k.', 10],
        ['r', 'BETELGEUSE IS SPELLED WRONG ON PAGE 12. THE BOOK, NOT YOU.', 16]] },
    { id: 'wb-haunted', w: ['a hallway', 'the third door', 'don’t'], name: 'The House on Kiyose Hill', au: 'D. Arima', rar: 'c', nights: 2, stats: { courage: 3 }, fan: 'junpei', bc: '#1a1414', bt: '#c9c2b8',
      lines: ['The third door had always been there. They had simply never counted the doors before.', 'Every night the hallway was a little longer, and every night they told themselves it wasn’t.'],
      m: [['x', 'read this with the light on.'], ['x', 'skipped chapter 7. not ashamed.'], ['x', 'went back and read chapter 7. ashamed.'],
        ['k', 'whoever keeps bending the corners: the bent page is the scariest one. thanks a lot.', 14],
        ['r', 'STOP BENDING THE CORNERS. WHOEVER YOU ARE.', 22]] },
    { id: 'wb-sewing', w: ['buttons', 'a hem', 'your mother'], name: 'Mending', au: 'A. Takeda', rar: 'c', nights: 2, stats: { proficiency: 3 }, fan: 'hyein', bc: '#d9b8a8', bt: '#4a0a12',
      lines: ['A hole is only a question. Thread is how you answer it.', 'Your first hem will be crooked. Wear it anyway, and nobody will look.'],
      m: [['x', 'my mother’s pattern is pinned in here. keeping it where it is.'], ['x', 'the hem on p.20 took me four tries.'],
        ['x', 'made the coat. it fits her. she doesn’t know I made it.'], ['x', '(a needle, still threaded, woven through the last page)']] },
    { id: 'wb-penpal', w: ['two countries', 'misspelled', 'yours'], name: 'Dear Mariko, Dear Anne', au: 'ed. L. Sato', rar: 'u', nights: 3, stats: { charm: 2, kindness: 2 }, fan: 'jungwon', bc: '#f0d78a', bt: '#2a1208',
      lines: ['Two girls wrote to each other for thirty years and met only once, at an airport, for an hour.', 'The letters are printed as they were written, spelling and all.'],
      m: [['x', 'my penpal stopped writing in ’99.'], ['x', 'found her again. she has three kids and a boat.'],
        ['k', 'that’s a good ending.', 9.7], ['x', 'she remembered my birthday. twenty years and she remembered.'],
        ['r', 'THE SPELLING IS ATROCIOUS THROUGHOUT. LEAVE IT. IT’S CHARMING.', 21]] },
    { id: 'wb-arcade', w: ['high score', 'tokens', 'a rival'], name: 'Insert Coin', au: 'R. Nishi', rar: 'c', nights: 2, stats: { proficiency: 3 }, fan: 'cherry', bc: '#3a0a14', bt: '#7dffc0',
      lines: ['There was one machine at the back that nobody had ever beaten, and one name at the top of it.', 'The name was three letters long. Everyone in town had a theory.'],
      m: [['x', 'AAA was me.'], ['x', 'AAA was NOT you. AAA was me.'], ['x', 'settle it. the arcade on the strip, saturday, 4.'],
        ['x', '(two sets of initials in a heart, one scratched out, then drawn back in, darker)']] },
    { id: 'wb-dog', w: ['a lead', 'the river', 'a good boy'], name: 'Walks with Pochi', au: 'M. Kudo', rar: 'c', nights: 2, stats: { kindness: 3 }, fan: 'ken-koromaru', bc: '#c97a3a', bt: '#fff',
      lines: ['He walked the same way every morning, and every morning it was the best walk of his life.', 'The river was always there. Pochi checked.'],
      m: [['x', 'he’d have liked this one.'], ['x', 'the river walk in chapter 3 is our walk. same bench.'], ['x', 'got a new dog. don’t tell the old one.'],
        ['k', 'I am not crying in the konbini. you are crying in the konbini.', 7.5]] },
    { id: 'wb-exam', w: ['flashcards', 'a deadline', 'coffee'], name: 'How to Study at Night', au: 'E. Saito', rar: 'c', nights: 2, stats: { knowledge: 3 }, fan: 'mitsuru', bc: '#3a1c14', bt: '#e9e0c8',
      lines: ['You will not remember anything you read after two in the morning. Read it anyway; the habit remembers.', 'Coffee is a loan. You will pay it back at eleven tomorrow.'],
      m: [['x', 'failed. resit in june.'], ['x', 'passed. PASSED. writing it in pen so it’s true.'],
        ['k', 'I’m not studying for anything. just keeping the habit, so the hours have something in them.', 9.2], ['x', 'page 12 is a lie about coffee.']] },
    { id: 'wb-wedding', w: ['a speech', 'a cake', 'the wrong name'], name: 'Toasts for Every Occasion', au: 'H. Kono', rar: 'c', nights: 2, stats: { charm: 3 }, fan: 'jaehyun', bc: '#f6efe9', bt: '#8f0b1f',
      lines: ['Keep it short. Nobody has ever complained that a toast was too short.', 'Never mention anyone’s previous anything.'],
      m: [['x', 'used toast no. 4 at my brother’s wedding.'], ['x', 'said his ex’s name. toast no. 4 did not prepare me for that.'],
        ['x', 'they’re still married. he still brings it up. every year.'], ['r', 'THE PROPER FORM IS ON P.31. NOBODY READS P.31.', 18]] },
    { id: 'wb-moving', w: ['boxes', 'a key', 'the last night'], name: 'Leaving Home Well', au: 'S. Abe', rar: 'u', nights: 3, stats: { courage: 2, kindness: 2 }, fan: 'hanni', bc: '#a58a5e', bt: '#1a0b05',
      lines: ['Pack the kitchen last. You will want tea on the last night more than you think.', 'Walk through every room before you go, even the ones you never liked.'],
      m: [['h', '3/05. moving to days. I don’t know who I’ll be in daylight. — h.', 15], ['x', 'packed everything but this.'],
        ['k', 'I’ve lived in the same room for nineteen years. is that a home or a habit.', 9.8],
        ['x', 'the new place has a window that faces the sea. I keep checking it’s still there.'],
        ['r', 'LEAVE THE KEY UNDER THE MAT. EVERYONE DOES. THAT IS WHY IT WORKS.', 20]] },
    { id: 'wb-umbrella', w: ['lost property', 'blue', 'a stranger'], name: 'The Umbrella Office', au: 'N. Fujii', rar: 'u', nights: 3, stats: { kindness: 3 }, fan: 'minji', bc: '#6a1a1a', bt: '#f6efe9',
      lines: ['Somewhere in every city is a room full of umbrellas, waiting for people who have stopped looking.', 'The clerk kept a ledger of every one. He could tell you the weather on the day it was lost.'],
      m: [['x', 'I left a blue umbrella on the 8:10 in 2002. if you have it, it’s mine.'], ['k', 'it’s 2010. let it go.', 9.9],
        ['x', '(a ticket stub for the 8:10, tucked in at chapter 9)'],
        ['h', '10/04. the ward has a lost property box nobody ever empties. I think about all of them. — h.', 12.5]] },
    { id: 'wb-allotment', w: ['seeds', 'March', 'patience'], name: 'A Small Allotment', au: 'T. Hori', rar: 'c', nights: 2, stats: { kindness: 2, proficiency: 1 }, fan: 'mrsoka', bc: '#5a3a1a', bt: '#f3e6cf',
      lines: ['Nothing you plant in March is for March.', 'The slugs will find out before you do. Forgive them.'],
      m: [['x', 'planted the beans too early.'], ['x', 'beans dead.'], ['x', 'planted the beans at the right time. beans alive. I am a genius.'],
        ['r', 'YOU ARE NOT A GENIUS. YOU READ PAGE 9.', 19]] },
    { id: 'wb-fourteen', w: ['a lock', 'a ribbon', 'fourteen'], name: 'Fourteen', au: 'E. Morioka', rar: 'c', nights: 2, stats: { charm: 3 }, fan: 'yukari', bc: '#c0392b', bt: '#2a0a1a',
      lines: ['That summer she decided she would be a different person by September, and wrote it down.', 'By September she was. Just not the one she had written down.'],
      m: [['x', 'I was fourteen when I first read this. I’m fourteen again reading it.'], ['x', 'she is SO annoying. she’s me.'],
        ['x', '(a hair ribbon pressed flat between the pages)'], ['k', 'leaving the ribbon where it is.', 9.6]] },
    { id: 'wb-boxing', w: ['tape', 'a bell', 'getting up'], name: 'Round Nine', au: 'K. Ohara', rar: 'u', nights: 3, stats: { courage: 4 }, fan: 'akihiko', bc: '#111', bt: '#d7102c',
      lines: ['He had been knocked down eight times. The book is about the ninth.', 'Getting up is not brave. Getting up is just the next thing.'],
      m: [['x', 'got knocked down in sparring. read chapter 9 in the changing room.'], ['x', 'got up.'],
        ['r', 'IN MY DAY WE DIDN’T READ ABOUT IT. WE GOT UP.', 14], ['k', 'grandpa boxed?? respect.', 16], ['r', 'DON’T.', 15]] },
    { id: 'wb-seaglass', w: ['a beach', 'green', 'keeping'], name: 'Sea Glass', au: 'U. Hamada', rar: 'r', nights: 3, stats: { kindness: 3, charm: 2 }, fan: 'yunjin', item: { medicine: 2 }, bc: '#8a3a2a', bt: '#f6efe9',
      lines: ['The sea takes a broken bottle and gives it back thirty years later, soft enough to keep.', 'Green is the commonest. Red is so rare the old women say it is lucky, and keep it in their purses.'],
      m: [['x', '(a piece of green sea glass, taped inside the cover)'],
        ['h', '2/05. Tofu likes the sound of this one. I read it out loud on the fire escape. — h.', 12],
        ['k', 'I read it out loud too. he sat on my foot. a whole chapter on my foot.', 6],
        ['r', 'THE GLASS IS FROM SHIRAHAMA. I KNOW THE BEACH. WE WENT THERE THE SUMMER WE MARRIED.', 17],
        ['x', 'keeping the glass. leaving the book.']] },
    { id: 'wb-thread', w: ['red thread', 'a little finger', 'someday'], name: 'The Red Thread', au: 'A. Sone', rar: 'r', nights: 3, stats: { charm: 3, courage: 2 }, fan: 'jungwon', item: { snuff_soul: 1 }, from: '12/1', bc: '#8f0b1f', bt: '#f6efe9',
      lines: ['An old story: a red thread ties you to someone you have not met yet. It stretches. It tangles. It does not break.', 'The book collects forty versions of it, and none of them agree on anything else.'],
      m: [['x', 'it can tangle but it never breaks. allegedly.'],
        ['h', '12/10. it’s been years. somebody’s been writing back to me in pencil. hello, k. — h.', 17],
        ['k', 'if you’re reading this and you aren’t h.: hi. you have good timing.', 17],
        ['r', 'TUESDAYS THE BLUE PEN GIRL COMES IN. I PUT THE KETTLE ON. DON’T TELL THE PENCIL BOY. LET HIM WAIT.', 23],
        ['h', 'tuesdays. third shelf, by the window. I bring my own pen. — h.', 18], ['k', 'tuesday. I’ll bring the cat food. — k.', 18]] },
    { id: 'wb-konbini', w: ['fluorescent', 'regulars', 'the till'], name: 'Night Shift at the Corner Store', au: 'M. Isobe', rar: 'u', nights: 3, stats: { kindness: 2, charm: 2 }, fan: 'jaehyun', bc: '#f4f1e0', bt: '#2a7a3a',
      lines: ['After midnight the store stops selling things and starts keeping people company.', 'Every regular has a reason. You will never be told it.'],
      m: [['k', 'this is my life. this book is my life. — k.', 8], ['k', 'the old man with the red pencil told me to stop writing in his books. they’re not his books.', 8.2],
        ['k', 'the regulars: oden man. the girl who buys one onigiri and reads the magazines and doesn’t buy them. the red pencil man (milk, every night).', 9],
        ['x', 'I was the onigiri girl. sorry about the magazines.'],
        ['k', 'someone came in at 1:50, bought nothing, stood by the window ten minutes. I think about it more than I should.', 12.8]] },
    { id: 'wb-sideb', w: ['a mixtape', 'side B', 'sorry'], name: 'Side B', au: 'L. Tanabe', rar: 'c', nights: 2, stats: { charm: 3 }, fan: 'haechan', bc: '#2a2a2a', bt: '#ff5a5f',
      lines: ['Side A is what you meant to say. Side B is what you said at three in the morning.', 'The tracklist on the first page is real. Find them if you can.'],
      m: [['x', 'the tracklist is real. I found nine of them.'], ['x', 'made her a tape. side B was all apologies.'],
        ['x', 'she taped over side B.'], ['x', 'she kept side A.']] }
  ];
  /* B, the echoes: one per world Solar has lived (config.js answers.lived(), in its order), the first from ECHO_FROM[0], the next
     a season after, the third a season after that. Her own handwriting (hand 'me'); words in red ink on the paper. */
  const ECHO_FROM = ['5/9', '8/22', '11/14'];
  const ECHOES = {
    syracuse: { id: 'wb-echo-syracuse', w: ['snow', 'a hill', 'running late'], name: 'Lake-Effect', au: 'D. Holloway', rar: 'e', nights: 3, stats: { courage: 4 }, echo: 'syracuse', bc: '#d7102c', bt: '#fff',
      lines: ['The snow came off the lake sideways, and the whole campus learned to walk bent over.', 'Somebody always ran across the quad in the first storm, for luck.'],
      m: [['me', 'the walk up the hill to class takes eleven minutes. nine if you’re late, which I always am.'], ['me', '(a little sun drawn in the corner, the way she always draws them)'],
        ['me', 'the snow here comes sideways. I bought the wrong boots.'], ['me', 'someone left a coffee outside my door. two sugars. he knows.'], ['me', 'don’t forget the hill.']] },
    incheon: { id: 'wb-echo-incheon', w: ['a harbor', 'tides', 'a house'], name: 'The Tide Tables', au: 'S. Han', rar: 'e', nights: 3, stats: { kindness: 4 }, echo: 'incheon', bc: '#1c1414', bt: '#e9e0c8', // Dec 13 2026 (Kat's answers) (American spelling)
      lines: ['At low tide the whole bay was mud, and you could walk out to where the boats had been.', 'The old houses on the hill faced the water, every one.'],
      m: [['me', 'low tide at 4:12. you can walk out to where the boats were.'], ['me', '(a little sun drawn in the corner, the way she always draws them)'],
        ['me', 'the steps up to the old houses: 112. I counted twice.'], ['me', 'the harbor smells like diesel and something frying. I miss it and I’m in it.'], ['me', 'don’t forget the tide.']] }, // Dec 13 2026 (Kat's answers) (American spelling)
    seoul: { id: 'wb-echo-seoul', w: ['a school', 'a vote', 'winter'], name: 'Student Body', au: 'Y. Kim', rar: 'e', nights: 3, stats: { charm: 4 }, echo: 'seoul', bc: '#2a2a2a', bt: '#f6efe9',
      lines: ['The council room had one window, and the radiator under it knocked like someone asking to come in.', 'Every vote was close. Every one.'],
      m: [['me', 'the radiator in the council room knocks like it wants in.'], ['me', '(a little sun drawn in the corner, the way she always draws them)'],
        ['me', 'every vote is close. every single one.'], ['me', 'the snack bar says it closes at 4:30. it lies.'], ['me', 'don’t forget the room.']] }
  };
  // C: tonight's note, built from today. {spot} = where she was after school.
  const C_LINES = {
    well: ['you went down again last night. further than you meant to. go to sleep.', 'you came in after the clocks stopped last night. your shoes are still by the door.'],
    act: ['you were at {spot} after school. you stood outside a minute before you went in.', '{spot}, after school. you looked back once, at the corner.'],
    link: ['you weren’t alone after school. you laughed at something that wasn’t that funny.', 'someone walked you partway home today. you didn’t look back. they did.'],
    job: ['you worked late today. you counted the till twice and it was right both times.'],
    club: ['you stayed after school. the corridor lights were off when you left.'],
    wet: ['you didn’t take an umbrella. you never do. your hair’s still wet.'],
    any: ['you read this page twice tonight. you’re reading it again now.', 'the lamp in your room is the only one on in the building. it usually is.', 'you put the book down at the end of every chapter and then you pick it up. we know.']
  };
  const BOOK = {};
  BOOKS.concat(Object.values(ECHOES)).forEach(b => { BOOK[b.id] = b; });
  window.FEMC_EQX_WRAPPED = { RARITY, HANDS, BOOKS, ECHOES, ECHO_FROM, C_LINES, BOOK, art: { covers: {} } };

  /* ── Helpers ── */
  const G = () => window.FemcGame;
  const S = () => { try { return G().S; } catch (e) { return null; } };
  const UI = () => window.FemcGameUI;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const still = () => document.documentElement.classList.contains('eqx-still') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function roll(...parts) {
    let h = 2166136261; const s = parts.join(':');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }
  const mem = { echo: null, c: false, pending: null };
  function st() {
    const s = S(); if (!s) return null;
    const x = (s.eqxWb && typeof s.eqxWb === 'object') ? s.eqxWb : (s.eqxWb = {});
    if (!x.c || typeof x.c !== 'object') x.c = { last: -999, n: 0, notes: {} };
    if (!x.c.notes) x.c.notes = {};
    if (!Array.isArray(x.prev)) x.prev = [];
    return x;
  }
  const owned = id => (S()?.books?.owned || []).includes(id);
  const done = id => (S()?.books?.done || []).includes(id);
  const dayOf = md => G().dayOf(md);
  const weekNo = () => Math.floor((S().day + 1) / 7);
  const lived = () => { try { return (CFG.answers && CFG.answers.lived && CFG.answers.lived()) || []; } catch (e) { return []; } };
  const need = b => Math.max(1, b.nights - (G().perkOn && G().perkOn('speedReader') ? 1 : 0));
  const statLine = st0 => Object.entries(st0 || {}).map(([k, v]) => `${(G().D.stats.stats[k] || {}).name || k} +${v}`).join(', ');
  const itemName = k => ((G().D.battle.items || {})[k] || {}).name || k;
  const linkName = id => { const l = G().LINKS[id]; return (l && (l.short || l.name)) || id; };
  const fanOk = id => { try { const g = G(), l = id && g.LINKS[id]; return !!(l && g.isMet(id) && !g.flag(`dead.${id}`) && !(l.closes && g.S.day >= g.dayOf(l.closes))); } catch (e) { return false; } }; // Dec 13 2026 (Kat's answers) (a closed link, Mrs. Oka after 12/21, is no fan either)
  function bonusText(b, known) {
    const parts = [`${statLine(b.stats)} over ${b.nights} evenings`];
    if (b.rar === 'u' || b.rar === 'r') parts.push(known && fanOk(b.fan) ? `+1 ♪ ${linkName(b.fan)}` : '+1 ♪ with someone who’d like it');
    if (b.item) parts.push(Object.entries(b.item).map(([k, n]) => `${itemName(k)}${n > 1 ? ` ×${n}` : ''} for the Well`).join(', '));
    if (b.echo) parts.push('and something else');
    return parts.join(' · ');
  }

  // A wrapped book she owns is a book the engine knows (FEMC_GAME_PLACES.books), from the moment she owns it.
  function ensureBooks() {
    const s = S(), P = G() && G().D && G().D.places; if (!s || !P || !Array.isArray(P.books)) return;
    (s.books.owned || []).forEach(id => {
      const b = BOOK[id]; if (!b || P.books.some(x => x.id === id)) return;
      P.books.push({ id, name: b.name, price: RARITY[b.rar].price, nights: b.nights, stats: { ...b.stats }, wrapped: true });
    });
  }
  function revealed(b) {
    const s = S(); if (!s) return 0;
    if (done(b.id)) return b.m.length;
    const p = (s.books.progress || {})[b.id] || 0;
    return Math.min(b.m.length, Math.round(b.m.length * p / need(b)));
  }

  /* ── The weekly parcels ── */
  function echoDue() {
    const s = S(); if (!s) return null;
    if (mem.echo && ECHOES[mem.echo] && !owned(ECHOES[mem.echo].id)) return ECHOES[mem.echo];
    const L = lived().filter(p => ECHOES[p]);
    for (let i = 0; i < L.length && i < ECHO_FROM.length; i++) {
      const e = ECHOES[L[i]];
      if (owned(e.id)) continue;
      return s.day >= dayOf(ECHO_FROM[i]) ? e : null; // in order: the next one waits for its season
    }
    return null;
  }
  function draw(n) {
    const s = S(), x = st(), run = s.runId || 'run';
    let cand = BOOKS.filter(b => !owned(b.id) && (!b.from || s.day >= dayOf(b.from)));
    const out = [];
    for (let i = 0; i < 4 && cand.length; i++) {
      const wt = cand.map(b => RARITY[b.rar].w * (x.prev.includes(b.id) ? 0.35 : 1));
      let t = roll(run, 'wb', n, i) * wt.reduce((a, v) => a + v, 0), k = 0;
      while (k < cand.length - 1 && (t -= wt[k]) > 0) k++;
      out.push(cand[k].id); cand = cand.filter((_, j) => j !== k);
    }
    return out;
  }
  function parcels() {
    const x = st(); if (!x) return [];
    const n = weekNo();
    if (!x.wk || x.wk.n !== n) { if (x.wk) x.prev = x.wk.ids.filter(id => !owned(id)); x.wk = { n, ids: draw(n) }; G().saveQuiet ? G().saveQuiet() : G().save(); }
    const e = echoDue();
    return x.wk.ids.concat(e && !x.wk.ids.includes(e.id) ? [e.id] : []);
  }
  function unwrap(id) {
    const s = S(), b = BOOK[id]; if (!s || !b || owned(id)) return false;
    const p = RARITY[b.rar].price; if (s.yen < p) return false;
    G().addYen(-p); s.books.owned.push(id); ensureBooks(); G().save();
    return true;
  }

  /* ── Reading: tonight's notes, C, the extras on the last night ── */
  function cNote() {
    const s = S(), g = G(), d = s.day, sp = s.spent || {};
    const pick = (k, sub) => { const L = C_LINES[k]; return L[Math.floor(roll(s.runId || 'run', d, 'wbcl', k) * L.length)].replace('{spot}', sub || ''); };
    const y = sp[`${d - 1}-evening`];
    if (y === 'tartarus' || y === 'op') return pick('well');
    const tag = sp[`${d}-after`] || sp[`${d}-afternoon`] || '';
    if (/^act:/.test(tag)) { const a = g.actById(tag.slice(4)); const spot = a ? (a.spot || (g.areaById(a.area) || {}).name || '') : ''; if (spot) return pick('act', spot); }
    if (/^job:/.test(tag)) return pick('job');
    if (/^club:/.test(tag)) return pick('club');
    if (tag && g.LINKS[tag]) return pick('link');
    try { if (g.wet()) return pick('wet'); } catch (e) {}
    return pick('any');
  }
  function cOk(b, before) {
    if (b.echo || !before) return false;
    if (mem.c) return true;
    const s = S(), x = st(), d = s.day;
    if (d < dayOf('6/1') || d - x.c.last < 40 || x.c.n >= 3) return false;
    if (s.eqxWrong && s.eqxWrong.armed && s.eqxWrong.armed.d === d) return false;
    return roll(s.runId || 'run', d, 'wbc') < 0.1;
  }
  function afterRead(b, before, r) {
    const s = S(), x = st(), g = G(), out = { b, from: before, to: revealed(b), c: null, finished: !!r.finished, extras: [] };
    if (cOk(b, before)) {
      out.c = cNote(); (x.c.notes[b.id] ||= []).push({ d: s.day, t: out.c });
      x.c.last = s.day; x.c.n++; mem.c = false; s.flags['wb.c'] = true;
    }
    if (r.finished) {
      if ((b.rar === 'u' || b.rar === 'r') && fanOk(b.fan) && g.bond(b.fan, 1)) out.extras.push(`She folds the corner of a page for ${linkName(b.fan)}. +1 ♪`);
      if (b.item) { g.effect({ item: b.item }); out.extras.push(`Tucked in the back: ${Object.entries(b.item).map(([k, n]) => `${itemName(k)}${n > 1 ? ` ×${n}` : ''}`).join(', ')}. For the Well.`); }
      if (b.echo) s.flags[`wb.echo-${b.echo}`] = true;
    }
    g.save();
    return out;
  }
  function beat(p) {
    const s = S(), v = (L) => L[Math.floor(roll(s.runId || 'run', s.day, 'wbb') * L.length)];
    if (p.c) return 'There was one more note than there should have been, and the ink on it hadn’t dried.';
    if (p.b.echo) return p.to > p.from ? v(['The margins were in her handwriting again. She checked the inside cover for a name, the way she had the first night, and there still wasn’t one.', 'She knew the hand in the margin before she read a word of it, the way you know your own voice on a recording and hate it a little.']) : '';
    if (p.to > p.from) return v(['Someone had read this before her, and they’d left pencil all down the margin of tonight’s chapter, so she read that first, which was its own kind of review.', 'She found the next note before she found her place, and read it twice, and then felt strange about reading a stranger twice.', 'The margins had more to say than the chapter did. She let them.']);
    return '';
  }

  /* ── Drawing: parcels, covers, spines, the page ── */
  // Dec 13 2026 (wiring): Kat's cover art (art batch 247) when its picture has loaded (art.covers[id], filled by loadArt);
  // otherwise the drawn CSS cover as before. The title and author stay in the markup (hidden under the art) for screen readers.
  const cover = (b, cls = '') => { const a = window.FEMC_EQX_WRAPPED.art.covers[b.id];
    return `<span class="wb-cover ${cls}${a ? ' art' : ''}" style="--bc:${b.bc};--bt:${b.bt}${a ? `;background-image:url('${a}')` : ''}"><b>${esc(b.name)}</b><small>${esc(b.au)}</small></span>`; };
  // Dec 13 2026 (wiring): wb-r-<rarity> picks the parcel picture (html.wb-art-parcel, wrapped-books.css); the echo is a twine one.
  const paper = b => `<span class="wb-paper wb-r-${b.echo ? 'c' : b.rar}${b.echo ? ' echo' : ''}" style="--str:var(--wb-str-${b.rar})"><i class="wb-str-h"></i><i class="wb-str-v"></i>${b.w.map(t => `<span>${esc(t)}</span>`).join('')}<em>¥${RARITY[b.rar].price}</em></span>`;
  function noteHtml(n, fresh, i) {
    const hand = n[0];
    return `<div class="wb-mg wb-h-${hand}${fresh ? ' new' : ''}" style="--r:${(i % 3) - 1}.${(i * 7) % 9}deg">${esc(n[1])}</div>`;
  }
  function pageHtml(b, freshFrom = 99, cnew = false) {
    const n = revealed(b), cs = (st().c.notes[b.id] || []);
    let h = `<div class="wb-page">${b.lines.map(l => `<p>${esc(l)}</p>`).join('')}`;
    for (let i = 0; i < n; i++) h += noteHtml(b.m[i], i >= freshFrom, i);
    cs.forEach((c, i) => { h += `<div class="wb-mg wb-h-new${cnew && i === cs.length - 1 ? ' new' : ''}" title="New ink">${esc(c.t)}</div>`; });
    if (!n && !cs.length) h += `<p class="wb-hint">(The margins are full of somebody else’s pencil. Read it in the evening to see.)</p>`;
    return h + '</div>';
  }
  const NORMAL_COL = [['#7a1c2a', '#f6efe9'], ['#1c3a5a', '#e9e0c8'], ['#3a5a2a', '#f3e6cf'], ['#5a3a1e', '#f3e6cf'], ['#2a2a2a', '#ffd36b'], ['#c9a26a', '#2a1208']];
  function anyBook(id) {
    const b = BOOK[id]; if (b) return b;
    const n = G().bookById(id); if (!n) return null;
    const c = NORMAL_COL[Math.floor(roll(id) * NORMAL_COL.length)];
    return { id, name: n.name, au: 'Bookworms', nights: n.nights, stats: n.stats, bc: c[0], bt: c[1], plain: true };
  }

  /* ── The wrapped shelf (Bookworms) ── */
  function openWrapped(onClose) {
    const ui = UI(); if (!ui || !S()) return;
    let sel = -1, anim = null;
    const o = ui.overlay(`<div class="wb"><div class="wb-head"><div><p class="g-kicker">Bookworms · the wrapped shelf</p><h2>Pick a parcel<small>Three words on the paper. That’s all you get.</small></h2></div><button type="button" class="g-btn small" data-close>Back</button></div>
      <div class="wb-body"><div class="wb-shelf" role="list"></div><div class="wb-side"></div></div>
      <p class="g-note small wb-foot"></p></div>`, 'eqx-wb-ov', onClose);
    const render = () => {
      const ids = parcels(), s = S();
      const sh = o.el.querySelector('.wb-shelf');
      sh.innerHTML = ids.length ? ids.map((id, i) => { const b = BOOK[id], mine = owned(id); return `<button type="button" role="listitem" class="wb-pk${mine ? ' open' : ''}${b.echo ? ' echo' : ''}${i === sel ? ' sel' : ''}${anim === id ? ' tearing' : ''}" data-i="${i}" aria-label="${mine ? esc(b.name) : esc(b.w.join(', '))}">${cover(b)}${mine && anim !== id ? '<s class="wb-mine">Yours</s>' : paper(b)}</button>`; }).join('')
        : `<p class="wb-empty">“That’s every one of them, dear. You’ve had them all.” The wrapped shelf is bare wood.</p>`;
      const b = BOOK[ids[sel]], side = o.el.querySelector('.wb-side');
      if (!b) side.innerHTML = `<p class="wb-k">${ids.length} parcel${ids.length === 1 ? '' : 's'} this week</p><p class="wb-fx">Each one is a real book underneath, read in the evening like the others. They’re secondhand, so they come with someone else in them.</p><p class="wb-fx small">String: <i class="wb-dot" style="--str:var(--wb-str-c)"></i> twine · <i class="wb-dot" style="--str:var(--wb-str-u)"></i> red · <i class="wb-dot" style="--str:var(--wb-str-r)"></i> black.</p>`;
      else if (!owned(b.id)) side.innerHTML = `<p class="wb-k">Wrapped · ${esc(RARITY[b.rar].name)}</p><h3>${b.w.map(esc).join(' · ')}</h3><p class="wb-fx">${b.echo ? 'The words are in red ink. The handwriting is familiar, and she can’t say why.' : 'Book-shaped. Tied with string. It could be anything, within reason.'}</p>
        <div class="wb-acts"><button type="button" class="g-btn pink" data-unwrap${s.yen < RARITY[b.rar].price ? ' disabled' : ''}>Unwrap (¥${RARITY[b.rar].price.toLocaleString()})</button></div>`;
      else side.innerHTML = `<p class="wb-k">Unwrapped · ${done(b.id) ? 'finished' : `${(s.books.progress[b.id] || 0)} of ${b.nights} evenings read`}</p><h3>${esc(b.name)}</h3><p class="wb-fx"><b>${esc(bonusText(b, true))}</b> · by ${esc(b.au)}</p>${pageHtml(b)}<p class="g-note small">Read it at the dorm in the evening.</p>`;
      o.el.querySelector('.wb-foot').textContent = `Wallet ¥${s.yen.toLocaleString()} · new parcels on Sunday.`;
      sh.querySelectorAll('[data-i]').forEach(x => x.addEventListener('click', () => { sel = +x.dataset.i; G().sfx && G().sfx('femc-hover'); render(); }));
      const ub = side.querySelector('[data-unwrap]');
      if (ub) ub.addEventListener('click', () => {
        if (!unwrap(b.id)) return;
        G().sfx && G().sfx('femc-click');
        anim = b.id; render();
        setTimeout(() => { anim = null; render(); }, still() ? 50 : 950);
        const yen = document.querySelector('.g-shop-ov .g-shop-yen'); if (yen) yen.textContent = `¥${S().yen.toLocaleString()}`;
      });
    };
    render();
    return o;
  }

  /* ── The margin card after an evening's reading ── */
  function marginCard(p, done0) {
    const ui = UI(); if (!ui) return done0();
    const b = p.b;
    const end = p.finished ? `<p class="wb-end">${b.echo ? 'She closes it and holds it for a long time. It goes on her shelf, spine in.' : p.c ? 'Finished. It goes on her shelf. She didn’t tell anyone where she went today.' : 'Finished. It goes on her shelf.'}</p>${p.extras.map(t => `<p class="wb-extra">${esc(t)}</p>`).join('')}` : '';
    ui.overlay(`<div class="wb wb-card"><p class="g-kicker">Evening · ${esc(b.name)}</p><h2>${p.c ? 'The notes keep going' : b.echo ? 'In her own hand' : 'In the margins'}<small>${esc(b.au)} · ${p.finished ? 'finished' : `${S().books.progress[b.id] || 0} of ${b.nights} evenings`}</small></h2>
      ${pageHtml(b, p.from, !!p.c)}${end}<div class="g-row"><button type="button" class="g-btn" data-shelf>Your shelf</button><button type="button" class="g-btn pink" data-close>Close the book</button></div></div>`, 'eqx-wb-ov eqx-wb-cardov', done0)
      .el.querySelector('[data-shelf]').addEventListener('click', () => openShelf(b.id));
  }

  /* ── The shelf ── */
  function shelfCount() {
    const s = S(), normal = G().D.places.books.filter(b => !b.wrapped).map(b => b.id);
    const all = normal.concat(BOOKS.map(b => b.id), lived().filter(p => ECHOES[p]).map(p => ECHOES[p].id));
    return { n: all.filter(id => s.books.done.includes(id)).length, total: all.length };
  }
  function openShelf(focus) {
    const ui = UI(); if (!ui || !S()) return;
    let tab = 'shelf', sel = focus || null;
    const o = ui.overlay(`<div class="wb wb-shelfv"><div class="wb-head"><div><p class="g-kicker">Iwatodai Dorm · Solar’s room</p><h2>Your shelf<small class="wb-count"></small></h2></div><button type="button" class="g-btn small" data-close>Back</button></div>
      <div class="g-row wb-tabs"></div><div class="wb-shelfbody"></div></div>`, 'eqx-wb-ov');
    const render = () => {
      const s = S(), c = shelfCount();
      o.el.querySelector('.wb-count').textContent = `${c.n} / ${c.total} read`;
      const anyHand = BOOKS.some(b => owned(b.id) && b.m.slice(0, revealed(b)).some(n => HANDS[n[0]]));
      o.el.querySelector('.wb-tabs').innerHTML = `<button type="button" class="g-chip${tab === 'shelf' ? ' on' : ''}" data-tab="shelf">The shelf</button>${anyHand ? `<button type="button" class="g-chip${tab === 'hands' ? ' on' : ''}" data-tab="hands">The hands</button>` : ''}`;
      const body = o.el.querySelector('.wb-shelfbody');
      if (tab === 'hands') {
        const rows = {};
        BOOKS.forEach(b => { if (!owned(b.id)) return; b.m.slice(0, revealed(b)).forEach(n => { if (HANDS[n[0]]) (rows[n[0]] ||= []).push({ at: n[2] || 0, t: n[1], b }); }); });
        body.innerHTML = `<p class="g-note small">The same handwriting turns up in more than one book. Here it is in order, as far as she can tell.</p>` + Object.keys(HANDS).filter(h => rows[h]).map(h => `<section class="wb-hand"><h4><i class="wb-sw wb-h-${h}">Aa</i>${esc(HANDS[h].name)} <small>${esc(HANDS[h].sign)} · ${esc(HANDS[h].about)}</small></h4>${rows[h].sort((a, b) => a.at - b.at).map((r, i) => `<div class="wb-hrow">${noteHtml([h, r.t], false, i)}<button type="button" class="wb-from" data-book="${r.b.id}">${esc(r.b.name)}</button></div>`).join('')}</section>`).join('');
      } else {
        const fin = s.books.done.map(anyBook).filter(Boolean), desk = s.books.owned.filter(id => !s.books.done.includes(id)).map(anyBook).filter(Boolean);
        const spine = b => `<button type="button" class="wb-spine${BOOK[b.id] ? ' wrapped' : ''}${b.echo ? ' echo' : ''}${sel === b.id ? ' sel' : ''}" data-book="${b.id}" style="--bc:${b.bc};--bt:${b.bt};--h:${78 + Math.floor(roll(b.id, 'h') * 20)}%;--str:var(--wb-str-${b.rar || 'c'})" aria-label="${esc(b.name)}"><span>${esc(b.name)}</span></button>`;
        const rowsOf = (L, n) => { const r = []; for (let i = 0; i < L.length; i += n) r.push(L.slice(i, i + n)); return r; };
        const pick = sel && anyBook(sel);
        body.innerHTML = `<div class="wb-case">${(fin.length ? rowsOf(fin, 14) : [[]]).map(r => `<div class="wb-plank">${r.map(spine).join('') || '<p class="wb-empty">Nothing finished yet. The shelf is just a shelf.</p>'}</div>`).join('')}</div>
          ${desk.length ? `<p class="wb-k">On the desk, not finished</p><div class="wb-desk">${desk.map(b => `<button type="button" class="wb-flat" data-book="${b.id}" style="--bc:${b.bc};--bt:${b.bt}">${esc(b.name)}</button>`).join('')}</div>` : ''}
          ${pick ? `<div class="wb-detail">${cover(pick, 'big')}<div><p class="wb-k">${pick.plain ? 'From the shelves at Bookworms' : pick.echo ? 'Wrapped · red ink' : `Wrapped · ${esc(RARITY[pick.rar].name)} · “${pick.w.map(esc).join(' · ')}”`}</p><h3>${esc(pick.name)}</h3>
            <p class="wb-fx"><b>${esc(pick.plain ? `${statLine(pick.stats)} over ${pick.nights} evenings` : bonusText(pick, true))}</b> · ${done(pick.id) ? 'finished' : `${s.books.progress[pick.id] || 0} of ${pick.nights} evenings read`}</p>
            ${pick.plain ? '<p class="g-note small">Nobody wrote in this one.</p>' : pageHtml(pick)}</div></div>` : '<p class="g-note small">Tap a spine to take it down.</p>'}`;
      }
      o.el.querySelectorAll('[data-tab]').forEach(x => x.addEventListener('click', () => { tab = x.dataset.tab; render(); }));
      o.el.querySelectorAll('[data-book]').forEach(x => x.addEventListener('click', () => { sel = x.dataset.book; tab = 'shelf'; G().sfx && G().sfx('femc-hover'); render(); const d = o.el.querySelector('.wb-detail'); if (d && d.scrollIntoView) d.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); }));
    };
    render();
    return o;
  }

  /* ── The doors: Bookworms, the evening screen, the menu's Items tab ── */
  function doors() {
    try {
      const s = S(); if (!s) return;
      document.querySelectorAll('.g-shop-ov').forEach(ov => {
        if (ov.querySelector('.eqx-wb-door')) return;
        const h = ov.querySelector('.g-st-head h2'); if (!h || !/^Bookworms/.test(h.textContent || '')) return;
        const top = ov.querySelector('.g-shop-top'); if (!top) return;
        const n = parcels().filter(id => !owned(id)).length;
        top.insertAdjacentHTML('afterend', `<button type="button" class="eqx-wb-door"><span class="wb-mini">${'<i></i>'.repeat(Math.min(5, Math.max(1, n)))}</span><span><b>The wrapped shelf</b><small>${n ? `${n} parcel${n === 1 ? '' : 's'} in brown paper this week · ¥400–800` : 'All taken this week. New ones on Sunday.'}</small></span></button>`);
        ov.querySelector('.eqx-wb-door').addEventListener('click', () => openWrapped(() => { const d = ov.querySelector('.eqx-wb-door'); if (d) d.remove(); doors(); }));
      });
      const nights = document.querySelector('.g-dorm .g-nights');
      if (nights && !nights.querySelector('.eqx-wb-shelfbtn') && s.books.owned.length) {
        const c = shelfCount();
        nights.insertAdjacentHTML('beforeend', `<button type="button" class="g-night eqx-wb-shelfbtn"><b>Your shelf</b><small>${c.n} / ${c.total} read · doesn’t use the evening</small></button>`);
        nights.querySelector('.eqx-wb-shelfbtn').addEventListener('click', () => openShelf());
      }
      document.querySelectorAll('.g-col h3').forEach(h3 => {
        if (h3.textContent !== 'Books' || h3.querySelector('.eqx-wb-menu') || !s.books.owned.length) return;
        h3.insertAdjacentHTML('beforeend', ' <button type="button" class="g-btn small eqx-wb-menu">Open the shelf</button>');
        h3.querySelector('.eqx-wb-menu').addEventListener('click', e => { e.stopPropagation(); openShelf(); });
      });
    } catch (e) { console.error('wrapped-books.js', e); }
  }

  /* ── Install ── */
  /* Dec 13 2026 (wiring): Kat's wrapped-book art (EQUINOX-ART-TODO 51, art batch 247; tools/equinox-art-247.py). Its list,
     art/books/index.js (EQX_BOOKS_ART), is loaded here (no tag on the page). Each picture is preloaded; only one that loads is
     used: a cover goes into art.covers (cover() draws it), the parcels / page / bookcase each switch on an html class
     (wb-art-parcel, wb-art-page, wb-art-case) that wrapped-books.css reads. Anything missing keeps the drawn CSS version.
     covers-2 (books 13-24) and wb-harbour aren't cut yet (Kat's Photoshop fixes), so those stay drawn. */
  const ART_DIR = 'assets/femc/equinox/art/books/';
  function loadArt() {
    if (loadArt.done) return; loadArt.done = true;
    const use = A => {
      if (!A) return;
      const q = `?v=${A.v || 1}`, root = document.documentElement;
      const pre = (src, ok) => { const im = new Image(); im.onload = ok; im.src = src; };
      (A.covers || []).forEach(id => { if (BOOK[id]) pre(ART_DIR + id + '.webp' + q, () => { window.FEMC_EQX_WRAPPED.art.covers[id] = ART_DIR + id + '.webp' + q; }); });
      const parcels = A.parcels || []; let n = 0;
      parcels.forEach(k => pre(ART_DIR + 'parcel-' + k + '.webp' + q, () => { if (++n === parcels.length) root.classList.add('wb-art-parcel'); }));
      if (A.page) pre(ART_DIR + 'page.webp' + q, () => root.classList.add('wb-art-page'));
      if (A.bookcase) pre(ART_DIR + 'bookcase.webp' + q, () => root.classList.add('wb-art-case'));
    };
    if (window.EQX_BOOKS_ART) return use(window.EQX_BOOKS_ART);
    const sc = document.createElement('script'); sc.src = ART_DIR + 'index.js?v=247'; sc.onload = () => use(window.EQX_BOOKS_ART);
    document.head.appendChild(sc);
  }

  function install() {
    const g = G(), SC = window.FemcScene;
    if (!g || !SC || !g.readTonight) return false;
    if (g.readTonight.__wb) return true;
    if (!document.querySelector('link[data-eqx-wb]')) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'assets/femc/equinox/wrapped-books.css?v=2'; l.dataset.eqxWb = '1';
      document.head.appendChild(l);
    }
    loadArt(); // Dec 13 2026 (wiring)
    ensureBooks();
    g.onChange(kind => { if (kind !== 'toast') ensureBooks(); });
    const origRead = g.readTonight;
    const read = function () {
      ensureBooks();
      const s = S(), id = s.books.reading || s.books.owned.find(x => !s.books.done.includes(x)), b = BOOK[id];
      const before = b ? revealed(b) : 0;
      const r = origRead.apply(this, arguments);
      if (r && b) { try { mem.pending = { ...afterRead(b, before, r), at: Date.now() }; } catch (e) { console.error('wrapped-books.js', e); } }
      return r;
    };
    read.__wb = true; g.readTonight = read;
    const origPlay = SC.play;
    const play = function (opts) {
      const p = mem.pending;
      if (p && Date.now() - p.at < 3000 && opts && /^Iwatodai Dorm/.test(opts.place || '') && Array.isArray(opts.scene)) {
        mem.pending = null;
        const line = beat(p), done0 = opts.onDone;
        opts = { ...opts, scene: line ? opts.scene.concat([{ n: line }]) : opts.scene, onDone: (...a) => marginCard(p, () => (done0 ? done0(...a) : undefined)) };
      }
      return origPlay.call(this, opts);
    };
    play.__seen = origPlay.__seen; play.__wb = true; SC.play = play;
    let q = 0;
    new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; doors(); }); }).observe(document.body, { childList: true, subtree: true });
    doors();
    return true;
  }
  if (!install() && typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', install);

  /* ── Debug ── */
  window.__eqxWb = {
    state: () => ({ wb: JSON.parse(JSON.stringify(st())), parcels: parcels(), echo: (echoDue() || {}).id || null, shelf: shelfCount(), lived: lived() }),
    give: a => {
      const s = S(), ids = typeof a === 'string' ? [a] : BOOKS.filter(b => !owned(b.id)).sort((x, y) => roll(x.id, Date.now()) - roll(y.id, Date.now())).slice(0, a || 1).map(b => b.id);
      ids.forEach(id => { if (BOOK[id] && !owned(id)) s.books.owned.push(id); }); ensureBooks(); G().save(); return ids;
    },
    restock: () => { const x = st(); x.wk = null; return parcels(); },
    finish: id => {
      const s = S(), b = BOOK[id] || G().bookById(id); if (!b) return 'no such book';
      if (!owned(id)) s.books.owned.push(id); ensureBooks();
      if (done(id)) return 'already finished';
      s.books.progress[id] = b.nights; s.books.done.push(id); if (s.books.reading === id) s.books.reading = null; G().addStats(b.stats);
      const r = BOOK[id] ? afterRead(BOOK[id], 0, { finished: true }) : null; G().save(); return r ? r.extras : 'finished';
    },
    echo: place => { mem.echo = ECHOES[place] ? place : null; return mem.echo ? ECHOES[place].id : 'syracuse | incheon | seoul'; },
    c: () => { mem.c = true; return 'the next evening read of a wrapped book (with a note showing) is a C night'; },
    shelf: () => openShelf(), wrapped: () => openWrapped(),
    reset: () => { const s = S(); delete s.eqxWb; ['wb.c', 'wb.echo-syracuse', 'wb.echo-incheon', 'wb.echo-seoul'].forEach(k => delete s.flags[k]); G().save(); return 'cleared'; }
  };
})();
