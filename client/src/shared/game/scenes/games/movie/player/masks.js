import { getBoundsIn } from "./hitTests.js";
import { intersectBox, invert, multiply, transformBox } from "./matrix.js";
import { collectClip } from "./movieRenderer.js";
import { current } from "./movieState.js";
import { getPieceKey } from "./pieces.js";

export function createMask(movie, clip, parentMatrix, context) {
    const matrix = multiply(parentMatrix, clip.matrix);
    const mask = { lastDepth: clip.clipDepth, box: getBoundsIn(clip, matrix), shape: null };
    if(current.options.masks === "filters") {
        mask.box ??= [0, 0, 0, 0];
        mask.shape = collectShapes(movie, clip, parentMatrix, context);
    }

    if(current.options.masks === "groups" && !isRectangle(clip)) {
        mask.box = null;
        mask.shape = { clip: clip, key: getPieceKey(clip), matrix: matrix };
    }

    if(current.options.masks === "textures" && !isRectangle(clip) && current.movie.pieces[getPieceKey(clip)] != null) {
        mask.shape = { key: getPieceKey(clip), matrix: matrix };
    }

    return mask;
}

function isRectangle(clip) {
    return clip.kind !== "leaf" || current.movie.rects.includes(clip.key) || current.movie.rects.includes(getPieceKey(clip));
}

function collectShapes(movie, clip, parentMatrix, context) {
    const shapes = [];
    const hitList = movie.hitList;
    const visibleClip = { ...clip, visible: true, alpha: 1 };
    movie.hitList = [];
    collectClip(movie, visibleClip, parentMatrix, { ...context, mask: null, shape: null, alpha: 1, effect: null, body: false }, shapes);
    movie.hitList = hitList;

    return shapes.filter((shape) => shape.key != null);
}

export function joinMask(context, mask) {
    if(mask == null) {
        return context;
    }

    return { ...context, mask: intersectBox(context.mask, mask.box), shape: mask.shape ?? context.shape };
}

export function cropToMask(image, leaf, art) {
    if(leaf.mask == null) {
        image.setCrop();
        return true;
    }

    const toPixels = [art.res, 0, 0, art.res, -art.x * art.res, -art.y * art.res];
    const pixels = transformBox(leaf.mask, multiply(toPixels, invert(leaf.matrix)));
    const [left, top, right, bottom] = intersectBox(pixels, [0, 0, image.frame.width, image.frame.height]);
    if(right <= left || bottom <= top) {
        return false;
    }

    image.setCrop(left, top, right - left, bottom - top);

    return true;
}
