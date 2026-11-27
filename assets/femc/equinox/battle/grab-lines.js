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
    shout: ['Sol! SOL—'],
    rescue: { friend: [['Okay, I’ve got you, I’ve got you. You are never walking in front again.', null]] },
    cry: ['Sol—!'],
    thanks: { friend: [['…Okay. You’re officially my favorite. Don’t tell Hyein.', null]] }
  },
  hyein: {
    shout: ['Sol—!!'],
    rescue: { friend: [['Up up up— are you okay? Your coat’s fine. You’re fine. Okay.', null]] },
    cry: ['Sol, it’s got me—'],
    thanks: { friend: [['I’m not crying. It’s the dark. …Thank you.', null]] }
  },
  yunjin: {
    shout: ['Sol—!'],
    rescue: { friend: [['Got you. Breathe. It doesn’t get you. It doesn’t get any of us.', null]] },
    cry: ['Sunbae—!'],
    thanks: { friend: [['…You came back. Nobody comes back. Thank you.', null]] }
  },
  mitsuru: {
    shout: ['Solar!'],
    rescue: { friend: [['Are you injured? …Good. Stay beside me. That isn’t a request.', null]] },
    cry: ['Solar— keep back!'],
    thanks: { friend: [['…I keep a list. This goes on the good side, for once.', null]] }
  },
  aigis: {
    cry: ['Solar-san. It has my arm.'],
    thanks: { friend: [['Thank you. I did not know I could be afraid. I would like to stand closer to you now.', null]] }
  },
  junpei: {
    cry: ['Whoa whoa WHOA— Solar!'],
    thanks: { friend: [['…Not my best moment. Thanks, partner. Seriously.', null]] }
  },
  yukari: {
    cry: ['Solar—!'],
    thanks: { friend: [['…Okay. Okay. I’m fine. Don’t let go for a second.', null]] }
  }
};
