import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, ATLAS_KEY, danceData, setData } from "./danceData.js";
import { createRoot, tickClips, runActions, targetAt, isButton } from "./danceClip.js";
import { runButtonScript, runClipMouse } from "./danceScripts.js";
import { handleKeyDown, handleKeyUp } from "./danceGame.js";
import { closeGame, releaseGame, soundKey } from "./danceHelper.js";

const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold", "cpBurbankSmallItal", "cpCCComicrazy"];
const ARROW_KEYS = [37, 38, 39, 40];
const DATA_KEY = ASSET_KEY + "data";
const ERROR_SCENE = "ErrorScene";

function setTargetState(scene, target, state) {
    if(target == null || target.removed) {
        return;
    }

    if(isButton(target)) {
        target.setState(state);
        return;
    }

    runClipMouse(scene, target, state === "up" ? "out" : "over");
}

function setHover(scene, target) {
    const game = scene.gameState;
    if(game.hoverTarget === target) {
        return;
    }

    // the old target can be gone after a frame change
    if(game.hoverTarget?.removed) {
        game.hoverTarget = null;
    }

    setTargetState(scene, game.hoverTarget, "up");
    game.hoverTarget = target;
    setTargetState(scene, target, game.pressedTarget === target ? "down" : "over");
    runActions(scene);

    const hand = target != null && target.useHandCursor !== false;
    scene.input.setDefaultCursor(hand ? "pointer" : "default");
}

function trackPointer(scene, pointer) {
    const game = scene.gameState;
    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    game.pointerSeen = true;
    setHover(scene, targetAt(game.root, pointer.x, pointer.y));
}

// flash picks the mouse target again every frame
function refreshHover(scene) {
    const game = scene.gameState;
    if(!game.pointerSeen) {
        return;
    }

    setHover(scene, targetAt(game.root, game.mouseX * 2, game.mouseY * 2));
}

function pointerDown(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    game.pressedTarget = game.hoverTarget;
    setTargetState(scene, game.pressedTarget, "down");
}

function pointerUp(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const pressed = game.pressedTarget;
    game.pressedTarget = null;
    if(pressed == null || pressed.removed) {
        return;
    }

    if(pressed !== game.hoverTarget) {
        setTargetState(scene, pressed, "up");
        runActions(scene);

        return;
    }

    setTargetState(scene, pressed, "over");
    release(scene, pressed);
    game.hoverTarget = null;
    trackPointer(scene, pointer);
}

function release(scene, target) {
    if(isButton(target)) {
        runButtonScript(scene, target);
    }

    if(!isButton(target)) {
        runClipMouse(scene, target, "release");
    }

    runActions(scene);
}

function keyDown(scene, event) {
    const engine = scene.gameState.engine;
    if(engine == null) {
        return;
    }

    handleKeyDown(engine, event.keyCode);
    runActions(scene);
}

function keyUp(scene, event) {
    const engine = scene.gameState.engine;
    if(engine == null) {
        return;
    }

    handleKeyUp(engine, event.keyCode);
    runActions(scene);
}

export class DanceContestScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: ATLAS_KEY,
            paths: [`${ASSET_PATH}/dance.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: DATA_KEY,
            paths: [`${ASSET_PATH}/danceData.json`]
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
        if(danceData == null) {
            setData(this.cache.json.get(DATA_KEY));
        }

        this.gameState = {
            scene: this,
            actionQueue: [],
            tickCount: 0,
            bodyColor: this.getBodyColor(),
            mouseX: 0,
            mouseY: 0,
            hoverTarget: null,
            pressedTarget: null,
            pointerSeen: false,
            tickAccumulator: 0,
            music: null,
            engine: null,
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
            pointerDown(this, pointer);
        });

        this.input.on("pointerup", (pointer) => {
            pointerUp(this, pointer);
        });

        this.input.keyboard.addCapture(ARROW_KEYS);
        this.input.keyboard.on("keydown", (event) => {
            keyDown(this, event);
        });

        this.input.keyboard.on("keyup", (event) => {
            keyUp(this, event);
        });

        this.events.once("shutdown", () => {
            releaseGame(this);
            this.input.keyboard.removeCapture(ARROW_KEYS);
            this.assetManager.delete(ATLAS_KEY);
        });
        // All interactive events end here

        this.hideWorld();
        runActions(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    showMultiplayerUnavailable() {
        this.showFeatureNotAdded();
        const error = this.sceneManager.get(ERROR_SCENE);
        if(error == null) {
            return;
        }

        this.sceneManager.sendToTop(ERROR_SCENE);
        this.input.enabled = false;
        error.events.once("shutdown", () => {
            this.input.enabled = true;
        });
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        const game = this.gameState;
        if(game == null || game.closed) {
            return;
        }

        const tickTime = 1000 / danceData.frameRate;
        game.tickAccumulator = Math.min(game.tickAccumulator + delta, tickTime * 5);

        while(game.tickAccumulator >= tickTime && !game.closed) {
            game.tickAccumulator -= tickTime;
            tickClips(this, game.root);
            refreshHover(this);
        }
    }
}
