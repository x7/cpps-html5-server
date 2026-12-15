import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { pointerDown, pointerMove, pointerUp, runQueue, tickMovie, useMovie } from "./moviePlayer.js";
import { queueGroup, releaseAllGroups, render, sendInput, startMovie, stopAllSounds, updateGroups } from "./movieSceneHelper.js";

export class MovieScene extends BaseScene {
    setMovie(assetKey, assetPath, name) {
        this.assetKey = `${assetKey}_${name}_`;
        this.assetPath = `${assetPath}/${name}`;
        this.fontPath = `${assetPath}/fonts`;
    }

    getBodyColor() {
        return null;
    }

    createExtras() {
        return {};
    }

    preloadContent() {
        const uiKey = this.assetKey + "ui";
        if(this.cache.json.exists(uiKey)) {
            this.queueAssets(this.cache.json.get(uiKey));
            return;
        }

        this.load.json(uiKey, `${this.assetPath}/data/ui.json`);
        this.load.json(this.assetKey + "movie", `${this.assetPath}/data/movie.json`);
        this.load.once(`filecomplete-json-${uiKey}`, (key, type, ui) => {
            this.queueAssets(ui);
        });
    }

    queueAssets(ui) {
        const groups = ui.commonGroups.concat(ui.pages.slice(0, 2).flat());
        for(const group of new Set(groups)) {
            if(!this.textures.exists(this.assetKey + group)) {
                queueGroup(this, group);
            }
        }

        for(const [name, file] of Object.entries(ui.sounds)) {
            if(!this.cache.audio.exists(this.assetKey + name)) {
                this.load.audio(this.assetKey + name, `${this.assetPath}/snd/${file}`);
            }
        }

        for(const font of ui.fonts) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`${this.fontPath}/${font}.ttf`]
            });
        }
    }

    createContent() {
        this.ui = this.cache.json.get(this.assetKey + "ui");
        const movieData = this.cache.json.get(this.assetKey + "movie");
        useMovie(this.ui, movieData, this.assetKey);

        this.closed = false;
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;
        this.pageFrame = 0;
        this.loadingGroups = new Set();
        this.movie = null;

        // movieHolder
        const movieHolder = this.add.container(0, 0);

        // movie
        const shell = this.createMovieShell();
        const movie = startMovie(this, movieHolder, movieData, shell, this.createExtras(shell));

        this.movieHolder = movieHolder;
        this.movie = movie;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            pointerMove(movie, pointer.x, pointer.y);
            sendInput(movie, "Mouse", "onMouseMove");
        });

        this.input.on("pointerdown", (pointer) => {
            sendInput(movie, "Mouse", "onMouseDown");
            pointerDown(movie, pointer.x, pointer.y);
        });

        this.input.on("pointerup", (pointer) => {
            sendInput(movie, "Mouse", "onMouseUp");
            pointerUp(movie, pointer.x, pointer.y);
        });

        this.input.keyboard.on("keydown", (event) => {
            this.typeKey(event);
        });

        this.events.once("shutdown", () => {
            releaseAllGroups(this);
        });
        // All interactive events end here

        document.activeElement?.blur();
        render(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    createMovieShell() {
        const shell = this.createShell();
        Object.defineProperties(shell, {
            _xmouse: { get: () => this.movie?.mouse.x ?? 0 },
            _ymouse: { get: () => this.movie?.mouse.y ?? 0 }
        });
        shell._parent = shell;

        return shell;
    }

    typeKey(event) {
        if(event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }

        if(event.key.length === 1) {
            event.preventDefault();
        }

        this.movie.scripts.globals.Key.code = event.keyCode;
        sendInput(this.movie, "Key", "onKeyDown");
        runQueue(this.movie);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        this.closed = true;
        stopAllSounds(this);
        this.input.setDefaultCursor("default");
        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        if(this.movie == null || this.closed) {
            return;
        }

        const tickTime = 1000 / this.ui.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * 5);

        let ticked = false;
        while(this.tickAccumulator >= tickTime) {
            this.tickAccumulator -= tickTime;
            tickMovie(this.movie);
            ticked = true;
        }

        if(ticked) {
            render(this);
            updateGroups(this, this.ui);
        }
    }
}
