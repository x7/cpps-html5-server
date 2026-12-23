export const DIALOG = {
    GPhone: [
        {
            frame: ["badSignal", "searching"], endFrame: "searching",
            speak: "Agent, Please report back to HQ. Something is happ...|No Signal"
        },
        {
            frame: "searching", endFrame: "searching",
            speak: "No Signal"
        }
    ],
    g: [
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Ahh Agent, there you are.",
            response: [
                { question: "Hey, G. Good to see you. How’ve you been?", answer: 2, gameVar: "gIntro" },
                { question: "Hey G! Listen, I was wondering - are those glasses special?", answer: 3, gameVar: "gIntro" }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Very well, thank you. Ready to be briefed?",
            response: [
                { question: "Ready.", answer: 5 },
                {
                    question: "Actually, I’m not feeling the investigative vibe yet.",
                    answer: "Alright, but come back soon. We have quite a situation.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                }
            ]
        },
        {
            frame: ["gGlasses", "gTalking1"], endFrame: "gListening1", bubble: 3,
            speak: "But of course. Fashioned from high-density material. Nobody knows this, but… |Oh! Sorry. No time. Ready for your mission briefing?",
            response: [
                { question: "Ready.", answer: 5 },
                {
                    question: "Actually, I’m not feeling the investigative vibe yet.",
                    answer: "Alright, but come back soon. We have quite a situation.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Are you ready to begin your mission now? ",
            response: [
                { question: "Ready.", answer: 5 },
                {
                    question: "Actually, I’m not feeling the investigative vibe yet.",
                    answer: "Alright, but come back soon. We have quite a situation.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Excellent. A lot has been going on since you were last here.",
            response: [
                { question: "Herbert left a clue behind last time, right?", answer: 7 },
                { question: "Can you brief me about what happened last time?", answer: 6 }
            ]
        },
        {
            frame: ["gTalking1", "gTalking1"], endFrame: "gListening1", bubble: 3,
            speak: "You’ll recall that Herbert escaped. After the… unfortunate incident with Rookie surrendering his spy phone to the suspect.|Luckily, Herbert left a clue.",
            response: [
                { question: "Right.", answer: 7 }
            ]
        },
        {
            frame: ["gSeeds", "gSeeds"], endFrame: "gSeedsListening", bubble: 3,
            speak: "Yes. Seeds. Scientifically speaking, they’re called Poaceae – Zea Mays.|Can you guess what the non-scientific name is?",
            response: [
                {
                    question: "Are those flower seeds?",
                    answer: "Flowers? Good guess. But I doubt Herbert enjoys tending to daisies.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                {
                    question: "Are those jalapeno seeds?",
                    answer: "Nice guess. But even eating a jalapeno plant wouldn’t warm Herbert enough to make him happy.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                {
                    question: "Are those magic bean-stalk seeds?",
                    answer: "No, though I have tried inventing those. So many explosions... anyway, try again.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                { question: "Are those corn seeds?", answer: 9 }
            ]
        },
        {
            frame: ["gSeeds", "gSeeds"], endFrame: "gSeedsListening", bubble: 3,
            speak: "Scientifically speaking, the seeds are called Poaceae – Zea Mays.|Take at the guess what they are.",
            response: [
                {
                    question: "Are those flower seeds?",
                    answer: "Flowers? Good guess. But I doubt Herbert enjoys tending to daisies.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                {
                    question: "Are those jalapeno seeds?",
                    answer: "Nice guess. But even eating a jalapeno plant wouldn’t warm Herbert enough to make him happy.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                {
                    question: "Are those magic bean-stalk seeds?",
                    answer: "It would be great if Herbert practiced his climbing skills.",
                    frame: "gTalking1", endFrame: "gListening1", bubble: 3, keepTalking: true, askOnce: true
                },
                { question: "Are those corn seeds?", answer: 9 }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Yes! The seeds are corn. Nothing special at all.",
            response: [
                { question: "Interesting. So, what does that have to do with my mission?", answer: 10 },
                { question: "Wow. That’s surprising!", answer: 11 }
            ]
        },
        {
            frame: ["gTalking1", "gTalking1", "gPoint1"], endFrame: "gListening2", bubble: 3,
            speak: "As far as I can tell, nothing. The seeds have been a dead end so far.|The reason you’re here is actually because a number of items are missing from the Gift Shop.|Jet Pack Guy and Rookie are already on the scene. Your mission will be to join their investigation and see what you can find.",
            response: [
                { question: "You suspect Herbert’s involvement?", answer: 12 },
                { question: "Are you sure Rookie didn’t just misplace the items...", answer: 13 }
            ]
        },
        {
            frame: ["gTalking1", "gPoint1"], endFrame: "gListening2", bubble: 3,
            speak: "What I do need is for you to head to the Gift Shop. Some items are missing, and I’d like you to help investigate.|Rookie and Jet Pack Guy are already on the scene. ",
            response: [
                { question: "You suspect Herbert’s involvement?", answer: 12 },
                { question: "Are you sure Rookie didn’t just misplace the items?", answer: 13 }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Yes, but there’s no proof. We need evidence. And that, of course, is your specialty. Please be careful. ",
            response: [
                {
                    question: "Thanks. I will.",
                    answer: "Good luck.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3, gameVar: "haveMission"
                },
                {
                    question: "Hey… is it possible that Herbert’s been using Rookie’s spy phone?",
                    answer: "Good thinking Agent, but I disabled the phone's gadgets when Herbert escaped. He can't access any PSA technology unless its systems are rebooted.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3, gameVar: "haveMission"
                }
            ]
        },
        {
            frame: ["gTalking1", "gTalking1"], endFrame: "gListening1", bubble: 3,
            speak: "Always a possibility, but Rookie has been very careful lately.|The PSA suspects that Herbert’s responsible, but we need proof. Be cautious Agent.",
            response: [
                {
                    question: "Thanks. I will.",
                    answer: "Good luck.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3, gameVar: "haveMission"
                },
                {
                    question: "Hey… is it possible that Herbert’s been using Rookie’s spy phone?",
                    answer: "Good thinking Agent, but I disabled the phone's gadgets when Herbert escaped. He can't access any PSA technology unless its systems are rebooted.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3, gameVar: "haveMission"
                }
            ]
        },
        {
            frame: "gPoint1", endFrame: "gListening1", bubble: 3,
            speak: "Jet Pack Guy is in the office at the Gift Shop. Rookie’s there too. In fact, he’s been there for quite some time… Good luck.",
            response: [
                {
                    question: "Thanks, G. I’ll head right there.",
                    answer: "Please keep me informed.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                },
                {
                    question: "I’ll look around for a bit and then head out.",
                    answer: "Please keep me informed.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                }
            ]
        },
        {
            frame: "gTalking1", endFrame: "gListening1", bubble: 3,
            speak: "Hello Agent. Have you found anything to report?",
            response: [
                {
                    question: "Not just yet, G.",
                    answer: "Alright. Let me know when you find something.",
                    frame: "gTalking1", endFrame: "gTurnBack1", bubble: 3
                }
            ]
        },
        {
            frame: "gTurn2", endFrame: "gListening3", bubble: 3,
            speak: "Agent! We have a Code Red emergency! ",
            response: [
                {
                    question: "What’s happening, G? ",
                    answer: " I suspect the PSA main computer is being taken over. Someone’s trying to break into our system!",
                    frame: "gTalking2", endFrame: "screenChange", bubble: 3
                }
            ]
        },
        {
            frame: ["gTalking3", "gTalking3", "herbertTalking1", "rookieTalking1", "herbertLaugh", "herbertLaugh", "herbertLaugh", "rookieTalking2", "gWhisper", "gWork", "herbertTalking2", "rookieTalking3", "herbertTalking3"], endFrame: "agentTalking1", bubble: [3, 3, 5, 4, 5, 5, 5, 4, 3, 4, 5, 4, 5],
            speak: "HERBERT!|Just as we suspected. YOU are responsible!|Indeed, my fowl friends. It is I. Herbert P. Bear, Esquire. And once again, I have defeated you with my superiority.|Does that mean you think you’re better than us?|Mwah ha ha. Of course it does!|And you, little penguin…|I have not yet formally given you my gratitude for providing me with use of your spy phone the last time we met.|Oh! You’re welco…. Oh. Uh. Oh. I mean… You’re NOT welcome.|Keep him talking. I’ll work on the computers.|So. Uh. Hey, I’ve got a question: What did the polar bear say about the igloo?|Pardon me? Seriously?| He says... “I love it! Crunchy on the outside and chewy on the inside!”|I’m a vegetarian, you daft creature!",
            response: [
                {
                    question: "We know what you’re up to.",
                    answer: "Do you now? I’m patient, but even I don’t have enough patience to wait until you guess my genius plan. It’ll never happen.",
                    frame: "herbertTalking4", endFrame: "herbertTalking4", bubble: 5, nextLine: 18
                },
                {
                    question: "Why don’t you just give up? You’ll never get away with this.",
                    answer: "Of course I will get away with this. I’m sure you will soon see I’m much smarter than you.",
                    frame: "herbertTalking4", endFrame: "herbertTalking4", bubble: 5, nextLine: 18
                },
                {
                    question: "I’m looking forward to capturing you for the last time, Herbert.",
                    answer: "That will not happen. You are inferior. I will prevail.",
                    frame: "herbertTalking4", endFrame: "herbertTalking4", bubble: 5, nextLine: 18
                }
            ]
        },
        {
            frame: ["herbertTalking4", "herbertTalking4", "herbertTalking4", "klutzy", "herbertTalking5", "rookieTalking3", "rookieTalking3", "herbertTalking5", "herbertTalking5", "herbertTalking5"], endFrame: "shutDown", bubble: [5, 5, 5, 5, 5, 4, 4, 5, 5, 5],
            speak: "As you can see, I’ve completely taken over the PSA main computer.|I now have all the information on your computers.|And in mere moments I shall blow the cover of the PSA to all of Club Penguin. Every channel. Every frequency.|Click Click Click|Well put, Klutzy. The Penguin SECRET Agency won’t be so secret. Its cover blown to smithereens.| Wow! That’s… that’s mean, Herbert. It took me forever to become a secret agent.|I had to take the test forty-four times!|I’m done with my plans being wrecked. I’m sick of the annoyances.|I want to be able to do whatever I wish. Whenever I wish. Wherever I wish! AND THERE’S NOTHING YOU CAN DO TO STOP ME!"
        },
        {
            frame: ["gTalking4", "gTalking4"], endFrame: "agentTalking3", bubble: 3,
            speak: "I’ve temporarily locked-down the PSA mainframe. It’ll stop Herbert from using our technology, but we can’t use it either.|Unfortunately, it won’t stop his broadcast.",
            response: [
                {
                    question: "What are our orders, G?",
                    answer: "First, head to the Ski Village and shut down Herbert’s broadcast. We cannot let him compromise our identity.|Then find him and apprehend him once and for all.|Right!",
                    frame: ["gTalking4", "gTalking4", "rookieTalking4"], endFrame: "turnBack2", bubble: [3, 3, 4], gameVar: "stopHerb"
                }
            ]
        },
        {
            frame: "gTurn3", endFrame: "turnBack2", bubble: 3,
            speak: "Stop Herbert’s broadcast, then track him down. We can’t let him reveal our identities."
        },
        {
            frame: "rookieTalking5", endFrame: "start3", bubble: 4,
            speak: "I'm going to head to the Ski Village to see if I can help."
        },
        {
            frame: "turn4", endFrame: "gRemoveCover", bubble: 4,
            speak: "Agent! You’re back! What’s happened? Where’s Herbert? And what’s this?"
        },
        {
            frame: ["gRemoveCover", "rookieClocksBroken"], endFrame: "herbertOnScreen", bubble: [4, 3],
            speak: "Oh my... this looks like a souped-up popcorn popper...|Hey, look! The clock’s broken – it’s counting backwards!"
        },
        {
            frame: ["herbertTalkEnd", "herbertTalkEnd", "herbertTalkEnd", "herbertTalkEnd", "herbertTalkEnd"], endFrame: "herbertOut", bubble: 5,
            speak: "At last. My plan has worked perfectly. One more little question for you... |Do you happen to know how much popcorn it takes to destroy a building?|Well, I do!|So long, you fine fowl fools! I’ve got the upper paw!|Now if you’ll excuse us, we’ve got the PSA HQ to stop... I mean POP!"
        },
        {
            frame: ["herbertOut", "gTalkDisarm"], endFrame: "disarm", bubble: [1, 4],
            speak: "We’re locked in!|Agents, we don’t have much time. Try to find a way out of here while I try to disarm the machine!"
        },
        {
            frame: ["gFindWayOut", "gFindWayOut"], endFrame: "start5", bubble: 4,
            speak: "Agent, you need to find a way out of here quickly!|I don't think I can disarm this machine."
        },
        {
            frame: "rookieTurnDoor", endFrame: "start5", bubble: 4,
            speak: "The door is locked tight we can't get out this way!"
        },
        {
            frame: "dotEnter", endFrame: "dotListening", bubble: 4,
            speak: "Wow, ace! Nobody’s ever opened this door without clearance before.",
            response: [
                {
                    question: "Who are you?",
                    answer: "Let’s just say I’m a friend.",
                    frame: "dotFriend", endFrame: "dotGEnter", bubble: 4
                },
                {
                    question: "Wait a moment, you seem familiar...",
                    answer: "Let’s just say I’m a friend.",
                    frame: "dotFriend", endFrame: "dotGEnter", bubble: 4
                }
            ]
        },
        {
            frame: ["dotGEnter", "dotTime"], endFrame: "allListening", bubble: 4,
            speak: "Dot! We need to evacuate immediately.|How much time have we got?",
            response: [
                {
                    question: "Only seconds! If you’re going to do something, now’s the time!",
                    answer: "PSA tech is down, but EPF’s is fine! My teleporter works. Prepare to be moved out!",
                    frame: "dotPhone", endFrame: "teleporter", bubble: 4
                }
            ]
        },
        {
            frame: "gTalking40", endFrame: "turnBack40", bubble: 3,
            speak: "Stop Herbert’s broadcast, then track him down. We can’t let him reveal our identities."
        }
    ],
    JPG: [
        {
            frame: "talking1", endFrame: "listening1", bubble: 4,
            speak: "Yo, how’s it going?",
            response: [
                { question: "Hey, Jet Pack Guy. What have you found?", answer: 2 },
                { question: "Hey, before we start, I wanted to ask about your cool glasses...", answer: 3 }
            ]
        },
        {
            frame: "talking1", endFrame: "listening1", bubble: 4,
            speak: "Found? Not exactly. It’s more what I CAN’T find. The computer was taken.",
            response: [
                {
                    question: "Right. A missing computer. And some odd tracks.",
                    answer: "Good eye, Agent. I’ll finish securing the area. Have a look around.",
                    frame: "talking1", endFrame: "start1", bubble: 4, gameVar: "jpgIntro"
                }
            ]
        },
        {
            frame: ["talking1", "talking1"], endFrame: "listening1", bubble: 4,
            speak: "Thanks. They’re my lucky pair. They’re actually pretty cool... but we’re on a case right now. No time to explain.|As for the case, it’s pretty straightforward. The Gift Shop computer is missing.",
            response: [
                {
                    question: "Right. A missing computer. And some odd tracks.",
                    answer: "Good eye, Agent. I’ll finish securing the area. Have a look around.",
                    frame: "talking1", endFrame: "start1", bubble: 4, gameVar: "jpgIntro"
                }
            ]
        },
        {
            frame: "talking1", endFrame: "listening1", bubble: 4,
            speak: "Check under the desk. This jetpack doesn't allow me to fit under small furniture easily.",
            response: [
                {
                    question: "Sure thing.",
                    answer: "Thanks.",
                    frame: "talking1", endFrame: "start1", bubble: 4
                },
                {
                    question: "Let me check something else first...",
                    answer: "Sure.",
                    frame: "talking1", endFrame: "start1", bubble: 4
                }
            ]
        },
        {
            frame: "talking1", endFrame: "start1", bubble: 4,
            speak: "I’ll stay here for now. Go on ahead, Agent."
        }
    ],
    herb: [
        {
            frame: ["herbertTalking", "herbertTalking", "herbertTalking", "herbertAgent", "herbertLaugh"], endFrame: "herbertLaugh", bubble: 3,
            speak: "And then he gave me his phone! He just gave it to me!|Getting back to my incredible brain. On average, it generates one billion brilliant ideas per minute.|And I will now reveal to you the greatest secret of all... a list of PSA agents, and one in particular, who has been trying to foil my plans...|Oh ho! My favorite secret agent. Even earlier than expected, but still too late! I’m about to reveal your identity to the entire island!|HAHAHAHAHAHAHA!"
        },
        {
            frame: "herbertTalking2", endFrame: "herbertListening2", bubble: 3,
            speak: "Oh dear! It looks like you’ve pulled the plug on my little computer take-over. You’ve foiled my plan again.",
            response: [
                {
                    question: "Give it up, Herbert. There’s no escape this...",
                    answer: "HA! When you unplugged my computer, you fixed the PSA technology.|ALL PSA technology! Including my phone’s teleporter!|Say hello to the penguin in the lab coat and silly glasses, and give him this gift from me!",
                    frame: ["herbertTalking3", "herbertTalkPhone", "herbertTalkGesture"], endFrame: "pressButton", bubble: 3, gameVar: "endScene"
                }
            ]
        }
    ],
    endScene: [
        {
            frame: ["rookieOhNo", "gYes"], endFrame: "ringRing", bubble: 1,
            speak: "Oh no! The HQ! It’s been destroyed!|Yes, it seems so Rookie. But the important part is that we’re all safe."
        },
        {
            frame: ["ringRing", "dotImpressed"], endFrame: "allListening1", bubble: [1, 4],
            speak: "Hello? Yes. I understand.|I’m impressed, ace. I’ve heard a lot about you, and it seems what I heard was true.",
            response: [
                { question: "You’ve heard of me?", answer: 3 },
                { question: "Who ARE you?", answer: 3 }
            ]
        },
        {
            frame: "dotListening", endFrame: "allListening2", bubble: 4,
            speak: "Listen, I can’t tell you everything you want to know. But I can say that we’ve been watching you, and we think you’d be perfect for our special EPF unit...",
            response: [
                { question: "What’s the EPF?", answer: 4 },
                { question: "But... what about the PSA?", answer: 5 }
            ]
        },
        {
            frame: "dotListening", endFrame: "allListening2", bubble: 4,
            speak: " I’ll let G give you the info, Agent.",
            response: [
                { question: "But... what about the PSA?", answer: 6 }
            ]
        },
        {
            frame: "dotListening", endFrame: "allListening2", bubble: 4,
            speak: " I’ll let G give you the info, Agent.",
            response: [
                { question: "What’s the EPF?", answer: 6 }
            ]
        },
        {
            frame: ["gExcuse", "gExcuse", "gExcuse", "gExcuse", "rookieMeans", "gOut", "gOut", "dotWell", "rookieBadge"], endFrame: "allListening3", bubble: [1, 1, 1, 1, 1, 1, 1, 4, 1],
            speak: "Excuse me, Agents. That was the Director on the phone, and I’ve been given some important information.| It seems that Herbert’s attack has disabled all PSA resources.|The HQ has been reduced to rubble, and what’s left could take a lot of work to get back online.|And seeing that Herbert was able to steal a lot of info from our computers, all this means...|Means what G?|It means the PSA is out of commission. It’s finished.|All of our files and investigations are now being transferred to our secret co-agency, the Elite Penguin Force.|Understood.|Loud and clear sir! I’ll go dust off my badge...",
            response: [
                { question: "Wait, what’s going on here? What’s the Elite Penguin Force? ", answer: 7 }
            ]
        },
        {
            frame: ["gOut", "gOut"], endFrame: "allListening3", bubble: 1,
            speak: "Agent, I can't say too much in view of the public...|but, what I can tell you is that the EPF is an ultra-top secret unit that protects the island. They’ll be taking over this operation.",
            response: [
                { question: "Understood G, but... what about me?", answer: 8 }
            ]
        },
        {
            frame: ["dotWell", "dotFuture", "gDig", "rookiePopcorn", "dotVeryEnd"], endFrame: "end", bubble: [4, 4, 1, 1, 4],
            speak: "Well, like I said, we’ve been keeping an eye on you, ace. Maybe the EPF has plans for you...|We’ll have to see what the future holds...|Now, if you’ll excuse me, I need to dig my way into my lab...|And we may as well enjoy the popcorn for now!|Anything to add, ace?",
            response: [
                {
                    question: "This isn’t over. We WILL catch Herbert once and for all…",
                    answer: "That’s the spirit! There’s no WAY Herbert will get away with this.",
                    frame: "dotVeryEnd", endFrame: "end", bubble: 4, goTo: "conclusion"
                },
                {
                    question: "If Herbert thinks this will stop us, he is sadly mistaken...",
                    answer: "For sure. No matter what, we will stop Herbert.",
                    frame: "dotVeryEnd", endFrame: "end", bubble: 4, goTo: "conclusion"
                },
                {
                    question: "Of all of Herbert’s plans, this sure was the corniest...",
                    answer: "And THAT was the corniest joke I’ve ever heard.",
                    frame: "dotVeryEnd", endFrame: "end", bubble: 4, goTo: "conclusion"
                }
            ]
        }
    ],
    marblePengs: [
        {
            frame: "loveThisGame", endFrame: "listening1", bubble: 1,
            speak: " I love this game.",
            response: [
                {
                    question: "What’s all this then? What’s going on?",
                    answer: "All kinds of stuff. Don’t know why it’s here, dude. But can’t wait for the show. It’s kinda fun to just look at the fuzzy screen.|Weird, hey? Normally I help with set up, but not this time. Does it look wobbly?|Not sure why they didn’t talk to me. I know what I’m doing.",
                    frame: ["allKinds", "weird", "weird"], endFrame: "end", bubble: 1, gameVar: "marblePengs", nextLine: 1, nextCharacter: "sadPeng"
                },
                {
                    question: "A huge screen? Hey! What are you guys watching?",
                    answer: "Hey, dude. Join in. Just getting comfortable.  It’s so rad to have a movie like this. A cool surprise.|Loads of room. But nobody asked me for help. I always help set these up.",
                    frame: ["heyDude", "loads"], endFrame: "end", bubble: 1, gameVar: "marblePengs", nextLine: 1, nextCharacter: "sadPeng"
                }
            ]
        },
        {
            frame: "loveThisGame", endFrame: "listening1", bubble: 1,
            speak: " I love this game.",
            response: [
                {
                    question: "What’s all this then? What’s going on?",
                    answer: "All kinds of stuff. Don’t know why it’s here, dude. But can’t wait for the show. It’s kinda fun to just look at the fuzzy screen.|Weird, hey? Normally I help with set up, but not this time. Does it look wobbly?|Not sure why they didn’t talk to me. I know what I’m doing.",
                    frame: ["allKinds", "weird", "weird"], endFrame: "end", bubble: 1, gameVar: "marblePengs"
                },
                {
                    question: "A huge screen? Hey! What are you guys watching?",
                    answer: "Hey, dude. Join in. Just getting comfortable.  It’s so rad to have a movie like this. A cool surprise.|Loads of room. But  nobody asked me for help. I always help set these up.",
                    frame: ["heyDude", "loads"], endFrame: "end", bubble: 1, gameVar: "marblePengs"
                }
            ]
        }
    ],
    sadPeng: [
        {
            frame: ["ohNo", "does"], endFrame: "listening2", bubble: 1,
            speak: "OH NO! I sat on my glasses! I can’t see the screen without them!|Does anyone know how to fix glasses? The show’s going to start, and I’m gonna miss it! Where am I going to find new lenses in time?!",
            response: [
                {
                    question: "Hey, calm down there. I’ll help you find new lenses for your glasses.",
                    answer: "You will?! Thank you!|You can’t just use a jackhammer to fix them though. You’ll need to find brand new lenses.|So unless you know how, try to find someone who’s good at fixing things.  *sniff*",
                    frame: ["stillBroken", "stillBroken", "stillBroken"], endFrame: "start2", bubble: 1, gameVar: "sadPeng"
                },
                {
                    question: "Hold on. I’ve got something very important to do first.",
                    answer: "*sniff* I understand. But if you find any lenses, please come see me...",
                    frame: "stillBroken", endFrame: "start2", bubble: 1, gameVar: "sadPeng"
                }
            ]
        },
        {
            frame: "stillBroken", endFrame: "start2", bubble: 1,
            speak: "Maybe look around for someone good at fixing stuff..."
        },
        {
            frame: ["thanks", "thanks", "thanks"], endFrame: "happy", bubble: 1,
            speak: "OH THANK YOU THANK YOU THANK YOU! I can see again!|Wait! I know you! You’re the one that’s always helping me out!|Thanks so much! I won’t forget this. I’m going to tell all my friends how awesome you are!"
        }
    ],
    giftRookie: [
        {
            frame: "turn1", endFrame: "listening1", bubble: 1,
            speak: "Hey there! It’s awesome to see you again.",
            response: [
                { question: "Same to you, Rookie. Looks like this place was turned upside down...", answer: 2, gameVar: "giftRookie" },
                { question: "Good to see you, Rookie. What have you discovered?", answer: 3, gameVar: "giftRookie" }
            ]
        },
        {
            frame: "what", endFrame: "listening2", bubble: 1,
            speak: "What? Oh, the mess! I was just trying some wigs on. Not much to report. Everything seems a-okay.",
            response: [
                { question: "What about the missing chair?", answer: 4 }
            ]
        },
        {
            frame: "beenBusy", endFrame: "listening2", bubble: 1,
            speak: "Yes. I’ve been busy. Have you ever seen so many disguises in one room? I need to tell G. Otherwise there’s not much here to report.",
            response: [
                { question: "What about the missing chair?", answer: 4 }
            ]
        },
        {
            frame: ["noWorries", "maybe"], endFrame: "listening3", bubble: 1,
            speak: "No worries there, the chair’s right here! I almost didn’t see it myself.|Maybe you should see if G will design you some glasses like mine. They’re super useful!",
            response: [
                { question: "Rookie, tell me how many chairs there are supposed to be in the Gift Shop.", answer: 5 },
                { question: "Wait, how many chairs are usually in this room?", answer: 5 }
            ]
        },
        {
            frame: "well", endFrame: "listening4", bubble: 1,
            speak: "Well, usually there’s two... oh, my! There’s only one here! The other chair’s missing!",
            response: [
                { question: "Hmm... what do you think about the tracks leading out the door?", answer: 6 },
                { question: "I wonder why anyone would want a chair? And look at these tracks...", answer: 7 }
            ]
        },
        {
            frame: "oh", endFrame: "listening5", bubble: 1,
            speak: "Oh... yes. I thought those tracks looked suspiciously un-penguin-like. I’ll put up some tape around the scene!",
            response: [
                {
                    question: "Carry on, Rookie.",
                    answer: "Right, talk to you later.",
                    frame: "beenBusy", endFrame: "turnBack", bubble: 1
                },
                {
                    question: "Sounds good Rookie. Oh, and nice wig by the way.",
                    answer: "Thanks!",
                    frame: "beenBusy", endFrame: "turnBack", bubble: 1
                }
            ]
        },
        {
            frame: "who", endFrame: "listening4", bubble: 1,
            speak: "Who WOULDN’T want a chair like this!? It’s amazing! Those tracks should be noted. They’re suspicious.",
            response: [
                {
                    question: "Carry on, Rookie.",
                    answer: "Right, talk to you later.",
                    frame: "beenBusy", endFrame: "turnBack", bubble: 1
                },
                {
                    question: "Sounds good Rookie. Oh, and nice wig by the way.",
                    answer: "Thanks!",
                    frame: "beenBusy", endFrame: "turnBack", bubble: 1
                }
            ]
        },
        {
            frame: "moreClues", endFrame: "turnBack", bubble: 1,
            speak: "There’s gotta be more clues around here, somewhere."
        },
        {
            frame: "did", endFrame: "turnBack", bubble: 1,
            speak: "Did you find Jet Pack Guy upstairs yet? You could take him a wig if you want."
        },
        {
            frame: "didFind", endFrame: "listening8", bubble: 1,
            speak: "Hey, did you find something?",
            response: [
                {
                    question: "I found this corn... I think it’s definitely a clue.",
                    answer: "Or at least lunch!|G’s going to LOVE my report. I’m asking if we can make wigs a part of our uniforms!",
                    frame: ["lunch", "report"], endFrame: "turnBack", bubble: 1
                }
            ]
        }
    ],
    skiRookie: [
        {
            frame: ["start1", "start1", "rookieOhNo"], endFrame: "listening1", bubble: [1, 1, 4],
            speak: "Welcome, one and all, to a very special show.|I am your host, Herbert P. Bear, Esquire...|Oh no! It’s started! What do we do?",
            response: [
                { question: "We have to find a way to stop that broadcast.", answer: 2, gameVar: "skiRookie" },
                { question: "There’s got to be a way to block Herbert’s show!", answer: 2, gameVar: "skiRookie" }
            ]
        },
        {
            frame: ["rookieClose", "rookieHey", "noResponse", "rookieNotWork", "rookieNotWork"], endFrame: "listening1", bubble: 4,
            speak: "I’ve got an idea! No one can see the movie... if they close their eyes!|Hey! Everyone close your eyes! It’s way more fun than a movie!|...|Hmm... I wonder why that didn’t work...|It’s too bad we can’t just put in another movie...",
            response: [
                {
                    question: "Rookie, that’s a great idea! A movie would block the signal!",
                    answer: "You can probably put a movie into the projector device I found.",
                    frame: "rookiePoint", endFrame: "turnBack", bubble: 4
                },
                {
                    question: "Good idea. I’ll find a movie to put into the projector. Stay here.",
                    answer: "Yes I think that is what this device is that I found here.",
                    frame: "rookiePoint", endFrame: "turnBack", bubble: 4
                }
            ]
        },
        {
            frame: "rookieTurn", endFrame: "turnBack", bubble: 4,
            speak: "Try asking around. Someone’s got to know where to find a different movie!"
        },
        {
            frame: ["rookieTurn", "rookiePoint"], endFrame: "turnBack", bubble: 4,
            speak: "Don’t they sometimes show movies in the Lighthouse?|You can put it in the projector I found here."
        },
        {
            frame: ["penguinTalking1", "penguinTalking2", "penguinTalking1", "penguinTalking1", "penguinTalking2", "penguinTalking1"], endFrame: "start1", bubble: [1, 2, 1, 1, 2, 1],
            speak: "I wonder who that guy onscreen is. What did he say his name was?|Harold? Hank? Hampton?|Well whoever he is, that’s the best Yeti costume I’ve ever seen.| I just hope they play Night of Living Sled next!|Did you bring the disc with you?|No, I left it... ummm... under a piano somewhere..."
        },
        {
            frame: ["start1", "start1", "rookieOhNo"], endFrame: "listening1", bubble: [1, 1, 4],
            speak: "Shortly I will begin a very special public announcement… but first just a few more facts about myself!|I am a brilliant genius with amazing schemes.|Oh no! We can’t see him, but we can still hear him!",
            response: [
                {
                    question: "Right, we will have to track his signal to the source.",
                    answer: "I think you might be able to do that from the strange box on the side of the projector...",
                    frame: "rookiePoint", endFrame: "turnBack", bubble: 4, gameVar: "trackHerb"
                }
            ]
        },
        {
            frame: "rookieTalking1", endFrame: "listening1", bubble: 4,
            speak: "Did you track the signal?",
            response: [
                {
                    question: "No not yet.",
                    answer: "I think you might be able to do that from the strange box on the side of the projector...",
                    frame: "rookiePoint", endFrame: "turnBack", bubble: 4
                }
            ]
        },
        {
            frame: "rookieTalking1", endFrame: "listening1", bubble: 4,
            speak: "Did you track the signal?",
            response: [
                {
                    question: "Yes, it is coming from the Mine Shack.",
                    answer: "Great! I'll go and report back to G, while you try and stop the signal.",
                    frame: "rookieTalking1", endFrame: "turnBack", bubble: 4, gameVar: "rookieHQ"
                }
            ]
        }
    ],
    screen: [
        {
            frame: "herbert", endFrame: "herbert", bubble: 1,
            speak: "First, a little about myself."
        },
        {
            frame: "herbert", endFrame: "herbert", bubble: 1,
            speak: "The two best things about me are my unbounded genius, and my humble nature..."
        },
        {
            frame: "herbert", endFrame: "herbert", bubble: 1,
            speak: "Not only am I smarter than the average polar bear, but also stronger and much more awesome."
        },
        {
            frame: "herbert", endFrame: "herbert", bubble: 1,
            speak: "Many often comment on my striking good looks. And to them I say... you are right!"
        },
        {
            frame: "herbert", endFrame: "herbert", bubble: 1,
            speak: "Hmm... I wonder if there may be some viewers just joining us now. I should start from the beginning..."
        }
    ],
    rory: [
        {
            frame: "talking1", endFrame: "listening1", bubble: 1,
            speak: "Well, this is certainly a pickle. Or at least a cucumber sandwich...",
            response: [
                { question: "What are you doing?", answer: 2 },
                {
                    question: "Hmm… well, good luck. I’ve got some things to fix myself, right now.",
                    answer: "Good luck to you then. You certainly look like a busy penguin. Or a hungry one. I can’t tell...",
                    frame: "talking2", endFrame: "backToWork", bubble: 1
                }
            ]
        },
        {
            frame: "talking1", endFrame: "listening1", bubble: 1,
            speak: "Well you see, this telescope decided to stop telescoping, so I’m trying to fix it.|But it turns out I can’t just put a bandage on it. It needs a brand new lens. Maybe a hug too.|But I haven’t got a single lens that’ll fit.",
            response: [
                {
                    question: "Can I help, somehow?",
                    answer: "Well, a lens has to be a few things. Round and see through. Otherwise it’s a box, or something.|Try to find something round to get the shape right, and something clear to make the lens with.|I’ll stay here and keep working.",
                    frame: ["talking2", "talking2", "talking2"], endFrame: "backToWork", bubble: 1, gameVar: "rory"
                },
                {
                    question: "Hmm… well, good luck. I’ve got some things to fix myself, right now.",
                    answer: "Good luck to you then. You certainly look like a busy penguin. Or a hungry one. I can’t tell...",
                    frame: "talking2", endFrame: "backToWork", bubble: 1
                }
            ]
        },
        {
            frame: ["talking1", "talking2"], endFrame: "backToWork", bubble: 1,
            speak: "I’ve heard you can make lenses out of anything that’s clear. Glass, plastic… even ice!|But you can’t make ’em out of tomato soup. That’s only for making lunches."
        },
        {
            frame: ["talking1", "talking2"], endFrame: "backToWork", bubble: 1,
            speak: "I see you got a tin can! That’ll be perfect to help get the right shaped lens!|Now you just gotta fill it with something. I would suggest either lava-hot glass, or some water..."
        },
        {
            frame: "talking1", endFrame: "backToWork", bubble: 1,
            speak: "I suppose you could build a forge and melt some glass... or just get some water from the Docks..."
        },
        {
            frame: ["talking1", "talking2"], endFrame: "backToWork", bubble: 1,
            speak: "Hey! You’ve got water in that can! That’s clear and see through, for sure!|Oh! But water doesn’t like to sit still. See if you can find a way to freeze it into ice."
        },
        {
            frame: "talking1", endFrame: "backToWork", bubble: 1,
            speak: "I sure hope you’ve got access to a freezing machine, because my fridge-freezer is too full of hammers to help..."
        },
        {
            frame: ["getLens", "talking3", "point"], endFrame: "fix", bubble: 1,
            speak: "Well I’ll be a monkey king! That piece of ice is JUST what I was looking for!|Now I can get this telescope telescoping again in no time!|Thanks a whole metric tonne, my friend. Here, take that spare lens. It's really more useful for fixing glasses than telescopes."
        },
        {
            frame: "talking3", endFrame: "fix", bubble: 1,
            speak: "A lens made out of ice... that’s even cleverer than a jackhammer made of cheese..."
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
        message30: "Now would not be a good time to leave the scene.",
        message31: "Seems that the transporter is broken.",
        message32: "There is no phone signal. Better get back to HQ as G asked.",
        message33: "All PSA gadgets are not working at the moment!",
        message50: ""
    },
    inventory: {
        message1: "Nothing in this empty slot!",
        message2: "This would work better back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles can't help you right now.",
        message5: "There's enough light here already.",
        message6: "The disc is already clean."
    },
    beach: {
        message1: "Herbert doesn't usually fall for nets. No need to grab one.",
        message2: "These numbered buoys are mysterious... what are they for?",
        message3: "Some fishing supplies and the catch of the day.",
        message4: "These numbered buoys are mysterious... what are they for?",
        message20: "The water looks cool and refreshing, although salty."
    },
    beacon: {
        message1: "How many penguins does it take to change THIS lightbulb? Lots, and that's no joke.",
        message2: "All jet packing on duty is restricted to Jet Pack Guy.",
        message3: "You should ask first before you try and take this lens."
    },
    dock: {
        message1: "No time for happily hopping to happen in Hydro Hopper."
    },
    DVD: {
        message1: "That should be enough cleaning spray!",
        message2: "You should put more cleaning spray on the disc before using the cloth.",
        message3: "You don't need anymore cleaning spray.",
        message4: "Looks like there is enough cleaning spray. Now you will need to buff the disc clean.",
        message5: "This is one scrtached and dirty disc.",
        message6: "Great work the disc is now perfectly clean."
    },
    dvdDevice: {
        message1: "This panel looks like it might be for the signal tracker.",
        message2: "It would not be a good idea to stop the player right now.",
        message3: "There is nothing to stop right now.",
        message4: "It would not be a good idea to fast forward the player right now.",
        message5: "There is nothing to fast forward.",
        message6: "It would not be a good idea to reverse the player right now.",
        message7: "There is nothing to rewind.",
        message8: "It would not be a good idea to change the input right now.",
        message9: "The volume knob is broken. You will need to find some other way to stop Herbert's audio feed.",
        message10: "There that should stop Herbert's video.",
        message11: "Now that this video is playing it would be good to leave the disc alone.",
        message12: "With the video playing you cannot change the input.",
        message13: "This disc is too stratched and dirty, you will need to clean it first.",
        message14: "You have already traced Herbert's signal coming from the Mine Shack.",
        message15: "This is where a disc should go.",
        message16: "There is no disc in the player.",
        message17: "Looks like the video is playing nicely and Herbert can no longer been seen.",
        message18: "Herbert's video feed is coming through very clearly, it would be best to stop it soon.",
        message19: "This seems to be the audio signal.",
        message20: "That should stop Herbert's video feed.",
        message21: "Great work, the signal seems to be coming from the Mine Shack!",
        message22: "There is no reason to open this panel at this moment.",
        message23: "The video is already playing."
    },
    gadget: {
        message1: "You get an uneasy feeling from this robot... best to leave it alone.",
        message2: "The test chamber may come in handy...",
        message3: "The AC 1000 is definitely not G's biggest fan.",
        message4: "G's personal jet pack smells like it runs on coffee...",
        message5: "There's enough coffee beans in here to keep G awake for months!",
        message6: "This is much too heavy to take with you!",
        message7: "You wouldn't want to carry that message around in your pocket!",
        message8: "You have all the tools an agent needs.",
        message9: "The perfect tool for saving stranded penguins... But not in this mission.",
        message10: "This must be for agents hiding their identity.",
        message11: "A dapper hat. Though knowing G, it might be armed with lasers or coffee makers.",
        message12: "One of G's spare lab coats. Comfortable, and completely indestructible.",
        message13: "Take note that taking notes is notably useful.",
        message14: "This must be an earlier version of the Aqua Grabber sub.",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge!",
        message16: "The original Spy Phone took at least four agents to carry...",
        message17: "This is probably not a good item to put into the test chamber.",
        message18: "This is where you put items to be tested in the chamber.",
        message19: "This is where the items come out of the chamber.",
        message20: "The test chamber already has an item. You should remove it first.",
        message21: "There is an item waiting to be retrieved",
        message22: "This is no time to go swimming. You don't need a life perserver right now.",
        message23: "Now that you have some ice you shouldn't need to use the Test Chamber anymore.",
        message24: "The chamber seems to have helped you make some ice you should pick it up.",
        message25: "Whatever G is up to here looks dangerous."
    },
    herbDesk: {
        message1: "You should try and stop Herbert first before leaving.",
        message2: "Klutzy is very busy playing his game.",
        message3: "Herbert seems to be hiding some sort of contraption under this cover."
    },
    HQ: {
        message1: "Looks like Raoul 3000 isn't being used right now. Maybe G switched to tea.",
        message2: "Island Surveillance Emergency Equipment Unit. I.S.E.E.U. for short.",
        message3: "All this technology, and G still likes using a white board for announcements.",
        message4: "An overhead map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message5: "Nothing is needed in this cabinet.",
        message6: "No need for any of these items.",
        message7: "These cameras help G keep an eye on everything outside his gadget room.",
        message8: "Seems that Herbert has locked down the Gadget Room.",
        message9: "Wow, it looks like you have cracked the lock!",
        message10: "The PSA is on Red Alert!",
        message11: "G has left the Gadget Room un-locked for you.",
        message12: "This door doesn't seem to be working."
    },
    lighthouse: {
        message1: "Snow Trekker, perfect for any voyager.",
        message2: "Looks like this is a rare occasion where you don't need some rope",
        message3: "Someone left their spare wheel here. Best leave it alone.",
        message4: "Snacks will be provided to agents at the end of the mission.",
        message5: "Looks like equipment for the Migrator.",
        message7: "No sense taking a tour without a tour guide. Go sightseeing later.",
        message8: "Boy oh boy, there's a lot of bouys around here!",
        message9: "Nothing but net!",
        message10: "Some of these might be good for tying shoes."
    },
    maze: {
        message1: "There must be something you can use to get this ladder down.",
        message2: "You can't cross the stream, you will need to find something to help you get across.",
        message3: "This stream looks very cold, you wouldn't want to fall in.",
        message4: "Corn doesn't usually grow well in the snow...",
        message5: "These appear to be popcorn kernals. Someone must have dropped them...",
        message6: "An enormous pile of popcorn!",
        message7: "This corn looks delicious!",
        message8: "This watering can is still full. The suspect must be nearby!",
        message9: "Part of a note. Looks like it has instructions for something on it.",
        message10: "Fertilizer is an important part of successful gardening.",
        message11: "Barrels come in handy for all kinds of things.",
        message12: "This scarf is much too big for you.",
        message13: "A bottle of hot sauce. It feels warm to the touch.",
        message14: "This plank of wood might come in handy...",
        message15: "An old gear. Useful for building clocks, tools, and giant drills.",
        message16: "The power of java is not something to be used lightly.",
        message17: "A shovel is good for both snow and gardening."
    },
    skiVillage: {
        message1: "Even a Tour Guide would have trouble finding Herbert... ",
        message2: "This is no time for lounging in front of the fire!",
        message3: "Sled racing can wait until after the emergency.",
        message4: "This must be a really high-quality belt to have operated the lift for this long!",
        message5: "That starfish looks comfortable there. Probably should leave it alone.",
        message6: "G has a nice view of the hill from his office. Another PSA perk!",
        message7: "Strange that this screen is set-up here in the Ski Village.",
        message8: "They seem to be busy watching the movie, better leave them alone.",
        message9: "A true Halloween classic 'Night of the Living Sled' is playing."
    },
    sportShop: {
        message1: "Shoes really are the sole of many outfits.",
        message2: "The lenses in these glasses won't be any help.",
        message3: "Trying on the latest fashions must wait! The island needs you!",
        message4: "Formal sports gear. For the seriously sporty penguin.",
        message5: "Snowboarding is epic.",
        message6: "You don't need anything in here right now.",
        message7: "That would be a ballistic way to board!",
        message8: "Life preserver rings probably won't help this time...",
        message9: "Now THAT'S a gadget!",
        message10: "Coloring is an art.",
        message11: "Who knows what gadget G might be designing next...",
        message12: "This door won't open, G must have locked it."
    },
    town: {
        message1: "Throwing snowballs takes time to do right... time you don't have right now!",
        message2: "Save dancing for later, when the island isn't in danger.",
        message3: "Take a coffee break later. Or a tea break. Whichever you prefer."
    },
    giftShop: {
        message1: "Check out the latest fashions when you're not on duty...",
        message2: "Those shoes look comfortable, but don't bring out your eyes.",
        message3: "Looks like everything is locked up tight."
    },
    giftShopOffice: {
        message1: "The door is locked.",
        message2: "You'll have to surf the information super highway another time.",
        message3: "The dust bunnies are probably dust rabbits by now...",
        message4: "Bulletin boards are great places to keep to do lists.",
        message5: "Green means go, red means stop.",
        message6: "Looks like you have found some evidence."
    }
};
