import { random } from "../movie/moviePlayer.js";
import { angleTo, hasSub, onScreen } from "./aquagrabberSodaSeas.js";
import { getGame, letGo, markHit, subGap } from "./aquagrabberWorld.js";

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
        clip.parent?.child(name)?.gotoAndStop(frame);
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

    game.mc()?.child("grandbubbles")?.gotoAndStop("hidebubbles");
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
    if(clip.parent?.child("puffy6") != null) {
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
