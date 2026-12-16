import { growBox, IDENTITY, invert, multiply, transformBox, transformPoint } from "./matrix.js";
import { alphaMaps, current, getGroupKey } from "./movieState.js";
import { getPieceKey, pickBand } from "./pieces.js";

const SOLID_ALPHA = 64;

export function getBoundsIn(clip, matrix, box = null) {
    if(clip.kind === "sprite" || clip.kind === "button") {
        return getListBounds(clip.records ?? clip.children, matrix, box);
    }

    const local = clip.field?.bounds ?? current.movie.bounds[clip.key];

    return local == null ? box : growBox(box, transformBox(local, matrix));
}

export function getListBounds(clips, matrix, box = null) {
    return clips.reduce((bounds, clip) => getBoundsIn(clip, multiply(matrix, clip.matrix), bounds), box);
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

export function boxHasPoint([left, top, right, bottom], x, y) {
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
    const { width, height } = frame;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, width, height, 0, 0, width, height);

    const pixels = context.getImageData(0, 0, width, height).data;

    return { width: width, height: height, data: Uint8Array.from({ length: width * height }, (_, i) => pixels[i * 4 + 3]) };
}
