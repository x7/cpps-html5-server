import drillData from "../../../gamedata/games/spydrills/drills.json";
import { createDeck, shuffle } from "./drill.js";

export const COLUMNS = 24;
export const ROWS = 14;

const SECTOR_COLUMNS = 8;
const SECTOR_ROWS = 7;

// each side of a cell that has a wall is added up, the pictures are in the same order
const WALLS = { up: 1, right: 2, down: 4, left: 8 };
const ALL_WALLS = 15;

export const DIRECTIONS = {
    up: { x: 0, y: -1, opposite: "down" },
    right: { x: 1, y: 0, opposite: "left" },
    down: { x: 0, y: 1, opposite: "up" },
    left: { x: -1, y: 0, opposite: "right" }
};

export function createMaze() {
    const maze = {
        cells: Array.from({ length: ROWS }, () => Array.from({ length: COLUMNS }, () => ({ walls: ALL_WALLS, obstacle: null }))),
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
    addWall(maze, maze.lock.x, maze.lock.y, "down");

    return maze;
}

// outside of the maze there are no walls, the original lets you walk around it too
export function hasWall({ cells }, x, y, side) {
    return ((cells[y]?.[x]?.walls ?? 0) & WALLS[side]) !== 0;
}

export function removeWall(maze, x, y, side) {
    changeWall(maze, x, y, side, (walls, wall) => walls & ~wall);
}

function addWall(maze, x, y, side) {
    changeWall(maze, x, y, side, (walls, wall) => walls | wall);
}

// a wall belongs to the cells on both sides of it
function changeWall({ cells }, x, y, side, change) {
    const step = DIRECTIONS[side];
    const cell = cells[y][x];
    const neighbour = cells[y + step.y]?.[x + step.x];
    cell.walls = change(cell.walls, WALLS[side]);
    if(neighbour != null) {
        neighbour.walls = change(neighbour.walls, WALLS[step.opposite]);
    }
}

function randomBelow(limit) {
    return Math.floor(Math.random() * limit);
}

function isObstacle({ cells }, x, y) {
    return cells[y]?.[x]?.obstacle != null;
}

function hasNeighbours(maze, x, y) {
    return [-1, 0, 1].some((stepY) => [-1, 0, 1].some((stepX) => isObstacle(maze, x + stepX, y + stepY)));
}

function addShape(maze, x, y, shape, obstacle) {
    const spots = shape.flatMap((line, row) => [...line].map((mark, column) => ({ mark: mark, x: x + column, y: y + row })));
    const filled = spots.filter(({ mark }) => mark === "x");
    if(filled.some((spot) => hasNeighbours(maze, spot.x, spot.y))) {
        return false;
    }

    for(const spot of filled) {
        maze.cells[spot.y][spot.x].obstacle = obstacle;
    }

    return true;
}

// every station gets its own sixth of the maze
function placeStations(maze) {
    const { chipShape, crossShape } = drillData.chipMaze;
    shuffle(["chip", "chip", "chip", "lockedChip", "charger", "key"]).forEach((station, sector) => {
        const shape = station.toLowerCase().includes("chip") ? chipShape : crossShape;
        const x = SECTOR_COLUMNS * (sector % 3) + randomBelow(SECTOR_COLUMNS - 4) + 1;
        const y = SECTOR_ROWS * Math.floor(sector / 3) + randomBelow(SECTOR_ROWS - shape.length - 1) + 1;
        addShape(maze, x, y, shape, "station");
        const center = { x: x + 1, y: y + 1 };
        if(station === "charger" || station === "key") {
            maze[station] = center;
        }

        if(station === "key") {
            maze.hazards.push({ x: x, y: y }, { x: x + 2, y: y }, { x: x + 2, y: y + 2 }, { x: x, y: y + 2 });
        }

        if(shape === chipShape) {
            maze.chips.push({ x: x, y: y });
            placeGate(maze, station, x + 1, y + 3);
        }
    });
}

// the way into a chip has a gate, or hazards and scenery next to it
function placeGate(maze, station, x, y) {
    if(station === "lockedChip") {
        maze.lock = { x: x, y: y };
        return;
    }

    for(const side of [x - 1, x + 1]) {
        if(Math.random() > 0.5) {
            maze.hazards.push({ x: side, y: y });
            continue;
        }

        maze.cells[y][side].obstacle = "scenery";
    }
}

function placeHazards(maze) {
    const wanted = maze.hazards.length + 9 + randomBelow(4);
    for(let tries = 0; tries < 150 && maze.hazards.length < wanted; tries++) {
        const spot = { x: randomBelow(COLUMNS - 2) + 1, y: randomBelow(ROWS - 2) + 1 };
        if(addShape(maze, spot.x, spot.y, ["x"], "hazard")) {
            maze.hazards.push(spot);
        }
    }
}

function placeScenery(maze) {
    const dealShape = createDeck(drillData.chipMaze.sceneryShapes);
    let left = 13 + randomBelow(10);
    for(let tries = 0; tries < 200 && left > 0; tries++) {
        const shape = dealShape();
        const x = randomBelow(COLUMNS - shape[0].length - 1) + 1;
        const y = randomBelow(ROWS - shape.length - 1) + 1;
        left -= addShape(maze, x, y, shape, "scenery") ? 1 : 0;
    }
}

// walks to random cells it hasn't seen yet, and back when it's stuck
function carvePaths(maze) {
    const path = [{ x: 0, y: COLUMNS / 2 }];
    while(path.length > 0) {
        const { x, y } = path.at(-1);
        const sides = Object.keys(DIRECTIONS).filter((side) => {
            const cell = maze.cells[y + DIRECTIONS[side].y]?.[x + DIRECTIONS[side].x];

            return cell != null && cell.obstacle == null && cell.walls === ALL_WALLS;
        });
        if(sides.length === 0) {
            path.pop();
            continue;
        }

        const side = sides[randomBelow(sides.length)];
        removeWall(maze, x, y, side);
        path.push({ x: x + DIRECTIONS[side].x, y: y + DIRECTIONS[side].y });
    }
}

function openCell(maze, { x, y }) {
    maze.cells[y][x].obstacle = null;
    for(const side of Object.keys(DIRECTIONS)) {
        removeWall(maze, x, y, side);
    }
}

function openDeadEnds(maze) {
    let left = 13 + randomBelow(6);
    for(let tries = 0; tries < 2000 && left > 0; tries++) {
        const x = randomBelow(COLUMNS);
        const y = randomBelow(ROWS);
        const { walls, obstacle } = maze.cells[y][x];
        const entrance = Object.keys(DIRECTIONS).find((side) => walls === ALL_WALLS - WALLS[side]);
        if(obstacle != null || entrance == null) {
            continue;
        }

        const { opposite } = DIRECTIONS[entrance];
        if(!isObstacle(maze, x + DIRECTIONS[opposite].x, y + DIRECTIONS[opposite].y)) {
            removeWall(maze, x, y, opposite);
            left--;
        }
    }
}
