export const DIALOG = {
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Thank you for coming Agent. I'm afraid we have a situation. I assume you're aware that the Clock Tower is broken?",
            response: [
                { question: "I read about it in the Club Penguin Times. They said it was being looked into...", answer: 3 },
                { question: "The Clock Tower is broken? This is the first I've heard of it...", answer: 4 },
                {
                    question: "Could you hold on a moment G? I'm not ready for the debriefing yet.",
                    answer: "No problem Agent, but please return quickly. The situation is rather serious.",
                    frame: "talking", endFrame: "turningAway", gameVar: "gComeback"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Welcome back agent. Are you ready to continue now?",
            response: [
                { question: "Yes I am ready now. You mentioned something about the clock tower...", answer: 3 },
                {
                    question: "Could you hold on a moment G? I'm still not ready for the debriefing yet.",
                    answer: "No problem Agent, but please return quickly. The situation is rather serious.",
                    frame: "talking", endFrame: "turningAway"
                }
            ]
        },
        {
            frame: ["talking", "talking", "talking", "pointing"], endFrame: "waitingAtMonitor",
            speak: "Correct, and that's why we've called you in. The truth will be of some interest to you...|At 10:00, Penguin Standard Time, the Clock Tower experienced a fatal error, causing it to malfunction...|As all other clocks on the island are directly linked to the Tower, many have gone haywire as a result...|The PSA's Island Monitoring System captured this footage. Please note that this information is classified. Please take a look at the monitor."
        },
        {
            frame: ["talking", "talking", "talking", "pointing"], endFrame: "waitingAtMonitor",
            speak: "Then let me bring you up to speed...|At 10:00, Penguin Standard Time, the Clock Tower experienced a fatal error, causing it to malfunction...|As all other clocks on the island are directly linked to the Tower, many have gone haywire as a result...|The PSA's Island Monitoring System captured this footage. Please note that this information is classified. Please take a look at the monitor."
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Yes Agent, is there anything I can help you with?",
            response: [
                {
                    question: "Umm... I'm sorry can you repeat what has happened again?",
                    answer: "No problem Agent...|At 10:00, Penguin Standard Time, the Clock Tower experienced a fatal error, causing it to malfunction...|As all other clocks on the island are directly linked to the Tower, many have gone haywire as a result...|The PSA's Island Monitoring System captured this footage. Please note that this information is classified. Please take a look at the monitor.",
                    frame: ["talking", "talking", "talking", "pointing"], endFrame: "waitingAtMonitor", gameVar: "videoWaiting"
                },
                {
                    question: "No, I am ok. I will just view the video surviellance now.",
                    answer: "Yes please do. Time is of great importance here!",
                    frame: "pointing", endFrame: "waitingAtMonitor"
                }
            ]
        },
        {
            frame: "thinking", endFrame: "default1",
            speak: "Very interesting isn't it Agent?",
            response: [
                {
                    question: "The polar bear! I should have known he was behind this! ",
                    answer: "Indeed Agent. It seems that Herbert wasn't dissuaded by his previous failure...",
                    frame: ["talking", "talking", "pointing"], endFrame: "briefingAgent"
                },
                {
                    question: "I see Herbert's at it again. I was wondering when he'd show his face.",
                    answer: "I'm afraid so, Agent. It seems that Herbert is determined in his quest to disrupt life here on the Island...",
                    frame: "talking", endFrame: "briefingAgent"
                },
                {
                    question: "That thief! Don't worry G, I'll track him down.",
                    answer: "Unfortunately Agent, we have bigger fish to fry...",
                    frame: "talking", endFrame: "briefingAgent"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "We've received orders directly from the head of the PSA. Fixing the Clock Tower is a matter of security, and our first priority...|As our top Agent, your orders are to investigate the damage, and render the clock operational by any means necessary. Any questions?",
            response: [
                {
                    question: "Wait! Isn't fixing things your specialty G? Why is the PSA sending me?",
                    answer: "Unfortunately the parts of the Clock Tower in question aren't broken, they're missing. Parts, I can do very little about.|Herbert made off with the Prime Gear, which we need to replace, but it could take days to fashion. The PSA wants you to improvise a solution.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "What items are at my disposal? ",
                    answer: "I will try to provide you with any items you deem necessary. Come see me if you need authorization for a gadget.",
                    frame: "talking", endFrame: "turningAway"
                },
                {
                    question: "Is anyone trying to track down Herbert?",
                    answer: "Herbert still has your old spy phone, though we believe it is still damaged. We will be looking into possibly using it to try and track him down soon.",
                    frame: "talking", endFrame: "default1", keepTalking: true, askOnce: true
                },
                {
                    question: "I'm ready to go, G.",
                    answer: "Excellent. Report to Rory, who's currently waiting for you at the Clock Tower.|Remember that information about Herbert is classified, so avoid talking about him with non-agents...|Good luck, we're counting on you. Come see me if I can assist you in any way.",
                    frame: "talking", endFrame: "turningAway"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again Agent. Can I assist you?",
            response: [
                {
                    question: "Why do you suppose Herbert stole that large gear? What could he be using it for?",
                    answer: "Well, it appears that Herbert has a keen grasp of technical mechanics and electronic engineering...|If he could build my Electromagnet 3000 and a mechanical woodchopper, there's no telling what he could build next.",
                    frame: "talking", endFrame: "turningAway"
                },
                {
                    question: "Why has the PSA kept Herbert a secret from the rest of Club Penguin?",
                    answer: "For the moment we don't want to alarm anyone. Once the PSA has assessed the situation, we will notify the public.|Remember to avoid telling other penguins about Herbert for now.",
                    frame: "talking", endFrame: "turningAway"
                },
                {
                    question: "Oh no, not really. I just wanted to say hi.",
                    answer: "Okay Agent, but you better get back to your Mission.",
                    frame: "talking", endFrame: "turningAway"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello again Agent. Can I assist you? ",
            response: [
                {
                    question: "Why do you suppose Herbert stole that large gear? What could he be using it for?",
                    answer: "Well, it appears that Herbert has a keen grasp of technical mechanics and electronic engineering...|If he could build my Electromagnet 3000 and a mechanical woodchopper, there's no telling what he could build next.",
                    frame: "talking", endFrame: "turningAway"
                },
                {
                    question: "Why has the PSA kept Herbert a secret from the rest of Club Penguin?",
                    answer: "For the moment we don't want to alarm anyone. Once the PSA has assessed the situation, we will notify the public.|Remember to avoid telling other penguins about Herbert for now.",
                    frame: "talking", endFrame: "turningAway"
                },
                {
                    question: "I need to use the Electromagnet 2000.",
                    answer: "Alright Agent, you have permission...|To open the lock on the gadget case, you need the right 'key'. Any agent should know what the 'key' is.",
                    frame: "talking", endFrame: "turningAway"
                }
            ]
        }
    ],
    rookie: [
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Oh hi! Am I ever glad to see you Agent! I heard that you had been assigned to this mission.",
            response: [
                {
                    question: "Wait a second, who are you? How do you know who I am?",
                    answer: "Oh, you might not remember me. We worked together during the Missing Coins incident. Everyone calls me 'Rookie'.",
                    frame: "talking", endFrame: "explaining", bubble: 4, gameVar: "rookieChat"
                },
                {
                    question: "Good to see you again, Rookie.",
                    answer: "You're definitely a sight for sore eyes. After the Missing Coins mission, and saving the Ski Lodge, you're definitely the best penguin for the job.",
                    frame: "talking", endFrame: "explaining", bubble: 4, gameVar: "rookieChat"
                },
                {
                    question: "Excuse me, I can't stop to chat right now.",
                    answer: "You bet! Good luck on your mission.",
                    frame: "talking", endFrame: "start", bubble: 4, gameVar: "rookieChat"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Hello again Agent, I hope your mission is going well.",
            response: [
                {
                    question: "Wait a second, who are you? How do you know who I am?",
                    answer: "Oh, you might not remember me. We worked together during the Missing Coins incident. Everyone calls me 'Rookie'.",
                    frame: "talking", endFrame: "explaining", bubble: 4, gameVar: "rookieChat"
                },
                {
                    question: "Good to see you again, Rookie..",
                    answer: "You're definitely a sight for sore eyes. After the Missing Coins mission, and saving the Ski Lodge, you're definitely the best penguin for the job.",
                    frame: "talking", endFrame: "explaining", bubble: 4, gameVar: "rookieChat"
                },
                {
                    question: "Excuse me, I can't stop to chat right now.",
                    answer: "You bet! Good luck on your mission.",
                    frame: "talking", endFrame: "start", bubble: 4, gameVar: "rookieChat"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "I was trying to find some way to help out, so I'm putting up missing posters of the gear around Town. Maybe someone has seen it.",
            response: [
                {
                    question: "Umm I'm not sure if that will help, but good luck.",
                    answer: "Thanks Agent! If I find the gear, I'll let you know right away!",
                    frame: "talking", endFrame: "start", bubble: 4, gameVar: "rookieChat", gameValue: "asked"
                },
                {
                    question: "Every little bit helps. Let me know if anyone comes forward with information.",
                    answer: "I definitely will Agent! You can count on me! ",
                    frame: "talking", endFrame: "start", bubble: 4, gameVar: "rookieChat", gameValue: "asked"
                },
                {
                    question: "Wait, I've been looking for a picture of the gear! That poster is perfect. ",
                    answer: "Oh really? That's wonderful! Here, take one!",
                    frame: "talking", endFrame: "givingPoster", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Hello again Agent, I hope your mission is going well.",
            response: [
                { question: "Wait, what were you up to again?", answer: 3 },
                {
                    question: "Excuse me, I can't stop to chat right now.",
                    answer: "You bet! Good luck on your mission.",
                    frame: "talking", endFrame: "start", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "start", bubble: 4,
            speak: "Good luck with your mission, Agent!"
        }
    ],
    beach: [
        {
            frame: "relaxing", endFrame: "default1", bubble: 4,
            speak: "Ahh... Sooo... Comfortable...",
            response: [
                { question: "Wow! Where did you get that chair?", answer: 2 },
                { question: "Hey, that's not in the Better Igloos catalog!", answer: 3 },
                {
                    question: "Yes you look very comfortable, sorry to bother you.",
                    answer: "Oh, that is okay.",
                    frame: "talking", endFrame: "start", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Pretty cool hey? It's one of a kind. I had it specially made.",
            response: [
                { question: "What do you mean, 'specially made'?", answer: 4 },
                {
                    question: "Yes that is cool, but I have to get going now.",
                    answer: "Ok, nice chatting with you.",
                    frame: "talking", endFrame: "start", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Nope, it sure isn't. That's because this chair wasn't built by a penguin.",
            response: [
                { question: "Wait, who or what else could have built it?", answer: 5 },
                {
                    question: "Well that is interesting, but I have to get going now.",
                    answer: "Ok, nice chatting with you.",
                    frame: "talking", endFrame: "start", bubble: 4
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Let's just say a small, yellow, furry creature fashioned this seemly seat for me.",
            response: [
                { question: "You mean a yellow puffle made your chair?", answer: 6, gameVar: "beachChat" }
            ]
        },
        {
            frame: "talking", endFrame: "default1", bubble: 4,
            speak: "Well, let's just say that since this chair is a work of art, it was made by an artist. A small, yellow, furry artist that is.",
            response: [
                { question: "You mean a yellow puffle made your chair?", answer: 6, gameVar: "beachChat" }
            ]
        },
        {
            frame: ["proud", "talking"], endFrame: "start", bubble: 4,
            speak: "You got it. Yellow puffles are amazing! Get them a picture of something, and some stuff to make it with, and they'll whip up just about anything.|I drew this chair myself."
        },
        {
            frame: ["talking", "relaxing"], endFrame: "start", bubble: 4,
            speak: "Remember, if you're looking to get something extra special made, track down a yellow puffle and you're all set.|It might need a picture to work from though, so keep that in mind."
        }
    ],
    petShop: [
        {
            frame: "greeting", endFrame: "default1", bubble: 4,
            speak: "Hello, and welcome to the Pet Shop! Can I help you?",
            response: [
                {
                    question: "Hey, have you ever tried feeding a black puffle an 'O' berry with hot sauce on it?",
                    answer: "No I haven't, though that sounds like a neat idea. Do you think they'd enjoy a little extra spiciness?",
                    frame: "talking", endFrame: "start2", bubble: 4
                },
                {
                    question: "Have you seen a spring bouncing around? Or maybe a crab holding a target?",
                    answer: "Umm, no I haven't. If you have any questions about puffles though, I'd be happy to answer them for you.",
                    frame: "talking", endFrame: "start2", bubble: 4
                },
                {
                    question: "Not at the moment, thank you.",
                    answer: "Alright, let me know if I can be any help.",
                    frame: "talking", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "greeting", endFrame: "default1", bubble: 4,
            speak: "Hello, and welcome to the Pet Shop! Can I help you?",
            response: [
                { question: "Do you have any yellow puffles for sale? I heard they can make amazing things...", answer: 3, gameVar: "petChat" },
                {
                    question: "Have you seen a spring bouncing around? Or maybe a crab holding a target?",
                    answer: "Umm, no I haven't. If you have any questions about puffles though, I'd be happy to answer them for you.",
                    frame: "talking", endFrame: "start2", bubble: 4
                },
                {
                    question: "Not at the moment, thank you.",
                    answer: "Alright, let me know if I can be any help.",
                    frame: "talking", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: ["greeting", "talking"], endFrame: "default1", bubble: 4,
            speak: "Oh, sorry. We've actually just run out of yellow puffles. Our best Puffle Wranglers are out right now, getting more, but it could take a while.|Can I interest you in a purple puffle?",
            response: [
                { question: "I actually need a yellow puffle right away. Do you know where else I could find one?", answer: 4 },
                {
                    question: "No thank you.",
                    answer: "Ok, come back again sometime.",
                    frame: "greeting", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "thinking", endFrame: "default1", bubble: 4,
            speak: "Well, you could try to find a wild one, but I'm not sure where you could find one for sure. I did hear that there's a wild one living at the Stage, but it's pretty shy.",
            response: [
                {
                    question: "Hey, that's very helpful. Thanks!",
                    answer: "No problem. Let me know if I can help any further. ",
                    frame: "greeting", endFrame: "start2", bubble: 4
                },
                {
                    question: "How does one catch a yellow puffle? Any tips?",
                    answer: "Well, they say that the best way is to use something artistic as bait to draw them out. It can be a work of art, or some music, or even something like a ballet. ",
                    frame: "greeting", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "greeting", endFrame: "default1", bubble: 4,
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "Where can I find a yellow puffle?",
                    answer: "Well, you could try to find a wild one, but I'm not sure where you could find one for sure. I did hear that there's a wild one living at the Stage, but it's pretty shy.",
                    frame: "thinking", endFrame: "start2", bubble: 4
                },
                {
                    question: "How does one catch a yellow puffle? Any tips?",
                    answer: "Well, they say that the best way is to use something artistic as bait to draw them out. It can be a work of art, or some music, or even something like a ballet. ",
                    frame: "greeting", endFrame: "start2", bubble: 4
                },
                {
                    question: "Not at the moment, thank you.",
                    answer: "Alright, let me know if I can be any help.",
                    frame: "talking", endFrame: "start2", bubble: 4
                }
            ]
        },
        {
            frame: "greeting", endFrame: "default1", bubble: 4,
            speak: "Hello again, can I help you?",
            response: [
                {
                    question: "Not at the moment, thank you.",
                    answer: "Alright, let me know if I can be any help.",
                    frame: "talking", endFrame: "start2", bubble: 4
                }
            ]
        }
    ],
    snowman: [
        {
            frame: ["complaining", "explaining", "doubting", "lecturing", "lecturing", "staring", "accusing", "insisting", "asking", "answering", "demanding", "revealing", "pondering"], endFrame: "start2", bubble: [2, 3, 2, 3, 3, 2, 2, 3, 2, 3, 2, 3, 2, 3],
            speak: "My snowman broke again! Why do things keep breaking on me?|Well, I don't know what else you're talking about, but the reason your snowman broke is because of poor snow quality.|You're kidding right? Snow is snow.|I'm serious! There's a lot to consider when it comes to building things with snow. How dry or wet the snow is, how cold, how fresh it is, everything.|Leading snowologists agree not to build your igloo with any snow without first checking its quality.|...|You made that up!|No I didn't! The better the snow, the better the snowman. That's physics.|Alright, smarty pants, where can I find the best snow around here?|Well, that's really up for debate...|Just tell me!|The Snow Forts! It's the snow 9 out of 10 leading snowologists use!|The Snow Forts you say..."
        },
        {
            frame: ["asking", "answering"], endFrame: "start2", bubble: [4, 3],
            speak: "So, where can I find the best snow in Club Penguin?|The Snow Forts! It's the snow 9 out of 10 leading snowologists use! It has the best sculpting properties."
        }
    ],
    pizza: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, and welcome to the Pizza Parlor.|Unfortunately, the Pizzatron 3000 is experiencing some technical difficulties, so we're out of pizza. We appreciate your patience.",
            response: [
                {
                    question: "Why is the Pizzatron 3000 not working? Maybe I can help fix it.",
                    answer: "Unfortunately I don't think you'll be able to. Ever since the Club Penguin Clock went down, the Pizzatron's timer has been all wonky.|I keep burning some pizzas, and undercooking others. It's terrible!",
                    frame: ["talking", "worrying"], endFrame: "start"
                },
                {
                    question: "That's not good! What will Club Penguin do without pizza?",
                    answer: "I know. If we don't get it working soon, we'll have to resort to eating salads or something...",
                    frame: "talking", endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello, and welcome to the Pizza Parlor.|Unfortunately, the Pizzatron 3000 is experiencing some technical difficulties, so we're out of pizza. We appreciate your patience.",
            response: [
                {
                    question: "Why is the Pizzatron 3000 not working? Maybe I can help fix it.",
                    answer: "Unfortunately I don't think you'll be able to. Ever since the Club Penguin Clock went down, the Pizzatron's timer has been all wonky.|I keep burning some pizzas, and undercooking others. It's terrible!",
                    frame: ["talking", "worrying"], endFrame: "start"
                },
                {
                    question: "That's not good! What will Club Penguin do without pizza?",
                    answer: "I know. If we don't get it working soon, we'll have to resort to eating salads or something...",
                    frame: "talking", endFrame: "start"
                },
                {
                    question: "Hey, any idea where I can find some sheet music? I'm itching to play some piano...",
                    answer: "Sure. I think there's some music on the piano in the corner. Help yourself.",
                    frame: "pointing", endFrame: "start"
                }
            ]
        }
    ],
    snow: [
        {
            frame: "boyTalking", endFrame: "default1",
            speak: "Hey, how's it going? Do you want to join us for some target practice?",
            response: [
                { question: "Wow! Where did you get that target?", answer: 3 },
                { question: "Nice target! Where did you get it?", answer: 3 },
                {
                    question: "No thanks, I'm on an important...um, errand.",
                    answer: "Suit yourself.|Let us know if you change your mind!",
                    frame: ["girlTalking", "boyTalking"], endFrame: "start", gameVar: "targetChat"
                }
            ]
        },
        {
            frame: "boyTalking", endFrame: "default1",
            speak: "Hello again! Did you change your mind?",
            response: [
                { question: "Actually, I was wondering where you got that target from...", answer: 3 },
                {
                    question: "Thanks for the invite, but I've still got some things to take care of. ",
                    answer: "Suit yourself.|Let us know if you change your mind!",
                    frame: ["girlTalking", "boyTalking"], endFrame: "start"
                }
            ]
        },
        {
            frame: ["girlTelling", "boyAgreeing", "girlExplaining", "boyCheering", "girlAsking"], endFrame: "default1",
            speak: "We saw a crab walking around with it, and thought it was playing a game. But when we threw a snowball at it, the crab ran away.|Yeah, he was a funny little guy.|Anyway, now we're practicing for a big snowball fight next week.|We're totally going to show the Red Team who's boss.|Do you want to practice with us?",
            response: [
                { question: "Sorry, but I have to take that target. It's a missing part from the Clock Tower.", answer: 4 },
                { question: "Umm, could you two could give me that target? I need it to fix the Clock Tower.", answer: 4 },
                { question: "Sorry, no time to explain. I need that target.", answer: 4 }
            ]
        },
        {
            frame: ["boyDoubting", "girlDoubting", "boyDoubting", "girlDoubting", "boyDoubting", "girlAsking"], endFrame: "default1",
            speak: "Oh, really? A likely story...|How do we know you're not a spy from Red Team?|We can't just hand it over to the first penguin that asks for it.|That would be irresponsible of a Blue Team member.|You'll have to prove yourself worthy.|Hit the target three times, and we'll make you an honorary member of Blue Team.",
            response: [
                {
                    question: "Alright, I'll do it.",
                    answer: "We're not gonna hold back. Here we go!",
                    frame: "girlAsking", endFrame: "startingGame", gameVar: "targetChat", gameValue: "waiting"
                },
                {
                    question: "Let me take care of some things first. I'll be back soon. ",
                    answer: "Ok, well come back soon.",
                    frame: "boyTalking", endFrame: "start", gameVar: "targetChat", gameValue: "waiting"
                }
            ]
        },
        {
            frame: "boyDoubting", endFrame: "default1",
            speak: "You're back! You ready to prove yourself?",
            response: [
                {
                    question: "Yes I am ready.",
                    answer: "We're not gonna hold back. Here we go!",
                    frame: "boyDoubting", endFrame: "startingGame", gameVar: "targetChat", gameValue: "waiting"
                },
                {
                    question: "No I will try later.",
                    answer: "Ok, well come back soon.",
                    frame: "boyTalking", endFrame: "start", gameVar: "targetChat", gameValue: "waiting"
                }
            ]
        },
        {
            frame: ["boyTalking", "girlTalking", "boyTalking"], endFrame: "start",
            speak: "Well, better luck next time.|You've got some great skills, but you're not quite ready for Blue Team.|Come back and try again sometime."
        },
        {
            frame: ["boyCheering", "girlAsking", "boyCheering", "girlAsking", "boyTalking", "girlSighing"], endFrame: "givingTarget",
            speak: "Wow! That was amazing!|Stupendous!|Extraordinary!|I've never seen someone sling snowballs that good. You're quite the hotshot!|A deal's a deal. You're now an honorary member of Blue Team. The target's all yours.|Gee, that's too bad. I was having fun. Where are we going to get another target?"
        },
        {
            frame: ["boyWondering", "girlStumped"], endFrame: "noTarget",
            speak: "What can we use for a target now?|I'm stumped. I can't think of anything."
        },
        {
            frame: ["boyHappy", "girlThanking", "boyPromising", "girlThanking"], endFrame: "practising",
            speak: "Hey, that's a great replacement target!|Wow, thanks a lot hotshot! Now we can keep practicing!|By next week, Red Team won't know what hit them!|Let's get to it. Thanks again, hotshot!"
        },
        {
            frame: ["boyShouting", "girlShouting"], endFrame: "practising",
            speak: "Woohoo!|Bullseye!"
        }
    ],
    rory: [
        {
            frame: "greeting", endFrame: "default1",
            speak: "Hey there pal. Rory's the name, and construction's my game.|Sorry I can't chat right now, but I got to figure out a way to get this old clock ticking again. Maybe we can play some Find Four later.",
            response: [
                {
                    question: "No problem. I just came to see if you needed some help.",
                    answer: "Good to have you here. We've got ourselves a pretty prickly pickle here today. If you take a look at the clock you will see what I mean.|As you'll see, we're missing some pretty important parts.|Obviously the Prime Gear has been taken, but one of the main Anti-discombobulating Springs has been sprung too.|And if that weren't enough, the Snowball Powered Target-Winder has been pinched as well! This is a massive mess.|I don't have to tell you that those parts don't grow on trees, so getting your flippers on replacements won't be easy.|You'll either have to recover the missing parts, or find some way to make new ones. Search around the Island and see what you can find.|I'll be here in case you need some help.",
                    frame: ["talking", "explaining", "explaining", "pointing", "pointing", "shrugging", "explaining"], endFrame: "start", gameVar: "clockChat"
                },
                {
                    question: "Oh ok, I am sorry to bother you.",
                    answer: "No problem.",
                    frame: "greeting", endFrame: "start", gameVar: "roryIntro"
                }
            ]
        },
        {
            frame: "greeting", endFrame: "default1",
            speak: "Hello again. Sorry, I'm still a bit tied up here.",
            response: [
                {
                    question: "No problem, I just came to see if you needed some help.",
                    answer: "Good to have you here. We've got ourselves a pretty prickly pickle here today. If you take a look at the clock you will see what I mean.|As you'll see, we're missing some pretty important parts.|Obviously the Prime Gear has been taken, but one of the main Anti-discombobulating Springs has been sprung too.|And if that weren't enough, the Snowball Powered Target-Winder has been pinched as well! This is a massive mess.|I don't have to tell you that those parts don't grow on trees, so getting your flippers on replacements won't be easy.|You'll either have to recover the missing parts, or find some way to make new ones. Search around the Island and see what you can find.|I'll be here in case you need some help.",
                    frame: ["talking", "explaining", "explaining", "pointing", "pointing", "shrugging", "explaining"], endFrame: "start", gameVar: "clockChat"
                },
                {
                    question: "Oh ok, I am sorry to bother you.",
                    answer: "No problem.",
                    frame: "greeting", endFrame: "start", gameVar: "roryIntro"
                }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Hey there, nothing new here. We're still missing some parts. Any questions?",
            response: [
                {
                    question: "I'm having trouble finding a spring. Any ideas?",
                    answer: "It looks like it just popped out when the Prime Gear was removed. Your best bet is to see if you can find where it landed. It definitely flew North from here.",
                    frame: "pointing", endFrame: "start"
                },
                {
                    question: "I'm having difficulty finding the target. Any suggestions?",
                    answer: "The target seems to have been pulled off, hopefully whoever took it left it somewhere.|Search around and see if anyone has seen anything suspicious.",
                    frame: "shrugging", endFrame: "start"
                },
                {
                    question: "I can't find a new Prime Gear?",
                    answer: "The gear is the most important part, maybe you could find a way to make a temporary replacement.|Something as hard as metal, but easy to make. Keep looking around to see what might work.",
                    frame: ["explaining", "talking"], endFrame: "start"
                }
            ]
        },
        {
            frame: "talking", endFrame: "phoneRinging",
            speak: "Alright, you did it! The Clock Tower is running again!"
        }
    ],
    endG: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Excellent work Agent. Once again you've gotten Club Penguin out of a serious jam.",
            response: [
                { question: "Always glad to be of service, G.", answer: 2 },
                { question: "What happens next? Herbert won't stop until he's spoiled things for everyone.", answer: 2 }
            ]
        },
        {
            frame: "talking", endFrame: "leaving",
            speak: "Now we must begin our investigation into the whereabouts of Herbert. Hopefully we can stop whatever he's planning before he strikes again.|I'm sure we'll be contacting you again soon, Agent."
        }
    ],
    herbertPhone: [
        {
            frame: ["default", "default"], endFrame: "callEndG",
            speak: "Well well well, it looks like I misjudged you my fowl friend. Fixing the clock was quite the feat. But I’m afraid that you’re still too late. Stealing the gear from your silly clock was only the first stage of my plan.|While you were busy running around trying to fix it, I have already begun the next stage of my plan. Until next time, agent...until next time."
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
        message5: "There seems to be enough light here already."
    },
    dock: {
        message1: "When you are off duty you can come back and go for a ride."
    },
    berg: {
        message1: "Looks like the spring is frozen in some ice, and just out of reach.",
        message2: "This is no time to go treasure hunting."
    },
    beach: {
        message1: "The parts you are looking for are probably not in there.",
        message2: "You don't really have any use for a net right now.",
        message3: "Some fishing supplies and the catch of the day.",
        message4: "Buoy number 6. Hmm, where can the others be found?"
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
        message8: "It looks like G left the door unlocked for you.",
        message9: "",
        message10: "This is where the electro magnet used to be.",
        message11: "Maybe you can ask G what the combination is."
    },
    gadget: {
        message1: "BEEEP! It's a robotic penguin! It would be best to leave it alone and get back to the task at hand.",
        message2: "This is G's test chamber for his inventions.",
        message3: "The AC 1000 looks like a plain old fan.",
        message4: "Looks like G's personal jet pack.",
        message5: "There's enough coffee beans in here to keep G awake for months!",
        message6: "This is much too heavy to carry with you where you're going.",
        message7: "You wouldn't want to carry that message around in your pocket!",
        message8: "You already have all the tools you need.",
        message9: "Probably best to leave the life ring here to get back to the current task.",
        message10: "This must be for agents hiding their identity.",
        message11: "A dapper hat. Great for taking a stroll through town after work.",
        message12: "One of G's spare lab coats.",
        message13: "Taking good notes is always important!",
        message14: "This must be an earlier version of the Aqua Grabber sub.",
        message15: "Much simpler than the jet packs used in Jet Pack Adventure. Testing this version must have been a challenge!",
        message16: "Now that's a BIG phone! The current spy phone is much more portable.",
        message17: "This is probably not a good item to put into the test chamber.",
        message18: "This is where you put items to be tested in the chamber.",
        message19: "This is where the items come out of the chamber.",
        message20: "The test chamber already has an item. You should remove it first.",
        message21: "There is an item waiting to be retrieved",
        message22: "This is a good place for a life perserver."
    },
    town: {
        message1: "No time for shopping when you have work to do!",
        message2: "Dancing is fun, but you should finish the job at hand first.",
        message3: "There will be plenty of time for coffee later."
    },
    plaza: {
        message10: "You have no time to go wandering in the Forest.",
        message11: "There is no reason to go underground right now."
    },
    piano: {
        message1: "The puffle doesn't seem to like what you're playing. Maybe you should find some music to play.",
        message2: "This would be a great place for some sheet music.",
        message3: "Looks like you have made the puffle very happy."
    },
    pizza: {
        message1: "Your help is not needed in the kitchen right now."
    },
    skiVillage: {
        message1: "No time for tourism now!",
        message2: "You should come back and warm up by the fire another time.",
        message3: "Save going sled racing for later, right now there is a job to do.",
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
        message12: "This door won't open, G must have locked it.",
        message13: "This spring is too small to use for the clock."
    },
    theatre: {
        message1: "You can come back and try on costumes later, right now there is a job to do.",
        message20: "Looks like you have made another friend, but he seems comfortable here in The Stage",
        message21: "A very fine piece of modern art.",
        message22: "This statue seems to be deep in thought.",
        message23: "A very heroic statue.",
        message24: "One snow gear should be enough for now.",
        message25: "Seems you didn't use the right kind of snow.",
        message26: "This puffle doesn't want an empty bucket"
    },
    clock: {
        message1: "This is where a gear should be.",
        message2: "That ice gear looks like it will do just fine.",
        message3: "That gear made of snow seems to be too soft; if there was only a way to make it stronger.",
        message4: "This is where a spring should be.",
        message5: "That spring fits just perfect.",
        message6: "A target should go here.",
        message7: "There, now the clock can be properly powered.",
        message8: "This is the back of the target.",
        message9: "This spring isn't very useful frozen in ice."
    },
    petShop: {
        message1: "You are currently on duty, you can come back later and help round up some puffles."
    }
};
