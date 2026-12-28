import { DOWN, LEFT, RIGHT } from "../keys.js";
import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { destroy, getRandomTipText, hideDancer, playApplause, setDifficulty, getJudgesOpinion, getPostGameStatsSpeechBubble } from "./danceGame.js";
import { getDifficultyOption, getWaitingText, getWinnerText, joinFloor, leaveFloor } from "./danceFloor.js";
import { DIFFICULTY_EASY, DIFFICULTY_EXPERT, DIFFICULTY_HARD, DIFFICULTY_MEDIUM, FIRST_MEMBER_SONG } from "./danceHelper.js";
import { setMultiplayerScoreVisibility } from "./danceNotes.js";
import { checkMember } from "../../../membership/membership.js";

const goTo = (menuName) => (menu) => loadMenu(menu, menuName);

const playOn = (difficulty) => (menu) => {
    setDifficulty(menu.engine, difficulty);
    loadMenu(menu, "getReady");
};

function pickMultiplayer(menu) {
    if(!checkMember(menu.engine.scene, "game_dance")) {
        return;
    }

    loadMenu(menu, "pickFloor");
}

const joinOn = (difficulty) => (menu) => {
    setDifficulty(menu.engine, difficulty);
    joinFloor(menu.engine);
};

const changeTo = (difficulty) => (menu) => {
    setDifficulty(menu.engine, difficulty);
    loadMenu(menu, "waiting");
};

function createDifficultyOptions(onPick) {
    return [
        { text: "menu_difficulty_item_easy", onClick: onPick(DIFFICULTY_EASY) },
        { text: "menu_difficulty_item_medium", onClick: onPick(DIFFICULTY_MEDIUM) },
        { text: "menu_difficulty_item_hard", onClick: onPick(DIFFICULTY_HARD) },
        { text: "menu_difficulty_item_expert", onClick: onPick(DIFFICULTY_EXPERT) }
    ];
}

function leaveToMainMenu(menu) {
    leaveFloor(menu.engine);
    loadMenu(menu, "mainMenu");
}

function pickSong(menu) {
    if(menu.engine.currentSong >= FIRST_MEMBER_SONG && !checkMember(menu.engine.scene, "game_dance_songs")) {
        return;
    }

    loadMenu(menu, "pickDifficulty");
}

const START_MENUS = {
    enter: {
        host: "enter",
        help: "hidden",
        next: "welcome",
        onClick: loadNextMenu
    },
    welcome: {
        host: "talk",
        speech: "menu_welcome_intro",
        onClick: goTo("mainMenu")
    },
    mainMenu: {
        host: "wait",
        talk: "talkStart",
        help: "members_only",
        speech: "menu_welcome_choice",
        options: [
            { text: "menu_welcome_item_singleplayer", onClick: goTo("rules") },
            { text: (engine) => `         ${getText(engine, "menu_welcome_item_multiplayer")}`, onClick: pickMultiplayer },
            { text: "menu_welcome_item_howtoplay", onClick: goTo("lessonWalkIn") },
            { text: "menu_welcome_item_quit", onClick: (menu) => destroy(menu.engine) }
        ]
    }
};

const GAME_MENUS = {
    rules: {
        host: "talk",
        help: "hidden",
        speech: (engine) => `${getText(engine, "menu_singleplayer_intro")}\n${getRandomTipText(engine)}`,
        onClick: goTo("pickSong")
    },
    pickSong: {
        host: "wait",
        talk: "talkStart",
        help: "pregame_song",
        speech: "menu_song_choice",
        onContinue: pickSong
    },
    pickDifficulty: {
        host: "wait",
        talk: "talkStart",
        help: "secret_difficulty",
        speech: "menu_difficulty_choice",
        options: [
            ...createDifficultyOptions(playOn).slice(0, 3),
            { text: "menu_song_item_back", onClick: goTo("mainMenu") }
        ],
        onSecret: goTo("secretDifficulty")
    },
    secretDifficulty: {
        host: "wait",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_difficulty_choice_secret",
        options: [
            { text: "menu_difficulty_confirm_secret", onClick: playOn(DIFFICULTY_EXPERT) },
            { text: "menu_difficulty_change", onClick: goTo("pickDifficulty") }
        ]
    },
    getReady: {
        host: "talk",
        help: "hidden",
        speech: "menu_singleplayer_pregame",
        onClick: goTo("startSong")
    },
    startSong: {
        host: "exit"
    }
};

const RESULT_MENUS = {
    songFinished: {
        host: "enter",
        next: "coinsWon",
        onOpen: playApplause
    },
    coinsWon: {
        host: "talk",
        speech: getJudgesOpinion,
        onClick: (menu) => {
            loadMenu(menu, "playAgain");
            hideDancer(menu.engine);
        }
    },
    playAgain: {
        host: "wait",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_singleplayer_postgame",
        options: [
            { text: "menu_postgame_viewstats", onClick: goTo("stats") },
            { text: "menu_postgame_playagain", onClick: goTo("pickDifficulty") },
            { text: "menu_postgame_newsong", onClick: goTo("pickSong") },
            { text: "menu_postgame_mainmenu", onClick: goTo("mainMenu") }
        ]
    },
    stats: {
        host: "talk",
        talk: "talkStart",
        help: "postgame_stats",
        speech: getPostGameStatsSpeechBubble,
        onContinue: goTo("playAgain")
    }
};

const MULTIPLAYER_MENUS = {
    pickFloor: {
        host: "wait",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_difficulty_choice",
        options: createDifficultyOptions(joinOn)
    },
    connecting: {
        host: "wait",
        talk: "talkFinish",
        help: "hidden"
    },
    waiting: {
        host: "talk",
        help: "hidden",
        speech: getWaitingText,
        options: [
            { text: getDifficultyOption, onClick: goTo("changeDifficulty") },
            { text: "menu_multiplayer_response_mainmenu", onClick: leaveToMainMenu }
        ]
    },
    changeDifficulty: {
        host: "wait",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_difficulty_choice",
        options: createDifficultyOptions(changeTo)
    },
    floorFull: {
        host: "talk",
        help: "hidden",
        speech: "menu_multiplayer_serverfull",
        onClick: goTo("mainMenu")
    },
    roundFinished: {
        host: "enter",
        next: "winner"
    },
    winner: {
        host: "talk",
        speech: getWinnerText,
        onOpen: (engine) => {
            setMultiplayerScoreVisibility(engine.animation, false);
            hideDancer(engine);
        },
        onClick: goTo("danceAgain")
    },
    danceAgain: {
        host: "wait",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_singleplayer_postgame",
        options: [
            { text: "menu_postgame_viewstats", onClick: goTo("roundStats") },
            { text: "menu_postgame_joinqueue", onClick: (menu) => joinFloor(menu.engine) },
            { text: "menu_postgame_mainmenu", onClick: leaveToMainMenu }
        ],
        onOpen: (engine) => setMultiplayerScoreVisibility(engine.animation, false)
    },
    roundStats: {
        host: "talk",
        help: "postgame_stats",
        speech: getPostGameStatsSpeechBubble,
        onOpen: (engine) => setMultiplayerScoreVisibility(engine.animation, true),
        onContinue: goTo("danceAgain")
    }
};

const LESSON_MENUS = {
    lessonWalkIn: {
        host: "help_on",
        help: "hidden",
        next: "lessonIntro"
    },
    lessonIntro: {
        host: "help_talk",
        help: "hidden",
        speech: "menu_howtoplay_intro",
        next: "showTiming",
        onClick: loadNextMenu
    },

    showTiming: {
        host: "help_wait",
        talk: "talkFinish",
        help: "howtoplay_hitnote",
        next: "explainTiming"
    },
    explainTiming: {
        host: "help_wait",
        talk: "talkStart",
        speech: "menu_howtoplay_timing",
        next: "tryTiming"
    },
    tryTiming: {
        keys: [DOWN],
        next: "showTwoNotes"
    },

    showTwoNotes: {
        host: "help_wait",
        talk: "talkFinish",
        help: "howtoplay_twoatonce",
        next: "explainTwoNotes"
    },
    explainTwoNotes: {
        host: "help_wait",
        talk: "talkStart",
        speech: "menu_howtoplay_multiple",
        next: "tryTwoNotes"
    },
    tryTwoNotes: {
        keys: [LEFT, RIGHT],
        next: "showHolding"
    },

    showHolding: {
        host: "help_wait",
        talk: "talkFinish",
        help: "howtoplay_holdnote",
        next: "explainHolding"
    },
    explainHolding: {
        host: "help_wait",
        talk: "talkStart",
        speech: "menu_howtoplay_hold",
        next: "tryHolding"
    },
    tryHolding: {
        keys: [DOWN],
        next: "showCombo"
    },

    showCombo: {
        host: "help_wait",
        talk: "talkFinish",
        help: "howtoplay_combo",
        next: "explainCombo"
    },
    explainCombo: {
        host: "help_wait",
        talk: "talkStart",
        speech: "menu_howtoplay_multiplier",
        next: "comboDown"
    },
    comboDown: {
        keys: [DOWN],
        next: "showComboLeft"
    },
    showComboLeft: {
        onOpen: playHelpAnimation,
        next: "comboLeft"
    },
    comboLeft: {
        keys: [LEFT],
        next: "showComboRight"
    },
    showComboRight: {
        onOpen: playHelpAnimation,
        next: "comboRight"
    },
    comboRight: {
        keys: [RIGHT],
        next: "finishCombo"
    },
    finishCombo: {
        onOpen: playHelpAnimation,
        next: "lessonOutro"
    },

    lessonOutro: {
        host: "help_talk",
        talk: "talkStart",
        help: "hidden",
        speech: "menu_howtoplay_outro",
        next: "lessonWalkOut",
        onClick: loadNextMenu
    },
    lessonWalkOut: {
        host: "help_off",
        help: "hidden",
        next: "mainMenu"
    }
};

const MENUS = { ...START_MENUS, ...GAME_MENUS, ...RESULT_MENUS, ...MULTIPLAYER_MENUS, ...LESSON_MENUS };

export function createMenu(engine, movie) {
    getClip(movie, "options.loading").visible = false;

    return { engine: engine, movie: movie, currentMenu: null, keysPressed: new Set() };
}

function playHelpAnimation(engine) {
    getClip(engine.menu.movie, "howtoplay.animation").play();
}

export function loadNextMenu(menu) {
    loadMenu(menu, MENUS[menu.currentMenu].next);
}

export function loadMenu(menu, menuName) {
    const definition = MENUS[menuName];
    menu.currentMenu = menuName;
    menu.keysPressed.clear();
    if(definition.host != null) {
        showMenu(menu, definition);
    }

    definition.onOpen?.(menu.engine);
}

function showMenu(menu, definition) {
    const host = getClip(menu.movie, "host");
    host.gotoAndStop(definition.host);
    if(definition.talk != null) {
        getClip(host, "animation.movie").gotoAndPlay(definition.talk);
    }

    if(definition.help != null) {
        showHelp(menu, definition.help);
    }

    showSpeechBubble(menu, definition);
    showMenuOptions(menu, definition.options);
}

function showHelp(menu, frame) {
    const help = getClip(menu.movie, "howtoplay");
    help.visible = frame !== "hidden";
    help.gotoAndStop(help.visible ? frame : 1);
}

function readText(engine, text) {
    return typeof text === "function" ? text(engine) : getText(engine, text);
}

function showSpeechBubble(menu, { speech, host }) {
    const bubble = getClip(menu.movie, "speech");
    bubble.visible = speech != null;
    if(speech == null) {
        return;
    }

    getClip(bubble, "message").text = readText(menu.engine, speech);
    resizeSpeechBubble(bubble);
    bubble.x = host.startsWith("help") ? 180 : 72.5;
}

export function updateSpeechBubble(menu) {
    const definition = MENUS[menu.currentMenu];
    const message = getClip(menu.movie, "speech.message");
    if(typeof definition.speech === "function" && message.text !== definition.speech(menu.engine)) {
        showSpeechBubble(menu, definition);
    }
}

function resizeSpeechBubble(bubble) {
    const lines = Math.max(1, Math.floor(getClip(bubble, "message").textHeight / 24 + 0.5));
    if(lines <= 5) {
        getClip(bubble, "bubble").height = 80 + lines * 24;
    }
}

function showMenuOptions(menu, options) {
    const list = getClip(menu.movie, "options");
    list.visible = options != null;
    if(options == null) {
        return;
    }

    getClip(list, "background").height = options.length * 30.5 + 10.5;
    for(let number = 1; number <= 5; number++) {
        const item = getClip(list, `item${number}`);
        const option = options[number - 1];
        item.visible = option != null;
        if(option != null) {
            getClip(item, "label").text = readText(menu.engine, option.text);
        }
    }
}

export function clickMenu(menu, button) {
    const definition = MENUS[menu.currentMenu];
    const buttons = {
        continue: definition.onContinue,
        secret: definition.onSecret
    };
    const onClick = definition.onClick ?? buttons[button];
    onClick?.(menu);
}

export function clickOption(menu, number) {
    const definition = MENUS[menu.currentMenu];
    const onClick = definition.onClick ?? definition.options?.[number - 1]?.onClick;
    onClick?.(menu);
}

export function pressMenuKey(menu, key) {
    const { keys } = MENUS[menu.currentMenu];
    if(keys == null || !keys.includes(key)) {
        return;
    }

    menu.keysPressed.add(key);
    if(menu.keysPressed.size === keys.length) {
        loadNextMenu(menu);
    }
}
