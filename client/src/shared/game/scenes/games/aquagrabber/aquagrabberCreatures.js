import { random } from "../movie/moviePlayer.js";
import { STAMPS, angleTo, clawGap, clawReady, dropSmallItem, getGame, hasSub, letGo, markHit, onScreen, subGap } from "./aquagrabberHelper.js";

export function bumpPuffy(clip) {
    const game = getGame(clip);
    const vars = clip.vars;
    game.addSFX("PUSNDbump", 1);
    const gap = subGap(game, clip.x, clip.y);
    vars.dist = gap.dist;
    if(!(gap.dist < 100)) {
        return;
    }

    const angle = angleTo(clip.x, clip.y, gap.subX, gap.subY);
    game.speedX = Math.cos(angle) * 10;
    game.speedY = Math.sin(angle) * 10;
    collideSub(game, clip.x, clip.y, gap);
    vars.motionX -= Math.cos(angle) * 20;
    vars.motionY -= Math.sin(angle) * 20;
}

function collideSub(game, x, y, gap) {
    game.speedBoost += 1;
    markHit(game, x, y, gap.subX, gap.subY);
    game.hurtPlayer();
    letGo(game, game.mc());
}

function faceSub(clip, subX) {
    if(subX != clip.x) {
        clip.scaleX = subX > clip.x ? 1 : -1;
    }
}

function puffyReact(clip, vars, gap) {
    const puffy = clip.child("puffy");
    if(vars.startled == false) {
        if(gap.dist > 250) {
            puffy?.gotoAndStop("still");
            return;
        }

        faceSub(clip, gap.subX);
        if(gap.dist > 150) {
            puffy?.gotoAndStop("near");
            return;
        }

        puffy?.gotoAndStop("startled");
        vars.startled = true;

        return;
    }

    if(vars.inflated != true) {
        return;
    }

    if(gap.dist > 250) {
        puffy?.gotoAndStop("deflate");
        return;
    }

    if(gap.dist < 100) {
        bumpPuffy(clip);
    }
}

function puffyLook(clip, vars, game) {
    const gap = subGap(game, clip.x, clip.y);
    vars.dist = gap.dist;
    const shown = onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY);
    if(vars.inOrbit != false) {
        clip.child("puffy").gotoAndStop("orbit");
        if(gap.dist < 100) {
            bumpPuffy(clip);
        }

        return;
    }

    if(!shown) {
        clip.gotoAndStop("hide");
        return;
    }

    puffyReact(clip, vars, gap);
}

function springBack(clip, vars) {
    vars.motionX *= 0.9;
    vars.motionY *= 0.9;
    clip.x += vars.motionX;
    clip.y += vars.motionY;
    if(clip.x != vars.groundX) {
        vars.motionX += Math.abs(clip.x - vars.groundX) * 0.01 * (clip.x > vars.groundX ? -1 : 1);
    }

    if(clip.y != vars.groundY) {
        vars.motionY += Math.abs(clip.y - vars.groundY) * 0.01 * (clip.y > vars.groundY ? -1 : 1);
    }
}

export function puffyTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.thread == 5 && hasSub(game)) {
        puffyLook(clip, vars, game);
    }

    springBack(clip, vars);
}

export function puffyHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(vars.inOrbit != false || game.thread != 5) {
        return;
    }

    if(onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY) && onScreen(clip, vars.groundX, vars.groundY, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }
}

export function orbitPuffies(clip, field) {
    const creatures = clip.parent;
    const art = clip.child("art");
    const pairs = [["puffy5", "puffy1"], ["puffy6", "puffy2"]];
    for(const [name, anchor] of pairs) {
        const puffy = creatures?.child(name);
        const spot = art?.child(anchor);
        if(puffy == null || spot == null) {
            continue;
        }

        const x = spot.x + 380 + clip.x;
        const y = spot.y + 240 + clip.y;
        if(field === "ground") {
            puffy.vars.groundX = x;
            puffy.vars.groundY = y;
            continue;
        }

        puffy.x = x;
        puffy.y = y;
    }
}

function setPuffies(clip, frame) {
    for(const name of ["puffy5", "puffy6"]) {
        clip.parent.child(name).gotoAndStop(frame);
    }
}

function grandLook(clip, vars, game) {
    const gap = subGap(game, clip.x + 380, clip.y + 240);
    game.cameraLocked = gap.dist < 360;
    if(game.cameraLocked) {
        game.mcXtarget = (clip.x + gap.dx / 2) * -1;
        game.mcYtarget = (clip.y + gap.dy / 2) * -1;
    }

    if(!(gap.dist >= 1000)) {
        return;
    }

    if(vars.passed != true) {
        setPuffies(clip, "hide");
    }

    game.mc().child("grandbubbles").gotoAndStop("hidebubbles");
    clip.gotoAndStop("hide");
}

export function grandTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(!hasSub(game)) {
        return;
    }

    if(game.thread == 5) {
        grandLook(clip, vars, game);
    }

    if(vars.passed != true) {
        orbitPuffies(clip, "ground");
    }

    const body = clip.child("art.body");
    if(game.subAlive != true || body == null) {
        return;
    }

    const gap = subGap(game, clip.x + 380, clip.y + 240);
    if(!(gap.dist < body.width / 2)) {
        return;
    }

    const angle = angleTo(clip.x + 380, clip.y + 240, gap.subX, gap.subY);
    game.speedX = Math.cos(angle) * 4;
    game.speedY = Math.sin(angle) * 4;
    if(clip.parent.child("puffy6") != null) {
        game.addSFX("PUSNDbump", 1);
    }

    collideSub(game, clip.x + 380, clip.y + 240, gap);
}

export function grandHidden(clip) {
    const game = getGame(clip);
    if(game.thread != 5 || !hasSub(game)) {
        return;
    }

    if(subGap(game, clip.x + 380, clip.y + 240).dist < 1000) {
        if(clip.vars.passed != true) {
            setPuffies(clip, "show");
        }

        clip.gotoAndStop("show");
    }
}

function spawnDot(clip, vars, wind, exportName) {
    vars.dotN++;
    const dot = clip.attach(exportName, "dot" + vars.dotN, vars.dotN * -1);
    const dotVars = dot.vars;
    const mouse = clip.mouse;
    dotVars.zval = vars.blowOutward == true ? 200 : -30;
    dotVars.xval = random(500) - random(500);
    dotVars.yval = random(500) - random(500);
    dotVars.offsetx = 380;
    dotVars.offsety = 240;
    dotVars.offset2x = mouse.x - 380;
    dotVars.offset2y = mouse.y - 240;
    dotVars.f = 30;
    dotVars.scaler = 30 / (30 + dotVars.zval);
    dot.x = dotVars.offsetx + dotVars.scaler * (dotVars.xval - dotVars.offset2x);
    dot.y = dotVars.offsety + dotVars.scaler * (dotVars.yval - dotVars.offset2y);
    dot.scaleX = dotVars.scaler;
    dot.scaleY = dotVars.scaler;
    if(wind !== undefined) {
        dotVars.wind = wind;
    }
}

export function blowDots(clip, outward, inward, wind, exportName = "dot") {
    const vars = clip.vars;
    vars.blowSpeed = vars.blowOutward == true ? outward : inward;
    if(vars.dotN < 100) {
        spawnDot(clip, vars, wind, exportName);
        return;
    }

    vars.dotN = 1;
}

function blowSub(clip, vars, game) {
    const gap = subGap(game, clip.x + 380, clip.y + 240);
    vars.dist = gap.dist;
    if(!(gap.dist < 1000 && gap.dist > 60)) {
        return;
    }

    const push = Math.min(1000 / gap.dist, 1.5);
    const angle = angleTo(clip.x + 380, clip.y + 240, gap.subX, gap.subY);
    const sign = vars.blowOutward == true ? 1 : -1;
    game.speedX += Math.cos(angle) * push / 20 * sign;
    game.speedY += Math.sin(angle) * push / 20 * sign;
}

export function bubblesTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(vars.blow != true) {
        return;
    }

    blowDots(clip, 5, -5);
    if(hasSub(game)) {
        blowSub(clip, vars, game);
    }
}

export function dotTick(clip, wind) {
    const vars = clip.vars;
    vars.zval -= clip.parent.vars.blowSpeed;
    if(vars.zval < -30 || vars.zval > 200 || clip.parent.vars.hideBubbles == true) {
        clip.gotoAndStop("hide");
    }

    vars.scaler = vars.f / (vars.f + vars.zval);
    clip.x = vars.offsetx + vars.scaler * vars.xval;
    clip.y = vars.offsety + vars.scaler * vars.yval;
    if(wind) {
        vars.addedMotionX += vars.wind;
        clip.x += vars.addedMotionX;
    }

    clip.scaleX = vars.scaler;
    clip.scaleY = vars.scaler;
}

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
    clip.parent.child("crabbyhouse")?.gotoAndStop("househide");
    clip.gotoAndStop("hide");
}

function decide(clip, vars, game) {
    const pile = clip.parent.child("treasurepile");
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
    if(vars.gold >= 100) {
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

    const sub = game.mc().child("sub");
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
    vars.crabspeed++;
}

function walkToTreasure(clip, vars) {
    if(!(clip.x < vars.treasureX)) {
        vars.decisionMade = false;
        return;
    }

    if(vars.motionX < vars.crabspeed) {
        vars.motionX += vars.crabspeed / 4;
    }

    clip.child("crabby")?.gotoAndStop("walk");
}

function carryTreasure(clip, vars) {
    if(walkTo(clip, vars, vars.crabspeed * -1, vars.crabspeed / 4, "carry")) {
        return;
    }

    vars.carry = false;
    vars.crabspeed++;
    addGold(vars);
}

function followObjective(clip, vars) {
    const objective = vars.objective;
    const crabby = clip.child("crabby");
    if(objective == "walktotreasure") {
        walkToTreasure(clip, vars);
        return;
    }

    if(objective == "pickuptreasure") {
        crabby?.gotoAndStop("pickup");
        return;
    }

    if(objective == "carrytreasure") {
        carryTreasure(clip, vars);
        return;
    }

    if(objective == "run") {
        walkTo(clip, vars, -8, 2, "run");
        return;
    }

    if(objective == "gohome") {
        walkTo(clip, vars, -4, 1, "walk");
        return;
    }

    if(objective == "shocked" || objective == "startled" || objective == "done") {
        crabby?.gotoAndStop(objective);
        return;
    }

    if(objective == "fail" || objective == "win") {
        crabby?.gotoAndStop(objective);
        vars.decisionMade = true;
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
        followObjective(clip, vars);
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
        clip.parent.child("crabbyhouse")?.gotoAndStop("house");
        clip.gotoAndStop("show");
    }

    if(vars.decisionMade == null) {
        clip.parent.child("crabbyhouse")?.remove();
        clip.remove();
    }
}

export function crabbyTakes(clip) {
    const crabby = clip.parent.parent;
    const pile = crabby.parent.child("treasurepile");
    if(pile?.vars.mass > 1) {
        pile.vars.mass -= 10;
        pile.child("art")?.gotoAndStop(pile.vars.mass);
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
        const crabby = clip.parent.child("crabby");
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
