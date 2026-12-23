export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Agent - thanks for coming so quickly. We have an unusual case for you today...|Are you ready for your briefing?",
            response: [
                { question: "I'm ready G. What's going on here?", answer: 3 },
                {
                    question: "Can you wait a few moments G? I'm not ready.",
                    answer: "Certainly Agent, but please report back soon. We need to act quickly.  ",
                    frame: "talking", endFrame: "start", gameVar: "gCon", gameValue: "intro"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again Agent, ready for the briefing?",
            response: [
                { question: "I'm ready G. What's going on here?", answer: 3 },
                {
                    question: "Can you wait a few moments G? I'm not ready.",
                    answer: "Certainly Agent, but please report back soon. We need to act quickly.  ",
                    frame: "talking", endFrame: "start", gameVar: "gCon", gameValue: "intro"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Let's start at the beginning. As I'm sure you know, tremors began about a week ago...|They were thought to be earthquakes, but were so strange that the PSA began investigating.",
            response: [
                {
                    question: "What do you mean by 'strange'?",
                    answer: "As in, there's no way these could be happening naturally...",
                    frame: "talking", endFrame: "talking", nextLine: 4
                },
                {
                    question: "They actually seemed kind of fun at first.",
                    answer: "To be honest, I thought so too at first...",
                    frame: "talking", endFrame: "talking", nextLine: 4
                }
            ]
        },
        {
            frame: "showingChart", endFrame: "foldingChart",
            speak: "Club Penguin is normally very peaceful. We do experience what are known as ice-tremors, but according to my geographical calculations...",
            response: [
                { question: "Whoa, whoa G! Give me the short version.", answer: 5 },
                { question: "Umm, that's a little too complicated for me G...", answer: 5 },
                { question: "Wow nice drawings, but what do they mean?", answer: 5 }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Simply put, we believe something, or someone, is causing these tremors on purpose. ",
            response: [
                {
                    question: "What? How is that possible?",
                    answer: "That's why you're here Agent...",
                    frame: "talking", endFrame: "talking", nextLine: 6
                },
                {
                    question: "I think I have an idea who's behind this...",
                    answer: "The PSA wants to gather evidence first, but we have suspicions Herbert may be involved...",
                    frame: "talking", endFrame: "talking", nextLine: 6
                }
            ]
        },
        {
            frame: "talking", endFrame: "tremor",
            speak: "This seismograph is keeping track of the earthquakes. When the next one hits, it will tell us where it's coming from, and we want you to investigate."
        },
        {
            frame: ["talking", "warning"], endFrame: "default2",
            speak: "Here we go! Good timing. According to these readings, that tremor started at the Docks...|Head out there and report back if you find anything. ",
            response: [
                {
                    question: "On my way G!",
                    answer: "Good luck Agent.",
                    frame: "talking", endFrame: "start", gameVar: "gCon", gameValue: "dock"
                },
                {
                    question: "Understood. I'll get to the bottom of this.",
                    answer: "Good luck Agent.",
                    frame: "talking", endFrame: "start", gameVar: "gCon", gameValue: "dock"
                }
            ]
        },
        {
            frame: "warning", endFrame: "start",
            speak: "Readings are still coming from the Docks. Head out there and check it out, Agent."
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello Agent, you seem to have a question on your mind.",
            response: [
                { question: "Ummm yes, what is Super Helium?", answer: 10, gameVar: "askG", gameValue: false },
                {
                    question: "No, sorry to bother you.",
                    answer: "Okay, no problem. You better get back to your mission though.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Oh that is a little something I have been working on to give parties a little extra 'lift'.",
            response: [
                {
                    question: "May I take it?",
                    answer: "Sure, but be extra careful with it.",
                    frame: "talking", endFrame: "start", gameVar: "askedG"
                },
                {
                    question: "Wow that should be really cool.",
                    answer: "Yes, anything to make a party more fun.",
                    frame: "talking", endFrame: "start", keepTalking: true, askOnce: true
                },
                {
                    question: "Hmm that is interesting, well I need to get going",
                    answer: "Okay Agent, good luck.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again Agent. The seismograph is still picking up unusual activity. Did you discover anything unusual at the Docks?",
            response: [
                { question: "I'll say! Herbert is digging underneath Club Penguin with a giant drill!", answer: 12 },
                {
                    question: "No not really.",
                    answer: "Well keep looking around we have to get to the bottom of this quickly.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "What? So Herbert IS responsible for this?",
            response: [
                { question: "He said he's digging tunnels underneath Club Penguin to make a distraction.", answer: 13 },
                {
                    question: "Yes, but I have no time to chat. I have to try and stop him.",
                    answer: "Alright Agent, go quickly.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Anything else?",
            response: [
                { question: "He had a map, but it blew away. ", answer: 14 }
            ]
        },
        {
            frame: ["talking", "talking", "talking"], endFrame: "secondTremor",
            speak: "Alright, we must act quickly...|Your mission now: discover Herbert's plan and stop him at any cost. Investigate the tunnels and track him down. Also, search for this missing map, it may be crucial...|I shall scramble our field agents at once, and..."
        },
        {
            frame: "warning", endFrame: "default1",
            speak: "Quickly Agent! Go and check for damage or clues.",
            response: [
                {
                    question: "On it, G.",
                    answer: "Good luck.",
                    frame: "wishingLuck", endFrame: "start", gameVar: "gCon", gameValue: "mission"
                },
                {
                    question: "Keep me posted, G.",
                    answer: "Good luck.",
                    frame: "wishingLuck", endFrame: "start", gameVar: "gCon", gameValue: "mission"
                }
            ]
        },
        {
            frame: "warning", endFrame: "start",
            speak: "Your mission is to discover Herbert's plan and stop him at any cost. Investigate the tunnels and track him down. Hurry Agent."
        },
        {
            frame: "warning", endFrame: "start",
            speak: "Quick Agent, get back to the Boiler Room and fix the boiler."
        }
    ],
    coffee: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Would you look at this mess?...|Although it's not like this is the first time this place has been turned upside down. And considering the Gift Shop, I guess it could be worse.",
            response: [
                {
                    question: "You haven't had the best of luck, hey?",
                    answer: "I'll take earthquakes over fuzzy lobster monsters any day.",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Here, I'll help you clean the cookies up.",
                    answer: "Hey, thanks! I appreciate that.",
                    frame: "thankful", endFrame: "start", gameVar: "needToCleanCookies"
                },
                {
                    question: "Excuse me, I can't stay to chat.",
                    answer: "Have a good day!",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "offering", endFrame: "default3",
            speak: "Hey, thanks again. Help yourself to some cookies. They're on the house!",
            response: [
                {
                    question: "Wow! Thank you!",
                    answer: "No problem, here you go.",
                    frame: "offering", endFrame: "givingCookie"
                },
                {
                    question: "No thanks. I'm not hungry right now.",
                    answer: "Ok, well come back anytime you would like one.",
                    frame: "offering", endFrame: "cleanedUp"
                }
            ]
        },
        {
            frame: "offering", endFrame: "default3",
            speak: "Can I help you with anything.",
            response: [
                {
                    question: "No thanks. I think I am good right now.",
                    answer: "Alright, come back anytime.",
                    frame: "offering", endFrame: "cleanedUp"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default4",
            speak: "Hello again, can I help you with anything?",
            response: [
                {
                    question: "Yes may I have a cookie please?",
                    answer: "No problem, here you go.",
                    frame: "chatting", endFrame: "givingCookie2"
                },
                {
                    question: "I am good for now thank you.",
                    answer: "Ok, I will be here if you need anything.",
                    frame: "chatting", endFrame: "finished"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default4",
            speak: "Hello, can I help you with anything?",
            response: [
                {
                    question: "No, I am good for now thank you.",
                    answer: "Ok, I will be here if you need anything.",
                    frame: "chatting", endFrame: "finished"
                }
            ]
        }
    ],
    herb: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again Agent. So good to see you.",
            response: [
                {
                    question: "Herbert! I should have known you were behind this!",
                    answer: "Surprised to see me? ",
                    frame: "talking", endFrame: "boasting", nextLine: 2
                },
                {
                    question: "So Herbert, we meet again...",
                    answer: "I told you we would meet again, my fine feathered friend!",
                    frame: "talking", endFrame: "boasting", nextLine: 2
                }
            ]
        },
        {
            frame: "boasting", endFrame: "default1",
            speak: "Do you like my drill? I've put that clock gear to good use, wouldn't you say?",
            response: [
                { question: "Did you remember to make this gadget waterproof?", answer: 3 },
                { question: "That's a drill? Looks more like an air conditioner on wheels.", answer: 3 }
            ]
        },
        {
            frame: ["talking", "boasting", "laughing"], endFrame: "default1",
            speak: "Laugh while you can Agent, because this time the joke's on you...|With this drill I've dug a number of tunnels beneath the island, and now we're going to have a little fun...|HAHAHA!",
            response: [
                {
                    question: "Herbert, you've gone too far! Surrender now, or else...",
                    answer: "HAHAHA!|Is that a trace of worry in your voice Agent? Finally realizing the big picture?",
                    frame: ["laughing", "talking"], endFrame: "boasting", nextLine: 4
                },
                {
                    question: "Don't do it Herbert! The PSA wants this to end. We're not your enemies!",
                    answer: "What's that? An appeal to friendship?...|Why Agent, if I didn't know better, I'd say you were giving up before the game has even started.",
                    frame: ["talking", "boasting"], endFrame: "boasting", nextLine: 4
                },
                {
                    question: "That will never happen. I've stopped you before and I'll stop you now.",
                    answer: "We'll see Agent. I'm afraid I'm quite prepared for you this time. ",
                    frame: "talking", endFrame: "boasting", nextLine: 4
                }
            ]
        },
        {
            frame: ["boasting", "talking", "talking", "showingMap", "laughingWithMap"], endFrame: "losingMap",
            speak: "We're going to play a little game, you and I...|I'm going to shake things up a bit, and while you're waddling around doing damage control, I'm going to make a small pick up...|I'm sure you will find this quite challenging...|The tunnels I've dug lead all over the island, and without this map, you'll never find your way...|HAHAHA!"
        },
        {
            frame: "losingMap", endFrame: "losingMap",
            speak: "AHH! The map! Klutzy, grab it!"
        },
        {
            frame: "losingMap", endFrame: "losingMap",
            speak: "AHH! Klutzy, don't grab it!"
        },
        {
            frame: ["stuttering", "leaving"], endFrame: "closingDoor",
            speak: "Umm... Well... No matter. I have the tunnels memorized. You still have no chance of defeating me...|Well, back to work. Take care Agent, and remember to bundle up. I have a feeling things are about to become much chillier."
        },
        {
            frame: "drillingAway", endFrame: "gone", bubble: 4,
            speak: "HAHAHA! No reverse this time! So long Agent!"
        }
    ],
    townPengs: [
        {
            frame: "warning", endFrame: "default1", bubble: 4,
            speak: "Be careful! Don't get too close!",
            response: [
                { question: "Whoa! What happened here?", answer: 2 },
                { question: "Umm... I don't suppose the Gift Shop is renovating?", answer: 2 }
            ]
        },
        {
            frame: ["explaining", "shocked"], endFrame: "default1", bubble: 4,
            speak: "I was just standing here when the ground started shaking!...|The next thing I know, the Gift Shop started sinking!",
            response: [
                {
                    question: "Was anyone hurt?",
                    answer: "I don't think so, but look at all the damage. How are we going to fix it?",
                    frame: "worrying", endFrame: "start", bubble: 4
                },
                {
                    question: "Did you notice anything strange?",
                    answer: "You mean other than the building sinking?...|Can't say that I did.",
                    frame: ["wondering", "shrugging"], endFrame: "start", bubble: 4
                },
                {
                    question: "Everyone should stay back until help arrives.",
                    answer: "I'm going to let everyone know...|This is quite a story!",
                    frame: ["reporting", "excited"], endFrame: "start", bubble: 4
                }
            ]
        },
        {
            frame: "impressed", endFrame: "start2",
            speak: "Wow that was incredible! What an ingenious way to fix the Gift Shop."
        }
    ],
    greenPeng: [
        {
            frame: "talking", endFrame: "start2",
            speak: "Yay! You fixed the Gift Shop. Thank you so much."
        },
        {
            frame: "talking", endFrame: "start2",
            speak: "Thank you for fixing the Gift Shop!"
        }
    ],
    newsPeng: [
        {
            frame: "reading", endFrame: "reading",
            speak: "This line sure is long, good thing I brought my paper to read."
        },
        {
            frame: "start", endFrame: "default2",
            speak: "Haha! Take that, Puzzle Shuffle! You're no match for me!",
            response: [
                {
                    question: "Hello. Are you in line for The Stage?",
                    answer: "You bet. I've been waiting for weeks to see this play. I hear it's groundbreaking, which I think means it's really good.",
                    frame: "talking", endFrame: "talking", gameVar: "needPizza", nextLine: 3
                },
                {
                    question: "Hey, could I see that newspaper?",
                    answer: "Sorry friend, but I'm not finished with it just yet. Still have the jokes and poems to read.",
                    frame: "talking", endFrame: "talking", gameVar: "needPizza", nextLine: 3
                },
                {
                    question: "Excuse me, I don't have time to chat.",
                    answer: "What? Were you talking to me? No worries. Take care.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "start",
            speak: "Though I wish I could have a delicious double meat pizza, extra grey fish right now. But I'm not going to risk losing my place in line to get one."
        },
        {
            frame: "eating", endFrame: "default3",
            speak: "Gadzooks! Now that's the stuff! I was starving. Is there anything I can do for you in return?",
            response: [
                {
                    question: "Actually, could I have your newspaper?",
                    answer: "You bet. It's all yours my friend.",
                    frame: "givingPaper", endFrame: "fed"
                },
                {
                    question: "I'll trade you for your newspaper.",
                    answer: "You bet. It's all yours my friend.",
                    frame: "givingPaper", endFrame: "fed"
                },
                {
                    question: "A good deed is its own reward.",
                    answer: "I think you ought to take this newspaper at least. I'm finished.",
                    frame: "givingPaper", endFrame: "fed"
                }
            ]
        },
        {
            frame: "enjoying", endFrame: "fed",
            speak: "Mmmm, yum this pizza is good."
        }
    ],
    pizza: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, is there anything I can get you?",
            response: [
                {
                    question: "Double meat pizza with extra grey fish please!",
                    answer: "Sure thing. One nice warm pizza coming right up.",
                    frame: "talking", endFrame: "serving"
                },
                {
                    question: "No, I'm good thanks.",
                    answer: "Okay, come back again.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, is there anything I can get you?",
            response: [
                {
                    question: "No, I'm good thanks.",
                    answer: "Okay, come back again.",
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
                    answer: "Okay, come back again.",
                    frame: "talking", endFrame: "start"
                }
            ]
        }
    ],
    balloonPenguin: [
        {
            frame: "talking", endFrame: "notTalking",
            speak: "These balloons are tricky to tie!",
            response: [
                {
                    question: "Hey, do you mind if I take some of these balloons?",
                    answer: "Help yourself! I'm done with them, so you can have the whole box.",
                    frame: "pointing", endFrame: "start", gameVar: "balloonsAvailable"
                },
                {
                    question: "Excuse me, I can't chat right now.",
                    answer: "Heh heh, sure you can't. So I guess that means you don't have time to help me tie balloons either...",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "notTalking",
            speak: "These balloons are tricky to tie!",
            response: [
                {
                    question: "Excuse me, I can't chat right now.",
                    answer: "Heh heh, sure you can't. So I guess that means you don't have time to help me tie balloons either...",
                    frame: "talking", endFrame: "start"
                }
            ]
        }
    ],
    barrelPenguin: [
        {
            frame: "talking", endFrame: "start",
            speak: "Be careful! Those earthquakes shook up these barrels of cream soda. They look like they're about to blow.",
            response: [
                {
                    question: "What should we do?",
                    answer: "Let's keep these steady and wait for them to settle down a bit.",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Are they safe enough to take with me?",
                    answer: "I think so. They should be safe to carry with you, but watch out! If you shake it, it might blow up!",
                    frame: "talking", endFrame: "start", gameVar: "barrelAvailable"
                },
                {
                    question: "Heh heh. Let's try shaking one.",
                    answer: "Ha ha ha! Well, I suppose one or two wouldn't hurt. Grab onto a barrel, and shake it back and forth to see what happens.",
                    frame: "talking", endFrame: "start", gameVar: "barrelAvailable"
                }
            ]
        },
        {
            frame: "talking", endFrame: "start",
            speak: "These barrels look like they'll blow any moment! I hope there aren't any more earthquakes...",
            response: [
                {
                    question: "What should we do?",
                    answer: "Let's keep these steady and wait for them to settle down a bit.",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Are they safe enough to take with me?",
                    answer: "I think so. They should be safe to carry with you, but watch out! If you shake it, it might blow up!",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Heh heh. Let's try shaking one.",
                    answer: "Ha ha ha! Well, I suppose one or two wouldn't hurt. Grab onto a barrel, and shake it back and forth to see what happens.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "start",
            speak: "Whoa! That cream soda is serious business! No wonder Rockhopper likes it so much. Be careful if you take any."
        },
        {
            frame: "planning", endFrame: "start2",
            speak: "You know... party planning is a lot more work than I thought!"
        }
    ],
    herbEnd: [
        {
            frame: "reaching", endFrame: "grabbing",
            speak: "Klutzy, hand me that 7/16 wrench."
        },
        {
            frame: ["working", "working"], endFrame: "working",
            speak: "This is a 1/2 wrench, Klutzy! Must I do everything myself?...|Haha! Just a few more cranks and this beautiful boiler is ours Klutzy! No more chilly nights for us...",
            response: [
                { question: "Freeze right there, Herbert!", answer: 3 }
            ]
        },
        {
            frame: "shocked", endFrame: "default1",
            speak: "What? No! That's impossible! How did you find me?",
            response: [
                { question: "Simple. I found the map, fixed the mess, and caught you red handed.", answer: 4 },
                { question: "Never underestimate an agent.", answer: 4 },
                { question: "You don't exactly blend in with the crowd, Herbert.", answer: 4 }
            ]
        },
        {
            frame: "complaining", endFrame: "default2",
            speak: "I can't believe this! So much planning, building, and scheming and you've already caught up to me?",
            response: [
                { question: "I said freeze Herbert. You've caused enough trouble today.", answer: 5 }
            ]
        },
        {
            frame: ["ranting", "mocking", "ranting"], endFrame: "default3",
            speak: "Oh please! Have I upset you and your little friends? HA! I don't see why...|You've got music, games, and delicious vegetarian pizza! Not only that, you and your little friends party ALL THE TIME!...|If I had actually cut down that Lodge, you would have probably thrown a party for that too.",
            response: [
                { question: "The jig is up Herbert. Drop the wrench and come quietly.", answer: 6 },
                { question: "And next we'll be throwing a 'We Caught Herbert' party. ", answer: 6 }
            ]
        },
        {
            frame: ["laughing", "denying"], endFrame: "default3",
            speak: "HAHA!|I admit, my fowl friend, you are sharp. But I shall never be fooled or tricked by the likes of you. Your success has been nothing but luck so far.",
            response: [
                { question: "I don't think it was luck. I stopped your plan to chop down the Lodge with a pizza.", answer: 7 }
            ]
        },
        {
            frame: "denying", endFrame: "default3",
            speak: "No you didn't! That was just a simple mistake! My plans are genius, and you know it! ",
            response: [
                { question: "I don't mean to be mean, but your plans aren't very good.", answer: 9 },
                { question: "Your plans are actually pretty fun to foil.", answer: 9 }
            ]
        },
        {
            frame: "denying", endFrame: "default3",
            speak: "No you didn't! That was just a simple mistake! My plans are genius, and you know it! ",
            response: [
                { question: "I don't mean to be mean, but your plans aren't very good.", answer: 9 },
                { question: "Your plans are actually pretty fun to foil.", answer: 9 }
            ]
        },
        {
            frame: ["scheming", "threatening"], endFrame: "smashing",
            speak: "NO! That's not true! I CAN outsmart you! I CAN succeed!...|WHY DON'T MY PLANS EVER WORK?"
        },
        {
            frame: ["escaping", "escaping"], endFrame: "running", bubble: 3,
            speak: "Uh oh...|Umm... I think it's time to be going, Klutzy. Come along."
        },
        {
            frame: "running", endFrame: "leaving", bubble: 4,
            speak: "Do yourself a favor, Agent. This boiler is about to blow. Get out of here while you still can."
        },
        {
            frame: "boilerBroken", endFrame: "phoneCall", bubble: 4,
            speak: "What in blue blazes? Why won't the drill start? Did you fiddle with it?...|Quick Klutzy, plan B. Run away!...|Okay now was that a left or a right, oh no now I have forgotten."
        },
        {
            frame: "boilerBroken", endFrame: "phoneCall", bubble: 4,
            speak: "Curses! The drill is too close to the wall, and there's no reverse!...|Quick Klutzy, plan B. Run away!...|Okay now was that a left or a right, oh no now I have forgotten!"
        }
    ],
    gEnd: [
        {
            frame: ["talking", "pointing"], endFrame: "default1",
            speak: "Excellent work Agent! Other field agents have been reporting from all over the island. It looks like you've prevented certain disaster.",
            response: [
                {
                    question: "But Herbert got away... We're back at square one.",
                    answer: "I wouldn't be so sure, Agent. It seems Herbert has lost himself in the tunnels he made. Without his map, he may be stuck there for some time.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "What about all the damage underground?",
                    answer: "We're sending teams in to fill in the hole at the Docks, to make sure no one gets hurt or lost...|They'll also ensure the Gift Shop is secure. Stupendous work restoring it.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "Thank you G. Just doing my duty.",
                    answer: "You've done a great job Agent.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "I managed to recover the Clock Tower's Prime Gear from Herbert.",
                    answer: "Wonderful, Agent! If you can just give it to me I can find a safe place to store it.",
                    frame: "talking", endFrame: "waiting", gameVar: "gNeedGear"
                }
            ]
        },
        {
            frame: ["talking", "pointing"], endFrame: "default1",
            speak: "Excellent work Agent! Other field agents have been reporting from all over the island. It looks like you've prevented certain disaster.",
            response: [
                {
                    question: "But Herbert got away... We're back at square one.",
                    answer: "I wouldn't be so sure, Agent. It seems Herbert has lost himself in the tunnels he made. Without his map, he may be stuck there for some time.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "What about all the damage underground?",
                    answer: "We're sending teams in to fill in the hole at the Docks, to make sure no one gets hurt or lost...|They'll also ensure the Gift Shop is secure. Stupendous work restoring it.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "Thank you G. Just doing my duty.",
                    answer: "You've done a great job Agent.",
                    frame: "talking", endFrame: "default2", keepTalking: true, askOnce: true
                },
                { question: "What are we going to do about Herbert now?", answer: 5 }
            ]
        },
        {
            frame: "takingGear", endFrame: "holdingGear",
            speak: "Thank you, Agent. This will not only make a good back up gear, but Herbert won't be able to use it for his plans any more.",
            response: [
                { question: "What are we going to do about Herbert now?", answer: 4 }
            ]
        },
        {
            frame: "takingGear", endFrame: "end",
            speak: "The PSA can no longer afford to wait for Herbert to act in order to capture him. We will have to come up with a plan of action...|Stay on alert Agent. The next time we call you in, we will be needing your help on this."
        },
        {
            frame: "talking", endFrame: "endWithoutGear",
            speak: "The PSA can no longer afford to wait for Herbert to act in order to capture him. We will have to come up with a plan of action...|Stay on alert Agent. The next time we call you in, we will be needing your help on this."
        },
        {
            frame: "talking", endFrame: "waiting",
            speak: "If you can give me the gear we can finish up here."
        }
    ],
    GPhone: [
        {
            frame: "talking",
            speak: "Hello Agent. I am getting some strange readings from the Boiler Room. Is everything all right?",
            response: [
                {
                    question: "The boiler is over heating and Herbert is getting away!",
                    answer: "Don't worry about Herbert. Right now your priority is to fix the boiler.",
                    frame: "talking"
                },
                {
                    question: "Help! I think the boiler is going to explode.",
                    answer: "Don't worry Agent the boiler won't explode but you will need to fix it immediatly.",
                    frame: "talking"
                }
            ]
        },
        {
            frame: "talking",
            speak: "Hello Agent. It seems that you have the boiler back under control. Please report to the HQ as soon as possible."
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
        message9: "It would be best if you didn't use the Lantern and Night Vision Goggles at the same time.",
        message10: "It's too bright in here to use Night Vision Goggles.",
        message11: ""
    },
    inventory: {
        message1: "Nothing in this empty slot!",
        message2: "This would work better back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles won't help you right now.",
        message5: "There's enough light here already.",
        message6: "You already have a balloon.",
        message7: "You got the map piece out of the newspaper!",
        message8: "You already have a barrel.",
        message9: "You already have a deflated balloon."
    },
    beach: {
        message1: "Some fishing supplies and the catch of the day.",
        message2: "Buoy number 6. Hmm, where can the others be found?",
        message3: "One net should be enough for now.",
        message4: "This chair sure has a nice view of the clams.",
        message5: "You can make sand castles when you're finished your mission!"
    },
    boilerRoom: {
        message1: "Now's not the time to go to the pool!",
        message2: "No need to switch fuses when the power's already on!",
        message3: "You won't need these tools with your spy phone handy.",
        message4: "This umbrella would be handy if it was raining.",
        message5: "You already have a hammer.",
        message6: "The valve is working properly, so it's best to leave it alone.",
        message7: "No time to rummage through the archives when there's a job to do!",
        message8: "Better leave the lights on for now.",
        message20: "Wow, you've fixed the boiler!",
        message21: "That is one mighty fine fix up job!"
    },
    coffee: {
        message1: "You can go and read after you've completed your mission.",
        message2: "The employee must have locked this door because of the tremors.",
        message3: "You should probably talk to the Coffee Shop staff first.",
        message4: "Ketchup and mustard in your hot chocolate?",
        message10: "Great work! You cleaned up all the cookies!",
        message11: "Things are a mess in here after the tremors.",
        message12: "Hmmm... yes... very nice. The brush strokes in this painting are simply divine.",
        message13: "You will need to put that item away before you can pick up any cookies."
    },
    dock: {
        message1: "You can go hop along the water when you're off duty."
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
        message18: "You should ask G about this before you take it.",
        message19: "This must be G's lunch. It smells good!",
        message20: "You hear your stomach growling when looking at the picture of the tasty fish."
    },
    giftShop: {
        message1: "You don't need to go in the change rooms right now.",
        message2: "Those are some fine looking shoes.",
        message3: "Looks like the rookie agent locked up the coins safely for the owner.",
        message20: "You can't go out that way, something seems to be blocking the door."
    },
    giftShopAnim: {
        message1: "The Gift Shop could sure use a lift.",
        message2: "You will have to be a little faster. Those balloons don't last very long.",
        message3: "The Gift Shop can't float there forever. You'll need something to catch it.",
        message4: "The net needs something to keep it in place.",
        message5: "Looks like those stakes needed to be hammered down.",
        message6: "If the cream soda was shaken up a little more it might work better.",
        message7: "The Gift Shop can't stay there forever. You'll need something to catch it.",
        message8: "You will have to be a little faster, the Gift Shop doesn't stay there very long."
    },
    giftShopOffice: {
        message1: "The door is locked.",
        message2: "There's no time for personal computing now!",
        message3: "Nothing but dust bunnies under there.",
        message4: "Bulletin boards are great places to keep to do lists.",
        message5: "Green means go, red means stop.",
        message6: "It's too high to jump through the window!"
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
        message10: "If only you could read squiggles."
    },
    lighthouse: {
        message1: "This seems to be a miniature of a vehicle used to drive on snow.",
        message2: "You don't need any rope right now.",
        message3: "Someone left their wheel here.",
        message4: "Now is not the time for a snack.",
        message5: "Important gear for a seaworthy adventure.",
        message6: "One net should be more than enough.",
        message7: "With all the tremors it is probably best to stay away from high places.",
        message8: "Maybe you should ask if you can borrow some balloons first.",
        message9: "You probably shouldn't have any of this cream soda without asking.",
        message10: "Wow, who could drink this much cream soda?"
    },
    nightClub: {
        message1: "With all the tremors it is probably safer to stay down here.",
        message2: "With all the tremors it is probably safer to stay up here.",
        message3: "You can play games in the Lounge when you're not on duty.",
        message4: "Looks like some posters for bands playing at the Lighthouse stage.",
        message5: "What a strange place to hang a curtain.",
        message6: "No time for spinning discs today - there's work to do!"
    },
    town: {
        message1: "No time for shopping when you have work to do!",
        message2: "Dancing is fun, but you should finish the job at hand first.",
        message10: "This puffle looks sad. Maybe if you give him something he will cheer up.",
        message11: "This puffle sure likes cookies!",
        message12: "This puffle sure looks snazzy in that hat.",
        message13: "Wow if the puffle had a hat with bigger propellers it could fly a little higher.",
        message14: "The map piece is too high up, you will have to find a way to get it down.",
        message15: "This place is a mess, it must have been caused by the tremors.",
        message16: "The window is too high to climb through."
    },
    pizza: {
        message1: "The Pizzatron can wait for now. There's urgent business at hand!",
        message2: "Good idea, but salt and pepper won't really help with these tremors!",
        message3: "This is for pulling the pizzas out of the oven. You won't need this for your quest."
    },
    plaza: {
        message1: "Don't worry, the puffles will still be there when you've finished your tasks.",
        message2: "You're definitely too busy to wait in the lineup for this play!",
        message10: "You have no time to go wandering in the Forest.",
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
        message13: "This spring is too small to use for the clock.",
        message14: "You suddenly crave marshmallows for some reason.",
        message15: "Where would any agent be without a handy wrench?"
    },
    underground: {
        message1: "The Gift Shop door won't open. Something seems to be blocking it.",
        message2: "This pipe is blocking the door to the Gift Shop.",
        message3: "This looks like the missing gear from the Clock Tower.",
        message4: "This pipe must have been pulled down with the Gift Shop",
        message5: "It would be to dangerous to go through here untill the Gift Shop is fixed in place."
    }
};
