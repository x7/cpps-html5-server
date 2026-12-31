import Phaser from "phaser";
import { moveSprite, playSound } from "./astrobarrierHelper.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const NEVER_HIT = ["secret", "train"];

const SNAP_DISTANCE = 60;

function placeSprite(sprite, { x, y }, { angle = 0, flip = false }) {
    sprite.setAngle(angle);
    sprite.setScale(0.7, flip ? -0.7 : 0.7);
    moveSprite(sprite, x, y);
}

export function createTarget(data, sprite) {
    return {
        data: data,
        sprite: sprite,
        position: isMoving(data) ? getPathPoint(data, 1) : { x: data.x, y: data.y },
        frame: 1,
        pathTick: 1,
        direction: "right",
        hit: false,
        stopped: false,
        opening: false,
        destroyed: false,
        visible: true
    };
}

export function positionTarget({ data, sprite, position, frame, pathTick, visible }) {
    sprite.visible = visible;
    sprite.setFrame(`astrobarrier/${data.art}${frame}`);
    placeSprite(sprite, isMoving(data) ? getPathPoint(data, pathTick) : position, data);
}

export function addDecor(scene, piece) {
    const decor = scene.add.image(0, 0, "astrobarrier", `astrobarrier/${piece.art}`);
    placeSprite(decor, piece, piece);

    return decor;
}

export function buildLevel(scene, level) {
    scene.decorContainer.removeAll(true);
    scene.targetContainer.removeAll(true);
    scene.motion.clear();
    scene.decorContainer.add(level.decor.map((piece) => addDecor(scene, piece)));
    scene.targets = level.targets.map((data) => {
        const sprite = scene.add.sprite(0, 0, "astrobarrier", `astrobarrier/${data.art}1`);
        const target = createTarget(data, sprite);
        scene.targetContainer.add(sprite);
        positionTarget(target);

        return target;
    });
}

export function findTarget(scene, type) {
    return scene.targets.find((target) => target.data.type === type);
}

export function updateTargets(scene) {
    for(const target of scene.targets) {
        animateTarget(target);
        positionTarget(target);
    }
}

function animateTarget(target) {
    const { type } = target.data;
    if(isMoving(target.data) && !target.stopped) {
        target.pathTick = target.pathTick % getPathTicks(target.data) + 1;
        return;
    }

    if(type === "orangeBlock" && target.opening && target.frame < 18) {
        target.frame++;
    }

    if(type === "secret") {
        target.frame = Math.min(target.frame + 1, target.opening ? 20 : 13);
        target.visible = target.frame < 20;
    }
}

export function overlaps(first, second) {
    return Phaser.Geom.Intersects.RectangleToRectangle(first.getBounds(), second.getBounds());
}

function canHit(scene, target, bullet) {
    const { type } = target.data;
    if(type === "yellow") {
        return !target.hit;
    }

    if(type === "orangeBlock") {
        return target.frame < 18;
    }

    if(type === "turret") {
        return !target.destroyed && bullet !== scene.turretBullet;
    }

    return !NEVER_HIT.includes(type);
}

export function hitTargets(scene, bullet) {
    const hitList = scene.targets.filter((target) => canHit(scene, target, bullet) && overlaps(bullet, target.sprite));
    for(const target of hitList) {
        HIT_HANDLERS[target.data.type]?.(scene, target, bullet === scene.turretBullet);
    }

    return hitList.length > 0;
}

function scoreHit(scene, target, { frame, score, sound, volume }) {
    if(target.hit) {
        return;
    }

    target.frame = frame;
    target.hit = true;
    target.stopped = true;
    scene.gameState.hits++;
    scene.gameState.score += score;
    trackEarned(target.data.type, score);
    playSound(scene, sound, volume);
}

const HIT_HANDLERS = {
    target: (scene, target) => {
        scoreHit(scene, target, { frame: 2, score: 10, sound: "barrierHit", volume: 0.6 });
    },
    slide: (scene, target) => {
        scoreHit(scene, target, { frame: 2, score: 25, sound: "slide", volume: 0.6 });
    },
    bonus: (scene, target) => {
        scoreHit(scene, target, { frame: 2, score: 500, sound: "startgame", volume: 0.5 });
    },
    yellow: (scene, target) => {
        if(target.frame > 1) {
            scoreHit(scene, target, { frame: 3, score: 10, sound: "barrierHit", volume: 0.6 });
            return;
        }

        target.frame = 2;
        scene.gameState.hits++;
        scene.gameState.score += 25;
        trackEarned("yellow", 25);
        playSound(scene, "yellowHit", 0.6);
    },
    extraLife: (scene, target, byTurret) => {
        if(target.hit || scene.gameState.hits > 0) {
            scoreHit(scene, target, { frame: 2, score: 25, sound: "barrierHit", volume: 0.6 });
            return;
        }

        scene.gameState.lives++;
        scene.gameState.extraLives++;
        if(byTurret) {
            earnStamp(55);
        }

        if(scene.gameState.extraLives === 8) {
            earnStamp(61);
        }

        scoreHit(scene, target, { frame: 3, score: 100, sound: "oneup", volume: 1 });
    },
    orangeSwitch: (scene, target, byTurret) => {
        if(!byTurret && scene.gameState.screen === "playing") {
            scene.gameState.totalShots--;
        }

        if(target.frame === 2) {
            return;
        }

        for(const block of scene.targets.filter(({ data }) => data.type === "orangeBlock")) {
            block.opening = true;
            scene.gameState.score += 5;
            trackEarned("orangeBlock", 5);
        }

        target.frame = 2;
        playSound(scene, "orangeSwitch", 0.3);
    },
    turret: (scene, target) => {
        target.destroyed = true;
        target.frame = 5;
        scene.gameState.score += 5;
        trackEarned("turret", 5);
        playSound(scene, "turretSplode", 0.5);
    }
};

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

function isMoving({ path, circle }) {
    return path != null || circle != null;
}

export function getPathTicks({ path, circle }) {
    return circle?.ticks ?? path.at(-1).tick;
}

function getPathPoint(data, tick) {
    const currentTick = Math.min(tick, getPathTicks(data));

    return data.circle != null ? getCirclePoint(data.circle, currentTick) : getLinePoint(data.path, currentTick);
}

function getLinePoint(path, tick) {
    const nextIndex = Math.max(1, path.findIndex((point) => tick <= point.tick));
    const from = path[nextIndex - 1];
    const to = path[nextIndex];
    const progress = (tick - from.tick) / (to.tick - from.tick);

    return {
        x: Phaser.Math.Linear(from.x, to.x, progress),
        y: Phaser.Math.Linear(from.y, to.y, progress)
    };
}

function getCirclePoint({ x, y, radius, from, to, ticks, andBack }, tick) {
    const progress = (tick - 1) / (ticks - 1);
    const turned = andBack ? 1 - Math.abs(progress * 2 - 1) : progress;
    const angle = Phaser.Math.DegToRad(Phaser.Math.Linear(from, to, turned));

    return {
        x: x + Math.cos(angle) * radius,
        y: y + Math.sin(angle) * radius
    };
}
