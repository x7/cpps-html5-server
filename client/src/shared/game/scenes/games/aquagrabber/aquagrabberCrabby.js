import { hasSub } from "./aquagrabberSodaSeas.js";
import { clawGap, dropSmallItem, getGame, subGap } from "./aquagrabberWorld.js";
import { clawReady } from "./aquagrabberWorms.js";
import { STAMPS } from "./aquagrabberStamps.js";

const CRABBY_MOVES = {
    walktotreasure: (clip, vars) => {
        if(!(clip.x < vars.treasureX)) {
            vars.decisionMade = false;
            return;
        }

        if(vars.motionX < vars.crabspeed) {
            vars.motionX += vars.crabspeed / 4;
        }

        clip.child("crabby")?.gotoAndStop("walk");
    },
    pickuptreasure: (clip) => clip.child("crabby")?.gotoAndStop("pickup"),
    carrytreasure: (clip, vars) => {
        if(walkTo(clip, vars, vars.crabspeed * -1, vars.crabspeed / 4, "carry")) {
            return;
        }

        vars.carry = false;
        vars.crabspeed++;
        addGold(vars);
    },
    shocked: (clip) => clip.child("crabby")?.gotoAndStop("shocked"),
    startled: (clip) => clip.child("crabby")?.gotoAndStop("startled"),
    run: (clip, vars) => walkTo(clip, vars, -8, 2, "run"),
    gohome: (clip, vars) => walkTo(clip, vars, -4, 1, "walk"),
    done: (clip) => clip.child("crabby")?.gotoAndStop("done"),
    fail: (clip, vars) => {
        clip.child("crabby")?.gotoAndStop("fail");
        vars.decisionMade = true;
    },
    win: (clip, vars) => {
        clip.child("crabby")?.gotoAndStop("win");
        vars.decisionMade = true;
    }
};

function addGold(vars) {
    vars.gold = vars.gold === undefined ? 10 : vars.gold + 10;
}

function crabbyGone(clip, vars) {
    if(vars.decisionMade == true) {
        vars.decisionMade = false;
    }

    vars.objective = "chill";
    clip.x = vars.groundX;
    if(vars.carry == true) {
        vars.carry = false;
        addGold(vars);
    }

    clip.child("crabby")?.gotoAndStop("still");
    clip.parent?.child("crabbyhouse")?.gotoAndStop("househide");
    clip.gotoAndStop("hide");
}

function decide(clip, vars, game) {
    const pile = clip.parent?.child("treasurepile");
    if(pile?.vars.mass > 1) {
        vars.objective = clip.x >= vars.treasureX ? "pickuptreasure" : "walktotreasure";
        vars.decisionMade = true;
        return;
    }

    if(vars.objective == "walktotreasure") {
        vars.objective = "shocked";
        vars.decisionMade = true;
        return;
    }

    clip.x = vars.groundX;
    vars.decisionMade = true;
    if(vars.gold >= 100 && vars.gold !== undefined) {
        vars.objective = "win";
        return;
    }

    vars.objective = "fail";
    if(vars.gold === undefined) {
        game.detectAchievement(STAMPS.crabsTreasure);
    }
}

function crabbyWatch(clip, vars, game) {
    const gap = subGap(game, clip.x, clip.y);
    if(gap.dist > 900) {
        crabbyGone(clip, vars);
        return;
    }

    const sub = game.mc()?.child("sub");
    game.cameraLocked = sub.y > 2300 && vars.decisionMade != null;
    if(game.cameraLocked) {
        game.mcXtarget = (clip.x - 180) * -1;
        game.mcYtarget = (clip.y - 240) * -1;
    }

    if(vars.decisionMade == false) {
        decide(clip, vars, game);
    }
}

function walkTo(clip, vars, speed, step, frame) {
    if(clip.x > vars.groundX) {
        if(vars.motionX > speed) {
            vars.motionX -= step;
        }

        clip.child("crabby")?.gotoAndStop(frame);
        return true;
    }

    clip.child("crabby")?.gotoAndStop("still");
    vars.decisionMade = false;

    return false;
}

function grabFromCrabby(clip, vars, game) {
    if(vars.carry != true || !clawReady(game)) {
        return;
    }

    const x = vars.objective == "win" ? clip.x + 170 : clip.x;
    if(!(clawGap(game, x, clip.y - 60) < 20)) {
        return;
    }

    vars.carry = false;
    vars.decisionMade = true;
    if(vars.objective == "win") {
        dropSmallItem(game, "emerald");
        vars.objective = "done";
        vars.finished = true;
        return;
    }

    dropSmallItem(game, "change");
    vars.objective = "startled";
    const crabby = clip.parent?.child("crabby");
    if(crabby != null) {
        crabby.vars.crabspeed++;
    }
}

export function crabbyTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(game.thread == 5) {
        crabbyWatch(clip, vars, game);
    }

    if(vars.decisionMade == true) {
        CRABBY_MOVES[vars.objective]?.(clip, vars);
    }

    if(clip.x < vars.groundX) {
        clip.x = vars.groundX;
    }

    vars.motionX *= 0.8;
    vars.motionY *= 0.8;
    clip.x += vars.motionX;
    clip.y += vars.motionY;
    grabFromCrabby(clip, vars, game);
}

export function crabbyHidden(clip) {
    const game = getGame(clip);
    const vars = clip.vars;
    const sub = game.mc().child("sub");
    if(game.thread == 5 && sub != null && sub.y > 2000 && subGap(game, clip.x, clip.y).dist < 900) {
        clip.parent?.child("crabbyhouse")?.gotoAndStop("house");
        clip.gotoAndStop("show");
    }

    if(vars.decisionMade == null) {
        clip.parent?.child("crabbyhouse")?.remove();
        clip.remove();
    }
}

export function crabbyTakes(clip) {
    const crabby = clip.parent.parent;
    const pile = crabby.parent?.child("treasurepile");
    if(pile?.vars.mass > 1) {
        pile.vars.mass -= 10;
        pile?.child("art")?.gotoAndStop(pile.vars.mass);
        crabby.vars.carry = true;
        return;
    }

    clip.stop();
    crabby.vars.objective = "shocked";
    crabby.vars.decisionMade = true;
}

export function crabbyDone(clip) {
    clip.stop();
    clip.parent.parent.vars.decisionMade = null;
}

export function pileTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(subGap(game, clip.x, clip.y).dist > 600) {
        clip.gotoAndStop("hide");
        return;
    }

    if(!(vars.mass > 1) || !clawReady(game)) {
        return;
    }

    if(clawGap(game, clip.x, clip.y) < 100 + (vars.mass - 80)) {
        vars.mass -= 10;
        dropSmallItem(game, "change");
        clip.child("art")?.gotoAndStop(vars.mass);
        const crabby = clip.parent?.child("crabby");
        if(crabby != null) {
            crabby.vars.crabspeed++;
        }
    }
}

export function pileHidden(clip) {
    const game = getGame(clip);
    if(!(clip.vars.mass > 1)) {
        clip.remove();
        return;
    }

    if(game.thread == 5 && hasSub(game) && subGap(game, clip.x, clip.y).dist < 600) {
        clip.gotoAndStop("show");
    }
}
