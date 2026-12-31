import { DisplayClip } from "./player/displayClip.js";
import { findTarget, showsHand } from "./player/displayMouse.js";
import { runActions, tickDisplay } from "./player/displayPlayer.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { wrapText } from "../../../../../shared/game/scenes/games/timeline/flashText.js";
import { getTime } from "./pufflescapeHud.js";
import { CLIP_SETUPS } from "./pufflescapeLevel.js";
import { showFinalScore, showWinScore } from "./pufflescapeWinScreen.js";
import { earnStamp } from "../../../../../shared/game/minigames/gameStamps.js";
import { trackEarned } from "../../../../../shared/game/minigames/gameTracker.js";

const LEVELS_PER_SET = 8;
const NORMAL_SETS = [0, 16, 32];
const CHALLENGE_SETS = [8, 24, 40];

const ATLASES = ["Main", "locale_en"];
const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold", "BurbankSmallBold", "CCFaceFront", "cpCCComicrazy"];
const SOUNDS = [
    "GameplayIntro", "GameplayLoop", "FastGameplayLoop",
    "DoorOpen", "DoorUnlock", "PuffleFall", "PuffleOBunch", "PuffleOFinal", "PuffleOSingle", "ShowHint",
    "s1628", "s1659", "s1689", "s1724", "s1789"
];

export const ASSET_KEY = "pufflescape_";
export const ASSET_PATH = "/modern/assets/games/pufflescape";
export const libraries = {};
export const config = { locale: {}, levels: [], acts: [] };

const CLASS_PREFIX = "com.clubpenguin.games.collisioncourse.";
const BACKUP_FONTS = { BurbankSmallBold: "cpBurbankSmallBold" };

export function preloadGame(scene) {
    if(scene.textures.exists(`${ASSET_KEY}Main`)) {
        return;
    }

    for(const name of ATLASES) {
        scene.load.multiatlas(ASSET_KEY + name, `${ASSET_PATH}/atlas/${name}.json`, `${ASSET_PATH}/atlas/`);
        scene.load.json(`${ASSET_KEY}data_${name}`, `${ASSET_PATH}/data/${name}.json`);
    }

    scene.load.json(`${ASSET_KEY}config`, `${ASSET_PATH}/data/config.json`);
    for(const sound of SOUNDS) {
        scene.load.audio(ASSET_KEY + sound, `${ASSET_PATH}/sound/${sound}.mp3`);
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

function getFontFamily(font) {
    const fonts = [font, BACKUP_FONTS[font]].filter((name) => name != null);

    return fonts.map((name) => ASSET_KEY + name).join(", ");
}

export function addLibrary(name, data) {
    for(const clip of Object.values(data.clips)) {
        clip.frameStates = clip.states.flatMap(([count, entries]) => Array(count).fill(entries));
    }

    for(const text of Object.values(data.texts)) {
        text.font = getFontFamily(text.font);
    }

    const symbols = {};
    const classNames = {};
    for(const [className, key] of Object.entries(data.symbols)) {
        const shortName = className.replace(CLASS_PREFIX, "");
        symbols[shortName] = String(key);
        classNames[key] = shortName;
    }

    libraries[name] = { ...data, texts: { dynamic: data.texts }, symbols: symbols, classNames: classNames, atlasKey: ASSET_KEY + data.atlas };
}

function setConfig({ locale, acts }) {
    config.locale = locale;
    config.acts = acts;
    config.levels = acts.flatMap((act) => act.levels);
}

export function localize(key) {
    return config.locale[key] ?? key;
}

export function newPart(game, name, library = libraries.Main) {
    return new DisplayClip(game.scene, null, library.symbols[name], library);
}

export function newEmptyClip(game) {
    return new DisplayClip(game.scene, null, "empty", libraries.Main);
}

export function newLevelRoot(game, levelName) {
    return new DisplayClip(game.scene, null, "root", libraries[levelName]);
}

export function placePart(clip, x, y, scale = 1) {
    clip.x = x;
    clip.y = y;
    clip.scaleX = scale;
    clip.scaleY = scale;
}

export function makeButton(clip, onClick) {
    clip.buttonMode = true;
    clip.mouseChildren = false;
    clip.stop();
    clip.on("click", onClick);
}

export function showScreen(game, screen) {
    const { clip } = screen;
    game.main.attachClip(clip);
    clip.mouseEnabled = true;
    clip.mouseChildren = true;
    clip.visible = true;
    screen.shown = true;
    clip.gotoAndPlay("start");
}

export function updateLevelScore(game) {
    const { name, startTime, isChallenge, collectedCount, collectedHardCount, totalCollectables } = game.currentLevel;
    const countdown = isChallenge ? 3000 : 0;
    updateScore(game, name, {
        normalCollectables: collectedCount,
        totalNormalCollectables: totalCollectables,
        hardCollectable: collectedHardCount === 1,
        timeToComplete: getTime(game) - startTime - countdown
    });
}

export function updateScore(game, name, score) {
    const { levelIcons, levelSelect } = game.ui;
    const showScore = name === "LevelFinal1" ? showFinalScore : showWinScore;
    levelIcons[name].updateScore(score);
    game.scene.saveLevel(name, levelIcons[name].score);
    showScore(game, score);
    earnLevelStamps(game, score);

    const coins = countCoins(Object.values(levelIcons));
    trackEarned("level", coins - (levelSelect.coins ?? 0));
    levelSelect.coins = coins;
}

function earnLevelStamps({ currentLevel, ui }, { normalCollectables, totalNormalCollectables, hardCollectable }) {
    if(!currentLevel.isChallenge && hardCollectable) {
        earnStamp(427);
    }

    if(currentLevel.isChallenge && normalCollectables === totalNormalCollectables) {
        earnStamp(430);
    }

    if(currentLevel.isChallenge && normalCollectables > 0) {
        earnStamp(429);
    }

    const icons = Object.values(ui.levelIcons);
    if(NORMAL_SETS.some((first) => isSetFinished(icons, first))) {
        earnStamp(428);
    }

    if(CHALLENGE_SETS.some((first) => isSetFinished(icons, first))) {
        earnStamp(431);
    }
}

function isSetFinished(icons, first) {
    return icons.slice(first, first + LEVELS_PER_SET).every(({ score }) => score.normalCollectables === score.totalNormalCollectables);
}

function countCoins(icons) {
    let coins = 0;
    for(const { isChallenge, earned } of icons) {
        const bonus = isChallenge ? 3 : 1;
        const hardCoins = earned.hardCollectable ? 75 : 0;
        coins += (earned.normalCollectables * 15 + hardCoins) * bonus;
    }

    return coins;
}
