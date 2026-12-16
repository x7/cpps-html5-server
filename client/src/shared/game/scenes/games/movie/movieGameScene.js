import { BaseScene } from "../../baseScene.js";
import { createGameMovie, loadMissing, queueAssets, render, stopAllSounds } from "./movieGameHelper.js";
import { pointerDown, pointerMove, pointerUp, tickMovie } from "./moviePlayer.js";

const MAX_TICKS_PER_FRAME = 5;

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

    moveMouse({ x, y }) {
        pointerMove(this.movie, x, y);
    }

    pressMouse({ x, y }) {
        pointerDown(this.movie, x, y);
    }

    releaseMouse({ x, y }) {
        pointerUp(this.movie, x, y);
    }

    preloadContent() {
        const uiKey = this.assetKey + "ui";
        if(this.cache.json.exists(uiKey)) {
            queueAssets(this, this.cache.json.get(uiKey));
            return;
        }

        this.load.json(uiKey, `${this.assetPath}/data/ui.json`);
        this.load.json(this.assetKey + "movie", `${this.assetPath}/data/movie.json`);
        this.load.once(`filecomplete-json-${uiKey}`, (key, type, ui) => {
            queueAssets(this, ui);
        });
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

        const tickTime = 1000 / this.ui.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * MAX_TICKS_PER_FRAME);

        let ticked = false;
        while(this.tickAccumulator >= tickTime && !this.closed) {
            this.tickAccumulator -= tickTime;
            this.tick();
            ticked = true;
        }

        if(ticked && !this.closed) {
            render(this);
            this.afterRender();
        }
    }
}
