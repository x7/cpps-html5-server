import { getText, playMusic } from "../timeline/timelineGameHelper.js";
import { getClip } from "../timeline/player/missingClip.js";
import { solidColor } from "../timeline/player/timelineMath.js";
import { createHydro, startGame, stopGame, endGame, jumpDone, crashDone, removeHazard } from "./hydroGame.js";

const LAST_HELP_LEVEL = 9;

const SCREEN_SCRIPTS = {
    "root:1": (root, game) => {
        playMusic(game.scene, "backgroundLoop", 0.45);
        getClip(root, "splash.title").attachPiece("title");
        getClip(root, "play_label").text = getText(root, "ui_play");
        game.hydro = createHydro();
        root.stop();
    },
    "root:5": (root) => {
        getClip(root, "instruction").text = getText(root, "instruction");
        getClip(root, "ready_label").text = getText(root, "ui_ready");
    },
    "root:10": (root, game) => {
        const level = Math.min(game.hydro.myGame.currentLevel, LAST_HELP_LEVEL);
        getClip(root, "help").gotoAndStop(level - 1);
        getClip(root, "nextlevel_label").text = getText(root, "ui_nextlevel");
        root.stop();
    },
    "root:20": (root, game) => {
        endGame(game.scene);
        root.stop();
    },
    "root:30": (root, game) => {
        startGame(game.scene, root);
        root.stop();
    }
};

function finishJump(clip, game) {
    jumpDone(game.scene);
    clip.gotoAndStop(1);
}

function finishCrash(clip, game) {
    crashDone(game.scene);
}

export const FRAME_SCRIPTS = {
    ...SCREEN_SCRIPTS,
    "penguinBodies:1": (clip, game) => getClip(clip, "body").setColor(solidColor(game.bodyColor)),
    "tuber:31": finishJump,
    "tuber:end": finishCrash,
    "wakeboarders:39": finishJump,
    "wakeboarders:end": finishCrash,
    "hazard:1": (clip) => {
        clip.vars.isPlay = false;
    },
    "hazards:10": (clip) => {
        clip.parent.vars.isPlay = true;
    },
    "hazards:end": (clip, game) => removeHazard(game.scene, clip.parent),
    "slowHazard:75": (clip, game) => removeHazard(game.scene, clip.parent),
    "boat:13": (clip) => clip.gotoAndStop(1),
    "boat:end": (clip) => clip.gotoAndStop(1)
};

export const BUTTON_SCRIPTS = {
    openInstructions: (root) => root.gotoAndStop("Instructions"),
    quit: (root, game) => {
        stopGame(game.scene);
        root.gotoAndStop("Game Over");
    },
    play: (root) => root.gotoAndStop("Game"),
    ready: (root) => {
        root.gotoAndStop("Game");
        root.play();
    }
};
