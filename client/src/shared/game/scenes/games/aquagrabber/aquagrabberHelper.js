import Phaser from "phaser";
import * as sounds from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

export const STAMPS = {
    squidSpotter: 72,
    aquaPuffle: 73,
    getFluffy: 78,
    getTheWorm: 79,
    bubbleCatch: 80,
    pearlCapture: 81,
    crabsTreasure: 91,
    mulletCapture: 92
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

export function updateFloodGraphics(game, sub) {
    const frame = Math.round(game.flood);
    sub.child("cabin.water")?.gotoAndStop(frame);
    sub.child("cabin.water2")?.gotoAndStop(frame);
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

export function hasSub(game) {
    return game.mc().child("sub") != null;
}

export function onScreen(clip, x, y, offsetX = 0, offsetY = 0) {
    const world = getGame(clip).mc();

    return inView(x + world.x, y + world.y, offsetX, offsetY);
}

export function tileLink(map, row, column) {
    return map[row]?.[column]?.link;
}

export function angleTo(fromX, fromY, toX, toY) {
    const degrees = Math.round(Math.atan2(toY - fromY, toX - fromX) / Math.PI * 180);

    return Phaser.Math.DegToRad(degrees);
}

export function clawPoint(sub) {
    const arm = sub.child("arm");
    const claw = sub.child("arm.arm");

    return {
        x: sub.x + arm?.x + claw?.x - sub.angle * 1.5,
        y: sub.y + arm?.y + claw?.y
    };
}

export function subGap(game, x, y, scaleY = 1) {
    const sub = game.mc().child("sub");
    const distanceX = Math.round(sub.x - x);
    const distanceY = Math.round(sub.y + 30 - y) * scaleY;

    return { dx: distanceX, dy: distanceY, dist: getLength(distanceX, distanceY), subX: sub.x, subY: sub.y + 30 };
}

export function clawGap(game, x, y, scaleX = 1) {
    const claw = clawPoint(game.mc().child("sub"));

    return getLength(Math.round(claw.x - x) * scaleX, Math.round(claw.y + 30 - y));
}

export function clawReady(game) {
    if(game.pickup != false || game.pickupSmall != false || game.clawOpen != false) {
        return false;
    }

    return game.mc().child("sub.arm.arm")?.y > game.armGround;
}

export function markHit(game, x, y, subX, subY) {
    const below = y > subY;
    if(x > subX + 5) {
        game[below ? "hitBottomRight" : "hitTopRight"] = 1;
        return;
    }

    if(x < subX - 5) {
        game[below ? "hitBottomLeft" : "hitTopLeft"] = 1;
        return;
    }

    game[below ? "hitBottom" : "hitTop"] = 1;
}

export function bumpSub(game, x, y, gap) {
    markHit(game, x, y, gap.subX, gap.subY);
    game.hurtPlayer();
}

export function letGo(game, world) {
    game.pickup = false;
    const part = world.child("shippart" + game.partN);
    if(part != null) {
        part.vars.pickup = false;
    }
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

export function startTick(clip, tick) {
    clip.stop();
    clip.onEnterFrame = () => tick(clip);
}

export function emitterFrame(clip) {
    const emitter = clip.parent.parent;
    if(emitter.vars.bubbleEffect != false) {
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
    const item = game.mc().attach("smallItem", "smallItem", 1030);
    item.child("art").gotoAndStop(frame);
}

export function startPart(clip, textId, appraise, gravity, isMainTreasure) {
    clip.stop();
    Object.assign(clip.vars, {
        displaytxt: getLocaleText(textId),
        appraise: appraise,
        gravity: gravity,
        pickup: false,
        motionY: 0,
        motionX: 0,
        offsetX: 0,
        offsetY: 0,
        hitNet: () => collectPart(clip, isMainTreasure)
    });
}

export function collectPart(clip, isMainTreasure) {
    const vars = clip.vars;
    const game = getGame(clip);
    game.coins += vars.appraise;
    trackEarned("treasure", vars.appraise);
    vars.collected = true;
    vars.pauseMode = true;
    game.partsFound++;
    vars.popped = false;
    vars.motionY = 0;
    vars.motionX = 0;
    clip.child("art")?.gotoAndStop("hide");
    game.addSFX("sndCowbell", 1, 80);
    game.treasure++;
    if(isMainTreasure) {
        game.mainTreasureFound = true;
    }
}
