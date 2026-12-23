import { CrabRoom } from "../crabRoom.js";

export class MountainRoom extends CrabRoom {
    create() {
        this.width = 1471;

        // mountainBackground
        this.add.image(-120, 0, "mountainBackground");

        // chairLiftBack
        this.addLoop(1917, 290, "chairLiftBack", 269);

        // chairLiftPoles
        this.add.image(301, 291, "chairLiftPoles");

        // chairLift
        this.addLoop(1911, 282, "chairLift", 269);

        // signPost
        this.add.image(1639, 130, "signPost");

        const runButton = this.addHitArea(1392, 718, "runButtonHit");
        const runButton2 = this.addHitArea(1840, 751, "runButton2Hit");
        const runButton3 = this.addHitArea(2210, 658, "runButton3Hit");
        const runButton4 = this.addHitArea(902, 579, "runButton4Hit");
        const chairLiftButton = this.addHitArea(2013, 295, "chairLiftButtonHit");

        // runningCrab
        const runningCrab = this.add.sprite(1520, 358, "runningCrab/0001");
        const wildernessExit = this.addZone(1379, 364, 349, 157);

        // Creating animations starts here
        this.createSequence("runningCrab", 2, 48);
        // Creating animations ends here

        this.soundOnFrames(runningCrab, "crabJump", 17);
        this.soundOnFrames(runningCrab, "crabLand", 25);

        // All interactive events start here
        this.exitButton(chairLiftButton, "up", () => this.game.goToRoom("skivillage", -460));
        runButton.on("pointerup", () => this.showMessage("mtn", "message1"));
        runButton2.on("pointerup", () => this.showMessage("mtn", "message1"));
        runButton3.on("pointerup", () => this.showMessage("mtn", "message1"));
        runButton4.on("pointerup", () => this.showMessage("mtn", "message1"));

        this.exitButton(wildernessExit, "up", () => {
            this.state.wilderness = true;
            this.game.goToRoom("fall");
        });
        // All interactive events end here

        const { crabEscaped, crabMountain, wilderness } = this.state;
        wildernessExit.visible = crabMountain && !wilderness;
        runningCrab.visible = false;
        if(!crabEscaped) {
            return;
        }

        this.watchForCrab(runningCrab, {
            seenFrame: 48,
            seenIn: ["crabMountain", "crabVillage", "crabShop", "crabHQ"],
            onSeen: () => {
                wildernessExit.visible = true;
            }
        });
    }
}
