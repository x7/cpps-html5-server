import Phaser from "phaser";

export function restart(clip, path, from, to) {
    const target = clip?.child(path);
    target?.gotoAndStop(from);
    target?.gotoAndStop(to);
}

export function distanceTo(clip, x, y) {
    return findDistance(clip.x, clip.y, x, y);
}

export function inBox(x, y, centerX, centerY, halfWidth, halfHeight) {
    return x > centerX - halfWidth && x < centerX + halfWidth && y > centerY - halfHeight && y < centerY + halfHeight;
}

export function contactPoint(points, hits) {
    let found = null;
    for(const point of points) {
        if(!hits(point.x, point.y)) {
            return found;
        }

        found = point;
    }

    return found;
}

export function findAngle(fromX, fromY, toX, toY) {
    const angle = Math.atan2(toY - fromY, toX - fromX);

    return Math.round(angle / Math.PI * 180);
}

export function findDistance(fromX, fromY, toX, toY) {
    const x = Math.round(toX - fromX);
    const y = Math.round(toY - fromY);

    return Math.round(Math.sqrt(x * x + y * y));
}

export function motionX(angle, strength) {
    return Math.cos(Phaser.Math.DegToRad(angle)) * strength;
}

export function motionY(angle, strength) {
    return Math.sin(Phaser.Math.DegToRad(angle)) * strength;
}

export function rotatedX(pointX, pointY, parentX, parentY, parentAngle) {
    const angle = findAngle(0, 0, pointX, pointY) + parentAngle;

    return parentX + motionX(angle, findDistance(0, 0, pointX, pointY));
}

export function rotatedY(pointX, pointY, parentX, parentY, parentAngle) {
    const angle = findAngle(0, 0, pointX, pointY) + parentAngle;

    return parentY + motionY(angle, findDistance(0, 0, pointX, pointY));
}

export function rotatePoint(x, y, angle) {
    const cos = Math.cos(Phaser.Math.DegToRad(angle));
    const sin = Math.sin(Phaser.Math.DegToRad(angle));

    return { x: x * cos - y * sin, y: x * sin + y * cos };
}

export function random(range) {
    return Math.floor(Math.random() * range);
}

export function int(value) {
    return Math.trunc(value);
}

export function spring(position, target, strength, slack = 0) {
    if(position > target + slack) {
        return -Math.abs(position - target) * strength;
    }

    if(position < target - slack) {
        return Math.abs(position - target) * strength;
    }

    return 0;
}

export function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
}
