import { CrabRoom } from "../crabRoom.js";

export class RiverRoom extends CrabRoom {
    create() {
        this.width = 2001;

        // riverBackground
        this.add.image(-4, 0, "riverBackground");
        this.add.image(3996, 0, "riverBackgroundPart2");

        // water
        const water = this.add.image(-4, 567, "water");

        // riverBank
        this.add.image(1126, 505, "riverBank");

        // ripple1
        this.addLoop(359, 594, "ripple1", 30);

        // ripple2
        this.addLoop(1051, 548, "ripple2", 30);

        // ripple3
        this.addLoop(991, 533, "ripple3", 30);

        // ripple4
        this.addLoop(521, 836, "ripple4", 30);

        // ripple5
        this.addLoop(152, 638, "ripple5", 30);

        // ripple6
        this.addLoop(-37, 687, "ripple6", 30);

        // ripple7
        this.addLoop(750, 550, "ripple7", 30);

        // ripple8
        this.addLoop(652, 566, "ripple8", 30);

        // ripple9
        this.addLoop(1208, 546, "ripple9", 30);

        // ripple10
        this.addLoop(1370, 538, "ripple10", 30);

        // ripple11
        this.addLoop(1306, 555, "ripple11", 30);

        // riverRock
        this.add.image(602, 556, "riverRock");

        // ripple12
        this.addLoop(810, 544, "ripple12", 30);

        // riverFront
        this.add.image(-6, 85, "riverFront");
        this.add.image(3994, 85, "riverFrontPart2");

        // caveDoor
        const caveDoor = this.add.sprite(2043, 345, "caveDoor/0001");

        // riverTrees
        this.add.image(-17, 23, "riverTrees");
        this.add.image(3983, 23, "riverTreesPart2");

        // fishJump
        const fishJump = this.addLoop(364, 235, "fishJump", 116);

        const clearingAExit = this.addHitArea(3350, 360, "clearingAExitHit", false);
        const outsideCaveExit = this.addHitArea(2083, 360, "outsideCaveExitHit", false);

        // runningCrab
        const runningCrab = this.add.sprite(2193, 546, "runningCrab/0001");

        // Creating animations starts here
        this.createAnimation("runningCrab/0001", 102);
        this.createSequence("fishJump", 46, 116, { rewind: true });
        this.createSequence("runningCrab", 2, 65);
        // Creating animations ends here

        this.fishJump = fishJump;
        this.addWalkSound(runningCrab);
        this.soundOnFrames(fishJump, "splash", 71, 91);

        // Setting all interactives sprites starts here
        this.makeClickable(water);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.exitButton(clearingAExit, "up", () => this.game.goToRoom("clearinga", -50));
        this.exitButton(outsideCaveExit, "up", () => this.game.goToRoom("outsidecave", -480));
        water.on("pointerup", () => this.showMessage("wilderness", this.emptyHanded ? "message3" : "message4"));
        // All interactive events end here

        const { doorOpen, caveMelted } = this.state;
        this.goto(caveDoor, doorOpen ? 2 : 1);
        if(caveMelted) {
            this.goto(caveDoor, 3);
        }

        this.watchForCrab(runningCrab, { left: -1100, screenX: -930, seenFrame: 63, seenIn: ["crabRiver", "crabClearing", "crabCliff"] });
    }

    enter() {
        super.enter();
        this.playSound("streamloop", 999);
        this.waitForFish();
    }

    waitForFish() {
        const frame = Math.floor(Math.random() * 50) + 1;
        if(frame > 45) {
            this.play(this.fishJump, 46, () => this.waitForFish());
            return;
        }

        this.scene.time.delayedCall((46 - frame) * 1000 / 24, () => {
            if(this.game.room === this) {
                this.waitForFish();
            }
        });
    }
}
