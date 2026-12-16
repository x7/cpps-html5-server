import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchPhysics.js";

export function restart(clip, path, from, to) {
    const target = clip?.child(path);
    target?.gotoAndStop(from);
    target?.gotoAndStop(to);
}

export function distanceTo(clip, x, y) {
    return findDistance(clip.x, clip.y, x, y);
}

export function angleFrom(x, y, clip) {
    return findAngle(x, y, clip.x, clip.y);
}

export function push(angle, strength) {
    return { x: motionX(angle, strength), y: motionY(angle, strength) };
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
