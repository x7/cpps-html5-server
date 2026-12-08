import Phaser from 'phaser';
import levelData from '../../../gamedata/games/beancounters/levels.json';
import layoutData from '../../../gamedata/games/beancounters/layout.json';
import trajectories from '../../../gamedata/games/beancounters/trajectories.json';
import { playSound, setFrameAt } from './beancountersHelper.js';
import { isRoundOver, loseLife, updateHud, updatePenguin } from './beancountersGame.js';


function lowerAirborne(game) {
    game.airborne = Math.max(0, game.airborne - 1);
}

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function spawnItem(scene, type, trajectory, frame) {
    const sprite = scene.add.image(-500, -500, "beancounters", `beancounters/${frame}`);
    sprite.setOrigin(0.5, 0.5);
    scene.flyingLayer.add(sprite);

    const item = { type: type, trajectory: trajectory, frame: 0, color: 0xffffff, hazard: null, crash: null, sprite: sprite };
    scene.gameState.items.push(item);
    scene.gameState.airborne += 1;

    return item;
}

function getBagColor(game) {
    if(Math.random() <= 0.7) {
        return pickRandom(game.targetColors);
    }

    if(game.otherColors.length === 0) {
        return 0xffffff;
    }

    return pickRandom(game.otherColors);
}

function spawnBag(scene, roll) {
    const game = scene.gameState;
    const bag = spawnItem(scene, "bag", `${game.prefix}bag${roll}`, `${game.prefix}bag_spin_1`);
    if(game.mode === 2) {
        bag.color = getBagColor(game);
        bag.sprite.setTint(bag.color);
    }
}

function spawnHazard(scene, roll) {
    const game = scene.gameState;
    const hazard = levelData.hazards[roll - 5];
    if(hazard == null || game.level < hazard.fromLevel || game.hazardsOut[hazard.type]) {
        return;
    }

    if(hazard.type === "fish") {
        if(game.fishCount > game.fishMax) {
            return;
        }

        game.fishCount += 1;
    }

    const item = spawnItem(scene, hazard.type, hazard.type, hazard.type);
    item.hazard = hazard;
    game.hazardsOut[hazard.type] = true;
}

function spawnShield(scene) {
    const game = scene.gameState;
    if(!game.shieldReady || game.level <= 1 || game.spawnCount <= game.shieldCount * 50) {
        return;
    }

    if(game.shieldCount >= game.shieldMax) {
        game.shieldReady = false;
        return;
    }

    if(!game.shieldActive) {
        game.shieldCount += 1;
        spawnItem(scene, "shield", "shield", "shield_powerup");
    }
}

export function spawnItems(scene) {
    const game = scene.gameState;
    const chance = Math.round(Math.random() * game.bagActivity);
    if(chance > 2 || game.pengFrame >= 7 || game.airborne >= game.maxAirborne) {
        return;
    }

    const roll = Math.round(Math.random() * (game.mode === 1 ? 7 : 8));
    if(roll <= 3) {
        spawnBag(scene, roll);
    }

    if(roll === 4 && game.oneUpReady && game.level >= 3 && game.level % 2 === 1) {
        game.oneUpReady = false;
        spawnItem(scene, "oneup", "oneup", "oneup");
    }

    if(roll === 8) {
        spawnShield(scene);
    }

    spawnHazard(scene, roll);
    game.spawnCount += 1;
}

export function clearItems(scene) {
    for(const item of scene.gameState.items) {
        item.sprite.destroy();
    }

    scene.gameState.items = [];
}

function playEffect(scene, name, x) {
    scene.gameState.effects[name] = { frame: 1, x: x };
    scene.effectSprites[name].visible = true;
}

export function updateEffects(scene) {
    const playing = scene.gameState.effects;
    for(const name in playing) {
        const effect = layoutData.effects[name];
        const sprite = scene.effectSprites[name];
        setFrameAt(sprite, `${effect.prefix}${playing[name].frame}`, playing[name].x, effect.y);

        playing[name].frame += 1;
        if(playing[name].frame > effect.frames) {
            delete playing[name];
            sprite.visible = false;
        }
    }
}

function startCrash(item, prefix, frames, x, y) {
    item.crash = { prefix: prefix, frames: frames, frame: 1, x: x, y: y };
    item.sprite.setOrigin(0, 0);
    setFrameAt(item.sprite, `${prefix}1`, x, y);
}

function updateCrash(item) {
    const crash = item.crash;
    crash.frame += 1;
    if(crash.frame > crash.frames) {
        item.sprite.destroy();
        return false;
    }

    setFrameAt(item.sprite, `${crash.prefix}${crash.frame}`, crash.x, crash.y);

    return true;
}

export function updateItems(scene) {
    const game = scene.gameState;
    const items = [];
    for(const item of game.items) {
        if(updateItem(scene, item)) {
            items.push(item);
        }
    }

    game.items = items;
}

export function smoothItems(scene, progress) {
    for(const item of scene.gameState.items) {
        const trajectory = trajectories[item.trajectory];
        if(item.crash != null || item.frame < 1 || item.frame >= trajectory.path.length) {
            continue;
        }

        const from = trajectory.path[item.frame - 1];
        const to = trajectory.path[item.frame];
        item.sprite.setPosition(trajectory.start.x + Phaser.Math.Linear(from[0], to[0], progress), trajectory.start.y + Phaser.Math.Linear(from[1], to[1], progress));
    }
}

function updateItem(scene, item) {
    const game = scene.gameState;
    if(item.crash != null) {
        return updateCrash(item);
    }

    item.frame += 1;
    const trajectory = trajectories[item.trajectory];
    if(item.frame > trajectory.path.length) {
        return landItem(scene, item, trajectory);
    }

    const point = trajectory.path[item.frame - 1];
    const x = trajectory.start.x + point[0];
    const y = trajectory.start.y + point[1];
    item.sprite.setPosition(x, y);

    if(item.type === "bag") {
        item.sprite.setFrame(`beancounters/${game.prefix}bag_spin_${((item.frame - 1) % 50) + 1}`);
    }

    if(canCatch(scene, item, x, y) && catchItem(scene, item, trajectory)) {
        lowerAirborne(game);
        item.sprite.destroy();
        return false;
    }

    if(item.type === "bag" && item.frame >= trajectory.landFrame) {
        dropBag(scene, item, x, y);
    }

    return true;
}

function canCatch(scene, item, x, y) {
    const game = scene.gameState;
    if(game.pengFrame > 6 || isRoundOver(scene) || item.frame <= 6) {
        return false;
    }

    return Math.abs(x - game.pengX) < 90 && y > 600 && y < 820;
}

function catchItem(scene, item, trajectory) {
    const game = scene.gameState;
    if(item.hazard != null) {
        hitHazard(scene, item);
        return true;
    }

    if(item.type === "bag" && item.frame < trajectory.landFrame) {
        game.pengFrame += 1;
        game.heldColors.push(item.color);
        game.score += Math.ceil(game.levelConfig.points.caught);
        playSound(scene, "sound_beanbagLand", 0.3);
        updateHud(scene);
        updatePenguin(scene);
        return true;
    }

    if(item.frame >= 34) {
        return false;
    }

    if(item.type === "oneup") {
        game.lives += 1;
        playSound(scene, "sound_boing", 1);
        playEffect(scene, "oneUp", game.pengX);
        updateHud(scene);
        return true;
    }

    if(item.type === "shield") {
        game.shieldTime = 0;
        game.shieldActive = true;
        playSound(scene, "sound_powerUpPickUp", 1);
        updatePenguin(scene);
        return true;
    }

    return false;
}

function hitHazard(scene, item) {
    const game = scene.gameState;
    game.hazardsOut[item.type] = false;
    if(game.shieldActive) {
        playEffect(scene, "poof", game.pengX);
        playSound(scene, "sound_poof", 1);
        return;
    }

    game.pengFrame = item.hazard.pengFrame;
    playEffect(scene, "crash", game.pengX);
    playSound(scene, item.hazard.sound, 1);
    playSound(scene, "sound_toonhit", 1);
    updatePenguin(scene);
}

function landItem(scene, item, trajectory) {
    const game = scene.gameState;
    lowerAirborne(game);
    if(item.hazard == null) {
        item.sprite.destroy();
        return false;
    }

    const lastPoint = trajectory.path[trajectory.path.length - 1];
    game.hazardsOut[item.type] = false;
    startCrash(item, `${item.type}_crash_`, 38, trajectory.start.x + lastPoint[0], Math.max(855, trajectory.start.y + lastPoint[1]));
    playSound(scene, item.hazard.sound, 1);

    return true;
}

function dropBag(scene, bag, x, y) {
    const game = scene.gameState;
    startCrash(bag, "bag_crash_", 37, x - 51.1, Math.max(855, y + 10));
    playSound(scene, "sound_splop", 1);
    if(game.levelUpFrame > 0 || game.airborne >= 500) {
        return;
    }

    lowerAirborne(game);
    if(game.mode === 1) {
        return;
    }

    game.bagDropsLeft -= 1;
    updateHud(scene);
    if(game.bagDropsLeft === 0 && game.difficulty === 3) {
        game.bagDropsLeft = game.maxBagDrops;
        loseLife(scene);
    }
}