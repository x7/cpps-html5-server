import { ArtNode } from "../../../../../../shared/game/scenes/games/timeline/player/artNode.js";
import { TextNode } from "../../../../../../shared/game/scenes/games/timeline/player/textNode.js";
import { hitsImage } from "../../../../../../shared/game/scenes/games/timeline/player/timelineHits.js";
import { DisplayClip } from "./displayClip.js";

const PASSED_UP = { passedUp: true };

function isInsideOutline(segments, { x, y }) {
    let inside = false;
    for(let i = 0; i < segments.length; i += 4) {
        const [startX, startY, endX, endY] = segments.slice(i, i + 4);
        if((startY > y) !== (endY > y) && x < startX + (y - startY) * (endX - startX) / (endY - startY)) {
            inside = !inside;
        }
    }

    return inside;
}

function isInsideBox({ left, top, right, bottom }, { x, y }) {
    return x >= left && y >= top && x <= right && y <= bottom;
}

function hitsShape(node, x, y) {
    const point = node.inner.getWorldTransformMatrix().applyInverse(x * 2, y * 2);
    if(!(node instanceof ArtNode)) {
        const boxes = node.boxes ?? [node.getLocalBounds()];

        return boxes.some((box) => isInsideBox(box, point));
    }

    const outline = node.data.hitShapes?.[node.key];

    return (outline != null && isInsideOutline(outline, point)) || node.images.some((image) => hitsImage(image, point));
}

function touches(node, x, y) {
    if(!(node instanceof DisplayClip)) {
        return hitsShape(node, x, y);
    }

    if(node.drawing != null && hitsShape(node.drawing, x, y)) {
        return true;
    }

    return node.children.some((child) => child.clipDepth == null && touches(child, x, y));
}

function pickChild(clip, child, x, y) {
    if(child instanceof DisplayClip) {
        return pickClip(child, x, y);
    }

    if(!child.visible || !hitsShape(child, x, y)) {
        return null;
    }

    if(child instanceof TextNode) {
        return child.mouseEnabled === false ? null : child;
    }

    return clip.mouseEnabled ? clip : PASSED_UP;
}

function getMask(clip, child) {
    if(child.dynamic) {
        return null;
    }

    const isCovering = (other) => other.clipDepth != null && !other.dynamic && other.depth < child.depth;
    const mask = clip.children.findLast(isCovering);

    return mask?.clipDepth >= child.depth ? mask : null;
}

function isPickable(clip, child, x, y) {
    if(child.clipDepth != null || child.maskUses > 0) {
        return false;
    }

    const mask = getMask(clip, child);

    return mask == null || touches(mask, x, y);
}

function takeHit(clip, hit) {
    if(hit !== PASSED_UP && clip.mouseChildren) {
        return hit;
    }

    return clip.mouseEnabled ? clip : PASSED_UP;
}

function pickClip(clip, x, y) {
    if(!clip.visible) {
        return null;
    }

    let found = null;
    for(const child of [...clip.children].reverse()) {
        const hit = isPickable(clip, child, x, y) ? pickChild(clip, child, x, y) : null;
        if(hit != null && hit !== PASSED_UP) {
            return takeHit(clip, hit);
        }

        found = hit ?? found;
    }

    if(found != null) {
        return takeHit(clip, found);
    }

    return clip.drawing == null ? null : pickChild(clip, clip.drawing, x, y);
}

export function findTarget(stage, x, y) {
    const hit = pickClip(stage, x, y);

    return hit === PASSED_UP ? null : hit;
}

export function showsHand(target) {
    return target != null && (target.buttonMode === true || showsHand(target.parent));
}
