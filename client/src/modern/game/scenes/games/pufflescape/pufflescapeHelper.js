import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { wrapText } from "../../../../../shared/game/scenes/games/timeline/flashText.js";
import { DisplayClip } from "./player/displayClip.js";
import { findTarget, showsHand } from "./player/displayMouse.js";
import { runActions, tickDisplay } from "./player/displayPlayer.js";
import { addLibrary, ASSET_KEY, ASSET_PATH, libraries, setConfig } from "./pufflescapeData.js";
import { CLIP_SETUPS } from "./pufflescapeSetups.js";

const ATLASES = ["Main", "locale_en"];
const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold", "BurbankSmallBold", "CCFaceFront", "cpCCComicrazy"];
const SOUNDS = [
    "GameplayIntro", "GameplayLoop", "FastGameplayLoop",
    "DoorOpen", "DoorUnlock", "PuffleFall", "PuffleOBunch", "PuffleOFinal", "PuffleOSingle", "ShowHint",
    "s1628", "s1659", "s1689", "s1724", "s1789"
];

export function preloadGame(scene) {
    if(libraries.Main != null) {
        return;
    }

    for(const name of ATLASES) {
        scene.load.multiatlas(ASSET_KEY + name, `${ASSET_PATH}/atlas/${name}.json`, `${ASSET_PATH}/atlas/`);
        scene.load.json(`${ASSET_KEY}data_${name}`, `${ASSET_PATH}/data/${name}.json`);
    }

    scene.load.json(`${ASSET_KEY}config`, `${ASSET_PATH}/data/config.json`);
    for(const sound of SOUNDS) {
        scene.load.audio(ASSET_KEY + sound, `${ASSET_PATH}/snd/${sound}.mp3`);
    }

    for(const font of FONTS) {
        scene.assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: ASSET_KEY + font,
            paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
        });
    }
}

export function prepareTimeline(scene) {
    const { json } = scene.cache;
    if(libraries.Main == null) {
        for(const name of ATLASES) {
            addLibrary(name, json.get(`${ASSET_KEY}data_${name}`));
        }

        setConfig(json.get(`${ASSET_KEY}config`));
    }

    scene.timeline = { data: libraries.Main, wrapText: wrapText, clipSetups: CLIP_SETUPS };
}

function setButtonState(target, label) {
    if(target.buttonMode && target.definition.labels._up != null && !target.removed) {
        target.gotoAndStop(label);
    }
}

function emitMouse(target, type) {
    const clip = target instanceof DisplayClip ? target : target.parent;
    clip?.emit(type, target);
}

function leaveTarget(target) {
    setButtonState(target, "_up");
    emitMouse(target, "mouseOut");
}

function enterTarget(target, label) {
    setButtonState(target, label);
    emitMouse(target, "mouseOver");
}

function changeHover(scene, target) {
    const game = scene.gameState;
    const lastTarget = game.main.contains(game.hoverTarget) ? game.hoverTarget : null;
    game.hoverTarget = target;
    if(lastTarget === target) {
        return;
    }

    if(lastTarget != null) {
        leaveTarget(lastTarget);
    }

    if(target != null) {
        enterTarget(target, game.pressedTarget === target ? "_down" : "_over");
    }

    runActions(scene);
}

function refreshHover(scene) {
    const game = scene.gameState;
    const target = findTarget(game.main, game.mouseX, game.mouseY);
    changeHover(scene, target);
    scene.input.setDefaultCursor(showsHand(target) || game.handCursor ? "pointer" : "default");
}

export function trackPointer(scene, pointer) {
    const game = scene.gameState;
    if(game.ended) {
        return;
    }

    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    game.pointerSeen = true;
    refreshHover(scene);
}

export function pressTarget(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const target = game.hoverTarget;
    game.pressedTarget = target;
    if(game.ended || target == null) {
        return;
    }

    setButtonState(target, "_down");
    emitMouse(target, "mouseDown");
    runActions(scene);
}

export function releaseTarget(scene, pointer) {
    const game = scene.gameState;
    trackPointer(scene, pointer);
    const { hoverTarget, pressedTarget } = game;
    game.pressedTarget = null;
    if(game.ended || hoverTarget == null) {
        return;
    }

    setButtonState(hoverTarget, "_over");
    emitMouse(hoverTarget, "mouseUp");
    if(pressedTarget === hoverTarget && !hoverTarget.removed) {
        emitMouse(hoverTarget, "click");
    }

    runActions(scene);
    refreshHover(scene);
}

export function releaseOutside(scene) {
    const game = scene.gameState;
    if(game.ended) {
        return;
    }

    game.pressedTarget = null;
    game.main.emit("mouseUp");
    runActions(scene);
}

export function updateFrame(scene) {
    const game = scene.gameState;
    tickDisplay(scene);
    if(game.pointerSeen && !game.ended) {
        refreshHover(scene);
    }
}
