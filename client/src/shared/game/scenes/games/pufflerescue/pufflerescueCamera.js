import { findAngle, findDistance, findMotionFromAngle, holder, playerClip } from "./pufflerescueGame.js";
import { moveBy, resetTint, state, tileCol, distanceToPlayer, onPlayer, tilesOf } from "./pufflerescueTileHelper.js";

export function followTarget(scene) {
    const game = scene.gameState;
    if(!Number.isFinite(game.playerTargetOffsetX)) {
        game.playerTargetOffsetX = 0;
    }

    if(!Number.isFinite(game.playerTargetOffsetY)) {
        game.playerTargetOffsetY = 0;
    }

    const player = playerClip(scene);
    player.x = game.playerTarget.x + game.playerTargetOffsetX;
    player.y = game.playerTarget.y + game.playerTargetOffsetY;
}

export function moveCamera(scene) {
    const game = scene.gameState;
    const gameplay = holder(scene);
    const player = playerClip(scene);
    const goalX = 380 - player?.x;
    const goalY = 240 - player?.y;
    findDistance(game, gameplay.x, gameplay.y, goalX, goalY);
    if(game.Distance > 10) {
        findAngle(game, gameplay.x, gameplay.y, goalX, goalY);
        findMotionFromAngle(game, game.Angle, game.Distance / 40);
        game.camMotionX += game.pushX;
        game.camMotionY += game.pushY;
    }

    game.camMotionX *= 0.7;
    game.camMotionY *= 0.7;
    moveBy(gameplay, game.camMotionX, game.camMotionY);
    if(game.theme === "volcanoe") {
        return;
    }

    gameplay.x = clampAxis(gameplay.x, 0, game.levelMap[0].length * game.tileSize, 760);
    gameplay.y = clampAxis(gameplay.y, 50, game.levelMap.length * game.tileSize, 480);
}

function clampAxis(value, top, size, view) {
    if(value > top) {
        return top;
    }

    if(value - view < -size) {
        return -size + view;
    }

    return value;
}

export function layerPlayer(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    const upper = holder(scene).child("environmentUpper");
    const above = game.playerPosZ >= 110;
    if(game.playerAbove === above) {
        return;
    }

    game.playerAbove = above;
    const below = player?.layer < upper?.layer;
    if(below === above) {
        player?.swapWith(upper);
    }
}

function easeZoom(game, name) {
    const value = game[name];
    const goal = game[`${name}Goal`];
    if(value + 1 < goal) {
        game[name] += (goal - value) / 6;
        return true;
    }

    if(value - 1 > goal) {
        game[name] -= (value - goal) / 6;
        return true;
    }

    return false;
}

export function zoomCamera(scene) {
    const game = scene.gameState;
    const player = playerClip(scene);
    game.camZoomXGoal = player.x + 25;
    game.camZoomYGoal = player.y + 25;
    game.camZoomZGoal = 200 - game.playerPosZ + 20;
    const movedX = easeZoom(game, "camZoomX");
    const movedY = easeZoom(game, "camZoomY");
    const movedZ = easeZoom(game, "camZoomZ");
    if(!movedX && !movedY && !movedZ) {
        return;
    }

    const gameplay = holder(scene);
    const environment = gameplay.child("environment");
    const upper = gameplay.child("environmentUpper");
    const above = gameplay.child("aboveHolder");
    for(const clip of [environment, upper, above]) {
        clip.setPosition(game.camZoomX, game.camZoomY);
        clip.setScale(game.camZoomZ / 100);
    }

    const inner = [environment.child("tiles"), environment.child("particles"), upper.child("parts"), above.child("balloonHolder")];
    if(game.zoomParts === true) {
        inner.push(environment.child("parts"));
    }

    if(game.zoomBottombit === true) {
        inner.push(environment.child("bottombit"));
    }

    for(const clip of inner) {
        clip.setPosition(-game.camZoomX, -game.camZoomY);
    }
}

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
