import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, ATLAS_KEY, wavesData, setData } from "./wavesData.js";
import { createRoot, tickClips, runActions, buttonAt } from "./wavesClip.js";
import { runButtonScript } from "./wavesScripts.js";
import { closeGame, colorChannels, releaseGame, setupMusic, soundKey } from "./wavesHelper.js";

const FONTS = ["CCFaceFront", "BurbankSmall", "CCComicrazy", "FrikiTiki", "CCComicrazyBold"];
const TRICK_KEYS = [87, 38, 83, 40, 65, 37, 68, 39];
const DATA_KEY = ASSET_KEY + "data";

function setHover(scene, button) {
    const game = scene.gameState;
    if(game.hoverButton === button) {
        return;
    }

    if(game.hoverButton != null) {
        game.hoverButton.setState("up");
    }

    game.hoverButton = button;
    if(button != null) {
        button.setState(game.pressedButton === button ? "down" : "over");
    }

    scene.input.setDefaultCursor(button != null ? "pointer" : "default");
}

function trackPointer(scene, pointer) {
    const game = scene.gameState;
    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    setHover(scene, buttonAt(game.root, pointer.x, pointer.y));
}

function inGameplay(game) {
    return game.root.currentFrame === wavesData.clips.root.labels.gameplay;
}

function pressPointer(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    if(inGameplay(game)) {
        game.mouseisdown = true;
    }

    game.pressedButton = game.hoverButton;
    if(game.pressedButton != null) {
        game.pressedButton.setState("down");
    }
}

function releasePointer(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    if(inGameplay(game)) {
        game.mouseisdown = false;
    }

    const pressed = game.pressedButton;
    game.pressedButton = null;
    if(pressed == null || pressed.removed) {
        return;
    }

    pressed.setState(pressed === game.hoverButton ? "over" : "up");
    if(pressed === game.hoverButton) {
        runButtonScript(scene, pressed);
        runActions(scene);
        game.hoverButton = null;
        trackPointer(scene, pointer);
    }
}

export class CatchinWavesScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: ATLAS_KEY,
            paths: [`${ASSET_PATH}/waves.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: DATA_KEY,
            paths: [`${ASSET_PATH}/wavesData.json`]
        });

        for(const font of FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
            });
        }

        this.load.once("filecomplete-json-" + DATA_KEY, (key, type, data) => {
            this.queueSounds(data.sounds);
        });

        if(this.cache.json.exists(DATA_KEY)) {
            this.queueSounds(this.cache.json.get(DATA_KEY).sounds);
        }
    }

    queueSounds(sounds) {
        for(const sound of sounds) {
            if(!this.cache.audio.exists(soundKey(sound))) {
                this.load.audio(soundKey(sound), `${ASSET_PATH}/snd/${sound}.mp3`);
            }
        }
    }

    createContent() {
        if(wavesData == null) {
            setData(this.cache.json.get(DATA_KEY));
        }

        this.gameState = {
            scene: this,
            locale: wavesData.locale,
            keys: {},
            actionQueue: [],
            tickCount: 0,
            bodyChannels: colorChannels(this.getBodyColor()),
            mouseX: 0,
            mouseY: 0,
            hoverButton: null,
            pressedButton: null,
            tickAccumulator: 0,
            music: null,
            closed: false
        };

        // stageLayer
        const stageLayer = this.add.container(0, 0);

        // root
        const root = createRoot(this, stageLayer);
        this.gameState.root = root;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            trackPointer(this, pointer);
        });

        this.input.on("pointerdown", (pointer) => {
            pressPointer(this, pointer);
        });

        this.input.on("pointerup", (pointer) => {
            releasePointer(this, pointer);
        });

        this.input.keyboard.addCapture(TRICK_KEYS);
        this.input.keyboard.on("keydown", (event) => {
            this.gameState.keys[event.keyCode] = true;
        });

        this.input.keyboard.on("keyup", (event) => {
            this.gameState.keys[event.keyCode] = false;
        });

        this.events.once("shutdown", () => {
            releaseGame(this);
            this.input.keyboard.removeCapture(TRICK_KEYS);
            this.assetManager.delete(ATLAS_KEY);
        });
        // All interactive events end here

        this.hideWorld();
        setupMusic(this);
        runActions(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        const game = this.gameState;
        if(game == null || game.closed) {
            return;
        }

        const tickTime = 1000 / wavesData.frameRate;
        game.tickAccumulator = Math.min(game.tickAccumulator + delta, tickTime * 5);

        while(game.tickAccumulator >= tickTime && !game.closed) {
            game.tickAccumulator -= tickTime;
            tickClips(this, game.root);
        }
    }
}
