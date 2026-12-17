import { getBoundsIn, getScreenMatrix } from "./hitTests.js";
import { decompose, intersectBox, invert, multiply, scaleMatrix, transformBox } from "./matrix.js";
import { current, getGroupKey } from "./movieData.js";
import { collectClip, drawLeaf } from "./movieRenderer.js";
import { getPieceKey, createHiddenSlot, placePiece, createSlot, pickBand } from "./pieces.js";

const MAX_STILL_MASKS = 12;
const stillMasks = new Map();
const movingMasks = new Map();

export function createMask(movie, clip, parentMatrix, context) {
    const matrix = multiply(parentMatrix, clip.matrix);
    const mask = { lastDepth: clip.clipDepth, box: getBoundsIn(clip, matrix), shape: null };
    if(current.options.masks === "filters") {
        mask.box ??= [0, 0, 0, 0];
        mask.shape = collectShapes(movie, clip, parentMatrix, context);
    }

    const shape = getMaskShape(clip);
    if(current.options.masks === "groups" && !isRectangle(shape)) {
        mask.box = null;
        mask.shape = { clip: clip, key: getPieceKey(shape), matrix: shape === clip ? matrix : getScreenMatrix(shape) };
    }

    if(current.options.masks === "textures" && !isRectangle(clip) && current.movie.pieces[getPieceKey(clip)] != null) {
        mask.shape = { key: getPieceKey(clip), matrix: matrix };
    }

    return mask;
}

export function createClipMask(movie, clip, context) {
    const shape = getMaskShape(clip);
    const parentMatrix = getScreenMatrix(shape.parent);
    const mask = createMask(movie, shape, parentMatrix, context);

    return { ...mask, box: getBoundsIn(shape, multiply(parentMatrix, shape.matrix)) };
}

function getMaskShape(clip) {
    if(clip.kind === "sprite" && clip.children.length === 1) {
        return getMaskShape(clip.children[0]);
    }

    return clip;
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

function getPixelMatrix({ res: resolution, x, y }) {
    return scaleMatrix(resolution, -x * resolution, -y * resolution);
}

export function cropToMask(image, leaf, art) {
    if(leaf.mask == null) {
        image.setCrop();
        return true;
    }

    const pixels = transformBox(leaf.mask, multiply(getPixelMatrix(art), invert(leaf.matrix)));
    const [left, top, right, bottom] = intersectBox(pixels, [0, 0, image.frame.width, image.frame.height]);
    if(right <= left || bottom <= top) {
        return false;
    }

    image.setCrop(left, top, right - left, bottom - top);

    return true;
}

export function applyMaskFilter(view, slot, shapes) {
    if(slot.maskFilter != null) {
        slot.maskFilter.active = shapes.length > 0;
    }

    if(shapes.length === 0) {
        return;
    }

    if(slot.maskFilter == null) {
        slot.maskHolder = view.scene.make.container({}, false);
        slot.maskFilter = slot.image.enableFilters().filters.external.addMask(slot.maskHolder);
        slot.maskParts = [];
    }

    while(slot.maskParts.length < shapes.length) {
        slot.maskParts.push(createHiddenSlot(view.scene, slot.maskHolder));
    }

    slot.maskParts.forEach((part, i) => drawMaskPart(view, part, shapes[i]));
}

function drawMaskPart(view, part, shape) {
    const piece = current.movie.pieces[shape?.key];
    if(piece == null || !view.scene.textures.exists(getGroupKey(piece.g))) {
        part.holder.setVisible(false);
        return;
    }

    placePiece(part, shape.key, shape.matrix);
}

export function drawInMaskGroup(view, leaf, layer) {
    const group = view.maskGroups.get(leaf.shape.clip) ?? createMaskGroup(view, leaf.shape.clip);
    if(group.used === 0) {
        group.container.setVisible(true);
        layer.push(group.container);
        drawLeaf(view, group.maskSlot, { key: leaf.shape.key, matrix: leaf.shape.matrix, alpha: 1 });
    }

    const slot = group.slots[group.used] ?? createSlot(view.scene, group.container);
    group.slots[group.used++] = slot;
    drawLeaf(view, slot, leaf);
}

function createMaskGroup(view, maskClip) {
    const container = view.scene.add.container(0, 0);
    const maskSlot = createHiddenSlot(view.scene);
    view.container.add(container);
    container.enableFilters();
    container.filters.external.addMask(maskSlot.holder);

    const group = { container: container, maskSlot: maskSlot, slots: [], used: 0 };
    view.maskGroups.set(maskClip, group);

    return group;
}

export function hideUnusedMaskGroups(view, layers) {
    for(const [maskClip, group] of view.maskGroups) {
        if(maskClip.removed) {
            group.container.destroy();
            group.maskSlot.holder.destroy();
            view.maskGroups.delete(maskClip);
            continue;
        }

        for(const slot of group.slots.slice(group.used)) {
            slot.holder.setVisible(false);
        }

        if(group.used === 0) {
            group.container.setVisible(false);
            layers.push(group.container);
        }
    }
}

export function destroyMasks(view) {
    for(const group of view.maskGroups.values()) {
        group.maskSlot.holder.destroy();
    }

    view.maskGroups.clear();
}

export function resetMaskTextures() {
    stillMasks.clear();
    movingMasks.clear();
}

export function applyMaskTexture(view, image, leaf, art) {
    const { textures } = view.scene;
    const { shape } = leaf;
    const piece = current.movie.pieces[shape.key];
    const maskTexture = getGroupKey(piece.g);
    if(!textures.exists(maskTexture)) {
        return;
    }

    const band = pickBand(piece, Math.abs(decompose(shape.matrix).scaleX));
    const maskFrame = textures.getFrame(maskTexture, `${shape.key}/${band}`);
    const name = `${current.assetKey}masked:${image.frame.name}|${shape.key}/${band}`;
    const offset = multiply(invert(leaf.matrix), shape.matrix);
    const position = offset.map((value) => value.toFixed(2)).join(",");
    const draw = (canvas) => drawMasked(canvas, image.frame, maskFrame, getMaskPixels(art, offset, piece.bands[band]));

    const still = getStillMask(textures, name, position, draw);
    if(still != null) {
        image.setTexture(still);
        return;
    }

    if(current.options.redrawsMasks) {
        image.setTexture(getMovingMask(textures, `${name}|live`, position, draw));
    }
}

function getStillMask(textures, name, position, draw) {
    const key = `${name}|${position}`;
    if(textures.exists(key)) {
        return key;
    }

    const count = stillMasks.get(name) ?? 0;
    if(count >= MAX_STILL_MASKS) {
        return null;
    }

    stillMasks.set(name, count + 1);
    textures.addCanvas(key, draw(document.createElement("canvas")));

    return key;
}

function getMovingMask(textures, key, position, draw) {
    const existing = textures.exists(key) ? movingMasks.get(key) : null;
    if(existing?.position === position) {
        return key;
    }

    const canvas = draw(existing?.canvas ?? document.createElement("canvas"));
    movingMasks.set(key, { canvas, position });
    if(existing == null) {
        textures.addCanvas(key, canvas);
        return key;
    }

    textures.get(key).refresh();

    return key;
}

function getMaskPixels(art, offset, maskArt) {
    const fromMask = scaleMatrix(1 / maskArt.res, maskArt.x, maskArt.y);

    return multiply(getPixelMatrix(art), multiply(offset, fromMask));
}

function drawMasked(canvas, frame, maskFrame, maskMatrix) {
    canvas.width = frame.width;
    canvas.height = frame.height;

    const context = canvas.getContext("2d");
    drawFrame(context, frame);
    context.globalCompositeOperation = "destination-in";
    context.setTransform(...maskMatrix);
    drawFrame(context, maskFrame);

    return canvas;
}

function drawFrame(context, frame) {
    const { width, height } = frame;
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, width, height, 0, 0, width, height);
}
