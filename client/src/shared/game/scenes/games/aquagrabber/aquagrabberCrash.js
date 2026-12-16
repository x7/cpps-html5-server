import { hitTest, random } from "../movie/moviePlayer.js";
import { addSFX } from "./aquagrabberHelper.js";
import { hazardHit, tileMap } from "./aquagrabberMap.js";
import { updateFloodGraphics } from "./aquagrabberSub.js";
import { clawPoint, letGo, spawnTinyBubble, tileLink } from "./aquagrabberWorld.js";

const TOP_POINTS = [
    { hit: "hitTopLeft", x: -30, y: 6 },
    { hit: "hitTop", x: 0, y: 6 },
    { hit: "hitTopRight", x: 30, y: 6 }
];

const BOTTOM_POINTS = [
    { hit: "hitBottom", x: 0, y: 60 },
    { hit: "hitBottomLeft", x: -45, y: 60 },
    { hit: "hitBottomRight", x: 45, y: 60 }
];

const SINKING_SIDES = {
    left: { hit: "hitTopLeft", x: -30, y: 6 },
    right: { hit: "hitTopRight", x: 30, y: 6 }
};

const RISING_SIDES = {
    left: { hit: "hitBottomRight", x: -45, y: 60 },
    right: { hit: "hitBottomLeft", x: 45, y: 60 }
};

const SUB_SIDES = ["hitTopRight", "hitTopLeft", "hitBottomRight", "hitBottomLeft", "hitTop", "hitBottom"];

const HURT_RULES = [
    {
        test: (game) => game.hitTopLeft + game.hitTop + game.hitTopRight > 1 || game.hitTop == 1,
        loud: (game) => game.speedY < -2,
        soft: (game) => game.speedY < 0,
        apply: (game, sub) => {
            game.speedY = Math.abs(game.speedY) + 0.5;
            sub.y++;
        }
    },
    {
        test: (game) => game.hitBottomLeft + game.hitBottom + game.hitBottomRight > 1 || game.hitBottom == 1,
        loud: (game) => Math.abs(game.speedY) > 2,
        soft: (game) => Math.abs(game.speedY) > 0,
        apply: (game, sub) => {
            game.speedY = Math.abs(game.speedY) * -1 - 0.5;
            sub.y--;
        }
    },
    {
        test: (game) => game.hitTopRight == 1 && game.hitBottomRight == 1,
        loud: (game) => game.speedX > 2,
        soft: (game) => game.speedX > 0,
        apply: (game) => {
            game.speedX = Math.abs(game.speedX) * -1 - 0.5;
        }
    },
    {
        test: (game) => game.hitTopLeft == 1 && game.hitBottomLeft == 1,
        loud: (game) => game.speedX < -2,
        soft: (game) => game.speedX < 0,
        apply: (game) => {
            game.speedX = Math.abs(game.speedX) + 0.5;
        }
    },
    {
        test: (game) => game.hitTopRight == 1,
        loud: (game) => game.speedX > 2 || game.speedY < -2,
        soft: (game) => game.speedX > 0 || game.speedY < 0,
        apply: (game, sub) => bumpCorner(game, sub, sub.angle < 5, 10, -1, 1)
    },
    {
        test: (game) => game.hitTopLeft == 1,
        loud: (game) => game.speedX < -2 || game.speedY < -2,
        soft: (game) => game.speedX < 0 || game.speedY < 0,
        apply: (game, sub) => bumpCorner(game, sub, sub.angle > -5, -10, 1, 1)
    },
    {
        test: (game) => game.hitBottomRight == 1,
        loud: (game) => game.speedX > 2 || game.speedY > 2,
        soft: (game) => game.speedX > 0 || game.speedY > 0,
        apply: (game, sub) => bumpCorner(game, sub, sub.angle > -5, -10, -1, -1)
    },
    {
        test: (game) => game.hitBottomLeft == 1,
        loud: (game) => game.speedX < -2 || game.speedY > 2,
        soft: (game) => game.speedX < 0 || game.speedY > 0,
        apply: (game, sub) => bumpCorner(game, sub, sub.angle < 5, 10, 1, -1)
    }
];

export function checkTile(scene, game, world, sub) {
    const column = Math.trunc(sub.x / game.tileSize);
    const row = Math.trunc(sub.y / game.tileSize);
    const map = tileMap(world);
    const here = tileLink(map, row, column);
    const below = tileLink(map, row + 1, column);
    const tiles = world.child("tiles_mc");
    const hereTile = tiles.child(`t_${row}_${column}`);
    if(here == 1) {
        game.safeX = hereTile?.x + 0.5 * game.tileSize;
        game.safeY = hereTile?.y + 0.5 * game.tileSize;
    }

    if(game.thread % 2 == 0 && here >= 2) {
        detectCollision(scene, game, sub, here, hereTile);
    }

    if(game.thread % 2 != 0 && below >= 2) {
        detectCollision(scene, game, sub, below, tiles.child(`t_${row + 1}_${column}`));
    }

    if(here > 1 && here < 499) {
        if(game.splashPlaced == false && game.subMotionY < -2) {
            const splash = world.attach("splash", "splash", 100);
            splash.x = sub.x;
            splash.y = sub.y + 26;
        }

        game.splashPlaced = true;
        return;
    }

    game.splashPlaced = false;
}

function detectCollision(scene, game, sub, type, tile) {
    if(tile == null || tile.vars.affectPenguin != true) {
        return;
    }

    if(!hitTest(sub.child("hit"), tile.child("art"))) {
        return;
    }

    if(type > 1999) {
        hurtPlayer(scene, game);
        return;
    }

    if(type > 1199) {
        tile?.gotoAndStop(1);
        return;
    }

    if(type > 499) {
        if(game.speedY > 0) {
            game.speedY *= 0.98;
        }

        return;
    }

    game.speedY += 0.8;
    if(game.flood > 1) {
        game.speedY -= 0.2;
        game.flood = 1;
        updateFloodGraphics(game, sub);
    }

    game.atsurface = true;
}

function getPointsAhead(game) {
    const rising = game.subMotionY < 0;
    const points = rising ? TOP_POINTS : BOTTOM_POINTS;
    const sides = rising ? RISING_SIDES : SINKING_SIDES;

    return [...points, game.subMotionX < 0 ? sides.left : sides.right];
}

export function subDetectBig(scene, game, world, sub) {
    game.hazardTileX = Math.trunc(sub.x / game.tileSize2);
    game.hazardTileY = Math.trunc(sub.y / game.tileSize2);
    const x = sub.x + world.x;
    const y = sub.y + world.y;
    for(const side of SUB_SIDES) {
        game[side] = 0;
    }

    for(const point of getPointsAhead(game)) {
        if(hazardHit(world, x + point.x, y + point.y)) {
            game[point.hit] = 1;
        }
    }

    game.totalHits = SUB_SIDES.filter((side) => game[side] === 1).length;
    if(game.totalHits >= 5) {
        sub.x = game.safeX;
        sub.y = game.safeY;
        game.speedX = 0;
        game.speedY = 0;
        return;
    }

    if(game.totalHits > 0 && game.playerInvincible == false) {
        hurtPlayer(scene, game);
    }
}

export function clawDetectBig(game, world, sub) {
    const part = world.child("shippart" + game.partN);
    const armY = sub.y + sub.child("arm").y + sub.child("arm.arm").y;
    game.offsetClaw = 0;
    if(game.pickup) {
        game.offsetClaw = part.height * 0.5 - (part.height - (part.y - armY));
    }

    const claw = clawPoint(sub);
    const x = world.x + claw.x;
    const grounded = hazardHit(world, x, world.y + armY + 40 + game.offsetClaw);
    if(grounded) {
        game.seaGround = armY + game.offsetClaw;
        if(game.subMotionY > 0) {
            game.speedY *= -1;
            game.speed *= -1;
        }
    }

    if(!grounded && game.seaGround !== undefined) {
        game.armY = game.speedY * -1;
        game.seaGround = undefined;
    }

    const sideX = game.subMotionX < 0 ? x - 20 : x + 20;
    if(!hazardHit(world, sideX, world.y + armY + 30)) {
        return;
    }

    game.wallspin += game.subMotionX < 0 ? -0.8 : 0.8;
    if(game.pickup) {
        letGo(game, world);
    }
}

function bumpCorner(game, sub, spin, wallspin, signX, signY) {
    if(spin) {
        game.wallspin = wallspin;
    }

    game.speedX = Math.abs(game.speedX) * signX + 0.5 * signX;
    game.speedY = Math.abs(game.speedY) * signY + 0.5 * signY;
}

export function hurtPlayer(scene, game) {
    const world = scene.movie.root.child("mc");
    const sub = world.child("sub");
    if(sub == null) {
        return;
    }

    const rule = HURT_RULES.find((entry) => entry.test(game));
    if(rule != null) {
        crashSound(scene, rule, game);
        rule.apply(game, sub);
    }

    if(game.pickup) {
        letGo(game, world);
        game.armY -= 10;
    }

    if(game.flood >= 100) {
        return;
    }

    if(game.compressed) {
        game.flood = 100;
    }

    if(!game.compressed) {
        game.flood += game.easyMode ? 1 : 5;
    }

    updateFloodGraphics(game, sub);
    const bubble = spawnTinyBubble(game, world, "tinyBubble");
    bubble.vars.air = 1;
    bubble.vars.speedX = random(6) - 4;
    bubble.vars.speedY = random(10) * -1;
    bubble.x = sub.x - 25 + random(51);
    bubble.y = sub.y - 4;
}

function crashSound(scene, rule, game) {
    if(rule.loud(game)) {
        addSFX(scene, "sndCrashLoud", 1, 90);
        return;
    }

    if(rule.soft(game)) {
        addSFX(scene, "sndCrashSoft", 1, 80);
    }
}
