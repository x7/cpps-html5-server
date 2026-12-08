import { getSceneManager } from "../../main.js";
import { sendEmote, showCrosshair } from "../scenes/interfaces/interfaceHelper.js";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_CLOTHING, SCENE_CATALOG_COSTUME, SCENE_CATALOG_COVE, SCENE_CATALOG_DANCE, SCENE_CATALOG_DOCK, SCENE_CATALOG_LIGHT, SCENE_CATALOG_LODGE, SCENE_CATALOG_MTN, SCENE_CATALOG_NINJA, SCENE_CATALOG_PETS, SCENE_CATALOG_PIRATE, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_SETTINGS } from "../scenes/sceneNames.js";

const CONTENT_SCENES = [SCENE_CATALOG_ADOPT, SCENE_CATALOG_CLOTHING, SCENE_CATALOG_COSTUME, SCENE_CATALOG_COVE, SCENE_CATALOG_DANCE, SCENE_CATALOG_DOCK, SCENE_CATALOG_LIGHT, SCENE_CATALOG_LODGE, SCENE_CATALOG_MTN, SCENE_CATALOG_NINJA, SCENE_CATALOG_PETS, SCENE_CATALOG_PIRATE, SCENE_INTERFACE_MODERATOR, SCENE_INTERFACE_NEWSPAPER, SCENE_INTERFACE_SETTINGS];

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

            this.onKeyDown(event.code);
        };

        window.addEventListener("keydown", onKeyDown);
        scene.events.once("shutdown", () => {
            window.removeEventListener("keydown", onKeyDown);
        });
    }

    onKeyDown(code) {
        if(this.waitingForEmote) {
            this.waitingForEmote = false;
            sendEmote(EMOTE_KEYS[code]);
            return;
        }

        if(code == "KeyE") {
            this.waitingForEmote = true;
            return;
        }

        if(code == "KeyS") {
            const pointer = this.scene.input.activePointer;
            this.penguin.sitDown(this.penguin.getPoseToPointer(pointer));
            return;
        }

        if(code == "KeyT") {
            showCrosshair();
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

        sendEmote(QUICK_EMOTE_KEYS[code]);
    }

    canUseShortcuts() {
        if(CONTENT_SCENES.some((key) => getSceneManager().isActive(key))) {
            return false;
        }

        const focused = document.activeElement;

        return focused == null || (focused.tagName != "INPUT" && focused.tagName != "TEXTAREA");
    }
}
