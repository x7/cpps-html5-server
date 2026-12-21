export const DIALOG = {
    rookie: [
        {
            frame: "talking", endFrame: "start", bubble: 3,
            speak: "Thank goodness you’re here! The coins have been stolen from the vault and we have to get them back.|I’m new to this whole Secret Agent thing and was told to guard the vault until another agent arrived.",
            response: [
                { question: "So you're a new agent? Welcome to the team.", answer: 2 },
                { question: "Have you noticed anything unusual or strange?", answer: 3 },
                {
                    question: "I came as soon as I could. Stay here while I look around.",
                    answer: "Ok. That sounds good. I’ll be here, keeping guard.",
                    frame: "talking", endFrame: "start", bubble: 3
                },
                {
                    question: "Did the door appear to be tampered with when you got here?",
                    answer: "Actually, no. The door was totally secure. See? I can close it without any problems.",
                    frame: "talking", endFrame: "closeDoor", bubble: 3
                }
            ]
        },
        {
            frame: "talking", endFrame: "start", bubble: 3,
            speak: "Thank you, I am glad to be here and hope to be a big help. Now that you are here, what should we do?",
            response: [
                { question: "Have you noticed anything unusual or strange?", answer: 3 },
                {
                    question: "I came as soon as I could. Stay here while I look around.",
                    answer: "Ok. That sounds good. I’ll be here, keeping guard.",
                    frame: "talking", endFrame: "start", bubble: 3
                },
                {
                    question: "Did the door appear to be tampered with when you got here?",
                    answer: "Actually, no. The door was totally secure. See I can close it without any problem.",
                    frame: "talking", endFrame: "closeDoor", bubble: 3
                }
            ]
        },
        {
            frame: "talking", endFrame: "start", bubble: 3,
            speak: "You mean other than an empty vault? No, nothing strange.",
            response: [
                {
                    question: "Did the door appear to be tampered with when you got here?",
                    answer: "Actually, no. The door was totally secure. See I can close it without any problem.",
                    frame: "talking", endFrame: "closeDoor", bubble: 3
                },
                {
                    question: "Stay here while I look around.",
                    answer: "Ok. That sounds good. I’ll be here, keeping guard.",
                    frame: "talking", endFrame: "start", bubble: 3
                }
            ]
        },
        {
            frame: "talking", endFrame: "start", bubble: 3,
            speak: "Did you find anything that will help solve the mystery?",
            response: [
                {
                    question: "Did the door appear to be tampered with when you got here?",
                    answer: "Actually, no. The door was totally secure. See I can close it without any problem.",
                    frame: "talking", endFrame: "closeDoor", bubble: 3
                },
                {
                    question: "Stay here while I look around.",
                    answer: "Ok. That sounds good. I’ll be here, keeping guard.",
                    frame: "talking", endFrame: "start", bubble: 3
                }
            ]
        },
        {
            frame: "closedDoorSpeech", endFrame: "closedDoor", bubble: 4,
            speak: "The door is nice and secure, solid as a rock... well actually metal.",
            response: [
                {
                    question: "That’s good. Now open up the door again so I can look inside.",
                    answer: "Sure, no problem!",
                    frame: "closedDoorSpeech", endFrame: "openDoor", bubble: 4
                },
                {
                    question: "Yes, looks secure. Ok well I am going to look around.",
                    answer: "OK, I will stay here!",
                    frame: "closedDoorSpeech", endFrame: "closedDoor", bubble: 4
                }
            ]
        },
        {
            frame: "closedDoorSpeech", endFrame: "closedDoor", bubble: 4,
            speak: "You're back! Would you like to look in the vault now?",
            response: [
                {
                    question: "Yes, can you open the door for me?",
                    answer: "Sure, no problem!",
                    frame: "closedDoorSpeech", endFrame: "openDoor", bubble: 4
                },
                {
                    question: "No, I will come back later.",
                    answer: "OK, I will stay here!",
                    frame: "closedDoorSpeech", endFrame: "closedDoor", bubble: 4
                }
            ]
        },
        {
            frame: "doorLockedSpeech1", endFrame: "doorLocked",
            speak: "Oh no! I’m never going to make a good agent. The vault door is locked and I don’t remember the combination to open it. I’m sorry.",
            response: [
                {
                    question: "Don’t give up, everyone makes mistakes. Where could I find the combination?",
                    answer: "Thanks! I hope one day I can be as good an agent as you.|Maybe the vault combination is in the Gift Shop manager’s office.",
                    frame: ["doorLockedSpeech3", "doorLockedSpeech2"], endFrame: "doorLocked"
                },
                {
                    question: "I forget things too. One time... oops, I forgot. Where could I find the combination?",
                    answer: "Thanks! I hope one day I can be as good an agent as you.|Maybe the vault combination is in the Gift Shop manager’s office.",
                    frame: ["doorLockedSpeech3", "doorLockedSpeech2"], endFrame: "doorLocked"
                }
            ]
        },
        {
            frame: "doorLockedSpeech3", endFrame: "doorLocked",
            speak: "You're back! Any luck?",
            response: [
                {
                    question: "Yes, I found the combination.",
                    answer: "Oh good! Then enter the combination into the Vault.",
                    frame: "doorLockedSpeech3", endFrame: "doorLocked"
                },
                {
                    question: "No, I haven't been able to find it yet.",
                    answer: "OK, I will stay here until you find it.",
                    frame: "doorLockedSpeech3", endFrame: "doorLocked"
                }
            ]
        },
        {
            frame: "vaultOpenTalking", endFrame: "vaultOpen", bubble: 3,
            speak: "Yay! The vault is open. Now we can continue the investigation.|Should we go in and take a look around?",
            response: [
                {
                    question: "Yes, let's take a look inside.",
                    answer: "OK, let's go in.",
                    frame: "vaultOpenTalking", endFrame: "vaultOpen", bubble: 3, goTo: "vault"
                },
                {
                    question: "No, I will take a look later.",
                    answer: "OK, I will stick around here just in case.",
                    frame: "vaultOpenTalking", endFrame: "vaultOpen", bubble: 3
                }
            ]
        },
        {
            frame: "discoverSpeech1", endFrame: "start",
            speak: "Hooray! You’ve found the coins! How did they get up there? How did I miss them earlier?",
            response: [
                { question: "That is OK, we all have our bad days. You will do better next time.", answer: 11 },
                { question: "Wow, that's a pretty big thing to miss. Next time try to look around more carefully.", answer: 11 }
            ]
        },
        {
            frame: ["discoverSpeech2", "discoverSpeech3"], endFrame: "start",
            speak: "Wow! I can't believe I didn't see them. I am sure not having a good day.|Next time I will do better. How do you suppose they got there?",
            response: [
                {
                    question: "I’ve heard of prices rising, not coins. We’re not finished. I need to get them down.",
                    answer: "I’ll stand guard to make sure nothing else happens here.",
                    frame: "discoverSalute", endFrame: "discoveEnd"
                },
                {
                    question: "I don’t know how they got up there, but that’s what I’m going to find out.",
                    answer: "I’ll stand guard to make sure nothing else happens here.",
                    frame: "discoverSalute", endFrame: "discoveEnd"
                }
            ]
        },
        {
            speak: "Have you found anything yet?",
            response: [
                {
                    question: "Nothing interesting yet. I will keep you posted.",
                    answer: "OK, I will continue to stand guard."
                }
            ]
        },
        {
            frame: "inCoinsTalking", endFrame: "inCoinsDefault",
            speak: "It has been solved! I think I bumped something and the coins fell from the ceiling! Strange, don’t you think?",
            response: [
                {
                    question: "I thought it was the magnet I disabled on the roof that did it, but good job agent.",
                    answer: "There's a giant magnet on the roof? Wow. That probably had something to do with it. I’ll stay here and clean up.|You should report your findings to G!|Thank you again for your help!",
                    frame: "inCoinsTalking", endFrame: "inCoinsSalute"
                },
                {
                    question: "Good job getting into the swing of things. The coins have found their way back.",
                    answer: "I’ll stay here and clean up. I’ve learned a lot from you today. Thanks for everything.|You should report your findings to G!|Thank you again for your help!",
                    frame: "inCoinsTalking", endFrame: "inCoinsSalute"
                }
            ]
        },
        {
            frame: "vaultOpenTalking", endFrame: "vaultOpen", bubble: 3,
            speak: "Should we go in and take a look around?",
            response: [
                {
                    question: "Yes, let's take a look inside.",
                    answer: "OK, let's go in.",
                    frame: "vaultOpenTalking", endFrame: "vaultOpen", goTo: "vault"
                },
                {
                    question: "No, I will take a look later.",
                    answer: "OK, I will stick around here just in case.",
                    frame: "vaultOpenTalking", endFrame: "vaultOpen"
                }
            ]
        },
        {
            frame: "startTalking", endFrame: "start",
            speak: "You should report your findings to G! I will continue to stand guard."
        },
        {
            frame: "inCoinsTalking", endFrame: "inCoinsDefault",
            speak: "You should report your findings to G!|Thank you again for your help!"
        }
    ],
    g: [
        {
            frame: "talking", endFrame: "default",
            speak: "Hello there. Hope the investigation is going well. My flippers are a little tangled right now.|I’m trying to fix some surveillance footage from the Gift Shop that somehow got scrambled. I’ll contact you if I find anything.",
            response: [
                {
                    question: "OK. I’ll check back later.",
                    answer: "OK, I'll talk to you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Thanks for coming, Agent. I’ve managed to unscramble some video surveillance footage from the Gift Shop.|I think you’ll find it helpful in your investigation. Would you like to watch it?",
            response: [
                {
                    question: "Yes, let’s see it.",
                    answer: "Alright then watch this screen.",
                    frame: "talking", endFrame: "pointToScreen"
                },
                {
                    question: "No thanks, maybe later.",
                    answer: "OK. Suit yourself. Come back when you’re ready and we can watch it.",
                    frame: "talking", endFrame: "turnBack", gameVar: "readyForVideo"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Are your ready to watch the video surveillance now?",
            response: [
                {
                    question: "Yes, let’s see it.",
                    answer: "Alright then watch this screen.",
                    frame: "talking", endFrame: "pointToScreen"
                },
                {
                    question: "No thanks, maybe later.",
                    answer: "OK. Suit yourself. Come back when you’re ready and we can watch it.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "thinking", endFrame: "default",
            speak: "There is something strange and vaguely familiar to me about this.|I can’t quite put my flipper on it right now, but I will put my mind to it.|For now, it would be wise to investigate how this occurred. A new perspective might shed some light.",
            response: [
                {
                    question: "There are only so many perspectives around here. What would you suggest?",
                    answer: "Hmmm...",
                    frame: "thinking", endFrame: "checkedDoor", gameVar: "knowRoof"
                },
                {
                    question: "OK. Do you have any suggestions?",
                    answer: "Hmmm...",
                    frame: "thinking", endFrame: "checkedDoor", gameVar: "knowRoof"
                },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Look up, and try the roof.",
            response: [
                { question: "Ok thanks G. Is there anything else I need to know?", answer: 7 },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Hello Agent, is there anything I can help you with?",
            response: [
                { question: "I am a little stumped, do you have any suggestions?", answer: 5 },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "openDrawer",
            speak: "The rooftop door might be locked."
        },
        {
            frame: "showingDrawer", endFrame: "default2",
            speak: "All the master keys to the rooms in town are in this drawer. Just look for the one marked rooftop.",
            response: [
                {
                    question: "Thanks G. You’ve been a big help. I’ll check in with you later.",
                    answer: "You're welcome, Agent. Good luck, and let me know if you find anything.",
                    frame: "showingDrawer", endFrame: "turnBackFront"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Hello Agent, is there anything I can help you with?",
            response: [
                {
                    question: "No, I think I am good for now.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Hello Agent, is there anything I can help you with?",
            response: [
                { question: "Is there anything else I need to know?", answer: 7 },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Hello Agent, is there anything I can help you with?",
            response: [
                {
                    question: "The door to the rooftop of the Gift Shop is locked. Do you know where I can find the keys?",
                    answer: "I believe I do!",
                    frame: "talking", endFrame: "openDrawer"
                },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Look up, and try the roof.",
            response: [
                {
                    question: "That’s a great idea. But I already tried that and the door is locked. Do you have the keys?",
                    answer: "I believe I do!",
                    frame: "talking", endFrame: "openDrawer"
                },
                {
                    question: "The door is locked and I don’t have the key. Do you?",
                    answer: "I believe I do!",
                    frame: "talking", endFrame: "openDrawer"
                },
                {
                    question: "Thanks G. I’ll check back later.",
                    answer: "OK. I'll see you later.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Good to see you again. What did you uncover?",
            response: [
                { question: "There was a giant magnet on the roof. I disabled it and the coins fell down.", answer: 14 },
                {
                    question: "Nothing of any interest.",
                    answer: "OK, well come back when you have something of interest.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "checkEvidence",
            speak: "It all makes sense now. I knew the surveillance footage looked familiar to me.|I have recently been developing an electromagnet, but have been missing the blueprints for some time now. It appears they have been stolen!"
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Good job in recovering the coins! Did you find anything else in your investigation?",
            response: [
                {
                    question: "No, I forgot to look around.",
                    answer: "Hmmm... we must find some thread of evidence for the mystery of my stolen blueprints.|You must have another look around. Look for any items that seem out of place and bring back what you can.",
                    frame: "talking", endFrame: "turnBack", gameVar: "needEvidence"
                },
                {
                    question: "No, nothing of interest.",
                    answer: "Hmmm... we must find some thread of evidence for the mystery of my stolen blueprints.|You must have another look around. Look for any items that seem out of place and bring back what you can.",
                    frame: "talking", endFrame: "turnBack", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Did you find anything for me yet?",
            response: [
                {
                    question: "No, nothing yet.",
                    answer: "OK, come back when you have something.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Did you find anything for me yet?",
            response: [
                {
                    question: "I found these white fibers.",
                    answer: "I should get those into the lab for analysis. Would you mind giving them to me?",
                    frame: "talking", endFrame: "giveEvidence"
                },
                {
                    question: "No, nothing of interest.",
                    answer: "OK, come back when you have something.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Good job in recovering the coins! Did you find anything else in your investigation?",
            response: [
                {
                    question: "That is alarming. If you need my help just let me know. I did find these white fibers.",
                    answer: "I should get those into the lab for analysis. Would you mind giving them to me?",
                    frame: "talking", endFrame: "giveEvidence"
                },
                {
                    question: "Just these white fibers.",
                    answer: "I should get those into the lab for analysis. Would you mind giving them to me?",
                    frame: "talking", endFrame: "giveEvidence"
                },
                {
                    question: "No, nothing of interest.",
                    answer: "Hmmm... we must find some thread of evidence for the mystery of my stolen blueprints. You must have another look around. Look for any items that seem out of place and bring back what you can.",
                    frame: "talking", endFrame: "turnBack", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: "thinking", endFrame: "powerOn",
            speak: "These are very interesting. I wonder where they came from? Good work in finding them."
        },
        {
            frame: "talking", endFrame: "default",
            speak: "OK, that's fine. I will go and take care of it. Thank you once again for your great work!",
            response: [
                {
                    question: "You're welcome, good-bye.",
                    answer: "See you later!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                },
                { question: "Actually, I think I will do that small mission.", answer: 21 }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Great! The power in the Night Club has gone off. It probably happened when you deactivated the magnet.|In the Boiler Room is a fuse box. You can reset the fuses to turn the power back on. Come back when you are finished.",
            response: [
                {
                    question: "Alright, I will be right back.",
                    answer: "See you soon!",
                    frame: "talking", endFrame: "turnBack", gameVar: "gaveMission"
                },
                {
                    question: "On second thought, I think I am done for today.",
                    answer: "OK, that's fine. I will go and take care of it. Thank you once again for your great work!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Can I help you with something?",
            response: [
                {
                    question: "No, I am good for now.",
                    answer: "OK. Good luck!",
                    frame: "talking", endFrame: "turnBack"
                },
                {
                    question: "Yes, which way is the Boiler Room?",
                    answer: "Very funny. Just use your spy phone.",
                    frame: "talking", endFrame: "turnBack"
                },
                {
                    question: "Yes, which way is the Night Club?",
                    answer: "Very funny. Just use your spy phone.",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Can I help you with something?",
            response: [
                {
                    question: "Yes, it is pitch black in the Night Club and I can't see.",
                    answer: "You can borrow my flash light. It is to your right beside the books.",
                    frame: "talking", endFrame: "turnBack"
                },
                {
                    question: "No, I am good for now.",
                    answer: "OK. Good luck!",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Can I help you with something?",
            response: [
                { question: "I can't figure out the fuse box. Would it be OK if you do it?", answer: 28 },
                {
                    question: "No, I am good for now.",
                    answer: "OK. Good luck!",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "OK, that's fine. I will go and take care of it. Thank you once again for your great work!",
            response: [
                {
                    question: "You're welcome, good-bye.",
                    answer: "See you later!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                },
                {
                    question: "Actually, I think I will try the fuse box one more time.",
                    answer: "OK. Good luck!",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Looks like you already restored the power to the Night Club too. Thank you once again for your great work!",
            response: [
                {
                    question: "You're welcome, good-bye.",
                    answer: "See you later!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Looks like you got the power restored to the Night Club. Thank you once again for your great work!",
            response: [
                {
                    question: "You're welcome, good-bye.",
                    answer: "See you later!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default",
            speak: "Yes, the fuse box is a little tricky. That's OK, I will go and take care of it. Thank you once again for your great work!",
            response: [
                {
                    question: "You're welcome, good-bye.",
                    answer: "See you later!",
                    frame: "talking", endFrame: "conclusion", goTo: "conclusion"
                },
                {
                    question: "Actually, I think I will try the fuse box one more time.",
                    answer: "OK. Good luck!",
                    frame: "talking", endFrame: "turnBack"
                }
            ]
        },
        {
            frame: "thinking", endFrame: "default",
            speak: "I have another small mission for you if you are interested. If not that is OK.",
            response: [
                { question: "Sure, what is it you need me to do?", answer: 21 },
                { question: "No, I think I have done enough for today.", answer: 20 }
            ]
        }
    ],
    sad: [
        {
            frame: "sniffleSpeak", endFrame: "default",
            speak: "I’m so sad. I finally found a great place to dance but just when I started to get into it everything suddenly went dark.|It sounded like a power surge or maybe a fuse blew. Please, can you help me?",
            response: [
                {
                    question: "That’s no good. Let me investigate and I’ll do my best to fix the power for you.",
                    answer: "Oh! Thank you, thank you. It’s pitch black in there. You’re going to need something to help you see.|I think there is a fuse box in the Boiler Room.",
                    frame: "happySpeak", endFrame: "depressed"
                },
                {
                    question: "Sorry kid. I’m on official business. I don’t have time to stop right now.",
                    answer: "Go your way. I’ll just stay here, stuck dancing in the dark!",
                    frame: "sniffleSpeak", endFrame: "depressed"
                }
            ]
        },
        {
            frame: "dancingSpeak", endFrame: "dancing", bubble: 3,
            speak: "Wow! Thank you so much for turning the power back on. Now I can dance again.",
            response: [
                {
                    question: "No problem! Have fun dancing!",
                    answer: "I will, see you later!",
                    frame: "dancingSpeak", endFrame: "dancing"
                }
            ]
        }
    ],
    gPhone: [
        {
            speak: "I've made an interesting discovery. Meet me in the HQ."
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
        message8: "This item is not going to help here.",
        message9: "It would be best if you didn't use the Flashlight and Night Vision Goggles at the same time.",
        message10: "It's too bright in here to use Night Vision Goggles."
    },
    inventory: {
        message1: "An empty slot.",
        message2: "It would be best to put this back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles won't help you right now.",
        message5: "There seems to be enough light here already."
    },
    HQ: {
        message1: "A flash light, this might come in handy.",
        message2: "Looks like these inventions are locked away for now.",
        message3: "You can take a coffee break later.",
        message4: "It is probably better to put the key back in the drawer.",
        message5: "G probably already has one of these.",
        message6: "It is probably better to put the key back in the drawer.",
        message7: "G probably already has one of these.",
        message8: "This seems to be sealed for now.",
        message9: "Maybe you should finish talking to G before looking in the drawer.",
        message10: "You should put that away first.",
        message11: "The door seems to be stuck! Maybe you should use the Spy Phone."
    },
    drawer: {
        message1: "You should only take the key that you need."
    },
    giftShop: {
        message1: "You don't need to go in the change rooms right now.",
        message2: "Those are some fine looking shoes.",
        message3: "The door is locked tight, maybe you should ask the Rookie Agent to open it."
    },
    vault: {
        message1: "You don't have the proper key for the safety deposit boxes.",
        message2: "There is nothing to calculate.",
        message3: "Looks like a log book."
    },
    giftShopOffice: {
        message1: "The door is already unlocked",
        message2: "This doesn't appear to be the right key.",
        message3: "This door is locked, you will need a key."
    },
    underCouch: {
        message1: "Someone should clean up under here.",
        message2: "Looks like someone lost a computer disk under here.",
        message3: "You never know when a paper clip will come in handy."
    },
    computer: {
        message1: "It is probably best to leave the disk in the computer.",
        message2: "Looks like a computer disk goes here.",
        message3: "That doesn't seem to fit."
    },
    roofTop: {
        message1: "You found a tuft of white fur. Wonder where this came from?",
        message2: "Careful that looks dangerous!",
        message3: "Wow, that is one big Magnet!",
        message4: "Congratulations! You deactivated the magnet.",
        message5: "The lid looks bolted on tight!",
        message6: "That doesn't seem to be the right tool for the job.",
        message7: "Wow! looks like that shut down the magnet. Sounds like something crashed downstairs."
    },
    town: {
        message1: "You are on duty, no time for a coffee break!"
    },
    nightClub: {
        message1: "There is just no time for lounging right now."
    },
    powerBox: {
        message1: "Careful, things look dangerous in here.",
        message2: "You might get a good shock if you try and cut something!",
        message3: "This comb doesn't seem to have any use.",
        message4: "There are no bolts to use the wrench on.",
        message5: "Computer disks are for computers.",
        message6: "You might want to keep those as evidence.",
        message7: "There doesn't seem to be anything to un-lock."
    },
    fuseBox: {
        message1: "Great job! the power is back on."
    },
    boilerRoom: {
        message1: "This is no time to go exploring!",
        message2: "The power is on, there is no need to switch the fuses.",
        message3: "Your spy phone has all the tools you need for now.",
        message4: "If it was raining an umbrella would be handy.",
        message5: "No need for a hammer right now.",
        message6: "It is probably best not to play with this valve. It looks important.",
        message7: "The drawer seems to be jammed.",
        message8: "You can't turn the lights on because the power is out."
    }
};
