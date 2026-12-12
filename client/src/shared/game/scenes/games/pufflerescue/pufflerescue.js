import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, movieData, setData, uiData } from "./pufflerescueData.js";
import { queueGroup, soundKey, stopAllSounds } from "./pufflerescueHelper.js";
import { keyDown, loadMissing, releaseAllGroups, render, resetGameState, startMovie, tick } from "./pufflerescueGame.js";
import { pointerDown, pointerMove, pointerUp } from "./pufflerescueMovie.js";

const ARROWS = [37, 38, 39, 40];
const UI_KEY = ASSET_KEY + "ui";
const MOVIE_KEY = ASSET_KEY + "movie";

function queueAssets(scene, ui) {
    for(const group of ui.commonGroups) {
        if(!scene.textures.exists(ASSET_KEY + group)) {
            queueGroup(scene, group);
        }
    }

    for(const [name, file] of Object.entries(ui.sounds)) {
        if(!scene.cache.audio.exists(soundKey(name))) {
            scene.load.audio(soundKey(name), `${ASSET_PATH}/snd/${file}`);
        }
    }

    for(const font of ui.fonts) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: font,
            paths: [`assets/fonts/${font}.ttf`]
        });
    }
}

export class PuffleRescueScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        if(uiData != null) {
            queueAssets(this, uiData);
            return;
        }

        this.load.json(UI_KEY, `${ASSET_PATH}/data/ui.json`);
        this.load.json(MOVIE_KEY, `${ASSET_PATH}/data/movie.json`);
        this.load.once(`filecomplete-json-${UI_KEY}`, (key, type, ui) => {
            queueAssets(this, ui);
        });
    }

    createContent() {
        if(movieData == null) {
            setData(this.cache.json.get(UI_KEY), this.cache.json.get(MOVIE_KEY));
        }

        this.closed = false;
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;
        this.waiting = false;
        this.music = null;
        resetGameState(this);

        // keys
        this.keys = {};
        for(const code of ARROWS) {
            this.keys[code] = this.input.keyboard.addKey(code, false);
        }

        // movieHolder
        const movieHolder = this.add.container(0, 0);

        // movie
        const movie = startMovie(this, movieHolder);

        this.movieHolder = movieHolder;

        // All interactive events start here
        this.input.keyboard.on("keydown", () => {
            keyDown(this);
        });

        this.input.on("pointermove", (pointer) => {
            pointerMove(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerdown", (pointer) => {
            pointerDown(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerup", (pointer) => {
            pointerUp(movie, pointer.x, pointer.y);
        });

        this.input.keyboard.addCapture(ARROWS);
        this.events.once("shutdown", () => {
            this.input.keyboard.removeCapture(ARROWS);
            for(const code of ARROWS) {
                this.input.keyboard.removeKey(code);
            }

            releaseAllGroups(this);
        });
        // All interactive events end here

        render(this);
        loadMissing(this);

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
        if(this.gameState == null || this.waiting || this.closed) {
            return;
        }

        const tickTime = 1000 / uiData.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * 5);

        let ticked = false;
        while(this.tickAccumulator >= tickTime && !this.closed) {
            this.tickAccumulator -= tickTime;
            tick(this);
            ticked = true;
        }

        if(ticked && !this.closed) {
            render(this);
            loadMissing(this);
        }
    }
}
