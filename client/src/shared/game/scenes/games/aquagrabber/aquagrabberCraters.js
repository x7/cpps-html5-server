import { getGame, subGap } from "./aquagrabberWorld.js";

function clamWatersBubble(clip, bubble, resetSpeed) {
    const bubbleVars = bubble.vars;
    if(clip.vars.popTime !== undefined) {
        Object.assign(bubbleVars, { currentTime: 0, timing: true, popTime: clip.vars.popTime });
    }

    if(resetSpeed) {
        bubbleVars.speedX = 0;
    }

    bubble.x = clip.x;
    bubble.y = clip.y - 100;
    bubbleVars.L = clip.x - bubble.width;
    bubbleVars.R = clip.x + bubble.width;
}

function sodaSeasBubble(clip, bubble, timeout2) {
    bubble.x = clip.x + 100;
    bubble.y = clip.y;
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
    const game = getGame(clip);
    game.bubbleN = game.bubbleN < 20 ? game.bubbleN + 1 : 1;
    const bubble = clip.parent.attach("bubble", "bubble" + game.bubbleN, 200 + game.bubbleN);
    place(bubble);
    clip.vars.bubbleCount = 0;
    bubble.vars.thread = game.thread;
}

function nearSub(clip) {
    const game = getGame(clip);
    if(game.thread != 5 || game.mc().child("sub") == null) {
        return NaN;
    }

    return subGap(game, clip.x, clip.y).dist;
}

function countBubbles(clip, ready) {
    const vars = clip.vars;
    if(vars.bubbleCount < 240) {
        vars.bubbleCount++;
        return;
    }

    const mcVars = clip.parent.vars;
    mcVars.bubbleN = mcVars.bubbleN < 20 ? mcVars.bubbleN + 1 : 1;
    ready();
}

function waiting(place) {
    return (clip) => {
        clip.stop();
        clip.vars.generateBubble = () => generateBubble(clip, (bubble) => place(clip, bubble, 1));
        clip.onEnterFrame = () => {
            if(nearSub(clip) > 600) {
                clip.gotoAndStop("hide");
            }

            countBubbles(clip, () => clip.gotoAndStop("bubble"));
        };
    };
}

function hidden(place) {
    return (clip) => {
        clip.stop();
        const blow = () => generateBubble(clip, (bubble) => place(clip, bubble, 2));
        clip.vars.generateBubble = blow;
        clip.onEnterFrame = () => {
            if(nearSub(clip) < 600) {
                clip.gotoAndStop("still");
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

function geyserBubble(clip) {
    const bubble = clip.parent?.attach("bubble", "bubble121", 121);
    bubble.x = clip.x;
    bubble.y = clip.y + 100;
    clip.vars.bubbleCount = 0;
    bubble.vars.speedY = -18;
    bubble.vars.thread = getGame(clip).thread;
}

function geyserWaiting(clip) {
    clip.stop();
    clip.vars.generateBubble = () => geyserBubble(clip);
    clip.onEnterFrame = () => {
        if(nearSub(clip) > 900) {
            clip.gotoAndStop("hide");
        }

        if(clip.vars.bubbleCount < 240) {
            clip.vars.bubbleCount++;
            return;
        }

        clip.gotoAndStop("bubble");
        clip.child("art")?.gotoAndPlay("newBubble");
    };
}

function geyserHidden(clip) {
    clip.stop();
    clip.onEnterFrame = () => {
        if(nearSub(clip) < 900) {
            clip.gotoAndStop("still");
        }
    };
    clip.vars.bubbleCount = 0;
}

function geyserDone(clip) {
    if(clip.parent.parent?.child("bubble121")?.y === undefined) {
        clip.parent?.gotoAndStop("still");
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
        clip.stop();
        clip.onEnterFrame = null;
    },
    "crater2b:4": geyserHidden,
    "crater:7": geyserDone,
    "crater:19": geyserDone
};
