/* Persona 3: Equinox · the Well's grabs: what people say (Nov 27 2026; Kat: "she could get captured/grabbed and one of the
   characters can save her. Could make for some really good romance moments"). Read by walk.js (its header, "The follower's
   grabs"); loaded just before it on femc-battle.html's Equinox line.
   Per walker id:
     shout   [text]                    when the thing has Solar (they see it and go)
     rescue  { romance, friend }       after they pull her free; each entry [their line, Solar's reply or null]
     cry     [text]                    when the thing has them
     thanks  { romance, friend }       after Solar pulls them free; [their line, Solar's reply or null]
   romance = that link is on its romance route in the game save (practice mode: always friend). A character with no
   romance route has only `friend`. Entries rotate, a random start each page load. Places, never story titles. */
window.EQX_GRAB_LINES = {
  haechan: {
    shout: ['Hey. HEY—', 'Sol—', 'Don’t you touch her—'],
    rescue: {
      romance: [
        ['Got you. …Got you. Don’t do that to me.', null],
        ['I said stay close. I meant close-close.', '…This close?'],
        ['Hand. Give me— there. I’m not letting go of it for a while, so get used to it.', null],
        ['You’re shaking. No, it’s fine. I’m shaking too. We’ll call it even.', null]
      ],
      friend: [
        ['Up. You’re fine. You’re fine, I’ve got your arm.', null],
        ['It doesn’t get to have you. I’ve decided.', null]
      ]
    },
    cry: ['Sol—!', '—it’s got my—'],
    thanks: {
      romance: [
        ['…You came back.', 'Obviously.'],
        ['Don’t look at me like that. I’m fine. …Don’t let go yet.', null]
      ],
      friend: [['…Okay. Okay. Owe you one.', null]]
    }
  },
  jungwon: {
    shout: ['Sunbae—!', 'Let go of her.'],
    rescue: {
      romance: [
        ['Are you hurt. Sunbae. Look at me. …Good.', null],
        ['I’m going to hold your hand until the stairs. That isn’t a question.', '…Okay.'],
        ['I was very calm. I want that on the record. I’m still holding on, though.', null]
      ],
      friend: [
        ['Sunbae. Up. Carefully.', null],
        ['That was very rude of it. I’d like you to stand behind me now, please.', null]
      ]
    },
    cry: ['Sunbae—', 'Don’t— don’t come any— sunbae!'],
    thanks: {
      romance: [['…Thank you. I’ll write it down. Exactly how you looked.', null]],
      friend: [['…Thank you, sunbae. I’m fine. My hands aren’t, but I am.', null]]
    }
  },
  akihiko: {
    shout: ['Solar!', 'Get away from her—'],
    rescue: {
      romance: [
        ['Breathe. With me. In. …There you are.', null],
        ['I’m not letting it near you again. That’s not a promise. It’s a plan.', null]
      ],
      friend: [
        ['You’re okay. You’re okay. On your feet, slow.', null],
        ['Next time it’s me in front. Your call on everything else. Not this.', null]
      ]
    },
    cry: ['Solar, stay back—!'],
    thanks: {
      romance: [['…You shouldn’t have. …I’m glad you did.', null]],
      friend: [['Good reach. …Thanks. I mean it.', null]]
    }
  },
  jihoon: {
    shout: ['Sol!', 'Hey—!'],
    rescue: {
      romance: [
        ['…You okay? Say it. Out loud.', 'I’m okay.'],
        ['I’m not letting go. You can complain about it upstairs.', null]
      ],
      friend: [['Up. There. …That was too close.', null]]
    },
    cry: ['Sol— don’t—'],
    thanks: {
      romance: [['…Worst way to get you to hold my hand. Worked, though.', null]],
      friend: [['…Thanks. Don’t tell anyone I yelled.', null]]
    }
  },
  minji: {
    shout: ['Sol—!'],
    rescue: {
      romance: [
        ['I’ve got you. I’ve got you. I’m not filming this one.', null],
        ['Hold on to me. …No, all the way. There.', null]
      ],
      friend: [['Up. Up. You’re okay. Your light’s still on.', null]]
    },
    cry: ['Sol—!'],
    thanks: {
      romance: [['…You came back for me. Okay. Okay, I’m keeping that.', null]],
      friend: [['…Thanks. I dropped the— never mind. Thanks.', null]]
    }
  },
  shinjiro: {
    shout: ['Oi—!'],
    rescue: {
      romance: [
        ['…Tch. You’re shaking. C’mere.', null],
        ['Don’t let go. I mean it. Not ’cause of it.', null]
      ],
      friend: [['Up. …You’re fine. Keep the light on.', null]]
    },
    cry: ['Get back—!'],
    thanks: {
      romance: [['…Shouldn’t’ve come for me. …Stay there a sec.', null]],
      friend: [['…Yeah. Thanks.', null]]
    }
  },
  hanni: {
    shout: ['Sol! SOL—', 'No. No no no, not her—', 'Hey! Put her DOWN—'],
    rescue: { friend: [
      ['Okay, I’ve got you, I’ve got you. You are never walking in front again.', null],
      ['Look at me. Count my fingers. …Good. Now we’re both okay.', '…Five.'],
      ['I’m going to be very calm about this later. Not now. Now I’m holding your sleeve.', null]
    ] },
    cry: ['Sol—!', 'Don’t let it— Sol, my arm—', 'It’s cold, it’s so cold—'],
    thanks: { friend: [
      ['…Okay. You’re officially my favorite. Don’t tell Hyein.', null],
      ['You came back for me. You always come back for me. …I’m going to cry about it upstairs.', 'Upstairs is fine.']
    ] }
  },
  hyein: {
    shout: ['Sol—!!', 'GET OFF HER—', 'Sol! Sol— hey!'],
    rescue: { friend: [
      ['Up up up— are you okay? Your coat’s fine. You’re fine. Okay.', null],
      ['I hit it. Did you see? I hit it with my whole arm. …Are you okay, though.', '…I saw.'],
      ['Don’t do that. Don’t ever do that. Hold my hand, I don’t care who sees.', null]
    ] },
    cry: ['Sol, it’s got me—', 'It sounds like my mom— Sol, it sounds like—', 'Don’t look at its face, just pull—'],
    thanks: { friend: [
      ['I’m not crying. It’s the dark. …Thank you.', null],
      ['It said my name like she does. …Don’t tell Hanni it got me. Please.', 'I won’t.']
    ] }
  },
  yunjin: {
    shout: ['Sol—!', 'Not her. Not her, you hear me?', 'Let go of her—'],
    rescue: { friend: [
      ['Got you. Breathe. It doesn’t get you. It doesn’t get any of us.', null],
      ['On your feet. Slow. I’m counting you. One. …Good. That’s all of you.', null],
      ['It doesn’t like it when you shove back. Remember that. I’m going to.', null]
    ] },
    cry: ['Sunbae—!', 'Sol, it’s pulling—', 'Don’t leave me down here—'],
    thanks: { friend: [
      ['…You came back. Nobody comes back. Thank you.', null],
      ['I thought that was it. I had the whole thought. …Okay. Walk in front of me.', null]
    ] }
  },
  mitsuru: {
    shout: ['Solar!'],
    rescue: { friend: [['Are you injured? …Good. Stay beside me. That isn’t a request.', null]] },
    cry: ['Solar— keep back!'],
    thanks: { friend: [['…I keep a list. This goes on the good side, for once.', null]] }
  },
  aigis: {
    shout: ['Solar. Hold still.', 'Release her.'],
    rescue: { friend: [
      ['You are intact. I checked twice. I will check again on the stairs.', null],
      ['I will walk on your left now. That is where it came from. That is not a request.', null]
    ] },
    cry: ['Solar-san. It has my arm.'],
    thanks: { friend: [['Thank you. I did not know I could be afraid. I would like to stand closer to you now.', null]] }
  },
  junpei: {
    shout: ['Hey— HEY! Solar!', 'Get your hands off my partner—'],
    rescue: { friend: [
      ['Up you get. You good? You’re good. I am NOT good. But you are.', null],
      ['That’s it, I’m walking point. Don’t argue. …Okay, argue later.', '…Later.']
    ] },
    cry: ['Whoa whoa WHOA— Solar!'],
    thanks: { friend: [['…Not my best moment. Thanks, partner. Seriously.', null]] }
  },
  yukari: {
    shout: ['Solar!', 'Let her go—!'],
    rescue: { friend: [
      ['Hey. Hey. I’ve got you. Breathe, okay? …There.', null],
      ['You scared me so badly. Don’t— just stay where I can see you.', null]
    ] },
    cry: ['Solar—!'],
    thanks: { friend: [['…Okay. Okay. I’m fine. Don’t let go for a second.', null]] }
  },
  // Nov 28 2026 (n28): Ken (walk.js never picks Koromaru for anything).
  ken: {
    cry: ['Solar-san—!', 'It’s got my— I’m okay, I’m okay, just—'],
    thanks: { friend: [
      ['…I wasn’t scared. I was a little scared. Thank you, Solar-san.', null],
      ['Don’t tell Koromaru. He’ll worry. …He already knows, doesn’t he.', 'He knows.']
    ] }
  }
};

/* The Well's small moments (Nov 27 2026; Kat: "lots of moments where there are interactions or events that use the various
   animations"). Read by walk.js ("Small moments"). Per walker id, every key optional:
     trip    [text]               they've just tripped on the rubble (said getting up)
     help    [text]               they're helping whoever tripped up
     laugh   [text]               a drip / a sound made them jump, and they laugh it off
     shh     [text]               whispered when Solar signals for quiet (the one nearest her)
     hand    [[text, reply|null]] romance only: at the worst of the dread, walking at her shoulder, reaching for her hand
     after   { romance, friend }  after a fight: [line, Solar's reply or null] (romance: said to her)
   Same rules as above: places not story titles; romance from the save's route (practice mode: friend). */
window.EQX_WALK_LINES = {
  haechan: {
    trip: ['I meant to do that.', 'Nobody saw that. Sol didn’t see that.'], help: ['Up. Look where you’re going.', 'Gotcha. Floor’s lying again.'],
    laugh: ['…Water. It’s water. Cool. Great.', 'I’m not jumpy. That was a stretch.'], shh: ['…Yeah. I hear it.'],
    hand: [['Give me your hand. Not because I’m scared. Shut up.', null], ['Here. …There. That’s better. For me, I mean.', null]],
    after: { romance: [['You okay? Show me. …Okay.', 'I’m fine.'], ['Stop doing the brave face. I can see it from here.', null]], friend: [['Not bad. Not good either. Not bad.', null]] }
  },
  jungwon: {
    trip: ['…That step wasn’t there a second ago.', 'I’m fine. Please don’t look at me.'], help: ['Take my arm. Carefully.', 'Here. The floor’s uneven, sunbae.'],
    laugh: ['…Water. I knew that. I’d like that noted.'], shh: ['…Understood.'],
    hand: [['May I? …Thank you. I’ll let go when we’re out.', 'Don’t.'], ['Your hand’s cold. I’ll keep it for a while.', null]],
    after: { romance: [['Are you hurt anywhere? Tell me the truth, sunbae.', 'Nowhere that matters.']], friend: [['That went well. Better than the last one.', null]] }
  },
  akihiko: {
    trip: ['Ha. Bad footing. Keep moving.'], help: ['Up you get. Good.', 'Hand. There.'],
    laugh: ['…Water. Right. Still a good reaction time.'], shh: ['…Got it.'],
    hand: [['Stay right here. I want to know where you are.', null], ['Hand. I’m not asking. …Okay, I’m asking.', null]],
    after: { romance: [['You fought well. You also scared me. Both.', null]], friend: [['Good fight. Again tomorrow.', null], ['Your guard dropped twice. Watch that.', null]] }
  },
  jihoon: {
    trip: ['…Ow. Don’t.', 'Floor’s rude.'], help: ['Up. You good?'], laugh: ['…Ha. Just water. Obviously.'], shh: ['…Okay.'],
    hand: [['C’mere. Closer. I don’t like how quiet it is.', null]],
    after: { romance: [['You okay? Say it out loud.', 'I’m okay.']], friend: [['…That was a lot. You good?', null]] }
  },
  minji: {
    trip: ['Ow. That’s going in the outtakes.'], help: ['Here. I’ve got you.'], laugh: ['…Water. My heart’s doing a whole thing.'], shh: ['…Mm.'],
    hand: [['Can I hold on? Just till the next door.', 'Hold on as long as you want.']],
    after: { romance: [['I wasn’t filming. I was watching you. Different.', null]], friend: [['Okay. Okay. We’re okay.', null]] }
  },
  shinjiro: {
    trip: ['Tch.'], help: ['Up.', 'Watch your feet.'], laugh: ['…Water. Tch.'], shh: ['…Yeah.'],
    hand: [['…Here. Don’t make it a thing.', null]],
    after: { romance: [['…You alright? Good. Eat something when we’re out.', null]], friend: [['Done. Let’s go.', null]] }
  },
  hanni: {
    trip: ['I’m okay! I’m okay. The floor started it.', 'Nobody tell Hyein. She’ll do an impression.'], help: ['Up up. You okay?', 'Here. Hold on to me, I’m very sturdy.'],
    laugh: ['Oh my god. It’s WATER. I’m going to scream.', '…That was a drip. I knew. I was being careful on purpose.'], shh: ['…Okay. Okay.', '…I’m not breathing. Look. Not breathing.'],
    after: { friend: [['We’re so good at this. We’re terrified, but we’re so good at this.', null], ['Is everyone here? Count. …Okay. Okay, good.', null]] }
  },
  hyein: {
    trip: ['Don’t laugh. Don’t you dare laugh.', 'That was a dance move. That was choreography.'], help: ['Grab on. Got you.', 'Up! Up. I’ve got your hand.'],
    laugh: ['…I knew it was water. I knew.', 'I screamed a little. Inside. Nobody heard it.'], shh: ['…Sorry. Shh.', '…Mm-hm. Shutting up.'],
    after: { friend: [['Did you see me? Tell me you saw me.', 'I saw you.'], ['My hands are doing a thing. They’ll stop. …They’ll stop.', null]] }
  },
  yunjin: {
    trip: ['…I’m fine. Keep going.', 'That step wasn’t there. I’m writing that down.'], help: ['Here. Up.', 'Hand. I’ve got you.'],
    laugh: ['…It’s the drips. It’s always the drips.', '…Tide noise. It sounds like the tide. It isn’t.'], shh: ['…', '…Counting. Go.'],
    after: { friend: [['Still here. All of us. Good.', null], ['Five, six, seven— everybody. Okay. Keep moving.', null]] }
  },
  mitsuru: {
    trip: ['…That was undignified. Move on.'], help: ['Take my hand. Carefully.'], laugh: ['…Condensation. Of course.'], shh: ['…Quietly, everyone.'],
    after: { friend: [['Well done. Let’s not linger.', null]] }
  },
  aigis: { trip: ['…My balance is fine. The floor was not where it was.'], help: ['Please hold on to me.'], laugh: ['That was water. I have logged it.'], shh: ['…Silent mode.'], after: { friend: [['All units accounted for.', null]] } },
  junpei: { trip: ['I’m good! I’m good. That was a slide. Safe at home.'], help: ['Whoa, easy, I got you.'], laugh: ['HAH. Water. Totally knew that.'], shh: ['…Shutting up. Shutting up.'], after: { friend: [['Did you see that? Tell me you saw that.', null]] } },
  yukari: { trip: ['Ow. …Don’t. I saw you about to say something.'], help: ['Hey. Up. You okay?'], laugh: ['…Ugh. Water. Of course.'], shh: ['…Okay.'], after: { friend: [['Okay. That one was close.', null]] } },
  ken: { trip: ['I’m okay! I just— my shoe.'], help: ['Here, Solar-san. Hold my arm.'], laugh: ['…That was only water. I knew. Koromaru knew first.'], shh: ['…'],
    after: { friend: [['Was that okay? I think that was okay.', 'That was good, Ken.']] } }
};
