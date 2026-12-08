import Phaser from 'phaser';
import uiData from '../../../gamedata/games/astrobarrier/ui.json';
import levelData from '../../../gamedata/games/astrobarrier/levels.json';
import { buildLevel, getLevel, getPathLength, hideMessage, moveSprite, playSound, positionTarget, recordMotion, restoreMotion, showEndScreen, showMessage, showScreen, smoothMotion, updateHud } from './astrobarrierHelper.js';

const rules = levelData.rules;
const strings = uiData.strings;

function isPressed(key) {
    return Phaser.Input.Keyboard.JustDown(key);
}

function overlaps(first, second) {
    return Phaser.Geom.Intersects.RectangleToRectangle(first.getBounds(), second.getBounds());
}

function findTarget(scene, type) {
    for(const target of scene.targets) {
        if(target.data.type === type) {
            return target;
        }
    }

    return null;
}

export function startGame(scene) {
    playSound(scene, "startgame", 0.5);
    scene.gameState = structuredClone(levelData.startState);
    scene.shot = { flying: false, x: 0, y: 0 };
    scene.turretShot = { flying: false, x: 0, y: 0 };
    scene.tickAccumulator = 0;

    showScreen(scene, "game");
    enterLevel(scene, scene.gameState.levelId);
}

function enterLevel(scene, id) {
    const gameState = scene.gameState;
    const level = getLevel(id);

    gameState.levelId = id;
    gameState.shots = level.shots;
    gameState.hitsNeeded = level.hits;
    gameState.ammo = level.shots;
    gameState.hits = 0;
    gameState.levelCleared = false;
    gameState.shipDestroyed = false;
    gameState.shipX = levelData.startState.shipX;
    gameState.displayLevel = gameState.level;

    scene.shot.flying = false;
    scene.turretShot.flying = false;
    scene.turretBullet.visible = false;
    scene.ship.setFrame("astrobarrier/ship1");

    buildLevel(scene, level);
    setupTurret(scene, level);
    updateHud(scene);

    if(level.intro) {
        gameState.screen = "intro";
        scene.hudEnter.visible = true;
        showMessage(scene, strings.intros[id], false);

        return;
    }

    gameState.screen = "playing";
    scene.hudEnter.visible = false;
    hideMessage(scene);
}

function setupTurret(scene, level) {
    scene.turret = findTarget(scene, "turret");
    if(scene.turret == null) {
        return;
    }

    scene.turret.direction = level.turretDirection;
    scene.turret.frame = levelData.turretFrames[level.turretDirection];
    positionTarget(scene.turret);
}

function resetLevel(scene) {
    const gameState = scene.gameState;
    gameState.score = gameState.savedScore;
    gameState.lives -= 1;
    enterLevel(scene, gameState.levelId);
}

export function advanceLevel(scene) {
    const gameState = scene.gameState;
    gameState.level += 1;
    gameState.levelsStarted += 1;
    gameState.savedScore = gameState.score;

    if(gameState.secretSet === 0 && gameState.level > rules.lastLevel) {
        endGame(scene, true);
        return;
    }

    enterLevel(scene, getNextLevelId(gameState));
}

function getNextLevelId(gameState) {
    const level = gameState.level;
    if(gameState.secretSet === 0 && levelData.introLevels.includes(level)) {
        return "intro" + level;
    }

    if(gameState.secretSet === 0) {
        return "level" + level;
    }

    if(level <= levelData.secretLevelCount) {
        return `secret${gameState.secretSet}-${level}`;
    }

    const exit = levelData.secretExits[gameState.secretSet];
    gameState.secretSet = 0;
    gameState.level = exit.level;

    return exit.id;
}

function enterSecretLevels(scene, secretSet) {
    const gameState = scene.gameState;
    gameState.savedScore = gameState.score;
    gameState.level = 1;
    gameState.secretSet = secretSet;

    playSound(scene, "orangeSwitch", 0.5);
    enterLevel(scene, `secret${secretSet}-1`);
}

function jumpToLevel(scene, level) {
    scene.gameState.level = level;
    scene.gameState.levelsStarted = level;
    enterLevel(scene, "level" + level);
}

function endGame(scene, won) {
    const gameState = scene.gameState;
    if(won) {
        gameState.score += gameState.lives * rules.winBonusPerLife;
        playSound(scene, "win", 1);
        showEndScreen(scene, strings.youWin);

        return;
    }

    playSound(scene, "gameOver", 1);
    showEndScreen(scene, strings.gameOver);
}

function moveShip(scene) {
    const gameState = scene.gameState;
    if(gameState.shipDestroyed) {
        return;
    }

    const keys = scene.keys;
    if((keys.left.isDown || keys.a.isDown) && gameState.shipX > rules.shipMin) {
        gameState.shipX -= rules.shipStep;
    }

    if((keys.right.isDown || keys.d.isDown) && gameState.shipX < rules.shipMax) {
        gameState.shipX += rules.shipStep;
    }

    moveSprite(scene.ship, gameState.shipX, rules.shipY);
}

function updateTargets(scene) {
    for(const target of scene.targets) {
        animateTarget(target);
        positionTarget(target);
    }
}

function animateTarget(target) {
    const type = target.data.type;
    if(target.data.path && !target.stopped) {
        target.pathFrame = target.pathFrame % getPathLength(target.data.path) + 1;
        return;
    }

    if(type === "orangeBlock" && target.opening && target.frame < levelData.orangeBlockFrames) {
        target.frame += 1;
    }

    if(type === "secret") {
        animateSecret(target);
    }
}

function animateSecret(target) {
    const frames = levelData.secretFrames;
    if(!target.opening && target.frame < frames.idle) {
        target.frame += 1;
        return;
    }

    if(target.opening && target.frame < frames.gone) {
        target.frame += 1;
    }

    if(target.frame >= frames.gone) {
        target.visible = false;
    }
}

function updateTurret(scene) {
    const turret = scene.turret;
    if(turret == null || turret.destroyed) {
        return;
    }

    const shipX = scene.gameState.shipX;
    const move = getLevel(scene.gameState.levelId).turretMove;
    if(move === "followShip") {
        turret.position[0] = shipX;
    }

    if(move === "followShipDown") {
        turret.position[1] = shipX + 120;
    }

    if(move === "circle") {
        turret.position[0] = 300 - Math.sin(shipX / 40) * 35;
        turret.position[1] = 200 + Math.cos(shipX / 40) * 100;
    }

    turret.frame = levelData.turretFrames[turret.direction];
    positionTarget(turret);
}

function fireShot(scene) {
    const gameState = scene.gameState;
    if(!scene.keys.space.isDown || scene.shot.flying || gameState.levelCleared) {
        return;
    }

    gameState.ammo -= 1;
    scene.shot.flying = true;
    scene.bullet.setFrame("astrobarrier/bullet2");
    playSound(scene, "shoot", 0.6);

    const turret = scene.turret;
    if(turret == null || turret.destroyed || scene.turretShot.flying) {
        return;
    }

    scene.turretShot.flying = true;
    scene.turretShot.x = turret.position[0];
    scene.turretShot.y = turret.position[1];
}

function stopShot(scene) {
    scene.shot.flying = false;
    scene.bullet.setFrame("astrobarrier/bullet1");
}

function moveShot(scene) {
    const shot = scene.shot;
    if(!shot.flying) {
        stopShot(scene);
        shot.x = scene.gameState.shipX;
        shot.y = rules.shipY;
    }

    if(shot.flying) {
        shot.y = Math.max(shot.y - rules.bulletSpeed, rules.bulletTop);
    }

    moveSprite(scene.bullet, shot.x, shot.y);

    if(shot.y <= rules.bulletTop) {
        stopShot(scene);
    }
}

function moveTurretShot(scene) {
    const turret = scene.turret;
    if(turret == null) {
        return;
    }

    const shot = scene.turretShot;
    if(!shot.flying) {
        shot.x = turret.position[0];
        shot.y = turret.position[1];
    }

    if(shot.flying && !turret.destroyed) {
        const direction = levelData.directions[turret.direction];
        shot.x += direction[0] * rules.turretBulletSpeed;
        shot.y += direction[1] * rules.turretBulletSpeed;
    }

    scene.turretBullet.visible = shot.flying;
    moveSprite(scene.turretBullet, shot.x, shot.y);

    if(shot.x < -40 || shot.x > 400 || shot.y < 0 || shot.y > 480) {
        shot.flying = false;
    }
}

function canHit(scene, target, sprite) {
    const type = target.data.type;
    if(type === "secret" || type === "train") {
        return false;
    }

    if(type === "yellow") {
        return !target.hit;
    }

    if(type === "orangeBlock") {
        return target.frame < levelData.orangeBlockFrames;
    }

    if(type === "turret") {
        return !target.destroyed && sprite !== scene.turretBullet;
    }

    return true;
}

function hitTarget(scene, target) {
    const type = target.data.type;
    const rule = levelData.hitRules[type];
    if(rule) {
        scoreHit(scene, target, rule.frame, rule.score, rule.sound, rule.volume);
        return;
    }

    if(type === "yellow") {
        hitYellow(scene, target);
    }

    if(type === "extraLife") {
        hitExtraLife(scene, target);
    }

    if(type === "orangeSwitch") {
        hitOrangeSwitch(scene, target);
    }

    if(type === "turret") {
        target.destroyed = true;
        target.frame = levelData.turretFrames.destroyed;
        scene.gameState.score += 5;
        playSound(scene, "turretSplode", 0.5);
    }
}

function scoreHit(scene, target, frame, score, sound, volume) {
    if(target.hit) {
        return;
    }

    target.frame = frame;
    target.hit = true;
    target.stopped = true;
    scene.gameState.hits += 1;
    scene.gameState.score += score;
    playSound(scene, sound, volume);
}

function hitYellow(scene, target) {
    if(target.frame === 1) {
        target.frame = 2;
        scene.gameState.hits += 1;
        scene.gameState.score += 25;
        playSound(scene, "yellowHit", 0.6);

        return;
    }

    scoreHit(scene, target, 3, 10, "barrierHit", 0.6);
}

function hitExtraLife(scene, target) {
    const gameState = scene.gameState;
    if(target.hit || gameState.hits > 0) {
        scoreHit(scene, target, 2, 25, "barrierHit", 0.6);
        return;
    }

    gameState.lives += 1;
    scoreHit(scene, target, 3, 100, "oneup", 1);
}

function hitOrangeSwitch(scene, target) {
    if(target.frame === 2) {
        return;
    }

    for(const block of scene.targets) {
        if(block.data.type === "orangeBlock") {
            block.opening = true;
            scene.gameState.score += 5;
        }
    }

    target.frame = 2;
    playSound(scene, "orangeSwitch", 0.3);
}

function hitTargets(scene, sprite) {
    let blocked = false;
    for(const target of scene.targets) {
        if(!canHit(scene, target, sprite) || !overlaps(sprite, target.sprite)) {
            continue;
        }

        hitTarget(scene, target);
        blocked = true;
    }

    return blocked;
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

    const blocked = hitTargets(scene, scene.bullet);
    if(hitSecret(scene, scene.bullet, 1)) {
        return;
    }

    if(blocked) {
        stopShot(scene);
    }
}

function checkTurretShot(scene) {
    const shot = scene.turretShot;
    if(!shot.flying) {
        return;
    }

    const blocked = hitTargets(scene, scene.turretBullet);
    if(hitSecret(scene, scene.turretBullet, 2)) {
        return;
    }

    if(!scene.gameState.shipDestroyed && overlaps(scene.turretBullet, scene.ship)) {
        shot.flying = false;
        destroyShip(scene);

        return;
    }

    if(blocked) {
        shot.flying = false;
    }
}

function destroyShip(scene) {
    if(scene.gameState.lives <= 0) {
        endGame(scene, false);
        return;
    }

    scene.gameState.shipDestroyed = true;
    scene.ship.setFrame("astrobarrier/ship2");
    playSound(scene, "gunSplode", 0.5);
    showRestart(scene, strings.shipDestroyed);
}

function showRestart(scene, text) {
    const gameState = scene.gameState;
    gameState.screen = "message";
    gameState.message = "restart";
    gameState.messageTimer = rules.messageTicks;
    showMessage(scene, text, false);
}

function clearLevel(scene) {
    const gameState = scene.gameState;
    gameState.levelCleared = true;
    gameState.screen = "message";

    if(gameState.ammo > 0) {
        gameState.score += gameState.ammo * rules.shotBonus;
        gameState.ammo = 0;
        playSound(scene, "levelDone", 0.6);
    }

    const scoreText = `${strings.currentScore}\n\n${gameState.score}`;
    if(gameState.level === 5 && gameState.levelsStarted === 5) {
        gameState.message = "member";
        showMessage(scene, scoreText, true);

        return;
    }

    gameState.message = "next";
    gameState.messageTimer = rules.messageTicks;
    showMessage(scene, `${scoreText}\n\n${strings.loadingNext}`, false);
}

function checkProgress(scene) {
    const gameState = scene.gameState;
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
        endGame(scene, false);
        return;
    }

    showRestart(scene, strings.noShots);
}

function tickMessage(scene) {
    const gameState = scene.gameState;
    const enterPressed = isPressed(scene.keys.enter);
    if(gameState.message === "member") {
        if(enterPressed) {
            advanceLevel(scene);
        }

        return;
    }

    gameState.messageTimer -= 1;
    if(gameState.messageTimer > 0 && !enterPressed) {
        return;
    }

    if(gameState.message === "restart") {
        resetLevel(scene);
        return;
    }

    advanceLevel(scene);
}

function tickIntro(scene) {
    const gameState = scene.gameState;
    if(gameState.screen !== "intro") {
        return;
    }

    if(gameState.ammo <= 0 && !scene.shot.flying) {
        gameState.ammo = gameState.shots;
    }

    if(isPressed(scene.keys.enter)) {
        enterLevel(scene, "level" + gameState.level);
        return;
    }

    updateHud(scene);
}

function checkLevelSkip(scene) {
    for(const key in levelData.skipLevels) {
        if(isPressed(scene.keys[key])) {
            jumpToLevel(scene, levelData.skipLevels[key]);
        }
    }
}

function tick(scene) {
    const screen = scene.gameState.screen;
    if(screen === "end") {
        return;
    }

    if(screen === "message") {
        tickMessage(scene);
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
        tickIntro(scene);
        return;
    }

    checkProgress(scene);
    checkLevelSkip(scene);
    updateHud(scene);
}

export function updateGame(scene, delta) {
    const tickTime = 1000 / rules.frameRate;
    scene.tickAccumulator += delta;
    restoreMotion(scene);

    let ticks = 0;
    while(scene.tickAccumulator >= tickTime && ticks < rules.maxTicksPerFrame) {
        scene.tickAccumulator -= tickTime;
        ticks += 1;
        recordMotion(scene);
        tick(scene);
    }

    smoothMotion(scene, Math.min(scene.tickAccumulator / tickTime, 1));
}

export function updateInstructions(scene, delta) {
    if(isPressed(scene.keys.enter)) {
        startGame(scene);
        return;
    }

    const tickTime = 1000 / rules.frameRate;
    const demo = scene.instructionDemo;
    const loopTime = getPathLength(demo.data.path) * tickTime;

    scene.instructionTimer = (scene.instructionTimer + delta) % loopTime;
    demo.pathFrame = 1 + scene.instructionTimer / tickTime;
    positionTarget(demo);
}
