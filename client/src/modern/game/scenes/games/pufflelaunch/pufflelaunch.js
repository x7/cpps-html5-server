import Phaser from "phaser";
import { ASSET_KEY, ASSET_PATH, movieData, setData, uiData } from "./pufflelaunchData.js";
import { queueGroup, releaseAllGroups, soundKey, stopAllSounds } from "./pufflelaunchHelper.js";
import { loadMissing, render, resetGameState, startMovie, tick } from "./pufflelaunchGame.js";
import { pointerDown, pointerMove, pointerUp, resetMaskedTextures } from "./pufflelaunchMovie.js";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { getColorTint } from "../../../penguin/penguinClothing.js";
import { endMinigame, showRoom, startMinigame } from "../gameHelper.js";
import { SCENE_GAME_PUFFLE_LAUNCH } from "../../sceneNames.js";

const KEYS = [32, 37, 38, 39, 40, 65];
const UI_KEY = ASSET_KEY + "ui";
const MOVIE_KEY = ASSET_KEY + "movie";

function queueAssets(scene, ui) {
    for(const group of ui.commonGroups.concat(["menus"])) {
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
            name: ASSET_KEY + font,
            paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
        });
    }
}

export class PuffleLaunchScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_LAUNCH);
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

    async createContent() {
        this.gameState = null;
        this.closed = false;
        const { getMyPuffles, getPuffleBaseColour } = await import("../../../puffles/puffleHelper.js");
        if(movieData == null) {
            setData(this.cache.json.get(UI_KEY), this.cache.json.get(MOVIE_KEY));
        }

        const client = this.sceneManager.getCurrentScene().client;
        this.puffles = getMyPuffles().map((puffle) => ({ id: puffle.id, name: puffle.name, colour: getPuffleBaseColour(puffle) }));
        this.penguinId = client.getId();
        this.bodyColor = getColorTint(client.getColor());
        this.tickAccumulator = 0;
        this.waiting = false;
        this.music = null;
        resetGameState(this);

        // keys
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

        startMinigame(this);
        this.sceneManager.sendToTop(SCENE_GAME_PUFFLE_LAUNCH);
    }

    sendGameOver(score) {
        endMinigame(this, score);
    }

    closeGame() {
        this.closed = true;
        stopAllSounds(this);
        this.input.setDefaultCursor("default");
        showRoom(this);

        this.sceneManager.stop(SCENE_GAME_PUFFLE_LAUNCH);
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
