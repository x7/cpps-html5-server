import { attachMovie, getMouse, gotoAndStop, random, removeMovieClip, stop } from "./aquagrabberMovie.js";
import { hitNet, partStart } from "./aquagrabberClamWaters.js";
import { bumpSub, clawGap, dropSmallItem, game, inView, kid, letGo, markHit, subGap } from "./aquagrabberWorld.js";

function mcOf(clip) {
    return game(clip).mc();
}

function hasSub(g) {
    return kid(g.mc(), "sub") != null;
}

function onScreen(clip, x, y, offsetX = 0, offsetY = 0) {
    const mc = mcOf(clip);

    return inView(x + mc._x, y + mc._y, offsetX, offsetY);
}

function angleTo(fromX, fromY, toX, toY) {
    const angle = Math.round(Math.atan2(toY - fromY, toX - fromX) / Math.PI * 180);

    return angle * 0.017453292519943295;
}

function clawReady(g) {
    if(g.pickup != false || g.pickupSmall != false || g.clawOpen != false) {
        return false;
    }

    return kid(g.mc(), "sub.arm.arm")._y > g.armGround;
}

// bait: the worm slides down the hook when you bump into things

function baitLooking(clip) {
    const v = clip.vars;
    const worm = kid(clip, "worm");
    const shown = onScreen(clip, clip._x, clip._y) || onScreen(clip, clip._x + worm._x + 100, clip._y + worm._y);
    if(!shown) {
        gotoAndStop(clip, "hide");
        return;
    }

    const gap = subGap(game(clip), clip._x + worm._x, clip._y + worm._y);
    v.dist = gap.dist;
}

function wormGrip(clip, g) {
    const v = clip.vars;
    const worm = kid(clip, "worm");
    if(v.dist < 300 && g.totalHits > 0) {
        v.wormMotionY += 10;
    }

    if(worm._y > 75) {
        v.wormHasGrip = false;
        gotoAndStop(worm, "fall");
        return;
    }

    if(worm._y > 0) {
        v.wormMotionY -= 0.4;
        gotoAndStop(worm, "climb");
    }
}

function moveWorm(clip, g) {
    const v = clip.vars;
    const worm = kid(clip, "worm");
    if(v.wormHasGrip == true) {
        wormGrip(clip, g);
    }

    if(v.wormHasGrip != true) {
        v.wormMotionY += 2;
    }

    v.wormMotionY *= 0.8;
    worm._y += v.wormMotionY;
    if(worm._y < 0) {
        worm._y = 0;
        return;
    }

    if(worm._y > 400) {
        v.wormMotionY = 0;
        v.hasWorm = false;
    }
}

function baitTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(g.thread == 5) {
        baitLooking(clip);
    }

    // hiding takes the worm away with it
    if(kid(clip, "worm") == null) {
        return;
    }

    if(v.hasWorm == true) {
        moveWorm(clip, g);
    }

    if(v.hasWorm != false || v.wormHasGrip != false) {
        return;
    }

    const worm = kid(clip, "worm");
    gotoAndStop(worm, "walk");
    worm._y = 400;
    const inner = kid(worm, "art.art");
    const part = kid(g.mc(), "shippart7");
    if(part != null) {
        part._x = clip._x + worm._x + inner._x;
        part._y = clip._y + worm._y + inner._y;
    }
}

function baitHidden(clip) {
    const g = game(clip);
    if(clip.vars.isAlive == true && g.thread == 5 && onScreen(clip, clip._x, clip._y)) {
        gotoAndStop(clip, "show");
    }
}

// crabby carries the treasure pile home ten coins at a time

function addGold(v) {
    v.gold = v.gold === undefined ? 10 : v.gold + 10;
}

function crabbyGone(clip, v) {
    if(v.decisionMade == true) {
        v.decisionMade = false;
    }

    v.objective = "chill";
    clip._x = v.groundX;
    if(v.carry == true) {
        v.carry = false;
        addGold(v);
    }

    gotoAndStop(kid(clip, "crabby"), "still");
    gotoAndStop(kid(clip.parent, "crabbyhouse"), "househide");
    gotoAndStop(clip, "hide");
}

function decide(clip, v, g) {
    const pile = kid(clip.parent, "treasurepile");
    if(pile?.vars.mass > 1) {
        v.objective = clip._x >= v.treasureX ? "pickuptreasure" : "walktotreasure";
        v.decisionMade = true;
        return;
    }

    if(v.objective == "walktotreasure") {
        v.objective = "shocked";
        v.decisionMade = true;
        return;
    }

    clip._x = v.groundX;
    v.decisionMade = true;
    if(v.gold >= 100 && v.gold !== undefined) {
        v.objective = "win";
        return;
    }

    v.objective = "fail";
    if(v.gold === undefined) {
        g.detectAchievement(91);
    }
}

function crabbyWatch(clip, v, g) {
    const gap = subGap(g, clip._x, clip._y);
    if(gap.dist > 900) {
        crabbyGone(clip, v);
        return;
    }

    const sub = kid(g.mc(), "sub");
    g.cameraLocked = sub._y > 2300 && v.decisionMade != null;
    if(g.cameraLocked) {
        g.mcXtarget = (clip._x - 180) * -1;
        g.mcYtarget = (clip._y - 240) * -1;
    }

    if(v.decisionMade == false) {
        decide(clip, v, g);
    }
}

function walkTo(clip, v, speed, step, frame) {
    if(clip._x > v.groundX) {
        if(v.motionX > speed) {
            v.motionX -= step;
        }

        gotoAndStop(kid(clip, "crabby"), frame);
        return true;
    }

    gotoAndStop(kid(clip, "crabby"), "still");
    v.decisionMade = false;

    return false;
}

const CRABBY_MOVES = {
    walktotreasure: (clip, v) => {
        if(!(clip._x < v.treasureX)) {
            v.decisionMade = false;
            return;
        }

        if(v.motionX < v.crabspeed) {
            v.motionX += v.crabspeed / 4;
        }

        gotoAndStop(kid(clip, "crabby"), "walk");
    },
    pickuptreasure: (clip) => gotoAndStop(kid(clip, "crabby"), "pickup"),
    carrytreasure: (clip, v) => {
        if(walkTo(clip, v, v.crabspeed * -1, v.crabspeed / 4, "carry")) {
            return;
        }

        v.carry = false;
        v.crabspeed++;
        addGold(v);
    },
    shocked: (clip) => gotoAndStop(kid(clip, "crabby"), "shocked"),
    startled: (clip) => gotoAndStop(kid(clip, "crabby"), "startled"),
    run: (clip, v) => walkTo(clip, v, -8, 2, "run"),
    gohome: (clip, v) => walkTo(clip, v, -4, 1, "walk"),
    done: (clip) => gotoAndStop(kid(clip, "crabby"), "done"),
    fail: (clip, v) => {
        gotoAndStop(kid(clip, "crabby"), "fail");
        v.decisionMade = true;
    },
    win: (clip, v) => {
        gotoAndStop(kid(clip, "crabby"), "win");
        v.decisionMade = true;
    }
};

function grabFromCrabby(clip, v, g) {
    if(v.carry != true || !clawReady(g)) {
        return;
    }

    const x = v.objective == "win" ? clip._x + 170 : clip._x;
    if(!(clawGap(g, x, clip._y - 60) < 20)) {
        return;
    }

    v.carry = false;
    v.decisionMade = true;
    if(v.objective == "win") {
        dropSmallItem(g, "emerald");
        v.objective = "done";
        v.finished = true;
        return;
    }

    dropSmallItem(g, "change");
    v.objective = "startled";
    const crabby = kid(clip.parent, "crabby");
    if(crabby != null) {
        crabby.vars.crabspeed++;
    }
}

function crabbyTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(g.thread == 5) {
        crabbyWatch(clip, v, g);
    }

    if(v.decisionMade == true) {
        CRABBY_MOVES[v.objective]?.(clip, v);
    }

    if(clip._x < v.groundX) {
        clip._x = v.groundX;
    }

    v.motionX *= 0.8;
    v.motionY *= 0.8;
    clip._x += v.motionX;
    clip._y += v.motionY;
    grabFromCrabby(clip, v, g);
}

function crabbyHidden(clip) {
    const g = game(clip);
    const v = clip.vars;
    const sub = kid(g.mc(), "sub");
    if(g.thread == 5 && sub != null && sub._y > 2000 && subGap(g, clip._x, clip._y).dist < 900) {
        gotoAndStop(kid(clip.parent, "crabbyhouse"), "house");
        gotoAndStop(clip, "show");
    }

    if(v.decisionMade == null) {
        removeMovieClip(kid(clip.parent, "crabbyhouse"));
        removeMovieClip(clip);
    }
}

function crabbyTakes(clip) {
    const crabby = clip.parent.parent;
    const pile = kid(crabby.parent, "treasurepile");
    if(pile?.vars.mass > 1) {
        pile.vars.mass -= 10;
        gotoAndStop(kid(pile, "art"), pile.vars.mass);
        crabby.vars.carry = true;
        return;
    }

    stop(clip);
    crabby.vars.objective = "shocked";
    crabby.vars.decisionMade = true;
}

function crabbyDone(clip) {
    stop(clip);
    clip.parent.parent.vars.decisionMade = null;
}

// treasure pile

function pileTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(subGap(g, clip._x, clip._y).dist > 600) {
        gotoAndStop(clip, "hide");
        return;
    }

    if(!(v.mass > 1) || !clawReady(g)) {
        return;
    }

    if(clawGap(g, clip._x, clip._y) < 100 + (v.mass - 80)) {
        v.mass -= 10;
        dropSmallItem(g, "change");
        gotoAndStop(kid(clip, "art"), v.mass);
        const crabby = kid(clip.parent, "crabby");
        if(crabby != null) {
            crabby.vars.crabspeed++;
        }
    }
}

function pileHidden(clip) {
    const g = game(clip);
    if(!(clip.vars.mass > 1)) {
        removeMovieClip(clip);
        return;
    }

    if(g.thread == 5 && hasSub(g) && subGap(g, clip._x, clip._y).dist < 600) {
        gotoAndStop(clip, "show");
    }
}

// puffy fish puff up and bounce the sub away

function bumpPuffy(clip) {
    const g = game(clip);
    const v = clip.vars;
    g.addSFX("PUSNDbump", 1);
    const gap = subGap(g, clip._x, clip._y);
    v.dist = gap.dist;
    if(!(gap.dist < 100)) {
        return;
    }

    const angle = angleTo(clip._x, clip._y, gap.subX, gap.subY);
    g.speedX = Math.cos(angle) * 10;
    g.speedY = Math.sin(angle) * 10;
    collideSub(g, clip._x, clip._y, gap);
    v.motionX -= Math.cos(angle) * 20;
    v.motionY -= Math.sin(angle) * 20;
}

function collideSub(g, x, y, gap) {
    g.speedBoost += 1;
    markHit(g, x, y, gap.subX, gap.subY);
    g.hurtPlayer();
    letGo(g, g.mc());
}

function faceSub(clip, subX) {
    if(subX != clip._x) {
        clip._xscale = subX > clip._x ? 100 : -100;
    }
}

function puffyReact(clip, v, gap) {
    const puffy = kid(clip, "puffy");
    if(v.startled == false) {
        if(gap.dist > 250) {
            gotoAndStop(puffy, "still");
            return;
        }

        faceSub(clip, gap.subX);
        if(gap.dist > 150) {
            gotoAndStop(puffy, "near");
            return;
        }

        gotoAndStop(puffy, "startled");
        v.startled = true;
        return;
    }

    if(v.inflated != true) {
        return;
    }

    if(gap.dist > 250) {
        gotoAndStop(puffy, "deflate");
        return;
    }

    if(gap.dist < 100) {
        bumpPuffy(clip);
    }
}

function puffyLook(clip, v, g) {
    const gap = subGap(g, clip._x, clip._y);
    v.dist = gap.dist;
    const shown = onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY);
    if(v.inOrbit != false) {
        gotoAndStop(kid(clip, "puffy"), "orbit");
        if(gap.dist < 100) {
            bumpPuffy(clip);
        }

        return;
    }

    if(!shown) {
        gotoAndStop(clip, "hide");
        return;
    }

    puffyReact(clip, v, gap);
}

function springBack(clip, v) {
    v.motionX *= 0.9;
    v.motionY *= 0.9;
    clip._x += v.motionX;
    clip._y += v.motionY;
    if(clip._x != v.groundX) {
        v.motionX += Math.abs(clip._x - v.groundX) * 0.01 * (clip._x > v.groundX ? -1 : 1);
    }

    if(clip._y != v.groundY) {
        v.motionY += Math.abs(clip._y - v.groundY) * 0.01 * (clip._y > v.groundY ? -1 : 1);
    }
}

function puffyTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(g.thread == 5 && hasSub(g)) {
        puffyLook(clip, v, g);
    }

    springBack(clip, v);
}

function puffyHidden(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(v.inOrbit != false || g.thread != 5) {
        return;
    }

    if(onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY) && onScreen(clip, v.groundX, v.groundY, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "show");
    }
}

// grand puffy guards the treasure and sneezes the sub around

function orbitPuffies(clip, field) {
    const creatures = clip.parent;
    const art = kid(clip, "art");
    const pairs = [["puffy5", "puffy1"], ["puffy6", "puffy2"]];
    for(const [name, anchor] of pairs) {
        const puffy = kid(creatures, name);
        const spot = kid(art, anchor);
        if(puffy == null || spot == null) {
            continue;
        }

        const x = spot._x + 380 + clip._x;
        const y = spot._y + 240 + clip._y;
        if(field === "ground") {
            puffy.vars.groundX = x;
            puffy.vars.groundY = y;
            continue;
        }

        puffy._x = x;
        puffy._y = y;
    }
}

function setPuffies(clip, frame) {
    for(const name of ["puffy5", "puffy6"]) {
        gotoAndStop(kid(clip.parent, name), frame);
    }
}

function grandLook(clip, v, g) {
    const gap = subGap(g, clip._x + 380, clip._y + 240);
    g.cameraLocked = gap.dist < 360;
    if(g.cameraLocked) {
        g.mcXtarget = (clip._x + gap.dx / 2) * -1;
        g.mcYtarget = (clip._y + gap.dy / 2) * -1;
    }

    if(!(gap.dist >= 1000)) {
        return;
    }

    if(v.passed != true) {
        setPuffies(clip, "hide");
    }

    gotoAndStop(kid(g.mc(), "grandbubbles"), "hidebubbles");
    gotoAndStop(clip, "hide");
}

function grandTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(g.thread == 5) {
        grandLook(clip, v, g);
    }

    if(v.passed != true) {
        orbitPuffies(clip, "ground");
    }

    const body = kid(clip, "art.body");
    if(g.subAlive != true || body == null) {
        return;
    }

    const gap = subGap(g, clip._x + 380, clip._y + 240);
    if(!(gap.dist < body._width / 2)) {
        return;
    }

    const angle = angleTo(clip._x + 380, clip._y + 240, gap.subX, gap.subY);
    g.speedX = Math.cos(angle) * 4;
    g.speedY = Math.sin(angle) * 4;
    if(kid(clip.parent, "puffy6") != null) {
        g.addSFX("PUSNDbump", 1);
    }

    collideSub(g, clip._x + 380, clip._y + 240, gap);
}

function grandHidden(clip) {
    const g = game(clip);
    if(g.thread != 5 || !hasSub(g)) {
        return;
    }

    if(subGap(g, clip._x + 380, clip._y + 240).dist < 1000) {
        if(clip.vars.passed != true) {
            setPuffies(clip, "show");
        }

        gotoAndStop(clip, "show");
    }
}

// the 3d dots that fly out of grand puffy's mouth
function spawnDot(clip, v, wind, exportName) {
    v.dotN++;
    const dot = attachMovie(clip, exportName, "dot" + v.dotN, v.dotN * -1);
    const d = dot.vars;
    const mouse = getMouse(clip);
    d.zval = v.blowOutward == true ? 200 : -30;
    d.xval = random(500) - random(500);
    d.yval = random(500) - random(500);
    d.offsetx = 380;
    d.offsety = 240;
    d.offset2x = mouse.x - 380;
    d.offset2y = mouse.y - 240;
    d.f = 30;
    d.scaler = 30 / (30 + d.zval);
    dot._x = d.offsetx + d.scaler * (d.xval - d.offset2x);
    dot._y = d.offsety + d.scaler * (d.yval - d.offset2y);
    dot._xscale = 100 * d.scaler;
    dot._yscale = 100 * d.scaler;
    if(wind !== undefined) {
        d.wind = wind;
    }
}

export function blowDots(clip, outward, inward, wind, exportName = "dot") {
    const v = clip.vars;
    v.blowSpeed = v.blowOutward == true ? outward : inward;
    if(v.dotN < 100) {
        spawnDot(clip, v, wind, exportName);
        return;
    }

    v.dotN = 1;
}

function blowSub(clip, v, g) {
    const gap = subGap(g, clip._x + 380, clip._y + 240);
    v.dist = gap.dist;
    if(!(gap.dist < 1000 && gap.dist > 60)) {
        return;
    }

    const push = Math.min(1000 / gap.dist, 1.5);
    const angle = angleTo(clip._x + 380, clip._y + 240, gap.subX, gap.subY);
    const sign = v.blowOutward == true ? 1 : -1;
    g.speedX += Math.cos(angle) * push / 20 * sign;
    g.speedY += Math.sin(angle) * push / 20 * sign;
}

function bubblesTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(v.blow != true) {
        return;
    }

    blowDots(clip, 5, -5);
    if(hasSub(g)) {
        blowSub(clip, v, g);
    }
}

export function dotTick(clip, wind) {
    const v = clip.vars;
    v.zval -= clip.parent.vars.blowSpeed;
    if(v.zval < -30 || v.zval > 200 || clip.parent.vars.hideBubbles == true) {
        gotoAndStop(clip, "hide");
    }

    v.scaler = v.f / (v.f + v.zval);
    clip._x = v.offsetx + v.scaler * v.xval;
    clip._y = v.offsety + v.scaler * v.yval;
    if(wind) {
        v.addedMotionX += v.wind;
        clip._x += v.addedMotionX;
    }

    clip._xscale = 100 * v.scaler;
    clip._yscale = 100 * v.scaler;
}

// fluffy and mullet can be hooked with the worm, then they drag the sub around

const CARRIED = {
    fluffy: { name: "fluffy", hold: 50, shake: 48, pull: 0.1, landing: "show" },
    mullet: { name: "mullet", hold: 25, shake: 80, pull: 0.25, landing: "runAway" }
};

const SWIM_PULL = {
    up: (g, pull) => {
        g.speedY -= pull;
    },
    down: (g, pull) => {
        g.speedY += pull;
    },
    left: (g, pull) => {
        g.speedX -= pull;
        g.wallspin += pull;
    },
    right: (g, pull) => {
        g.speedX += pull;
        g.wallspin -= pull;
    }
};

function nextSwim(v, kind, part) {
    if(v.stateTimer > 0) {
        v.stateTimer--;
        return;
    }

    if(v.swimState == "shake") {
        v.swimState = ["up", "down", "left", "right"][random(4)];
        v.stateTimer = kind.hold;
    }

    if(v.swimState != "shake" && v.stateTimer <= 0) {
        v.swimState = "shake";
        v.stateTimer = kind.shake;
    }

    gotoAndStop(kid(part, kind.name), v.swimState);
}

function resetWorm(g, part) {
    const p = part.vars;
    p.definition = "worm";
    p.pauseMode = true;
    p.activated = false;
    const bait = kid(g.mc(), "creatures.bait");
    if(bait != null) {
        bait.vars.hasWorm = true;
    }

    p.motionY = 0;
    p.motionX = 0;
    part._x = -1000;
    part._y = -1000;
    gotoAndStop(part, "worm");
    gotoAndStop(kid(part, "art"), "hide");
}

function carriedTick(clip, kind) {
    const v = clip.vars;
    const g = game(clip);
    const part = kid(g.mc(), "shippart7");
    if(part == null) {
        return;
    }

    nextSwim(v, kind, part);
    SWIM_PULL[v.swimState]?.(g, kind.pull);
    if(part.vars.pickup != false) {
        return;
    }

    if(part.vars.collision == true) {
        v.dropTime = 0;
    }

    if(v.dropTime > 0) {
        v.dropTime--;
        gotoAndStop(kid(part, kind.name), "fall");
        v.stateTimer = 50;
        return;
    }

    clip._x = part._x;
    clip._y = part._y;
    gotoAndStop(clip, kind.landing);
    v.pickup = false;
    resetWorm(g, part);
}

function fishBump(clip, g, x, y, opts) {
    const gap = subGap(g, x, y, 2);
    if(!(Math.abs(gap.dx) < 200 && Math.abs(gap.dy) < 450)) {
        return;
    }

    if(gap.dist < opts.hitLimit) {
        bumpSub(g, x, y, gap.subX, gap.subY);
    }

    if(g.pickup != true) {
        return;
    }

    const sub = kid(g.mc(), "sub");
    const arm = kid(sub, "arm");
    const inner = kid(arm, "arm");
    const dx = Math.round(sub._x + arm._x + inner._x - sub._rotation * 1.5 - x);
    const dy = Math.round(sub._y + 30 + arm._y + inner._y + opts.clawDrop - y);
    if(Math.round(Math.sqrt(dx * dx + dy * dy)) < opts.clawLimit) {
        opts.hooked(clip, g);
    }
}

function hookFluffy(clip, g) {
    const part = kid(g.mc(), "shippart" + g.partN);
    if(part?.vars.definition != "worm") {
        letGo(g, g.mc());
        return;
    }

    const worm = kid(g.mc(), "shippart7");
    worm.vars.definition = "fluffy";
    worm._xscale = clip._xscale;
    clip.vars.pickup = true;
    clip._xscale = 100;
    gotoAndStop(kid(clip, "fluffy"), "still");
}

function hookMullet(clip, g) {
    const part = kid(g.mc(), "shippart" + g.partN);
    if(part?.vars.definition != "fluffy") {
        letGo(g, g.mc());
        return;
    }

    clip.vars.pickup = true;
    for(const name of ["bait", "fluffy"]) {
        const other = kid(g.mc(), "creatures." + name);
        if(other != null) {
            other.vars.isAlive = false;
        }
    }
}

function grabbed(clip, kind) {
    const part = kid(game(clip).mc(), "shippart7");
    gotoAndStop(part, kind.name);
    clip.vars.swimState = "shake";
    clip.vars.stateTimer = 48;
    gotoAndStop(clip, "hide");
}

// fluffy swims a loop of seven points
const FLUFFY_POINTS = [null, [1235, 1650], [1685, 1720], [1754, 1165], [1335, 1058], [790, 854], [755, 1798], [1240, 1198]];

const FLUFFY_ROUTES = {
    "1:2": [3],
    "1:6": [5],
    "1:7": [4],
    "2:1": [6, 7],
    "2:3": [4],
    "3:2": [1],
    "3:4": [5, 7],
    "4:3": [2],
    "4:5": [6],
    "4:7": [1],
    "5:4": [3],
    "5:6": [1],
    "6:5": [4],
    "6:1": [2, 7],
    "7:1": [2, 6],
    "7:4": [3, 5]
};

function nextPoint(v) {
    const route = FLUFFY_ROUTES[`${v.lastdestinationN}:${v.destinationN}`];
    if(route != null) {
        v.lastdestinationN = v.destinationN;
        v.destinationN = route.length > 1 && random(2) != 1 ? route[1] : route[0];
    }

    [v.DX, v.DY] = FLUFFY_POINTS[v.destinationN] ?? [v.DX, v.DY];
}

function steerFluffy(clip, v) {
    const turn = () => gotoAndStop(kid(clip, "fluffy"), "turn");
    if(clip._x > v.DX) {
        v.motionX -= 0.6;
        if(v.motionX < -2 && clip._xscale == 100) {
            turn();
        }
    }

    if(!(clip._x > v.DX)) {
        v.motionX += 0.6;
        if(v.motionX > 2 && clip._xscale == -100) {
            turn();
        }
    }

    v.motionY += clip._y > v.DY ? -0.6 : 0.6;
}

function headFor(clip, v) {
    if(v.destinationComplete == true) {
        v.destinationComplete = false;
        nextPoint(v);
        return;
    }

    const dx = Math.round(v.DX - clip._x);
    const dy = Math.round(v.DY - clip._y);
    v.dist = Math.round(Math.sqrt(dx * dx + dy * dy));
    if(v.dist < 100) {
        v.destinationComplete = true;
        return;
    }

    steerFluffy(clip, v);
}

function pathfinding(clip) {
    const v = clip.vars;
    headFor(clip, v);
    v.motionX *= 0.9;
    v.motionY *= 0.9;
    clip._x += v.motionX;
    clip._y += v.motionY;
    clip._rotation = v.motionY * 2;
}

function fluffySwim(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(v.pickup == true) {
        grabbed(clip, CARRIED.fluffy);
        return;
    }

    if(g.thread == 5 && !onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "hide");
    }

    const gap = subGap(g, clip._x, clip._y, 2);
    const worm = kid(g.mc(), "shippart7");
    g.cameraLocked = gap.dist < 500 && worm?.vars.pickup == true;
    if(g.cameraLocked) {
        g.mcXtarget = (clip._x - 380) * -1;
        g.mcYtarget = (clip._y - 240) * -1;
    }

    fishBump(clip, g, clip._x, clip._y, { hitLimit: 60, clawDrop: 20, clawLimit: 20, hooked: hookFluffy });
    pathfinding(clip);
}

function fluffyHidden(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(v.isAlive != true) {
        return;
    }

    if(v.pickup == true) {
        carriedTick(clip, CARRIED.fluffy);
        return;
    }

    if(onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "show");
    }

    pathfinding(clip);
}

function mulletSwim(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(!hasSub(g)) {
        return;
    }

    if(v.pickup == true) {
        grabbed(clip, CARRIED.mullet);
        return;
    }

    const body = kid(clip, "mullet.mullet");
    const x = clip._x + body._x;
    const y = clip._y + body._y;
    if(g.thread == 5 && !onScreen(clip, x, y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "hide");
    }

    fishBump(clip, g, x, y, { hitLimit: 100, clawDrop: 0, clawLimit: 100, hooked: hookMullet });
}

function mulletHidden(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(v.pickup == true) {
        carriedTick(clip, CARRIED.mullet);
        return;
    }

    if(g.thread == 5 && onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "show");
    }
}

function removeAll(g, names) {
    for(const name of names) {
        removeMovieClip(kid(g.mc(), name));
    }
}

function mulletRunAway(clip) {
    const v = clip.vars;
    const g = game(clip);
    clip._x -= 20;
    if(g.thread != 5 || onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY)) {
        return;
    }

    removeAll(g, ["creatures.bait", "creatures.fluffy", "shippart7"]);
    removeMovieClip(clip);
}

// foilage: doors, starfish, seaweed and the windy plants

function wobblePlant(clip, v) {
    const settle = (axis, wobble) => {
        const scale = clip[axis];
        if(scale > 101) {
            v[wobble] -= 2;
            return;
        }

        if(scale < 99) {
            v[wobble] += 2;
            return;
        }

        v[wobble] = 0;
        clip[axis] = 100;
    };
    settle("_xscale", "wobbleX");
    settle("_yscale", "wobbleY");
    if(clip._yscale == 100 && clip._xscale == 100) {
        v.wobble = false;
        return;
    }

    v.wobbleX *= 0.9;
    v.wobbleY *= 0.9;
    clip._xscale += v.wobbleX;
    clip._yscale += v.wobbleY;
}

function plantNear(clip, v, g) {
    const mc = clip.parent;
    const x = clip._x + mc._x;
    const y = clip._y + mc._y;
    if(!inView(x, y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "hide");
        return;
    }

    if(!(x < 700 && x > 90 && y < 420 && y > 90) || !hasSub(g)) {
        return;
    }

    const gap = subGap(g, clip._x, clip._y);
    Object.assign(v, { subx: gap.subX, suby: gap.subY, thisx: clip._x, thisy: clip._y, dist: gap.dist });
    if(v.stateN < v.newStateN) {
        v.stateN = v.newStateN;
    }

    const art = kid(clip, "art");
    art?.vars.specificBehavior?.();
    gotoAndStop(kid(art, "art"), v.stateN);
}

function plantTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(g.thread == v.thread) {
        plantNear(clip, v, g);
    }

    if(v.wobble == true) {
        wobblePlant(clip, v);
    }
}

const PLANT_PUSH = {
    up: (g, angle) => {
        g.speedY = Math.min(Math.sin(angle) * 7, -5);
    },
    down: (g, angle) => {
        g.speedY = Math.max(Math.sin(angle) * 7, 5);
    },
    left: (g, angle) => {
        g.speedX = Math.min(Math.cos(angle) * 7, -5);
    },
    right: (g, angle) => {
        g.speedX = Math.max(Math.cos(angle) * 7, 5);
    }
};

function bouncePlant(clip) {
    const v = clip.vars;
    const g = game(clip);
    const angle = angleTo(v.thisx, v.thisy, v.subx, v.suby);
    const push = PLANT_PUSH[v.direct];
    if(push != null) {
        push(g, angle);
    }

    if(push == null) {
        g.speedX = Math.cos(angle) * 7;
        g.speedY = Math.sin(angle) * 7;
    }

    if(v.wobble != false || v.hardEmpact != true) {
        return;
    }

    v.wobble = true;
    v.wobbleX = Math.abs(g.speedY);
    v.wobbleY = Math.abs(g.speedX);
    if(v.wobbleX > v.wobbleY) {
        v.wobbleY *= -1;
    }

    if(v.wobbleY > v.wobbleX) {
        v.wobbleX *= -1;
    }

    clip._xscale += v.wobbleX;
    clip._yscale += v.wobbleY;
}

function plantStart(clip) {
    const v = clip.vars;
    v.bounce = () => bouncePlant(clip);
    clip.onEnterFrame = () => plantTick(clip);
    stop(clip);
    const art = kid(clip, "art");
    gotoAndStop(art, v.plantType);
    v.offsetX = art._width;
    v.offsetY = art._height;
    gotoAndStop(kid(art, "art"), v.stateN);
    for(const name of ["art", "art2", "art3", "art4"]) {
        gotoAndStop(kid(art, "art." + name), "end");
    }
}

function plantHidden(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(g.thread == v.thread && onScreen(clip, clip._x, clip._y, v.offsetX, v.offsetY)) {
        gotoAndStop(clip, "show");
    }
}

// each door only pushes back from one side
const DOOR_SIDES = {
    6: { radius: 100, direct: "up", side: (sub, plant) => sub._y > plant._y - 50, hard: (g) => g.speedY > 1 },
    7: { radius: 180, direct: "right", side: (sub, plant) => sub._x < plant._x + 100, hard: (g) => g.speedX < -1 },
    8: { radius: 140, direct: "left", side: (sub, plant) => sub._x > plant._x - 50, hard: (g) => g.speedX > 1 },
    9: { radius: 200, direct: "down", side: (sub, plant) => sub._y < plant._y - 20, hard: (g) => g.speedY < -1 }
};

function doorFrame(frame) {
    const door = DOOR_SIDES[frame];

    return (clip) => {
        clip.vars.myRadius = door.radius;
        clip.vars.direct = door.direct;
        clip.vars.specificBehavior = () => {
            const plant = clip.parent;
            const g = game(clip);
            const sub = kid(g.mc(), "sub");
            if(!(plant.vars.dist < door.radius) || !door.side(sub, plant) || plant.vars.blocked != true) {
                return;
            }

            plant.vars.hardEmpact = door.hard(g);
            plant.vars.direct = door.direct;
            plant.vars.bounce();
            if(door.direct == "down") {
                sub._y += 10;
            }
        };
    };
}

function windyNext(clip, wanted, frame) {
    const plant = clip.parent?.parent?.parent;
    if(wanted != null && clip.vars.nextPlant != wanted) {
        return;
    }

    const next = kid(game(clip).mc(), "plantWindy" + (plant?.vars.idN + 1));
    gotoAndStop(kid(next, "art.art"), frame);
}

// ship parts in soda seas

function doorBlock(clip, v, g) {
    const mc = g.mc();
    const blocked = (name) => kid(mc, name)?.vars.blocked == true;
    const near = (x, y) => {
        const dx = Math.round(x - clip._x);
        const dy = Math.round(y - clip._y);
        v.dist = Math.round(Math.sqrt(dx * dx + dy * dy));

        return v.dist;
    };
    if(v.motionX > 0 && blocked("door1") && clip._x > 1815 && near(1825, 1765) < 140) {
        v.motionX = Math.abs(v.motionX) * -1;
        v.pickup = false;
    }

    if(v.motionX < 0 && blocked("door4") && clip._x < 610 && near(600, 1200) < 140) {
        v.motionX = Math.abs(v.motionX) * 2;
        v.pickup = false;
    }

    if(v.motionY > 0 && blocked("door2") && clip._y > 1970 && near(990, 1970) < 300) {
        v.motionY = Math.abs(v.motionX) * -2;
        v.motionX += random(6) - 3;
        v.pickup = false;
    }
}

function bottlePart(clip) {
    stop(clip);
    partStart(clip, "pickup_creamsoda", 50, 0.02, false);
    clip.onEnterFrame = () => {
        const g = game(clip);
        if(g.thread == 5) {
            doorBlock(clip, clip.vars, g);
        }
    };
}

function amethystPart(clip) {
    stop(clip);
    partStart(clip, "pickup_amethyst", 600, 0.01, true);
    clip.vars.hitNet = () => {
        hitNet(clip, true);
        removeMovieClip(clip);
    };
}

function wormHitNet(clip, appraise, after) {
    const v = clip.vars;
    const g = game(clip);
    g.coins += appraise;
    g.addSFX("sndCowbell", 1, 80);
    v.pauseMode = true;
    v.activated = false;
    v.motionY = 0;
    v.motionX = 0;
    after(clip, v, g);
}

function wormBack(g) {
    const bait = kid(g.mc(), "creatures.bait");
    if(bait != null) {
        bait.vars.hasWorm = true;
    }
}

function wormPart(clip) {
    stop(clip);
    partStart(clip, "pickup_bait", 1, 0.001, false);
    clip.vars.hitNet = () => wormHitNet(clip, clip.vars.appraise, (target, v, g) => {
        wormBack(g);
        target._x = -1000;
        target._y = -1000;
        gotoAndStop(kid(target, "art"), "hide");
        g.detectAchievement(79);
    });
    clip.onEnterFrame = () => {
        const v = clip.vars;
        if(v.pauseMode == false) {
            v.activated = true;
            return;
        }

        if(v.activated == true) {
            v.activated = false;
            gotoAndStop(kid(clip, "art"), "reset");
            wormBack(game(clip));
        }
    };
}

function fluffyPart(clip) {
    stop(clip);
    clip.vars.appraise = 200;
    clip.vars.hitNet = () => wormHitNet(clip, clip.vars.appraise, (target, v, g) => {
        wormBack(g);
        target._x = 1235;
        target._y = 1620;
        gotoAndStop(kid(target, "art"), "hide");
        g.detectAchievement(78);
    });
}

function mulletPart(clip) {
    stop(clip);
    clip.vars.appraise = 1000;
    clip.vars.hitNet = () => {
        const g = game(clip);
        g.detectAchievement(92);
        g.l2s6 = true;
        wormHitNet(clip, clip.vars.appraise, (target) => {
            target._x = -1000;
            target._y = -1000;
        });
        resetWorm(g, clip);
        removeAll(g, ["creatures.bait", "creatures.fluffy", "creatures.mullet"]);
        removeMovieClip(clip);
    };
}

const PLANT_NAMES = [
    "door1", "door2", "door3", "door4",
    "starfish1", "starfish2", "starfish3", "starfish4", "starfish5", "starfish6",
    "shellfish1", "shellfish2", "shellfish3", "shellfish4", "shellfish5", "shellfish6",
    "seaweed1", "seaweed2", "seaweed3", "seaweed4",
    "anemones1", "anemones2", "anemones3", "anemones4",
    "coral1", "coral2"
];

// a bottle reached the net, the whole sea changes colour
function bottleFound(clip) {
    stop(clip);
    const part = clip.parent;
    if(part.vars.collected != true) {
        return;
    }

    const g = game(clip);
    gotoAndStop(kid(g.bg(), "seaGradient.sea"), g.partsFound + 1);
    for(const name of PLANT_NAMES) {
        const plant = kid(g.mc(), name);
        if(plant != null) {
            plant.vars.newStateN = g.partsFound + 1;
            plant.vars.stateN = g.partsFound;
        }
    }

    removeMovieClip(part);
}

function trapFrame(clip) {
    stop(clip);
    const part = clip.parent;
    if(part.vars.trapSet != false) {
        return;
    }

    part.vars.trapSet = true;
    const grand = kid(game(clip).mc(), "creatures.grandpuffy");
    if(grand != null) {
        grand.vars.passed = true;
    }
}

// soda seas background
const SEA_ZONES = [
    [(mc) => mc._y < -2885 && mc._y > -4650 && mc._x < -850, "underground"],
    [(mc) => mc._y < -2150 && mc._y > -3530 && mc._x > -1144, "undergroundlight"],
    [(mc) => mc._y < -1912 && mc._y > -2592 && mc._x < -1280, "undergrounddark"]
];

function sodaCaveTick(clip) {
    const g = game(clip);
    const sea = kid(g.bg(), "seaGradient.sea");
    const zone = SEA_ZONES.find(([test]) => test(clip.parent));
    if(zone != null) {
        gotoAndStop(sea, zone[1]);
        clip.vars.inZone = true;
        return;
    }

    if(clip.vars.inZone == true) {
        gotoAndStop(sea, g.partsFound + 1);
        clip.vars.inZone = false;
    }
}

export function startSodaCaveController(clip) {
    clip.onEnterFrame = () => sodaCaveTick(clip);
}

function withTick(tick, setup) {
    return (clip) => {
        stop(clip);
        setup?.(clip);
        clip.onEnterFrame = () => tick(clip);
    };
}

export const SODA_SEAS_FRAMES = {
    "bait:1": (clip) => {
        Object.assign(clip.vars, { isAlive: true, hasWorm: true, wormHasGrip: true, wormMotionY: 0 });
    },
    "bait:2": withTick(baitTick),
    "bait:3": withTick(baitHidden),
    "crabby:1": (clip) => {
        stop(clip);
        Object.assign(clip.vars, {
            groundX: clip._x,
            groundY: clip._y,
            motionX: 0,
            motionY: 0,
            carry: false,
            treasureX: kid(clip.parent, "treasurepile")?._x,
            decisionMade: false,
            crabspeed: 4
        });
    },
    "crabby:4": withTick(crabbyTick),
    "crabby:5": withTick(crabbyHidden, (clip) => {
        game(clip).cameraLocked = false;
    }),
    "CC50:11": crabbyTakes,
    "CC66:99": crabbyDone,
    "CC139:32": crabbyDone,
    "treasurePile:1": (clip) => {
        clip.vars.mass = 101;
    },
    "treasurePile:2": withTick(pileTick, (clip) => gotoAndStop(kid(clip, "art"), clip.vars.mass)),
    "treasurePile:3": withTick(pileHidden),
    "puffy:1": (clip) => {
        stop(clip);
        Object.assign(clip.vars, { groundX: clip._x, groundY: clip._y, offsetX: 100, offsetY: 100 });
    },
    "puffy:2": withTick(puffyTick, (clip) => {
        const v = clip.vars;
        v.bounce = () => bumpPuffy(clip);
        Object.assign(v, { startled: false, inflated: false, motionX: 0, motionY: 0 });
        clip._x = v.groundX;
        clip._y = v.groundY;
        if(v.inOrbit == true) {
            gotoAndStop(kid(clip, "puffy"), "orbit");
        }
    }),
    "puffy:3": withTick(puffyHidden),
    "grandpuffy:1": (clip) => {
        stop(clip);
        clip.vars.groundX = clip._x;
        clip.vars.groundY = clip._y;
    },
    "grandpuffy:2": withTick(grandTick, (clip) => {
        clip.vars.radius = 0;
        if(clip.vars.passed != true) {
            orbitPuffies(clip, "position");
        }
    }),
    "grandpuffy:3": withTick(bubblesTick, (clip) => {
        clip.vars.hideBubbles = false;
        clip.vars.dotN = 1;
    }),
    "grandpuffy:4": (clip) => {
        stop(clip);
        clip.vars.hideBubbles = true;
    },
    "grandpuffy:5": withTick(grandHidden),
    "G5:1": withTick((clip) => dotTick(clip, false)),
    "fluffy2:1": (clip) => {
        Object.assign(clip.vars, {
            isAlive: true,
            offsetX: 0,
            offsetY: 0,
            destinationN: 1,
            lastdestinationN: 6,
            destinationComplete: true,
            motionX: 0,
            motionY: 0,
            pickup: false
        });
    },
    "fluffy2:2": withTick(fluffySwim),
    "fluffy2:3": withTick(fluffyHidden, (clip) => {
        game(clip).cameraLocked = false;
        clip.vars.dropTime = 100;
    }),
    "FB16:18": (clip) => {
        clip.parent.parent._xscale *= -1;
        gotoAndStop(clip.parent, "still");
    },
    "mullet2:1": (clip) => {
        Object.assign(clip.vars, { offsetX: 100, offsetY: 100, pickup: false });
    },
    "mullet2:2": withTick(mulletSwim),
    "mullet2:3": withTick(mulletHidden, (clip) => {
        clip.vars.dropTime = 100;
    }),
    "mullet2:4": withTick(mulletRunAway),
    "foilage:1": (clip) => {
        Object.assign(clip.vars, { wobble: false, blocked: true });
        stop(clip);
    },
    "foilage:2": plantStart,
    "foilage:3": withTick(plantHidden),
    "FO500:6": doorFrame(6),
    "FO500:7": doorFrame(7),
    "FO500:8": doorFrame(8),
    "FO500:9": doorFrame(9),
    "FO498:1": (clip) => {
        clip.vars.nextPlant = random(3) + 1;
    },
    "FO498:3": (clip) => windyNext(clip, 1, "movein"),
    "FO498:5": (clip) => windyNext(clip, 2, "movein"),
    "FO498:7": (clip) => windyNext(clip, 3, "movein"),
    "FO466:3": (clip) => windyNext(clip, null, "moveout"),
    "shippartL2:1": bottlePart,
    "shippartL2:2": amethystPart,
    "shippartL2:3": wormPart,
    "shippartL2:4": fluffyPart,
    "shippartL2:5": mulletPart,
    "PB18:3": bottleFound,
    "PB32:2": trapFrame
};

