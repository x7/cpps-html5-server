import { mc, setBodyColor, setupMusic, localeText } from "./hydroHelper.js";
import { attachPiece } from "./hydroClip.js";
import { createHydro, startGame, stopGame, endGame, jumpDone, crashDone, removeHazard } from "./hydroGame.js";

const BODY_CLIPS = ["117", "124", "137", "144", "156", "161"];

// penguin art: [jump done frame, crash done frame]
const PENGUIN_CLIPS = { "126": [31, 51], "145": [39, 59], "150": [39, 59] };

// hazard item: last frame calls done()
const HAZARD_ITEMS = { "67": 55, "70": 75, "72": 65, "75": 80, "80": 77, "82": 75, "84": 65, "88": 75, "91": 75, "93": 72 };

const CLIP_SCRIPTS = {};

function addScript(key, frame, script) {
    if(CLIP_SCRIPTS[key] == null) {
        CLIP_SCRIPTS[key] = {};
    }

    CLIP_SCRIPTS[key][frame] = script;
}

function rootScripts() {
    addScript("root", 1, (root, game) => {
        setupMusic(game.scene);
        attachPiece(mc(root, "splash.title"), "title");
        mc(root, "play_label").text = localeText("ui_play");
        game.hydro = createHydro();
        root.stop();
    });

    addScript("root", 5, (root) => {
        mc(root, "instruction").text = localeText("instruction");
        mc(root, "ready_label").text = localeText("ui_ready");
    });

    addScript("root", 10, (root, game) => {
        const level = game.hydro.myGame.currentLevel;
        mc(root, "help").gotoAndStop(level < 10 ? level - 1 : 8);
        mc(root, "nextlevel_label").text = localeText("ui_nextlevel");
        root.stop();
    });

    addScript("root", 20, (root, game) => {
        endGame(game.scene);
        root.stop();
    });

    addScript("root", 30, (root, game) => {
        startGame(game.scene, root);
        root.stop();
    });
}

function spriteScripts() {
    for(const key of BODY_CLIPS) {
        addScript(key, 1, (clip, game) => setBodyColor(game.scene, mc(clip, "body")));
    }

    for(const [key, [jumpFrame, crashFrame]] of Object.entries(PENGUIN_CLIPS)) {
        addScript(key, jumpFrame, (clip, game) => {
            jumpDone(game.scene);
            clip.gotoAndStop(1);
        });

        addScript(key, crashFrame, (clip, game) => crashDone(game.scene));
    }

    for(const [key, lastFrame] of Object.entries(HAZARD_ITEMS)) {
        addScript(key, 10, (clip) => {
            clip.parent.vars.isPlay = true;
        });

        addScript(key, lastFrame, (clip, game) => removeHazard(game.scene, clip.parent));
    }

    addScript("94", 1, (clip) => {
        clip.vars.isPlay = false;
    });

    addScript("107", 13, (clip) => clip.gotoAndStop(1));
    addScript("107", 33, (clip) => clip.gotoAndStop(1));
}

rootScripts();
spriteScripts();

export function runFrameScript(scene, clip, frame) {
    const def = clip.def;
    if(def.stops != null && def.stops.includes(frame)) {
        clip.stop();
    }

    if(def.plays != null && def.plays.includes(frame)) {
        clip.play();
    }

    const script = CLIP_SCRIPTS[clip.key]?.[frame];
    if(script != null) {
        script(clip, scene.gameState);
    }
}

const BUTTON_SCRIPTS = {
    "17": (root) => root.gotoAndStop("Instructions"),
    "23": (root, game) => {
        stopGame(game.scene);
        root.gotoAndStop("Game Over");
    },
    "24": (root) => root.gotoAndStop("Game"),
    "49": (root) => {
        root.gotoAndStop("Game");
        root.play();
    }
};

export const SPACE_BUTTONS = ["17", "24", "49"];

export function runButtonScript(scene, button) {
    const script = BUTTON_SCRIPTS[button.key];
    if(script == null) {
        return;
    }

    script(button.parent, scene.gameState);
}
