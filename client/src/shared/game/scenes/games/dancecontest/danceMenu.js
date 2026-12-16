import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { MENUS } from "./danceMenus.js";

const SPEECH_X = 72.5;
const LESSON_SPEECH_X = 180;
const LINE_HEIGHT = 24;
const BUBBLE_BORDER = 80;
const MAX_SPEECH_LINES = 5;
const MAX_OPTIONS = 5;
const OPTION_HEIGHT = 27;
const OPTION_GAP = 3.5;
const OPTIONS_BORDER = 14;

export function createMenu(engine, movie) {
    getClip(movie, "options.loading").visible = false;

    return { engine: engine, movie: movie, currentMenu: null, keysPressed: new Set() };
}

export function playHelpAnimation(engine) {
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
    bubble.x = host.startsWith("help") ? LESSON_SPEECH_X : SPEECH_X;
}

function resizeSpeechBubble(bubble) {
    const lines = Math.max(1, Math.floor(getClip(bubble, "message").textHeight / LINE_HEIGHT + 0.5));
    if(lines <= MAX_SPEECH_LINES) {
        getClip(bubble, "bubble").height = BUBBLE_BORDER + lines * LINE_HEIGHT;
    }
}

function showMenuOptions(menu, options) {
    const list = getClip(menu.movie, "options");
    list.visible = options != null;
    if(options == null) {
        return;
    }

    getClip(list, "background").height = options.length * (OPTION_HEIGHT + OPTION_GAP) - OPTION_GAP + OPTIONS_BORDER;
    for(let number = 1; number <= MAX_OPTIONS; number++) {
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
