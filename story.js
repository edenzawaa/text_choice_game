



// story.js
export const dialogTree = {
    start: {
      id: "start",
      text: "Hello welcome to the my super cool game :D you can make choices and see what happens next. Are you ready to start?",
      responses: [
        { text: "Yes, let's start!", next: "entry" },
      ],
    },
    entry: {
      id: "entry",
      text: "you woke up from a long afternoon nap and is feeling a little hungry.",
      responses: [
        { text: "check the kitchen ", next: "kitchen" },
        { text: "order takeout", next: "takeout" }
      ],
      img: "images/entry.jpeg",
      audio: "audios/cat.mp3"
    },
    kitchen: {
      id: "kitchen",
      text: "You enter the kitchen and see a delicious cake on the table (you wondered who made it).",
      img: "images/kitchen.jpeg",
      responses: [
        { text: "Eat the cake", next: "cake" },
        { text: "Leave it alone", next: "leaveCake" }
      ],
    },
    cake: {
      id: "cake",
      text: "You eat the cake and feel very happy.",
      responses: [
        { text: "Continue", next: "event2" }
      ],
    },
    leaveCake: {
      id: "leaveCake",
      text: "You leave the cake alone and feel a bit sad.",
      responses: [
        { text: "Continue", next: "event2" }
      ],
    },
    takeout: {
      id: "takeout",
      text: "You order takeout and wait for it to arrive.",
      responses: [
        { text: "Wait for the food", next: "waitForFood" }
      ],
    },
    waitForFood: {
      id: "waitForFood",
      text: "The food arrives, and you enjoy a delicious meal.",
      responses: [
        { text: "Continue", next: "event2" }
      ],
    },
    event2: {
      id: "event2",
      text: "Afterwards you feel a bit bored and don't know what to do.",
      responses: [
        { text: "Scroll tiktok", next: "scrolltiktok" },
        { text: "idk read a book or something?", next: "readBook" }
      ],
    },
    readBook: {
      id: "readBook",
      text: "Okay okay what the heck you dont even like reading books.",
      responses: [
        { text: "I dont know isnt that the option you gave me??", next: "argument" },
        { text: "Im feeling smart today what are you gonna do about it", next: "argument" },
      ],
    },
    scrolltiktok: {
      id: "scrolltiktok",
      text: "You found some funny videos and was entertained for a while.",
      responses: [
        { text: "Continue", next: "event3" }
      ],
    },

    argument: {
      id: "argument",
      text: "WELL WHY DID YOU CHOOSE IT THEN??",
      responses: [
        { text: "I was curious", next: "moreArguing" },
        { text: "dont blame me if youre the one who put it there", next: "youWinArgument" }
      ],
    },
    moreArguing: {
      id: "moreArguing",
      text: "Hmm I guess you have a point well you do still want to read a book?",
      responses: [
        { text: "Nah Im over it now", next: "event3" },
        { text: "yes bring out your finest piece of literature you culture unappreciative monkey ", next: "reply" },
      ],
    },
    youWinArgument: {
      id: "youWinArgument",
      text: "fine fine you win this time but next time you better choose wisely.",
      responses: [
        { text: "Continue", next: "event3" }
      ],
    },
    reply: {
      id: "reply",
      text: "wow I have feelings too yk 😢 fine here you can read through this if you SOO desperately wish to do it",
      responses: [
        { text: "Continue", next: "readingTheBook" }
      ],
    },
    readingTheBook: {
      id: "readingTheBook",
      text: `
             `,
      responses: [
        { text: "What the fuck is that the whole harry potter collection or what", next: "reply2" }
      ],
    },
    reply2: {
      id:"reply2",
      text:"well almost actually this is only the first chapter of the book",
      responses: [
        { text: "and you put it all here??", next:"reply3"}
      ],
    },
    reply3: {
      id: "reply3",
      text: "muehehehhe yes it almost crash my computer when i looked up the whole collection online to copy it here",
      responses: [
        { text: "all that just for me to skip through it all ey dumbass ", next:"reply4"},
        { text: "you sure put a lotta efforts didnt you", next:"subReply3"}
      ]
    },
    reply4: {
      id: "reply4",
      text: "But didnt you said you wanted to read :(",
      responses: [
        { text: "I lied ", next:"reply5"},
        { text: "I was just kidding ofc i read through it", next:"subReply3"}
      ]
    },

    reply5: {
      id: "reply5",
      text: "awh man okay well just so yk I put alotta time into this like my whole afternoon and stuffs",
      responses: [
        { text: "I dont care >:( ", next:"reply6"}
      ]
    },
    reply6: {
      id: "reply6",
      text: "You really mean im rapidly approaching your location right now.",
      responses: [
        { text: "Uh what", next:"reply7"}
      ],
      audio: "evil.mp3"
    },
    reply7: {
      id: "reply7",
      text: "FIND A PLACE TO HIDE. HE IS COMING",
      responses: [
        { text: "Bathroom", next:"Bathroom" },
        { text: "Under the bed", next:"underBed" },
        { text: "Behind the curtains", next:"behindCurtains" },
      ],
      defaultResponse: { text: "You didnt pick a place to hide HE has arrived", next: "HeArrives" },
    },
    Bathroom: {
      id: "Bathroom",
      text: "You hide in the bathroom and hold your breath. You hear the door open and footsteps inside.",
      responses: [
        { text: "Wait for him to leave", next: "reply8" }
      ],
    },
    underBed: {
      id: "underBed",
      text: "You hide under the bed and try to stay quiet. You hear footsteps approaching.",
      responses: [
        { text: "Stay quiet", next: "reply8" },
      ],
    },
    behindCurtains: {
      id: "behindCurtains",
      text: "You hide behind the curtains and hope he doesn't notice you. You hear him moving around the room.",
      responses: [
        { text: "Stay still", next: "reply8" }
      ],
    },
    reply8: {
      id: "reply8",
      text: "You hear him searching around the room, but he doesn't find you. After a while, he leaves the room.",
      responses: [
        { text: "Continue", next: "reply9" }
      ],
    },
    reply9: {
      id: "reply9",
      text: "You wait to make sure he is gone, then you come out of your hiding place. Then you suddenly hear the narrator's voice saying: 'you know i can hear your thoughts too right'",
      responses: [
        { text: "what?? ", next: "reply10" },
      ],
    },
    reply10: {
      id: "reply10",
      text: "You see him standing at the door way staring back at you with a cold grin on his face. Then He Launches himself at you",
      responses: [
        { text: "TRY TO DODGE??", next: "dodge" },
        { text: "Just accept your fate", next: "end2"}
      ]
    },
    dodge: {
      id: "dodge",
      text: "You try to dodge but he is too fast. He catches you and you both fall to the ground.",
      responses: [
        { text: "Continue", next: "reply11" }
      ],
    },
    reply11: {
      id: "reply11",
      text: "You struggle to get up but he holds you down. You can feel his breath on your neck.",
      responses: [
        { text: "Scream for help", next: "screamForHelp" },
        { text: "Try to push him away", next: "pushAway" }
      ],
    },
    screamForHelp: {
      id: "screamForHelp",
      text: "You scream for help but no one comes. He laughs and tightens his grip on you.",
      responses: [
        { text: "Continue", next: "end2" }
      ],
    },
    end2: {
      id: "end2",
      text: "You wake up in a cold sweat, realizing it was just a nightmare. You feel relieved but also a bit shaken.",
      responses: [
        { text: "Play again", next: "start" }
      ],
      img: "images/end2.jpeg",

    },
    pushAway: {
      id: "pushAway",
      text: "You try to push him away but he is too strong. He holds you down and whispers in your ear.",
      responses: [
        { text: "What does he say?", next: "whisper" }
      ]
    },
    whisper: {
      id: "whisper",
      text: "I brought sandwiches.",
      responses: [
        { text: "oh i was feeling hungry", next: "reply12" }
      ],
    } ,
    reply12: {
      id: "reply12",
      text: "Yeah i know i made em for you :(",
      responses: [
        { text: "Awh thats sweet of you", next: "reply13" },
        { text: "I dont want your sandwiches", next: "reply14" }
      ],
      audio: "audios/worm.mp3"
    },
    HeArrives: {
      id: "HeArrives",
      text: "You didnt pick a place to hide HE has arrived",
      responses: [
        { text: "Continue", next: "end1" }
      ],
    },
    end1: {
      id: "end1",
      text: "I come to your house and give you kisses and we feel asleep togehter",
      responses: [
        { text: "Play again", next: "start" }
      ],
      img: "images/end.jpeg",
      audio: "audios/worm.mp3"
    },
    subReply3: {
      id: "subReply3",
      text: "yes thank you :)",
      responses: [
        { text: "Continue", next:"event3"}
      ]
    },
    event3: {
      id: "event3",
      text: "Youre still feeling abit hungry and decided to do something",
      responses: [
        { text: "check on the fridge", next: "checkFridge" },
        { text: "go to the store", next: "goStore" },
        { text: "ask your pet cat for food", next: "askCat" }
      ],
    },
    checkFridge: {
      id: "checkFridge",
      text: "You open the fridge and find some leftovers from last night.",
      responses: [
        { text: "Eat the leftovers", next: "eatLeftovers" },
        { text: "Close the fridge", next: "closeFridge" }
      ],
    },
    eatLeftovers: {
      id: "eatLeftovers",
      text: "You eat the leftovers and feel satisfied.",
      responses: [
        { text: "Continue", next: "event4" }
      ],
    },
    closeFridge: {
      id: "closeFridge",
      text: "You close the fridge and feel a bit hungry. Maybe you should go to the store.",
      responses: [
        { text: "Continue", next: "goStore" }
      ],
    },
    goStore: {
      id: "goStore",
      text: "You go to the store and buy some snacks.",
      responses: [
        { text: "Eat the snacks", next: "eatSnacks" },
        { text: "Save them for later", next: "saveSnacks" }
      ],
    },
    saveSnacks: {
      id: "saveSnacks",
      text: "You save the snacks for later after paying for them and return home",
      responses: [
        { text: "Continue", next: "event4" }
      ],
    },
    askCat: {
      id: "askCat",
      text: "You ask your pet cat for food.",
      responses: [
        { text: "Give it up furballs ive seen you hide the goods in your stashes without sharing dont you know if I starve you will starve too", next: "catReply1" },
        { text: "You try to imitate the cat's meows by an attempt that would probably be deemed as an insult to the cat", next: "catReply2" }
      ],
    },
    catReply2: {
      id: "catReply2",
      text: "meow meow meow (Translation: What the hell did you say about my mother??!)",
      responses: [
        { text: "(the cat doesnt seem to want to talk anymore)", next: "event4" }
      ],
    },
  catReply1: {
      id: "catReply1",
      text: "Meow, purrs, meows. (Translation: your mother is a hamster and your father smells of elderberries. Youll never find my stashes and if you starve to death ill just eat you)",
      responses: [
        { text: "wow jeez (the cat doesnt seem to want to talk anymore) ", next: "event4" }
      ],
    },
    eatSnacks: {
      id: "eatSnacks",
      text: "You eat the snacks right infront of the cashier without paying for them (isnt that stealing). Uh oh.",
      responses: [
        { text: "Tries to pay for the snacks", next: "pay4Snacks" }
      ],
    },
    pay4Snacks: {
      id: "pay4Snacks",
      text: "You try to pay for the snacks but the cashier is not happy with you. And he already called the cops. You go to jail :(",
      responses: [
        { text: "Play again", next: "start" }
      ],
    },
    event4: {
      id: "event4",
      text: "On the way home you spot a kid bullying another kid. What should you do",
      responses: [
        { text: "Grab popcorn", next: "popcorn" },
        { text: "Intervene", next: "intervene" },
        { text: "Ignore it", next: "ignore" }
      ],
    },
    ignore: {
      id: "ignore",
      text: "You ignore the scence and go home. Honestly i dont blame you you got more problems to deal with than that kid anyways like yk getting bullied by me instead😈",
      responses: [
        { text: "Try and ill beat your ass", next: "subIgnore" }
      ],
    },
    subIgnore: {
      id: "subIgnore",
      text: "Yes maam 😢",
      responses: [
        { text: "Continue", next: "event5" }
      ],
    },
    Intervene:{
      id: "intervene",
      text: "You decide to intervene and tell the bully to stop. The bully looks at you and says 'What are you gonna do about it?'",
      responses: [
        { text: "Ill bang yo mama kid", next: "bully1" },
        { text: "DAMN yo breath STANK what have you been eating kid", next: "bully2" }
      ],
    },
    bully1: {
      id: "bully1",
      text: "The bully looks confused and says 'What?'. And then he runs away crying. The other kid thanks you for helping him.",
      responses: [
        { text: "No problem heh", next: "event5" }
      ],
    },
    bully2: {
      id: "bully2",
      text: "😢😢I cant afford a trip to the dentist. The bully runs away crying",
      responses: [
        { text: "No problem heh", next: "event5" }
      ],
    },
    popcorn: {
      id: "popcorn",
      text: "You grab some popcorn and watch the scene unfold. The bully pushes the other kid to the ground and laughs.",
      responses: [
        { text: "Continue", next: "subPopcorn" }
      ],
    },
    subPopcorn: {
      id: "subPopcorn",
      text: "Then the bully trips and land on his balls. There goes future bully generations. Yikes, Oh and then his friends laugh at him but then oh oh shit i hes a gooner wait i meant goner(absolutely peak cinematic writing by me) ",
      responses: [
        { text: "What the fuck", next: "event5" }
      ],
    },
    event5: {
      id: "event5",
      text: "You got home feeling tired and ready to go to bed",
      responses: [
        { text: "Go to sleep" , next: "end3"}
      ]
    },
    end3: {
      id: "end3",
      text: "You go to burgers and french fries. The end",
      responses: [
        { text: "Play again", next: "start" }
      ],
    }

  };