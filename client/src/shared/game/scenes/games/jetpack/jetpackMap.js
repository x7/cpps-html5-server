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

export function buildTiles(scene) {
    const world = scene.gameState.world;
    world.tiles = createCells(world.clip.vars.tileMap);
    world.columns = world.tiles[0].length;
    world.width = world.columns * world.tileSize;
    world.height = world.tiles.length * world.tileSize;
    world.maxScrollX = world.width - world.screenWidth;
    world.maxScrollY = world.height - world.screenHeight;
    world.shownTiles = [];
    world.clip.createEmpty("tiles_mc", 1);
    updateTiles(scene, world.startX - world.halfScreenWidth, world.startY - world.halfScreenHeight);
}

export function buildHazards(scene) {
    const world = scene.gameState.world;
    world.hazards = createCells(world.clip.vars.hazardMap);
    world.hazardColumns = world.hazards[0].length;
    world.hazardMaxScrollX = world.hazardColumns * world.hazardTileSize - world.screenWidth;
    world.hazardMaxScrollY = world.hazards.length * world.hazardTileSize - world.screenHeight;
    world.shownHazards = [];
    world.clip.createEmpty("hazards_mc", 2);
    updateHazards(scene, world.startX - world.halfScreenWidth, world.startY - world.halfScreenHeight);
}

function createCells(rows) {
    const cells = [];
    let depth = 1;
    for(let row = rows.length - 1; row >= 0; row--) {
        cells[row] = [];
        for(let column = rows[row].length - 1; column >= 0; column--) {
            cells[row][column] = { depth: depth, tile: rows[row][column], isShown: false, clip: null };
            depth++;
        }
    }

    return cells;
}

function clampView(x, y, maxX, maxY) {
    const view = { x: x, y: y, movesX: true, movesY: true };
    if(x > maxX) {
        view.x = maxX;
        view.movesX = false;
    }

    if(x <= maxX && x < 0) {
        view.x = 0;
        view.movesX = false;
    }

    if(y > maxY) {
        view.y = maxY;
        view.movesY = false;
    }

    if(y <= maxY && y < 0) {
        view.y = 0;
        view.movesY = false;
    }

    return view;
}

export function updateTiles(scene, x, y) {
    const state = scene.gameState;
    const world = state.world;
    const view = clampView(x, y, world.maxScrollX, world.maxScrollY);
    state.cloudMoveX = view.movesX;
    state.cloudMoveY = view.movesY;
    world.clip.x = -view.x;
    world.clip.y = -view.y;

    const firstColumn = Math.trunc(view.x / world.tileSize);
    const firstRow = Math.trunc(view.y / world.tileSize);
    for(const cell of world.shownTiles) {
        cell.isShown = false;
    }

    for(let row = firstRow; row < firstRow + world.visibleRows + 1; row++) {
        for(let column = firstColumn; column < firstColumn + world.visibleColumns; column++) {
            showCell(world, world.tiles, world.shownTiles, "tiles_mc", "tile", world.tileSize, row, column);
        }
    }

    world.shownTiles = removeHiddenCells(world.shownTiles);
}

export function updateHazards(scene, x, y) {
    const state = scene.gameState;
    const world = state.world;
    const view = clampView(x, y, world.hazardMaxScrollX, world.hazardMaxScrollY);
    world.clip.x = -view.x;
    world.clip.y = -view.y;

    const firstColumn = Math.trunc(view.x / world.hazardTileSize);
    const firstRow = Math.trunc(view.y / world.hazardTileSize);
    if(firstColumn === state.firstHazardColumn && firstRow === state.firstHazardRow) {
        return;
    }

    state.firstHazardColumn = firstColumn;
    state.firstHazardRow = firstRow;
    for(const cell of world.shownHazards) {
        cell.isShown = false;
    }

    for(let row = firstRow; row < firstRow + world.visibleHazardRows; row++) {
        for(let column = firstColumn; column < firstColumn + world.visibleHazardColumns; column++) {
            showCell(world, world.hazards, world.shownHazards, "hazards_mc", "hazard", world.hazardTileSize, row, column);
        }
    }

    world.shownHazards = removeHiddenCells(world.shownHazards);
}

function showCell(world, cells, shownCells, layerName, exportName, size, row, column) {
    const cell = cells[row]?.[column];
    if(cell == null) {
        return;
    }

    cell.isShown = true;
    if(cell.clip != null) {
        return;
    }

    cell.clip = world.clip.child(layerName).attach(exportName, `t_${row}_${column}`, cell.depth);
    cell.clip.gotoAndStop(cell.tile);
    cell.clip.x = column * size;
    cell.clip.y = row * size;
    shownCells.push(cell);
}

function removeHiddenCells(cells) {
    const kept = [];
    for(const cell of cells) {
        if(cell.isShown) {
            kept.push(cell);
            continue;
        }

        cell.clip.remove();
        cell.clip = null;
    }

    return kept;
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
        return TILES.windLeft;
    }

    if(tile === TILES.coinInRightWind) {
        return TILES.windRight;
    }

    return TILES.empty;
}

export function canCollect(tile) {
    return tile === TILES.fuel || tile === TILES.coin || tile === TILES.bigCoin || tile === TILES.life || tile === TILES.coinInLeftWind || tile === TILES.coinInRightWind;
}
