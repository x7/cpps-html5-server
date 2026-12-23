import Phaser from "phaser";
import { currentFrame } from "../../missionLayer.js";
import { CloseUpRoom } from "../mission11Room.js";

const LINES = 8;
const COLOURS = 4;
const LINE_STEP = 82;
const LIGHT_STEP = 76;
const RIGHT = 2;
const WRONG_SPOT = 3;
const WRONG = 4;

export class TrackingRoom extends CloseUpRoom {
    create() {
        this.still = true;

        // trackingBackground
        this.add.image(96, -30, "trackingBackground");
        this.createInstructions();

        // screenPanel
        this.add.image(940, 74, "screenPanel");
        this.createCheckButton();
        this.createMaster();

        // trackingFront
        this.add.image(-2, -14, "trackingFront");

        // screen
        this.display = this.add.sprite(1001, 123, "screen/0001");
        this.display.labels = { unknown: 1, checking: 2, noMatch: 3, unlocked: 4, enterCode: 5, mineShack: 6, error: 7 };

        // leftExit
        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);

        // rightExit
        const rightExit = this.addHitArea(1380, 0, "rightExitHit", false);

        // Creating animations starts here
        this.createAnimation("film", 593, 0);
        this.createAnimation("check/0002", 13);
        this.createAnimation("checkGlow", 8);
        this.createSequence("cover", 2, 22);
        this.createSequence("cover", 23, 69, { rewind: true });
        this.createAnimation("searchLights/0001", 19);
        this.createAnimation("screen/0006", 24);
        this.createAnimation("line/0002", 15, 0);
        this.createAnimation("colour/0001", 8);
        // Creating animations ends here

        this.closeUpExits([leftExit, rightExit], () => this.leave("dvddevice"));
        this.lines = Array.from({ length: LINES }, (_, idx) => this.createLine(idx));
        this.startGame();
    }

    createInstructions() {
        // instructionBack
        this.add.image(934, 436, "instructionBack");

        // instructionText
        const instructionText = this.add.image(948, 440, "instructionText");

        // film
        const film = this.add.sprite(947, 435, "film/0001");
        film.visible = false;

        // instructionFrame
        this.add.image(919, 412, "instructionFrame");

        // instructionsButton
        const instructionsButton = this.addButton("instructionsButton", [969, 737], [969, 737], [929, 706]);
        instructionsButton.on("pointerup", () => {
            instructionText.visible = false;
            film.visible = true;
            film.off("animationcomplete");
            film.play(`${this.key}/film`);
            film.once("animationcomplete", () => {
                instructionText.visible = true;
                film.visible = false;
            });
        });
    }

    createCheckButton() {
        // check
        this.check = this.add.sprite(750, 81, "check/0001");
        const checkButton = this.addHoverButton("checkButton", [751, 81], [767, 100]);

        // checkGlow
        this.checkGlow = this.add.sprite(770, 101, "checkGlow/0001");
        this.checkGlow.visible = false;
        this.showOnFrames(this.check, checkButton, 1);
        checkButton.on("pointerup", () => this.sendCheck());
    }

    createMaster() {
        // master
        this.add.image(178, -33, "master");

        // masterLights
        this.masterLights = [325, 406, 486, 566].map((x) => this.add.sprite(x, 75, "masterLight/0001").setScale(1.12));

        // searchLights
        this.searchLights = this.add.sprite(325, 75, "searchLights/0001");

        // cover
        this.cover = this.add.sprite(229, -155, "cover/0001");
    }

    createLine(idx) {
        // line
        const line = this.add.sprite(290, 218 + idx * LINE_STEP, "line/0001");
        line.cells = Array.from({ length: COLOURS }, (_, spot) => this.createCell(338 + spot * LIGHT_STEP, 226 + idx * LINE_STEP, idx));

        return line;
    }

    createCell(x, y, lineIdx) {
        const cell = this.addContainer(x, y);
        cell.visible = false;
        this.target = cell;

        // lightBase
        this.add.image(3, 7, "lightBase");

        // indicator
        cell.indicator = this.add.sprite(-5, -5, "indicator/0001");

        // colour
        cell.colour = this.add.sprite(-10, -10, "colour/0001");
        this.target = null;

        this.makeClickable(cell.colour);
        cell.colour.on("pointerup", () => this.changeColour(cell.colour, lineIdx));

        return cell;
    }

    startGame() {
        this.code = Array.from({ length: COLOURS }, () => Phaser.Math.Between(2, COLOURS + 1));
        this.currentLine = 0;
        this.coloursSet = 0;
        this.canPlay = true;
        this.goto(this.searchLights, 1);
        this.soundOnFrames(this.cover, "panelOpen", 6, 50);
        this.onFrame(this.cover, 60, () => this.goto(this.searchLights, 2));
        this.play(this.cover, 23);
        this.showText("unknown", "enterCode");
        this.wait(2000, () => this.flipLine());
    }

    wait(delay, callback) {
        return this.scene.time.delayedCall(delay, () => {
            if(this.scene.room === this) {
                callback();
            }
        });
    }

    flipLine() {
        const line = this.lines[this.currentLine];
        if(line == null) {
            return;
        }

        this.goto(line, 2);
        this.wait(1000, () => this.showCells(line));
    }

    showCells(line) {
        for(const cell of line.cells) {
            cell.visible = true;
            this.goto(cell.colour, 1);
        }
    }

    showText(message, nextMessage) {
        this.goto(this.display, message);
        this.textTimer?.remove();
        if(nextMessage != null) {
            this.textTimer = this.wait(3000, () => this.goto(this.display, nextMessage));
        }
    }

    changeColour(colour, lineIdx) {
        if(!this.canPlay || lineIdx !== this.currentLine) {
            return;
        }

        const frame = currentFrame(colour);
        if(frame === 1) {
            this.coloursSet++;
        }

        this.goto(colour, frame === COLOURS + 1 ? 2 : frame + 1);
        if(this.coloursSet >= COLOURS) {
            this.checkGlow.visible = true;
            this.checkGlow.play(`${this.key}/checkGlow`);
        }
    }

    sendCheck() {
        if(this.currentLine >= LINES) {
            return;
        }

        this.checkGlow.visible = false;
        this.canPlay = false;
        this.goto(this.check, 2);
        this.showText("checking");
        this.wait(1500, () => this.checkLine());
    }

    checkLine() {
        const { cells } = this.lines[this.currentLine];
        const colours = cells.map((cell) => currentFrame(cell.colour));
        const firstEmpty = colours.indexOf(1);
        const checked = firstEmpty < 0 ? cells : cells.slice(0, firstEmpty);
        checked.forEach((cell, idx) => this.goto(cell.indicator, colours[idx] === this.code[idx] ? RIGHT : WRONG));
        if(firstEmpty >= 0) {
            this.showText("error", "enterCode");
            this.goto(this.check, 1);
            this.canPlay = true;

            return;
        }

        if(colours.join() === this.code.join()) {
            this.showLocation();
            return;
        }

        this.markWrongSpots(cells, colours);
        this.nextLine(cells);
    }

    markWrongSpots(cells, colours) {
        const left = this.code.filter((colour, idx) => colour !== colours[idx]);
        cells.forEach((cell, idx) => {
            const spot = left.indexOf(colours[idx]);
            if(colours[idx] === this.code[idx] || spot < 0) {
                return;
            }

            left.splice(spot, 1);
            this.goto(cell.indicator, WRONG_SPOT);
        });
    }

    nextLine(cells) {
        for(const { colour } of cells) {
            colour.setFrame(colour.frame.name.replace("colour", "usedColour"));
        }

        this.goto(this.lines[this.currentLine], 1);
        this.goto(this.check, 1);
        this.currentLine++;
        this.coloursSet = 0;
        this.canPlay = true;
        this.flipLine();
        this.showText("unknown", "enterCode");
    }

    showLocation() {
        this.state.tracedLocation = true;
        this.goto(this.check, 3);
        this.masterLights.forEach((light, idx) => this.goto(light, this.code[idx]));
        this.play(this.cover, 2);
        this.showText("mineShack");
        this.showMessage("dvdDevice", "message21");
    }
}
