export const PLAY = "play";
export const CLOSE = "close";
export const FIGHT_SENSEI = "fightSensei";

export const MODES = [
    { text: "menu_title_competition", icon: "beltIcon", hover: "competition", goTo: PLAY },
    { text: "menu_title_sensei", icon: "senseiIcon", hover: "sensei", goTo: FIGHT_SENSEI },
    { text: "menu_title_instructions", icon: "instructionsIcon", hover: "instructions", goTo: "pickCard" }
];

export const MENUS = {
    chooseMode: {
        pose: "wait",
        speech: null,
        anim: null,
        options: MODES
    },
    competition: {
        pose: "talk",
        speech: "menu_description_competition",
        anim: null,
        options: MODES
    },
    sensei: {
        pose: "talk",
        speech: "menu_description_sensei",
        anim: null,
        options: MODES
    },
    instructions: {
        pose: "talk",
        speech: "menu_description_instructions",
        anim: null,
        options: MODES
    },
    welcome: {
        pose: "talk",
        speech: "help_firsttime_welcome",
        anim: null,
        options: null,
        next: "toBegin"
    },
    toBegin: {
        pose: "point",
        speech: "help_firsttime_tobegin",
        anim: "theseCards",
        options: null,
        next: "getDeck"
    },
    getDeck: {
        pose: "wait",
        anim: "theseCardsFade",
        giveDeck: true,
        options: [
            { text: "help_response_whatdoido", goTo: "improve" }
        ]
    },
    improve: {
        pose: "point",
        speech: "help_firsttime_improve",
        anim: "compete",
        options: null,
        next: "areYouReady"
    },
    areYouReady: {
        pose: "talk",
        speech: "help_firsttime_areyouready",
        anim: null,
        next: "readyAnswer"
    },
    readyAnswer: {
        pose: "wait",
        options: [
            { text: "help_response_yes", goTo: "pickCard" },
            { text: ["help_response_no", "help_response_play"], goTo: PLAY }
        ]
    },
    pickCard: {
        pose: "point",
        speech: "help_firsttime_pickacard",
        anim: "pickCard",
        options: null,
        next: "water"
    },
    water: {
        pose: "talk",
        speech: "help_firsttime_water",
        anim: "water",
        next: "snow"
    },
    snow: {
        pose: "talk",
        speech: "help_firsttime_snow",
        anim: "snow",
        next: "fire"
    },
    fire: {
        pose: "talk",
        speech: "help_firsttime_fire",
        anim: "fire",
        next: "tie"
    },
    tie: {
        pose: "talk",
        speech: "help_firsttime_tie",
        anim: "tie",
        next: "askHowToWin"
    },
    askHowToWin: {
        pose: "wait",
        speech: null,
        anim: null,
        options: [
            { text: "help_response_howtowin", goTo: "howToWin" },
            { text: ["help_response_cantwait", "help_response_play"], goTo: PLAY }
        ]
    },
    howToWin: {
        pose: "talk",
        speech: "help_firsttime_howtowin",
        options: null,
        next: "winSame"
    },
    winSame: {
        pose: "point",
        speech: "help_firsttime_winsame",
        anim: "winSame",
        next: "winDifferent"
    },
    winDifferent: {
        pose: "talk",
        speech: "help_firsttime_windifferent",
        anim: "winDifferent",
        next: "inGameHelp"
    },
    inGameHelp: {
        pose: "point",
        speech: "help_firsttime_ingamehelp",
        anim: "inGameHelp",
        next: "askBecomeNinja"
    },
    askBecomeNinja: {
        pose: "wait",
        speech: null,
        anim: null,
        options: [
            { text: "help_response_becomeninja", goTo: "joking" },
            { text: ["help_response_cantwait", "help_response_play"], goTo: PLAY }
        ]
    },
    joking: {
        pose: "laugh",
        speech: "help_firsttime_joking",
        options: null,
        next: "gainExperience"
    },
    gainExperience: {
        pose: "talk",
        speech: "help_firsttime_gainexp",
        next: "belts"
    },
    belts: {
        pose: "point",
        speech: "help_firsttime_belts",
        anim: "belts",
        next: "fightMe"
    },
    fightMe: {
        pose: "talk",
        speech: "help_firsttime_fightme",
        anim: "blackBelt",
        next: "ninja"
    },
    ninja: {
        pose: "talk",
        speech: "help_firsttime_ninja",
        anim: "ninja",
        next: "countMeIn"
    },
    countMeIn: {
        pose: "wait",
        speech: null,
        anim: null,
        options: [
            { text: "help_response_countmein", goTo: PLAY },
            { text: "help_response_tellmeagain", goTo: "toBegin" },
            { text: "help_response_havetogo", goTo: CLOSE }
        ]
    }
};
