import { random } from "../movie/moviePlayer.js";
import { moveBy, state, STEPS, tileCol, up } from "./pufflerescueClips.js";
import { depositPuffles, groundPuffle, homeTile, pickupPuffle, SECRET_EXIT } from "./pufflerescueHome.js";
import { cellCheckpoint, distanceToPlayer, numberOr, setVars, speedOf, swapRes } from "./pufflerescueTileHelper.js";

const FAN_SOUNDS = [
    { closerThan: 1, sound: "snd100" },
    { closerThan: 75, sound: "snd75" },
    { closerThan: 150, sound: "snd50" },
    { closerThan: 300, sound: "snd25" }
];

const OCTOPUS_LOOKS = ["right", "downright", "down", "downleft", "left"];
const DEGREES_PER_LOOK = 45;

const BALLOON_DIRECTIONS = [
    STEPS.up,
    STEPS.down,
    STEPS.left,
    STEPS.right,
    { x: -1, y: -1 },
    { x: 1, y: -1 },
    { x: -1, y: 1 },
    { x: 1, y: 1 }
];

export function addVolcanoTiles(add) {
    add("volcanoTile", ["ground"], (context, clip) => {
        setVars(clip, { behaves: "ground", unstable: false });
        clip.child("art")?.gotoAndPlay(random(40) + 1);
    });
    add("volcanoTile", ["strongDraught"], (context, clip) => setVars(clip, { behaves: "ground", gravity: "down" }));
    add("volcanoTile", ["home"], (context, clip) => {
        homeTile(context, clip, "volcanoe");
        setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true, finishpoint: true });
    });
    add("volcanoTile", ["still"], (context, clip) => setVars(clip, { behaves: "ground", gravity: "still" }));
    add("volcanoTile", ["fan"], (context, clip) => {
        clip.onEnterFrame = () => fanFrame(context, clip);
        clip.vars.onEnterTile = () => clip.vars.sndcurrent?.gotoAndPlay("playsound");
        setVars(clip, { behaves: "ground", gravity: "up", currentRes: "high" });
    });
    add("volcanoTile", ["fanEdge"], (context, clip) => {
        clip.vars.onEnterTile = () => {};
        setVars(clip, { behaves: "ground", gravity: "weakup" });
        clip.child("art")?.gotoAndPlay(random(21) + 1);
        clip.onEnterFrame = null;
    });
    add("volcanoTile", ["lightDraught"], (context, clip) => {
        setVars(clip, { behaves: "ground", gravity: "weakup" });
        clip.child("art")?.gotoAndPlay(random(21) + 1);
    });
    add("volcanoTile", ["cloud"], (context, clip) => setVars(clip, { behaves: "wall", gravity: "cloudwall" }));
    add("volcanoTile", ["checkpoint"], (context, clip) => setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true }));
    add("volcanoTile", ["secretExit"], (context, clip) => {
        clip.vars.onEnterTile = () => depositPuffles(context, clip, SECRET_EXIT);
        setVars(clip, { behaves: "ground", gravity: "still", unstable: false, checkpoint: true });
    });
}

function fanFrame(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    const distance = distanceToPlayer(context, clip) + Math.round(Math.abs(game.playerPosZ - 100)) * 5;
    const entry = FAN_SOUNDS.find(({ closerThan }) => distance < closerThan);
    if(entry == null) {
        vars.cliprunning?.gotoAndStop("off");
        vars.cliprunning = null;
    }

    const sound = entry == null ? null : clip.child(entry.sound);
    if(entry != null && vars.cliprunning !== sound) {
        vars.cliprunning?.gotoAndStop("off");
        vars.cliprunning = sound;
        sound?.gotoAndStop("playsound");
    }

    swapRes(clip, [clip.child("art.fan.art"), clip.child("art.art")], up(clip, 2)?.scaleX * 100, 110, 90);
}

export function addVolcanoParts(add) {
    add("volcanoPart", ["balloonMaker"], (context, clip) => {
        clip.vars.generateBalloon = (offsetX, offsetY, offsetD, continous) => generateBalloon(context, clip, offsetX, offsetY, offsetD, continous);
        clip.stop();
    });
    add("volcanoPart", ["octopus"], (context, clip) => octopus(context, clip));
    add("volcanoPart", ["balloonTimer"], (context, clip) => {
        setVars(clip, { waitN: random(100), started: false });
        clip.onEnterFrame = () => {
            if(clip.vars.started !== false) {
                return;
            }

            if(clip.vars.waitN > 0) {
                clip.vars.waitN--;
                return;
            }

            clip.vars.started = true;
            clip.vars.generateBalloon();
        };
    });
    add("volcanoPart", ["kraken"], (context, clip) => {
        setVars(clip, { activated: false, krakenGone: false, frameCount: 0, bubbleN: 0 });
        clip.onEnterFrame = () => krakenFrame(context, clip);
    });
    add("volcanoPart", ["balloonCheckpoint"], (context, clip) => {
        const game = state(context);
        [game.specialCheckPointX, game.specialCheckPointY] = cellCheckpoint(context, clip);
    });
    add("volcanoPart", ["puffleBalloon"], (context, clip) => puffleBalloon(context, clip));
    add("volcanoPart", ["puffle"], (context, clip) => {
        clip.vars.render = true;
        clip.onEnterFrame = () => groundPuffle(context, clip, { visiblePart: 30, multiplier: 3, hover: true });
    });

    for(const part of ["volcanoPart", "snowPart"]) {
        add(part, ["pointsUp"], (context, clip) => setVars(clip, { moveDirection: "up" }));
        add(part, ["pointsDown"], (context, clip) => setVars(clip, { moveDirection: "down" }));
        add(part, ["pointsLeft"], (context, clip) => setVars(clip, { moveDirection: "left" }));
        add(part, ["pointsRight"], (context, clip) => setVars(clip, { moveDirection: "right" }));
    }
}

function generateBalloon(context, clip, offsetX, offsetY, offsetD, continous) {
    const depth = clip.layer + numberOr(offsetD);
    const x = clip.x + 25 + numberOr(offsetX);
    const y = clip.y + 25 + numberOr(offsetY);
    const balloon = clip.parent?.attach("skyballoon", `skyballoon${depth}`, depth + 1000);
    const twinHolder = context.engine.holder()?.child("aboveHolder.balloonHolder");
    const twin = twinHolder?.attach("skyballoontwin", `twin${depth}`, depth);
    const direction = BALLOON_DIRECTIONS[Math.floor(random(101) / 10)] ?? { x: 0, y: 0 };
    for(const target of [balloon, twin]) {
        target.setPosition(x + direction.x * 50, y + direction.y * 50);
        target.setScale(0);
    }

    if(balloon == null) {
        return;
    }

    balloon.vars.master = clip;
    clip.vars.continous = continous;
    balloon.vars.twin = twin;
}

function krakenFrame(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    if(vars.activated === false) {
        if(game.pufflePoints === 1) {
            vars.activated = true;
            const kraken = context.engine.holder()?.child("environment.bottombit")?.attach("kraken", "krakensquid", 1);
            vars.kraken = kraken;
            kraken.setPosition(clip.x, clip.y);
            kraken?.gotoAndStop("show");
        }

        return;
    }

    if(vars.krakenGone !== false) {
        return;
    }

    const kraken = vars.kraken;
    kraken?.setY(kraken?.y - 3);
    kraken.setScale(Math.round(kraken?.y / 10) / 100);
    if(kraken?.y <= 100) {
        kraken?.gotoAndStop("gone");
        vars.krakenGone = true;

        return;
    }

    vars.frameCount++;
    if(vars.frameCount >= 50) {
        vars.frameCount = 0;
        vars.bubbleN++;
        generateBalloon(context, clip, kraken?.x - clip.x, kraken?.y - clip.y, vars.bubbleN, false);
    }
}

function octopus(context, clip) {
    const game = state(context);
    const max = { 1: 19, 2: 17 }[game.levelN];
    setVars(clip, { octoState: "idle", floatDirection: "right", dN: clip.layer, speed: speedOf(game) });
    if(clip.vars.speed < 16 && clip.vars.speed > max) {
        clip.vars.speed = max;
    }

    clip.onEnterFrame = () => {
        octoSteer(context, clip);
        octoMove(clip);
        octoAttack(context, clip);
        octoFace(context, clip);
        octoRes(clip);
    };
}

function octoSteer(context, clip) {
    const game = state(context);
    const step = STEPS[clip.vars.floatDirection];
    const column = tileCol(game, clip.x + 25 - step.x * 25);
    const row = tileCol(game, clip.y + 25 - step.y * 25);
    const marker = context.engine.holder()?.child(`environment.parts.t_${column}_${row}`);
    const direction = marker?.vars.moveDirection;
    if(STEPS[direction] == null) {
        return;
    }

    if(clip.vars.floatDirection !== direction) {
        clip.setPosition(marker?.x, marker?.y);
        clip.vars.floatDirection = direction;
    }
}

function octoMove(clip) {
    const vars = clip.vars;
    const step = STEPS[vars.floatDirection];
    moveBy(clip, step.x * vars.speed, step.y * vars.speed);
    const art = clip.child("art");
    if(art != null && step.x !== 0 && vars.octoState !== "attack") {
        art.scaleX = step.x;
    }
}

function octoAttack(context, clip) {
    const game = state(context);
    const player = context.engine.player();
    context.engine.findDistance(player?.x + 25, player?.y + 25, clip.x + 25, clip.y + 25);
    if(game.playerAbove !== false || game.platformPause !== false) {
        return;
    }

    if(game.Distance < 80) {
        grabbedByOcto(context, clip);
        return;
    }

    if(game.Distance < 160 && clip.vars.octoState !== "charging") {
        clip.vars.octoState = "charging";
        clip.child("art")?.gotoAndStop("charge");
    }
}

function grabbedByOcto(context, clip) {
    const game = state(context);
    const player = context.engine.player();
    game.playerPosZ = 100;
    game.playerMotionZ = 0;
    game.playerReady = false;
    player?.child("art")?.setAngle(0);
    game.playerDirection = "up";
    player.child("art")?.gotoAndStop("fallwater");
    game.platformPause = true;
    game.playerRiding = false;
    clip.child("art")?.gotoAndStop("kapow");
    context.engine.findAngle(clip.x + 25, clip.y + 25, player?.x + 25, player?.y + 25);
    clip.vars.octoState = "attack";
    clip.child("art").scaleX = clip.x > player?.x ? -1 : 1;
}

function octoFace(context, clip) {
    if(clip.vars.octoState !== "charging") {
        return;
    }

    const game = state(context);
    const player = context.engine.player();
    context.engine.findAngle(clip.x + 25, clip.y + 25, player?.x + 25, player?.y + 25);
    const turn = Math.round(Math.abs(game.Angle) / DEGREES_PER_LOOK);
    const facingRight = clip.child("art").scaleX === 1;
    const look = OCTOPUS_LOOKS[facingRight ? turn : OCTOPUS_LOOKS.length - 1 - turn];
    if(look == null) {
        return;
    }

    clip.child("art.art.octoface")?.gotoAndStop(game.Angle < 0 ? look.replace("down", "up") : look);
}

function octoRes(clip) {
    if(clip.vars.octoState !== "idle" || clip.child("art.art.art")?.vars.ready !== true) {
        return;
    }

    swapRes(clip, [clip.child("art.art")], up(clip, 2)?.scaleX * 100, 110, 90);
}

function puffleBalloon(context, clip) {
    const game = state(context);
    game.balloonList.push(clip);
    setVars(clip, {
        posZ: 100,
        startX: clip.x,
        startY: clip.y,
        goalX: clip.x,
        goalY: clip.y,
        motionX: 0,
        motionY: 0,
        collected: false,
        speed: speedOf(game) / 20
    });
    clip.onEnterFrame = () => {
        if(clip.vars.collected === false) {
            wanderBalloon(context, clip);
            catchBalloon(context, clip);
        }
    };
}

function wanderBalloon(context, clip) {
    const game = state(context);
    const vars = clip.vars;
    context.engine.findDistance(clip.x, clip.y, vars.goalX, vars.goalY);
    if(game.Distance > 100) {
        context.engine.findAngle(clip.x, clip.y, vars.goalX, vars.goalY);
        context.engine.findMotionFromAngle(game.Angle, vars.speed);
        vars.motionX += game.pushX;
        vars.motionY += game.pushY;
    }

    if(!(game.Distance > 100)) {
        vars.goalX = vars.startX + random(1001) - 500;
        vars.goalY = vars.startY + random(1001) - 500;
    }

    vars.motionX *= 0.9;
    vars.motionY *= 0.9;
    clip.x += vars.motionX;
    clip.y += vars.motionY;
}

function catchBalloon(context, clip) {
    const game = state(context);
    if(!(game.playerPosZ > 109 && game.playerPosZ < 115) || distanceToPlayer(context, clip, 25) >= 80) {
        return;
    }

    game.playerMotionZ = 10;
    clip.child("balloon")?.gotoAndStop("pop");
    pickupPuffle(context, clip, 3, game.specialCheckPointX, game.specialCheckPointY);
    clip.child("puffle")?.gotoAndStop("hide");
    clip.vars.collected = true;
}
