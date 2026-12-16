import { hitTest, hitTestPoint, random } from "../movie/moviePlayer.js";
import { addSFX, clawPoint, letGo, spawnTinyBubble, tileLink } from "./aquagrabberHelper.js";
import { updateFloodGraphics } from "./aquagrabberSub.js";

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

export function tileMap(world) {
    return world.child("tiles_mc").vars.myMap;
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
    const area = { row, column, rows: 8, columns: 11, size: game.tileSize };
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
    const diffX = targetX - world.x;
    const diffY = targetY - world.y;
    if(world.x > targetX + 80) {
        game.mcMotionX += (diffX - 80) / 200;
    }

    if(world.x < targetX - 50) {
        game.mcMotionX += (diffX + 80) / 200;
    }

    if(world.y > targetY + 50) {
        game.mcMotionY += (diffY - 50) / 200;
    }

    if(world.y < targetY - 50) {
        game.mcMotionY += (diffY + 50) / 200;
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
            showTile(layer, tileName, shownTiles, map[row]?.[column], { row, column, size: area.size });
        }
    }

    return removeHidden(shownTiles);
}

function showTile(layer, tileName, shownTiles, tile, spot) {
    if(tile == null || isEmpty(tile.link, tileName)) {
        return;
    }

    tile.isActive = true;
    if(tile.mc == null) {
        tile.mc = placeTile(layer, tileName, tile, spot);
        shownTiles.push(tile);
    }
}

function isEmpty(link, tileName) {
    if(tileName === "hazard") {
        return false;
    }

    return link == 1 || link == (tileName === "tile" ? 1400 : null);
}

function updateHazards(game, world, left, top) {
    const row = Math.trunc(top / game.tileSize2);
    const column = Math.trunc((left - 160) / game.tileSize2);
    if(column == game.currentX2 && row == game.currentY2) {
        return;
    }

    game.currentX2 = column;
    game.currentY2 = row;
    game.tilelist2 = showTiles(world.child("hazards_mc"), "myMap2", "hazard", game.tilelist2, { row, column, rows: 2, columns: 3, size: game.tileSize2 });
}

function placeTile(layer, tileName, { id, link }, { row, column, size }) {
    const overlap = 0.5;
    const tile = layer.attach(tileName, `t_${row}_${column}`, id + 1);
    tile.gotoAndStop(link);
    tile.x = column * size - overlap;
    tile.y = row * size - overlap;
    tile.setScale((size + overlap) / size);

    return tile;
}

function removeHidden(tiles) {
    for(const tile of tiles.filter(({ isActive }) => !isActive)) {
        tile.mc.remove();
        tile.mc = null;
    }

    return tiles.filter(({ isActive }) => isActive);
}

export function hazardHit(world, x, y) {
    const hazards = world.child("hazards_mc");
    if(hazards == null) {
        return false;
    }

    return hazards.children.some((child) => hitTestPoint(child, x, y));
}

export function hazardTileHitsSub(game, world, sub) {
    const column = Math.trunc(sub.x / game.tileSize2);
    const row = Math.trunc(sub.y / game.tileSize2);

    return hitTest(world.child("hazards_mc").child(`t_${row}_${column}`), sub);
}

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

function edgeHitsHazard(world, sub, edge) {
    const isTop = edge.startsWith("hitTop");
    const reach = isTop ? 30 : 45;
    let x = sub.x + world.x;
    if(edge.endsWith("Left")) {
        x -= reach;
    }

    if(edge.endsWith("Right")) {
        x += reach;
    }

    const y = sub.y + world.y + (isTop ? 6 : 60);

    return hazardHit(world, x, y);
}

function findHits(game, world, sub) {
    const isHit = (edge) => edgeHitsHazard(world, sub, edge);
    const isLeft = game.subMotionX < 0;
    if(game.subMotionY >= 0) {
        const edges = ["hitBottom", "hitBottomLeft", "hitBottomRight", isLeft ? "hitTopLeft" : "hitTopRight"];

        return edges.filter(isHit);
    }

    const hits = ["hitTopLeft", "hitTop", "hitTopRight"].filter(isHit);
    if(isHit(isLeft ? "hitBottomLeft" : "hitBottomRight")) {
        hits.push(isLeft ? "hitBottomRight" : "hitBottomLeft");
    }

    return hits;
}

export function subDetectBig(scene, game, world, sub) {
    const hits = findHits(game, world, sub);
    const edges = ["hitTopLeft", "hitTop", "hitTopRight", "hitBottomLeft", "hitBottom", "hitBottomRight"];
    for(const edge of edges) {
        game[edge] = hits.includes(edge) ? 1 : 0;
    }

    game.totalHits = hits.length;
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
    if(sub.child("arm") == null) {
        game.seaGround = undefined;
        return;
    }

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
