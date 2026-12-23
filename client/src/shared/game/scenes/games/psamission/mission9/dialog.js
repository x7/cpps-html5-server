export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "listening",
            speak: "Greetings, Agent. Good to see you again. Thank you for coming.",
            response: [
                { question: "Good to see you, G. I came as soon as I received notice.", answer: 2 },
                { question: "Hey G, looking sharp! White is a good color for you!", answer: 3 }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Excellent. Are you ready to begin your mission briefing?",
            response: [
                { question: "Affirmative, G. What's my mission?", answer: 5 },
                {
                    question: "Umm, one moment, G. I'm not ready to report in.",
                    answer: "No problem, Agent. Please report back when you're ready to begin.",
                    frame: "talking", endFrame: "turningBack", gameVar: "gIntro"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Thank you, Agent. The lab coat is my own design: lots of pockets, very comfortable, and completely indestructible. Are you ready to begin?",
            response: [
                { question: "Affirmative, G. What's my mission?", answer: 5 },
                {
                    question: "Umm, one moment, G. I'm not ready to report in.",
                    answer: "No problem, Agent. Please report back when you're ready to begin.",
                    frame: "talking", endFrame: "turningBack", gameVar: "gIntro"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Are you ready to begin your mission debriefing?",
            response: [
                { question: "Affirmative, G. What's my mission?", answer: 5 },
                {
                    question: "Umm, one moment, G. I'm not ready to report in.",
                    answer: "No problem, Agent. Please report back when you're ready to begin.",
                    frame: "talking", endFrame: "turningBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Wonderful. Here's your mission.|As you know, over the last several months, Herbert's strikes against Club Penguin have become bolder and more dangerous. Yet he has eluded capture.",
            response: [
                {
                    question: "Yes. I've had a front row seat for his trouble making.",
                    answer: "A fact that we are now going to use to our advantage.",
                    frame: "talking", endFrame: "listening", nextLine: 6
                },
                {
                    question: "He's pretty good at sneaking away for a big guy...",
                    answer: "His fur acts as a natural camouflage. He could certainly teach our agents a thing or two about covert operations. ",
                    frame: "talking", endFrame: "listening", nextLine: 6
                },
                {
                    question: "Pretty lucky for a guy who's drifted here from the North Pole...",
                    answer: "Indeed.",
                    frame: "talking", endFrame: "listening", nextLine: 6
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "The objective of your next mission is to gather intelligence on Herbert's whereabouts.|We need you to find out as much as possible about his plans.",
            response: [
                { question: "If I find Herbert, shouldn't I try to capture him?", answer: 7 },
                { question: "Where do I begin?", answer: 7 }
            ]
        },
        {
            frame: ["talking", "pointing", "pointing"], endFrame: "listeningPointing",
            speak: "At this time, capturing him in the field would be too difficult. However, with advanced warning, we should be able to make a plan.|I've been working on a way to locate Herbert by tracking the signal of the spy phone he stole from you.|By placing tracking devices at key points around the island, we should be able to locate his position.",
            response: [
                { question: "What?", answer: 8 },
                { question: "Awesome!", answer: 8 }
            ]
        },
        {
            frame: ["explaining", "pointing", "explaining", "talking", "pointing"], endFrame: "listeningPointing",
            speak: "By setting up the tracking devices, we'll be able to tell where your old spy phone is. Wherever that phone is, Herbert will be nearby.|These three items here are the tracking devices.|In order to calculate the location of the spy phone, we'll need to spread them out across the island: one as high as possible, one as low as possible, and one out at sea.|I've marked the best locations on your map, but the method of installing the devices is up to you.|I've provided some materials and plans that might prove useful, but you'll need to find your own solutions.",
            response: [
                {
                    question: "Wait a second.  It sounds like I'm building my own gadgets for this mission. Why?",
                    answer: "Good question, Agent. I'm not entirely sure.  Your assignment comes straight from the Director, so I imagine there's a good reason for it.|Maybe you're being tested.",
                    frame: ["explaining", "talking"], endFrame: "listening", gameVar: "showX", nextLine: 9
                },
                {
                    question: "Sounds interesting, G. I enjoy a challenge.",
                    answer: "Most excellent, Agent.",
                    frame: "explaining", endFrame: "listening", gameVar: "showX", nextLine: 9
                }
            ]
        },
        {
            frame: ["pointing", "pointing", "explaining"], endFrame: "listening",
            speak: "This deflated rubber duck might prove useful for installing the device at sea, though it has a hole you'll have to patch.|I also drafted up some plans for a kite that might work for the high-point tracker. The rest is up to you, Agent.|Once you have the trackers in place, return to HQ and we'll see if we can locate Herbert. Questions?",
            response: [
                {
                    question: "Nope, I'm ready to go, G.",
                    answer: "Excellent, Agent. Let me know if I can be of any assistance.",
                    frame: "talking", endFrame: "turningBack", gameVar: "haveMission"
                },
                {
                    question: "Do you have any suggestions for constructing the kite?",
                    answer: "Kites are wonderful inventions, partially because they are so easy to build.|All you need are some sticks, some paper, and some string. Refer to the plans, and you should have no problems.|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "Do you have any suggestions for repairing the duck?",
                    answer: "The hole in the inflatable duck requires some simple adhesive to repair, and a pump to inflate.|Don't bother trying to blow it up yourself. That's how I broke it in the first place...|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "What's 432 divided by 27?",
                    answer: "16. Oh, I do enjoy math questions. Let me know if you have any others.|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Hello again Agent. Is there anything I can help you with?",
            response: [
                {
                    question: "Nope, sorry to bother you G.",
                    answer: "That's ok Agent. Let me know if I can be of any assistance.",
                    frame: "talking", endFrame: "turningBack"
                },
                {
                    question: "Do you have any suggestions for constructing the kite?",
                    answer: "Kites are wonderful inventions, partially because they are so easy to build.|All you need are some sticks, some paper, and some string. Refer to the plans, and you should have no problems.|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "Do you have any suggestions for repairing the duck?",
                    answer: "The hole in the inflatable duck requires some simple adhesive to repair, and a pump to inflate.|Don't bother trying to blow it up yourself. That's how I broke it in the first place...|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "What's 432 divided by 27?",
                    answer: "16. Oh, I do enjoy math questions. Let me know if you have any others.|Do you have any other questions, Agent?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                }
            ]
        }
    ],
    gMid: [
        {
            frame: ["talking", "talking"], endFrame: "listening", bubble: 4,
            speak: "Ahh, welcome back, Agent. Excellent work. The tracking devices are working perfectly. I was just calculating the location of your old spy phone. ",
            response: [
                { question: "And wherever that phone is, Herbert will be...", answer: 2 },
                { question: "Oh, please continue then.", answer: 2 }
            ]
        },
        {
            frame: ["talking", "talking"], endFrame: "listening", bubble: 4,
            speak: "That's interesting. The tracking devices show that your phone is just across the lake behind the Ski Lodge.|He's hiding right under our beaks. He's either incredibly smart and bold, or a little silly.",
            response: [
                {
                    question: "What's our next course of action?",
                    answer: "Now it's time to move in and gather information.",
                    frame: ["explaining", "talking"], endFrame: "listening", nextLine: 3
                },
                {
                    question: "He's close! Are we moving in to make the capture?",
                    answer: "Negative. This is still a recon mission. We need more information.",
                    frame: "explaining", endFrame: "listening", nextLine: 3
                }
            ]
        },
        {
            frame: ["pointing", "explaining"], endFrame: "turningBack", bubble: 4,
            speak: "Take these: the Binoculars 3000. They should let you view Herbert from a safe distance.|Head to the Lodge, and see if you can locate him. Then you'll receive more orders."
        },
        {
            frame: ["pointing", "explaining"], endFrame: "turningBack", bubble: 4,
            speak: "Take the Binoculars 3000. They should let you view Herbert from a safe distance.|Head to the Lodge, and see if you can locate him. Then you'll receive more orders."
        }
    ],
    gEnd: [
        {
            frame: "talking", endFrame: "listening",
            speak: "Welcome back, Agent. Excellent work. Now all we have to do is wait for Herbert to return and let his plans slip.",
            response: [
                {
                    question: "This top secret stuff is cool.",
                    answer: "Yes. We are the Penguin Secret Agency, after all. It suits us to be secret from time to time.|Oh! Here he comes! Watch through this monitor.",
                    frame: ["talking", "pointing"], endFrame: "watching"
                },
                { question: "Can I ask you some questions, G?", answer: 2 }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Certainly, Agent. What's on your mind?",
            response: [
                {
                    question: "What does the PSA plan to do if we manage to capture Herbert?",
                    answer: "It's hard to say at this point, Agent. We just don't want any more attacks. We need to brainstorm a solution soon.|Any other questions?",
                    frame: "talking", endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "Herbert seemed pretty happy. He's even dancing. What do you think?",
                    answer: "Dancing would suggest a certain amount of enjoyment.|Given what Herbert told you when you first met him, I'm surprised he is doing something fun. It's very interesting.|Any other questions?",
                    frame: ["talking", "talking", "talking"], endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "What's 347 x 58253?",
                    answer: "20,213,791. Trying to stump me, Agent? You'll have to try harder than that.|Any other questions?",
                    frame: ["talking", "talking"], endFrame: "listening", keepTalking: true, askOnce: true
                },
                {
                    question: "No, that's it.",
                    answer: "Oh! Here he comes! Watch through this monitor.",
                    frame: "pointing", endFrame: "watching"
                }
            ]
        },
        {
            frame: ["talking", "talking", "talking"], endFrame: "end",
            speak: "Hmm... It's unfortunate that he found the camera. But I think our mission has been successful.|We'll review the footage, and should Herbert try anything, we'll be ready for him.|Excellent work, Agent. We'll be in contact soon."
        }
    ],
    GPhone: [
        {
            frame: "talking",
            speak: "Hello Agent. It seems you have correctly placed all the transmitters, please report back to the HQ."
        },
        {
            frame: "talking", endFrame: "talking",
            speak: "Update me, Agent. Have you located Herbert?",
            response: [
                { question: "Affirmative. He's at a small campsite across the lake.", answer: 3 },
                { question: "Uh, yeah. And he was… dancing...", answer: 3 }
            ]
        },
        {
            frame: "talking", endFrame: "talking",
            speak: "Excellent. Anything else?",
            response: [
                { question: "Yes, he just left the camp and left the spy phone behind.", answer: 4 }
            ]
        },
        {
            frame: ["talking", "talking"], endFrame: "talking",
            speak: "Hmm... If we can recover the phone, we can connect it to the Binoculars 3000 and set up a surveillance camera.|Here are your orders, Agent: Find a way across the pond, recover your spy phone, and improvise a makeshift camera.  Hide it and then return to HQ.",
            response: [
                {
                    question: "Affirmative. Over and out.",
                    answer: "Good luck, Agent.",
                    frame: "talking", endFrame: "listening"
                },
                {
                    question: "Aye aye, Captain!",
                    answer: "Good luck, Agent.",
                    frame: "talking", endFrame: "listening"
                }
            ]
        },
        {
            frame: "talking",
            speak: "Agent, I'm receiving the transmission. Get back to HQ immediately."
        }
    ],
    lodgePengs: [
        {
            frame: ["arguing2", "arguing", "arguing2"], endFrame: "arguing",
            speak: "What if we paint one side blue?|I'm not sure if that would work. It would still be tricky finding four with only one piece.|What if we broke it into four pieces?",
            response: [
                {
                    question: "Umm, hey guys. What are you up to?",
                    answer: "Oh, hey. We're just trying to play a round of Find Four.",
                    frame: "turning", endFrame: "listening", gameVar: "lodgeIntro", nextLine: 2
                },
                {
                    question: "Are you guys trying to play Find Four with one piece?",
                    answer: "Oh, hello. Well, we'd prefer to play with more than just one.",
                    frame: "turning", endFrame: "listening", gameVar: "lodgeIntro", nextLine: 2
                }
            ]
        },
        {
            frame: "talking2", endFrame: "listening",
            speak: "Unfortunately, we could only find one piece. The rest of them are missing.",
            response: [
                {
                    question: "Well, I came here to look for some things. I'll keep an eye out for them.",
                    answer: "Hey, thanks a lot! It will be like the ultimate Find Four game!|More like Find Forty-Four.",
                    frame: ["talking", "talking2"], endFrame: "turningBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Did you find all the pieces yet?",
            response: [
                {
                    question: "No, I haven't found anything yet.",
                    answer: "Okay well let us know when you have found them.",
                    frame: "talking", endFrame: "turningBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening",
            speak: "Did you find all the pieces yet?",
            response: [
                {
                    question: "I have found a few, but I am still searching for more.",
                    answer: "Okay, well let us know when you have found them.",
                    frame: "talking", endFrame: "turningBack"
                }
            ]
        },
        {
            frame: ["cheering", "cheering2", "cheering"], endFrame: "turningBack",
            speak: "Hey, you did it!|You found them!|Now we can finally determine who is the greatest Find Four player of all.|Actually, I think this guy is, but let's play anyway."
        }
    ],
    rory: [
        {
            frame: "talking", endFrame: "listening", bubble: 5,
            speak: "Howdy, friend. Good to see you again.",
            response: [
                { question: "Umm, excuse me? Is The Mine track open?", answer: 2 },
                { question: "Hey Rory! Mind if I send a mine cart down?", answer: 2 }
            ]
        },
        {
            frame: "talking", endFrame: "listening", bubble: 5,
            speak: "I'd love to hurl a cart down the track, but no one can surf the steel until I'm done repairs.",
            response: [
                {
                    question: "That's too bad. Thanks anyway. See ya.",
                    answer: "Take it easy.",
                    frame: "talking", endFrame: "start", bubble: 5
                },
                {
                    question: "Is there any way I can help?",
                    answer: "Well, if you're offering, I'm listening. An extra flipper would be handy.|I'm fixing the troughs on the shack here. If you can climb up and help me figure 'em out, that would be mighty fine.",
                    frame: ["talking", "pointing"], endFrame: "start", bubble: 5, gameVar: "troughFixed", gameValue: "needs"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening", bubble: 5,
            speak: "Woohoo! Nice work there. You should consider joining my construction crew. You got time for one more job?",
            response: [
                { question: "Yeah, sure.", answer: 5, gameVar: "roryNeedHelp" },
                {
                    question: "Actually, I've got to go. I'll be back later.",
                    answer: "Sounds good. I'll see you then. Unless my eyes are closed...",
                    frame: "talking", endFrame: "start", bubble: 5, gameVar: "roryNeedHelp"
                }
            ]
        },
        {
            frame: "talking", endFrame: "listening", bubble: 5,
            speak: "Thanks again for your great work. Let me know if you've got time for one more job.",
            response: [
                { question: "Yeah, sure.", answer: 5, gameVar: "roryNeedHelp" },
                {
                    question: "Actually, I've got to go. I'll be back later.",
                    answer: "Sounds good. I'll see you then. Unless my eyes are closed...",
                    frame: "talking", endFrame: "start", bubble: 5, gameVar: "roryNeedHelp"
                }
            ]
        },
        {
            frame: ["talking", "talking"], endFrame: "listening", bubble: 5,
            speak: "You see that mine cart on its side? It took one too many back-flips on a corner, if you know what I mean.|It could use some tender care and a welding torch.",
            response: [
                {
                    question: "I'll do my best.",
                    answer: "Thanks, I am sure you will do a great job!",
                    frame: "talking", endFrame: "start", bubble: 5, gameVar: "needToWeld"
                },
                {
                    question: "On second thought, I've got some other things to do first.",
                    answer: "No sweat. Which is what you get if you don't work hard.",
                    frame: "talking", endFrame: "start", bubble: 5, gameVar: "needToWeld"
                }
            ]
        },
        {
            frame: ["talking", "talking"], endFrame: "leaving", bubble: 5,
            speak: "I haven't seen welding that good since Gary got bored and built the Clock Tower!|Now, if you'll excuse me, I've got to get a wrench and a mop over to the Pizza Parlor. Happy handymanning!"
        }
    ],
    mechanicPeng: [
        {
            frame: "default", endFrame: "default",
            speak: "Come on, you old biscuit. Why won't you start?",
            response: [
                {
                    question: "Hey, what seems to be the trouble?",
                    answer: "Oh, this old boat's giving me grief.",
                    endFrame: "turningAround"
                },
                {
                    question: "Is the boat broken?",
                    answer: "Oh, this old boat's giving me grief.",
                    endFrame: "turningAround"
                },
                {
                    question: "Hey, can I borrow that air pump?",
                    answer: "Well...",
                    endFrame: "turningAround", gameVar: "askedAboutPump"
                }
            ]
        },
        {
            frame: "sadTalking", endFrame: "sadListening",
            speak: "I've filled up the gas, checked the oil and the engine... everything! And I still can't get it to start.",
            response: [
                { question: "Here, let me see if I can get it started.", answer: 4, gameVar: "tryFixBoat" },
                { question: "Good luck. I hope you get it running.", answer: 5 }
            ]
        },
        {
            frame: "sadTalking", endFrame: "sadListening",
            speak: "I don't mind lending it to you.  But I can't until I figure out what the problem is.",
            response: [
                { question: "Here, let me see if I can get it started.", answer: 4, gameVar: "tryFixBoat" },
                { question: "Good luck. I hope you get it running.", answer: 5 }
            ]
        },
        {
            frame: "sadTalking2", endFrame: "watching",
            speak: "Be my guest. I just can't figure what the problem is."
        },
        {
            frame: "sadTalking", endFrame: "turningBack",
            speak: "Take it easy."
        },
        {
            frame: "jumpTalking", endFrame: "excitedListening",
            speak: "Well, what do you know? It just needed a good strong pull. Thanks a lot. Is there anything I can help you with in return?",
            response: [
                { question: "Actually, could I borrow that pump?", answer: 7 }
            ]
        },
        {
            frame: "fixedTalking", endFrame: "excitedListening",
            speak: "You bet. Use it for as long as you want. I'm going to take the boat out soon, so I won't need it for a while. Thanks again!",
            response: [
                { question: "Glad to be of help!", answer: 8, gameVar: "allowedPump" }
            ]
        },
        {
            frame: "fixedTalking", endFrame: "foldingRope",
            speak: "See you later!"
        },
        {
            frame: "ropeTalking", endFrame: "ropeListening",
            speak: "Thanks again. I know who to call if I need any more help."
        }
    ],
    plazaPengs: [
        {
            frame: "yellowTalk1", endFrame: "bowling", bubble: 1,
            speak: "Alright, now watch closely. Ed McCool is about to show you why he's the best puffle bowler on the island."
        },
        {
            frame: ["bowling", "greenTalk1", "yellowTalk2", "greenTalk2", "yellowTalk3", "greenTalk3"], endFrame: "blowingBubble", bubble: [1, 2, 1, 2, 1, 2],
            speak: "Nice! Good going, Ed McCool!|Very impressive.|He practices all the time. Does your puffle have any special talents or tricks?|Well, the only thing Destructo practices every day is chewing gum.|Can he blow bubbles?|I'm not sure. Let's find out. Hey Destructo, blow a bubble!"
        },
        {
            frame: ["greenTalk4", "yellowTalk4", "greenTalk5", "yellowTalk5", "greenTalk6", "yellowTalk6"], endFrame: "stuckListening", bubble: [2, 1, 2, 1, 2, 1],
            speak: "Well, that really bursts my bubble...|Actually, I was kind of blown away by it.|This is a pretty sticky situation|By gum, you're right!|What should we chew? I mean do.|Hey there! Can you lend us a flipper?",
            response: [
                { question: "Sure, I'd be happy to help.", answer: 4 },
                { question: "Umm... I gotta go... Somewhere else...", answer: 5 }
            ]
        },
        {
            frame: ["greenTalk7", "yellowTalk7", "greenTalk8", "yellowTalk8", "greenTalk9"], endFrame: "stuckListening", bubble: [2, 1, 2, 1, 2],
            speak: "Alright, I'll hold still.|I'll hold my breath.|I'll hold my horses.|I'll hold my tongue.|I'll hold my end of the bargain.",
            response: [
                {
                    question: "Seriously guys! Shush!",
                    answer: "We'll be good.",
                    frame: "yellowTalk9", endFrame: "stuck", gameVar: "needGum"
                },
                { question: "Maybe I should go...", answer: 5, gameVar: "needGum" }
            ]
        },
        {
            frame: ["greenTalk10", "yellowTalk10"], endFrame: "stuck", bubble: [2, 1],
            speak: "Send help!|Send soap!"
        },
        {
            frame: ["greenTalk11", "yellowTalk11"], endFrame: "stuckListening", bubble: [2, 1],
            speak: "Oh good! You're back!|Can you help us out?",
            response: [
                { question: "Yeah, sure. I'll be happy to help.", answer: 4 },
                { question: "Umm... I gotta go... Somewhere else...", answer: 5, gameVar: "needGum" }
            ]
        },
        {
            frame: ["greenTalk12", "yellowTalk12", "greenTalk13", "yellowTalk13"], endFrame: "freeListening", bubble: [2, 1, 2, 1],
            speak: "Oh! Thank you so much!|Yeah, thanks a million.|Thank you from the bottom of our hearts.|Thanks a bunch.",
            response: [
                { question: "You're welcome!", answer: 8 },
                { question: "No thanks is necessary.", answer: 8 }
            ]
        },
        {
            frame: "greenTalk14", endFrame: "freeListening", bubble: 2,
            speak: "I wish there was some way to repay you",
            response: [
                {
                    question: "Do you mind if I take this gum?",
                    answer: "Yeah sure, it's all yours. Be careful, though. It's really sticky.|Have a good one! Thanks again!",
                    frame: ["greenTalk15", "yellowTalk14"], endFrame: "gettingGum", bubble: [2, 1]
                },
                {
                    question: "No worries. I'll just go throw this gum away.",
                    answer: "Yeah sure, it's all yours. Be careful, though. It's really sticky.|Have a good one! Thanks again!",
                    frame: ["greenTalk16", "yellowTalk15"], endFrame: "gettingGum", bubble: [2, 1]
                }
            ]
        },
        {
            frame: ["greenTalk17", "yellowTalk16"], endFrame: "free", bubble: [2, 1],
            speak: "What should we do now?|Let's waddle around and meet new friends."
        }
    ],
    herb: [
        {
            frame: "dancing", endFrame: "klutzy1", bubble: 3,
            speak: "I'm telling you, Klutzy - it's: put your right foot in, put your right foot out, put your right foot in, shake it, stomp it, twist and shout."
        },
        {
            frame: "northPole", endFrame: "klutzy2", bubble: 3,
            speak: "Well, that's how they played it at the North Pole."
        },
        {
            frame: "planning", endFrame: "klutzy3", bubble: 3,
            speak: "Alright. Well, we did what you wanted to do; now it's time to do what I want to do.|And that's talking about my next ingenious plan!"
        },
        {
            frame: "attention", endFrame: "klutzy4", bubble: 3,
            speak: "That's right. Now pay attention. What's the one thing those silly penguins love more than anything else?"
        },
        {
            frame: "denying", endFrame: "klutzy5", bubble: 3,
            speak: "No, other than that. And I don't know why they have such a hard time tipping it. It was easy for me."
        },
        {
            frame: "doubting", endFrame: "klutzy6", bubble: 3,
            speak: "Those don't even exist. Try again."
        },
        {
            frame: "puffles", endFrame: "klutzy7", bubble: 3,
            speak: "No Klutzy! Puffles! Those penguins love puffles! They absolutely adore the furry little rodents."
        },
        {
            frame: ["rodents", "alliteration", "alliteration", "shouting"], endFrame: "balloon", bubble: 3,
            speak: "I don't know. They look like rodents to me...|Those pernicious little penguins practically pamper those pesky pet puffles... Whoa, nice alliteration.|Anyway, my plan involves puffles. Lots and lots of puffles...|KLUTZY! PAY ATTENTION!"
        },
        {
            frame: "scolding", endFrame: "findingCamera", bubble: 3,
            speak: "Serves you right. Interrupting an ingenious plan is bad luck."
        },
        {
            frame: "findingCamera", endFrame: "end", bubble: 2,
            speak: "Well... look what we have here. A snoop!"
        }
    ]
};

export const MESSAGES = {
    misc: {
        message1: "You have too many items to pick this up. Try combining items to make more room.",
        message2: "It's dark in here. You might need something to help you see.",
        message3: "It would be rude to leave in the middle of a conversation.",
        message4: "You are already here.",
        message5: "Sorry, you can't pick up a tool if you are holding an item.",
        message6: "You can't leave a room while you're still holding an item.",
        message7: "You should put the item you are holding away before picking up another one.",
        message8: "This item will not help here.",
        message9: "It would be best if you didn't use the Flashlight and Night Vision Goggles at the same time.",
        message10: "It's too bright in here to use Night Vision Goggles.",
        message11: ""
    },
    inventory: {
        message1: "Nothing in this empty slot!",
        message2: "This would work better back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles won't help you right now.",
        message5: "There's enough light here already.",
        message6: "You successfully blew up the rubber ducky. That bubble gum worked well!",
        message7: "You should put all the pieces in one pile.",
        message8: "You need to patch the puncture in the rubber ducky before blowing it up!"
    },
    beach: {
        message1: "Some fishing supplies and the catch of the day.",
        message2: "Buoy number 6. Hmm, where can the others be found?",
        message3: "Nets sure have come in handy, but right now you don't need any.",
        message4: "This chair sure has a nice view of the clams.",
        message5: "You can make sand castles when you're finished your mission!",
        message6: "You should probably ask to borrow this pump before taking it.",
        message7: "You can come and visit the Lighthouse some other time."
    },
    berg: {
        message2: "This is no time to go treasure hunting.",
        message3: "The floating transmitter is working just fine."
    },
    dock: {
        message1: "You can go hop along the water when you're off duty."
    },
    forest: {
        message1: "Surfing at The Cove would be a lot of fun, but you have a mission to complete first."
    },
    forts: {
        message1: "This plaque explains Penguin Standard Time.",
        message2: "There will be plenty of time to play hockey once this mystery is solved."
    },
    gadget: {
        message1: "This robot looks like a tin can. It must be a prototype.",
        message2: "This is G's invention testing chamber. It's not on right now.",
        message3: "The AC 1000 looks like a plain old fan.",
        message4: "Looks like G's personal jet pack.",
        message5: "Looks like the Coffee Shop's missing a lot of java beans.",
        message6: "This is much too heavy to carry with you where you're going.",
        message7: "You wouldn't want to carry that message around in your pocket!",
        message8: "You already have a wrench in your spy phone.",
        message9: "Life rings sure are handy.",
        message11: "A penguin would sure look dapper with this snazzy hat on.",
        message12: "One of G's spare lab coats.",
        message13: "Looks like G takes lots of notes, too!",
        message14: "This must be an earlier version of the Aqua Grabber sub.",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge!",
        message16: "This spy phone isn't quite as compact as the one you have!",
        message17: "The test chamber doesn't seem to be available for testing right now.",
        message18: "You should ask G about this before you take it."
    },
    herbCamp: {
        message1: "This tree doesn't have a good view to put the camera in. Try another tree.",
        message2: "This tree is just perfect for the camera.",
        message3: "The camera looks like it is working just perfectly.",
        message4: "An empty bottle of hot sauce. Herbert sure likes hot sauce.",
        message5: "Looks like Herbert has been unsucessful at making a fire.",
        message6: "An empty fuel can.",
        message7: "Hmmmm... it seems that Herbert is planning on doing something with the puffles.",
        message8: "Even Herbert likes to get caught up on the local news.",
        message9: "A cup of ice cold water."
    },
    HQ: {
        message1: "Looks like Raoul 3000 isn't being used right now. Maybe G switched to tea.",
        message2: "Talk about a room with a view!",
        message3: "The special announcement board for agents.",
        message4: "An overhead map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message5: "There's nothing in here that you'd need right now.",
        message6: "G has these inventions locked up. It's probably best to leave them alone.",
        message7: "These cameras help G keep an eye on everything outside his gadget room.",
        message8: "The door is already unlocked.",
        message9: "Must be one of G's favorite ink blot paintings.",
        message10: "If only you could read squiggles.",
        message11: "Wow these binoculars look really cool!",
        message12: "This must be the video feed from Herbert's camp."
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
        message15: "You haven't finished finding all the pieces yet. Keep searching.",
        message16: "These penguins are looking for the game pieces. They probably don't want this item.",
        message17: "You should give them all the chips in one pile.",
        message18: "This looks like an intense game of Find Four. You should leave them to play their game.",
        message19: "You should talk to these penguins first before trying to give them something.",
        message20: "You should use the binoculars to spy on Herbert first before sneaking into his camp",
        message21: "You wouldn't want Herbert to catch you if you go back. You should head back to the HQ like G asked.",
        message22: "You can go fishing when you have completed your mission.",
        message23: "Now that you have found all the chips you should give them to these penguins."
    },
    attic: {
        message1: "There will be time to play Find Four later.",
        message2: "Do black puffles ever look this happy?",
        message3: "This looks like G's Finger Powered Laptop.",
        message4: "Looks like a comfy working space.",
        message5: "Looks like someone has been hard at work.",
        message6: "What an odd place to leave a Jackhammer..."
    },
    mineShack: {
        message4: "Using this would be a great way to get a transmitter underground.",
        message5: "This cart doesn't seem very safe to ride. It will have to be fixed to be of any use.",
        message6: "Great work, you have fixed the trough!",
        message7: "Great welding job, this cart now looks ready to go!",
        message8: "You should ask Rory first before you attempt to weld anything.",
        message9: "You should tip the cart up before trying to weld it.",
        message10: "Now that the cart is fixed you don't need to weld anything more.",
        message11: "This beam will not move, it is fixed firmly in place."
    },
    mtn: {
        message1: "You can go sled racing after the mission.",
        message2: "This is a great sign to find your way.",
        message3: "This sign post makes a great anchor."
    },
    town: {
        message1: "No time for shopping when you have work to do!",
        message2: "Dancing is fun, but you should finish the job at hand first.",
        message3: "There will be plenty of time for coffee later."
    },
    plaza: {
        message1: "Don't worry, the puffles will still be there when you've finished your tasks.",
        message2: "You can come back and watch a play later. Right now you have a job to do.",
        message3: "You can sit down, relax and have a pizza when you have time later.",
        message11: "There is no reason to go underground right now."
    },
    skiVillage: {
        message1: "Looks like the tourist contraption is closed.",
        message2: "You should come back and warm up by the fire another time.",
        message3: "Save going sled racing for later, right now there is a job to do.",
        message4: "This must be a really high-quality belt to have operated the lift for this long!",
        message5: "How did a starfish end up there?",
        message6: "G has a nice view of the hill from his office. He must love sled racing!"
    },
    sportShop: {
        message1: "Cool shoes! Better shop later when you're not on a mission.",
        message2: "Eye wear - they won't help with this mission.",
        message3: "You don't need to go in the change rooms right now.",
        message4: "Don't get distracted by the fancy clothes - there's work to do!",
        message5: "Snowboarding looks like fun.",
        message6: "You don't need anything in here right now.",
        message7: "That would be a ballistic way to board!",
        message8: "This is a life preserver ring.",
        message9: "Another one of G's strange contraptions-looks like a battery hooked up to a measuring device. Probably a good idea to leave it alone.",
        message10: "Looks like G likes to color in between projects.",
        message11: "Blueprints for G's various inventions.",
        message12: "This door won't open, G must have locked it.",
        message15: "Where would any agent be without a handy wrench?",
        message16: "Those surfboards look really fancy, they would be a lot of fun for Catchin' Waves."
    }
};
