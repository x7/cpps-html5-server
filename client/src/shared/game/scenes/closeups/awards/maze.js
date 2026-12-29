const UP = 1;
const RIGHT = 2;
const DOWN = 4;
const LEFT = 8;
const ALL_WALLS = UP | RIGHT | DOWN | LEFT;
const OBSTACLE = -1;
const CELL_SIZE = 13;

const NEIGHBOURS = [
    { wall: LEFT, opposite: RIGHT, x: -1, y: 0 },
    { wall: RIGHT, opposite: LEFT, x: 1, y: 0 },
    { wall: UP, opposite: DOWN, x: 0, y: -1 },
    { wall: DOWN, opposite: UP, x: 0, y: 1 }
];

export class Maze {
    static WALL_UP = UP;
    static WALL_RIGHT = RIGHT;
    static WALL_DOWN = DOWN;
    static WALL_LEFT = LEFT;

    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.cells = Array.from({ length: height }, () => Array(width).fill(ALL_WALLS));
    }

    addObstacles(rows) {
        for(const [y, row] of rows.entries()) {
            this.cells[y] = row.map((blocked) => blocked ? OBSTACLE : ALL_WALLS);
        }
    }

    testObstacle(x, y) {
        return this.cells[y]?.[x] === OBSTACLE;
    }

    testWall(x, y, wall) {
        return (this.cells[y]?.[x] ?? 0) & wall;
    }

    generate(x, y) {
        const path = [];
        let current = { x: x, y: y };
        while(current != null) {
            const next = this.pickNeighbour(current);
            if(next == null) {
                current = path.pop();
                continue;
            }

            path.push(current);
            this.cells[current.y][current.x] &= ~next.wall;
            this.cells[next.y][next.x] &= ~next.opposite;
            current = next;
        }
    }

    pickNeighbour({ x, y }) {
        const closed = NEIGHBOURS
            .map((side) => ({ ...side, x: x + side.x, y: y + side.y }))
            .filter((side) => this.cells[side.y]?.[side.x] === ALL_WALLS);

        return closed[Math.floor(Math.random() * closed.length)];
    }

    render(walls) {
        for(const child of [...walls.children]) {
            child.remove();
        }

        for(let y = 0; y < this.height; y++) {
            for(let x = 0; x < this.width; x++) {
                this.renderCell(walls, x, y);
            }
        }
    }

    renderCell(walls, x, y) {
        if(this.testObstacle(x, y)) {
            addPart(walls, "block", x, y);
        }

        if(!this.testObstacle(x, y) && this.testWall(x, y, RIGHT)) {
            addPart(walls, "wallDown", x + 1, y);
        }

        if(this.testWall(x, y, DOWN)) {
            addPart(walls, "wallAcross", x, y + 1);
        }

        if(y === 0 && this.testWall(x, y, UP)) {
            addPart(walls, "wallAcross", x, y);
        }

        if(x === 0 && this.testWall(x, y, LEFT)) {
            addPart(walls, "wallDown", x, y);
        }
    }
}

function addPart(walls, name, x, y) {
    const depth = walls.nextLayer;
    const part = walls.attach(name, `wall${depth}`, depth);
    part.setPosition(x * CELL_SIZE, y * CELL_SIZE);
}
