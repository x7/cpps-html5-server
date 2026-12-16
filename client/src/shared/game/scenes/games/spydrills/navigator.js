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

export class Navigator extends Drill {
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

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.stage.child("instruction").visible = false;
        this.commands = [];
        this.containers = [];
        this.scroll = this.row.x;
        this.runs = 0;
        this.goals = 0;

        const { cells, startRow } = createMap();
        this.cells = cells;
        this.position = { column: cells.length - 1, row: startRow };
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
            this.cells[column].forEach((cell, row) => this.drawCell(cell, column * CELL, row * CELL, walls));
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
        const { x, y } = this.getCellCenter(this.position);
        this.bot.setPosition(x, y);
    }

    getCellCenter({ column, row }) {
        return { x: this.grid.x + CELL * (column + 0.5), y: this.grid.y + CELL * (row + 0.5) };
    }

    setShelfEnabled(enabled) {
        for(const name of ["left", "forward", "right"]) {
            this.shelf.child(`${name}CommandBlock`).onPress = enabled ? () => this.addCommand(name) : null;
        }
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
        const { width, height } = clip;
        clip.stop();
        this.commands.push({ name: name, clip: clip });
        this.row.child("commandCursor").x = x + COMMAND_SPACE;
        this.tween(clip, { x: [x + width / 2, x], y: [2.2 + height / 2, 2.2], scaleX: [0, 1], scaleY: [0, 1] }, 0.6, Quintic.Out);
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
        const { clip } = this.commands.pop();
        this.row.child("commandCursor").x = clip.x;
        this.tween(clip, { x: clip.x + clip.width / 2, y: clip.y + clip.height / 2, scaleX: 0, scaleY: 0 }, 0.6, Quintic.In, () => clip.remove());
    }

    scrollBy(distance) {
        this.scrollTo(this.scroll + distance, 0.5);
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

        const { time, next } = this.run;
        if(time > this.commands.length * COMMAND_TIME) {
            this.finishRun();
            return;
        }

        if(time >= next * COMMAND_TIME && next < this.commands.length) {
            this.run.next++;
            this.runCommand(next);
        }

        if(this.run != null) {
            this.run.time += this.tickTime;
        }
    }

    runCommand(index) {
        const { name, clip } = this.commands[index];
        const previous = this.commands[index - 1]?.clip;
        if(previous?.frame === 10) {
            previous.gotoAndStop("standby");
        }

        if(index > 0) {
            this.scrollBy(-COMMAND_SPACE);
        }

        clip.gotoAndStop("go");
        this.bot.child("turtleArt").gotoAndStop("go");
        if(name === "forward") {
            this.moveForward(clip);
            return;
        }

        this.turn(name);
    }

    turn(side) {
        const degrees = side === "left" ? -90 : 90;
        this.playSound("Rotate", { volume: 5 });
        this.bot.child("turtleArt").gotoAndPlay(side);
        this.tween(this.bot, { angle: [this.heading, this.heading + degrees] }, 0.8, Elastic.Out);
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
        this.tween(this.bot, point, 0.8, Back.Out);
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
        const { x, y } = this.getCellCenter(target);
        this.run = null;
        this.playSound("Death");
        this.slideTo({ x: (x * 2 + this.bot.x) / 3, y: (y * 2 + this.bot.y) / 3 });
        this.tween(this.bot, { scaleX: 1 / 30, scaleY: 1 / 30 }, 1, Phaser.Math.Easing.Linear);
        this.tween(this.bot, { angle: [this.heading, this.heading + 720] }, 2, Quadratic.Out, () => this.fail());
        this.clearCommands();
    }

    clearCommands() {
        const seconds = 0.5 + 0.1 * this.containers.length;
        while(this.commands.length > 0) {
            this.dropCommand();
        }

        this.scrollTo(COMMANDS_X, seconds);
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

// keeps rolling maps until every goal can be reached
function createMap() {
    const startRow = getRandomRow();
    const cells = Array.from({ length: COLUMNS }, (cell, column) => createColumn(column));
    cells[COLUMNS - 1][startRow].type = "start";
    for(const column of [0, 4, 8]) {
        cells[column][getRandomRow()].type = "goal";
    }

    return countReachableGoals(cells, startRow) === GOALS ? { cells: cells, startRow: startRow } : createMap();
}

function getRandomRow() {
    return Math.floor(Math.random() * ROWS);
}

// the further from the start, the more walls and holes
function createColumn(column) {
    const distance = 1 - column / COLUMNS;

    return Array.from({ length: ROWS }, () => {
        const roll = Math.random();
        if(roll < 0.3 * distance + 0.1) {
            return { type: "wall" };
        }

        return { type: roll < 0.7 * distance + 0.1 ? "trap" : "empty" };
    });
}

function countReachableGoals(cells, startRow) {
    const reached = new Set([cells[COLUMNS - 1][startRow]]);
    const queue = [[COLUMNS - 1, startRow]];
    for(const [column, row] of queue) {
        for(const [stepX, stepY] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const next = cells[column + stepX]?.[row + stepY];
            if(next != null && !reached.has(next) && next.type !== "wall" && next.type !== "trap") {
                reached.add(next);
                queue.push([column + stepX, row + stepY]);
            }
        }
    }

    return [...reached].filter((cell) => cell.type === "goal").length;
}
