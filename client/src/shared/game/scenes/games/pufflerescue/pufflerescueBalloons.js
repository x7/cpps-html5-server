import { random } from "../movie/moviePlayer.js";
import { resetTint, state, up } from "./pufflerescueClips.js";
import { distanceTo, findSoundClip, POP_SOUNDS } from "./pufflerescueParts.js";
import { balloonTint, drift, rise, syncTwin, twinLayer } from "./pufflerescuePlayer.js";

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
    findSoundClip(clip, POP_SOUNDS, playerCenterDistance(context, clip))?.gotoAndStop("playsound");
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
