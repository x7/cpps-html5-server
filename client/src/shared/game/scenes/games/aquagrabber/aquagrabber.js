import Phaser from "phaser";
import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, movieData, setData, uiData } from "./aquagrabberData.js";
import { groupKey, queueGroup, releaseAllGroups, soundKey, stopAllSounds } from "./aquagrabberHelper.js";
import { loadMissing, render, startMovie, tick } from "./aquagrabberGame.js";
import { pointerDown, pointerMove, pointerUp, resetMaskedTextures } from "./aquagrabberMovie.js";

const KEYS = [32, 37, 38, 39, 40];
const UI_KEY = ASSET_KEY + "ui";
const MOVIE_KEY = ASSET_KEY + "movie";

function queueAssets(scene, ui) {
    for(const group of ui.commonGroups) {
        if(!scene.textures.exists(groupKey(group))) {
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
            name: ASSET_KEY + font,
            paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
        });
    }
}

export class AquaGrabberScene extends BaseScene {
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
        this.waiting = false;
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;
        this.music = null;
        // TODO: stamps only last for this session, nothing gets sent to the server yet
        this.stamps = new Set();

        this.keys = {};
        for(const code of KEYS) {
            this.keys[code] = this.input.keyboard.addKey(code, false);
        }

        // stageBackground
        const stageBackground = this.add.rectangle(0, 0, uiData.width, uiData.height, Phaser.Display.Color.HexStringToColor(uiData.background).color);
        stageBackground.setOrigin(0, 0);

        // movieHolder
        const movieHolder = this.add.container(0, 0);

        // movie
        const movie = startMovie(this, movieHolder);

        this.movieHolder = movieHolder;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            pointerMove(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerdown", (pointer) => {
            pointerDown(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerup", (pointer) => {
            pointerUp(movie, pointer.x, pointer.y);
        });

        this.input.keyboard.addCapture(KEYS);
        this.events.once("shutdown", () => {
            this.input.keyboard.removeCapture(KEYS);
            for(const code of KEYS) {
                this.input.keyboard.removeKey(code);
            }

            releaseAllGroups(this);
            resetMaskedTextures();
        });
        // All interactive events end here

        render(this);
        loadMissing(this);

        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    sendStamp(id) {
        this.stamps.add(id);
    }

    hasStamp(id) {
        return this.stamps.has(id);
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
