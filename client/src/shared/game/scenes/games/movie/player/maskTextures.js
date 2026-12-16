import { decompose, invert, multiply } from "./matrix.js";
import { current, getGroupKey } from "./movieState.js";
import { pickBand } from "./pieces.js";

const MAX_STILL_MASKS = 12;
const stillMasks = new Map();
const movingMasks = new Map();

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
    const fromMask = [1 / maskArt.res, 0, 0, 1 / maskArt.res, maskArt.x, maskArt.y];
    const toArt = [art.res, 0, 0, art.res, -art.x * art.res, -art.y * art.res];

    return multiply(toArt, multiply(offset, fromMask));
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
