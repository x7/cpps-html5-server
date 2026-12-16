import Phaser from "phaser";
import levelData from "../../../gamedata/games/beancounters/levels.json";
import { playSound, setFrameAt } from "./beancountersHelper.js";
import { isRoundOver, loseLife, updateHud } from "./beancountersHud.js";
import { HOLD_FRAME_LIMIT, updatePenguin } from "./beancountersPenguin.js";

export const EFFECTS = {
    poof: { art: "hazard_poof_", frames: 27, y: 620 },
    crash: { art: "crash_mc_", frames: 7, y: 705 },
    oneUp: { art: "oneup_notify_", frames: 11, y: 671 }
};

const SPIN_FRAMES = 50;
const CRASH_Y = 855;
const CRASH_WIDTH = 102;
const CANDY_BAG_SHIFT = 15;
const FIRST_HAZARD_ROLL = 5;
const SPAWNS_PER_SHIELD = 50;

function lowerAirborne(game) {
    game.airborne = Math.max(0, game.airborne - 1);
}

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function spawnItem(scene, type, flight, frame) {
    const sprite = scene.add.image(-500, -500, "beancounters", `beancounters/${frame}`);
    scene.flyingLayer.add(sprite);

    const item = { type: type, flight: scene.flights[flight], frame: 0, shiftX: 0, color: 0xffffff, hazard: null, crash: null, sprite: sprite };
    scene.gameState.items.push(item);
    scene.gameState.airborne++;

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
    const bag = spawnItem(scene, "bag", `bag${roll}`, `${game.prefix}bag_spin_1`);
    if(game.mode === 2) {
        bag.shiftX = CANDY_BAG_SHIFT;
        bag.color = getBagColor(game);
        bag.sprite.setTint(bag.color);
    }
}

function spawnHazard(scene, roll) {
    const game = scene.gameState;
    const hazard = levelData.hazards[roll - FIRST_HAZARD_ROLL];
    if(hazard == null || game.level < hazard.fromLevel || game.hazardsOut[hazard.type]) {
        return;
    }

    if(hazard.type === "fish") {
        if(game.fishCount > game.fishMax) {
            return;
        }

        game.fishCount++;
    }

    const item = spawnItem(scene, hazard.type, hazard.type, hazard.type);
    item.hazard = hazard;
    game.hazardsOut[hazard.type] = true;
}

function spawnShield(scene) {
    const game = scene.gameState;
    if(!game.shieldReady || game.level <= 1 || game.spawnCount <= game.shieldCount * SPAWNS_PER_SHIELD) {
        return;
    }

    if(game.shieldCount >= game.shieldMax) {
        game.shieldReady = false;
        return;
    }

    if(!game.shieldActive) {
        game.shieldCount++;
        spawnItem(scene, "shield", "shield", "shield_powerup");
    }
}

export function spawnItems(scene) {
    const game = scene.gameState;
    const chance = Math.round(Math.random() * game.bagActivity);
    if(chance > 2 || game.pengFrame > HOLD_FRAME_LIMIT || game.airborne >= game.maxAirborne) {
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
    game.spawnCount++;
}

export function clearItems(scene) {
    scene.gameState.items.forEach((item) => item.sprite.destroy());
    scene.gameState.items = [];
}

function playEffect(scene, name, x) {
    scene.gameState.effects[name] = { frame: 1, x: x };
}

export function updateEffects(scene) {
    const { effects } = scene.gameState;
    for(const [name, effect] of Object.entries(effects)) {
        const { art, y, frames } = EFFECTS[name];
        const sprite = scene.effectSprites[name];
        sprite.visible = true;
        setFrameAt(sprite, `${art}${effect.frame}`, effect.x, y);
        effect.frame++;
        if(effect.frame > frames) {
            delete effects[name];
            sprite.visible = false;
        }
    }
}

function startCrash(item, prefix, frames, x, y) {
    item.crash = { prefix: prefix, frames: frames, frame: 1, x: x, y: y };
    setFrameAt(item.sprite, `${prefix}1`, x, y);
}

function updateCrash(item) {
    const crash = item.crash;
    crash.frame++;
    if(crash.frame > crash.frames) {
        item.sprite.destroy();
        return false;
    }

    setFrameAt(item.sprite, `${crash.prefix}${crash.frame}`, crash.x, crash.y);

    return true;
}

export function updateItems(scene) {
    scene.gameState.items = scene.gameState.items.filter((item) => updateItem(scene, item));
}

export function smoothItems(scene, progress) {
    for(const item of scene.gameState.items) {
        const { path } = item.flight;
        if(item.crash != null || item.frame < 1 || item.frame >= path.length) {
            continue;
        }

        const from = path[item.frame - 1];
        const to = path[item.frame];
        item.sprite.setPosition(Phaser.Math.Linear(from.x, to.x, progress) + item.shiftX, Phaser.Math.Linear(from.y, to.y, progress));
    }
}

function updateItem(scene, item) {
    const game = scene.gameState;
    if(item.crash != null) {
        return updateCrash(item);
    }

    item.frame++;
    const { path, landFrame } = item.flight;
    if(item.frame > path.length) {
        return landItem(scene, item);
    }

    const x = path[item.frame - 1].x + item.shiftX;
    const { y } = path[item.frame - 1];
    item.sprite.setPosition(x, y);
    if(item.type === "bag") {
        item.sprite.setFrame(`beancounters/${game.prefix}bag_spin_${(item.frame - 1) % SPIN_FRAMES + 1}`);
    }

    if(canCatch(scene, item, x, y) && catchItem(scene, item)) {
        lowerAirborne(game);
        item.sprite.destroy();
        return false;
    }

    if(item.type === "bag" && item.frame >= landFrame) {
        dropBag(scene, item, x, y);
    }

    return true;
}

function canCatch(scene, item, x, y) {
    const game = scene.gameState;
    if(game.pengFrame > HOLD_FRAME_LIMIT || isRoundOver(scene) || item.frame <= 6) {
        return false;
    }

    return Math.abs(x - game.pengX) < 90 && y > 600 && y < 820;
}

function catchItem(scene, item) {
    const game = scene.gameState;
    if(item.hazard != null) {
        hitHazard(scene, item);
        return true;
    }

    if(item.type === "bag" && item.frame < item.flight.landFrame) {
        game.pengFrame++;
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
        game.lives++;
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

function landItem(scene, item) {
    const game = scene.gameState;
    lowerAirborne(game);
    if(item.hazard == null) {
        item.sprite.destroy();
        return false;
    }

    const { x, y } = item.flight.path.at(-1);
    game.hazardsOut[item.type] = false;
    startCrash(item, `${item.type}_crash_`, 38, x, Math.max(CRASH_Y, y));
    playSound(scene, item.hazard.sound, 1);

    return true;
}

function dropBag(scene, bag, x, y) {
    const game = scene.gameState;
    startCrash(bag, "bag_crash_", 37, x - CRASH_WIDTH / 2, Math.max(CRASH_Y, y + 10));
    playSound(scene, "sound_splop", 1);
    if(game.levelUpFrame > 0 || game.airborne >= 500) {
        return;
    }

    lowerAirborne(game);
    if(game.mode === 1) {
        return;
    }

    game.bagDropsLeft--;
    updateHud(scene);
    if(game.bagDropsLeft === 0 && game.difficulty === 3) {
        game.bagDropsLeft = game.maxBagDrops;
        loseLife(scene);
    }
}
