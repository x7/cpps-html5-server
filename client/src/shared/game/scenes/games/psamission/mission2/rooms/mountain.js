import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class MountainRoom extends MissionRoom {
    create() {
        this.width = 1472;
        this.height = 608.5;

        // mountainBackground
        this.add.image(-3, 0, "mountainBackground");

        // chairLift
        this.addLoop(1916, 289, "chairLiftBack", 269);
        this.add.image(301, 291, "chairLiftPoles");
        this.addLoop(1910, 282, "chairLift", 269);

        // mountainLayer1
        this.add.image(1638, 130, "mountainLayer1");

        const testBtn = this.addHitArea(1391, 717, "testBtnHit", false);
        const testBtn2 = this.addHitArea(1839, 751, "testBtn2Hit", false);
        const testBtn3 = this.addHitArea(2209, 657, "testBtn3Hit", false);
        const testBtn4 = this.addHitArea(902, 579, "testBtn4Hit", false);
        const chairBtn = this.addHitArea(2012, 295, "chairBtnHit", false);
        const hillSignsButton = this.addHitArea(1634, 118, "hillSignsButtonHit");

        // testRun
        const testRun = this.add.sprite(1633, 421, "testRun/0001");
        const testRunButton = this.addHitArea(1475, 387, "testRunButtonHit", false);

        this.showOnFrames(testRun, testRunButton, 1);

        // All interactive events start here
        this.testButton(testBtn, "down");
        this.testButton(testBtn2, "down");
        this.testButton(testBtn3, "downRight");
        this.testButton(testBtn4, "downLeft");

        this.hoverCursor(chairBtn, "up");
        chairBtn.on("pointerup", () => this.game.shell.map.open());
        hillSignsButton.on("pointerup", () => this.game.goToRoom("hillsigns"));

        this.hoverCursor(testRunButton, "up");
        testRunButton.on("pointerup", () => this.confirmSledRun());
        // All interactive events end here

        testRun.visible = this.state.gotSled;
        this.refresh(testRun);
    }

    testButton(hit, cursorFrame) {
        this.hoverCursor(hit, cursorFrame);
        hit.on("pointerup", () => {
            if(!this.state.gotSled) {
                this.showMessage("mountain", "message1");
                return;
            }

            this.showMessage("mountain", this.holding(ITEMS.sled) ? "message4" : "message5");
        });
    }

    confirmSledRun() {
        const game = this.game;
        if(!this.holding(ITEMS.sled)) {
            this.showMessage("mountain", "message3");
            return;
        }

        game.heldItem = ITEMS.nothing;
        this.showMessage("mountain", "message2");
        game.shell.questions.open("testSled");
        game.lockControls(true);
        game.vertscrollable = false;
    }

    enter() {
        const game = this.game;
        super.enter();
        game.vertscrollable = true;
        game.shell.showControls(true);
        game.shell.map.setVisible(true);
        if(game.prevLocation === "minigame") {
            game.swapItem(ITEMS.nothing, ITEMS.sled);
        }
    }
}

export class HillSignsRoom extends MissionRoom {
    create() {
        // hillsignsBackground
        this.add.image(0, 0, "hillsignsBackground");

        const leftExit = this.addHitArea(39, 85, "leftExitHit", false);
        const rightExit = this.addHitArea(1332, 84, "rightExitHit", false);

        // All interactive events start here
        this.exitButton(leftExit, "left", () => this.backToMountain());
        this.exitButton(rightExit, "right", () => this.backToMountain());
        // All interactive events end here
    }

    backToMountain() {
        this.game.goToRoom("mountain", -360, -60);
    }

    enter() {
        this.game.fixedRoom = false;
        this.game.scrollable = false;
        this.game.vertscrollable = false;
    }
}
