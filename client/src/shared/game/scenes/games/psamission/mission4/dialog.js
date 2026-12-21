export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Good, you're here. I've been waiting for you to arrive.",
            response: [
                {
                    question: "It's good to see you again. How is the coffee?",
                    answer: "Nice to see you too, Agent. The coffee is good as always.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "Did you find out anything about the white fur I found by the magnet last mission?",
                    answer: "Not right now. The tests so far have not revealed anything concrete. I am as perplexed as you over this mystery....|...I will continue my analysis and let's hope between the two of us something else will be uncovered to shed more light on the strange evidence.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                { question: "I was informed an avalanche occurred at the Ski Hill. How can I help?", answer: 2 },
                {
                    question: "Great talking to you G. See you later!",
                    answer: "Ok, see you later.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default2",
            speak: "There has been an avalanche on the Ski Hill. Four penguins trapped on a cliff are in need of rescue....|...You will need to find your way down the hill to rescue them....|...You'll need a retrieval device to reach them...|...Try adapting the life preserver shooter with another item that will allow you to complete the rescue. Look around the island for anything that might help you....|...I would start maybe by looking for something that will help to 'reel' the preserver back in.",
            response: [
                {
                    question: "What is it I need to do again?",
                    answer: "There has been an avalanche on the Ski Hill. Four penguins trapped on a cliff are in need of rescue....|...You will need to find your way down the hill to rescue them....|...You'll need a retrieval device to reach them...|...Try adapting the life preserver shooter with another item that will allow you to complete the rescue. Look around the island for anything that might help you....|...I would start maybe by looking for something that will help to 'reel' the preserver back in.",
                    frame: "talking", endFrame: "default1", keepTalking: true
                },
                {
                    question: "Where can I find the life preserver shooter?",
                    answer: "It's in the Gadget Room. I'll let you in.",
                    frame: "talking", endFrame: "walkToScanner"
                },
                {
                    question: "Ok thank you G. I'm off to rescue some penguins!",
                    answer: "Alright Agent. Good luck!",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talkingAtScanner", endFrame: "waitingAtScanner",
            speak: "Okay Agent, there you go. I'll leave the Gadget Room unlocked so you can come and go as you need.",
            response: [
                {
                    question: "Thanks G. I should go and rescue the penguins now.",
                    answer: "Okay and good luck! I've got an important task to take care of too. I have a weather station on a mountain where another avalanche occurred....|...I need to make sure it isn't damaged. I will connect with you later. Good-bye for now.|",
                    frame: ["talkingAtScanner", "talkingAtScanner", "walkAway"], endFrame: "gone"
                },
                {
                    question: "Where can I find the life preserver shooter?",
                    answer: "You can find it in the Gadget Room. I have unlocked the door so you can come and go as you need.",
                    frame: "talkingAtScanner", endFrame: "waitingAtScanner", keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Good you're here. I've been waiting for you to arrive.",
            response: [
                {
                    question: "Hello G, nice to see you again. How is the coffee?",
                    answer: "Nice to see you too Agent. The coffee is good as always.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                { question: "I was informed an avalanche occurred at the Ski Hill. How can I help?", answer: 2 },
                {
                    question: "Great talking to you G. See you later!",
                    answer: "Ok, see you later.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again, is there anything I can help you with?",
            response: [
                {
                    question: "What is it I need to do again?",
                    answer: "There has been an avalanche on the Ski Hill. Four penguins trapped on a cliff are in need of rescue....|...You will need to find your way down the hill to rescue them....|...You'll need a retrieval device to reach them...|...Try adapting the life preserver shooter with another item that will allow you to complete the rescue. Look around the island for anything that might help you....|...I would start maybe by looking for something that will help to 'reel' the preserver back in.",
                    frame: "talking", endFrame: "default1", keepTalking: true
                },
                {
                    question: "Where can I find the life preserver shooter?",
                    answer: "It's in the Gadget Room. I'll let you in.",
                    frame: "talking", endFrame: "walkToScanner"
                },
                {
                    question: "Ok, I'm off to rescue some penguins!",
                    answer: "Alright Agent. Good luck!",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello Again, is there anything I can help you with?",
            response: [
                {
                    question: "What is it I need to do again?",
                    answer: "There has been an avalanche on the Ski Hill. Four penguins trapped on a cliff are in need of rescue....|...You will need to find your way down the hill to rescue them....|...You'll need a retrieval device to reach them...|...Try adapting the life preserver shooter with another item that will allow you to complete the rescue. Look around the island for anything that might help you....|...I would start maybe by looking for something that will help to 'reel' the preserver back in.",
                    frame: "talking", endFrame: "default1", keepTalking: true
                },
                {
                    question: "Can you let me into the Gadget Room?",
                    answer: "Sure no problem, just let me unlock it for you.",
                    frame: "talking", endFrame: "walkToScanner"
                },
                {
                    question: "Ok, I'm off to rescue some penguins!",
                    answer: "Alright Agent. Good luck!",
                    frame: "talking", endFrame: "start"
                }
            ]
        }
    ],
    gEnd: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Great work! I'm sure the stranded penguins are thankful you got them to safety....|...I hurried back this way to lend a hand as soon as I heard you were close to the rescue. I've had quite the adventure myself....|...While checking on my weather station - which by the way is fine - I found some curious paw prints and a tuft of white fur....|...I see there are similarly strange paw prints here. It appears the cause of these two avalanches are connected....|...Did you find anything unusual during your mission?",
            response: [
                {
                    question: "Yes I did. I found this white fur at the ski lift.",
                    answer: "Very interesting. Please give it to me so I can take a look.",
                    frame: "talking", endFrame: "default2"
                },
                {
                    question: "No. I didn't find anything of interest.",
                    answer: "Hmm, maybe it would be wise to take a look around just in case. Report back here when you are done.",
                    frame: "talking", endFrame: "default3"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Great work! I'm sure the stranded penguins are thankful you got them to safety....|...I hurried back this way to lend a hand as soon as I heard you were close to the rescue. I've had quite the adventure myself....|...While checking on my weather station--which by the way is fine--I found some curious paw prints and a tuft of white fur....|...I see there are similarly strange paw prints here. It appears the cause of these two avalanches are connected....|...Did you find anything unusual during your mission?",
            response: [
                {
                    question: "No, I didn't find anything of interest.",
                    answer: "Hmm, maybe you should take a look around just in case. Report back here when you are done.",
                    frame: "talking", endFrame: "default3"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default2",
            speak: "Do you have any evidence for me?"
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Back so soon Agent? Did you find anything?",
            response: [
                {
                    question: "No, I didn't find anything of any interest.",
                    answer: "Keep looking. I have a hunch there is more to find.",
                    frame: "talking", endFrame: "default3"
                },
                {
                    question: "Yes, I found this tuft of fur at the ski lift.",
                    answer: "Very interesting. Please give it to me so I can take a look.",
                    frame: "talking", endFrame: "default2"
                }
            ]
        },
        {
            frame: ["holdingFur", "holdingFur", "talking"], endFrame: "default1",
            speak: "Wow! This appears to be the same texture, color and weight as the other fur collected so far....|...More analysis will need to be conducted--I will submit this evidence to our Director...|...but I can tell you right now this fur is neither penguin nor puffle. Thank you for your excellent work Agent.",
            response: [
                {
                    question: "Any time G. You're welcome.",
                    answer: "I'll make sure you're informed of any new discoveries as they arise....|...For now good bye.",
                    frame: "talking", endFrame: "end"
                },
                {
                    question: "I'm glad to be of service.",
                    answer: "I'll make sure you're informed of any new discoveries as they arise....|...For now good bye.",
                    frame: "talking", endFrame: "end"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Back so soon Agent? Did you find anything?",
            response: [
                {
                    question: "No, I didn't find anything of interest.",
                    answer: "Keep looking. I have a hunch there is more to find.",
                    frame: "talking", endFrame: "default3"
                }
            ]
        }
    ],
    sad: [
        {
            frame: "complaining", endFrame: "default1",
            speak: "I'm so bummed out! The ski lift is broken and I want to go for a ride. Do you know how to fix it?",
            response: [
                {
                    question: "I can take a look and see what I can do.",
                    answer: "Thanks! I hope you can fix it.",
                    frame: "hopeful", endFrame: "default1"
                },
                {
                    question: "I don't have time right now. I have other more pressing things to take care of.",
                    answer: "Well alright, I suppose. I'll just wait here and hopefully someone will be able to fix it.",
                    frame: "complaining", endFrame: "default1"
                }
            ]
        },
        {
            frame: "thanking", endFrame: "default4",
            speak: "Wow! Thanks so much. You're a skilled penguin.",
            response: [
                {
                    question: "You're welcome. Helping out where I can is part of my job.",
                    answer: "Well, there are probably other important things for you to do. Thanks again! Good bye.",
                    frame: "thanking", endFrame: "default4"
                }
            ]
        }
    ],
    boss: [
        {
            frame: "talking", endFrame: "default",
            speak: "Sorry, I'm a little busy right now."
        }
    ],
    peng1: [
        {
            frame: "talking", endFrame: "default",
            speak: "I love to watch penguins work."
        }
    ],
    peng2: [
        {
            frame: "talking", endFrame: "default",
            speak: "More hot chocolate please."
        }
    ],
    peng3: [
        {
            frame: "talking", endFrame: "default",
            speak: "Yum! Hot chocolate."
        }
    ],
    peng4: [
        {
            frame: "talking", endFrame: "default",
            speak: "Thank you for rescuing me."
        }
    ],
    beachPeng1: [
        {
            frame: "talking", endFrame: "default",
            speak: "What a beautiful day to get a suntan."
        }
    ],
    beachPeng2: [
        {
            frame: "talking", endFrame: "default",
            speak: "I love to build sand castles."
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
        message6: "The fishing pole will work nicely for reeling in the preserver, but the fishing line doesn't look strong enough for a penguin.",
        message7: "The rope would be very helpful for retriving the presever, but you might need something to reel it in first.",
        message8: "Good idea! The contraption is complete. Now it looks like you are ready to save some penguins."
    },
    HQ: {
        message1: "You can take a coffee break later.",
        message2: "Wow! G doesn't mess around with security-these cameras help him keep an eye on everything outside his gadget room.",
        message3: "Looks like these inventions are locked away for now.",
        message4: "These screens allow you to see almost all of Club Penguin!",
        message5: "Sometimes important announcements are posted on this board.",
        message6: "A map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message7: "There's nothing that you need right now in here.",
        message8: "No one's getting through that door easily. It's sealed tight. Who could you ask to let you in?",
        message9: "G already unlocked the door for you.",
        message10: "A flash light, this might come in handy."
    },
    gRoom: {
        message1: "Looks like a tripod for something.",
        message2: "That item doesn't seem to work on a tripod. Maybe a camera or telescope would be better.",
        message3: "The telescope is already attached to the tripod.",
        message4: "Wow, that fits perfectly. Wonder what can be seen out this window?",
        message5: "Looks like G's computer is password protected, best to leave it alone.",
        message6: "This would be a great view of the Mountain if only you had a telescope.",
        message7: "G has a nice collection of pins.",
        message8: "These books look very technical and boring.",
        message9: "Cool! Those are some old monitors. It doesn't look like they're turned on.",
        message10: "Woah! G has some cool taste in room decor.",
        message11: "It's a radiator. Best not to change the temperature, G probably has it set to his liking.",
        message12: "Even G tries to keep a tidy room.",
        message13: "It's a mobile of the planets in the solar system.",
        message14: "Future projects-G is always working on something.",
        message15: "Some famous Club Penguin constellations are shown in this picture of the stars.",
        message16: "G's suitcase. It wouldn't be proper to open it.",
        message17: "Supplies and food for G's aquarium.",
        message18: "A fish is swimming back and forth. Let's hope G remembered to feed it today.",
        message19: "This is the periodic table of elements.",
        message20: "This can be used to magnify things that are too small to see.",
        message21: "G probably spends a lot of time studying science.",
        message22: "This clock isn't set. G must be too busy to change the time.",
        message23: "Even G needs to relax every once in a while.",
        message24: "This looks like some kind of fox, but it's flying!",
        message25: "Why would anyone strap a rocket onto a snail?",
        message26: "It appears to be a pig with a screen inside...",
        message27: "That looks like some good tea.",
        message28: "These are G's extra lab coats."
    },
    gadgetRoom: {
        message1: "Here is the life preserver shooter G was talking about. Now to find the other items needed.",
        message2: "G can't store all his brilliant ideas inside his head. Like any great inventor he keeps notes. Let's hope they're good notes.",
        message3: "This must be one of G's spare lab coats.",
        message4: "A dapper hat. Great for taking a stroll through town after work.",
        message5: "Looks like G's personal Jet Pack and some extra gas.",
        message6: "You wouldn't want to carry that message around in your pocket!",
        message7: "This is much too heavy to carry with you where you're going.",
        message8: "You already have all the tools you need.",
        message9: "A life preserver ring.",
        message10: "This must be for agents hiding their identity.",
        message11: "Woah! A robotic penguin-probably a good idea to leave it alone.",
        message12: "G must use this to test his inventions.",
        message13: "The prototype for the AC 3000. One of these would keep your igloo nice and cool.",
        message14: "Now that's a BIG phone! The current spy phone is much more portable.",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge.",
        message16: "This is G's prototype sled. Looks like he rebuilt it after the sled testing mission."
    },
    sportShop: {
        message1: "You don't need to go in the change rooms right now.",
        message2: "Snowboarding looks like fun.",
        message3: "You don't need anything in here right now.",
        message4: "Now that would be an exciting way to hit the Ski Hill.",
        message5: "This is a life preserver ring.",
        message6: "Another one of G's strange contraptions-looks like a battery hooked up to a measuring device. Probably a good idea to leave it alone.",
        message7: "Now that's a cluttered desk. G keeps busy with his projects.",
        message8: "Cool shoes! Better shop later when you're not on a mission.",
        message9: "Window shop later! Time to get back to work!",
        message10: "Eye wear-they won't help with this mission.",
        message11: "Not sure what this belt might be useful for, but that was fun!",
        message12: "Blueprints for G's various inventions."
    },
    skiVillage: {
        message1: "A tour is not needed right now.",
        message2: "No time for boating at the Dock. There are penguins in need of help!",
        message3: "The ski lift is broken. No chairs are going to the top of the mountain right now. Use your spy phone to get there.",
        message4: "That's strange. Looks like fur of some kind. G will be interested in this find."
    },
    lodge: {
        message1: "You are on duty, this is no time to go fishing.",
        message2: "You can't go up there. Times attic'ing away!",
        message3: "No sitting down on the job!",
        message4: "A comfy sofa. But this is no time to be relaxing!",
        message5: "That's a big fish! You would need large bait to catch a fish this size.",
        message6: "A cheery fire blazes in the fireplace.",
        message7: "A plush chair. Great for reading a book.",
        message8: "Reading is a great pastime, but not right now. There's work to be done.",
        message9: "Here are different pieces of equipment for enjoying snowy weather.",
        message10: "There are umbrellas in this stand in case they're needed.",
        message11: "This chest is locked."
    },
    lighthouse: {
        message1: "This seems to be a miniature of a vehicle used to drive on snow.",
        message2: "A wooden steering wheel for a ship. Perhaps it's Captain Rockhopper's spare wheel?",
        message3: "Now is not the time for a snack.",
        message4: "This rope is attached to the net. It's not very usable for anything.",
        message5: "Important gear for a seaworthy adventure."
    },
    skiLift: {
        message1: "It looks as though the Ski Lift is missing a belt.",
        message2: "That belt is a good fit. It's still holding.",
        message3: "Not sure how a pair of scissors will fix anything.",
        message4: "There doesn't seem to be any hair to comb.",
        message5: "A wrench can usually fix a lot of things but in this case it just isn't going to be of any use.",
        message6: "This is usefull for saving not fixing.",
        message7: "No fish to catch here.",
        message8: "This rope doesn't seem the right shape to use as a belt.",
        message9: "This is useful for saving, not fixing.",
        message10: "Telescopes work better if you want to look at things far away.",
        message11: "That's one strong belt. It should do the trick until G can fix it properly.",
        message12: "Better keep these as evidence."
    },
    mountain: {
        message1: "The lift seems to be broken right now. You will have to use the spy phone to get around.",
        message2: "Those are strange looking footprints. They don't look like they're from a penguin.",
        message3: "These runs are closed due to the avalanche."
    },
    fall_animation: {
        message1: "Oops! Wrong way. Try a different route."
    },
    cliff: {
        message1: "Quick, there are four penguins stranded on this cliff and you must find a way to get them to safety.",
        message2: "Hooking stranded penguins with a fishing rod is probably not a good idea.",
        message3: "You will need something more than this rope to 'reel' the stranded penguins in.",
        message4: "The fishing line isn't strong enough on its own to rescue penguins. Try something stronger.",
        message5: "This item doesn't appear to be very useful here.",
        message6: "Looks like one of the missing penguins' tubes."
    },
    beach: {
        message1: "No time for boating at the Dock. There are penguins in need of help!",
        message2: "Some fishing supplies and the catch of the day.",
        message3: "This rope is attached to the net. It's not very usable for anything."
    },
    beacon: {
        message1: "Duty calls. Go flying some other time.",
        message2: "The largest light bulb in Club Penguin is used to guide ships to safe harbor.",
        message3: "Wow! A portable telescope! Now you have to find a place to use it.",
        message4: "You have too many items in your inventory to pick this up. Try combining itmes to make more room.",
        message5: "If this telescope was placed somewhere else it would have a good view of the Mountain.",
        message6: "The telescope is firmly attached to the railing.",
        message7: "This bracket needs a telescope to see out to sea."
    },
    miniGame: {
        message1: "Congratulations, you have rescued all the penguins!"
    }
};
