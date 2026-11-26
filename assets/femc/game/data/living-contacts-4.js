/* Phone contact cards and ordinary-day invites (2026-11-01), writer 4: ann, haru, kasumi, kuromi, mymelody, rio, saori. Format: core.js FemcLife header (life.js). */
(() => {
  const C = (window.FEMC_GAME_CONTACTS ||= {});
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const inv = (id, o) => { (X[id] ||= {}).dayInvite = o; };

  C.ann = {
    food: 'Crepes, ranked strictly. Soggy loses a whole point.',
    learned: {
      2: 'Grew up as a coat hanger for designer parents. Hates being called "the face."',
      4: "Doesn't let things go anymore. Says it like a warning. It is one.",
      6: 'Calls her best friend every Friday at seven, whether it rings through or not.',
      8: 'Can spot a fake face from across a mall. Mine included.',
      10: 'Forty-one crepes in six months. Would rather come back every time than never leave.'
    }
  };
  inv('ann', {
    ask: ["SOLAR. free later?? fountain. i have opinions about a crepe", "r u busy today!! the mall is being cute at me again ♡", "come to the fountain later?? i'll buy. modeling money ✨"],
    ok:  ["YAY!! fountain ♡ don't be late", "omg yes. best. ur the best"],
    no:  ["nooo ok!! next time ♡", "boo. fine. i'll eat ur share"],
    sad: ["ok the pigeons and i have noticed a pattern. no pressure!! ♡", "it's fine!! i'm ranking crepes without u. it's going terribly"]
  });

  C.haru = {
    hobbies: 'Rooftop gardening. Roasting her own coffee beans.',
    learned: {
      2: "Answers her father's secretary on the second call. Always very polite.",
      4: 'Carries a ring on a chain, not her finger. Knows exactly what the difference means.',
      6: "Wants a café someday. Eight seats, nobody's name over the door.",
      8: 'Has practiced saying no in the mirror. Gets as far as "Father, I."',
      10: "Never hurry the part where it's deciding. Coffee, or anything else."
    }
  };
  inv('haru', {
    ask: ["Good morning! Are you free later? I'll be up on the roof with the tomatoes. 🌱", "I've roasted something new. Would you come up to the roof this afternoon? Fufu.", "The garden would love a visitor today. So would I. Only if you're free. 🌷"],
    ok:  ["Wonderful! I'll save you the good cup. 🌸", "Lovely. I'll pour yours the moment I hear the door."],
    no:  ["That's quite all right! Another day. 🌸", "Of course. The radishes and I will manage. Fufu."],
    sad: ["I seem to have made too much coffee again. Fufu. I'll keep a cup warm anyway.", "The tomatoes asked about you. I told them you're busy. They're very patient. So am I."]
  });

  C.kasumi = {
    hobbies: 'Rhythmic gymnastics. The ribbon is her favorite.',
    learned: {
      2: 'Her feet have known the same landing since she was nine.',
      4: 'Talks about Dr. Maruki, the school counselor, like he fixes everything.',
      6: 'Asks for honest scores, not nice ones. Can always tell which she got.',
      8: 'Thinks the ribbon is a mirror. Says it kindly, then means it.',
      10: "Built a routine out of what her body does when she isn't watching."
    }
  };
  inv('kasumi', {
    ask: ["Senpai! Are you free later? The light at the shrine is going to be perfect! 🎀", "Good morning, Senpai! Will you watch my routine today? Honestly, not nicely!", "Senpai, the stones are dry! Come to the shrine later? It's a sign! 🎀"],
    ok:  ["Yay! I'll save you the good step, Senpai! 🎀", "Thank you! I'll warm up so I'm ready when you get there!"],
    no:  ["That's okay! Next time, Senpai! 🎀", "No problem! I'll practice extra so it's better for you."],
    sad: ["Senpai, I've been practicing to an empty step. It's very quiet! I'm fine! 🎀", "The judge's seat is still free whenever you want it. I'm keeping it clean!"]
  });

  C.kuromi = {
    birthday: { t: '10/31', rank: 8 },
    hobbies: { t: 'Pranks, mostly on Junpei. Romance manga, strictly for research.', rank: 7 },
    learned: {
      2: 'Keeps a grudge notebook. Nobody is supposed to read it. Everybody does.',
      4: 'Reads shoujo manga "for evil research." Roots for the rival, not the heroine.',
      6: "Sits up at night outside My Melody's door. Never tells her.",
      8: "Her birthday falls on Halloween. Insists that means it doesn't count. It counts.",
      10: 'Would rather stand on the stage and lose than hide and never find out.'
    }
  };
  inv('kuromi', {
    ask: ["RIVAL. lounge. tonight. dont be late 🖤", "r u free tonight. i have a plan. its EVIL. its also snacks", "rival meeting later. downstairs. attendance is MANDATORY 💀"],
    ok:  ["heh. PERFECT 💀", "GOOD. bring snacks and ur worst ideas"],
    no:  ["UGH. fine. traitor", "boooo. ur in the notebook now"],
    sad: ["ok thats THREE. ur in the notebook. in pen. (its a small entry)", "whatever. the lounge is fine without u. its fine. its SO fine 🖤"]
  });

  C.mymelody = {
    hobbies: 'Baking, Wednesday evenings in the dorm kitchen.',
    learned: {
      2: 'Has never lost anything but one hair ribbon. It was in her pocket.',
      4: 'Always knows when Kuromi is listening behind the door. Never says so.',
      6: "Stops hearing compliments when they come too often. Says she hears all of mine.",
      8: "Everything she bakes is her mama's recipe. Wonders what hers would taste like.",
      10: 'Made something all her own. It was terrible first. Then it was okay.'
    }
  };
  inv('mymelody', {
    ask: ["Solar-chan! I'm baking tonight. Will you come to the kitchen? I'll save you the flakes!", "Good morning, Solar-chan! The butter is softening for this evening. Are you free?", "Solar-chan, would you come to the kitchen later? Koromaru-kun is already in charge of the floor."],
    ok:  ["Yay! I'll put the kettle on when it's nearly time!", "Oh, good! I'll make the butter extra soft for you."],
    no:  ["That's all right! There'll be a slice on the counter for you.", "Okay! You don't have to carry chairs tonight. Rest, Solar-chan."],
    sad: ["I've been leaving a slice on the counter. It's always gone by morning, so that's nice!", "You must be very busy carrying chairs. I'll keep baking. The kitchen light will be on."]
  });

  C.rio = {
    learned: {
      2: 'Comes to practice at seven. Everyone else comes at eight. She notices.',
      4: "Hears herself say the wrong thing and can't stop the sentence.",
      6: 'Wrote four practice schedules, color-coded. Every one of them started at seven.',
      8: 'Sat on a bench all tournament and called it the best day of her life.',
      10: 'Still right constantly. Says it slower now, and says thank you after.'
    }
  };
  inv('rio', {
    ask: ["senpai. courts later. are you free", "need someone to feed me balls today. that's you. be honest if you can't", "courts after? i'll buy you a drink. a cheap one"],
    ok:  ["good. bring water.", "ok. stretch first. i'll know if you didn't"],
    no:  ["fine. me and the backboard, then.", "ok. rest. you look like you need it"],
    sad: ["that's three. i'm not mad. i'm just keeping score. it's what i do", "the backboard's a terrible partner. it never says anything. just so you know"]
  });

  C.saori = {
    hobbies: { t: 'Writing stories, one line at a time.', rank: 4 },
    learned: {
      2: "Knows which books nobody's borrowed in eleven years. Just likes knowing.",
      4: "Flinches when a room goes quiet, not loud. Quiet means it's about her.",
      6: 'Writes at night with the window open. Read her first page to a cat.',
      8: "Nobody had ever asked what she wants. She'd like to have an answer.",
      10: 'Says a library keeps things in case somebody comes back for them.'
    }
  };
  inv('saori', {
    ask: ["Good morning. The library will be quiet later. Only if you're free. Sorry.", "Would you sit in the library with me this afternoon? We don't have to talk.", "I'm on the desk later. The window chair is free. I'm only describing the chair."],
    ok:  ["Oh! Good. I'll move my bag off the other chair.", "Thank you. I'll try not to watch the door."],
    no:  ["That's alright. Really. Another day.", "Of course. I'm sorry for asking. Oh. Not sorry. Okay."],
    sad: ["I've kept the chair by the window anyway. I always do. I just thought I'd say.", "Sorry. I'll ask less. I won't stop keeping the chair, though."]
  });
})();
