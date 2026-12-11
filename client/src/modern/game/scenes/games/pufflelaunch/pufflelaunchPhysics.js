const DEGREES = 0.017453292519943295;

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
    return Math.cos(angle * DEGREES) * strength;
}

export function motionY(angle, strength) {
    return Math.sin(angle * DEGREES) * strength;
}

export function rotatedX(pointX, pointY, parentX, parentY, parentAngle) {
    const angle = findAngle(0, 0, pointX, pointY) + parentAngle;

    return parentX + motionX(angle, findDistance(0, 0, pointX, pointY));
}

export function rotatedY(pointX, pointY, parentX, parentY, parentAngle) {
    const angle = findAngle(0, 0, pointX, pointY) + parentAngle;

    return parentY + motionY(angle, findDistance(0, 0, pointX, pointY));
}

// flash.geom.Matrix.rotate on the translation part
export function rotatePoint(x, y, angle) {
    const cos = Math.cos(angle * DEGREES);
    const sin = Math.sin(angle * DEGREES);

    return { x: x * cos - y * sin, y: x * sin + y * cos };
}

// as2 random(n)
export function random(range) {
    return Math.floor(Math.random() * range);
}

// as2 int()
export function int(value) {
    return Math.trunc(value);
}

// pull towards a target, nothing inside the slack
export function spring(pos, target, strength, slack = 0) {
    if(pos > target + slack) {
        return -Math.abs(pos - target) * strength;
    }

    if(pos < target - slack) {
        return Math.abs(pos - target) * strength;
    }

    return 0;
}

export function isNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
}
