import Phaser from "phaser";
import uiData from "../../../gamedata/games/astrobarrier/ui.json";
import levelData from "../../../gamedata/games/astrobarrier/levels.json";
import { hideMessage, playSound, showEndScreen, showMessage, showScreen, updateHud } from "./astrobarrierHelper.js";
import { recordMotion, restoreMotion, smoothMotion } from "./astrobarrierMotion.js";
import { getPathTicks } from "./astrobarrierPaths.js";
import { buildLevel, findTarget, hitTargets, overlaps, positionTarget, updateTargets } from "./astrobarrierTargets.js";
import { fireShot, moveShip, moveShot, moveTurretShot, setupWeapons, stopShot, updateTurret } from "./astrobarrierWeapons.js";

const MEMBER_LEVEL = 5;

const { rules, levels, introLevels, secretExits, secretLevelCount, skipLevels, startState } = levelData;
const { strings } = uiData;
const FRAME_DURATION = 1000 / rules.frameRate;
const isPressed = Phaser.Input.Keyboard.JustDown;

export function startGame(scene) {
    playSound(scene, "startgame", 0.5);
    scene.gameState = structuredClone(startState);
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
        shipX: startState.shipX,
        displayLevel: gameState.level,
        screen: level.intro ? "intro" : "playing"
    });

    buildLevel(scene, level);
    setupWeapons(scene, level);
    updateHud(scene);
    scene.hudEnter.visible = level.intro === true;
    hideMessage(scene);
    if(level.intro) {
        showMessage(scene, strings.intros[id], false);
    }
}

function resetLevel(scene) {
    const { gameState } = scene;
    gameState.score = gameState.savedScore;
    gameState.lives--;
    enterLevel(scene, gameState.levelId);
}

export function advanceLevel(scene) {
    const { gameState } = scene;
    gameState.level++;
    gameState.levelsStarted++;
    gameState.savedScore = gameState.score;

    if(gameState.secretSet === 0 && gameState.level > rules.lastLevel) {
        winGame(scene);
        return;
    }

    enterLevel(scene, getNextLevelId(gameState));
}

function getNextLevelId(gameState) {
    const { level, secretSet } = gameState;
    if(secretSet === 0) {
        return introLevels.includes(level) ? `intro${level}` : `level${level}`;
    }

    if(level <= secretLevelCount) {
        return `secret${secretSet}-${level}`;
    }

    const exit = secretExits[secretSet];
    gameState.secretSet = 0;
    gameState.level = exit.level;

    return exit.id;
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
    scene.gameState.score += scene.gameState.lives * rules.winBonusPerLife;
    playSound(scene, "win", 1);
    showEndScreen(scene, strings.youWin);
}

function loseGame(scene) {
    playSound(scene, "gameOver", 1);
    showEndScreen(scene, strings.gameOver);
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
    showRestart(scene, strings.shipDestroyed);
}

function showRestart(scene, text) {
    const { gameState } = scene;
    gameState.screen = "message";
    gameState.message = "restart";
    gameState.messageTimer = rules.messageTicks;
    showMessage(scene, text, false);
}

function clearLevel(scene) {
    const { gameState } = scene;
    gameState.levelCleared = true;
    gameState.screen = "message";

    if(gameState.ammo > 0) {
        gameState.score += gameState.ammo * rules.shotBonus;
        gameState.ammo = 0;
        playSound(scene, "levelDone", 0.6);
    }

    const scoreText = `${strings.currentScore}\n\n${gameState.score}`;
    if(gameState.level === MEMBER_LEVEL && gameState.levelsStarted === MEMBER_LEVEL) {
        gameState.message = "member";
        showMessage(scene, scoreText, true);

        return;
    }

    gameState.message = "next";
    gameState.messageTimer = rules.messageTicks;
    showMessage(scene, `${scoreText}\n\n${strings.loadingNext}`, false);
}

function checkProgress(scene) {
    const { gameState } = scene;
    if(gameState.levelCleared) {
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

    showRestart(scene, strings.noShots);
}

function updateMessage(scene) {
    const { gameState } = scene;
    const enterPressed = isPressed(scene.keys.enter);
    if(gameState.message === "member") {
        if(enterPressed) {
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

    if(isPressed(scene.keys.enter)) {
        enterLevel(scene, `level${gameState.level}`);
        return;
    }

    updateHud(scene);
}

function checkLevelSkip(scene) {
    for(const [key, level] of Object.entries(skipLevels)) {
        if(isPressed(scene.keys[key])) {
            jumpToLevel(scene, level);
        }
    }
}

function playFrame(scene) {
    const { screen } = scene.gameState;
    if(screen === "end") {
        return;
    }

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
    for(let i = 0; i < rules.maxTicksPerFrame && scene.unplayedTime >= FRAME_DURATION; i++) {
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
