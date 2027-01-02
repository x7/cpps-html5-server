import Phaser from "phaser";
import levelData from "../../../gamedata/games/astrobarrier/levels.json";
import { hideMessage, playSound, showEndScreen, showMessage, showScreen, updateHud } from "./astrobarrierHelper.js";
import { recordMotion, restoreMotion, smoothMotion, getPathTicks, buildLevel, findTarget, hitTargets, overlaps, positionTarget, updateTargets } from "./astrobarrierTargets.js";
import { fireShot, moveShip, moveShot, moveTurretShot, setupWeapons, stopShot, updateTurret } from "./astrobarrierWeapons.js";
import { checkMember } from "../../../membership/membership.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { recordEvent, recordStep } from "../../../minigames/gameRecorder.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const MEMBER_LEVEL = 5;
const EXPERT_LEVEL = "secret2-10";
const EXPERT_HITS = 5;

const PERFECT_STAMPS = {
    5: { stamp: 52, shots: 15 },
    10: { stamp: 57, shots: 32 },
    20: { stamp: 58, shots: 71 },
    30: { stamp: 60, shots: 112 }
};

const { levels } = levelData;
const FRAME_DURATION = 1000 / 24;
const SKIP_KEYS = ["one", "two", "three"];
const isPressed = Phaser.Input.Keyboard.JustDown;

function newGameState() {
    return {
        level: 1,
        displayLevel: 1,
        levelId: "level1",
        lives: 2,
        score: 0,
        savedScore: 0,
        levelsStarted: 1,
        totalShots: 0,
        extraLives: 0,
        hasRestarted: false,
        foundSecret: false,
        secretSet: 0,
        shots: 8,
        hitsNeeded: 4,
        ammo: 8,
        hits: 0,
        shipX: 200,
        shipDestroyed: false,
        levelCleared: false,
        screen: "playing",
        message: "",
        messageTimer: 0
    };
}

export function startGame(scene) {
    playSound(scene, "startgame", 0.5);
    recordEvent("start");
    scene.gameState = newGameState();
    scene.shot = { flying: false, x: 0, y: 0 };
    scene.turretShot = { flying: false, x: 0, y: 0 };
    scene.unplayedTime = 0;

    showScreen(scene, "game");
    enterLevel(scene, scene.gameState.levelId);
}

function enterLevel(scene, id) {
    const { gameState } = scene;
    const level = levels.find((entry) => entry.id === id);
    scene.level = level;
    Object.assign(gameState, {
        levelId: id,
        shots: level.shots,
        ammo: level.shots,
        hitsNeeded: level.hits,
        hits: 0,
        levelCleared: false,
        shipDestroyed: false,
        shipX: 200,
        displayLevel: gameState.level,
        screen: level.introText != null ? "intro" : "playing"
    });

    buildLevel(scene, level);
    setupWeapons(scene, level);
    updateHud(scene);
    scene.hudEnter.visible = level.introText != null;
    hideMessage(scene);
    if(level.introText != null) {
        showMessage(scene, level.introText, false);
    }
}

function resetLevel(scene) {
    const { gameState } = scene;
    gameState.score = gameState.savedScore;
    gameState.lives--;
    gameState.hasRestarted = true;
    enterLevel(scene, gameState.levelId);
}

export function advanceLevel(scene) {
    const { gameState } = scene;
    gameState.level++;
    gameState.levelsStarted++;
    gameState.savedScore = gameState.score;

    if(gameState.secretSet === 0 && gameState.level > 40) {
        winGame(scene);
        return;
    }

    enterLevel(scene, getNextLevelId(gameState));
}

function getNextLevelId(gameState) {
    const { level, secretSet } = gameState;
    if(secretSet === 0) {
        const hasIntro = levels.some((entry) => entry.id === `intro${level}`);

        return hasIntro ? `intro${level}` : `level${level}`;
    }

    if(level <= 10) {
        return `secret${secretSet}-${level}`;
    }

    gameState.secretSet = 0;
    if(secretSet === 1) {
        earnStamp(56);
        gameState.level = 16;

        return "intro16";
    }

    gameState.level = 31;

    return "level31";
}

function enterSecretLevels(scene, secretSet) {
    const { gameState } = scene;
    gameState.savedScore = gameState.score;
    gameState.level = 1;
    gameState.secretSet = secretSet;

    playSound(scene, "orangeSwitch", 0.5);
    enterLevel(scene, `secret${secretSet}-1`);
}

function jumpToLevel(scene, level) {
    scene.gameState.level = level;
    scene.gameState.levelsStarted = level;
    enterLevel(scene, `level${level}`);
}

function winGame(scene) {
    scene.gameState.score += scene.gameState.lives * 50;
    trackEarned("life", scene.gameState.lives * 50, scene.gameState.lives);
    playSound(scene, "win", 1);
    showEndScreen(scene, "You Win!");
}

function loseGame(scene) {
    playSound(scene, "gameOver", 1);
    showEndScreen(scene, "Game Over");
}

function hitSecret(scene, sprite, secretSet) {
    const secret = findTarget(scene, "secret");
    if(secret == null || !secret.visible || !overlaps(sprite, secret.sprite)) {
        return false;
    }

    enterSecretLevels(scene, secretSet);

    return true;
}

function checkShot(scene) {
    if(!scene.shot.flying) {
        return;
    }

    const isBlocked = hitTargets(scene, scene.bullet);
    if(hitSecret(scene, scene.bullet, 1)) {
        scene.gameState.foundSecret = true;
        return;
    }

    if(isBlocked) {
        stopShot(scene);
    }
}

function checkTurretShot(scene) {
    const { turretShot, turretBullet, ship, gameState } = scene;
    if(!turretShot.flying) {
        return;
    }

    const isBlocked = hitTargets(scene, turretBullet);
    if(hitSecret(scene, turretBullet, 2)) {
        earnStamp(54);
        return;
    }

    const isShipHit = !gameState.shipDestroyed && overlaps(turretBullet, ship);
    turretShot.flying = !isBlocked && !isShipHit;
    if(isShipHit) {
        destroyShip(scene);
    }
}

function destroyShip(scene) {
    if(scene.gameState.lives <= 0) {
        loseGame(scene);
        return;
    }

    scene.gameState.shipDestroyed = true;
    scene.ship.setFrame("astrobarrier/ship2");
    playSound(scene, "gunSplode", 0.5);
    showRestart(scene, "Ship destroyed.\nRestarting Level...");
}

function showRestart(scene, text) {
    const { gameState } = scene;
    gameState.screen = "message";
    gameState.message = "restart";
    gameState.messageTimer = 57;
    showMessage(scene, text, false);
}

function earnLevelStamps({ level, levelsStarted, totalShots, hasRestarted }) {
    if(level !== levelsStarted) {
        return;
    }

    if(level === 5) {
        earnStamp(51);
    }

    if(level === 40) {
        earnStamp(53);
    }

    const perfect = PERFECT_STAMPS[level];
    if(perfect != null && totalShots <= perfect.shots && !hasRestarted) {
        earnStamp(perfect.stamp);
    }
}

function finishExpertLevels(scene) {
    if(scene.gameState.foundSecret && scene.gameState.levelsStarted === 45) {
        earnStamp(62);
    }

    earnStamp(59);
    winGame(scene);
}

function clearLevel(scene) {
    const { gameState } = scene;
    earnLevelStamps(gameState);
    gameState.levelCleared = true;
    gameState.screen = "message";

    if(gameState.ammo > 0) {
        gameState.score += gameState.ammo * 10;
        trackEarned("ammo", gameState.ammo * 10, gameState.ammo);
        gameState.ammo = 0;
        playSound(scene, "levelDone", 0.6);
    }

    const scoreText = `Current Score\n\n${gameState.score}`;
    if(gameState.level === MEMBER_LEVEL && gameState.levelsStarted === MEMBER_LEVEL) {
        gameState.message = "member";
        showMessage(scene, scoreText, true);

        return;
    }

    gameState.message = "next";
    gameState.messageTimer = 57;
    showMessage(scene, `${scoreText}\n\nLoading Next Level`, false);
}

function checkProgress(scene) {
    const { gameState } = scene;
    if(gameState.levelCleared) {
        return;
    }

    if(gameState.levelId === EXPERT_LEVEL && gameState.hits === EXPERT_HITS) {
        finishExpertLevels(scene);
        return;
    }

    if(gameState.hits >= gameState.hitsNeeded) {
        clearLevel(scene);
        return;
    }

    if(gameState.ammo > 0 || scene.shot.flying) {
        return;
    }

    if(gameState.lives <= 0) {
        loseGame(scene);
        return;
    }

    showRestart(scene, "No shots left.\nRestarting Level...");
}

function updateMessage(scene) {
    const { gameState } = scene;
    const enterPressed = scene.pressed.enter;
    if(gameState.message === "member") {
        if(enterPressed && checkMember(scene, "game_astrobarrier")) {
            advanceLevel(scene);
        }

        return;
    }

    gameState.messageTimer--;
    if(gameState.messageTimer > 0 && !enterPressed) {
        return;
    }

    if(gameState.message === "restart") {
        resetLevel(scene);
        return;
    }

    advanceLevel(scene);
}

function updateIntro(scene) {
    const { gameState } = scene;
    if(gameState.screen !== "intro") {
        return;
    }

    if(gameState.ammo <= 0 && !scene.shot.flying) {
        gameState.ammo = gameState.shots;
    }

    if(scene.pressed.enter) {
        enterLevel(scene, `level${gameState.level}`);
        return;
    }

    updateHud(scene);
}

function checkLevelSkip(scene) {
    const { skip } = scene.pressed;
    if(skip === 0 || !checkMember(scene, "game_astrobarrier")) {
        return;
    }

    jumpToLevel(scene, skip * 10);
}

function readKeys(scene) {
    const { left, right, a, d, space, enter } = scene.keys;
    const pressed = {
        left: left.isDown || a.isDown,
        right: right.isDown || d.isDown,
        space: space.isDown,
        enter: isPressed(enter),
        skip: SKIP_KEYS.findIndex((key) => isPressed(scene.keys[key])) + 1
    };

    scene.pressed = pressed;
    recordStep(pressed.left * 1 + pressed.right * 2 + pressed.space * 4 + pressed.enter * 8 + pressed.skip * 16);
}

function playFrame(scene) {
    const { screen } = scene.gameState;
    if(screen === "end") {
        return;
    }

    readKeys(scene);
    if(screen === "message") {
        updateMessage(scene);
        updateHud(scene);

        return;
    }

    updateTargets(scene);
    moveShip(scene);
    fireShot(scene);
    moveShot(scene);
    moveTurretShot(scene);
    updateTurret(scene);
    checkShot(scene);
    checkTurretShot(scene);

    if(screen === "intro") {
        updateIntro(scene);
        return;
    }

    checkProgress(scene);
    checkLevelSkip(scene);
    updateHud(scene);
}

export function updateGame(scene, delta) {
    if(scene.gameState == null) {
        return;
    }

    scene.unplayedTime += delta;
    restoreMotion(scene);
    for(let i = 0; i < 5 && scene.unplayedTime >= FRAME_DURATION; i++) {
        scene.unplayedTime -= FRAME_DURATION;
        recordMotion(scene);
        playFrame(scene);
    }

    smoothMotion(scene, Math.min(scene.unplayedTime / FRAME_DURATION, 1));
}

export function updateInstructions(scene, delta) {
    if(isPressed(scene.keys.enter)) {
        startGame(scene);
        return;
    }

    const { instructionDemo } = scene;
    const loopTime = getPathTicks(instructionDemo.data) * FRAME_DURATION;
    scene.instructionTimer = (scene.instructionTimer + delta) % loopTime;
    instructionDemo.pathTick = 1 + scene.instructionTimer / FRAME_DURATION;
    positionTarget(instructionDemo);
}
