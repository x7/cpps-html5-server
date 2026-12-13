import { attachMovie, getChild, gotoAndStop } from "./aquagrabberMovie.js";

export const DEG = 0.017453292519943295;
export const HALF_DEG = 0.015707963267948967;

export function rnd(value) {
    return Math.round(value);
}

// as2 int() cuts toward zero
export function int(value) {
    return Math.trunc(value);
}

export function kid(clip, path) {
    if(clip == null) {
        return null;
    }

    return getChild(clip, path);
}

export function game(clip) {
    return clip.movie.root.vars;
}

export function getMc(clip) {
    return kid(clip.movie.root, "mc");
}

export function getSub(clip) {
    return kid(getMc(clip), "sub");
}

// distance the way the swf does it, every step rounded
export function distance(x1, y1, x2, y2) {
    const dx = rnd(x1 - x2);
    const dy = rnd(y1 - y2);

    return rnd(Math.sqrt(dx * dx + dy * dy));
}

export function subDistance(clip, x, y) {
    const sub = getSub(clip);
    if(sub == null) {
        return NaN;
    }

    return distance(sub._x, sub._y + 30, x, y);
}

// stage box check most creatures use to hide themselves
export function inView(x, y, offsetX = 0, offsetY = 0) {
    if(x >= 800 + offsetX || x <= -40 - offsetX) {
        return false;
    }

    return y < 520 + offsetY && y > -40 - offsetY;
}

export function tileLink(map, row, col) {
    return map?.[row]?.[col]?.link;
}

export function clawPoint(sub) {
    const arm = kid(sub, "arm");
    const inner = kid(arm, "arm");

    return {
        x: sub._x + arm._x + inner._x - sub._rotation * 1.5,
        y: sub._y + arm._y + inner._y
    };
}

// which side of the sub something bumped into, sets the hit flags
export function markHit(g, thisX, thisY, subX, subY) {
    const below = thisY > subY;
    if(thisX > subX + 5) {
        g[below ? "hit3" : "hit1"] = 1;
        return;
    }

    if(thisX < subX - 5) {
        g[below ? "hit4" : "hit2"] = 1;
        return;
    }

    g[below ? "hit6" : "hit5"] = 1;
}


export function spawnTinyBubble(g, mc, prefix) {
    if(g.tinyBubbleN >= 20) {
        g.tinyBubbleN = 0;
    }

    g.tinyBubbleN++;
    g.popN = g.tinyBubbleN + 5;
    if(g.popN > 20) {
        g.popN -= 21;
    }

    gotoAndStop(kid(mc, "tinyBubble" + g.popN), "pop");
    const bubble = attachMovie(mc, "tinyBubble", prefix + g.tinyBubbleN, 1000 + g.tinyBubbleN);
    bubble.vars.thread = g.thread;

    return bubble;
}

// how far the sub (30px under its centre) is from a point, rounded like the swf
export function subGap(g, x, y, scaleY = 1) {
    const sub = kid(g.mc(), "sub");
    const dx = rnd(sub._x - x);
    const dy = rnd(sub._y + 30 - y) * scaleY;

    return { dx: dx, dy: dy, dist: rnd(Math.sqrt(dx * dx + dy * dy)), subX: sub._x, subY: sub._y + 30 };
}

export function clawGap(g, x, y, scaleX = 1) {
    const sub = kid(g.mc(), "sub");
    const arm = kid(sub, "arm");
    const inner = kid(arm, "arm");
    const dx = rnd(sub._x + arm._x + inner._x - sub._rotation * 1.5 - x) * scaleX;
    const dy = rnd(sub._y + 30 + arm._y + inner._y - y);

    return rnd(Math.sqrt(dx * dx + dy * dy));
}

// creature bumps into the sub
export function bumpSub(g, x, y, subX, subY) {
    markHit(g, x, y, subX, subY);
    g.hurtPlayer();
}

export function letGo(g, mc) {
    g.pickup = false;
    const part = kid(mc, "shippart" + g.partN);
    if(part != null) {
        part.vars.pickup = false;
    }
}

// bubble emitters on the sub and the big clam stop at frame 13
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

    gotoAndStop(emitter, "hide");
}

export function dropSmallItem(g, frame) {
    const item = attachMovie(g.mc(), "smallItem", "smallItem", 1030);
    gotoAndStop(kid(item, "art"), frame);
}
