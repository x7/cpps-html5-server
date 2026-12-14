import Phaser from 'phaser';
import levelData from '../../../gamedata/games/beancounters/levels.json';
import colorData from '../../../gamedata/games/beancounters/colors.json';
import layoutData from '../../../gamedata/games/beancounters/layout.json';
import uiData from '../../../gamedata/games/beancounters/ui.json';
import trajectories from '../../../gamedata/games/beancounters/trajectories.json';
import { addFrameImage, addText, getCoins, getFramePos, playSound, setFrameAt } from './beancountersHelper.js';
import { clearItems, smoothItems, spawnItems, updateEffects, updateItems } from './beancountersItems.js';

const gameText = uiData.text;
const anchors = layoutData.anchors;

export function loadLevel(scene) {
    const game = scene.gameState;
    const difficulties = ["hard", "expert", "extreme"];
    updateHud(scene);
    updatePenguin(scene);

    if(game.mode === 1) {
        game.levelConfig = levelData.normal[game.level - 1];
        return;
    }

    game.levelConfig = levelData[difficulties[game.difficulty - 1]][game.level - 1];
    game.shieldMax = game.levelConfig.shields;
    setupColors(scene, game.levelConfig.colors);
}

function toTint(name) {
    return parseInt(colorData.wheel[name].slice(1), 16);
}

function getTargetColors(colorSet) {
    const wheelNames = Object.keys(colorData.wheel);
    if(colorSet === "monochrome") {
        return [toTint(wheelNames[Math.ceil(Math.random() * 11)])];
    }

    let colors = colorData.sets[colorSet];
    if(colorSet === "complementary" || colorSet === "analogous") {
        colors = colors[Math.ceil(Math.random() * 5)];
    }

    return colors.map(toTint);
}

function setupColors(scene, colorSet) {
    const game = scene.gameState;
    const leftover = [];
    game.targetColors = getTargetColors(colorSet);
    game.otherColors = [];

    const wheelNames = Object.keys(colorData.wheel);
    for(let i = 0; i < wheelNames.length; i++) {
        const color = toTint(wheelNames[i]);
        const isTarget = game.targetColors.includes(color);
        scene.colorSignSections[i].visible = isTarget;
        if(!isTarget) {
            leftover.push(color);
        }
    }

    while(game.otherColors.length < game.targetColors.length && leftover.length > 0) {
        const index = Math.floor(Math.random() * leftover.length);
        game.otherColors.push(leftover.splice(index, 1)[0]);
    }

    game.matchColorsFrame = 2;
    scene.matchColorsText.visible = true;
}

export function updateHud(scene) {
    const game = scene.gameState;
    scene.livesValue.setText(String(game.lives));
    scene.truckValue.setText(String(game.level));
    scene.scoreValue.setText(String(Math.floor(game.score)));
    scene.bagDropsValue.setText(String(game.bagDropsLeft));
}

function setShieldTint(scene, on) {
    if(on) {
        scene.player.setTint(0x99ffff);
        return;
    }

    scene.player.clearTint();
}

function getCrySuffix(game) {
    const cryFrames = { 5: 6, 6: 4 };
    const frames = cryFrames[game.pengFrame];
    if(frames == null) {
        return "";
    }

    return `_${(game.cryTick % frames) + 1}`;
}

export function updatePenguin(scene) {
    const game = scene.gameState;
    setFrameAt(scene.player, `${game.prefix}peng_${game.pengFrame}${getCrySuffix(game)}`, game.pengX, anchors.peng.y);
    if(game.mode === 1) {
        return;
    }

    setShieldTint(scene, game.shieldActive);

    const offsets = layoutData.heldBags[game.pengFrame] ?? [];
    for(let i = 0; i < scene.heldBags.length; i++) {
        const heldBag = scene.heldBags[i];
        heldBag.visible = i < offsets.length && i < game.heldColors.length;
        if(heldBag.visible) {
            setFrameAt(heldBag, "candy_held_bag", game.pengX + offsets[i].x, anchors.peng.y + offsets[i].y);
            heldBag.setTint(game.heldColors[i]);
        }
    }
}

export function isRoundOver(scene) {
    return scene.gameState.levelUpFrame > 0 || scene.youWinGroup.visible || scene.gameOverText.visible;
}

export function onGamePointerDown(scene) {
    const game = scene.gameState;
    if(!scene.playing || isRoundOver(scene) || game.tryAgainFrame > 0 || game.pengFrame < 2 || game.pengFrame > 6) {
        return;
    }

    const atPlatform = game.pengX <= 460;
    const atTruck = game.mode === 2 && game.pengX > 800 && game.pengX <= 1140;
    if(!atPlatform && !atTruck) {
        return;
    }

    game.pengFrame -= 1;
    playSound(scene, "sound_beanbagPlace", 0.25);

    const color = game.heldColors.pop();
    if(atPlatform) {
        stackBag(scene, color);
    }

    if(atTruck) {
        returnBag(scene, color);
    }

    updateHud(scene);
    updatePenguin(scene);
}

function addRightBag(game) {
    game.score += Math.ceil(game.levelConfig.points.stacked);
    game.rightStacked += 1;
    if(game.rightStacked === game.levelConfig.bagsToUnload) {
        game.truckUnloaded = true;
    }
}

function stackBag(scene, color) {
    const game = scene.gameState;
    if(game.mode === 1) {
        game.stackFrame = Math.min(61, game.stackFrame + 1);
        scene.stackSprite.visible = true;
        setFrameAt(scene.stackSprite, `stack_${game.stackFrame}`, anchors.stack.x, anchors.stack.y);
        addRightBag(game);
        return;
    }

    const x = anchors.candyStack.x + game.stackX;
    const y = anchors.candyStack.y - game.stackY * 30;
    const colorBag = addFrameImage(scene, scene.stackLayer, "stack_bag_color", x, y);
    const baseBag = addFrameImage(scene, scene.stackLayer, "stack_bag_base", x, y);
    colorBag.setTint(color);
    game.stackBags.push(colorBag, baseBag);

    if(game.targetColors.includes(color)) {
        addRightBag(game);
        game.stackY += 1;
        if(game.rightStacked % 25 === 0) {
            game.stackX += 40;
            game.stackY = 0;
        }

        return;
    }

    const penalty = Math.ceil(game.levelConfig.points.wrongStacked * (1 + Math.floor(game.wrongStacked / 3)));
    game.score = Math.max(0, game.score + penalty);
    game.wrongStacked += 1;

    const penaltyText = addText(scene, scene.gameGroup, x + 30, y - 20, String(penalty), uiData.styles.penalty);
    fadeAway(scene, [penaltyText], 200);
    fadeAway(scene, [colorBag, baseBag], 0);
}

function fadeAway(scene, sprites, rise) {
    scene.tweens.add({
        targets: sprites,
        y: `-=${rise}`,
        alpha: 0,
        duration: 2000,
        ease: "Cubic.easeOut",
        onComplete: () => {
            for(const sprite of sprites) {
                sprite.destroy();
            }
        }
    });
}

function returnBag(scene, color) {
    const game = scene.gameState;
    if(!game.targetColors.includes(color)) {
        game.score += Math.ceil(game.levelConfig.points.wrongReturned);
    }

    game.returnFrame = 1;
    scene.returnBagSprite.visible = true;
    scene.returnBagSprite.setTint(color);
}

export function clearCandyStack(scene) {
    for(const bag of scene.gameState.stackBags) {
        bag.destroy();
    }

    scene.gameState.stackBags = [];
    scene.gameState.stackFrame = 1;
}

export function updateGame(scene, delta) {
    if(!scene.playing) {
        return;
    }

    const game = scene.gameState;
    const tickTime = 1000 / 24;
    updateShield(scene, delta);
    movePenguin(scene);

    game.tickTime += delta;
    while(game.tickTime >= tickTime) {
        game.tickTime -= tickTime;
        updateTick(scene);
    }

    smoothItems(scene, game.tickTime / tickTime);
}

function updateShield(scene, delta) {
    const game = scene.gameState;
    if(!game.shieldActive) {
        return;
    }

    game.shieldTime += delta / 1000;
    const timeLeft = 15 - Math.ceil(game.shieldTime);
    if(timeLeft <= 0 || game.tryAgainFrame > 0 || game.levelUpFrame > 0) {
        game.shieldActive = false;
        updatePenguin(scene);
        return;
    }

    if(timeLeft <= 5) {
        setShieldTint(scene, game.shieldTime % 1 < 0.5);
    }
}

function movePenguin(scene) {
    const game = scene.gameState;
    const x = Phaser.Math.Clamp(scene.input.activePointer.x, 380, 1110);
    if(game.pengFrame > 6 || isRoundOver(scene) || x === game.pengX) {
        return;
    }

    game.pengX = x;
    updatePenguin(scene);
}

function updateTick(scene) {
    const game = scene.gameState;
    if(game.pengFrame === 5 || game.pengFrame === 6) {
        game.cryTick += 1;
        updatePenguin(scene);
    }

    if(game.pengFrame >= 7 && knockOut(scene)) {
        return;
    }

    updateTryAgain(scene);
    if(updateLevelUp(scene)) {
        return;
    }

    updateTruck(scene);
    updateReturnBag(scene);
    updateEffects(scene);

    if(game.matchColorsFrame > 0) {
        game.matchColorsFrame = (game.matchColorsFrame + 1) % 59;
        scene.matchColorsText.visible = game.matchColorsFrame > 0;
    }

    if(!isRoundOver(scene)) {
        spawnItems(scene);
    }

    updateItems(scene);
}

function showGameOver(scene) {
    if(scene.gameOverText.visible) {
        return;
    }

    scene.gameState.lives = 0;
    scene.gameState.tryAgainFrame = 0;
    scene.tryAgainText.visible = false;
    scene.gameOverText.visible = true;
    updateHud(scene);

    scene.time.delayedCall(3000, () => {
        getCoins(scene, 0);
    });
}

function setCountdownText(scene, text) {
    scene.tryAgainText.setText(text);
    scene.tryAgainText.setScale(1);
    scene.tryAgainText.setAlpha(1);
}

function showTryAgain(scene) {
    scene.gameState.tryAgainFrame = 1;
    setCountdownText(scene, gameText.tryAgain);
    scene.tryAgainText.visible = true;
}

export function loseLife(scene) {
    scene.gameState.lives -= 1;
    updateHud(scene);
    if(scene.gameState.lives <= 0) {
        showGameOver(scene);
        return;
    }

    showTryAgain(scene);
}

function knockOut(scene) {
    const game = scene.gameState;
    if(game.lostLife || scene.gameOverText.visible) {
        return false;
    }

    if(game.pengFrame === 7) {
        playSound(scene, "sound_toonhit", 1);
    }

    game.lostLife = true;
    game.airborne = 1000;
    loseLife(scene);

    return scene.gameOverText.visible;
}

function updateTryAgain(scene) {
    const game = scene.gameState;
    if(game.tryAgainFrame === 0) {
        return;
    }

    game.tryAgainFrame += 1;
    const frame = game.tryAgainFrame;
    if(frame >= 93) {
        game.tryAgainFrame = 0;
        scene.tryAgainText.visible = false;
        continueLevel(scene);
        return;
    }

    if(frame < 21) {
        return;
    }

    const step = (frame - 21) % 24;
    if(step === 0) {
        setCountdownText(scene, String(3 - (frame - 21) / 24));
        return;
    }

    const progress = step / 24;
    scene.tryAgainText.setScale(1 + progress * 0.4);
    scene.tryAgainText.setAlpha(Math.min(1, 1 - (progress - 0.8) * 5));
}

function updateLevelUp(scene) {
    const game = scene.gameState;
    if(game.truckUnloaded && game.levelUpFrame === 0 && !scene.youWinGroup.visible) {
        game.truckUnloaded = false;
        if(game.level === 5) {
            scene.youWinGroup.visible = true;
            game.airborne = 1000;
            return true;
        }

        game.levelUpFrame = 1;
        game.truckFrame = 2;
        scene.levelUpText.setText(gameText.truckUnloaded);
        scene.levelUpText.visible = true;
        playSound(scene, "sound_truck", 1);
    }

    if(game.levelUpFrame === 0) {
        return false;
    }

    game.airborne = 1000;
    game.levelUpFrame += 1;
    if(game.levelUpFrame === 63) {
        scene.levelUpText.setText(gameText.nextTruck);
    }

    if(game.levelUpFrame >= 89) {
        game.levelUpFrame = 0;
        scene.levelUpText.visible = false;
        nextLevel(scene);
    }

    return false;
}

function getTruckOffset(frame) {
    if(frame <= 44) {
        return frame / 44 * 450;
    }

    if(frame < 56) {
        return 450;
    }

    return (97 - frame) / 41 * 450;
}

function updateTruck(scene) {
    const game = scene.gameState;
    if(game.truckFrame === 0) {
        return;
    }

    if(game.truckFrame === 56) {
        playSound(scene, "sound_truckReverse", 1);
    }

    const anchor = anchors[`${game.prefix}truck`];
    const position = getFramePos(`${game.prefix}truck_1`, anchor.x + getTruckOffset(game.truckFrame), anchor.y);
    scene.truck.setPosition(position.x, position.y);
    game.truckFrame = (game.truckFrame + 1) % 98;
}

function updateReturnBag(scene) {
    const game = scene.gameState;
    if(game.returnFrame === 0) {
        return;
    }

    const trajectory = trajectories.backIntoTruck;
    const point = trajectory.path[game.returnFrame - 1];
    scene.returnBagSprite.setPosition(trajectory.start.x + point[0], trajectory.start.y + point[1]);

    game.returnFrame = (game.returnFrame + 1) % (trajectory.path.length + 1);
    scene.returnBagSprite.visible = game.returnFrame > 0;
}

function restartRound(scene) {
    scene.gameState.spawnCount = 1;
    scene.gameState.airborne = 0;
    scene.gameState.hazardsOut = {};
    clearItems(scene);
}

function continueLevel(scene) {
    const game = scene.gameState;
    game.pengFrame = 1;
    game.heldColors = [];
    game.lostLife = false;
    restartRound(scene);
    updateHud(scene);
    updatePenguin(scene);
}

function nextLevel(scene) {
    const game = scene.gameState;
    if(game.bagActivity > 1) {
        game.bagActivity -= 3;
    }

    if((game.difficulty !== 1 && game.level !== 2) || (game.difficulty === 1 && game.level > 2)) {
        game.maxAirborne += 1;
    }

    game.level += 1;
    game.rightStacked = 0;
    game.wrongStacked = 0;
    game.oneUpReady = true;
    game.shieldReady = true;
    game.shieldCount = 0;
    game.fishCount = 0;
    game.fishMax += 4;
    game.maxBagDrops += 10;
    game.bagDropsLeft = game.maxBagDrops;
    game.truckUnloaded = false;
    scene.stackSprite.visible = false;

    clearCandyStack(scene);
    restartRound(scene);
    loadLevel(scene);
}
