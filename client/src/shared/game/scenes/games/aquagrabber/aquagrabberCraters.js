import { attachMovie, gotoAndPlay, gotoAndStop, stop } from "./aquagrabberMovie.js";
import { game, kid, subGap } from "./aquagrabberWorld.js";

// clam waters craters let bubbles float straight up
function clamWatersBubble(clip, bubble, resetSpeed) {
    const b = bubble.vars;
    if(clip.vars.popTime !== undefined) {
        Object.assign(b, { currentTime: 0, timing: true, popTime: clip.vars.popTime });
    }

    if(resetSpeed) {
        b.speedX = 0;
    }

    bubble._x = clip._x;
    bubble._y = clip._y - 100;
    b.L = clip._x - bubble._width;
    b.R = clip._x + bubble._width;
}

// soda seas ones shoot them sideways and nudge them twice
function sodaSeasBubble(clip, bubble, timeout2) {
    bubble._x = clip._x + 100;
    bubble._y = clip._y;
    Object.assign(bubble.vars, {
        speedX: 24,
        friction: 0.96,
        timing: true,
        currentTime: 0,
        timeout1: 155,
        direction1: 0,
        timeout2: timeout2,
        direction2: 10
    });
}

function generateBubble(clip, place) {
    const g = game(clip);
    g.bubbleN = g.bubbleN < 20 ? g.bubbleN + 1 : 1;
    const bubble = attachMovie(clip.parent, "bubble", "bubble" + g.bubbleN, 200 + g.bubbleN);
    place(bubble);
    clip.vars.bubbleCount = 0;
    bubble.vars.thread = g.thread;
}

function nearSub(clip) {
    const g = game(clip);
    if(g.thread != 5 || kid(g.mc(), "sub") == null) {
        return NaN;
    }

    return subGap(g, clip._x, clip._y).dist;
}

function countBubbles(clip, ready) {
    const v = clip.vars;
    if(v.bubbleCount < 240) {
        v.bubbleCount++;
        return;
    }

    const mcVars = clip.parent.vars;
    mcVars.bubbleN = mcVars.bubbleN < 20 ? mcVars.bubbleN + 1 : 1;
    ready();
}

function waiting(place) {
    return (clip) => {
        stop(clip);
        clip.vars.generateBubble = () => generateBubble(clip, (bubble) => place(clip, bubble, 1));
        clip.onEnterFrame = () => {
            if(nearSub(clip) > 600) {
                gotoAndStop(clip, "hide");
            }

            countBubbles(clip, () => gotoAndStop(clip, "bubble"));
        };
    };
}

function hidden(place) {
    return (clip) => {
        stop(clip);
        const blow = () => generateBubble(clip, (bubble) => place(clip, bubble, 2));
        clip.vars.generateBubble = blow;
        clip.onEnterFrame = () => {
            if(nearSub(clip) < 600) {
                gotoAndStop(clip, "still");
            }

            countBubbles(clip, blow);
        };
        clip.vars.bubbleCount = 0;
    };
}

function startCount(clip) {
    clip.vars.bubbleCount = 0;
}

const clamPlace = (clip, bubble, frame) => clamWatersBubble(clip, bubble, frame == 2);
const sodaPlace = (clip, bubble, frame) => sodaSeasBubble(clip, bubble, frame == 2 ? 230 : 240);

// crater2b only ever has one bubble, bubble121
function geyserBubble(clip) {
    const bubble = attachMovie(clip.parent, "bubble", "bubble121", 121);
    bubble._x = clip._x;
    bubble._y = clip._y + 100;
    clip.vars.bubbleCount = 0;
    bubble.vars.speedY = -18;
    bubble.vars.thread = game(clip).thread;
}

function geyserWaiting(clip) {
    stop(clip);
    clip.vars.generateBubble = () => geyserBubble(clip);
    clip.onEnterFrame = () => {
        if(nearSub(clip) > 900) {
            gotoAndStop(clip, "hide");
        }

        if(clip.vars.bubbleCount < 240) {
            clip.vars.bubbleCount++;
            return;
        }

        gotoAndStop(clip, "bubble");
        gotoAndPlay(kid(clip, "art"), "newBubble");
    };
}

function geyserHidden(clip) {
    stop(clip);
    clip.onEnterFrame = () => {
        if(nearSub(clip) < 900) {
            gotoAndStop(clip, "still");
        }
    };
    clip.vars.bubbleCount = 0;
}

function geyserDone(clip) {
    if(kid(clip.parent.parent, "bubble121")?._y === undefined) {
        gotoAndStop(clip.parent, "still");
    }
}

export const CRATER_FRAMES = {
    "crater:1": startCount,
    "crater:2": waiting(clamPlace),
    "crater:4": hidden(clamPlace),
    "crater2:1": startCount,
    "crater2:2": waiting(sodaPlace),
    "crater2:4": hidden(sodaPlace),
    "crater2b:1": startCount,
    "crater2b:2": geyserWaiting,
    "crater2b:3": (clip) => {
        stop(clip);
        clip.onEnterFrame = null;
    },
    "crater2b:4": geyserHidden,
    "CE21:7": geyserDone,
    "CE21:19": geyserDone
};
