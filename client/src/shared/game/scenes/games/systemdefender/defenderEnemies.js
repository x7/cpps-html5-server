import enemyTypes from "../../../gamedata/games/systemdefender/enemies.json";
import { playSound } from "../movie/movieGameHelper.js";
import { endLevel } from "./defenderGame.js";
import { addEnergy } from "./defenderHud.js";
import { dropEnergy, dropUpgrade } from "./defenderUpgrades.js";

const CPU_HEALTH = 15;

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

    const [cornerX, cornerY] = path[enemy.corner];
    const { clip } = enemy;
    const angle = Math.atan2(cornerY - clip.y, cornerX - clip.x);
    const distance = Math.hypot(cornerX - clip.x, cornerY - clip.y);
    enemy.turning = distance < 7;
    clip.x += enemy.speed * Math.cos(angle);
    clip.y += enemy.speed * Math.sin(angle);
}

function turnCorner(enemy, path) {
    const from = path[enemy.corner];
    enemy.clip.setPosition(...from);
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

function getDirection([fromX, fromY], [toX, toY]) {
    if(Math.abs(toY - fromY) < 2) {
        return toX < fromX ? "left" : "right";
    }

    return toY < fromY ? "back" : "forward";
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
