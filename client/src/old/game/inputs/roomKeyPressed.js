import { getSceneManager } from "../../main.js";
import { isEmoteChord } from "../../../shared/game/inputs/emoteChord.js";
import { isTypingInText } from "../../../shared/game/inputs/textFocus.js";
import { hideCrosshair, sendEmote, sendJoke, sendSafeMessage, showCrosshair } from "../scenes/interfaces/interfaceHelper.js";
import { CONTENT_SCENES } from "../scenes/loading/loadingpopup/loadingPopupHelper.js";
import { SCENE_INTERFACE_ARCHIVE_PAPER, SCENE_INTERFACE_BOOK, SCENE_INTERFACE_LIBRARY, SCENE_INTERFACE_MAIL, SCENE_INTERFACE_MAP, SCENE_INTERFACE_NEWS_ARCHIVE, SCENE_INTERFACE_POSTCARDS, SCENE_INTERFACE_STAMP_BOOK } from "../scenes/sceneNames.js";

const BLOCKING_SCENES = [
    ...CONTENT_SCENES,
    SCENE_INTERFACE_ARCHIVE_PAPER,
    SCENE_INTERFACE_BOOK,
    SCENE_INTERFACE_LIBRARY,
    SCENE_INTERFACE_MAIL,
    SCENE_INTERFACE_MAP,
    SCENE_INTERFACE_NEWS_ARCHIVE,
    SCENE_INTERFACE_POSTCARDS,
    SCENE_INTERFACE_STAMP_BOOK
];

const ACTION_KEYS = {
    "KeyW": "wave",
    "KeyD": "dance"
};

const SIT_KEYS = {
    "ArrowDown": "down",
    "ArrowLeft": "left",
    "ArrowUp": "up",
    "ArrowRight": "right"
};

const QUICK_EMOTE_KEYS = {
    "Digit1": 15,
    "Slash": 14
};

const MESSAGE_KEYS = {
    "KeyH": 1,
    "KeyB": 2,
    "KeyY": 20,
    "KeyN": 21,
    "KeyO": 22
};

const EMOTE_KEYS = {
    "Digit1": 1,
    "Digit2": 2,
    "Digit3": 3,
    "Digit4": 4,
    "Digit5": 5,
    "Digit6": 6,
    "Digit7": 7,
    "Digit8": 8,
    "Digit9": 9,
    "Digit0": 10,
    "KeyU": 11,
    "KeyB": 12,
    "KeyC": 13,
    "KeyF": 16,
    "KeyL": 17,
    "KeyG": 18,
    "KeyT": 19,
    "KeyM": 20,
    "KeyP": 21,
    "KeyD": 22,
    "KeyN": 23,
    "KeyZ": 24,
    "KeyI": 25,
    "KeyQ": 26,
    "KeyW": 27,
    "KeyK": 28,
    "KeyO": 29,
    "KeyH": 30
};

export class RoomKeyPressed {
    constructor(scene, penguin) {
        this.scene = scene;
        this.penguin = penguin;
        this.waitingForEmote = false;

        const onKeyDown = (event) => {
            if(event.repeat || !this.canUseShortcuts()) {
                return;
            }

            this.onKeyDown(event);
        };

        window.addEventListener("keydown", onKeyDown);
        scene.events.once("shutdown", () => {
            window.removeEventListener("keydown", onKeyDown);
        });
    }

    onKeyDown(event) {
        const code = event.code;
        if(code == "KeyE") {
            this.startEmote(event);
            return;
        }

        if(this.waitingForEmote) {
            this.waitingForEmote = false;
            sendEmote(EMOTE_KEYS[code]);
            return;
        }

        if(code == "KeyS") {
            const pointer = this.scene.input.activePointer;
            this.penguin.sitDown(this.penguin.getPoseToPointer(pointer));
            return;
        }

        if(code == "KeyT") {
            showCrosshair();
            this.crosshairKeyTime = event.timeStamp;
            return;
        }

        if(ACTION_KEYS[code] != null) {
            this.penguin.playAction(ACTION_KEYS[code]);
            return;
        }

        if(SIT_KEYS[code] != null) {
            this.penguin.sitDown(SIT_KEYS[code]);
            return;
        }

        if(code == "KeyJ") {
            sendJoke();
            return;
        }

        if(MESSAGE_KEYS[code] != null) {
            sendSafeMessage(MESSAGE_KEYS[code]);
            return;
        }

        sendEmote(QUICK_EMOTE_KEYS[code]);
    }

    startEmote(event) {
        if(isEmoteChord(this.crosshairKeyTime, event)) {
            hideCrosshair();
            sendEmote(EMOTE_KEYS.KeyT);
            return;
        }

        this.waitingForEmote = true;
    }

    canUseShortcuts() {
        if(this.scene.editing || !this.scene.input.enabled || BLOCKING_SCENES.some((key) => getSceneManager().isActive(key))) {
            return false;
        }

        return !isTypingInText();
    }
}
