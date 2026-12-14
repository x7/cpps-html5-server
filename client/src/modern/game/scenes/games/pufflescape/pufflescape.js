import { tickClips, runActions, hitTarget, dispatchMouse, wantsHand } from "./pufflescapeClip.js";
import { runClock } from "./pufflescapeRuntime.js";
import { setupGame } from "./pufflescapeMain.js";
import { ASSET_KEY, ASSET_PATH, addLibrary, libraries, setConfig } from "./pufflescapeData.js";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { endMinigame, showRoom, startMinigame } from "../gameHelper.js";
import { SCENE_GAME_PUFFLE_SCAPE } from "../../sceneNames.js";

const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold", "BurbankSmallBold", "CCFaceFront", "cpCCComicrazy"];
const SOUNDS = [
    "GameplayIntro", "GameplayLoop", "FastGameplayLoop",
    "DoorOpen", "DoorUnlock", "PuffleFall", "PuffleOBunch", "PuffleOFinal", "PuffleOSingle", "ShowHint",
    "s1628", "s1659", "s1689", "s1724", "s1789"
];
const ATLASES = ["Main", "locale_en"];
const CAPTURE_KEYS = [32, 37, 38, 39, 40];

function isAutoButton(node) {
    return node != null && node.buttonMode && node.def?.labels?._up != null;
}

// MovieClips with buttonMode and _up/_over/_down labels act like buttons on their own
function buttonState(node, label) {
    if(isAutoButton(node) && !node.removed) {
        node.gotoAndStop(label);
    }
}

function setHover(scene, target) {
    const game = scene.gameState;
    // the old target can be gone after a frame change
    if(game.hoverTarget != null && !game.main.contains(game.hoverTarget)) {
        game.hoverTarget = null;
    }

    if(game.hoverTarget !== target) {
        const old = game.hoverTarget;
        game.hoverTarget = target;
        if(old != null) {
            buttonState(old, "_up");
            dispatchMouse(old, "mouseOut");
        }

        if(target != null) {
            buttonState(target, game.pressedTarget === target ? "_down" : "_over");
            dispatchMouse(target, "mouseOver");
        }

        runActions(scene);
    }

    const hand = wantsHand(target) || game.mouseCursor === "button";
    scene.input.setDefaultCursor(hand ? "pointer" : "default");
}

function pickTarget(scene) {
    const game = scene.gameState;

    return hitTarget(game.main, game.mouseX, game.mouseY);
}

function trackPointer(scene, pointer) {
    const game = scene.gameState;
    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    game.pointerSeen = true;
    setHover(scene, pickTarget(scene));
}

// flash picks the mouse target again every frame
function refreshHover(scene) {
    const game = scene.gameState;
    if(!game.pointerSeen || game.ended) {
        return;
    }

    setHover(scene, pickTarget(scene));
}

function pointerDown(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const target = game.hoverTarget;
    game.pressedTarget = target;
    if(target == null) {
        return;
    }

    buttonState(target, "_down");
    dispatchMouse(target, "mouseDown");
    runActions(scene);
}

function pointerUp(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const target = game.hoverTarget;
    const pressed = game.pressedTarget;
    game.pressedTarget = null;
    if(target == null) {
        return;
    }

    buttonState(target, "_over");
    dispatchMouse(target, "mouseUp");
    if(pressed === target && !target.removed) {
        dispatchMouse(target, "click");
    }

    runActions(scene);
    setHover(scene, pickTarget(scene));
}

// released off the canvas: let the drag joint go
function pointerUpOutside(scene) {
    const game = scene.gameState;
    game.pressedTarget = null;
    dispatchMouse(game.main, "mouseUp");
    runActions(scene);
}

function frameTick(scene) {
    const game = scene.gameState;
    tickClips(scene, game.main);
    refreshHover(scene);
}

export class PuffleScapeScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_SCAPE);
    }

    preloadContent() {
        if(libraries.Main != null) {
            return;
        }

        for(const name of ATLASES) {
            this.load.multiatlas(ASSET_KEY + name, `${ASSET_PATH}/atlas/${name}.json`, `${ASSET_PATH}/atlas/`);
            this.load.json(`${ASSET_KEY}data_${name}`, `${ASSET_PATH}/data/${name}.json`);
        }

        this.load.json(`${ASSET_KEY}config`, `${ASSET_PATH}/data/config.json`);

        for(const sound of SOUNDS) {
            this.load.audio(ASSET_KEY + sound, `${ASSET_PATH}/snd/${sound}.mp3`);
        }

        for(const font of FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: ASSET_KEY + font,
                paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
            });
        }
    }

    async createContent() {
        const { getMyPuffles, getPuffleBaseColour } = await import("../../../puffles/puffleHelper.js");
        if(libraries.Main == null) {
            for(const name of ATLASES) {
                addLibrary(name, this.cache.json.get(`${ASSET_KEY}data_${name}`));
            }

            setConfig(this.cache.json.get(`${ASSET_KEY}config`));
        }

        this.gameState = {
            scene: this,
            ownedStamps: this.sceneManager.getCurrentScene().client.getStamps(),
            puffleColours: getMyPuffles().map(getPuffleBaseColour),
            actionQueue: [],
            tickCount: 0,
            timers: new Set(),
            clock: 0,
            now: 0,
            fps: 45,
            nextFrameAt: 1000 / 45,
            keys: {},
            mouseX: 0,
            mouseY: 0,
            mouseCursor: "auto",
            hoverTarget: null,
            pressedTarget: null,
            pointerSeen: false,
            ended: false
        };

        // stageLayer
        const stageLayer = this.add.container(0, 0);

        // main
        setupGame(this.gameState, stageLayer);
        runActions(this);

        // All interactive events start here
        this.input.on("pointermove", (pointer) => {
            if(this.gameState.ended) {
                return;
            }

            trackPointer(this, pointer);
        });

        this.input.on("pointerdown", (pointer) => {
            if(this.gameState.ended) {
                return;
            }

            pointerDown(this, pointer);
        });

        this.input.on("pointerup", (pointer) => {
            if(this.gameState.ended) {
                return;
            }

            pointerUp(this, pointer);
        });

        this.input.on("pointerupoutside", () => {
            if(this.gameState.ended) {
                return;
            }

            pointerUpOutside(this);
        });

        this.input.keyboard.addCapture(CAPTURE_KEYS);
        this.input.keyboard.on("keydown", (event) => {
            this.gameState.keys[event.keyCode] = true;
        });

        this.input.keyboard.on("keyup", (event) => {
            this.gameState.keys[event.keyCode] = false;
        });

        // Event.DEACTIVATE clears the key bits
        const clearKeys = () => {
            this.gameState.keys = {};
        };

        this.game.events.on("blur", clearKeys);
        this.events.once("shutdown", () => {
            this.game.events.off("blur", clearKeys);
            this.input.keyboard.removeCapture(CAPTURE_KEYS);
        });
        // All interactive events end here

        startMinigame(this);
        this.sceneManager.sendToTop(SCENE_GAME_PUFFLE_SCAPE);
    }

    sendGameOver(score) {
        endMinigame(this, score);
    }

    closeGame() {
        this.input.setDefaultCursor("default");
        showRoom(this);

        this.sceneManager.stop(SCENE_GAME_PUFFLE_SCAPE);
    }

    update(time, delta) {
        if(this.gameState == null || this.gameState.ended) {
            return;
        }

        runClock(this.gameState, delta, () => {
            frameTick(this);
        });
    }
}
