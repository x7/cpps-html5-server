import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { SCENE_GAME_PUFFLE_SCAPE } from "../../sceneNames.js";
import { endMinigame, loadProgress, saveProgress, showRoom, startMinigame } from "../gameHelper.js";
import { runActions } from "./player/displayPlayer.js";
import { runClock } from "./pufflescapeHud.js";
import { createGame } from "./pufflescapeGame.js";
import { preloadGame, pressTarget, prepareTimeline, releaseOutside, releaseTarget, trackPointer, updateFrame } from "./pufflescapeHelper.js";
import { ARROW_KEYS, SPACE } from "../../../../../shared/game/scenes/games/keys.js";

const CAPTURE_KEYS = [SPACE, ...ARROW_KEYS];

export class PuffleScapeScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_SCAPE);
    }

    preloadContent() {
        preloadGame(this);
    }

    async createContent() {
        const { getMyPuffles, getPuffleBaseColour } = await import("../../../puffles/puffleHelper.js");
        this.savedLevels = await loadProgress(this);
        prepareTimeline(this);

        // stageLayer
        const stageLayer = this.add.container(0, 0);

        // main
        createGame(this, stageLayer, getMyPuffles().map(getPuffleBaseColour));
        runActions(this);

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            trackPointer(this, pointer);
        });

        this.input.on("pointerdown", (pointer) => {
            pressTarget(this, pointer);
        });

        this.input.on("pointerup", (pointer) => {
            releaseTarget(this, pointer);
        });

        this.input.on("pointerupoutside", () => {
            releaseOutside(this);
        });

        this.input.keyboard.addCapture(CAPTURE_KEYS);
        this.input.keyboard.on("keydown", (event) => {
            this.gameState.keys[event.keyCode] = true;
        });

        this.input.keyboard.on("keyup", (event) => {
            this.gameState.keys[event.keyCode] = false;
        });

        // Event.DEACTIVATE clears the key bits
        const clearKeys = () => {
            this.gameState.keys = {};
        };

        this.game.events.on("blur", clearKeys);
        this.events.once("shutdown", () => {
            this.game.events.off("blur", clearKeys);
            this.input.keyboard.removeCapture(CAPTURE_KEYS);
        });
        // All interactive events end here

        startMinigame(this);
        this.sceneManager.sendToTop(SCENE_GAME_PUFFLE_SCAPE);
    }

    saveLevel(name, score) {
        this.savedLevels[name] = { normalCollectables: score.normalCollectables, hardCollectable: score.hardCollectable };
        saveProgress(this, this.savedLevels);
    }

    sendGameOver(score) {
        endMinigame(this, score);
    }

    closeGame() {
        this.input.setDefaultCursor("default");
        showRoom(this);

        this.sceneManager.stop(SCENE_GAME_PUFFLE_SCAPE);
    }

    update(time, delta) {
        if(this.gameState == null || this.gameState.ended) {
            return;
        }

        runClock(this.gameState, delta, () => {
            updateFrame(this);
        });
    }
}
