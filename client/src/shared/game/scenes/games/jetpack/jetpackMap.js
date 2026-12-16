import { named } from "./jetpackGame.js";

export const TILES = {
    empty: 1,
    fuel: 2,
    coin: 3,
    bigCoin: 4,
    life: 5,
    windLeft: 6,
    windRight: 7,
    coinInLeftWind: 10,
    coinInRightWind: 11,
    ledge: 14,
    firstDanger: 15
};

export function buildMap(scene) {
    const game = scene.gameState.myGame;
    game.map = numberCells(game.mc.vars.myMap, "id", "mc");
    game.mapWidth = game.map[0].length;
    game.mapHeight = game.map.length;
    game.mapx = game.mapWidth * game.tileSize;
    game.mapy = game.mapHeight * game.tileSize;
    game.xBountry = game.mapx - game.screenx;
    game.yBountry = game.mapy - game.screeny;
    game.tilelist = [];
    game.mc.createEmpty("tiles_mc", 1);
    updateMap(scene, game.playerx - game.halfScreenx, game.playery - game.halfScreeny);
}

export function buildMap2(scene) {
    const game = scene.gameState.myGame;
    game.map2 = numberCells(game.mc.vars.myMap2, "idH", "mcH");
    game.mapWidth2 = game.map2[0].length;
    game.mapHeight2 = game.map2.length;
    game.mapx2 = game.mapWidth2 * game.tileSize2;
    game.mapy2 = game.mapHeight2 * game.tileSize2;
    game.xBountry2 = game.mapx2 - game.screenx;
    game.yBountry2 = game.mapy2 - game.screeny;
    game.tilelist2 = [];
    game.mc.createEmpty("hazards_mc", 2);
    updateMap2(scene, game.playerx - game.halfScreenx, game.playery - game.halfScreeny);
}

function numberCells(rows, idField, clipField) {
    const cells = [];
    let id = 0;
    for(let row = rows.length - 1; row >= 0; row--) {
        cells[row] = [];
        for(let column = rows[row].length - 1; column >= 0; column--) {
            cells[row][column] = { [idField]: id++, link: rows[row][column], isActive: false, [clipField]: undefined };
        }
    }

    return cells;
}

function clampView(x, y, maxX, maxY) {
    const view = { x: x, y: y, moveX: true, moveY: true };
    if(x > maxX) {
        view.x = maxX;
        view.moveX = false;
    }

    if(x <= maxX && x < 0) {
        view.x = 0;
        view.moveX = false;
    }

    if(y > maxY) {
        view.y = maxY;
        view.moveY = false;
    }

    if(y <= maxY && y < 0) {
        view.y = 0;
        view.moveY = false;
    }

    return view;
}

export function updateMap(scene, x, y) {
    const state = scene.gameState;
    const game = state.myGame;
    const view = clampView(x, y, game.xBountry, game.yBountry);
    state.cloudMoveX = view.moveX;
    state.cloudMoveY = view.moveY;
    game.mc.x = -view.x;
    game.mc.y = -view.y;

    const startCol = Math.trunc(view.x / game.tileSize);
    const startRow = Math.trunc(view.y / game.tileSize);
    for(const cell of game.tilelist) {
        cell.isActive = false;
    }

    for(let row = startRow; row < startRow + game.visty + 1; row++) {
        for(let column = startCol; column < startCol + game.vistx; column++) {
            showTile(scene, row, column);
        }
    }

    game.tilelist = keepActive(game.tilelist, "mc");
}

function showTile(scene, row, column) {
    const game = scene.gameState.myGame;
    const cell = game.map[row]?.[column];
    if(cell == null) {
        return;
    }

    cell.isActive = true;
    if(cell.mc != null) {
        return;
    }

    const tile = named(game.mc, "tiles_mc").attach("tile", `t_${row}_${column}`, cell.id + 1);
    cell.mc = tile;
    tile.gotoAndStop(cell.link);
    tile.x = column * game.tileSize;
    tile.y = row * game.tileSize;
    game.tilelist.push(cell);
}

function keepActive(list, clipField) {
    const kept = [];
    for(const cell of list) {
        if(cell.isActive) {
            kept.push(cell);
            continue;
        }

        cell[clipField].remove();
        cell[clipField] = undefined;
    }

    return kept;
}

export function updateMap2(scene, x, y) {
    const state = scene.gameState;
    const game = state.myGame;
    const view = clampView(x, y, game.xBountry2, game.yBountry2);
    game.mc.x = -view.x;
    game.mc.y = -view.y;

    const startCol = Math.trunc(view.x / game.tileSize2);
    const startRow = Math.trunc(view.y / game.tileSize2);
    if(startCol === state.currentX2 && startRow === state.currentY2) {
        return;
    }

    for(const cell of game.tilelist2) {
        cell.isActive = false;
    }

    for(let row = startRow; row < startRow + game.visty2; row++) {
        for(let column = startCol; column < startCol + game.vistx2; column++) {
            state.currentY2 = startRow;
            state.currentX2 = startCol;
            showHazard(scene, row, column);
        }
    }

    game.tilelist2 = keepActive(game.tilelist2, "mcH");
}

function showHazard(scene, row, column) {
    const game = scene.gameState.myGame;
    const cell = game.map2[row]?.[column];
    if(cell == null) {
        return;
    }

    cell.isActive = true;
    if(cell.mcH != null) {
        return;
    }

    const hazard = named(game.mc, "hazards_mc").attach("hazard", `t_${row}_${column}`, cell.idH + 1);
    cell.mcH = hazard;
    hazard.gotoAndStop(cell.link);
    hazard.x = column * game.tileSize2;
    hazard.y = row * game.tileSize2;
    game.tilelist2.push(cell);
}

export function getWind(tile) {
    if(tile === TILES.windLeft || tile === TILES.coinInLeftWind) {
        return -8;
    }

    if(tile === TILES.windRight || tile === TILES.coinInRightWind) {
        return 8;
    }

    return 0;
}

export function getCollectedTile(tile) {
    if(tile === TILES.coinInLeftWind) {
        return { tile: TILES.windLeft, frame: TILES.windLeft };
    }

    if(tile === TILES.coinInRightWind) {
        return { tile: TILES.windRight, frame: TILES.windLeft };
    }

    return { tile: TILES.empty, frame: TILES.empty };
}

export function canCollect(tile) {
    return [TILES.fuel, TILES.coin, TILES.bigCoin, TILES.life, TILES.coinInLeftWind, TILES.coinInRightWind].includes(tile);
}
