import { playSound, stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText, resolvePath } from "../movie/moviePlayer.js";
import { spawning } from "./jetpackCollisions.js";
import { cloudDrift, smokeEmitter, smokeLoad, smokeMove, snowBall } from "./jetpackEffects.js";
import { buildMap, buildMap2 } from "./jetpackMap.js";
import { bonusText, checkLoadFrame, coinStamp, crashSceneFrame, createSounds, gameCompleteFrame, gameOverFrame, instructionsFrame, levelCompleteFrame, loadedFrame, menuFrame, messageDone, preloadFrame, startMusic, superBonusFrame, tallyCoins, tallyContinue, tallyFuel, tallyTotal, titleFrame } from "./jetpackMenus.js";
import { fuelGaugeEnterFrame, playerEnterFrame } from "./jetpackPlayer.js";
import { setupPuffle } from "./jetpackPuffle.js";

const CRASH_ROOMS = {
    1: [
        { before: 5, room: "BeachScene" },
        { before: 15, room: "DocksScene" },
        { before: Infinity, room: "TownScene" }
    ],
    2: [
        { before: 5, room: "TownScene" },
        { before: 17, room: "SnowFortsScene" },
        { before: Infinity, room: "PlazaScene" }
    ],
    3: [
        { before: 3, room: "PlazaScene" },
        { before: 4, room: "ForestScene" },
        { before: 9, room: "CoveScene" },
        { before: 18, room: "IceBergScene" },
        { before: Infinity, room: "SkiHillScene" }
    ]
};

const FINISH_ROOMS = { 1: "TownScene", 2: "PlazaScene", 3: "SkiHillScene" };

export function createScripts(scene) {
    return {
        frames: createFrameScripts(scene),
        clipEvents: createClipEvents(scene),
        buttons: createButtonActions(scene),
        ops: createOps(scene),
        playSound: (name) => playSound(scene, name)
    };
}

function levelFrame(scene, clip) {
    const state = scene.gameState;
    const game = state.myGame;
    clip.stop();
    stopMusic(scene);
    startMusic(scene);
    Object.assign(game, scene.ui.levelStarts[state.levelNum - 1]);
    state.levelFuel = game.levelFuel;
    named(clip, "background_mc").gotoAndStop(state.levelNum);

    const interFace = clip.attach("interFace", "interFace_mc", 5);
    Object.assign(game, scene.ui.grid);
    const messages = clip.attach("messages", "messages", 8);
    messages.x = 380;
    messages.y = 240;

    const player = game.mc.attach("player", "player_mc", 4);
    player.x = game.playerx;
    player.y = game.playery;
    game.halfScreenx = Math.trunc(game.screenx / 2);
    game.halfScreeny = Math.trunc(game.screeny / 2);
    buildMap(scene);
    buildMap2(scene);
    setupPuffle(scene);
    Object.assign(state, scene.ui.flight);
    state.prevPos = undefined;
    state.leftPad = false;
    state.haveStamp67 = false;
    player.onEnterFrame = () => playerEnterFrame(scene, player);
    named(interFace, "fuelGuage").onEnterFrame = (gauge) => fuelGaugeEnterFrame(scene, gauge);
    named(interFace, "lives_mc").onEnterFrame = (lives) => lives.gotoAndStop(state.lives);
    createSounds(scene);
}

function createFrameScripts(scene) {
    const state = () => scene.gameState;
    const wrap = (handler) => (clip) => handler(scene, clip);

    return {
        "root:1": wrap(titleFrame),
        "root:2": wrap(menuFrame),
        "root:4": wrap(preloadFrame),
        "root:9": wrap(checkLoadFrame),
        "root:34": wrap(loadedFrame),
        "root:56": wrap(levelFrame),
        "root:83": wrap(levelCompleteFrame),
        "root:87": () => {
            state().playerAlive = false;
        },
        "root:108": wrap(gameCompleteFrame),
        "root:112": wrap(superBonusFrame),
        "root:119": wrap(gameOverFrame),
        "titleScreen:1": (clip) => {
            named(clip, "localeTitle").gotoAndStop(1);
            clip.stop();
        },
        "instructions:2": wrap(instructionsFrame),
        "messages:74": wrap(messageDone),
        "messages:102": wrap(messageDone),
        "messages:134": (clip) => {
            clip.stop();
        },
        "gameOver:45": wrap(tallyCoins),
        "gameOver:60": (clip) => {
            tallyFuel(scene, clip);
            coinStamp(scene);
        },
        "gameOver:83": wrap(tallyTotal),
        "gameOver:107": wrap(tallyContinue),
        "levelComplete:45": wrap(tallyCoins),
        "levelComplete:60": wrap(tallyFuel),
        "levelComplete:83": (clip) => {
            coinStamp(scene);
            tallyTotal(scene, clip);
        },
        "superBonus:45": wrap(bonusText),
        "superBonus:60": wrap(bonusText),
        "superBonus:83": (clip) => {
            bonusText(scene, clip);
            named(clip, "labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
            named(clip, "totalCoinsText")?.setText(String(state().totalCoins));
        },
        "superBonus:107": (clip) => {
            bonusText(scene, clip);
            named(clip, "labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
            named(clip, "labelFinish")?.setText(getLocaleText("menu_finish", false));
            clip.stop();
        },
        "gameComplete:45": wrap(tallyCoins),
        "gameComplete:60": wrap(tallyFuel),
        "gameComplete:83": wrap(tallyTotal),
        "crashScene:1": crashSceneFrame
    };
}

function createClipEvents(scene) {
    return {
        clouds: {
            load: (clip) => clip.gotoAndStop(scene.gameState.myGame.clouds === true ? 1 : 2)
        },
        crashScene: {
            load: (clip) => showCrash(scene, clip)
        }
    };
}

function showCrash(scene, clip) {
    const crash = scene.gameState.gameOver;
    if(crash >= 1 && crash <= 9) {
        clip.gotoAndStop(crash);
    }
}

function createButtonActions(scene) {
    const finish = {
        release: () => finishFlight(scene)
    };
    const toMine = {
        release: () => endGame(scene, 2, "MineScene")
    };

    return {
        closeGame: {
            release: () => showWindow(scene)
        },
        leaveCrash: {
            release: () => crashOut(scene)
        },
        closeInstructions: {
            press: (clip) => clip.parent.gotoAndStop(1)
        },
        leaveGameOver: finish,
        leaveLevelComplete: toMine,
        leaveSuperBonus: toMine,
        leaveGameComplete: finish
    };
}

function createOps(scene) {
    const parentState = (clip) => rootOf(scene, clip, "_parent._parent._parent");

    return {
        puffleIdle: (clip, path) => {
            resolvePath(clip, path).vars.animating = false;
        },
        puffleSetup: (clip) => {
            clip.vars.animating = false;
        },
        explosionSound: (clip) => rootOf(scene, clip, "_parent._parent")?.explosion_sfx?.start(),
        smokeEmitter: (clip) => smokeEmitter(clip),
        smokeLoad: (clip) => smokeLoad(clip),
        smokeMove: (clip) => smokeMove(clip),
        pengRespawn: (clip) => {
            const state = parentState(clip);
            clip.stop();
            state.playerAlive = true;
            state.fuelTank = 100;
            state.gravity = state.startGravity;
            clip.gotoAndStop("spawn");
            clip.play();
        },
        pengUnblock: (clip) => {
            parentState(clip).block = false;
        },
        pengRecovered: (clip) => {
            parentState(clip).invisible = false;
            parentState(clip).block = false;
        },
        pengVisible: (clip) => {
            clip.stop();
            parentState(clip).invisible = false;
        },
        pengSpawning: (clip) => {
            named(clip, "control").onEnterFrame = () => spawning(scene);
        },
        pengAlive: (clip) => {
            parentState(clip).playerAlive = true;
        },
        pengReady: () => named(root(scene), "messages").gotoAndPlay("start"),
        followPlayer: (clip) => {
            clip.stop();
            clip.onEnterFrame = () => clip.gotoAndStop(named(scene.gameState.myGame.mc, "player_mc")?.frame);
        },
        snowBall: (clip, x, y, direction, limit) => snowBall(clip, x, y, direction, limit),
        attachHazard: (clip, exportName, name, depth) => named(scene.gameState.myGame.mc, "hazards_mc")?.attach(exportName, name, depth),
        cloudDrift: (clip, wrapX) => cloudDrift(scene, clip, wrapX),
        tallyFuel: (clip) => named(clip, "mask").scaleY = rootOf(scene, clip, "_parent._parent").fuelTank / 100,
        levelFrame: (clip) => clip.gotoAndStop(rootOf(scene, clip, "_parent").levelNum),
        maps: (clip, myMap, myMap2) => {
            clip.vars.myMap = structuredClone(myMap);
            clip.vars.myMap2 = structuredClone(myMap2);
        }
    };
}

export function rootOf(scene, clip, path) {
    const target = resolvePath(clip, path);
    if(target !== root(scene)) {
        return null;
    }

    return scene.gameState;
}

export function resetGameState(scene) {
    scene.gameState = {
        startTime: performance.now(),
        intervals: [],
        stamps: []
    };
}

export function runIntervals(scene) {
    const now = getTimer(scene);
    for(const interval of scene.gameState.intervals) {
        if(now >= interval.next) {
            interval.next = now + interval.delay;
            interval.callback();
        }
    }
}

export function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

export function root(scene) {
    return scene.movie.root;
}

export function named(clip, path) {
    if(clip == null) {
        return null;
    }

    return clip.child(path);
}

export function sendStamp(scene, id) {
    // TODO: stamps are not saved anywhere yet
    scene.gameState.stamps.push(id);
}

export function setInterval(scene, callback, delay) {
    scene.gameState.intervals.push({ callback: callback, delay: delay, next: getTimer(scene) + delay });
}

export function moveBy(clip, x, y) {
    clip.x += x;
    clip.y += y;
}

function showWindow(scene) {
    scene.sendGameOver(scene.gameState?.totalCoins ?? 0);
}

function endGame(scene, midGame, room) {
    const state = scene.gameState;
    const total = state.totalCoins ?? 0;
    const coins = state.coins ?? 0;
    let mode = midGame;
    if(state.levelNum > 1 && mode < 1) {
        mode = 1;
    }

    const scores = [total + coins, coins];
    scene.sendGameOver(scores[mode] ?? total, room);
}

function getCrashRoom(state) {
    const crash = CRASH_ROOMS[state.levelNum]?.find(({ before }) => state.hazardTileX < before);

    return crash?.room ?? "MineScene";
}

function crashOut(scene) {
    endGame(scene, 0, getCrashRoom(scene.gameState));
}

function finishFlight(scene) {
    endGame(scene, 2, FINISH_ROOMS[scene.gameState.levelNum] ?? "MineScene");
}
