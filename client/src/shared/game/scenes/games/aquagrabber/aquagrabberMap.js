import { hitTest, hitTestPoint } from "../movie/moviePlayer.js";

const TILE_SIZE = 80;
const HAZARD_SIZE = 480;
const TILES_ACROSS = 11;
const TILES_DOWN = 7;
const HAZARDS_ACROSS = 3;
const HAZARDS_DOWN = 2;
const SCREEN_X = 800;
const SCREEN_Y = 480;
const TILE_OVERLAP = 0.5;

export const HALF_SCREEN_X = SCREEN_X / 2;
export const HALF_SCREEN_Y = SCREEN_Y / 2;

export function setupMaps(game, world) {
    game.tileSize = TILE_SIZE;
    game.tileSize2 = HAZARD_SIZE;
    game.screenx = SCREEN_X;
    game.screeny = SCREEN_Y;

    const tiles = world.child("tiles_mc").vars.myMap;
    wrapMap(tiles, "mc");
    game.mapWidth = tiles[0].length;
    game.mapHeight = tiles.length;
    game.mapx = game.mapWidth * TILE_SIZE;
    game.mapy = game.mapHeight * TILE_SIZE;
    game.xBountry = SCREEN_X - game.mapx;
    game.yBountry = SCREEN_Y - game.mapy;
    game.tilelist = [];

    const hazards = world.child("hazards_mc").vars.myMap2;
    wrapMap(hazards, "mcH");
    game.mapWidth2 = hazards[0].length;
    game.mapHeight2 = hazards.length;
    game.mapx2 = game.mapWidth2 * HAZARD_SIZE;
    game.mapy2 = game.mapHeight2 * HAZARD_SIZE;
    game.tilelist2 = [];

    wrapMap(world.child("fg_mc").vars.myMap3, "mc");
    game.tilelist3 = [];
}

function wrapMap(map, field) {
    let id = 0;
    for(const row of map) {
        for(let column = 0; column < row.length; column++) {
            row[column] = { id: id++, link: row[column], isActive: false, [field]: null };
        }
    }
}

export function tileMap(world) {
    return world.child("tiles_mc").vars.myMap;
}

export function updateMaps(game, world, x, y) {
    moveCamera(game, world, x, y);
    keepSubOnScreen(game, world);
    if(!game.refreshTiles) {
        return;
    }

    const left = -world.x;
    const top = -world.y;
    game.tilelist = streamTiles(world.child("tiles_mc"), "myMap", "tile", game.tilelist, left, top);
    streamHazards(game, world, left, top);
    game.tilelist3 = streamTiles(world.child("fg_mc"), "myMap3", "fg", game.tilelist3, left, top);
}

function moveCamera(game, world, x, y) {
    let damping = 0.8;
    if(game.cameraLocked == false) {
        game.mcXtarget = -20 - x - game.subMotionX * 20;
        game.mcYtarget = -y - game.subMotionY * 24;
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

function streamTiles(layer, mapName, exportName, list, left, top) {
    const map = layer.vars[mapName];
    const startX = Math.trunc(left / TILE_SIZE);
    const startY = Math.trunc(top / TILE_SIZE);
    for(const entry of list) {
        entry.isActive = false;
    }

    for(let row = startY; row < startY + TILES_DOWN + 1; row++) {
        for(let column = startX; column < startX + TILES_ACROSS; column++) {
            const entry = map[row]?.[column];
            if(entry == null || !isShown(entry.link, exportName)) {
                continue;
            }

            entry.isActive = true;
            if(entry.mc == null) {
                entry.mc = placeTile(layer, exportName, row, column, entry.id + 1, entry.link, TILE_SIZE);
                list.push(entry);
            }
        }
    }

    return keepActive(list, "mc");
}

function isShown(link, exportName) {
    if(exportName === "tile") {
        return link != 1 && link != 1400;
    }

    return link != 1 && link != null;
}

function streamHazards(game, world, left, top) {
    const startX = Math.trunc((left - 160) / HAZARD_SIZE);
    const startY = Math.trunc(top / HAZARD_SIZE);
    if(startX == game.currentX2 && startY == game.currentY2) {
        return;
    }

    const layer = world.child("hazards_mc");
    const map = layer.vars.myMap2;
    for(const entry of game.tilelist2) {
        entry.isActive = false;
    }

    for(let row = startY; row < startY + HAZARDS_DOWN; row++) {
        for(let column = startX; column < startX + HAZARDS_ACROSS; column++) {
            game.currentY2 = startY;
            game.currentX2 = startX;
            const entry = map[row]?.[column];
            if(entry == null) {
                continue;
            }

            entry.isActive = true;
            if(entry.mcH == null) {
                entry.mcH = placeTile(layer, "hazard", row, column, entry.id + 1, entry.link, HAZARD_SIZE);
                game.tilelist2.push(entry);
            }
        }
    }

    game.tilelist2 = keepActive(game.tilelist2, "mcH");
}

function placeTile(layer, exportName, row, column, depth, link, size) {
    const tile = layer.attach(exportName, `t_${row}_${column}`, depth);
    tile.gotoAndStop(link);
    tile.x = column * size - TILE_OVERLAP;
    tile.y = row * size - TILE_OVERLAP;
    tile.setScale((size + TILE_OVERLAP) / size);

    return tile;
}

function keepActive(list, field) {
    const result = [];
    for(const entry of list) {
        if(entry.isActive) {
            result.push(entry);
            continue;
        }

        entry[field].remove();
        entry[field] = null;
    }

    return result;
}

export function hazardHit(world, x, y) {
    const hazards = world.child("hazards_mc");
    if(hazards == null) {
        return false;
    }

    return hazards.children.some((child) => hitTestPoint(child, x, y));
}

export function hazardTileHitsSub(world, sub) {
    const column = Math.trunc(sub.x / HAZARD_SIZE);
    const row = Math.trunc(sub.y / HAZARD_SIZE);

    return hitTest(world.child("hazards_mc").child(`t_${row}_${column}`), sub);
}
