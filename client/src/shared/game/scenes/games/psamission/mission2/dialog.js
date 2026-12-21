export const DIALOG = {
    g: [
        {
            frame: "gDeskTalking", endFrame: "gStart", bubble: 4,
            speak: "Hello. Welcome to my shop! Are you looking for something specific?",
            response: [
                { question: "I’m just browsing, thanks.", answer: 2 },
                {
                    question: "I’m here to receive my mission.",
                    answer: "I might have a mission if you can solve this riddle...|To find the secret word look near a lively game; pointing to a path with a rabbit in its name.",
                    frame: "gDeskTalkingRight", endFrame: "gStart", bubble: 4, gameVar: "gaveRiddle"
                }
            ]
        },
        {
            frame: "gDeskTalking", endFrame: "gStart", bubble: 4,
            speak: "All right then... if you need my help just ask!",
            response: [
                {
                    question: "OK. Thank you.",
                    answer: "You're welcome!",
                    frame: "gDeskTalking", endFrame: "gStart", bubble: 4
                },
                {
                    question: "Do you have a mission for me?",
                    answer: "I might have a mission if you can solve this riddle...|To find the secret word look near a lively game; pointing to a path with a rabbit in its name.",
                    frame: "gDeskTalkingRight", endFrame: "gStart", bubble: 4, gameVar: "gaveRiddle"
                }
            ]
        },
        {
            frame: "gDeskTalkingRight", endFrame: "enterSecretWord", bubble: 4,
            speak: "Did you find the secret word?"
        },
        {
            frame: "gDeskTalkingRight", endFrame: "gStart", bubble: 4,
            speak: "I'm sorry, that's incorrect. I can't give you a mission unless you know the word."
        },
        {
            frame: "gDeskTalkingUp", endFrame: "gStart", bubble: 4,
            speak: "Excellent work! Are you ready to receive your misson?",
            response: [
                {
                    question: "Yes.",
                    answer: "Great! Let's get started.",
                    frame: "gDeskTalkingUp", endFrame: "gWalkToSled", bubble: 4, gameVar: "missionReady"
                },
                {
                    question: "No.",
                    answer: "OK. Come back when you are ready.",
                    frame: "gDeskTalking", endFrame: "gStart", bubble: 4, gameVar: "missionReady"
                }
            ]
        },
        {
            frame: "gDeskTalkingUp", endFrame: "gStart", bubble: 4,
            speak: "Are you ready for your mission now?",
            response: [
                {
                    question: "Yes.",
                    answer: "Great! Let's get started.",
                    frame: "gDeskTalkingUp", endFrame: "gWalkToSled", bubble: 4
                },
                {
                    question: "No.",
                    answer: "OK. Come back when you are ready.",
                    frame: "gDeskTalking", endFrame: "gStart", bubble: 4
                }
            ]
        },
        {
            frame: "gBesideSledTalking", endFrame: "gBesideSled", bubble: 3,
            speak: "Your mission is to test drive my new sled. This is the first prototype, so we have to make sure it's safe.|You will need to go to the top of the ski mountain to get started.|Have fun sledding, but be careful!"
        },
        {
            frame: "gDeskTalking", endFrame: "gStart", bubble: 4,
            speak: "Have fun sledding, but be careful!"
        },
        {
            frame: "gDeskTalkingUp", endFrame: "gStart", bubble: 4,
            speak: "You're back! I was starting to worry. You were gone much longer than I had expected. What happened?",
            response: [
                { question: "The sled fell apart and I crashed. The survival tips helped, but the sled needs work!", answer: 10 }
            ]
        },
        {
            frame: "gDeskTalkingUp", endFrame: "gStart", bubble: 4,
            speak: "I'm glad you are safe. I'll keep working on the sled. If you ever want to test another prototype, just come back.",
            response: [
                {
                    question: "OK. Good-bye!",
                    answer: "Thanks again Agent. Good-bye.",
                    frame: "gDeskTalkingUp", endFrame: "gConclusion", bubble: 4
                }
            ]
        },
        {
            frame: "gDeskTalkingUp", endFrame: "gStart", bubble: 4,
            speak: "To find the secret word look near a lively game; pointing to a path with a rabbit in its name."
        }
    ],
    agent: [
        {
            frame: "agentTalking", endFrame: "agentStanding",
            speak: "I saw the smoke from your fire and came to see who was out here. What happened?",
            response: [
                { question: "I was testing G's sled and it broke. I crashed nearby and decided to wait for help.", answer: 2 }
            ]
        },
        {
            frame: "agentTalking", endFrame: "agentStanding",
            speak: "You definitely did the right thing.|From the look of it you did all the necessary tasks for survival. I'm very impressed!|I will take you back to G now.",
            response: [
                {
                    question: "OK, Thanks!",
                    answer: "You're welcome, I'm just glad that you're safe. Let's go!",
                    frame: "agentTalking", endFrame: "goBackToG"
                }
            ]
        }
    ]
};

export const MESSAGES = {
    misc: {
        message1: "You have too many items in your inventory to pick this up. Try combining items to make more room.",
        message3: "It would be rude to leave in the middle of a conversation.",
        message4: "You are already here.",
        message5: "Sorry, you can't pick up a tool if you are holding an item.",
        message6: "You can't leave a room while you're still holding an item.",
        message7: "You should put the item you are holding away before picking up another one.",
        message8: "This item is not going to help here.",
        message9: "Sorry you can't view the guide while holding and item.",
        message10: "You can visit the HQ later!"
    },
    inventory: {
        message1: "An empty slot.",
        message2: "It would be best to put this back in the Spy Phone.",
        message3: "These items don't work together.",
        message4: "The Night Vision Goggles won't help you right now.",
        message6: "You have sucessfully made a fishing rod!",
        message7: "O berries look like they make great bait.",
        message8: "Your Spy Phone seems to have been damaged in the crash."
    },
    sportShop: {
        message1: "There seems to be something under this sheet.",
        message2: "You have the Prototype Sled!",
        message3: "Sorry, no big secret here. It's just a fancy hat."
    },
    mountain: {
        message1: "You should see G about the mission first.",
        message2: "Would you like to test G's Sled?",
        message3: "You might need a sled for this run.",
        message4: "This run shouldn't be used for testing.",
        message5: "Maybe you should test G's sled first."
    },
    crashSite: {
        message1: "Broken pieces of the sled lay everywhere.",
        message2: "Looks like you found a piece of string from the sled. This might be useful.",
        message3: "A broken ski.",
        message4: "A broken teacup.",
        message5: "Wow! A survival guide! This might have some useful information.",
        message6: "The chair from the sled seems unuseable.",
        message7: "Looks like what was used for the front of the sled. Seems heavy and not usable.",
        message8: "Wow that was a bad crash! You awake to find yourself lost in the wilderness of Club Penguin."
    },
    clearing1: {
        message1: "This log looks too wet and covered in snow to use for a fire.",
        message2: "You have picked an 'O' berry!",
        message3: "You have enough berries for now.",
        message4: "'O' berries are best picked by flipper.",
        message5: "The ski can't reach.",
        message6: "The rope doesn't seem to help much here.",
        message7: "Maybe try shaking the tree.",
        message8: "You can't reach that high.",
        message9: "Something seems to be in the tree.",
        message10: "Looks like a handle to something.",
        message11: "A pot, this might come in handy.",
        message12: "It looks like the pot used as a steering wheel on the sled."
    },
    clearing2: {
        message1: "This log looks much too heavy to pick up!",
        message2: "This ski isn't broken, it might be useful."
    },
    puffles: {
        message1: "This branch looks too small to make a good fire.",
        message2: "This puffle doesn't seem scared of you.",
        message3: "Puffles don't like fish.",
        message4: "That doesn't seem to work.",
        message5: "Looks like you have made a friend."
    },
    river: {
        message1: "This piece of wood looks perfect for a fire.",
        message2: "That river looks icy cold.",
        message3: "That should be enough fish for one day.",
        message4: "You might need some bait to catch some fish. Are you carrying anything that might work?",
        message5: "This is no time to go waterskiing!",
        message6: "Better not throw your firewood away.",
        message7: "That didn't seem to do anything.",
        message8: "Probably best not to throw the fish back. You can use it for food.",
        message9: "That doesn't seem to work here.",
        message10: "You have collected some water.",
        message11: "Wow you caught a fish!",
        message12: "Fish are too slippery to catch this way. If only you had a fishing rod."
    },
    outsideCave: {
        message1: "This log looks too rotten to burn.",
        message2: "You have found a cave. This would make a good shelter."
    },
    cave: {
        message1: "You might need to make a firepit to burn this log. Some rocks might help.",
        message2: "This looks like a good place for a firepit. You might need some rocks to build one.",
        message3: "That probably won't do anything here.",
        message4: "You might need some wood to make a fire.",
        message5: "That probably won't help make a good fire.",
        message6: "That's a fine log to burn.",
        message7: "What a nice warm fire.",
        message8: "That is probably not a good thing to burn.",
        message9: "Your fire seems to have gone out.",
        message10: "Mmmmm, yum! That was a tasty fish. But, you still feel thirsty.",
        message11: "Mmmmm, yum! That was a tasty fish. With a full belly you feel a little sleepy...",
        message12: "There is not enough room to boil the water right now.",
        message13: "Now that the water is boiled and clean, you can have a drink. But, you still feel hungry.",
        message14: "Now that the water is boiled and clean, you have a drink. With a full belly you feel a little sleepy...",
        message15: "Now that the water is boiled and clean, you have a drink. Now you feel sleepy...",
        message16: "There is not enough room on the fire to fry the fish right now.",
        message17: "Hmmmm... what could be used to ignite this?",
        message18: "That should work nicely for a fire.",
        message19: "Hmmm nothing seemed to happen. Maybe you need some tinder.",
        message20: "What could be used for tinder? Maybe G's book will help.",
        message21: "If only you had some paper this fire would start really easy.",
        message22: "You are woken up by the sound of something outside."
    }
};
