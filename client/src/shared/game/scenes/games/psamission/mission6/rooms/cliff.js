import { CrabRoom } from "../crabRoom.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class CliffRoom extends CrabRoom {
    create() {
        this.width = 2006;

        // cliffBackground
        this.add.image(0, 0, "cliffBackground");
        this.add.image(4000, 0, "cliffBackgroundPart2");

        const clearingAExit = this.addHitArea(1830, 339, "clearingAExitHit", false);
        const clearingBExit = this.addHitArea(3272, 396, "clearingBExitHit", false);
        const cliffExit = this.addHitArea(970, 187, "cliffExitHit", false);

        // runningCrab
        const runningCrab = this.add.sprite(1793, 534, "runningCrab/0001");

        // Creating animations starts here
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("runningCrab", 2, 57);
        // Creating animations ends here

        this.addWalkSound(runningCrab);

        // All interactive events start here
        this.exitButton(clearingAExit, "up", () => this.game.goToRoom("clearinga", -590));
        this.exitButton(clearingBExit, "up", () => this.game.goToRoom("clearingb", -580));
        this.exitButton(cliffExit, "up", () => this.game.goToRoom("cliffclose"));
        // All interactive events end here

        this.watchForCrab(runningCrab, { left: -880, right: -180, screenX: -360, seenFrame: 55, seenIn: ["crabCliff"] });
    }
}

export class CliffCloseRoom extends MissionRoom {
    create() {
        this.still = true;

        // cliffcloseBackground
        this.add.image(-2, 0, "cliffcloseBackground");

        // grapplingHook
        const grapplingHook = this.add.sprite(766, -49, "grapplingHook/0001");

        const cliffButton = this.addHitArea(410, 68, "cliffButtonHit");
        const leftExit = this.addHitArea(-9, 47, "leftExitHit", false);
        const rightExit = this.addHitArea(1284, 20, "rightExitHit", false);
        const downExit = this.addHitArea(207, 776, "downExitHit", false);

        // Creating animations starts here
        this.createSequence("grapplingHook", 2, 135);
        // Creating animations ends here

        this.soundOnFrames(grapplingHook, "ropeClimb", 39, 50, 59, 70, 79);
        this.soundOnFrames(grapplingHook, "hitsnow1", 109);

        // All interactive events start here
        cliffButton.on("pointerup", () => {
            this.heldAction("wilderness", {
                [ITEMS.grapplingHook]: () => this.climb(grapplingHook),
                [ITEMS.rope]: "message12",
                [ITEMS.anchor]: "message13",
                [ITEMS.nothing]: "message9"
            }, "message10");
        });

        this.exitButton(leftExit, "left", () => this.game.goToRoom("cliff", -210));
        this.exitButton(rightExit, "right", () => this.game.goToRoom("cliff", -210));
        this.exitButton(downExit, "down", () => this.game.goToRoom("cliff", -210));
        // All interactive events end here

        this.state.wilderness = true;
    }

    climb(grapplingHook) {
        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.play(grapplingHook, 2, () => {
            this.game.lockControls(false);
            this.game.goToRoom("mountain", -400);
        });
    }
}

export class FallRoom extends MissionRoom {
    create() {
        this.still = true;

        // fall
        const fall = this.add.sprite(0, 0, "fall/0001");
        fall.setScale(2);

        // Creating animations starts here
        this.createSequence("fall", 2, 165);
        // Creating animations ends here

        this.soundOnFrames(fall, "tumble", 5);
        this.soundOnFrames(fall, "crabYelp", 27, 66, 105, 144);
        this.soundOnFrames(fall, "fallLanding", 151);
        this.onFrame(fall, 80, () => {
            this.game.shell.showMapButton(false);
            this.playSound("map", 1, 130);
        });

        this.fall = fall;
        this.state.wilderness = true;
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.lockControls(true);
        this.play(this.fall, 2, () => {
            this.game.lockControls(false);
            this.game.goToRoom("cliff");
            this.showMessage("wilderness", "message15");
        });
    }
}
