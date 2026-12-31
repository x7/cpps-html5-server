import { random } from "../movie/moviePlayer.js";
import { STAMPS, bumpSub, clawGap, getDistance, getGame, hasSub, letGo, onScreen, startPart, subGap } from "./aquagrabberHelper.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

function bumpWhenNear(game, x, y, reach, bumpDistance) {
    const gap = subGap(game, x, y, 2);
    if(!(Math.abs(gap.dx) < reach && Math.abs(gap.dy) < 450)) {
        return null;
    }

    if(gap.dist < bumpDistance) {
        bumpSub(game, x, y, gap);
    }

    return gap;
}

export function passingFish(clip, name, reach, bumpDistance, clawDistance) {
    const game = getGame(clip);
    if(game.thread != 5 || !hasSub(game)) {
        return;
    }

    const body = clip.child(name);
    const inner = body.child(name);
    const x = clip.x + body.x + inner.x;
    const y = clip.y + body.y + inner.y;
    if(subGap(game, x, y, 2).dist > 1000) {
        clip.gotoAndStop("hide");
        return;
    }

    const gap = bumpWhenNear(game, x, y, reach, bumpDistance);
    if(gap == null) {
        return;
    }

    if(name === "mullet" && gap.dist < bumpDistance) {
        clip.child("mullet.mullet.head.eye")?.gotoAndStop("hit");
    }

    if(game.pickup == true && clawGap(game, x, y) < clawDistance) {
        letGo(game, game.mc());
    }
}

export function waitingFish(clip, name) {
    const game = getGame(clip);
    if(game.thread != 5 || !hasSub(game)) {
        return;
    }

    const body = clip.child(name);
    if(subGap(game, clip.x + body.x, clip.y + body.y, 2).dist < 1000) {
        clip.gotoAndStop("show");
    }
}

function baitLooking(clip) {
    const worm = clip.child("worm");
    const shown = onScreen(clip, clip.x, clip.y) || onScreen(clip, clip.x + worm.x + 100, clip.y + worm.y);
    if(!shown) {
        clip.gotoAndStop("hide");
        return;
    }

    clip.vars.dist = subGap(getGame(clip), clip.x + worm.x, clip.y + worm.y).dist;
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

    const worm = clip.child("worm");
    if(worm == null) {
        return;
    }

    if(vars.hasWorm == true) {
        moveWorm(clip, game);
    }

    if(vars.hasWorm != false || vars.wormHasGrip != false) {
        return;
    }

    worm.gotoAndStop("walk");
    worm.y = 400;
    const inner = worm.child("art.art");
    const part = game.mc().child("shippart7");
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

function nextSwim(vars, name, part) {
    if(vars.stateTimer > 0) {
        vars.stateTimer--;
        return;
    }

    if(vars.swimState == "shake") {
        vars.swimState = ["up", "down", "left", "right"][random(4)];
        vars.stateTimer = name == "mullet" ? 25 : 50;
    }

    if(vars.swimState != "shake" && vars.stateTimer <= 0) {
        vars.swimState = "shake";
        vars.stateTimer = name == "mullet" ? 80 : 48;
    }

    part.child(name)?.gotoAndStop(vars.swimState);
}

function pullSub(game, direction, pull) {
    if(direction == "up") {
        game.speedY -= pull;
    }

    if(direction == "down") {
        game.speedY += pull;
    }

    if(direction == "left") {
        game.speedX -= pull;
        game.wallspin += pull;
    }

    if(direction == "right") {
        game.speedX += pull;
        game.wallspin -= pull;
    }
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
    part.gotoAndStop("worm");
    part.child("art")?.gotoAndStop("hide");
}

function carriedTick(clip, name) {
    const vars = clip.vars;
    const game = getGame(clip);
    const part = game.mc().child("shippart7");
    if(part == null) {
        return;
    }

    nextSwim(vars, name, part);
    pullSub(game, vars.swimState, name == "mullet" ? 0.25 : 0.1);
    if(part.vars.pickup != false) {
        return;
    }

    if(part.vars.collision == true) {
        vars.dropTime = 0;
    }

    if(vars.dropTime > 0) {
        vars.dropTime--;
        part.child(name)?.gotoAndStop("fall");
        vars.stateTimer = 50;

        return;
    }

    clip.x = part.x;
    clip.y = part.y;
    clip.gotoAndStop(name == "mullet" ? "runAway" : "show");
    vars.pickup = false;
    resetWorm(game, part);
}

function grabbed(clip, name) {
    const part = getGame(clip).mc().child("shippart7");
    part?.gotoAndStop(name);
    clip.vars.swimState = "shake";
    clip.vars.stateTimer = 48;
    clip.gotoAndStop("hide");
}

function collectFish(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    game.coins += vars.appraise;
    trackEarned("fish", vars.appraise);
    game.addSFX("sndCowbell", 1, 80);
    vars.pauseMode = true;
    vars.activated = false;
    vars.motionY = 0;
    vars.motionX = 0;

    return game;
}

function wormBack(game) {
    const bait = game.mc().child("creatures.bait");
    if(bait != null) {
        bait.vars.hasWorm = true;
    }
}

function wormTick(clip) {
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
}

export function wormPart(clip) {
    startPart(clip, "pickup_bait", 1, 0.001, false);
    clip.vars.hitNet = () => {
        const game = collectFish(clip);
        wormBack(game);
        clip.x = -1000;
        clip.y = -1000;
        clip.child("art")?.gotoAndStop("hide");
        game.detectAchievement(STAMPS.getTheWorm);
    };
    clip.onEnterFrame = () => wormTick(clip);
}

function hookFluffy(clip, game) {
    const part = game.mc().child("shippart" + game.partN);
    if(part?.vars.definition != "worm") {
        letGo(game, game.mc());
        return;
    }

    const worm = game.mc().child("shippart7");
    worm.vars.definition = "fluffy";
    worm.scaleX = clip.scaleX;
    clip.vars.pickup = true;
    clip.scaleX = 1;
    clip.child("fluffy")?.gotoAndStop("still");
}

function hookMullet(clip, game) {
    const part = game.mc().child("shippart" + game.partN);
    if(part?.vars.definition != "fluffy") {
        letGo(game, game.mc());
        return;
    }

    clip.vars.pickup = true;
    for(const name of ["bait", "fluffy"]) {
        const other = game.mc().child("creatures." + name);
        if(other != null) {
            other.vars.isAlive = false;
        }
    }
}

function pickSpot(last, ...spots) {
    const open = spots.filter((spot) => spot !== last);
    if(open.length > 1 && random(2) != 1) {
        return open[1];
    }

    return open[0];
}

function nextSpot(spot, last) {
    if(spot == "wormHole") {
        return pickSpot(last, "bottomRight", "bottomLeft", "middle");
    }

    if(spot == "bottomRight") {
        return pickSpot(last, "wormHole", "right");
    }

    if(spot == "right") {
        return pickSpot(last, "bottomRight", "top");
    }

    if(spot == "top") {
        return pickSpot(last, "right", "topLeft", "middle");
    }

    if(spot == "topLeft") {
        return pickSpot(last, "top", "bottomLeft");
    }

    if(spot == "bottomLeft") {
        return pickSpot(last, "wormHole", "topLeft");
    }

    return pickSpot(last, "wormHole", "top");
}

function nextPoint(vars) {
    const reached = vars.destination;
    vars.destination = nextSpot(reached, vars.lastDestination);
    vars.lastDestination = reached;

    const spot = vars.destination;
    if(spot == "wormHole") {
        vars.DX = 1235;
        vars.DY = 1650;
    }

    if(spot == "bottomRight") {
        vars.DX = 1685;
        vars.DY = 1720;
    }

    if(spot == "right") {
        vars.DX = 1754;
        vars.DY = 1165;
    }

    if(spot == "top") {
        vars.DX = 1335;
        vars.DY = 1058;
    }

    if(spot == "topLeft") {
        vars.DX = 790;
        vars.DY = 854;
    }

    if(spot == "bottomLeft") {
        vars.DX = 755;
        vars.DY = 1798;
    }

    if(spot == "middle") {
        vars.DX = 1240;
        vars.DY = 1198;
    }
}

function steerFluffy(clip, vars) {
    const fluffy = clip.child("fluffy");
    if(clip.x > vars.DX) {
        vars.motionX -= 0.6;
        if(vars.motionX < -2 && clip.scaleX == 1) {
            fluffy?.gotoAndStop("turn");
        }
    }

    if(!(clip.x > vars.DX)) {
        vars.motionX += 0.6;
        if(vars.motionX > 2 && clip.scaleX == -1) {
            fluffy?.gotoAndStop("turn");
        }
    }

    vars.motionY += clip.y > vars.DY ? -0.6 : 0.6;
}

function headForSpot(clip, vars) {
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

function swimToSpot(clip) {
    const vars = clip.vars;
    headForSpot(clip, vars);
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
        grabbed(clip, "fluffy");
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

    const near = bumpWhenNear(game, clip.x, clip.y, 200, 60) != null;
    if(near && game.pickup == true && clawGap(game, clip.x, clip.y - 20) < 20) {
        hookFluffy(clip, game);
    }

    swimToSpot(clip);
}

export function fluffyHidden(clip) {
    const vars = clip.vars;
    if(vars.isAlive != true) {
        return;
    }

    if(vars.pickup == true) {
        carriedTick(clip, "fluffy");
        return;
    }

    if(onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }

    swimToSpot(clip);
}

export function mulletSwim(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(vars.pickup == true) {
        grabbed(clip, "mullet");
        return;
    }

    const body = clip.child("mullet.mullet");
    const x = clip.x + body.x;
    const y = clip.y + body.y;
    if(game.thread == 5 && !onScreen(clip, x, y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("hide");
    }

    const near = bumpWhenNear(game, x, y, 200, 100) != null;
    if(near && game.pickup == true && clawGap(game, x, y) < 100) {
        hookMullet(clip, game);
    }
}

export function mulletHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(vars.pickup == true) {
        carriedTick(clip, "mullet");
        return;
    }

    if(game.thread == 5 && onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }
}

function removeClips(game, names) {
    for(const name of names) {
        game.mc().child(name)?.remove();
    }
}

export function mulletRunAway(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    clip.x -= 20;
    if(game.thread != 5 || onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        return;
    }

    removeClips(game, ["creatures.bait", "creatures.fluffy", "shippart7"]);
    clip.remove();
}

export function fluffyPart(clip) {
    clip.stop();
    clip.vars.appraise = 200;
    clip.vars.hitNet = () => {
        const game = collectFish(clip);
        wormBack(game);
        clip.x = 1235;
        clip.y = 1620;
        clip.child("art")?.gotoAndStop("hide");
        game.detectAchievement(STAMPS.getFluffy);
    };
}

export function mulletPart(clip) {
    clip.stop();
    clip.vars.appraise = 1000;
    clip.vars.hitNet = () => {
        const game = getGame(clip);
        game.detectAchievement(STAMPS.mulletCapture);
        game.l2s6 = true;
        collectFish(clip);
        clip.x = -1000;
        clip.y = -1000;
        resetWorm(game, clip);
        removeClips(game, ["creatures.bait", "creatures.fluffy", "creatures.mullet"]);
        clip.remove();
    };
}
