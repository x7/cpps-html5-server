import { playSound, stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText, resolvePath } from "../movie/moviePlayer.js";
import { spawning } from "./jetpackCollisions.js";
import { cloudDrift, smokeEmitter, smokeLoad, smokeMove, snowBall } from "./jetpackEffects.js";
import { buildHazards, buildTiles } from "./jetpackMap.js";
import { bonusText, checkLoadFrame, coinStamp, crashSceneFrame, createSounds, gameCompleteFrame, gameOverFrame, instructionsFrame, levelCompleteFrame, loadedFrame, menuFrame, messageDone, preloadFrame, startMusic, superBonusFrame, tallyCoins, tallyContinue, tallyFuel, tallyTotal, titleFrame } from "./jetpackMenus.js";
import { fuelGaugeEnterFrame, playerEnterFrame } from "./jetpackPlayer.js";
import { setupPuffle } from "./jetpackPuffle.js";
import { recordEvent } from "../../../minigames/gameRecorder.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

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

function createWorld(scene, clip) {
    const grid = scene.ui.grid;
    const start = scene.ui.levelStarts[scene.gameState.levelNum - 1];

    return {
        clip: clip,
        startX: start.startX,
        startY: start.startY,
        hasClouds: start.hasClouds,
        tileSize: grid.tileSize,
        visibleColumns: grid.visibleColumns,
        visibleRows: grid.visibleRows,
        hazardTileSize: grid.hazardTileSize,
        visibleHazardColumns: grid.visibleHazardColumns,
        visibleHazardRows: grid.visibleHazardRows,
        screenWidth: grid.screenWidth,
        screenHeight: grid.screenHeight,
        halfScreenWidth: Math.trunc(grid.screenWidth / 2),
        halfScreenHeight: Math.trunc(grid.screenHeight / 2)
    };
}

function levelFrame(scene, clip) {
    const state = scene.gameState;
    clip.stop();
    recordEvent("level", state.levelNum);
    stopMusic(scene);
    startMusic(scene);
    state.world = createWorld(scene, state.world.clip);
    state.levelFuel = scene.ui.levelStarts[state.levelNum - 1].levelFuel;
    clip.child("background_mc").gotoAndStop(state.levelNum);

    const interFace = clip.attach("interFace", "interFace_mc", 5);
    const messages = clip.attach("messages", "messages", 8);
    messages.x = 380;
    messages.y = 240;

    const world = state.world;
    const player = world.clip.attach("player", "player_mc", 4);
    player.x = world.startX;
    player.y = world.startY;
    buildTiles(scene);
    buildHazards(scene);
    setupPuffle(scene);
    Object.assign(state, scene.ui.flight);
    state.hasLeftPad = false;
    state.earnedLiftOff = false;
    player.onEnterFrame = () => playerEnterFrame(scene, player);
    interFace.child("fuelGuage").onEnterFrame = (gauge) => fuelGaugeEnterFrame(scene, gauge);
    interFace.child("lives_mc").onEnterFrame = (lives) => lives.gotoAndStop(state.lives);
    createSounds(scene);
}

function createFrameScripts(scene) {
    return {
        "root:1": (clip) => titleFrame(scene, clip),
        "root:2": (clip) => menuFrame(clip),
        "root:4": (clip) => preloadFrame(scene, clip),
        "root:9": (clip) => checkLoadFrame(scene, clip),
        "root:34": (clip) => loadedFrame(scene, clip),
        "root:56": (clip) => levelFrame(scene, clip),
        "root:83": (clip) => levelCompleteFrame(scene, clip),
        "root:87": () => {
            scene.gameState.playerAlive = false;
        },
        "root:108": (clip) => gameCompleteFrame(scene, clip),
        "root:112": (clip) => superBonusFrame(scene, clip),
        "root:119": (clip) => gameOverFrame(scene, clip),
        "titleScreen:1": (clip) => {
            clip.child("localeTitle").gotoAndStop(1);
            clip.stop();
        },
        "instructions:2": (clip) => instructionsFrame(clip),
        "messages:74": (clip) => messageDone(scene, clip),
        "messages:102": (clip) => messageDone(scene, clip),
        "messages:134": (clip) => {
            clip.stop();
        },
        "gameOver:45": (clip) => tallyCoins(scene, clip),
        "gameOver:60": (clip) => {
            tallyFuel(scene, clip);
            coinStamp(scene);
        },
        "gameOver:83": (clip) => tallyTotal(scene, clip),
        "gameOver:107": (clip) => tallyContinue(scene, clip),
        "levelComplete:45": (clip) => tallyCoins(scene, clip),
        "levelComplete:60": (clip) => tallyFuel(scene, clip),
        "levelComplete:83": (clip) => {
            coinStamp(scene);
            tallyTotal(scene, clip);
        },
        "superBonus:45": (clip) => bonusText(clip),
        "superBonus:60": (clip) => bonusText(clip),
        "superBonus:83": (clip) => {
            bonusText(clip);
            clip.child("labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
            clip.child("totalCoinsText")?.setText(String(scene.gameState.totalCoins));
        },
        "superBonus:107": (clip) => {
            bonusText(clip);
            clip.child("labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
            clip.child("labelFinish")?.setText(getLocaleText("menu_finish", false));
            clip.stop();
        },
        "gameComplete:45": (clip) => tallyCoins(scene, clip),
        "gameComplete:60": (clip) => tallyFuel(scene, clip),
        "gameComplete:83": (clip) => tallyTotal(scene, clip),
        "crashScene:1": crashSceneFrame
    };
}

function createClipEvents(scene) {
    return {
        clouds: {
            load: (clip) => clip.gotoAndStop(scene.gameState.world.hasClouds === true ? 1 : 2)
        },
        crashScene: {
            load: (clip) => showCrash(scene, clip)
        }
    };
}

function showCrash(scene, clip) {
    const crash = scene.gameState.crashScene;
    if(crash >= 1 && crash <= 9) {
        clip.gotoAndStop(crash);
    }
}

function createButtonActions(scene) {
    return {
        closeGame: {
            release: () => scene.sendGameOver(scene.gameState?.totalCoins ?? 0)
        },
        leaveCrash: {
            release: () => leaveAfterCrash(scene)
        },
        closeInstructions: {
            press: (clip) => clip.parent.gotoAndStop(1)
        },
        leaveGameOver: {
            release: () => finishFlight(scene)
        },
        leaveLevelComplete: {
            release: () => endGame(scene, true, "MineScene")
        },
        leaveSuperBonus: {
            release: () => endGame(scene, true, "MineScene")
        },
        leaveGameComplete: {
            release: () => finishFlight(scene)
        }
    };
}

function getPlayerState(scene, clip) {
    return rootOf(scene, clip, "_parent._parent._parent");
}

function createOps(scene) {
    return {
        puffleIdle: (clip, path) => {
            resolvePath(clip, path).vars.animating = false;
        },
        puffleSetup: (clip) => {
            clip.vars.animating = false;
        },
        explosionSound: (clip) => rootOf(scene, clip, "_parent._parent")?.sounds?.explosion.start(),
        smokeEmitter: smokeEmitter,
        smokeLoad: smokeLoad,
        smokeMove: smokeMove,
        pengRespawn: (clip) => {
            const state = getPlayerState(scene, clip);
            clip.stop();
            state.playerAlive = true;
            state.fuelTank = 100;
            state.gravity = state.startGravity;
            clip.gotoAndStop("spawn");
            clip.play();
        },
        pengUnblock: () => {},
        pengRecovered: (clip) => {
            getPlayerState(scene, clip).isInvulnerable = false;
        },
        pengVisible: (clip) => {
            clip.stop();
            getPlayerState(scene, clip).isInvulnerable = false;
        },
        pengSpawning: (clip) => {
            clip.child("control").onEnterFrame = () => spawning(scene);
        },
        pengAlive: (clip) => {
            getPlayerState(scene, clip).playerAlive = true;
        },
        pengReady: () => scene.movie.root.child("messages").gotoAndPlay("start"),
        followPlayer: (clip) => {
            clip.stop();
            clip.onEnterFrame = () => clip.gotoAndStop(scene.gameState.world.clip.child("player_mc")?.frame);
        },
        snowBall: snowBall,
        attachHazard: (clip, exportName, name, depth) => scene.gameState.world.clip.child("hazards_mc")?.attach(exportName, name, depth),
        cloudDrift: (clip, wrapX) => cloudDrift(scene, clip, wrapX),
        tallyFuel: (clip) => {
            clip.child("mask").scaleY = rootOf(scene, clip, "_parent._parent").fuelTank / 100;
        },
        levelFrame: (clip) => clip.gotoAndStop(rootOf(scene, clip, "_parent").levelNum),
        maps: (clip, tileMap, hazardMap) => {
            clip.vars.tileMap = structuredClone(tileMap);
            clip.vars.hazardMap = structuredClone(hazardMap);
        }
    };
}

export function rootOf(scene, clip, path) {
    if(resolvePath(clip, path) !== scene.movie.root) {
        return null;
    }

    return scene.gameState;
}

export function resetGameState(scene) {
    scene.gameState = {
        startTime: performance.now(),
        invulnerableUntil: null
    };
}

export function endInvulnerability(scene) {
    const state = scene.gameState;
    if(state.invulnerableUntil == null || getTimer(scene) < state.invulnerableUntil) {
        return;
    }

    state.invulnerableUntil = null;
    state.isInvulnerable = false;
}

export function getTimer(scene) {
    return performance.now() - scene.gameState.startTime;
}

export function moveBy(clip, x, y) {
    clip.x += x;
    clip.y += y;
}

function endGame(scene, isFinished, room) {
    const state = scene.gameState;
    const totalCoins = state.totalCoins ?? 0;
    const coins = state.coins ?? 0;
    if(isFinished) {
        scene.sendGameOver(totalCoins, room);
        return;
    }

    if(state.levelNum > 1) {
        scene.sendGameOver(coins, room);
        return;
    }

    if(totalCoins > 0) {
        trackEarned("crash", coins);
    }

    scene.sendGameOver(totalCoins + coins, room);
}

function getCrashRoom(state) {
    const rooms = CRASH_ROOMS[state.levelNum];
    if(rooms == null) {
        return "MineScene";
    }

    for(const crashRoom of rooms) {
        if(state.hazardTileX < crashRoom.before) {
            return crashRoom.room;
        }
    }

    return "MineScene";
}

function leaveAfterCrash(scene) {
    endGame(scene, false, getCrashRoom(scene.gameState));
}

function finishFlight(scene) {
    endGame(scene, true, FINISH_ROOMS[scene.gameState.levelNum] ?? "MineScene");
}
