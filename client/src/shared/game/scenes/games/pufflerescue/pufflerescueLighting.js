import { resetTint, state, tileCol } from "./pufflerescueClips.js";
import { distanceToPlayer, onPlayer, tilesOf } from "./pufflerescueTileHelper.js";

export function startTint(context, clip) {
    if(clip.vars.setup === true) {
        return;
    }

    resetTint(clip, -255);
    clip.vars.tintLightSinceChange = -255;
    context.engine.updateColor(clip);
    clip.vars.setup = true;
}

export function startPartTint(clip) {
    resetTint(clip, 0);
}

export function lightingEffect(context, clip, skipGap) {
    const game = state(context);
    const vars = clip.vars;
    const distance = distanceToPlayer(context, clip);
    if(distance === 0) {
        vars.tintLightG = 0;
        if(vars.tintLight !== vars.tintLightG) {
            context.engine.updateColor(clip);
            vars.tintLightSinceChange = vars.tintLight;
        }

        return;
    }

    if(distance < 300) {
        fadeTowards(context, clip, distance * game.flashLightN, skipGap);
        return;
    }

    vars.tintLightG = -255;
    if(vars.tintLight === -255) {
        return;
    }

    if(distance > 400) {
        vars.tintLight = -255;
    }

    context.engine.updateColor(clip);
    vars.tintLightSinceChange = vars.tintLight;
}

function fadeTowards(context, clip, goal, skipGap) {
    const vars = clip.vars;
    vars.tintLightG = goal < -100 ? -255 : goal;
    if(vars.tintLight === vars.tintLightG) {
        return;
    }

    const skip = Math.abs(vars.tintLightSinceChange - vars.tintLightG) < skipGap;
    context.engine.updateColor(clip, skip);
    if(!skip) {
        vars.tintLightSinceChange = vars.tintLight;
    }
}

export function simpleLight(context, clip) {
    const game = state(context);
    const distance = distanceToPlayer(context, clip);
    if(distance < 300) {
        clip.vars.tintLightG = distance * game.flashLightN;
        context.engine.updateColor(clip);

        return;
    }

    clip.vars.tintLightG = -255;
    if(clip.vars.tintLight !== -255) {
        context.engine.updateColor(clip);
    }
}

export function lightFromTile(context, clip, target = clip) {
    const game = state(context);
    const tile = tilesOf(context).child(`t_${tileCol(game, clip.x)}_${tileCol(game, clip.y)}`);
    target.vars.tintLightG = tile?.vars.tintLight ?? -256;
}

export function tileLit(context, clip) {
    lightFromTile(context, clip);
    context.engine.updateColor(clip);
}

export function templeLit(context, clip) {
    clip.onEnterFrame = () => lightingEffect(context, clip, 2);
}

export function lightOnPlayer(context, clip) {
    if(onPlayer(context, clip)) {
        state(context).flashLightN = -0.3;
    }
}
