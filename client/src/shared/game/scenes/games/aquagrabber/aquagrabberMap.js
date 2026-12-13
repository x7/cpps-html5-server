import { attachMovie, gotoAndStop, hitTest, hitTestPoint, removeMovieClip } from "./aquagrabberMovie.js";
import { int, kid } from "./aquagrabberWorld.js";

const TILE_SIZE = 80;
const HAZARD_SIZE = 480;
const VIS_X = 11;
const VIS_Y = 7;
const HAZARD_VIS_X = 3;
const HAZARD_VIS_Y = 2;
const SCREEN_X = 800;
const SCREEN_Y = 480;
const TILE_SCALE = 100.625;
const HAZARD_SCALE = 100.10415;

export const HALF_SCREEN_X = SCREEN_X / 2;
export const HALF_SCREEN_Y = SCREEN_Y / 2;

export function setupMaps(g, mc) {
    g.tileSize = TILE_SIZE;
    g.tileSize2 = HAZARD_SIZE;
    g.screenx = SCREEN_X;
    g.screeny = SCREEN_Y;

    const tiles = kid(mc, "tiles_mc").vars.myMap;
    wrapMap(tiles, "mc");
    g.mapWidth = tiles[0].length;
    g.mapHeight = tiles.length;
    g.mapx = g.mapWidth * TILE_SIZE;
    g.mapy = g.mapHeight * TILE_SIZE;
    g.xBountry = SCREEN_X - g.mapx;
    g.yBountry = SCREEN_Y - g.mapy;
    g.tilelist = [];

    const hazards = kid(mc, "hazards_mc").vars.myMap2;
    wrapMap(hazards, "mcH");
    g.mapWidth2 = hazards[0].length;
    g.mapHeight2 = hazards.length;
    g.mapx2 = g.mapWidth2 * HAZARD_SIZE;
    g.mapy2 = g.mapHeight2 * HAZARD_SIZE;
    g.tilelist2 = [];

    wrapMap(kid(mc, "fg_mc").vars.myMap3, "mc");
    g.tilelist3 = [];
}

function wrapMap(map, field) {
    let id = 0;
    for(const row of map) {
        for(let col = 0; col < row.length; col++) {
            row[col] = { id: id++, link: row[col], isActive: false, [field]: null };
        }
    }
}

export function tileMap(mc) {
    return kid(mc, "tiles_mc").vars.myMap;
}

// camera

export function updateMaps(g, mc, x, y) {
    moveCamera(g, mc, x, y);
    keepSubOnScreen(g, mc);
    if(!g.refreshTiles) {
        return;
    }

    const left = -mc._x;
    const top = -mc._y;
    g.tilelist = streamTiles(kid(mc, "tiles_mc"), "myMap", "tile", g.tilelist, left, top);
    streamHazards(g, mc, left, top);
    g.tilelist3 = streamTiles(kid(mc, "fg_mc"), "myMap3", "fg", g.tilelist3, left, top);
}

function moveCamera(g, mc, x, y) {
    let damping = 0.8;
    if(g.cameraLocked == false) {
        g.mcXtarget = -20 - x - g.subMotionX * 20;
        g.mcYtarget = -y - g.subMotionY * 24;
        damping = 0.9;
    }

    const targetX = g.mcXtarget;
    const targetY = g.mcYtarget;
    const diffX = targetX - mc._x;
    const diffY = targetY - mc._y;
    if(mc._x > targetX + 80) {
        g.mcMotionX += (diffX - 80) / 200;
    }

    if(mc._x < targetX - 50) {
        g.mcMotionX += (diffX + 80) / 200;
    }

    if(mc._y > targetY + 50) {
        g.mcMotionY += (diffY - 50) / 200;
    }

    if(mc._y < targetY - 50) {
        g.mcMotionY += (diffY + 50) / 200;
    }

    g.mcMotionX *= damping;
    g.mcMotionY *= damping;
    mc._x = clamp(mc._x + g.mcMotionX, g.xBountry, 0);
    mc._y = clamp(mc._y + g.mcMotionY, g.yBountry, 0);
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

function keepSubOnScreen(g, mc) {
    if(g.cameraLocked != true) {
        return;
    }

    const sub = kid(mc, "sub");
    sub._y = clamp(sub._y + mc._y, -100, 580) - mc._y;
    sub._x = clamp(sub._x + mc._x, -100, 860) - mc._x;
}

// tiles only exist while they are near the screen

function streamTiles(layer, mapName, exportName, list, left, top) {
    const map = layer.vars[mapName];
    const startX = int(left / TILE_SIZE);
    const startY = int(top / TILE_SIZE);
    for(const entry of list) {
        entry.isActive = false;
    }

    for(let row = startY; row < startY + VIS_Y + 1; row++) {
        for(let col = startX; col < startX + VIS_X; col++) {
            const entry = map[row]?.[col];
            if(entry == null || !isShown(entry.link, exportName)) {
                continue;
            }

            entry.isActive = true;
            if(entry.mc == null) {
                entry.mc = placeTile(layer, exportName, row, col, entry.id + 1, entry.link, TILE_SIZE, TILE_SCALE);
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

function streamHazards(g, mc, left, top) {
    const startX = int((left - 160) / HAZARD_SIZE);
    const startY = int(top / HAZARD_SIZE);
    if(startX == g.currentX2 && startY == g.currentY2) {
        return;
    }

    const layer = kid(mc, "hazards_mc");
    const map = layer.vars.myMap2;
    for(const entry of g.tilelist2) {
        entry.isActive = false;
    }

    for(let row = startY; row < startY + HAZARD_VIS_Y; row++) {
        for(let col = startX; col < startX + HAZARD_VIS_X; col++) {
            g.currentY2 = startY;
            g.currentX2 = startX;
            const entry = map[row]?.[col];
            if(entry == null) {
                continue;
            }

            entry.isActive = true;
            if(entry.mcH == null) {
                entry.mcH = placeTile(layer, "hazard", row, col, entry.id + 1, entry.link, HAZARD_SIZE, HAZARD_SCALE);
                g.tilelist2.push(entry);
            }
        }
    }

    g.tilelist2 = keepActive(g.tilelist2, "mcH");
}

function placeTile(layer, exportName, row, col, depth, link, size, scale) {
    const tile = attachMovie(layer, exportName, `t_${row}_${col}`, depth);
    gotoAndStop(tile, link);
    tile._x = col * size - 0.5;
    tile._y = row * size - 0.5;
    tile._xscale = scale;
    tile._yscale = scale;

    return tile;
}

function keepActive(list, field) {
    const ret = [];
    for(const entry of list) {
        if(entry.isActive) {
            ret.push(entry);
            continue;
        }

        removeMovieClip(entry[field]);
        entry[field] = null;
    }

    return ret;
}

// collisions against the big hazard tiles

export function hazardHit(mc, x, y) {
    const hazards = kid(mc, "hazards_mc");
    if(hazards == null) {
        return false;
    }

    return hazards.children.some((child) => hitTestPoint(child, x, y));
}

export function hazardTileHitsSub(mc, sub) {
    const col = int(sub._x / HAZARD_SIZE);
    const row = int(sub._y / HAZARD_SIZE);

    return hitTest(kid(kid(mc, "hazards_mc"), `t_${row}_${col}`), sub);
}
