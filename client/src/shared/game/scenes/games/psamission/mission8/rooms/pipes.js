import { Mission8Room } from "../mission8Room.js";

const TILE_SIZE = 120;
const BOARD_X = 220;
const BOARD_Y = 160;
const ROWS = 6;
const COLUMNS = 8;
const SHAKE_STEPS = 58;
const TILE_SCALE = TILE_SIZE / 271;

const PIPE_ENDS = {
    1: ["up", "down"], 2: ["right", "left"], 3: ["right", "down"],
    4: ["down", "left"], 5: ["left", "up"], 6: ["up", "right"]
};
const OPPOSITES = { up: "down", right: "left", down: "up", left: "right" };

export class PipesRoom extends Mission8Room {
    create() {
        this.still = true;
        this.tiles = [];

        // pipesBackground
        this.add.image(0, 0, "pipesBackground");

        // boiler
        const boiler = this.add.image(-601, -242, "boiler");

        // gauge
        const gauge = this.addLoop(1200, 276, "gauge", 61);

        // frontPipes
        this.add.image(196, -24, "frontPipes");

        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);
        const rightExit = this.addHitArea(1206, -2, "rightExitHit", false);

        // Creating animations starts here
        this.createSequence("gauge", 2, 60, { repeat: -1 });
        this.createSequence("steam", 1, 41, { repeat: -1 });
        // Creating animations ends here

        for(let spot = 0; spot < ROWS * COLUMNS; spot++) {
            this.addTile(spot % COLUMNS, Math.floor(spot / COLUMNS));
        }

        // highlight
        const highlight = this.add.image(0, 0, "highlight").setOrigin(0.5).setScale(TILE_SCALE);

        // steam
        const steam = this.add.sprite(971, 19, "steam/0001");

        this.soundOnFrames(steam, "steam", 3);

        // All interactive events start here
        this.exitButton(leftExit, "left", () => this.game.goToRoom("boilerroom", -930));
        this.exitButton(rightExit, "right", () => this.game.goToRoom("boilerroom", -930));
        // All interactive events end here

        highlight.visible = false;
        this.highlight = highlight;
        this.steam = steam;
        this.gauge = gauge;
        this.boiler = [boiler, gauge];
        this.play(gauge, 2);
        this.play(steam, 1);
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.mapOn = false;
        this.waitToShake();
    }

    addTile(column, row) {
        const x = BOARD_X + column * TILE_SIZE;
        const y = BOARD_Y + row * TILE_SIZE;
        const type = Math.floor(Math.random() * 6) + 1;

        // gridSquare
        this.add.image(x, y, "gridSquare").setOrigin(0.5).setScale(TILE_SCALE);

        // pipe
        const pipe = this.add.sprite(x, y, `pipe/000${type + 1}`).setOrigin(0.5).setScale(TILE_SCALE);
        const tile = { pipe: pipe, type: type, column: column, row: row };
        this.tiles.push(tile);
        this.makeClickable(pipe);
        pipe.on("pointerup", () => this.clickTile(tile));
    }

    clickTile(tile) {
        if(this.busy) {
            return;
        }

        if(this.selected == null) {
            this.selected = tile;
            this.highlight.setPosition(tile.pipe.x, tile.pipe.y);
            this.highlight.visible = true;

            return;
        }

        this.swapTiles(this.selected, tile);
        this.selected = null;
        this.highlight.visible = false;
    }

    swapTiles(first, second) {
        const { column, row } = first;
        this.busy = true;
        Object.assign(first, { column: second.column, row: second.row });
        Object.assign(second, { column: column, row: row });
        this.moveTile(first);
        this.moveTile(second);
        this.scene.time.delayedCall(500, () => this.checkPipes());
    }

    moveTile({ pipe, column, row }) {
        this.scene.tweens.add({
            targets: pipe,
            x: BOARD_X + column * TILE_SIZE,
            y: BOARD_Y + row * TILE_SIZE,
            duration: 500,
            ease: "Quad.easeInOut"
        });
    }

    checkPipes() {
        let column = 0;
        let row = 0;
        let entry = "up";
        let tile = this.findTile(column, row);
        while(tile != null && PIPE_ENDS[tile.type].includes(entry)) {
            const exit = PIPE_ENDS[tile.type].find((end) => end !== entry);
            column += { left: -1, right: 1 }[exit] ?? 0;
            row += { up: -1, down: 1 }[exit] ?? 0;
            entry = OPPOSITES[exit];
            tile = this.findTile(column, row);
        }

        if(row === ROWS && column === COLUMNS - 1) {
            this.fixBoiler();
            return;
        }

        this.busy = false;
    }

    findTile(column, row) {
        return this.tiles.find((tile) => tile.column === column && tile.row === row);
    }

    fixBoiler() {
        this.shakeTimer.remove();
        this.goto(this.steam, 40);
        this.goto(this.gauge, 61);
        this.state.boilerFixed = true;
        this.state.ending = true;
        this.showMessage("boilerRoom", "message20");
    }

    waitToShake() {
        const wait = 1000 + Math.random() * 4000;
        this.shakeTimer = this.scene.time.delayedCall(wait, () => this.shakeBoiler());
    }

    shakeBoiler() {
        const spots = this.boiler.map((object) => ({ object: object, x: object.x, y: object.y }));
        let stepsLeft = SHAKE_STEPS;
        this.playSound("boiler", 1, 30);
        this.shakeTimer = this.scene.time.addEvent({
            delay: 30,
            repeat: SHAKE_STEPS - 1,
            callback: () => {
                stepsLeft--;
                const shift = () => (stepsLeft > 0 ? 2 + Math.random() * 6 : 0);
                const shiftX = shift();
                const shiftY = shift();
                spots.forEach(({ object, x, y }) => object.setPosition(x + shiftX, y + shiftY));
                if(stepsLeft === 0) {
                    this.waitToShake();
                }
            }
        });
    }

    destroy() {
        this.shakeTimer?.remove();
        super.destroy();
    }
}
