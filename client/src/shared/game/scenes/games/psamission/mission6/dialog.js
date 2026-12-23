export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello Agent, I'm glad you could come. I'm all set to ask the crab you captured a few questions. Are you ready to start?",
            response: [
                {
                    question: "Thanks for waiting, G. Yes, let's ask him some questions.",
                    answer: "This machine should be able to translate the crab's clicking. Let's get started.",
                    frame: "pointing", endFrame: "pullingCord", gameVar: "comeback"
                },
                {
                    question: "How are we going to question it? I don't speak Crab...",
                    answer: "Neither do I, but I made this machine to translate the crab's clicking. It should do the trick. Let's get started.",
                    frame: "pointing", endFrame: "pullingCord", gameVar: "comeback"
                },
                {
                    question: "Can you wait a while longer G? I don't think I'm ready yet.",
                    answer: "No problem. I'm ready when you are, so let me know when you want to begin.",
                    frame: "talking", endFrame: "start", gameVar: "comeback"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again, Agent. Are you ready to begin?",
            response: [
                {
                    question: "Thanks for waiting, G. Yes, let's ask him some questions.",
                    answer: "This machine should be able to translate the crab's clicking. Let's get started.",
                    frame: "pointing", endFrame: "pullingCord"
                },
                {
                    question: "How are we going to question it? I don't speak Crab.",
                    answer: "Neither do I, but I made this machine to translate the crab's clicking. It should do the trick. Let's get started.",
                    frame: "pointing", endFrame: "pullingCord"
                },
                {
                    question: "Can you wait a while longer G? I don't think I'm ready yet.",
                    answer: "No problem. I'm ready when you are, so let me know when you want to begin.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "pointingAtCrab", endFrame: "dazed",
            speak: "Oh bother, the crab is getting away! Quick, Agent! Follow and catch him while I fix up this mess."
        },
        {
            frame: "answering", endFrame: "default2",
            speak: "Oh dear, what a mess. Any luck recovering the crab yet, Agent?",
            response: [
                {
                    question: "He's still on the loose. Any suggestions?",
                    answer: "Try asking around to see if anyone has seen it. It couldn't have gone far.",
                    frame: "lookingOut", endFrame: "start3"
                },
                {
                    question: "I just wanted to quickly make sure you were okay.",
                    answer: "Thank you for asking, Agent. I'm okay; just a little shaken. But you better get back to your mission now.",
                    frame: "lookingOut", endFrame: "start3"
                },
                { question: "Have you figured out what caused the explosion?", answer: 5 }
            ]
        },
        {
            frame: "lookingOut", endFrame: "default2",
            speak: "I have no idea. My inventions hardly ever explode... anymore.",
            response: [
                {
                    question: "Don't give up G. We'll get to the bottom of this.",
                    answer: "Thank you for your support Agent. Best of luck to us both.",
                    frame: "lookingOut", endFrame: "start3"
                },
                { question: "What do you mean by 'hardly ever'?", answer: 6 }
            ]
        },
        {
            frame: "lookingOut", endFrame: "default2",
            speak: "Only about one in five tend to explode. Maybe I should use less jet fuel...",
            response: [
                {
                    question: "Those aren't very good odds, G...",
                    answer: "Well, practice makes perfect, I suppose.",
                    frame: "lookingOut", endFrame: "start3"
                },
                {
                    question: "Well, practice makes perfect I suppose.",
                    answer: "Exactly, Agent. Wise words.",
                    frame: "lookingOut", endFrame: "start3"
                }
            ]
        },
        {
            frame: "answering", endFrame: "default2",
            speak: "I'm afraid I haven't been able to repair the translator yet, Agent. Any luck capturing the crab?",
            response: [
                {
                    question: "I haven't been able to track it down yet.",
                    answer: "Keep searching. Try asking around to see if anyone has seen it.|Best of luck, Agent.",
                    frame: "lookingOut", endFrame: "start3"
                },
                {
                    question: "It ran into the wilderness. What should we do?",
                    answer: "Follow it. When it comes to wilderness survival, you're our best agent!|I'll dispatch reinforcements as soon as possible. Best of luck to you.",
                    frame: "lookingOut", endFrame: "start3"
                }
            ]
        }
    ],
    pengs: [
        {
            frame: ["asking", "agreeing", "greeting"], endFrame: "default1",
            speak: "Did you see that?|Yeah, I think I did.|Oh, hello!",
            response: [
                {
                    question: "Did you see a crab come by this way?",
                    answer: "Yes we did! We saw a crab jump on the ski lift and go up the hill.|What a strange sight... a crab using a ski lift!|Next thing you know, crabs will be wearing clothes and eating pizza!|Now now, let's not get crazy...",
                    frame: ["pointing", "shrugging", "wondering", "calming"], endFrame: "start", gameVar: "crabConvo"
                },
                {
                    question: "What did you see?",
                    answer: "We saw a crab jump on the ski lift and go up the hill.|What a strange sight... a crab using a ski lift!|Next thing you know, crabs will be wearing clothes and eating pizza!|Now now, let's not get crazy...",
                    frame: ["pointing", "shrugging", "wondering", "calming"], endFrame: "start", gameVar: "crabConvo"
                },
                {
                    question: "Oh, I'm sorry to bother you.",
                    answer: "That's OK.",
                    frame: "shrugging", endFrame: "start", gameVar: "pengsConvo", gameValue: 2
                }
            ]
        },
        {
            frame: "greeting", endFrame: "default1",
            speak: "Oh, hello!",
            response: [
                {
                    question: "Did you see a crab come by this way?",
                    answer: "Yes we did! We saw a crab jump on the ski lift and go up the hill.|What a strange sight... a crab using a ski lift!|Next thing you know, crabs will be wearing clothes and eating pizza!|Now now, let's not get crazy...",
                    frame: ["pointing", "shrugging", "wondering", "calming"], endFrame: "start", gameVar: "crabConvo"
                },
                {
                    question: "What did you see?",
                    answer: "Yes we did! We saw a crab jump on the ski lift and go up the hill.|What a strange sight... a crab using a ski lift!|Next thing you know, crabs will be wearing clothes and eating pizza!|Now now, let's not get crazy...",
                    frame: ["pointing", "shrugging", "wondering", "calming"], endFrame: "start", gameVar: "crabConvo"
                },
                {
                    question: "Oh, I'm sorry to bother you.",
                    answer: "That's OK",
                    frame: "shrugging", endFrame: "start", gameVar: "pengsConvo", gameValue: 2
                }
            ]
        },
        {
            frame: ["joking", "laughing"], endFrame: "start",
            speak: "I once saw a house fly.|Did it have wings?"
        },
        {
            frame: ["telling", "answering"], endFrame: "start",
            speak: "I once saw a cat-fish.|Did it catch anything?"
        },
        {
            frame: ["telling", "laughing"], endFrame: "start",
            speak: "I once saw a fish bowl.|Did it manage to get a strike?"
        },
        {
            frame: ["joking", "answering"], endFrame: "start",
            speak: "I once saw an ear-ring.|Did you answer it?"
        }
    ],
    pizza: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, welcome to the Pizza Parlor. What can I get you?",
            response: [
                {
                    question: "Pizza with everything.",
                    answer: "One pizza with the works coming up.",
                    frame: "talking", endFrame: "serve", gameVar: "pizzaType", gameValue: "meat"
                },
                {
                    question: "Candy pizza.",
                    answer: "Just let me flip the Pizzatron 3000, and I'll whip you up one of our famous frozen candy pizzas.",
                    frame: "talking", endFrame: "serve", gameVar: "pizzaType", gameValue: "candy"
                },
                {
                    question: "Seaweed pizza.",
                    answer: "One vegetarian seaweed pizza, coming up.",
                    frame: "talking", endFrame: "serve", gameVar: "pizzaType", gameValue: "veggie"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, is there anything I can get you?",
            response: [
                {
                    question: "No, I'm good thanks.",
                    answer: "Okay come back again.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Is there anything more I can get you?",
            response: [
                {
                    question: "No, I'm good thanks.",
                    answer: "Okay come back again.",
                    frame: "talking", endFrame: "start"
                }
            ]
        }
    ],
    bear: [
        {
            frame: ["laughing", "lookingBack", "callingKlutzy", "holdingKlutzy"], endFrame: "default1", bubble: 4,
            speak: "Well, well, well. What do we have here, Klutzy?|Why, it looks like we've caught a nosy little bird snooping around our cave.|How interesting.|And what's this?|It appears to have brought us a gift. How kind!",
            response: [
                { question: "Who are you? What do you want?", answer: 3 },
                {
                    question: "Hey! Give that back! Let me out of here!",
                    answer: "I don't think so, my fine-feathered friend.",
                    frame: "talking", endFrame: "boasting", bubble: 4
                },
                {
                    question: "So you're the one who's been causing all the trouble.",
                    answer: "Guilty as charged. Have you enjoyed my handiwork?",
                    frame: "talking", endFrame: "boasting", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "You must be the one who's been foiling all my plans. I must say you are a clever bird to have tracked me down...|You must be very curious about what I am doing here on your cold, miserable little island...",
            response: [
                { question: "I'm more than just curious. Polar bears aren't supposed to live on Club Penguin.", answer: 3 },
                { question: "Actually, not really. I'm just here to stop you.", answer: 3 }
            ]
        },
        {
            frame: "talking", endFrame: "fetchingChart", bubble: 4,
            speak: "HAHAHA! Well then, allow me to formally introduce myself..."
        },
        {
            frame: ["titlePage", "northPage", "southPage"], endFrame: "default3", bubble: 3,
            speak: "I am Herbert P. Bear, Esquire...|...formerly of the Arctic Circle...|...and now a prisoner of the frozen snow-ridden landscape you call home.",
            response: [
                {
                    question: "The Arctic Circle? But that's thousands of miles away! How did you get here?",
                    answer: "How indeed! Quite a mystery, isn't it? Listen carefully, because the truth may astound you...",
                    frame: "pointingAtSelf", endFrame: "chapter1", bubble: 3
                },
                {
                    question: "Umm, you made a flipchart?",
                    answer: "Don't interrupt. Now, where was I? Ahh yes...",
                    frame: "pointingAtSelf", endFrame: "chapter1", bubble: 3
                }
            ]
        },
        {
            frame: ["igloosPage", "ideaPage"], endFrame: "default4", bubble: 3,
            speak: "I left my own cold and dismal home many months ago on an iceberg.|It was a dangerous move, but I knew it was the only way to fulfill my greatest dream.|Do you know what that dream was?",
            response: [
                { question: "No, what was it?", answer: 6 },
                { question: "I have a feeling you're about to tell me.", answer: 6 }
            ]
        },
        {
            frame: ["beachPage", "leavingPage"], endFrame: "default5", bubble: 3,
            speak: "To find somewhere warm to live! Somewhere sunny and hot, with sandy beaches and fresh fruit growing everywhere!|I was sick and tired of freezing everyday. So I leapt onto an iceberg and never looked back!",
            response: [
                {
                    question: "But how did you wind up here?",
                    answer: "A great deal of bad luck.",
                    frame: "pointingAtChart", endFrame: "chapter2", bubble: 3
                },
                {
                    question: "How did you survive all those months at sea?",
                    answer: "I survived quite comfortably on kelp and algae actually. A little salty, but delicious nonetheless to a vegetarian like me. And whenever I got thirsty I melted some snow from the iceberg.",
                    frame: "pointingAtChart", endFrame: "chapter2", bubble: 3
                }
            ]
        },
        {
            frame: ["cardsPage", "boredPage", "sleepingPage", "lookoutPage", "islandPage", "rowingPage", "mountainPage"], endFrame: "default6", bubble: 3,
            speak: "I floated adrift and alone for days,|then weeks, then months.|The weather did get warmer,|but there was no sign of land anywhere.|At last, when I had almost given up hope, I spotted an island in the distance.|I rowed with all my might trying to reach it...|...but to my horror, I realized that it was covered in snow, too!",
            response: [
                { question: "You had found Club Penguin!", answer: 8 },
                { question: "I would have thought you'd be happy to be on dry land again...", answer: 8 }
            ]
        },
        {
            frame: ["slippingPage", "tippingPage", "drowningPage"], endFrame: "default7", bubble: 3,
            speak: "I was doing my best to row away,|but then my iceberg tipped!|I was cast into the treacherous waters, helpless, unable to swim...",
            response: [
                {
                    question: "Wait, you can't swim?",
                    answer: "No. Is there an echo in here?",
                    frame: "sulking", endFrame: "chapter3", bubble: 3
                },
                {
                    question: "Hold on a second. You tipped your iceberg? May I ask how you did that?",
                    answer: "How should I know? Icebergs aren't supposed to tip! I have no idea how it happened!",
                    frame: "angry", endFrame: "chapter3", bubble: 3
                }
            ]
        },
        {
            frame: ["remembering", "rescuePage", "driftingPage", "strandedPage", "walkingPage", "penguinsPage", "noisePage", "warningPage", "planning"], endFrame: "default8", bubble: 3,
            speak: "I thought for certain that I was done for. But before I slipped beneath the waves, I was saved by the most unlikely of heroes.|Klutzy, the little crab you captured, heard my cries and came to my rescue.|Being a helpful fellow, Klutzy offered to accompany me. However, my iceberg floated away, and took with it my greatest dream.|I was stuck. Stranded in a strange land that was even colder than my old home.|After exploring a short while, I came upon a strange and noisy place, filled with unusual little birds wearing silly clothes.|These 'penguins' I discovered were quite strange; they couldn't fly, lived in igloos, and seemed to enjoy the cold.|The way they played in the snow was so irritating. I found myself disliking them more and more each day. These little friends of yours bug me.|After being at sea for so long, they were the last thing I wanted to find. But I'm going to do something about it...|I've given up on ever finding a warm place to live, so I shall do the next best thing...",
            response: [
                { question: "What are you talking about?", answer: 10 },
                { question: "You've thought about this for some time, eh?", answer: 10 }
            ]
        },
        {
            frame: ["machinePage", "lodgePage", "bonfirePage"], endFrame: "default9", bubble: 3,
            speak: "Using your own technology, and the resources you were so kind to leave lying around, I have built a mechanical woodchopper.|With it I will chop your cozy little Ski Lodge into a hundred pieces, and build a humongous bonfire that will keep me warm for weeks.|Once the wood is gone, I'll come back for another building. And another after that...",
            response: [
                { question: "But why chop down the Ski Lodge? There are lots of trees in Club Penguin.", answer: 11 },
                { question: "That plan is crazy! Why would you do such a thing?", answer: 11 }
            ]
        },
        {
            frame: ["annoyed", "relaxingPage", "dancingPage", "endPage"], endFrame: "default10", bubble: 3,
            speak: "Like I said, you penguins bug me. Losing your Ski Lodge ought to put a damper on your constant noisy parties.|Then I'll be warm, AND have peace and quiet.|Whoa! How did that get in there? Umm...|Now if you'll excuse me, I have an appointment with a Ski Lodge. Any parting words, my fowl friend?",
            response: [
                {
                    question: "You'll never get away with this!",
                    answer: "Oh yes I will. Nothing can stand in my way. HAHAHA!",
                    frame: "gloating", endFrame: "chapter4", bubble: 3
                },
                {
                    question: "Release me, and the PSA might go easy on you.",
                    answer: "Bold words. You're a brave penguin, I'll give you that. But there's nothing you can do to stop me. HAHAHA!",
                    frame: "gloating", endFrame: "chapter4", bubble: 3
                },
                {
                    question: "Please! Surely there is some other way!",
                    answer: "I'm afraid I've quite made up my mind.",
                    frame: "farewell", endFrame: "chapter4", bubble: 3
                }
            ]
        },
        {
            frame: "farewell", endFrame: "leaving", bubble: 3,
            speak: "Farewell for now. Sit tight; I may even consider letting you go when I return with the wood. Let's go Klutzy!"
        }
    ],
    bearEnd: [
        {
            frame: "grumbling", endFrame: "start",
            speak: "What a time for this thing to break down! Where did I put that manual?"
        },
        {
            frame: "grumbling", endFrame: "start",
            speak: "Blast it! I can't think straight on an empty stomach. I need brain food!"
        },
        {
            frame: "grumbling", endFrame: "start",
            speak: "All those frozen berries and snow cones have given me a brain freeze. I need a hot and spicy seaweed pizza. Curse this cold!"
        },
        {
            frame: "grumbling", endFrame: "start",
            speak: "My stomach is growling so loud, I can't hear myself think!"
        },
        {
            frame: "findingPizza", endFrame: "eating",
            speak: "Well what do you know? A pizza! Some foolish penguin must have dropped it. Finders keepers!"
        },
        {
            frame: "talking", endFrame: "finishedPizza", bubble: 4,
            speak: "Alright! A seaweed pizza! Perfect for a vegetarian like me."
        },
        {
            frame: "talking", endFrame: "complaining", bubble: 4,
            speak: "Oh yuck! Someone put meat on this pizza! Disgusting."
        },
        {
            frame: "talking", endFrame: "complaining", bubble: 4,
            speak: "What in the world? A frozen candy pizza! I HATE FROZEN FOOD!"
        },
        {
            frame: "talking", endFrame: "start", bubble: 4,
            speak: "Ah that's why those pesky penguins like pizza so much. Too bad there isn't MORE. I am starting to think a little better."
        },
        {
            frame: ["thinking", "fixing", "cheering"], endFrame: "slidingAway", bubble: [4, 1, 4],
            speak: "Ah that's why those pesky penguins like pizza so much. I feel much better now.|Ah ha! I think I see what's wrong with this machine.|That fixes it, alright Klutzy-onward!"
        }
    ],
    gEnd: [
        {
            frame: "greeting", endFrame: "hearingPhone",
            speak: "Hello Agent! I heard some commotion and came to see if I could lend a hand. But it looks like you have things under control."
        },
        {
            frame: ["answeringPhone", "handingPhone", "holdingPhone"], endFrame: "puttingAwayPhone", bubble: [1, 1, 3],
            speak: "Hello??|I think it is for you.|Rawr! You've wrecked my machine and my plans. Mark my words: this isn't the end! Rawr!"
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Well that was interesting. I look forward to hearing about all of this in your report. Did you find anything interesting on your journey?",
            response: [
                {
                    question: "Yes, I recovered your plans for the magnet from the Bear's hideaway.",
                    answer: "Oh excellent work Agent! May I have them back?",
                    frame: "askingForPlans", endFrame: "waiting"
                },
                {
                    question: "The bear has a secret hideout in the wilderness. The PSA should investigate now.",
                    answer: "I shall dispatch some agents on jet-pack as soon as possible. Top notch work, Agent. Anything else?",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "Putting hot sauce on a Puffle O has a very...powerful effect on black puffles...",
                    answer: "Really? Fascinating! I will look into your findings. Anything else?",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Well that was interesting. I look forward to hearing about all of this in your report. Did you find anything interesting on your journey?",
            response: [
                {
                    question: "The bear has a secret hideout in the wilderness. The PSA should investigate now.",
                    answer: "I shall dispatch some agents with jet-packs as soon as possible. Top notch work, Agent. Anything else?",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "Putting hot sauce on a Puffle O has a very...powerful effect on black puffles...",
                    answer: "Really? Fascinating! I will look into your findings. Anything else?",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "A lot of things, actually. I'll make sure they're in my report.",
                    answer: "Roger that Agent.|Superb job Agent! You managed to locate the bear's den and stop him before any real damage was done. I'm sure we'll be contacting you again soon.",
                    frame: "talking", endFrame: "leaving"
                }
            ]
        },
        {
            frame: "talking", endFrame: "waiting",
            speak: "May I please have the Magnet plans?"
        },
        {
            frame: "thanking", endFrame: "leavingWithPlans",
            speak: "Thank you Agent. I shall have to be careful in the future. I never imagined my plans could cause so much trouble.|Superb job Agent! You managed to locate the bear's den and stop him before any real damage was done. I'm sure we'll be contacting you again soon."
        }
    ]
};

export const MESSAGES = {
    misc: {
        message1: "You have too many items in your inventory to pick this up. Try combining items to make more room.",
        message2: "It's dark in here. You might need something to help you see.",
        message3: "It would be rude to leave in the middle of a conversation.",
        message4: "You are already here.",
        message5: "Sorry, you can't pick up a tool if you are holding an item.",
        message6: "You can't leave a room while you're still holding an item.",
        message7: "You should put the item you are holding away before picking up another one.",
        message8: "This item is not going to help here."
    },
    inventory: {
        message1: "An empty slot.",
        message2: "It would be best to put this back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles won't help you right now.",
        message5: "There seems to be enough light here already.",
        message6: "Wow, that is one spicy 'O' berry!",
        message7: "Excellent work! You now have a very handy grappling hook.",
        message8: "You have enough berries in your inventory, better leave the rest in the bag.",
        message9: "One spicy berry is more than enough.",
        message10: "The Spy Phone transporter function must have been damaged in the fall.",
        message11: "Coat the entrire bag in hot sauce!? What if you coated just one berry?"
    },
    behindLodge: {
        message1: "Looks like Herbert didn't see you sneaking up.",
        message2: "Herbert probably doesn't want any frozen berries.",
        message3: "Seeing what this did to the puffle, it would be a good idea not to give one to anyone else.",
        message4: "Looks like Herbert's broken Wood Chopping Machine."
    },
    cave: {
        message1: "You can't reach anything while you're trapped inside the cage. Try something else.",
        message2: "A comfortable bed for puffles... and now a crab.",
        message3: "The crab must use this for excercise.",
        message4: "This chair doesn't look very comfortable.",
        message5: "A broken electromagnet control box.",
        message6: "An empty jerry can.",
        message7: "Wonder where this gear came from?",
        message8: "Better not touch this - it might make the cage fall again.",
        message9: "These are the plans G lost. He will probably want them back.",
        message10: "You can't reach anything trapped inside this cage.",
        message11: "A very crude map of Club Penguin.",
        message12: "There is a big pile of snow blocking the door.",
        message13: "Careful where you feed this to the puffle, it could have very interesting results.",
        message14: "Hot sauce and 'O' berries seem to be a dangerous combination.",
        message15: "If you could somehow make it hotter you might be able to melt the snow.",
        message16: "This puffle looks very sad.",
        message17: "Your friend looks worried, but how can he help you?"
    },
    dock: {
        message1: "When you are off duty you can come back and go for a ride."
    },
    forts: {
        message1: "This is a plaque explaining all about Penguin Standard Time.",
        message2: "Once this mystery is solved there will be plenty of time to play hockey."
    },
    HQ: {
        message1: "This is Raoul 3000, G's coffee machine. It makes a great cup of coffee, but there's no time for that right now.",
        message2: "These screens allow you to see almost all of Club Penguin!",
        message3: "A special announcement board.",
        message4: "An overhead map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message5: "There's nothing in here that you'd need right now.",
        message6: "G has these inventions locked up. It's probably best to leave them alone.",
        message7: "These cameras help G keep an eye on everything outside his gadget room.",
        message8: "It looks like G left the door unlocked for you."
    },
    gadget: {
        message1: "BEEEP! It's a robotic penguin! It would be best to leave it alone and get back to the task at hand.",
        message2: "This is G's test chamber for his inventions.",
        message3: "You don't need any life preservers at this moment.",
        message4: "Looks like G's personal jet pack.",
        message5: "There's enough coffee beans in here to keep G awake for months!",
        message6: "This is much too heavy to carry with you where you're going.",
        message7: "You wouldn't want to carry that message around in your pocket!",
        message8: "You already have all the tools you need.",
        message9: "It's probably best to leave the life ring here.",
        message10: "This must be for agents hiding their identity.",
        message11: "A dapper hat. Great for taking a stroll through town after work.",
        message12: "One of G's spare lab coats.",
        message13: "Taking good notes is always important!",
        message14: "This is G's prototype sled. Is he still rebuilding it after the sled testing mission?",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge!",
        message16: "This spy phone isn't quite as compact as the one you have!",
        message20: "You already have the tracking goggles, just click on them to use them.",
        message21: "These look like some fancy goggles of some kind.",
        message22: "You already have the goggles.",
        message23: "You should check with G before you analyze anything more.",
        message24: "G doesn't need this item.",
        message25: "A broken translator.",
        message26: "What a strange contraption. Will this actually let you speak with the crab?",
        message27: "A crab in a cage."
    },
    town: {
        message1: "No time for shopping when you have work to do!",
        message2: "Dancing is fun, but you should finish the job at hand first.",
        message3: "There will be plenty of time for coffee later."
    },
    plaza: {
        message1: "You can look at the cute puffles later.",
        message2: "You can come back and watch a play later. Right now you have a job to do.",
        message10: "You have no time to go wandering in the Forest."
    },
    pizza: {
        message1: "Your help is not needed in the kitchen right now.",
        message20: "That pizza is probably for another penguin. You should maybe ask before you try and take it.",
        message21: "You should ask before taking any sauces.",
        message22: "One candle is more than enough to carry, you wouldn't want to burn yourself.",
        message23: "One bottle of Hot Sauce should be more than enough.",
        message24: "You have already taken enough sauce to make Hot Chocolate.",
        message25: "This chocolate will be perfect to make some Hot Chocolate."
    },
    lodge: {
        message1: "This chest is locked.",
        message2: "Saving some umbrellas for a rainy day.",
        message3: "You can relax once you've finished the job.",
        message4: "Perhaps you can take a seat when you're done.",
        message5: "A trophy catch, indeed.",
        message6: "You can warm up after you're done.",
        message7: "A nice plush chair. Great for reading the newspaper.",
        message8: "Reading is a great pastime, but it can wait for now.",
        message9: "Great equipment for a snowy day.",
        message10: "You can't go up there. Times attic'ing away!"
    },
    mtn: {
        message1: "You can go sled racing after the mission."
    },
    skiVillage: {
        message1: "No time for tourism now!",
        message2: "Doesn't look like the crab went to The Beach. That is very strange.",
        message3: "It is strange that the crab didn't go to The Dock. You better follow him.",
        message4: "That's a strange place to leave a belt...",
        message5: "You shouldn't wander too far without talking to G first.",
        message6: "The polar bear said he was going to the Ski Lodge. You better go there first.",
        message7: "You can go see the Lighthouse later, better stay focused on the task at hand."
    },
    sportShop: {
        message1: "Cool shoes! Better shop later when you're not on a mission.",
        message2: "Eye wear-they won't help with this mission.",
        message3: "You don't need to go in the change rooms right now.",
        message4: "Window shop later! Time to get back to work!",
        message5: "Snowboarding looks like fun.",
        message6: "You don't need anything in here right now.",
        message7: "Now that would be an exciting way to hit the water!",
        message8: "This is a life preserver ring.",
        message9: "Another one of G's strange contraptions-looks like a battery hooked up to a measuring device. Probably a good idea to leave it alone.",
        message10: "Now that's a cluttered desk. G keeps busy with his projects.",
        message11: "Blueprints for G's various inventions.",
        message12: "This door won't open, G must have locked it."
    },
    wilderness: {
        message1: "This bag of 'O' berries is too high to reach.",
        message2: "This puffle seems vaguely familar and looks hungry.",
        message3: "That river looks icy cold.",
        message4: "Better not throw that in the water.",
        message5: "This door is locked. If only there was a way to open it.",
        message6: "This pet door is too small for a penguin to fit through.",
        message7: "This would be a great stick for roasting fish, but you don't need one right now.",
        message8: "Looks like someone picked all the 'O' berries off this bush.",
        message9: "This cliff looks too steep to climb without proper equipment. Otherwise you could get back to the Ski Mountain this way.",
        message10: "That isn't going to help you climb up the cliff.",
        message11: "That was an interesting use of an 'O' berry, but it didn't seem to help very much.",
        message12: "This rope would be handy if you had something to hook it on.",
        message13: "This anchor by itself isn't that useful for climbing.",
        message14: "Looks like you have made a friend.",
        message15: "Oops, you seem to have lost your map in the fall."
    }
};
