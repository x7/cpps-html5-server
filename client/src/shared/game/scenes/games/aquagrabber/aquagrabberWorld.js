export const SUB_TILT = Math.PI / 200;

export function getGame(clip) {
    return clip.movie.root.vars;
}

function getMc(clip) {
    return clip.movie.root.child("mc");
}

function getSub(clip) {
    return getMc(clip)?.child("sub");
}

export function getDistance(x1, y1, x2, y2) {
    const distanceX = Math.round(x1 - x2);
    const distanceY = Math.round(y1 - y2);

    return Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY));
}

export function subDistance(clip, x, y) {
    const sub = getSub(clip);
    if(sub == null) {
        return NaN;
    }

    return getDistance(sub.x, sub.y + 30, x, y);
}

export function inView(x, y, offsetX = 0, offsetY = 0) {
    if(x >= 800 + offsetX || x <= -40 - offsetX) {
        return false;
    }

    return y < 520 + offsetY && y > -40 - offsetY;
}

export function tileLink(map, row, column) {
    return map?.[row]?.[column]?.link;
}

export function clawPoint(sub) {
    const arm = sub?.child("arm");
    const inner = arm?.child("arm");

    return {
        x: sub.x + arm.x + inner.x - sub.angle * 1.5,
        y: sub.y + arm.y + inner.y
    };
}

export function markHit(game, thisX, thisY, subX, subY) {
    const below = thisY > subY;
    if(thisX > subX + 5) {
        game[below ? "hitBottomRight" : "hitTopRight"] = 1;
        return;
    }

    if(thisX < subX - 5) {
        game[below ? "hitBottomLeft" : "hitTopLeft"] = 1;
        return;
    }

    game[below ? "hitBottom" : "hitTop"] = 1;
}

export function spawnTinyBubble(game, world, prefix) {
    if(game.tinyBubbleN >= 20) {
        game.tinyBubbleN = 0;
    }

    game.tinyBubbleN++;
    game.popN = game.tinyBubbleN + 5;
    if(game.popN > 20) {
        game.popN -= 21;
    }

    world.child("tinyBubble" + game.popN)?.gotoAndStop("pop");
    const bubble = world.attach("tinyBubble", prefix + game.tinyBubbleN, 1000 + game.tinyBubbleN);
    bubble.vars.thread = game.thread;

    return bubble;
}

export function subGap(game, x, y, scaleY = 1) {
    const sub = game.mc()?.child("sub");
    const distanceX = Math.round(sub.x - x);
    const distanceY = Math.round(sub.y + 30 - y) * scaleY;

    return { dx: distanceX, dy: distanceY, dist: Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY)), subX: sub.x, subY: sub.y + 30 };
}

export function clawGap(game, x, y, scaleX = 1) {
    const sub = game.mc()?.child("sub");
    const arm = sub?.child("arm");
    const inner = arm?.child("arm");
    const distanceX = Math.round(sub.x + arm.x + inner.x - sub.angle * 1.5 - x) * scaleX;
    const distanceY = Math.round(sub.y + 30 + arm.y + inner.y - y);

    return Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY));
}

export function bumpSub(game, x, y, subX, subY) {
    markHit(game, x, y, subX, subY);
    game.hurtPlayer();
}

export function letGo(game, world) {
    game.pickup = false;
    const part = world.child("shippart" + game.partN);
    if(part != null) {
        part.vars.pickup = false;
    }
}

export function emitterFrame(clip) {
    const emitter = clip.parent?.parent;
    if(emitter == null || emitter.vars.bubbleEffect != false) {
        return;
    }

    if(emitter.vars.bubblesRemain > 0) {
        emitter.vars.bubblesRemain--;
        clip.playing = false;
        return;
    }

    emitter.gotoAndStop("hide");
}

export function dropSmallItem(game, frame) {
    const item = game.mc()?.attach("smallItem", "smallItem", 1030);
    item?.child("art")?.gotoAndStop(frame);
}
