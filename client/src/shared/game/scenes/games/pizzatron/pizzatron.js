import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, movieData, setData, uiData } from "./pizzatronData.js";
import { groupKey, queueGroup, soundKey, startMusic, stopAllSounds } from "./pizzatronHelper.js";
import { releaseAllGroups, render, resetGameState, startMovie, tick } from "./pizzatronGame.js";
import { pointerDown, pointerMove, pointerUp, useMovie } from "../movie/moviePlayer.js";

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
            name: font,
            paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
        });
    }
}

export class PizzatronScene extends BaseScene {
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

        useMovie(uiData, movieData, ASSET_KEY);
        this.closed = false;
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;
        this.music = null;
        resetGameState(this);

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

        this.events.once("shutdown", () => {
            releaseAllGroups(this);
        });
        // All interactive events end here

        render(this);

        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
        startMusic(this);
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
        if(this.gameState == null || this.closed) {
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
        }
    }
}
