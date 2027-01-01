import drillLayouts from "../../../gamedata/games/spydrills/drillLayouts.json";
import { createDeck, shuffle } from "./drill.js";

export const COLUMNS = 24;
export const ROWS = 14;

const SECTOR_COLUMNS = 8;
const SECTOR_ROWS = 7;

const WALLS = { up: 1, right: 2, down: 4, left: 8 };
const ALL_WALLS = 15;

export const DIRECTIONS = {
    up: { x: 0, y: -1, opposite: "down" },
    right: { x: 1, y: 0, opposite: "left" },
    down: { x: 0, y: 1, opposite: "up" },
    left: { x: -1, y: 0, opposite: "right" }
};

const SIDES = ["up", "right", "down", "left"];

export function createMaze() {
    const maze = {
        cells: createCells(),
        chips: [],
        hazards: [],
        charger: null,
        key: null,
        lock: null
    };
    placeStations(maze);
    placeHazards(maze);
    placeScenery(maze);
    carvePaths(maze);
    openCell(maze, maze.charger);
    openCell(maze, maze.key);
    openDeadEnds(maze);
    setWall(maze, maze.lock.x, maze.lock.y, "down", true);

    return maze;
}

export function readMaze(puzzle) {
    const cells = puzzle.walls.map((row) => [...row].map((walls) => ({ walls: parseInt(walls, 16), obstacle: null })));
    for(const [x, y] of puzzle.scenery) {
        cells[y][x].obstacle = "scenery";
    }

    return { ...puzzle, cells: cells };
}

function createCells() {
    const cells = [];
    for(let y = 0; y < ROWS; y++) {
        const row = [];
        for(let x = 0; x < COLUMNS; x++) {
            row.push({ walls: ALL_WALLS, obstacle: null });
        }

        cells.push(row);
    }

    return cells;
}

function getCell(maze, x, y) {
    if(maze.cells[y] == null) {
        return null;
    }

    return maze.cells[y][x] ?? null;
}

export function hasWall(maze, x, y, side) {
    const cell = getCell(maze, x, y);
    if(cell == null) {
        return false;
    }

    return (cell.walls & WALLS[side]) !== 0;
}

export function removeWall(maze, x, y, side) {
    setWall(maze, x, y, side, false);
}

function setWall(maze, x, y, side, isClosed) {
    const step = DIRECTIONS[side];
    const cell = maze.cells[y][x];
    const neighbour = getCell(maze, x + step.x, y + step.y);
    cell.walls = changeWall(cell.walls, WALLS[side], isClosed);
    if(neighbour != null) {
        neighbour.walls = changeWall(neighbour.walls, WALLS[step.opposite], isClosed);
    }
}

function changeWall(walls, wall, isClosed) {
    if(isClosed) {
        return walls | wall;
    }

    return walls & ~wall;
}

function randomBelow(limit) {
    return Math.floor(Math.random() * limit);
}

function isObstacle(maze, x, y) {
    const cell = getCell(maze, x, y);

    return cell != null && cell.obstacle != null;
}

function hasNeighbours(maze, x, y) {
    for(let i = 0; i < 9; i++) {
        if(isObstacle(maze, x + i % 3 - 1, y + Math.floor(i / 3) - 1)) {
            return true;
        }
    }

    return false;
}

function getFilledSpots(shape, x, y) {
    const spots = [];
    for(let row = 0; row < shape.length; row++) {
        for(let column = 0; column < shape[row].length; column++) {
            spots.push({ x: x + column, y: y + row, isFilled: shape[row][column] === "x" });
        }
    }

    return spots;
}

function addShape(maze, x, y, shape, obstacle) {
    const spots = getFilledSpots(shape, x, y);
    for(const spot of spots) {
        if(spot.isFilled && hasNeighbours(maze, spot.x, spot.y)) {
            return false;
        }
    }

    for(const spot of spots) {
        if(spot.isFilled) {
            maze.cells[spot.y][spot.x].obstacle = obstacle;
        }
    }

    return true;
}

function placeStations(maze) {
    const mazeData = drillLayouts.chipMaze;
    const stations = shuffle(["chip", "chip", "chip", "lockedChip", "charger", "key"]);
    for(let sector = 0; sector < stations.length; sector++) {
        const station = stations[sector];
        const isChip = station === "chip" || station === "lockedChip";
        const shape = isChip ? mazeData.chipShape : mazeData.crossShape;
        const x = SECTOR_COLUMNS * (sector % 3) + randomBelow(SECTOR_COLUMNS - 4) + 1;
        const y = SECTOR_ROWS * Math.floor(sector / 3) + randomBelow(SECTOR_ROWS - shape.length - 1) + 1;
        addShape(maze, x, y, shape, "station");
        placeStation(maze, station, x, y);
    }
}

function placeStation(maze, station, x, y) {
    if(station === "charger") {
        maze.charger = { x: x + 1, y: y + 1 };
        return;
    }

    if(station === "key") {
        maze.key = { x: x + 1, y: y + 1 };
        maze.hazards.push({ x: x, y: y }, { x: x + 2, y: y }, { x: x + 2, y: y + 2 }, { x: x, y: y + 2 });

        return;
    }

    maze.chips.push({ x: x, y: y });
    if(station === "lockedChip") {
        maze.lock = { x: x + 1, y: y + 3 };
        return;
    }

    for(const side of [x, x + 2]) {
        if(Math.random() > 0.5) {
            maze.hazards.push({ x: side, y: y + 3 });
            continue;
        }

        maze.cells[y + 3][side].obstacle = "scenery";
    }
}

function placeHazards(maze) {
    const wanted = maze.hazards.length + 9 + randomBelow(4);
    for(let tries = 0; tries < 150 && maze.hazards.length < wanted; tries++) {
        const x = randomBelow(COLUMNS - 2) + 1;
        const y = randomBelow(ROWS - 2) + 1;
        if(addShape(maze, x, y, ["x"], "hazard")) {
            maze.hazards.push({ x: x, y: y });
        }
    }
}

function placeScenery(maze) {
    const dealShape = createDeck(drillLayouts.chipMaze.sceneryShapes);
    let left = 13 + randomBelow(10);
    for(let tries = 0; tries < 200 && left > 0; tries++) {
        const shape = dealShape();
        const x = randomBelow(COLUMNS - shape[0].length - 1) + 1;
        const y = randomBelow(ROWS - shape.length - 1) + 1;
        if(addShape(maze, x, y, shape, "scenery")) {
            left--;
        }
    }
}

function getClosedSides(maze, x, y) {
    const sides = [];
    for(const side of SIDES) {
        const cell = getCell(maze, x + DIRECTIONS[side].x, y + DIRECTIONS[side].y);
        if(cell != null && cell.obstacle == null && cell.walls === ALL_WALLS) {
            sides.push(side);
        }
    }

    return sides;
}

function carvePaths(maze) {
    const path = [{ x: 0, y: COLUMNS / 2 }];
    while(path.length > 0) {
        const spot = path[path.length - 1];
        const sides = getClosedSides(maze, spot.x, spot.y);
        if(sides.length === 0) {
            path.pop();
            continue;
        }

        const side = sides[randomBelow(sides.length)];
        removeWall(maze, spot.x, spot.y, side);
        path.push({ x: spot.x + DIRECTIONS[side].x, y: spot.y + DIRECTIONS[side].y });
    }
}

function openCell(maze, spot) {
    maze.cells[spot.y][spot.x].obstacle = null;
    for(const side of SIDES) {
        removeWall(maze, spot.x, spot.y, side);
    }
}

function getDeadEndExit(cell) {
    for(const side of SIDES) {
        if(cell.walls === ALL_WALLS - WALLS[side]) {
            return DIRECTIONS[side].opposite;
        }
    }

    return null;
}

function openDeadEnds(maze) {
    let left = 13 + randomBelow(6);
    for(let tries = 0; tries < 2000 && left > 0; tries++) {
        const x = randomBelow(COLUMNS);
        const y = randomBelow(ROWS);
        const cell = maze.cells[y][x];
        const exit = getDeadEndExit(cell);
        if(cell.obstacle != null || exit == null) {
            continue;
        }

        const neighbour = getCell(maze, x + DIRECTIONS[exit].x, y + DIRECTIONS[exit].y);
        if(neighbour != null && neighbour.obstacle == null) {
            removeWall(maze, x, y, exit);
            left--;
        }
    }
}
