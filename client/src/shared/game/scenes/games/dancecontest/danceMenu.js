import { mc, localeText } from "./danceHelper.js";
import * as engineApi from "./danceGame.js";

export const MENU_START_MULTIPLAYER_SONG = -300;
export const MENU_START_SONG = -200;
export const MENU_NONE = -100;
export const MENU_WELCOME_INTRO = 100;
export const MENU_WELCOME = 101;
export const MENU_WELCOME_OPTIONS = 102;
export const MENU_SINGLEPLAYER_INTRO = 103;
export const MENU_SINGLEPLAYER_SONG = 104;
export const MENU_SINGLEPLAYER_DIFFICULTY = 105;
export const MENU_SINGLEPLAYER_PREGAME = 106;
export const MENU_SINGLEPLAYER_POSTGAME_INTRO = 107;
export const MENU_SINGLEPLAYER_COINSWON = 108;
export const MENU_SINGLEPLAYER_POSTGAME = 109;
export const MENU_SINGLEPLAYER_POSTGAME_STATS = 110;
export const MENU_SINGLEPLAYER_DIFFICULTY_SECRET = 111;
export const MENU_HOW_TO_PLAY_INTRO_WALK = 200;
export const MENU_HOW_TO_PLAY_INTRO = 201;
export const MENU_HOW_TO_PLAY_TIMING_ANIM = 202;
export const MENU_HOW_TO_PLAY_TIMING = 203;
export const MENU_HOW_TO_PLAY_TIMING_KEYPRESS = 204;
export const MENU_HOW_TO_PLAY_MULTIPLE_ANIM = 205;
export const MENU_HOW_TO_PLAY_MULTIPLE = 206;
export const MENU_HOW_TO_PLAY_MULTIPLE_KEYPRESS = 207;
export const MENU_HOW_TO_PLAY_HOLD_ANIM = 208;
export const MENU_HOW_TO_PLAY_HOLD = 209;
export const MENU_HOW_TO_PLAY_HOLD_KEYPRESS = 210;
export const MENU_HOW_TO_PLAY_HOLD_OUTRO = 211;
export const MENU_HOW_TO_PLAY_MULTIPLIER_ANIM = 212;
export const MENU_HOW_TO_PLAY_MULTIPLIER = 213;
export const MENU_HOW_TO_PLAY_MULTIPLIER_DOWN = 214;
export const MENU_HOW_TO_PLAY_MULTIPLIER_LEFT_ANIM = 215;
export const MENU_HOW_TO_PLAY_MULTIPLIER_LEFT = 216;
export const MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT_ANIM = 217;
export const MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT = 218;
export const MENU_HOW_TO_PLAY_MULTIPLIER_OUTRO = 219;
export const MENU_HOW_TO_PLAY_OUTRO = 220;
export const MENU_HOW_TO_PLAY_OUTRO_WALK = 221;
export const MENU_MULTIPLAYER_CONNECTING = 300;
export const MENU_MULTIPLAYER_PRE_QUEUE = 301;
export const MENU_MULTIPLAYER_JOINING = 302;
export const MENU_MULTIPLAYER_JOIN_GAME = 303;
export const MENU_MULTIPLAYER_SERVERFULL = 304;
export const MENU_MULTIPLAYER_DIFFICULTY = 305;
export const MENU_MULTIPLAYER_POSTGAME_INTRO = 306;
export const MENU_MULTIPLAYER_COINSWON = 307;
export const MENU_MULTIPLAYER_POSTGAME = 308;
export const MENU_MULTIPLAYER_POSTGAME_STATS = 309;
export const MENU_MULTIPLAYER_INTRO = 310;
export const ERROR_CODE_ROOM_FULL = 401;
export const ERROR_CODE_MULTIPLE_CONNECTIONS = 402;

// how-to-play menus that listen to the arrow keys
export const KEY_MENUS = [MENU_HOW_TO_PLAY_TIMING_KEYPRESS, MENU_HOW_TO_PLAY_MULTIPLE_KEYPRESS, MENU_HOW_TO_PLAY_HOLD_KEYPRESS, MENU_HOW_TO_PLAY_MULTIPLIER_DOWN, MENU_HOW_TO_PLAY_MULTIPLIER_LEFT, MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT];

const SPEECH_NORMAL_XPOSITION = 72.5;
const SPEECH_HELPANIM_XPOSITION = 180;
const DIFFICULTY_ITEMS = ["menu_difficulty_item_easy", "menu_difficulty_item_medium", "menu_difficulty_item_hard"];
const POSTGAME_ITEMS = ["menu_postgame_viewstats", "menu_postgame_playagain", "menu_postgame_newsong", "menu_postgame_mainmenu"];
const MULTI_POSTGAME_ITEMS = ["menu_postgame_viewstats", "menu_postgame_joinqueue", "menu_postgame_mainmenu"];

// host: compere frame, talk: animation.movie label, help: howtoplay frame (1 hides it),
// speech/options: locale key, key list or function of the engine (null hides them)
const MENUS = {
    [MENU_START_SONG]: { host: "exit" },
    [MENU_START_MULTIPLAYER_SONG]: { host: "exit" },
    [MENU_WELCOME_INTRO]: { host: "enter", next: MENU_WELCOME, help: 1 },
    [MENU_WELCOME]: { host: "talk", speech: welcomeSpeech },
    [MENU_WELCOME_OPTIONS]: { host: "wait", talk: "talkStart", help: "members_only", speech: "menu_welcome_choice", options: welcomeOptions },
    [MENU_SINGLEPLAYER_INTRO]: { host: "talk", speech: (engine) => `${localeText("menu_singleplayer_intro")}\n${engineApi.getRandomTipText(engine, true)}`, help: 1 },
    [MENU_SINGLEPLAYER_SONG]: { host: "wait", talk: "talkStart", speech: "menu_song_choice", help: "pregame_song" },
    [MENU_SINGLEPLAYER_DIFFICULTY]: { host: "wait", talk: "talkStart", speech: "menu_difficulty_choice", options: [...DIFFICULTY_ITEMS, "menu_song_item_back"], help: "secret_difficulty" },
    [MENU_SINGLEPLAYER_DIFFICULTY_SECRET]: { host: "wait", talk: "talkStart", speech: "menu_difficulty_choice_secret", options: ["menu_difficulty_confirm_secret", "menu_difficulty_change"], help: 1 },
    [MENU_SINGLEPLAYER_PREGAME]: { host: "talk", speech: "menu_singleplayer_pregame", help: 1 },
    [MENU_SINGLEPLAYER_POSTGAME_INTRO]: { host: "enter", next: MENU_SINGLEPLAYER_COINSWON, extra: engineApi.playApplause },
    [MENU_SINGLEPLAYER_COINSWON]: { host: "talk", speech: engineApi.getJudgesOpinion },
    [MENU_SINGLEPLAYER_POSTGAME]: { host: "wait", talk: "talkStart", speech: "menu_singleplayer_postgame", options: POSTGAME_ITEMS, help: 1 },
    [MENU_SINGLEPLAYER_POSTGAME_STATS]: { host: "talk", talk: "talkStart", speech: engineApi.getPostGameStatsSpeechBubble, help: "postgame_stats" },
    [MENU_HOW_TO_PLAY_INTRO_WALK]: { host: "help_on", help: 1 },
    [MENU_HOW_TO_PLAY_INTRO]: { host: "help_talk", help: 1, speech: "menu_howtoplay_intro" },
    [MENU_HOW_TO_PLAY_TIMING_ANIM]: { host: "help_wait", talk: "talkFinish", help: "howtoplay_hitnote" },
    [MENU_HOW_TO_PLAY_TIMING]: { host: "help_wait", talk: "talkStart", speech: "menu_howtoplay_timing" },
    [MENU_HOW_TO_PLAY_MULTIPLE_ANIM]: { host: "help_wait", talk: "talkFinish", help: "howtoplay_twoatonce" },
    [MENU_HOW_TO_PLAY_MULTIPLE]: { host: "help_wait", talk: "talkStart", speech: "menu_howtoplay_multiple", extra: resetKeyTest },
    [MENU_HOW_TO_PLAY_HOLD_ANIM]: { host: "help_wait", talk: "talkFinish", help: "howtoplay_holdnote" },
    [MENU_HOW_TO_PLAY_HOLD]: { host: "help_wait", talk: "talkStart", speech: "menu_howtoplay_hold" },
    [MENU_HOW_TO_PLAY_MULTIPLIER_ANIM]: { host: "help_wait", talk: "talkFinish", help: "howtoplay_combo" },
    [MENU_HOW_TO_PLAY_MULTIPLIER]: { host: "help_wait", talk: "talkStart", speech: "menu_howtoplay_multiplier" },
    [MENU_HOW_TO_PLAY_MULTIPLIER_LEFT_ANIM]: { only: playHelpAnimation },
    [MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT_ANIM]: { only: playHelpAnimation },
    [MENU_HOW_TO_PLAY_MULTIPLIER_OUTRO]: { only: playHelpAnimation },
    [MENU_HOW_TO_PLAY_OUTRO]: { host: "help_talk", talk: "talkStart", help: 1, speech: "menu_howtoplay_outro" },
    [MENU_HOW_TO_PLAY_OUTRO_WALK]: { host: "help_off", help: 1 },
    [MENU_MULTIPLAYER_CONNECTING]: { host: "wait", talk: "talkFinish", help: 1 },
    [MENU_MULTIPLAYER_JOINING]: { host: "wait", talk: "talkFinish", help: 1 },
    [MENU_MULTIPLAYER_SERVERFULL]: { host: "talk", speech: "menu_multiplayer_serverfull", help: 1 },
    [MENU_MULTIPLAYER_DIFFICULTY]: { host: "wait", talk: "talkStart", speech: "menu_difficulty_choice", options: [...DIFFICULTY_ITEMS, "menu_difficulty_item_expert"], help: 1 },
    [MENU_MULTIPLAYER_INTRO]: { host: "wait", talk: "talkStart", speech: "menu_difficulty_choice", options: [...DIFFICULTY_ITEMS, "menu_difficulty_item_expert"], help: 1 },
    [MENU_MULTIPLAYER_POSTGAME_INTRO]: { host: "enter", next: MENU_MULTIPLAYER_COINSWON },
    [MENU_MULTIPLAYER_POSTGAME]: { host: "wait", talk: "talkStart", speech: "menu_singleplayer_postgame", options: MULTI_POSTGAME_ITEMS, help: 1 },
    [MENU_MULTIPLAYER_POSTGAME_STATS]: { host: "talk", speech: engineApi.getPostGameStatsSpeechBubble, help: "postgame_stats" },
    [ERROR_CODE_ROOM_FULL]: { host: "talk", speech: "error_message_room_full" },
    [ERROR_CODE_MULTIPLE_CONNECTIONS]: { host: "talk", speech: "error_message_multiple_connections" }
};

export function createMenu(engine, movie) {
    const menu = { engine: engine, movie: movie, currentMenu: MENU_NONE, talking: false, keyPressTest: [false, false] };
    mc(movie, "options.loading").visible = false;

    return menu;
}

function welcomeSpeech(engine) {
    const keys = { 0: "menu_welcome_intro", 1: "menu_loading_songs_error", 2: "menu_loading_songs" };

    return localeText(keys[engineApi.allSongsLoaded(engine)]);
}

// MEMBER_ONLY_CHECK is on, so the multiplayer item makes room for the members icon
function welcomeOptions() {
    const multiplayer = `         ${localeText("menu_welcome_item_multiplayer")}`;

    return [localeText("menu_welcome_item_singleplayer"), multiplayer, localeText("menu_welcome_item_howtoplay"), localeText("menu_welcome_item_quit")];
}

function resetKeyTest(engine) {
    engine.menu.keyPressTest = [false, false];
}

function playHelpAnimation(engine) {
    mc(engine.menu.movie, "howtoplay.animation").play();
}

function resolveText(value, engine) {
    if(typeof value === "function") {
        return value(engine);
    }

    if(Array.isArray(value)) {
        return value.map((key) => localeText(key));
    }

    return localeText(value);
}

export function loadMenu(menu, id) {
    menu.currentMenu = id === undefined ? menu.currentMenu + 1 : id;
    const def = MENUS[menu.currentMenu];
    if(def == null) {
        return;
    }

    if(def.only != null) {
        def.only(menu.engine);
        return;
    }

    applyMenu(menu, def);
}

function applyMenu(menu, def) {
    const host = mc(menu.movie, "host");
    host.gotoAndStop(def.host);
    if(def.talk != null) {
        mc(host, "animation.movie").gotoAndPlay(def.talk);
    }

    if(def.next != null) {
        host.vars.nextMenu = def.next;
    }

    if(def.help != null) {
        const help = mc(menu.movie, "howtoplay");
        help.visible = def.help !== 1;
        help.gotoAndStop(def.help);
    }

    if(def.speech == null) {
        hideSpeechBubble(menu);
    }

    if(def.speech != null) {
        showSpeechBubble(menu, resolveText(def.speech, menu.engine));
    }

    if(def.options == null) {
        hideMenuOptions(menu);
    }

    if(def.options != null) {
        showMenuOptions(menu, resolveText(def.options, menu.engine));
    }

    def.extra?.(menu.engine);
}

function showSpeechBubble(menu, text) {
    const speech = mc(menu.movie, "speech");
    mc(speech, "message").text = text;
    updateSpeechBubble(speech);
    speech.visible = true;
    const helping = menu.currentMenu >= MENU_HOW_TO_PLAY_INTRO_WALK && menu.currentMenu <= MENU_HOW_TO_PLAY_OUTRO_WALK;
    speech.x = helping ? SPEECH_HELPANIM_XPOSITION : SPEECH_NORMAL_XPOSITION;
}

function hideSpeechBubble(menu) {
    mc(menu.movie, "speech").visible = false;
}

function updateSpeechBubble(speech) {
    const lineHeight = 24;
    const textHeight = mc(speech, "message").textHeight;
    for(let i = 1; i <= 5; i++) {
        if(textHeight < i * lineHeight + lineHeight / 2) {
            mc(speech, "bubble").height = 80 + i * lineHeight;
            return;
        }
    }
}

function showMenuOptions(menu, items) {
    const options = mc(menu.movie, "options");
    mc(options, "background").height = items.length * 27 + (items.length - 1) * 3.5 + 14;
    for(let i = 1; i <= 5; i++) {
        mc(options, `item${i}`).visible = false;
    }

    for(let i = 0; i < items.length; i++) {
        const item = mc(options, `item${i + 1}`);
        mc(item, "label").text = items[i];
        item.visible = true;
    }

    options.visible = true;
    menu.talking = false;
}

function hideMenuOptions(menu) {
    mc(menu.movie, "options").visible = false;
    menu.talking = true;
}

// clicks

function pickDifficulty(engine, id, max) {
    if(id == null || id < 1 || id > max) {
        return false;
    }

    engineApi.setDifficulty(engine, id - 1);

    return true;
}

function welcomeOptionsClick(menu, id) {
    const engine = menu.engine;
    const targets = { 1: MENU_SINGLEPLAYER_INTRO, 3: MENU_HOW_TO_PLAY_INTRO_WALK };
    if(id === 4) {
        engineApi.destroy(engine);
        return;
    }

    if(id === 2) {
        engine.scene.showMultiplayerUnavailable();
        return;
    }

    if(targets[id] != null) {
        loadMenu(menu, targets[id]);
    }
}

function difficultyClick(menu, id) {
    if(id === 4) {
        loadMenu(menu, MENU_WELCOME_OPTIONS);
        return;
    }

    if(id === 5) {
        loadMenu(menu, MENU_SINGLEPLAYER_DIFFICULTY_SECRET);
        return;
    }

    if(pickDifficulty(menu.engine, id, 3)) {
        loadMenu(menu, MENU_SINGLEPLAYER_PREGAME);
    }
}

function secretClick(menu, id) {
    if(id === 1) {
        engineApi.setDifficulty(menu.engine, engineApi.DIFFICULTY_EXPERT);
        loadMenu(menu, MENU_SINGLEPLAYER_PREGAME);
    }

    if(id === 2) {
        loadMenu(menu, MENU_SINGLEPLAYER_DIFFICULTY);
    }
}

function postgameClick(menu, id) {
    const targets = { 1: MENU_SINGLEPLAYER_POSTGAME_STATS, 2: MENU_SINGLEPLAYER_DIFFICULTY, 3: MENU_SINGLEPLAYER_SONG, 4: MENU_WELCOME_OPTIONS };
    if(targets[id] != null) {
        loadMenu(menu, targets[id]);
    }
}

function multipleKeyClick(menu, id) {
    const slot = { 37: 0, 39: 1 }[id];
    if(slot == null) {
        return;
    }

    menu.keyPressTest[slot] = true;
    if(menu.keyPressTest[1 - slot]) {
        loadMenu(menu, MENU_HOW_TO_PLAY_HOLD_ANIM);
    }
}

// [needed key or button, next menu]
const KEY_STEPS = {
    [MENU_HOW_TO_PLAY_TIMING_KEYPRESS]: [40, MENU_HOW_TO_PLAY_MULTIPLE_ANIM],
    [MENU_HOW_TO_PLAY_HOLD_KEYPRESS]: [40, MENU_HOW_TO_PLAY_MULTIPLIER_ANIM],
    [MENU_HOW_TO_PLAY_MULTIPLIER_DOWN]: [40, MENU_HOW_TO_PLAY_MULTIPLIER_LEFT_ANIM],
    [MENU_HOW_TO_PLAY_MULTIPLIER_LEFT]: [37, MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT_ANIM],
    [MENU_HOW_TO_PLAY_MULTIPLIER_RIGHT]: [39, MENU_HOW_TO_PLAY_MULTIPLIER_OUTRO],
    [MENU_SINGLEPLAYER_POSTGAME_STATS]: [1, MENU_SINGLEPLAYER_POSTGAME],
    [MENU_MULTIPLAYER_POSTGAME_STATS]: [1, MENU_MULTIPLAYER_POSTGAME]
};

// menus where any click moves on
const ANY_CLICK = {
    [MENU_WELCOME_INTRO]: MENU_WELCOME,
    [MENU_SINGLEPLAYER_INTRO]: MENU_SINGLEPLAYER_SONG,
    [MENU_SINGLEPLAYER_PREGAME]: MENU_START_SONG,
    [MENU_MULTIPLAYER_COINSWON]: MENU_MULTIPLAYER_POSTGAME,
    [ERROR_CODE_ROOM_FULL]: MENU_WELCOME_OPTIONS,
    [ERROR_CODE_MULTIPLE_CONNECTIONS]: MENU_WELCOME_OPTIONS
};

const CLICKS = {
    [MENU_WELCOME]: (menu) => {
        const state = engineApi.allSongsLoaded(menu.engine);
        if(state === 0) {
            loadMenu(menu, MENU_WELCOME_OPTIONS);
        }

        if(state === 1) {
            engineApi.destroy(menu.engine);
        }
    },
    [MENU_WELCOME_OPTIONS]: welcomeOptionsClick,
    [MENU_SINGLEPLAYER_SONG]: (menu, id) => {
        // every song is open, the player counts as a member
        if(id === 1) {
            loadMenu(menu, MENU_SINGLEPLAYER_DIFFICULTY);
        }
    },
    [MENU_SINGLEPLAYER_DIFFICULTY]: difficultyClick,
    [MENU_SINGLEPLAYER_DIFFICULTY_SECRET]: secretClick,
    [MENU_SINGLEPLAYER_COINSWON]: (menu) => {
        loadMenu(menu, MENU_SINGLEPLAYER_POSTGAME);
        engineApi.hideDancer(menu.engine);
    },
    [MENU_SINGLEPLAYER_POSTGAME]: postgameClick,
    [MENU_HOW_TO_PLAY_INTRO]: (menu) => loadMenu(menu, menu.currentMenu + 1),
    [MENU_HOW_TO_PLAY_OUTRO]: (menu) => loadMenu(menu, menu.currentMenu + 1),
    [MENU_HOW_TO_PLAY_MULTIPLE_KEYPRESS]: multipleKeyClick,
    [MENU_MULTIPLAYER_INTRO]: (menu, id) => {
        if(pickDifficulty(menu.engine, id, 4)) {
            engineApi.joinMultiplayerServer(menu.engine);
            loadMenu(menu, MENU_MULTIPLAYER_CONNECTING);
        }
    },
    [MENU_MULTIPLAYER_SERVERFULL]: (menu) => {
        engineApi.leaveMultiplayerServer(menu.engine);
        loadMenu(menu, MENU_WELCOME_OPTIONS);
    }
};

export function handleClick(menu, id) {
    const current = menu.currentMenu;
    if(ANY_CLICK[current] != null) {
        loadMenu(menu, ANY_CLICK[current]);
        return;
    }

    const step = KEY_STEPS[current];
    if(step != null && step[0] === id) {
        loadMenu(menu, step[1]);
        return;
    }

    CLICKS[current]?.(menu, id);
}
