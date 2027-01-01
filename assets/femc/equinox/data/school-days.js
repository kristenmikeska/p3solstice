/* Persona 3: Equinox · School days (Nov 27 2026): short moments of the OTHER exchange students' own school lives at Gekkoukan,
   so every arrival visibly has a day of their own (Haechan's are data/haechan-school.js). Kat's ruling (EQUINOX-PLAN.md
   "Everyone's days"): every arrival from the novels is a Kirijo exchange student ("the Kirijo exchange programme", a small gold
   Kirijo pin, teachers don't ask); 3-F is Solar, Haechan, Yukari, Junpei, Fuuka, Aigis, Hanni, Hyein, Minji; the rest of the
   arrivals are in other third-year classes, Eunchae and Niki are second-years; Jungwon keeps his student-council seat.
   Each event is one person or group in their own life with Solar passing through. Format: assets/femc/game/scene.js; events:
   core.js dueEvent (morning / lunch / after slots, school days only). Ids `eqx-sd-*`. Loads after the acts, story-between-*.js
   and haechan-school.js (any order works: every event is dated; none shares a date+slot with another event).
   No operations, no act card, no tallies, no asks, no rank or route changes: every choice sets an `eqx-sd-*` flag at most
   (data/flags.js `cosmetic`, "School days"; only this file reads them). Nobody appears before their first school day
   (4/6 arrivals 4/15, LE SSERAFIM 6/28, Mark 7/1, Danielle 7/7, Jaemin and Chenle 7/14, the trio and Sunoo 7/20, the Hate
   Club 9/1), in hospital or away; the route dead are gated with the acts' flags.
   Events (23):
     eqx-sd-budget       4/21 Wed after     Gekkoukan High · Student Council Room   Jungwon's first full council meeting; item six
     eqx-sd-hems         4/22 Thu lunch     Gekkoukan High · Girls' Bathroom         Hyein takes up her skirt; Hanni knows every name
     eqx-sd-reel         5/12 Wed lunch     Gekkoukan High · Classroom 3-F           Minji films b-roll of 3-F after the knocking
     eqx-sd-hall-pass    5/14 Fri morning   Gekkoukan High · Hallway                 Jungwon on hall duty; Jihoon without a pass
     eqx-sd-liner        6/17 Thu lunch     Gekkoukan High · Girls' Bathroom         Cherry's eyeliner queue; "which middle school"
     eqx-sd-five-six     7/1  Thu after     Gekkoukan High · Empty Classroom         LE SSERAFIM rehearse on the fourth floor; the count
     eqx-sd-music-room   7/8  Thu after     Gekkoukan High · Music Room              Mark plays requests; never the station song
     eqx-sd-column       7/16 Fri lunch     Gekkoukan High · Stairwell               Danielle's rumours don't stick
     eqx-sd-first-last   7/20 Tue morning   Gekkoukan High · Gymnasium               the trio's first day is the closing ceremony
     eqx-sd-club-form    9/2  Thu lunch     Gekkoukan High · Fire Stairs             the four register as just "Club" (no chat-name joke)
     eqx-sd-corner       9/7  Tue lunch     Gekkoukan High · Library                 the Hanlim corner table; chairs turned from the well
     eqx-sd-second-years 9/16 Thu after     Gekkoukan High · Classroom 2-B           Eunchae and Niki; the second-years' wishes
     eqx-sd-bread-stall  9/28 Tue lunch     Gekkoukan High · Hallway                 after the bridge: Jaemin gives the bread away; Chenle listens
     eqx-sd-koromogae    10/1 Fri morning   Gekkoukan High · Front Gate              the winter uniform, worn their own way; Hyein pressed them all
     eqx-sd-hometown     10/21 Thu after    Gekkoukan High · Classroom 3-B           Sakura and Kazuha: "write about your hometown"
     eqx-sd-walkthrough  10/26 Tue after    Gekkoukan High · Third-Year Floor        Jungwon's festival safety walk; Mr. Kim's boxes
     eqx-sd-pin          11/16 Tue morning  Gekkoukan High · Front Gate              Sunghoon without his pin gets asked; Mitsuru's spares
     eqx-sd-parcels      12/2 Thu lunch     Gekkoukan High · Classroom 3-F           3-F brings things for Hyein through Hanni
     eqx-sd-listening    12/6 Mon after     Gekkoukan High · Arts Wing               Danielle listens to Mark from the corridor
     eqx-sd-count        12/20 Mon lunch    Gekkoukan High · Rooftop                 LE SSERAFIM on the winter roof; Mrs. Oka's lunches
     eqx-sd-cram         1/11 Tue lunch     Gekkoukan High · Classroom 3-A           Jaehyun tutors a classmate for the entrance tests
     eqx-sd-oni          2/2  Wed lunch     Gekkoukan High · Fire Stairs             the Club make Setsubun masks after the field
     eqx-sd-last-reel    2/25 Fri lunch     Gekkoukan High · Classroom 3-F           Minji's last b-roll of 3-F
   Timeline kept: Mrs. Oka is only a kind landlady here before 12/21 (her lunches and rice cakes, 12/20); the mothers are gone
   9/23-11/22 (9/28, 10/1, 10/26 speak of it); Mr. Kim moves into the dorm 10/26 (links/jungwon.js); Mr. Edogawa isn't shown;
   after 12/21 Mrs. Oka is never named in the present; nothing past 1/20 says who was kept except through the acts' flags.
   Reads: dead.shinjiro (10/26), dead.aigis (12/2, 2/25), dead.cherry / eqx-kept-cherry (2/2), dead.junpei / eqx-iori-dead
   (2/25), eqx-kept-minji / eqx-kept-hyein (2/25); its own eqx-sd-club-member (2/2) and eqx-sd-reel-filmed (2/25).
   Sets (cosmetic): eqx-sd-budget-happy; eqx-sd-hems-listed; eqx-sd-reel-filmed; eqx-sd-pass-given; eqx-sd-liner-asked;
     eqx-sd-five-six-watched; eqx-sd-music-request; eqx-sd-column-rumour; eqx-sd-first-last-stayed; eqx-sd-club-member;
     eqx-sd-corner-hanlim; eqx-sd-second-asked; eqx-sd-bread-split; eqx-sd-koromogae-thanked; eqx-sd-hometown-written;
     eqx-sd-walkthrough-helped; eqx-sd-pin-off; eqx-sd-parcels-name; eqx-sd-listening-request; eqx-sd-count-in;
     eqx-sd-cram-asked; eqx-sd-oni-joke; eqx-sd-last-reel-filmed.
   Invented here [INVENTED — confirm]: class letters (LE SSERAFIM's third-years in 3-B, Jaehyun in 3-A, Eunchae and Niki in
     2-B, Cherry and Jihoon two doors from 3-F); the Gekkoukan council (a ponytailed president, a second-year treasurer) and "item six",
     the courtyard sign nobody will put on a budget; Hyein's bathroom tailoring (the hem list) and her 4:30 a.m. pressing of
     eleven blazers on 10/1, Solar's cuffs; 3-F classmates Ayane, Mizuki, Saeki (Kondo is haechan-school.js's); Minji's
     twenty-two minutes of the guesthouse hall from 4/29 and her "b-roll" (31 minutes in May, 34 in February), watched the
     night of 2/24; Jungwon's red hall-duty armband; Jihoon calling her "Solar Kim" in the corridor; Cherry's eyeliner queue,
     her middle school (Wonmyeong, Gangseo) and the bike-shed cat Director; the fourth-floor empty classroom as LE SSERAFIM's
     school studio (sign IN USE in three languages) and Chaewon's head count including Solar ("six"); Eunchae's rabbit pen;
     Mark's music-room requests under the door and the folded note "Something you'd play for home" (no author); the
     first-years stop coming by December; Danielle's IWATODAI NEWS "gekkoukan edition" and rumours that are gone by the next
     morning; the principal's "stay close to home"; Niki crossing the gym; the Hate Club registering "Club" on the fire
     stairs, Solar as treasurer in the fifth box; the Hanlim corner table in the library, chairs turned from the courtyard,
     Niki's index-card tower; Eunchae's "Gekkoukan Unfiltered" and the second-years who wish for nothing; Jaemin's melon-bread
     "office hours" (Chenle's sign) and the closing-down sale after the bridge, a melon bread left on the well's lid; Sakura's
     three hometowns (Kagoshima, the one where she learned to talk for a living, the other girl's) and Kazuha's grandmother's
     street with a cat on the offering box; Jungwon's festival safety walk and the empty circle on his courtyard map;
     teachers asking a pinless Sunghoon who he is, Mitsuru's box of spare pins, "It's a very good letter"; Hanni's notebook of
     everyone who brought Hyein something; Chaewon's holiday rule (text awake and asleep) and her count of six on the empty
     roof; Kazuha's rice cake left for "the friend", cold; Hirano (3-A, baseball, Osaka) and Jaehyun's stopwatch answer; the
     Club's oni masks (Hyunsuk's yellow CLUB mask), the gated white cat-eared mask (dead.cherry) and Cherry's gloves
     (eqx-kept-cherry); Hyein back in school the second week of February (eqx-kept-hyein), long sleeves.
   Fences kept: no title of any book in dialogue or narration (Syracuse, Seoul, Hanlim, Incheon, Songdo only); no earthquake;
   no reveal of Mrs. Oka, the tiger or anyone's ask; the dead are spoken of only where their flags say so; Danielle's leverage
   and Mark's history stay unsaid; Jihoon's thread and Jungwon's romance untouched; Koromaru not here.
   Art (in, art batch 203, Nov 28): gekkoukan-girls-bathroom (4/22, 6/17; was school-hallway), gekkoukan-empty-classroom-dance
     (7/1; was gekkoukan-classroom-evening), gekkoukan-fire-stairs (9/2 and 2/2; were gekkoukanhigh-summer / rooftop-day-winter;
     one picture, September light, serves February too until a winter one exists). */
{
  const SCHOOL = 'school';

(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 4/21 · the budget ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-budget', date: '4/21', slot: 'after', consumes: true, title: 'any other business', place: 'Gekkoukan High · Student Council Room', time: 'After School',
    cast: { solar: 'Solar', jungwon: 'Jungwon' },
    scene: [
    { bg: 'gekkoukan-student-council', music: SCHOOL },
    { n: "3-F's club form was due on Wednesday, and Hanni had filled it in on Tuesday night at the dorm table in four colors of pen, and on Wednesday at the last bell she'd pressed it into Solar's hands and said *you're going past the council room anyway*, which wasn't true, and run for the station, which was." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The council room was on the third floor at the end of the corridor, past the trophy case nobody dusted, and its door was open a hand's width, and through the gap came the sound of a meeting that had been going on for forty minutes longer than anyone in it wanted." },
    { n: "She knocked on the frame. Nobody heard. She looked in.", sfx: 'knock' },
    { n: "Eight students round the long table, sleeves pushed up, the window behind them gone gold. The president at the head of it, a third-year girl with a ponytail and the expression of someone who'd been told the budget was a privilege. A second-year treasurer with a calculator he kept hitting like it owed him money. And halfway down the long side, very upright, with his blazer buttoned and a small gold pin on the left lapel, a ring binder open in front of him that was not the school's, because the school's were blue and his was black and had tabs, Yang Jungwon." },
    { n: "He'd been on the Gekkoukan student council for six days. Mitsuru had done it. Mitsuru had walked into the faculty office on the Monday before they started, with the folder with the tab that said *Exchange students*, and come out with a seat for him, and the president had been told he was *an experienced council member from a partner school* and had decided, visibly, to be grateful rather than suspicious, which was the same decision the whole school had made about all of them." },
    { n: "In Seoul he'd sat at a table like this one for two years, at Hanlim, with a gavel he never used and a ballot box everybody remembered. Solar could tell by the way he sat. He sat like the table was his and he was being very polite about it." },
    { s: 'jungwon', f: 'neutral', t: "Sorry. Item six. The courtyard. The sign's been there since the eighth. Nobody's put in a request for it, so nobody knows whose budget it's on. Facilities says it's ours. We say it's facilities'." },
    { n: "The treasurer stopped hitting the calculator. The president looked at the agenda, and then out of the window, which faced the other way, at the hill, and then back at the agenda." },
    { n: "Nobody at the table said the word {!well!}. Solar watched them not say it. It went round the table like a dish nobody wanted, each of them looking at it and passing it on, a second-year girl, the boy who ran the noticeboards, the vice president, who cleared his throat and said that the sign was a safety matter and safety matters went to the faculty, and the president said yes, that was right, the faculty, and wrote *faculty* in the margin and underlined it twice, and moved on to item seven, which was the vending machine." },
    { n: "Jungwon wrote something in his binder. Small, neat. Then he looked up, the way he did, as if he'd felt her in the doorway the whole time and had been waiting for the item to finish before he was allowed to notice." },
    { s: 'jungwon', f: 'neutral', t: "Excuse me. One minute. A form from 3-F." },
    { n: "He got up and came to the door, and took the form, and read it standing there, the whole thing, every color, while behind him the meeting argued about the price of milk tea." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'jungwon', f: 'neutral', t: "Hanni did this. It has a budget. Nobody's form has had a budget. She's costed the tape." },
    { s: 'solar', f: 'neutral', t: "She costs everything." },
    { s: 'jungwon', f: 'neutral', t: "I know. I'm going to use it as an example. They'll hate me. That's fine. It's my sixth day. They already think I'm the transfer who reads the minutes." },
    { choose: [
      { t: "You moved on from the sign fast.", then: [
        { n: "He didn't look back at the table. He looked at the form." },
        { s: 'jungwon', f: 'serious', t: "I didn't. They did. I asked three times. Every time I ask, somebody writes *faculty* and we go on to milk tea. I've started counting how long it takes. The first time it was a minute. Today it was nine seconds." },
        { s: 'jungwon', f: 'neutral', t: "...At home, if a thing was on the agenda, it was on the agenda. Here it's on the agenda and then it isn't, and {_nobody remembers taking it off_}." }
      ] },
      { t: "You look happy. In there.", flag: 'eqx-sd-budget-happy', then: [
        { s: 'jungwon', f: 'flustered', t: "I'm not happy. I'm on item seven of eleven. Nobody is happy on item seven." },
        { n: "But he'd gone a little pink at the top of his ears, and he folded the form in half along a line Hanni hadn't drawn, and put it in the front of the black binder with the tabs, where the important things went, and Solar understood that he was happy, here, in the gold window with a calculator going, in the one kind of room in any world where he always knew what he was for.", sfx: 'page' }
      ] },
      { t: "(Wave the form at the president. Leave him to it.)", then: [
        { n: "She waved. The president, startled, waved back, the small reflexive wave of someone who'd been taught to be polite to whoever was at the door. Jungwon's mouth did something it was trying not to." },
        { s: 'jungwon', f: 'neutral', t: "Go. Before they give you item eight. Item eight is the cultural festival. It's in October. They've been discussing it since February." }
      ] }
    ] },
    { n: "He went back in. She heard the treasurer say *where were we*, and Jungwon say *milk tea, forty yen*, without looking at the agenda, and the meeting take him back like water closing over a stone." },
    { n: "On her way down she passed the window on the second-floor landing, the one that looked onto the courtyard. The folding sign was there, yellow, by the ring of stone. Somebody had moved it six inches since the morning.{|} Nobody had put in a request." }
  ] },

  // ── 4/22 · the hem ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-hems', date: '4/22', slot: 'lunch', consumes: true, title: 'two centimeters', place: 'Gekkoukan High · Girls’ Bathroom', time: 'Lunchtime', // Dec 13 2026 (Kat's answers) (American spelling)
    cast: { solar: 'Solar', hyein: 'Hyein', hanni: 'Hanni', yukari: 'Yukari' },
    scene: [
    { bg: 'gekkoukan-girls-bathroom', music: SCHOOL },
    // BG: gekkoukan-girls-bathroom — the girls' bathroom on Gekkoukan's third-year floor at lunchtime: a row of white sinks under a long mirror, a frosted window cracked open on the spring, a school bag open on the counter with a sewing kit spilling out of it.
    { n: "The third-floor girls' bathroom had a window that didn't shut properly and a mirror that ran the whole length of the sinks, and by the second week it belonged to Hyein the way the roof belonged to Haechan, which was to say, nobody had given it to her, and nobody was going to take it back." },
    { n: "Solar found her there at lunch, sitting on the counter between two sinks with her shoes off and one foot up and her skirt in her lap. Not on. In her lap. She was wearing her gym shorts under the blazer and nothing else from the waist down and had a needle in her mouth and a tin of pins open beside her, and two third-year girls Solar had never spoken to were standing by the hand dryer watching her the way you'd watch somebody defuse something." },
    { s: 'hyein', f: 'happy', t: "Unnie. Lock the door. No. Don't lock the door, it's a crime to lock it, Hanni said. Stand in front of it." },
    { s: 'solar', f: 'neutral', t: "What are you doing." },
    { s: 'hyein', f: 'neutral', t: "Two centimeters. That's all. It's not even a scandal. Two centimeters off the hem and take in the waist where it's bunching, because they gave me a size that was for a girl who's a whole other girl, and I'm not walking up that hill every day in a skirt that's having a different day from me." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "She said it round the needle, very fast, and pulled the thread through with a little snap of her wrist, and the stitches went in small and even and tight, the way she'd once told Solar, in a different country, in a different winter, she'd taught herself at two in the morning in a dorm room in Syracuse with a video on mute and a borrowed needle, because there'd been nobody to ask.", sfx: 'cloth' },
    { n: "The Gekkoukan skirt in her hands was the same as everyone's. Navy, pleated, a little too stiff, regulation length. When she put it back on, four minutes later, it would be very slightly not the same, the way a sentence is not the same when you move one word, and nobody would be able to say what had happened to it, only that on Hyein it looked like something she'd chosen." },
    { s: 'hyein', f: 'neutral', t: "The blazer's next. The shoulders. I'm doing Hanni's blazer on Saturday. She doesn't know yet." },
    { n: "The door behind Solar opened into her back. Hanni came in sideways with a lunch box in each hand and her hair still tied back too tight, and stopped, and looked at Hyein on the counter in her gym shorts, and at the two third-years by the dryer, and at Solar.", sfx: 'door-open' },
    { s: 'hanni', f: 'neutral', t: "...Mizuki-chan. Ayane-chan. Hi. Did you get the English handout? I left a copy on your desk, Ayane-chan, you were in the nurse's office." },
    { n: "Both of the girls by the dryer lit up. Ayane-chan said thank you so much, Pham-san, and Hanni said *Hanni, just Hanni*, and Mizuki-chan asked whether Hanni was really going to the archery club on Friday or if that was a rumor, and Hanni said it was a rumor she'd started herself so that she'd have to go, and both girls laughed, really laughed, and Solar stood there and watched it happen and couldn't for the life of her work out when Hanni had learned their names." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "It was the third week. Hanni knew everyone. She knew which girl in 3-F had a little brother in the first year and which boy had a part-time job at the ramen place on the strip and that the girl who sat behind Fuuka hated tomatoes. She knew it the way she'd known the whole of a dorm in Syracuse by the end of the first September, by asking, and remembering, and writing it down later in a notebook nobody was allowed to see." }, // Dec 13 2026 (Kat's answers) (4/22 is the third week of term)
    { s: 'yukari', f: 'surprised', t: "Is she— is Hyein naked? Oh. Okay. Gym shorts. Okay.", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
    { n: "Yukari had come in behind Hanni and was standing in the doorway with her bento held in front of her like a shield." },
    { s: 'yukari', f: 'neutral', t: "...Can you do mine? Not now. Just, ever. It's been bunching at the back since second year and I thought it was my fault." },
    { s: 'hyein', f: 'happy', t: "It's never your fault. It's always the skirt's fault. Put your name on the list." },
    { s: 'hanni', f: 'neutral', t: "There's a list?" },
    { s: 'hyein', f: 'neutral', t: "There's a list now." },
    { choose: [
      { t: "(Put your own name on it.)", flag: 'eqx-sd-hems-listed', then: [
        { n: "She took the pen out of Hanni's top pocket, because Hanni always had a pen in her top pocket, and wrote her name on the back of Hyein's hand, since there was no list, only the idea of one. Just the first name. There wasn't room for the rest." },
        { n: "Hyein looked down at it on her own skin. She didn't say anything about the space after it. She said *okay, you're third*, and went back to the hem." }
      ] },
      { t: "Mitsuru will notice.", then: [
        { s: 'hyein', f: 'neutral', t: "Mitsuru-unnie will notice that it looks *good*, and she won't say anything, because she can't say a skirt looks good, it's against her religion. She'll just look at it for a long time." },
        { s: 'hanni', f: 'neutral', t: "She'll look at it for a long time and then she'll ask Hyein to do hers." }
      ] },
      { t: "(Hold the pin tin for her.)", then: [
        { n: "She held the tin. Hyein took pins out of it without looking, one, two, three, and once, without looking either, took Solar's wrist and turned it so the light from the window fell on the tin properly, and kept sewing, and for a minute the bathroom was very quiet except for the thread going through the cloth, and the spring coming in at the broken window, and the two girls by the dryer whispering *she's so fast*.", sfx: 'rattle' }
      ] }
    ] },
    { n: "Hyein bit the thread off. She held the skirt up to the long mirror, and in the mirror there were six girls in navy, and the frosted window, and the open door, and behind them all in the glass the corridor outside with its row of windows down to the courtyard, and for a second, at the far end of the reflection, where the corridor bent, somebody standing at the window looking down, {_a woman's shape, in an apron_}." },
    { n: "Solar turned round.{|} The corridor was empty. A cleaning cart stood by the window at the bend, with a gray apron folded over the handle." },
    { n: "When she turned back Hyein was stepping into the skirt, and laughing at something Hanni had said, and the mirror was just a mirror with six girls in it." }
  ] },

  // ── 5/12 · the reel ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-reel', date: '5/12', slot: 'lunch', consumes: true, title: 'b-roll', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', minji: 'Minji', junpei: 'Junpei', fuuka: 'Fuuka' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "Minji had stopped carrying the camera in her bag after the knocking. She carried it in her hand now, everywhere, the strap round her wrist twice, like something she might need to swing." },
    { n: "She hadn't filmed anything for two weeks. That was the part 3-F didn't know to notice. She held it, and turned it on, and pointed it, and didn't press the button, and turned it off again. Solar had seen her do it on the hill and in the shoe lockers and once at the dorm, through the lounge window, at the guesthouse across the river, where the night manager's window had been dark since the twenty-ninth." },
    { n: "On Wednesday at lunch she pressed the button.", sfx: 'click' },
    { n: "She was standing on her chair in the middle of the room, the one where everyone could see her, which she'd hated since the first day and had decided, apparently, to make use of. Nobody told her to get down. The teachers had stopped telling the exchange students anything by the end of April; they gave them the same small careful nod in the corridor they gave the vice principal, and went round." },
    { s: 'minji', f: 'neutral', t: "Don't look at me. Don't. Junpei. Junpei, you're looking at me. Eat your bread like I'm not here." },
    { s: 'junpei', f: 'surprised', t: "How do I eat my bread like you're not here, you're on a *chair*, you're like a lighthouse—" },
    { s: 'minji', f: 'happy', t: "Like that. Keep complaining. That's perfect. That's so normal." },
    { n: "She panned. Slowly, the way she'd been taught by somebody at Syracuse who'd made her do it forty times in a parking lot. The pushed-together desks. Fuuka's lunch box, the little octopus sausages in a row. The window with its square of May, green and hard and bright. The board with the date on it in the duty student's handwriting. Hanni's back, bent over somebody else's homework. The clock over the door. Kondo asleep. A girl Solar didn't know laughing with her hand over her mouth." },
    { n: "Nothing was happening in any of it. That was the point. Solar watched her and understood it all at once, the way you understand a word in a language you didn't know you spoke." },
    { s: 'solar', f: 'neutral', t: "You're filming nothing." },
    { s: 'minji', f: 'neutral', t: "I'm filming b-roll. It's what you shoot so you've got something to cut to. When the thing you were filming is— when you need to cut away." },
    { n: "She didn't stop. She brought the lens round to the door, and held it, a long time, on the door, the ordinary sliding door of 3-F with its little window and the corridor beyond." },
    { s: 'minji', f: 'neutral', t: "I've got {_twenty-two minutes of the guesthouse hall_}. From that morning. I haven't watched it. I'm not going to. But I can't delete it either, because I keep thinking somebody's going to need it, and I'll be the only one who has it." },
    { s: 'minji', f: 'neutral', t: "So I need something else on the card. Something to put on either side of it. So when I scroll past it there's 3-F before and 3-F after." },
    { s: 'fuuka', f: 'sad', t: "...You can film me eating. If it helps. I'm very boring when I eat." },
    { s: 'minji', f: 'happy', t: "Fuuka. Fuuka, that's the nicest thing anyone's said to me in this country." },
    { n: "She came down off the chair and crouched by Fuuka's desk and filmed her, close, the chopsticks and the octopus sausages and Fuuka's small embarrassed smile, and Fuuka ate, very carefully, the way you'd eat in front of a doctor, and Junpei leaned into the frame and made a peace sign, and Minji said *no, no, get out*, and kept it in." },
    { choose: [
      { t: "Film me too.", flag: 'eqx-sd-reel-filmed', then: [
        { n: "Minji looked at her over the top of the camera, and then turned it, and Solar was in the little screen, at her desk, with the window behind her and her rice half eaten." },
        { s: 'minji', f: 'neutral', t: "Say something. Anything. What you had for breakfast." },
        { s: 'solar', f: 'neutral', t: "Toast. Akihiko burned it." },
        { s: 'minji', f: 'happy', t: "Perfect. That's going right after the hall. Toast. Akihiko burned it. I'm going to watch that one fifty times." }
      ] },
      { t: "(Hold the chair steady for her.)", then: [
        { n: "When she climbed back up, Solar put her hand on the back of the chair and held it. Minji felt it go still under her. She didn't look down. She said *thanks* to the viewfinder, and filmed the clock for a full minute, the second hand going round, while Solar held the chair and the room ate lunch around them.", sfx: 'tick' }
      ] },
      { t: "What happens if you watch it?", then: [
        { s: 'minji', f: 'serious', t: "{.Then I've watched it..}" },
        { n: "That was all. She turned the camera back to the window and kept filming, and the line of her jaw didn't move, and after a while Fuuka offered her a sausage without looking up, and she took it, without lowering the camera, and ate it." }
      ] }
    ] },
    { n: "When the bell went she stopped, and checked the counter, and said *thirty-one minutes*, satisfied, like someone who'd counted out enough money to last the week. On the way back to her desk she paused at the window and, without lifting the camera, looked down into the courtyard for a while, at the yellow sign and the ring of stone, and then put the lens cap on, very firmly, the way you'd close a door.", sfx: 'bell' }
  ] },

  // ── 5/14 · the hall pass ────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-hall-pass', date: '5/14', slot: 'morning', consumes: true, title: 'the pass', place: 'Gekkoukan High · Hallway', time: 'Second Period',
    cast: { solar: 'Solar', jungwon: 'Jungwon', jihoon: 'Jihoon' },
    scene: [
    { bg: 'school-hallwaysecondfloor', music: SCHOOL },
    { n: "The nurse's office gave out hall passes on green card with a stamp, and Solar had one, honestly, because her head had been splitting since the Dark Hour and the history teacher had looked at her face and written it without a word. She was halfway down the second-floor corridor with it in her hand, in the strange hush of a school in the middle of a lesson, every door shut and a different voice behind each one, when she heard Jungwon." },
    { s: 'jungwon', f: 'neutral', t: "Pass." },
    { n: "Not to her. He was at the turn by the stairwell with an armband on, a red one, safety pinned to his blazer sleeve over the Kirijo pin, and he was standing in front of the boys' bathroom door, which was shut, and he was talking to it." },
    { s: 'jungwon', f: 'neutral', t: "I can hear you. You're not even trying to be quiet. You're watching something. It has a laugh track." },
    { n: "The door opened. Jihoon came out with his phone in one hand and his tie in the other, not on, the top two buttons of his shirt undone and his blazer over his arm, looking exactly like a boy who'd come out of a bathroom in the middle of second period in two countries and been caught in both.", sfx: 'door-open' },
    { s: 'jihoon', f: 'happy', t: "Yang. Hi. You look so good in that. The armband. It's very you. Is it new? Did they give you a little badge too?" },
    { s: 'jungwon', f: 'neutral', t: "Pass." },
    { s: 'jihoon', f: 'neutral', t: "I left it in my other blazer." },
    { s: 'jungwon', f: 'neutral', t: "You have one blazer. Mitsuru gave everyone one blazer. I watched her do it." },
    { n: "Jihoon saw Solar then, standing ten meters down the corridor with the green card, and his whole face changed, delighted, like a man who'd been drowning and seen a boat full of his friends." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'jihoon', f: 'happy', t: "Oh, thank god. Solar Kim. Tell him. Tell him about the time I— no. Don't tell him anything. Tell him I'm a good person." },
    { n: "He called her that. The whole of it, both halves, the name from the other building, the one with Hanlim's crest over the gate, where she'd been Solar Kim at a desk by the window and these two had been the two halves of the year's worst rumor, and Jungwon had worn an armband exactly like this one, in a color she could have picked out of a hundred." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Nobody in this building had said her surname since April. The register hadn't. The rankings hadn't. And Jihoon just said it, easily, like he'd say the time, and the corridor didn't so much as flicker." },
    { s: 'jungwon', f: 'serious', t: "She has a pass. She has a green card. With a stamp. She's an example." },
    { s: 'jihoon', f: 'neutral', t: "She's always an example. That's her whole problem." },
    { n: "For a second they were exactly what they'd been at home, the boy with the armband and the boy without the tie, a meter of linoleum between them that had been there for years and that both of them kept very carefully, the way you keep a fence you built together. Then the door of the classroom beside them slid open and a teacher Solar didn't know put his head out, an older man with chalk on his sleeve, and looked at the three of them in the corridor, the two exchange students in their blazers with their small gold pins and the girl with the green card." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "His eyes went to the pins.{|} Stopped there. Something in his face was briefly, faintly confused, the look of a man who's walked into a room and can't remember what for." },
    { n: "Then it went away, and he nodded to them, the small careful nod, and went back in, and slid the door shut, and his lesson went on behind it as if nobody had been in the corridor at all.", sfx: 'door-close' },
    { s: 'jihoon', f: 'neutral', t: "...See, that. That's why I don't need a pass. They don't *ask*. I've been out here every second period for two weeks. Nobody's asked me anything. I could set a fire." },
    { s: 'jungwon', f: 'serious', t: "Don't." },
    { s: 'jihoon', f: 'neutral', t: "I'm not going to *set a fire*, Yang. God. I'm making a point. It's a very creepy point. You're welcome." },
    { choose: [
      { t: "He's right. Nobody asks.", then: [
        { n: "Jungwon looked at her. Then at the shut classroom door, the teacher's voice going on behind it." },
        { s: 'jungwon', f: 'serious', t: "I know he's right. That's why I'm asking. If nobody here asks, then somebody has to, or we just— walk around. Wherever we want. And {_nobody notices_} when one of us isn't where we're supposed to be." },
        { n: "Jihoon stopped smiling. Not all at once. He looked down at his phone, and turned it off, and put it in his pocket." }
      ] },
      { t: "(Hand Jihoon your pass.)", flag: 'eqx-sd-pass-given', then: [
        { n: "She held out the green card. Jihoon looked at it, and at her, and took it, and held it up to Jungwon between two fingers like a magician revealing the right card." },
        { s: 'jihoon', f: 'happy', t: "Pass." },
        { s: 'jungwon', f: 'neutral', t: "That's hers. It says *nurse*. It's got her name on it." },
        { s: 'jihoon', f: 'neutral', t: "It's got half her name on it. Look. It's practically anyone's." },
        { n: "Jungwon took the card out of his fingers and gave it back to Solar, and didn't look at the space on it after her name, very carefully, and said *go to the nurse*, and then, to Jihoon, *you, back to class*, and walked him there, a step behind, all the way to the door." }
      ] },
      { t: "(Keep walking. Let them have it.)", then: [
        { n: "She walked on past them. Behind her she heard Jihoon say *she's abandoning me* and Jungwon say *she has a pass*, and then, lower, in Korean, something she didn't catch, and Jihoon laugh, once, surprised out of him, the real one, and then the stairwell door swung shut behind her and took the rest.", sfx: 'door-close' }
      ] }
    ] },
    { n: "In the nurse's office she lay down on the narrow bed behind the curtain and the nurse put a cold pack on her forehead and didn't ask her anything either. Through the window she could hear a PE class on the field, a whistle, someone shouting a name. She lay there and listened to the whistle and counted the people she knew in this building, and how many of them anyone would notice if they weren't in their seat, and stopped counting, and slept." }
  ] },

  // ── 6/17 · the mirror ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-liner', date: '6/17', slot: 'lunch', consumes: true, title: 'the left wing', place: 'Gekkoukan High · Girls’ Bathroom', time: 'Lunchtime',
    cast: { solar: 'Solar', cherry: 'Cherry' },
    scene: [
    { bg: 'gekkoukan-girls-bathroom', music: 'rain' },
    // BG: gekkoukan-girls-bathroom (as 4/22), the rainy-season version: the frosted window streaming, the long mirror misted at the edges.
    { n: "It had been raining since Monday, the warm wet rain of June that never quite stopped and never quite started either, and the whole school smelled of damp summer shirts and wet umbrellas and the floor polish the caretaker put down twice as often in the rain season, and in the girls' bathroom on the second floor the long mirror had fogged at its edges, so that everyone in it looked as though they were standing in a frame." },
    { n: "Cherry was not in 3-F. She was two doors down with Jihoon and a class full of third-years who had learned, in eight weeks, that the Korean girl with the cardigan sleeves pulled over her hands did not do small talk and did do eyeliner, and that the second was worth the first." },
    { n: "There was a queue. Not officially. But there were four girls Solar didn't know standing along the wall by the dryer at lunchtime with their bentos untouched in their hands, and Cherry at the sink with a fifth one tipped back against the counter, a girl from 3-B with her eyes shut and her mouth open slightly in concentration, while Cherry drew a line along her lid with a hand so steady it looked painted on." },
    { s: 'cherry', f: 'neutral', t: "Don't open them. Don't. I can feel you thinking about it. Think about something else. Think about lunch." },
    { n: "She said it in Japanese, in a careful, flat, textbook Japanese with a Seoul accent sitting under every vowel like a stone under a carpet, and the girl from 3-B said *yes, sorry* and kept her eyes shut and thought about lunch so hard Solar could see it." },
    { n: "Cherry finished. She stood back. She looked at the girl's face for a long moment the way she looked at a tray of bread coming out of an oven, and then she said *okay*, and the girl opened her eyes, and looked in the misted mirror, and made a small sound." },
    { s: 'cherry', f: 'neutral', t: "Next. No. Solar. You're next. Get up here." },
    { s: 'solar', f: 'neutral', t: "I came to wash my hands." },
    { s: 'cherry', f: 'neutral', t: "You came in here with your left wing lower than your right. It's been lower since homeroom. I saw you in the corridor and I've been suffering. Up." },
    { n: "Solar got up on the counter. The girls along the wall watched with enormous interest; one of them, the tall one, whispered something to the next one, and Solar caught the word *exchange* and then the word *pin*. Cherry tipped Solar's chin up with one cold finger." },
    { n: "Up close she smelled of butter and flour and something sharp and green, like the soap at the back of a bakery. She'd been at Wild-Duck until ten the night before; Solar knew because Jihoon had said so at the shoe lockers that morning, in the tone of a boy who'd been sent to fetch her and been made to fold boxes. Under the concealer there was a faint bruise of tiredness on each side of her nose. She'd done her own eyes perfectly." }, // Dec 13 2026 (review) (6/17 is a Thursday; Sunday came before 'the night before')
    { s: 'cherry', f: 'neutral', t: "{.Shut them..}" },
    { n: "Solar shut them. The pencil was cold, and then it wasn't. Cherry worked slowly on the left side, the low one, rubbing a line away with the side of her little finger and starting again." },
    { s: 'cherry', f: 'neutral', t: "They keep asking me where I'm from. Not the teachers. The girls. They ask where I'm from, and I say Seoul, and then they ask which school, and I say Hanlim, and they nod like they know it. And they don't know it. Nobody here's ever heard of it. And then they don't ask anything else." },
    { s: 'cherry', f: 'neutral', t: "Like *Hanlim* is a whole answer. Like I'm a whole answer." },
    { n: "The pencil stopped. Started again." },
    { s: 'cherry', f: 'neutral', t: "I asked one of them which middle school she went to. Yesterday. To be polite. She opened her mouth and nothing came out. Then she laughed and said, {%*here, I guess*%}. Like she'd forgotten. Like it was a silly question." },
    { choose: [
      { t: "Maybe she just didn't want to say.", then: [
        { s: 'cherry', f: 'neutral', t: "Maybe. Open." },
        { n: "Solar opened her eyes. In the mirror, Cherry was looking at the girl from 3-B, who was still standing by the dryer admiring her own lids in a compact mirror, and Cherry's face did nothing at all, the very careful nothing of somebody putting a thought down because her hands were full." }
      ] },
      { t: "Which middle school did you go to?", flag: 'eqx-sd-liner-asked', then: [
        { s: 'cherry', f: 'neutral', t: "Wonmyeong. In Gangseo. There was a stray cat in the bike shed called Director. I fed him for three years. He bit me twice." },
        { n: "She said it all at once, fast, the way you'd say a phone number to prove you knew it, and then she breathed out through her nose and it was very nearly a laugh." },
        { s: 'cherry', f: 'happy', t: "...Okay. {.I still know..} Good. Open." }
      ] },
      { t: "(Hold still. Let her finish.)", then: [
        { n: "She held still. Cherry finished the left side, and checked it against the right, and fixed the right too, though it hadn't needed it, and Solar understood that it wasn't about the liner, that Cherry's hands needed to be doing something exact for one more minute, and she let them." }
      ] }
    ] },
    { n: "When Solar looked, the wings matched. They matched better than they had in any of her lives. Cherry was already wiping the pencil on a tissue, and putting it away in a case with a cartoon bear on it, and saying *next* to the wall.", sfx: 'click' },
    { s: 'cherry', f: 'neutral', t: "Tell Jihoon he owes me for the boxes. He'll pretend he didn't hear you. Say it twice." },
    { n: "Out in the corridor the rain ran down the long windows in sheets, and the courtyard below was a blur of gray and green and, in the middle of it, the yellow of the sign, which was the only color in the whole school that the rain didn't seem to touch.", sfx: 'drip' } // Dec 13 2026 (Kat's answers) (American spelling)
  ] },

  // ── 7/1 · the counts ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-five-six', date: '7/1', slot: 'after', consumes: true, title: 'the room on the fourth floor', place: 'Gekkoukan High · Empty Classroom', time: 'After School',
    cast: { solar: 'Solar', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', yunjin: 'Yunjin', eunchae: 'Eunchae' },
    scene: [
    { bg: 'gekkoukan-empty-classroom-dance', music: 'tender' },
    // BG: gekkoukan-empty-classroom-dance — an unused classroom on Gekkoukan's fourth floor after school, the desks stacked against the back wall, the floor swept bare, a phone propped on the teacher's desk playing music, five pairs of indoor shoes in a row by the door, the window full of late-afternoon summer.
    { n: "There was a classroom on the fourth floor that hadn't had a class in it since the year the first-years shrank, and by the Thursday of their first week the five of them had found it, swept it, stacked its desks against the back wall in a neat cliff, and put a sign on the door in Chaewon's handwriting that said *IN USE* in three languages, none of which was quite the school's." },
    { n: "Solar heard them before she got there. A count, coming down the empty stairwell over the noise of the brass band two floors below. *Go, six, seven, eight.* Then the thud of five people landing on a floor at the same time, which isn't a sound you hear anywhere else, and then Chaewon, sharp, *again, Sakura's late*, and Sakura, *I'm not late, I'm early, the song is late*.", sfx: 'thud' },
    { n: "She stood in the door. Nobody stopped." },
    { n: "They'd hung their school bags over the stacked desks in a row, five navy bags with five small gold pins moved onto the straps for the summer, catching the window, and they were in their white summer shirts with the sleeves rolled and their skirts and their gym socks, no shoes, on the swept floor, and the music came out of a phone on the teacher's desk, tinny and too loud, a song Solar knew in one life and didn't know in another, and they were moving to it like a single animal that had been taken apart and put back together and was checking every joint." },
    { n: "Chaewon at the front, counting, her eyes on the window, which was black enough with the sun behind it to be a mirror. Kazuha with her back like a ballerina's even when she was supposed to be slouching. Sakura talking under the music, to herself, the steps, as if she were commentating her own feet. Yunjin at the back corner, half a beat lazy on purpose, the way you'd only be if you knew exactly where the beat was. And Eunchae, the youngest, a second-year, who'd come up two flights from her own floor in her socks and kept glancing at the others to check she was where they were, and always was." },
    { n: "The song ended. They held the last pose for a count of four and broke out of it at once, laughing, panting, Sakura flat on her back on the floor with her arms out." },
    { s: 'yunjin', f: 'neutral', t: "Sol. You're letting the air-conditioning out. Oh, wait. There isn't any. Come in. Shut the door, the band's coming up the stairs." },
    { s: 'chaewon', f: 'neutral', t: "One, two, three, four, five. Six. Okay. Solar's six. Hi." },
    { n: "She said it automatically, the way you'd say *bless you*. She'd counted them as Solar came in. She counted them when they came into a room and when they left it and, Yunjin had said on the dorm roof on Sunday, in a voice with no joke in it, when they went to sleep on the boarding house's tatami, in a row, four futons, five on the nights Yunjin stayed down, and in the morning when they woke up, before she said good morning to anyone." },
    { s: 'sakura', f: 'happy', t: "Did you see the second chorus? Did you see it? That's the first time we got it clean. I want it noted. Write it down. Solar, write it down, you're a witness." },
    { s: 'kazuha', f: 'happy', t: "She's been saying *write it down* since Sunday. Nobody has a pen. I don't think there's a pen in the whole of this school that belongs to us." },
    { s: 'eunchae', f: 'neutral', t: "There's a pen in the second-year staffroom with a little rabbit on it. I've been looking at it for three days. I'm going to take it. Don't tell anyone." },
    { n: "Solar sat down on the edge of a stacked desk. The room smelled of dust and sweat and the warm floor and, faintly, from the five lunch boxes stacked on the windowsill in their cloths, of something sweet. Rice. Sesame. Mrs. Oka packed their lunches. Mrs. Oka packed everybody's lunch, if you lived under her roof; there was a little paper parcel in each, at the top, folded like a gift." },
    { s: 'solar', f: 'neutral', t: "What's it for? The routine." },
    { n: "They looked at each other. It went round the room the way a question goes round a family table, everyone waiting to see who'd take it." },
    { s: 'chaewon', f: 'neutral', t: "The festival. In October. Jungwon put us on the list. He found a slot before he'd even asked us. He came up here with a form." },
    { s: 'yunjin', f: 'neutral', t: "That's the answer for the form." },
    { s: 'kazuha', f: 'neutral', t: "In one of mine we did this for money. In one we did it for nobody, in a studio at night, for fun. In one we did it in a gym like this one, for a school, so the other girls would talk to us at lunch." },
    { s: 'kazuha', f: 'neutral', t: "Here we do it so we're all in the same room at four o'clock.{|} Every day. That's what it's for." },
    { n: "Nobody added anything. Sakura sat up on the floor and pulled her knees in. Chaewon looked at the window, at the five of them in the dark glass and Solar on the desk behind them, six, and Solar watched her lips move, very slightly." },
    { choose: [
      { t: "Can I watch the next one?", flag: 'eqx-sd-five-six-watched', then: [
        { s: 'chaewon', f: 'happy', t: "You can count. Stand by the door. If anyone comes in, count them." },
        { n: "They ran it again. Solar stood by the door and counted nobody coming in, and watched them in the window-mirror, five girls and a sixth by the door, and the brass band two floors down playing something about summer, and on the last count of the last chorus, when they all landed, the floor shook under her feet like a heartbeat.", sfx: 'thud' }
      ] },
      { t: "You don't have to count me.", then: [
        { s: 'chaewon', f: 'neutral', t: "I know I don't." },
        { s: 'chaewon', f: 'serious', t: "If you're in the room, you're in the count. That's the rule. I don't make the rule. I just keep it." },
        { n: "Yunjin, behind her, caught Solar's eye and held it a second, and something passed between them that was about a seawall and two cans of bad coffee and a light left on, and then Yunjin said *again from the top*, loudly, before anyone could look at her." }
      ] },
      { t: "(Hand Eunchae a pen.)", then: [
        { n: "She took a pen out of her bag, an ordinary one, from the dorm, with a chewed cap, and held it out. Eunchae looked at it, and at her, and took it with both hands, as if it were something much better than a pen." },
        { s: 'eunchae', f: 'happy', t: "...Okay. Now there's one. Sakura-unnie. Sakura-unnie, there's a pen. I'm writing it down. *July first. The second chorus. Clean.*" },
        { n: "She wrote it on the back of her hand, because there was no paper either, and held it up, and Sakura cheered from the floor like somebody had scored." }
      ] }
    ] },
    { n: "When Solar left, the band had gone quiet and the stairwell was full of the long gold light of a summer afternoon. Behind her, through the shut door, she heard the count start again, *five, six, seven, eight*, and then, under it, almost too low to hear, Chaewon's other count, the one that wasn't for the song. {.*One, two, three, four, five.*.}" }
  ] },

  // ── 7/8 · the music room ────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-music-room', date: '7/8', slot: 'after', consumes: true, title: 'requests', place: 'Gekkoukan High · Music Room', time: 'After School',
    cast: { solar: 'Solar', mark: 'Mark' },
    scene: [
    { bg: 'gekkoukan-music-room', music: 'tender' },
    { n: "The music room was at the end of the second floor of the arts wing, and on Thursday after school its door was open and its windows were open and there were eleven first-years sitting on the floor of the corridor outside it, in a line, with their backs to the wall, being very quiet." },
    { n: "Mark had been at Gekkoukan for a week." },
    { n: "Solar stepped over the first-years' feet. They looked up at her and then back at the door, the way you'd look away from someone who'd walked in front of the screen at a cinema. Inside, the room was full of the smell of old wood and the hot dust of a summer afternoon and the light came in through the tall windows in long bars across the black upright piano in the corner, and across the boy at it, in his white summer shirt with the sleeves pushed to the elbow and the small gold pin on the pocket, playing." },
    { n: "Not the song. She knew that before she knew anything else. She listened for it the way you listen for your own name in a crowd. He was playing something she'd heard in a lounge in Syracuse, on a bad upright with a sticking key, at two in the morning, years ago or months ago or both. Then something from a film. Then, because a first-year in the corridor had written it on a scrap of paper and slid it under the door, a pop song from that summer, which he'd never heard before and played anyway, picking it out from the scrap of melody she'd hummed to him at the door, easy, as if he'd always known it." },
    { n: "He played everything. He'd played everything all week, Hanni said. Every afternoon from four till the caretaker came, anything anyone asked for. Requests under the door." },
    { n: "Everything except the one song. The one with the four notes and the fifth he couldn't find, which he played at the station on Mondays and Wednesdays and Fridays and Saturdays, on the public piano with the seagull painted on its lid, for nobody." },
    { s: 'mark', f: 'neutral', t: "Sol. Hey. Hi. You're— are you a request? Is somebody making me play for you? Because I'll do it. I'll do anything. I've done a Disney song four times today." },
    { n: "He didn't stop playing to say it. He talked over his own hands, casual, overplaying casual, the way he always had, and when he got to the end of the phrase he took one hand off the keys and rubbed the back of his neck with it and put it back." },
    { s: 'solar', f: 'neutral', t: "There's a queue in the corridor." },
    { s: 'mark', f: 'neutral', t: "I know. I know. It's so embarrassing. I didn't do anything. I just came in here on Monday because the door was open and there was a piano, and you can't just walk past a piano, that's like walking past a dog. And then there were two kids. And then there were five. And now they slide paper under the door, Sol. They slide me *paper*." },
    { n: "There was a pile of it on the piano lid, scraps of notebook and the backs of handouts and one that was a whole page torn out of a math exercise book with the song title written very large and underlined three times. He'd kept them all. He'd smoothed them flat." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'mark', f: 'neutral', t: "Nobody asks me anything. That's the thing. The teacher came in on Tuesday. Music teacher. She stood in the door for the whole song and then she said *very nice* and went away. Didn't ask who I was. Didn't ask why I'm in her room. I've got a pin. That's it. That's my whole introduction." },
    { s: 'mark', f: 'sad', t: "...It's kind of great. I'm not going to lie. Nobody here knows anything about me. I just play stuff and people sit on the floor." },
    { choose: [
      { t: "Play the station one.", then: [
        { n: "His hands didn't stop. That was the impressive part. They went on with the pop song, the right notes, the bright chords, and his face did nothing at all for about four bars." },
        { s: 'mark', f: 'neutral', t: "...That's not a school one. That one's for the station. It's got, like. A venue." },
        { s: 'mark', f: 'neutral', t: "Ask me for something else. Anything else. I'll do the Disney one a fifth time. I'll do it with feeling." }
      ] },
      { t: "(Write a request. Slide it under the door.)", flag: 'eqx-sd-music-request', then: [
        { n: "She went back out to the corridor, and took a page out of her notebook, and wrote on it, and the first-years watched her with tremendous interest, and she slid it under the door like the rest of them.", sfx: 'page' },
        { n: "Inside, the music stopped. Then, after a moment, she heard him laugh, a short surprised one, the kind he didn't put on, and then the first chords of the song she'd written on the paper, which was the song from the lounge in Syracuse, the one with the sticking key, and he played it properly, all the way through, and from the floor of the corridor it sounded exactly like two in the morning." }
      ] },
      { t: "(Sit with the first-years. Just listen.)", then: [
        { n: "She went back out and sat on the floor of the corridor at the end of the line, with her back against the warm wall. The first-year beside her shuffled over to make room without looking at her. Through the open door came everything, one song after another, and the light moved down the corridor floor, and nobody talked." }
      ] }
    ] },
    { n: "At half past five the caretaker came along the corridor with his keys, and the first-years got up all at once and went, without a word, the way pigeons go. Mark played one more thing, quietly, for nobody, and then put the lid down over the keys and laid the pile of paper on top of it, square, as if he were leaving it for somebody.", sfx: 'rattle' },
    { n: "On the very top of the pile, Solar saw as she passed, was a scrap she hadn't seen slid under the door. Small. Folded once. Five words, in a careful, old-fashioned hand she didn't know. {_*Something you'd play for home.*_}" },
    { n: "He hadn't played it. He hadn't, she thought, noticed it was there." }
  ] },

  // ── 7/16 · the column ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-column', date: '7/16', slot: 'lunch', consumes: true, title: 'nothing sticks', place: 'Gekkoukan High · Stairwell', time: 'Lunchtime',
    cast: { solar: 'Solar', danielle: 'Danielle' },
    scene: [
    { bg: 'gekkoukan-stairwell', music: SCHOOL },
    { n: "Exams had ended on Thursday and the whole third-year floor had gone limp, and Danielle had been at Gekkoukan for nine days, and in nine days she had learned the name of every couple in the year, who'd broken up over the spring holidays, which teacher was secretly engaged and to whom, and the fact that a boy in 3-A had been sending the same girl in 3-D a can of peach soda every morning since April, anonymously, in her shoe locker." },
    { n: "She was sitting on the landing of the back stairwell, the one by the art rooms where the light came through a high frosted window and nobody went, with a carton of milk tea and a disposable camera and a notebook open on her knee. The notebook said *IWATODAI NEWS* across the top in silver marker. Underneath it, in smaller letters, someone had added *gekkoukan edition*." },
    { s: 'danielle', f: 'happy', t: "Sol. Sit. You're perfect. I need a second opinion and you've got the face for it. The *judging* face. Sit." },
    { s: 'solar', f: 'neutral', t: "I don't have a judging face." },
    { s: 'danielle', f: 'neutral', t: "You have the best judging face in three countries. I say that with love. Listen." },
    { n: "She held up the notebook. It was full. Columns. Arrows. Names, half of them in katakana she'd taught herself from the shoe lockers, with little hearts and crosses and question marks beside them. It looked like the inside of a very organized mind that had been left out in the rain." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'danielle', f: 'neutral', t: "So. I started a rumor on Monday. A little one. Harmless. I said the art teacher's got a cat she brings in in her bag. That's it. That's the whole rumor. Nobody gets hurt. The cat doesn't even exist." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'danielle', f: 'neutral', t: "By lunch on Monday the whole floor knew. Kids were looking in her bag. Somebody meowed in fourth period. *Beautiful.* Textbook." },
    { s: 'danielle', f: 'serious', t: "Tuesday morning, nobody knew. Not *it's over*. Not *it was fake*. Nobody. I asked a girl in 3-D, the one who meowed, and she looked at me like I was speaking Korean, and I wasn't, Sol, I was speaking my very best Japanese." },
    { n: "She turned the page. Another column. Another name, crossed through.", sfx: 'page' },
    { s: 'danielle', f: 'neutral', t: "So I did another one. Wednesday. And another one Thursday. Same thing. They catch like paper. They're everywhere by lunch. And the next morning it's gone. Like somebody went round in the night with a cloth and wiped the whole floor." },
    { s: 'danielle', f: 'neutral', t: "At home a rumor lasts four years. You know that. You *know* that. You can't kill one with a gun at home." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Solar knew that. She knew it in her chest, the way you know a hill you've walked up in snow. Danielle watched her know it, and then looked at the frosted window instead, and neither of them said anything about Syracuse at all." },
    { s: 'danielle', f: 'neutral', t: "The real stuff sticks. The peach soda kid. The engagement. They've been going since April. It's only the stuff *I* put in. Mine don't stay." },
    { choose: [
      { t: "Maybe that's a good thing.", then: [
        { s: 'danielle', f: 'neutral', t: "Oh, it's a great thing. It's a beautiful, wholesome thing. I've never been less dangerous in my life. My mother would cry." },
        { n: "She drank her milk tea. Then she put it down on the step beside her very precisely." },
        { s: 'danielle', f: 'serious', t: "It means I'm not really in here, though. Doesn't it. Not the way they are. I'm in the building. {_I'm not in the *story*._}" }
      ] },
      { t: "Start one about me.", flag: 'eqx-sd-column-rumour', then: [
        { n: "Danielle looked at her for a long time over the top of the notebook, the look she gave things she was pricing." },
        { s: 'danielle', f: 'happy', t: "Okay. Okay. *The exchange girl in 3-F with no last name is secretly a princess.* Lunch today. I'll have it round the floor by fifth period." },
        { s: 'danielle', f: 'neutral', t: "And tomorrow I'll ask somebody. And we'll see if you stick or if you're like me." },
        { n: "She wrote it in the notebook, under the crossed-out cat, and didn't cross it out yet, and the pen stopped for a second on the gap where the surname would have been." }
      ] },
      { t: "(Take the camera. Take her picture.)", then: [
        { n: "She picked the disposable up off the step and wound it and pointed it at Danielle, on the landing, with the frosted light on her and the silver letters on her knee, and Danielle put her hand up, too late, the way she always did, and laughed, and the shutter went.", sfx: 'click' },
        { s: 'danielle', f: 'neutral', t: "That's my camera. You can't take *my* picture with *my* camera. That's a violation of— okay. Fine. That one stays. That one's real." }
      ] }
    ] },
    { n: "The bell went, far below. Danielle closed the notebook and stood and dusted the back of her skirt, and on the way down she stopped at the second-floor window, the one over the courtyard, and took a photograph of the yellow sign without lifting the camera to her eye, the way you take a photograph of something you don't want to look at.", sfx: 'bell' },
    { s: 'danielle', f: 'neutral', t: "That one, though. Everyone knows about that one. Nobody talks about it. That's the only thing in this whole school that's {!never once been a rumor!}." } // Dec 13 2026 (Kat's answers) (American spelling)
  ] },

  // ── 7/20 · the closing ceremony, morning ───────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-first-last', date: '7/20', slot: 'morning', consumes: true, title: 'first day, last day', place: 'Gekkoukan High · Gymnasium', time: 'Morning',
    cast: { solar: 'Solar', jay: 'Jay', sunghoon: 'Sunghoon', niki: 'Niki' },
    scene: [
    { bg: 'gekkoukan-gym', music: SCHOOL },
    { n: "The trio's first day at Gekkoukan was the last day of term, which Sunghoon said was the most efficient thing that had ever happened to him, and Jay said was a sign, and Niki didn't say anything about, because Niki was a second-year here, and the second-years were on the other side of the gym." },
    { n: "The closing ceremony put the whole school in lines on the gym floor by class, sitting, in their white summer shirts, three hundred students on folding chairs in the heat with every fan on and every window open and a cicada somewhere in the rafters that had got in and couldn't get out and was screaming about it. The third-years were at the back. 3-F had been put in a row beside a class Solar didn't know, and at the end of that class's row, because the exchange students were always put at the end of something, were two boys who had come through the guesthouse gate on Saturday night, and had their pins on straight, and were sitting very upright on their folding chairs like men at a funeral for someone they hadn't met." },
    { n: "Jay leaned across the gap between the two rows during the vice principal's notices." },
    { s: 'jay', f: 'neutral', t: "How long does he go." },
    { s: 'solar', f: 'neutral', t: "Twenty minutes. Then the principal does forty." },
    { s: 'jay', f: 'neutral', t: "Forty. Okay. In which language." },
    { n: "He said it in Korean, low, the Korean of a boy from Seoul and the Korean of a boy from a different harbor in a different year, and they sounded, Solar noticed, slightly different from sentence to sentence, the way his walk did, the way his hands did when he was looking for a knife in a kitchen drawer that wasn't the one he'd grown up with. He'd told her on Sunday at the guesthouse, in the kitchen, with a pan going, *don't ask me which one of me is making this*." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'sunghoon', f: 'neutral', t: "I understand one word in four. It's fine. I'm treating it as a mood. It's a serious mood. Summer. Safety. Something about bicycles." },
    { n: "Up on the stage the principal had taken over. He was a small man with a voice that was much bigger than he was, and he was talking about the summer holidays, the long weeks, the importance of routine." },
    { n: "Solar listened to him the way she listened to everything now. In the second half of the speech, he said that the summer was long, and that young people should take care near water, and near the roads, and should not go out after dark, and that the best thing a young person could do, in the summer, was to stay close to home." },
    { n: "{_Stay close._} He said it twice. Each time the whole gym nodded, very slightly, three hundred heads, the way you'd nod in a church." },
    { n: "Something touched her shoulder from behind. She turned round. Niki was crouched in the aisle between the 3-F row and the wall, in his white second-year shirt with his pin crooked and his tie in his pocket, having walked the whole length of the gym along the wall, behind every line, bent double, past at least four teachers.", sfx: 'tap' },
    { s: 'niki', f: 'neutral', t: "Noona. Hi. Is this the third years. Where are they. Oh. There. Hi. Hyung. *Hyung.*" },
    { s: 'sunghoon', f: 'surprised', t: "What are you— go back. Go back to your line. You're going to get us deported." },
    { s: 'niki', f: 'neutral', t: "Nobody's going to deport anyone. Nobody looked. I walked past the PE teacher. He looked right at me and then he looked at the ceiling. There's a cicada up there. He's really worried about it." },
    { n: "Niki settled on his heels in the aisle beside Jay's chair as if he meant to stay for the whole forty minutes, and Jay, without looking at him, put one hand on the top of his head, the way you'd put your hand on the head of a dog that had got off its lead and found you anyway." },
    { s: 'niki', f: 'sad', t: "The second-years are fine. They're nice. They're so *young*. One of them asked me if I liked anime. I've had a *job*, noona. I've been on a ferry at four in the morning. I can't talk about anime." },
    { choose: [
      { t: "(Make room. Let him stay.)", flag: 'eqx-sd-first-last-stayed', then: [
        { n: "She shifted her chair an inch along the row. It wasn't room for anything, an inch. Niki looked at it and then folded himself down on the gym floor between her chair and Jay's, cross-legged, and stayed there, very still, for the rest of the speech, with the side of his head against Jay's knee, and nobody, not the class teacher, not the PE teacher, not the vice principal looking out over his whole school from the stage, said a single word to him." }
      ] },
      { t: "Go back. They'll worry.", then: [
        { s: 'niki', f: 'neutral', t: "Who will? The second-years? They don't even know my name yet. They think I'm called *Nishimura-kun*." },
        { s: 'jay', f: 'neutral', t: "You are called Nishimura-kun." },
        { s: 'niki', f: 'sad', t: "...In *one* of them." },
        { n: "But he went, bent double, back along the wall the way he'd come, and Solar watched him go until he slid into the end of a second-year row on the far side of the gym, small with distance, and turned round in his chair, and found the three of them across all those heads, and lifted one hand." }
      ] },
      { t: "Which of you would get us deported?", then: [
        { s: 'sunghoon', f: 'neutral', t: "Him. Obviously. In both. He's been a flight risk in both." },
        { s: 'jay', f: 'neutral', t: "We've all been a flight risk in both." },
        { n: "He said it lightly. Neither of the other two laughed. The cicada screamed in the rafters, and the principal on the stage said {!*home*!}, and Solar thought of a harbor at low tide and a gate in Seoul and a ferry, three boys on a ferry, all at once." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] }
    ] },
    { n: "At the end the whole school stood and bowed, and the fans kept turning, and the cicada went on, and Sunghoon looked round the gym as they filed out, at the high windows full of white sky, at the three hundred navy-and-white backs going out into summer." },
    { s: 'sunghoon', f: 'neutral', t: "That's it? That was school? One morning?" },
    { s: 'jay', f: 'neutral', t: "Six weeks off. Then they do it again in September." },
    { s: 'sunghoon', f: 'neutral', t: "...Okay. Okay. I liked it. I liked the cicada. I'm coming back for the cicada." }
  ] },

  // ── 9/2 · the club ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-club-form', date: '9/2', slot: 'lunch', consumes: true, title: 'five members and an adviser', place: 'Gekkoukan High · Fire Stairs', time: 'Lunchtime',
    cast: { solar: 'Solar', junkyu: 'Junkyu', jaehyuk: 'Jaehyuk', asahi: 'Asahi', hyunsuk: 'Hyunsuk' },
    scene: [
    { bg: 'gekkoukan-fire-stairs', music: 'joy' },
    // BG: gekkoukan-fire-stairs — the outside fire stairs on the back of Gekkoukan's main building, gray-painted steel steps zigzagging down the wall in September sun, a view over the bike sheds and the playing field to the bay.
    { n: "Junkyu, Jaehyuk, Asahi and Hyunsuk had been at Gekkoukan for two days, and on the second day at lunch they took the fire stairs." }, // Dec 16 2026 (Kat): play notes (9/2 rewritten: they never called themselves the hate club; that's only what the chat gets renamed)
    { n: "Nobody had told them about the fire stairs. That was the remarkable part. Nobody in their class had said *the fire stairs at the back of the main building are where you go to eat if you don't want to be found*; they'd simply walked out of their classroom at the bell in a line, four boys, and followed some instinct older than any school, down the corridor and round a corner and through a door marked *emergency use only* that wasn't locked, onto the gray steel landing on the outside of the building, two floors up, with the playing field below them and the bay beyond it and the September sun coming down like a hand." },
    { n: "Solar came out of the same door five minutes later because Junkyu had texted her *FIRE STAIRS. URGENT. BRING A PEN*, with nine exclamation marks.", sfx: 'door-open' },
    { s: 'junkyu', f: 'happy', t: "She came. She came! I said she'd come. Asahi said she'd come too but I said it first. Sit. Sit on that step. That's the treasurer's step." },
    { s: 'asahi', f: 'neutral', t: "There's no treasurer." },
    { s: 'junkyu', f: 'neutral', t: "There's going to be a treasurer. It's going to be her. We need five members and an adviser." },
    { n: "Hyunsuk was sitting on the top step with his back against the door and a sheet of paper on his knee, and the sheet of paper, Solar saw, was a Gekkoukan club registration form, the real one, the one Hanni had filled in four colors in April. Jaehyuk had a bread roll in his mouth and was lying full length along the landing with his feet up on the rail, looking at the sky." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'hyunsuk', f: 'neutral', t: "Jungwon gave us the form. This morning. At the gate. He was standing there with the armband on handing out flyers about bicycle safety and I said, hey, how do you start a club here, as a joke, and he just *had one*. In his bag. Already filled in at the top. School name. Date." },
    { s: 'jaehyuk', f: 'neutral', t: "He's had it in his bag since April. Waiting. Like a sniper." },
    { s: 'hyunsuk', f: 'neutral', t: "Name of club. That's where we're stuck." },
    { n: "They'd never had a name at Hanlim. They'd had a lunch table, and a group chat, and the chat was called bestay central and had been since first year, except for the weeks when somebody got bored and renamed it park jihoon hate club, all lowercase, and Jihoon found out and changed it back and sulked about it for exactly as long as it took someone to do it again. Nobody had ever said either one out loud. Solar had been in that chat long enough to know neither was the kind of name you handed to a teacher." }, // Dec 16 2026 (Kat): play notes
    { s: 'asahi', f: 'neutral', t: "We can't put the chat name. Either one. It's going to a teacher. It's going to a teacher in Japanese." }, // Dec 16 2026 (Kat): play notes
    { s: 'junkyu', f: 'neutral', t: "The teachers don't read anything. Hyunsuk could put *Satan's Club*. They'd stamp it." },
    { s: 'hyunsuk', f: 'serious', t: "...I'm not putting *Satan's Club*." },
    { s: 'jaehyuk', f: 'neutral', t: "Put just *Club*. *The Club.* It's mysterious. It's like a band." },
    { n: "Hyunsuk looked at the form for a long time. Then he wrote, very carefully, in a Japanese that he'd been practicing on the backs of receipts all summer, the characters for *club*, and nothing in front of them, and looked at it again, and his face did a small thing Solar hadn't seen it do before, almost shy." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'hyunsuk', f: 'neutral', t: "Just Club. Okay. Without the— without a joke on it. Just to see what it's like." }, // Dec 16 2026 (Kat): play notes
    { s: 'junkyu', f: 'surprised', t: "No joke? Hyung. Not even one? Not even *bestay*? The joke's our whole— that's our *brand*—" }, // Dec 16 2026 (Kat): play notes
    { s: 'asahi', f: 'neutral', t: "It's still us. It's just us without the joke in front. Write the members." },
    { n: "He wrote them. Four names, in katakana, the long ones squeezed into their boxes. There was a fifth box." },
    { choose: [
      { t: "(Take the pen. Write your name in the fifth box.)", flag: 'eqx-sd-club-member', then: [
        { n: "She took the pen. She wrote her name in the fifth box, the first name, and left the rest, because there wasn't any rest, and the four of them watched her do it with the gravity of witnesses at a contract." },
        { s: 'junkyu', f: 'happy', t: "{^TREASURER.^}" },
        { s: 'hyunsuk', f: 'neutral', t: "...Thanks. Really. You don't have to come to anything. We don't do anything. We just sit on the stairs." },
        { s: 'solar', f: 'neutral', t: "I can sit on stairs." }
      ] },
      { t: "Put Jungwon in. He'll come.", then: [
        { s: 'jaehyuk', f: 'neutral', t: "He'll *come*. He'll come with an agenda. He'll want minutes." },
        { s: 'asahi', f: 'neutral', t: "He'd come, though. He'd sit here. He'd sit right there on that step and pretend he wasn't having fun." },
        { n: "Hyunsuk wrote it. *Yang Jungwon.* In the fifth box. Then he looked at it there and laughed, once, surprised, and didn't cross it out." }
      ] },
      { t: "What does the club do?", then: [
        { s: 'junkyu', f: 'neutral', t: "We rename the group chat." }, // Dec 16 2026 (Kat): play notes
        { s: 'asahi', f: 'neutral', t: "We used to rename the group chat. He's down the hall now. It's less funny to his face." }, // Dec 16 2026 (Kat): play notes
        { s: 'jaehyuk', f: 'neutral', t: "We eat lunch on the stairs and nobody comes looking for us. That's it. That's the activity." },
        { n: "He said it to the sky. Nobody argued. A plane went over the bay, very high, silver, going somewhere." }
      ] }
    ] },
    { n: "The adviser's box was empty. They got it signed at the end of lunch by a teacher Solar didn't know, a tired man in the second-floor staffroom who took the form, and read the word *club* with nothing in front of it, and looked up at the four of them in the door, and their pins, and his face went briefly vague, and he stamped it, and handed it back, and said *very good*, and went back to his crossword.", sfx: 'thud' },
    { n: "On the way out Junkyu held it up to the light like a certificate. *Club*, it said. A real one, with a stamp.{|} The first thing in this town with their names on it." }
  ] },

  // ── 9/7 · the corner ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-corner', date: '9/7', slot: 'lunch', consumes: true, title: 'the corner table', place: 'Gekkoukan High · Library', time: 'Lunchtime',
    cast: { solar: 'Solar', jihoon: 'Jihoon', cherry: 'Cherry', sunoo: 'Sunoo', jay: 'Jay', sunghoon: 'Sunghoon', niki: 'Niki', jungwon: 'Jungwon' },
    scene: [
    { bg: 'school-library', music: SCHOOL },
    { n: "By the first week of September the corner of the library by the back windows had stopped belonging to Gekkoukan." },
    { n: "Nobody had decided it. It had happened the way water finds a low place. At the end of July Jihoon had started doing his summer reading there because the library had air-conditioning and the guesthouse didn't, and Cherry had come to drag him out and stayed, and when term came back the two of them were simply there at lunch, at the long table in the corner, under the window, with their shoes off under it, and then Sunoo, because Sunoo went wherever people he liked were sitting, and then Jay and Sunghoon, because Sunoo had texted them, and then on Tuesday a second-year with his tie in his pocket who wasn't supposed to be on the third-year floor at all." },
    { n: "The table had books on it, technically. Nobody was reading them. There was a thermos of barley tea that Jay had made, and a bag of the sweet bread from the bakery on the shopping street, and Cherry's eyeliner case, and Sunoo's phone propped against a dictionary playing something soft, and Jihoon was lying with his head on his folded arms on a world atlas, very still, with his eyes open." },
    { n: "The librarian, a small woman with a cardigan and a lanyard, came past once with a trolley, and looked at the corner, at seven students talking in Korean round a thermos in her library, and the flat little shadow of something went over her face, and she pushed the trolley on.", sfx: 'rattle' },
    { s: 'sunoo', f: 'happy', t: "Solar! Come sit, come sit, we have bread. Jay made tea. It's so good. It's like my grandmother's but he won't tell me what he put in it." },
    { s: 'jay', f: 'neutral', t: "I put barley in it. It's barley tea. That's the recipe." },
    { s: 'sunoo', f: 'neutral', t: "Something *else*, though." },
    { s: 'jay', f: 'neutral', t: "...A little brown rice. Don't tell anybody." },
    { n: "Solar sat down at the end between Cherry and the window. Cherry moved her case without looking up, a centimeter, which was Cherry for *hello*. Across from her Niki was building something out of the library's index cards, a tower, with tremendous care." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Solar realized after a minute what was different about the table. It took her a while because it was a thing that wasn't there." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The corner window looked down into the courtyard. Every other window on this side of the school had someone at it, sometimes, at lunch, looking down, idle, the way you look out of a window, at the ring of stone and the folding sign and the plank lid. This one didn't. All seven chairs at the table had been turned, at some point, very slightly, so that their backs were to it. Not completely. You wouldn't notice. Just enough that nobody sitting here had to see it unless they chose to." },
    { s: 'solar', f: 'neutral', t: "You turned the chairs." },
    { n: "Jihoon lifted his head off the atlas. He looked at her, and at the window behind her, and put his head back down." },
    { s: 'jihoon', f: 'neutral', t: "Cherry did. On the first day back. She didn't say anything. She just came in early and did it. Every chair." },
    { s: 'cherry', f: 'neutral', t: "It's a nicer view of the shelves." },
    { s: 'sunghoon', f: 'neutral', t: "It is a nicer view of the shelves. Look at those shelves. Beautiful shelves. Japanese history. I'm going to read every one of them." },
    { n: "The library door hissed open and shut, and Jungwon came in with his armband on and his black binder under one arm, and the corner went quieter, the particular quiet of a table of people who've all been told off by the same boy at some point in their lives. He came and stood at the end of the table.", sfx: ['door-open', 'door-close'] },
    { s: 'jungwon', f: 'neutral', t: "Niki. You're on the wrong floor. Your homeroom teacher's been looking for you since twelve fifteen." },
    { s: 'niki', f: 'neutral', t: "Has she? Has she really, hyung?" },
    { n: "Jungwon opened his mouth. Shut it. Looked at the index-card tower." },
    { s: 'jungwon', f: 'neutral', t: "...No. Nobody's looking for you. I made it up.{|} I thought one of us should be looked for." },
    { n: "He pulled out the last chair, the one nobody was using, and sat down on it, and opened the binder, and didn't do anything with it, and Jay poured him a cup of the tea without asking, and he drank it.", sfx: 'book-open' },
    { choose: [
      { t: "It's like Hanlim. This table.", flag: 'eqx-sd-corner-hanlim', then: [
        { n: "It went round the table. Nobody answered for a second. Then Sunoo laughed, very softly, the way you'd laugh at a photograph." },
        { s: 'sunoo', f: 'happy', t: "The cafeteria. The table by the vending machine. Jihoon-hyung asleep on it. Exactly like this." },
        { s: 'jihoon', f: 'neutral', t: "I'm not asleep. I'm thinking. I'm thinking very hard about an atlas." },
        { n: "Cherry didn't say anything. She took the dictionary Sunoo's phone was leaning on and turned it the right way up and put it back, and Solar saw that her hand wasn't quite steady, and that nobody at the table looked at it, on purpose, all seven of them, the way you'd keep a secret for someone you'd shared a lunch table with for years." }
      ] },
      { t: "(Turn your own chair. Like theirs.)", then: [
        { n: "She stood up and turned her chair a few degrees, the way the others were, so its back was to the window too, and sat down again. Cherry watched her do it. Then she passed Solar a piece of the sweet bread, the best piece, the corner with the most sugar on it, without a word." }
      ] },
      { t: "(Look out of the window anyway.)", then: [
        { n: "She turned round and looked. Down below, the courtyard was empty in the sun. The lid was on. The sign was there. Somebody had swept the paving round it in a perfect circle, very neatly, the way you'd sweep a doorstep, and there was a fine white dust at the edge of the circle where the broom had stopped." },
        { n: "When she turned back, Jungwon was looking at her, and then he looked at his tea, and said, {.*don't*.}, very quietly, in Korean, the way you'd say it to someone leaning over a railing." }
      ] }
    ] },
    { n: "The bell went. Nobody moved for a whole minute after it, which was a thing only that table did. Then they all got up at once, and put their shoes on under it, and the thermos went into Jay's bag, and the tower of index cards stayed, perfect, on the end of the table, and in the afternoon the librarian left it there, and the next morning it was still there, and nobody, all week, knocked it down.", sfx: 'bell' }
  ] },

  // ── 9/16 · the second-year floor ────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-second-years', date: '9/16', slot: 'after', consumes: true, title: 'senpai', place: 'Gekkoukan High · Classroom 2-B', time: 'After School',
    cast: { solar: 'Solar', eunchae: 'Eunchae', niki: 'Niki' },
    scene: [
    { bg: 'gekkoukan-classroom-evening', music: SCHOOL },
    { n: "The second-year floor was one floor down and a whole year younger, and it felt it. It was louder. It smelled of deodorant and instant noodles. The noticeboards had more cartoons on them. When Solar came down the stairs after the last bell with Eunchae's PE bag, which Eunchae had left in the fourth-floor room on Wednesday after rehearsal, three second-year girls by the stairwell saw the third-year badge on her collar and stopped talking and bowed, quickly, all together, and said *senpai*, and she'd been bowed to as a senpai in this building for a whole year in another life and it still made something in her chest go strange and small." },
    { n: "2-B was at the end. Its door was open. Inside, the desks had been pushed into rows for cleaning duty and then abandoned there, and the room was empty except for two exchange students, which was, Solar thought, the most exchange-student thing about it." },
    { n: "Niki was dancing. Not properly. The way you'd dance in an empty room when you thought nobody could see, which in Niki's case still looked like more than most people could do on purpose; he was in his socks on the bare strip between the teacher's desk and the board, with his shirt untucked and his earbuds in, doing something slow and loose and precise to a song only he could hear, and Eunchae was sitting cross-legged on the teacher's desk in front of him with her phone held up sideways, filming." },
    { s: 'eunchae', f: 'happy', t: "Unnie! Shh. Shh. Don't move. He doesn't know I'm filming the good part. He thinks I'm filming the warm-up." },
    { s: 'niki', f: 'neutral', t: "I can hear you. Both of you. I've got one earbud out. I always have one earbud out." },
    { s: 'eunchae', f: 'neutral', t: "...He always has one earbud out." },
    { n: "Solar put the PE bag on the nearest desk. Eunchae said *thank you, thank you, you're a saint, I was going to die in PE*, without lowering the phone. Niki finished whatever he'd been doing and stopped, and pulled the other earbud out, and pushed his hair off his forehead, and looked about twelve.", sfx: 'bag' },
    { n: "They were the only two. That was the thing about the second-year floor. Up on the third, the exchange students were everywhere; you couldn't walk down the corridor without passing a gold pin. Down here there were two, in the same class, by what Mitsuru's folder called *administrative convenience*, and they'd found each other on the first morning the way two people who speak the same language find each other in an airport." },
    { s: 'eunchae', f: 'neutral', t: "I'm doing a thing. Like at home. *Gekkoukan Unfiltered.* It's not real. I'm not posting it. Who would I post it to? I just ask people questions after school and film the answers." },
    { s: 'eunchae', f: 'neutral', t: "At home I started a board because nobody talked to me at lunch. If you've got a camera you've got a reason to be somewhere. You can walk up to anyone. *Hi, I'm doing a thing.*" },
    { s: 'niki', f: 'neutral', t: "She asked the whole class what they want to be. And their favorite food. And what they'd wish for, if they got one." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'eunchae', f: 'neutral', t: "Thirty-one people. I've got all of them." },
    { n: "She held the phone out so Solar could see. Scrolled. Second-years, one after the other, in front of the same window, at their desks, giggling, embarrassed, serious, a boy who wanted to be a pilot, a girl who wanted to be a vet, a boy who said *curry* to the food question before Eunchae had finished asking it." },
    { n: "Then the wishes. Eunchae scrolled faster. She wasn't watching the screen. She was watching Solar watch it." },
    { n: "*Nothing, really.* A girl with a ponytail, shrugging. *I'm fine.* A boy, after a long pause: *I don't know. For it to be like this.* Another: *To not have to go anywhere.* The vet girl: *Nothing. Isn't that weird? I always used to want things.*" },
    { s: 'eunchae', f: 'neutral', t: "Twenty-six of thirty-one. Something like that. I counted. Last year, at Hanlim, I did the same question for the board, and everybody wanted *stuff*. A dog. To go to Tokyo. For a boy in 3-C to notice them. Here they don't want anything." },
    { s: 'eunchae', f: 'serious', t: "It's very peaceful. I keep saying that to myself. {_It's so peaceful here._}" },
    { n: "Niki had sat down on the floor with his back to the board. He was looking at his own socks." },
    { s: 'niki', f: 'neutral', t: "She asked me too. I said I wanted my phone to work. To get one message. From home. Any message. {.A wrong number..}" },
    { s: 'niki', f: 'neutral', t: "She said that was the best answer. Because it was a *thing*." },
    { choose: [
      { t: "Ask me.", flag: 'eqx-sd-second-asked', then: [
        { n: "Eunchae lifted the phone. The little red light came on. Behind it her face was very young and very serious, the face of a girl who'd learned that a question could be a way of holding on to somebody.", sfx: 'beep' },
        { s: 'eunchae', f: 'neutral', t: "Solar-unnie. If you got a wish. One." },
        { n: "Solar thought about it for longer than any of the thirty-one second-years had. Out of the window the sun was going down behind the hill, and somewhere on the floor below the brass band was tuning, and the room smelled of chalk." },
        { s: 'solar', f: 'neutral', t: "For everyone to get home who wants to." },
        { n: "Eunchae stopped recording. She looked at the screen for a long time, and then at Niki, and Niki looked at the floor, and nobody said that it was the best answer, because they didn't need to." }
      ] },
      { t: "(Sit on the floor with Niki.)", then: [
        { n: "She sat down beside him with her back to the board. The floor was warm from the afternoon. He didn't look at her, but after a while he gave her one of his earbuds, the one that was always out, and in it was a song she knew from a karaoke room in a city on the other side of the sea, very quiet, and they listened to it, and Eunchae filmed the window." }
      ] },
      { t: "They're just second-years. They're happy.", then: [
        { s: 'eunchae', f: 'neutral', t: "I know. I know. I keep saying that. *They're happy.* That's what I keep saying." },
        { s: 'eunchae', f: 'sad', t: "...I'm going to ask them again. In December. Just to see. You don't have to tell anybody." }
      ] }
    ] },
    { n: "When Solar went back up the stairs, the second-years by the stairwell bowed to her again. *Senpai.* One of them, the girl with the ponytail, was standing slightly apart from the others at the window on the landing, looking down at the courtyard with her chin on her hand and a soft, pleasant, empty expression, like someone who'd been asked a question and was happy not to know the answer." }
  ] },

  // ── 9/28 · the shop ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-bread-stall', date: '9/28', slot: 'lunch', consumes: true, title: 'closing-down sale', place: 'Gekkoukan High · Hallway', time: 'Lunchtime',
    cast: { solar: 'Solar', jaemin: 'Jaemin', chenle: 'Chenle' },
    scene: [
    { bg: 'school-hallway', music: 'badfeeling' },
    { n: "Jaemin had been running a shop out of his desk since the second week of term." },
    { n: "Not officially. He'd discovered within three days of September that the bakery on the shopping street did melon bread at a hundred and twenty yen and that the school's own shop ran out of it by twelve twenty, and by the end of the week he was getting off the monorail a stop early every morning and walking up the hill with a carrier bag of it and selling it at lunch, from the window end of the third-floor corridor, at a hundred and eighty, with a patter in four languages and a little hand-lettered sign Chenle had made him that said *NA JAEMIN'S OFFICE HOURS*. He'd sold out every day for three weeks. Two teachers had bought from him. Neither had asked." },
    { n: "On Tuesday he was at the window end of the corridor at lunch with the carrier bag and the sign, and the sign was face down on the sill, and he was giving it away." },
    { n: "Not selling. Holding out the melon bread to whoever came past, first-years, a girl from 3-D, the vice principal, without a word, without the patter, and they took it, confused, and said thank you, and he nodded, and held out the next one. Chenle was sitting on the radiator beside him in his short-sleeved summer shirt with a gray hoodie zipped over it, which was against every rule in the handbook, with his glasses pushed up and his phone in his lap, not looking at it." },
    { n: "It was five days since the bridge. Nobody in the corridor knew there had been a bridge. Three men in good coats had been taken apart on it, slowly, in front of everyone Solar loved, by {!something that hummed!}, and three women had stopped on it, each for a voice, and been gone, and their shoes left in a row facing home. The household had walked back over the bay in the red without speaking. Jaemin had carried somebody's handbag the whole way and not noticed until the dorm door." },
    { s: 'jaemin', f: 'neutral', t: "My lady. Here." },
    { n: "He held out a melon bread. It was the last one in the bag. He didn't smile. He didn't say anything about the price, or the quality of the crust, or that she was his favorite customer, or that for her it was a hundred and fifty because she had a face he trusted. He just held it out." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'solar', f: 'neutral', t: "You're not charging." },
    { s: 'jaemin', f: 'neutral', t: "Closing-down sale." },
    { s: 'chenle', f: 'neutral', t: "He's been doing it since yesterday. He went to the bakery at six this morning and bought forty. Forty, Solar. With his own money. He doesn't have own money, it's Mitsuru's money." },
    { s: 'jaemin', f: 'neutral', t: "I'm going to give it back to her. In bread." },
    { n: "Solar took the melon bread. It was still a little warm from his hands, the paper bag soft. She didn't eat it. She held it, the way she'd held the hot cans on the hill." },
    { s: 'jaemin', f: 'neutral', t: "I just can't do the voice right now. The shop voice. I tried yesterday. I said *a hundred and eighty, best in the building*, to a first-year, and it sounded like somebody else was saying it. Somebody standing on a bridge." },
    { n: "He said it plainly. No pitch. Solar had known him in one life almost entirely through the pitch, the Social Chair who could sell anything to anyone, himself included, and it was strange how much plainer his face was without it, how much younger, how much it looked like Haechan's at three in the morning." },
    { s: 'chenle', f: 'neutral', t: "I keep listening. That's mine. I sit here and I listen to the whole floor. Every classroom. I can hear all of them if I try. Which teacher's in which room. Who's asleep." },
    { s: 'chenle', f: 'sad', t: "...I keep listening for {_three more people_}. Even here. I know they're not here. They wouldn't be at a *school*. I can't stop." },
    { choose: [
      { t: "(Split the bread three ways.)", flag: 'eqx-sd-bread-split', then: [
        { n: "She tore the melon bread into three, unevenly, the way you can't help tearing melon bread, and gave Jaemin the biggest piece and Chenle the one with the most crust, and they stood at the window and ate it, the three of them, without saying anything, and the sugar came off on their fingers.", sfx: 'bag' },
        { s: 'jaemin', f: 'neutral', t: "...That's a terrible business model." },
        { s: 'solar', f: 'neutral', t: "I'm not in business." },
        { s: 'jaemin', f: 'neutral', t: "No. Nobody is, today." }
      ] },
      { t: "They'll come back. My mothers.", then: [
        { n: "Jaemin looked at her. He'd heard her say it. The plural. Nobody in the world but the people in that dorm and that boarding house and the guesthouse across the river could have heard that word and understood it." },
        { s: 'jaemin', f: 'neutral', t: "Yeah. Okay. Yeah." },
        { s: 'jaemin', f: 'neutral', t: "I'll do the voice again when they do. I'll do a special. Mothers half price." },
        { n: "Chenle laughed, a short, startled, wet sound, and pushed his glasses up with one finger, and looked very hard at his phone." }
      ] },
      { t: "(Turn the sign back over.)", then: [
        { n: "She picked up the sign from the sill and turned it face up. *NA JAEMIN'S OFFICE HOURS.* Chenle's lettering, a little crooked. She stood it back against the window." },
        { s: 'jaemin', f: 'neutral', t: "...We're closed." },
        { s: 'solar', f: 'neutral', t: "You're open. You're just not charging." },
        { n: "He looked at the sign for a long moment. Then he left it up. When the bell went it was still standing there, and the carrier bag was empty, and three first-years were walking back to their classroom eating melon bread they hadn't paid for, looking over their shoulders at him like he was a saint or a madman.", sfx: 'bell' }
      ] }
    ] },
    { n: "On her way back to 3-F she passed the corridor window over the courtyard. Somebody had left a melon bread on the lid of the well. Still in its paper. Neatly. As if it had been put there, not dropped. Nobody in the corridor seemed to have seen it go down, and nobody went to get it." }
  ] },

  // ── 10/1 · the winter uniform ───────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-koromogae', date: '10/1', slot: 'morning', consumes: true, title: 'the change of clothes', place: 'Gekkoukan High · Front Gate', time: 'Morning',
    cast: { solar: 'Solar', hyein: 'Hyein', hanni: 'Hanni', jungwon: 'Jungwon', jihoon: 'Jihoon', cherry: 'Cherry', yunjin: 'Yunjin', minji: 'Minji' },
    scene: [
    { bg: 'gekkoukanhigh-autumn', music: 'tender' },
    { n: "The first of October was the change of clothes. The whole of Japan, it seemed, took off its summer on the same morning, the way a tree drops its leaves all at once in one cold night, and every school in the country went back into blazers, and Gekkoukan's hill was navy again from top to bottom, and smelled of wool that had been in a cupboard since June." },
    { n: "Hyein had been up since half past four." },
    { n: "Solar knew because she'd come down for water and found her in the dorm laundry room with the iron going and nine blazers on hangers on the drying rail, and Hyein in her pajamas and a cardigan pressing the last of them, a big one, the shoulders, with a damp tea towel, very carefully, the way you'd press something for a funeral. She hadn't been sleeping. Nobody had, not since the bridge, but Hyein had stopped pretending to on Monday and started doing other people's laundry at four in the morning instead, because her hands, she said, needed somewhere to be that wasn't her phone.", sfx: 'cloth' },
    { n: "So that was how they came up the hill on the first of October: pressed." },
    { n: "Every blazer she'd touched looked like it had been made for the person inside it. That was the thing. Nobody else on the hill would have known what they were looking at, but Solar could see it the way you see your own handwriting on someone else's envelope. Hanni's buttoned to the throat, the shoulders taken in so it sat on her like armor instead of a tent. Minji's let out at the arms, for the camera, so she could lift it without the seam pulling. Yunjin's with the sleeves already pushed to the elbow, because Yunjin had refused to let Hyein near her sleeves, and Hyein had pressed a crease into them at exactly the place Yunjin would push them to anyway, and Yunjin had looked at it for a long time at breakfast and then said *okay, that's fine, that's actually fine*." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And everyone wearing it their own way, which was the other thing about the first of October." },
    { n: "Jungwon at the gate with his armband on, the blazer buttoned, the tie in a knot so exact it looked printed, the pin dead center on the lapel. Jihoon coming up the hill behind him with his blazer over one shoulder and his tie loose and his collar open, which in October was an act of war, and Cherry beside Jihoon in a blazer and, under it, a cream cardigan with the sleeves pulled down over her hands to the knuckles, also against the rules, and a look on her face daring anyone to say so." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'jungwon', f: 'neutral', t: "Jihoon. Tie." },
    { s: 'jihoon', f: 'neutral', t: "It's on. Look. It's touching my neck. It's a tie." },
    { s: 'jungwon', f: 'neutral', t: "It's a scarf. You're wearing it as a scarf." },
    { s: 'jihoon', f: 'happy', t: "It's October. It's scarf season. I'm being seasonal. Cherry, tell him I'm being seasonal." },
    { s: 'cherry', f: 'neutral', t: "He's being an idiot. Seasonally." },
    { n: "Jungwon looked at the tie. Then at Hyein, coming up the hill a step behind Solar with dark circles under her eyes she'd covered so well only Cherry would have seen them, and Cherry had, and had touched her own face once, lightly, under the eye, in the corridor, as a signal, and Hyein had nodded, *I know*. Jungwon looked at the sleeve of his own blazer, which had been pressed at four in the morning by a girl who couldn't sleep." },
    { s: 'jungwon', f: 'neutral', t: "...Hyein. Thank you. For this. It's— it's the best it's ever been." },
    { s: 'hyein', f: 'neutral', t: "It's nothing. It's a blazer. I did nine." },
    { s: 'hanni', f: 'neutral', t: "She did eleven. She did yours and Mitsuru-senpai's too. Mitsuru-senpai doesn't even go here anymore. She just wanted to." },
    { n: "Hyein went pink and said *it was there, it was on the rail*, and walked on through the gate quickly with her bag held in front of her. Hanni went after her. Minji lifted the camera, and held it, and didn't film, and lowered it again, and looked at Solar." },
    { s: 'minji', f: 'neutral', t: "She pressed one for you too. Did you see? She hung it on your door." },
    { n: "Solar had seen. It was the one she had on. Hyein had done something to the cuffs. Turned them, or taken them up, so that they sat exactly at the bone of her wrist. They'd been a centimeter too long since April. Solar had never mentioned it. Hyein had noticed anyway, some time in the summer, and remembered, and waited, and this morning she'd fixed it, at four, in the laundry room, with three of the people Solar had come from gone off a bridge eight days before and nobody at all to ask." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { choose: [
      { t: "(Catch Hyein up. Say thank you.)", flag: 'eqx-sd-koromogae-thanked', then: [
        { n: "She caught her up in the shoe lockers. Hyein was changing into her indoor shoes with her back to the room. Solar put a hand on her shoulder, and Hyein went still under it.", sfx: 'latch' },
        { s: 'solar', f: 'neutral', t: "The cuffs. Thank you." },
        { s: 'hyein', f: 'neutral', t: "...They were too long. {~They were too long since *April*, unnie.~} It was making me crazy." },
        { n: "She didn't turn round. Her shoulder under Solar's hand was shaking, very slightly, the way a wire shakes in wind. Then she pulled her shoe on and stood up and said *I'm fine, I'm fine, we're going to be late*, and smiled, and went." }
      ] },
      { t: "(Fix Jihoon's tie.)", then: [
        { n: "She stepped in front of Jihoon at the gate and took the loose tie in both hands and knotted it, properly, quickly, the way she'd once done it for him in a stairwell at a different school before an assembly he'd been sure he'd be expelled at. He let her. He looked at the sky the whole time." },
        { s: 'jihoon', f: 'neutral', t: "...You've done that before." },
        { s: 'solar', f: 'neutral', t: "Once or twice." },
        { n: "Jungwon, beside them, watched it happen and didn't say anything, and wrote nothing down, and when they went in he walked on Jihoon's other side, so that between the two of them there was somebody on every side." }
      ] },
      { t: "(Go in. Don't look back at the hill.)", then: [
        { n: "She went in. She didn't look back at the hill, where the cherry trees were starting to turn and the whole school was coming up in navy, because if she looked back she knew what she'd be looking for, and it wasn't on the hill, it was on a bridge, in a row, facing home." }
      ] }
    ] },
    { n: "In homeroom the teacher with the glasses on the cord looked round at 3-F in its blazers, and at the exchange students, and at their perfect cuffs and straightened shoulders, and for a moment he seemed about to say something, a compliment perhaps, the kind a teacher pays a class on the first cold morning. Then he looked at the register, and said {_*and, ah*_}, at the gap, as always, and went on." }
  ] },

  // ── 10/21 · the composition ─────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-hometown', date: '10/21', slot: 'after', consumes: true, title: 'my hometown (400 characters)', place: 'Gekkoukan High · Classroom 3-B', time: 'After School',
    cast: { solar: 'Solar', sakura: 'Sakura', kazuha: 'Kazuha' },
    scene: [
    { bg: 'gekkoukan-classroom-evening', music: 'tender' },
    { n: "The last exam of the midterms was Japanese composition, and the question, in neat print at the bottom of the paper, was *Write about your hometown (400 characters)*, and every third-year in the building had written about Iwatodai, or Port Island, or the town an hour up the line where their grandparents lived, and had handed it in, and gone home." },
    { n: "Except, by the look of it, two." },
    { n: "Solar found them in their own classroom down the hall from 3-F at half past three, when the floor was emptying and the light had gone long and orange over the desks. Sakura was sitting on a desk by the window with her legs crossed and the exam question paper in her hands, the one you were allowed to keep, reading it aloud to the room like a commentator going over a replay. Kazuha was standing at the window rail with one hand on it, doing pliés. Slowly. Down and up. Perfect posture. As if the classroom were a studio and the rail were a barre, which, for Kazuha, every rail was." },
    { s: 'sakura', f: 'neutral', t: "*Write about your hometown.* Singular. That's the problem. That's the whole problem with the question. It's a tactical error on the part of the examiner. It assumes a single hometown." },
    { s: 'kazuha', f: 'neutral', t: "She wrote three." },
    { s: 'sakura', f: 'happy', t: "I wrote three. A hundred and thirty-three characters each, and one left over, which I used for a full stop. It's very efficient. I'd like it noted." },
    { s: 'solar', f: 'neutral', t: "Which three?" },
    { n: "Sakura looked at her. Then at Kazuha, going down and up at the rail, who didn't look round." },
    { s: 'sakura', f: 'neutral', t: "The one where I grew up. That one's easy. Kagoshima. The volcano. The ash on the cars in the morning. Everybody wrote that kind of thing. Then the one where I learned to talk for a living, because that's a hometown too, isn't it? The place where your voice comes from." },
    { s: 'sakura', f: 'neutral', t: "Then the one where I was a different girl. The one with the studio in Songdo. The one with the school uniform. Those are all mine. I don't get to pick. I didn't know which one the examiner wanted, so I gave him the set." },
    { n: "She said it brightly, in the voice of somebody calling a play. But she was holding the question paper so hard the edge of it had creased, and when she stopped talking she looked out of the window, at the hill and the town and the bay going copper in the sun, and didn't say anything for a while, which was the longest Solar had ever heard Sakura not say anything.", sfx: 'page' },
    { s: 'kazuha', f: 'neutral', t: "I wrote one. Osaka. My grandmother's street. The little shrine at the end of it, with the cat that sleeps on the offering box. That's the one I always write. Even when I'm someone else, it's still my grandmother's street." },
    { s: 'kazuha', f: 'neutral', t: "...Then I sat there for twenty minutes. Because I didn't know if it was true anymore. If the street's still there. {.If she is..} Time goes, at home, doesn't it. Without us." },
    { n: "Down. Up. Her hand on the rail. Her knuckles had gone white." },
    { s: 'kazuha', f: 'neutral', t: "I wrote it anyway. In the present tense. *There is a cat.* So that if anyone checks, it's on paper." },
    { choose: [
      { t: "What would you write here? About Iwatodai.", then: [
        { n: "They both looked at her. Then at each other. It was Kazuha who answered, still at the rail, still very straight." },
        { s: 'kazuha', f: 'neutral', t: "*It is very kind. Everyone is very kind. The landlady makes lunch.*" },
        { s: 'sakura', f: 'neutral', t: "*And nobody asks where you're from.*" },
        { n: "Neither of them said it like a complaint. They said it like a fact, the way you'd say the weather. Sakura folded the question paper in half, and in half again." }
      ] },
      { t: "(Take the paper. Write your own, on the back.)", flag: 'eqx-sd-hometown-written', then: [
        { n: "She held out her hand. Sakura gave her the question paper. She turned it over and took a pen and wrote, on the blank back of it, in the margin of a test she hadn't taken in this room, the words that came, which weren't four hundred characters and weren't about one town." },
        { n: "A porch with snow on it. A garden at low tide. A window with a desk under it in Seoul. A dorm on a hill by the sea where the light was always on in one room." },
        { n: "She gave it back. Sakura read it. Kazuha came off the rail and read it over her shoulder. Neither of them said anything about it. Sakura folded it in half, carefully, and put it in her blazer, in the inside pocket, the way Solar had seen Haechan keep a receipt." }
      ] },
      { t: "The examiner won't mind. Nobody here minds anything.", then: [
        { s: 'sakura', f: 'neutral', t: "I know. That's what I'm scared of. He'll give me full marks. Three hometowns. He'll put a little circle on it." },
        { s: 'sakura', f: 'serious', t: "I want him to put a question mark. I want *one person* in this building to look at it and go, *wait*." }
      ] }
    ] },
    { n: "They walked out together, the three of them, through the emptying corridor. At the stairs Kazuha stopped and looked back into the classroom, at the window rail, and touched her own fingers, as if counting them, and went on." },
    { n: "On Monday the papers came back. Sakura's had full marks. A neat red circle round each of the three hometowns. Nothing in the margin. She showed it to Solar at lunch without a word, and then{|} she put it in the bin.", sfx: 'soft' }
  ] },

  // ── 10/26 · the walk-through ────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-walkthrough', date: '10/26', slot: 'after', consumes: true, title: 'fire regulations', place: 'Gekkoukan High · Third-Year Floor', time: 'After School',
    cast: { solar: 'Solar', jungwon: 'Jungwon' },
    scene: [
    { bg: 'gekkoukan-culture-festival', music: SCHOOL },
    { n: "Three days to the culture festival, and the whole school had turned itself inside out." },
    { n: "Every classroom on the third floor had become something else. 3-A was a haunted house with black bin bags taped over the windows and a first-year somebody's little brother had been bribed to lie in a box. 3-C was a café with paper flowers on every desk. 3-D had built, out of cardboard and an enormous amount of tape, what was either a castle or a very ambitious shoe locker. 3-F was going to do okonomiyaki on two borrowed griddles in the courtyard, and Hanni had a fire extinguisher form, and Haechan had already burned his thumb on Saturday practicing at the dorm, and was not talking about it." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And down the middle of all of it, at four o'clock, with a clipboard and the armband and a measuring tape clipped to his belt like a holster, came Jungwon." },
    { n: "Solar fell in beside him at 3-B because Hanni had sent her to find out whether the griddles needed a second extinguisher or just a bucket, and she'd found him there, and he'd said *walk with me, I'll tell you at the end*, and she'd been walking with him for twenty minutes." },
    { n: "He went into every room. He measured the space between the haunted house's black curtains and the door. He made 3-C move their paper flowers away from the light fittings. He crawled under the cardboard castle on his back with a torch in his teeth to check something about its supports and came out with tape in his hair and said *it's fine, it's beautiful, it'll hold*, and 3-D cheered him like he'd scored.", sfx: 'click' },
    { n: "He was good at it. He'd always been good at it. At Hanlim she'd watched him do exactly this every autumn, the clipboard and the tape and the patience, and the school had loved him for it in the exhausted, irritated way schools love the one person who makes everything actually happen. He walked faster here. That was the only difference she could see. As if he were trying to get somewhere before something else did." },
    { s: 'jungwon', f: 'neutral', t: "Bucket and an extinguisher. Both. Hanni's form says one. Hanni's being optimistic. Haechan has already burned himself once." },
    { s: 'solar', f: 'neutral', t: "How do you know that?" },
    { s: 'jungwon', f: 'neutral', t: "He told me. He said *don't tell her*. I'm telling you because he said it in the tone that means tell her." },
    { n: "They stopped at the window at the end of the corridor, the one over the courtyard. Down below, the first stalls were going up round the edge of the paving, poles and tarpaulins, in a careful ring, every one of them a good three meters back from the yellow sign and the lid. Nobody had told the classes where to put them. Jungwon's clipboard had a map of the courtyard on it, the stalls drawn in, and in the middle, where the well was, a small empty circle he'd drawn with a compass." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'jungwon', f: 'neutral', t: "I didn't put anything there. I didn't have to. Every class asked for a spot round the edge. {_Nobody asked for the middle._} The middle's the best spot. At home you'd fight for the middle." },
    { n: "He looked at the circle on his clipboard for a moment. Then he looked at his watch." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "He hadn't slept since Saturday. Nobody had. Saturday was the steps, and what had happened on the steps, and the long climb back up with one fewer than had gone down. On Sunday morning, Solar knew, Jungwon had ironed Akihiko's good shirt at six, for the Group's chapel, without asking anyone if he should. He'd known where it was." }
    ], else: [
      { n: "He hadn't slept much since Saturday. Nobody had. Saturday was the steps, and three men going down after their wives with no Personas and no sense, and the party bringing every one of them back up out of the red, which was the only part of Saturday anybody said out loud." }
    ] },
    { s: 'jungwon', f: 'neutral', t: "Mr. Kim's moving into the dorm tonight. Mitsuru said yes this morning. I said I'd help with his boxes. He's got four. I packed them. He kept putting things in, in the wrong order. Her reading glasses. The good ones. Then he took them out again and put them in his pocket." },
    { n: "He said it in Korean, quietly, so the second-years taping paper chains to the corridor ceiling behind them wouldn't understand. Her mother. Not this mother, not either of the others. The one with the reading glasses, who didn't buy cover stories, and had never once bought one of his. He'd been tutoring her husband on the train timetables for a month so the man would have something to hold that had numbers in it." },
    { choose: [
      { t: "You don't have to carry all of it.", then: [
        { s: 'jungwon', f: 'neutral', t: "I'm not carrying all of it. I'm carrying four boxes. And a clipboard." },
        { n: "He tried to say it lightly. It didn't come out light. He looked at the courtyard instead of at her, at the stalls going up in their careful ring." },
        { s: 'jungwon', f: 'serious', t: "If I can make three days go right, Solar. Just three days. A festival with nobody hurt. Everyone's stall where it's supposed to be. The girls on the stage at two o'clock. Then that's one thing. That's a whole thing that went right." }
      ] },
      { t: "(Take the clipboard. Do the last two rooms with him.)", flag: 'eqx-sd-walkthrough-helped', then: [
        { n: "She took the clipboard out of his hands. He let it go with the faint surprised resistance of a man who hasn't put a thing down in days. She read the next item. *3-E: fortune-telling, candles?*" },
        { s: 'solar', f: 'neutral', t: "Candles. Yes or no." },
        { s: 'jungwon', f: 'neutral', t: "...No. Battery ones. They've got battery ones. I made them buy battery ones." },
        { n: "They did the last two rooms like that, her reading, him answering, and in 3-E a girl in a paper witch's hat asked if they wanted their fortunes told and Jungwon said *no*, very fast, before Solar could open her mouth, and then apologized to the girl for a whole minute." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] },
      { t: "Tell me about the stage. The girls' slot.", then: [
        { s: 'jungwon', f: 'happy', t: "Two o'clock on the Saturday. The best slot. I moved the brass band. They were furious. I told them it was for the exchange program. Nobody here argues with the exchange program." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'jungwon', f: 'neutral', t: "Chaewon wanted to know how many people the gym holds. Exactly. I told her four hundred and twelve. She wrote it on her hand." }
      ] }
    ] },
    { n: "At the bottom of the stairs he took the clipboard back and tucked it under his arm, and looked at his watch again, and said he had to go, the boxes, and then didn't go, and stood for a second in the doorway of the shoe lockers with his armband on, a small precise boy in a perfectly pressed blazer, looking out at the hill as if it were further than it was." },
    { s: 'jungwon', f: 'neutral', t: "Three days.{|} Then it's November." },
    { n: "He went. Solar watched him all the way down the hill until the trees took him, walking fast, a step ahead of something." }
  ] },

  // ── 11/16 · the pin ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-pin', date: '11/16', slot: 'morning', consumes: true, title: 'the spare', place: 'Gekkoukan High · Front Gate', time: 'Morning',
    cast: { solar: 'Solar', sunghoon: 'Sunghoon', mitsuru: 'Mitsuru', jay: 'Jay' },
    scene: [
    { bg: 'gekkoukanhigh-autumn', music: 'badfeeling' },
    { n: "Sunghoon lost his pin on a Monday night, somewhere between Hagakure's long counter and the guesthouse gate, and on Tuesday morning he came up the hill without it." },
    { n: "It was cold for the first time, really cold, the kind of November morning that turns your breath into a thing you can see and makes the hill seem steeper. The cherry trees had gone to bare black twigs. The whole school was in scarves. And at the gate, as there was every morning now, a teacher on duty, the PE teacher with the whistle on a cord, saying *good morning, good morning* to the stream of students in a voice like a man counting sheep." },
    { n: "Solar was a few steps behind Sunghoon and Jay. She saw it happen." },
    { n: "The PE teacher's eye ran over Sunghoon the way it ran over everyone, and then stopped. Came back. Stayed. Something sharpened in it, slowly, the way a picture sharpens when you finally get the focus right." },
    { s: 'sunghoon', f: 'neutral', t: "Good morning." },
    { n: "The teacher put out a hand, not touching, just in front of him, the way you'd stop a car." },
    { n: "*Which class are you?* he asked. In ordinary, brisk, faintly suspicious Japanese, the Japanese of a man who has been on gate duty for twenty years and knows a stranger when he sees one. *I don't know your face. Where's your homeroom? Who's your teacher?*" },
    { n: "Sunghoon opened his mouth. Nothing came out. He'd been at the school since July. He'd been through this gate sixty mornings. This man had said *good morning* to him on every one of them." },
    { s: 'jay', f: 'neutral', t: "He's with me. He's— exchange. Kirijo. He forgot his—" },
    { n: "Jay touched his own lapel, where his own pin was. The teacher looked at it. His face did the thing Solar had seen every teacher's face in this building do since April, at a pin, a soft brief vagueness, a cloud going over. Then he looked back at Sunghoon's empty lapel, and the cloud went, and the question came back." },
    { n: "*And you? Which class?*" },
    { n: "Somebody stepped in front of the teacher. A woman in a long gray coat, at seven fifty in the morning, with a small white box in her hand." },
    { s: 'mitsuru', f: 'neutral', t: "Good morning, sensei. He's one of mine. My apologies. He lost it last night. I have a spare." },
    { n: "She opened the box. There were six more in it, in a row on a bed of cotton wool, tiny and gold. She took one out and held it out to Sunghoon, and he took it with fingers that had gone stiff and clumsy, and put it on, crooked, and Mitsuru reached up without a word and straightened it.", sfx: 'click' },
    { n: "The PE teacher looked at the pin. The cloud came over his face, and this time it stayed. He nodded. He said *good morning*, pleasantly, to all four of them, as if he'd only just noticed they were there, and turned to the next student, and the stream went on through the gate." },
    { s: 'sunghoon', f: 'neutral', t: "...He knew me. For a second. He looked right at me. He didn't know who I was, and {_he *wanted to know*_}." },
    { s: 'sunghoon', f: 'neutral', t: "That's the first time anybody in this building's wanted to know anything about me since July." },
    { n: "He was looking at the gate, not at any of them. His breath went up in a cloud and hung there." },
    { s: 'mitsuru', f: 'serious', t: "The Group's letter asks the staff not to inquire. It's a standard letter. We send it to every partner school." },
    { s: 'jay', f: 'neutral', t: "Does it usually work like that? Every partner school? On every teacher? For seven months?" },
    { n: "Mitsuru didn't answer straight away. She closed the white box. She looked down at it in her gloved hands, the little gold crest on the lid, the Group's crest, her father's and his father's, and Solar watched something go across her face that she hadn't seen there since a different winter, the look of a girl who has signed something because it was already signed." },
    { s: 'mitsuru', f: 'neutral', t: "...{.It's a very good letter..}" },
    { choose: [
      { t: "Take it off. See who asks.", flag: 'eqx-sd-pin-off', then: [
        { n: "Sunghoon looked at her. His hand went to the pin. For a second Solar thought he'd do it, unpin it, walk back out through the gate and in again and let the PE teacher ask him his name, just to be asked." },
        { s: 'sunghoon', f: 'neutral', t: "...Not today. It's cold. I'll get stopped and I'll stand here till lunch, and he'll want my parents' number." },
        { s: 'sunghoon', f: 'neutral', t: "But I'll know I can. That's something. I'll know there's a way to be asked." }
      ] },
      { t: "(Ask Mitsuru for a spare. For yourself.)", then: [
        { n: "Mitsuru looked at her for a long moment. Then she opened the box again, and took one out, and pressed it into Solar's palm and closed her fingers over it, the way you'd give someone a key." },
        { s: 'mitsuru', f: 'neutral', t: "You don't need it. You were never on the list. Nobody has ever asked you anything here." },
        { s: 'mitsuru', f: 'neutral', t: "Keep it anyway. I'd like to know where they all are." }
      ] },
      { t: "(Walk Sunghoon in.)", then: [
        { n: "She fell in at his other side, so that he had Jay on one and her on the other, and they walked him up to the shoe lockers like that, and he didn't say anything all the way, and changed his shoes, and at the stairs he touched the pin on his lapel once, as if to check it was still holding him in place, and went up." }
      ] }
    ] },
    { n: "When Solar looked back from the doors, Mitsuru was still at the gate in the long gray coat with the white box in her hands, not going, watching the stream of students go past her and the PE teacher say good morning to every one of them, and every one of them, pinned or not, say good morning back." }
  ] },

  // ── 12/2 · the parcels ──────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-parcels', date: '12/2', slot: 'lunch', consumes: true, title: 'for Hyein-chan', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', hanni: 'Hanni', hyein: 'Hyein', aigis: 'Aigis' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "By December everybody in 3-F brought things to Hanni." },
    { n: "Not to Hyein. That was the part Solar watched happen all week and couldn't stop watching. Hyein was right there, at her desk by the door, in Hanni's cardigan over her blazer and a scarf indoors and a cough she kept swallowing behind her hand, and nobody in 3-F went up to her. They went to Hanni. At the start of lunch, one by one, as if there were a system, which there was, because Hanni had made one without telling anybody." },
    { n: "Ayane-chan with a packet of cough sweets, the honey ones from the pharmacy on the strip. Kondo, red to the ears, with a hand warmer still in its wrapper. Mizuki-chan with a photocopy of the history notes from the two days Hyein had missed, and the notes from the day before that, in case. A girl from the back row Solar had never once heard speak with a thermos of something that smelled of ginger and her grandmother's kitchen." },
    { n: "*For Hyein-chan*, they said, every one of them, and put it on Hanni's desk, and Hanni said *thank you, Kondo-kun*, *thank you, Mizuki-chan*, the name every time, and wrote something very small in the corner of her notebook, and when the giver had gone back to their seat she got up and took the thing across the room to Hyein's desk and put it down there, and came back." },
    { s: 'solar', f: 'neutral', t: "Why don't they give it to her?" },
    { s: 'hanni', f: 'neutral', t: "Because she'd do a bit about it. She'd make it a whole thing, for an hour, so nobody had to see her take it. And then she'd give it to someone else." },
    { s: 'hanni', f: 'neutral', t: "So they give it to me. And I give it to her. And she has to take it, because it's from me, and she can't do a bit about me. I know all her bits." },
    { n: "She didn't look up from the notebook when she said it. She was writing in the margin. Solar could read it upside down. Not the things. The names. *Ayane. Kondo. Mizuki. Saeki.* Everyone who'd come to her desk since Monday. Twenty-three names. Nearly the whole class." },
    { s: 'hanni', f: 'neutral', t: "When we go home, I want to remember who did. That's all." },
    { n: "She said *when*, Solar noticed. Not *if*. She'd said it the same way at the dorm table on Sunday, and on the stairs at midnight in the red, where she'd stood in front of her sister on a floor made of water and something old and enormous had answered when she'd called it. She'd come back from the Tree saying *when* like a stake driven into the ground." },
    { n: "Across the room Hyein looked at the pile on her desk, the sweets and the hand warmer and the notes and the thermos, and then at Hanni, with an expression that was all the bits she wasn't allowed to do. Then she coughed, and unwrapped a honey sweet, and put it in her mouth, and turned to the window.", sfx: 'bag' },
    { ifFlag: 'dead.aigis', then: [
      { n: "The desk beside hers was the one with the bottle on it. Somebody had changed the flowers on Monday. {!White chrysanthemums!} again, three, fresh, the stems cut on the slant. Nobody had said who. The girl who'd done it the first time had been absent on Monday." },
      { s: 'hanni', f: 'sad', t: "...They keep asking me where she went. The girls. They ask me because I know everything. I said she transferred. I said it to nine people." },
      { s: 'hanni', f: 'sad', t: "Nine people believed me.{|} I wanted one of them not to." },
      { n: "She wrote something else in the notebook, at the bottom, under the twenty-three names, and turned the page before Solar could read it." }
    ], else: [
      { n: "Aigis was standing beside Hyein's chair. Not by the door. She'd stood there every lunchtime since the Tree, upright, attending, in the cream sweater with the cuffs turned twice, and every lunchtime 3-F looked at her there and then looked away, the way you'd look away from someone holding a door." },
      { s: 'aigis', f: 'neutral', t: "Hanni-san. Kondo-san's hand warmer is a brand with a heating duration of eight hours. I have informed Hyein-san. She said, *that's so long*. I believe she was pleased." },
      { s: 'hanni', f: 'happy', t: "Thank you, Aigis. Write it down for me later?" },
      { s: 'aigis', f: 'neutral', t: "I have already written it down." }
    ] },
    { choose: [
      { t: "Put my name in. I'll bring something tomorrow.", flag: 'eqx-sd-parcels-name', then: [
        { s: 'hanni', f: 'neutral', t: "You're already in. You're at the top. You were in before anybody." },
        { n: "She turned the notebook round. At the top of the first page, above Ayane and Kondo, in Hanni's small round hand, there was a single first name and, after it, a little drawn box, empty, the size of a surname, as if she'd left room for it to arrive." }
      ] },
      { t: "Who's bringing things to you?", then: [
        { n: "Hanni's pen stopped. She looked at the page for a long moment, at the twenty-three names, at the space under them." },
        { s: 'hanni', f: 'neutral', t: "{~I'm fine. I'm—~} I'm not the one who's coughing." },
        { s: 'solar', f: 'neutral', t: "You're the one who's been awake since Monday." },
        { n: "Hanni didn't answer. She closed the notebook. Then she reached over and took one of the honey sweets off the top of her own lunch box, where somebody, Solar hadn't seen who, had left one, and unwrapped it, and ate it, which was, Solar understood, the most Hanni was going to admit to, today.", sfx: 'book-close' }
      ] },
      { t: "(Take the thermos over yourself.)", then: [
        { n: "She took the ginger thermos off Hanni's desk before Hanni could, and carried it across, and put it in Hyein's hands, and Hyein looked up at her with wet eyes and opened her mouth to make a joke, and Solar said *don't*, and Hyein didn't, and drank, and coughed, and drank again." }
      ] }
    ] },
    { n: "At the end of lunch the girl from the back row came for her thermos. Hyein gave it back with both hands and said thank you in her careful Japanese, and the girl said *get well soon, Hyein-chan*, and went red and fled. In the corner of her notebook, in tiny letters, Hanni wrote *Saeki*, and underlined it twice." }
  ] },

  // ── 12/6 · the door ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-listening', date: '12/6', slot: 'after', consumes: true, title: 'outside the door', place: 'Gekkoukan High · Arts Wing', time: 'After School',
    cast: { solar: 'Solar', danielle: 'Danielle', mark: 'Mark' },
    scene: [
    { bg: 'school-hallway', music: 'night' },
    { n: "In July there had been eleven first-years on the corridor floor outside the music room. By December there were none." },
    { n: "Solar noticed it on Monday on her way to the faculty office. The arts wing was cold, the radiators ticking, the long windows gray with the early dark, and from the end of it, through the music room's open door, came the piano, and the corridor in front of the door was bare. No line of backs against the wall. No scraps of paper sliding under the door. Just the music coming out into the empty hall and going on down it, with nobody there to stop it.", sfx: 'tick' },
    { n: "Then she saw that the corridor wasn't empty. There was somebody standing in the alcove by the fire door, ten meters short of the music room, in the dark, in a long coat over her blazer, with her back against the wall and her arms folded, listening." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'danielle', f: 'neutral', t: "Don't. Don't say anything. Stand here. You're blocking the light." },
    { n: "Solar stood there. Danielle moved over to give her half the alcove without looking at her. It was cold enough to see their breath. From the music room came something slow, in a minor key, that Solar half knew and couldn't name; he played it like he was thinking about something else, and it was more beautiful that way." },
    { s: 'solar', f: 'neutral', t: "Where did the first-years go?" },
    { s: 'danielle', f: 'neutral', t: "They stopped coming. End of October. One day there were six, the next day two, then none. I asked one of them. I said, *don't you like the piano anymore?* She said, {%*oh, I like it*%}. Like she meant it. And then she didn't come." },
    { s: 'danielle', f: 'neutral', t: "They stopped sliding paper under the door too. He didn't say anything. He just started playing without requests. He's been playing for nobody for a month." },
    { s: 'danielle', f: 'neutral', t: "Except me. Out here. Where he can't see. Don't tell him." },
    { n: "The song ended. There was a pause. Then four notes, very quietly, the four from the station, and then nothing. The gap where the fifth should go. He sat in it for a long time. Solar could feel him sitting in it from here." },
    { n: "Then he started something else, something cheerful, too fast, the way you'd start talking about the weather to cover a silence." },
    { s: 'danielle', f: 'neutral', t: "...He does that. Every day. The four. Then he chickens out." },
    { n: "She said it without any meanness. She said it the way you'd say it about someone whose habits you'd known a long time, in a lot of rooms, in a lot of moods, from a lot of angles, some of which you'd never tell anybody about. Solar knew some of those rooms. Danielle knew she knew. Neither of them was going to say a word about any of it, in this corridor or anywhere else, and that was its own agreement, old and unsigned." },
    { choose: [
      { t: "Go in. Sit with him.", then: [
        { s: 'danielle', f: 'neutral', t: "No." },
        { n: "That was the whole answer for a while. Then:" },
        { s: 'danielle', f: 'neutral', t: "If I go in, he'll play for me. He'll do the voice. He'll ask what I want to hear and he'll make it funny. And then it's a *thing*." },
        { s: 'danielle', f: 'neutral', t: "Out here it's just piano. Out here I'm just a girl in a hallway. I'd like one thing in this town that isn't a thing." }
      ] },
      { t: "(Slide a request under the door.)", flag: 'eqx-sd-listening-request', then: [
        { n: "She tore a page out of her notebook and wrote on it and went down the corridor, past the alcove, and crouched and slid it under the music room door, the way the first-years had done in July. Behind her she heard Danielle hiss *Sol*, appalled.", sfx: 'steps-wood' },
        { n: "The cheerful song stopped. A long silence. Then a chair scraping, and feet, and the paper being picked up, and then, after a moment, Mark's voice, through the door, uncertain and very young." },
        { s: 'mark', f: 'surprised', t: "...Hello? Is somebody— hi. Hi. Okay. Yeah. I can do that." },
        { n: "He sat back down. He played what she'd asked for, which was the first song he'd ever played in this room, in July, for eleven first-years on the floor, and he played it all the way through, and in the alcove Danielle put her hand over her mouth and didn't move until it was over." }
      ] },
      { t: "(Stand with her. Listen.)", then: [
        { n: "She stood with her. They listened. He played for half an hour, one thing after another, and they stood in the cold alcove with their arms folded and their breath going up, and never once did either of them look at the other, and it was, Solar thought, the closest she and Danielle had ever been." }
      ] }
    ] },
    { n: "At five the caretaker came along the corridor with his keys. Danielle was gone before he reached the alcove, through the fire door, without a sound, the way she'd always been able to leave a room. The music stopped. Mark came out of the music room with his bag and saw Solar standing there alone in the dark.", sfx: 'rattle' },
    { s: 'mark', f: 'neutral', t: "Sol. Hey. Were you— have you been out here? It's freezing. You should've come in. I'd have played you something." },
    { n: "He looked down the empty corridor, at the bare floor where the first-years had sat. He rubbed the back of his neck." },
    { s: 'mark', f: 'neutral', t: "...{.Somebody was listening..} Today. I could tell. You can always tell, right? When somebody's listening." }
  ] },

  // ── 12/20 · the roof, the cold ──────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-count', date: '12/20', slot: 'lunch', consumes: true, title: 'one, two, three, four, five', place: 'Gekkoukan High · Rooftop', time: 'Lunchtime',
    cast: { solar: 'Solar', chaewon: 'Chaewon', yunjin: 'Yunjin', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae' },
    scene: [
    { bg: 'rooftop-day-winter', music: 'badfeeling' },
    { n: "Nobody ate on the roof in December. That was why the five of them did." },
    { n: "It was the far end, by the stairwell door, the opposite corner from the water tank, where the wall of the stairwell blocked the wind off the bay and the low winter sun lay on the concrete like a thin blanket that didn't quite reach. They were sitting in a row on folded-up gym mats Sakura had liberated from the PE store, five girls in navy with five scarves and five pins and five lunch boxes on their knees in five furoshiki, the cloths Mrs. Oka wrapped them in every morning. Solar came up because Yunjin had texted *roof. now. bring nothing.* and then, a minute later, *bring a coat*." },
    { s: 'chaewon', f: 'neutral', t: "One, two, three, four, five. Six. Sit. On the end. You'll get the sun." },
    { n: "It was the last week of term. The finals were back. The whole school had the slack, dazed feeling of the days before a holiday, and Fuuka had said at breakfast, in her soft careful voice, looking at her rice, that on Tuesday night the moon would go into the earth's shadow at the very moment of the solstice, and turn red, and that it hadn't happened like that in hundreds of years. Nobody had said anything after that. Akihiko had passed the soy sauce." },
    { n: "Up here nobody mentioned Tuesday." },
    { n: "They opened their lunch boxes. Mrs. Oka's lunches had kept coming. Every morning since the girls moved out there'd been a cloth bundle on the guesthouse step at six, five boxes knotted together, one more than there were girls at the guesthouse, and nobody ever saw who left it, and every morning they took it in, because the other choice was leaving it on the step. They were beautiful. They always were. Rice with a pickled plum in the middle, like a lunch in a picture book. Rolled omelette. A little fish. Spinach with sesame. And at the top, in each, the small paper parcel folded like a gift, and inside it, Solar knew without looking, a rice cake. Round. White. Soft. Dusted with flour." },
    { n: "Sakura ate hers first, the way she always did, in two bites, talking. Eunchae ate half and saved half for later and put it back in its paper, which she always did too. Chaewon ate hers looking at the others, counting them as she chewed." },
    { n: "Kazuha unwrapped hers, and looked at it on its paper in her lap for a while, and then got up, and walked to the fence, and set it down on the narrow concrete ledge at the bottom of the chain-link, by itself, facing out over the bay, and came back, and sat down.", sfx: 'set-down' },
    { s: 'kazuha', f: 'neutral', t: "For the friend. {_The one who follows._} In Japan we leave a little rice. My grandmother always did." },
    { n: "Nobody laughed. Sakura stopped talking." },
    { n: "Yunjin hadn't opened her paper at all. She was holding it in her gloved hand, turning it over, the way you'd turn over a stone you'd picked up on a beach and weren't sure about. She saw Solar see her. She put it in her coat pocket." },
    { s: 'yunjin', f: 'neutral', t: "Later. I'm not hungry." },
    { s: 'chaewon', f: 'neutral', t: "You're always hungry." },
    { s: 'yunjin', f: 'neutral', t: "Not today." },
    { n: "Chaewon looked at her for a second too long. Then she looked out at the bay, at the bridge going over it in the cold white light, and her lips moved, and Solar knew she was counting again." },
    { s: 'chaewon', f: 'serious', t: "Rule. New one. Over the holidays, everybody texts me when they go to sleep. And when they wake up. Every day. I don't care what time. Just *awake* and *asleep*." },
    { s: 'sakura', f: 'neutral', t: "That's two texts a day times four people times sixteen days. That's a hundred and twenty-eight texts. I'm going to need a plan." },
    { s: 'chaewon', f: 'neutral', t: "Then make a plan. You love a plan." },
    { s: 'eunchae', f: 'neutral', t: "Can I text you when I'm *nearly* asleep? I'm always nearly asleep." },
    { s: 'chaewon', f: 'happy', t: "Yes. That counts. *Nearly* counts." },
    { n: "She looked at Solar on the end of the row, in the thin sun." },
    { s: 'chaewon', f: 'neutral', t: "You too. You're in the count. I told you in July." },
    { choose: [
      { t: "Awake and asleep. Every day.", flag: 'eqx-sd-count-in', then: [
        { n: "Chaewon nodded, once, the way you'd nod at a signature, and took out her phone and typed something, and Solar's own phone buzzed in her pocket. A new contact. Chaewon had saved herself in it, at some point, without asking. *Chaewon (count)*.", sfx: 'beep' },
        { s: 'chaewon', f: 'neutral', t: "Test text. Say awake." },
        { s: 'solar', f: 'neutral', t: "I'm sitting next to you." },
        { s: 'chaewon', f: 'neutral', t: "Say it anyway." }
      ] },
      { t: "(Take Kazuha's rice cake off the ledge.)", then: [
        { n: "She got up and went to the fence. The rice cake sat on the ledge in its paper, white against the gray concrete. A little flour had blown off it onto the ledge, in a fine pale line pointing back toward the stairwell door." },
        { n: "She picked it up. It was cold. Colder than it should have been, after an hour in a lunch box in a warm coat; cold as if it had been in the shade all morning. She wrapped it back up and put it in her own pocket, and when she turned round all five of them were watching her, and Kazuha's face was very still." },
        { s: 'kazuha', f: 'neutral', t: "...It's all right. The friend can have something else. I'll leave it a sweet. A sweet is better. Nobody minds a sweet." }
      ] },
      { t: "(Lean into Yunjin. Share her scarf.)", then: [
        { n: "She shifted along the mat until her shoulder was against Yunjin's, and Yunjin, without looking, unwound one end of her scarf and put it round Solar's neck too, so that they were tied together by it, badly, like two kids in a three-legged race, and they sat like that in the cold until the bell went, and Yunjin's hand stayed in her coat pocket, round the paper parcel, the whole time." }
      ] }
    ] },
    { n: "When the bell went they got up, five and one, and folded the mats, and went in. At the stairwell door Chaewon stopped and counted them through. *One, two, three, four, five.* Then, after a beat, looking at the empty roof behind them, the ledge, the bay, the bridge in the white light: {!*six*!}." },
    { n: "Nobody was behind them. Solar was already through the door. Chaewon frowned, and counted again, and got five, and shook her head, and laughed at herself, a short, unhappy laugh, and came in, and pulled the door shut, hard.", sfx: 'slam' }
  ] },

  // ── 1/11 · the centre test ──────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-cram', date: '1/11', slot: 'lunch', consumes: true, title: 'listening section', place: 'Gekkoukan High · Classroom 3-A', time: 'Lunchtime',
    cast: { solar: 'Solar', jaehyun: 'Jaehyun' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "The national entrance tests were on Saturday, and the third year at Gekkoukan had stopped being people." },
    { n: "In January it happened every year, the teachers said, as if it were weather. The whole floor went gray and quiet and smelled of instant coffee and correction fluid, and at lunch nobody went to the roof or the shop or the courtyard, they sat at their desks with their lunches open and untouched beside their practice papers and didn't look up, and the corridors were empty except for the ones who'd already got their places, walking very carefully, the way you'd walk through a ward." },
    { n: "The exchange students weren't taking the tests. They weren't applying anywhere. Nobody had asked them to. Nobody had asked them anything since April. In 3-F, Haechan was asleep. In the corridor, Junpei was pretending to be taking them, loudly, for solidarity." },
    { n: "Jaehyun was in 3-A, two doors down, and when Solar put her head round the door at lunch with the umbrella he'd left in the shoe lockers on Saturday, he was sitting at a desk that wasn't his, beside a Gekkoukan boy with a shaved head and a baseball team jacket over his blazer, with one earbud each, both of them bent over a practice paper." },
    { s: 'jaehyun', f: 'neutral', t: "Number nine. Listen again. The man says he'll *come by after work*. Not *come back*. *Come by.* It's a trap. They want you to pick C." },
    { n: "He said it in English. Then in slow careful Japanese. The boy with the shaved head listened to the recording again with his eyes shut and his whole face screwed up, and then opened his eyes and circled B, and Jaehyun said *yes*, and the boy looked at him like he'd been handed a winning lottery ticket." },
    { n: "She stood in the door. Jaehyun saw her. He held up a finger, *one minute*, without taking his eyes off the paper." },
    { n: "He'd been tutoring the boy since Thursday, it turned out. Since the boy, whose name was Hirano and who had a place at a university in Osaka riding on his English score, had come up to him in the shoe lockers and asked, in very bad English, very red in the face, whether it was true that he was from America. Jaehyun had said *yes*, which was true in one way and not in any of the others, and had been sitting beside him every lunch since, with one earbud each, doing the listening section." },
    { n: "Hirano went to wash his face before fifth period. Jaehyun leaned back in the borrowed chair and stretched, and his back cracked, and he looked older than he was, the way he'd looked older than he was in the hospital corridor in November, sitting by his father on a bench for nine days.", sfx: 'crack' },
    { s: 'jaehyun', f: 'neutral', t: "He's going to pass. He's going to get a sixty. Maybe a sixty-five. Last week he was getting forties." },
    { s: 'solar', f: 'neutral', t: "You like it." },
    { s: 'jaehyun', f: 'neutral', t: "...I like that it's got a number. Saturday he'll get a number, and in March he'll go to Osaka, and it'll be because of the number. Something's going to happen to somebody in this building on a date.{|} A good thing. That I helped with." },
    { n: "He looked at the practice paper. The numbers in the margin, the circles. The way their father had looked at a balance sheet in a study on the Upper East Side, which was a room in a life that sat on his shoulders like a coat he'd outgrown and couldn't take off. Dad had planned it all out, once: the school, the course, the internship, the year. A number on every line." },
    { s: 'jaehyun', f: 'neutral', t: "Dad asked me last night what I'd put. If I were taking it. Which course." },
    { s: 'jaehyun', f: 'neutral', t: "He's never asked me that. He's always told me. He sat on the end of my bed at the guesthouse with his tie off and asked me like he didn't know the answer. I said I didn't know either. He said, *that's all right*." },
    { n: "He said the last part in their father's voice. Not mocking. Just to hear it again." },
    { choose: [
      { t: "What would you have put?", flag: 'eqx-sd-cram-asked', then: [
        { n: "He thought about it for a long time. Hirano's earbud was still in his hand, the wire trailing, tinny, the recording still going, a man on a train platform telling a woman he'd come by after work." },
        { s: 'jaehyun', f: 'neutral', t: "...Something with a track in it. Something where nobody looks at a balance sheet, they look at a stopwatch." },
        { s: 'jaehyun', f: 'serious', t: "Don't tell him. I want to tell him myself. I want to see his face do the thing it did last night again." }
      ] },
      { t: "(Put the earbud in. Do number ten with him.)", then: [
        { n: "She took the earbud and put it in. He rewound the tape. They listened to number ten together, a woman asking for directions to a station, and he circled the answer with his pencil without looking, and she circled the same one on the edge of the desk with her finger, and he laughed, the short real one, which she hadn't heard from him since the autumn.", sfx: 'click' }
      ] },
      { t: "Hirano's lucky.", then: [
        { s: 'jaehyun', f: 'neutral', t: "Hirano's *good*. He just didn't know it. Somebody needed to sit next to him and say *B* at the right time." },
        { s: 'jaehyun', f: 'neutral', t: "...That's most people, I think. That's what I've worked out this year." }
      ] }
    ] },
    { n: "He took the umbrella. At the door he stopped and looked down the long gray corridor, at the classrooms with their heads bent over papers, at the January light lying flat on the floor." },
    { s: 'jaehyun', f: 'neutral', t: "Nine days. Then the twentieth. Fuuka says it's a full moon. Everybody stops talking when she says that now." },
    { s: 'jaehyun', f: 'neutral', t: "I'm going to tell Dad about the stopwatch before then. Just in case. You know. {.In case the date's not a good one..}" }
  ] },

  // ── 2/2 · the masks ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-oni', date: '2/2', slot: 'lunch', consumes: true, title: 'out with the demons', place: 'Gekkoukan High · Fire Stairs', time: 'Lunchtime',
    cast: { solar: 'Solar', junkyu: 'Junkyu', jaehyuk: 'Jaehyuk', asahi: 'Asahi', hyunsuk: 'Hyunsuk' },
    scene: [
    { bg: 'gekkoukan-fire-stairs-winter', music: SCHOOL },
    // BG: gekkoukan-fire-stairs-winter (in, art batch 234, Dec 9; 46F), the winter version of 9/2's stairs: frost in the corners of the steel steps, the playing field white, the bay gray.
    { n: "The Club still had the fire stairs. In February that took dedication." },
    { n: "It was so cold the steel steps burned through your skirt, and the rail was furred with frost in the shade, and the field below had a crust of white on it that hadn't melted since Saturday, and the four of them were out there anyway, at lunch, in their coats and scarves, two floors up on the outside of the building with the wind coming in off the gray bay like it had a grudge, because it was theirs, and because, Junkyu said, the moment you gave up a place in winter you never got it back in spring." },
    { n: "They had glue. They had scissors. They had a stack of cardboard from the back of the art room and four pots of poster paint, red, white, black and a yellow that had gone lumpy, and they were making oni masks." },
    { s: 'junkyu', f: 'happy', t: "Setsubun's tomorrow! The demon festival! You throw beans at the demon and you yell *demons out, luck in*, and then the demon runs away! It's so good. Japan is so good. Why don't we have this?" },
    { s: 'asahi', f: 'neutral', t: "We do have this. It's just different. You've had this explained to you four times." },
    { s: 'junkyu', f: 'neutral', t: "Not with *masks*." },
    { n: "Junpei had been talking about it at the dorm all week: a tiger mask, for the beans. It was in poor taste, Yukari had told him, and he'd said that was the point, you laughed at the thing so it couldn't get you, and nobody had laughed, and nobody had believed he'd actually make one. The Club had heard about it from Jihoon and decided to do their own, properly, at school, with glue." },
    { n: "Junkyu's mask was enormous and red and had three horns. Jaehyuk's was black and had no face, just a mouth. Asahi was painting his very slowly and seriously, a traditional one, blue, from a picture on his phone, with the scowl exactly right. Hyunsuk hadn't started. He had the cardboard on his knee and the scissors in his hand and he was looking at the field." },
    { s: 'solar', f: 'neutral', t: "You haven't cut yours." },
    { s: 'hyunsuk', f: 'neutral', t: "I'm deciding what it is. You've got to know what you're throwing beans at. Otherwise it's just a guy in a mask." },
    { n: "Two weeks since the field. Their hands were taped across the palms too, all four of them, like everyone's; Solar could see the white edges of it at Junkyu's wrists, under the paint. None of them had been in the rows. Nobody could say why, exactly, and nobody tried; they'd only been the ones pulling, all night, other people out, and Asahi hadn't spoken for a day afterwards, and Junkyu had cried in the guesthouse kitchen in front of everyone and then made toast for twenty people." },
    { ifFlag: 'dead.cherry', then: [
      { n: "There was a fifth mask. Junkyu had made it first, before his own. It was small and neat and white, with a cat's ears, and he'd drawn a single line along each eye, swept up at the end, very carefully, with the black, like liner. It was propped against the rail on the landing, facing out, and nobody had said anything about it, and nobody was going to throw any beans at it." },
      { n: "Jihoon hadn't been to the library since the twentieth. The corner table was empty. The librarian had left the chairs turned." }
    ], else: [{ ifFlag: 'eqx-kept-cherry', then: [
      { n: "Cherry had come up the fire stairs at the start of lunch, in her gloves, the ones she wore now over the scars along her fingers, and looked at the masks, and told Junkyu his horns were uneven, and fixed them, and gone down again without eating. Jihoon had been waiting for her at the bottom of the stairs. He'd been waiting at the bottom of every staircase she went up since the ward." }
    ] }] },
    { s: 'jaehyuk', f: 'neutral', t: "Do the landlady. Make it her." },
    { n: "It went very quiet on the landing. Even the wind seemed to drop." },
    { s: 'asahi', f: 'neutral', t: "...{.Don't..}" },
    { s: 'jaehyuk', f: 'neutral', t: "Why not? Junpei's doing a tiger. That's the whole— that's what it's *for*. You laugh at it. You throw beans at it. *Out.*" },
    { s: 'hyunsuk', f: 'neutral', t: "Because I ate her rice cakes. All summer. I said thank you every time." },
    { n: "He said it to the field. The scissors were still in his taped hand." },
    { s: 'hyunsuk', f: 'neutral', t: "We all did. If I make a mask of her face I'm going to see it every time I shut my eyes. {_I already see it._}" },
    { choose: [
      { t: "Make it a joke. Like the club. Then it can't get you.", flag: 'eqx-sd-oni-joke', then: [
        { n: "Hyunsuk looked at her for a long time. Then he looked at the cardboard. Then he cut it, fast, in a few big strokes, a lopsided circle with two eyeholes and a mouth, and painted it yellow with the lumpy paint, and drew on it, in black marker, in his careful practiced Japanese, one word.", sfx: 'slice' }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "*CLUB.*" },
        { s: 'junkyu', f: 'surprised', t: "...You're throwing beans at *us*?" },
        { s: 'hyunsuk', f: 'neutral', t: "I'm throwing beans at the old us. The ones with the first word. {^Demons out.^}" },
        { n: "Asahi laughed first. Then Jaehyuk. Then Junkyu, too loudly, and then all four of them, on the frozen fire stairs, at a yellow mask that said *club*, and it was a real laugh, the first one Solar had heard out of any of them since the field." }
      ] },
      { t: "(Cut a mask yourself.)", then: [
        { n: "She took a piece of cardboard off the stack and the spare scissors and cut a face, without deciding what it was, and painted it white, and gave it no mouth and two eyes, and then sat looking at it in her lap." },
        { s: 'asahi', f: 'neutral', t: "...Who's that?" },
        { s: 'solar', f: 'neutral', t: "I don't know yet." },
        { n: "Asahi nodded, as if that were a perfectly good answer, and went back to his scowl. Hyunsuk watched her for a while and then cut his own, a plain circle, and painted it white like hers, and left it blank, and they sat there with two blank faces on their knees until the bell." }
      ] },
      { t: "Don't make one. Just throw the beans.", then: [
        { s: 'hyunsuk', f: 'neutral', t: "At nothing?" },
        { s: 'solar', f: 'neutral', t: "At the door. Out. That's the bit that matters." },
        { n: "He thought about it. Then he put the cardboard down on the step, uncut, and the scissors on top of it, and put his taped hands in his coat pockets, and looked at the field, and his shoulders came down for the first time since she'd come out of the door.", sfx: 'set-down' }
      ] }
    ] },
    { ifFlag: 'eqx-sd-club-member', then: [
      { n: "When the bell went, Junkyu got the club form out of his blazer, the one from September, with the stamp on it, soft now from being carried, and showed her the fifth box. Her first name, in her hand. He'd gone over it in pen so it wouldn't fade. *Treasurer*, he'd written beside it. *Present.*" }
    ], else: [
      { n: "When the bell went, Junkyu got the club form out of his blazer, the one from September, with the stamp on it, soft now from being carried, and looked at it, and put it back. Four names. An empty fifth box. *We'll fill it in spring*, he said, to nobody." }
    ] }
  ] },

  // ── 2/25 · the last reel ────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-sd-last-reel', date: '2/25', slot: 'lunch', consumes: true, title: 'b-roll, again', place: 'Gekkoukan High · Classroom 3-F', time: 'Lunchtime',
    cast: { solar: 'Solar', minji: 'Minji', fuuka: 'Fuuka', junpei: 'Junpei', hanni: 'Hanni', hyein: 'Hyein' },
    scene: [
    { bg: 'gekkoukan-classroom-day', music: 'tender' },
    { n: "Seven school days left. Minji got up on her chair again.", sfx: 'creak' },
    { ifFlag: 'eqx-kept-minji', then: [
      { n: "It took her longer than it had in May. Her hands still weren't right. The ward had straightened her fingers in four days in January, one joint at a time, while she lay there not making a sound, and the roots had left a stiffness in them that the doctors said would go and that hadn't gone, so that she held the camera now with both hands and a strap round each wrist, like something heavier than it was." }
    ] },
    { n: "Nobody told her to get down. Nobody had told her anything in ten months." },
    { s: 'minji', f: 'neutral', t: "Don't look at me. You know the rules. Eat like I'm not here." },
    { n: "3-F knew the rules. Half of them had been in the May reel without knowing it. They went on eating. Minji panned, slowly, the way somebody had made her do forty times in a parking lot. The pushed-together desks. The window with its square of February, white and hard and bright, the hill and the bay below it and the bridge going over to the island in the cold. The board with the date on it. The clock over the door." },
    { ifFlag: 'dead.junpei', then: [
      { n: "Junpei's desk, by the window. His cap was on it. Somebody had put it there on the twenty-first and nobody had moved it, and the class walked round it, all of them, the way you walk round a place on the floor where something was spilled. Minji held the lens on it for a long time. Then she moved on, and didn't say anything, and her jaw was set the way it had been in May at the door." }
    ], else: [{ ifFlag: 'eqx-iori-dead', then: [
      { n: "Junpei at the window with his cap in his lap instead of on his head. He'd been quiet for a month. When the lens found him he looked up, and didn't make a peace sign, and then, slowly, like a man lifting something heavy, made one anyway." }
    ], else: [
      { n: "Junpei at the window, with his cap on backwards and his bread in his mouth, leaning into the frame with a peace sign before the lens had even got to him." },
      { s: 'junpei', f: 'happy', t: "Season finale! Say something for the season finale!" },
      { s: 'minji', f: 'neutral', t: "Get out. No. Stay in. Do it again." }
    ] }] },
    { ifFlag: 'dead.aigis', then: [
      { n: "The desk by the door with the milk bottle on it. The flowers had been changed every Monday since November. Minji didn't film it. She lowered the camera when she got there, and let the frame go to the floor for a second, and lifted it again past it." }
    ] },
    { n: "Fuuka, with her octopus sausages. She looked up at the lens and smiled, small, the same smile, and ate very carefully, the way you'd eat in front of a doctor." },
    { ifFlag: 'eqx-kept-hyein', then: [
      { n: "Hyein, back at her desk by the door since the second week of February, in long sleeves, always now, the cuffs pulled down over the red lines that had come up along her arms where the roots had been. She'd taken in the sleeves herself so they'd stay down. When the camera found her she pulled a face at it, a real one, the old one, and Minji laughed behind the lens." }
    ], else: [
      { n: "Hyein, at her desk by the door, with a needle and thread, taking up the hem of somebody's graduation skirt in her lap, very fast, the way she did everything with her hands. When the camera found her she pulled a face at it, and went on sewing." }
    ] },
    { n: "Hanni, writing. Always writing. A notebook with a name on every page." },
    { s: 'minji', f: 'neutral', t: "I watched it.{|} The hall. From April." },
    { n: "She said it from the chair, with the camera still up, in the middle of 3-F eating its lunch, very quietly, in Korean, so that only the exchange students would understand." },
    { s: 'minji', f: 'neutral', t: "Twenty-two minutes. Last night. All of it. And then the May one, straight after. Thirty-one minutes. Fuuka's sausages. The clock." }, // Dec 13 2026 (review) (the toast was one May choice; the next line covers it)
    { ifFlag: 'eqx-sd-reel-filmed', then: [
      { s: 'minji', f: 'happy', t: "*Toast. Akihiko burned it.* I watched that one fifty times, like I said. I'm not joking. I counted." }
    ] },
    { s: 'minji', f: 'neutral', t: "It worked. That's what I wanted to tell you. The before and the after. It worked. I could watch the hall because I knew what was on the other side of it." },
    { s: 'minji', f: 'neutral', t: "So I need another after. For everything since. For the bridge and the field and the rope. I need thirty-one minutes of 3-F eating lunch in February so that when I'm home and I scroll past all that, there's this." },
    { choose: [
      { t: "Film me.", flag: 'eqx-sd-last-reel-filmed', then: [ // Dec 13 2026 (review) (she was filmed in May on one choice only)
        { n: "The lens came round. Solar was in the little screen, at her desk by the window, with the white February behind her and her rice half eaten, the way she'd been in May, and not the way at all." },
        { s: 'minji', f: 'neutral', t: "Say something. Anything. What you had for breakfast." },
        { s: 'solar', f: 'neutral', t: "Toast. Akihiko didn't burn it." },
        { n: "Minji didn't laugh. She held the camera on her for a long time, longer than she'd held it on anyone, the little red light steady, and then she said, very softly, *perfect*, and her voice cracked in the middle of it, and she didn't stop recording." }
      ] },
      { t: "(Hold the chair.)", then: [
        { n: "She got up and put her hand on the back of the chair and held it. Minji felt it go still under her. She didn't look down. She said *thanks* to the viewfinder, and filmed the clock for a full minute, the second hand going round, seven school days, while Solar held the chair and 3-F ate lunch around them." } // Dec 13 2026 (review) (she held the chair in May on one choice only)
      ] },
      { t: "Turn it round. Film yourself.", then: [
        { n: "Minji went still. Then, slowly, she turned the camera round and held it out at arm's length, and her own face was in the little screen, standing on a chair in a classroom in a uniform with a pin on it, in a town she'd come to by holding on." },
        { s: 'minji', f: 'neutral', t: "...Hi. It's me. Minji. It's February. I'm in 3-F. {.I'm okay..}" },
        { n: "She held it on herself for a long moment more. Then she turned it back to the room, and didn't say anything else, and kept filming." }
      ] }
    ] },
    { n: "When the bell went she stopped and checked the counter. *Thirty-four minutes.* Three more than May. She got down off the chair, carefully, and put the lens cap on, and on the way back to her desk she stopped at the window, and looked down into the courtyard, for a long time, at the ring of stone and the plank lid with frost on it and the yellow sign, and didn't put the camera up, and didn't look away either.", sfx: 'bell' }
  ] }

);
}
