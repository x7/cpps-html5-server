import { moveSprite, playSound } from "./astrobarrierHelper.js";
import { findTarget, positionTarget } from "./astrobarrierTargets.js";

const DIRECTIONS = {
    up: { x: 0, y: -1, angle: 0 },
    right: { x: 1, y: 0, angle: 90 },
    down: { x: 0, y: 1, angle: 180 },
    left: { x: -1, y: 0, angle: 270 }
};

const TURRET_FRAMES = { up: 1, right: 2, down: 3, left: 4 };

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
        scene.turret.frame = TURRET_FRAMES[turretDirection];
        positionTarget(scene.turret);
    }
}

export function moveShip({ gameState, pressed, ship }) {
    if(gameState.shipDestroyed) {
        return;
    }

    if(pressed.left && gameState.shipX > 48) {
        gameState.shipX -= 5;
    }

    if(pressed.right && gameState.shipX < 352) {
        gameState.shipX += 5;
    }

    moveSprite(ship, gameState.shipX, 459.9);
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
    if(!scene.pressed.space || shot.flying || gameState.levelCleared) {
        return;
    }

    gameState.ammo--;
    if(gameState.screen === "playing") {
        gameState.totalShots++;
    }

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
        shot.y = Math.max(shot.y - 24, 60);
    }

    if(!shot.flying) {
        stopShot(scene);
        shot.x = gameState.shipX;
        shot.y = 459.9;
    }

    moveSprite(bullet, shot.x, shot.y);
    if(shot.y <= 60) {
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

    const direction = DIRECTIONS[turret.direction];
    turretBullet.setAngle(direction.angle);
    if(turretShot.flying && !turret.destroyed) {
        turretShot.x += direction.x * 30;
        turretShot.y += direction.y * 30;
    }

    const { x, y } = turretShot;
    turretBullet.visible = turretShot.flying;
    moveSprite(turretBullet, x, y);
    if(x < -40 || x > 400 || y < 0 || y > 480) {
        turretShot.flying = false;
    }
}
