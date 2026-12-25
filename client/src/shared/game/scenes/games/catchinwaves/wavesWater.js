import { getClip } from "../timeline/player/missingClip.js";
import { hitTestClip, hitTestPoint } from "../timeline/player/timelineHits.js";
import { random, STAMPS } from "./wavesHelper.js";
import { earnStamp } from "../../../minigames/gameStamps.js";

export const SURFACES = [
    { name: "watersurface", driftSpeed: 1, riseSpeed: 0.5 },
    { name: "watersurface2", driftSpeed: 1.5, riseSpeed: 1 },
    { name: "watersurface3", driftSpeed: 2, riseSpeed: 1.5 },
    { name: "watersurface4", driftSpeed: 3, riseSpeed: 2 }
];

export const CLIPS_ON_WATER = [
    "puffle",
    "playerswake.ripples",
    ...SURFACES.map(({ name }) => name),
    "map.water",
    "hazard",
    "hazard2",
    "playerswake.popup",
    "playerswake.popuppuffle"
];

const WEATHER = {
    storm: showStorm,
    stormPassing: endStorm,
    roughWater: (game) => showWater(game, "angry"),
    calmWater: (game) => showWater(game, "show"),
    iceStorm: showIceStorm,
    iceStormPassing: endIceStorm
};

export function raiseWave(game) {
    if(game.waveOffsetDirection == "up" && game.waveOffset > -10) {
        moveSurfaces(game, -1);
        return;
    }

    if(game.waveOffsetDirection == "up") {
        game.waveOffsetDirection = "down";
        return;
    }

    if(game.waveOffsetDirection == "down" && game.waveOffset < 0) {
        moveSurfaces(game, 1);
        return;
    }

    if(game.waveOffsetDirection == "down") {
        game.waveOffsetDirection = "up";
    }
}

function moveSurfaces(game, direction) {
    game.waveOffset += 0.5 * direction;
    for(const { name, riseSpeed } of SURFACES) {
        getClip(game.root, name).y += riseSpeed * direction;
    }
}

export function loopWaterSurface(game) {
    for(const { name } of SURFACES) {
        const surface = getClip(game.root, name);
        if(surface.x < -800) {
            surface.x += 800;
            continue;
        }

        if(surface.x > 0) {
            surface.x -= 800;
        }
    }
}

export function pullAhead(game) {
    const player = getClip(game.root, "player");
    const wave = getClip(game.root, "wave");
    if(!(game.playerY > 0 && game.onWater == true && game.lastPlayerY < player.y)) {
        wave.x -= (game.playerX - 20) / 10;
        return;
    }

    const pull = game.playerY + (game.playerX - 20) / 10;
    wave.x -= pull;
    if(game.sharkAttack == true) {
        getClip(game.root, "shark").x -= pull;
    }

    if(game.puffleOnwater == true) {
        game.puffleX -= (game.playerY + (game.playerX - 20) / 8) / 20;
    }
}

function perspectiveOf(game, node) {
    const water = getClip(game.root, "map.water");
    const scale = Math.min(2, Math.max(1, (node.y - water.y + 200 - game.baseOffset) / 400));
    node.scaleX = scale;
    node.scaleY = scale;
}

export function scalePlayer(game) {
    perspectiveOf(game, getClip(game.root, "player"));
}

export function scalePuffle(game) {
    const puffle = getClip(game.root, "puffle");
    if(puffle.removed) {
        return;
    }

    perspectiveOf(game, puffle);
}

function ripplePair(ripples, index) {
    return getClip(ripples, "ripple" + index);
}

export function placeRipples(game) {
    const ripples = getClip(game.root, "playerswake.ripples");
    const player = getClip(game.root, "player");
    if(ripples.removed) {
        return;
    }

    const ripple = ripples.attach("ripple", "ripple" + game.rippleIndex, game.rippleIndex);
    ripple.x = -ripples.x + player.x;
    ripple.y = -ripples.y + player.y;
    getClip(ripple, "ripple.waketop").gotoAndPlay(game.rippleFrame * 2);
    getClip(ripple, "ripple.wakebottom").gotoAndPlay(game.rippleFrame * 2);
    game.rippleFrame = game.rippleFrame < 6 ? game.rippleFrame + 2 : 1;
    if(ripplePair(ripples, game.rippleIndex + 1).x == 0 || game.playerSpeed < 3) {
        ripple.gotoAndStop("gone");
    }

    ripple.scaleX = game.playerSpeed / 10;
    const other = ripplePair(ripples, game.rippleIndex == -1 ? game.rippleIndex - 40 : game.rippleIndex + 1);
    game.horizontalSide = ripple.x - other.x;
    game.verticalSide = -1 * (ripple.y - other.y);
    game.angle = Math.round(Math.atan2(game.verticalSide, game.horizontalSide) / Math.PI * 180);
    ripple.angle = -1 * game.angle;
    game.rippleIndex = game.rippleIndex < -40 ? -1 : game.rippleIndex - 1;
}

function debrisX(game, ripples) {
    if(game.debrisWarning == false) {
        return 1280 - ripples.x;
    }

    if(game.debrisWarning == true) {
        return 1600 - ripples.x;
    }

    return undefined;
}

function placePiece(game, ripples, debri, hazardName, hazardDepth) {
    debri.x = debrisX(game, ripples);
    debri.y = random(300) + 301;
    debri.gotoAndStop(random(3) + 1);
    const hazard = game.root.attach("hazard", hazardName, hazardDepth);
    hazard.x = 700;
    hazard.y = debri.y + ripples.y;
}

function spawnDebris(game, ripples, flag, name, depth) {
    if(game[flag] != true) {
        return;
    }

    const debri = ripples.attach("debrisice", name, depth);
    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", depth);
    game[flag] = "placed";
}

function recycleDebris(game, ripples, flag, name) {
    const debri = getClip(ripples, name);
    if(!(debri.x < -800 - ripples.x) || game[flag] == false) {
        return;
    }

    placePiece(game, ripples, debri, name === "debri" ? "hazard" : "hazard2", 6000);
}

function debrisHit(game, name) {
    const debri = getClip(game.root, "playerswake.ripples." + name);
    const player = getClip(game.root, "player");
    if(debri.removed || !hitTestClip(debri, getClip(player, "board"))) {
        return;
    }

    if(game.doingTrick == true) {
        game.balance -= 100;
        return;
    }

    game.balance -= player.x < 200 ? 20 : 10;
}

export function placeDebris(game) {
    if(!(game.gameplay == true && game.wipeout == false)) {
        return;
    }

    const ripples = getClip(game.root, "playerswake.ripples");
    if(ripples.removed) {
        return;
    }

    spawnDebris(game, ripples, "debris", "debri", 6000);
    spawnDebris(game, ripples, "debris2", "debri2", 6001);
    recycleDebris(game, ripples, "debris", "debri");
    recycleDebris(game, ripples, "debris2", "debri2");
    debrisHit(game, "debri");
    debrisHit(game, "debri2");
}

function removeShark(game) {
    game.sharkAttack = false;
    getClip(game.root, "shark").gotoAndStop("gone");
    getClip(game.root, "shark").remove();
    delete game.sharkcount;
}

function sharkChase(game, shark, player) {
    if(shark.x < -100) {
        shark.x = -100;
    }

    shark.x += game.wavespeed;
    shark.gotoAndStop("normal");
    if(shark.x < player.x) {
        shark.x += game.sharkSpeed;
        game.sharkSpeed += 0.01;

        return;
    }

    if(shark.x >= player.x) {
        game.sharkcount += 1;
    }
}

function sharkBite(game, shark, player) {
    shark.gotoAndStop("bite");
    shark.x += game.wavespeed / 2;
    if(shark.x < player.x - 1600) {
        removeShark(game);
    }

    if(game.sharkEnergy < 1) {
        removeShark(game);
    }
}

function sharkMove(game, shark, player) {
    if(game.sharkcount < 1) {
        sharkChase(game, shark, player);
        return;
    }

    if(game.sharkcount < 2) {
        sharkBite(game, shark, player);
    }
}

export function runSharkChase(game) {
    earnStamp(STAMPS.shark);
    const shark = getClip(game.root, "shark");
    const player = getClip(game.root, "player");
    getClip(game.root, "wave").x -= 6;
    shark.y = getClip(game.root, "map.water").y + 400;
    if(game.wipeout == true) {
        shark.x += 100 - game.playerX;
    }

    sharkMove(game, shark, player);
    if(hitTestPoint(getClip(game.root, "shark.shark.shark"), player.x, player.y)) {
        game.falling = true;
        player.angle = 0;
        game.balance = 80;
        if(game.onWater == true) {
            game.sharkBite = true;
        }
    }
}

export function changeWeather(game, weather) {
    WEATHER[weather](game);
}

function showWater(game, frame) {
    getClip(game.root, "watersurface.watertop").gotoAndStop(frame);
}

function showStorm(game) {
    getClip(game.root, "bg").gotoAndStop("storm");
}

function endStorm(game) {
    getClip(game.root, "bg.storm").gotoAndPlay("end");
}

function showIceStorm(game) {
    getClip(game.root, "bg").gotoAndStop("icestorm");
    getClip(game.root, "map.water").gotoAndStop("waveicestorm");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("icestorm");
    showWater(game, "icestorm");
}

function endIceStorm(game) {
    endStorm(game);
    getClip(game.root, "map.water").gotoAndStop("waveendicestorm");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("icestormend");
    showWater(game, "icestormend");
}
