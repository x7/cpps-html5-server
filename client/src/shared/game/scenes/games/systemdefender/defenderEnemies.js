import enemyTypes from "../../../gamedata/games/systemdefender/enemies.json";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { playSound } from "../movie/movieGameHelper.js";
import { endLevel } from "./defenderGame.js";
import { addEnergy } from "./defenderHud.js";
import { dropEnergy, dropUpgrade } from "./defenderUpgrades.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const CPU_HEALTH = 15;
const STAMPS = {
    garbageDisposal: 300,
    noUpgrades: { 100: 302, 250: 310 },
    noDamage: { 100: 306, 250: 312 }
};

export function addEnemy(game, { type, health, speed }, dropsUpgrade) {
    const holder = game.engine.child("enemies");
    const clip = holder.attach(enemyTypes[type].view, null, holder.nextLayer);
    game.enemies.push({
        type: type,
        clip: clip,
        speed: speed,
        health: health,
        fullHealth: health,
        dropsUpgrade: dropsUpgrade,
        direction: "forward",
        corner: 0,
        turning: true,
        arrived: false
    });
}

export function moveEnemies(game) {
    for(const enemy of game.enemies) {
        moveEnemy(enemy, game.level.path);
    }
}

function moveEnemy(enemy, path) {
    if(enemy.turning) {
        turnCorner(enemy, path);
    }

    if(enemy.arrived) {
        return;
    }

    const corner = path[enemy.corner];
    const { clip } = enemy;
    const angle = Math.atan2(corner.y - clip.y, corner.x - clip.x);
    const distance = Math.hypot(corner.x - clip.x, corner.y - clip.y);
    enemy.turning = distance < 7;
    clip.x += enemy.speed * Math.cos(angle);
    clip.y += enemy.speed * Math.sin(angle);
}

function turnCorner(enemy, path) {
    const from = path[enemy.corner];
    enemy.clip.setPosition(from.x, from.y);
    enemy.corner++;

    const to = path[enemy.corner];
    if(to == null) {
        enemy.arrived = true;
        enemy.clip.visible = false;

        return;
    }

    enemy.direction = getDirection(from, to);
    enemy.clip.child("animation").gotoAndPlay(enemy.direction);
}

function getDirection(from, to) {
    if(Math.abs(to.y - from.y) < 2) {
        return to.x < from.x ? "left" : "right";
    }

    return to.y < from.y ? "back" : "forward";
}

export function hitEnemies(game, { x, y }, damage) {
    const hit = game.enemies.filter((enemy) => enemy.clip.x === x && enemy.clip.y === y);
    for(const enemy of hit) {
        enemy.health -= damage;
        enemy.clip.child("healthBar.bar").scaleX = Math.max(0, enemy.health / enemy.fullHealth);
        if(enemy.health <= 0) {
            killEnemy(game, enemy);
        }
    }
}

function killEnemy(game, enemy) {
    const { clip } = enemy;
    game.enemies = game.enemies.filter((other) => other !== enemy);
    game.killed++;
    trackEarned("enemy", 1);
    earnKillStamps(game);
    addEnergy(game, 10);
    if(enemy.dropsUpgrade) {
        dropUpgrade(game, clip.x, clip.y);
    }

    dropEnergy(game, clip.x, clip.y);
    clip.child("healthBar").visible = false;
    clip.child("animation").gotoAndPlay(enemy.direction + "Explode");

    const explodedAt = game.time + 1900;
    clip.onEnterFrame = () => {
        if(game.time >= explodedAt) {
            clip.remove();
        }
    };
}

function earnKillStamps({ killed, hasUpgraded, cpuHits }) {
    if(killed === 100) {
        earnStamp(STAMPS.garbageDisposal);
    }

    if(!hasUpgraded) {
        earnStamp(STAMPS.noUpgrades[killed]);
    }

    if(cpuHits === 0) {
        earnStamp(STAMPS.noDamage[killed]);
    }
}

export function hitCpu(game) {
    const arrived = game.enemies.filter((enemy) => enemy.arrived);
    for(const enemy of arrived) {
        game.enemies = game.enemies.filter((other) => other !== enemy);
        enemy.clip.remove();
        damageCpu(game, enemyTypes[enemy.type].cpuDamage);
    }

    if(game.cpuHits >= CPU_HEALTH) {
        endLevel(game, false);
    }
}

function damageCpu(game, amount) {
    const oldLabel = getDamageLabel(game.cpuHits);
    game.cpuHits += amount;
    playSound(game.scene, "enemyHitCpu");

    const cpu = game.board.child("CPU");
    cpu.child("healthBar.bar").scaleX = Math.max(0, (CPU_HEALTH - game.cpuHits) / CPU_HEALTH);
    const label = getDamageLabel(game.cpuHits);
    if(label !== oldLabel) {
        cpu.gotoAndPlay(label);
    }
}

function getDamageLabel(hits) {
    if(hits >= 12) {
        return "damageStateFour";
    }

    if(hits >= 8) {
        return "damageStateThree";
    }

    if(hits >= 5) {
        return "damageStateTwo";
    }

    return hits >= 2 ? "damageStateOne" : null;
}
