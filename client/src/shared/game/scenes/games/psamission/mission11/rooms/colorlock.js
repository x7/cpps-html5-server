import Phaser from "phaser";
import { currentFrame } from "../../missionLayer.js";
import { CloseUpRoom } from "../mission11Room.js";

const SOLVED_OUTER = "1,2,3,4";
const SOLVED_INNER = "1,2,3,0";

export class ColorLockRoom extends CloseUpRoom {
    create() {
        this.still = true;

        // colorlockBackground
        this.add.image(0, 0, "colorlockBackground");

        // hintNote
        const hintNote = this.add.sprite(790, 39, "hintNote/0001");
        const hintOpenButton = this.addHitArea(1108, 358, "hintOpenButtonHit");
        const hintCloseButton = this.addHitArea(840, 42, "hintCloseButtonHit");

        // ringBase
        this.add.image(205, 12, "ringBase");

        // inner
        this.inner = [
            this.add.sprite(673, 295, "inner1/0001"),
            this.add.sprite(673, 480, "inner2/0001"),
            this.add.sprite(488, 480, "inner3/0001"),
            this.add.sprite(488, 295, "inner4/0001")
        ];

        // outer
        this.outer = [
            this.add.sprite(672, 131, "outer1/0001"),
            this.add.sprite(672, 479, "outer2/0001"),
            this.add.sprite(324, 479, "outer3/0001"),
            this.add.sprite(324, 131, "outer4/0001")
        ];

        // center
        const center = this.add.sprite(560, 367, "center/0001");
        const innerButtons = [
            this.addHitArea(673, 295, "innerButton1Hit"),
            this.addHitArea(673, 480, "innerButton2Hit"),
            this.addHitArea(488, 480, "innerButton3Hit"),
            this.addHitArea(488, 295, "innerButton4Hit")
        ];

        const outerButtons = [
            this.addHitArea(672, 131, "outerButton1Hit"),
            this.addHitArea(672, 479, "outerButton2Hit"),
            this.addHitArea(324, 479, "outerButton3Hit"),
            this.addHitArea(324, 131, "outerButton4Hit")
        ];

        // ringFront
        this.add.image(269, 76, "ringFront");

        // leftExit
        const leftExit = this.addHitArea(0, 0, "leftExitHit", false);

        // rightExit
        const rightExit = this.addHitArea(1380, 0, "rightExitHit", false);

        // Creating animations starts here
        this.createSequence("hintNote", 2, 20);
        this.createSequence("hintNote", 21, 40, { rewind: true });
        this.createAnimation("center/0002", 19);
        // Creating animations ends here

        this.center = center;
        this.showOnFrames(hintNote, hintOpenButton, 1);
        this.showOnFrames(hintNote, hintCloseButton, 20);

        // All interactive events start here
        hintOpenButton.on("pointerup", () => this.play(hintNote, 2));
        hintCloseButton.on("pointerup", () => this.play(hintNote, 21));
        innerButtons.forEach((button, idx) => button.on("pointerup", () => this.move(this.inner, this.outer, idx)));
        outerButtons.forEach((button, idx) => button.on("pointerup", () => this.move(this.outer, this.inner, idx)));
        this.closeUpExits([leftExit, rightExit], () => this.leave("hq", -2890));
        // All interactive events end here

        this.shuffle(this.inner, [1, 2, 3, 4]);
        this.shuffle(this.outer, [0, 1, 2, 3]);
    }

    enter() {
        super.enter();
        this.game.mapOn = false;
    }

    shuffle(ring, colours) {
        Phaser.Utils.Array.Shuffle(colours).forEach((colour, idx) => this.goto(ring[idx], colour + 1));
    }

    move(ring, otherRing, idx) {
        const spots = [otherRing[idx], ring[(idx + 1) % 4], ring[(idx + 3) % 4]];
        const emptySpot = spots.find((spot) => currentFrame(spot) === 1);
        if(emptySpot == null) {
            return;
        }

        this.goto(emptySpot, currentFrame(ring[idx]));
        this.goto(ring[idx], 1);
        if(this.coloursOf(this.outer) === SOLVED_OUTER && this.coloursOf(this.inner) === SOLVED_INNER) {
            this.openDoor();
        }
    }

    coloursOf(ring) {
        return ring.map((spot) => currentFrame(spot) - 1).join();
    }

    openDoor() {
        this.goto(this.center, 2);
        this.game.lockControls(true);
        this.showMessage("HQ", "message9");
        this.state.colorLockOpen = true;
        this.scene.time.delayedCall(1500, () => this.leave("hq", -2890));
    }
}
