/* Persona 3: Equinox · the everyday narration (sweep 2, Nov 28 2026; life sim and realism). Equinox's own
   window.FEMC_GAME_VARIANTS: Solstice's game/data/living-variants.js is never loaded on the Equinox page, so until now every
   plain beat (the day-off morning, the monorail, lunch, a quiet class, going straight home, studying, resting, reading,
   bedtime, the weather lines) showed the one built-in line ui.js / core.js carries, every day of the year.
   Format: core.js "Variants" (vary / varyPool / varyFits): a pool per path, added to the built-in line; a line is a string or
   { t, months, weather }; the pool is walked in a fixed shuffled order, one step a day, skipping lines that don't fit
   today's month and weather. `weather.<spot>.<rain|snow|storm>` (lunch, home, late) is ui.js wxLine's: on most wet or
   snowy days it takes over that spot.
   Calendar kept: the summer uniform 6/1-9/30 (core.js SEASON_FACES; calendar.js 'Uniform Change'), blazers and the winter
   uniform from 10/1; the rainy season (June to mid-July, calendar.js spells); cicadas July-September; heaters from November;
   plum blossom in February-March. The monorail and lunch lines only show on school days, so the uniform lines sit there.
   Rules: no line names anyone (a pool has no gates: arrivals, hospital stays, trips and dead.<id> can't be read here), so
   it's Solar, the dorm, the town, classmates and teachers with no names. Equinox's dread is in the margins: the red at
   midnight, the house too full, the Well, the three homes that read and don't answer. No Dark Hour green.
   Not covered here (engine text, for the lead): ui.js's built-in late.battled line "Back from the tower..." stays in the
   pool (vary always keeps the base line), so Equinox still says "the tower" one night in about eight after the Well.
   Loads anywhere before core.js runs (core.js reads W.FEMC_GAME_VARIANTS through a getter). Sets and reads no flags.
   [INVENTED — confirm]: the dorm's umbrella stand by the door, the hallway clock everyone checks at 11:59, the lounge's
   one good fan, the kerosene heater in the dorm's front hall. */
window.FEMC_GAME_VARIANTS = {
  // Dec 29 2026 (Kat): bring nana. Walk Koromaru (game/data/places.js `walkkoro`, from 8/10) with two dogs: the Kims' dog is in
  // Iwatodai from 8/28, so these start in September (a pool can't read dates, only months). Solar and the dogs only.
  dorm: {
    walkkoro: [
      { t: "Two dogs to the river now. Koromaru went ahead at the pace he had decided on. Nana came behind at the pace he had decided on, which was slower, and she walked in the gap between them holding a blue lead with nothing urgent on the end of it.", months: [9, 10, 11, 12, 1, 2, 3, 4] },
      { t: "Koromaru showed Nana every lamppost on the bank, one at a time, in order. Nana smelled each one as if it were new. It took an hour to go four hundred yards, and it was the best hour of her week.", months: [9, 10, 11, 12, 1, 2, 3, 4] },
      { t: "They sat on the bank, the three of them, a dog against each of her knees: one small and upright and watching the water, one enormous and asleep on her foot before she'd finished sitting down.", months: [9, 10, 11, 12, 1, 2, 3, 4] },
      { t: "Nana found a drift of ginkgo leaves on the bank and lay down in the middle of it. Koromaru walked a slow circle round the pile, twice, and then lay down at its edge, facing out, on guard over a dog who had never needed guarding in his life.", months: [10, 11] },
      { t: "On the way back both dogs stopped at the corner by the old shrine steps, at the same moment, and looked down the river street with their ears forward. There was nothing there. A lamp, a gate, a tree. She clicked her tongue and they came, Nana last, looking back over his shoulder.", months: [9, 10, 11] },
      { t: "Rain. Koromaru trotted through it as if it weren't there. Nana stopped under the bridge and looked at her until she held the umbrella over him instead of herself, and they went home like that, her wet to the skin and him perfectly dry.", months: [9, 10, 11, 3, 4], weather: ['rain'] },
      { t: "Snow on the riverbank. Nana lay down in it at once, flat, like a white rug somebody had dropped, and would not get up. Koromaru stood over him and looked at her as if this were a staffing problem.", months: [12, 1, 2], weather: ['snow'] },
      { t: "Cold enough that the river smoked. Koromaru kept to her left knee and Nana to her right, close, the way they'd never once been told to, and she came home with white hair on one side of her coat and red-brown on the other.", months: [12, 1, 2] }
    ]
  },
  _replace: ['late.battled'],   // core.js varyAll: drop the engine's built-in line here (it says "the tower"); the pool below has untagged lines
  offDay: {
    sunday: [
      "Sunday. She woke at the usual time out of habit and lay there listening to the dorm not get up, which in this house took a while, because there were so many more people not getting up than there used to be.",
      "Sunday, and no alarm, and the phone on the pillow beside her where she'd fallen asleep holding it. Three threads with a read receipt on each and nothing under them. She put it face down and let the morning have her.",
      "A day off. Somebody downstairs was already arguing about the rice cooker, and somebody else was laughing at the argument, and for a minute she just lay there and listened to the house be full.",
      "Sunday. The light came in under the curtain in a thin warm bar across the floor, and she watched it for a long time, the way you watch something to make sure it stays the color it's supposed to be.",
      { t: "Sunday, and rain on the window, steady and patient, the kind that cancels plans before anybody's made them. She pulled the blanket up to her chin and decided that counted as a plan.", weather: ['rain'] },
      { t: "Sunday, already sticky at eight, a cicada going outside like a machine nobody had remembered to turn off. She kicked the blanket onto the floor and called that the first thing she'd done today.", months: [7, 8, 9] },
      { t: "Sunday. The floor was cold enough that she pulled her feet back up under the blanket, and the window had fogged at the corners overnight, and nothing about the day was asking her to hurry.", months: [11, 12, 1, 2] },
      { t: "Sunday, the window open a crack and the air coming in green and a little like rain that hadn't happened yet. A whole day with nothing written in it. She didn't trust it. She'd take it anyway.", months: [4, 5] }
    ],
    holiday: [
      "{holiday}. No school, which was the part of the holiday everyone actually observed, and the dorm slept in with the dedication of people who'd earned it at midnight.",
      "{holiday}. She checked the calendar on the flip phone twice to be sure, the way she checked most things this year, and then she lay back down.",
      { t: "{holiday}. Cold morning, warm bed, and a long negotiation between them that the bed was winning. She let it win.", months: [11, 12, 1, 2] },
      { t: "{holiday}. Golden Week had half the city on trains to somewhere else, and Iwatodai went quiet and wide, like a room after a party. It should have felt restful. She kept counting the people left in it.", months: [4, 5] }
    ],
    break: [
      "{break}. No bell, no uniform, no monorail, and a day so empty she could hear the fridge humming two floors down. She lay still and let it stay empty for a while.",
      "{break}. The day was hers, all of it, which this year was a strange thing to be handed, and she turned it over the way you turn over a coin you found on the pavement, not sure yet what it would buy.",
      { t: "{break}. The heat was in the room before she was awake, pressing on the glass, and the whole building had the slow syrupy quiet of a summer with nobody going home for it.", months: [7, 8] },
      { t: "{break}. Gray light, the radiator ticking, frost in the corners of the window like somebody had breathed on it from outside. She stayed under the blanket and didn't think about the window.", months: [12, 1] }, // Dec 13 2026 (Kat's answers) (American spelling)
      { t: "{break}. Somebody was cooking downstairs, something with garlic and sesame oil and far too much of both, and the smell came up the stairwell and found her, and for a second she was somewhere else, in another kitchen. Then she wasn't.", months: [7, 8, 12, 1] }
    ]
  },
  monorail: {
    clear: [
      "The monorail across the bay, the water flat and bright under it, the school on its island getting bigger in the window. Someone's earphones were leaking a song she knew in one life and not in another.",
      "The monorail, packed, a salaryman's newspaper folded into a square the size of a hand so he could read it standing up. Port Island came up out of the morning like it had been waiting.",
      "Across the bay on the monorail, a first-year asleep on her feet against the pole, and the sea going past in pieces between the struts. Solar counted the stops. She always counted the stops now.",
      { t: "The monorail in the summer uniform, a carriage of white short sleeves and paper fans and the smell of somebody's sunscreen, the air conditioning losing an argument with the sun on the glass.", months: [6, 7, 8, 9] },
      { t: "The monorail, everyone back in blazers, a whole carriage of navy wool and the smell of it, new-season and still a little damp from the cupboard. The bay had gone a harder, colder blue overnight.", months: [10, 11] },
      { t: "The monorail, scarves and gloves and breath on the windows, and somebody drawing a face in the fog on the glass that nobody else wanted to look at for long.", months: [12, 1, 2] },
      { t: "The monorail, the last weeks of it. She looked out at the bay longer than she meant to, the way you look at something you're going to have to describe later.", months: [2, 3] }
    ],
    rain: [
      "Rain on the monorail windows, umbrellas dripping onto everyone's shoes, the bay gone the color of wet concrete. The whole carriage smelled like a cupboard nobody had opened in a year.",
      "The monorail in the rain, the island a gray shape behind a gray curtain, and the windows streaming so the city outside came apart and put itself back together at every stop.", // Dec 13 2026 (Kat's answers) (American spelling)
      { t: "The monorail on the fourteenth day of rain or the fifteenth, nobody was counting anymore, damp summer shirts stuck to everyone's backs and the floor slick with what came off their umbrellas.", months: [6, 7] },
      { t: "Cold rain on the monorail, the heaters under the seats roasting everyone's ankles while the rest of them froze. Somebody's wet umbrella dripped steadily into her shoe the whole way across.", months: [11, 12, 1, 2, 3] }
    ],
    snow: [
      "Snow on the rails. The monorail went across the bay at half speed, careful, like something walking on ice, and the island came out of the white one building at a time.",
      "Snow over the bay, falling into the black water and vanishing, falling and vanishing, and the whole carriage quiet, watching it, the way people go quiet in a church."
    ],
    cloudy: [
      "The monorail under a low white sky, the bay flat as tin. It was the kind of gray that couldn't decide whether to rain, and so made everybody carry an umbrella anyway.", // Dec 13 2026 (Kat's answers) (American spelling)
      "A heavy sky over the monorail, the light gone flat, and in the window her own reflection riding along beside her over the water, a beat behind, the way reflections were not supposed to be."
    ],
    storm: [
      "The monorail crossed in a gray roar, the cars rocking on the gusts, and the announcer said the service might be suspended later in a voice that meant it would be. Nobody looked at the water.", // Dec 13 2026 (Kat's answers) (American spelling)
      "Wind off the bay hitting the monorail broadside, rain coming in sideways at the windows, and a girl from 2-B holding the pole with both hands and her eyes shut, praying in a small polite whisper."
    ]
  },
  lunch: {
    clear: [
      "Lunch. The roof was crowded and the cafeteria was worse, and somebody in 3-F had brought a whole melon and was trying to cut it with a ruler.",
      "Lunch, and the bread queue went all the way down the stairs again. By the time she got to the front the yakisoba bread was gone, the way it was always gone, the way it had been gone last year too.",
      "Lunch on the roof in the wind. Desks scraped below, someone's radio played the noon news, and the island's ordinary noise came up the stairwell like heat.",
      { t: "Lunch, too hot for the roof. Everybody ate in the classroom with the windows open and the cicadas so loud outside they had to say everything twice.", months: [7, 9] },
      { t: "Lunch in the summer uniform, cold barley tea out of somebody's thermos passed down a whole row, and sweat in the crooks of everybody's elbows.", months: [6, 7, 9] },
      { t: "Lunch by the classroom radiator, blazers on, hands round tea from the vending machine, and nobody quite looking out at the courtyard, at the well in the middle of it.", months: [11, 12, 1, 2] },
      { t: "Lunch, and the third years talking about where they'd be next year, which universities, which cities, and Solar ate her rice and didn't join in, because every answer she had was three answers.", months: [1, 2, 3] }
    ],
    rain: [
      "Lunch indoors, the hallway loud with everybody who'd meant to eat on the roof, wet socks on radiators, and the windows fogged so the courtyard was just a gray shape with a darker gray shape in the middle.", // Dec 13 2026 (Kat's answers) (American spelling)
      "Lunch in the rain. The hall smelled of wet umbrellas and the curry bread from the shop, and a first-year cried for a minute by the shoe lockers about nothing, and then stopped.",
      { t: "Lunch in the rainy season, everyone's hair gone wrong in the damp, the windows streaming, and the whole school with the soft sour smell of things that wouldn't dry.", months: [6, 7] }
    ]
  },
  classQuiet: [
    "The teacher wrote on the board with her back to them. Chalk dust in the light. The clock above the door was a minute fast, and Solar had checked it against her phone three times before she remembered it didn't matter.",
    "She took notes in neat small handwriting she didn't remember learning, in one language, and caught herself halfway down the page writing in another. She went back and fixed it.",
    "Somebody behind her was passing a note. The teacher pretended not to see it. Outside, a whole school's worth of windows looked down at the courtyard and the well, and nobody in any of them looked back.",
    "A lesson that had decided to take its time. The period went by in chalk and page numbers, and she let it, because nothing in it was going to knock.",
    "The teacher took the register. She waited for her name, and it came, and it was the right one, and she breathed out without meaning to.",
    { t: "Summer uniform, short sleeves, every window open and the cicadas outside like a second lesson nobody could follow. A boy by the window fanned himself with the textbook until the teacher took it off him.", months: [6, 7, 9] },
    { t: "Rain on the windows all period, the classroom warm and damp and smelling of wet wool and erasers. The light stayed the same gray from first bell to last.", months: [6, 7], weather: ['rain'] }, // Dec 13 2026 (Kat's answers) (American spelling)
    { t: "The heater under the window ticked and burned dust off itself, and the room went warm and slow, and half the class was asleep with their faces in their blazer sleeves by the end of the period.", months: [11, 12, 1, 2] },
    { t: "Practice papers for the entrance tests, the whole room bent over them, the only sound pencils and the heater. Solar answered the questions. She didn't know which life she was answering them for.", months: [12, 1] },
    { t: "Autumn light coming in low and gold across the desks, everybody back in navy, and the teacher reading aloud from a poem about a crane that kept going too long, until somebody's stomach answered it.", months: [10, 11] },
    { t: "Out of the window, the plum tree by the gate had come out overnight, white, the only white thing in a gray yard. Nobody in 3-F said it was the last one they'd see from here. Everybody looked.", months: [2, 3] } // Dec 13 2026 (Kat's answers) (American spelling)
  ],
  late: {
    plain: [
      "The dorm settled. Doors, one after another down the hall, a tap running, somebody laughing at something on their phone. Then nothing. At eleven fifty-nine she checked the clock. Everybody did.",
      "She lay in the dark and counted the sounds of the house, which was what you did this year instead of counting sheep. All present. She let herself sleep.",
      "Bedtime. The flip phone on the pillow, the three homes in it, read, read, read. She typed goodnight into one of them and didn't send it, and turned it face down, and slept.",
      "The house went quiet in layers, the lounge, the kitchen, the stairs, the rooms. Somewhere down the hall someone was on the midnight rota, sitting up so the rest of them didn't have to.",
      { t: "Rain on the roof, steady, and the sound of it filled up the dark room so completely that she couldn't hear whether anyone was knocking. She decided nobody was.", weather: ['rain'] },
      { t: "A hot night, the window open and nothing coming through it, the fan turning its slow head back and forth. She lay on top of the sheet and listened to the town not sleep either.", months: [7, 8] },
      { t: "Cold night. She slept in socks and a hoodie and a blanket and a second blanket, and the window ticked with frost, and the radiator knocked twice the way it always did, and that was the radiator. That was all.", months: [12, 1, 2] }
    ],
    battled: [
      "Back from the Well, she fell into bed with her shoes still on, and every step down was still in her legs, and every step back up.",
      "She washed the Well off her hands in the bathroom sink until the water ran clear, and then a little longer, and then went to bed with them under her chin.",
      "Back up from the bottom of the town. The dorm was warm and close and smelled of somebody's instant noodles, and she had never in her life been so glad of a ceiling.",
      "She was asleep before the red had all the way gone out of the window. She didn't dream. She'd take that.",
      "Bed. Her body counted every floor it had gone down and every one it had climbed back, and argued about the difference, and she let it argue and slept anyway."
    ],
    rest: [
      "She was asleep before her head finished settling into the pillow, and slept like a stone, and nobody knocked, or if they did she didn't hear it.",
      "An early night. She lay there and listened to the house do its ordinary noises without her, and let it, and was gone by ten."
    ],
    fullMoon: [
      "The moon was enormous over the bay, so close and so round it looked like it was listening. She closed the curtain. Then she opened it a crack, so she'd know.",
      "Full moon. The whole dorm awake and pretending not to be, doors open a hand's width up and down the hall, nobody saying why. She lay with her eyes open until it was over.",
      "The moon came up the color it should be, white, and she watched it until she was sure it was going to stay that color."
    ]
  },
  home: [
    "She went straight home and let the afternoon pass without asking anything of it, and the dorm had the particular quiet of a house in the hour before everybody comes back.",
    "Straight back to the dorm. Shoes off in the hall, the umbrella stand by the door with one more umbrella in it than there were people in the house, which was just somebody's spare. It was always just somebody's spare.",
    "She went home and lay on her bed in her uniform and looked at the ceiling, and that was the afternoon, and it was fine. It was allowed to be just that.",
    { t: "Home, and the lounge's one good fan already claimed, three people lying on the floor in front of it in a row like fish on a slab. She lay down on the end.", months: [7, 8, 9] },
    { t: "Home before the dark came down. The kerosene heater in the front hall was on, and the whole dorm smelled faintly of it, and she stood over it with her hands out until her fingers came back.", months: [11, 12, 1, 2] }
  ],
  study: [
    "She studied at her desk until the page stopped going in, and then for twenty minutes past that, out of spite.",
    "Notes, a highlighter, the lamp. A whole chapter of history she'd already learned once, in another country, the other way round. She learned it again this way.",
    "She did the problem set and checked it and found the one she'd got wrong and got it right. It felt better than it should have. Small things did, this year.",
    { t: "Rain on the window, the desk lamp, the reading for tomorrow. It went in for once, with the rain doing the work of keeping the world out.", weather: ['rain'] },
    { t: "Exam season. Flashcards in three colors, a highlighter running dry, and the dorm so quiet with everyone studying that she could hear pages turning two doors down.", months: [5, 7, 10, 12] },
    { t: "Entrance-test practice, a past paper with the clock running. She finished with four minutes to spare, and sat looking at the four minutes like they were something she'd stolen.", months: [12, 1] }
  ],
  rest: [
    "She lay on the bed with the light off and her phone off and did nothing at all, carefully, the way you'd treat a bruise.",
    "She ran a bath, a real one, too hot, and stayed in until her fingers wrinkled and her shoulders came down from round her ears.",
    { t: "Rest. She lay on the floor of her room with her feet up the wall and the window open on the summer noise, and let the day drain out of her like heat out of the pavement after dark.", months: [7, 8, 9] }
  ],
  read: {
    chapter: [
      "She read a chapter of {book} curled up on the bed, then another, until the words started sliding off the page and she had to read the last paragraph three times.",
      "She read {book} at her desk with a hand round a cup of tea gone cold, and for an hour nobody in it had two lives, and that was the best thing about it."
    ],
    finished: [
      "She read the last chapter of {book} and closed it, and sat with it on her knees for a while with the ending still going on somewhere behind her eyes."
    ]
  },
  // ui.js wxLine: these take over the lunch / home / bedtime line on most wet, snowy or stormy days.
  weather: {
    lunch: {
      rain: [
        "Rain all lunchtime. The roof door was locked, the hall was full, and she ate her rice standing at the window watching the well in the courtyard fill up with it and never seem to fill.",
        "Lunch in the rain, the classroom windows streaming, and somebody's umbrella open in the corner to dry like a black flower nobody wanted to sit by."
      ],
      snow: [
        "Snow at lunch, and the whole school at the windows like first-years, and the courtyard going white everywhere except a round dark patch in the middle where it fell into the well and didn't settle.",
        "Snow on the roof, so lunch was in the classroom with the heater on high and everybody's wet gloves drying on it, and the smell of scorched wool for the rest of the afternoon."
      ],
      storm: [
        "The storm hammered the windows all lunchtime, and the lights flickered once, and the whole of 3-F went silent and looked at the clock, and it was only twelve-twenty, and it kept going."
      ]
    },
    home: {
      rain: [
        "She went straight back in the rain and stood dripping in the front hall of the dorm, and someone had left a towel folded on the shoe rack, and it was warm, and nobody owned up to it.",
        "Home through the rain, the umbrella turning inside out on the overpass. She came in soaked to the knee and laughing about it, which surprised her."
      ],
      snow: [
        "Home through the snow, hers the only footprints up the dorm street. She looked back at them at the door. Hers. Only hers. Good.",
        "She came in from the snow with it melting in her hair, and stood over the heater in the front hall until her face hurt with the warmth coming back into it."
      ],
      storm: [
        "Home before the worst of it. Somebody had taped big crosses on the dorm's front windows, and the storm leaned on the glass all afternoon, and every time it gusted the whole house held its breath."
      ]
    },
    late: {
      rain: [
        "Rain on the roof all night, and in it, under it, a sound that was the gutter, that was just the gutter, knocking. She put the pillow over her head and listened to her own heart instead.",
        "Bedtime in the rain, the window streaming, the room blue and close. It was easy to sleep in. It was the easiest thing that had happened all day."
      ],
      snow: [
        "Snow outside the window, falling slowly into the yellow of the streetlamp, the whole town muffled to nothing. She fell asleep watching it and dreamed of a porch somewhere colder.",
        "The snow made the night so quiet she could hear the house breathe, every one of them, room by room, and she counted and they were all there."
      ],
      storm: [
        "The storm shook the window in its frame all night, and the power went out at eleven and came back at eleven forty, and the whole dorm cheered from their beds, and at midnight it didn't matter anyway."
      ]
    }
  }
};
