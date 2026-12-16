import { random } from "../movie/moviePlayer.js";
import { STAMPS, bumpSub, clawGap, getDistance, getGame, hasSub, letGo, onScreen, partStart, subGap } from "./aquagrabberHelper.js";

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

const CARRIED = {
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

const FLUFFY_SPOTS = {
    wormHole: { x: 1235, y: 1650, leadsTo: ["bottomRight", "bottomLeft", "middle"] },
    bottomRight: { x: 1685, y: 1720, leadsTo: ["wormHole", "right"] },
    right: { x: 1754, y: 1165, leadsTo: ["bottomRight", "top"] },
    top: { x: 1335, y: 1058, leadsTo: ["right", "topLeft", "middle"] },
    topLeft: { x: 790, y: 854, leadsTo: ["top", "bottomLeft"] },
    bottomLeft: { x: 755, y: 1798, leadsTo: ["wormHole", "topLeft"] },
    middle: { x: 1240, y: 1198, leadsTo: ["wormHole", "top"] }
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

function resetWorm(game, part) {
    const partVars = part.vars;
    partVars.definition = "worm";
    partVars.pauseMode = true;
    partVars.activated = false;
    wormBack(game);
    partVars.motionY = 0;
    partVars.motionX = 0;
    part.x = -1000;
    part.y = -1000;
    part?.gotoAndStop("worm");
    part?.child("art")?.gotoAndStop("hide");
}

function carriedTick(clip, kind) {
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

function fishBump(clip, game, x, y, options) {
    const gap = subGap(game, x, y, 2);
    if(!(Math.abs(gap.dx) < 200 && Math.abs(gap.dy) < 450)) {
        return;
    }

    if(gap.dist < options.hitLimit) {
        bumpSub(game, x, y, gap.subX, gap.subY);
    }

    if(game.pickup == true && clawGap(game, x, y - options.clawDrop) < options.clawLimit) {
        options.hooked(clip, game);
    }
}

function grabbed(clip, kind) {
    const part = getGame(clip).mc()?.child("shippart7");
    part?.gotoAndStop(kind.name);
    clip.vars.swimState = "shake";
    clip.vars.stateTimer = 48;
    clip.gotoAndStop("hide");
}

function wormHitNet(clip, appraise, after) {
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

function wormBack(game) {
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

function hookFluffy(clip, game) {
    const part = game.mc()?.child("shippart" + game.partN);
    if(part?.vars.definition != "worm") {
        letGo(game, game.mc());
        return;
    }

    const worm = game.mc()?.child("shippart7");
    worm.vars.definition = "fluffy";
    worm.scaleX = clip.scaleX;
    clip.vars.pickup = true;
    clip.scaleX = 1;
    clip.child("fluffy")?.gotoAndStop("still");
}

function hookMullet(clip, game) {
    const part = game.mc()?.child("shippart" + game.partN);
    if(part?.vars.definition != "fluffy") {
        letGo(game, game.mc());
        return;
    }

    clip.vars.pickup = true;
    for(const name of ["bait", "fluffy"]) {
        const other = game.mc()?.child("creatures." + name);
        if(other != null) {
            other.vars.isAlive = false;
        }
    }
}

function nextPoint(vars) {
    const reachedSpot = vars.destination;
    const nextSpots = FLUFFY_SPOTS[reachedSpot].leadsTo.filter((name) => name !== vars.lastDestination);
    vars.lastDestination = reachedSpot;
    vars.destination = nextSpots.length > 1 && random(2) != 1 ? nextSpots[1] : nextSpots[0];

    const spot = FLUFFY_SPOTS[vars.destination];
    vars.DX = spot.x;
    vars.DY = spot.y;
}

function steerFluffy(clip, vars) {
    const turn = () => clip.child("fluffy")?.gotoAndStop("turn");
    if(clip.x > vars.DX) {
        vars.motionX -= 0.6;
        if(vars.motionX < -2 && clip.scaleX == 1) {
            turn();
        }
    }

    if(!(clip.x > vars.DX)) {
        vars.motionX += 0.6;
        if(vars.motionX > 2 && clip.scaleX == -1) {
            turn();
        }
    }

    vars.motionY += clip.y > vars.DY ? -0.6 : 0.6;
}

function headFor(clip, vars) {
    if(vars.destinationComplete == true) {
        vars.destinationComplete = false;
        nextPoint(vars);
        return;
    }

    vars.dist = getDistance(vars.DX, vars.DY, clip.x, clip.y);
    if(vars.dist < 100) {
        vars.destinationComplete = true;
        return;
    }

    steerFluffy(clip, vars);
}

function pathfinding(clip) {
    const vars = clip.vars;
    headFor(clip, vars);
    vars.motionX *= 0.9;
    vars.motionY *= 0.9;
    clip.x += vars.motionX;
    clip.y += vars.motionY;
    clip.angle = vars.motionY * 2;
}

export function fluffySwim(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(vars.pickup == true) {
        grabbed(clip, CARRIED.fluffy);
        return;
    }

    if(game.thread == 5 && !onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("hide");
    }

    const gap = subGap(game, clip.x, clip.y, 2);
    const worm = game.mc().child("shippart7");
    game.cameraLocked = gap.dist < 500 && worm?.vars.pickup == true;
    if(game.cameraLocked) {
        game.mcXtarget = (clip.x - 380) * -1;
        game.mcYtarget = (clip.y - 240) * -1;
    }

    fishBump(clip, game, clip.x, clip.y, { hitLimit: 60, clawDrop: 20, clawLimit: 20, hooked: hookFluffy });
    pathfinding(clip);
}

export function fluffyHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(vars.isAlive != true) {
        return;
    }

    if(vars.pickup == true) {
        carriedTick(clip, CARRIED.fluffy);
        return;
    }

    if(onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }

    pathfinding(clip);
}

export function mulletSwim(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(vars.pickup == true) {
        grabbed(clip, CARRIED.mullet);
        return;
    }

    const body = clip.child("mullet.mullet");
    const x = clip.x + body.x;
    const y = clip.y + body.y;
    if(game.thread == 5 && !onScreen(clip, x, y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("hide");
    }

    fishBump(clip, game, x, y, { hitLimit: 100, clawDrop: 0, clawLimit: 100, hooked: hookMullet });
}

export function mulletHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(vars.pickup == true) {
        carriedTick(clip, CARRIED.mullet);
        return;
    }

    if(game.thread == 5 && onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }
}

function removeAll(game, names) {
    for(const name of names) {
        game.mc()?.child(name)?.remove();
    }
}

export function mulletRunAway(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    clip.x -= 20;
    if(game.thread != 5 || onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        return;
    }

    removeAll(game, ["creatures.bait", "creatures.fluffy", "shippart7"]);
    clip.remove();
}

export function fluffyPart(clip) {
    clip.stop();
    clip.vars.appraise = 200;
    clip.vars.hitNet = () => wormHitNet(clip, clip.vars.appraise, (target, vars, game) => {
        wormBack(game);
        target.x = 1235;
        target.y = 1620;
        target?.child("art")?.gotoAndStop("hide");
        game.detectAchievement(STAMPS.getFluffy);
    });
}

export function mulletPart(clip) {
    clip.stop();
    clip.vars.appraise = 1000;
    clip.vars.hitNet = () => {
        const game = getGame(clip);
        game.detectAchievement(STAMPS.mulletCapture);
        game.l2s6 = true;
        wormHitNet(clip, clip.vars.appraise, (target) => {
            target.x = -1000;
            target.y = -1000;
        });
        resetWorm(game, clip);
        removeAll(game, ["creatures.bait", "creatures.fluffy", "creatures.mullet"]);
        clip.remove();
    };
}
