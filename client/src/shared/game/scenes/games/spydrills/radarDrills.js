import Phaser from "phaser";
import { Drill, shuffle } from "./drill.js";

const { Quadratic } = Phaser.Math.Easing;

const GRID_X = 99;
const GRID_Y = 11;
const SPACE = 40.6;
const COLUMNS = 9;
const ROWS = 6;

export class GridCommand extends Drill {
    showInstructions() {
        this.stage.gotoAndStop("title");
        this.stage.child("play_clip.play_btn").onPress = () => this.startGame();
        this.playSound("loop", { loop: true });
    }

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.stage.gotoAndStop("game");
        this.playSound("start");
        this.time = 0;
        this.nextEnemy = 1000;
        this.enemyDelay = 3500;
        this.enemies = [];
        this.kills = 0;
        this.entry = {};
        this.shot = null;

        this.columnLines = this.createLines(COLUMNS, (index) => this.createColumn(index));
        this.rowLines = this.createLines(ROWS, (index) => this.createRow(index));
        this.crosshairs = this.attach("crosshairs", -2000, 0);
        this.rowCannon = this.attach("cannon_h", 65, 255);
        this.columnCannon = this.attach("cannon_v", GRID_X, 288);
        this.keyHandler = (event) => this.pressKey(event);
        this.scene.input.keyboard.on("keydown", this.keyHandler);
        this.showEntry();
    }

    end(won) {
        this.scene.input.keyboard.off("keydown", this.keyHandler);
        super.end(won);
    }

    createLines(count, createLine) {
        return Array.from({ length: count + 1 }, (line, index) => createLine(index));
    }

    createColumn(column) {
        const x = getColumnX(column);
        const line = this.attach("gridLine", x - 1.5, GRID_Y);
        line.setScale(3, ROWS * SPACE);
        line.alpha = 0;

        const button = this.attach("vbtn_clip", x, GRID_Y + ROWS * SPACE + 15);
        button.child("lineNumber").setText(String(column));
        button.child("vbtn").onPress = () => this.clickLine({ column: column });

        return line;
    }

    createRow(row) {
        const y = getRowY(row);
        const line = this.attach("gridLine", GRID_X, y - 1.5);
        line.setScale(COLUMNS * SPACE, 3);
        line.alpha = 0;

        const button = this.attach("hbtn_clip", GRID_X - 15, y);
        button.child("lineNumber").setText(String(row));
        button.child("hbtn").onPress = () => this.clickLine({ row: row });

        return line;
    }

    clickLine(line) {
        if(this.shot?.isAiming) {
            return;
        }

        Object.assign(this.entry, line);
        this.showEntry();
        this.aim();
        this.playSound("button");
    }

    pressKey({ key }) {
        if(/^[0-9]$/.test(key)) {
            this.typeNumber(Number(key));
            this.aim();
        }
    }

    typeNumber(number) {
        const { column, row } = this.entry;
        if(column == null || row != null) {
            this.entry = column == null && row != null ? { column: number, row: row } : { column: number };
            this.showEntry();
            return;
        }

        if(number <= ROWS) {
            this.entry.row = number;
            this.showEntry();
        }
    }

    showEntry() {
        const { column, row } = this.entry;
        const coords = this.stage.child("coords_clip");
        coords.child("x_val").setText(column == null ? "" : String(column));
        coords.child("y_val").setText(row == null ? "" : String(row));
        coords.gotoAndStop(getEntryFrame(column, row));
    }

    aim() {
        const { column, row } = this.entry;
        this.columnLines.forEach((line, index) => line.setAlpha(index === column ? 1 : 0));
        this.rowLines.forEach((line, index) => line.setAlpha(index === row ? 1 : 0));
        if(column != null) {
            this.tween(this.columnCannon, { x: getColumnX(column) }, 0.1, Quadratic.Out);
        }

        if(row != null) {
            this.tween(this.rowCannon, { y: getRowY(row) }, 0.1, Quadratic.Out);
        }

        if(column != null && row != null) {
            this.fire(column, row);
        }
    }

    fire(column, row) {
        this.playSound("laser");
        if(this.shot != null) {
            return;
        }

        this.shot = { column: column, row: row, isAiming: true };
        this.entry = {};
        this.crosshairs.alpha = 1;
        this.crosshairs.setPosition(getColumnX(column), getRowY(row));
        this.after(200, () => this.shoot());
    }

    shoot() {
        const { column, row } = this.shot;
        const { angle, frame } = getShotPose(column, row);
        this.shot.isAiming = false;
        this.explosion?.remove();
        this.explosion = this.attach("explosion_animation", getColumnX(column), getRowY(row));
        this.explosion.angle = angle;
        this.explosion.gotoAndPlay(frame);
    }

    finishShot() {
        const { column, row } = this.shot;
        const enemy = this.enemies.find((target) => target.column === column && target.row === row);
        this.shot = null;
        this.crosshairs.alpha = 0;
        for(const line of [...this.columnLines, ...this.rowLines]) {
            line.alpha = 0;
        }

        this.showEntry();
        if(enemy == null) {
            this.explosion.remove();
            this.explosion = null;
            return;
        }

        this.playSound("explosion");
        enemy.clip.remove();
        this.enemies.splice(this.enemies.indexOf(enemy), 1);
        this.kills++;
        this.stage.child("progress_clip").gotoAndStop(this.kills + 1);
        if(this.kills === 20) {
            this.succeed();
        }
    }

    addEnemy() {
        const spots = getSpots().filter(({ column, row }) => !this.enemies.some((enemy) => enemy.column === column && enemy.row === row));
        const { column, row } = Phaser.Utils.Array.GetRandom(spots);
        const clip = this.attach("badguy", getColumnX(column), getRowY(row));
        clip.setScale(2);
        clip.alpha = 0;
        this.tween(clip, { scaleX: 1, scaleY: 1, alpha: 1 }, 1, Quadratic.Out);
        this.enemies.push({ clip: clip, column: column, row: row });

        this.enemyDelay -= 100;
        this.nextEnemy = this.time + this.enemyDelay;
    }

    update() {
        if(this.enemies == null) {
            return;
        }

        this.time += this.tickTime;
        if(this.time >= 61000) {
            this.fail();
            return;
        }

        if(this.time > this.nextEnemy && this.enemies.length < 5) {
            this.addEnemy();
        }

        this.drawClock(this.stage.child("clock.clockSweep"), 60, Math.floor(this.time / 1000));
        // the shot lands on frame 12
        if(this.shot?.isAiming === false && this.explosion.frame >= 12) {
            this.finishShot();
        }
    }
}

function getColumnX(column) {
    return GRID_X + column * SPACE;
}

function getRowY(row) {
    return GRID_Y + (ROWS - row) * SPACE;
}

function getSpots() {
    const spots = [];
    for(let spot = 0; spot < (COLUMNS + 1) * (ROWS + 1); spot++) {
        spots.push({ column: spot % (COLUMNS + 1), row: Math.floor(spot / (COLUMNS + 1)) });
    }

    return spots;
}

function getEntryFrame(column, row) {
    if(column == null) {
        return 2;
    }

    return row == null ? 3 : 1;
}

// the shot flies in from the closest side of the grid
function getShotPose(column, row) {
    if(column < 4) {
        return row < 3 ? { angle: 0, frame: column + 2 } : { angle: 90, frame: 11 - row };
    }

    return row < 3 ? { angle: -90, frame: 6 - row } : { angle: 180, frame: 11 - column };
}

const WIDTH = 480;
const HEIGHT = 300;
const TURNS_NEEDED = 10;

const DIRECTIONS = {
    left: { x: -1, y: 0, opposite: "right" },
    right: { x: 1, y: 0, opposite: "left" },
    up: { x: 0, y: -1, opposite: "down" },
    down: { x: 0, y: 1, opposite: "up" }
};

export class RadarStrike extends Drill {
    showInstructions() {
        this.display = this.stage.createEmpty("display", this.stage.nextLayer);
        this.tiles = [0, 1, 2, 3].map(() => this.attach("backgroundTile", 0, 0, this.display));
        this.ground = this.createLayer("ground");
        this.ping = this.attach("lib_ping", WIDTH / 2, 270, this.display);
        this.ping.gotoAndStop("normal");
        this.ping.child("mc_normal").stop();
        this.circles = this.createLayer("circles");
        this.progress = this.attach("lib_progress", 15, 15, this.display);
        this.progress.gotoAndStop(1);
        this.arrow = this.attach("lib_arrows", WIDTH / 2, HEIGHT / 2, this.display);
        this.arrow.gotoAndStop("none");

        this.start = this.attach("lib_interface_start_screen");
        this.start.child("button").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    createLayer(name) {
        return this.display.createEmpty(name, this.display.nextLayer);
    }

    startGame() {
        this.start.remove();
        this.camera = { x: 0, y: 0 };
        this.screens = [];
        this.direction = "up";
        this.correct = 0;
        this.speed = 10;
        this.timeout = 5000;
        this.pingSpeed = 1;
        this.isPinging = true;
        this.moveCamera(0);

        this.addScreen({ x: 0, y: 0 });
        this.addJunction(this.getScreenAhead(1));
        this.tween(this.ping, { y: HEIGHT / 2 }, 0.5, (progress) => progress, () => {
            this.scroll(this.getScreenSize(), () => this.askDirection());
        });
    }

    getScreenSize() {
        return DIRECTIONS[this.direction].x === 0 ? HEIGHT : WIDTH;
    }

    getScreenAhead(count) {
        const { x, y } = DIRECTIONS[this.direction];

        return { x: this.camera.x + x * WIDTH * count, y: this.camera.y + y * HEIGHT * count };
    }

    // one screen full of the road
    addScreen(corner, hasScenery = false) {
        const screen = { ground: this.ground.createEmpty(`screen${this.ground.nextLayer}`, this.ground.nextLayer), circles: null, ...corner };
        screen.ground.setPosition(corner.x, corner.y);
        if(hasScenery) {
            this.addScenery(screen.ground);
        }

        this.addRoad(screen.ground, this.direction);
        this.screens.push(screen);

        return screen;
    }

    addScenery(ground) {
        const spots = [0, 270].flatMap((x) => [0, 35, 70, 180, 215, 250].map((y) => ({ x: x, y: y })));
        for(const { x, y } of shuffle(spots).slice(0, 6)) {
            this.attach("lib_scenery", x, y, ground).gotoAndStop(Math.min(Math.floor(Math.random() * 4) + 1, 3));
        }
    }

    addRoad(ground, direction) {
        if(DIRECTIONS[direction].x === 0) {
            this.attach("lib_path_vertical", WIDTH / 2 - 5, 0, ground);
            return;
        }

        this.attach("lib_path_horizontal", 0, HEIGHT / 2 - 5, ground);
    }

    addJunction(corner) {
        const screen = this.addScreen(corner, true);
        this.addRoad(screen.ground, DIRECTIONS[this.direction].x === 0 ? "left" : "up");
        screen.circles = this.attach("lib_circle", corner.x + WIDTH / 2 - 25.5, corner.y + HEIGHT / 2 - 25.5, this.circles);

        const answers = Object.keys(DIRECTIONS).filter((name) => name !== DIRECTIONS[this.direction].opposite);
        this.answer = shuffle(answers)[0];
    }

    scroll(distance, onDone) {
        this.scrolling = { left: distance, onDone: onDone };
    }

    askDirection() {
        this.arrow.gotoAndStop(this.answer);
        this.isAsking = true;
        this.timer = this.after(this.timeout, () => this.runOutOfTime());
    }

    pickDirection(name) {
        this.isAsking = false;
        this.timer.stopped = true;
        this.arrow.gotoAndStop("none");
        this.direction = name;
        if(name !== this.answer) {
            this.shake(() => this.driveToTarget("lib_target_fail"));
            return;
        }

        this.correct++;
        this.pingSpeed = Math.min(this.pingSpeed + 1, 9);
        this.progress.gotoAndStop(this.correct + 1);
        if(this.correct === TURNS_NEEDED) {
            this.driveToTarget("lib_target_win");
            return;
        }

        if(this.speed < 100) {
            this.speed = Math.round(this.speed * 1.5);
            this.timeout = Math.round(this.timeout / 1.5);
        }

        this.addScreen(this.getScreenAhead(1), true);
        this.addJunction(this.getScreenAhead(2));
        this.scroll(this.getScreenSize() * 2, () => this.askDirection());
    }

    runOutOfTime() {
        this.isAsking = false;
        this.shake(() => {
            this.isPinging = false;
            this.arrow.gotoAndStop("none");
            this.ping.gotoAndStop("destruction");
            this.ping.child("mc_destroy").gotoAndPlay(1);
        });
    }

    driveToTarget(name) {
        const road = this.addScreen(this.getScreenAhead(1), true);
        const { x, y } = DIRECTIONS[this.direction];
        const target = this.attach(name, 0, 0, this.circles);
        target.gotoAndStop("idle");
        const { width, height } = target;
        target.setPosition(road.x + (WIDTH - width) / 2 + x * (WIDTH + width) / 2, road.y + (HEIGHT - height) / 2 + y * (HEIGHT + height) / 2);

        // up and down the original stops a bit before the middle of the target
        const lastPart = x === 0 ? HEIGHT - height / 2 : (WIDTH + width) / 2;
        this.scroll(this.getScreenSize() + lastPart, () => {
            this.ping.visible = false;
            this.isPinging = false;
            this.target = target;
            target.gotoAndPlay("animate");
        });
    }

    shake(onDone) {
        this.display.x = 3;
        this.after(500, () => {
            this.display.x = 0;
            onDone();
        });
    }

    update() {
        if(this.camera == null) {
            return;
        }

        this.display.x *= -1;
        this.updatePing();
        this.updateScroll();
        this.checkKeys();
        if(this.target != null && this.target.frame === this.target.totalFrames) {
            this.end(this.correct === TURNS_NEEDED);
        }
    }

    updatePing() {
        const destroyed = this.ping.child("mc_destroy");
        if(destroyed != null && destroyed.frame === destroyed.totalFrames) {
            this.fail();
            return;
        }

        if(!this.isPinging) {
            return;
        }

        const rings = this.ping.child("mc_normal");
        if(rings.frame === 1) {
            const sounds = ["ping_long", "ping_medium", "ping_short"];
            this.playSound(sounds[Math.ceil(this.pingSpeed / 3) - 1], { volume: 0.5 });
        }

        const next = rings.frame + this.pingSpeed;
        rings.gotoAndStop(next > rings.totalFrames ? 1 : next);
    }

    updateScroll() {
        if(this.scrolling == null) {
            return;
        }

        const { left, onDone } = this.scrolling;
        const distance = Math.min(this.speed, left);
        this.scrolling.left -= distance;
        this.moveCamera(distance);
        if(this.scrolling.left === 0) {
            this.scrolling = null;
            onDone();
        }
    }

    moveCamera(distance) {
        const { x, y } = DIRECTIONS[this.direction];
        this.camera.x += x * distance;
        this.camera.y += y * distance;
        this.ground.setPosition(-this.camera.x, -this.camera.y);
        this.circles.setPosition(-this.camera.x, -this.camera.y);

        // the four tiles wrap around the screen
        const left = wrap(-this.camera.x, WIDTH) - WIDTH;
        const top = wrap(-this.camera.y, HEIGHT) - HEIGHT;
        this.tiles.forEach((tile, index) => tile.setPosition(left + index % 2 * WIDTH, top + Math.floor(index / 2) * HEIGHT));
        this.removePassedScreens();
    }

    removePassedScreens() {
        const passed = this.screens.filter((screen) => Math.abs(screen.x - this.camera.x) > WIDTH * 2 || Math.abs(screen.y - this.camera.y) > HEIGHT * 2);
        for(const { ground, circles } of passed) {
            ground.remove();
            circles?.remove();
        }

        this.screens = this.screens.filter((screen) => !passed.includes(screen));
    }

    checkKeys() {
        if(!this.isAsking) {
            return;
        }

        const { opposite } = DIRECTIONS[this.direction];
        const picked = Object.keys(DIRECTIONS).find((name) => name !== opposite && this.isKeyDown(name.toUpperCase()));
        if(picked != null) {
            this.pickDirection(picked);
        }
    }
}

function wrap(value, size) {
    return (value % size + size) % size;
}
