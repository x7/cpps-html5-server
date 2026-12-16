import { angleTo, hasSub, onScreen } from "./aquagrabberSodaSeas.js";
import { getGame, inView, subGap } from "./aquagrabberWorld.js";

const PLANT_PUSH = {
    up: (game, angle) => {
        game.speedY = Math.min(Math.sin(angle) * 7, -5);
    },
    down: (game, angle) => {
        game.speedY = Math.max(Math.sin(angle) * 7, 5);
    },
    left: (game, angle) => {
        game.speedX = Math.min(Math.cos(angle) * 7, -5);
    },
    right: (game, angle) => {
        game.speedX = Math.max(Math.cos(angle) * 7, 5);
    }
};

function wobblePlant(clip, vars) {
    const settle = (axis, wobble) => {
        const scale = clip[axis];
        if(scale > 1.01) {
            vars[wobble] -= 2;
            return;
        }

        if(scale < 0.99) {
            vars[wobble] += 2;
            return;
        }

        vars[wobble] = 0;
        clip[axis] = 1;
    };
    settle("scaleX", "wobbleX");
    settle("scaleY", "wobbleY");
    if(clip.scaleY == 1 && clip.scaleX == 1) {
        vars.wobble = false;
        return;
    }

    vars.wobbleX *= 0.9;
    vars.wobbleY *= 0.9;
    clip.scaleX += vars.wobbleX / 100;
    clip.scaleY += vars.wobbleY / 100;
}

function plantNear(clip, vars, game) {
    const world = clip.parent;
    const x = clip.x + world.x;
    const y = clip.y + world.y;
    if(!inView(x, y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("hide");
        return;
    }

    if(!(x < 700 && x > 90 && y < 420 && y > 90) || !hasSub(game)) {
        return;
    }

    const gap = subGap(game, clip.x, clip.y);
    Object.assign(vars, { subx: gap.subX, suby: gap.subY, thisx: clip.x, thisy: clip.y, dist: gap.dist });
    if(vars.stateN < vars.newStateN) {
        vars.stateN = vars.newStateN;
    }

    const art = clip.child("art");
    art?.vars.specificBehavior?.();
    art.child("art").gotoAndStop(vars.stateN);
}

function plantTick(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.thread == vars.thread) {
        plantNear(clip, vars, game);
    }

    if(vars.wobble == true) {
        wobblePlant(clip, vars);
    }
}

function bouncePlant(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    const angle = angleTo(vars.thisx, vars.thisy, vars.subx, vars.suby);
    const push = PLANT_PUSH[vars.direct];
    if(push != null) {
        push(game, angle);
    }

    if(push == null) {
        game.speedX = Math.cos(angle) * 7;
        game.speedY = Math.sin(angle) * 7;
    }

    if(vars.wobble != false || vars.hardEmpact != true) {
        return;
    }

    vars.wobble = true;
    vars.wobbleX = Math.abs(game.speedY);
    vars.wobbleY = Math.abs(game.speedX);
    if(vars.wobbleX > vars.wobbleY) {
        vars.wobbleY *= -1;
    }

    if(vars.wobbleY > vars.wobbleX) {
        vars.wobbleX *= -1;
    }

    clip.scaleX += vars.wobbleX / 100;
    clip.scaleY += vars.wobbleY / 100;
}

export function plantStart(clip) {
    const vars = clip.vars;
    vars.bounce = () => bouncePlant(clip);
    clip.onEnterFrame = () => plantTick(clip);
    clip.stop();
    const art = clip.child("art");
    art.gotoAndStop(vars.plantType);
    vars.offsetX = art.width;
    vars.offsetY = art.height;
    art.child("art").gotoAndStop(vars.stateN);
    for(const name of ["art", "art2", "art3", "art4"]) {
        art.child("art." + name)?.gotoAndStop("end");
    }
}

export function plantHidden(clip) {
    const vars = clip.vars;
    const game = getGame(clip);
    if(game.thread == vars.thread && onScreen(clip, clip.x, clip.y, vars.offsetX, vars.offsetY)) {
        clip.gotoAndStop("show");
    }
}
