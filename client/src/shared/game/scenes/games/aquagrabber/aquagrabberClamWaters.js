import { getLocaleText, gotoAndStop, random, stop } from "./aquagrabberMovie.js";
import { bumpSub, clawGap, dropSmallItem, emitterFrame, game, kid, letGo, subGap } from "./aquagrabberWorld.js";

// clam big: the same swf is loaded twice, the front half drives both

function pullSub(sub, amount) {
    if(sub._y > 2640) {
        sub._y -= amount;
    }

    if(sub._y < 2630) {
        sub._y += amount;
    }

    if(sub._x > 285) {
        sub._x -= amount;
    }

    if(sub._x < 275) {
        sub._x += amount;
    }
}

function pullTick(v, g, sub) {
    g.thread = 0;
    g.playerInvincible = true;
    if(v.blowOver == false && v.blowCurrent >= 30) {
        v.blowOver = true;
        return;
    }

    if(v.blowOver == false) {
        v.blowCurrent++;
        g.speedX = 0;
        g.speedY = 0;
        pullSub(sub, v.blowCurrent);
        return;
    }

    if(v.blowCurrent <= 0) {
        v.pull = false;
        return;
    }

    v.blowCurrent--;
    g.speedX = 0;
    g.speedY = 0;
    pullSub(sub, v.blowCurrent);
}

function blowOut(v, g, sub) {
    if(v.blowCurrent >= 37) {
        v.blowOver = true;
    }

    if(v.blowCurrent < 37) {
        v.blowCurrent++;
        g.mcMotionX -= v.blowCurrent / 20;
        g.wallspin += v.blowCurrent * 1.5;
        g.speedX = 0;
        sub._x += v.blowCurrent;
        nudgeY(sub, v.blowCurrent, 2750, 2650);
    }

    if(sub._x > 1500) {
        v.blowOver = true;
    }
}

function nudgeY(sub, amount, high, low) {
    if(sub._y > high) {
        sub._y -= amount;
    }

    if(sub._y < low) {
        sub._y += amount;
    }
}

function blowStep(v, g, sub) {
    if(v.blowOver == false) {
        blowOut(v, g, sub);
        return;
    }

    if(v.blowCurrent > 0) {
        v.blowCurrent--;
        g.wallspin += v.blowCurrent * 0.5;
        g.speedX = 0;
        sub._x += v.blowCurrent;
        nudgeY(sub, v.blowCurrent, 2700, 2600);
        return;
    }

    v.blow = false;
    g.playerInvincible = false;
}

function blowTick(v, g, sub) {
    blowStep(v, g, sub);
    g.thread = 0;
}

function startle(clip, back) {
    gotoAndStop(kid(clip, "clam"), "startled");
    gotoAndStop(kid(back, "tongue"), "startled");
    gotoAndStop(kid(back, "throat"), "absorb");
}

function setBackParts(clip, back, frame) {
    gotoAndStop(kid(clip, "clam"), frame);
    gotoAndStop(kid(back, "throat"), frame);
    gotoAndStop(kid(back, "tongue"), frame);
}

function lockTongue(clip, g, back, part) {
    const p = part.vars;
    if(clip.vars.tongueLocked != true) {
        clip.vars.tongueLocked = true;
        back.vars.tongueLocked = true;
        gotoAndStop(kid(back, "tongue"), "wobble");
        Object.assign(p, { collected: true, pauseMode: true, popped: false, motionY: 0, motionX: 0 });
        gotoAndStop(kid(part, "art"), "wobble");
        g.addSFX("sndCowbell", 1, 80);
        clip.vars.finished = true;
    }

    if(part._x > 401) {
        part._x--;
        return;
    }

    if(part._x < 400) {
        part._x++;
    }
}

function pearlOnTongue(clip, g, back, part) {
    const p = part.vars;
    const over = p.pickup == false && part._y < 2700 && part._y > 2600;
    const inside = over && part._x < 520 && part._x > 180;
    if(inside && p.motionY <= 0) {
        lockTongue(clip, g, back, part);
        return;
    }

    if(inside) {
        return;
    }

    if(clip.vars.tongueLocked != false) {
        clip.vars.tongueLocked = false;
    }
}

function weighTongue(clip, back, part) {
    const p = part.vars;
    const resting = p.pickup == false && part._y > 2600;
    if(resting && part._x < 630) {
        if(p.motionY <= 0 && back.vars.weighted == false) {
            back.vars.weighted = true;
        }

        return;
    }

    if(back.vars.weighted != true) {
        return;
    }

    back.vars.weighted = false;
    if(!resting) {
        startle(clip, back);
    }
}

function clamNearby(clip, g, mc, back) {
    const pearl = kid(mc, "shippart1");
    if(pearl.vars.collected == true) {
        gotoAndStop(kid(pearl, "art"), "still");
    }

    pearlOnTongue(clip, g, back, pearl);
    if(clip.vars.tongueLocked == false) {
        weighTongue(clip, back, kid(mc, "shippart2"));
        const gap = subGap(g, clip._x, clip._y);
        if(gap.dist < 300 && (gap.dist < 100 || g.totalHits > 0)) {
            startle(clip, back);
        }
    }

    const sub = kid(mc, "sub");
    if(sub._y < 2200 || sub._x > 1100) {
        clip.vars.nearby = false;
        back.vars.nearby = false;
    }
}

function clamFar(clip, g, mc, back) {
    if(g.thread != 5) {
        return;
    }

    const sub = kid(mc, "sub");
    if(sub._y > 2200 && sub._x < 1100) {
        clip.vars.nearby = true;
        back.vars.nearby = true;
        setBackParts(clip, back, "still");
        return;
    }

    setBackParts(clip, back, "hide");
    const pearl = kid(mc, "shippart1");
    if(pearl.vars.collected == true) {
        gotoAndStop(kid(pearl, "art"), "hide");
    }
}

function clamBigTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    const mc = clip.parent;
    const back = kid(mc, "creatures.clam_big_back");
    const sub = kid(mc, "sub");
    if(sub == null) {
        return;
    }

    if(g.evacuate == true) {
        v.limitCurrent = true;
    }

    if(g.evacuate != true && v.limitCurrent == true) {
        Object.assign(v, { limitCurrent: false, pull: false, blow: false, blowOver: true });
        stop(kid(back, "throat.art"));
        stop(kid(back, "tongue.art"));
        stop(kid(clip, "clam.art"));
    }

    if(v.pull == true) {
        pullTick(v, g, sub);
    }

    if(v.pull != true && v.blow == true) {
        blowTick(v, g, sub);
    }

    if(v.nearby == true) {
        clamNearby(clip, g, mc, back);
        return;
    }

    if(v.nearby == false) {
        clamFar(clip, g, mc, back);
    }
}

// the clam spits the sub out after eating it
function clamAteSub(clip) {
    const g = game(clip);
    const mc = clip.parent.parent.parent;
    const pearl = kid(mc, "shippart2");
    g.pickup = false;
    Object.assign(pearl.vars, { pickup: false, motionX: 0, motionY: 0, pauseMode: true });
    pearl._x = 400;
    pearl._y = 2645;
    gotoAndStop(kid(pearl, "art"), "hide");
    g.flood += 50;
    g.updatefloodgraphics();
    const sub = kid(mc, "sub");
    if(sub != null) {
        sub.visible = false;
    }
}

// small clams

function clamGraphics(clip) {
    gotoAndStop(kid(clip, "clam"), clip.vars.clamState);
    gotoAndStop(kid(clip, "zzz"), clip.vars.clamState);
}

function setClamState(clip, state) {
    clip.vars.clamState = state;
    clip.vars.energy = 200;
    clamGraphics(clip);
}

function tireClam(clip) {
    if(clip.vars.energy > 0) {
        clip.vars.energy--;
        return;
    }

    setClamState(clip, "sleep");
}

function watchSub(clip, g, gap) {
    const v = clip.vars;
    const sub = kid(g.mc(), "sub");
    if(!(gap.dist < 250 && sub._y < clip._y)) {
        tireClam(clip);
        return;
    }

    if(v.clamState != "still") {
        return;
    }

    if(sub._x != clip._x) {
        kid(clip, "clam")._xscale = sub._x > clip._x ? -100 : 100;
    }

    tireClam(clip);
}

function grabPearl(clip, g) {
    const v = clip.vars;
    v.pearl = false;
    gotoAndStop(kid(clip, "clam.pearl"), "gone");
    dropSmallItem(g, v.blackPearl == true ? "pearl_black" : "pearl_white");
}

function reachIntoClam(clip, g) {
    const v = clip.vars;
    const armDown = kid(g.mc(), "sub.arm.arm")._y > g.armGround;
    if(!armDown) {
        return;
    }

    if(v.pearlSafe == true && clawGap(g, clip._x, clip._y, 2) < 50) {
        setClamState(clip, "startled");
        return;
    }

    if(v.pearlSafe != true && g.pickup == false && g.clawOpen == false && clawGap(g, clip._x, clip._y, 2) < 40) {
        grabPearl(clip, g);
    }
}

function sleepingClam(clip, g, gap) {
    if(gap.dist < 60) {
        setClamState(clip, "startled");
    }

    reachIntoClam(clip, g);
    if(g.totalHits > 0) {
        setClamState(clip, "startled");
    }
}

function clamSmallTick(clip) {
    const v = clip.vars;
    const g = game(clip);
    if(kid(g.mc(), "sub") == null) {
        return;
    }

    v.interact = v.subNear != false || g.thread == 5;
    const gap = subGap(g, clip._x, clip._y);
    if(gap.dist > 600) {
        gotoAndStop(clip, "hide");
    }

    if(v.pearl != true || v.interact != true) {
        return;
    }

    if(!(gap.dist < 600)) {
        v.subNear = false;
        if(v.clamState == "sleep") {
            setClamState(clip, "still");
        }

        return;
    }

    v.subNear = true;
    watchSub(clip, g, gap);
    if(v.clamState == "sleep") {
        sleepingClam(clip, g, gap);
    }
}

function showWhenNear(frame, limit) {
    return (clip) => {
        const g = game(clip);
        if(g.thread != 5 || kid(g.mc(), "sub") == null) {
            return;
        }

        if(subGap(g, clip._x, clip._y).dist < limit) {
            gotoAndStop(clip, frame);
        }
    };
}

// fish swim along paths and bump the sub

function fishTick(clip, opts) {
    const g = game(clip);
    if(g.thread != 5 || kid(g.mc(), "sub") == null) {
        return;
    }

    const body = kid(clip, opts.path);
    const inner = kid(body, opts.inner);
    const x = clip._x + body._x + inner._x;
    const y = clip._y + body._y + inner._y;
    const gap = subGap(g, x, y, 2);
    if(gap.dist > 1000) {
        gotoAndStop(clip, "hide");
        return;
    }

    if(!opts.inRange(gap)) {
        return;
    }

    if(opts.hitDist(gap) < opts.hitLimit) {
        bumpSub(g, x, y, gap.subX, gap.subY);
        opts.onHit?.(clip);
    }

    if(g.pickup == true && clawGap(g, x, y) < opts.clawLimit) {
        letGo(g, g.mc());
    }
}

const FLUFFY = {
    path: "fluffy",
    inner: "fluffy",
    inRange: (gap) => Math.abs(gap.dx) < 200 && Math.abs(gap.dy) < 450,
    hitDist: (gap) => gap.dist,
    hitLimit: 60,
    clawLimit: 50
};

const MULLET = {
    path: "mullet",
    inner: "mullet",
    inRange: (gap) => Math.abs(gap.dy) < 450 && Math.abs(gap.dx) < 450,
    hitDist: (gap) => gap.dist,
    hitLimit: 100,
    clawLimit: 80,
    onHit: (clip) => gotoAndStop(kid(clip, "mullet.mullet.head.eye"), "hit")
};

export function fishWaiting(path) {
    return (clip) => {
        clip.onEnterFrame = () => {
            const g = game(clip);
            if(g.thread != 5 || kid(g.mc(), "sub") == null) {
                return;
            }

            const body = kid(clip, path);
            if(subGap(g, clip._x + body._x, clip._y + body._y, 2).dist < 1000) {
                gotoAndStop(clip, "show");
            }
        };
    };
}

export function fishSwimming(opts) {
    return (clip) => {
        clip.onEnterFrame = () => fishTick(clip, opts);
    };
}

// ship parts

function partStart(clip, textId, appraise, gravity, main) {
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

export function hitNet(clip, main) {
    const v = clip.vars;
    const g = game(clip);
    g.coins += v.appraise;
    v.collected = true;
    v.pauseMode = true;
    g.partsFound++;
    v.popped = false;
    v.motionY = 0;
    v.motionX = 0;
    gotoAndStop(kid(clip, "art"), "hide");
    g.addSFX("sndCowbell", 1, 80);
    g.treasure++;
    if(main) {
        g.mainTreasureFound = true;
    }
}

function pearlCamera(clip) {
    const g = game(clip);
    const part = clip.parent;
    const clam = kid(g.mc(), "clam_big_front");
    if(kid(g.mc(), "sub") == null) {
        return;
    }

    if(!(g.pickup == false && clam?.vars.blowCurrent == 0)) {
        g.cameraLocked = false;
        return;
    }

    if(!(subGap(g, part._x, part._y).dist < 360)) {
        g.cameraLocked = false;
        return;
    }

    g.cameraLocked = true;
    g.mcXtarget = (part._x - 380) * -1;
    g.mcYtarget = (part._y - 240) * -1;
}

function pearlFound(clip) {
    stop(clip);
    if(kid(clip.parent.parent, "shippart1")?.vars.collected != true) {
        return;
    }

    const creatures = kid(game(clip).mc(), "creatures");
    for(const name of ["mullet", "fluffy2", "fluffy3"]) {
        gotoAndStop(kid(creatures, name), "show");
    }
}

// the level's own background swap when the sub goes under the cave
function caveTick(clip) {
    const g = game(clip);
    const mc = clip.parent;
    const bg = g.bg();
    if(mc._y < -1908) {
        gotoAndStop(kid(bg, "seaGradient.sea"), "underground");
        gotoAndStop(bg, 1);
        g.depthLocked = true;
        clip.vars.inZone = true;
        return;
    }

    if(clip.vars.inZone != true) {
        return;
    }

    gotoAndStop(kid(bg, "seaGradient.sea"), "water");
    gotoAndStop(bg, 100);
    g.depthLocked = false;
    clip.vars.inZone = false;
}

export function startCaveController(clip) {
    clip.onEnterFrame = () => caveTick(clip);
}

function krakenNear(clip) {
    const g = game(clip);
    const sub = kid(g.mc(), "sub");
    if(g.thread != 5 || sub == null) {
        return;
    }

    const dx = Math.round(sub._x - 1020);
    const dy = Math.round(sub._y - 1530);
    if(Math.round(Math.sqrt(dx * dx + dy * dy)) < 200) {
        gotoAndStop(clip, "show");
        g.detectAchievement(72);
    }
}

function krakenSign(clip) {
    const g = game(clip);
    const sub = kid(g.mc(), "sub");
    if(g.thread != 5 || sub == null) {
        return;
    }

    const dx = Math.round(sub._x - (clip.parent._x + clip._x));
    const dy = Math.round(sub._y - (clip.parent._y + clip._y));
    if(Math.round(Math.sqrt(dx * dx + dy * dy)) < 200) {
        gotoAndStop(kid(g.mc(), "kraken"), "show");
    }
}

function setupSmallClam(clip) {
    stop(clip);
    Object.assign(clip.vars, { clamState: "still", pearl: true, pearlSafe: true, energy: 200 });
}

function wakeSmallClam(clip) {
    const v = clip.vars;
    v.updategraphics = () => clamGraphics(clip);
    clip.onEnterFrame = () => clamSmallTick(clip);
    stop(clip);
    if(v.pearl == true && v.blackPearl == true) {
        gotoAndStop(kid(clip, "clam.pearl"), "black");
    }

    if(v.pearl != true) {
        gotoAndStop(kid(clip, "clam.pearl"), "gone");
    }

    if(random(2) == 1) {
        kid(clip, "clam")._xscale = -100;
    }

    clamGraphics(clip);
    v.subNear = false;
}

function smallClamPearl(clip) {
    stop(clip);
    const owner = clip.parent.vars;
    if(owner.pearl == true && owner.blackPearl == true) {
        gotoAndStop(kid(clip, "pearl"), "black");
    }

    owner.pearlSafe = true;
}

function stopped(clip) {
    stop(clip);
}

function emitters(prefix, ids) {
    return Object.fromEntries(ids.map((id) => [`${prefix}${id}:13`, emitterFrame]));
}

export const CLAM_WATERS_FRAMES = {
    ...emitters("CA", [3, 4, 5, 6, 7, 8, 9, 10]),
    "clamBig:1": (clip) => {
        stop(clip);
        clip.vars.nearby = false;
    },
    "clamBig:3": (clip) => {
        stop(clip);
        clip.vars.blowCurrent = 0;
        clip.onEnterFrame = () => clamBigTick(clip);
    },
    "CA402:35": clamAteSub,
    "CA402:4": (clip) => game(clip).stopAllSounds(),
    "clamSmall:1": setupSmallClam,
    "clamSmall:2": wakeSmallClam,
    "clamSmall:3": (clip) => {
        stop(clip);
        clip.onEnterFrame = showWhenNear("show", 600);
    },
    "CB53:1": smallClamPearl,
    "CB3:1": () => {},
    "CB3:3": () => {},
    "fluffy:1": stopped,
    "fluffy:2": (clip) => {
        stop(clip);
        fishSwimming(FLUFFY)(clip);
    },
    "fluffy:3": (clip) => {
        stop(clip);
        fishWaiting("fluffy")(clip);
    },
    "mullet:1": stopped,
    "mullet:2": (clip) => {
        stop(clip);
        fishSwimming(MULLET)(clip);
    },
    "mullet:3": (clip) => {
        stop(clip);
        fishWaiting("mullet")(clip);
    },
    "kraken:1": (clip) => {
        stop(clip);
        clip.onEnterFrame = () => krakenNear(clip);
    },
    "kraken:2": (clip) => {
        stop(clip);
        clip.onEnterFrame = null;
    },
    "shippartL1:1": (clip) => {
        stop(clip);
        partStart(clip, "pickup_pearlshapedrock", 1, 0.02, false);
    },
    "shippartL1:2": (clip) => {
        stop(clip);
        partStart(clip, "pickup_grandpearl", 300, 0.01, true);
    },
    "PA5:1": (clip) => {
        stop(clip);
        clip.onEnterFrame = () => pearlCamera(clip);
    },
    "PA17:2": pearlFound,
    "LA578:1": (clip) => {
        clip.onEnterFrame = () => krakenSign(clip);
    }
};

export { FLUFFY, MULLET, showWhenNear, partStart, stopped, emitters };
