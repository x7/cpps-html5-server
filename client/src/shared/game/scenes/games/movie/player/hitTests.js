import { runQueue } from "./clips.js";
import { IDENTITY, growBox, invert, multiply, scaleMatrix, transformBox, transformPoint } from "./matrix.js";
import { alphaMaps, current, getGroupKey } from "./movieData.js";
import { drawFrame, getPieceKey, pickBand } from "./pieces.js";

const SOLID_ALPHA = 64;

export function getBoundsIn(clip, matrix, box = null) {
    if(clip.kind === "sprite" || clip.kind === "button") {
        return getListBounds(clip.records ?? clip.children, matrix, box);
    }

    const local = clip.field?.bounds ?? current.movie.bounds[getPieceKey(clip)] ?? current.movie.bounds[clip.key];

    return local == null ? box : growBox(box, transformBox(local, matrix));
}

export function getListBounds(clips, matrix, box = null) {
    return clips.reduce((bounds, clip) => getBoundsIn(clip, multiply(matrix, clip.matrix), bounds), box);
}

export function getScreenMatrix(clip) {
    return multiply(scaleMatrix(current.ui.stageScale), getWorldMatrix(clip));
}

function getWorldMatrix(clip) {
    let matrix = IDENTITY;
    for(let parent = clip; parent != null; parent = parent.parent) {
        matrix = multiply(parent.matrix, matrix);
    }

    return matrix;
}

export function toLocal(clip, { x, y }) {
    return transformPoint(invert(getWorldMatrix(clip)), x, y);
}

export function getBounds(clip) {
    return getBoundsIn(clip, getWorldMatrix(clip));
}

export function getSize(clip) {
    const [left, top, right, bottom] = getBoundsIn(clip, clip.matrix) ?? [0, 0, 0, 0];

    return { width: right - left, height: bottom - top };
}

function boxHasPoint([left, top, right, bottom], x, y) {
    return x >= left && x <= right && y >= top && y <= bottom;
}

export function hitTest(first, second) {
    const box = first == null ? null : getBounds(first);
    const other = second == null ? null : getBounds(second);
    if(box == null || other == null) {
        return false;
    }

    return box[0] <= other[2] && other[0] <= box[2] && box[1] <= other[3] && other[1] <= box[3];
}

export function hitTestPoint(clip, x, y) {
    if(clip == null || clip.removed) {
        return false;
    }

    return isPointInClip(clip, getWorldMatrix(clip), x, y);
}

function isPointInClip(clip, matrix, x, y) {
    if(clip.kind === "sprite" || clip.kind === "button") {
        return (clip.records ?? clip.children).some((child) => isPointInClip(child, multiply(matrix, child.matrix), x, y));
    }

    const local = current.movie.bounds[clip.key];
    if(clip.kind === "text" || local == null || !boxHasPoint(transformBox(local, matrix), x, y)) {
        return false;
    }

    const piece = current.movie.pieces[getPieceKey(clip)];
    if(piece == null) {
        return current.options.hitsInvisibleShapes === true;
    }

    return getAlphaAt(clip, piece, transformPoint(invert(matrix), x, y)) >= SOLID_ALPHA;
}

function getAlphaAt(clip, piece, point) {
    const { textures } = clip.movie.scene;
    const textureKey = getGroupKey(piece.g);
    if(!textures.exists(textureKey)) {
        return 0;
    }

    const band = pickBand(piece, piece.max);
    const art = piece.bands[band];
    const alphaMap = getAlphaMap(textures, textureKey, `${getPieceKey(clip)}/${band}`);
    const x = Math.floor((point.x - art.x) * art.res);
    const y = Math.floor((point.y - art.y) * art.res);
    if(x < 0 || y < 0 || x >= alphaMap.width || y >= alphaMap.height) {
        return 0;
    }

    return alphaMap.data[y * alphaMap.width + x];
}

function getAlphaMap(textures, textureKey, frameName) {
    if(!alphaMaps.has(frameName)) {
        alphaMaps.set(frameName, readAlpha(textures.getFrame(textureKey, frameName)));
    }

    return alphaMaps.get(frameName);
}

function readAlpha(frame) {
    const { realWidth: width, realHeight: height } = frame;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    drawFrame(context, frame);

    const pixels = context.getImageData(0, 0, width, height).data;

    return { width: width, height: height, data: Uint8Array.from({ length: width * height }, (_, i) => pixels[i * 4 + 3]) };
}

export function pointerMove(movie, x, y) {
    movie.mouse.x = x / current.ui.stageScale;
    movie.mouse.y = y / current.ui.stageScale;
    if(current.options.clipMouseEvents) {
        sendMouseEvent(movie.root, "mouseMove");
    }

    const target = findButton(movie, x, y);
    const hasHand = target != null && (target.useHandCursor ?? target.vars.useHandCursor) !== false;
    setHandCursor(movie, hasHand);
    if(target === movie.hover) {
        return;
    }

    const previous = movie.hover;
    movie.hover = target;
    if(previous != null) {
        previous.state = "u";
        fireButton(previous, "rollOut");
    }

    if(target != null) {
        target.state = movie.pressed === target ? "d" : "o";
        playButtonSound(target, "over");
        fireButton(target, "rollOver");
    }

    runQueue(movie);
}

function setHandCursor(movie, hasHand) {
    if(movie.hasHand === hasHand) {
        return;
    }

    movie.hasHand = hasHand;
    movie.scene.input.setDefaultCursor(hasHand ? "pointer" : "default");
}

export function pointerDown(movie, x, y) {
    pointerMove(movie, x, y);
    sendMouseEvent(movie.root, "mouseDown");

    const target = movie.hover;
    if(target != null) {
        movie.pressed = target;
        target.state = "d";
        playButtonSound(target, "down");
        fireButton(target, "press");
    }

    runQueue(movie);
}

export function pointerUp(movie, x, y) {
    pointerMove(movie, x, y);
    sendMouseEvent(movie.root, "mouseUp");
    runQueue(movie);

    const target = movie.pressed;
    movie.pressed = null;
    if(target == null || target.removed) {
        return;
    }

    if(target !== movie.hover) {
        fireButton(target, "releaseOutside");
        runQueue(movie);

        return;
    }

    target.state = "o";
    fireButton(target, "release");
    runQueue(movie);
}

function findButton(movie, x, y) {
    const hit = movie.hitList.findLast(({ clip, box }) => !clip.removed && boxHasPoint(box, x, y) && isEnabled(clip));

    return hit?.clip ?? null;
}

function isEnabled(clip) {
    if(clip.vars.enabled === false) {
        return false;
    }

    const check = clip.movie.scripts.buttons[clip.key]?.enabled;

    return check == null || check(clip);
}

function playButtonSound(clip, state) {
    const sound = clip.sounds?.[state];
    if(sound != null) {
        clip.movie.scripts.playSound(sound);
    }
}

function fireButton(clip, type) {
    const handler = "on" + type[0].toUpperCase() + type.slice(1);
    clip[handler]?.(clip);
    clip.movie.scripts.buttons[clip.key]?.[type]?.(clip);
}

export function sendMouseEvent(clip, type) {
    if(clip.removed) {
        return;
    }

    clip.events[type]?.(clip);
    if(current.options.clipMouseEvents) {
        clip.vars["on" + type[0].toUpperCase() + type.slice(1)]?.call(clip);
    }

    for(const child of clip.children.slice()) {
        sendMouseEvent(child, type);
    }
}
