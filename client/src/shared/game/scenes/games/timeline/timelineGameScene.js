import { BaseScene } from "../../baseScene.js";
import { useReadableNames } from "../movie/movieGameHelper.js";
import { clickTarget, createTimelineGame, preloadTimeline, releaseTimeline, setTargetState, trackPointer } from "./timelineGameHelper.js";
import { createRoot, runActions, tickTimeline } from "./player/timelinePlayer.js";

const MAX_TICKS_PER_FRAME = 5;

export class TimelineGameScene extends BaseScene {
    setTimeline({ assetKey, assetPath, fileName, fontPath = `${assetPath}/fonts`, fonts, keys, frameScripts, buttonScripts, names, ...settings }) {
        this.assetKey = assetKey;
        this.assetPath = assetPath;
        this.fileName = fileName;
        this.fontPath = fontPath;
        this.fonts = fonts;
        this.keyCodes = keys;
        const scripts = useReadableNames({ frames: frameScripts, buttons: buttonScripts }, names);
        this.timeline = { atlasKey: assetKey + "atlas", frameScripts: scripts.frames, buttonScripts: scripts.buttons, ...settings };
    }

    // hooks the games fill in

    getBodyColor() {
        return 0;
    }

    hideWorld() {}

    showWorld() {}

    startGame() {}

    pressKey() {}

    releaseKey() {}

    preloadContent() {
        preloadTimeline(this);
    }

    createContent() {
        this.gameState = createTimelineGame(this);

        // stageLayer
        const stageLayer = this.add.container(0, 0);

        // root
        this.gameState.root = createRoot(this, stageLayer);

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            this.moveMouse(pointer);
        });

        this.input.on("pointerdown", (pointer) => {
            this.pressMouse(pointer);
        });

        this.input.on("pointerup", (pointer) => {
            this.releaseMouse(pointer);
        });

        this.input.keyboard.addCapture(this.keyCodes);
        this.input.keyboard.on("keydown", (event) => {
            this.pressKey(event);
        });

        this.input.keyboard.on("keyup", (event) => {
            this.releaseKey(event);
        });

        this.events.once("shutdown", () => {
            releaseTimeline(this);
            this.input.keyboard.removeCapture(this.keyCodes);
            this.assetManager.delete(this.timeline.atlasKey);
        });
        // All interactive events end here

        this.hideWorld();
        this.startGame();
        runActions(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    moveMouse(pointer) {
        trackPointer(this, pointer);
    }

    pressMouse(pointer) {
        trackPointer(this, pointer);
        this.gameState.pressedTarget = this.gameState.hoverTarget;
        setTargetState(this, this.gameState.pressedTarget, "down");
    }

    releaseMouse(pointer) {
        trackPointer(this, pointer);
        clickTarget(this, pointer);
    }

    tick() {
        tickTimeline(this);
    }

    closeGame() {
        if(this.gameState.closed) {
            return;
        }

        releaseTimeline(this);
        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        const game = this.gameState;
        if(game == null || game.closed) {
            return;
        }

        const tickTime = 1000 / this.timeline.data.frameRate;
        game.tickAccumulator = Math.min(game.tickAccumulator + delta, tickTime * MAX_TICKS_PER_FRAME);
        while(game.tickAccumulator >= tickTime && !game.closed) {
            game.tickAccumulator -= tickTime;
            this.tick();
        }
    }
}
