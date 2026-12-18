import { playOnce } from "../cardjitsu/cardjitsuHelper.js";
import { hideBurst } from "./waterHelper.js";

const EMPTY = "e";
const FULL_AMOUNT = 20;
const STONE_SHAPES = 3;
const SMALL_BOARD_COLUMNS = 5;
const FIRST_VISIBLE_ROW = 2;
const MAX_ROWS = 9;
const TICKS_PER_ROW = 7 * 24;
const DROP_FRAMES = 50;
const WINNING_ELEMENTS = { f: "w", w: "s", s: "f" };

export class WaterBoard {
    constructor(game, layer) {
        this.game = game;
        this.layer = layer;
        this.rows = [];
        this.fallingRows = [];
        this.rowCount = 0;
        this.progress = 0;
        this.isMoving = false;
    }

    build(rows) {
        for(const cells of rows) {
            this.addRow(cells);
        }
    }

    // the newest row is always first, at the top of the waterfall
    addRow(cells) {
        this.rowCount++;
        this.progress = 0;
        this.rows.unshift(new WaterRow(this, cells, this.rowCount));
        if(this.rows.length > MAX_ROWS) {
            this.dropRow(this.rows.pop());
        }

        this.placeRows();
    }

    dropRow(row) {
        this.fallingRows.push(row);
        row.drop(() => {
            this.fallingRows.shift();
            this.game.onRowGone();
        });
    }

    update() {
        if(this.isMoving) {
            this.progress += 1 / TICKS_PER_ROW;
            this.placeRows();
        }
    }

    placeRows() {
        this.rows.forEach((row, index) => row.place(index, this.progress));
        for(const row of this.fallingRows) {
            row.place(MAX_ROWS, this.progress);
        }
    }

    get cells() {
        return this.rows.flatMap((row) => row.cells);
    }

    getCell(id) {
        return this.cells.find((cell) => cell.id === id);
    }

    getLaunchingCells() {
        return this.rows[FIRST_VISIBLE_ROW - 1].cells;
    }

    openAround(center) {
        for(const cell of this.cells) {
            const rowsUp = center.row.index - cell.row.index;
            const columnsLeft = center.column - cell.column;
            if(Math.abs(rowsUp) <= 1 && Math.abs(columnsLeft) <= 1 && cell.player == null) {
                cell.open(rowsUp, columnsLeft);
                continue;
            }

            cell.close();
        }
    }

    close() {
        for(const cell of this.cells) {
            cell.close();
        }
    }

    changeCells(targetId, element, changes) {
        const target = this.getCell(targetId);
        for(const change of changes) {
            const cell = this.getCell(change.id);
            if(cell == null) {
                continue;
            }

            cell.change(change.element, change.amount);
            if(changes.length > 1) {
                target?.burstTo(cell, element);
            }
        }
    }

    washRow(index) {
        const row = this.rows[index];
        if(row != null) {
            row.clip.visible = false;
        }
    }
}

class WaterRow {
    constructor(board, cells, number) {
        this.isSmall = cells.length === SMALL_BOARD_COLUMNS;
        // older rows lie in front of the newer ones
        this.clip = board.layer.createEmpty(`row${number}`, 10000 - number);
        this.clip.visible = false;
        this.cells = cells.map((cell, column) => new WaterCell(board.game, this, cell, column));
        this.index = 0;
    }

    place(index, progress) {
        const position = index + progress;
        const [left, top] = this.isSmall ? [-48, 104] : [-106, 133];
        this.index = index;
        this.clip.setPosition(left + position * 58, top + position * 29);
        if(index === FIRST_VISIBLE_ROW) {
            this.clip.visible = true;
        }
    }

    drop(onDropped) {
        for(const cell of this.cells) {
            cell.close();
            cell.clip.gotoAndPlay("drop");
        }

        playOnce(this.cells[0].clip, DROP_FRAMES, () => {
            this.clip.remove();
            onDropped();
        });
    }
}

class WaterCell {
    constructor(game, row, { id, element, amount }, column) {
        this.game = game;
        this.row = row;
        this.column = column;
        this.id = id;
        this.player = null;
        this.isOpen = false;
        this.isHovered = false;

        this.clip = row.clip.attach("lib_cell", `cell${column}`, 10 - column);
        this.clip.setPosition(column * 48, -column * 24);
        this.clip.child("hitarea").visible = false;
        this.clip.child("player").visible = false;
        hideBurst(this.clip.child("burst"));
        this.show(element, amount);
    }

    get isEmpty() {
        return this.element === EMPTY;
    }

    getPlace() {
        return { x: this.row.clip.x + this.clip.x, y: this.row.clip.y + this.clip.y };
    }

    accepts(element) {
        const isFull = this.element === element && this.amount === FULL_AMOUNT;

        return !isFull && this.element !== WINNING_ELEMENTS[element];
    }

    show(element, amount) {
        if(element !== this.element) {
            this.shape = Math.ceil(Math.random() * STONE_SHAPES);
        }

        this.element = element;
        this.amount = amount;
        this.clip.child("boat").gotoAndStop(element);
        this.clip.child("boat.element").gotoAndStop(amount);
        this.paintStone();
    }

    paintStone() {
        const stone = this.clip.child("boat.element.boat");
        showStone(stone, this.shape, this.isOpen);
        stone.setScale(this.isOpen && this.isHovered ? 1.1 : 0.9);
    }

    open(rowsUp, columnsLeft) {
        const rowName = { "-1": "bot", 0: "mid", 1: "top" }[rowsUp];
        const columnName = { "-1": "right", 0: "mid", 1: "left" }[columnsLeft];
        this.clip.child("hitarea").gotoAndStop(rowName + columnName);
        this.clip.onPress = () => this.game.onCellClick(this);
        this.clip.onRollOver = () => this.hover(true);
        this.clip.onRollOut = () => this.hover(false);
        this.isOpen = true;
        this.paintStone();
    }

    close() {
        this.clip.onPress = null;
        this.clip.onRollOver = null;
        this.clip.onRollOut = null;
        this.isOpen = false;
        this.isHovered = false;
        this.paintStone();
    }

    hover(isHovered) {
        this.isHovered = isHovered;
        this.paintStone();
    }

    change(element, amount) {
        this.game.showPoof(this, getPoofName(amount - this.amount));
        this.show(element, amount);
    }

    burstTo(cell, element) {
        if(cell.row.index < FIRST_VISIBLE_ROW) {
            return;
        }

        const part = (cell.row.index - this.row.index + 1) * 3 + cell.column - this.column + 2;
        const burst = this.clip.child("burst");
        const splash = burst.child(`eBurst_${part}`);
        burst.gotoAndPlay("burst");
        if(splash != null) {
            splash.visible = true;
            splash.gotoAndStop(element);
        }
    }
}

export function showStone(stone, shape, isOpen) {
    const lightStone = stone.child("base1");
    const darkStone = stone.child("base2");
    lightStone.visible = isOpen;
    darkStone.visible = !isOpen;
    lightStone.gotoAndStop(shape);
    darkStone.gotoAndStop(shape);
}

function getPoofName(difference) {
    if(difference === 0) {
        return "poof_same";
    }

    return difference > 0 ? "poof_big" : "poof_small";
}
