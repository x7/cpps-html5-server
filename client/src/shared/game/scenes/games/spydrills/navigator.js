import Phaser from "phaser";
import { Drill } from "./drill.js";

const { Quintic, Back, Elastic, Quadratic } = Phaser.Math.Easing;

const CELL = 36;
const COLUMNS = 12;
const ROWS = 5;
const GOALS = 3;

const COMMAND_TIME = 1000;
const COMMAND_SPACE = 34.1;
const SHOWN_COMMANDS = 5;
const COMMANDS_X = -56.5;

const CELL_TYPES = { w: "wall", t: "trap", g: "goal", s: "start", ".": "empty" };

const NEIGHBOURS = [
    { column: 0, row: 1 },
    { column: 0, row: -1 },
    { column: 1, row: 0 },
    { column: -1, row: 0 }
];

export class Navigator extends Drill {
    createPuzzle() {
        return createMap();
    }

    showInstructions() {
        this.attachEngageButton(this.stage.child("instruction"), () => this.startGame());
        this.grid = this.stage.child("grid");
        this.shelf = this.stage.child("shelf");
        this.timeline = this.stage.child("timeline");
        this.row = this.timeline.child("commands");
        this.bot = this.stage.child("turtle");
        this.bot.child("turtleArt").gotoAndStop("standby");
        this.timeline.child("progressBar").gotoAndStop(1);
        this.setTimelineEnabled(false);
    }

    startGame() {
        this.stage.child("instruction").visible = false;
        this.commands = [];
        this.containers = [];
        this.scroll = this.row.x;
        this.runs = 0;
        this.goals = 0;

        this.cells = this.puzzle.columns?.map(readColumn) ?? this.puzzle.cells;
        this.position = { column: COLUMNS - 1, row: this.puzzle.startRow };
        this.drawMap();
        this.bot.swapWith(this.grid);
        this.bot.angle = 270;
        this.heading = 270;
        this.placeBot();
        this.setShelfEnabled(true);
        this.timeline.child("executeButton").onPress = () => this.runCommands();
        this.timeline.child("backspaceButton").onPress = () => this.removeLastCommand();
    }

    drawMap() {
        const walls = this.stage.createEmpty("walls", this.stage.nextLayer);
        walls.setPosition(this.grid.x, this.grid.y);
        for(let column = this.cells.length - 1; column >= 0; column--) {
            for(let row = 0; row < this.cells[column].length; row++) {
                this.drawCell(this.cells[column][row], column * CELL, row * CELL, walls);
            }
        }
    }

    drawCell(cell, x, y, walls) {
        if(cell.type === "trap") {
            this.attach("EmptyBlock", x, y, this.grid);
            return;
        }

        this.attach("Block", x, y, this.grid).gotoAndStop("flat");
        if(cell.type === "wall") {
            this.attach("Block", x, y, walls).gotoAndStop("raised");
        }

        if(cell.type === "goal") {
            cell.clip = this.attach("Block", x, y, this.grid);
            cell.clip.gotoAndStop("goal");
        }
    }

    placeBot() {
        const center = this.getCellCenter(this.position);
        this.bot.setPosition(center.x, center.y);
    }

    getCellCenter(spot) {
        return { x: this.grid.x + CELL * (spot.column + 0.5), y: this.grid.y + CELL * (spot.row + 0.5) };
    }

    setShelfEnabled(enabled) {
        this.setCommandBlockEnabled("left", enabled);
        this.setCommandBlockEnabled("forward", enabled);
        this.setCommandBlockEnabled("right", enabled);
    }

    setCommandBlockEnabled(name, enabled) {
        const block = this.shelf.child(`${name}CommandBlock`);
        if(!enabled) {
            block.onPress = null;
            return;
        }

        block.onPress = () => this.addCommand(name);
    }

    setTimelineEnabled(enabled) {
        this.canEdit = enabled;
        this.timeline.child("executeButtonDisabled").visible = !enabled;
        this.timeline.child("backspaceButtonDisabled").visible = !enabled;
    }

    addCommand(name) {
        this.playSound("Add", { volume: 4 });
        this.setTimelineEnabled(true);
        if(this.commands.length >= SHOWN_COMMANDS) {
            this.scrollBy(-COMMAND_SPACE);
            const container = this.attach("CommandContainer", 205 + this.containers.length * COMMAND_SPACE, 0, this.row);
            container.width = COMMAND_SPACE;
            container.height = 31.95;
            this.containers.push(container);
        }

        const x = 43 + this.commands.length * COMMAND_SPACE;
        const clip = this.attach(`CommandBlock${Phaser.Utils.String.UppercaseFirst(name)}`, x, 2.2, this.row);
        clip.stop();
        this.commands.push({ name: name, clip: clip });
        this.row.child("commandCursor").x = x + COMMAND_SPACE;
        this.tween(clip, { x: [x + clip.width / 2, x], y: [2.2 + clip.height / 2, 2.2], scaleX: [0, 1], scaleY: [0, 1] }, 0.6, Quintic.Out, null);
        if(this.commands.length === 80) {
            this.setShelfEnabled(false);
        }
    }

    removeLastCommand() {
        if(!this.canEdit || this.commands.length === 0) {
            return;
        }

        this.playSound("Remove", { volume: 4 });
        if(this.commands.length > SHOWN_COMMANDS) {
            this.scrollBy(COMMAND_SPACE);
        }

        this.dropCommand();
        this.setTimelineEnabled(this.commands.length > 0);
        this.setShelfEnabled(true);
    }

    dropCommand() {
        this.containers.pop()?.remove();
        const clip = this.commands.pop().clip;
        this.row.child("commandCursor").x = clip.x;
        this.tween(clip, { x: clip.x + clip.width / 2, y: clip.y + clip.height / 2, scaleX: 0, scaleY: 0 }, 0.6, Quintic.In, () => clip.remove());
    }

    scrollBy(distance) {
        this.scrollTo(this.scroll + distance, 0.5, null);
    }

    scrollTo(x, seconds, onDone) {
        if(this.scrollTween != null && !this.scrollTween.stopped) {
            this.scrollTween.stopped = true;
            this.row.x = this.scroll;
        }

        this.scroll = x;
        this.scrollTween = this.tween(this.row, { x: x }, seconds, Quintic.InOut, onDone);
    }

    runCommands() {
        if(!this.canEdit || this.commands.length === 0) {
            return;
        }

        this.runs++;
        this.setShelfEnabled(false);
        this.setTimelineEnabled(false);
        this.scrollTo(COMMANDS_X, 0.5 + 0.1 * this.containers.length, () => {
            this.run = { time: 0, next: 0 };
        });
    }

    update() {
        if(this.run == null) {
            return;
        }

        const next = this.run.next;
        if(this.run.time > this.commands.length * COMMAND_TIME) {
            this.finishRun();
            return;
        }

        if(this.run.time >= next * COMMAND_TIME && next < this.commands.length) {
            this.run.next++;
            this.runCommand(next);
        }

        if(this.run != null) {
            this.run.time += this.tickTime;
        }
    }

    runCommand(index) {
        const command = this.commands[index];
        const clip = command.clip;
        this.moves.push(command.name);
        if(index > 0 && this.commands[index - 1].clip.frame === 10) {
            this.commands[index - 1].clip.gotoAndStop("standby");
        }

        if(index > 0) {
            this.scrollBy(-COMMAND_SPACE);
        }

        clip.gotoAndStop("go");
        this.bot.child("turtleArt").gotoAndStop("go");
        if(command.name === "forward") {
            this.moveForward(clip);
            return;
        }

        this.turn(command.name);
    }

    turn(side) {
        const degrees = side === "left" ? -90 : 90;
        this.playSound("Rotate", { volume: 5 });
        this.bot.child("turtleArt").gotoAndPlay(side);
        this.tween(this.bot, { angle: [this.heading, this.heading + degrees] }, 0.8, Elastic.Out, null);
        this.heading += degrees;
    }

    moveForward(commandClip) {
        const heading = this.heading * Math.PI / 180;
        const target = {
            column: this.position.column + Math.round(Math.sin(heading)),
            row: this.position.row - Math.round(Math.cos(heading))
        };
        const cell = this.cells[target.column]?.[target.row];
        if(cell == null || cell.type === "trap") {
            commandClip.gotoAndPlay("error");
            this.fallOff(target);

            return;
        }

        if(cell.type === "wall") {
            commandClip.gotoAndPlay("error");
            this.bot.child("turtleArt").gotoAndPlay("bump");
            this.playSound("Bump", { volume: 2 });

            return;
        }

        this.position = target;
        this.slideTo(this.getCellCenter(target));
        if(cell.type === "goal" && !cell.isClean) {
            this.cleanGoal(cell);
        }
    }

    slideTo(point) {
        this.playSound("Move", { volume: 3 });
        this.tween(this.bot, { x: point.x, y: point.y }, 0.8, Back.Out, null);
    }

    cleanGoal(cell) {
        cell.isClean = true;
        cell.clip.gotoAndPlay("goalComplete");
        this.bot.child("turtleArt").gotoAndPlay("clean");
        this.playSound("Clean", { volume: 5 });
        this.goals++;
        if(this.goals === GOALS) {
            this.succeed();
        }
    }

    fallOff(target) {
        const center = this.getCellCenter(target);
        this.run = null;
        this.playSound("Death");
        this.slideTo({ x: (center.x * 2 + this.bot.x) / 3, y: (center.y * 2 + this.bot.y) / 3 });
        this.tween(this.bot, { scaleX: 1 / 30, scaleY: 1 / 30 }, 1, Phaser.Math.Easing.Linear, null);
        this.tween(this.bot, { angle: [this.heading, this.heading + 720] }, 2, Quadratic.Out, () => this.fail());
        this.clearCommands();
    }

    clearCommands() {
        const seconds = 0.5 + 0.1 * this.containers.length;
        while(this.commands.length > 0) {
            this.dropCommand();
        }

        this.scrollTo(COMMANDS_X, seconds, null);
        this.setTimelineEnabled(false);
    }

    finishRun() {
        this.run = null;
        this.clearCommands();
        this.bot.child("turtleArt").gotoAndPlay("standby");
        this.timeline.child("progressBar").gotoAndStop(this.runs + 1);
        if(this.runs === 5) {
            this.after(1000, () => this.fail());
            return;
        }

        this.setShelfEnabled(true);
    }
}

function readColumn(column) {
    return [...column].map((letter) => ({ type: CELL_TYPES[letter] }));
}

function createMap() {
    let map = rollMap();
    while(countReachableGoals(map.cells, map.startRow) !== GOALS) {
        map = rollMap();
    }

    return map;
}

function rollMap() {
    const startRow = getRandomRow();
    const cells = [];
    for(let column = 0; column < COLUMNS; column++) {
        cells.push(createColumn(column));
    }

    cells[COLUMNS - 1][startRow].type = "start";
    cells[0][getRandomRow()].type = "goal";
    cells[4][getRandomRow()].type = "goal";
    cells[8][getRandomRow()].type = "goal";

    return { cells: cells, startRow: startRow };
}

function getRandomRow() {
    return Math.floor(Math.random() * ROWS);
}

function createColumn(column) {
    const distance = 1 - column / COLUMNS;
    const cells = [];
    for(let row = 0; row < ROWS; row++) {
        cells.push(createCell(distance));
    }

    return cells;
}

function createCell(distance) {
    const roll = Math.random();
    if(roll < 0.3 * distance + 0.1) {
        return { type: "wall" };
    }

    return { type: roll < 0.7 * distance + 0.1 ? "trap" : "empty" };
}

function countReachableGoals(cells, startRow) {
    const reached = new Set([cells[COLUMNS - 1][startRow]]);
    const queue = [{ column: COLUMNS - 1, row: startRow }];
    for(let i = 0; i < queue.length; i++) {
        for(const step of NEIGHBOURS) {
            reachCell(cells, reached, queue, queue[i].column + step.column, queue[i].row + step.row);
        }
    }

    let goals = 0;
    for(const cell of reached) {
        if(cell.type === "goal") {
            goals++;
        }
    }

    return goals;
}

function reachCell(cells, reached, queue, column, row) {
    const cell = cells[column]?.[row];
    if(cell == null || reached.has(cell) || cell.type === "wall" || cell.type === "trap") {
        return;
    }

    reached.add(cell);
    queue.push({ column: column, row: row });
}
