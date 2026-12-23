import Phaser from "phaser";
import { Mission9Room } from "../mission9Room.js";

const TILE = 160;
const COLUMNS = 9;
const ROWS = 8;
const LOWEST_ANGLE = -25;
const STEEPEST_ANGLE = 28;
const FIXED_ANGLE = -24;
const TROUGH_LIMITS = [28, 14, 0, -14, -25];

export class TroughRoom extends Mission9Room {
    create() {
        this.width = 760;
        this.still = true;

        // troughBackground
        this.add.image(-159, -136, "troughBackground");

        // pivot
        this.add.image(770, 414, "pivot");

        // board
        const board = this.addContainer(316, 280);
        board.setScale(0.667);
        this.target = board;

        // trough
        const trough = this.add.image(725, 244, "trough");
        trough.setDisplayOrigin(858, 71).setAngle(STEEPEST_ANGLE);

        this.beams = [
            this.addBeam("beam0", 0, 0, 1, 4),
            this.addBeam("beam1", 0, 4, 4, 1),
            this.addBeam("beam1", 1, 5, 4, 1),
            this.addBeam("beam3", 4, 2, 1, 3),
            this.addBeam("beam4", 4, 1, 1, 1),
            this.addBeam("beam5", 6, 5, 1, 4)
        ];

        this.target = null;
        const leftExit = this.addHitArea(-1, -4, "leftExitHit", false);
        const rightExit = this.addHitArea(1376, -4, "rightExitHit", false);

        this.board = board;
        this.trough = trough;
        const [mainBeam, lowerBeam, bottomBeam, middleBeam, , fixedBeam] = this.beams;

        // Setting all interactives sprites starts here
        [mainBeam, lowerBeam, bottomBeam, middleBeam, fixedBeam, trough].forEach((part) => this.makeClickable(part));
        this.scene.input.setDraggable([mainBeam, lowerBeam, bottomBeam, middleBeam, trough]);
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const beam of [mainBeam, lowerBeam, bottomBeam, middleBeam]) {
            beam.on("drag", (pointer, dragX, dragY) => this.slideBeam(beam, dragX, dragY));
            beam.on("dragend", () => this.setHome(beam));
        }

        fixedBeam.on("pointerdown", () => this.showMessage("mineShack", "message11"));
        trough.on("drag", (pointer) => this.turnTrough(pointer));
        trough.on("dragend", () => this.checkTrough());
        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("mineshack", -1660));
        // All interactive events end here
    }

    addBeam(frame, column, row, width, height) {
        const beam = this.add.image(column * TILE, row * TILE, frame);
        beam.columns = width;
        beam.rows = height;
        this.setHome(beam);

        return beam;
    }

    setHome(beam) {
        beam.column = Math.round(beam.x / TILE);
        beam.row = Math.round(beam.y / TILE);
        beam.setPosition(beam.column * TILE, beam.row * TILE);
    }

    slideBeam(beam, dragX, dragY) {
        const { column, row, columns } = beam;
        if(columns > 1) {
            const left = this.countFree(beam, -1, 0);
            const right = this.countFree(beam, 1, 0);
            beam.x = Phaser.Math.Clamp(dragX, (column - left) * TILE, (column + right) * TILE);

            return;
        }

        const bottom = row + this.countFree(beam, 0, 1);
        const top = beam === this.beams[0] ? this.mainBeamTop() : row - this.countFree(beam, 0, -1);
        beam.y = Phaser.Math.Clamp(dragY, Math.min(top, bottom) * TILE, bottom * TILE);
    }

    countFree(beam, stepX, stepY) {
        let steps = 0;
        while(this.fits(beam, beam.column + stepX * (steps + 1), beam.row + stepY * (steps + 1))) {
            steps++;
        }

        return steps;
    }

    fits(beam, column, row) {
        if(column < 0 || row < 0 || column + beam.columns > COLUMNS || row + beam.rows > ROWS) {
            return false;
        }

        return !this.beams.some((other) => other !== beam
            && column < other.column + other.columns && column + beam.columns > other.column
            && row < other.row + other.rows && row + beam.rows > other.row);
    }

    mainBeamTop() {
        const { angle } = this.trough;
        const row = [27, 18, 0, -14].findIndex((limit) => angle > limit);

        return row === -1 ? 4 : row;
    }

    turnTrough(pointer) {
        const x = pointer.x - this.board.x - 720 * this.board.scale;
        const y = pointer.y - this.board.y - 240 * this.board.scale;
        const [mainBeam] = this.beams;
        const lowest = TROUGH_LIMITS[mainBeam.row] ?? LOWEST_ANGLE;
        this.trough.setAngle(Phaser.Math.Clamp(Phaser.Math.RadToDeg(Math.atan(y / x)), lowest, STEEPEST_ANGLE));
    }

    checkTrough() {
        if(this.trough.angle > FIXED_ANGLE || this.state.troughFixed === true) {
            return;
        }

        this.state.troughFixed = true;
        this.state.roryTrough = true;
        this.showMessage("mineShack", "message6");
        this.game.lockControls(true);
        this.scene.time.delayedCall(2000, () => this.game.goToRoom("mineshack", -1640));
    }
}
