export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Good morning agent, good to see you again. Are you ready to get to the bottom of this strange fur mystery?",
            response: [
                { question: "Good to see you again, too, G! Yes, let's get started right away.", answer: 3, gameVar: "comeback" },
                {
                    question: "Hello again, G. No, I'm not ready for a mystery today.",
                    answer: "Okay, come back when you are ready.",
                    frame: "talking", endFrame: "start", gameVar: "comeback"
                },
                { question: "Morning G, you sure seem wide awake and eager to go.", answer: 4, gameVar: "comeback" }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "You're back soon! Are you ready to get started now?",
            response: [
                { question: "Yes, I'm ready. Let's get started.", answer: 3 },
                {
                    question: "After careful consideration, I've decided that I'm still not ready.",
                    answer: "Alright, come back whenever you have decided to start.",
                    frame: "talking", endFrame: "start", gameVar: "comeback"
                }
            ]
        },
        {
            frame: "pointingWrench", endFrame: "default1",
            speak: "Well, I dug out my old Furensic Analyzer to check the fur, but I am unable to get it to work...|Maybe you could take a look at it and see what's wrong.",
            response: [
                {
                    question: "Sure, I'll see if I can get it to work.",
                    answer: "Great! As I always say, two heads are better than one.",
                    frame: "talking", endFrame: "start2", gameVar: "fixing"
                },
                {
                    question: "I'm not sure I'd know how to fix it.",
                    answer: "That's okay. It's not working right now anyway...|Just give it a try and see what you can do.",
                    frame: "talking", endFrame: "start2", gameVar: "fixing"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "I always make sure I get a good sleep. Besides, I love a good mystery...|Shall we get started now?",
            response: [
                { question: "Yes, let's get started. I love a good mystery, too.", answer: 3 },
                {
                    question: "No, I don't think I'm ready yet. I forgot something back at my igloo.",
                    answer: "Alright, come back and see me when you're ready.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Were you able to get the Furensic Analyzer fixed?",
            response: [
                {
                    question: "No, not yet.",
                    answer: "Okay. Well, keep doing your best. I'm sure you will figure it out.",
                    frame: "talking", endFrame: "start2"
                },
                {
                    question: "I'm not sure how to do it!",
                    answer: "Yes, it is a head scratcher for sure...|I would help you if I had the right tools.",
                    frame: "talking", endFrame: "start2"
                }
            ]
        },
        {
            frame: ["cheering", "showingFur"], endFrame: "giveFur",
            speak: "Good work Agent. What a clever use of your spy comb! I almost thought that comb wasn't good for anything...|Okay, let's analyze this fur. Put it into the machine and we can get started."
        },
        {
            frame: "explaining", endFrame: "start3",
            speak: "If you put that fur sample into the Furensic Analyzer we can continue."
        },
        {
            frame: ["explaining", "explaining", "pointing", "explaining"], endFrame: "start3",
            speak: "It seems this fur is from an unknown source and contains some strange trace elements...|Looks like our mystery just got more mysterious. Investigate the areas where these traces could have come from...|Over here are a pair of special goggles I've been working on...|Bring larger samples of these elements back to me, and we can use them to calibrate the goggles and hopefully track our suspect.",
            response: [
                {
                    question: "Sounds good, G. I will return shortly.",
                    answer: "Good luck agent.",
                    frame: "explaining", endFrame: "start3", gameVar: "gaveMission"
                },
                {
                    question: "Yes, this is a strange mystery. I'll go and investigate.",
                    answer: "It is a strange mystery, indeed. Good luck with your investigation, agent.",
                    frame: "explaining", endFrame: "start3", gameVar: "gaveMission"
                }
            ]
        },
        {
            frame: "explaining", endFrame: "default2",
            speak: "Have you found all the items yet?",
            response: [
                {
                    question: "No, I don't have them all yet. What are they again?",
                    answer: "Hot chocolate, hot sauce, and jet pack fuel. I won't be able to calibrate the goggles until you find all three...|The Furensic Analyzer should still have them listed as well.",
                    frame: ["explaining", "pointing"], endFrame: "start3"
                },
                {
                    question: "No, not yet. But there are some strange happenings!",
                    answer: "Strange happenings? Well, you can tell me all about it when you are done finding all the items.",
                    frame: "explaining", endFrame: "start3"
                }
            ]
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "Have you found all the items yet?",
            response: [
                {
                    question: "No I don't have them all yet. What are they again?",
                    answer: "Hot chocolate, hot sauce, and jet pack fuel. I won't be able to calibrate the goggles until you find all three...|The Furensic Analyzer should still have them listed as well.",
                    frame: ["calibrating", "waving"], endFrame: "start4"
                },
                {
                    question: "No not yet, but there are some strange happenings.",
                    answer: "Strange happenings? Well, you can tell me all about it when you are done finding all the items. Good luck agent.",
                    frame: "calibrating", endFrame: "start4"
                }
            ]
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "How did you do? Did you find all the elements? Did you discover anything else?",
            response: [
                {
                    question: "Absolutely! I've got them all.",
                    answer: "Great job! Let's get started. Put each element into the calibration machine and then pick up the goggles...|They should help you track down whatever it is that's causing all this trouble.",
                    frame: ["waving", "shrugging"], endFrame: "start4", gameVar: "needToCalibrate"
                },
                {
                    question: "Yes, I have them all, and there were sightings of a mutant furry crab on the island.",
                    answer: "Hmm… I've never heard of such creature, but we must follow the clues...|Put each of the elements into the calibration machine and use the goggles to track down this creature...|We will need a close look at it. Find something to trap it with. I've never done this before, but I imagine bait would be helpful.",
                    frame: ["thinking", "waving", "shrugging"], endFrame: "start4", gameVar: "toldCreature"
                },
                {
                    question: "No, I'm still doing some investigating, but I'll be back soon.",
                    answer: "Alright, but be as quick as you can, I am anxious to get to the bottom of this.",
                    frame: "calibrating", endFrame: "start4"
                }
            ]
        },
        {
            frame: "waving", endFrame: "start4",
            speak: "If you can put each element into the calibration machine you will be able to use the goggles."
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "Great! Now that the goggles are calibrated, you can track our mystery creature...|Is there anything else you would like to report?",
            response: [
                {
                    question: "I've been told that many penguins have sighted a furry mutant crab all over.",
                    answer: "Hmm…I've never heard of such a creature, but with the goggles on you will be able to track it...|If we are going to find out anything from this creature, we will have to get a close look at it. Find something to trap it with...|I've never done this before, but I imagine bait would be helpful.",
                    frame: ["thinking", "shrugging", "shrugging"], endFrame: "start4", gameVar: "toldCreature"
                },
                {
                    question: "No, I have nothing more to report at this time.",
                    answer: "Okay. You better get going. Remember to put the goggles on and look everywhere.",
                    frame: ["thinking", "waving", "shrugging"], endFrame: "start4"
                }
            ]
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "You're back soon. Did you find anything yet?",
            response: [
                {
                    question: "No, nothing much yet.",
                    answer: "Just put the goggles on and look everywhere. I'm confident that you'll find something.",
                    frame: "calibrating", endFrame: "start4"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default4",
            speak: "Oh, hello again. I was just about to get a cup of coffee. Have you found anything yet?",
            response: [
                {
                    question: "Yes, it is true there is a scary monster and it's behind the Ski Lodge!",
                    answer: "You actually saw the monster!?! Well you better trap it quickly and bring it back here before it causes any trouble...|Look around for anything that might be useful for a trap and some bait.",
                    frame: "chatting", endFrame: "start5"
                },
                {
                    question: "No, I still haven't completely figured it out. Sorry to interrupt your coffee break.",
                    answer: "Look everywhere with the goggles on. You're bound to find something.",
                    frame: "chatting", endFrame: "start5"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default4",
            speak: "Welcome back, any luck?",
            response: [
                { question: "Yes I caught a creature, but not THE creature, because there were TWO of them!", answer: 17 },
                {
                    question: "No, nothing at this present juncture.",
                    answer: "Okay, come back when you have uncovered something.",
                    frame: "chatting", endFrame: "start5"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default4",
            speak: "What do you mean there were two?",
            response: [
                {
                    question: "I saw what looked like a cold, angry bear but didn't catch it. I caught a crab, though.",
                    answer: "A crab and a bear? That is strange. But that would explain the strange sightings and prints...|Give me the crab; I have a few questions for him.",
                    frame: ["wondering", "advising"], endFrame: "start5", gameVar: "waitingForCrab"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "start5",
            speak: "Give me the crab; I have a few questions for him. I want to see what kind of answers I come up with."
        },
        {
            frame: ["liftingCrab", "holdingCrab"], endFrame: "default5",
            speak: "Thank you agent....|I still have a hard time believing that there's a bear on this island...|Do you have any evidence to support this theory?",
            response: [
                {
                    question: "No, I don't have anything.",
                    answer: "Hmm... no evidence, eh? Maybe you should go back and take a look around the Ski Lodge. Bring back anything that you find.",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: ["liftingCrab", "holdingCrab"], endFrame: "default5",
            speak: "Thank you, agent...|I still have a hard time believing that there is a bear on this island...|Do you have any evidence to support this theory?",
            response: [
                {
                    question: "Yes! I found this tuft of fur left behind when the other creature ran away.",
                    answer: "Excellent! Put it in the Furensic Analyzer. If it is a clean sample, we might just find a match.",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "finalFur"
                },
                {
                    question: "No, I don't have anything.",
                    answer: "Hmm... no evidence, eh? Maybe you should go back and take a look around the Ski Lodge. Bring me back anything you find.",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: "holdingCrab", endFrame: "default5",
            speak: "Did you manage to find any more evidence?",
            response: [
                {
                    question: "Yes! I found this tuft of fur from the other creature.",
                    answer: "Excellent! Put it in the Furensic Analyzer. We might just find a match if it is a clean sample!",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "finalFur"
                },
                {
                    question: "No I don't have anything.",
                    answer: "That's okay. Keep looking and I am sure you will find something.",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: "holdingCrab", endFrame: "default5",
            speak: "Did you manage to find any more evidence?",
            response: [
                {
                    question: "No, I haven't found anything yet, unfortunately.",
                    answer: "That's okay. Keep looking and I am sure you will find something.",
                    frame: "holdingCrab", endFrame: "start6", gameVar: "needEvidence"
                }
            ]
        },
        {
            frame: "holdingCrab", endFrame: "start6",
            speak: "Put the fur in the Furensic Analyzer and we might be able to uncover more of this mystery."
        },
        {
            frame: "startled", endFrame: "leaving",
            speak: "Oh my! That's not just any bear. That's a polar bear! I've heard of them; they can be quite fierce...|This is worrying. We have some questions that need answering...|To start, how did a polar bear get here? They've never been seen around here before! What is it up to?...|Looks like we've just opened a whole new investigation. You'll be the first I recommend for the case. 'Til then, thank you and goodbye."
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "Great! You found all the elements and calibrated the goggles. With them on you can track our mystery creature...|Is there anything else you'd like to report?",
            response: [
                {
                    question: "Penguins all over the island have reported seeing a mutant furry crab.",
                    answer: "Hmm… I've never heard of a creature like that, but you will be able to track it with the goggles on...|If we are going to find out anything from this creature we will have to get a close look at it. Find something to trap it with...|I've never done this before, but some sort of bait would probably be helpful.",
                    frame: ["thinking", "shrugging"], endFrame: "start4", gameVar: "toldCreature"
                },
                {
                    question: "No, I have nothing more to report.",
                    answer: "Well, you better get going then. Remember to put the goggles on and look all over the island.",
                    frame: ["thinking", "waving", "shrugging"], endFrame: "start4", gameVar: "toldCreature"
                }
            ]
        },
        {
            frame: "explaining", endFrame: "default2",
            speak: "Have you found all the items yet?",
            response: [
                {
                    question: "No, I don't have them all yet. What did I need to find again?",
                    answer: "Hot chocolate, hot sauce, and jet pack fuel. I won't be able to calibrate the goggles until you find all three...|The Furensic Analyzer should still have them listed as well.",
                    frame: ["explaining", "pointing"], endFrame: "start3"
                }
            ]
        },
        {
            frame: "calibrating", endFrame: "default3",
            speak: "Have you found all the items yet?",
            response: [
                {
                    question: "No, I don't have them all quite yet, what are they again?",
                    answer: "Hot chocolate, hot sauce, and jet pack fuel. I won't be able to calibrate the goggles until you find all three...|The Furensic Analyzer should still have them listed as well.",
                    frame: ["calibrating", "waving"], endFrame: "start4"
                }
            ]
        },
        {
            frame: "waving", endFrame: "start4",
            speak: "Terrific work Agent! You found some Hot Chocolate. Pour it into Goggle Calibrator."
        },
        {
            frame: "waving", endFrame: "start4",
            speak: "Great work Agent! You found some Hot Sauce. Pour it into Goggle Calibrator."
        },
        {
            frame: "waving", endFrame: "start4",
            speak: "Superb job Agent! You found some Jet Fuel. Pour it into Goggle Calibrator."
        }
    ],
    coffee: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Oh, hi there! You scared me! Sorry for the mess...|Is there anything I can help you with?",
            response: [
                { question: "Wow, you're right, it is messy in here! What happened?", answer: 3, gameVar: "messConvo" },
                {
                    question: "No thanks, I'm just looking around for now.",
                    answer: "Alright, sounds good. Please watch your step while you look around. I haven't had a chance to clean it all up yet.",
                    frame: "talking", endFrame: "start"
                },
                { question: "Can I have a hot chocolate?", answer: 2, gameVar: "cocoaConvo" }
            ]
        },
        {
            frame: "pointing", endFrame: "default1",
            speak: "I'd love to make some for you, but the hot chocolate machine is broken. Would you be able to fix it?",
            response: [
                { question: "How did it get broken?", answer: 3, gameVar: "messConvo" },
                {
                    question: "I might be able to. Let me have a look and I'll see what I can do.",
                    answer: "Oh, thank you so much!",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "That's okay, I guess I don't really need any hot chocolate right now.",
                    answer: "I'm sorry I couldn't help you.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "surprised", endFrame: "default2",
            speak: "It all happened so fast... I saw it this morning on my way into the shop. It was a big, strange, angry thing...|I've never seen any creature like it. It made lots of clicking and scratching sounds while it scrambled around....|Whatever it was, I don't think it was expecting me. It ran away when it saw me, but I've been on edge ever since.",
            response: [
                { question: "That does sound scary! Can you describe this creature to me?", answer: 4 },
                {
                    question: "It was probably just a prank by another penguin.",
                    answer: "No, I'm sure it wasn't a prank. It was HUGE and didn't look anything like a penguin!",
                    frame: "surprised", endFrame: "default2", keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: ["talking", "showingCrayons"], endFrame: "default2",
            speak: "I'd definitely call it a monster, if that's what you mean. It was dark in the shop so I couldn't see it too well....|...I didn't know what to do after, so I drew a picture of it. I really love to draw and thought it might be useful.",
            response: [
                {
                    question: "Great thinking! Can I see this drawing?",
                    answer: "Well, I was still a little shaky when I drew it, so it's no classic work of art. But if you insist, here it is.",
                    frame: "showingDrawing", endFrame: "start2"
                },
                {
                    question: "Cool, you are an artist?",
                    answer: "Yes! I like to draw with crayons in my spare time when I'm not making drinks at the Coffee Shop...|Drawing the picture was the first thing I thought of doing after the monster left.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Can I help you with anything?",
            response: [
                { question: "Am I able to get a hot chocolate from you?", answer: 6, gameVar: "cocoaConvo" },
                {
                    question: "Could I see that drawing again?",
                    answer: "Sure thing! Here it is.",
                    frame: "showingDrawing", endFrame: "start2"
                },
                {
                    question: "No, I'm good right now, thanks.",
                    answer: "Okay, just let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "pointing", endFrame: "default1",
            speak: "Oh, right! I almost forgot to mention...|...whatever that monster was up to, it had to do with our hot chocolate machine. It was broken when I got here. Maybe you could fix it.",
            response: [
                {
                    question: "I might be able to. Let me take a look.",
                    answer: "Thanks a lot! I'm glad I remembered!",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "That's okay, I don't really need any hot chocolate right now.",
                    answer: "Okay, sorry about that.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Oh, thank you for fixing the hot chocolate machine! This will make my day so much easier.",
            response: [
                {
                    question: "You're welcome! I like to fix things.",
                    answer: "You must be really good at it.",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Can I see that drawing one more time?",
                    answer: "Sure thing! Here it is.",
                    frame: "showingDrawing", endFrame: "start2"
                },
                {
                    question: "Well, my work here is done. See you later.",
                    answer: "Okay! Thanks for all your help.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Welcome back! Is there anything I can do for you?",
            response: [
                {
                    question: "Can I see that drawing again?",
                    answer: "Sure, here it is.",
                    frame: "showingDrawing", endFrame: "start2"
                },
                {
                    question: "No, thank you. I think I'm okay.",
                    answer: "Okay, just let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Oh, thank you for fixing the hot chocolate machine! This will make my day so much easier.",
            response: [
                { question: "You're welcome! I like to fix things. But how did the machine get broken?", answer: 3, gameVar: "messConvo" },
                {
                    question: "Well, my work here is done. See you later.",
                    answer: "Okay! Thank you for your help!",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Welcome back! Is there anything I can help you with?",
            response: [
                { question: "Wow, what a mess! What happened here?", answer: 3, gameVar: "messConvo" },
                {
                    question: "No, I'm good for now, thanks.",
                    answer: "Alright, just let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                },
                { question: "Can I have a hot chocolate, please?", answer: 2, gameVar: "cocoaConvo" }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Welcome back! Is there anything I can help you with?",
            response: [
                { question: "Wow, what a mess! What happened here?", answer: 3, gameVar: "messConvo" },
                {
                    question: "No I am good for now, thanks.",
                    answer: "Alright, just let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Welcome back! Is there anything I can help you with?",
            response: [
                {
                    question: "No I am good for now, thanks.",
                    answer: "Alright, just let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                }
            ]
        }
    ],
    pizza: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Aargh... what a mess! Not exactly my idea of a good start to the day, you know.",
            response: [
                { question: "What happened here?", answer: 2, gameVar: "pizzaMessConvo" },
                {
                    question: "Wow, that is a mess, I think I'll leave you to it.",
                    answer: "Yes, it should keep me busy for quite a while. Let me know if you need anything.",
                    frame: "talking", endFrame: "start", gameVar: "pizzaIntro"
                },
                { question: "You look really busy! Can I give you a hand with anything?", answer: 13 }
            ]
        },
        {
            frame: ["talking", "giggling", "giggling"], endFrame: "default1",
            speak: "I'm still asking myself the same thing. It has been a strange day! I think my imagination is playing tricks on me...|I walked through the kitchen door this morning and heard a loud CRASH! I noticed an odd shadow -- this sounds strange, but it looked like a...|...really hairy, mutant crab! I told myself that it was just the delivery penguin leaving, but I can't get the image of that shadow out of my mind!",
            response: [
                {
                    question: "That is strange! Sorry about the mess.",
                    answer: "Thanks. I should finish cleaning it up before guests start to arrive. Nice chatting with you. Do you need anything else?",
                    frame: "chatting", endFrame: "default2", keepTalking: true, askOnce: true
                },
                {
                    question: "This could be important evidence. Could I take a sample of the sauces?",
                    answer: "Sure thing. Anything that might be of some help. Take what you need.",
                    frame: "pointing", endFrame: "start", gameVar: "takeSauces"
                },
                {
                    question: "Hmm, very weird. But I have to get going.",
                    answer: "Alright then. Nice talking with you. Let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again, what can I help you with?",
            response: [
                { question: "What happened here?", answer: 2, gameVar: "pizzaMessConvo" },
                {
                    question: "Oh, sorry, you look busy. I can come back later.",
                    answer: "Yes, I do have my flippers full, but feel free to talk to me again if you need anything.",
                    frame: "talking", endFrame: "start"
                },
                { question: "You look really busy! Can I help with anything?", answer: 13 }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "What a mess! Not exactly my idea of a good start to the day, you know.",
            response: [
                { question: "What happened here?", answer: 2, gameVar: "pizzaMessConvo" },
                {
                    question: "Wow that is a mess, I'll leave you to it.",
                    answer: "Yes, it should keep me busy for a little while. Just let me know if you need anything.",
                    frame: "talking", endFrame: "start", gameVar: "pizzaIntro"
                },
                { question: "Is that pizza for anyone?", answer: 13 }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again, can I help you?",
            response: [
                { question: "What happened here?", answer: 2, gameVar: "pizzaMessConvo" },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my hands full, but let me know if you need anything.",
                    frame: "talking", endFrame: "start"
                },
                { question: "Is that pizza for anyone?", answer: 13 }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again, can I help you?",
            response: [
                { question: "What happened here?", answer: 2, gameVar: "pizzaMessConvo" },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my hands full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default1",
            speak: "Hello again, can I help you?",
            response: [
                { question: "You look really busy can I give you hand with anything?", answer: 13 },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my flippers full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default2",
            speak: "Hello again, can I help you?",
            response: [
                { question: "Is that pizza for anyone?", answer: 13 },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my flippers full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default2",
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "Could I take a sample of the sauces? They could be important evidence. ",
                    answer: "Sure, anything that might be of some help. Take what you need.",
                    frame: "pointing", endFrame: "start", gameVar: "takeSauces"
                },
                { question: "Is that pizza for anyone?", answer: 13 },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my flippers full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default2",
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "Could I take a sample of the sauces? They could be important evidence.",
                    answer: "Sure, anything I can do to help, I will. Take what you need.",
                    frame: "pointing", endFrame: "start", gameVar: "takeSauces"
                },
                { question: "You look really busy; can I give you hand with anything?", answer: 13 },
                {
                    question: "Oh sorry, you look busy I can come back later.",
                    answer: "Yes I do have my flippers full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default2",
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "Could I take a sample of the sauces? They could be important evidence.",
                    answer: "Sure, anything I can do to help, I will. Take what you need.",
                    frame: "pointing", endFrame: "start", gameVar: "takeSauces"
                },
                {
                    question: "Oh sorry, you look busy. I can come back later.",
                    answer: "Yes I do have my flippers full, but let me know if you need anything.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "chatting", endFrame: "default2",
            speak: "Hi, what did you need?",
            response: [
                {
                    question: "Where am I supposed to take the pizza again?",
                    answer: "To the penguin fishing behind the Ski Lodge.",
                    frame: "pointing", endFrame: "start", gameVar: "deliverPizza"
                },
                {
                    question: "I'm sorry, I know you're busy. I'll just come back later.",
                    answer: "Yes, I definitely have my flippers full. Let me know if you need anything more.",
                    frame: "chatting", endFrame: "start"
                }
            ]
        },
        {
            frame: "pointing", endFrame: "default2",
            speak: "Yes, that pizza over there is for a penguin fishing at the Ski Lodge. But I don't have time to deliver it with this mess...|Could you deliver it for me?",
            response: [
                {
                    question: "Sure! I would be glad to help you out.",
                    answer: "Oh, thank you so much! That will be a great help. Remember, the pizza is to go to the penguin fishing at the Ski Lodge.",
                    frame: "chatting", endFrame: "start", gameVar: "deliverPizza"
                },
                {
                    question: "I can't; I don't really have time right now.",
                    answer: "Alright then. Well, hopefully I can get the mess cleaned up soon so I can deliver that pizza.",
                    frame: "talking", endFrame: "start", gameVar: "deliverPizza"
                }
            ]
        },
        {
            frame: "talkingAtCounter", endFrame: "default3",
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "No, I think I'm reasonably good for now.",
                    answer: "Okay then, have a nice day.",
                    frame: "talkingAtCounter", endFrame: "start2"
                }
            ]
        }
    ],
    scaredPengs: [
        {
            frame: ["redTalking", "yellowTalking"], endFrame: "default1",
            speak: "I'm not going up there, you go up there! It's too scary!|No, you go first!",
            response: [
                { question: "What's going on here?", answer: 2 },
                {
                    question: "You guys look busy. I'll leave you two alone.",
                    answer: "See? That penguin is scared too...|But someone has to go up there!",
                    frame: "redTalking", endFrame: "start"
                }
            ]
        },
        {
            frame: ["yellowArguing", "redArguing", "scared", "scared"], endFrame: "default3",
            speak: "My buddy is too scared to go up top.|Not just me -- he's scared too!|It startled both of us when we heard it -- we both froze. Something was up there...|...and it wasn't a penguin! It was growling and clicking. I've never heard anything like it before.",
            response: [
                {
                    question: "I wouldn't worry, it is probably just the wind. I'll go take a look, just to make sure.",
                    answer: "Okay…I'd be careful. If it really was just the wind, it sounds like it has a nasty bite to it. If not, you might get eaten!",
                    frame: "yellowReplying", endFrame: "start", gameVar: "checkBeacon"
                },
                {
                    question: "You won't know until you check it out. Good luck. I've got work to do.",
                    answer: "See you should go.|No, I'm not going up there.",
                    frame: ["yellowTalking", "redTalking"], endFrame: "start", gameVar: "stoppedArguing"
                }
            ]
        },
        {
            frame: ["yellowTalking", "redTalking"], endFrame: "start",
            speak: "That penguin said it was just the wind.|But I'm still scared!"
        },
        {
            frame: ["redTalking", "yellowTalking"], endFrame: "default3",
            speak: "I really don't want to go up there anymore -- it's too scary.|Yes, but I want to use the Jet Packs!",
            response: [
                {
                    question: "I wouldn't worry, it's probably just the wind. I'll go take a look, just to make sure.",
                    answer: "Okay, but I'd be careful if I were you! If it really was just the wind, it sounds like it has a nasty bite to it. If not, you might get eaten!",
                    frame: "yellowReplying", endFrame: "start", gameVar: "checkBeacon"
                },
                {
                    question: "If you really want on the Jet Packs you are going to have to go up.",
                    answer: "See? If you want to go on the Jet Packs, then YOU should go.|Oh, I don't know, it is just TOO SCARY!",
                    frame: ["redTalking", "yellowTalking"], endFrame: "start"
                }
            ]
        }
    ],
    fishing: [
        {
            frame: "talking", endFrame: "start",
            speak: "What a great day to be fishing! Although I haven't caught much, so I'm getting a little hungry."
        },
        {
            frame: "talking", endFrame: "start",
            speak: "Thank you so much for bringing me my pizza. I was a little worried that it was never going to get here."
        },
        {
            frame: "talking", endFrame: "start",
            speak: "Fishing and eating pizza. This is turning out to be such a good day!"
        }
    ],
    scared: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Do you see any scary monsters around?",
            response: [
                {
                    question: "You saw a scary monster! Where was it?",
                    answer: "I had almost reeled in a gigantic fish when I heard a scary growl and some strange clicking sounds behind me. Then I saw this GIANT shadow...|I quickly came in here to hide. I think the monster's still out back by the fishing hole!",
                    frame: ["talking", "pointing"], endFrame: "start"
                },
                {
                    question: "No, there are no scary monsters around here.",
                    answer: "Well maybe not here, but there is sure is one behind the lodge. I wouldn't go out there if I were you!",
                    frame: "pointing", endFrame: "start"
                }
            ]
        }
    ],
    creature: [
        {
            frame: "growling", endFrame: "prowling",
            speak: "ACHOO! Brrrrr! Everything here is cold -- I'm cold, now I've got a cold and my food is cold! Is there no heat around here?! GRRRR... a candle -- that's what I need."
        },
        {
            frame: "growling", endFrame: "prowling",
            speak: "AAAACHHOOOO!!!"
        },
        {
            frame: "growling", endFrame: "prowling",
            speak: "Brrrrrr I'm cold. What is with this cold snap?"
        },
        {
            frame: "smellingCandle", endFrame: "walkingOut",
            speak: "Hey Look! What do you know; there's a candle! It sure is a small flame, but it'll do. Well? Go get it before the cold snuffs it out! "
        },
        {
            frame: "caught", endFrame: "pulledUp",
            speak: "Grrrrrr! A trap! So they think they can catch me? Not this time..."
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
        message3: "These items don't work together",
        message4: "The Night Vision Goggles won't help you right now.",
        message5: "There seems to be enough light here already.",
        message6: "Good work, that should make an excellent trap.",
        message7: "You can't use both goggles at the same time."
    },
    HQ: {
        message1: "This is Raoul 3000, G's coffee machine. It makes a great cup of coffee, but now's not the time for a coffee break.",
        message2: "These screens allow you to see almost all of Club Penguin!",
        message3: "Important announcements are posted on this board sometimes.",
        message4: "An overhead map of Club Penguin. Flashing lights indicate an emergency in the area.",
        message5: "There's nothing in here that you'd need right now.",
        message6: "Looks like G has these inventions locked away for now.",
        message7: "Wow! G doesn't mess around with security - these cameras help him keep an eye on everything outside his gadget room.",
        message8: "It looks like G left the door unlocked for you."
    },
    gadget: {
        message1: "Woah! A robotic penguin! Probably a good idea to leave it alone.",
        message2: "G must use this chamber to test his inventions.",
        message3: "You don't need the preserver shooter right now.",
        message4: "Looks like G's personal jet pack. There's no fuel in it, though.",
        message5: "A bag full of coffee beans. G must really like his coffee!",
        message6: "This is much too heavy to carry with you where you're going.",
        message7: "You wouldn't want to carry that message around in your pocket!",
        message8: "You already have all the tools you need.",
        message9: "A life preserver ring.",
        message10: "This must be for agents hiding their identity.",
        message11: "A dapper hat. Great for taking a stroll through town after work.",
        message12: "This must be one of G's spare lab coats. Best to leave that for him.",
        message13: "G can't store all his brilliant ideas inside his head, so he keeps notes like any great inventor. Let's hope they're good notes!",
        message14: "This is G's prototype sled. Looks like he's rebuilding it after the sled testing mission.",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge!",
        message16: "Now that's a BIG phone!  The current spy phone is much more portable.",
        message20: "You already have the tracking goggles, just click on them to use them.",
        message21: "These look like some fancy goggles of some kind.",
        message22: "You already have the goggles.",
        message23: "You should check with G before you analyze anything more.",
        message24: "G doesn't need this item."
    },
    coffee: {
        message1: "You can go and read after you have completed your mission.",
        message2: "The door is locked - it must be for employees only.",
        message3: "It's probably best to ask the penguin behind the coffee counter if you need something.",
        message4: "Ketchup and mustard in your coffee?"
    },
    coffeeMachine: {
        message1: "This doesn't seem to be the right tool for the job.",
        message2: "The milk seems to be disconnected.",
        message3: "You need to put that item away before you can pick up any more.",
        message4: "Looks like this is where you put the Chocolate Sauce.",
        message5: "You have enough Hot Chocolate for now.",
        message6: "You need to have a mug under the spout in order to pour.",
        message7: "This is probably where you put a mug for the Hot Chocolate.",
        message8: "The machine needs to be set to 'Hot' in order to pour Hot Chocolate.",
        message9: "You don't need coffee right now.",
        message10: "The machine will need some Chocolate Sauce in order to make some Hot Chocolate.",
        message11: "The machine seems to be out of milk."
    },
    town: {
        message1: "No time for shopping when you have work to do!",
        message2: "Dancing is fun, but you should finish the job at hand first."
    },
    plaza: {
        message1: "You can look at the cute puffles later.",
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
        message3: "That looks like a comfy sofa, but this is no time to be relaxing!",
        message4: "No sitting down on the job!",
        message5: "That's a big fish! You would need large bait to catch a fish this size.",
        message6: "A cheery fire blazes in the fireplace.",
        message7: "A nice plush chair. Great for reading a book.",
        message8: "Reading is a great pastime, but now's not the time. There's work to be done!",
        message9: "Here are different pieces of equipment for enjoying snowy weather.",
        message10: "You can't go up there. Time's attic'ing away!"
    },
    skiVillage: {
        message1: "A tour is not needed right now.",
        message2: "You can visit the Mountain later.",
        message3: "No time for boating at the Dock. There is a job to do!",
        message4: "Someone was really clever to have thought of using a belt to operate the ski lift."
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
    beach: {
        message1: "Some fishing supplies and the catch of the day.",
        message2: "This rope is attached to the net, so you won't be able to use this one.",
        message3: "No time for boating at the Dock. There is a job to do!"
    },
    lighthouse: {
        message1: "This seems to be a miniature of a vehicle used to drive on snow.",
        message2: "This rope is attached to the net, so you won't be able to use it. Maybe there's some loose rope somewhere.",
        message3: "A wooden steering wheel for a ship.  Perhaps it's Captain Rockhopper's spare wheel?",
        message4: "Now is not the time for a snack.",
        message5: "Important gear for a seaworthy adventure.",
        message6: "One net should be more than enough."
    },
    beacon: {
        message1: "This telescope sure has a nice view of the sea.",
        message2: "There is no need to remove the telescope right now.",
        message3: "The largest light bulb in Club Penguin is used to guide ships to safe harbor.",
        message4: "Duty calls. Go flying another time.",
        message5: "The fuel is floating just out of reach. If only you could find something to blow it closer.",
        message6: "This item isn't really going to help to blow the fuel can closer.",
        message7: "The fuel will be much easier to pick up and carry if you can cut it down.",
        message8: "This item isn't very useful for cutting.",
        message9: "The telescope is firmly attached to the railing."
    },
    behindLodge: {
        message1: "This would be a great place to set up a trap.",
        message2: "This rope by itself will not make a good trap. Try mixing it with another item.",
        message3: "This net will not make a good trap by itself. Try combining it with another item.",
        message4: "This item will not make a very good trap.",
        message5: "That looks like a good trap! All it needs is some bait.",
        message6: "This item will not make for very good bait.",
        message7: "It is not very nice to poke the crab with that item.",
        message8: "This candle would make great bait for a trap.",
        message9: "Woah! What a fearsome looking creature. What could be used to trap it?"
    },
    analyzer: {
        message1: "A tangled sample of pink fur is jammed in the machine.",
        message2: "The item you're using is not going to help fix this problem.",
        message3: "The machine will only accept fur, try this item somewhere else.",
        message4: "This is where you put fur to be analyzed.",
        message5: "The fur is too tangled to be pulled out or fed through the machine.",
        message6: "The machine is in the middle of a scan.",
        message7: "A blank screen.",
        message8: "The machine is working now, and the fur belongs to a pink puffle.",
        message9: "These look like some items you might need to find.",
        message10: "Yikes a polar bear!"
    },
    forts: {
        message1: "This is a plaque explaining all about Penguin Standard Time.",
        message2: "Once this mystery is solved there will be plenty of time to play hockey."
    },
    dock: {
        message1: "When you are off duty you can come back and go for a ride."
    }
};
