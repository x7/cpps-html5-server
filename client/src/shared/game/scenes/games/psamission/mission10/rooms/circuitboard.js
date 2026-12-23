import Phaser from "phaser";
import { PuzzleRoom } from "../mission10Room.js";

const COLUMNS = 8;
const ROWS = 7;
const TILE = 111.6;
const BOARD_X = 280;
const BOARD_Y = 35;
const HINT_X = 1224;
const OPEN_HINT_X = 557;
const SMOKE_LENGTH = 25;
const WIRES = [
    { node: "purpleNode", color: 0x6600ff, start: [2, 7], end: [6, 4] },
    { node: "yellowNode", color: 0xffff00, start: [6, 7], end: [4, 1] },
    { node: "redNode", color: 0xff0000, start: [4, 7], end: [2, 1] }
];

export class CircuitBoardRoom extends PuzzleRoom {
    create() {
        this.width = 760;
        this.still = true;

        // circuitboardBackground
        this.add.image(75, 35, "circuitboardBackground");

        // board
        this.add.image(281, 98, "board");

        this.points = this.createPoints();
        this.lines = this.scene.add.graphics();
        this.container.add(this.lines);
        this.wires = WIRES.map((wire) => this.addWire(wire));

        // marker
        const marker = this.add.image(0, 0, "marker").setOrigin(0.5);

        // hint
        const hint = this.add.image(HINT_X, 205, "hint");

        // panel
        this.add.image(-101, 2, "panel");

        // resetButton
        const resetButton = this.addButton("resetButton", [113, 84], [113, 79], [109, 76], [113, 93]);

        // ironStand
        this.add.image(107, 408, "ironStand");

        // suckerStand
        this.add.image(95, 658, "suckerStand");

        // boxIron
        const boxIron = this.add.image(149, 240, "iron/0001");

        // boxSucker
        const boxSucker = this.add.image(141, 495, "sucker/0001");

        // iron
        const iron = this.add.sprite(0, 0, "iron/0001");
        iron.setDisplayOrigin(2, 232);

        // sucker
        const sucker = this.add.sprite(0, 0, "sucker/0001");
        sucker.setDisplayOrigin(3, 192);

        // leftExit
        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);

        // rightExit
        const rightExit = this.addHitArea(1380, 0, "rightExitHit", false);
        const toolButton = this.addZone(91, 390, 186, 408);

        // Creating animations starts here
        this.createSequence("iron", 2, 26, { rewind: true });
        this.createSequence("sucker", 2, 5, { rewind: true });
        this.createSequence("smoke", 1, SMOKE_LENGTH);
        // Creating animations ends here

        this.marker = marker;
        this.toolButton = toolButton;
        this.boxTools = { iron: boxIron, sucker: boxSucker };
        this.tools = { iron: iron, sucker: sucker };

        // Setting all interactives sprites starts here
        this.makeClickable(hint);
        this.makeClickable(boxIron);
        this.makeClickable(boxSucker);
        // Setting all interactives sprites ends here

        // All interactive events start here
        hint.on("pointerup", () => this.slideHint(hint));
        resetButton.on("pointerdown", () => this.reset());
        [toolButton, boxIron, boxSucker].forEach((part) => part.on("pointerdown", () => this.swapTool()));
        this.closeUpExits([leftExit, rightExit], () => {
            this.state.solarFailed = true;
            this.leave("giftshop", -2200);
        });
        // All interactive events end here

        this.reset();
    }

    createPoints() {
        const points = [];
        for(let idx = 0; idx < COLUMNS * ROWS; idx++) {
            const column = idx % COLUMNS + 1;
            const row = Math.floor(idx / COLUMNS) + 1;

            // point
            const image = this.add.sprite(Math.round(BOARD_X + column * TILE), Math.round(BOARD_Y + row * TILE), "point/0001").setOrigin(0.5);
            this.makeClickable(image);
            const point = { image: image, column: column, row: row, wire: null };
            image.on("pointerdown", () => this.clickPoint(point));
            points.push(point);
        }

        return points;
    }

    addWire({ node, color, start, end }) {
        const startPoint = this.findPoint(...start);
        const endPoint = this.findPoint(...end);

        // startNode
        const startNode = this.add.image(startPoint.image.x, startPoint.image.y, `${node}/0001`).setOrigin(0.5);

        // endNode
        const endNode = this.add.sprite(endPoint.image.x, endPoint.image.y, `${node}/0002`).setOrigin(0.5);
        const wire = { color: color, start: startPoint, end: endPoint, endNode: endNode, path: [startPoint] };
        this.makeClickable(startNode);
        startNode.on("pointerdown", () => this.clickStart(wire));

        return wire;
    }

    findPoint(column, row) {
        return this.points.find((point) => point.column === column && point.row === row);
    }

    isConnected(wire) {
        return wire.path.at(-1) === wire.end;
    }

    isSolved() {
        return this.wires.every((wire) => this.isConnected(wire));
    }

    reset() {
        this.current = null;
        this.erasing = false;
        this.wires.forEach((wire) => this.shorten(wire, 1));
        this.showChoices();
        this.showTool();
    }

    swapTool() {
        this.erasing = !this.erasing;
        this.showChoices();
        this.showTool();
    }

    showTool() {
        const { iron, sucker } = this.boxTools;
        iron.visible = this.erasing;
        sucker.visible = !this.erasing;
    }

    showChoices() {
        const { current } = this;
        this.choices = [];
        this.marker.visible = current != null;
        if(current != null) {
            const last = current.path.at(-1);
            this.marker.setPosition(last.image.x, last.image.y);
            this.choices = this.erasing || this.isConnected(current) ? [] : this.findChoices(current, last);
        }

        const frame = this.wires.indexOf(current) + 2;
        this.points.forEach((point) => this.goto(point.image, this.choices.includes(point) ? frame : 1));
    }

    findChoices(wire, { column, row }) {
        const nodes = this.wires.flatMap(({ start, end }) => [start, end]);

        return this.points.filter((point) => {
            const steps = Math.abs(point.column - column) + Math.abs(point.row - row);
            const isFree = point.wire == null && !nodes.includes(point);

            return steps === 1 && (isFree || point === wire.end);
        });
    }

    clickStart(wire) {
        if(this.isSolved()) {
            return;
        }

        this.current = wire;
        if(this.erasing && wire.path.length > 1) {
            this.playSound("erase", 1, 50);
            this.shorten(wire, 1);
        }

        this.showChoices();
    }

    clickPoint(point) {
        if(this.isSolved()) {
            return;
        }

        this.play(this.erasing ? this.tools.sucker : this.tools.iron, 2);
        if(this.choices.includes(point)) {
            this.connect(point);
            return;
        }

        if(point.wire == null) {
            return;
        }

        this.current = point.wire;
        if(this.erasing) {
            this.erase(point);
        }

        this.showChoices();
    }

    connect(point) {
        const { current } = this;
        point.wire = current;
        current.path.push(point);
        this.playSound("connect", 1, 50);
        this.addSmoke(point);
        this.goto(current.endNode, this.isConnected(current) ? 1 : 2);
        this.showChoices();
        if(this.isSolved()) {
            this.finish();
        }
    }

    addSmoke({ image, column, row }) {
        // smoke
        const smoke = this.add.sprite(image.x + column * 2 - 50, image.y + row * 2 - 246, "smoke/0001");
        this.container.moveBelow(smoke, this.marker);
        this.play(smoke, 1, () => smoke.destroy());
    }

    erase(point) {
        const { path } = point.wire;
        const place = path.indexOf(point);
        const isLast = place === path.length - 1;
        this.playSound("erase", 1, 50);
        this.shorten(point.wire, isLast ? place : place + 1);
    }

    shorten(wire, length) {
        for(const point of wire.path.splice(length)) {
            point.wire = null;
        }

        this.goto(wire.endNode, 2);
    }

    finish() {
        this.marker.visible = false;
        this.toolButton.visible = false;
        Object.values(this.boxTools).forEach((tool) => {
            tool.visible = false;
        });

        this.state.solarSolved = true;
        this.leaveSolved(500, "giftshop", -2200);
    }

    slideHint(hint) {
        const x = hint.x < HINT_X ? HINT_X : OPEN_HINT_X;
        this.scene.tweens.add({ targets: hint, x: x, duration: 1000, ease: "Quad.easeOut" });
    }

    tick({ x, y }) {
        const { iron, sucker } = this.tools;
        const nearTools = x >= 116 && x <= 1219 && y >= 279;
        const isOverBoard = x >= 326 && x <= 1219;
        const showTool = !this.isSolved() && (isOverBoard || nearTools);
        iron.visible = showTool && !this.erasing;
        sucker.visible = showTool && this.erasing;
        iron.setPosition(x, y);
        sucker.setPosition(x, y);
        this.drawWires();
    }

    drawWires() {
        this.lines.clear();
        for(const wire of this.wires) {
            if(this.isConnected(wire)) {
                this.drawWire(wire, Phaser.Math.Between(11, 28), 0xdddddd, 0.5);
            }

            this.drawWire(wire, 7, wire.color, 1);
        }
    }

    drawWire({ path }, thickness, color, alpha) {
        this.lines.lineStyle(thickness, color, alpha);
        this.lines.strokePoints(path.map((point) => point.image));
    }
}
