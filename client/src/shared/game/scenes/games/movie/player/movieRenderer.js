import Phaser from "phaser";
import { getBoundsIn, getScreenMatrix, getListBounds } from "./hitTests.js";
import { drawInMaskGroup, hideUnusedMaskGroups, applyMaskFilter, applyMaskTexture, createClipMask, createMask, cropToMask, joinMask } from "./masks.js";
import { IDENTITY, intersectBox, multiply, scaleMatrix, transformBox } from "./matrix.js";
import { current, getGroupKey } from "./movieData.js";
import { drawText } from "./movieText.js";
import { createSlot, getPieceKey, getTint, mixEffects, placePiece, tintColor } from "./pieces.js";

const COLLECTORS = { sprite: collectSprite, button: collectButton, text: collectText, leaf: collectLeaf };

export function createMovieView(scene, parent) {
    const container = scene.add.container(0, 0);
    parent.add(container);

    return {
        scene: scene,
        container: container,
        slots: [],
        maskGroups: new Map(),
        tintLayers: new Map(),
        missing: new Set(),
        used: new Set()
    };
}

export function renderMovie(movie, bodyColor) {
    movie.hitList = [];
    renderClip(movie, movie.view, movie.root, bodyColor);
}

// every clip gets its own view, so a room can put penguins between them
export function renderLayers(movie, layers) {
    movie.hitList = [];
    for(const { clip, view } of layers) {
        renderClip(movie, view, clip);
    }
}

function renderClip(movie, view, clip, bodyColor) {
    const { stageScale, width, height } = current.ui;
    const items = [];
    const context = {
        alpha: 1,
        effect: null,
        body: false,
        bodyColor: bodyColor,
        mask: null,
        textMask: null,
        shape: null,
        tintClip: null,
        outline: false,
        screen: [0, 0, width, height]
    };
    view.missing.clear();
    view.used.clear();
    collectClip(movie, clip, scaleMatrix(stageScale), context, items);

    const { list } = view.container;
    const layers = drawItems(movie, view, items);
    list.length = 0;
    list.push(...layers);
}

function drawItems(movie, view, items) {
    const layers = [];
    const shownTexts = new Set();
    let usedSlots = 0;
    resetTintLayers(view);
    for(const group of view.maskGroups.values()) {
        group.used = 0;
    }

    for(const item of items) {
        const layer = item.tintClip == null ? layers : getTintLayer(view, item.tintClip, layers);
        if(item.clip != null) {
            layer.push(drawText(movie, item));
            item.clip.view = view;
            shownTexts.add(item.clip);
            continue;
        }

        if(item.shape != null && current.options.masks === "groups") {
            drawInMaskGroup(view, item, layer);
            continue;
        }

        const slot = view.slots[usedSlots] ?? createSlot(view.scene, view.container);
        view.slots[usedSlots++] = slot;
        drawLeaf(view, slot, item);
        layer.push(slot.holder);
    }

    const unusedSlots = view.slots.slice(usedSlots).map((slot) => slot.holder);
    const unusedTexts = [...movie.texts].filter((clip) => clip.view === view && !shownTexts.has(clip)).map((clip) => clip.textObject);
    for(const hidden of [...unusedSlots, ...unusedTexts]) {
        hidden.setVisible(false);
        layers.push(hidden);
    }

    hideUnusedMaskGroups(view, layers);
    hideUnusedTintLayers(view, layers);

    return layers;
}

export function drawLeaf(view, slot, leaf) {
    const piece = current.movie.pieces[leaf.key];
    if(piece == null || piece.hit || leaf.alpha <= 0) {
        slot.holder.setVisible(false);
        return;
    }

    if(!view.scene.textures.exists(getGroupKey(piece.g))) {
        view.missing.add(piece.g);
        slot.holder.setVisible(false);

        return;
    }

    view.used.add(piece.g);

    const art = placePiece(slot, leaf.key, leaf.matrix);
    if(leaf.shape != null && current.options.masks === "textures") {
        applyMaskTexture(view, slot.image, leaf, art);
    }

    slot.image.setAlpha(Math.min(1, leaf.alpha));
    applyTint(slot.image, leaf);
    slot.holder.setVisible(cropToMask(slot.image, leaf, art));
    if(current.options.masks === "filters") {
        applyMaskFilter(view, slot, leaf.shape ?? []);
    }
}

function applyTint(image, leaf) {
    if(leaf.body) {
        image.setTint(tintColor(leaf.bodyColor, leaf.effect));
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    const tint = getTint(leaf.effect);
    image.setTint(tint?.color ?? 0xffffff);
    image.setTintMode(tint?.mode ?? Phaser.TintModes.MULTIPLY);
}

export function collectClip(movie, clip, parentMatrix, context, items) {
    if(!clip.visible || clip.alpha <= 0 || clip.isMask) {
        return;
    }

    const matrix = multiply(parentMatrix, clip.matrix);
    const colorTint = getColorTint(clip);
    clip.colorTint = colorTint;
    const outerContext = clip.maskedBy == null ? context : joinMask(context, createClipMask(movie, clip.maskedBy, context));
    const clipContext = {
        ...outerContext,
        alpha: context.alpha * clip.alpha * (clip.color?.[3] ?? 1),
        effect: clip.tint == null && colorTint != null ? context.effect : mixEffects(context.effect, clip.color),
        body: context.body || clip.body,
        bodyColor: clip.bodyColor ?? context.bodyColor,
        textMask: clip.maskedBy == null ? context.textMask : outerContext.mask,
        tintClip: colorTint == null ? context.tintClip : clip,
        capturesMouse: context.capturesMouse || (current.options.clipMouseEvents && clip.kind !== "button" && isClickable(clip))
    };

    if(clip.kind !== "button" && isClickable(clip) && !context.capturesMouse) {
        addHitBox(movie, clip, getHitBox(clip, matrix), context);
    }

    const collect = COLLECTORS[clip.kind];
    if(clip.glow && !context.outline) {
        collect(movie, clip, matrix, { ...clipContext, outline: true }, items);
    }

    collect(movie, clip, matrix, clipContext, items);
}

function getColorTint(clip) {
    const { color } = clip;
    if(clip.tint != null || !current.options.colorFilters || color == null) {
        return clip.tint;
    }

    const hasAdd = color.slice(4, 7).some((value) => value !== 0);
    const isFill = color.slice(0, 3).every((value) => value === 0);

    return hasAdd && !isFill ? { mult: color.slice(0, 3), add: color.slice(4, 7) } : null;
}

function isClickable(clip) {
    return clip.onPress != null || clip.onRelease != null || clip.onRollOver != null || clip.onRollOut != null;
}

function collectSprite(movie, clip, matrix, context, items) {
    const grid = getGrid(clip);
    if(grid != null) {
        collectGridSprite(movie, clip, matrix, context, items, grid);
        return;
    }

    collectChildren(movie, clip, matrix, context, items);
}

function getHitBox(clip, matrix) {
    const hitArea = clip.hitArea == null ? null : clip.child(clip.hitArea);

    return hitArea == null ? getBoundsIn(clip, matrix) : getBoundsIn(hitArea, getScreenMatrix(hitArea));
}

function collectChildren(movie, clip, matrix, context, items) {
    let mask = null;
    for(const child of clip.children) {
        if(child.clipDepth != null) {
            mask = createMask(movie, child, matrix, context);
            continue;
        }

        if(child.depth > mask?.lastDepth) {
            mask = null;
        }

        collectClip(movie, child, matrix, joinMask(context, mask), items);
    }
}

function collectButton(movie, clip, matrix, context, items) {
    let hitBox = null;
    for(const record of clip.records) {
        if(record.states.includes("h")) {
            hitBox = getBoundsIn(record, multiply(matrix, record.matrix), hitBox);
        }

        if(record.states.includes(clip.state)) {
            collectClip(movie, record, matrix, context, items);
        }
    }

    if(!context.capturesMouse) {
        addHitBox(movie, clip, hitBox, context);
    }
}

function addHitBox(movie, clip, box, context) {
    if(box == null) {
        return;
    }

    const mask = current.options.masksHits ? getTextMask(context) : null;
    movie.hitList.push({ clip: clip, box: intersectBox(mask, box) });
}

function collectText(movie, clip, matrix, context, items) {
    if(clip.field.box != null && !context.outline) {
        items.push({ ...context, key: clip.field.box, matrix: matrix });
    }

    if(!context.outline) {
        items.push({ clip: clip, matrix: matrix, alpha: context.alpha, tintClip: context.tintClip, mask: getTextMask(context) });
    }
}

function getTextMask({ mask, shape, textMask }) {
    if(!current.options.masksText) {
        return textMask;
    }

    const bounds = current.movie.bounds[shape?.key];

    return bounds == null ? mask : intersectBox(mask, transformBox(bounds, shape.matrix));
}

function collectLeaf(movie, clip, matrix, context, items) {
    const bounds = current.movie.bounds[clip.key];
    if(bounds != null && isOffscreen(transformBox(bounds, matrix), context.screen)) {
        return;
    }

    const leaf = { ...context, key: getPieceKey(clip), matrix: matrix };
    if(context.outline) {
        Object.assign(leaf, { key: leaf.key + "g", effect: null, body: false });
    }

    items.push(leaf);
}

function isOffscreen(box, screen) {
    return box[2] < screen[0] || box[0] > screen[2] || box[3] < screen[1] || box[1] > screen[3];
}

function getGrid(clip) {
    const isScaled = Math.abs(clip.matrix[0] - 1) >= 1e-4 || Math.abs(clip.matrix[3] - 1) >= 1e-4;

    return isScaled ? current.movie.grids?.[clip.sprite] : null;
}

function collectGridSprite(movie, clip, matrix, context, items, grid) {
    const box = getListBounds(clip.children, IDENTITY);
    if(box == null) {
        return;
    }

    const scaleX = clip.matrix[0];
    const scaleY = clip.matrix[3];
    const unscaled = multiply(matrix, [1 / scaleX, 0, 0, 1 / scaleY, 0, 0]);
    const columns = getSegments(box[0], box[2], grid[0], grid[2], scaleX);
    const rows = getSegments(box[1], box[3], grid[1], grid[3], scaleY);
    for(const column of columns) {
        for(const row of rows) {
            const slice = [column.scale, 0, 0, row.scale, column.start - column.scale * column.from, row.start - row.scale * row.from];
            const mask = { box: transformBox([column.start, row.start, column.end, row.end], unscaled), shape: null };
            collectChildren(movie, clip, multiply(unscaled, slice), joinMask(context, mask), items);
        }
    }
}

function getSegments(from, to, gridFrom, gridTo, scale) {
    const start = from * scale;
    const end = to * scale;
    const middleStart = start + gridFrom - from;
    const middleEnd = Math.max(middleStart, end - to + gridTo);
    const segments = [
        { from: from, to: gridFrom, start: start, end: middleStart },
        { from: gridFrom, to: gridTo, start: middleStart, end: middleEnd },
        { from: gridTo, to: to, start: middleEnd, end: end }
    ];

    return segments.filter((segment) => segment.to > segment.from).map((segment) => ({ ...segment, scale: (segment.end - segment.start) / (segment.to - segment.from) }));
}

function resetTintLayers(view) {
    for(const layer of view.tintLayers.values()) {
        layer.used = false;
        layer.container.list.length = 0;
    }
}

function getTintLayer(view, clip, layers) {
    const layer = view.tintLayers.get(clip) ?? createTintLayer(view, clip);
    if(!layer.used) {
        const tint = clip.tint ?? clip.colorTint;
        const [red, green, blue] = tint.mult;
        const [redAdd, greenAdd, blueAdd] = tint.add;
        layer.used = true;
        layer.filter.colorMatrix.set([red, 0, 0, 0, redAdd, 0, green, 0, 0, greenAdd, 0, 0, blue, 0, blueAdd, 0, 0, 0, 1, 0]);
        layer.container.setVisible(true);
        layers.push(layer.container);
    }

    return layer.container.list;
}

function createTintLayer(view, clip) {
    const container = view.scene.add.container(0, 0);
    view.container.add(container);
    container.enableFilters();

    const layer = { container: container, filter: container.filters.external.addColorMatrix(), used: false };
    view.tintLayers.set(clip, layer);

    return layer;
}

function hideUnusedTintLayers(view, layers) {
    for(const [clip, layer] of view.tintLayers) {
        if(clip.removed) {
            layer.container.list.length = 0;
            layer.container.destroy();
            view.tintLayers.delete(clip);
            continue;
        }

        if(!layer.used) {
            layer.container.setVisible(false);
            layers.push(layer.container);
        }
    }
}
