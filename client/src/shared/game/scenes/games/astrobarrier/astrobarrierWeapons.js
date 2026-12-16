import levelData from "../../../gamedata/games/astrobarrier/levels.json";
import { moveSprite, playSound } from "./astrobarrierHelper.js";
import { findTarget, positionTarget } from "./astrobarrierTargets.js";

const { rules, directions, turretFrames } = levelData;

const TURRET_MOVES = {
    followShip: (position, shipX) => {
        position.x = shipX;
    },
    followShipDown: (position, shipX) => {
        position.y = shipX + 120;
    },
    circle: (position, shipX) => {
        position.x = 300 - Math.sin(shipX / 40) * 35;
        position.y = 200 + Math.cos(shipX / 40) * 100;
    }
};

export function setupWeapons(scene, { turretDirection }) {
    scene.shot.flying = false;
    scene.turretShot.flying = false;
    scene.turretBullet.visible = false;
    scene.ship.setFrame("astrobarrier/ship1");
    scene.turret = findTarget(scene, "turret");
    if(scene.turret != null) {
        scene.turret.direction = turretDirection;
        scene.turret.frame = turretFrames[turretDirection];
        positionTarget(scene.turret);
    }
}

export function moveShip({ gameState, keys, ship }) {
    if(gameState.shipDestroyed) {
        return;
    }

    if((keys.left.isDown || keys.a.isDown) && gameState.shipX > rules.shipMin) {
        gameState.shipX -= rules.shipStep;
    }

    if((keys.right.isDown || keys.d.isDown) && gameState.shipX < rules.shipMax) {
        gameState.shipX += rules.shipStep;
    }

    moveSprite(ship, gameState.shipX, rules.shipY);
}

export function updateTurret({ turret, level, gameState }) {
    if(turret == null || turret.destroyed) {
        return;
    }

    TURRET_MOVES[level.turretMove]?.(turret.position, gameState.shipX);
    positionTarget(turret);
}

export function fireShot(scene) {
    const { gameState, shot, turret, turretShot } = scene;
    if(!scene.keys.space.isDown || shot.flying || gameState.levelCleared) {
        return;
    }

    gameState.ammo--;
    shot.flying = true;
    scene.bullet.setFrame("astrobarrier/bullet2");
    playSound(scene, "shoot", 0.6);
    if(turret != null && !turret.destroyed && !turretShot.flying) {
        turretShot.flying = true;
        Object.assign(turretShot, turret.position);
    }
}

export function stopShot(scene) {
    scene.shot.flying = false;
    scene.bullet.setFrame("astrobarrier/bullet1");
}

export function moveShot(scene) {
    const { shot, bullet, gameState } = scene;
    if(shot.flying) {
        shot.y = Math.max(shot.y - rules.bulletSpeed, rules.bulletTop);
    }

    if(!shot.flying) {
        stopShot(scene);
        shot.x = gameState.shipX;
        shot.y = rules.shipY;
    }

    moveSprite(bullet, shot.x, shot.y);
    if(shot.y <= rules.bulletTop) {
        stopShot(scene);
    }
}

export function moveTurretShot({ turret, turretShot, turretBullet }) {
    if(turret == null) {
        return;
    }

    if(!turretShot.flying) {
        Object.assign(turretShot, turret.position);
    }

    if(turretShot.flying && !turret.destroyed) {
        const direction = directions[turret.direction];
        turretShot.x += direction.x * rules.turretBulletSpeed;
        turretShot.y += direction.y * rules.turretBulletSpeed;
    }

    const { x, y } = turretShot;
    turretBullet.visible = turretShot.flying;
    moveSprite(turretBullet, x, y);
    if(x < -40 || x > 400 || y < 0 || y > 480) {
        turretShot.flying = false;
    }
}
