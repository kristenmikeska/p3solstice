/* Persona 3: Equinox · Haechan's presence pass (Nov 27 2026; Kat: "there isn't enough Haechan so far", he's the main canon
   romance). Data only. Loads after links/haechan.js, texts.js, kitchen.js and walks.js, before core.js
   (femc-equinox-game.html). It adds, never replaces:
     1. Texts in his 1:1 thread, every few days from 4/14 (the end of the opening week), steady from May, about every
        7-10 days to the end. The early ones check on her (she was taken, and came back), several in versions for the
        Solstice ending she imported (the eqx-from-* flags, as prologue.js reads them: Runners on his route, strangers on his
        route, the other Runners / strangers routes, HOAX, Stay, true, and a fresh start with none of them). Gates: events,
        flags, route; each reply gives ♪ to him (link notes).
     2. `hangouts` (he had none, so time with him between ranks played the engine's one generic line): 13 written ones in
        the laundry room, in order; date-sensitive lines through { ifAfter } / { ifBefore }, the import through { ifFlag },
        the romance route through { ifRomance }. And `stretchHangouts` (rank 10+, January-February): 3.
     3. Three more `lateNights` (the roof in May-June, the stairs while the mothers are gone, the last nights in February).
   Rules kept: nothing decides a book's plot or the ending; he never asks her to stay; Dark Hour red; no earthquake; no named
   character who can die is spoken of after their possible death (none of these texts name Shinjiro, Aigis, Junpei, Cherry,
   Mark or the LE SSERAFIM girls past those dates). The song's title isn't said (rank 15 names it).
   Invented here [INVENTED — confirm]: the konbini clerk who knows his order; his sand-in-the-shoe souvenir from 5/3 and the
   shell on her windowsill; the dryer's click "in the loop"; Hanni pairing them on Tuesdays (Hyein bribed with pudding); him
   teaching her rain words; the Sigma back porch and the Lee house back step as his sitting spots; Taejoon's nightly walk-through
   of the dorm; "small luck" at New Year; the second receipt box marked SHOES. */
(function () {
  'use strict';
  const L = id => (window.FEMC_GAME_LINKS || []).filter(l => l.id === id && l.status !== 'stub').pop();
  const hc = L('haechan');
  const TX = window.FEMC_GAME_TEXTS;
  if (!hc || !TX) return;

  const H = t => ({ from: 'haechan', t });
  const R = (t, notes, then) => ({ t, link: 'haechan', notes, then: (then || []).map(x => typeof x === 'string' ? H(x) : x) });
  const text = (id, date, msgs, reply, more) => ({ id, thread: 'haechan', date, msgs: msgs.map(H), reply, ...more });

  // The import buckets (Solstice's last finished epilogue, read the way prologue.js does).
  const WORLDS = ['eqx-from-runners', 'eqx-from-strangers', 'eqx-from-hoax', 'eqx-from-stay', 'eqx-from-true'];
  const IMPORT = {
    rh: { flag: 'eqx-from-runners-haechan' },
    sh: { flag: 'eqx-from-strangers-haechan' },
    r: { flag: 'eqx-from-runners', noFlag: ['eqx-from-runners-haechan'] },
    s: { flag: 'eqx-from-strangers', noFlag: ['eqx-from-strangers-haechan'] },
    h: { flag: 'eqx-from-hoax' },
    stay: { flag: 'eqx-from-stay' },
    true: { flag: 'eqx-from-true' },
    none: { noFlag: WORLDS }
  };
  // One text per import bucket (each its own id, only one ever fits a save).
  const byImport = (id, date, v, more) => Object.entries(v).map(([k, x]) => text(`${id}-${k}`, date, x.msgs, x.reply, { ...IMPORT[k], ...more }));

  /* ── 1. Texts ── */
  const texts = [
    // ── April: the opening week's over; he checks on her ──
    ...byImport('eqhp-0414', '4/14', {
      rh: { msgs: ['you sleeping', "last time i checked on you at night you were on fifth avenue going see-through. so. it's a habit now"],
        reply: [R("i'm here. solid. look", 3, ["i'm looking", "i'll be looking for a while. fair warning"]), R('you can stop checking', 2, ['no'])] },
      sh: { msgs: ['자?', "sorry. english. i forget which one of me is typing", "left hand's fine btw. i'm texting with it. that's the update"],
        reply: [R('awake. say it in korean', 3, ['자', "means are you asleep. it's a question. it's also a whole thing, in that house"]), R("i'm okay. really", 2, ['you said that on the stairs over there too', "i'm writing it down this time"])] },
      r: { msgs: ['you awake', "i wasn't the one holding you at the end over there. i know that. doesn't mean i wasn't watching"],
        reply: [R('i know you were', 3, ['good. then this is just me watching some more']), R("who told you", 2, ["nobody. i was in the room. i'm always in the room"])] },
      s: { msgs: ['you up', "last time you were in that house i was down the hall doing my job. i'm still down the hall. different job"],
        reply: [R("what's the job now", 3, ['checking the girl in the room at the end is still in the room']), R('go to sleep hyuck', 2, ['in a minute', "(it wasn't a minute)"])] },
      h: { msgs: ['you awake', "seoul's a long way from both of mine. i stayed out of it. like i said i would", "this isn't seoul. so i'm allowed to ask. you okay"],
        reply: [R("i'm okay. you can ask", 3, ["noted. i'll be asking"]), R("you never stayed out of anything", 2, ["i stayed out of that. it nearly killed me. i'm done with that one"])] },
      stay: { msgs: ['you up', "you were in this town the whole time. this dorm. and you still went. i keep doing the math on it"],
        reply: [R("don't do the math", 2, ["can't help it. it's the only math i'm good at. counting you"]), R("i'm here now", 3, ['yeah. i know. i counted'])] },
      true: { msgs: ['you awake', "you went three places at once and then none. i was in two of them. i'm checking the third"],
        reply: [R("i'm in the third", 3, ['good. stay in the room with the light on. that one']), R('all three of you?', 2, ['both. you know what i mean'])] },
      none: { msgs: ['you awake', "not a big question. you were gone and now you're three doors down. i'm checking the door count"],
        reply: [R("i'm here. three doors", 3, ['three doors. good. same count as yesterday']), R('go to sleep', 2, ['after you'])] }
    }),
    text('eqhp-0416', '4/16', ["you gave junpei half your lunch today. i saw. i sit behind you", "did you eat after. actual food. konbini rice ball counts. barely"],
      [R('i ate. two rice balls', 3, ["two. look at you. thriving"]), R('did YOU eat', 2, ["...counting that as a question i'm not answering"])]),
    text('eqhp-0420', '4/20', ["you went quiet at dinner", "not saying anything about it. just saying i noticed. you can do quiet. i'll sit next to it"],
      [R('it was a lot of people', 3, ['yeah. it is. bigger house than any of mine']), R('(Send a single dot.)', 2, ['. received', 'good dot'])]),
    text('eqhp-0424', '4/24', ["the vending machine on the strip has a new can", "it's bad. it's so bad. you have to try the bad can"],
      [R('on my way', 3, ['bring coins. it takes exact change. it has standards']), R('why would i drink the bad can', 2, ["because i did. solidarity"])], { rank: { haechan: 1 } }),
    text('eqhp-0426', '4/26', ["you've got everything in your head now right. every world", "how's that. honest answer. one word is fine"],
      [R('loud', 2, ["loud i can work with. i'm an audio guy"]), R('full', 3, ['...yeah. me too. both of me'])]),
    text('eqhp-0430', '4/30', ["you okay. after the doors", "i'm not asking what yours said. i'm checking you didn't open it"],
      [R("i didn't", 3, ["i know. i was at the top of the stairs. checking anyway"]), R('what did yours say', 2, ['something reasonable. go to sleep sol'])], { events: ['eqx-knock'] }),
    text('eqhp-0502', '5/2', ["golden week's a whole week here", "nobody's making me do anything for seven days. i don't know what to do with my hands"],
      [R('come do nothing with me', 3, ["that's the plan i'd have picked. i'm on the roof"]), R('learn an instrument', 2, ['i know eleven. try again'])]),

    // ── May: steady ──
    ...byImport('eqhp-0505', '5/5', {
      rh: { msgs: ["i keep getting new york back at 3am", "the fireworks. your hands. it plays like a song i didn't mix", 'how is it for you'],
        reply: [R("same. it plays on a loop", 3, ["then we've got the same track stuck. could be worse. could be mark's demo"]), R("i'm okay with it", 2, ["okay. i'll be okay with it too then"])] },
      sh: { msgs: ['i get the harbor at 3am', 'the tide stopping. your hand going light in mine', 'do you get it too'],
        reply: [R('every night', 3, ["then we're up at the same time. that's something. it's a time. we can have a time"]), R('i get the stairs', 2, ['the seventh one. yeah. me too sometimes'])] },
      r: { msgs: ["everyone says you remember everything now. syracuse too", "does it hurt or is it just loud"],
        reply: [R('just loud', 2, ["loud's fine. loud i can turn down"]), R("it hurts a little", 3, ["okay. then i'm turning it down a little. come to the laundry room. it's quiet in there. mostly"])] },
      s: { msgs: ["incheon's in your head now. all of it", "i know that one. two houses' worth of stairs. we don't have to talk about it. i'm just saying i know"],
        reply: [R('thank you', 3, ["don't. it's just knowing"]), R("can we talk about it sometime", 2, ['sometime. yeah. not at 3am'])] },
      h: { msgs: ["you've got seoul in there now too. the school, the council, all of it", "i only ever got that one secondhand. i'm not asking for more. i'm asking if it's heavy"],
        reply: [R("it's heavy", 3, ["okay. put some of it down here. i've got room, i travel light"]), R("it's fine", 2, ["it's fine. noted. i'll ask again thursday"])] },
      stay: { msgs: ["you've lived this town twice now", "is it weird. walking past the same benches"],
        reply: [R("i know which one i won't sit on", 3, ["then we'll sit on the other ones. there's a lot of benches"]), R("it's nice. mostly", 2, ['mostly is good. mostly is a lot'])] },
      true: { msgs: ["three homes in your head and none of them under your feet", "how's that"],
        reply: [R("i'm standing on this one", 3, ["good. stand on it. it's solid. i checked, i jumped on it"]), R("weird", 2, ['weird is fair'])] },
      none: { msgs: ["how's your head", "honest answer. you don't have to make it nice for me"],
        reply: [R('full', 3, ["full's okay. full means you didn't lose anything"]), R("it's fine", 2, ["okay. i'll check again tomorrow. that's not a threat. it's a schedule"])] }
    }),
    text('eqhp-0511', '5/11', ['still sand in my shoe from the beach', "i'm keeping it. it's a souvenir now. it's the only souvenir i've ever kept"],
      [R('that is disgusting', 2, ["it's sentimental. there's a difference. barely"]), R('i kept the shell', 3, ['...i saw. you put it on your windowsill. i see everything'])], { events: ['eqx-golden-week'] }),
    text('eqhp-0513', '5/13', ["the konbini guy knows my order now", "in this life too. i walked in and he just put the barley tea down. i don't know how i feel"],
      [R("you're a regular. in two worlds", 3, ["regular in two worlds. put it on the receipt"]), R('change your order', 2, ["and lose him? no. he's all i've got. him and you"])]),
    text('eqhp-0516', '5/16', ["are you asleep", "don't answer if you are. this is a test text. if you answer i fail"],
      [R('you failed', 3, ["worth it. what are you doing up"]), R('(Answer with a picture of the ceiling.)', 2, ['nice ceiling', "mine's the same ceiling. we're under the same ceiling. that's a stupid thing to text, ignore it"])]),
    text('eqhp-0519', '5/19', ["hanni's new rota put us together tuesdays", "i didn't bribe hanni. i bribed hyein. it was a lot of convenience store pudding"],
      [R('i know. hyein told me', 3, ["of course she did. she's a double agent. respect"]), R('what flavor', 2, ['all of them. she was very thorough'])]),
    text('eqhp-0522', '5/22', ["full moon's next friday", "just so it's in your calendar. it's in mine. in red. not that red. normal red"],
      [R("i've got it", 2, ['okay. good. then that was a pointless text and i stand by it']), R('come to the laundry room', 3, ["already here. the dryer's on. nothing in it. it's just warm"])]),
    text('eqhp-0525', '5/25', ["reading the receipts like a book", "4/13 gum. 4/14 barley tea. 4/15 barley tea. it's a page turner"],
      [R("what's on today's", 3, ["nothing yet. day's not done. you're still on it"]), R("you're so weird", 2, ['yeah. two times over'])], { rank: { haechan: 2 } }),

    // ── June: the rainy season ──
    text('eqhp-0610', '6/10', ["rain. fourth day", "the umbrella stand is a crime scene. three of them are mine. i don't own an umbrella"],
      [R("they're mine", 3, ["then you've been stealing your own umbrellas from me. very complicated crime"]), R('buy an umbrella', 2, ["and break the system? never"])]),
    text('eqhp-0614', '6/14', ["half our class is saying there's a lady on the bridge with a violin at midnight. junpei's telling it at lunch every day now", "hyein says viola. i say i'm not going to look"],
      [R("don't look", 3, ["wasn't going to. that's two of us not looking. that's a team"]), R("it's a viola", 2, ["i know. i'm an audio guy. it's worse, isn't it. it's always worse"])], { events: ['eqx-violinist'] }),
    text('eqhp-0623', '6/23', ['you okay', "no reason. it's wednesday. wednesdays get a check"],
      [R('okay on wednesday', 3, ['good. tomorrow gets one too. tomorrow gets a big one']), R("is there a schedule", 2, ['there is now'])]),

    // ── July: the second wave, the summer coming ──
    text('eqhp-0703', '7/3', ["the girls are in the lounge doing harmonies at 1am", "i'm not complaining. i'm recording. don't tell them. or do. i'd credit them"],
      [R('send me it', 3, ["no. come hear it in the room. it's a room kind of sound"]), R("you're going to get caught", 2, ["i'm always going to get caught. that's never stopped me"])], { events: ['eqx-stage'] }),
    text('eqhp-0712', '7/12', ['what did you write on your strip', "at the shrine. i'm not telling you mine. i'll tell you what i didn't write"],
      [R('what didn\'t you write', 3, ["anything about you. so you know it wasn't that. you can stop worrying"]), R("i wrote 'sleep'", 2, ["that's a good one. i'll take one of those"])], { events: ['eqx-tanabata'] }),
    text('eqhp-0716', '7/16', ['exams done', "i'm a free man. a free man in a laundry room. the dryer and me. we're celebrating"],
      [R('how did you do', 2, ["passed. both of me. in one language each"]), R("celebrate with me", 3, ["that's what the second can's for"])]),
    text('eqhp-0723', '7/23', ["it's too hot to sleep in my room", "i'm sleeping on the dryer. the cold one. you're welcome to the other one"],
      [R("the hot one's the hot one", 2, ["i know. that's the joke. i'll trade. for you, i'd trade"]), R('coming down', 3, ['bring the fan from the lounge. nobody will notice. everyone will notice'])]),

    // ── August: summer, the parents ──
    text('eqhp-0801', '8/1', ["the roof's the coolest room in the building after midnight", "half the house is up there with pillows. there's a space. it's by me. it's a coincidence"],
      [R('suspicious coincidence', 3, ["the most suspicious. bring your own pillow, junpei's is cursed"]), R("i'll bring a blanket", 2, ["i'll save the space. i'll lie in it so nobody takes it"])]),
    text('eqhp-0808', '8/8', ["kirijo's putting everyone on a boat tomorrow", "i don't like boats. in either life. i'm going anyway. that's a strategy"],
      [R("we'll go together", 3, ["yeah. stand on my left. it's the good side"]), R("you don't have to come", 2, ["i do though. somebody's got to stand on your left"])]),
    text('eqhp-0818', '8/18', ["i still smell like festival smoke", "i'm not washing it out. it's the best thing i've smelled since april"],
      [R('wash your hair', 2, ["after september. maybe"]), R('it was a good night', 3, ['it was. one of the good ones. put it on the receipt'])], { events: ['eqx-festival'] }),
    text('eqhp-0830', '8/30', ["appa came to the dorm to 'check the locks'", "he checked them. then he sat in the lounge for two hours. i think he just wanted to sit in the same building as you"],
      [R('did you sit with him', 3, ["yeah. we didn't talk. it was the best conversation we've had"]), R('tell him goodnight', 2, ['he heard you. he made a noise. that was goodnight back'])], { events: ['eqx-three-dads'] }),

    // ── September: the long table, then the equinox ──
    text('eqhp-0910', '9/10', ["eomma made me eat two bowls", "i've been eaten at. you'd be proud. i'm proud. i'm full"],
      [R("i'm proud", 3, ["good. she says you next. she's coming for you. i can't stop her, she's her"]), R("she's right", 2, ["she's always right. it's horrible"])], { events: ['eqx-table-op'] }),
    text('eqhp-0917', '9/17', ['harvest moon next week', "everyone keeps saying it'll be beautiful. i'm going to stand right next to you so if it's beautiful i see it twice"],
      [R("that doesn't make sense", 2, ['it does to me']), R("stand next to me then", 3, ['already planned'])]),
    text('eqhp-0930', '9/30', ["you don't have to answer", "i'm at the boarding house. on the stairs. appa's on his step. we're both just sitting", "i wanted you to know where i am"],
      [R("i'm coming", 3, ["okay. there's a stair. it's yours"]), R('(Send a single dot.)', 3, ['.', "appa saw it. he sent one back. it's from both of us"])], { events: ['eqx-equinox'] }),

    // ── October: the house without the mothers ──
    text('eqhp-1010', '10/10', ["did you eat", "asking because nobody's asking anyone that anymore and somebody has to"],
      [R('i ate. you?', 3, ["...i will. now that you asked. that's how it works, apparently"]), R("i'll eat if you eat", 3, ['deal. two bowls. one each. look at us'])], { events: ['eqx-equinox'] }),
    text('eqhp-1016', '10/16', ["the dryer's making a new noise", "a little click on the turn. i put it in the loop. it's the best part now"],
      [R('get it fixed', 2, ["absolutely not. it's in the song"]), R("play it for me", 3, ['laundry room. tonight. bring the bad can'])]),
    text('eqhp-1029', '10/29', ["halloween's just a day here", "in syracuse it was a whole war. i'm a little sad about it. don't tell anyone i have feelings about halloween"],
      [R('i remember your costume', 3, ['you remember everything. that was the deal. delete that one']), R("we could do something", 2, ["we could. we won't. but we could. that's enough for me"])]),

    // ── November: the cold ──
    text('eqhp-1111', '11/11', ["it's cold in the laundry room for the first time", "the dryer can't win anymore. i brought a blanket. it's yours. you left it"],
      [R("i didn't leave it", 2, ["you left it on purpose. i know your purpose blankets"]), R("i'm coming for my blanket", 3, ["it's on the dryer. i'm under it. come get it"])]),
    text('eqhp-1118', '11/18', ["can't sleep", "not a check. a confession. i'm the one being checked tonight. go"],
      [R("are you okay", 3, ["...yeah. better. that's all it needed. thanks"]), R("come up. i'll read you something boring", 3, ["the boringest thing you've got. economics. go"])]),
    text('eqhp-1129', '11/29', ["eomma's sleeping. appa's sitting by her door. i'm sitting by appa", "everyone's sitting by someone. it's a whole line of people sitting"],
      [R("who's sitting by you", 3, ["...you could. if you wanted. there's room on the floor"]), R("i'll sit by the end of the line", 2, ["you're the end of every line i'm in. you know that"])], { events: ['eqx-1122'] }),

    // ── December ──
    text('eqhp-1207-r', '12/7', ["come down", "or i come up", "those are the options. there's no third option. i checked"],
      [R("you come up", 3, ["on my way. i'm already on the stairs. i was always already on the stairs"]), R("i'll come down", 3, ['dryer\'s on. door\'s open'])], { route: { haechan: 'romance' } }),
    text('eqhp-1207-f', '12/7', ["dryer's on", "no options. just that. the dryer's on"],
      [R('coming', 3, ['good. second can is yours']), R("go to sleep hyuck", 2, ["after the cycle. it's forty minutes. i'm committed"])], { route: { haechan: 'friend' } }),
    text('eqhp-1214', '12/14', ["somebody's put a tree up in the lounge", "it's a terrible tree. it's leaning. i love it. i'm guarding it"],
      [R('from what', 2, ['koromaru. he has opinions about the tree']), R("i'll help you guard it", 3, ["night shift's yours. i'll take days. we're a team now. tree team"])]),
    text('eqhp-1227', '12/27', ["i'm on the roof", "it's cold. it's clear. you can see everything", "come look or don't. if you don't i'll describe it"],
      [R('describe it', 3, ["town. river. lights. you not being here. it's fine. it'd be better with you"]), R("coming. bring a coat for me?", 3, ["bring two. i forgot mine. on purpose"])], { events: ['eqx-christmas-eve'] }),

    // ── January ──
    text('eqhp-0104', '1/4', ['what did you pull. at the shrine', "i pulled small luck. i'll take small. small's plenty"],
      [R('small luck too', 3, ["then we've got two smalls. that's a medium. that's a whole medium"]), R("i didn't look", 2, ["smart. i looked. still taking it"])], { events: ['eqx-new-year'] }),
    text('eqhp-0113', '1/13', ["full moon's next week", "i'm not going to say anything about it", "this is me not saying anything about it"],
      [R("i heard you not say it", 3, ["good. that's what i was going for"]), R("we'll be okay", 3, ["...yeah. we will. i'm putting that on tonight's receipt so it's on paper"])]),
    text('eqhp-0129', '1/29', ['hands are better', "i can hold a pick again. that's the update. that's the only update that matters"],
      [R('play me something', 3, ["laundry room. ten minutes. it's not finished. nothing's finished"]), R("show me", 2, ["i'll show you. they're ugly. they work"])], { events: ['eqx-0120'] }),

    // ── February: the last month ──
    text('eqhp-0208', '2/8', ["it snowed on the roof", "i wrote something in it. you'll see it. or the sun will get it first. either way it was there"],
      [R('what did you write', 3, ["not telling. go look. race the sun"]), R("you're so dramatic", 2, ["twice over. it's in the paperwork"])]),
    text('eqhp-0212', '2/12', ["hyein says there's a thing on the 14th", "i'm aware of the thing. i'm being normal about the thing. this is me being normal"],
      [R("you're being very normal", 2, ['thank you. it\'s taking everything']), R("be weird about it", 3, ["...okay. weird it is. you asked. that's on you now"])]),
    text('eqhp-0223', '2/23', ['you okay', "not about anything. it's just been a week", "it's been a year actually. but the week's what i've got room for"],
      [R("i'm okay", 3, ["okay. i believe you. i'm going to check tomorrow anyway, i'm built like that"]), R("are you", 3, ["...ask me in the laundry room. i'm a better liar on the phone"])], { events: ['eqx-0218'] }),
    text('eqhp-0303', '3/3', ["konbini guy gave me two barley teas tonight", "didn't ring the second one up. i think he knows something"],
      [R("everyone knows something", 3, ["yeah. that's the year. everyone knew something"]), R("save me the second one", 3, ['already in my pocket. it\'s warm. it\'s yours'])])
  ];
  TX.texts.push(...texts);

  /* ── 2. Hangouts: time with him between ranks, in the laundry room ── */
  const LR = { bg: 'iwatodaidorm-laundryroom-night' };
  const importCheck = [
    { ifFlag: 'eqx-from-runners-haechan', then: [
      { s: 'haechan', f: 'neutral', t: "Last time I counted you, you were going see-through on Fifth Avenue. I'm not doing that again. So I count." }
    ], else: [ { ifFlag: 'eqx-from-strangers-haechan', then: [
      { s: 'haechan', f: 'neutral', t: "Over there I counted you every night from the hall. Lights off. Your father's rule. Old habit. Two of them, actually." }
    ], else: [ { ifFlag: 'eqx-from-runners', then: [
      { s: 'haechan', f: 'neutral', t: "Somebody else had your hands at the end, over there. I'm not jealous. I'm counting. They're different things. Barely." }
    ], else: [ { ifFlag: 'eqx-from-strangers', then: [
      { s: 'haechan', f: 'neutral', t: "In that house I was always down the hall. You never needed me to come in. I'm just checking you're still in the room at the end." }
    ], else: [ { ifFlag: 'eqx-from-hoax', then: [
      { s: 'haechan', f: 'neutral', t: "I stayed out of Seoul. I said I would. That means I owe myself a lot of counting. I'm catching up." }
    ], else: [ { ifFlag: 'eqx-from-stay', then: [
      { s: 'haechan', f: 'neutral', t: "You were in this exact building and you still went. So I'm not trusting the building. I'm counting you." }
    ], else: [ { ifFlag: 'eqx-from-true', then: [
      { s: 'haechan', f: 'neutral', t: "You were in three places and then none. I'm making sure it's one. One's my favorite number now." } // Dec 13 2026 (Kat's answers) (American spelling)
    ], else: [
      { s: 'haechan', f: 'neutral', t: "You were gone. Now you're not. I'm double-checking. It's a technical thing. Audio guys double-check." }
    ] }] }] }] }] }] }] }
  ];
  const appaWalk = [
    { n: "Taejoon had been in. She could tell because the laundry room had been tidied the way a man tidies a room he doesn't live in: every bottle turned label-out, the lint trap emptied, the dryer door left precisely open at ninety degrees." },
    { s: 'haechan', f: 'neutral', t: "Appa does a walk-through. Every night. He checks the locks, then he checks me. He doesn't say anything. I'm a lock to him. It's the nicest thing he's ever done." }
  ];
  const hangouts = [
    // 1 · the count
    [LR,
      { n: "He was on the cold dryer with his back against the wall and his headphones round his neck, and when she came in he didn't say hello, he looked at her the way you look at a word you've written to make sure it's spelled right." },
      { s: 'haechan', f: 'neutral', t: "Hands. Two. Feet. Two. Face. One. Hair, a lot, that's fine." },
      ...importCheck,
      { n: "He said it flat, the way he said everything that mattered, so it would slide past if she wanted it to. She didn't want it to. She felt it land somewhere under her ribs and stay there, warm, like the dryer's breath." },
      { choose: [
        { t: "(Hold out your hands, palms up, so he can count them properly.)", notes: 3, then: [
          { n: "He looked at them for a long moment. Then he put his own over them, not holding, just laid there, the weight of them, and counted out loud in two languages, very slowly." },
          { s: 'haechan', f: 'neutral', t: "{.Hana. Two. Set. Four..}" },
          { n: "All the way to ten. Then he took his hands back, and the place where they'd been went cool." },
          { s: 'haechan', f: 'happy', t: "Ten. Checks out. Same as yesterday." },
          { s: 'solar', f: 'smirk', t: "What was it the day before?" },
          { s: 'haechan', f: 'neutral', t: "Ten. You've had a very stable week. I'm proud of you." }
        ] },
        { t: "You can stop counting. I'm not going anywhere.", notes: 2, then: [
          { s: 'haechan', f: 'serious', t: "I know. I'm not counting because I think you're going. I'm counting because I like the number." },
          { n: "The dryer turned. He counted her again anyway, with his eyes, and didn't pretend he wasn't." }
        ] }
      ] }
    ],
    // 2 · the dryer in the loop
    [LR,
      { n: "The empty dryer was running, thumping softly on the turn, and he had the sampler from the command room on his knees with a cable going into his laptop and a cheap little microphone taped to the dryer door with silver tape.", sfx: 'rattle' },
      { s: 'haechan', f: 'smirk', t: "Don't move. Don't breathe. Breathe a little. Not like that. Okay, like that's fine." },
      { n: "She stood very still in the doorway with the hall light behind her and listened to the room listen to itself: the dryer's thump, the fluorescent hum, the rain or the not-rain against the little back window, and under it, if she stopped breathing, the two of them." },
      { s: 'haechan', f: 'neutral', t: "Every room's got a sound when there's nobody in it. And a different one when there's somebody. I'm collecting the second kind." },
      { choose: [
        { t: "(Tap a rhythm on the dryer lid. Quietly.)", notes: 3, then: [
          { n: "He went very still. Then he turned the gain up a fraction with one finger without looking at it and let her play, three bars, four. When she stopped he saved the file, and tilted the screen away before she could see what he'd called it.", sfx: 'click' },
          { s: 'solar', f: 'neutral', t: "What's it called?" },
          { s: 'haechan', f: 'smirk', t: "Untitled. They're all untitled. This one's untitled with a capital letter." }
        ] },
        { t: "What does it sound like with me in it?", notes: 2, then: [
          { s: 'haechan', f: 'neutral', t: "Busier. Warmer. A little out of tune. In a good way. The good way's my favorite way." }, // Dec 13 2026 (Kat's answers) (American spelling)
          { s: 'solar', f: 'neutral', t: "Out of tune." },
          { s: 'haechan', f: 'neutral', t: "A little. That's why it's worth the tape. In tune I can get anywhere." }
        ] }
      ] }
    ],
    // 3 · the can system
    [LR,
      { n: "Two cans on the dryer lid, side by side, the way he always set them, labels facing out.", sfx: 'can' },
      { ifAfter: '10/20', then: [
        { n: "Hot ones. The machine on the strip had switched to hot sometime in October without telling anyone, and he'd taken it personally, and then taken two." }
      ], else: [ { ifAfter: '6/1', then: [
        { n: "Cold ones, sweating rings onto the lid. The machine on the strip had gone over to summer and he'd celebrated by buying the one with the most dangerous colors on it." } // Dec 13 2026 (Kat's answers) (American spelling)
      ], else: [
        { n: "One hot, one not, because the machine on the strip was halfway between seasons and so, he said, was he." }
      ] }] },
      { s: 'haechan', f: 'neutral', t: "System's simple. I get two. One's mine. One's for whoever comes in. You're always whoever comes in. It's a very exclusive system." },
      { choose: [
        { t: "(Take yours. Hold it till it isn't hot. The rule.)", notes: 3, then: [
          { n: "She held it in both hands until it was just warm, the way she'd done in April, and he watched her do it, and didn't drink his either, so they sat there holding two cans going cold together like it was a contest nobody wanted to win." },
          { s: 'haechan', f: 'neutral', t: "They're for drinking, you know. It's on the can. There's a little picture." },
          { s: 'solar', f: 'smirk', t: "You first." },
          { n: "Nobody went first." }
        ] },
        { t: "What if somebody else came in first?", notes: 2, then: [
          { s: 'haechan', f: 'smirk', t: "Then I'd drink both and act surprised. I've practiced the face. Want to see the face?" }, // Dec 13 2026 (Kat's answers) (American spelling)
          { n: "He did the face. It was a terrible face. She laughed so hard she had to sit on the floor." }
        ] }
      ] }
    ],
    // 4 · the receipts
    [LR,
      { n: "He had tonight's receipt flattened on his knee and was writing the date on it in pen, small, in the corner, the way he did every night, the konbini's faded ink underneath: *barley tea. gum.*", sfx: 'scratch' },
      { ifAfter: '12/1', then: [
        { n: "The pile had stopped fitting in the box sometime in the autumn. He'd got a second box. It said SHOES on the side. There were no shoes." }
      ] },
      { s: 'haechan', f: 'neutral', t: "Every night since April. It's not a diary. A diary has feelings in it. This has barley tea." },
      { s: 'haechan', f: 'neutral', t: "...Some nights it has two barley teas. Those are the ones with feelings in them." },
      { choose: [
        { t: "(Read tonight's over his shoulder.)", notes: 3, then: [
          { n: "*Barley tea ×2.* And the date. And under it, very small, in pen, where the receipt had a blank strip at the bottom: {.*her.*.} He folded it before she could be sure she'd read it right, and put it in his pocket, and didn't look at her for a while." },
          { s: 'haechan', f: 'flustered', t: "...That's a typo." },
          { s: 'solar', f: 'smirk', t: "In pen." },
          { s: 'haechan', f: 'flustered', t: "The worst kind. Can't be helped. It's in the record now." }
        ] },
        { t: "Can I have one? Any one.", notes: 2, then: [
          { s: 'haechan', f: 'slight-surprise', t: "...You want a receipt." },
          { s: 'haechan', f: 'neutral', t: "Okay. Not tonight's. You get tonight's when it's old. That's the rule. I just made the rule." },
          { s: 'solar', f: 'neutral', t: "When's it old?" },
          { s: 'haechan', f: 'smirk', t: "When there's a newer one on top of it. So, tomorrow. It's not a long wait. I just like having a rule." }
        ] }
      ] }
    ],
    // 5 · two words
    [LR,
      { n: "He was teaching her rain. That was how he put it. Not the word for rain, she had that in three languages, but the words for kinds of it, the way he'd picked them up in two lives, on two sides of a sea." },
      { ifAfter: '6/1', then: [
        { ifBefore: '7/20', then: [
          { n: "It was the rainy season, so there was a lot of material. The back window was running with it.", sfx: 'drip' }
        ] }
      ] },
      { s: 'haechan', f: 'neutral', t: "*Bo-seul-bi.* That's the soft one. Barely there. You don't open an umbrella for it. You let it happen." },
      { s: 'haechan', f: 'smirk', t: "In Syracuse they don't have a word for it. They have 'ugh'. One word for every weather. It's very efficient." },
      { choose: [
        { t: "(Say it back to him. Bo-seul-bi.)", notes: 3, then: [
          { n: "She said it." },
          { s: 'haechan', f: 'neutral', t: "Again. Softer in the middle. It's rain, not a parking ticket." },
          { n: "She said it again. On the third time he stopped correcting her and just listened, with his chin on his fist, like he was recording it somewhere she couldn't see." }
        ] },
        { t: "Teach me the one for when it won't stop.", notes: 2, then: [
          { s: 'haechan', f: 'serious', t: "*Jang-ma.* That's a season. {_That's when it's decided to stay._}" },
          { n: "He heard himself say it. He looked at the window instead of her." },
          { s: 'haechan', f: 'neutral', t: "...Bad word. Pick a different one." },
          { s: 'solar', f: 'neutral', t: "The one for when the sun's still out." },
          { s: 'haechan', f: 'smirk', t: "*Yeo-u-bi.* Fox rain. Sun's out and it rains anyway. Somewhere a fox is getting married. That one you can keep." }
        ] }
      ] }
    ],
    // 6 · asleep on the dryer
    [LR,
      { n: "He was asleep. On the warm dryer this time, which was against every rule of the system, curled on his side with his hoodie for a pillow and his headphones still on, a little crooked, something going round in them very faintly." },
      { n: "She'd hardly ever seen him asleep in this life, not like this, with the lights on. In the others, yes, more than once, never for long. Here he slept like somebody who'd decided it was safe, and she stood in the doorway a long moment, deciding not to wake him, and then not deciding anything." }, // Dec 13 2026 (Kat's answers) (true on paths where she's already slept beside him)
      { choose: [
        { t: "(Put your cardigan over him and sit on the cold dryer till he wakes.)", notes: 3, then: [
          { n: "He woke after twenty minutes all at once, the way he did, and found the cardigan, and found her, and looked at her a long time." },
          { ifRomance: 'haechan', then: [
            { n: "Then he reached out without sitting up and hooked two fingers in her sleeve and pulled, gently, and she let herself be pulled, down onto the warm metal beside him, the dryer turning under them both, his face in her hair, his voice wrecked with sleep." },
            { s: 'haechan', f: 'neutral', t: "{.Don't let me sleep through you..}" },
            { n: "She didn't." }
          ], else: [
            { s: 'haechan', f: 'flustered', t: "...How long have you been there. Don't answer that. Don't tell anyone. This is the night version of me. He doesn't exist.", cutin: 'flustered' } // Dec 12 2026 (Kat): cut-in
          ] }
        ] },
        { t: "(Take one earbud out and listen.)", notes: 2, then: [
          { n: "It was the loop. The room's sound. And somewhere under it, quiet, very low in the mix where you'd only hear it if you'd been in the room, a breath held in a doorway and then let go.{|} Hers." },
          { n: "He'd told her to breathe a little. Then he'd kept it." }
        ] }
      ] }
    ],
    // 7 · the rota
    [LR,
      { n: "Hanni's rota had them on the midnight check together again. It had started as Tuesdays. It hadn't stayed Tuesdays. It meant walking the dorm's four doors at five to twelve and then sitting at the top of the stairs till the hour went, and he'd brought snacks for it like it was a stakeout.", sfx: 'steps-wood' },
      { ifFlag: 'eqx-kept-hanni', then: [
        { s: 'haechan', f: 'serious', t: "Front, back, side, roof. All shut. I'm putting a tick. Hanni's going to want to see ticks." }
      ], else: [
        { s: 'haechan', f: 'serious', t: "Front, back, side, roof. All shut. I'm putting a tick. Hanni wants ticks." }
      ] },
      { ifFlag: 'eqx-kept-hyein', then: [
        { s: 'haechan', f: 'neutral', t: "Hyein gets a little drawing next to each tick. I've been doing a frog. It's the same frog. I'm saving them up for her." }
      ], else: [
        { s: 'haechan', f: 'smirk', t: "Hyein wants a little drawing next to each tick. I've been doing a frog. She hasn't noticed it's the same frog." }
      ] },
      { choose: [
        { t: "(Draw the frog a hat.)", notes: 3, then: [
          { n: "She drew the frog a hat. He drew it a friend." },
          { n: "By the time {!the red came down!} and the stairwell went quiet as the inside of a shell, the frog had a hat, a friend, a car and a mortgage, and they were both laughing without any sound, foreheads nearly touching over the clipboard, in the stopped dark." }
        ] },
        { t: "Thanks for always taking Tuesdays.", notes: 2, then: [
          { s: 'haechan', f: 'neutral', t: "I don't always take Tuesdays. I take your Tuesdays. Different shift." },
          { s: 'solar', f: 'neutral', t: "What's the difference?" },
          { s: 'haechan', f: 'smirk', t: "Pay's worse. Company's better. I've made my peace." }
        ] }
      ] }
    ],
    // 8 · the game argument
    [LR,
      { n: "They were arguing about Overwatch again. Not playing it, there was nowhere to play it here, but the argument didn't need the game, the argument had been going since Syracuse and it was self-sustaining now." },
      { s: 'haechan', f: 'smirk', t: "Widow's the only real hero. Everyone else is a support for my career." },
      { s: 'haechan', f: 'neutral', t: "...Kiriko's fine. Kiriko's great. Kiriko saved my life once a match. I'm not saying it louder than that." },
      { choose: [
        { t: "Say it louder.", notes: 3, then: [
          { s: 'haechan', f: 'flustered', t: "Kiriko's great. {^*The person who plays her*^} is great. That's louder. That's as loud as it goes. The dryer's louder than that." },
          { s: 'solar', f: 'laughing', t: "The dryer's off." },
          { s: 'haechan', f: 'flustered', t: "Then it was the loudest thing in the room. Enjoy it. It's not coming back." }
        ] },
        { t: "You'd be nothing without your support.", notes: 2, then: [
          { s: 'haechan', f: 'neutral', t: "...Yeah. Not just in the game. Don't make me say the rest." }
        ] }
      ] }
    ],
    // 9 · the back door
    [LR,
      { n: "He'd propped the laundry room's back door open on a brick and was sitting on the step with his feet in the yard, in the dark, looking at nothing, and he moved over without looking up so there was exactly enough step for two.", sfx: 'creak' },
      { ifAfter: '11/15', then: [
        { ifBefore: '3/1', then: [{ n: "It was cold enough that their breath went up together in one cloud. Neither of them suggested going in." }] }
      ], else: [ { ifAfter: '10/1', then: [
        { n: "The night had an edge on it, leaf smoke and the river, the first cold coming up off the yard." }
      ], else: [
        { n: "The night was warm and smelled of somebody's cut grass and the river." }
      ] }] },
      { s: 'haechan', f: 'neutral', t: "In Syracuse I sat on the back porch like this. At the house. Every party, sooner or later, there I was. Same posture." },
      { s: 'haechan', f: 'neutral', t: "In Incheon it was the back step by the garden. Till your father came out and said *in*. One word. I went in." },
      { choose: [
        { t: "Which one was better?", notes: 2, then: [
          { s: 'haechan', f: 'serious', t: "This one. This step. Don't tell either house." },
          { s: 'solar', f: 'smirk', t: "They'd be hurt." },
          { s: 'haechan', f: 'neutral', t: "The porch would get over it. The step holds a grudge. It's a very Incheon step." }
        ] },
        { t: "(Lean your shoulder against his and say nothing.)", notes: 3, then: [
          { n: "He let her. He didn't lean back, exactly; he just stopped holding himself up quite so carefully, and they sat there with their shoulders touching until the yard light timed out and left them in the dark, and neither of them reached to wave it on.", sfx: 'click' }
        ] }
      ] }
    ],
    // 10 · folding
    [LR,
      { n: "He was folding her laundry. Hers. She knew it was hers because it was her laundry, in a basket she'd left on the cold dryer, and he was folding it badly, and with great confidence." },
      { s: 'haechan', f: 'smirk', t: "You left it. It's a public room. This is a public service." },
      { s: 'solar', f: 'neutral', t: "That's a sock. You've folded a sock." },
      { s: 'haechan', f: 'neutral', t: "It's a sock now. Ten seconds ago it was a mystery. You're welcome." },
      { s: 'haechan', f: 'neutral', t: "Both of me can fold a T-shirt in the dark in four seconds. Different reasons. Don't ask which reasons." },
      { choose: [
        { t: "Those are my— give me those.", notes: 2, then: [
          { ifRomance: 'haechan', then: [
            { n: "He held them up out of reach, which was unfair, and she climbed him for them, which was worse, and somewhere in the middle of it the folding stopped being folding and the basket went over and nobody picked it up for a while.", sfx: 'thud' }
          ], else: [
            { s: 'haechan', f: 'flustered', t: "I didn't look. I folded them with my eyes shut. That's a skill. I'm putting it on a résumé." }
          ] }
        ] },
        { t: "(Fold the next one, better, right beside him.)", notes: 3, then: [
          { n: "She folded it in three seconds, properly, the Alpha Phi way, and set it on top of his lopsided pile, and he looked at it, and at her, and refolded his whole pile to match without a word." }
        ] }
      ] }
    ],
    // 11 · the parents' year
    [LR,
      { ifAfter: '8/26', then: [
        { ifAfter: '9/23', then: [ { ifBefore: '11/23', then: [
          { n: "The laundry room had been tidied the way a man tidies a room he doesn't live in: every bottle turned label-out, the lint trap emptied, the dryer door left open at very nearly ninety degrees. Taejoon's way. Taejoon hadn't done it. He hadn't walked the dorm at night since the mothers went." },
          { s: 'haechan', f: 'neutral', t: "Appa used to do a walk-through. Every night. Locks, then me. He never said anything. I was a lock to him. It was the nicest thing he's ever done." },
          { s: 'haechan', f: 'neutral', t: "...So somebody does it his way till he's doing it again. I'm bad at it. Look at that door. That's eighty-five degrees. He'd know from the hall." }
        ], else: appaWalk }], else: appaWalk }
      ], else: [
        { n: "Somebody had tidied the laundry room. Every bottle label-out. He was sitting in the middle of it looking personally wronged." },
        { s: 'haechan', f: 'neutral', t: "Aigis. She organized it by weight. My system was by vibes. Vibes are a system." } // Dec 13 2026 (Kat's answers) (American spelling)
      ] },
      { choose: [
        { t: "(Mess one bottle up for him. Just one.)", notes: 2, then: [
          { n: "She turned the fabric softener round so its label faced the wall. He looked at it. Then at her." },
          { s: 'haechan', f: 'happy', t: "Thank you. Now it's home." },
          { n: "He said it with enormous feeling. He looked at the bottle for the rest of the night like a man with a secret." }
        ] },
        { t: "Who checks on you, then?", notes: 3, then: [
          { s: 'haechan', f: 'slight-surprise', t: "...You do. Every night you come in here. That's checking. I counted it." }
        ] }
      ] }
    ],
    // 12 · the headphones
    [LR,
      { n: "He put the headphones on her without asking, which wasn't like him, and then sat back and watched her face while she listened, which was." },
      { n: "Ten seconds of something. A chord, a gap, a voice that wasn't a voice yet. Then he took them back, gently, before she could hear the eleventh second." },
      { ifRank: { haechan: 15 }, then: [
        { s: 'haechan', f: 'neutral', t: "That's all you get. That's a new one. You've had your ending. This one doesn't even have a middle." }
      ], else: [
        { s: 'haechan', f: 'neutral', t: "That's all you get. It's not done. You'll get the rest when it's done. Or when I'm brave. Whichever's first. Probably done." }
      ] },
      { choose: [
        { t: "That gap. Leave the gap.", notes: 3, then: [
          { s: 'haechan', f: 'serious', t: "...Yeah. I was going to. Nice to know somebody else hears it too." },
          { n: "He hung the headphones back round his neck and kept one hand on them, as if the gap might get out." }
        ] },
        { t: "Ten more seconds. Please.", notes: 2, then: [
          { s: 'haechan', f: 'smirk', t: "Ten more seconds next week. It's a subscription now. You can't cancel." }
        ] }
      ] }
    ],
    // 13 · the night's question
    [LR,
      { n: "He didn't have anything in his hands tonight. No can, no receipt, no sampler. Just his hands, open on his knees, and him looking at her across the narrow room with the dryer off for once and {_the silence very large_}." },
      { s: 'haechan', f: 'neutral', t: "I'm not going to ask you anything. I want that on record. I'm just going to sit here and want things quietly. It's very restful. You should try it." },
      { ifFlag: 'eqx-from-runners-haechan', then: [
        { n: "In another world he'd asked her for a lot. In this one, she was learning, he'd decided not to ask her for anything at all, and it was somehow the loudest thing in the room." }
      ], else: [ { ifFlag: 'eqx-from-strangers-haechan', then: [
        { n: "In a house in Incheon he'd never once asked her for anything, because he wasn't allowed to. Here he was allowed, and he still didn't, and that was the difference: this time it was his choice." }
      ] }] },
      { choose: [
        { t: "(Sit down next to him and want things quietly too.)", notes: 3, then: [
          { n: "She sat. They wanted things quietly, side by side, for a long time, and it was, she had to admit, very restful, and also the least restful thing she'd ever done." }
        ] },
        { t: "You can ask me things, you know.", notes: 2, then: [
          { s: 'haechan', f: 'serious', t: "I know. That's why I'm not. It's a whole thing. I'll explain it when I've got it worked out. Don't hold your breath. Breathe, actually. I like the sound." }
        ] }
      ] }
    ]
  ];
  hc.hangouts = [...(hc.hangouts || []), ...hangouts];

  // Rank 10+ (late January into February): the wrapped hands, the last month.
  hc.stretchHangouts = [...(hc.stretchHangouts || []),
    [LR,
      { ifBefore: '2/5', then: [
        { n: "His hands were still taped at the knuckles, white tape gone gray at the edges, and he was practicing with a pick anyway, the same four bars, over and over, wincing a little on the stretch and not stopping.", sfx: 'pluck' }
      ], else: [
        { n: "The tape was off his hands, and the new skin across his palms was pink and shiny, and he was practicing with a pick, the same four bars, over and over, wincing a little on the stretch and not stopping.", sfx: 'pluck' }
      ] },
      { s: 'haechan', f: 'neutral', t: "They work. They're ugly. Ugly and working is my whole brand." },
      { choose: [
        { t: "(Take one of his hands and look at it properly.)", notes: 3, then: [
          { n: "He let her. She turned it over in the fluorescent light and looked at the tape and the healing and the calluses from two lives of holding things too hard, and he watched her do it." },
          { s: 'haechan', f: 'neutral', t: "It's fine. {.It held..} That's what it's for." },
          { n: "Very low. He didn't take the hand back until she gave it to him." }
        ] },
        { t: "Play me the four bars.", notes: 2, then: [
          { n: "He played them. Badly, at first. Then less badly. By the tenth time they were the best four bars she'd ever heard in a laundry room.", sfx: 'pluck' },
          { s: 'solar', f: 'smirk', t: "Best four bars I've ever heard in a laundry room." },
          { s: 'haechan', f: 'smirk', t: "That's a very specific category." },
          { n: "He smiled anyway. He played them an eleventh time, for the category." }
        ] }
      ] }
    ],
    [LR,
      { n: "February light, what there was of it, coming in gray through the little back window at the end of the day, and him on the cold dryer with the shoebox of receipts on his knees, not opening it, just holding it." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'haechan', f: 'neutral', t: "I'm not doing anything with them. I'm just making sure they're all still here. It's like counting you, but with paper." },
      { choose: [
        { t: "Are they all still here?", notes: 2, then: [{ s: 'haechan', f: 'neutral', t: "Every one. Every night since April. Not one missing. That's a record. For me, that's a world record." }] },
        { t: "(Sit beside him and hold the other end of the box.)", notes: 3, then: [{ n: "They held it between them, the box, like you'd hold the ends of a rope, and neither of them said what it looked like, and neither of them let go first." }] }
      ] }
    ],
    [LR,
      { n: "He'd fallen asleep sitting up on the floor against the dryer with a pen still in his hand and a receipt on his knee half-dated. The month, a slash, and then nothing." },
      { choose: [
        { t: "(Finish the date for him. Carefully. In your own hand.)", notes: 3, then: [
          { n: "She took the pen out of his fingers and wrote the day after the slash, small, and put the pen back, and he didn't wake, and in the morning there was a receipt on her door with her handwriting on it and his underneath: *ok. this one's ours.*", sfx: 'scratch' }
        ] },
        { t: "(Wake him. Gently. Send him to bed.)", notes: 2, then: [
          { s: 'haechan', f: 'flustered', t: "I was resting my eyes. Both sets. Fine. Going. Walk me to the stairs. That's not an ask, it's a, it's a suggestion." }
        ] }
      ] }
    ]
  ];

  /* ── 3. Late nights (core.js lateNights; at most every third night, rotating with the house) ── */
  const door = (opener, body, bed) => [
    { n: opener },
    { choose: [
      { t: '(Go up.)', notes: 2, then: body },
      { t: '(Go back to bed.)', then: [{ n: bed }] }
    ] }
  ];
  hc.lateNights = [...(hc.lateNights || []),
    { id: 'eqhp-up-roof', after: '5/6', until: '6/23', kind: 'dorm', place: 'Iwatodai Dorm · Roof', time: 'Late Night', music: 'night', bg: 'iwatodaidorm-roof-night',
      scene: door("The door to the roof stairs was propped open with a shoe. One shoe. His. She'd know it anywhere: it had been propped against doors in three cities.",
        [
          { n: "He was lying on his back on the gravel with his hands behind his head and the town spread out red-dark below, waiting for the hour. He didn't sit up. He lifted one hand off the gravel and patted the space beside him twice.", sfx: 'tap' },
          { s: 'haechan', f: 'neutral', t: "Checking you're not out here. You're out here. Okay. Lie down. It's better lying down. Everything's better lying down." },
          { ifFlag: 'eqx-from-runners-haechan', then: [
            { s: 'haechan', f: 'serious', t: "Last roof I was on with you, you went through my hands. I'm not holding your hand tonight. Not because I don't want to. So I can see both of them." }
          ], else: [ { ifFlag: 'eqx-from-strangers-haechan', then: [
            { s: 'haechan', f: 'serious', t: "No roofs in that house. Just the stairs. I like this better. You can see who's coming." }
          ] }] },
          { choose: [
            { t: "(Lie down next to him and watch the town go red.)", notes: 1, then: [
              { n: "At midnight it went. Every light in Iwatodai stopped in place and turned {!the color of a held breath!}, and the river stood still, and he turned his head on the gravel and looked at her instead of at any of it, and said *still here*, and she said *still here*, and that was the whole conversation, and it was enough." } // Dec 13 2026 (Kat's answers) (American spelling)
            ] },
            { t: "(Hold your hands up to the sky so he can see both of them.)", notes: 1, then: [
              { n: "She held them up, both, against the dark, fingers spread. He looked at them a long time. *Two*, he said. *Solid. Okay.* And then he closed his eyes, for the first time all night, and actually rested." }
            ] }
          ] }
        ], "She stood at the bottom of the roof stairs with her hand on the cold rail, listening to the gravel shift once up there as he turned over, and went back to bed, and slept better than she had all week, knowing exactly where he was.") },
    { id: 'eqhp-up-stairs', after: '9/26', until: '11/21', kind: 'dorm', place: 'Iwatodai Dorm · Stairs', time: 'Late Night', music: 'tender', bg: 'iwatodaidorm-stairs-night', events: ['eqx-equinox'],
      scene: door("There was somebody sitting on the stairs between the second floor and the third, in the dark, with their phone screen lighting their face from underneath. She knew the shape of him from the top of the flight.",
        [
          { n: "He was reading the Lee house group chat. Not writing in it. Reading it, scrolling up, all the way back to September, to the messages that had stopped." }, // Dec 13 2026 (review) (Miseon's texts stopped when she was taken on 9/23)
          { s: 'haechan', f: 'sad', t: "Eomma's last one's from before. {.*Did you eat.*.} I used to think that was the least she could say. It was the most." },
          { s: 'haechan', f: 'neutral', t: "...I'm fine. I'm reading. You can sit. You don't have to." },
          { choose: [
            { t: "(Sit one step below him and lean back against his knees.)", notes: 1, then: [
              { n: "She sat. He put the phone face down on the step and rested his chin on the top of her head, very lightly, as he might have on a wall, and at nine minutes to midnight he typed one word into the chat with his thumb over her shoulder and sent it to nobody who could read it. {.*Ate.*.}", sfx: 'set-down' }
            ] },
            { t: "Did you eat?", notes: 1, then: [
              { s: 'haechan', f: 'sad', t: "...No. Thanks for asking. That's twice tonight somebody's asked. You and the phone." },
              { n: "They went down to the kitchen together and she made him rice with an egg on it, badly." },
              { s: 'haechan', f: 'neutral', t: "That egg's been through something." },
              { s: 'solar', f: 'neutral', t: "Eat it." },
              { n: "He ate all of it, slowly, standing up, and washed the bowl after, and stood it upside down on the rack to dry.", sfx: 'plate' }
            ] }
          ] }
        ], "She went back to her room and lay awake with her door open an inch so the light from his phone, on the stairs, came in across the floor, faint, until it went out.") },
    { id: 'eqhp-up-last', after: '2/19', until: '3/3', kind: 'dorm', place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night', music: 'tender', bg: 'iwatodaidorm-laundryroom-night', rank: 10,
      scene: door("The laundry room light was on at one in the morning. It was always on at one in the morning. In a few days it wouldn't be, and she found she'd been coming down the stairs before she'd decided to.",
        [
          { n: "He was there. On the cold dryer, both of them in their coats because the building's heating had given up for the year, the shoebox beside him and two cans on the lid, one for whoever came in." },
          { s: 'haechan', f: 'neutral', t: "You're whoever came in. Still. Whole year. That's three hundred-something nights of being whoever came in. You should get a plaque." },
          { choose: [
            { t: "(Take your can. Hold it till it isn't hot. One more time.)", notes: 1, then: [
              { n: "She held it. He held his. Neither of them drank. The dryer wasn't on, so the room's sound was just the fluorescent hum and the two of them, which, he'd told her once, was the second kind of sound, and the one he'd been collecting all year." }
            ] },
            { t: "I'm going to miss this room.", notes: 1, then: [
              { s: 'haechan', f: 'serious', t: "...Yeah. Me too. It's just a room. It's got a dryer in it. {_I'm going to miss it like a person._}" },
              { ifRomance: 'haechan', then: [
                { n: "He reached over and took her can out of her hands and put it down, and pulled her in by the front of her coat, and kissed her in the cold room for a long time, unhurried, like he was recording it.", sfx: 'set-down' }
              ] }
            ] }
          ] }
        ], "She stood in the hall outside the lit door for a minute, listening to him not doing anything in there, and went back up, and that was the night she didn't go in, and she thought about it afterwards more than some of the nights she did.") }
  ];
})();
