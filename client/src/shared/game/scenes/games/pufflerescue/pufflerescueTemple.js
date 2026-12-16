import { bat, LEAPS } from "./pufflerescueBats.js";
import { moveBy, resetTint, state, tileCol, up } from "./pufflerescueClips.js";
import { distanceTo, findSoundClip } from "./pufflerescueParts.js";

const BLAST_SOUNDS = [
    { within: 150, sound: "soundfull" },
    { within: 200, sound: "soundhalf" },
    { within: 299, sound: "sounddistant" }
];

const TURRET_GOALS = {
    8: { flag: "cannoneightDone", achievement: "turretseight" },
    12: { flag: "cannontwelveDone", achievement: "turretstwelve" },
    15: { flag: "cannonfifteenDone", achievement: "turretsfifteen" }
};

export function addTempleArtScripts(add) {
    add(["waterPipe:17", "pipeSourceWater:46", "downBlast:105", "upBlast:105"], (context, clip) => {
        up(clip, 2)?.vars.sendWater?.();
    });
    add(["pipeArt:1"], (context, clip) => {
        clip.stop();
        clip.onEnterFrame = null;
    });
    add(["pipeArt:2", "blastPipe:2"], (context, clip) => {
        clip.onEnterFrame = () => {
            for(let i = 0; i < clip.vars.speedBoost; i++) {
                clip.child("art")?.nextFrame();
            }
        };
    });
    add(["downBlast:1", "downBlast:93", "upBlast:1", "upBlast:93", "downBlast:37", "upBlast:37"], (context, clip, key) => {
        up(clip, 2).vars.blasting = key.endsWith(":37");
    });
    add(["blastPipe:1"], (context, clip) => {
        clip.stop();
        clip.parent.vars.blasting = false;
        clip.onEnterFrame = null;
    });
    add(["downBlast:29", "upBlast:29"], (context, clip, key) => {
        const pipe = up(clip, 2);
        const player = context.engine.player();
        const offset = key === "downBlast:29" ? 100 : -100;
        const distance = distanceTo(context, pipe?.x, pipe?.y + offset, player?.x, player?.y);
        findSoundClip(pipe, BLAST_SOUNDS, distance)?.gotoAndPlay("playsound");
    });
    add(["turretCharge:36"], (context, clip) => {
        up(clip, 2).vars.halfcharge = true;
    });
    add(["turretCharge:37", "turretCharge:43", "turretCharge:49", "turretCharge:55"], (context, clip) => {
        up(clip, 2).vars.tintLight = 0;
    });
    add(["turretCharge:61"], (context, clip) => {
        up(clip, 2).vars.fullcharge = true;
        clip.stop();
    });
    add(["turretShot:5"], (context, clip) => fireSnowball(context, clip));
    add(["turretShot:25"], (context, clip) => {
        Object.assign(up(clip, 2).vars, { looking: false, turretActivated: false, fullcharge: false, halfcharge: false });
        clip.parent?.gotoAndStop("still");
    });
    add(["turretExplosion:16"], (context, clip) => turretDestroyed(context, clip));
    add(["turret:5"], (context, clip) => {
        const game = state(context);
        game.scoreN += 50;
        game.pts = "+ 50";
        context.engine.showPoints(clip.parent?.x + 25, clip.parent?.y + 25);
    });
    add(["batAttack:9"], (context, clip) => up(clip, 2).vars.attack?.());
    add(["batAttack:15"], (context, clip) => {
        up(clip, 2).vars.roaming = true;
        clip.parent?.gotoAndStop("fly");
    });
    add(["batDrop:8"], (context, clip) => {
        up(clip, 2).vars.readytoGrab = true;
        clip.parent?.gotoAndStop("fly");
    });
    add(["coinBag:3"], (context, clip) => bagCollected(context, clip));
    add(["snowball:1"], (context, clip) => snowball(context, clip));
    add(["bat:1"], (context, clip) => bat(context, clip));
}

function fireSnowball(context, clip) {
    const game = state(context);
    const turretClip = up(clip, 2);
    const gun = clip.parent;
    game.snowballN++;
    if(game.snowballN > 200) {
        game.snowballN = 100;
    }

    const number = game.snowballN;
    const ball = context.engine.holder()?.child("particles")?.attach("snowball", `snowball${number}`, number);
    ball.setPosition(turretClip?.x + 25, turretClip?.y + 25);
    context.engine.findMotionFromAngle(gun?.angle, 3);
    moveBy(ball, game.pushX * 10, game.pushY * 10);
    ball?.setAngle(gun?.angle);
    context.engine.findMotionFromAngle(gun?.angle, 3 + turretClip.vars.speedBoost);
    if(ball != null) {
        Object.assign(ball.vars, { boss: turretClip, motionX: game.pushX, motionY: game.pushY });
    }

    turretClip.vars.tintLight = 0;
}

function turretDestroyed(context, clip) {
    const game = state(context);
    const turretClip = up(clip, 2);
    game.turretsDestroyedN++;
    const goal = TURRET_GOALS[game.turretsDestroyedN];
    if(goal != null && game[goal.flag] === false) {
        context.engine.achievementUnlocked(goal.achievement, turretClip?.x, turretClip?.y);
    }

    turretClip?.remove();
}

function bagCollected(context, clip) {
    const game = state(context);
    const bag = clip.parent;
    bag.vars.tintLightG = 0;
    if(game.theme !== "temple") {
        return;
    }

    if(game.levelN === 1 && LEAPS[bag.vars.bagN] != null) {
        context.engine.achievementUnlocked(LEAPS[bag.vars.bagN]);
        return;
    }

    const next = ["one", "two", "three"].find((name) => game[`runforgold${name}Done`] === false);
    if(game.levelN === 2 && next != null) {
        context.engine.achievementUnlocked(`runforgold${next}`);
    }
}

function snowball(context, clip) {
    clip.stop();
    resetTint(clip, 0);
    Object.assign(clip.vars, { motionZ: 10, posZ: 100, alive: true });
    clip.onEnterFrame = () => {
        const vars = clip.vars;
        if(vars.alive === true) {
            snowballHits(context, clip);
        }

        vars.motionZ *= 0.98;
        vars.motionZ -= vars.posZ > 100 ? 0.2 : 0.02;
        moveBy(clip, vars.motionX, vars.motionY);
        vars.posZ += vars.motionZ;
        clip.setScale(vars.posZ / 100);
        if(vars.posZ < 10) {
            clip.remove();
        }
    };
}

function splatBack(clip) {
    clip.child("art")?.gotoAndStop("splat");
    clip.vars.alive = false;
    clip.vars.motionX *= -1;
    clip.vars.motionY *= -1;
}

function snowballHits(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const gameplay = context.engine.holder();
    const cell = `t_${tileCol(game, clip.x)}_${tileCol(game, clip.y)}`;
    const tile = gameplay?.child(`environment.tiles.${cell}`);
    if(tile?.vars.stopSnowballs === true) {
        splatBack(clip);
    }

    if(vars.posZ < 100 && tile?.vars.behaves === "ground") {
        vars.posZ = 100;
        vars.motionZ = Math.abs(vars.motionZ) * 1.2;
    }

    if(game.playerState === "still" || game.playerState === "land") {
        knockPlayer(context, clip);
    }

    const part = gameplay?.child(`environment.parts.${cell}`);
    if(part?.vars.behaves === "cannon" && part !== vars.boss) {
        part.vars.damageTaken += 3;
        part?.child("turret")?.gotoAndStop("shudder");
        splatBack(clip);
    }
}

function knockPlayer(context, clip) {
    const game = state(context);
    const player = context.engine.player();
    if(distanceTo(context, clip.x, clip.y, player?.x + 25, player?.y + 25) >= 25) {
        return;
    }

    clip.child("art")?.gotoAndStop("splat");
    clip.vars.alive = false;
    context.engine.findMotionFromAngle(clip.angle, 50);
    const column = tileCol(game, player?.x + game.pushX + 25);
    const row = tileCol(game, player?.y + game.pushY + 25);
    if(context.engine.holder()?.child(`environment.tiles.t_${column}_${row}`)?.vars.behaves !== "wall") {
        moveBy(player, game.pushX, game.pushY);
        context.engine.centerOnTile();
    }

    game.playerReady = false;
    player.child("art")?.gotoAndStop("land");
    context.engine.waterCheck();
}
