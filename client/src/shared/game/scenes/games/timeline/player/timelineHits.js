import Phaser from "phaser";
import { ArtNode } from "./artNode.js";
import { ButtonNode } from "./buttonNode.js";
import { boundsOfPoints, getCorners, mergeBounds } from "./timelineMath.js";

function collectArt(node) {
    if(node.removed) {
        return [];
    }

    return node instanceof ArtNode ? [node] : node.childNodes.flatMap(collectArt);
}

export function hitsImage(image, { x, y }) {
    const column = Math.floor((x - image.x) / image.scaleX);
    const row = Math.floor((y - image.y) / image.scaleY);
    if(column < 0 || row < 0 || column >= image.width || row >= image.height) {
        return false;
    }

    return image instanceof Phaser.GameObjects.NineSlice || image.scene.textures.getPixelAlpha(column, row, image.texture.key, image.frame.name) > 0;
}

function hitsArt(node, x, y) {
    return collectArt(node).some((art) => {
        const point = art.inner.getWorldTransformMatrix().applyInverse(x, y);

        return art.images.some((image) => hitsImage(image, point));
    });
}

export function hitTestPoint(node, x, y) {
    return !node.removed && Number.isFinite(x) && Number.isFinite(y) && hitsArt(node, x * 2, y * 2);
}

function getArtBounds(art) {
    const matrix = art.inner.getWorldTransformMatrix();

    return art.images.map((image) => {
        const box = { left: image.x, top: image.y, right: image.x + image.displayWidth, bottom: image.y + image.displayHeight };

        return boundsOfPoints(getCorners(box).map(([x, y]) => matrix.transformPoint(x, y)));
    }).reduce(mergeBounds, null);
}

function getScreenBounds(node) {
    return collectArt(node).map(getArtBounds).reduce(mergeBounds, null);
}

export function hitTestClip(node, other) {
    if(node.removed || other.removed) {
        return false;
    }

    const first = getScreenBounds(node);
    const second = getScreenBounds(other);
    if(first == null || second == null) {
        return false;
    }

    return first.left <= second.right && second.left <= first.right && first.top <= second.bottom && second.top <= first.bottom;
}

export function findMouseTarget(node, x, y) {
    if(node instanceof ButtonNode || node.takesMouse) {
        const hitNodes = node.hitNodes ?? node.children;

        return node.isShown() && hitNodes.some((child) => hitsArt(child, x, y)) ? node : null;
    }

    for(const child of [...node.childNodes].reverse()) {
        const target = findMouseTarget(child, x, y);
        if(target != null) {
            return target;
        }
    }

    return null;
}
