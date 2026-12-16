import { getGame, subGap } from "./aquagrabberWorld.js";
import { STAMPS } from "./aquagrabberStamps.js";

export function pearlCamera(clip) {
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

export function pearlFound(clip) {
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

export function krakenNear(clip) {
    const game = getGame(clip);
    const sub = game.mc().child("sub");
    if(game.thread != 5 || sub == null) {
        return;
    }

    const distanceX = Math.round(sub.x - 1020);
    const distanceY = Math.round(sub.y - 1530);
    if(Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY)) < 200) {
        clip.gotoAndStop("show");
        game.detectAchievement(STAMPS.squidSpotter);
    }
}

export function krakenSign(clip) {
    const game = getGame(clip);
    const sub = game.mc()?.child("sub");
    if(game.thread != 5 || sub == null) {
        return;
    }

    const distanceX = Math.round(sub.x - (clip.parent.x + clip.x));
    const distanceY = Math.round(sub.y - (clip.parent.y + clip.y));
    if(Math.round(Math.sqrt(distanceX * distanceX + distanceY * distanceY)) < 200) {
        game.mc()?.child("kraken")?.gotoAndStop("show");
    }
}
