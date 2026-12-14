import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, movieData, setData, uiData } from "./cardjitsuData.js";
import { groupKey, loadGroups, playSound, queueGroup, releaseGroupSounds, soundKey, stopAllSounds } from "./cardjitsuHelper.js";
import { createMovie, createMovieView, destroyMasks, listGroups, pointerDown, pointerMove, pointerUp, releaseGroup, renderMovie, tickMovie } from "./cardjitsuMovie.js";

const UI_KEY = ASSET_KEY + "ui";
const MOVIE_KEY = ASSET_KEY + "movie";

function queueAssets(scene, ui) {
    for(const group of ui.commonGroups) {
        queueGroup(scene, group, ui);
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

export class CardJitsuMovieScene extends BaseScene {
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

    startMovie(rootName, groups, scripts, onReady) {
        if(movieData == null) {
            setData(this.cache.json.get(UI_KEY), this.cache.json.get(MOVIE_KEY));
        }

        this.closed = false;
        this.waiting = false;
        this.tickAccumulator = 0;
        this.movie = null;
        this.events.once("shutdown", () => {
            this.releaseAll();
        });

        loadGroups(this, groups, () => {
            this.createMovieView(rootName, scripts);
            onReady(this.movie);
            this.render();
        });
    }

    createMovieView(rootName, scripts) {
        for(const key of Object.keys(scripts.frames ?? {})) {
            movieData.scripts.frames[key] = "custom";
        }

        // movieHolder
        const movieHolder = this.add.container(0, 0);

        const movie = createMovie(this, {
            frames: {},
            clipEvents: {},
            buttons: {},
            ops: {},
            playSound: (name) => playSound(this, name),
            ...scripts
        }, rootName);
        movie.view = createMovieView(this, movieHolder);
        this.movie = movie;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            this.sceneManager.swallowInput();
            pointerMove(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerdown", (pointer) => {
            this.sceneManager.swallowInput();
            pointerDown(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerup", (pointer) => {
            this.sceneManager.swallowInput();
            pointerUp(movie, pointer.x, pointer.y);
        });
        // All interactive events end here
    }

    render() {
        renderMovie(this.movie, null);
        this.loadMissing();
    }

    loadMissing() {
        const view = this.movie.view;
        if(view.missing.size === 0 || this.waiting) {
            return;
        }

        this.waiting = true;
        loadGroups(this, [...view.missing], () => {
            this.waiting = false;
            this.render();
        });
    }

    releaseAll() {
        if(this.movie == null) {
            return;
        }

        destroyMasks(this.movie.view);
        for(const group of listGroups()) {
            if(this.textures.exists(groupKey(group))) {
                releaseGroup(this.movie, group);
            }

            releaseGroupSounds(this, group);
        }
    }

    closeMovie() {
        this.closed = true;
        stopAllSounds(this);
        this.input.setDefaultCursor("default");
        this.showWorld();
        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        if(this.closed || this.movie == null) {
            return;
        }

        const tickTime = 1000 / uiData.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * 5);

        let ticked = false;
        while(this.tickAccumulator >= tickTime && !this.closed) {
            this.tickAccumulator -= tickTime;
            tickMovie(this.movie);
            ticked = true;
        }

        if(ticked && !this.closed) {
            this.render();
        }
    }
}
