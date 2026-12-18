import { hitTest, hitTestPoint, random } from "../movie/moviePlayer.js";
import { clawPoint, getGame, letGo, spawnTinyBubble, tileLink, updateFloodGraphics } from "./aquagrabberHelper.js";

export function setupMaps(game, world) {
    game.tileSize = 80;
    game.tileSize2 = 480;

    const tiles = world.child("tiles_mc").vars.myMap;
    wrapMap(tiles);
    game.mapWidth = tiles[0].length;
    game.mapHeight = tiles.length;
    game.mapx = game.mapWidth * game.tileSize;
    game.mapy = game.mapHeight * game.tileSize;
    game.xBountry = 800 - game.mapx;
    game.yBountry = 480 - game.mapy;
    game.tilelist = [];

    const hazards = world.child("hazards_mc").vars.myMap2;
    wrapMap(hazards);
    game.mapWidth2 = hazards[0].length;
    game.mapHeight2 = hazards.length;
    game.mapx2 = game.mapWidth2 * game.tileSize2;
    game.mapy2 = game.mapHeight2 * game.tileSize2;
    game.tilelist2 = [];

    wrapMap(world.child("fg_mc").vars.myMap3);
    game.tilelist3 = [];
}

function wrapMap(map) {
    let id = 0;
    for(const row of map) {
        for(let column = 0; column < row.length; column++) {
            row[column] = { id: id++, link: row[column], isActive: false, mc: null };
        }
    }
}

export function linkAt(world, x, y, round = Math.trunc) {
    const size = getGame(world).tileSize;

    return tileLink(world.child("tiles_mc").vars.myMap, round(y / size), round(x / size));
}

export function isSand(link) {
    return link > 1 && link < 600;
}

export function updateMaps(game, world) {
    moveCamera(game, world);
    keepSubOnScreen(game, world);
    if(!game.refreshTiles) {
        return;
    }

    const left = -world.x;
    const top = -world.y;
    const row = Math.trunc(top / game.tileSize);
    const column = Math.trunc(left / game.tileSize);
    const area = { row: row, column: column, rows: 8, columns: 11, size: game.tileSize };
    game.tilelist = showTiles(world.child("tiles_mc"), "myMap", "tile", game.tilelist, area);
    updateHazards(game, world, left, top);
    game.tilelist3 = showTiles(world.child("fg_mc"), "myMap3", "fg", game.tilelist3, area);
}

function moveCamera(game, world) {
    const sub = world.child("sub");
    let damping = 0.8;
    if(game.cameraLocked == false) {
        game.mcXtarget = 380 - sub.x - game.subMotionX * 20;
        game.mcYtarget = 240 - sub.y - game.subMotionY * 24;
        damping = 0.9;
    }

    const targetX = game.mcXtarget;
    const targetY = game.mcYtarget;
    if(world.x > targetX + 80) {
        game.mcMotionX += (targetX - world.x - 80) / 200;
    }

    if(world.x < targetX - 50) {
        game.mcMotionX += (targetX - world.x + 80) / 200;
    }

    if(world.y > targetY + 50) {
        game.mcMotionY += (targetY - world.y - 50) / 200;
    }

    if(world.y < targetY - 50) {
        game.mcMotionY += (targetY - world.y + 50) / 200;
    }

    game.mcMotionX *= damping;
    game.mcMotionY *= damping;
    world.x = clamp(world.x + game.mcMotionX, game.xBountry, 0);
    world.y = clamp(world.y + game.mcMotionY, game.yBountry, 0);
}

function clamp(value, low, high) {
    if(value < low) {
        return low;
    }

    if(value > high) {
        return high;
    }

    return value;
}

function keepSubOnScreen(game, world) {
    if(game.cameraLocked != true) {
        return;
    }

    const sub = world.child("sub");
    sub.y = clamp(sub.y + world.y, -100, 580) - world.y;
    sub.x = clamp(sub.x + world.x, -100, 860) - world.x;
}

function showTiles(layer, mapName, tileName, shownTiles, area) {
    const map = layer.vars[mapName];
    for(const tile of shownTiles) {
        tile.isActive = false;
    }

    for(let row = area.row; row < area.row + area.rows; row++) {
        for(let column = area.column; column < area.column + area.columns; column++) {
            showTile(layer, tileName, shownTiles, map[row]?.[column], row, column, area.size);
        }
    }

    for(const tile of shownTiles) {
        if(!tile.isActive) {
            tile.mc.remove();
            tile.mc = null;
        }
    }

    return shownTiles.filter((tile) => tile.isActive);
}

function showTile(layer, tileName, shownTiles, tile, row, column, size) {
    if(tile == null || isEmptyTile(tile.link, tileName)) {
        return;
    }

    tile.isActive = true;
    if(tile.mc != null) {
        return;
    }

    const overlap = 0.5;
    tile.mc = layer.attach(tileName, `t_${row}_${column}`, tile.id + 1);
    tile.mc.gotoAndStop(tile.link);
    tile.mc.x = column * size - overlap;
    tile.mc.y = row * size - overlap;
    tile.mc.setScale((size + overlap) / size);
    shownTiles.push(tile);
}

function isEmptyTile(link, tileName) {
    if(tileName === "hazard") {
        return false;
    }

    return link == 1 || tileName === "tile" && link == 1400;
}

function updateHazards(game, world, left, top) {
    const row = Math.trunc(top / game.tileSize2);
    const column = Math.trunc((left - 160) / game.tileSize2);
    if(column == game.currentX2 && row == game.currentY2) {
        return;
    }

    game.currentX2 = column;
    game.currentY2 = row;
    const area = { row: row, column: column, rows: 2, columns: 3, size: game.tileSize2 };
    game.tilelist2 = showTiles(world.child("hazards_mc"), "myMap2", "hazard", game.tilelist2, area);
}

export function hazardHit(world, x, y) {
    return world.child("hazards_mc").children.some((hazard) => hitTestPoint(hazard, x, y));
}

export function hazardTileHitsSub(game, world, sub) {
    const column = Math.trunc(sub.x / game.tileSize2);
    const row = Math.trunc(sub.y / game.tileSize2);

    return hitTest(world.child("hazards_mc").child(`t_${row}_${column}`), sub);
}

export function checkTile(game, world, sub) {
    const column = Math.trunc(sub.x / game.tileSize);
    const row = Math.trunc(sub.y / game.tileSize);
    const map = world.child("tiles_mc").vars.myMap;
    const here = tileLink(map, row, column);
    const below = tileLink(map, row + 1, column);
    const tiles = world.child("tiles_mc");
    const hereTile = tiles.child(`t_${row}_${column}`);
    if(here == 1) {
        // TODO: empty tiles are never placed, so hereTile is null and the safe spot is always NaN
        game.safeX = hereTile?.x + 0.5 * game.tileSize;
        game.safeY = hereTile?.y + 0.5 * game.tileSize;
    }

    if(game.thread % 2 == 0 && here >= 2) {
        touchTile(game, sub, here, hereTile);
    }

    if(game.thread % 2 != 0 && below >= 2) {
        touchTile(game, sub, below, tiles.child(`t_${row + 1}_${column}`));
    }

    if(!(here > 1 && here < 499)) {
        game.splashPlaced = false;
        return;
    }

    if(game.splashPlaced == false && game.subMotionY < -2) {
        const splash = world.attach("splash", "splash", 100);
        splash.x = sub.x;
        splash.y = sub.y + 26;
    }

    game.splashPlaced = true;
}

function touchTile(game, sub, link, tile) {
    if(tile == null || tile.vars.affectPenguin != true) {
        return;
    }

    if(!hitTest(sub.child("hit"), tile.child("art"))) {
        return;
    }

    if(link > 1999) {
        hurtPlayer(game);
        return;
    }

    if(link > 1199) {
        tile.gotoAndStop(1);
        return;
    }

    if(link > 499) {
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

export function subDetectBig(game, world, sub) {
    const hits = findHits(game, world, sub);
    game.totalHits = 0;
    for(const [edge, hit] of Object.entries(hits)) {
        game[edge] = hit ? 1 : 0;
        game.totalHits += game[edge];
    }

    if(game.totalHits >= 5) {
        sub.x = game.safeX;
        sub.y = game.safeY;
        game.speedX = 0;
        game.speedY = 0;

        return;
    }

    if(game.totalHits > 0 && game.playerInvincible == false) {
        hurtPlayer(game);
    }
}

function findHits(game, world, sub) {
    const movingLeft = game.subMotionX < 0;
    const hitsAt = (offsetX, offsetY) => hazardHit(world, sub.x + world.x + offsetX, sub.y + world.y + offsetY);
    if(game.subMotionY >= 0) {
        return {
            hitTopLeft: movingLeft && hitsAt(-30, 6),
            hitTop: false,
            hitTopRight: !movingLeft && hitsAt(30, 6),
            hitBottomLeft: hitsAt(-45, 60),
            hitBottom: hitsAt(0, 60),
            hitBottomRight: hitsAt(45, 60)
        };
    }

    const backCorner = movingLeft ? hitsAt(-45, 60) : hitsAt(45, 60);

    return {
        hitTopLeft: hitsAt(-30, 6),
        hitTop: hitsAt(0, 6),
        hitTopRight: hitsAt(30, 6),
        hitBottomLeft: !movingLeft && backCorner,
        hitBottom: false,
        hitBottomRight: movingLeft && backCorner
    };
}

export function clawDetectBig(game, world, sub) {
    const arm = sub.child("arm");
    if(arm == null) {
        game.seaGround = undefined;
        return;
    }

    const armY = sub.y + arm.y + sub.child("arm.arm").y;
    game.offsetClaw = 0;
    if(game.pickup) {
        const part = world.child("shippart" + game.partN);
        game.offsetClaw = part.height * 0.5 - (part.height - (part.y - armY));
    }

    const clawX = world.x + clawPoint(sub).x;
    const grounded = hazardHit(world, clawX, world.y + armY + 40 + game.offsetClaw);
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

    const sideX = game.subMotionX < 0 ? clawX - 20 : clawX + 20;
    if(!hazardHit(world, sideX, world.y + armY + 30)) {
        return;
    }

    game.wallspin += game.subMotionX < 0 ? -0.8 : 0.8;
    if(game.pickup) {
        letGo(game, world);
    }
}

export function hurtPlayer(game) {
    const world = game.mc();
    const sub = world.child("sub");
    if(sub == null) {
        return;
    }

    bounceOffHit(game, sub);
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

function bounceOffHit(game, sub) {
    const { speedX, speedY } = game;
    if(game.hitTopLeft + game.hitTop + game.hitTopRight > 1 || game.hitTop == 1) {
        crashSound(game, speedY < -2, speedY < 0);
        game.speedY = Math.abs(speedY) + 0.5;
        sub.y++;

        return;
    }

    if(game.hitBottomLeft + game.hitBottom + game.hitBottomRight > 1 || game.hitBottom == 1) {
        crashSound(game, Math.abs(speedY) > 2, Math.abs(speedY) > 0);
        game.speedY = Math.abs(speedY) * -1 - 0.5;
        sub.y--;

        return;
    }

    if(game.hitTopRight == 1 && game.hitBottomRight == 1) {
        crashSound(game, speedX > 2, speedX > 0);
        game.speedX = Math.abs(speedX) * -1 - 0.5;

        return;
    }

    if(game.hitTopLeft == 1 && game.hitBottomLeft == 1) {
        crashSound(game, speedX < -2, speedX < 0);
        game.speedX = Math.abs(speedX) + 0.5;

        return;
    }

    if(game.hitTopRight == 1) {
        crashSound(game, speedX > 2 || speedY < -2, speedX > 0 || speedY < 0);
        bounceOffCorner(game, sub.angle < 5, 10, -1, 1);

        return;
    }

    if(game.hitTopLeft == 1) {
        crashSound(game, speedX < -2 || speedY < -2, speedX < 0 || speedY < 0);
        bounceOffCorner(game, sub.angle > -5, -10, 1, 1);

        return;
    }

    if(game.hitBottomRight == 1) {
        crashSound(game, speedX > 2 || speedY > 2, speedX > 0 || speedY > 0);
        bounceOffCorner(game, sub.angle > -5, -10, -1, -1);

        return;
    }

    if(game.hitBottomLeft == 1) {
        crashSound(game, speedX < -2 || speedY > 2, speedX < 0 || speedY > 0);
        bounceOffCorner(game, sub.angle < 5, 10, 1, -1);
    }
}

function bounceOffCorner(game, spins, wallspin, signX, signY) {
    if(spins) {
        game.wallspin = wallspin;
    }

    game.speedX = Math.abs(game.speedX) * signX + 0.5 * signX;
    game.speedY = Math.abs(game.speedY) * signY + 0.5 * signY;
}

function crashSound(game, loud, soft) {
    if(loud) {
        game.addSFX("sndCrashLoud", 1, 90);
        return;
    }

    if(soft) {
        game.addSFX("sndCrashSoft", 1, 80);
    }
}
