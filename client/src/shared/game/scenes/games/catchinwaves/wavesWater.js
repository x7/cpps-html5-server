import { getClip } from "../timeline/player/missingClip.js";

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
