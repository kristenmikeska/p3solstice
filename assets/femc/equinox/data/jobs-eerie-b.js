/* Persona 3: Equinox · the part-time jobs' own stories, part 2 of 2 (Nov 29 2026). Same format as jobs-eerie-a.js (its
   header documents the shape). This file also holds THE HOOK, at the bottom: it runs on femc-equinox-game.html only (loaded
   after the Solstice job-scene files and jobs-eerie-a.js, before core.js), so Solstice's page and data never change.
   What the hook does, on this page only:
     1. for every job in window.EQX_JOBS_EERIE: empties Solstice's `beats` for that job (FEMC_GAME_JOB_SCENES and
        FEMC_GAME_JOB_SCENES_MORE; those are Solstice's own story arcs, with route leans and memory fragments Equinox has no
        use for) and appends Equinox's cast, shifts, beats and quiet moments to FEMC_GAME_JOB_SCENES_MORE[id], which
        core.js packs() merges lazily at first use. Solstice's ordinary full shifts, quiet moments and openers stay.
     2. the three world jobs (Respawn, the fish market, Yeobo's) open by date alone in Equinox (Solstice gates them on memory
        fragments, which an Equinox year never collects): the same `after` dates, no `frags`.
   Note: a job's played beats are saved as indices into its merged beat list, so an Equinox save made before this file
   existed may count a few of the new beats as already played. */
window.EQX_JOBS_EERIE = window.EQX_JOBS_EERIE || {};
Object.assign(window.EQX_JOBS_EERIE, {

  /* ── Hagakure. Seat nine. The ticket machine prints a ticket for counter seat nine (the counter has eight); the Master
     makes the bowl anyway; Daisuke hears slurping after closing; Mr. Gotou loses an evening at the counter, ramen cold,
     sure it's just arrived. Choice: set seat nine's bowl out or unplug the machine. Resolves gently (the Master keeps
     making it; seat nine's stool is warm). ── */
  hagakure: {
    cast: {},
    shifts: [
      { id: 'jb-hg-s-steam', months: [5, 6], scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { n: "The dinner rush was the dinner rush, the stock pots rolling and the noodle baskets dunking and Daisuke calling tickets in a voice that had gone hoarse by eight, and the steam came up off the big pot in its usual heavy white column and spread along the kitchen ceiling the way it always did.", sfx: 'pot' },
        { n: "Except that for a second, in the middle of it, {%the steam moved the wrong way%}, all of it at once, drawn down and sideways toward the back door, the way smoke goes when somebody opens a window in another room, and the back door was shut, and bolted, and the Master looked up from his knife at it, and then went back to his scallions without a word." }
      ] },
      { id: 'jb-hg-s-bowls', months: [9, 10], scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { n: "She did the washing up at closing, which was the job nobody fought her for, a mountain of heavy white bowls going through the sink and onto the rack, and she counted them because Daisuke had told her the Master counted them, and the Master did count them, every night, with his lips.", sfx: 'plate' },
        { s: 'hgDaisuke', t: "{!Forty-one.!} Should be forty. We've got forty bowls. He bought forty bowls in 1994. There's always been forty." },
        { n: "The forty-first bowl was the same as the others, heavy, white, the shop's name in black on the side, and clean, and dry, and a little warm, the way a bowl is when it's just had soup in it, and the Master took it off the rack and put it on the shelf with the rest, at the end, and touched the rim of it once with two fingers, like a man touching a shrine bell." }
      ] }
    ],
    beats: [
      { id: 'jb-hg-1', at: 2, after: '4/24', scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { n: "Hagakure's ticket machine by the door was older than Daisuke and louder than the Master, and every ticket it printed came through the hatch to the kitchen on a little clip, with the dish and the seat number in faded purple, and at nine on a Wednesday it printed one for {!seat nine!}.", sfx: 'beep' },
        { s: 'hgDaisuke', t: "There's no nine. There's eight seats. Count them. One, two, three, four, five, six, seven, eight. There's a wall." },
        { n: "The ticket said *SPECIAL · 9* in purple and it was warm from the machine, and nobody had put money in, the coin tray was empty, and Daisuke went out front to check and came back shaking his head, and the Master took the ticket off the clip and looked at it for a long time, and then he made the bowl." },
        { n: "He made it properly, the way he made everything, the broth and the noodles and the egg cut in half with a thread and the pork laid down in a fan, and he put it on the end of the counter, past seat eight, where the counter ran into the wall and there wasn't room for a stool, and set a pair of chopsticks across the top, and went back to work.", sfx: 'set-down' },
        { choose: [
          { t: "(Watch the bowl.)", stat: { courage: 1 }, then: [
            { n: "She watched it, between tickets, over the rush, and nothing happened to it at all. It sat there and steamed and then stopped steaming, the way any bowl would, and at closing the Master took it away untouched and poured it out, except that the chopsticks, when she picked them up to wash them, {!had been split apart!}." }
          ] },
          { t: "Master, who's it for?", stat: { knowledge: 1 }, then: [
            { n: "He didn't answer. He didn't answer most things. But he looked at her, and then at the end of the counter, and lifted one shoulder in a shrug so slow and so deliberate that it was almost a sentence, and the sentence was *somebody who's hungry*." }
          ] }
        ] }
      ] },
      { id: 'jb-hg-2', at: 5, after: '6/22', prev: 'jb-hg-1', scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { n: "Seat nine's ticket had come three times since April, always on a Wednesday, always at nine, and the Master always made the bowl, and Daisuke had stopped saying there were eight seats, and had started, instead, taking his break out the back at nine with a cigarette he didn't light." },
        { s: 'hgDaisuke', t: "I stayed late Tuesday. To do the stock. Lights off out front, just the kitchen. And I hear it. Out at the counter. {.Somebody eating..} You know how people eat ramen here. Proper, loud, like you're supposed to." },
        { s: 'hgDaisuke', t: "I go out with the big ladle like an idiot. Nobody. Stools all up on the counter. {~And it's still going.~} Right at the end. By the wall." },
        { n: "He laughed, and it came out wrong, and he rubbed his face with both hands, and the Master, without turning round from the stock pot, reached back and put a hand on his shoulder for a second, the only time Solar ever saw him touch anybody, and took it away." }
      ] },
      { id: 'jb-hg-3', at: 8, after: '8/24', prev: 'jb-hg-2', scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening', music: 'mystery' },
        { n: "Mr. Gotou was a regular the way the counter was a regular, there every night at seat three since before anyone could remember, a large slow man who timed his noodles with a stopwatch for reasons nobody had ever got out of him, and tonight he was in seat three at closing with his stopwatch in his hand and his bowl in front of him, full, and stone cold, a skin of fat gone white across the broth." },
        { s: 'hgGotou', t: "Ah. {%Just arrived.%} Start the clock." },
        { s: 'hgDaisuke', t: "Gotou-san. You ordered at seven. It's half ten. We're closing." },
        { n: "Mr. Gotou looked at the bowl, and at the stopwatch, which said three hours and some minutes, and at the clock on the wall, and something went out of his big pleasant face like water out of a bath, and he looked suddenly old, and very far from home." },
        { choose: [
          { t: "(Take the cold bowl away and bring him a fresh one.)", stat: { kindness: 1 }, then: [
            { n: "She took the cold bowl and the Master was already making a new one, he'd seen, he saw everything, and she put it down in front of Mr. Gotou hot and he looked at it as though nobody had ever been kind to him, and ate it in silence, slowly, without timing it.", sfx: 'plate' }
          ] },
          { t: "Where were you, Gotou-san? Just now?", stat: { courage: 1 }, then: [
            { s: 'hgGotou', t: "Here. I was here. I sat down and I thought, I'll just close my eyes while it cools. And there was somebody next to me. Down the end. Eating. And I thought, I'll wait for them to finish. Polite." },
            { s: 'hgGotou', t: "{_They took a long time._}" }
          ] }
        ] },
        { n: "When he'd gone, Solar wiped down the counter, and at the far end, past seat eight, by the wall where there was no room for a stool, there was a ring on the wood where a bowl had been, and it was wet, and {!it was warm!}." }
      ] },
      { id: 'jb-hg-4', at: 11, after: '10/27', prev: 'jb-hg-3', scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { n: "The Master was out. A funeral in Osaka, Daisuke said, some cousin, he'd be back Thursday, and it was Wednesday, and at nine the ticket machine made its noise and the ticket came through the hatch on its clip, *SPECIAL · 9*, warm, and Daisuke looked at it and looked at Solar and said, very fast, that he didn't know how to make the special the way the Master made it, nobody did.", sfx: 'beep' },
        { choose: [
          { t: "(Make the bowl yourself and set it at the end of the counter.)", flag: 'jb.hg-served', stat: { kindness: 1 }, then: [
            { n: "She'd watched him do it fourteen times. She did it the way he did, as near as she could, the broth and the noodles and the egg cut with a thread, the pork in a fan, and it wasn't as good, it was a high school girl's bowl of ramen, and she carried it out to the end of the counter past seat eight and put it down by the wall and laid the chopsticks across the top and said, out loud, because it seemed rude not to, *it's not his, sorry, he's away*.", sfx: 'plate' },
            { n: "Behind her Daisuke made a small noise. {_At closing the bowl was empty._} All of it. The broth too. The chopsticks split and laid neatly side by side across the rim, the way a guest leaves them when they've been well fed." }
          ] },
          { t: "(Unplug the ticket machine.)", flag: 'jb.hg-unplugged', stat: { courage: 1 }, then: [
            { n: "She went out front and crouched by the machine and found the plug behind it and pulled it out of the wall, and the machine's little green light went out, and the shop was very quiet, and Daisuke let out a breath, and they did the rest of the rush with the order pad like it was 1970." },
            { n: "At half past nine the machine printed a ticket anyway. Unplugged. Dark. It came out slowly, a little at a time, the way something comes out of a mouth, *SPECIAL · 9*, and under it, in the same faded purple, {%*please*%}.", sfx: 'glitch' }
          ] }
        ] }
      ] },
      { id: 'jb-hg-5', at: 14, after: '1/9', prev: 'jb-hg-4', scene: [
        { place: 'Iwatodai Strip · Hagakure · Kitchen', time: 'Evening' },
        { ifFlag: 'jb.hg-served', then: [
          { n: "The Master came back from Osaka and Daisuke told him about the Wednesday, all of it, in a rush, and the Master listened without a word and then went out front and looked at the end of the counter for a long time, and then came back and looked at Solar, and nodded once, and that was the most he'd ever said to her." }
        ], else: [
          { n: "The Master came back from Osaka and Daisuke told him about the Wednesday, the plug, the ticket, and the Master went out front and plugged the machine back in himself, without a word, and stood with his hand flat on the top of it for a while, like a man calming a horse." }
        ] },
        { n: "After New Year he did something nobody at Hagakure had seen him do in twenty years. He bought a stool. A ninth stool, the same as the others, red vinyl, and he put it at the end of the counter past seat eight, where there wasn't really room, so that it stood half against the wall, and he didn't explain, and nobody asked, and nobody ever sat on it." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { n: "The ticket still came, Wednesdays, at nine. He still made the bowl. On cold nights, wiping down, Solar sometimes put her hand on the seat of the ninth stool on her way past, without quite meaning to, and it was warm, like somebody had just got up, and she found that she minded that much less than she would have in April." }
      ] }
    ],
    quiet: [
      { id: 'jb-hg-q-gotou', after: '11/1', scene: [
        { n: "Mr. Gotou had stopped timing his noodles. He still brought the stopwatch, and set it on the counter by his bowl, but he didn't start it. He ate fast now, and paid, and left, and said good night to the end of the counter on his way out, with a small polite nod, the way you would to a neighbor." }
      ] },
      { id: 'jb-hg-q-daisuke', after: '11/1', scene: [
        { n: "Daisuke had stopped taking his nine o'clock break out the back. He stayed in the kitchen now, at nine on Wednesdays, and when the ticket came through on its clip he was the one who took it down and handed it to the Master, both hands, like a ticket that mattered, and the Master took it the same way." }
      ] },
      { id: 'jb-hg-q-forty', after: '12/1', scene: [
        { n: "Forty-one bowls on the shelf, still. Daisuke had stopped counting out loud. Solar counted in her head while she dried, out of habit, and once in December she got to forty-two, and counted again, and it was forty-one, and she put the towel down and stood there for a minute with the steam in her face." }
      ] }
    ]
  },

  /* ── Amulet stall (Naganaki Shrine). The swept circle. Fortunes that come out blank but for a date; an ema for "Sayo"
     every week in a different hand; Mrs. Kubo, the sweeper, found asleep standing at the torii at dawn with a ring of
     swept ground round her ("sweeping for the ones walking home"); a girl called Sayo comes back after "one night" and the
     ema stop. Resolves. Koromaru is never in these scenes; the shrine's caretaker stays out of them too. ── */
  amulets: {
    cast: { jbSayo: 'Sayo' },
    shifts: [
      { id: 'jb-am-s-bell', months: [5, 6], scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { n: "The big bell rope over the offering box swung all afternoon in the wind off the hill, the way it did, and the bell gave the occasional dull clank when a gust caught it, and that was ordinary, and Solar sold charms for exams and charms for traffic safety and a charm for a good birth to a man who was so nervous he dropped his change twice." },
        { n: "At four the wind dropped completely, the trees going still, the paper streamers on the sacred rope hanging straight down, and the bell rope went on swinging. {_Slow. Back and forth._} Like somebody was standing under it, working up the nerve to ring.", sfx: 'creak' },
        { s: 'maeda', t: "Leave it. {.Somebody's praying..}" },
        { n: "He said it without looking up from his accounts book, perfectly calm, and there was nobody in front of the offering box at all, and after a while the rope stopped on its own, and the wind came back, and a crow landed on the torii and complained." }
      ] },
      { id: 'jb-am-s-coins', months: [9, 10], scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { n: "Mr. Maeda emptied the offering box on Saturdays and counted the coins on a cloth at the back of the stall, and Solar helped him stack them, fives and tens and hundreds, and among them that Saturday there were seven coins neither of them had ever seen, small and square-holed and dark, older than the shrine, maybe, and wet, and cold as river stones.", sfx: 'coins' },
        { s: 'maeda', t: "Hm. Those go back in." },
        { n: "He didn't explain. He dried them on the cloth one at a time, carefully, and dropped them back into the box through the slot, and {_they made no sound when they landed_}, and he wrote nothing in his accounts book about them, and went on counting tens." }
      ] }
    ],
    beats: [
      { id: 'jb-am-1', at: 1, scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { n: "The amulet stall was a wooden booth under the eaves of the shrine office, a window with a little sliding shutter and a shelf of charms behind it in their brocade bags, red and white and gold, and Mr. Maeda, who ran it on weekends, showed her where everything went with the brisk boredom of a man who had done it for forty years and could do it asleep." },
        { s: 'maeda', t: "Charms there, fortunes there, ema there. Smile. Don't haggle. Gods don't haggle." },
        { s: 'kubo', t: "And if you see anybody at the torii at dusk who doesn't come in, sweetheart, {.don't wave..} Just let them be." },
        { n: "Mrs. Kubo, who lived at the bottom of the hill and swept the shrine grounds every morning and every evening because she always had, said it leaning on her bamboo broom, kindly, the way you'd tell a new girl where the toilets were, and went off across the gravel, and Mr. Maeda didn't look up from his book." },
        { choose: [
          { t: "Why not?", stat: { courage: 1 }, then: [
            { s: 'kubo', t: "Because they're on their way somewhere, sweetheart. You don't stop people on their way somewhere." }
          ] },
          { t: "(Nod and say you won't.)", stat: { kindness: 1 }, then: [
            { n: "She nodded. Mrs. Kubo smiled at her the way grandmothers smile at good children, and swept, and the broom made its long dry hush on the gravel, round and round in slow arcs, and the light went gold and then gray, and nobody came to the torii, and Solar found she was glad." }
          ] }
        ] }
      ] },
      { id: 'jb-am-2', at: 3, after: '5/10', prev: 'jb-am-1', scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { dateGlitch: true },
        { n: "The fortune box was a hexagonal wooden tube you shook until a numbered stick fell out of the hole in the end, and then you took the paper from the drawer with that number, and Solar was restocking the drawers from a new bundle, one slip into each, when she noticed that the slips in the new bundle were blank.", sfx: 'rattle' },
        { n: "Not blank. Every one had a date on it, in brush, where the fortune should have been. Only a date. Each one different. A day in summer. A day in winter. Days that didn't fit the year they were in, the month and the weekday arguing, and as she looked at them {%the numbers seemed to slide%}, very slightly, like ink on wet paper, and the date on the little plate in the corner of her eye, the one she always half knew, wouldn't settle either." },
        { dateGlitch: false },
        { s: 'maeda', t: "Printer's error. Give them here." },
        { n: "He took the whole bundle and put it in the stove at the back of the shrine office and stood there while it burned, and he didn't make a fuss, and he didn't tell her not to mention it, and she didn't, and the fortunes from the old bundle said things like *wait for news* and *a lost thing will be found* and *travel: unfavorable*, and they had always said that, and that was what she sold." }
      ] },
      { id: 'jb-am-3', at: 6, after: '7/4', prev: 'jb-am-2', scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { n: "People wrote their wishes on wooden ema plaques and hung them on the racks by the stall, hundreds of them, clattering softly in the wind like wind chimes made of wood, *pass the entrance exam*, *let Grandma's operation go well*, *let him notice me*, and every Sunday since May there had been a new one with the same wish, *please let Sayo come home*.", sfx: 'plank' },
        { n: "Every week a different handwriting. A child's careful pencil. An old man's shaky brush. Neat office ballpoint. A girl's round loopy pen with a heart over the *i* that wasn't there. Solar had started reading the rack for it on Sunday mornings the way you look for your own name on a results board, and there it was, a new one, *please let Sayo come home*, in handwriting she knew." },
        { n: "{!It was hers.!} Her own handwriting. She hadn't written it. She stood looking at it with her hands cold in the heat, and the plaques clattered round it in the wind, and Mrs. Kubo, sweeping at the bottom of the steps, looked up at her and away again, the way you look away from someone crying in public, to give them privacy." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { choose: [
          { t: "(Leave it hanging.)", stat: { kindness: 1 }, then: [
            { n: "She left it. It wasn't hers to take down, even if it was. Somebody wanted Sayo home. Possibly a lot of somebodies. Possibly, in some way she wasn't going to think about at work, her." }
          ] },
          { t: "(Turn it face to the wall.)", stat: { courage: 1 }, then: [
            { n: "She turned it round so the wish faced the wood of the rack, and the blank back faced the world, and when she came back from lunch someone had turned it round again, face out, and tied it on tighter with a second ribbon, red." }
          ] }
        ] }
      ] },
      { id: 'jb-am-4', at: 9, after: '9/12', prev: 'jb-am-3', scene: [
        { place: 'Naganaki Shrine · Amulet Stall', time: 'Dawn', music: 'mystery', bg: 'eqx-shrine-torii-dawn' }, // art 55C · Dec 13 2026 (wiring)
        { n: "Mr. Maeda rang the dorm at six on a Saturday, which he had never done, and said would she come early, Kubo-san was at the torii and he couldn't make her come in, and when Solar got up the hill in the gray light with her hair still wet, Mrs. Kubo was standing in the middle of the gateway under the great red beam with her broom held upright in both hands, {_eyes open, perfectly still_}." },
        { n: "All around her, in a ring maybe three meters across, the gravel had been swept smooth, swept and swept until it shone like water, every stone turned the same way, and outside the ring it was ordinary rough gravel with the night's leaves on it, and her slippers were soaked through with dew, and she had been there, Mr. Maeda said, quietly, since before the night ended. {!Since before the middle of it.!}" },
        { choose: [
          { t: "(Step into the ring and take her hands off the broom.)", flag: 'jb.am-held', stat: { courage: 1 }, then: [
            { n: "The swept gravel was colder than the rest. It came up through her shoes like stepping into a stream. She put her hands over Mrs. Kubo's on the broom handle, and they were wet with dew and soft and old, and she said *Kubo-san, it's morning*, and the old woman's hands loosened, slowly, the way a sleeper's do, and the broom came away in Solar's grip.", sfx: 'steps-grass' }
          ] },
          { t: "(Stay outside the ring and call to her.)", flag: 'jb.am-called', stat: { kindness: 1 }, then: [
            { n: "She stayed on the rough gravel, at the edge of the smooth, and called her name, gently and then less gently, *Kubo-san*, *Kubo-san, it's Solar, it's morning*, and on the fifth time the old woman blinked, and looked around her at the ring she'd swept as if someone else had made it." }
          ] }
        ] },
        { s: 'kubo', t: "Oh. Oh, is it light already. {.I was sweeping for the ones walking home.}, sweetheart. There were ever so many of them tonight. You have to keep the path clear, or they lose their way." },
        { n: "Mr. Maeda wrapped her in his own coat and walked her down the hill himself, very slowly, step by step, and Solar stood in the torii in the swept ring with the broom in her hands, and the mist was lifting off the steps, and the gravel under her feet was still cold, and she did not look up the steps toward the shrine, because she had the feeling, the very particular feeling, of having arrived somewhere in the middle of a crowd." }
      ] },
      { id: 'jb-am-5', at: 12, after: '11/6', prev: 'jb-am-4', scene: [
        { place: 'Naganaki Shrine · Amulet Stall' },
        { n: "A girl came to the stall at the end of a cold bright Sunday, perhaps fifteen, a school coat too thin for the weather and her hair in a long plait, and she wanted a charm for safe travel, and she counted out the coins very carefully from a little purse, and her fingers were red with cold.", sfx: 'coins' }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { s: 'jbSayo', t: "One for safe journeys, please. I've been away. My mom says I'm to have one now, always, in my bag." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'jbSayo', t: "It was only a night. That's what's so silly. I went out for a walk after dinner and I came home and everybody was crying, and {_it was autumn_}." },
        { n: "Her name was written on her school bag in marker, the way little kids do it, though she wasn't little, *SAYO*, and Solar gave her the charm in its white brocade bag and her change, and their fingers touched, and Sayo's were cold, cold the way the swept gravel in the ring had been cold, cold like river water." },
        { ifFlag: 'jb.am-held', then: [
          { s: 'jbSayo', t: "There was an old lady sweeping. On the way back. She kept the path clear. And somebody took her broom off her, right at the end, and I thought, oh no, and then I was at my front door." },
          { n: "She laughed, a little embarrassed, and went off down the hill with the charm in her hand, and didn't look back, and Solar stood in the stall window with her own hands flat on the counter, and the ema on the rack behind her clattered in the wind, and there was no new one that week, or the next, or ever.", sfx: 'plank' }
        ], else: [
          { s: 'jbSayo', t: "There was an old lady sweeping. On the way back. And somebody kept calling her name, so nicely, and I thought, I'd better hurry, she'll have to go soon." },
          { n: "She laughed, a little embarrassed, and went off down the hill with the charm in her hand, and didn't look back, and Solar stood in the stall window with her own hands flat on the counter, and the ema on the rack behind her clattered in the wind, and there was no new one that week, or the next, or ever.", sfx: 'plank' }
        ] }
      ] }
    ],
    quiet: [
      { id: 'jb-am-q-kubo', after: '11/6', scene: [
        { n: "Mrs. Kubo still swept the grounds every morning and every evening. But she didn't sweep the torii anymore, not the bit under the gateway, she went round it, and the leaves gathered there in a soft rough heap, and Mr. Maeda let them, and once Solar saw him put a coin on top of the heap, one of the small square-holed dark ones, and walk away." }
      ] },
      { id: 'jb-am-q-rack', after: '11/6', scene: [
        { n: "The *please let Sayo come home* plaques were still on the rack, all twenty-six of them, in their twenty-six handwritings, and Mr. Maeda wouldn't take them down for the New Year burning. He said wishes that came true got to stay a while. Solar hadn't known that was a rule. She suspected he'd just made it up, and liked him for it." }
      ] },
      { id: 'jb-am-q-fortune', after: '12/1', scene: [
        { n: "A boy drew a fortune and showed it to her, delighted, because it was the best kind, *great blessing*, and in the small print under it, where it says *travel*, it said {!*you will come home*!}, and the fortunes didn't say that, they had never said that, and she smiled at him and said it was a very good one, and it was." }
      ] }
    ]
  },

  /* ── Respawn (Port Island Station). Booth twelve. Booth twelve logs a session at 0:00 every night with nobody in it;
     Kaito, a university regular, doesn't leave booth twelve for two days and thinks he just sat down; he's gone, headset
     left on the desk, warm, playing the sound of water falling a long way; he comes back polite, tea-drinking, unable to
     remember his own handle. Stays open. (Equinox opens Respawn by date: 9/12.) ── */
  respawn: {
    cast: { jbKaito: 'Kaito' },
    shifts: [
      { id: 'jb-rs-s-screens', months: [9, 10], scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening' },
        { n: "Every monitor in Respawn glowed its own color in the dark, twenty-four booths of blue and green and explosion orange, and the room hummed with fans and keyboards and somebody in booth six shouting about a flank, and at a quarter to eleven, for exactly one second, {!every single screen went red!}.", sfx: 'tap' },
        { n: "Not a game's red. A flat deep red, all of them at once, the same red, the color of the sky at an hour that didn't exist, and then they were back, blue and green and orange, and nobody shouted, nobody stopped, booth six was still yelling about the flank, and Solar stood at the coffee bar with a milk jug in her hand and the steam wand screaming and she was the only one who had looked up." }
      ] },
      { id: 'jb-rs-s-cups', months: [12, 1], scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening' },
        { n: "She took a tray of empties back from the booths, cans and paper cups and one sad half-eaten onigiri, and in booth twelve there was a cup of tea on the desk, full, untouched, with a string tag hanging over the side, and the booth's screen was off, and the chair was pushed in neatly the way nobody at Respawn ever pushed a chair in.", sfx: 'can' },
        { n: "Nobody had ordered tea. She would have known. She made all the tea. It was warm. She left it where it was." }
      ] }
    ],
    beats: [
      { id: 'jb-rs-1', at: 2, after: '9/20', scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening' },
        { n: "The manager kept the session log on a laptop at the end of the bar, every booth's login and logout in neat columns, which was how he billed, and which was how, he said, showing her at closing, he knew about booth twelve." },
        { s: 'manager', t: "Midnight. Every night. Logs in at zero zero zero zero. Logs out at zero zero zero one. One minute. No account name. No card. {_Just. On._}" },
        { s: 'manager', t: "I've had the tech guy out three times. He says it's a ghost in the system. He says that like it's a technical term." },
        { n: "Booth twelve was at the back, by the fire door, the oldest machine, and the regulars didn't sit there, not because of any story, the manager said, just because it was the oldest machine, and Solar looked at the column of logins going down the screen, *00:00*, *00:00*, *00:00*, every night back to the summer, one minute each, and felt the back of her neck go cold the way it did at the start of the dark." },
        { choose: [
          { t: "Has anyone ever stayed to see?", stat: { courage: 1 }, then: [
            { s: 'manager', t: "Stay till midnight? On my pay? No. And you're not either. You're a high schooler. Go home." }
          ] },
          { t: "(Close the laptop for him.)", stat: { kindness: 1 }, then: [
            { n: "She closed it, gently, and he let her, and they did the cups together and the floor, and he turned all the screens off himself one by one before he locked up, and he did booth twelve last, and he stood looking at its black screen for longer than he did the others.", sfx: 'click' }
          ] }
        ] }
      ] },
      { id: 'jb-rs-2', at: 5, after: '10/22', prev: 'jb-rs-1', scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening' },
        { n: "Kaito was a university second-year who came in three nights a week to play the same tactical shooter, polite, a bit shy, always ordered a cola and always said thank you to the vending-machine-shaped robot on the bar that didn't do anything, and on Tuesday he was in booth twelve when she arrived, which was odd, and on Friday he was still there." },
        { s: 'jbKaito', t: "Hey. Sorry. Can I get a cola? {%I just sat down.%}" },
        { n: "His eyes were red-rimmed and bright, his hair flat on one side, the same shirt, and the session timer in the corner of his screen said {_seventy-four hours_}, and the manager came over and put a hand on the back of his chair and said *Kaito-kun, you've been here since Tuesday*, and Kaito laughed like it was a joke, and looked at the timer, and stopped laughing." }, // Dec 13 2026 (review) (Tuesday to Friday is over seventy hours, not fifty-one)
        { choose: [
          { t: "(Bring him a cola and something to eat.)", stat: { kindness: 1 }, then: [
            { n: "She brought him a cola and a sandwich from the case, and he ate it all in four bites without seeming to taste it, staring at his own hands, and then said, very quietly, that he'd only played one match, he was sure, and it had been a very long match, and the map had been wrong, it kept going down." }
          ] },
          { t: "Kaito. What were you playing?", stat: { knowledge: 1 }, then: [
            { s: 'jbKaito', t: "The usual. The usual map. Except it had a basement. It doesn't have a basement. And then it had another one under that." },
            { s: 'jbKaito', t: "I kept thinking, one more floor. {.Just one more floor.}, and I'll see what's at the bottom." },
            { n: "He said it in a small reasonable voice, the voice of someone describing a dream to a stranger on a train, and Solar, who knew exactly what it was to go down floor after floor in the dark, had to put the cola down very carefully so it wouldn't spill.", sfx: 'set-down' }
          ] }
        ] },
        { n: "The manager walked him to the station himself and put him on the train, and when he came back he logged booth twelve out by hand, and it logged itself back in, and he unplugged it at the wall.", sfx: 'click' }
      ] },
      { id: 'jb-rs-3', at: 8, after: '11/20', prev: 'jb-rs-2', scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening', music: 'mystery' },
        { n: "Kaito didn't come in for three weeks. Then his sister came instead, an older girl with a hard tired face and a missing-person flyer she put up on the corkboard by the door, his student photo, *last seen Port Island Station, Tuesday night*, and she asked the manager if he'd been in, and the manager said not since the Friday, and she nodded like she'd known.", sfx: 'page' },
        { n: "When she'd gone, Solar went to booth twelve. It was unplugged, still, the cord coiled on the floor by the wall where the manager had left it. The screen was dark. And Kaito's headset was on the desk, his old black one with the tape round the band, that he took home every single night because he didn't trust the café's, and it was warm." },
        { n: "Something was coming out of it. Very faint. She could hear it from a step away, the way you hear somebody else's music on a train. Not a game. Not music. Water, falling. A long, long way down, the sound of water dropping into water at the bottom of somewhere deep, and under it, so quiet it might have been the fan, {%a voice counting floors%}.", sfx: 'drip' },
        { choose: [
          { t: "(Put it on.)", flag: 'jb.rs-listened', stat: { courage: 1 }, then: [
            { n: "She put it on. It was warm against her ears like somebody had just taken it off, and the water was louder, and the cold came up into her jaw, and the voice was his, Kaito's, polite and shy and very tired, saying {.*forty-one, forty-two*.}, and she said his name into the little microphone, once, clearly, and the counting stopped." },
            { n: "There was a silence with something listening in it. Then, small and far away and very surprised, {%*oh. hi. is it closing?*%}, and the sound cut out, and she was standing in booth twelve in a dead headset with her heart going like she'd run up all the floors herself.", sfx: 'glitch' }
          ] },
          { t: "(Wrap the cord round it and lock it in the staff drawer.)", flag: 'jb.rs-locked', stat: { proficiency: 1 }, then: [
            { n: "She wound the cable round it, tight, and put it in the staff drawer under the bar with the lost umbrellas and the spare receipt rolls, and turned the key, and through the wood of the drawer, if she stood very close, she could still hear the water, and so she stopped standing very close.", sfx: 'latch' }
          ] }
        ] }
      ] },
      { id: 'jb-rs-4', at: 11, after: '1/10', prev: 'jb-rs-3', scene: [
        { place: 'Port Island Station · Respawn', time: 'Evening' },
        { n: "Kaito came back after New Year. He came in on a Friday night as if nothing had happened, and sat at the bar, not a booth, and ordered a green tea, and said thank you to the robot, and the flyer was still on the corkboard behind him with his face on it, and the manager very quietly went and took it down.", sfx: 'page' }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { s: 'jbKaito', t: "I don't really play anymore. I just like it in here. It's warm. It's lit up." },
        { s: 'jbKaito', t: "Funny thing. I can't remember my handle. My account name. Six years I had it. I know I had it. I sit down to log in and it's just. Gone. {%Like it's still down there being used.%}" },
        { ifFlag: 'jb.rs-listened', then: [
          { n: "He looked at Solar over his tea, a long, puzzled, grateful look, the look of someone trying to place a face from a dream." },
          { s: 'jbKaito', t: "Somebody asked me if it was closing. Right near the bottom. I thought, I'd better go up, then. I don't want to keep anyone." }
        ], else: [
          { n: "The manager unlocked the staff drawer that night to give him his headset back, and Kaito looked at it lying there in its coiled cord among the umbrellas, and didn't pick it up, and said, very politely, that it wasn't his, and that he'd never seen it before.", sfx: 'latch' }
        ] },
        { n: "Booth twelve stayed unplugged. The log stayed clean. On the session laptop, though, if you scrolled to the very bottom of the month, past all the ordinary rows, there was one line nobody had typed, *00:00*, *booth 12*, and in the name column, where there'd never been a name before, {!six letters Solar didn't recognize!}, and the manager deleted it every week, and every week it came back." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] }
    ],
    quiet: [
      { id: 'jb-rs-q-tea', after: '1/10', scene: [
        { n: "Kaito came in Fridays now and drank green tea at the bar and watched other people play with a gentle, absent interest, the way you'd watch fish in a tank, and he left at half past ten every time, exactly, and once Solar asked why half past ten and he said he didn't know, it just felt like the right time to be on the way up." }
      ] },
      { id: 'jb-rs-q-twelve', after: '11/20', scene: [
        { n: "The regulars had started calling booth twelve *the basement*. Nobody knew who'd started it. Nobody sat in it, even on the busiest nights, and when the room was full and somebody new went toward it, one of the regulars would get up, without a word, and give them their own booth instead." }
      ] },
      { id: 'jb-rs-q-red', after: '12/1', scene: [
        { n: "At a quarter to eleven she looked up from the milk jug, the way she always did now, and the screens were blue and green and orange, all twenty-four, and she breathed out, and then she noticed that in the dark glass of the window over the bar, in the reflection of the room, {!they were all red!}." }
      ] }
    ]
  },

  /* ── Harbor fish market. Pier Zero. Mrs. Fujii sends Solar before sunrise with a crate labelled for Pier Zero, which only
     exists before the sun's up; a man with wet hands signs for it; by daylight Pier Zero is open water; Ryo, a young
     deckhand, comes back from "one night" fishing with weeks of beard and a smell of stone; the last crate. Resolves.
     (Equinox opens the market by date: 10/10.) ── */
  fishmarket: {
    cast: { jbRyo: 'Ryo', jbPier: 'Man at the Shed' },
    shifts: [
      { id: 'jb-fm-s-ice', months: [10, 11], scene: [
        { place: 'Port Island · Fish Market', time: 'Early morning' },
        { n: "The ice came off the truck in long clear blocks that smoked in the cold dawn air, and she broke it with a pick into the crates for the auction, the way Mr. Tanabe had shown her, and in the middle of one block there was a fish frozen solid, a little silver one, perfectly whole, with its eye open, looking at her.", sfx: 'crack' },
        { s: 'tanabe', t: "Happens. Ice comes from the plant. The plant's water comes from the bay. The bay's got fish in it." },
        { n: "He said it reasonably. But the fish in the ice was a kind she'd never seen on any slab in the market, long and narrow and pale as paper, and it was facing up, and when she broke the block it slid out onto the concrete and lay there with its eye on the gray sky, and an hour later, when she looked, {!it had gone!}, and the gulls hadn't come down once.", sfx: 'soft' }
      ] },
      { id: 'jb-fm-s-fog', months: [1, 2], scene: [
        { place: 'Port Island · Fish Market', time: 'Early morning' },
        { n: "Fog came in off the bay so thick that the far end of the market was gone, the stalls and the forklifts and the auctioneer's bell, all of it a gray wall that smelled of salt and diesel, and out in it, somewhere past where the concrete stopped, a ship's horn sounded, long and low, and then another answered, closer, and {!there were no ships in this morning!}, Mrs. Fujii said, none, it was Sunday." }
      ] }
    ],
    beats: [
      { id: 'jb-fm-1', at: 1, after: '10/10', scene: [
        { place: 'Port Island · Fish Market', time: 'Early morning', bg: 'eqx-pier-zero-night' }, // art 55D · Dec 13 2026 (wiring)
        { n: "It was still dark when Mrs. Fujii put the crate in her arms, the dark that's almost morning, blue at the edges, the floodlights over the market making white islands on the wet concrete, and the crate was small and heavy and packed with ice, and on its side, in grease pencil, someone had written *PIER 0*." },
        { s: 'fujii', t: "End of the south quay, past the last bollard, there's a shed. Take it there. Don't dawdle. It has to be there before the sun's up, or it's no good." },
        { s: 'fujii', t: "{.And don't look in it..}" },
        { n: "The south quay ran out into the dark much further than Solar remembered it running in the daytime, past the last floodlight and the last moored boat and the last bollard, and then there was a shed, a little tarred wooden shed she had never seen, with a light in its one window, and a man in the doorway in oilskins, with his hands held out for the crate, and {!his hands were wet, dripping!}, though it wasn't raining.", sfx: 'steps-concrete' },
        { s: 'jbPier', t: "Thank you, miss. Tell Fujii-san it's in time." },
        { choose: [
          { t: "Who's it for?", stat: { courage: 1 }, then: [
            { s: 'jbPier', t: "Them as came in on the night boat. Long way. They're hungry." },
            { n: "He signed her chit with a wet finger, a smudge where a name should be, and went in and shut the door, and the light in the window went out.", sfx: 'door-close' }
          ] },
          { t: "(Hand it over and go.)", stat: { proficiency: 1 }, then: [
            { n: "She gave it to him and his wet fingers didn't touch hers, quite, and she said good morning and he said it wasn't, yet, and she walked back along the quay very fast toward the floodlights, and didn't turn round, and the sky behind the cranes was going gray.", sfx: 'steps-concrete' }
          ] }
        ] }
      ] },
      { id: 'jb-fm-2', at: 3, after: '10/24', prev: 'jb-fm-1', scene: [
        { place: 'Port Island · Fish Market', time: 'Morning' },
        { n: "After the auction, when the sun was well up and the market was rinsing down and the gulls were screaming over the scraps, she walked out along the south quay to look." },
        { n: "It ended. Of course it ended. It ended where she remembered it ending in daylight, a concrete edge and a rusted bollard and a ladder down into green water, and past it there was nothing, just the bay, glittering, a ferry going across to the mainland, and no shed, and no pier, and no place where a pier had ever been, just water and water and a gull floating on it, bobbing, watching her." },
        { s: 'oka', t: "Pier Zero's not a daytime pier, girl." },
        { n: "Old Oka had come up behind her with his hands in his jacket and his cap pulled down, and he stood beside her and looked out at the water where it wasn't, the way an old man looks at a field where a house used to be." },
        { s: 'oka', t: "My father took crates out there. His father too. You don't go looking for it when the sun's up. It's rude. Like looking in somebody's window." }
      ] },
      { id: 'jb-fm-3', at: 6, after: '11/21', prev: 'jb-fm-2', scene: [
        { place: 'Port Island · Fish Market', time: 'Early morning', music: 'mystery' },
        { n: "Ryo was nineteen, Mrs. Fujii's nephew, a deckhand on the night boats, all elbows and sunburn and bad jokes, and he'd gone out on a night trip on the Friday, one night, out and back before dawn, and the boat had come in without him, the crew swearing he'd been aboard the whole time and had just not been, at the end, when they counted." },
        { n: "He walked into the market on Sunday morning at five, out of the dark at the end of the south quay. He was in the same clothes. He had a beard, a real one, weeks of it, dark and soft, and his hair was long over his ears, and he was soaked to the waist, and he smelled, when Solar got close, not of the sea at all, but of stone, of cold wet stone, {_the smell at the bottom of a deep well_}." },
        { s: 'jbRyo', t: "Morning. Sorry I'm late. Where's my aunt? We had a good night, I think. {%I think it was a good night.%}" },
        { choose: [
          { t: "(Take off your scarf and put it round his neck.)", flag: 'jb.fm-scarf', stat: { kindness: 1 }, then: [
            { n: "She took off her scarf, the warm one, and wound it round his neck, and he let her, docile as a child, and looked down at it, and at his own hands, which were white and wrinkled from the water like he'd been in a bath for a month, and said *oh*, very quietly, as though it was the first time he'd noticed anything.", sfx: 'cloth' }
          ] },
          { t: "(Run and get Mrs. Fujii.)", stat: { courage: 1 }, then: [
            { n: "She ran. She ran the length of the market shouting for Mrs. Fujii, and Mrs. Fujii came out of the café at a speed Solar had not known she had, and grabbed him by the beard with both hands and then by the shoulders and then just held on, saying his name into his wet shirt over and over, and he stood there with his arms at his sides, puzzled, and let her.", sfx: 'run-concrete' }
          ] }
        ] },
        { s: 'jbRyo', t: "It was only the one night, wasn't it? We went out past the last light and there was a pier there. A long one. I don't remember a pier out there. I got off to help with the crates." },
        { n: "{!Three weeks.!} He had been gone three weeks. Mrs. Fujii didn't tell him. She took him home and fed him, and the next Sunday he was on the dock with his beard shaved and his hair cut short, cheerful, all elbows, and when anyone asked he said he'd had flu, and he didn't go on the night boats anymore, and he never, ever looked down the south quay." }
      ] },
      { id: 'jb-fm-4', at: 9, after: '1/9', prev: 'jb-fm-3', scene: [
        { place: 'Port Island · Fish Market', time: 'Early morning', bg: 'eqx-pier-zero-dawn' }, // art 55E · Dec 13 2026 (wiring)
        { n: "The last crate was the smallest. Mrs. Fujii packed it herself, at the back of the café, in the dark before dawn, and she didn't say what was in it and Solar didn't look, and on its side in grease pencil, under *PIER 0*, she'd written *LAST*, and underlined it twice.", sfx: 'scratch' },
        { s: 'fujii', t: "My grandmother told me. You take them a crate a week from the first frost, and one day you'll take the last. You'll know because it'll be light at the end of the quay. Go on." },
        { n: "It was light at the end of the quay. Not the shed's one window. Light all along it, a soft gray light, the sky over the bay just beginning, and the pier ran out into it, long and wooden and old, further than she'd ever seen it run, and the shed was at the end with its door open, and nobody in it, and nobody in the doorway, just a table with a cloth on it, and a pair of oilskin gloves laid side by side on the cloth, {!wet.!}" },
        { ifFlag: 'jb.fm-scarf', then: [
          { n: "Folded on the gloves, neatly, was a scarf. Hers. The one she'd put round Ryo's neck on the dock. She'd never got it back; she'd assumed he'd lost it, or kept it. It was dry. It was warm. She put the crate on the table and picked up the scarf and put it on, and turned round, and walked back along the pier toward the market and the floodlights, and the sun came up behind her, and she didn't need to turn round to know the pier was gone.", sfx: 'set-down' } // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        ], else: [
          { n: "She put the crate on the table beside the gloves and said, out loud, because it seemed like the thing to do, *that's the last one, Fujii-san says*, and from somewhere out over the water, very far, a ship's horn answered, long and low, and she walked back along the pier toward the floodlights, and the sun came up behind her, and she didn't need to turn round to know the pier was gone.", sfx: 'set-down' }
        ] },
        { n: "There was no crate the next Sunday. Mrs. Fujii gave her coffee and an omelet instead, and counted her eggs, and saw everything, and said, gruffly, that it was the first winter in four generations nobody'd have to go, and that her grandmother would have liked Solar, and then went back into the café and banged pans for a while.", sfx: 'pot' }
      ] }
    ],
    quiet: [
      { id: 'jb-fm-q-quay', after: '1/9', scene: [
        { n: "In daylight the south quay ended where it ended, concrete and bollard and green water. Old Oka still walked out to the end of it after the auction, some Sundays, and stood there with his hands in his jacket, looking at the water where the pier wasn't, and once Solar saw him lift his cap to it." }
      ] },
      { id: 'jb-fm-q-ryo', after: '11/21', scene: [
        { n: "Ryo washed crates on the dock now, and joked, and dropped things, and was entirely himself, except that he wouldn't stand with his back to the water, ever, and when he thought nobody was looking he'd put his hands into the ice crates up to the wrist and hold them there until they hurt, like a man reminding himself which cold was which." }
      ] },
      { id: 'jb-fm-q-chit', after: '12/1', scene: [
        { n: "She found the delivery chit from that night in her coat pocket, the one the man at the shed had signed with a wet finger. The smudge where the name should be had dried into letters. She couldn't read them. They weren't any alphabet she knew. She put it back in the pocket, and didn't throw it away, and didn't know why." } // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
      ] }
    ]
  },

  /* ── Yeobo's Cafe. The window seat. A woman sits at the window seat whose reflection in the glass lags half a second
     behind her; Mr. Saeki, the milkman, comes in one morning not knowing the café, then not knowing his own order; a cup
     with his name on the bottom cracks overnight; choice: draw the blind on her or wipe the glass; Saeki comes back to
     himself. Resolves (Saeki), stays open (the window). (Equinox opens Yeobo's by date: 11/7.) ── */
  yeobos: {
    cast: { jbWindow: 'Woman at the Window' },
    shifts: [
      { id: 'jb-yb-s-cups', months: [11, 12], scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe" },
        { n: "The cups at Yeobo's had names on the bottoms, hand-lettered in the same hand as the sign, and you found the regulars' cups by turning them over, *Tsuji*, *Saeki*, *Ueda*, and she'd learned them all in a week, and on Thursday she turned over a cup from the back of the shelf to put it away and it said {!*Solar*.!}", sfx: 'clink' },
        { n: "There was another one behind it. Also *Solar*. And one behind that. She stopped turning them over." }
      ] },
      { id: 'jb-yb-s-bell', months: [1, 2], scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe" },
        { n: "The little brass bell over the door rang its two notes when somebody came in, ordinary, and rang its two notes again when they left, ordinary, and once in January, in the dead quiet of the afternoon lull, it rang its two notes {%backwards%}, the high one first, and then the low, and nobody had come in, and nobody had gone, and the steam was coming off the milk jug sideways.", sfx: 'chime' }
      ] }
    ],
    beats: [
      { id: 'jb-yb-1', at: 2, after: '11/10', scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe" },
        { n: "The woman took the window seat every afternoon at two, a woman of about forty in a camel coat with her hair pinned up, and ordered a citron tea, and sat with both hands round the cup watching the strip go by, and she was perfectly ordinary in every way Solar could name, and the café got very quiet around her without anybody seeming to notice why." },
        { n: "It was the window. Solar saw it while she was wiping the next table. The woman lifted her cup to drink, and in the glass beside her, her reflection lifted its cup a half-second after, the way the picture lags on a bad phone call, and set it down after, and turned its head to look at the strip a half-second after, so that for that half-second the woman in the window was {%looking straight in at the café, at Solar%}, while the woman in the seat was looking out." },
        { choose: [
          { t: "(Bring her a refill and see what the glass does.)", stat: { courage: 1 }, then: [
            { n: "She brought the pot over and poured and the woman thanked her in a low pleasant voice, and Solar did not look at the window, and did not look at the window, and looked, and the reflection was holding its cup out for a refill, still, a half-second late, toward a reflected Solar who had already turned away.", sfx: 'clink' }
          ] },
          { t: "(Wipe the table and don't look.)", stat: { proficiency: 1 }, then: [
            { n: "She wiped the table. She wiped it so thoroughly that Mrs. Tsuji at the next one asked if she was angry with it. She was not. She was just extremely busy, all afternoon, with things on the side of the café that didn't have a window." }
          ] }
        ] }
      ] },
      { id: 'jb-yb-2', at: 5, after: '11/28', prev: 'jb-yb-1', scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe" },
        { n: "Mr. Saeki brought the milk at seven every morning on his route and came back at two for a coffee with two sugars and a complaint about his knees, and on Sunday at two he came in and stood at the counter and looked around him like a man who has walked into the wrong house." }, // Dec 13 2026 (review) (Solar is in school at two on a Monday; Yeobo’s shifts include Sundays)
        { s: 'saeki', t: "Is this. Sorry. Is this new? {_What happened to Hasegawa Stationery?_}" },
        { n: "He'd been bringing milk to Yeobo's for as long as Yeobo's had been there. He'd said so. And he stood there in his delivery jacket, smiling uncertainly, waiting for her to explain, and the woman at the window seat set her cup down, and her reflection set its cup down after.", sfx: 'clink' },
        { choose: [
          { t: "Coffee, two sugars, Saeki-san. Same as always.", stat: { kindness: 1 }, then: [
            { s: 'saeki', t: "Is that what I have? Two sugars? I don't take sugar. Do I take sugar?" },
            { n: "She made it with two. He drank it at the counter, slowly, frowning, as though it was a word on the tip of his tongue, and halfway down the cup his shoulders dropped, and he said *my knees are killing me*, and she nearly cried with relief, and then he finished it and asked her again what had happened to Hasegawa Stationery." }
          ] },
          { t: "(Turn over his cup on the shelf and show him his name.)", stat: { charm: 1 }, then: [
            { n: "She took his cup off the shelf and turned it over and showed him the bottom, *Saeki*, in the sign's hand, and he looked at it a long time, and touched the letters with a fingertip, and said *that's my name*, in a voice of mild wonder, as if it were a coincidence." }
          ] }
        ] }
      ] },
      { id: 'jb-yb-3', at: 9, after: '12/18', prev: 'jb-yb-2', scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe", music: 'mystery' },
        { n: "Mr. Saeki's cup cracked in the night. Nobody touched it; it was on the shelf with the others when they locked up, and in the morning it was in two halves, cleanly, top to bottom, standing upright side by side like a book opened flat, and the note taped to the register in the sign's hand said, under the day's specials, {!*don't throw it out*!}.", sfx: 'crack' },
        { n: "He didn't come for his coffee at two. He didn't bring the milk at seven. A different milkman brought it, young, bored, who said Saeki was off sick, nobody knew what with, he just kept asking his wife what day it was." },
        { n: "The woman in the camel coat was at the window seat. She was early. It was one o'clock, not two, and she had two cups in front of her instead of one, a citron tea and a coffee, and Solar hadn't made the coffee, and in the window her reflection was lifting the coffee to its lips a half-second after she lifted the tea to hers, and its hand on the cup was {%a man's hand%}, square, and rough, with a milkman's chapped knuckles." },
        { choose: [
          { t: "(Pull down the blind over the window.)", flag: 'jb.yb-blind', stat: { courage: 1 }, then: [
            { n: "She walked over and reached past the woman and pulled the cord, and the blind came down over the glass with a long rattle, and the window was a wall of cream-colored cloth with the afternoon light through it, and the woman in the camel coat looked up at her, mildly, and smiled, and didn't say anything at all, and went on drinking her tea.", sfx: 'rattle' }
          ] },
          { t: "(Take a cloth to the glass and wipe it.)", flag: 'jb.yb-wiped', stat: { proficiency: 1 }, then: [
            { n: "She took a cloth and the spray and went outside, onto the strip, into the cold, and wiped the window from the outside, hard, in circles, the way you'd wipe a mirror after a shower, and from out there it was just a window, a café, a woman in a camel coat at a table with one cup, alone, and Solar's own reflection over the top of it, on time, red-cheeked, holding a cloth.", sfx: 'glass' }
          ] }
        ] }
      ] },
      { id: 'jb-yb-4', at: 13, after: '1/12', prev: 'jb-yb-3', scene: [
        { place: "Iwatodai Strip · Yeobo's Cafe" },
        { n: "Mr. Saeki came back after New Year with the milk at seven, and his knees, and a long story about a bad flu that he clearly didn't remember any of, and at two he came in for his coffee, two sugars, and complained about his knees, and Solar had to go and stand in the back for a minute with her hands over her face." }, // Dec 13 2026 (Kat's answers) (soft month pin loosened: the beat can play late)
        { s: 'saeki', t: "Funny thing. Wife says I kept asking her what day it was. A month. I'd ask her, and she'd tell me, and I'd say *no, it isn't*. Like I was somewhere else that was a different day." },
        { s: 'saeki', t: "I don't remember any of it. Just sitting in a window. Somebody across from me with a cup of tea. Very pleasant. Very patient. {%Like she'd been waiting for company.%}" },
        { ifFlag: 'jb.yb-blind', then: [
          { s: 'saeki', t: "Then somebody pulled a blind down and I couldn't see out. And I thought, well, nothing to look at, might as well go home." }
        ], else: [
          { s: 'saeki', t: "Then somebody was outside cleaning the glass, and I could see the strip again, and my own face in it, and I thought, that's me, that's my face, I should be getting on." }
        ] },
        { n: "His cup was still on the shelf in its two halves, side by side, and when Solar went to make his coffee it was whole, one piece, no line, no crack, the name on the bottom in the sign's hand, *Saeki*, and the note taped to the register said, under the day's specials, {!*thank you*!}, and nobody had written it." },
        { n: "The woman in the camel coat came at two, the next day, and the next, and sat at the window seat with her citron tea, and her reflection drank a half-second after her, and Solar brought her refills and was polite and kept her face pleasant, the way she always did, and didn't sit near the window on her breaks, and didn't ask her name, and the woman didn't offer it." }
      ] }
    ],
    quiet: [
      { id: 'jb-yb-q-blind', after: '1/12', scene: [
        { n: "The blind over the window seat was half down now, always. Nobody had decided that. It was just where it stayed. The woman in the camel coat didn't seem to mind; she watched the strip through the bottom half of the glass, and from where Solar stood at the counter she could only see the woman, and not the window, and that was better." }
      ] },
      { id: 'jb-yb-q-saeki', after: '1/12', scene: [
        { n: "Mr. Saeki said good afternoon to the woman at the window seat on his way out, every day now, a little bob of the head, polite, like a man greeting someone he'd shared a long train journey with, and she inclined her head back, and Solar never saw them speak, and never wanted to." }
      ] },
      { id: 'jb-yb-q-names', after: '12/1', scene: [
        { n: "The cups with her name on the bottom were still at the back of the shelf. She'd counted them, finally, in December. There were nineteen. In January there were nineteen. She checked in February out of habit, and {!there were twenty!}, and the newest one was still faintly warm, as if it had just come out of the kiln, or a hand." }
      ] }
    ]
  }
});

/* ── The hook (Equinox's page only; see this file's header). ── */
(function () {
  const E = window.EQX_JOBS_EERIE || {}, A = window.FEMC_GAME_JOB_SCENES || {}, B = (window.FEMC_GAME_JOB_SCENES_MORE ||= {});
  Object.entries(E).forEach(([id, p]) => {
    [A[id], B[id]].forEach(x => { if (x && x.beats) x.beats = []; });
    const o = (B[id] ||= {});
    o.cast = Object.assign(o.cast || {}, p.cast || {});
    o.shifts = (o.shifts || []).concat(p.shifts || []);
    o.beats = (p.beats || []).slice();
    o.quiet = (o.quiet || []).concat(p.quiet || []);
    if (p.openers) o.openers = Object.assign(o.openers || {}, p.openers);
  });
  /* Dec 13 2026 (Kat's answers) (answer 12: in Equinox the fish market's boss and the old man at the next stall get their own
     names, so they don't collide with the guesthouse's dead night manager, Mr. Tanabe, or read as Mrs. Oka's family. This page
     only: Solstice's page never loads this file, so its Mr. Tanabe and Old Oka stay. Every fish-market scene merged above
     (Solstice's ordinary shifts and quiet moments as well as Equinox's own) has its speakers moved to new cast ids and the
     names in its text swapped; the job's boss and keepsake lines too.) */
  const FM_SPEAKER = { tanabe: 'eqxFmBoss', nephew: 'eqxFmNephew', oka: 'eqxFmOld' };
  const fmName = s => s.replace(/\bTanabe\b/g, 'Shibata').replace(/\bOka\b/g, 'Nakane');
  const fmWalk = v => {
    if (typeof v === 'string') return fmName(v);
    if (Array.isArray(v)) return v.map(fmWalk);
    if (v && typeof v === 'object') {
      const o = {};
      Object.entries(v).forEach(([k, x]) => { o[k] = k === 's' && FM_SPEAKER[x] ? FM_SPEAKER[x] : k === 'id' ? x : fmWalk(x); });
      return o;
    }
    return v;
  };
  [A.fishmarket, B.fishmarket].forEach(p => {
    if (!p) return;
    ['shifts', 'beats', 'quiet'].forEach(k => { if (Array.isArray(p[k])) p[k] = fmWalk(p[k]); });
    if (p.openers) p.openers = fmWalk(p.openers);
    if (p.cast) { Object.keys(FM_SPEAKER).forEach(k => { delete p.cast[k]; }); }
  });
  if (B.fishmarket) B.fishmarket.cast = Object.assign(B.fishmarket.cast || {}, { eqxFmBoss: 'Mr. Shibata', eqxFmNephew: "Shibata's nephew", eqxFmOld: 'Old Nakane' });
  (window.FEMC_GAME_JOBS || []).forEach(j => { if (j.id === 'fishmarket' && j.perks) j.perks = fmWalk(j.perks); });
  /* Dec 13 2026 (Kat's answers) (Bookworms after 1/20: Bunkichi dies on the 1/20 full moon, and the shop's ordinary shifts and
     quiet moments still have him behind the counter, so in Equinox the shop stops hiring from 1/21 (the job reads "Not hiring",
     the same as before it opened). Data only: the job's unlock gate gets a memory-fragment total nobody can reach from that
     date, read through a getter when core.js asks; this page only, so Solstice's Bookworms is untouched.) */
  (window.FEMC_GAME_JOBS || []).forEach(j => {
    if (j.id !== 'bookworms') return;
    const u = (j.unlock ||= {}), base = u.frags;
    Object.defineProperty(u, 'frags', { enumerable: true, configurable: true, get: () => {
      const G = window.FemcGame, S = G && G.S;
      return S && typeof G.dayOf === 'function' && S.day >= G.dayOf('1/21') ? { total: Infinity } : base;
    } });
  });
  (window.FEMC_GAME_JOBS || []).forEach(j => {
    if (E[j.id] && j.unlock && j.unlock.frags) j.unlock = j.unlock.after ? { after: j.unlock.after } : {};
  });
})();
