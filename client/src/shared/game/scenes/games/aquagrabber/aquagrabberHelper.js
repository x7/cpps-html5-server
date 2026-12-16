import Phaser from "phaser";
import * as sounds from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";

export const STAMPS = {
    squidSpotter: 72,
    aquaPuffle: 73,
    sodaSuccess: 74,
    clamSuccess: 75,
    sodaMaster: 76,
    clamMaster: 77,
    getFluffy: 78,
    getTheWorm: 79,
    bubbleCatch: 80,
    pearlCapture: 81,
    clamTreasure: 82,
    sodaTreasure: 83,
    clamCompress: 84,
    sodaCompress: 85,
    clamPressure: 86,
    sodaPressure: 87,
    clamTimer: 88,
    sodaTimer: 89,
    crabsTreasure: 91,
    mulletCapture: 92
};

export const TASK_STAMPS = {
    1: [STAMPS.clamSuccess, STAMPS.clamTreasure, STAMPS.clamMaster, STAMPS.clamTimer, STAMPS.clamCompress],
    2: [STAMPS.sodaSuccess, STAMPS.sodaTreasure, STAMPS.sodaMaster, STAMPS.sodaTimer, STAMPS.sodaCompress]
};

export const SUB_TILT = Math.PI / 200;

export function addSFX(scene, name, loops = 1, volume = 100, delay) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    if(delay != null) {
        scene.sfxTimer = scene.time.delayedCall(delay, () => addSFX(scene, name, loops, volume));
        return;
    }

    const playing = (scene.sfx.get(name) ?? []).filter((sound) => sound.isPlaying);
    if(loops > 1 && playing.length > 0) {
        return;
    }

    const started = sounds.playSound(scene, name, { volume: volume / 100, loop: loops > 1 });
    if(started != null) {
        scene.sfx.set(name, [...playing, started]);
    }
}

export function stopSFX(scene, name) {
    for(const sound of scene.sfx.get(name) ?? []) {
        sounds.stopSound(sound);
    }

    scene.sfx.delete(name);
}

export function stopAllSounds(scene) {
    scene.sfxTimer?.remove();
    scene.sfxTimer = null;
    scene.sfx.clear();
    sounds.stopAllSounds(scene);
}

export function playSound(scene, sound) {
    if(typeof sound === "string") {
        addSFX(scene, sound);
        return;
    }

    addSFX(scene, sound.n, 1, sound.v * 100);
}

export function getGame(clip) {
    return clip.movie.root.vars;
}

function getLength(x, y) {
    return Math.round(Math.sqrt(x * x + y * y));
}

export function getDistance(x1, y1, x2, y2) {
    return getLength(Math.round(x1 - x2), Math.round(y1 - y2));
}

export function inView(x, y, offsetX = 0, offsetY = 0) {
    if(x >= 800 + offsetX || x <= -40 - offsetX) {
        return false;
    }

    return y < 520 + offsetY && y > -40 - offsetY;
}

export function tileLink(map, row, column) {
    return map?.[row]?.[column]?.link;
}

export function clawPoint(sub) {
    const arm = sub?.child("arm");
    const inner = arm?.child("arm");

    return {
        x: sub.x + arm?.x + inner?.x - sub.angle * 1.5,
        y: sub.y + arm?.y + inner?.y
    };
}

export function markHit(game, thisX, thisY, subX, subY) {
    const below = thisY > subY;
    if(thisX > subX + 5) {
        game[below ? "hitBottomRight" : "hitTopRight"] = 1;
        return;
    }

    if(thisX < subX - 5) {
        game[below ? "hitBottomLeft" : "hitTopLeft"] = 1;
        return;
    }

    game[below ? "hitBottom" : "hitTop"] = 1;
}

export function spawnTinyBubble(game, world, prefix) {
    if(game.tinyBubbleN >= 20) {
        game.tinyBubbleN = 0;
    }

    game.tinyBubbleN++;
    game.popN = game.tinyBubbleN + 5;
    if(game.popN > 20) {
        game.popN -= 21;
    }

    world.child("tinyBubble" + game.popN)?.gotoAndStop("pop");
    const bubble = world.attach("tinyBubble", prefix + game.tinyBubbleN, 1000 + game.tinyBubbleN);
    bubble.vars.thread = game.thread;

    return bubble;
}

export function subGap(game, x, y, scaleY = 1) {
    const sub = game.mc()?.child("sub");
    const distanceX = Math.round(sub.x - x);
    const distanceY = Math.round(sub.y + 30 - y) * scaleY;

    return { dx: distanceX, dy: distanceY, dist: getLength(distanceX, distanceY), subX: sub.x, subY: sub.y + 30 };
}

export function clawGap(game, x, y, scaleX = 1) {
    const claw = clawPoint(game.mc()?.child("sub"));

    return getLength(Math.round(claw.x - x) * scaleX, Math.round(claw.y + 30 - y));
}

export function bumpSub(game, x, y, subX, subY) {
    markHit(game, x, y, subX, subY);
    game.hurtPlayer();
}

export function letGo(game, world) {
    game.pickup = false;
    const part = world.child("shippart" + game.partN);
    if(part != null) {
        part.vars.pickup = false;
    }
}

export function emitterFrame(clip) {
    const emitter = clip.parent?.parent;
    if(emitter == null || emitter.vars.bubbleEffect != false) {
        return;
    }

    if(emitter.vars.bubblesRemain > 0) {
        emitter.vars.bubblesRemain--;
        clip.playing = false;
        return;
    }

    emitter.gotoAndStop("hide");
}

export function dropSmallItem(game, frame) {
    const item = game.mc()?.attach("smallItem", "smallItem", 1030);
    item?.child("art")?.gotoAndStop(frame);
}

export function hasSub(game) {
    return game.mc().child("sub") != null;
}

export function onScreen(clip, x, y, offsetX = 0, offsetY = 0) {
    const world = getGame(clip).mc();

    return inView(x + world.x, y + world.y, offsetX, offsetY);
}

export function angleTo(fromX, fromY, toX, toY) {
    const angle = Math.round(Math.atan2(toY - fromY, toX - fromX) / Math.PI * 180);

    return Phaser.Math.DegToRad(angle);
}

export function clawReady(game) {
    if(game.pickup != false || game.pickupSmall != false || game.clawOpen != false) {
        return false;
    }

    return game.mc()?.child("sub.arm.arm")?.y > game.armGround;
}

export function partStart(clip, textId, appraise, gravity, main) {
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
    const vars = clip.vars;
    const game = getGame(clip);
    game.coins += vars.appraise;
    vars.collected = true;
    vars.pauseMode = true;
    game.partsFound++;
    vars.popped = false;
    vars.motionY = 0;
    vars.motionX = 0;
    clip.child("art")?.gotoAndStop("hide");
    game.addSFX("sndCowbell", 1, 80);
    game.treasure++;
    if(main) {
        game.mainTreasureFound = true;
    }
}
