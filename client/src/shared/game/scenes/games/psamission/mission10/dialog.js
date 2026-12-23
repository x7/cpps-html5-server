export const DIALOG = {
    groupAll: [
        {
            frame: "rookieTalking1", endFrame: "rookieListening1", bubble: 4,
            speak: "Hey, good to see you again.",
            response: [
                {
                    question: "Hey Rookie. How's it going?",
                    answer: "Not bad. I wonder why G called us all in though. It's very mysterious...",
                    frame: "rookieTalking2", endFrame: "rookieTurnBack", bubble: 4, gameVar: "rookieInto"
                },
                { question: "Umm... Who are you again?", answer: 2 }
            ]
        },
        {
            frame: "rookieTalking3", endFrame: "rookieListening2", bubble: 4,
            speak: "Oh, I'm Rookie. We worked together during the missing coins incident, and in our mission to recover the stolen clock gear. Remember?",
            response: [
                {
                    question: "Oh yeah! Good to see you again, Rookie.",
                    answer: "It is? I mean yes! It is good to see me! I mean you! Wait...",
                    frame: "rookieTalking4", endFrame: "rookieTurnBack", bubble: 4, gameVar: "rookieInto"
                },
                {
                    question: "Umm... Nope. I don't.",
                    answer: "Hmm... I'll have to make a stronger impression this time.",
                    frame: "rookieTalking5", endFrame: "rookieTurnBack", bubble: 4, gameVar: "rookieInto"
                }
            ]
        },
        {
            frame: "jetPackGuyTurn", endFrame: "jetPackGuyTurnBack",
            speak: "Hey, what's up? First time I've been to a group briefing..."
        },
        {
            frame: "gTurn", endFrame: "listening1", bubble: 4,
            speak: "Welcome, Agent. I've called this group meeting because you'll all be working on a team for your next mission. Are you ready to start?",
            response: [
                { question: "You bet, G!", answer: 5 },
                {
                    question: "Not yet. I'll be right back, G.",
                    answer: "Alright, but hurry back. We need to get started ASAP.",
                    frame: "gTalking2", endFrame: "gTurnBack1", bubble: 4, gameVar: "gIntro"
                }
            ]
        },
        {
            frame: ["gTalking1", "gTalking3", "gJPGTalking1", "gRookieTalking1", "gTalking4"], endFrame: "listening2", bubble: [4, 4, 1, 4, 4],
            speak: "Good. Let's get started.|Today's assignment is extremely top secret and will require extra agents to ensure success.|What's going on, G?|This sounds exciting...|Penguins in the Mine have made an amazing discovery. The mysterious golden puffle has been found.",
            response: [
                {
                    question: "A golden puffle!",
                    answer: "Amazing!",
                    frame: "gRookieTalking2", endFrame: "gRookieTalking2", bubble: 4, nextLine: 6
                },
                { question: "That's incredible. So, where do we come in?", answer: 6 }
            ]
        },
        {
            frame: ["gTalking5", "gClosed"], endFrame: "listening3", bubble: 4,
            speak: "The PSA has been assigned to protect the puffle until a secure place can be made.|For now we've closed off the Night Club, and we'll be guarding it there until we announce it to the public. Any questions?",
            response: [
                {
                    question: "What are our assignments?",
                    answer: "I'm glad you asked, Agent. Each of you will be assigned to guard an entranceway into the Night Club.|You'll be sent immediately to the scene where you'll...",
                    frame: ["gGlad", "gDispatch"], endFrame: "gDispatch", bubble: 4, nextLine: 7
                },
                {
                    question: "Can't we just keep it in the HQ?",
                    answer: "At this moment the puffle is not in our custody. We are merely protecting it.|Each of you'll be sent immediately to the scene where you'll...",
                    frame: ["gMoment", "gDispatch"], endFrame: "gDispatch", bubble: 4, nextLine: 7
                },
                {
                    question: "Has anyone tried to teach the golden puffle tricks?",
                    answer: "Actually, the puffle is just a golden statue. We're still looking into what it could mean.|Each of you'll be sent immediately to the scene where you'll...",
                    frame: ["gActually", "gDispatch"], endFrame: "gDispatch", bubble: 4, nextLine: 7
                }
            ]
        },
        {
            frame: ["jetPackGuyWhat", "herbertHello"], endFrame: "herbertListening1", bubble: [1, 5],
            speak: "What's going on?|Hello, my fowl friends. It's a pleasure to see you again.",
            response: [
                { question: "Herbert!", answer: 8 },
                { question: "Wait! How are you transmitting into the HQ?", answer: 8 }
            ]
        },
        {
            frame: ["herbertSurprise", "herbertFix", "gWhatHerb", "herbertHeadsUp", "rookieHerb", "herbertWhat", "allRookie"], endFrame: "herbertListeningRookie", bubble: [5, 5, 4, 5, 4, 5, 1],
            speak: "Surprised to see me? You shouldn't be. Those binoculars you left at my camp make it easy to see into places.|I was even able to fix my phone—the wrench and scissors have come in handy. Though this comb is a little useless...|What do you want, Herbert? I suggest you make it quick. We're tracking your signal as we speak.|I just wanted to give you a little ‘heads up'. I've cooked up quite a scheme, and it involves your precious little puffles...|Oh yeah! Well there's no way you'll ever get the legendary golden puffle that's in the Night Club!|What?|Rookie!",
            response: [
                { question: "Rookie!", answer: 9 },
                { question: "Umm... Ha ha ha... great joke Rookie...", answer: 9 }
            ]
        },
        {
            frame: ["herbertPuffle", "herbertLookLively"], endFrame: "herbertOff", bubble: 5,
            speak: "Hmm... A golden puffle, you say? Why thank you, my little green agent. That sounds a lot better than what I had planned...|Look lively, you puny penguins. I'm on my way. And there's no way you can stop me from taking your precious golden puffle. HAHAHA!"
        },
        {
            frame: "rookieUmm", endFrame: "directorEnter", bubble: 4,
            speak: "Umm... I... Umm..."
        },
        {
            frame: "directorExcellent", endFrame: "directorListening1", bubble: 1,
            speak: "Excellent work, G. The suspect has taken the bait.",
            response: [
                { question: "Wait a minute. Who are you? What's going on here?", answer: 12 },
                { question: "Are you... are you who I think you are?", answer: 12 }
            ]
        },
        {
            frame: ["directorGreetings", "directorCodename"], endFrame: "directorListening1", bubble: 1,
            speak: "Greetings, agents. A pleasure to meet you all face to face, so to speak. I am the leader of the PSA.|My code name is The Director.",
            response: [
                {
                    question: "The Director! The pleasure's all mine!",
                    answer: "Indeed.",
                    frame: "directorIndeed", endFrame: "directorGUpdate", bubble: 1, nextLine: 13
                },
                {
                    question: "Good to meet you, Director. I've heard a lot about you.",
                    answer: "I hope not. There isn't a lot of information out there about me.",
                    frame: "directorHope", endFrame: "directorGUpdate", bubble: 1, nextLine: 13
                }
            ]
        },
        {
            frame: ["directorGUpdate", "gRookie", "rookieOhGood", "gGolden", "directorFocus", "gJetPack", "gAgent", "rookieWoohoo", "jetPackGuyGoodIdea"], endFrame: "allListening1", bubble: [1, 4, 4, 4, 1, 4, 4, 4, 1],
            speak: "G, update the agents on the situation.|Rookie's outburst was actually part of our plan. We didn't want Herbert to have any doubts that the golden puffle was real.|Oh good! I thought I had messed up – big time.|The golden puffle is a ruse – a fake – unfortunately. But it makes for ideal Herbert bait.|We can now focus our efforts on setting the perfect trap.  G has your orders. I wish you luck, agents. Be resourceful, be remarkable, be ready.|Jet Pack Guy, you'll be our eye in the sky. Take position, and keep on the lookout. Rookie, you'll be operating a magnetic trap located in the Gift Shop.|And as for you, Agent, you have been assigned as Mission Leader. You'll be in charge of the entire mission, you must make sure the trap is in place.|Woohoo! Congratulations!|Sounds like a good idea to me.",
            response: [
                {
                    question: "Thank you, G. I won't let you down.",
                    answer: "I'm certain you won't.",
                    frame: "gCertain", endFrame: "agentsLeave", bubble: 4, gameVar: "haveMission"
                },
                {
                    question: "Mission Leader? Me? I don't know what to say...",
                    answer: "Just say you're ready, and we'll get started. ",
                    frame: "gReady", endFrame: "agentsLeave", bubble: 4, gameVar: "haveMission"
                }
            ]
        },
        {
            frame: ["gRemember", "gRemember", "gRemember"], endFrame: "start2", bubble: 4,
            speak: "Remember, it's your job to make sure the other agents are prepared.|Check in on each of the agents to see if they need any help.|Also, check your spy phone in case they report something. Good luck, Agent."
        },
        {
            frame: "gAnything", endFrame: "gListening1", bubble: 4,
            speak: "Do you have anything to report, Agent?",
            response: [
                {
                    question: "Not at this time, G.",
                    answer: "Keep me informed, Agent.",
                    frame: "gInformed", endFrame: "start2", bubble: 4
                },
                {
                    question: "I'm looking for the Jet Pack Guy. Where is he stationed?",
                    answer: "Jet Pack Guy is currently stationed at the Beach. Ensure he gets into the air ASAP.",
                    frame: "gJPG", endFrame: "start2", bubble: 4
                },
                {
                    question: "I'm looking for Rookie. Where was he positioned again?",
                    answer: "Rookie is currently stationed in the Gift Shop. He just reported that the magnet isn't working. Go check it out.",
                    frame: "gJPG", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "gAnything", endFrame: "gListening1", bubble: 4,
            speak: "Do you have anything to report, Agent?",
            response: [
                {
                    question: "Not at this time, G.",
                    answer: "Keep me informed, Agent.",
                    frame: "gKeep", endFrame: "start2", bubble: 4
                },
                {
                    question: "Jet Pack Guy is now in position.",
                    answer: "Excellent. Make sure to listen for your spy phone in case there are any updates.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                },
                {
                    question: "Rookie is ready with the magnetic snare.",
                    answer: "Well done, Agent. I was concerned when Rookie reported it wasn't working. Keep up the good work.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                },
                {
                    question: "I spotted Klutzy at the Dock. Herbert must be moving in.",
                    answer: "Move in immediately. I'll inform The Director.",
                    frame: "gMove", endFrame: "start2", bubble: 4, gameVar: "klutzyConvo"
                }
            ]
        },
        {
            frame: "gAnything", endFrame: "gListening1", bubble: 4,
            speak: "Do you have anything to report, Agent?",
            response: [
                {
                    question: "Not at this time, G.",
                    answer: "Keep me informed, Agent.",
                    frame: "gInformed", endFrame: "start2", bubble: 4
                },
                {
                    question: "Jet Pack Guy is now in position.",
                    answer: "Excellent. Make sure to listen for your spy phone in case there are any updates.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                },
                {
                    question: "I'm looking for Rookie. Where was he positioned again?",
                    answer: "Rookie is currently stationed in the Gift Shop. He just reported that the magnet isn't working. Go check it out.",
                    frame: "gJPG", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "gAnything", endFrame: "gListening1", bubble: 4,
            speak: "Do you have anything to report, Agent?",
            response: [
                {
                    question: "Not at this time, G.",
                    answer: "Keep me informed, Agent.",
                    frame: "gInformed", endFrame: "start2", bubble: 4
                },
                {
                    question: "Rookie is ready with the magnetic snare.",
                    answer: "Well done, Agent. I was concerned when Rookie reported it wasn't working. Keep up the good work.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                },
                {
                    question: "I'm looking for the Jet Pack Guy. Where is he stationed?",
                    answer: "Jet Pack Guy is currently stationed at the Beach. Ensure he gets into the air ASAP.",
                    frame: "gJPG", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "gAnything", endFrame: "start2", bubble: 4,
            speak: "Time is of the essence, Agent. We must capture Herbert in the Night Club."
        },
        {
            frame: "gAnything", endFrame: "gListening1", bubble: 4,
            speak: "Do you have anything to report, Agent?",
            response: [
                {
                    question: "Not at this time, G.",
                    answer: "Keep me informed, Agent.",
                    frame: "gInformed", endFrame: "start2", bubble: 4
                },
                {
                    question: "Jet Pack Guy is now in position.",
                    answer: "Excellent. Make sure to listen for your spy phone in case there are any updates.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                },
                {
                    question: "Rookie is ready with the magnetic snare.",
                    answer: "Well done, Agent. I was concerned when Rookie reported it wasn't working. Keep up the good work.|Is there anything else, Agent?",
                    frame: ["gExcellent", "gExcellent"], endFrame: "start2", bubble: 4, keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "rookieTalking1", endFrame: "rookieListening1", bubble: 4,
            speak: "Hey, good to see you again.",
            response: [
                {
                    question: "Hey Rookie. How's it going?",
                    answer: "Not bad. I wonder why G called us all in though. It's very mysterious...",
                    frame: "rookieTalking2", endFrame: "rookieTurnBack", bubble: 4
                }
            ]
        }
    ],
    jetPackPeng: [
        {
            frame: "talking", endFrame: "waiting", bubble: 4,
            speak: "What a time for my jet pack to break down!",
            response: [
                {
                    question: "Jet Pack Guy. Report.",
                    answer: "Ran into some technical difficulties. I'll need help getting into the air.",
                    frame: "talking", endFrame: "waiting", bubble: 4, gameVar: "jetPackGuyIntro", nextLine: 2
                },
                {
                    question: "Do you need help?",
                    answer: "Boy, I'll say.",
                    frame: "talking", endFrame: "waiting", bubble: 4, gameVar: "jetPackGuyIntro", nextLine: 2
                }
            ]
        },
        {
            frame: "flipperUpTalking", endFrame: "waiting", bubble: 4,
            speak: "I busted a fuel line, and all my fuel spilled. I need some emergency fuel ASAP. Can you grab me some?",
            response: [
                { question: "On it.", answer: 3 },
                { question: "I'll run, find some jet-fuel, and be right back.", answer: 3 }
            ]
        },
        {
            frame: ["talkingDownFlipper", "talkingFlippersSide"], endFrame: "waitingForSoda", bubble: 4,
            speak: "You can whip up emergency fuel with the right mixture of cream soda and hot sauce. I already have some hot sauce, but I still need some cream soda.|I’ll stay here until you get back. Hurry back, okay?"
        },
        {
            frame: "talking", endFrame: "waitingForSoda", bubble: 4,
            speak: "Have you found any cream soda yet?",
            response: [
                {
                    question: "Sorry, not yet. I'll keep looking though!",
                    answer: "Ok, but please hurry.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4
                },
                {
                    question: "Yes, but what do I need to do now?",
                    answer: "Alright now... this mixture has to be done just right, or it’ll blow the engine.|I've already added the hot sauce. I just need you to divide the cream soda into 2 different containers, each holding 4 units.|Give me the cream soda and I'll get you started.",
                    frame: ["talkingFlipperGesture", "talking", "talking"], endFrame: "waitingForSoda", bubble: 4, gameVar: "readyForSoda"
                }
            ]
        },
        {
            frame: "talkingFlippersSide", endFrame: "waitingForSoda", bubble: 4,
            speak: "Hmm... that doesn’t look right to me. Can you try again?",
            response: [
                {
                    question: "I need a minute.",
                    answer: "Ok, but please hurry.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4
                },
                {
                    question: "Ok, I'll try it again.",
                    answer: "Thanks, Agent.",
                    frame: "talkingFlipperGesture", endFrame: "waitingForSoda", bubble: 4, goTo: "beakers"
                },
                {
                    question: "What do I need to do again?",
                    answer: "I need you to divide the cream soda into 2 different containers, each holding 4 units.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4, keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: ["jetPackReady", "wave"], endFrame: "takeOff", bubble: 4,
            speak: "Awesome. Good to go. I’ll get into position now, and I’ll phone if I see anything.|Thanks again."
        },
        {
            frame: "talking", endFrame: "waitingForSoda", bubble: 4,
            speak: "Are you ready to try again?",
            response: [
                {
                    question: "Sorry, I still need a minute.",
                    answer: "Ok, but please hurry.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4
                },
                {
                    question: "Yes. Let me give it another shot.",
                    answer: "Thanks, Agent.",
                    frame: "talkingFlipperGesture", endFrame: "waitingForSoda", bubble: 4, goTo: "beakers"
                },
                {
                    question: "What do I need to do again?",
                    answer: "I need you to divide the cream soda into 2 different containers, each holding 4 units.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4, keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "talking", endFrame: "waitingForSoda", bubble: 4,
            speak: "Have you found any cream soda yet?",
            response: [
                {
                    question: "Sorry, not yet. I'll keep looking though!",
                    answer: "Ok, but please hurry.",
                    frame: "talking", endFrame: "waitingForSoda", bubble: 4
                }
            ]
        },
        {
            frame: ["talking", "talking"], endFrame: "waitingForSoda", bubble: 4,
            speak: "I need you to divide the cream soda into 2 different containers, each holding 4 units.|Give me the cream soda and I'll get you started."
        }
    ],
    rookiePeng: [
        {
            frame: "ohNo", endFrame: "listening1",
            speak: "Oh no... oh no oh no oh no... Please work, giant magnet... Pretty please?",
            response: [
                { question: "Rookie. Report in.", answer: 2 },
                { question: "What seems to be the trouble, Rookie?", answer: 2 }
            ]
        },
        {
            frame: "sir", endFrame: "listening2",
            speak: "Sir! Yes sir! Set up the Magnet 3000 as instructed! Magnet doesn’t seem to be working! Awaiting further orders, sir!",
            response: [
                { question: "Umm... You don’t need to yell, Rookie.", answer: 3 },
                { question: "Secret agents don’t salute in public, Rookie.", answer: 3 }
            ]
        },
        {
            frame: ["ohRight", "anyways"], endFrame: "listening3",
            speak: "Oh. Right. Got it.|Anyways, I can’t get the Magnet 3000 working. I’ve got the magnet here, and the little doo-dad’s here, but it won’t work.",
            response: [
                { question: "It looks like it needs a power source.", answer: 4 },
                { question: "Did you plug it in?", answer: 4 }
            ]
        },
        {
            frame: ["oh", "can"], endFrame: "end",
            speak: "Oh! That’s right! It needs power! G made a solar panel power unit for it, but I forgot to grab it!|Can you grab it and install it? I need to keep an eye on the magnet.",
            response: [
                {
                    question: "On it.",
                    answer: "Oh thank you so much!",
                    frame: "oh", endFrame: "start2", gameVar: "needSolar"
                },
                {
                    question: "I’ll be back as soon as possible.",
                    answer: "Oh thank you so much!",
                    frame: "oh", endFrame: "start2", gameVar: "needSolar"
                }
            ]
        },
        {
            frame: "oh", endFrame: "start2",
            speak: "Let me know when you have the solar panel."
        },
        {
            frame: "wow", endFrame: "start2",
            speak: "Wow! That was fast! I would prefer if you installed it though. I heard you were good with electronics."
        },
        {
            frame: "that", endFrame: "start2",
            speak: "That looks tricky.  Are you going to try again?"
        },
        {
            frame: "wellDone", endFrame: "listening4",
            speak: "Well done! The Magnet is up and running. If Herbert grabs a hold of the golden puffle, he’ll be no match for this magnificent magnet!",
            response: [
                {
                    question: "Stay on alert and let me know if you see or hear anything.",
                    answer: "Aye aye, commander!!",
                    frame: "aye", endFrame: "start3"
                },
                {
                    question: "Rookie. Please don’t mention the puffle in public.",
                    answer: "Aye aye, commander!!",
                    frame: "aye", endFrame: "start3"
                }
            ]
        },
        {
            frame: "thisMagnet", endFrame: "start3",
            speak: "This magnet would work so much better if Herbert was made of metal... I wonder if there’s such a thing as a fur-magnet..."
        }
    ],
    dockPeng: [
        {
            frame: "phew", endFrame: "listening1",
            speak: "Phew! Another long day.",
            response: [
                {
                    question: "Excuse me. Do you know where I can get some fuel?",
                    answer: "Can’t say that I do. The Hydro Hopper boat isn’t scheduled for a fuel up today.",
                    frame: "cannotLeave", endFrame: "start1"
                },
                { question: "Excuse me. I don’t suppose you have any rope?", answer: 2 }
            ]
        },
        {
            frame: "iDo", endFrame: "listening2",
            speak: "I do have some rope. Would you like to use it?",
            response: [
                { question: "Yes please. I would.", answer: 3 },
                {
                    question: "On second thought, I’ll be right back...",
                    answer: "Sure thing. Take it easy.",
                    frame: "phew", endFrame: "start1"
                }
            ]
        },
        {
            frame: "alright", endFrame: "listening4",
            speak: "Alright, here you are.",
            response: [
                {
                    question: "Thanks a lot.",
                    answer: "Sure, no problem.",
                    frame: "sure", endFrame: "start2", gameVar: "haveRope"
                },
                {
                    question: "Wow, that was easy...",
                    answer: "What? Did you think I was going to send you on a quest to find something to trade for it? That would just be silly.",
                    frame: "asking", endFrame: "start2", gameVar: "haveRope"
                }
            ]
        },
        {
            frame: "maybe", endFrame: "start2",
            speak: "Maybe I’ll take the Hydro Hopper boat out for one last spin before I head home."
        },
        {
            frame: "phew", endFrame: "listening1",
            speak: "Phew! Another long day.",
            response: [
                { question: "Excuse me. I don’t suppose you have any rope?", answer: 2 }
            ]
        }
    ],
    endScene: [
        {
            frame: "herbertLaughPuffle2", endFrame: "herbertLaughPuffle", bubble: 4,
            speak: "HAHA! Good try, Agent, but better luck next time. Maybe I should teach you how to set a proper trap..."
        },
        {
            frame: "herbertCageOff", endFrame: "herbertLaughingNoCage", bubble: 4,
            speak: "HAHAHA!! Need I remind you, Agent, that not only am I considerably more intelligent than you, but also much stronger? Now, if you’ll excuse me, I must be off..."
        },
        {
            endFrame: "herbertPullPuffle", bubble: 3,
            speak: "Oh no you don’t! That golden puffle is MINE!"
        },
        {
            endFrame: "jetPackGuySpeaks", bubble: 4,
            speak: "The magnet isn’t strong enough to hold him!"
        },
        {
            endFrame: "waitingForOrders", bubble: 3,
            speak: "I’ve got a clear view of the suspect!  What are your orders?!",
            response: [
                {
                    question: "Rookie, get ready. I’ll get you more power!",
                    answer: "Hurry!",
                    frame: "rookieTalkingHerbPulling", endFrame: "moveTheLights", bubble: 4, gameVar: "useLights"
                },
                {
                    question: "Jet Pack Guy, turn around quick!",
                    answer: "Yes sir!",
                    frame: "jetPackGuyTalkingHerbPulling", endFrame: "jetPackGuyTurnAround", bubble: 3, gameVar: "needJetPack"
                }
            ]
        },
        {
            frame: "herbertPullPuffle", endFrame: "waitingForOrders", bubble: 3,
            speak: "Hurry!"
        },
        {
            frame: ["cageMagnet", "rookieSuccess"], endFrame: "walk", bubble: [3, 4],
            speak: "What? Impossible! I’m... I’m trapped!|We did it! We caught him!"
        },
        {
            frame: ["cageJetPack", "rookieSuccess"], endFrame: "walk", bubble: [3, 4],
            speak: "What? Impossible! I’m... I’m trapped!|We did it! We caught him!"
        },
        {
            frame: ["walk", "release"], endFrame: "response1", bubble: 3,
            speak: "Good work, Agent. You led the mission well.|You pesky penguins! Release me at once, or face my wrath!",
            response: [
                {
                    question: "You’re not going anywhere, Herbert.",
                    answer: "Puny penguin! You think this trap can hold me?!",
                    frame: "youThink", endFrame: "gEnter", bubble: 3
                },
                {
                    question: "Well, well, well… look who’s trapped in the cage now!",
                    answer: "Leave the snarky comments to me, Agent. They don’t suit you.",
                    frame: "youThink", endFrame: "gEnter", bubble: 3
                }
            ]
        },
        {
            frame: ["gEnter", "codeName", "gHerbert", "iChoose"], endFrame: "response2", bubble: [1, 3, 1, 3],
            speak: "Great work, agents, on the successful capture of Suspect #1, code-named Herbert.|Code name? That’s my real name, you foul fowl fools!|Herbert P. Bear, Esquire: You have the right to remain silent. Anything you say may be held against you.|I choose to ignore that right. BLARGLE BLAH MLEH!",
            response: [
                {
                    question: "What comes next, G? What do we do with him?",
                    answer: "We have several options open to us.",
                    frame: "weHave", endFrame: "weHave", bubble: 1, nextLine: 11
                },
                {
                    question: "I suggest you be more polite, Herbert.",
                    answer: "Here are the options for our next course of action.",
                    frame: "weHave", endFrame: "weHave", bubble: 1, nextLine: 11
                }
            ]
        },
        {
            frame: ["opt1", "opt2", "opt3", "opt4", "iLike", "joke", "iSee", "looking", "demand", "sure", "no", "niceTry"], endFrame: "tapTap", bubble: [1, 1, 1, 1, 3, 1, 3, 1, 3, 3, 1, 3],
            speak: "Ban Herbert from the island forever. Stick him on another iceberg, and send him on his way.|Detain Herbert in a holding cell until he’s learned his lesson.|Make Herbert do community service until he’s paid his debt to society.|Let Herbert go. Because we’re nice.|I like option #4!|That one was a joke.|I see...|We’ll be looking into other options as well, but for now we need to transport Herbert to HQ for detention. Any final words, Herbert, before we arrest you?|Yes. I demand to make my one phone call.|Sure! You can use my phone.|ROOKIE, NO!|HAHAHA! NICE TRY, AGENTS, BUT I WIN THIS ROUND!"
        },
        {
            frame: ["pleaseReport", "rookieOk", "weHad"], endFrame: "leave", bubble: [1, 3, 3],
            speak: "Rookie, please report back to HQ. We need to have a short discussion on proper prisoner handling.|Umm, okay...|We had him!"
        },
        {
            frame: "wellThat", endFrame: "response3", bubble: 1,
            speak: "Well, that was rather unfortunate. Perhaps I shouldn’t have prepared those flip charts and instead just arrested him...",
            response: [
                {
                    question: "We’ll get him, G. It’s just a matter of time.",
                    answer: "Indeed. We need to keep a positive attitude about these things.",
                    frame: "indeed", endFrame: "indeed", bubble: 1, nextLine: 14
                },
                {
                    question: "I’m sorry our mission failed, G. I take full responsibility.",
                    answer: "Not at all, Agent. Your mission was a success. You led your team to the capture.",
                    frame: "indeed", endFrame: "indeed", bubble: 1, nextLine: 14
                }
            ]
        },
        {
            frame: "indeed", endFrame: "gWalk", bubble: 1,
            speak: "You are to be commended for your efforts. Now if you’ll excuse me, I need to call in a clean up crew..."
        },
        {
            frame: "whatsThis", endFrame: "response4", bubble: 1,
            speak: "Wait, what’s this?",
            response: [
                { question: "Herbert must have dropped it as he was escaping...", answer: 16 },
                { question: "I’m not sure. It looks like Herbert dropped a package of some kind.", answer: 16 }
            ]
        },
        {
            frame: ["brilliant", "brilliant"], endFrame: "response5", bubble: 1,
            speak: "Brilliant, Agent! This could be a clue to his plans. What do we have here?|How unusual...",
            response: [
                { question: "What are they, G?", answer: 17 },
                { question: "What is it? Is it dangerous?", answer: 17 }
            ]
        },
        {
            frame: ["seeds", "seeds"], endFrame: "end", bubble: 1,
            speak: "They’re seeds. It’s a package of seeds. What would Herbert want with these?|It looks like we’ve got another mystery on our hands. Head home for now, Agent. I’ll contact you as soon as I have more information."
        },
        {
            endFrame: "moveTheLights", bubble: 3,
            speak: "I’ve got a clear view of the suspect! What are your orders?!"
        },
        {
            frame: "rookieTalkingHerbPulling", endFrame: "moveTheLights", bubble: 4,
            speak: "If I had more light that would give the magnet more power."
        },
        {
            frame: "jetPackGuyTalkingHerbPulling", endFrame: "moveTheLights", bubble: 3,
            speak: "I am not sure what you are going to do with my jet pack."
        }
    ],
    gPhone: [
        {
            frame: "talking", endFrame: "customActions1",
            speak: "ALL AGENTS MOVE IN!"
        }
    ],
    jpgPhone: [
        {
            frame: "talking", endFrame: "default",
            speak: "Agent. I’ve spotted Herbert at the Dock. Move in!"
        }
    ],
    rookiePhone: [
        {
            frame: "talking", endFrame: "default",
            speak: "Commander? I’m not sure if this is important, but Herbert is at the Night Club."
        }
    ],
    giftShopPeng: [
        {
            frame: "turning", endFrame: "listening1",
            speak: "Would someone please tell me what’s going on in here? The store is a mess. And what is the giant magnet for?",
            response: [
                { question: "I’m afraid that information is classified.", answer: 3, gameVar: "giftIntro" },
                { question: "It’s for a weather experiment...", answer: 2, gameVar: "giftIntro" }
            ]
        },
        {
            frame: "permit", endFrame: "listening2",
            speak: "You got a permit for that?",
            response: [
                { question: "Of course we do...", answer: 3 }
            ]
        },
        {
            frame: "alright", endFrame: "listening3",
            speak: "Alright, well can you at least tell me how am I supposed to clean this all up by myself? I need to get my clearance table outside, pronto!",
            response: [
                {
                    question: "I’d be happy to help you.",
                    answer: "Alright, thanks.",
                    frame: "thanks", endFrame: "start2", gameVar: "giftHelp"
                },
                {
                    question: "I’m afraid we’re a bit busy right now. We’ll lend a hand when we’re done.",
                    answer: "Alright, good enough.",
                    frame: "goodEnough", endFrame: "start2", gameVar: "giftHelp"
                }
            ]
        },
        {
            frame: "stinks", endFrame: "start2",
            speak: "It ain't easy being the manager..."
        },
        {
            frame: "grab", endFrame: "start2",
            speak: "Just grab that stuff on sale while I tidy up behind the counter..."
        },
        {
            frame: "friend", endFrame: "listening6",
            speak: "Your friend mentioned something about swamp gas. What does that have to do with a magnet?",
            response: [
                {
                    question: "It’s really complicated, scientific stuff.",
                    answer: "Either way, thanks a lot for helping out. I appreciate it.",
                    frame: "either", endFrame: "start3"
                },
                {
                    question: "That information is still classified.",
                    answer: "Either way, thanks a lot for helping out. I appreciate it.",
                    frame: "either", endFrame: "start3"
                }
            ]
        }
    ]
};

export const MESSAGES = {
    misc: {
        message1: "You have too many items to pick this up. Try combining items to make more room.",
        message2: "It's dark in here. Try finding something to help you see.",
        message3: "Leaving in the middle of a conversation might raise suspicions.",
        message4: "Hey! You're already there!",
        message5: "Sorry, you can't pick up a tool if you are holding an item.",
        message6: "You can't leave a room while you're still holding an item.",
        message7: "You should put the item you are holding away before picking up another one.",
        message8: "This item will not help here.",
        message30: "Now would not be a good time to leave the scene."
    },
    inventory: {
        message1: "Nothing in this empty slot!",
        message2: "This would work better back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles can't help you right now.",
        message5: "There's enough light here already."
    },
    beakers: {
        message1: "Perfect, that will work just fine."
    },
    beach: {
        message1: "You don't really have any use for a net right now.",
        message2: "Buoy number 6. Hmm, where can the others be found?",
        message3: "Some fishing supplies and the catch of the day.",
        message4: "Buoy number 6. Hmm, where can the others be found?",
        message30: "Maybe you should talk to Jet Pack Guy before trying to give him something."
    },
    dock: {
        message1: "Hydro Hopping is strictly prohibited while on duty.",
        message30: "Wow, it looks just like Herbert...",
        message31: "Looks like that penguin took the boat out for one last spin."
    },
    giftShop: {
        message1: "No need to change on duty.",
        message2: "Those shoes look comfortable, but don't bring out your eyes.",
        message3: "Looks like the coins are locked safely away.",
        message4: "The office seems to be locked right now.",
        message30: "The solar panel should attach here.",
        message31: "Hmmmm... this magnet looks familar. What is G up to now?",
        message32: "It’s good to know that G recycles his inventions.",
        message33: "This magnet needs a solar panel to power it.",
        message34: "A paper clip won’t be able to break the magnet this time!"
    },
    HQ: {
        message1: "Looks like Raoul 3000 isn't being used right now. Maybe G switched to tea.",
        message2: "Island Surveilance Emergency Equipment Unit. I.S.E.E.U. for short.",
        message3: "All this technology, and G still likes using a white board for announcements.",
        message4: "An overhead map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message5: "Nothing is needed in this cabinet.",
        message6: "G has these inventions locked up. You'll be assigned them if necessary.",
        message7: "These cameras help G keep an eye on everything outside his gadget room.",
        message8: "The Gadget Room seems to be locked right now.",
        message30: "A box of odds and ends from G's gadgets."
    },
    lighthouse: {
        message1: "Snow Trekker, the next generation.",
        message2: "This rope won’t work because it’s attached to the net.",
        message3: "Someone left their spare wheel here. Best leave it alone.",
        message4: "Now is not the time for a snack.",
        message5: "Looks like equipment for the Migrator.",
        message7: "You can go sightseeing later.",
        message8: "You have found another bouy!"
    },
    nightClub: {
        message1: "This is no time to lounge in the Lounge!",
        message2: "No need to head down to the Boiler Room.",
        message3: "You can play games in the Lounge when you're not on duty.",
        message4: "Looks like some posters for bands playing at the Lighthouse stage.",
        message5: "What a strange place to hang a curtain.",
        message6: "There is no time to scratch some funky fresh beats.",
        message30: "You will need to cut this string to release the cage when Herbert tries to steal the puffle.",
        message31: "You should wait untill Herbert is here before you cut this string.",
        message32: "Now would be a perfect time to cut this string.",
        message33: "This spool looks like it needs some rope to lift the cage.",
        message34: "This pulley looks like it needs some rope to lift the cage.",
        message35: "You can pull this lever once you have some rope attached.",
        message36: "This panel will need to be removed if you want to look inside.",
        message37: "If this string were cut it would release the cage.",
        message38: "This cage needs to be lifted for the trap to be set.",
        message39: "It’s too bad it’s not a real golden puffle.",
        message40: "Now that the trap is set you should leave this lever alone.",
        message41: "This rope will work just fine for lifting that cage.",
        message42: "Looks like another one of G’s contraptions has broken.  It’ll need fixing before you can capture Herbert.",
        message43: "Now would be the perfect time to trap Herbert.",
        message44: "If you could move this cage you might be able to trap Herbert again."
    },
    town: {
        message1: "There will be plenty of time for coffee later.",
        message2: "You can throw snowballs at the forts later.",
        message30: "This looks like a good place to set up a sale.",
        message31: "You should set up the table first.",
        message32: "Good work! This will make for a great sale.",
        message33: "You set up a mighty fine sale."
    },
    skiVillage: {
        message1: "Tour Guides are in high demand in Club Penguin.",
        message2: "You should come back and warm up by the fire another time.",
        message3: "Save going sled racing for later, right now there is a job to do.",
        message4: "This must be a really high-quality belt to have operated the lift for this long!",
        message5: "How did a starfish end up there? That's really unusual...",
        message6: "G has a nice view of the hill from his office. Another PSA perk!"
    },
    sportShop: {
        message1: "Shoes are optional for most penguins.",
        message2: "Eye wear - they won't help with this mission.",
        message3: "You don't need to go in the change rooms right now.",
        message4: "Fancy clothes should be saved for fancy occasions.",
        message5: "Snowboarding is awesome.",
        message6: "You don't need anything in here right now.",
        message7: "That would be a ballistic way to board!",
        message8: "This is a life preserver ring. It can also be used for snowball target practice.",
        message9: "Now THAT'S a gadget!",
        message10: "Looks like G likes to color in between projects.",
        message11: "Blueprints for G's various inventions.",
        message12: "This door won't open, G must have locked it."
    }
};
