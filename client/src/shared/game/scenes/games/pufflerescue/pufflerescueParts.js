import { createTileScripts } from "./pufflerescueTiles.js";
import { moveBy, named, placeAt, resetTint, scaleTo, show, state, tileCol, up } from "./pufflerescueClips.js";
import {
    attachMovie,
    getRotation,
    getX,
    getXScale,
    getY,
    gotoAndPlay,
    gotoAndStop,
    nextFrame,
    play,
    random,
    removeMovieClip,
    setAlpha,
    setRotation,
    setX,
    setY,
    stop
} from "./pufflerescueMovie.js";

const PUFFLES = ["puffle", "puffle2", "puffle3"];
const DONE_ANIMS = ["888:7", "894:7", "899:7", "942:47", "990:52", "1021:46", "1046:49", "1143:7", "1150:7", "1158:7", "1180:20", "1195:24", "1200:12", "1208:22", "1364:7", "1377:7", "1378:7"];
const READY_ANIMS = ["942:7", "990:7", "1021:7", "1046:7", "1180:7", "1195:7", "1200:7", "1208:7"];
const RESPAWN_ANIMS = ["1063:28", "1078:24", "1215:33", "1225:31", "1253:33"];
const DIE_ANIMS = ["1063:32", "1078:27", "1096:34", "1215:81", "1225:79", "1253:81"];
const TOP_ANIMS = ["1180:8", "1195:3", "1208:4", "1215:13", "1225:13", "1253:15"];
const EMPTY = ["500:14", "818:2", "1295:1", "1915:3", "1915:9", "1915:26"];
const SHARK_SWIMS = { 1955: "right", 1982: "left", 2009: "up", 2028: "down", 2054: "down" };
const SHARK_SWIM_FRAMES = { 1955: 30, 1982: 30, 2009: 26, 2028: 23, 2054: 23 };
const BLAST_SOUNDS = [[150, "soundfull"], [200, "soundhalf"], [299.999, "sounddistant"]];
const POP_SOUNDS = [[150, "soundfull"], [300, "soundhalf"], [450, "soundlow"]];
const TURRET_GOALS = { 8: ["cannoneightDone", "turretseight"], 12: ["cannontwelveDone", "turretstwelve"], 15: ["cannonfifteenDone", "turretsfifteen"] };
const LEAPS = { 1: "leapone", 2: "leaptwo", 3: "leapthree" };
const BAT_ESCAPES = {
    right: ["left", "up", "down", "right"],
    left: ["right", "up", "down", "left"],
    down: ["up", "left", "right", "down"],
    up: ["down", "left", "right", "up"]
};
const STEPS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export function createPartScripts(scene, engine) {
    const ctx = { scene, engine };
    const frames = createTileScripts(scene, engine);
    const add = (keys, handler) => {
        for(const key of keys) {
            frames[key] = (clip) => handler(ctx, clip, key);
        }
    };

    addPlayerScripts(add);
    addBalloonScripts(add);
    addTileArtScripts(add);
    addTempleArtScripts(add);
    addEffectScripts(add);
    add(EMPTY, () => {});

    return { frames };
}

function spriteOf(key) {
    return Number(key.split(":")[0]);
}

function distanceTo(ctx, fromX, fromY, toX, toY) {
    ctx.engine.findDistance(fromX, fromY, toX, toY);

    return state(ctx).Distance;
}

function playByDistance(clip, table, dist, frameFn) {
    const entry = table.find(([limit]) => dist <= limit);
    if(entry != null) {
        frameFn(named(clip, entry[1]), "playsound");
    }
}

// puffles carried on the penguin

function showCarried(g, base, frame, hide) {
    for(let i = 0; i < PUFFLES.length; i++) {
        const target = named(base, PUFFLES[i]);
        if(g.carryN > i) {
            gotoAndStop(target, frame);
            continue;
        }

        if(hide) {
            gotoAndStop(target, "hide");
        }
    }
}

function faceAndCarry(ctx, clip) {
    const g = state(ctx);
    show(clip, "art.penguin", g.playerDirection);
    showCarried(g, named(clip, "art.penguin.art"), `show${g.playerDirection}`, true);
}

function dropBalanced(g) {
    show(g.tileBalanced, "art", "show");
    g.tileBalanced = undefined;
}

function balanceOn(g) {
    if(g.playerRiding === true) {
        g.tileBalanced = g.playerTarget;
        return;
    }

    dropBalanced(g);
}

function addPlayerScripts(add) {
    // skier on the floes
    add(["1099:1"], (ctx, clip) => {
        const g = state(ctx);
        stop(clip);
        const floating = g.playerRiding === true && g.playerTarget?.vars.solidFloater !== true;
        if(floating) {
            g.tileBalanced = g.playerTarget;
        }

        if(!floating) {
            dropBalanced(g);
        }

        show(clip, "art", floating ? "platform" : "ground");
        faceAndCarry(ctx, clip);
        g.playerState = "still";
    });
    add(["1099:2", "1099:5"], (ctx, clip, key) => {
        const g = state(ctx);
        if(key === "1099:2") {
            faceAndCarry(ctx, clip);
        }

        if(key === "1099:5") {
            showCarried(g, named(clip, "art.penguin.art"), `show${g.playerDirection}`, true);
        }

        dropBalanced(g);
        g.playerState = key === "1099:2" ? "land" : "fallwater";
    });
    add(["1099:3", "1099:4"], (ctx, clip, key) => {
        const g = state(ctx);
        balanceOn(g);
        faceAndCarry(ctx, clip);
        g.playerState = key === "1099:3" ? "landlate" : "landearly";
    });

    // explorer in the cave
    add(["1296:1", "1296:2", "1296:3", "1296:4", "1296:5"], (ctx, clip, key) => indyFrame(ctx, clip, Number(key.split(":")[1])));
    add(["1296:6"], (ctx, clip) => {
        const g = state(ctx);
        g.playerState = "teleport";
        showCarried(g, named(clip, "art"), "showdown", true);
        clip.onEnterFrame = null;
    });
    add(["1296:7"], (ctx, clip) => {
        state(ctx).playerState = "hide";
        clip.onEnterFrame = null;
    });

    // jet pack
    add(["1382:1"], (ctx, clip) => {
        const g = state(ctx);
        clip.vars.updatePuffle = () => showCarried(g, named(clip, "art.penguin.art"), `show${g.playerDirection}`, true);
        stop(clip);
        clip.vars.playerState = "still";
        g.playerState = "still";
        show(clip, "art.penguin", g.playerDirection);
        clip.vars.updatePuffle();
        clip.onEnterFrame = null;
    });
    add(["1382:2"], (ctx, clip) => {
        const g = state(ctx);
        clip.onEnterFrame = () => {
            if(clip.vars.challengeSpeed > 16) {
                nextFrame(named(clip, "art.penguin.art"));
                nextFrame(named(clip, "art.penguin.art"));
            }
        };
        g.playerState = "land";
        show(clip, "art.penguin", g.playerDirection);
        clip.vars.updatePuffle?.();
        clip.vars.challengeSpeed = g[`platformSpeed${g.levelN}`];
    });
    add(["1382:3"], (ctx, clip) => {
        clip.onEnterFrame = null;
    });
    add(["1383:3"], (ctx, clip) => {
        resetTint(clip, 0);
        clip.onEnterFrame = () => {
            const shade = Math.max(0, state(ctx).playerPosZ * -2 + 200) || 0;
            clip.vars.tintLightG = -shade;
            clip.vars.tintLight = -shade;
            ctx.engine.updateColor(clip);
        };
    });

    // penguin art
    add(DONE_ANIMS, (ctx, clip) => {
        readyAgain(ctx);
        gotoAndStop(up(clip, 3), "still");
    });
    add(READY_ANIMS, (ctx) => readyAgain(ctx));
    add(["942:3", "990:3", "1021:3", "1046:3"], (ctx, clip) => tossSound(ctx, clip, 0, "puffle1soundUp"));
    add(["942:6", "990:6", "1021:6", "1046:6"], (ctx, clip) => tossSound(ctx, clip, 1, "puffle2soundUp"));
    add(["942:29", "990:35", "1021:29", "1046:35"], (ctx, clip) => tossSound(ctx, clip, 0, "puffle1soundDown"));
    add(["942:39", "990:41", "1021:38", "1046:39"], (ctx, clip) => tossSound(ctx, clip, 1, "puffle2soundDown"));
    add(["942:13", "990:13"], (ctx, clip) => topPuffle(ctx, clip, "showtop"));
    add(["942:18"], (ctx, clip) => topPuffle(ctx, clip, "showup"));
    add(["990:24"], (ctx, clip) => topPuffle(ctx, clip, "showdown"));
    add(TOP_ANIMS, (ctx, clip) => showCarried(state(ctx), clip, "showtop", false));
    add(["1180:13"], (ctx, clip) => showCarried(state(ctx), clip, "showup", false));
    add(["1195:19", "1208:20"], (ctx, clip) => showCarried(state(ctx), clip, "showdown", false));
    add(RESPAWN_ANIMS, (ctx, clip) => backToCheckpoint(ctx, up(clip, 4)));
    add(DIE_ANIMS, (ctx, clip) => {
        stop(clip);
        ctx.engine.dieReset();
    });
    add(["1096:14"], (ctx, clip) => {
        clip.parent.vars.motionR = 0;
    });
    add(["1096:31"], (ctx, clip) => {
        const player = up(clip, 4);
        backToCheckpoint(ctx, player);
        player.vars.hitBuoy = false;
    });
    add(["1097:3", "1097:4"], (ctx, clip, key) => buoyTumble(ctx, clip, key === "1097:3" ? "right" : "left"));
    add(["1381:30"], (ctx, clip) => {
        stop(clip);
        backToCheckpoint(ctx, up(clip, 2));
        ctx.engine.dieReset();
    });

    // teleport between the two pads
    add(["1295:35"], (ctx, clip) => {
        if(state(ctx).carryN > 0) {
            show(clip, "puffle", "hide");
        }
    });
    add(["1295:38"], (ctx, clip) => {
        const g = state(ctx);
        if(g.carryN > 1) {
            show(clip, "puffle2", "hide");
        }

        if(g.carryN > 2) {
            show(clip, "puffle3", "hide");
        }
    });
    add(["1295:52"], (ctx, clip) => teleportHome(ctx, clip));
    add(["1295:71"], (ctx, clip) => moveBy(clip.parent, -clip.vars.offsetX, -clip.vars.offsetY));
    add(["1295:94"], (ctx, clip) => showCarried(state(ctx), clip, "showdown", false));
    add(["1295:121"], (ctx, clip) => {
        readyAgain(ctx);
        gotoAndStop(clip.parent, "still");
    });
}

function indyFrame(ctx, clip, frame) {
    const g = state(ctx);
    const states = { 1: "still", 2: "land", 3: "land", 4: "land", 5: "fall" };
    if(frame === 1) {
        stop(clip);
        show(clip, "art", "ground");
    }

    if(frame === 1 || frame === 5) {
        clip.vars.playerState = states[frame];
    }

    g.playerState = states[frame];
    faceAndCarry(ctx, clip);
    if(frame === 2) {
        clip.vars.challengeSpeed = g[`platformSpeed${g.levelN}`];
        return;
    }

    clip.onEnterFrame = null;
}

function readyAgain(ctx) {
    const g = state(ctx);
    if(g.levelDone === false) {
        g.playerReady = true;
    }
}

function tossSound(ctx, clip, idx, name) {
    if(state(ctx).carryN > idx) {
        show(clip, name, "soundtoss");
    }
}

function topPuffle(ctx, clip, frame) {
    if(state(ctx).carryN > 2) {
        show(clip, "puffle3", frame);
    }
}

function backToCheckpoint(ctx, player) {
    const g = state(ctx);
    placeAt(player, g.checkPointX * g.tileSize, g.checkPointY * g.tileSize);
    setAlpha(player, 0);
}

function buoyTumble(ctx, clip, side) {
    const vars = clip.vars;
    const other = side === "right" ? "left" : "right";
    Object.assign(vars, { motionX: -10, motionY: -20, gravity: 6, motionR: -55 });
    const art = named(clip, "art");
    vars.groundY = getY(art) + 25;
    clip.onEnterFrame = () => {
        const hit = up(clip, 3)?.vars.hitBuoy;
        if(hit === other) {
            gotoAndStop(clip, other);
            return;
        }

        if(hit !== side) {
            return;
        }

        vars.motionY += vars.gravity;
        vars.motionR *= 0.9;
        vars.motionX *= 0.98;
        setRotation(art, getRotation(art) + vars.motionR);
        moveBy(art, vars.motionX, vars.motionY);
        if(getY(art) > vars.groundY) {
            setY(art, vars.groundY);
        }
    };
}

function teleportHome(ctx, clip) {
    const g = state(ctx);
    const player = up(clip, 2);
    const startX = getX(player);
    const startY = getY(player);
    placeAt(player, g.homeX * g.tileSize, g.homeY * g.tileSize - g.tileSize);
    clip.vars.offsetX = (getX(player) - startX) * -1;
    clip.vars.offsetY = (getY(player) - startY) * -1;
    moveBy(clip.parent, clip.vars.offsetX, clip.vars.offsetY);
}

// sky balloons over the volcano

function balloonTint(ctx, clip) {
    const vars = clip.vars;
    vars.tintLight = Math.max((vars.posZ - 100) * -2, 0);
    vars.tintLightG = vars.tintLight;
    if(!Number.isFinite(vars.tintLight)) {
        vars.tintLight = 0;
    }

    ctx.engine.updateColor(clip);
}

function syncTwin(clip, withPosition) {
    const twin = clip.vars.twin;
    scaleTo(twin, getXScale(clip));
    if(withPosition) {
        placeAt(twin, getX(clip), getY(clip));
    }
}

function rise(clip, sink) {
    const vars = clip.vars;
    vars.motionZ += 0.04;
    if(sink && vars.posZ > 80) {
        vars.motionZ -= 2;
    }

    vars.motionZ *= 0.98;
}

function drift(clip) {
    const vars = clip.vars;
    vars.motionX *= 0.98;
    vars.motionY *= 0.98;
    vars.posZ += vars.motionZ;
    moveBy(clip, vars.motionX, vars.motionY);
}

function twinLayer(ctx, clip, onShow) {
    const g = state(ctx);
    const twin = clip.vars.twin;
    if(g.playerPosZ < clip.vars.posZ) {
        gotoAndStop(twin, "show");
        onShow?.(twin);

        return false;
    }

    gotoAndStop(twin, "hide");

    return g.playerPosZ - clip.vars.posZ < 5;
}

function playerCenterDistance(ctx, clip) {
    const player = ctx.engine.player();

    return distanceTo(ctx, getX(clip), getY(clip), getX(player) + 25, getY(player) + 25);
}

function bounceOff(ctx, clip) {
    state(ctx).playerMotionZ = 10;
    show(clip, "art", "pop");
}

function startBalloon(clip, extra) {
    stop(clip);
    resetTint(clip, 0);
    Object.assign(clip.vars, { posZ: -50, motionZ: 0, motionX: 0, motionY: 0 }, extra);
}

function addBalloonScripts(add) {
    add(["390:1"], (ctx, clip) => {
        clip.onEnterFrame = () => skyBubble(ctx, clip);
        startBalloon(clip);
    });
    add(["507:1"], (ctx, clip) => {
        clip.onEnterFrame = () => coinBalloon(ctx, clip);
        startBalloon(clip);
    });
    add(["523:1"], (ctx, clip) => {
        clip.onEnterFrame = () => arrowBalloon(ctx, clip);
        startBalloon(clip);
    });
    add(["410:1"], (ctx, clip) => {
        clip.onEnterFrame = () => skyBalloon(ctx, clip);
        startBalloon(clip, { popped: false });
        clip.vars.tinting = true;
        resetTint(clip.vars.twin, 0);
        if(clip.vars.twin != null) {
            clip.vars.twin.vars.tinting = true;
        }
    });
    add(["402:6"], (ctx, clip) => {
        const balloon = up(clip, 2);
        const master = balloon?.vars.master;
        if(master != null && master.vars.continous !== false) {
            master.vars.generateBalloon?.();
        }

        removeMovieClip(balloon);
    });
    add(["453:1"], (ctx, clip) => lightupBalloon(ctx, clip));
    add(["453:2", "269:2", "1382:3"], (ctx, clip) => {
        clip.onEnterFrame = null;
    });
    add(["429:77"], (ctx, clip) => {
        up(clip, 3).vars.currentState = "off";
        state(ctx).secretlightupballoonsON--;
        gotoAndStop(clip.parent, "off");
    });
    add(["467:1"], (ctx, clip) => {
        Object.assign(clip.vars, { motionY: 0, limitU: 150, float: true });
        clip.onEnterFrame = () => keyBalloon(ctx, clip);
    });
    add(["503:7"], (ctx) => {
        const g = state(ctx);
        const next = ["one", "two", "three"].find((name) => g[`coinballoon${name}Done`] === false);
        if(next != null) {
            ctx.engine.achievementUnlocked(`coinballoon${next}`, 0, 0);
        }
    });
    add(["317:38"], (ctx, clip) => {
        const balloon = up(clip, 2);
        ctx.engine.achievementUnlocked("balloonkeytreasure", getX(balloon), getY(balloon));
    });
}

function skyBubble(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    rise(clip, true);
    drift(clip);
    scaleTo(clip, vars.posZ + 50);
    syncTwin(clip, true);
    if(twinLayer(ctx, clip) && playerCenterDistanceRaw(ctx, clip) <= 100) {
        vars.motionZ += g.playerMotionZ * 2;
        pushAway(ctx, clip);
        g.playerMotionZ = 10;
        show(clip, "art", "bump");
    }

    balloonTint(ctx, clip);
}

function playerCenterDistanceRaw(ctx, clip) {
    const player = ctx.engine.player();

    return distanceTo(ctx, getX(clip), getY(clip), getX(player), getY(player));
}

function pushAway(ctx, clip) {
    const g = state(ctx);
    if(!(g.Distance > 10)) {
        return;
    }

    const player = ctx.engine.player();
    ctx.engine.findAngle(getX(player), getY(player), getX(clip), getY(clip));
    ctx.engine.findMotionFromAngle(g.Angle, g.Distance / 5);
    clip.vars.motionX += g.pushX;
    clip.vars.motionY += g.pushY;
}

function coinBalloon(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    rise(clip, true);
    followCheckpoints(ctx, clip);
    drift(clip);
    scaleTo(clip, vars.posZ + 50);
    syncTwin(clip, true);
    if(twinLayer(ctx, clip) && playerCenterDistance(ctx, clip) < 80) {
        bounceOff(ctx, clip);
    }

    balloonTint(ctx, clip);
}

function followCheckpoints(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const n = vars.checkpointN;
    if(![1, 2, 3, 4].includes(n)) {
        return;
    }

    const goalX = vars[`checkpoint${n}X`];
    const goalY = vars[`checkpoint${n}Y`];
    if(distanceTo(ctx, getX(clip), getY(clip), goalX, goalY) < 50) {
        vars.checkpointN = n === 4 ? 1 : n + 1;
        return;
    }

    ctx.engine.findAngle(getX(clip), getY(clip), goalX, goalY);
    ctx.engine.findMotionFromAngle(g.Angle, 0.04);
    vars.motionX += g.pushX;
    vars.motionY += g.pushY;
}

function arrowBalloon(ctx, clip) {
    const vars = clip.vars;
    rise(clip, true);
    vars.posZ += vars.motionZ;
    scaleTo(clip, vars.posZ + 50);
    syncTwin(clip, false);
    const level = twinLayer(ctx, clip, (twin) => show(twin, "art.art", vars.facingD));
    if(level && playerCenterDistance(ctx, clip) < 10) {
        bounceOff(ctx, clip);
    }

    balloonTint(ctx, clip);
}

function skyBalloon(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    rise(clip, false);
    vars.posZ += vars.motionZ;
    if(vars.popped === false && vars.posZ > 140 && random(2) === 0) {
        popBalloon(ctx, clip);
    }

    scaleTo(clip, vars.posZ + 50);
    syncTwin(clip, false);
    if(twinLayer(ctx, clip) && playerCenterDistance(ctx, clip) < 10) {
        bounceOff(ctx, clip);
        show(clip, "soundloud", "playsound");
    }

    const shade = Math.max(vars.posZ * -2 + 200, 0) || 0;
    const light = 200 - g.playerPosZ - shade;
    for(const target of [clip, vars.twin]) {
        if(target == null) {
            continue;
        }

        target.vars.tintLightG = light;
        target.vars.tintLight = light;
        ctx.engine.updateColor(target);
    }
}

function popBalloon(ctx, clip) {
    const twin = clip.vars.twin;
    clip.vars.popped = true;
    show(clip, "art", "pop");
    gotoAndStop(twin, "show");
    show(twin, "art", "pop");
    playByDistance(clip, POP_SOUNDS, playerCenterDistance(ctx, clip), gotoAndStop);
}

function lightupBalloon(ctx, clip) {
    const g = state(ctx);
    stop(clip);
    Object.assign(clip.vars, { currentState: "off", timeN: 0, nearplayer: false });
    if(!Number.isFinite(g.secretlightupballoonsON)) {
        g.secretlightupballoonsON = 0;
    }

    clip.onEnterFrame = () => {
        const vars = clip.vars;
        const player = ctx.engine.player();
        const near = distanceTo(ctx, getX(clip), getY(clip), getX(player) + 25, getY(player) + 25);
        const nearBottom = distanceTo(ctx, getX(clip), getY(clip) + 60, getX(player) + 25, getY(player) + 25);
        if(near < 40 || nearBottom < 40) {
            touchLightup(ctx, clip);
        }

        if(!(near < 40 || nearBottom < 40)) {
            vars.nearplayer = false;
        }

        lightupTimer(vars);
        show(clip, "art.art", vars.currentState);
    };
}

function touchLightup(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(vars.nearplayer !== false) {
        return;
    }

    vars.nearplayer = true;
    if(vars.currentState === "finished") {
        return;
    }

    if(vars.currentState === "off") {
        g.secretlightupballoonsON++;
        if(g.secretlightupballoonsON === 3) {
            ctx.engine.achievementUnlocked("lightupballoons", getX(clip) - 25, getY(clip) - 25);
        }
    }

    vars.currentState = "on";
    show(clip, "art", "bump");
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

function keyBalloon(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const player = ctx.engine.player();
    const over = getX(clip) > getX(player) && getX(clip) < getX(player) + 50;
    if(vars.float === true && over) {
        const balloon = named(clip, "art.art.balloon");
        if(distanceTo(ctx, getX(clip), getY(clip) + getY(balloon), getX(player) + 25, getY(player) + 10) < 60) {
            vars.motionY = Math.abs(vars.motionY) * -2 - 8;
            gotoAndStop(balloon, "still");
            gotoAndStop(balloon, "bump");
        }
    }

    if(vars.float === true) {
        vars.motionY += 0.1;
    }

    vars.motionY = Math.max(vars.motionY * 0.9, -20);
    setY(clip, getY(clip) + vars.motionY);
    if(getY(clip) < vars.limitU) {
        setY(clip, vars.limitU);
        vars.motionY = 0;
        vars.float = false;
        show(clip, "art", "pop");
        show(g.secretkeyhole, "art", "open");
    }

    if(getY(clip) > 1300) {
        removeMovieClip(clip);
    }
}

// tile and part art

function addTileArtScripts(add) {
    add(["25:1"], (ctx, clip) => {
        setRotation(clip, 90 * random(4));
        gotoAndStop(clip, random(5) + 1);
    });
    add(["59:33"], (ctx, clip) => {
        if(getXScale(up(clip, 3)) < 110) {
            gotoAndStop(clip, "stall");
            play(clip);
        }
    });
    add(["88:1", "166:1", "1487:1"], (ctx, clip) => gotoAndStop(clip, random(10) + 2));
    add(["1537:1", "1914:1", "2209:1"], (ctx, clip) => gotoAndPlay(clip, random(40) + 1));
    add(["239:1"], (ctx, clip) => {
        stop(clip);
        gotoAndStop(clip, random(20) + 1);
    });
    add(["2089:1"], (ctx, clip) => gotoAndStop(clip, random(3) + 1));
    add(["163:1"], (ctx, clip) => {
        clip.parent.vars.forcePlayerDetect = true;
    });
    add(["163:87"], (ctx, clip) => {
        clip.parent.vars.behaves = "ground";
    });
    add(["163:95"], (ctx, clip) => {
        clip.parent.vars.forcePlayerDetect = true;
        gotoAndStop(clip.parent, 15);
    });
    add(["269:1"], (ctx, clip) => {
        clip.onEnterFrame = () => {
            const tile = clip.parent;
            if(tile.vars.shark?.vars.eatenN > tile.vars.countN + 5) {
                tile.vars.behaves = "ground";
                gotoAndPlay(clip, 2);
            }
        };
        stop(clip);
    });
    add(["277:17"], (ctx, clip) => {
        const g = state(ctx);
        const tile = up(clip, 2);
        g.tilesCrackedN++;
        if(g.tilesCrackedN >= 21) {
            ctx.engine.achievementUnlocked("snapcracklepop", getX(tile), getY(tile));
        }

        gotoAndStop(tile, 2);
    });
    add(["1401:1", "1414:1", "1427:1", "1401:12", "1414:12", "1427:12"], (ctx, clip, key) => {
        clip.vars.ready = key.endsWith(":12");
    });
    add(["1466:19", "1475:23"], (ctx, clip) => {
        up(clip, 2).vars.octoState = "idle";
        gotoAndStop(clip.parent, "still");
    });
    add(["1531:1"], (ctx, clip) => plant(ctx, clip));
    add(["1955:2", "1982:2", "2009:2", "2028:2"], (ctx, clip) => {
        const shark = up(clip, 2);
        const target = shark.vars.target;
        gotoAndStop(target, 14);
        if(target != null) {
            target.vars.shark = shark;
            target.vars.countN = shark.vars.eatenN;
        }
    });
    add(Object.keys(SHARK_SWIMS).map((sprite) => `${sprite}:${SHARK_SWIM_FRAMES[sprite]}`), (ctx, clip, key) => {
        up(clip, 2).vars.swim = true;
        gotoAndStop(clip.parent, SHARK_SWIMS[spriteOf(key)]);
    });
    add(["2056:1", "2056:2", "2056:3", "2056:4", "2056:5", "2056:6", "2056:7", "2056:8"], (ctx, clip, key) => {
        const frame = Number(key.split(":")[1]);
        clip.vars.renderFalse = () => show(clip, "art", "hide");
        clip.vars.renderTrue = () => {
            show(clip, "art", "show");
            if(frame >= 5) {
                gotoAndPlay(named(clip, "art.art"), named(clip, "timeManager")?.frame);
            }
        };
        if(frame === 1) {
            stop(clip);
        }

        if(clip.parent.vars.render === false) {
            clip.vars.renderFalse();
        }
    });
}

function plant(ctx, clip) {
    const vars = clip.vars;
    const pick = random(30) + 2;
    vars.noPlant = pick > 11;
    gotoAndStop(named(clip, "art"), pick);
    vars.randomScale = random(80) + 21;
    const inner = named(clip, "art.art");
    scaleTo(inner, vars.randomScale);
    setRotation(inner, 90 * random(4));
    vars.currentRes = "high";
    clip.onEnterFrame = () => {
        if(vars.noPlant !== false) {
            return;
        }

        const scale = vars.randomScale * (getXScale(up(clip, 3)) / 100);
        const res = scale > 90 ? "high" : scale > 50 ? "low" : "crap";
        if(vars.currentRes !== res) {
            show(clip, "art.art", `${res}res`);
            vars.currentRes = res;
        }
    };
}

// temple pipes, turrets and bats

function addTempleArtScripts(add) {
    const waterArts = [1659, 1666, 1671, 1677, 1682, 1687, 1692, 1697];
    add(waterArts.map((sprite) => `${sprite}:17`).concat(["1705:46", "1715:105", "1717:105"]), (ctx, clip) => {
        up(clip, 2)?.vars.sendWater?.();
    });
    add(["1660:1", "1667:1", "1672:1", "1678:1", "1683:1", "1688:1", "1693:1", "1698:1", "1706:1"], (ctx, clip) => {
        stop(clip);
        clip.onEnterFrame = null;
    });
    add(["1660:2", "1667:2", "1672:2", "1678:2", "1683:2", "1688:2", "1693:2", "1698:2", "1706:2", "1716:2", "1718:2"], (ctx, clip) => {
        clip.onEnterFrame = () => {
            for(let i = 0; i < clip.vars.speedBoost; i++) {
                nextFrame(named(clip, "art"));
            }
        };
    });
    add(["1715:1", "1715:93", "1717:1", "1717:93", "1715:37", "1717:37"], (ctx, clip, key) => {
        up(clip, 2).vars.blasting = key.endsWith(":37");
    });
    add(["1716:1", "1718:1"], (ctx, clip) => {
        stop(clip);
        clip.parent.vars.blasting = false;
        clip.onEnterFrame = null;
    });
    add(["1715:29", "1717:29"], (ctx, clip, key) => {
        const pipe = up(clip, 2);
        const player = ctx.engine.player();
        const offset = key === "1715:29" ? 100 : -100;
        const dist = distanceTo(ctx, getX(pipe), getY(pipe) + offset, getX(player), getY(player));
        playByDistance(pipe, BLAST_SOUNDS, dist, gotoAndPlay);
    });
    add(["1732:36"], (ctx, clip) => {
        up(clip, 2).vars.halfcharge = true;
    });
    add(["1732:37", "1732:43", "1732:49", "1732:55"], (ctx, clip) => {
        up(clip, 2).vars.tintLight = 0;
    });
    add(["1732:61"], (ctx, clip) => {
        up(clip, 2).vars.fullcharge = true;
        stop(clip);
    });
    add(["1741:5"], (ctx, clip) => fireSnowball(ctx, clip));
    add(["1741:25"], (ctx, clip) => {
        Object.assign(up(clip, 2).vars, { looking: false, turretActivated: false, fullcharge: false, halfcharge: false });
        gotoAndStop(clip.parent, "still");
    });
    add(["1756:16"], (ctx, clip) => turretDestroyed(ctx, clip));
    add(["1757:5"], (ctx, clip) => {
        const g = state(ctx);
        g.scoreN += 50;
        g.pts = "+ 50";
        ctx.engine.showPoints(getX(clip.parent) + 25, getY(clip.parent) + 25);
    });
    add(["1848:9"], (ctx, clip) => up(clip, 2).vars.attack?.());
    add(["1848:15"], (ctx, clip) => {
        up(clip, 2).vars.roaming = true;
        gotoAndStop(clip.parent, "fly");
    });
    add(["1888:8"], (ctx, clip) => {
        up(clip, 2).vars.readytoGrab = true;
        gotoAndStop(clip.parent, "fly");
    });
    add(["1903:3"], (ctx, clip) => bagCollected(ctx, clip));
    add(["2087:1"], (ctx, clip) => snowball(ctx, clip));
    add(["2259:1"], (ctx, clip) => bat(ctx, clip));
}

function fireSnowball(ctx, clip) {
    const g = state(ctx);
    const turretClip = up(clip, 2);
    const gun = clip.parent;
    g.snowballN++;
    if(g.snowballN > 200) {
        g.snowballN = 100;
    }

    const idx = g.snowballN;
    const ball = attachMovie(named(ctx.engine.holder(), "particles"), "snowball", `snowball${idx}`, idx);
    placeAt(ball, getX(turretClip) + 25, getY(turretClip) + 25);
    ctx.engine.findMotionFromAngle(getRotation(gun), 3);
    moveBy(ball, g.pushX * 10, g.pushY * 10);
    setRotation(ball, getRotation(gun));
    ctx.engine.findMotionFromAngle(getRotation(gun), 3 + turretClip.vars.speedBoost);
    if(ball != null) {
        Object.assign(ball.vars, { boss: turretClip, motionX: g.pushX, motionY: g.pushY });
    }

    turretClip.vars.tintLight = 0;
}

function turretDestroyed(ctx, clip) {
    const g = state(ctx);
    const turretClip = up(clip, 2);
    g.turretsDestroyedN++;
    const goal = TURRET_GOALS[g.turretsDestroyedN];
    if(goal != null && g[goal[0]] === false) {
        ctx.engine.achievementUnlocked(goal[1], getX(turretClip), getY(turretClip));
    }

    removeMovieClip(turretClip);
}

function bagCollected(ctx, clip) {
    const g = state(ctx);
    const bag = clip.parent;
    bag.vars.tintLightG = 0;
    if(g.theme !== "temple") {
        return;
    }

    if(g.levelN === 1 && LEAPS[bag.vars.bagN] != null) {
        ctx.engine.achievementUnlocked(LEAPS[bag.vars.bagN]);
        return;
    }

    const next = ["one", "two", "three"].find((name) => g[`runforgold${name}Done`] === false);
    if(g.levelN === 2 && next != null) {
        ctx.engine.achievementUnlocked(`runforgold${next}`);
    }
}

function snowball(ctx, clip) {
    stop(clip);
    resetTint(clip, 0);
    Object.assign(clip.vars, { motionZ: 10, posZ: 100, alive: true });
    clip.onEnterFrame = () => {
        const vars = clip.vars;
        if(vars.alive === true) {
            snowballHits(ctx, clip);
        }

        vars.motionZ *= 0.98;
        vars.motionZ -= vars.posZ > 100 ? 0.2 : 0.02;
        moveBy(clip, vars.motionX, vars.motionY);
        vars.posZ += vars.motionZ;
        scaleTo(clip, vars.posZ);
        if(vars.posZ < 10) {
            removeMovieClip(clip);
        }
    };
}

function splatBack(clip) {
    show(clip, "art", "splat");
    clip.vars.alive = false;
    clip.vars.motionX *= -1;
    clip.vars.motionY *= -1;
}

function snowballHits(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const gameplay = ctx.engine.holder();
    const cell = `t_${tileCol(g, getX(clip))}_${tileCol(g, getY(clip))}`;
    const tile = named(gameplay, `environment.tiles.${cell}`);
    if(tile?.vars.stopSnowballs === true) {
        splatBack(clip);
    }

    if(vars.posZ < 100 && tile?.vars.behaves === "ground") {
        vars.posZ = 100;
        vars.motionZ = Math.abs(vars.motionZ) * 1.2;
    }

    if(g.playerState === "still" || g.playerState === "land") {
        knockPlayer(ctx, clip);
    }

    const part = named(gameplay, `environment.parts.${cell}`);
    if(part?.vars.behaves === "cannon" && part !== vars.boss) {
        part.vars.damageTaken += 3;
        show(part, "turret", "shudder");
        splatBack(clip);
    }
}

function knockPlayer(ctx, clip) {
    const g = state(ctx);
    const player = ctx.engine.player();
    if(distanceTo(ctx, getX(clip), getY(clip), getX(player) + 25, getY(player) + 25) >= 25) {
        return;
    }

    show(clip, "art", "splat");
    clip.vars.alive = false;
    ctx.engine.findMotionFromAngle(getRotation(clip), 50);
    const col = tileCol(g, getX(player) + g.pushX + 25);
    const row = tileCol(g, getY(player) + g.pushY + 25);
    if(named(ctx.engine.holder(), `environment.tiles.t_${col}_${row}`)?.vars.behaves !== "wall") {
        moveBy(player, g.pushX, g.pushY);
        ctx.engine.centerOnTile();
    }

    g.playerReady = false;
    show(player, "art", "land");
    ctx.engine.waterCheck();
}

// bats

function bat(ctx, clip) {
    const g = state(ctx);
    const player = ctx.engine.player();
    Object.assign(clip.vars, {
        startX: getX(clip),
        startY: getY(clip),
        goalX: getX(player),
        goalY: getY(player),
        motionX: 0,
        motionY: 0,
        roaming: true,
        targetPlayer: true,
        grabPlayer: false,
        ignorePlayer: false,
        readytoGrab: true,
        speedBoost: g[`platformSpeed${g.levelN}`] / 2,
        beenUsed: false
    });
    clip.vars.attack = () => batAttack(ctx, clip);
    clip.onEnterFrame = () => batFrame(ctx, clip);
}

function batGoal(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const first = distanceTo(ctx, getX(clip), getY(clip), g.launchpad1X, g.launchpad1Y);
    const second = distanceTo(ctx, getX(clip), getY(clip), g.launchpad2X, g.launchpad2Y);
    const pads = first > second ? [1, 2] : [2, 1];
    vars.goalX = g[`launchpad${pads[0]}X`];
    vars.goalY = g[`launchpad${pads[0]}Y`];
    vars.otherX = g[`launchpad${pads[1]}X`];
    vars.otherY = g[`launchpad${pads[1]}Y`];
}

function canGrab(ctx) {
    const g = state(ctx);

    return ctx.engine.player()?.vars.grabbed !== true && g.levelDone === false;
}

function batAttack(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const player = ctx.engine.player();
    if(vars.ignorePlayer !== false || distanceTo(ctx, getX(clip), getY(clip), getX(player) + 25, getY(player)) >= 40) {
        return;
    }

    if(!canGrab(ctx) || g.launchpadActive !== true) {
        return;
    }

    show(clip, "art", "grab");
    g.playerReady = false;
    show(player, "art", "hide");
    player.vars.grabbed = true;
    Object.assign(vars, { grabPlayer: true, roaming: true, readytoGrab: false, motionX: 0, motionY: 0, beenUsed: true });
    g.launchpadActive = false;
    showCarried(g, named(clip, "art.penguin.art"), "showdown", false);
    batGoal(ctx, clip);
}

function batFrame(ctx, clip) {
    const vars = clip.vars;
    if(vars.roaming === true) {
        batRoam(ctx, clip);
    }

    vars.motionX *= 0.98 - vars.speedBoost / 100;
    vars.motionY *= 0.98 - vars.speedBoost / 100;
    moveBy(clip, vars.motionX * vars.speedBoost, vars.motionY * vars.speedBoost);
}

function batRoam(ctx, clip) {
    const vars = clip.vars;
    vars.goalDistance = distanceTo(ctx, vars.goalX, vars.goalY, getX(clip) + 25, getY(clip) + 25);
    if(vars.goalDistance < 80) {
        batArrive(ctx, clip);
    }

    if(!(vars.goalDistance < 80)) {
        batTarget(ctx, clip);
        batSteer(ctx, clip);
    }

    batDive(ctx, clip);
    if(vars.grabPlayer === true) {
        batCarry(ctx, clip);
    }
}

function batArrive(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const player = ctx.engine.player();
    batGoal(ctx, clip);
    vars.ignorePlayer = false;
    if(vars.grabPlayer !== true) {
        return;
    }

    show(clip, "art", "bump");
    vars.grabPlayer = false;
    player.vars.grabbed = false;
    show(player, "art", "land");
    placeAt(player, Math.floor(vars.otherX / g.tileSize) * g.tileSize, Math.floor(vars.otherY / g.tileSize) * g.tileSize);
    vars.ignorePlayer = true;
}

function batTarget(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(vars.targetPlayer === false) {
        const keen = vars.ignorePlayer === false && vars.goalDistance < 500 && g.launchpadActive === true;
        if(keen && canGrab(ctx) && vars.beenUsed === false) {
            vars.targetPlayer = true;
        }

        return;
    }

    if(vars.targetPlayer !== true) {
        return;
    }

    if(g.launchpadActive === false || !canGrab(ctx)) {
        vars.targetPlayer = false;
    }
}

function batSteer(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const player = ctx.engine.player();
    if(vars.targetPlayer !== true && vars.targetPlayer !== false) {
        return;
    }

    if(vars.targetPlayer === false) {
        ctx.engine.findAngle(getX(clip) + 25, getY(clip) + 25, vars.goalX, vars.goalY);
    }

    if(vars.targetPlayer === true) {
        ctx.engine.findAngle(getX(clip), getY(clip), getX(player) + 25, getY(player));
    }

    ctx.engine.findMotionFromAngle(g.Angle, 0.1);
    vars.motionX += g.pushX;
    vars.motionY += g.pushY;
}

function batDive(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(vars.grabPlayer !== false || vars.readytoGrab !== true || !canGrab(ctx) || vars.ignorePlayer !== false) {
        return;
    }

    const player = ctx.engine.player();
    const dist = distanceTo(ctx, getX(clip), getY(clip), getX(player), getY(player));
    if(dist < 30 && g.launchpadActive === true && vars.beenUsed === false) {
        show(clip, "art", "dive");
        vars.motionX *= 0.2;
        vars.motionY *= 0.2;
        vars.roaming = false;

        return;
    }

    if(dist > 500 && g.playerReady === true) {
        removeMovieClip(clip);
    }
}

function batCarry(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    const keys = ctx.scene.keys;
    placeAt(ctx.engine.player(), getX(clip), getY(clip));
    if(keys[37].isDown) {
        show(clip, "art.penguin", "left");
        vars.motionX -= 0.4;
    }

    if(!keys[37].isDown && keys[39].isDown) {
        show(clip, "art.penguin", "right");
        vars.motionX += 0.4;
    }

    if(keys[38].isDown) {
        vars.motionY -= 0.1;
    }

    if(!keys[38].isDown && keys[40].isDown) {
        vars.motionY += 0.1;
    }

    showCarried(g, named(clip, "art.penguin.art"), "showdown", false);
    batWall(ctx, clip, tileCol(g, getX(clip), 15), tileCol(g, getY(clip), 15));
    batWall(ctx, clip, tileCol(g, getX(clip), -15), tileCol(g, getY(clip), 15));
}

function tileBehaves(ctx, col, row) {
    return named(ctx.engine.holder(), `environment.tiles.t_${col}_${row}`)?.vars.behaves;
}

function landFrom(ctx, behaves) {
    show(ctx.engine.player(), "art", behaves === "water" ? "fallwater" : "land");
}

function batWall(ctx, clip, col, row) {
    const g = state(ctx);
    const vars = clip.vars;
    const blocked = g.puffleSavedGoal === 3 && getX(clip) < 330 && getY(clip) < 600;
    if(tileBehaves(ctx, col, row) !== "wall" && !blocked) {
        return;
    }

    const player = ctx.engine.player();
    show(clip, "art", "bump");
    moveBy(player, -vars.motionX, -vars.motionY);
    const oldX = vars.motionX;
    const oldY = vars.motionY;
    vars.motionX *= -2;
    vars.motionY *= -2;
    vars.grabPlayer = false;
    player.vars.grabbed = false;
    placeAt(player, tileCol(g, getX(player), g.tileSize / 2) * g.tileSize, tileCol(g, getY(player), g.tileSize / 2) * g.tileSize);
    const pcol = tileCol(g, getX(player), 25);
    const prow = tileCol(g, getY(player), 25);
    const behaves = tileBehaves(ctx, pcol, prow);
    if(behaves !== "wall") {
        landFrom(ctx, behaves);
        return;
    }

    vars.wallchecking = true;
    const facing = batFacing(oldX, oldY);
    ctx.engine.holder().vars.playerDirection = facing;
    for(const dir of BAT_ESCAPES[facing]) {
        if(vars.wallchecking === true) {
            batEscape(ctx, clip, pcol, prow, dir);
        }
    }

    show(player, "art", "land");
}

function batFacing(motionX, motionY) {
    if(Math.abs(motionX) > Math.abs(motionY)) {
        return motionX > 0 ? "right" : "left";
    }

    return motionY > 0 ? "down" : "up";
}

function batEscape(ctx, clip, col, row, dir) {
    const [dx, dy] = STEPS[dir];
    const behaves = tileBehaves(ctx, col + dx, row + dy);
    if(behaves === "wall") {
        return;
    }

    moveBy(ctx.engine.player(), dx * 50, dy * 50);
    clip.vars.wallchecking = false;
    landFrom(ctx, behaves);
}

// effects and particles

function addEffectScripts(add) {
    add(["328:19", "359:20", "452:13", "2090:50"], (ctx, clip) => removeMovieClip(clip.parent));
    add(["465:6", "503:76", "519:6", "1574:16", "1902:11", "2085:9"], (ctx, clip) => removeMovieClip(up(clip, 2)));
    add(["336:8", "527:12", "529:126", "636:25", "638:243", "639:243", "640:243", "2243:34"], (ctx, clip) => removeMovieClip(clip));
    add(["2090:10", "2090:20", "2090:30", "2090:40"], (ctx, clip) => {
        if(random(5) === 1) {
            removeMovieClip(clip.parent);
        }
    });
    add(["329:1"], (ctx, clip) => {
        clip.onEnterFrame = () => {
            clip.vars.motionX *= 0.98;
            clip.vars.motionY *= 0.98;
            moveBy(clip, clip.vars.motionX, clip.vars.motionY);
        };
        stop(clip);
    });
    add(["2091:1"], (ctx, clip) => {
        clip.onEnterFrame = () => moveBy(clip, clip.vars.motionX, clip.vars.motionY);
        stop(clip);
    });
    add(["339:1"], (ctx, clip) => {
        clip.onEnterFrame = () => snowflake(ctx, clip);
        stop(clip);
    });
}

function snowflake(ctx, clip) {
    const g = state(ctx);
    const vars = clip.vars;
    if(distanceTo(ctx, getX(clip), getY(clip), vars.targetX, vars.targetY) > 100) {
        ctx.engine.findAngle(getX(clip), getY(clip), vars.targetX, vars.targetY);
        ctx.engine.findMotionFromAngle(g.Angle, 0.4);
        vars.motionX += g.pushX;
        vars.motionY += g.pushY;
    }

    if(!(g.Distance > 100)) {
        vars.targetX = random(vars.spreadX) + 1;
        vars.targetY = random(vars.spreadY) + 1;
    }

    vars.motionX = (vars.motionX + 1) * 0.8;
    vars.motionY = (vars.motionY + 1) * 0.8;
    moveBy(clip, vars.motionX, vars.motionY);
    if(getX(clip) > vars.spreadX) {
        setX(clip, 0);
        return;
    }

    if(getY(clip) > vars.spreadY) {
        setY(clip, 0);
    }
}
