export const DIALOG = {
    aunt: [
        {
            frame: "panicking", endFrame: "default1",
            speak: "Thank goodness someone is here to help me. I think some of my puffles are in trouble! They're missing!",
            response: [
                { question: "When did this happen?", answer: 2, gameVar: "auntConvo1" }
            ]
        },
        {
            frame: "panicking", endFrame: "default1",
            speak: "It happened an hour ago. I was doing some reporting for the Club Penguin Times, so I brought my camera with me to take pictures.",
            response: [
                { question: "What happened next?", answer: 3 }
            ]
        },
        {
            frame: "panicking", endFrame: "default1",
            speak: "Two of my puffles must have hidden in my camera bag, because when I got home, I saw that they were missing, and my camera was gone too!",
            response: [
                { question: "Could you describe your puffles for me?", answer: 4 }
            ]
        },
        {
            frame: "thinking", endFrame: "default1",
            speak: "The green one loves to explore and be goofy, and the purple one likes to take pictures.",
            response: [
                { question: "Don't worry Aunt Arctic I'll find them.", answer: 5 }
            ]
        },
        {
            frame: "pleading", endFrame: "start1",
            speak: "Oh, please find my puffles! I need to know that they are safe!"
        },
        {
            frame: "holdingPictures", endFrame: "start2",
            speak: "Oh. Thank you! I've been so worried about my puffles, but these photos tell me that you must be on the right track. Now I know you can find my puffles!"
        },
        {
            frame: "hugging", endFrame: "hugging",
            speak: "You've found my puffles! I'm so glad they're safe!",
            response: [
                { question: "Happy to help, Aunt Arctic. I found them at the top of the tallest mountain!", answer: 8 }
            ]
        },
        {
            frame: "confused", endFrame: "confused",
            speak: "The tallest mountain? Why were they up there?",
            response: [
                { question: "The purple puffle was taking a picture, maybe to help with the Newspaper.", answer: 9 }
            ]
        },
        {
            frame: "laughing", endFrame: "laughing",
            speak: "Oh, that makes sense. Ever since I got it, it has loved to take pictures with my camera.",
            response: [
                { question: "I'd love to stay and talk some more, but I have to go back to Headquarters now.", answer: 10 }
            ]
        },
        {
            frame: "hugging", endFrame: "hugging",
            speak: "Thank you for doing such a good job, not only in bringing my puffles back to me, but helping others around you...|If I need any more help in the future, you'll be the one I call!",
            response: [
                { question: "See you again sometime. Good-bye!", answer: 11 }
            ]
        },
        {
            frame: "hugging", endFrame: "end",
            speak: "Good-bye!"
        }
    ],
    penguins: [
        {
            frame: "talking", endFrame: "talking",
            speak: "Help, Help!",
            response: [
                { question: "How did this happen?", answer: 2 }
            ]
        },
        {
            frame: "talking", endFrame: "talking",
            speak: "Too many of us waddled to the edge of the iceberg at the same time...|...and the part we were standing on broke off! We started to float away!",
            response: [
                {
                    question: "Don't worry, I'll find some way to help you!",
                    answer: "Thanks!",
                    frame: "start", endFrame: "start"
                }
            ]
        },
        {
            frame: "thanking", endFrame: "start",
            speak: "Thanks for saving us!"
        },
        {
            frame: "hungry", endFrame: "start",
            speak: "Anyone wanna go to the pizza shop?"
        },
        {
            frame: "chatting", endFrame: "start",
            speak: "Nice weather today, huh?"
        },
        {
            frame: "impressed", endFrame: "start",
            speak: "Wow, you've met Aunt Arctic? Cool!"
        },
        {
            frame: "enjoyingView", endFrame: "start",
            speak: "What a great view!"
        }
    ],
    lone: [
        {
            frame: "talking", endFrame: "start",
            speak: "I saw two puffles. One had a propellor cap on, and the other was carrying a camera. They flew away, but I don't know where...|If I was higher up, maybe I could have seen where they went."
        }
    ],
    tboy: [
        {
            frame: "warning", endFrame: "start1",
            speak: "I just saw some penguins in trouble on the iceberg! They look stranded!"
        },
        {
            frame: "crying", endFrame: "start3",
            speak: "I was using my homemade telescope to look around club penguin, and it fell apart!...|Oh, please help me fix my telescope. If you do, I'll let you look through it! Please, will you help?"
        },
        {
            frame: "crying", endFrame: "start3",
            speak: "Oh, please help me fix my telescope. If you do, I'll let you look through it! Please, will you help?"
        },
        {
            frame: "thanking", endFrame: "start4",
            speak: "Thank you so much! Just click on the telescope, and I'll let you look through it!"
        }
    ],
    g: [
        {
            frame: "talking", endFrame: "default1",
            speak: "Hello! It's a beautiful day on the ski hill! Can I get you something?",
            response: [
                {
                    question: "No, thank you.",
                    answer: "All right then... Please come again!",
                    frame: "talking", endFrame: "start1"
                },
                { question: "Yes, please!", answer: 2 }
            ]
        },
        {
            frame: "talking", endFrame: "default1",
            speak: "Check out the catalog for everything you need to get around Club Penguin with style!",
            response: [
                {
                    question: "OK, thanks for your help.",
                    answer: "You're welcome!",
                    frame: "start1", endFrame: "start1"
                },
                { question: "Do you have any SPECIAL items?", answer: 3 }
            ]
        },
        {
            frame: "whispering", endFrame: "question",
            speak: "Well, there are some other special items... You can take a look at them, if you can answer this question...|How many pairs of socks do I own?"
        },
        {
            frame: "whispering", endFrame: "start1",
            speak: "I'm sorry, that's incorrect. I can't show you special items unless you know the answer."
        },
        {
            frame: "introducing", endFrame: "introducing",
            speak: "Oh! So you are a secret agent? Pleased to meet you! My name is 'G', and I invent all of the spy gadgets.",
            response: [
                {
                    question: "May I see some spy gadgets?",
                    answer: "Sure, just follow me.",
                    frame: "introducing", endFrame: "walktocabinet"
                }
            ]
        },
        {
            frame: "showingGadgets", endFrame: "start2",
            speak: "Here is some spy equipment I've invented that might come in handy. Take what you need."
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
        message10: "You can visit the HQ later. Right now you should help Aunt Arctic!"
    },
    inventory: {
        message1: "An empty slot.",
        message2: "It would be best to put this back in the Spy Phone.",
        message3: "These items don't work together."
    },
    auntarctic: {
        message1: "It would be rude to leave without talking to Aunt Arctic first.",
        message2: "The camera bag is empty!",
        message3: "You have no need to comb the puffle's hair."
    },
    iceberg: {
        message1: "I wouldn't use that, you might hit the penguins with the hook. Perhaps you should try something else.",
        message2: "Hey, you can't cut the flag!",
        message3: "A flag flapping in the wind."
    },
    icerink: {
        message1: "You've found some photographs of a green puffle. Drop them into your inventory if you wish to carry them."
    },
    mountain: {
        message1: "Yep, the telescope is definitely broken.",
        message2: "So, are you gonna fix this telescope?",
        message3: "Maybe some kind of gadget could help you fix this.",
        message4: "You have way too much time on your hands."
    },
    petshop: {
        message1: "This puffle is trying to sleep. It definitely doesn't need its hair combed.",
        message2: "These puffles do not need their hair combed."
    },
    sportShop: {
        message1: "This is a grappling hook. Mountain climbers use these often. Drop it into your inventory if you wish to carry it.",
        message2: "This is a life preserver shooter. It can launch life preservers over long distances. Drop it into your inventory if you wish to carry it.",
        message3: "Sorry, no big secret here. It's just a fancy hat.",
        message4: "That's a big cupboard. You wonder what could be kept in there."
    },
    tallMountain: {
        message1: "This mountain is too tall to climb without special equipment.",
        message2: "Great idea! But where would be best to throw the grappling hook?",
        message3: "Sorry... this isn't one of Aunt Arctic's puffles. Keep looking!",
        message4: "Hmmm... nothing much to do up here."
    }
};
