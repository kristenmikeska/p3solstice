/* Gift preferences and reactions (2026-11-02), writer 4: rio, saori, ann, kasumi, haru, kuromi, mymelody,
   kat (Kat & Ethan; speakers kat, ethan, cosmo, wanda). Format: data/gifts.js header.
   None of these are main links, so no specials. Every reaction is rank-, route- and month-free. */
(() => {
  const L = ((window.FEMC_GAME_GIFTS ||= {}).links ||= {});

  L.rio = {
    loved: ['sweatbands', 'gelpens', 'musclerub', 'pocketwatch'],
    liked: ['notebook', 'tennisball', 'grapesoda', 'basketball', 'handcream', 'pencil'],
    no: ['romancemanga', 'liptint', 'teddy'],
    say: {
      sweatbands: [
        { s: 'rio', f: 'surprised', t: 'Oh. Oh, these are loud.' },
        { n: 'She put the headband on right there, over her fringe, and looked at Solar with total seriousness.' },
        { s: 'rio', f: 'happy', t: 'I look ridiculous. I’m wearing them tomorrow. If anyone laughs I’ll serve at them.' }
      ],
      gelpens: [
        { s: 'rio', f: 'surprised', t: 'Twenty-four colours?' },
        { n: 'She had the box open and the pens out in a fan before Solar had finished saying they were for her, sorting them by some system only she could see.' },
        { s: 'rio', f: 'happy', t: 'Do you know how many things I could colour-code with this. Drills. Matches. The fridge.' },
        { s: 'rio', f: 'neutral', t: '...What’s Moody Lake for. Nothing’s Moody Lake. I’ll find something.' }
      ],
      musclerub: [
        { s: 'rio', f: 'neutral', t: 'This is the strong kind.' },
        { n: 'She uncapped it, sniffed it, and blinked hard, eyes watering, looking delighted about it.' },
        { s: 'rio', f: 'happy', t: 'Yes. Okay. My shoulder’s going to love you. That’s the right one, senpai. Everybody buys the weak one to be nice.' }
      ],
      pocketwatch: [
        { s: 'rio', f: 'surprised', t: 'It still runs?' },
        { n: 'She held it to her ear, then checked it against her phone, then checked it again.' },
        { s: 'rio', f: 'serious', t: 'It’s a minute slow.' },
        { s: 'rio', f: 'happy', t: 'That’s fine. I’ll set it a minute fast. Then it’s right. I’m keeping it in my bag. I’m never going to be late with this.' }
      ],
      tennisball: [
        { s: 'rio', f: 'neutral', t: 'This is a dog toy.' },
        { n: 'She bounced it once on the ground. It squeaked. She bounced it again.' },
        { s: 'rio', f: 'happy', t: '...I’m putting this in the cart. Somebody’s going to serve it in a drill and scream.' }
      ],
      liked: [
        [ { s: 'rio', f: 'surprised', t: 'For me? I didn’t do anything.' }, { s: 'rio', f: 'happy', t: 'Thanks, senpai. I’ll use {gift}. I actually will. I don’t keep things I don’t use.' } ],
        [ { s: 'rio', f: 'neutral', t: 'Huh. Good pick.' }, { n: 'She tucked it into her racket bag, between the grip tape and the spare strings, which was, from Rio, a place of honour.' } ]
      ],
      meh: [
        [ { s: 'rio', f: 'neutral', t: 'Oh. Thank you. That’s nice of you.' } ],
        [ { s: 'rio', f: 'neutral', t: 'Thanks. I’ll... find a place for it.' }, { n: 'She said it like a schedule she hadn’t written yet.' } ]
      ],
      no: [
        [ { s: 'rio', f: 'surprised', t: 'Oh. Um.' }, { s: 'rio', f: 'neutral', t: 'That’s not really... me. Sorry. That came out wrong. Thank you. Really.' } ],
        [ { s: 'rio', f: 'neutral', t: 'I don’t know what I’d do with {gift}.' }, { s: 'rio', f: 'sad', t: 'I’ll give it to someone who does. Is that okay? That’s okay. I’ll say it was from you.' } ]
      ]
    }
  };

  L.saori = {
    loved: ['fountainpen', 'poetry', 'notebook', 'succulent'],
    liked: ['darjeeling', 'mixcd', 'pencil', 'snowglobe', 'romancemanga', 'bathsalts'],
    no: ['sweatbands', 'tokencup', 'earcuff'],
    say: {
      fountainpen: [
        { s: 'saori', f: 'surprised', t: 'This is... someone repaired this. Somebody cared about it enough to fix it.' },
        { n: 'She uncapped it the way you’d open a letter that wasn’t yours, and wrote one word on the back of a due-date slip, and looked at it.' },
        { s: 'saori', f: 'happy', t: 'It’s heavier than my handwriting. I mean that in a good way. I’ll have to write better things to keep up with it.' }
      ],
      poetry: [
        { s: 'saori', f: 'neutral', t: 'Somebody starred one.' },
        { n: 'She found the pencilled star straight away, and read the poem under it, and then read it again with her lips moving slightly.' },
        { s: 'saori', f: 'happy', t: 'I’d have starred that one too. Sorry. I like knowing that a stranger and I agree about something. It’s a very small thing to like.' }
      ],
      notebook: [
        { s: 'saori', f: 'surprised', t: 'Oh. Oh, this is too nice to write in.' },
        { s: 'saori', f: 'neutral', t: 'That’s what everybody says about nice notebooks, and then they never write in them. I’m going to write in it. On purpose. Badly, at first.' },
        { n: 'She ran her thumb down the ribbon marker and left it on the first page, which was empty, as if to keep its place.' }
      ],
      succulent: [
        { s: 'saori', f: 'surprised', t: 'It’s so small.' },
        { n: 'She set it on the library desk next to the date stamp, then moved it an inch to the left, into the light from the window.' },
        { s: 'saori', f: 'happy', t: 'There. It can keep me company on the slow afternoons. Nobody’s going to ask it to be quiet.' }
      ],
      liked: [
        [ { s: 'saori', f: 'surprised', t: 'You didn’t have to.' }, { s: 'saori', f: 'happy', t: 'Sorry. That’s the wrong thing to say. Thank you. That’s the right thing.' } ],
        [ { s: 'saori', f: 'neutral', t: '{gift}. For me?' }, { n: 'She held it in both hands for a second too long, the way people hold things they haven’t been given in a while.' }, { s: 'saori', f: 'happy', t: 'Thank you, Solar.' } ]
      ],
      meh: [
        [ { s: 'saori', f: 'neutral', t: 'Oh, that’s kind. Thank you.' } ],
        [ { s: 'saori', f: 'neutral', t: 'Thank you. I’ll keep it somewhere safe.' }, { n: 'She meant it. Saori kept everything somewhere safe.' } ]
      ],
      no: [
        [ { s: 'saori', f: 'surprised', t: 'Oh. That’s... very bright. I mean, it’s nice. Sorry. I’m not very good with bright things.' }, { s: 'saori', f: 'neutral', t: 'Thank you for thinking of me, though. That part I like.' } ],
        [ { s: 'saori', f: 'sad', t: 'I don’t think {gift} is really for someone like me.' }, { s: 'saori', f: 'neutral', t: 'Sorry. I don’t mean that sadly. I just mean I’d feel like I was borrowing it.' } ]
      ]
    }
  };

  L.ann = {
    loved: ['camera', 'daifuku', 'liptint', 'pudding'],
    liked: ['earcuff', 'ribbon', 'sprayroses', 'handcream', 'shortbread', 'sunflowers', 'chocosticks'],
    no: ['castiron', 'musclerub', 'pencil'],
    say: {
      camera: [
        { s: 'ann', f: 'surprised', t: 'Oh my god, a disposable? Do they still make these?' },
        { n: 'She wound the little wheel with her thumb, click-click-click, and held it up to her eye and pointed it straight at Solar.' },
        { s: 'ann', f: 'happy', t: 'No, don’t fix your hair. That’s the whole point. You don’t get to check. It’s just true.' },
        { n: 'The flash went off. Ann laughed at whatever face Solar made, and wound it again.' }
      ],
      daifuku: [
        { s: 'ann', f: 'happy', t: 'Strawberry daifuku! Solar. Solar. Do you know what you’ve done.' },
        { n: 'She ate one on the spot, carefully, from the side, so the strawberry showed in the middle like a cross-section in a magazine.' },
        { s: 'ann', f: 'happy', t: 'Ten out of ten. Don’t tell the crepes. They’re sensitive.' }
      ],
      liptint: [
        { s: 'ann', f: 'surprised', t: 'Wait, this is the good one.' },
        { n: 'She checked it on the back of her hand, then on her mouth, using the shop window behind Solar as a mirror.' },
        { s: 'ann', f: 'happy', t: 'Okay, it’s perfect. It looks like I just ate a popsicle, which is the dream. You have such good taste. Who taught you that?' }
      ],
      pudding: [
        { s: 'ann', f: 'surprised', t: 'The limited one? They had some left?' },
        { s: 'ann', f: 'happy', t: 'I went to three konbini for this last week. Three. I’m sharing it with you. No, I am. Get a spoon. It tastes better if somebody else is suffering with you.' }
      ],
      liked: [
        [ { s: 'ann', f: 'happy', t: 'Aww. You got me {gift}?' }, { s: 'ann', f: 'happy', t: 'Thank you! I love it. Okay, I love you a normal amount for it. Thanks.' } ],
        [ { s: 'ann', f: 'surprised', t: 'For me? Seriously?' }, { n: 'She hugged it to her chest for a second, the way she hugged everything she was pleased about, including, once, a crepe.' } ],
        [ { s: 'ann', f: 'happy', t: 'This is so cute. You’re so cute. Thank you, Solar.' } ]
      ],
      meh: [
        [ { s: 'ann', f: 'neutral', t: 'Oh, thanks! That’s sweet of you.' } ],
        [ { s: 'ann', f: 'neutral', t: 'Huh. {gift}. Okay! Thank you.' }, { n: 'She smiled the polite smile. Solar had seen the real one. It wasn’t this.' } ]
      ],
      no: [
        [ { s: 'ann', f: 'surprised', t: 'Oh! Oh. This is... a lot of {gift}.' }, { s: 'ann', f: 'flustered', t: 'I don’t think I’d know what to do with it. But thank you. Honestly. It’s the thought.' } ],
        [ { s: 'ann', f: 'neutral', t: 'Hm. Okay, I’m going to be honest, because you’d know if I wasn’t.' }, { s: 'ann', f: 'happy', t: 'It’s not really me. But I love that you got me something. That part I’m keeping.' } ]
      ]
    }
  };

  L.kasumi = {
    loved: ['ribbon', 'bathsalts', 'omamori', 'sprayroses'],
    liked: ['musclerub', 'handcream', 'sweatbands', 'daifuku', 'camera', 'sunflowers'],
    no: ['consomme', 'huntgame'],
    say: {
      ribbon: [
        { s: 'kasumi', f: 'surprised', t: 'Senpai, is this satin?' },
        { n: 'She let it unroll off her palm and gave it one small flick, and it lifted and turned in the air and came back to her hand like it had always lived there.' },
        { s: 'kasumi', f: 'happy', t: 'It moves beautifully. It’s too short for a routine, so I’m going to wear it. In my hair. Every competition. I’ve decided.' }
      ],
      bathsalts: [
        { s: 'kasumi', f: 'happy', t: 'Yuzu! Oh, Senpai, you don’t know how much I need this.' },
        { s: 'kasumi', f: 'neutral', t: 'After practice everything hurts in a very specific order. Calves, then shoulders, then my pride.' },
        { s: 'kasumi', f: 'happy', t: 'This fixes two of those. Thank you.' }
      ],
      omamori: [
        { s: 'kasumi', f: 'surprised', t: 'A charm? For me?' },
        { n: 'She held the little silk bag in both hands and bowed over it, very seriously, the way you’d bow to a judge.' },
        { s: 'kasumi', f: 'blushing', t: 'I’m tying it to my bag. I know luck isn’t supposed to matter if you’ve practiced enough. But it’s nice to have both.' }
      ],
      sprayroses: [
        { s: 'kasumi', f: 'blushing', t: 'Flowers? Senpai, I haven’t even competed.' },
        { s: 'kasumi', f: 'happy', t: 'People only ever give flowers after. These are before. I think I like before better. It means you think I’ll do well.' }
      ],
      liked: [
        [ { s: 'kasumi', f: 'happy', t: 'For me? Senpai, thank you!' }, { s: 'kasumi', f: 'happy', t: 'I’m going to take really good care of {gift}. Gymnasts are very good at taking care of things. We have to be.' } ],
        [ { s: 'kasumi', f: 'surprised', t: 'Oh, you didn’t have to!' }, { n: 'She bowed anyway, quick and neat, the bow of someone who had done a lot of bows in front of a lot of panels.' } ]
      ],
      meh: [
        [ { s: 'kasumi', f: 'neutral', t: 'Thank you, Senpai. That’s very kind.' } ],
        [ { s: 'kasumi', f: 'neutral', t: 'Oh! Thank you. I’ll find somewhere to put it.' } ]
      ],
      no: [
        [ { s: 'kasumi', f: 'surprised', t: 'Oh, um.' }, { s: 'kasumi', f: 'sad', t: 'I’m not really allowed {gift} during the season. Coach would make that face. You know the face.' }, { s: 'kasumi', f: 'happy', t: 'Thank you, though! I’ll give it to someone who isn’t being watched.' } ],
        [ { s: 'kasumi', f: 'neutral', t: 'Thank you, Senpai. I don’t think it’s very me. But I like that you thought of me.' } ]
      ]
    }
  };

  L.haru = {
    loved: ['coffeebeans', 'castiron', 'sunflowers'],
    liked: ['succulent', 'darjeeling', 'shortbread', 'fruitbasket', 'handcream', 'pocketwatch', 'poetry'],
    no: ['grapesoda', 'tokencup'],
    say: {
      coffeebeans: [
        { s: 'haru', f: 'surprised', t: 'Ethiopian? Light roast?' },
        { n: 'She opened the top of the bag and breathed in, eyes closed, for long enough that Solar wondered if she should leave them alone.' },
        { s: 'haru', f: 'happy', t: 'Blueberries. They really do smell like blueberries. I’ll brew these slowly, Solar-chan. Some things shouldn’t be hurried, and these are one of them.' }
      ],
      castiron: [
        { s: 'haru', f: 'surprised', t: 'Oh my. It’s so heavy.' },
        { n: 'She held it level with both hands, looking at the black surface the way other people looked at old photographs.' },
        { s: 'haru', f: 'happy', t: 'Forty years of somebody’s breakfasts. And now it gets to be mine. I’ll be very careful with it. One day there’ll be a little kitchen, and this will be the first thing in it.' }
      ],
      sunflowers: [
        { s: 'haru', f: 'happy', t: 'Sunflowers! Look how tall they are!' },
        { s: 'haru', f: 'neutral', t: 'Did you know they turn to follow the sun when they’re young? Then they get old enough and pick one direction and stay.' },
        { s: 'haru', f: 'happy', t: 'I’ll save the seeds. Next year there will be sunflowers on this roof, and they’ll be yours.' }
      ],
      liked: [
        [ { s: 'haru', f: 'happy', t: 'For me? How lovely. Thank you, Solar-chan.' }, { s: 'haru', f: 'neutral', t: 'I’ll think of you every time I use {gift}. That’s the best thing a gift can do, I think.' } ],
        [ { s: 'haru', f: 'surprised', t: 'Oh! You shouldn’t have.' }, { s: 'haru', f: 'happy', t: 'But I’m very glad you did.' } ]
      ],
      meh: [
        [ { s: 'haru', f: 'neutral', t: 'How thoughtful. Thank you very much.' } ],
        [ { s: 'haru', f: 'neutral', t: 'Thank you, Solar-chan. That’s very kind of you.' }, { n: 'She said it beautifully. Haru said everything beautifully, which made it hard to tell.' } ]
      ],
      no: [
        [ { s: 'haru', f: 'surprised', t: 'Oh! Goodness.' }, { s: 'haru', f: 'neutral', t: 'I’m afraid {gift} isn’t really to my taste. Please don’t mind me. I’m terribly particular.' }, { s: 'haru', f: 'happy', t: 'I’ll find it someone who’ll love it. I promise it won’t go to waste.' } ],
        [ { s: 'haru', f: 'neutral', t: 'That’s very kind. I’m not sure what I’d do with it.' }, { s: 'haru', f: 'happy', t: 'Shall we just have tea, and not tell anyone?' } ]
      ]
    }
  };

  L.kuromi = {
    loved: ['romancemanga', 'pudding', 'earcuff'],
    liked: ['chocosticks', 'grapesoda', 'liptint', 'tokencup', 'huntgame', 'shibaplush', 'gelpens'],
    no: ['sprayroses', 'teddy'],
    say: {
      romancemanga: [
        { s: 'kuromi', f: 'surprised', t: 'Volumes one to five?' },
        { s: 'kuromi', f: 'flustered', t: 'This is for RESEARCH. Obviously. You have to know how the enemy thinks.' },
        { n: 'She was already reading the back of volume two. Her lips moved a little at the word *almost-confession.*' },
        { s: 'kuromi', f: 'serious', t: 'If the rival gets one good panel in here, I’m writing to the author. Thanks. Don’t make it weird.' }
      ],
      pudding: [
        { s: 'kuromi', f: 'surprised', t: 'The LIMITED one?' },
        { n: 'She snatched it, checked the date, checked the caramel, and held it up to the light like a jewel thief with a very small diamond.' },
        { s: 'kuromi', f: 'happy', t: 'Okay. This is a serious tribute. I accept it. I’m eating it right now, before anybody gets ideas.' }
      ],
      earcuff: [
        { s: 'kuromi', f: 'surprised', t: 'Wait. That’s actually cool.' },
        { n: 'She clipped it on, turned her head, turned it the other way, and caught the light off it in a car window on purpose.' },
        { s: 'kuromi', f: 'happy', t: 'I look EVIL. In a good way. In the best way. You have taste, rival. Who knew.' }
      ],
      liked: [
        [ { s: 'kuromi', f: 'neutral', t: 'Huh. {gift}. For me?' }, { s: 'kuromi', f: 'happy', t: 'Fine. Tribute accepted. Don’t think this means I go easy on you.' } ],
        [ { s: 'kuromi', f: 'flustered', t: 'Why are you giving me stuff. What’s the angle.' }, { s: 'kuromi', f: 'neutral', t: '...There’s no angle? Ugh. Fine. Thanks. I mean it, so don’t look at me.' } ]
      ],
      meh: [
        [ { s: 'kuromi', f: 'neutral', t: 'Okay. Thanks, I guess.' } ],
        [ { s: 'kuromi', f: 'neutral', t: 'Huh. That’s a gift. You gave me a gift.' }, { s: 'kuromi', f: 'neutral', t: 'It’s fine. It’s not evil enough, but it’s fine.' } ]
      ],
      no: [
        [ { s: 'kuromi', f: 'surprised', t: 'Ew. It’s so CUTE.' }, { s: 'kuromi', f: 'flustered', t: 'I mean. Thank you. I’m just going to... put it somewhere I can’t see it. That’s a compliment. Kind of.' } ],
        [ { s: 'kuromi', f: 'serious', t: 'Is this a prank? Are you pranking ME? That’s my whole thing.' }, { s: 'kuromi', f: 'neutral', t: '...It’s not a prank. Okay. Thanks. It’s just really not my style.' } ]
      ]
    }
  };

  L.mymelody = {
    loved: ['sprayroses', 'teddy', 'shortbread', 'fruitbasket'],
    liked: ['daifuku', 'succulent', 'handcream', 'chocosticks', 'sunflowers', 'sewingtin'],
    no: ['musclerub', 'huntgame'],
    say: {
      sprayroses: [
        { s: 'mymelody', f: 'surprised', t: 'Oh! Roses! Little ones!' },
        { n: 'She put her whole face in them, briefly, the way a child would, and came up smiling with a petal on her nose.' },
        { s: 'mymelody', f: 'happy', t: 'They smell like a garden somebody’s grandmother keeps. I’m putting them by the kitchen window, so everybody gets some.' }
      ],
      teddy: [
        { s: 'mymelody', f: 'surprised', t: 'It says get well. Solar-chan, I’m not sick.' },
        { s: 'mymelody', f: 'happy', t: 'That’s all right. I’ll keep it until somebody is. And then I’ll lend it. And then they’ll give it back, because it’s mine.' },
        { n: 'She sat the bear on the counter facing the oven, so it could watch.' }
      ],
      shortbread: [
        { s: 'mymelody', f: 'happy', t: 'Oh, the Chagall tin!' },
        { n: 'She ate one very slowly, with her eyes half closed, the way bakers eat other people’s biscuits, working out the butter.' },
        { s: 'mymelody', f: 'neutral', t: 'More butter than I’d dare. A little salt. Hm.' },
        { s: 'mymelody', f: 'happy', t: 'I’m keeping the tin, Solar-chan. For my own biscuits. When I make some that deserve it.' }
      ],
      fruitbasket: [
        { s: 'mymelody', f: 'surprised', t: 'A whole basket? With a bow?' },
        { s: 'mymelody', f: 'happy', t: 'Look at the pear. It looks so important. I think it should be a tart. A pear tart, with the apples underneath holding it up.' },
        { s: 'mymelody', f: 'happy', t: 'Come on Wednesday. You can have the first slice. You’ll have to tell me the truth about it.' }
      ],
      liked: [
        [ { s: 'mymelody', f: 'happy', t: 'For me? Oh, thank you, Solar-chan!' }, { s: 'mymelody', f: 'happy', t: 'I love {gift}. I mean it. I’m not only saying it.' } ],
        [ { s: 'mymelody', f: 'surprised', t: 'Oh! A present!' }, { n: 'She clapped her hands together once, very softly, as if presents were something that might startle.' } ]
      ],
      meh: [
        [ { s: 'mymelody', f: 'neutral', t: 'Thank you, Solar-chan. That’s very kind.' } ],
        [ { s: 'mymelody', f: 'neutral', t: 'Oh, thank you. I’ll put it somewhere nice.' } ]
      ],
      no: [
        [ { s: 'mymelody', f: 'surprised', t: 'Oh. Oh my.' }, { s: 'mymelody', f: 'neutral', t: 'I don’t think {gift} is for me, Solar-chan. But Kuromi might like it. Can I give it to her? I won’t say it was a hand-me-down.' } ],
        [ { s: 'mymelody', f: 'flustered', t: 'It’s a little scary. Sorry. Clumsy me.' }, { s: 'mymelody', f: 'happy', t: 'Thank you for thinking of me, though. That part isn’t scary at all.' } ]
      ]
    }
  };

  L.kat = {
    loved: ['dogjerky', 'tennisball', 'huntgame', 'liptint'],
    liked: ['consomme', 'shibaplush', 'grapesoda', 'camera', 'tokencup', 'earcuff', 'chocosticks'],
    no: ['taiyaki', 'musclerub'],
    say: {
      dogjerky: [
        { n: 'The bag made one small rustle. Both huskies turned their heads at the same time, like they were on the same string.' },
        { s: 'wanda', f: 'happy', t: 'Awoo! Awoo-woo!' },
        { s: 'kat', f: 'happy', t: 'Oh no. You did it. You rustled. Now you have to follow through.' },
        { s: 'ethan', f: 'happy', t: 'No salt. That’s the good stuff. Cosmo, look, she brought you the good stuff.' },
        { s: 'cosmo', f: 'serious', t: '...' },
        { n: 'Cosmo accepted one strip, with great dignity, as if it had been owed him for some time. Wanda ate three before anyone saw it happen.' }
      ],
      tennisball: [
        { n: 'Ethan squeezed it once. It squeaked. Wanda was across the path and on top of him before the squeak had finished.' },
        { s: 'ethan', f: 'surprised', t: 'Okay. Okay! She likes it. She likes it a normal amount.' },
        { s: 'kat', f: 'happy', t: 'That’s gone. That ball is gone. She’s going to take it on a tour of the whole riverside and bring it back in, like, an hour.' },
        { s: 'kat', f: 'happy', t: 'Thank you. Seriously. She’s going to sleep so good tonight.' }
      ],
      huntgame: [
        { s: 'ethan', f: 'surprised', t: 'Wait. Is that the hunting one? With the giant guy?' },
        { s: 'kat', f: 'serious', t: 'Ethan. Don’t. We have a backlog.' },
        { s: 'ethan', f: 'happy', t: 'It’s four player. That’s three friends. We have one. That’s—' },
        { s: 'kat', f: 'happy', t: 'Okay, fine, I’m healing. Nobody argue with me. Solar, you’re in. That’s not a question.' }
      ],
      liptint: [
        { s: 'kat', f: 'surprised', t: 'Oh, this is the cherry one. This is the cherry one!' },
        { n: 'She put it on using her phone camera as a mirror and Ethan held her coffee without being asked, which seemed to be a thing that happened a lot.' },
        { s: 'kat', f: 'happy', t: 'Ugh. Perfect. You get it. Ethan, look.' },
        { s: 'ethan', f: 'happy', t: 'You look great. You always look great. It’s very red.' }
      ],
      taiyaki: [
        { s: 'kat', f: 'happy', t: 'Ooh, taiyaki. Thank you!' },
        { n: 'Ethan took one, looked at it, and it looked back at him.' },
        { s: 'ethan', f: 'serious', t: 'It has a face.' },
        { s: 'kat', f: 'neutral', t: 'Oh brother. It’s bread. Give it here. I’ll eat yours. I always eat yours.' }
      ],
      musclerub: [
        { s: 'kat', f: 'happy', t: 'Oh, this is for Ethan. For the gym.' },
        { s: 'ethan', f: 'neutral', t: 'I’m going. I’m going this week. This is great, actually. It’s motivation.' },
        { s: 'kat', f: 'neutral', t: 'He’s going to have to go to the gym to need it. So this is going in a drawer. Forever. Thank you though, it’s very sweet.' }
      ],
      liked: [
        [ { s: 'kat', f: 'happy', t: 'Wait, you got us something? Stop. That’s so cute.' }, { s: 'ethan', f: 'happy', t: 'Thanks, Solar. That’s really nice of you.' } ],
        [ { s: 'ethan', f: 'surprised', t: 'Oh, sick. {gift}.' }, { s: 'kat', f: 'happy', t: 'See? She gets us. Thank you, love.' }, { n: 'Wanda tried to eat the wrapping. Nobody stopped her very hard.' } ]
      ],
      meh: [
        [ { s: 'kat', f: 'neutral', t: 'Aw, thank you. That’s sweet.' } ],
        [ { s: 'ethan', f: 'neutral', t: 'Oh, cool. Thanks.' }, { s: 'kat', f: 'neutral', t: 'We’ll find a place for it. The apartment is ninety percent dog bed, but we’ll find a place.' } ]
      ],
      no: [
        [ { s: 'kat', f: 'surprised', t: 'Oh. Oh nah.' }, { s: 'kat', f: 'happy', t: 'I mean, thank you. I love you. But that is so not us. We’re going to regift it to someone who’ll be really confused.' } ],
        [ { s: 'ethan', f: 'neutral', t: 'Huh. {gift}.' }, { s: 'kat', f: 'neutral', t: 'Ethan doesn’t know what to do with it. I don’t either. It’s okay. The thought counts. The thought is the whole thing.' } ]
      ]
    }
  };
})();
