import movieNames from "../../../gamedata/games/icefishing/movieNames.json";
import { playSound, startMovie } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { bigFishHit, crabHit, fishDrop, sharkDistance } from "./icefishingFish.js";
import { getWorm, hookEmptied, lineMask, lineScale, updateHook } from "./icefishingHook.js";
import * as menus from "./icefishingMenus.js";

export function startGame(scene, movieHolder) {
    startMovie(scene, movieHolder, {
        frames: createFrameScripts(scene),
        clipEvents: createClipEvents(scene),
        buttons: createButtonActions(scene),
        playSound: (name) => playSound(scene, name)
    }, { names: movieNames });
}

function startNewGame(scene, clip) {
    const state = scene.gameState;
    state.engine = clip;
    state.grayFishMode = scene.hasGrayRod();
    state.orangeFishTotal = 0;
    state.grayFishTotal = 0;
    clip.stop();
    clip.gotoAndStop(2);
}

function showTitle(scene, clip) {
    clip.stop();
    clip.child("start_screen.logo_title").load(scene.ui.loads.logo_title);
}

function showWormCan(scene) {
    find(scene, "oneup.obj.canOWorms").load(scene.ui.loads.canOWorms);
}

function startFishing(scene, clip) {
    const state = scene.gameState;
    const rules = scene.ui.rules;
    clip.stop();
    Object.assign(state, {
        isBigFishCaught: false,
        consecutiveFishCaught: 0,
        hasLostLife: false,
        gameRunning: true,
        icepoint: rules.icepoint,
        hookEmpty: true,
        hookPrevPos: mouseY(scene),
        hookCurrPos: mouseY(scene),
        hookisFalling: false,
        lives: rules.lives,
        level: 1,
        levelBlock: false,
        fishCaught: 0,
        sharkActive: false,
        crabActive: false,
        kickerLeftMove: false,
        kickerRightMove: false,
        lineisCut: false,
        timer: getTimer(scene),
        speedTimer: getTimer(scene),
        speed: rules.speed,
        lineExtra: state.grayFishMode ? rules.grayLineExtra : 0,
        linesCutByCrab: 0,
        iceboxArrayPos: 0,
        currentFish: 0,
        greyFishCaught: 0,
        jellyFishHitCount: 0,
        sharkLeftMove: false,
        sharkRightMove: false,
        groups: undefined
    });

    find(scene, "puffle").visible = false;
    const hook = find(scene, "hook");
    hook.isHit = false;
    hook.onEnterFrame = () => {
        updateHook(scene);
    };

    hook.events.mouseDown = () => {
        fishDrop(scene);
        getWorm(scene, 0);
    };
}

// TODO: stamps (snack attack, shock king, fishtastic, worm win, crab cuts...) are not tracked
function stopGame(scene, clip) {
    clip.stop();
}

function stopObject(clip) {
    clip.stop();
    clip.child("obj").stop();
}

function createFrameScripts(scene) {
    const playObject = (name) => {
        return () => {
            find(scene, name)?.play();
        };
    };

    return {
        "game:1": (clip) => startNewGame(scene, clip),
        "game:2": (clip) => showTitle(scene, clip),
        "game:33": () => showWormCan(scene),
        "game:36": () => find(scene, "fish2").play(),
        "game:38": (clip) => startFishing(scene, clip),
        "game:39": (clip) => stopGame(scene, clip),
        "instructionsPage:1": menus.setupInstructions,
        "startScreen:1": (clip) => menus.setupStartScreen(scene, clip),
        "startScreen:2": menus.setupInstructionsPage,
        "lineSnap:19": menus.resetToStart,
        "electricShock:16": (clip) => clip.parent?.gotoAndStop("empty"),
        "hook:1": menus.stopHidingHotspot,
        "hook:50": () => hookEmptied(scene),
        "penguinBody:19": menus.resetToStart,
        "penguinArm:19": menus.resetToStart,
        "icebox:1": menus.setupIcebox,
        "bigFishBody:1": menus.hideBigFishSpots,
        "bigFishApproach:249": playObject("fish2"),
        "bigFishApproach:311": playObject("fish7"),
        "bigFishApproach:489": playObject("fish4"),
        "bigFishApproach:769": () => find(scene, "bigFish")?.play(),
        "bigFish:165": (clip) => clip.child("obj")?.gotoAndStop(3),
        "bigFish:227": () => menus.gameOver(scene),
        "jellyfish:1": stopObject,
        "jellyfish:2": menus.startJelly,
        "jellyfish:160": (clip) => clip.child("obj")?.stop(),
        "canOfWorms:1": (clip) => hide(clip, "hotspot"),
        "shark:1": menus.stopHidingHotspot,
        "leftFin:2": () => menus.markSharkActive(scene),
        "leftFin:101": () => menus.releaseShark(scene, "Right"),
        "rightFin:2": () => menus.markSharkActive(scene),
        "rightFin:101": () => menus.releaseShark(scene, "Left"),
        "oneUpLabel:1": (clip) => setText(clip, "label", getLocaleText("ingame_1UP")),
        "oneUpText:11": menus.parkOneupText,
        "crab:148": () => playSound(scene, "snip"),
        "crab:149": () => crabHit(scene),
        "kickerBody:1": menus.stopHidingHotspot,
        "kicker:49": (clip) => clip.gotoAndPlay(1),
        "fish:1": stopObject,
        "fish:2": (clip) => clip.child("obj").play(),
        "fish:140": (clip) => clip.child("obj")?.stop(),
        "fishFlee:23": (clip) => menus.resetFlee(scene, clip),
        "grayFishFlee:23": (clip) => menus.resetFlee(scene, clip),
        "puffle:237": (clip) => menus.finishPuffle(scene, clip),
        "newWormPrompt:2": (clip) => setText(clip, "newWorm", getLocaleText("ingame_newworm")),
        "collectCoins:1": menus.setCollectLabel,
        "collectCoins:2": menus.setCollectLabel,
        "gameOver:1": (clip) => menus.setupWindow(clip, getLocaleText("ui_gameover")),
        "bigFishWindow:1": (clip) => menus.setupWindow(clip, getLocaleText("ingame_bigfish")),
        "bigFishEnding:110": (clip) => clip.child("arm")?.stop(),
        "bigFishEnding:133": (clip) => clip.child("arm")?.play(),
        "bigFishEnding:159": (clip) => clip.child("arm")?.stop()
    };
}

function moveAcross(scene, clip, name, step, limit, home) {
    const state = scene.gameState;
    const isShark = name.startsWith("shark");
    if(state[`${name}Move`] === true) {
        clip.x = clip.matrix[4] + step;
    }

    if(state[`${name}Move`] === true && isShark) {
        sharkDistance(scene, name);
    }

    const passed = step > 0 ? clip.matrix[4] > limit : clip.matrix[4] < limit;
    if(!passed) {
        return;
    }

    clip.x = home;
    state[`${name}Move`] = false;
    if(isShark) {
        state.sharkActive = false;
    }
}

function setGrayBigFishScore(scene, clip) {
    if(scene.gameState.grayFishMode) {
        setText(clip, "fishNum", `${menus.getGrayScore(scene)}\n${getLocaleText("ingame_bigfishscore")}\n`);
    }
}

function hideWithoutGray(scene, clip) {
    if(scene.gameState.grayFishMode === false) {
        clip.visible = false;
    }
}

function createClipEvents(scene) {
    const rules = scene.ui.rules;
    const sharkStep = rules.sharkSpeed;
    const kickerStep = rules.kickerSpeed;
    const grayLoad = { load: (clip) => hideWithoutGray(scene, clip) };
    const bigFishScore = { load: (clip) => setText(clip, "fishNum", menus.getBigFishScore(scene)) };
    const grayBigFishScore = { load: (clip) => setGrayBigFishScore(scene, clip) };

    return {
        chooser: { enterFrame: () => engineLoop(scene) },
        line: { enterFrame: () => lineScale(scene) },
        penguin: { enterFrame: () => pengCtrl(scene) },
        iceboxCount: { enterFrame: (clip) => updateIceboxCount(scene, clip) },
        bigFish: { enterFrame: (clip) => watchBigFish(scene, clip) },
        sharkLeft: { enterFrame: (clip) => moveAcross(scene, clip, "sharkLeft", sharkStep, 1500, -100) },
        sharkRight: { enterFrame: (clip) => moveAcross(scene, clip, "sharkRight", -sharkStep, -700, 1000) },
        kickerRight: { enterFrame: (clip) => moveAcross(scene, clip, "kickerRight", -kickerStep, -300, 1000) },
        kickerLeft: { enterFrame: (clip) => moveAcross(scene, clip, "kickerLeft", kickerStep, 1000, -300) },
        lineMask: { enterFrame: () => lineMask(scene) },
        gameOver: { load: menus.hideGameOver },
        grayRodParts: grayLoad,
        endingWormCan: { load: (clip) => clip.nextFrame() },
        grayBigFishWindow: grayBigFishScore,
        bigFishWindow: bigFishScore
    };
}

function pengCtrl(scene) {
    const state = scene.gameState;
    const penguin = find(scene, "penguin");
    const isHit = find(scene, "hook").isHit;
    if(penguin.frame < 10 && (isHit === true || isHit === false)) {
        penguin.gotoAndStop(getPenguinFrame(scene));
    }

    penguin.child("wormCan").gotoAndStop(state.lives < 1 ? 2 : 1);
}

function getPenguinFrame(scene) {
    if(find(scene, "hook").isHit === true) {
        return 3;
    }

    if(mouseY(scene) <= scene.gameState.icepoint) {
        return 1;
    }

    return 2;
}

function updateIceboxCount(scene, clip) {
    if(scene.gameState.fishCaught !== undefined) {
        setText(clip, "fishNum", String(scene.gameState.fishCaught));
    }
}

function watchBigFish(scene, clip) {
    if(clip.frame > 1 && find(scene, "hook").frame === 5) {
        bigFishHit(scene);
    }
}

function createButtonActions(scene) {
    const collect = {
        rollOver: (button) => button.parent?.child("collectCoins")?.gotoAndStop(2),
        rollOut: (button) => button.parent?.child("collectCoins")?.gotoAndStop(1)
    };

    return {
        wormCan: { release: () => getWorm(scene, 30) },
        exit: { release: () => menus.exitGame(scene) },
        collectCoins: Object.assign({ release: () => menus.finishGame(scene) }, collect),
        collectBigFishCoins: Object.assign({ release: () => menus.finishGame(scene, scene.ui.rules.coins.bigFish) }, collect)
    };
}

export function resetGameState(scene) {
    scene.gameState = {
        engine: null,
        startTime: performance.now(),
        grayFishMode: false,
        gameRunning: undefined,
        levelBlock: undefined,
        fishCaught: undefined,
        finished: false
    };
}

export function fillText(textId, values) {
    return values.reduce((text, value, i) => text.replace(`%${i}`, value), getLocaleText(textId));
}

function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

export function find(scene, path) {
    return scene.gameState.engine.child(path);
}

export function mouseY(scene) {
    return scene.gameState.engine.mouse.y;
}

export function hide(clip, path) {
    const target = clip.child(path);
    if(target != null) {
        target.visible = false;
    }
}

export function setText(clip, path, text) {
    const target = clip.child(path);
    if(target != null) {
        target.text = text;
    }
}

export function yOffset(amount) {
    return Math.random() * amount;
}

export function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}

function engineLoop(scene) {
    const state = scene.gameState;
    const rules = scene.ui.rules;
    if(state.fishCaught < rules.maxFish && state.levelBlock === false && state.gameRunning === true) {
        gameSpeed(scene);
    }

    for(const tip of rules.levelTips) {
        endOfLevel(scene, tip.level, tip.fish, getLocaleText(tip.tip));
    }

    const bigFish = find(scene, "bigFish");
    if(state.fishCaught === rules.maxFish && bigFish != null && bigFish.frame === 1) {
        find(scene, "bigFishApproach")?.play();
    }
}

function endOfLevel(scene, level, numberOfFish, tip) {
    const state = scene.gameState;
    if(state.fishCaught !== numberOfFish || state.level !== level) {
        return;
    }

    const puffle = find(scene, "puffle");
    puffle?.play();
    puffle.visible = true;
    setText(puffle, "obj.levelTip", tip);
    state.levelBlock = true;
}

export function levelUp(scene) {
    const state = scene.gameState;
    state.level++;
    state.speed -= scene.ui.rules.speedStep;
    state.levelBlock = false;
    find(scene, "puffle").visible = false;
}

function gameSpeed(scene) {
    const state = scene.gameState;
    state.speedTimer = getTimer(scene);
    if(state.speedTimer - state.timer >= state.speed) {
        state.timer = state.speedTimer;
        groupChoose(scene);
    }

    groupPlay(scene);
}

function groupChoose(scene) {
    const state = scene.gameState;
    const range = scene.ui.rules.levelGroups[state.level];
    if(range == null) {
        return;
    }

    state.groups = Math.floor(Math.random() * (range.last - range.first + 1)) + range.first;
}

function groupPlay(scene) {
    const group = scene.ui.groups[scene.gameState.groups];
    if(group == null) {
        return;
    }

    for(const { after, launch } of group) {
        launchAfter(scene, after, launch);
    }
}

function launchAfter(scene, delay, name) {
    const state = scene.gameState;
    const elapsed = state.speedTimer - state.timer;
    if(elapsed < delay || elapsed > delay + scene.ui.rules.chooseWindow) {
        return;
    }

    if(name.startsWith("kicker")) {
        launchKicker(scene, name);
        return;
    }

    if(canLaunch(scene, name)) {
        find(scene, name).play();
    }
}

function canLaunch(scene, name) {
    const state = scene.gameState;
    if(name === "oneup") {
        return state.lives < scene.ui.rules.lives;
    }

    if(name.startsWith("fin")) {
        return !state.sharkActive;
    }

    if(name.startsWith("crab")) {
        return !state.crabActive;
    }

    if(name.startsWith("grayfish")) {
        return state.fishCaught < scene.ui.rules.grayFishLimit && state.grayFishMode;
    }

    return true;
}

function launchKicker(scene, name) {
    const state = scene.gameState;
    if(state[`${name}Move`]) {
        return;
    }

    const kicker = find(scene, name);
    const range = scene.ui.rules.kickerY;
    kicker.child("obj").gotoAndStop(Math.round(Math.random() + 1));
    kicker.y = Math.random() * range.spread + range.base;
    state[`${name}Move`] = true;
}
