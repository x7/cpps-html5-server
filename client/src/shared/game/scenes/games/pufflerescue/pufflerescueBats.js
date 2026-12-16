import { moveBy, state, STEPS, tileCol } from "./pufflerescueClips.js";
import { distanceTo } from "./pufflerescueParts.js";
import { showCarried } from "./pufflerescuePlayer.js";
import { DOWN, LEFT, RIGHT, UP } from "../keys.js";

export const LEAPS = { 1: "leapone", 2: "leaptwo", 3: "leapthree" };

const BAT_ESCAPES = {
    right: ["left", "up", "down", "right"],
    left: ["right", "up", "down", "left"],
    down: ["up", "left", "right", "down"],
    up: ["down", "left", "right", "up"]
};

export function bat(context, clip) {
    const game = state(context);
    const player = context.engine.player();
    Object.assign(clip.vars, {
        startX: clip.x,
        startY: clip.y,
        goalX: player?.x,
        goalY: player?.y,
        motionX: 0,
        motionY: 0,
        roaming: true,
        targetPlayer: true,
        grabPlayer: false,
        ignorePlayer: false,
        readytoGrab: true,
        speedBoost: game[`platformSpeed${game.levelN}`] / 2,
        beenUsed: false
    });
    clip.vars.attack = () => batAttack(context, clip);
    clip.onEnterFrame = () => batFrame(context, clip);
}

function batGoal(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const first = distanceTo(context, clip.x, clip.y, game.launchpad1X, game.launchpad1Y);
    const second = distanceTo(context, clip.x, clip.y, game.launchpad2X, game.launchpad2Y);
    const pads = first > second ? [1, 2] : [2, 1];
    vars.goalX = game[`launchpad${pads[0]}X`];
    vars.goalY = game[`launchpad${pads[0]}Y`];
    vars.otherX = game[`launchpad${pads[1]}X`];
    vars.otherY = game[`launchpad${pads[1]}Y`];
}

function canGrab(context) {
    const game = state(context);

    return context.engine.player()?.vars.grabbed !== true && game.levelDone === false;
}

function batAttack(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const player = context.engine.player();
    if(vars.ignorePlayer !== false || distanceTo(context, clip.x, clip.y, player?.x + 25, player?.y) >= 40) {
        return;
    }

    if(!canGrab(context) || game.launchpadActive !== true) {
        return;
    }

    clip.child("art")?.gotoAndStop("grab");
    game.playerReady = false;
    player.child("art")?.gotoAndStop("hide");
    player.vars.grabbed = true;
    Object.assign(vars, { grabPlayer: true, roaming: true, readytoGrab: false, motionX: 0, motionY: 0, beenUsed: true });
    game.launchpadActive = false;
    showCarried(game, clip.child("art.penguin.art"), "showdown", false);
    batGoal(context, clip);
}

function batFrame(context, clip) {
    const vars = clip.vars;
    if(vars.roaming === true) {
        batRoam(context, clip);
    }

    vars.motionX *= 0.98 - vars.speedBoost / 100;
    vars.motionY *= 0.98 - vars.speedBoost / 100;
    moveBy(clip, vars.motionX * vars.speedBoost, vars.motionY * vars.speedBoost);
}

function batRoam(context, clip) {
    const vars = clip.vars;
    vars.goalDistance = distanceTo(context, vars.goalX, vars.goalY, clip.x + 25, clip.y + 25);
    if(vars.goalDistance < 80) {
        batArrive(context, clip);
    }

    if(!(vars.goalDistance < 80)) {
        batTarget(context, clip);
        batSteer(context, clip);
    }

    batDive(context, clip);
    if(vars.grabPlayer === true) {
        batCarry(context, clip);
    }
}

function batArrive(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const player = context.engine.player();
    batGoal(context, clip);
    vars.ignorePlayer = false;
    if(vars.grabPlayer !== true) {
        return;
    }

    clip.child("art")?.gotoAndStop("bump");
    vars.grabPlayer = false;
    player.vars.grabbed = false;
    player.child("art")?.gotoAndStop("land");
    player.setPosition(Math.floor(vars.otherX / game.tileSize) * game.tileSize, Math.floor(vars.otherY / game.tileSize) * game.tileSize);
    vars.ignorePlayer = true;
}

function batTarget(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(vars.targetPlayer === false) {
        const keen = vars.ignorePlayer === false && vars.goalDistance < 500 && game.launchpadActive === true;
        if(keen && canGrab(context) && vars.beenUsed === false) {
            vars.targetPlayer = true;
        }

        return;
    }

    if(vars.targetPlayer !== true) {
        return;
    }

    if(game.launchpadActive === false || !canGrab(context)) {
        vars.targetPlayer = false;
    }
}

function batSteer(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const player = context.engine.player();
    if(vars.targetPlayer !== true && vars.targetPlayer !== false) {
        return;
    }

    if(vars.targetPlayer === false) {
        context.engine.findAngle(clip.x + 25, clip.y + 25, vars.goalX, vars.goalY);
    }

    if(vars.targetPlayer === true) {
        context.engine.findAngle(clip.x, clip.y, player?.x + 25, player?.y);
    }

    context.engine.findMotionFromAngle(game.Angle, 0.1);
    vars.motionX += game.pushX;
    vars.motionY += game.pushY;
}

function batDive(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(vars.grabPlayer !== false || vars.readytoGrab !== true || !canGrab(context) || vars.ignorePlayer !== false) {
        return;
    }

    const player = context.engine.player();
    const distance = distanceTo(context, clip.x, clip.y, player?.x, player?.y);
    if(distance < 30 && game.launchpadActive === true && vars.beenUsed === false) {
        clip.child("art")?.gotoAndStop("dive");
        vars.motionX *= 0.2;
        vars.motionY *= 0.2;
        vars.roaming = false;

        return;
    }

    if(distance > 500 && game.playerReady === true) {
        clip.remove();
    }
}

function batCarry(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const keys = context.scene.keys;
    context.engine.player().setPosition(clip.x, clip.y);
    if(keys[LEFT].isDown) {
        clip.child("art.penguin")?.gotoAndStop("left");
        vars.motionX -= 0.4;
    }

    if(!keys[LEFT].isDown && keys[RIGHT].isDown) {
        clip.child("art.penguin")?.gotoAndStop("right");
        vars.motionX += 0.4;
    }

    if(keys[UP].isDown) {
        vars.motionY -= 0.1;
    }

    if(!keys[UP].isDown && keys[DOWN].isDown) {
        vars.motionY += 0.1;
    }

    showCarried(game, clip.child("art.penguin.art"), "showdown", false);
    batWall(context, clip, tileCol(game, clip.x, 15), tileCol(game, clip.y, 15));
    batWall(context, clip, tileCol(game, clip.x, -15), tileCol(game, clip.y, 15));
}

function tileBehaves(context, column, row) {
    return context.engine.holder()?.child(`environment.tiles.t_${column}_${row}`)?.vars.behaves;
}

function landFrom(context, behaves) {
    context.engine.player()?.child("art")?.gotoAndStop(behaves === "water" ? "fallwater" : "land");
}

function batWall(context, clip, column, row) {
    const game = state(context);
    const vars = clip.vars;
    const blocked = game.puffleSavedGoal === 3 && clip.x < 330 && clip.y < 600;
    if(tileBehaves(context, column, row) !== "wall" && !blocked) {
        return;
    }

    const player = context.engine.player();
    clip.child("art")?.gotoAndStop("bump");
    moveBy(player, -vars.motionX, -vars.motionY);
    const oldX = vars.motionX;
    const oldY = vars.motionY;
    vars.motionX *= -2;
    vars.motionY *= -2;
    vars.grabPlayer = false;
    player.vars.grabbed = false;
    player.setPosition(tileCol(game, player?.x, game.tileSize / 2) * game.tileSize, tileCol(game, player?.y, game.tileSize / 2) * game.tileSize);
    const pcol = tileCol(game, player?.x, 25);
    const prow = tileCol(game, player?.y, 25);
    const behaves = tileBehaves(context, pcol, prow);
    if(behaves !== "wall") {
        landFrom(context, behaves);
        return;
    }

    vars.wallchecking = true;
    const facing = batFacing(oldX, oldY);
    context.engine.holder().vars.playerDirection = facing;
    for(const direction of BAT_ESCAPES[facing]) {
        if(vars.wallchecking === true) {
            batEscape(context, clip, pcol, prow, direction);
        }
    }

    player.child("art")?.gotoAndStop("land");
}

function batFacing(motionX, motionY) {
    if(Math.abs(motionX) > Math.abs(motionY)) {
        return motionX > 0 ? "right" : "left";
    }

    return motionY > 0 ? "down" : "up";
}

function batEscape(context, clip, column, row, direction) {
    const step = STEPS[direction];
    const behaves = tileBehaves(context, column + step.x, row + step.y);
    if(behaves === "wall") {
        return;
    }

    moveBy(context.engine.player(), step.x * 50, step.y * 50);
    clip.vars.wallchecking = false;
    landFrom(context, behaves);
}
