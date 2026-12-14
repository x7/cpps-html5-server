import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ASSET_KEY, ASSET_PATH, ATLAS_KEY, hydroData, setData } from "./hydroData.js";
import { createRoot, tickClips, runActions, buttonAt, findButton } from "./hydroClip.js";
import { runButtonScript, SPACE_BUTTONS } from "./hydroScripts.js";
import { updatePlayer, jump } from "./hydroGame.js";
import { closeGame, colorChannels, soundKey } from "./hydroHelper.js";

const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold"];
const SOUNDS = ["splash_sound", "score_sound", "backgroundLoop", "jump_sound", "crash_sound", "bonus_sound"];
const DATA_KEY = ASSET_KEY + "data";
const SPACE = 32;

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

function isListening(game) {
    return game.hydro?.listening === true;
}

function trackPointer(scene, pointer) {
    const game = scene.gameState;
    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    setHover(scene, buttonAt(game.root, pointer.x, pointer.y));
}

function pressButton(scene, button) {
    runButtonScript(scene, button);
    runActions(scene);
}

function pointerMove(scene, pointer) {
    trackPointer(scene, pointer);
    if(isListening(scene.gameState)) {
        updatePlayer(scene);
    }
}

function pointerDown(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    if(isListening(game)) {
        jump(scene);
    }

    game.pressedButton = game.hoverButton;
    if(game.pressedButton != null) {
        game.pressedButton.setState("down");
    }
}

function pointerUp(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const pressed = game.pressedButton;
    game.pressedButton = null;
    if(pressed == null || pressed.removed) {
        return;
    }

    pressed.setState(pressed === game.hoverButton ? "over" : "up");
    if(pressed !== game.hoverButton) {
        return;
    }

    pressButton(scene, pressed);
    if(game.closed) {
        return;
    }

    game.hoverButton = null;
    trackPointer(scene, pointer);
}

function keyDown(scene, event) {
    const game = scene.gameState;
    if(event.keyCode !== SPACE) {
        return;
    }

    const listening = isListening(game);
    for(const key of SPACE_BUTTONS) {
        const button = findButton(game.root, key);
        if(button != null) {
            pressButton(scene, button);
            break;
        }
    }

    if(listening && !game.closed) {
        jump(scene);
    }
}

export class HydroHopperScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: ATLAS_KEY,
            paths: [`${ASSET_PATH}/hydro.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: DATA_KEY,
            paths: [`${ASSET_PATH}/hydroData.json`]
        });

        for(const font of FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const sound of SOUNDS) {
            if(!this.cache.audio.exists(soundKey(sound))) {
                this.load.audio(soundKey(sound), `${ASSET_PATH}/snd/${sound}.mp3`);
            }
        }
    }

    createContent() {
        if(hydroData == null) {
            setData(this.cache.json.get(DATA_KEY));
        }

        this.gameState = {
            scene: this,
            actionQueue: [],
            tickCount: 0,
            bodyChannels: colorChannels(this.getBodyColor()),
            mouseX: 0,
            mouseY: 0,
            hoverButton: null,
            pressedButton: null,
            tickAccumulator: 0,
            hydro: null,
            closed: false
        };

        // stageLayer
        const stageLayer = this.add.container(0, 0);

        // root
        const root = createRoot(this, stageLayer);
        this.gameState.root = root;

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            pointerMove(this, pointer);
        });

        this.input.on("pointerdown", (pointer) => {
            pointerDown(this, pointer);
        });

        this.input.on("pointerup", (pointer) => {
            pointerUp(this, pointer);
        });

        this.input.keyboard.addCapture([SPACE]);
        this.input.keyboard.on("keydown", (event) => {
            keyDown(this, event);
        });

        this.events.once("shutdown", () => {
            this.input.keyboard.removeCapture([SPACE]);
        });
        // All interactive events end here

        this.hideWorld();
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

        const tickTime = 1000 / hydroData.frameRate;
        game.tickAccumulator = Math.min(game.tickAccumulator + delta, tickTime * 5);

        while(game.tickAccumulator >= tickTime && !game.closed) {
            game.tickAccumulator -= tickTime;
            tickClips(this, game.root);
        }
    }
}
