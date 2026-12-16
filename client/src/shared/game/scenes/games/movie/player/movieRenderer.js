import { getBoundsIn } from "./hitTests.js";
import { collectGridSprite, getGrid } from "./gridSprites.js";
import { drawInMaskGroup, hideUnusedMaskGroups } from "./maskGroups.js";
import { applyMaskFilter } from "./maskFilters.js";
import { applyMaskTexture } from "./maskTextures.js";
import { createMask, cropToMask, joinMask } from "./masks.js";
import { multiply, transformBox } from "./matrix.js";
import { current, getGroupKey } from "./movieState.js";
import { drawText } from "./movieText.js";
import { createSlot, getPieceKey, getTint, mixEffects, placePiece, tintColor } from "./pieces.js";
import { getTintLayer, hideUnusedTintLayers, resetTintLayers } from "./tintLayers.js";
import Phaser from "phaser";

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
    const { view } = movie;
    const { stageScale, width, height } = current.ui;
    const items = [];
    const context = {
        alpha: 1,
        effect: null,
        body: false,
        bodyColor: bodyColor,
        mask: null,
        shape: null,
        tintClip: null,
        outline: false,
        screen: [0, 0, width, height]
    };
    movie.hitList = [];
    view.missing.clear();
    view.used.clear();
    collectClip(movie, movie.root, [stageScale, 0, 0, stageScale, 0, 0], context, items);

    const { list } = view.container;
    const layers = drawItems(movie, items);
    list.length = 0;
    list.push(...layers);
}

function drawItems(movie, items) {
    const { view } = movie;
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
    const unusedTexts = [...movie.texts].filter((clip) => !shownTexts.has(clip)).map((clip) => clip.textObject);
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
    if(!clip.visible || clip.alpha <= 0) {
        return;
    }

    const matrix = multiply(parentMatrix, clip.matrix);
    const clipContext = {
        ...context,
        alpha: context.alpha * clip.alpha * (clip.color?.[3] ?? 1),
        effect: mixEffects(context.effect, clip.color),
        body: context.body || clip.body,
        bodyColor: clip.bodyColor ?? context.bodyColor,
        tintClip: clip.tint == null ? context.tintClip : clip
    };

    const collect = COLLECTORS[clip.kind];
    if(clip.glow && !context.outline) {
        collect(movie, clip, matrix, { ...clipContext, outline: true }, items);
    }

    collect(movie, clip, matrix, clipContext, items);
}

function collectSprite(movie, clip, matrix, context, items) {
    if(clip.onPress != null || clip.onRelease != null || clip.onRollOver != null || clip.onRollOut != null) {
        addHitBox(movie, clip, getBoundsIn(clip, matrix));
    }

    const grid = getGrid(clip);
    if(grid != null) {
        collectGridSprite(movie, clip, matrix, context, items, grid);
        return;
    }

    collectChildren(movie, clip, matrix, context, items);
}

export function collectChildren(movie, clip, matrix, context, items) {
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

    addHitBox(movie, clip, hitBox);
}

function addHitBox(movie, clip, box) {
    if(box != null) {
        movie.hitList.push({ clip: clip, box: box });
    }
}

function collectText(movie, clip, matrix, context, items) {
    if(!context.outline) {
        items.push({ clip: clip, matrix: matrix, alpha: context.alpha, tintClip: context.tintClip });
    }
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
