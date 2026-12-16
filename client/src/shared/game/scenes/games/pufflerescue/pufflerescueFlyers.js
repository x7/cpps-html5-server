import { DOWN, LEFT, RIGHT, UP } from "../keys.js";
import { random } from "../movie/moviePlayer.js";
import { distanceTo, findSoundClip } from "./pufflerescueParts.js";
import { balloonTint, drift, rise, syncTwin, twinLayer, showCarried } from "./pufflerescuePlayer.js";
import { resetTint, state, up, moveBy, STEPS, tileCol } from "./pufflerescueTileHelper.js";

export const LEAPS = { 1: "leapone", 2: "leaptwo", 3: "leapthree" };

const BAT_ESCAPES = {
    right: ["left", "up", "down", "right"],
    left: ["right", "up", "down", "left"],
    down: ["up", "left", "right", "down"],
    up: ["down", "left", "right", "up"]
};

function playerCenterDistance(context, clip) {
    const player = context.engine.player();

    return distanceTo(context, clip.x, clip.y, player?.x + 25, player?.y + 25);
}

function bounceOff(context, clip) {
    state(context).playerMotionZ = 10;
    clip.child("art")?.gotoAndStop("pop");
}

function startBalloon(clip, extra) {
    clip.stop();
    resetTint(clip, 0);
    Object.assign(clip.vars, { posZ: -50, motionZ: 0, motionX: 0, motionY: 0 }, extra);
}

export function addBalloonScripts(add) {
    add(["skyBubble:1"], (context, clip) => {
        clip.onEnterFrame = () => skyBubble(context, clip);
        startBalloon(clip);
    });
    add(["coinBalloon:1"], (context, clip) => {
        clip.onEnterFrame = () => coinBalloon(context, clip);
        startBalloon(clip);
    });
    add(["arrowBalloon:1"], (context, clip) => {
        clip.onEnterFrame = () => arrowBalloon(context, clip);
        startBalloon(clip);
    });
    add(["skyBalloon:1"], (context, clip) => {
        clip.onEnterFrame = () => skyBalloon(context, clip);
        startBalloon(clip, { popped: false });
        clip.vars.tinting = true;
        resetTint(clip.vars.twin, 0);
        if(clip.vars.twin != null) {
            clip.vars.twin.vars.tinting = true;
        }
    });
    add(["skyBalloonPop:6"], (context, clip) => {
        const balloon = up(clip, 2);
        const master = balloon?.vars.master;
        if(master != null && master.vars.continous !== false) {
            master.vars.generateBalloon?.();
        }

        balloon?.remove();
    });
    add(["lightupBalloon:1"], (context, clip) => lightupBalloon(context, clip));
    add(["lightupBalloon:2", "sharkBite:2", "jet:3"], (context, clip) => {
        clip.onEnterFrame = null;
    });
    add(["lightupBalloonGlow:77"], (context, clip) => {
        up(clip, 3).vars.currentState = "off";
        state(context).secretlightupballoonsON--;
        clip.parent?.gotoAndStop("off");
    });
    add(["keyBalloon:1"], (context, clip) => {
        Object.assign(clip.vars, { motionY: 0, limitU: 150, float: true });
        clip.onEnterFrame = () => keyBalloon(context, clip);
    });
    add(["coinBalloonPop:7"], (context) => {
        const game = state(context);
        const next = ["one", "two", "three"].find((name) => game[`coinballoon${name}Done`] === false);
        if(next != null) {
            context.engine.achievementUnlocked(`coinballoon${next}`, 0, 0);
        }
    });
    add(["openKeyhole:38"], (context, clip) => {
        const balloon = up(clip, 2);
        context.engine.achievementUnlocked("balloonkeytreasure", balloon?.x, balloon?.y);
    });
}

function skyBubble(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    rise(clip, true);
    drift(clip);
    clip.setScale((vars.posZ + 50) / 100);
    syncTwin(clip, true);
    if(twinLayer(context, clip) && playerCenterDistanceRaw(context, clip) <= 100) {
        vars.motionZ += game.playerMotionZ * 2;
        pushAway(context, clip);
        game.playerMotionZ = 10;
        clip.child("art")?.gotoAndStop("bump");
    }

    balloonTint(context, clip);
}

function playerCenterDistanceRaw(context, clip) {
    const player = context.engine.player();

    return distanceTo(context, clip.x, clip.y, player?.x, player?.y);
}

function pushAway(context, clip) {
    const game = state(context);
    if(!(game.Distance > 10)) {
        return;
    }

    const player = context.engine.player();
    context.engine.findAngle(player?.x, player?.y, clip.x, clip.y);
    context.engine.findMotionFromAngle(game.Angle, game.Distance / 5);
    clip.vars.motionX += game.pushX;
    clip.vars.motionY += game.pushY;
}

function coinBalloon(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    rise(clip, true);
    followCheckpoints(context, clip);
    drift(clip);
    clip.setScale((vars.posZ + 50) / 100);
    syncTwin(clip, true);
    if(twinLayer(context, clip) && playerCenterDistance(context, clip) < 80) {
        bounceOff(context, clip);
    }

    balloonTint(context, clip);
}

function followCheckpoints(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const number = vars.checkpointN;
    if(![1, 2, 3, 4].includes(number)) {
        return;
    }

    const goalX = vars[`checkpoint${number}X`];
    const goalY = vars[`checkpoint${number}Y`];
    if(distanceTo(context, clip.x, clip.y, goalX, goalY) < 50) {
        vars.checkpointN = number === 4 ? 1 : number + 1;
        return;
    }

    context.engine.findAngle(clip.x, clip.y, goalX, goalY);
    context.engine.findMotionFromAngle(game.Angle, 0.04);
    vars.motionX += game.pushX;
    vars.motionY += game.pushY;
}

function arrowBalloon(context, clip) {
    const vars = clip.vars;
    rise(clip, true);
    vars.posZ += vars.motionZ;
    clip.setScale((vars.posZ + 50) / 100);
    syncTwin(clip, false);
    const level = twinLayer(context, clip, (twin) => twin?.child("art.art")?.gotoAndStop(vars.facingD));
    if(level && playerCenterDistance(context, clip) < 10) {
        bounceOff(context, clip);
    }

    balloonTint(context, clip);
}

function skyBalloon(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    rise(clip, false);
    vars.posZ += vars.motionZ;
    if(vars.popped === false && vars.posZ > 140 && random(2) === 0) {
        popBalloon(context, clip);
    }

    clip.setScale((vars.posZ + 50) / 100);
    syncTwin(clip, false);
    if(twinLayer(context, clip) && playerCenterDistance(context, clip) < 10) {
        bounceOff(context, clip);
        clip.child("soundloud")?.gotoAndStop("playsound");
    }

    const shade = Math.max(vars.posZ * -2 + 200, 0) || 0;
    const light = 200 - game.playerPosZ - shade;
    for(const target of [clip, vars.twin]) {
        if(target == null) {
            continue;
        }

        target.vars.tintLightG = light;
        target.vars.tintLight = light;
        context.engine.updateColor(target);
    }
}

function popBalloon(context, clip) {
    const twin = clip.vars.twin;
    clip.vars.popped = true;
    clip.child("art")?.gotoAndStop("pop");
    twin?.gotoAndStop("show");
    twin?.child("art")?.gotoAndStop("pop");
    const sounds = { soundfull: 150, soundhalf: 300, soundlow: 450 };
    findSoundClip(clip, sounds, playerCenterDistance(context, clip))?.gotoAndStop("playsound");
}

function lightupBalloon(context, clip) {
    const game = state(context);
    clip.stop();
    Object.assign(clip.vars, { currentState: "off", timeN: 0, nearplayer: false });
    if(!Number.isFinite(game.secretlightupballoonsON)) {
        game.secretlightupballoonsON = 0;
    }

    clip.onEnterFrame = () => {
        const vars = clip.vars;
        const player = context.engine.player();
        const near = distanceTo(context, clip.x, clip.y, player?.x + 25, player?.y + 25);
        const nearBottom = distanceTo(context, clip.x, clip.y + 60, player?.x + 25, player?.y + 25);
        if(near < 40 || nearBottom < 40) {
            touchLightup(context, clip);
        }

        if(!(near < 40 || nearBottom < 40)) {
            vars.nearplayer = false;
        }

        lightupTimer(vars);
        clip.child("art.art")?.gotoAndStop(vars.currentState);
    };
}

function touchLightup(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(vars.nearplayer !== false) {
        return;
    }

    vars.nearplayer = true;
    if(vars.currentState === "finished") {
        return;
    }

    if(vars.currentState === "off") {
        game.secretlightupballoonsON++;
        if(game.secretlightupballoonsON === 3) {
            context.engine.achievementUnlocked("lightupballoons", clip.x - 25, clip.y - 25);
        }
    }

    vars.currentState = "on";
    clip.child("art")?.gotoAndStop("bump");
    vars.timeN = 250;
}

function lightupTimer(vars) {
    if(vars.currentState !== "on") {
        return;
    }

    if(vars.timeN > 0) {
        vars.timeN--;
        return;
    }

    vars.currentState = "turningoff";
}

function keyBalloon(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const player = context.engine.player();
    const over = clip.x > player?.x && clip.x < player?.x + 50;
    if(vars.float === true && over) {
        const balloon = clip.child("art.art.balloon");
        if(distanceTo(context, clip.x, clip.y + balloon?.y, player?.x + 25, player?.y + 10) < 60) {
            vars.motionY = Math.abs(vars.motionY) * -2 - 8;
            balloon?.gotoAndStop("still");
            balloon?.gotoAndStop("bump");
        }
    }

    if(vars.float === true) {
        vars.motionY += 0.1;
    }

    vars.motionY = Math.max(vars.motionY * 0.9, -20);
    clip.y += vars.motionY;
    if(clip.y < vars.limitU) {
        clip.y = vars.limitU;
        vars.motionY = 0;
        vars.float = false;
        clip.child("art")?.gotoAndStop("pop");
        game.secretkeyhole?.child("art")?.gotoAndStop("open");
    }

    if(clip.y > 1300) {
        clip.remove();
    }
}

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
