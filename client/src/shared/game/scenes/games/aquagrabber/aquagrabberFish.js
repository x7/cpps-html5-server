import { getLocaleText } from "../movie/moviePlayer.js";
import { hitNet } from "./aquagrabberClamWaters.js";
import { bumpSub, clawGap, getGame, letGo, subGap } from "./aquagrabberWorld.js";

export const FLUFFY = {
    path: "fluffy",
    inner: "fluffy",
    inRange: (gap) => Math.abs(gap.dx) < 200 && Math.abs(gap.dy) < 450,
    hitDist: (gap) => gap.dist,
    hitLimit: 60,
    clawLimit: 50
};

export const MULLET = {
    path: "mullet",
    inner: "mullet",
    inRange: (gap) => Math.abs(gap.dy) < 450 && Math.abs(gap.dx) < 450,
    hitDist: (gap) => gap.dist,
    hitLimit: 100,
    clawLimit: 80,
    onHit: (clip) => clip.child("mullet.mullet.head.eye")?.gotoAndStop("hit")
};

function fishTick(clip, options) {
    const game = getGame(clip);
    if(game.thread != 5 || game.mc().child("sub") == null) {
        return;
    }

    const body = clip.child(options.path);
    const inner = body.child(options.inner);
    const x = clip.x + body.x + inner.x;
    const y = clip.y + body.y + inner.y;
    const gap = subGap(game, x, y, 2);
    if(gap.dist > 1000) {
        clip.gotoAndStop("hide");
        return;
    }

    if(!options.inRange(gap)) {
        return;
    }

    if(options.hitDist(gap) < options.hitLimit) {
        bumpSub(game, x, y, gap.subX, gap.subY);
        options.onHit?.(clip);
    }

    if(game.pickup == true && clawGap(game, x, y) < options.clawLimit) {
        letGo(game, game.mc());
    }
}

export function fishWaiting(path) {
    return (clip) => {
        clip.onEnterFrame = () => {
            const game = getGame(clip);
            if(game.thread != 5 || game.mc().child("sub") == null) {
                return;
            }

            const body = clip.child(path);
            if(subGap(game, clip.x + body.x, clip.y + body.y, 2).dist < 1000) {
                clip.gotoAndStop("show");
            }
        };
    };
}

export function fishSwimming(options) {
    return (clip) => {
        clip.onEnterFrame = () => fishTick(clip, options);
    };
}

export function partStart(clip, textId, appraise, gravity, main) {
    Object.assign(clip.vars, {
        displaytxt: getLocaleText(textId),
        appraise: appraise,
        gravity: gravity,
        pickup: false,
        motionY: 0,
        motionX: 0,
        offsetX: 0,
        offsetY: 0,
        hitNet: () => hitNet(clip, main)
    });
}
