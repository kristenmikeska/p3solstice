/* The Story So Far (../p3equinox/femc-equinox-story.html): the recap's script (Dec 1 2026): 8 chapters, 34 screens;
   pictures matched from the game's own art (catalog: scratchpad story/art.json).

   window.EQX_STORY = {
     chapters: [ {
       id:     'runners',            // unique; the saved place and ?at= use it
       title:  'Syracuse',           // the title card's big words
       kicker: 'Runners',            // the small line above it (and the plate's tag)
       world:  'runners',            // colours: runners | strangers | hoax | solstice | equinox (default equinox)
       art:    { src, focus },       // optional: the title card's picture (else the chapter's first picture)
       screens: [ {
         id:   'r1',                 // unique
         text: 'Two or three short sentences. *Stars* make italics.',
         more: 'Optional. The "Read more" drawer. A string, or an array of paragraphs.',
         kind: 'cards',              // optional: a row of cards that flip for one line each
         cards: [ { name: 'Haechan', line: 'One line.', art: { src, focus } } ],
         art:  { src: 'assets/femc/cg/x.webp', focus: '50% 30%', want: '...', hints: '...' }
       } ]
     } ],
     end: { title, text, art: { src, focus } }   // optional: the last screen (the Play button is always there)
   };
   art.src is relative to p3solstice (the page's <base>). art.focus is a CSS object-position ("50% 30%" = middle, upper third).
   want / hints are the writer's notes: only shown with ?debug=1. */
window.EQX_STORY = {
  "chapters": [
    {
      "id": "cold-open",
      "title": "One girl, three lives",
      "kicker": "Previously",
      "world": "solstice",
      "art": {
        "src": "assets/femc/cg/credits-solar.webp",
        "focus": "62% 30%"
      },
      "screens": [
        {
          "id": "one-girl",
          "text": "Her name is Solar, and she lives three lives. In one she's a college girl in Syracuse, New York; in another she's a crime boss's daughter in Incheon, Korea, engaged to a man she didn't choose; in a third, the student council vice president at Hanlim High.",
          "more": "These are the three worlds of Kat's own novels: Runners (a college romance), strangers (a crime romance) and HOAX (a high-school student council story). Each Solar is her own person, with her own family, friends and problems.\n\nThe one thing they share: everyone around her needs her to be someone, and she's very, very good at being it.",
          "art": {
            "want": "Solar in three versions side by side: Syracuse sorority girl in a hoodie and snow, Incheon heiress in red silk by a dark harbor, Hanlim High student in uniform with a campaign poster. Same face, three moods.",
            "hints": [
              "Solar (Runners)",
              "Solar (strangers)",
              "Solar (HOAX)",
              "Syracuse",
              "Incheon harbor",
              "Hanlim High"
            ],
            "src": "assets/femc/title/keyart.webp",
            "focus": "50% 30%"
          }
        },
        {
          "id": "same-names",
          "text": "One heads-up before we start: a lot of names repeat. A Haechan in one world and a Haechan in another are different people living different lives. Only a few people are the same person in two worlds at once, and the story will tell you when.",
          "more": "Think of it like actors cast in three different shows. Kat uses the same faces across her stories, but the characters are new each time.\n\nThe game twists this on purpose: in the Persona world, Haechan turns out to be ONE person carrying two of her worlds (Runners and strangers), and Jungwon is one person carrying the other two (HOAX and strangers). More on that later.",
          "art": {
            "want": "A playful lineup: two Haechans (a Syracuse frat boy with headphones, an Incheon bodyguard in a black suit) and two Jungwons (a school-uniform council president, a young crime heir in a charcoal suit), with a little 'same name, different person' tag.",
            "hints": [
              "Haechan (Runners)",
              "Haechan (strangers)",
              "Jungwon (HOAX)",
              "Jungwon (strangers)"
            ],
            "src": "assets/femc/cg/epi-true-coda.webp",
            "focus": "50% 40%"
          }
        },
        {
          "id": "lost-her",
          "text": "And then, on one night, all three worlds lost her. She woke up somewhere else entirely, with no memory of who she was.",
          "art": {
            "want": "Night. Three windows in a row, each showing an empty bed in a different world (snowy dorm room, Korean house by the sea, a teenager's bedroom with a sleeping fluffy dog). Green moonlight leaking in.",
            "hints": [
              "Solar's empty bed",
              "Syracuse dorm",
              "Lee house",
              "Nana the dog"
            ],
            "src": "assets/femc/bg/epi-r-her-room-empty.webp",
            "focus": "50% 50%"
          }
        }
      ]
    },
    {
      "id": "runners",
      "title": "Runners",
      "kicker": "Runners · Syracuse, 2025",
      "world": "runners",
      "art": {
        "src": "assets/femc/cg/epi-r-twelfth.webp",
        "focus": "55% 40%"
      },
      "screens": [
        {
          "id": "runners-setup",
          "text": "Syracuse University. Solar Lee is a freshman from a rich Manhattan family who came here to finally be her own person. Instead, the gossip accounts are on her from day one, the sorority wanted her for her last name, and her big brother is the star quarterback who watches everything she does.",
          "more": "Solar joins Alpha Phi, lives with her sorority sisters Hanni and Hyein, and finds the one thing that's hers: the brand-new esports team. She's a Grandmaster Overwatch player, a Kiriko main (a support hero with a fox spirit), and she becomes the team's star.\n\nHer brother Jaehyun loves her the only way he knows how: by controlling everything. It got worse when she was sixteen. Her father's expectations hang over everything she does, and she can't stand men who decide things for her.\n\nRunners is still being written. Everything here is what's happened so far.",
          "art": {
            "want": "Solar Lee on the Syracuse quad in fall, sorority letters on her sweater, phone buzzing with gossip notifications. Her brother Jaehyun in a football jersey watching from a distance.",
            "hints": [
              "Solar (Runners)",
              "Jaehyun",
              "Syracuse quad",
              "Alpha Phi"
            ],
            "src": "assets/femc/cg/epi-tr-first-snow.webp",
            "focus": "53% 30%"
          }
        },
        {
          "id": "runners-people",
          "text": "Three people pull at her: the boy everyone warns her about, the boy everyone says is safe, and the girl behind the camera.",
          "more": "Haechan and Mark grew up as best friends. Something broke between them before Solar arrived: Haechan once lost a song and a scholarship to someone he trusted. He never says the name out loud. It isn't hard to guess.\n\nMark is always there with the right gesture at the right time, and every warning he gives about Haechan is half true.",
          "art": {
            "want": "Three character cards over a campus party background.",
            "hints": [
              "Haechan (Runners)",
              "Mark (Runners)",
              "Minji (Runners)"
            ],
            "src": "assets/femc/cg/epi-r-holiday.webp",
            "focus": "50% 35%"
          },
          "kind": "cards",
          "cards": [
            {
              "name": "Haechan",
              "line": "Sigma Chi's bad boy and a secret music producer. Hums on rooftops, calls her 'princess', and is in a secret, unnamed thing with her.",
              "art": {
                "want": "Haechan on a rooftop at night with headphones and a can of pink energy drink, jacket open, flat unreadable face.",
                "hints": [
                  "Haechan (Runners)",
                  "rooftop"
                ],
                "src": "assets/femc/profile/haechan.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Mark Lee",
              "line": "Haechan's old best friend. Warm, easy, the 'safe' choice, and the first person who found her on campus. Kind and calculating at the same time.",
              "art": {
                "want": "Mark under a tree on campus, friendly smile, a navy scarf with two little gold suns in his hand.",
                "hints": [
                  "Mark (Runners)",
                  "navy scarf"
                ],
                "src": "assets/femc/profile/searchers/mark.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Minji Kim",
              "line": "Her esports captain and closest friend, a film student who films Solar 'the way other people pray.' She loves Solar more than Solar loves her back.",
              "art": {
                "want": "Minji under a flickering lamppost at night, holding a film camera, looking at the viewer.",
                "hints": [
                  "Minji (Runners)",
                  "lamppost",
                  "film camera"
                ],
                "src": "assets/femc/profile/searchers/minji.webp",
                "focus": "50% 8%"
              }
            }
          ]
        },
        {
          "id": "runners-dark",
          "text": "It gets dark fast. Haechan uses drugs to quiet the noise in his head, and when her brother forces them apart, he relapses hard. And the night they first slept together, he recorded her singing after promising he wasn't, and put her voice in his song.",
          "more": "Plainly: Haechan smokes, drinks and uses pills and powder. After her brother Jaehyun holds a 'meeting' in the frat living room and bans both boys from her, Haechan pushes Solar away and goes back to using. A campus gossip account posts about his relapse as entertainment.\n\nThat account is run by Danielle, a sorority girl who is obsessed with Jaehyun. Danielle knows Solar didn't sleep at the sorority house one night and uses it to blackmail her into silence. Mark has been quietly trading information with Danielle. Hanni and Hyein overheard him asking her for 'an in' with Solar, and decided not to tell Solar yet.\n\nEven Minji crossed a line early on: a drunken kiss Solar didn't want. They worked through it, and later kissed for real, but Minji won't be anyone's coping mechanism.\n\nSolar still doesn't know about the recording of her voice. Haechan hasn't told her.",
          "art": {
            "want": "Haechan alone in a dim music studio at dawn, a whiskey glass beside the mixing board, a waveform labeled with her voice on the screen. Moody, lonely, not glamorous.",
            "hints": [
              "Haechan (Runners)",
              "studio",
              "mixing board"
            ],
            "src": "assets/femc/cg/epi-r-studio.webp",
            "focus": "30% 35%"
          }
        },
        {
          "id": "runners-now",
          "text": "Where it stands: Solar and Haechan are real, but secret and still unnamed. Then she goes out with Mark, takes his scarf, and takes his hand. Someone she didn't see was already taking pictures.",
          "more": "By the latest chapter it's early November. Haechan has started to let her in (his real name is Donghyuck, and she's allowed to use it), but he's still holding back secrets. He doesn't know about her evening with Mark. Regionals, the big esports tournament, is a month away.\n\nRunners is still being written, so this is where the story pauses for now. In the game, Solar vanished from this world just before Thanksgiving break.",
          "art": {
            "want": "Night street downtown, warm ramen-shop light. Mark fixing a navy scarf around Solar's neck. A blurred phone camera in the foreground, half hidden.",
            "hints": [
              "Solar (Runners)",
              "Mark (Runners)",
              "navy scarf",
              "ramen shop"
            ],
            "src": "assets/femc/cg/epi-r-mark-lobby.webp",
            "focus": "60% 45%"
          }
        }
      ]
    },
    {
      "id": "strangers",
      "title": "strangers",
      "kicker": "strangers · Incheon, 2012",
      "world": "strangers",
      "art": {
        "src": "assets/femc/cg/epi-s-persimmon.webp",
        "focus": "30% 40%"
      },
      "screens": [
        {
          "id": "strangers-setup",
          "text": "Incheon, Korea, winter 2012: two crime families, the Lees who run the port and the Yangs who make drugs, have been killing each other for years. To stop the war they make peace the old way. The Lee daughter will marry the Yang heir.",
          "more": "Solar Lee is twenty-one, the boss's daughter everyone assumes is kept in a glass box. She isn't. She speaks Mandarin, listens at doors, guts fish faster than most men on the pier, and has been secretly stitching up her father's men in the laundry room since she was sixteen. She can't swim and is terrified of the dark harbor.\n\nHer father Taejoon would 'set the whole city on fire' before he let anyone hurt her. He still agreed to the marriage. The wedding is set for April 13, when the cherry trees bloom.\n\nThe Lees smuggle everything through the port; the Yangs cook meth and need the port to move it. strangers is still being written.",
          "art": {
            "want": "Incheon port at night: cranes, sodium lights, black water, a seafood restaurant built over the seawall glowing gold. Solar Lee in a navy silk dress and pearls at a long banquet table, smiling the perfect smile.",
            "hints": [
              "Solar (strangers)",
              "Incheon port",
              "Haesong restaurant"
            ],
            "src": "assets/femc/cg/epi-s-dinner.webp",
            "focus": "10% 35%"
          }
        },
        {
          "id": "strangers-boys",
          "text": "The groom is Yang Jungwon: quiet, polite, impossible to read; her bodyguard until the wedding is Haechan, her father's most reckless man, the one the whole city says burned Jungwon's older brother alive. The two boys hate each other, and Solar ends up sleeping with both.",
          "more": "Haechan (born Lee Donghyuck) was a debt kid who ran drugs for the Yangs from age thirteen. Seven years ago, Jungwon's brother Seojun died in a warehouse fire, and everyone believes Donghyuck did it. He crossed over to the Lees and Solar's father took him in. He calls her 'agasshi' (miss). Their thing is hateful and hot in equal measure: on the first night of the book she slaps him, then hits him in the stitches she put in herself.\n\nJungwon became the heir because his brother died. He speaks to her formally, even when furious. The angrier he gets, the more polite he becomes. He's a frighteningly good shot.\n\nThe love triangle is fully on: a secret affair with the bodyguard, and an engagement that slowly becomes real.",
          "art": {
            "want": "A tense three-way standoff in an alley behind the restaurant: Haechan smoking in a black suit, Jungwon in a charcoal suit with a too-big steel watch, Solar between them in navy silk, rubbing a bruised wrist.",
            "hints": [
              "Haechan (strangers)",
              "Jungwon (strangers)",
              "Solar (strangers)",
              "alley"
            ],
            "src": "assets/femc/cg/epi-s-step.webp",
            "focus": "45% 40%"
          }
        },
        {
          "id": "strangers-dark",
          "text": "Then someone starts killing people to break the truce. Poisoned drugs kill people across the city. Men are cut up in alleys, a family friend turns up dead on the mudflats, and at Solar's own engagement party, four men try to kill Haechan in the parking garage.",
          "more": "Plainly: this is a dark book. Batches of meth cut with poison kill people in Incheon. Dal, the man who first brought Haechan home, is murdered and left on the mudflats with a card on his chest. Yunjin's father, a customs chief, is beaten nearly to death and dies. Her father's oldest friend, 'Uncle' Gwang, burns down the Yangs' drug lab with a teenage boy asleep inside. Haechan is knifed, chained and stitched back together by Solar again and again. Solar owns a stolen revolver she can barely aim.\n\nAt the engagement party, Jungwon steps in front of his own father's gun to stop him shooting Haechan.\n\nAnd a crooked customs director starts tapping both families' phones, raiding their money and kidnapping people to trade.",
          "art": {
            "want": "The engagement party: Solar in a floor-length red silk dress with a crown of braids, barefoot in an underground parking garage, holding a revolver, Haechan bleeding against a pillar. Harsh fluorescent light.",
            "hints": [
              "Solar (strangers)",
              "red dress",
              "Haechan (strangers)",
              "parking garage"
            ],
            "src": "assets/femc/cg/epi-s-held.webp",
            "focus": "52% 40%"
          }
        },
        {
          "id": "strangers-now",
          "text": "The biggest twist so far: Haechan never killed Seojun. He dragged him, burned, onto a boat at high tide. Seojun is alive, hiding in the city with half his face burned, moving through it like a ghost.",
          "more": "Haechan has now seen Seojun's face. Jungwon has cried over it. Seojun asked Haechan for one thing: when it all goes wrong, save his little brother and the Lee girl, not him.\n\nWhere it stands: early February 2013, about two months before the wedding, on the morning of a big, dangerous night at the docks. Jungwon has just taught Solar to shoot. She finally hit the target.\n\nstrangers is still being written. In the game, Solar vanished from this world in deep winter, in the middle of all this, and her father covered for her.",
          "art": {
            "want": "Pre-dawn at a fish-market kimbap stand: an old woman under one bare bulb, a man in a cap with his back turned on the dock, Haechan facing him in the cold. Gray, foggy, quiet.",
            "hints": [
              "Haechan (strangers)",
              "Seojun",
              "Yeonan fish market",
              "kimbap stand"
            ],
            "src": "assets/femc/bg/epi-s-fish-market-night.webp",
            "focus": "50% 50%"
          }
        }
      ]
    },
    {
      "id": "hoax",
      "title": "HOAX",
      "kicker": "HOAX · Hanlim High",
      "world": "hoax",
      "art": {
        "src": "assets/femc/cg/epi-h-eve-council.webp",
        "focus": "27% 30%"
      },
      "screens": [
        {
          "id": "hoax-setup",
          "text": "Hanlim High. Solar Kim's parents push her to run for student council president against Yang Jungwon, the boy nobody runs against. On the first morning of school, her big fluffy dog Nana tackles his tiny dog, and he yells at her in the street.",
          "more": "HOAX is told half in prose, half in group chats and Instagram posts. Solar's friend group chat is called the PARK JIHOON HATE CLUB, after her best friend since preschool, Park Jihoon: vain, mean as a form of love, 'the light of your disgusting life.' Her other best friend, Cherry, insists she's number one.\n\nJungwon is the popular, perfect president, with a council of friends (Sunoo, Heeseung, Jake, Jay, Sunghoon, Niki) who've run the school forever.\n\nHOAX is still being written.",
          "art": {
            "want": "Morning neighborhood street, school uniforms. Solar Kim holding a huge fluffy dog on a leash, a messy-haired boy in uniform scooping up a tiny dog and glaring. Comedy, bright.",
            "hints": [
              "Solar (HOAX)",
              "Jungwon (HOAX)",
              "Nana",
              "Maeumi"
            ],
            "src": "assets/femc/cg/epi-h-dog-date.webp",
            "focus": "55% 30%"
          }
        },
        {
          "id": "hoax-election",
          "text": "The campaign gets messy: her friends plant notes and secretly record Jungwon on the phone with his parents to 'protect' her. At the dance she kisses Jihoon, and then Jungwon wins, picks her as his vice president, and she kisses him.",
          "more": "Cherry and Jihoon decide Jungwon is using her. They leave cruel notes in her locker, and Cherry records Jungwon telling his strict parents that Solar 'isn't going to beat me.' He was lying to get his parents off his back. Solar hears the recording at homecoming, falls apart, and kisses Jihoon on the curb outside.\n\nJihoon has loved her for years. Everyone knew but her.\n\nOn results day Jungwon wins, fires his old VP and picks Solar. She kisses him. Later the truth about the notes comes out, and at the winter bake sale Jungwon asks her to be his girlfriend. She calls him 'Won.'",
          "art": {
            "want": "A school gym after hours, fairy lights and plastic chairs, a results board reading YANG JUNGWON. Solar on stage between a stunned Jungwon and a furious Jihoon with dyed hair and chains.",
            "hints": [
              "Solar (HOAX)",
              "Jungwon (HOAX)",
              "Jihoon (HOAX)",
              "Hanlim gym"
            ],
            "src": "assets/femc/cg/epi-h-hearing.webp",
            "focus": "45% 30%"
          }
        },
        {
          "id": "hoax-dark",
          "text": "Under the jokes, HOAX has teeth. Jihoon spirals back into hard drugs. He puts a hole in the wall beside her head, slips a pill into her mouth, and overdoses on his bedroom floor while she holds him together, because calling for help would get them all in trouble.",
          "more": "Plainly: Jihoon's parents died about five years ago, and he never got over it. Something happened to Solar's whole friend group in sophomore year, involving drugs and someone overdosing, and the school still whispers about it. Jihoon relapses on cocaine. He traps her against a wall in a rage, spits a molly into her mouth mid-sentence, overdoses, and later spikes cookies at the council's bake sale. Solar nearly does coke with him before Jungwon pulls her out.\n\nJungwon has his own darkness: parents who only care about his grades and his image, who scream at him and throw glass at the wall when he comes home late.",
          "art": {
            "want": "Jihoon's messy bedroom, night: a hole punched in the wall, dim lamp, Solar on the edge of the bed looking scared and tired. Not graphic, just heavy.",
            "hints": [
              "Jihoon (HOAX)",
              "Solar (HOAX)",
              "Jihoon's room"
            ],
            "src": "assets/femc/cg/epi-h-xmas-rug.webp",
            "focus": "62% 50%"
          }
        },
        {
          "id": "hoax-now",
          "text": "Where it stands: exam week, right before winter break. Solar is secretly back with her old friends, and a cheerleader named Danielle (yes, another Danielle) has a video of Solar from sophomore year. She walks out of the council room with one line: 'Can't hide in the closet forever.'",
          "more": "Jungwon has chosen not to ask about her past. Solar deleted the video from Danielle's phone, but nobody knows what's on it, or whether there are copies.\n\nHOAX is still being written; this is the latest chapter. In the game, this is the exact moment Solar vanished from Hanlim.",
          "art": {
            "want": "The student council room: Jungwon buried in a textbook, a smirking cheer captain holding out her phone, Solar snatching it. Afternoon light, tense.",
            "hints": [
              "Solar (HOAX)",
              "Jungwon (HOAX)",
              "Danielle (HOAX)",
              "council room"
            ],
            "src": "assets/femc/bg/epi-h-council-room.webp",
            "focus": "50% 50%"
          }
        }
      ]
    },
    {
      "id": "solstice",
      "title": "Persona 3: Solstice",
      "kicker": "Solstice · Iwatodai, 2009",
      "world": "solstice",
      "art": {
        "src": "assets/femc/bg/tartarus-fromadistance.webp",
        "focus": "50% 40%"
      },
      "screens": [
        {
          "id": "wakes",
          "text": "She wakes up on the floor of a giant tower, in green light, with a gun-shaped device beside her hand. Monsters come. Her body knows exactly what to do.",
          "more": "Persona 3 in one breath: every night at midnight there's a secret extra hour, the Dark Hour. The world turns green, clocks stop, and normal people turn into coffins without ever knowing. The school becomes Tartarus, a huge tower full of Shadows, monsters made of the dark parts of people.\n\nA few people stay awake. They fight by pressing an Evoker (a gun-shaped device, it doesn't shoot) to their head and summoning a Persona: a spirit version of their inner self.\n\nSolar summons a woman in pink and gold, veiled, with a sun over her eyes. Her name is Haenim, 'Lady Sun'.",
          "art": {
            "want": "Solar in a Gekkoukan uniform on the checkerboard floor of Tartarus, green Dark Hour light, an Evoker by her hand, shadowy monsters crawling in from the dark.",
            "hints": [
              "Solar (Persona)",
              "Tartarus",
              "Evoker",
              "Shadows"
            ],
            "src": "assets/femc/cg/prologue-waking-in-tartarus.webp",
            "focus": "24% 70%"
          }
        },
        {
          "id": "sees",
          "text": "The students who fight the Shadows, S.E.E.S., take her in. Akihiko, a boxer, finds her alone in the tower on the first night. She remembers only her first name.",
          "more": "The creepy part: the world made room for her before she came. A bedroom upstairs is already made up, and nobody made it. Mitsuru ordered four Evokers and there are five. The school already has her enrolled, with the surname box left empty. When she's asked her name, two surnames try to come up at once, and she keeps both back.\n\nShe becomes field leader, joins class 2-F with Yukari and Junpei, and for a while it really is just Persona 3: school, friends, the dorm, the tower, a big monster every full moon. That's the whole year: April 2009 to March 2010.",
          "art": {
            "want": "The Iwatodai dorm lounge at 2 a.m.: S.E.E.S. staring at a new girl on the couch. Akihiko, Mitsuru, Yukari, Junpei. Five Evokers on the table, one more than expected.",
            "hints": [
              "S.E.E.S.",
              "Akihiko",
              "Mitsuru",
              "Yukari",
              "Junpei",
              "Iwatodai dorm"
            ],
            "src": "assets/femc/cg/prologue-first-night-dorm.webp",
            "focus": "55% 45%"
          }
        },
        {
          "id": "blank-page",
          "text": "Two mysteries from the first week: in the Velvet Room, a strange red elevator, the attendant Elizabeth keeps a book with a page for everyone who arrives, and Solar's page is blank. And on a station bench sits a shy girl named Wren, who keeps missing the last train.",
          "more": "No ink will stay on Solar's page. Elizabeth has never seen anything like it.\n\nWren is the first kind face Solar meets. She wears a porter's coat far too big for her, hides her hair under her cap, and refuses every camera with a joke. She hums Solar's own wordless song back to her. Solar visits her all year.\n\nFar off, every night, there's a train horn where no train should be running.",
          "art": {
            "want": "Split image: Elizabeth in black and red holding open a huge book on a blank page; and a small frightened girl in a too-big navy porter's coat and cap on the last bench at Iwatodai Station at dusk.",
            "hints": [
              "Elizabeth",
              "Velvet Room",
              "Wren",
              "Iwatodai Station"
            ],
            "src": "assets/femc/cg/prologue-elizabeth-blank-page.webp",
            "focus": "58% 45%"
          }
        },
        {
          "id": "strange",
          "text": "Small impossible things start happening that only Solar notices: her feet stop at the water's edge like a girl who can't swim, her fingers type a gamer tag she doesn't know. Every time a memory comes back, one of three little charms on her Persona rings.",
          "more": "Each charm belongs to one of her lives: the bell is Runners, the jade ring is strangers, the star pin is HOAX. When one rings, people back home who miss her badly enough can hear it.\n\nThen the train appears: a black-and-green steam train with lantern windows, running where there are no rails. It picks up a lonely woman nobody was holding on to, and the next day her page in Elizabeth's book is gone. People who drift in here and have no one to anchor them get 'kept.' For the first time, Solar is afraid of herself.",
          "art": {
            "want": "Close-up of Haenim's sash with three small charms: a gold bell, a jade ring on a red cord and a star pin, one of them glowing. Behind it, faint ghost images: a harbor, an energy drink can, a campaign poster.",
            "hints": [
              "Haenim",
              "gold bell",
              "jade ring",
              "star pin"
            ],
            "src": "assets/femc/title/cover.webp",
            "focus": "62% 30%"
          }
        },
        {
          "id": "searchers",
          "text": "Then her phone starts getting texts from people she doesn't remember. Then they start showing up. Her friends from all three lives cross into this world at midnight looking for their Solar, and find a girl who doesn't know them.",
          "more": "The order is always the same: first old texts arrive from her real number in that world, then a memory rings a charm, then someone steps through at midnight.\n\nHanni and Hyein come first, and Solar is polite to them like strangers. It's the worst thing that happens all year. Their watches stopped the minute they crossed. 'You've been gone four hours.' 'I've been here five months.'\n\nThen: Jihoon with a tub of ice cream that won't melt. Minji filming the empty dark until Solar is in it. Yunjin at the harbor at low tide: 'Sol. It's me. It's Jin.' Jungwon in the student council room: 'It's you.' Her brother Jaehyun knocking on the dorm door in the rain. Cherry, Mark, the HOAX crew and council, and more.",
          "art": {
            "want": "Paulownia Mall at midnight in green light, coffins standing among shoppers, two girls frozen mid-step with shopping bags dropped: Hanni and Hyein, staring at Solar. 'SOL?!'",
            "hints": [
              "Hanni",
              "Hyein",
              "Solar (Persona)",
              "Paulownia Mall"
            ],
            "src": "assets/femc/cg/searchers-hanni-hyein-find-solar.webp",
            "focus": "50% 35%"
          }
        },
        {
          "id": "two-boys",
          "text": "Then two charms ring at once, for the first time, and a boy appears on the bridge: Haechan. He doesn't ask her to remember. He just walks her home, half a step behind, on the traffic side.",
          "more": "This Haechan is one person carrying two of her worlds: the Syracuse frat boy who calls her 'princess', AND the Incheon bodyguard who calls her 'agasshi'. He remembers both lives. ('Don't ask me which one of me is translating.') He is the love of her life across universes.\n\nJungwon is the same: one person holding her HOAX boyfriend and her strangers fiancé at once. The angrier he gets, the more polite he becomes, in both lives. Only Solar calls him 'Won.'\n\nThat first night, Haechan waits for her in the laundry room at 3 a.m. and hums her song, every note right, and keeps going four bars past where it always stops. 'Still not finished. I'm working on it.'",
          "art": {
            "want": "Moonlight Bridge at midnight, green sky. Haechan in a black jacket and loose tie with moles on his cheek, flat calm face, standing on the walkway looking at Solar.",
            "hints": [
              "Haechan (Persona)",
              "Moonlight Bridge",
              "Solar (Persona)"
            ],
            "src": "assets/femc/cg/searchers-haechan-finds-solar.webp",
            "focus": "50% 35%"
          }
        },
        {
          "id": "awakenings",
          "text": "Tartarus starts building floors out of her old lives to swallow the people who came for her. One by one they fight back and wake Personas of their own: Jihoon, Minji, Jungwon, and finally Haechan, who runs the whole tower alone to catch her.",
          "more": "Jihoon's floor is his school gym, replaying the election on a loop. A ballot-box Shadow offers him the win if it can eat his memories of Solar. He refuses. Persona: Dokkaebi, a laughing goblin.\n\nMinji's is a Shadow made of camera flashes stealing Solar's face. Minji steps in front of her and asks if she can film it. Persona: Theia, titaness of light.\n\nJungwon's floor demands he be one boy, not two. He refuses to choose, for himself or for her. Persona: Hyeonmu, the Black Tortoise, two creatures in one body.\n\nHaechan's floor is his Runners rooftop over his strangers sea. A Shadow of Solar herself drags her off the ledge over water she can't swim in, and he catches her wrist with no Evoker at all. Persona: Dalnim, the moon. In the folktale, the sun and moon are siblings: his Persona is hers forever.",
          "art": {
            "want": "Four Personas rising together: a laughing goblin with a club, a titaness of light with a camera-lens glow, a black tortoise wrapped by a snake, and a pale moon spirit. Their summoners below them.",
            "hints": [
              "Jihoon",
              "Dokkaebi",
              "Minji",
              "Theia",
              "Jungwon",
              "Hyeonmu",
              "Haechan",
              "Dalnim"
            ],
            "src": "assets/femc/cg/searchers-haechan-awakening.webp",
            "focus": "39% 35%"
          }
        },
        {
          "id": "akihiko",
          "text": "Every world asks her to come home. Her Runners girls, her strangers best friend, her HOAX best friend. Then Akihiko knocks on her door, the night before the longest night of the year, and doesn't ask anything. 'I'm not going to be one more person deciding for you.'",
          "more": "Akihiko is the first man in any of her lives who refuses to decide things for her. He's her love in this world. The game is honest that this is torn: she can truly love Akihiko and still feel an unexplainable pull toward Haechan. Nobody is a villain. (Haechan calls Akihiko 'Protein.')\n\nThe 'calls home' are some of the hardest scenes: Hanni and Hyein on the roof with three cans of an energy drink nobody can buy in 2009. Yunjin at the harbor telling her about her father. Jihoon at a crane game for an hour and forty minutes, who finally tells her that back home, Jungwon is her boyfriend.",
          "art": {
            "want": "Night, the dorm hallway, a single door half open. Akihiko in a red scarf leaning in the doorway, gentle, not pushing. Christmas lights faint behind him.",
            "hints": [
              "Akihiko",
              "red scarf",
              "Iwatodai dorm"
            ],
            "src": "assets/femc/cg/romance-akihiko-christmas.webp",
            "focus": "50% 35%"
          }
        },
        {
          "id": "solstice-night",
          "text": "December 21, the longest night. Wren stands under the station clock and asks Solar one question: 'When it comes, will you get on with me?' Her answer decides everything.",
          "more": "She can say she's going home to Syracuse, to Incheon, or (the secret road) to Hanlim. She can say she's staying here. She can take the ticket. Or she can do something that isn't one of the answers: reach for Wren's hand.\n\nBy the time all her searchers come running up the station stairs in coats over pajamas, it's already been said.",
          "art": {
            "want": "Iwatodai Station platform under a clock with no hands, green Dark Hour, snow. Wren in her porter's coat holding out a ticket. Solar facing her. Far off, train lights.",
            "hints": [
              "Wren",
              "Solar (Persona)",
              "Iwatodai Station",
              "the Last Train"
            ],
            "src": "assets/femc/cg/story-wren-clock.webp",
            "focus": "62% 35%"
          }
        },
        {
          "id": "wren",
          "text": "The final night, on the last train, the cap falls off. Wren has Solar's face. She's Solar's Shadow: the scared part of her that couldn't bear to choose, so it took her out of all three lives at once.",
          "more": "Every clue was her: the made-up room, the blank page with Wren's page printed on its back in mirror writing, only one shadow under the streetlight, one set of footprints on the beach. Minji's footage proved it: in every clip, Solar was alone on the bench, talking.\n\n'I'm you. I'm the part of you that couldn't do it. I'm so sorry. I was so scared.'\n\nIn Persona, your Shadow is the part of yourself you won't face. On most routes Solar raises the Evoker and Wren lets her go: 'Go and be what they need. You'll be wonderful at it.' On the true route she kneels and takes Wren's hand instead. 'You're not the part of me I have to beat. You're the part of me I have to bring.'",
          "art": {
            "want": "Climax: the Last Train in the station at midnight, lanterns blazing, a dark mirror-Haenim in midnight navy with a broken clock face. In front of it, Wren's cap falling and long black hair coming down, revealing Solar's own face.",
            "hints": [
              "Wren",
              "the Last Train",
              "Haenim",
              "Solar (Persona)"
            ],
            "src": "assets/femc/cg/story-facing-wrens-shadow.webp",
            "focus": "40% 35%"
          }
        }
      ]
    },
    {
      "id": "endings",
      "title": "The endings",
      "kicker": "Solstice · every ending",
      "world": "solstice",
      "art": {
        "src": "assets/femc/cg/epi-stay-held.webp",
        "focus": "52% 35%"
      },
      "screens": [
        {
          "id": "ending-cards",
          "text": "There's no single 'real' ending. Every ending leaves somebody without her. Here are all six.",
          "more": "What decides it isn't one choice. It's whose memories she chases, who she grows closest to, and what she says when it counts, all year long. Christmas Eve then decides who she ends up with on that route.\n\nThere's also a New Game+ climb above the tower: floors shaped like Syracuse in the snow, the Incheon harbor before light and her school at night, up to a tiger from Haenim's own folktale.",
          "art": {
            "want": "Six cards fanned out like tarot, each with a door: a pink door with snow, an old wooden door smelling of the sea, a front door with a dog barking, no door at all (a rooftop at dawn), three doors at once, and a train.",
            "hints": [
              "Solstice endings",
              "doors"
            ],
            "src": "assets/femc/title/menu-backdrop-darkhour.webp",
            "focus": "50% 50%"
          },
          "kind": "cards",
          "cards": [
            {
              "name": "Runners: where it begins",
              "line": "She goes home to Syracuse, snow on the sill, forty texts in the girls' chat. She can be exactly who they need now. She does.",
              "art": {
                "want": "Solar waking in her Syracuse room, snow on the window, phone lit with texts, Haechan or the girls at the door.",
                "hints": [
                  "Solar (Runners)",
                  "Syracuse dorm room",
                  "snow"
                ],
                "src": "assets/femc/cg/ending-runners-home.webp",
                "focus": "50% 35%"
              }
            },
            {
              "name": "strangers: low tide",
              "line": "She wakes in the Lee house at low tide, the jade ring on her hand. The wedding countdown is shorter. She goes to meet her father on the stairs.",
              "art": {
                "want": "The Lee house at dawn at low tide, Solar on the stairs, Haechan on the annex step or Jungwon at the gate.",
                "hints": [
                  "Solar (strangers)",
                  "Lee house",
                  "low tide"
                ],
                "src": "assets/femc/cg/ending-strangers-home.webp",
                "focus": "62% 40%"
              }
            },
            {
              "name": "HOAX: the unfated life",
              "line": "The secret ending. The one door that doesn't pull at her, so she chooses it herself. A life nobody arranged, and a can of Haechan's energy drink at the back of her closet.",
              "art": {
                "want": "Hanlim gym after hours, half-decorated, Cherry running to hug Solar. A pink-and-black can in Solar's coat pocket.",
                "hints": [
                  "Solar (HOAX)",
                  "Cherry",
                  "Hanlim gym",
                  "energy drink can"
                ],
                "src": "assets/femc/cg/ending-hoax-home.webp",
                "focus": "50% 35%"
              }
            },
            {
              "name": "Stay: here",
              "line": "No doors. Everyone goes home without her, and she stays in Iwatodai with S.E.E.S. Only after she says it does Akihiko say, 'Stay.'",
              "art": {
                "want": "Dawn on the dorm roof, S.E.E.S. eating a bad breakfast, Akihiko with a bandage on his eyebrow, Koromaru's chin on Solar's knee.",
                "hints": [
                  "S.E.E.S.",
                  "Akihiko",
                  "Koromaru",
                  "dorm roof"
                ],
                "src": "assets/femc/cg/ending-stay.webp",
                "focus": "20% 45%"
              }
            },
            {
              "name": "True: I am thou",
              "line": "The hardest one. She opens all three doors at once and wakes in all three lives. S.E.E.S. forgets her. Akihiko keeps slowing down at a station bench and doesn't know why.",
              "art": {
                "want": "Three doors open side by side; then Akihiko alone on a morning run, pausing at the last bench of Iwatodai Station, a scrap of pink ribbon in his glove.",
                "hints": [
                  "Akihiko",
                  "Iwatodai Station",
                  "pink ribbon",
                  "three doors"
                ],
                "src": "assets/femc/cg/ending-true.webp",
                "focus": "42% 30%"
              }
            },
            {
              "name": "Bad: the last stop",
              "line": "She takes the ticket. She's so tired. The train leaves over the bay with her in the window, and the hour never ends.",
              "art": {
                "want": "Solar asleep in a lantern-lit train window beside Wren, the train crossing a black bay with no rails.",
                "hints": [
                  "Wren",
                  "the Last Train",
                  "Solar (Persona)"
                ],
                "src": "assets/femc/cg/ending-last-stop.webp",
                "focus": "40% 35%"
              }
            }
          ]
        },
        {
          "id": "epilogues",
          "text": "Then each ending keeps going. A few weeks of normal life in the world she chose, until the green hour starts bleeding through, and only she can see it at first.",
          "more": "Runners: she makes it home just before Regionals. Snow falls up. Every clock reads twelve. On New Year's Eve, on her family's roof terrace in Manhattan, everyone she loves holds on to her.\n\nstrangers: the tide tables are off by an hour, a gun misfires the second the Dark Hour flickers, and her father finally asks one question on the stairs: 'Are you staying.'\n\nHOAX: a vending machine only gives out Haechan's pink energy drink, a séance spells 'welcome home, Iwatodai', and she flickers in front of the whole school.\n\nStay: the signals come the other way, from her three old worlds.\n\nIn every one, four times, she's pulled into a half-Tartarus in the middle of her real life and has to fight.",
          "art": {
            "want": "Split into four panels: snow falling upward on the Syracuse quad, a gray tide frozen mid-flow on the Incheon mudflats, every clock in a school gym at 12:00, a dorm room light switching on by itself.",
            "hints": [
              "Syracuse quad",
              "Incheon mudflats",
              "Hanlim gym",
              "Iwatodai dorm"
            ],
            "src": "assets/femc/cg/epi-s-tide.webp",
            "focus": "35% 50%"
          }
        },
        {
          "id": "shes-gone",
          "text": "And in every epilogue, it ends the same way. Something pulls her out, the people who love her hold on with everything they have, and she disappears anyway.",
          "more": "In Syracuse, Haechan holds her as she goes: 'I'll find you. Whoever I am. Wherever I am. Whatever you are there. I'll find you, Solar Lee. Every world.' In Incheon, Haechan and Jungwon each hold one of her hands in the mud of the garden, and the tide stops. In Hanlim, seven people kneel at the free-throw line holding on to Jungwon, who's holding on to nothing. In Iwatodai, Akihiko stands on the roof with his arms closed around air.\n\nHolding on doesn't save her. It becomes the thread back. Then a title card: Persona 3: Equinox.",
          "art": {
            "want": "A Manhattan roof terrace at one minute past midnight on New Year's Day: fireworks, a crowd of friends with their arms wrapped around an empty space in the middle. A camera still recording on the ground.",
            "hints": [
              "Haechan (Runners)",
              "Hanni",
              "Hyein",
              "Minji",
              "Jaehyun",
              "roof terrace"
            ],
            "src": "assets/femc/cg/epi-r-hold.webp",
            "focus": "45% 55%"
          }
        }
      ]
    },
    {
      "id": "whos-who",
      "title": "Who's who",
      "kicker": "Cheat sheet",
      "world": "solstice",
      "art": {
        "src": "assets/femc/cg/story-graduation.webp",
        "focus": "48% 30%"
      },
      "screens": [
        {
          "id": "cast-sees",
          "text": "S.E.E.S., the Persona 3 team. Her family in this world.",
          "art": {
            "want": "Group shot of S.E.E.S. on the dorm roof.",
            "hints": [
              "S.E.E.S."
            ],
            "src": "assets/femc/cg/credits-sees.webp",
            "focus": "50% 35%"
          },
          "kind": "cards",
          "cards": [
            {
              "name": "Akihiko",
              "line": "Boxer, runs at 5 a.m., found her first. Her love in this world, and the man who never decides for her.",
              "art": {
                "want": "Akihiko in a red scarf and gloves, mid-jog.",
                "hints": [
                  "Akihiko"
                ],
                "src": "assets/femc/profile/sees/akihiko.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Mitsuru",
              "line": "The cool, elegant leader. Quietly finds every searcher a bed.",
              "art": {
                "want": "Mitsuru in a fur-trimmed coat, calm and commanding.",
                "hints": [
                  "Mitsuru"
                ],
                "src": "assets/femc/profile/sees/mitsuru.webp",
                "focus": "50% 20%"
              }
            },
            {
              "name": "Yukari",
              "line": "Her classmate. Practical, a little embarrassed about being kind.",
              "art": {
                "want": "Yukari in pink with a bow.",
                "hints": [
                  "Yukari"
                ],
                "src": "assets/femc/profile/sees/yukari.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Junpei",
              "line": "Her other classmate. Loud, warm, terrible at breakfast.",
              "art": {
                "want": "Junpei in his baseball cap, grinning.",
                "hints": [
                  "Junpei"
                ],
                "src": "assets/femc/profile/sees/junpei.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Fuuka",
              "line": "The navigator. First to sense people from other worlds, 'like radios tuned to far stations.'",
              "art": {
                "want": "Fuuka with headphones, gentle.",
                "hints": [
                  "Fuuka"
                ],
                "src": "assets/femc/profile/sees/fuuka.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Aigis",
              "line": "The android. Believes the world made a space shaped like Solar.",
              "art": {
                "want": "Aigis, blonde android, serene.",
                "hints": [
                  "Aigis"
                ],
                "src": "assets/femc/profile/sees/aigis.webp",
                "focus": "50% 15%"
              }
            },
            {
              "name": "Ken",
              "line": "Ten years old, very formal, carrying a grief he doesn't talk about.",
              "art": {
                "want": "Ken with his spear, serious kid.",
                "hints": [
                  "Ken"
                ],
                "src": "assets/femc/profile/links/ken/stand.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Koromaru",
              "line": "The shrine dog who decided he lives with her.",
              "art": {
                "want": "Koromaru the white Shiba, tongue out.",
                "hints": [
                  "Koromaru"
                ],
                "src": "assets/femc/profile/sees/koromaru.webp",
                "focus": "50% 30%"
              }
            },
            {
              "name": "Shinjiro",
              "line": "Akihiko's oldest friend. Cooks at 1 a.m. Was shot in October and slept for months.",
              "art": {
                "want": "Shinjiro in his long coat and beanie, half smile.",
                "hints": [
                  "Shinjiro"
                ],
                "src": "assets/femc/portraits/shinjiro/neutral.webp",
                "focus": "50% 30%"
              }
            },
            {
              "name": "Elizabeth",
              "line": "The Velvet Room attendant. Delighted, formal, a little strange.",
              "art": {
                "want": "Elizabeth in black and red with her big book.",
                "hints": [
                  "Elizabeth",
                  "Velvet Room"
                ],
                "src": "assets/femc/profile/elizabeth.webp",
                "focus": "50% 8%"
              }
            }
          ]
        },
        {
          "id": "cast-runners",
          "text": "From Runners (Syracuse). Remember: these are the Runners versions.",
          "art": {
            "want": "Group shot of the Runners searchers in winter coats on a Syracuse street.",
            "hints": [
              "Runners cast"
            ],
            "src": "assets/femc/cg/story-first-snow-roof.webp",
            "focus": "50% 35%"
          },
          "kind": "cards",
          "cards": [
            {
              "name": "Haechan",
              "line": "Her love across universes. Runners AND strangers at once. Producer, rooftop boy, 'princess.'",
              "art": {
                "want": "Haechan with headphones and a pink energy drink.",
                "hints": [
                  "Haechan"
                ],
                "src": "assets/femc/cg/credits-haechan.webp",
                "focus": "66% 25%"
              }
            },
            {
              "name": "Minji",
              "line": "Film student, team captain, her loudest quiet supporter. Never asks her to remember, only if she can keep filming.",
              "art": {
                "want": "Minji with her camera under a lamppost.",
                "hints": [
                  "Minji"
                ],
                "src": "assets/femc/cg/searchers-minji-awakening.webp",
                "focus": "62% 30%"
              }
            },
            {
              "name": "Hanni",
              "line": "Sorority sister. The grounding one. Stands in front of danger with no Persona at all.",
              "art": {
                "want": "Hanni, calm, holding an iced coffee.",
                "hints": [
                  "Hanni"
                ],
                "src": "assets/femc/profile/searchers/hanni.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Hyein",
              "line": "Sorority sister. Loud fashion student. Cannot keep a secret about Haechan.",
              "art": {
                "want": "Hyein mid-sentence, fabulous outfit.",
                "hints": [
                  "Hyein"
                ],
                "src": "assets/femc/profile/searchers/hyein.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Jaehyun",
              "line": "Her big brother, star quarterback. Always walks on the road side of the pavement. 'I remember enough for both of us.'",
              "art": {
                "want": "Jaehyun in a long coat in the rain.",
                "hints": [
                  "Jaehyun"
                ],
                "src": "assets/femc/profile/searchers/jaehyun.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Mark",
              "line": "Haechan's ex-best friend. Calls her 'Sol', and it hurts her before she knows why.",
              "art": {
                "want": "Mark at a piano, half smile.",
                "hints": [
                  "Mark"
                ],
                "src": "assets/femc/cg/link-mark-r10.webp",
                "focus": "62% 35%"
              }
            }
          ]
        },
        {
          "id": "cast-two-worlds",
          "text": "From strangers (Incheon) and HOAX (Hanlim High).",
          "art": {
            "want": "Group shot: Yunjin in a puffer jacket, Jungwon, Jihoon, Cherry, outside a cafe at night.",
            "hints": [
              "strangers cast",
              "HOAX cast"
            ],
            "src": "assets/femc/cg/story-twelve-gate.webp",
            "focus": "64% 20%"
          },
          "kind": "cards",
          "cards": [
            {
              "name": "Jungwon",
              "line": "HOAX boyfriend AND strangers fiancé, one person. Polite to the point of danger. Only she calls him 'Won.'",
              "art": {
                "want": "Jungwon in a neat coat, a stopped watch on his wrist.",
                "hints": [
                  "Jungwon"
                ],
                "src": "assets/femc/profile/searchers/jungwon.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Yunjin",
              "line": "strangers best friend. Calls Solar 'wifey.' Jumped into the sea after her with no Persona.",
              "art": {
                "want": "Yunjin in a puffer jacket by the harbor.",
                "hints": [
                  "Yunjin"
                ],
                "src": "assets/femc/profile/searchers/yunjin.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Jihoon",
              "line": "HOAX best friend since preschool. Cocky, vain, in love with her for years. Messy.",
              "art": {
                "want": "Jihoon with dyed hair and chains, smirking.",
                "hints": [
                  "Jihoon"
                ],
                "src": "assets/femc/profile/searchers/jihoon.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Cherry",
              "line": "HOAX best friend who insists she's number one.",
              "art": {
                "want": "Cherry with a big grin, arms out.",
                "hints": [
                  "Cherry"
                ],
                "src": "assets/femc/profile/searchers/cherry.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "Jay, Niki & Sunghoon",
              "line": "Jungwon's friends, also carrying two lives: HOAX council in one, the Yang crew in the other.",
              "art": {
                "want": "Three boys in a booth at Yeobo's Cafe.",
                "hints": [
                  "Jay",
                  "Niki",
                  "Sunghoon",
                  "Yeobo's Cafe"
                ],
                "src": "assets/femc/profile/links/jay/stand.webp",
                "focus": "50% 8%"
              }
            },
            {
              "name": "The crew & the council",
              "line": "Junkyu, Asahi, Jaehyuk, Hyunsuk (her friends) and Sunoo, Heeseung, Jake (his).",
              "art": {
                "want": "A noisy group chat come to life.",
                "hints": [
                  "Junkyu",
                  "Sunoo",
                  "Hyunsuk",
                  "Jaehyuk",
                  "Asahi",
                  "Heeseung",
                  "Jake"
                ],
                "src": "assets/femc/cg/link-junkyu-r10.webp",
                "focus": "50% 40%"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "equinox",
      "title": "Into Equinox",
      "kicker": "Persona 3: Equinox · 2010",
      "world": "equinox",
      "art": {
        "src": "assets/femc/equinox/art/loading-well.webp",
        "focus": "45% 40%"
      },
      "screens": [
        {
          "id": "eq-wake",
          "text": "Persona 3: Equinox opens the same way no matter how Solstice ended. Everyone wakes up in the Persona world, and everyone remembers each other. And Solar has been taken.",
          "more": "It doesn't matter which ending or epilogue you finished. If a Solstice save is imported, a few lines notice which world she chose. The story is the same either way.",
          "art": {
            "want": "Iwatodai at dawn, the dorm and the Kirijo guesthouse, people waking in their beds and sitting up at once, looking toward an empty room.",
            "hints": [
              "Iwatodai",
              "Iwatodai dorm",
              "S.E.E.S.",
              "searchers"
            ],
            "src": "assets/femc/cg/eqx-holders-wake.webp",
            "focus": "48% 35%"
          }
        },
        {
          "id": "eq-year",
          "text": "A new year: April 2010 to March 2011. Solar is back at Gekkoukan as a third-year, nineteen now, with graduation waiting at the end. And people keep arriving all year long.",
          "more": "Yukari, Junpei and Fuuka are third-years with her. Mitsuru and Akihiko have graduated. Shinjiro is awake from day one. Haechan, Minji, Hanni and other familiar faces are part of this year too, though not everyone is there at the start.\n\nSame rhythm as Solstice: school, friends, nights, a big fight every full moon, and a new place to climb.",
          "art": {
            "want": "Gekkoukan High's gate in spring with cherry blossoms, Solar in uniform a year older, a few familiar faces behind her.",
            "hints": [
              "Solar (Equinox)",
              "Gekkoukan High",
              "cherry blossoms"
            ],
            "src": "assets/femc/cg/eqx-lounge-full.webp",
            "focus": "50% 35%"
          }
        },
        {
          "id": "eq-hook",
          "text": "A solstice is the longest night; an equinox is when day and night are exactly equal. Last time, Solar didn't know who she was. This time, she knows exactly who she is, and something took her anyway.",
          "more": "Everyone held on. It wasn't enough. Now it's their turn to find her.\n\nDay equals night. Press start.",
          "art": {
            "want": "The Equinox title: a clock face where both hands point straight up, half day and half night, glowing blood red. Solar's silhouette in front of it, looking back over her shoulder.",
            "hints": [
              "Equinox title",
              "clock face",
              "Solar (Equinox)"
            ],
            "src": "assets/femc/equinox/art/cover-night.webp",
            "focus": "78% 30%"
          }
        }
      ]
    }
  ],
  "end": {
    "title": "Persona 3: Equinox",
    "text": "Day equals night. Her second year begins.",
    "art": {
      "src": "assets/femc/equinox/art/test-keyart.webp",
      "focus": "45% 30%"
    }
  }
};
