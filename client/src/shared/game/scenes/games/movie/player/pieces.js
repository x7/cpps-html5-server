import Phaser from "phaser";
import { decompose, placeObject } from "./matrix.js";
import { alphaMaps, current, getGroupKey } from "./movieData.js";

export function getPieceKey(clip) {
    if(current.movie.pieces[clip.key] != null) {
        return clip.key;
    }

    return `${clip.key}_${clip.ratio}`;
}

export function drawFrame(context, frame) {
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, frame.x, frame.y, frame.cutWidth, frame.cutHeight);
}

export function pickBand(piece, scale) {
    const wanted = Math.max(0, Math.floor(2 * Math.log2(piece.max / scale) + 1e-6));
    const closest = [wanted, wanted - 1, wanted + 1, wanted - 2].find((band) => piece.bands[band] != null);

    return closest ?? Number(Object.keys(piece.bands)[0] ?? 0);
}

export function createSlot(scene, parent) {
    const holder = scene.add.container(0, 0);
    const image = scene.add.image(0, 0, "__DEFAULT");
    image.setOrigin(0, 0);
    holder.add(image);
    parent.add(holder);

    return { holder, image };
}

export function createHiddenSlot(scene, parent = null) {
    const holder = scene.make.container({}, false);
    const image = scene.make.image({ x: 0, y: 0, key: "__DEFAULT" }, false);
    image.setOrigin(0, 0);
    holder.add(image);
    parent?.add(holder);

    return { holder, image };
}

export function placePiece(slot, key, matrix) {
    const piece = current.movie.pieces[key];
    const textureKey = getGroupKey(piece.g);
    const band = pickBand(piece, Math.abs(decompose(matrix).scaleX));
    const art = piece.bands[band];

    slot.image.setTexture(textureKey, `${key}/${band}`);
    slot.image.setScale(1 / art.res);
    slot.holder.setVisible(true);
    placeObject(slot.holder, slot.image, matrix, art.x, art.y);

    return art;
}

function readEffect(color) {
    return color == null ? null : { mult: color.slice(0, 3), add: color.slice(4, 7) };
}

export function mixEffects(outer, color) {
    const inner = readEffect(color);
    if(inner == null || outer == null) {
        return inner ?? outer;
    }

    if(current.options.tints === "combined") {
        return {
            mult: inner.mult.map((value, i) => value * outer.mult[i]),
            add: inner.add.map((value, i) => value * outer.mult[i] + outer.add[i])
        };
    }

    const keepsOuter = current.options.tints === "folded" && isNear(outer.mult, 0, 0.01);

    return keepsOuter || getTint(inner) == null ? outer : inner;
}

export function getTint(effect) {
    if(effect == null) {
        return null;
    }

    const { mult: multiplier, add } = effect;
    const { tints } = current.options;
    const hasAdd = !isNear(add, 0, 1);
    if(isNear(multiplier, 1, 0.01) && !hasAdd) {
        return null;
    }

    if(isNear(multiplier, 0, 0.01)) {
        return { mode: Phaser.TintModes.FILL, color: toColor(add) };
    }

    if(isScreen(multiplier, add)) {
        return { mode: Phaser.TintModes.SCREEN, color: toColor(add) };
    }

    if(hasAdd && tints == null) {
        return null;
    }

    if(tints === "combined" && add.some((value) => value > 1)) {
        return { mode: Phaser.TintModes.ADD, color: toColor(add) };
    }

    return { mode: Phaser.TintModes.MULTIPLY, color: toColor(multiplier.map((value, i) => value * 255 + add[i])) };
}

export function tintColor(color, effect) {
    if(effect == null || current.options.tints !== "combined") {
        return color;
    }

    const channels = [(color >> 16) & 255, (color >> 8) & 255, color & 255];

    return toColor(channels.map((value, i) => value * effect.mult[i] + effect.add[i]));
}

function isNear(values, target, tolerance) {
    return values.every((value) => Math.abs(value - target) < tolerance);
}

function isScreen(multiplier, add) {
    return multiplier.every((value, i) => Math.abs(value - (1 - add[i] / 255)) < 0.02);
}

function toColor(channels) {
    const [red, green, blue] = channels.map((value) => Math.max(0, Math.min(255, Math.round(value))));

    return (red << 16) | (green << 8) | blue;
}

export function listGroups() {
    return new Set(Object.values(current.movie.pieces).map((piece) => piece.g));
}

export function releaseGroup(movie, group) {
    const textureKey = getGroupKey(group);
    for(const { image, holder } of movie.view.slots) {
        if(image.active && image.texture.key === textureKey) {
            image.setTexture("__DEFAULT");
            holder.setVisible(false);
        }
    }

    for(const frameName of alphaMaps.keys()) {
        if(current.movie.pieces[frameName.split("/")[0]]?.g === group) {
            alphaMaps.delete(frameName);
        }
    }

    movie.scene.textures.remove(textureKey);
}
