import drillData from "../../../gamedata/games/spydrills/drills.json";
import { Drill, shuffle } from "./drill.js";

export class CircuitMatch extends Drill {
    showInstructions() {
        this.stage.child("found_screen.start_btn").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.stage.child("found_screen").visible = false;
        this.stage.child("background").visible = false;
        this.timeLeft = 60000;
        this.matched = 0;
        this.selected = null;

        const picked = shuffle(drillData.circuits).slice(0, 5);
        this.hud = this.attach("com.clubpenguin.hack.DefaultHudView", 380, 10);
        this.lights = picked.map((circuit, index) => this.attach("progress", 410, 51 + index * 20));
        this.paths = this.attach("com.clubpenguin.hack.DefaultPathsView");

        for(const end of ["start", "end"]) {
            picked.forEach((circuit, index) => this.addPoint(circuit, circuit[end], `symbol${index + 1}`));
        }
    }

    addPoint(circuit, { x, y }, symbol) {
        const clip = this.attach("com.clubpenguin.hack.points.DefaultPointsView", x, y);
        const point = { clip: clip, path: circuit.path };
        clip.onRollOver = () => {
            clip.child("symbolViews.symbols")?.gotoAndStop(symbol);
            this.hud.child("viewSymbol").gotoAndStop(symbol);
        };
        clip.onRollOut = () => {
            clip.child("symbolViews.symbols")?.gotoAndStop(1);
            this.hud.child("viewSymbol").gotoAndStop(1);
        };
        clip.onReleaseOutside = clip.onRollOut;
        clip.onRelease = () => this.selectPoint(point);
    }

    selectPoint(point) {
        const previous = this.selected;
        previous?.clip.gotoAndStop(1);
        this.selected = null;
        if(previous === point) {
            return;
        }

        if(previous?.path === point.path) {
            this.connect([previous, point]);
            return;
        }

        point.clip.gotoAndStop(2);
        this.selected = point;
    }

    connect(points) {
        for(const { clip } of points) {
            clip.gotoAndStop("connected");
            clip.onRollOver = null;
            clip.onRollOut = null;
            clip.onReleaseOutside = null;
            clip.onRelease = null;
        }

        this.paths.child(`path${points[0].path}`).gotoAndStop(2);
        this.hud.child("viewSymbol").gotoAndStop(1);
        this.lights[this.matched].gotoAndStop("connected");
        this.matched++;
        if(this.matched === this.lights.length) {
            this.after(1000, () => this.succeed());
        }
    }

    update() {
        if(this.hud == null || this.matched === this.lights.length) {
            return;
        }

        this.timeLeft -= this.tickTime;
        if(this.timeLeft <= 0) {
            this.fail();
            return;
        }

        const seconds = Math.floor(this.timeLeft / 1000);
        const hundredths = Math.floor(this.timeLeft % 1000 / 10);
        this.hud.child("time_left").setText(`${padNumber(seconds)}:${padNumber(hundredths)}`);
    }
}

function padNumber(value) {
    return String(value).padStart(2, "0");
}

const ROWS = 10;
const COLUMN_WIDTH = 80;
const PLAYER_Y = 200;

export class Firewall extends Drill {
    showInstructions() {
        this.stage.child("introscreen.goThere_btn").onRelease = () => this.startGame();
    }

    skipInstructions() {
        this.startGame();
    }

    startGame() {
        this.stage.gotoAndStop("gameplay");
        this.board = this.stage.createEmpty("board", 10);
        this.board.setPosition(-40, 7);
        this.player = this.attach("player", 240, PLAYER_Y, this.board);
        this.wallHolder = this.board.createEmpty("walls", 15);
        this.progress = this.board.attach("progressbar", "progressbar", 30);
        this.progress.setPosition(50, 0);

        this.rows = [];
        this.rowsMade = 0;
        this.score = 0;
        this.rowDelay = 100;
        this.ticksToRow = 100;
        this.waitsForRow = true;
        this.gravity = 0.1;
        this.moveDelay = 0;
        this.playerSymbol = null;
    }

    update() {
        if(this.board == null) {
            return;
        }

        this.makeRows();
        this.movePlayer();
        for(const row of [...this.rows]) {
            this.updateRow(row);
        }
    }

    makeRows() {
        if(!this.waitsForRow) {
            return;
        }

        if(this.rowsMade === ROWS) {
            if(this.score === ROWS) {
                this.succeed();
            }

            return;
        }

        if(this.ticksToRow > 0) {
            this.ticksToRow--;
            return;
        }

        this.rowDelay = Math.max(this.rowDelay - 10, 0);
        this.ticksToRow = this.rowDelay;
        this.waitsForRow = false;
        this.addRow();
    }

    addRow() {
        this.rowsMade++;
        const clip = this.wallHolder.attach("firerow", `row${this.rowsMade}`, this.rowsMade);
        clip.alpha = 0;
        const symbols = shuffle([2, 3, 4, 5, 6]);
        const walls = symbols.map((symbol, index) => ({ clip: this.attach("wall", COLUMN_WIDTH * (index + 1), 0, clip), symbol: symbol }));

        this.rows.push({
            clip: clip,
            walls: walls,
            playerSymbol: this.pickPlayerSymbol(symbols),
            gravity: this.gravity,
            speed: 0,
            fadedIn: 0,
            falls: false,
            hitWall: null,
            askedNext: false
        });
    }

    // the first row is a free one, later the player always has to move
    pickPlayerSymbol(symbols) {
        const above = symbols[this.player.x / COLUMN_WIDTH - 1];
        if(this.rowsMade === 1) {
            return above;
        }

        return shuffle(symbols.filter((symbol) => symbol !== above))[0];
    }

    movePlayer() {
        if(this.moveDelay > 0) {
            this.moveDelay--;
            return;
        }

        if(this.isKeyDown("LEFT") && this.player.x > COLUMN_WIDTH) {
            this.player.x -= COLUMN_WIDTH;
            this.moveDelay += 2;
        }

        if(this.isKeyDown("RIGHT") && this.player.x < COLUMN_WIDTH * 5) {
            this.player.x += COLUMN_WIDTH;
            this.moveDelay += 2;
        }
    }

    updateRow(row) {
        if(row.hitWall != null) {
            this.dropBrokenRow(row);
            return;
        }

        this.revealRow(row);
        if(row.falls) {
            row.speed += row.gravity;
        }

        row.speed *= 0.98;
        row.clip.y += row.speed;
        if(row.clip.y > 50 && !row.askedNext) {
            row.askedNext = true;
            this.waitsForRow = true;
        }

        if(row.clip.y > PLAYER_Y - 24) {
            this.hitPlayer(row);
        }
    }

    revealRow(row) {
        if(row.fadedIn < 100) {
            row.fadedIn += 5;
            row.clip.alpha = row.fadedIn / 100;
            const wall = row.walls[(row.fadedIn - 60) / 10];
            wall?.clip.child("variants").gotoAndStop(wall.symbol);
        }

        if(row.fadedIn === 100 && this.playerSymbol == null) {
            this.playerSymbol = row.playerSymbol;
            this.player.child("variants").gotoAndStop(row.playerSymbol);
            row.falls = true;
        }
    }

    hitPlayer(row) {
        const wall = row.walls.find(({ clip }) => clip.x === this.player.x);
        if(wall.symbol !== this.playerSymbol) {
            row.clip.y = PLAYER_Y - 24;
            this.player.child("variants").gotoAndStop("error");
            this.fail();
            return;
        }

        row.hitWall = wall.clip;
        row.wallSpeed = -20;
        row.hitWall.y -= row.clip.y - (PLAYER_Y - 24);
        row.hitWall.child("variants").gotoAndStop("correct");
        this.player.child("variants").gotoAndStop(1);
        this.playerSymbol = null;
        this.gravity += 0.08;
        this.score++;
        this.progress.gotoAndStop(this.score + 1);
    }

    dropBrokenRow(row) {
        row.fadedIn -= 5;
        row.clip.alpha = row.fadedIn / 100;
        row.speed += row.gravity * 1.5;
        row.wallSpeed *= 0.9;
        row.clip.y += row.speed;
        row.hitWall.y += row.wallSpeed - row.speed;
        if(row.fadedIn === 0) {
            row.clip.remove();
            this.rows.splice(this.rows.indexOf(row), 1);
        }
    }
}
