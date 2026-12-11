import { attachMovie, getChild, gotoAndPlay, gotoAndStop, removeMovieClip } from "./pufflelaunchMovie.js";
import { findAngle, findDistance, motionX, motionY } from "./pufflelaunchPhysics.js";

export function named(clip, path) {
    if(clip == null) {
        return null;
    }

    return getChild(clip, path);
}

export function show(clip, path, frame) {
    gotoAndStop(named(clip, path), frame);
}

export function restart(clip, path, from, to) {
    const target = named(clip, path);
    gotoAndStop(target, from);
    gotoAndStop(target, to);
}

export function playOn(clip, path, frame) {
    gotoAndPlay(named(clip, path), frame);
}

export function attach(parent, exportName, name, depth) {
    if(parent == null) {
        return null;
    }

    return attachMovie(parent, exportName, name, depth);
}

export function remove(clip) {
    removeMovieClip(clip);
}

export function distanceTo(clip, x, y) {
    return findDistance(clip._x, clip._y, x, y);
}

export function angleFrom(x, y, clip) {
    return findAngle(x, y, clip._x, clip._y);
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
