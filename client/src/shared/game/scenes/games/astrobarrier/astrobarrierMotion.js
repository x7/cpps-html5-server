import Phaser from "phaser";

const SNAP_DISTANCE = 60;

function getMovingSprites({ ship, bullet, turretBullet, targets }) {
    return [ship, bullet, turretBullet, ...targets.map((target) => target.sprite)];
}

export function restoreMotion(scene) {
    for(const [sprite, { toX, toY }] of scene.motion) {
        sprite.setPosition(toX, toY);
    }
}

export function recordMotion(scene) {
    for(const sprite of getMovingSprites(scene)) {
        scene.motion.set(sprite, { fromX: sprite.x, fromY: sprite.y, toX: sprite.x, toY: sprite.y });
    }
}

export function smoothMotion(scene, progress) {
    for(const [sprite, motion] of scene.motion) {
        motion.toX = sprite.x;
        motion.toY = sprite.y;
        if(Phaser.Math.Distance.Between(motion.fromX, motion.fromY, motion.toX, motion.toY) <= SNAP_DISTANCE) {
            sprite.setPosition(Phaser.Math.Linear(motion.fromX, motion.toX, progress), Phaser.Math.Linear(motion.fromY, motion.toY, progress));
        }
    }
}
