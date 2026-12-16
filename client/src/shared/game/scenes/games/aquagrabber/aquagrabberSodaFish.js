import { random } from "../movie/moviePlayer.js";
import { hasSub, onScreen } from "./aquagrabberSodaSeas.js";
import { getGame, letGo, subGap } from "./aquagrabberWorld.js";
import { CARRIED, carriedTick, fishBump, grabbed, resetWorm, wormBack, wormHitNet } from "./aquagrabberWorms.js";
import { STAMPS } from "./aquagrabberStamps.js";

const FLUFFY_SPOTS = {
    wormHole: { x: 1235, y: 1650, leadsTo: ["bottomRight", "bottomLeft", "middle"] },
    bottomRight: { x: 1685, y: 1720, leadsTo: ["wormHole", "right"] },
    right: { x: 1754, y: 1165, leadsTo: ["bottomRight", "top"] },
    top: { x: 1335, y: 1058, leadsTo: ["right", "topLeft", "middle"] },
    topLeft: { x: 790, y: 854, leadsTo: ["top", "bottomLeft"] },
    bottomLeft: { x: 755, y: 1798, leadsTo: ["wormHole", "topLeft"] },
    middle: { x: 1240, y: 1198, leadsTo: ["wormHole", "top"] }
};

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

    const distanceX = Math.round(vars.DX - clip.x);
    const distanceY = Math.round(vars.DY - clip.y);
    vars.dist = Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY));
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
