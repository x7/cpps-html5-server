import { BaseScene } from "../../baseScene.js";
import { countTicks, createGameMovie, loadMissing, queueMovie, render, stopAllSounds } from "./movieGameHelper.js";
import { pointerDown, pointerMove, pointerUp, tickMovie } from "./moviePlayer.js";

export class MovieGameScene extends BaseScene {
    setMovie({ assetKey, assetPath, atlasPrefix = "", fontPath = `${assetPath}/fonts`, keys = [], firstGroups = [], options = {} }) {
        this.assetKey = assetKey;
        this.assetPath = assetPath;
        this.atlasPrefix = atlasPrefix;
        this.fontPath = fontPath;
        this.keyCodes = keys;
        this.firstGroups = firstGroups;
        this.movieOptions = options;
    }

    init(data) {
        super.init(data);
        this.closed = false;
        this.movie = null;
    }

    // hooks the games fill in

    startGame() {}

    getBodyColor() {
        return null;
    }

    getGroupFolder() {
        return { path: this.assetPath, prefix: this.atlasPrefix };
    }

    hideWorld() {}

    showWorld() {}

    tick() {
        tickMovie(this.movie);
    }

    afterRender() {
        loadMissing(this);
    }

    moveMouse(pointer) {
        const { x, y } = this.toStage(pointer);
        pointerMove(this.movie, x, y);
    }

    pressMouse(pointer) {
        const { x, y } = this.toStage(pointer);
        pointerDown(this.movie, x, y);
    }

    releaseMouse(pointer) {
        const { x, y } = this.toStage(pointer);
        pointerUp(this.movie, x, y);
    }

    toStage({ x, y }) {
        return { x: x - this.movieHolder.x, y: y - this.movieHolder.y };
    }

    preloadContent() {
        queueMovie(this);
    }

    createContent() {
        createGameMovie(this);
        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        this.closed = true;
        stopAllSounds(this);
        this.input.setDefaultCursor("default");
        this.showWorld();
        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        if(this.movie == null || this.waiting || this.closed) {
            return;
        }

        const ticks = countTicks(this, delta);
        for(let i = 0; i < ticks && !this.closed; i++) {
            this.tick();
        }

        if(ticks > 0 && !this.closed) {
            render(this);
            this.afterRender();
        }
    }
}
