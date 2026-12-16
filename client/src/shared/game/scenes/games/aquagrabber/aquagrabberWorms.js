import { random } from "../movie/moviePlayer.js";
import { partStart } from "./aquagrabberFish.js";
import { hasSub, onScreen } from "./aquagrabberSodaSeas.js";
import { bumpSub, getGame, subGap } from "./aquagrabberWorld.js";
import { STAMPS } from "./aquagrabberStamps.js";

export const CARRIED = {
    fluffy: { name: "fluffy", hold: 50, shake: 48, pull: 0.1, landing: "show" },
    mullet: { name: "mullet", hold: 25, shake: 80, pull: 0.25, landing: "runAway" }
};

const SWIM_PULL = {
    up: (game, pull) => {
        game.speedY -= pull;
    },
    down: (game, pull) => {
        game.speedY += pull;
    },
    left: (game, pull) => {
        game.speedX -= pull;
        game.wallspin += pull;
    },
    right: (game, pull) => {
        game.speedX += pull;
        game.wallspin -= pull;
    }
};

export function clawReady(game) {
    if(game.pickup != false || game.pickupSmall != false || game.clawOpen != false) {
        return false;
    }

    return game.mc()?.child("sub.arm.arm").y > game.armGround;
}

function baitLooking(clip) {
    const vars = clip.vars;
    const worm = clip.child("worm");
    const shown = onScreen(clip, clip.x, clip.y) || onScreen(clip, clip.x + worm.x + 100, clip.y + worm.y);
    if(!shown) {
        clip.gotoAndStop("hide");
        return;
    }

    const gap = subGap(getGame(clip), clip.x + worm.x, clip.y + worm.y);
    vars.dist = gap.dist;
}

function wormGrip(clip, game) {
    const vars = clip.vars;
    const worm = clip.child("worm");
    if(vars.dist < 300 && game.totalHits > 0) {
        vars.wormMotionY += 10;
    }

    if(worm.y > 75) {
        vars.wormHasGrip = false;
        worm.gotoAndStop("fall");
        return;
    }

    if(worm.y > 0) {
        vars.wormMotionY -= 0.4;
        worm.gotoAndStop("climb");
    }
}

function moveWorm(clip, game) {
    const vars = clip.vars;
    const worm = clip.child("worm");
    if(vars.wormHasGrip == true) {
        wormGrip(clip, game);
    }

    if(vars.wormHasGrip != true) {
        vars.wormMotionY += 2;
    }

    vars.wormMotionY *= 0.8;
    worm.y += vars.wormMotionY;
    if(worm.y < 0) {
        worm.y = 0;
        return;
    }

    if(worm.y > 400) {
        vars.wormMotionY = 0;
        vars.hasWorm = false;
    }
}

export function baitTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(game.thread == 5) {
        baitLooking(clip);
    }

    if(clip.child("worm") == null) {
        return;
    }

    if(vars.hasWorm == true) {
        moveWorm(clip, game);
    }

    if(vars.hasWorm != false || vars.wormHasGrip != false) {
        return;
    }

    const worm = clip.child("worm");
    worm?.gotoAndStop("walk");
    worm.y = 400;
    const inner = worm?.child("art.art");
    const part = game.mc()?.child("shippart7");
    if(part != null) {
        part.x = clip.x + worm.x + inner.x;
        part.y = clip.y + worm.y + inner.y;
    }
}

export function baitHidden(clip) {
    const game = getGame(clip);
    if(clip.vars.isAlive == true && game.thread == 5 && onScreen(clip, clip.x, clip.y)) {
        clip.gotoAndStop("show");
    }
}

function nextSwim(vars, kind, part) {
    if(vars.stateTimer > 0) {
        vars.stateTimer--;
        return;
    }

    if(vars.swimState == "shake") {
        vars.swimState = ["up", "down", "left", "right"][random(4)];
        vars.stateTimer = kind.hold;
    }

    if(vars.swimState != "shake" && vars.stateTimer <= 0) {
        vars.swimState = "shake";
        vars.stateTimer = kind.shake;
    }

    part?.child(kind.name)?.gotoAndStop(vars.swimState);
}

export function resetWorm(game, part) {
    const partVars = part.vars;
    partVars.definition = "worm";
    partVars.pauseMode = true;
    partVars.activated = false;
    const bait = game.mc()?.child("creatures.bait");
    if(bait != null) {
        bait.vars.hasWorm = true;
    }

    partVars.motionY = 0;
    partVars.motionX = 0;
    part.x = -1000;
    part.y = -1000;
    part?.gotoAndStop("worm");
    part?.child("art")?.gotoAndStop("hide");
}

export function carriedTick(clip, kind) {
    const vars = clip.vars;
    const game = getGame(clip);
    const part = game.mc()?.child("shippart7");
    if(part == null) {
        return;
    }

    nextSwim(vars, kind, part);
    SWIM_PULL[vars.swimState]?.(game, kind.pull);
    if(part.vars.pickup != false) {
        return;
    }

    if(part.vars.collision == true) {
        vars.dropTime = 0;
    }

    if(vars.dropTime > 0) {
        vars.dropTime--;
        part?.child(kind.name)?.gotoAndStop("fall");
        vars.stateTimer = 50;
        return;
    }

    clip.x = part.x;
    clip.y = part.y;
    clip.gotoAndStop(kind.landing);
    vars.pickup = false;
    resetWorm(game, part);
}

export function fishBump(clip, game, x, y, options) {
    const gap = subGap(game, x, y, 2);
    if(!(Math.abs(gap.dx) < 200 && Math.abs(gap.dy) < 450)) {
        return;
    }

    if(gap.dist < options.hitLimit) {
        bumpSub(game, x, y, gap.subX, gap.subY);
    }

    if(game.pickup != true) {
        return;
    }

    const sub = game.mc()?.child("sub");
    const arm = sub?.child("arm");
    const inner = arm?.child("arm");
    const distanceX = Math.round(sub.x + arm.x + inner.x - sub.angle * 1.5 - x);
    const distanceY = Math.round(sub.y + 30 + arm.y + inner.y + options.clawDrop - y);
    if(Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY)) < options.clawLimit) {
        options.hooked(clip, game);
    }
}

export function grabbed(clip, kind) {
    const part = getGame(clip).mc()?.child("shippart7");
    part?.gotoAndStop(kind.name);
    clip.vars.swimState = "shake";
    clip.vars.stateTimer = 48;
    clip.gotoAndStop("hide");
}

export function wormHitNet(clip, appraise, after) {
    const vars = clip.vars;
    const game = getGame(clip);
    game.coins += appraise;
    game.addSFX("sndCowbell", 1, 80);
    vars.pauseMode = true;
    vars.activated = false;
    vars.motionY = 0;
    vars.motionX = 0;
    after(clip, vars, game);
}

export function wormBack(game) {
    const bait = game.mc()?.child("creatures.bait");
    if(bait != null) {
        bait.vars.hasWorm = true;
    }
}

export function wormPart(clip) {
    clip.stop();
    partStart(clip, "pickup_bait", 1, 0.001, false);
    clip.vars.hitNet = () => wormHitNet(clip, clip.vars.appraise, (target, vars, game) => {
        wormBack(game);
        target.x = -1000;
        target.y = -1000;
        target?.child("art")?.gotoAndStop("hide");
        game.detectAchievement(STAMPS.getTheWorm);
    });
    clip.onEnterFrame = () => {
        const vars = clip.vars;
        if(vars.pauseMode == false) {
            vars.activated = true;
            return;
        }

        if(vars.activated == true) {
            vars.activated = false;
            clip.child("art")?.gotoAndStop("reset");
            wormBack(getGame(clip));
        }
    };
}
