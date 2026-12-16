import { random } from "../movie/moviePlayer.js";
import { FLUFFY, MULLET, fishSwimming, fishWaiting } from "./aquagrabberFish.js";
import { STAMPS, clawGap, dropSmallItem, emitterFrame, getDistance, getGame, partStart, subGap } from "./aquagrabberHelper.js";

function pullSub(sub, amount) {
    if(sub.y > 2640) {
        sub.y -= amount;
    }

    if(sub.y < 2630) {
        sub.y += amount;
    }

    if(sub.x > 285) {
        sub.x -= amount;
    }

    if(sub.x < 275) {
        sub.x += amount;
    }
}

function pullTick(vars, game, sub) {
    game.thread = 0;
    game.playerInvincible = true;
    if(vars.blowOver == false && vars.blowCurrent >= 30) {
        vars.blowOver = true;
        return;
    }

    if(vars.blowOver == false) {
        vars.blowCurrent++;
        game.speedX = 0;
        game.speedY = 0;
        pullSub(sub, vars.blowCurrent);
        return;
    }

    if(vars.blowCurrent <= 0) {
        vars.pull = false;
        return;
    }

    vars.blowCurrent--;
    game.speedX = 0;
    game.speedY = 0;
    pullSub(sub, vars.blowCurrent);
}

function blowOut(vars, game, sub) {
    if(vars.blowCurrent >= 37) {
        vars.blowOver = true;
    }

    if(vars.blowCurrent < 37) {
        vars.blowCurrent++;
        game.mcMotionX -= vars.blowCurrent / 20;
        game.wallspin += vars.blowCurrent * 1.5;
        game.speedX = 0;
        sub.x += vars.blowCurrent;
        nudgeY(sub, vars.blowCurrent, 2750, 2650);
    }

    if(sub.x > 1500) {
        vars.blowOver = true;
    }
}

function nudgeY(sub, amount, high, low) {
    if(sub.y > high) {
        sub.y -= amount;
    }

    if(sub.y < low) {
        sub.y += amount;
    }
}

function blowStep(vars, game, sub) {
    if(vars.blowOver == false) {
        blowOut(vars, game, sub);
        return;
    }

    if(vars.blowCurrent > 0) {
        vars.blowCurrent--;
        game.wallspin += vars.blowCurrent * 0.5;
        game.speedX = 0;
        sub.x += vars.blowCurrent;
        nudgeY(sub, vars.blowCurrent, 2700, 2600);
        return;
    }

    vars.blow = false;
    game.playerInvincible = false;
}

function blowTick(vars, game, sub) {
    blowStep(vars, game, sub);
    game.thread = 0;
}

function startle(clip, back) {
    clip.child("clam")?.gotoAndStop("startled");
    back?.child("tongue")?.gotoAndStop("startled");
    back?.child("throat")?.gotoAndStop("absorb");
}

function setBackParts(clip, back, frame) {
    clip.child("clam").gotoAndStop(frame);
    back.child("throat").gotoAndStop(frame);
    back.child("tongue").gotoAndStop(frame);
}

function lockTongue(clip, game, back, part) {
    const partVars = part.vars;
    if(clip.vars.tongueLocked != true) {
        clip.vars.tongueLocked = true;
        back.vars.tongueLocked = true;
        back?.child("tongue")?.gotoAndStop("wobble");
        Object.assign(partVars, { collected: true, pauseMode: true, popped: false, motionY: 0, motionX: 0 });
        part?.child("art")?.gotoAndStop("wobble");
        game.addSFX("sndCowbell", 1, 80);
        clip.vars.finished = true;
    }

    if(part.x > 401) {
        part.x--;
        return;
    }

    if(part.x < 400) {
        part.x++;
    }
}

function pearlOnTongue(clip, game, back, part) {
    const partVars = part.vars;
    const over = partVars.pickup == false && part.y < 2700 && part.y > 2600;
    const inside = over && part.x < 520 && part.x > 180;
    if(inside && partVars.motionY <= 0) {
        lockTongue(clip, game, back, part);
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
    const partVars = part.vars;
    const resting = partVars.pickup == false && part.y > 2600;
    if(resting && part.x < 630) {
        if(partVars.motionY <= 0 && back.vars.weighted == false) {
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

function clamNearby(clip, game, world, back) {
    const pearl = world.child("shippart1");
    if(pearl.vars.collected == true) {
        pearl?.child("art")?.gotoAndStop("still");
    }

    pearlOnTongue(clip, game, back, pearl);
    if(clip.vars.tongueLocked == false) {
        weighTongue(clip, back, world.child("shippart2"));
        const gap = subGap(game, clip.x, clip.y);
        if(gap.dist < 300 && (gap.dist < 100 || game.totalHits > 0)) {
            startle(clip, back);
        }
    }

    const sub = world.child("sub");
    if(sub.y < 2200 || sub.x > 1100) {
        clip.vars.nearby = false;
        back.vars.nearby = false;
    }
}

function clamFar(clip, game, world, back) {
    if(game.thread != 5) {
        return;
    }

    const sub = world.child("sub");
    if(sub.y > 2200 && sub.x < 1100) {
        clip.vars.nearby = true;
        back.vars.nearby = true;
        setBackParts(clip, back, "still");
        return;
    }

    setBackParts(clip, back, "hide");
    const pearl = world.child("shippart1");
    if(pearl.vars.collected == true) {
        pearl?.child("art")?.gotoAndStop("hide");
    }
}

function clamBigTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    const world = clip.parent;
    const back = world.child("creatures.clam_big_back");
    const sub = world.child("sub");
    if(sub == null) {
        return;
    }

    if(game.evacuate == true) {
        vars.limitCurrent = true;
    }

    if(game.evacuate != true && vars.limitCurrent == true) {
        Object.assign(vars, { limitCurrent: false, pull: false, blow: false, blowOver: true });
        back?.child("throat.art")?.stop();
        back?.child("tongue.art")?.stop();
        clip.child("clam.art")?.stop();
    }

    if(vars.pull == true) {
        pullTick(vars, game, sub);
    }

    if(vars.pull != true && vars.blow == true) {
        blowTick(vars, game, sub);
    }

    if(vars.nearby == true) {
        clamNearby(clip, game, world, back);
        return;
    }

    if(vars.nearby == false) {
        clamFar(clip, game, world, back);
    }
}

function clamAteSub(clip) {
    const game = getGame(clip);
    const world = clip.parent.parent.parent;
    const pearl = world.child("shippart2");
    game.pickup = false;
    Object.assign(pearl.vars, { pickup: false, motionX: 0, motionY: 0, pauseMode: true });
    pearl.x = 400;
    pearl.y = 2645;
    pearl?.child("art")?.gotoAndStop("hide");
    game.flood += 50;
    game.updatefloodgraphics();
    const sub = world.child("sub");
    if(sub != null) {
        sub.visible = false;
    }
}

function clamGraphics(clip) {
    clip.child("clam")?.gotoAndStop(clip.vars.clamState);
    clip.child("zzz")?.gotoAndStop(clip.vars.clamState);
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

function watchSub(clip, game, gap) {
    const vars = clip.vars;
    const sub = game.mc().child("sub");
    if(!(gap.dist < 250 && sub.y < clip.y)) {
        tireClam(clip);
        return;
    }

    if(vars.clamState != "still") {
        return;
    }

    if(sub.x != clip.x) {
        clip.child("clam").scaleX = sub.x > clip.x ? -1 : 1;
    }

    tireClam(clip);
}

function grabPearl(clip, game) {
    const vars = clip.vars;
    vars.pearl = false;
    clip.child("clam.pearl")?.gotoAndStop("gone");
    dropSmallItem(game, vars.blackPearl == true ? "pearl_black" : "pearl_white");
}

function reachIntoClam(clip, game) {
    const vars = clip.vars;
    const armDown = game.mc().child("sub.arm.arm")?.y > game.armGround;
    if(!armDown) {
        return;
    }

    if(vars.pearlSafe == true && clawGap(game, clip.x, clip.y, 2) < 50) {
        setClamState(clip, "startled");
        return;
    }

    if(vars.pearlSafe != true && game.pickup == false && game.clawOpen == false && clawGap(game, clip.x, clip.y, 2) < 40) {
        grabPearl(clip, game);
    }
}

function sleepingClam(clip, game, gap) {
    if(gap.dist < 60) {
        setClamState(clip, "startled");
    }

    reachIntoClam(clip, game);
    if(game.totalHits > 0) {
        setClamState(clip, "startled");
    }
}

function clamSmallTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.mc().child("sub") == null) {
        return;
    }

    vars.interact = vars.subNear != false || game.thread == 5;
    const gap = subGap(game, clip.x, clip.y);
    if(gap.dist > 600) {
        clip.gotoAndStop("hide");
    }

    if(vars.pearl != true || vars.interact != true) {
        return;
    }

    if(!(gap.dist < 600)) {
        vars.subNear = false;
        if(vars.clamState == "sleep") {
            setClamState(clip, "still");
        }

        return;
    }

    vars.subNear = true;
    watchSub(clip, game, gap);
    if(vars.clamState == "sleep") {
        sleepingClam(clip, game, gap);
    }
}

function setupSmallClam(clip) {
    clip.stop();
    Object.assign(clip.vars, { clamState: "still", pearl: true, pearlSafe: true, energy: 200 });
}

function wakeSmallClam(clip) {
    const vars = clip.vars;
    vars.updategraphics = () => clamGraphics(clip);
    clip.onEnterFrame = () => clamSmallTick(clip);
    clip.stop();
    if(vars.pearl == true && vars.blackPearl == true) {
        clip.child("clam.pearl").gotoAndStop("black");
    }

    if(vars.pearl != true) {
        clip.child("clam.pearl").gotoAndStop("gone");
    }

    if(random(2) == 1) {
        clip.child("clam").scaleX = -1;
    }

    clamGraphics(clip);
    vars.subNear = false;
}

function smallClamPearl(clip) {
    clip.stop();
    const owner = clip.parent.vars;
    if(owner.pearl == true && owner.blackPearl == true) {
        clip.child("pearl")?.gotoAndStop("black");
    }

    owner.pearlSafe = true;
}

function pearlCamera(clip) {
    const game = getGame(clip);
    const part = clip.parent;
    const clam = game.mc().child("clam_big_front");
    if(game.mc().child("sub") == null) {
        return;
    }

    if(!(game.pickup == false && clam?.vars.blowCurrent == 0)) {
        game.cameraLocked = false;
        return;
    }

    if(!(subGap(game, part.x, part.y).dist < 360)) {
        game.cameraLocked = false;
        return;
    }

    game.cameraLocked = true;
    game.mcXtarget = (part.x - 380) * -1;
    game.mcYtarget = (part.y - 240) * -1;
}

function pearlFound(clip) {
    clip.stop();
    if(clip.parent.parent?.child("shippart1")?.vars.collected != true) {
        return;
    }

    const creatures = getGame(clip).mc()?.child("creatures");
    for(const name of ["mullet", "fluffy2", "fluffy3"]) {
        creatures?.child(name)?.gotoAndStop("show");
    }
}

function caveTick(clip) {
    const game = getGame(clip);
    const world = clip.parent;
    const background = game.bg();
    if(world.y < -1908) {
        background?.child("seaGradient.sea")?.gotoAndStop("underground");
        background?.gotoAndStop(1);
        game.depthLocked = true;
        clip.vars.inZone = true;
        return;
    }

    if(clip.vars.inZone != true) {
        return;
    }

    background?.child("seaGradient.sea")?.gotoAndStop("water");
    background?.gotoAndStop(100);
    game.depthLocked = false;
    clip.vars.inZone = false;
}

export function startCaveController(clip) {
    clip.onEnterFrame = () => caveTick(clip);
}

function krakenNear(clip) {
    const game = getGame(clip);
    const sub = game.mc().child("sub");
    if(game.thread != 5 || sub == null) {
        return;
    }

    if(getDistance(sub.x, sub.y, 1020, 1530) < 200) {
        clip.gotoAndStop("show");
        game.detectAchievement(STAMPS.squidSpotter);
    }
}

function krakenSign(clip) {
    const game = getGame(clip);
    const sub = game.mc()?.child("sub");
    if(game.thread != 5 || sub == null) {
        return;
    }

    if(getDistance(sub.x, sub.y, clip.parent.x + clip.x, clip.parent.y + clip.y) < 200) {
        game.mc()?.child("kraken")?.gotoAndStop("show");
    }
}

function showWhenNear(frame, limit) {
    return (clip) => {
        const game = getGame(clip);
        if(game.thread != 5 || game.mc().child("sub") == null) {
            return;
        }

        if(subGap(game, clip.x, clip.y).dist < limit) {
            clip.gotoAndStop(frame);
        }
    };
}

function stopped(clip) {
    clip.stop();
}

export const CLAM_WATERS_FRAMES = {
    "bigClamBubbles:13": emitterFrame,
    "clamBig:1": (clip) => {
        clip.stop();
        clip.vars.nearby = false;
    },
    "clamBig:3": (clip) => {
        clip.stop();
        clip.vars.blowCurrent = 0;
        clip.onEnterFrame = () => clamBigTick(clip);
    },
    "bigClam:35": clamAteSub,
    "bigClam:4": (clip) => getGame(clip).stopAllSounds(),
    "clamSmall:1": setupSmallClam,
    "clamSmall:2": wakeSmallClam,
    "clamSmall:3": (clip) => {
        clip.stop();
        clip.onEnterFrame = showWhenNear("show", 600);
    },
    "smallClam:1": smallClamPearl,
    "smallClamSnore:1": () => {},
    "smallClamSnore:3": () => {},
    "fluffy:1": stopped,
    "fluffy:2": (clip) => {
        clip.stop();
        fishSwimming(FLUFFY)(clip);
    },
    "fluffy:3": (clip) => {
        clip.stop();
        fishWaiting("fluffy")(clip);
    },
    "mullet:1": stopped,
    "mullet:2": (clip) => {
        clip.stop();
        fishSwimming(MULLET)(clip);
    },
    "mullet:3": (clip) => {
        clip.stop();
        fishWaiting("mullet")(clip);
    },
    "kraken:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => krakenNear(clip);
    },
    "kraken:2": (clip) => {
        clip.stop();
        clip.onEnterFrame = null;
    },
    "shippartL1:1": (clip) => {
        clip.stop();
        partStart(clip, "pickup_pearlshapedrock", 1, 0.02, false);
    },
    "shippartL1:2": (clip) => {
        clip.stop();
        partStart(clip, "pickup_grandpearl", 300, 0.01, true);
    },
    "clamShipPart:1": (clip) => {
        clip.stop();
        clip.onEnterFrame = () => pearlCamera(clip);
    },
    "pearlShipPart:2": pearlFound,
    "levelOneMap:1": (clip) => {
        clip.onEnterFrame = () => krakenSign(clip);
    }
};
