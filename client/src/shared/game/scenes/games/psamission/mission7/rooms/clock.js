import { ITEMS } from "../items.js";
import { MissionRoom } from "../../missionRoom.js";

export class ClockRoom extends MissionRoom {
    create() {
        this.still = true;

        // clockBackground
        this.add.image(-8, 0, "clockBackground");

        // clockWall
        this.add.image(701, 107, "clockWall");

        // springShelf
        this.add.image(1224, 149, "springShelf");

        // pistonSpring
        this.addLoop(1215, 224, "pistonSpring", 25);

        // pistonPlate
        this.addLoop(1224, 295, "pistonPlate", 25);

        // piston1
        this.addLoop(1262, 321, "piston1", 25);

        // piston2
        this.addLoop(1275, 342, "piston2", 25);

        // piston3
        this.addLoop(1255, 360, "piston3", 25);

        // piston4
        this.addLoop(1249, 399, "piston4", 25);

        // piston5
        this.addLoop(1315, 430, "piston5", 25);

        // piston6
        this.addLoop(1348, 431, "piston6", 25);

        // piston7
        this.addLoop(1243, 437, "piston7", 25);

        // springPillar
        this.add.image(1225, 221, "springPillar");

        // vent
        this.add.image(882, 128, "vent");

        const gearButton = this.addHitArea(894, 250, "gearButtonHit");
        const newGearButton = this.addHitArea(894, 250, "newGearButtonHit");

        // spring
        const spring = this.add.sprite(695, 121, "spring/0001");

        const springButton = this.addHitArea(744, 172, "springButtonHit");
        const newSpringButton = this.addHitArea(744, 172, "newSpringButtonHit");

        // gears
        const gears = this.add.sprite(758, 231, "gears/0001/0001");
        const gearsPart2 = this.add.sprite(758, 231, "gearsPart2/0001/0001");

        // gearsPart3
        const gearsPart3 = this.add.sprite(758, 231, "gearsPart3/0001/0001");

        // gearsPart4
        const gearsPart4 = this.add.sprite(758, 231, "gearsPart4/0001/0001");

        // clockFront
        this.add.image(400, 19, "clockFront");

        // target
        const target = this.add.sprite(358, 74, "target/0001");

        const targetButton = this.addHitArea(374, 316, "targetButtonHit");
        const newTargetButton = this.addHitArea(374, 316, "newTargetButtonHit");

        // gauge
        this.add.image(1023, 652, "gauge");

        // gaugeNeedle
        this.addLoop(1047, 664, "gaugeNeedle", 40);

        // gaugeCover
        this.add.image(1032, 660, "gaugeCover");

        const leftExit = this.addHitArea(-15, 20, "leftExitHit", false);
        const rightExit = this.addHitArea(1403, 20, "rightExitHit", false);

        // Creating animations starts here
        this.createAnimation("spring/0003", 25);
        this.createAnimation("spring/0002", 7, 0);
        this.createAnimation("target/0002", 35, 0);
        this.createAnimation("gears/0001", 60);
        this.createAnimation("gears/0002", 40, 0);
        this.createAnimation("gears/0003", 10, 0);
        this.createAnimation("gears/0004", 75);
        // Creating animations ends here

        this.followFrames(gears, gearsPart2, gearsPart3, gearsPart4);
        this.showOnFrames(gears, gearButton, 1);
        this.showOnFrames(gears, newGearButton, 4);
        this.showOnFrames(spring, springButton, 1);
        this.showOnFrames(spring, newSpringButton, 3);
        this.showOnFrames(target, targetButton, 1);
        this.showOnFrames(target, newTargetButton, 3);
        this.soundOnTicks(gears, 1, "gearTurn", 8, 18, 28, 38, 48, 58);
        this.soundOnTicks(gears, 2, "gearTurn", 3, 14, 24);
        this.soundOnTicks(gears, 2, "gearCrumble", 22);
        this.soundOnTicks(spring, 3, "tock", 1);
        this.soundOnTicks(spring, 3, "tick", 14);
        this.soundOnTicks(target, 2, "targetTurn", 17);
        for(const part of [gears, spring, target]) {
            this.soundOnTicks(part, 2, "pop", 2);
        }

        this.soundOnTicks(gears, 3, "pop", 2);
        this.onLoopFrame(gears, 2, 40, () => {
            this.showMessage("clock", "message3");
            this.goto(gears, 1);
        });

        this.onLoopFrame(gears, 3, 10, () => this.goto(gears, 4));
        this.onLoopFrame(spring, 2, 7, () => this.goto(spring, 3));
        this.onLoopFrame(target, 2, 35, () => {
            this.showMessage("clock", "message7");
            this.goto(target, 3);
        });

        // All interactive events start here
        gearButton.on("pointerup", () => this.heldAction("clock", {
            [ITEMS.snowGear]: () => {
                this.game.heldItem = ITEMS.nothing;
                this.state.haveGear = false;
                this.goto(gears, 2);
            },
            [ITEMS.iceGear]: () => {
                this.state.gavePic = false;
                this.fitPart("gearAdded", gears, 3);
            },
            [ITEMS.nothing]: "message1"
        }));

        springButton.on("pointerup", () => this.heldAction("clock", {
            [ITEMS.spring]: () => this.fitPart("springAdded", spring, 2),
            [ITEMS.iceSpring]: "message9",
            [ITEMS.nothing]: "message4"
        }));

        targetButton.on("pointerup", () => this.heldAction("clock", {
            [ITEMS.target]: () => this.fitPart("targetAdded", target, 2),
            [ITEMS.nothing]: "message6"
        }));

        newGearButton.on("pointerup", () => this.heldAction("clock", { [ITEMS.nothing]: "message2" }));
        newSpringButton.on("pointerup", () => this.heldAction("clock", { [ITEMS.nothing]: "message5" }));
        newTargetButton.on("pointerup", () => this.heldAction("clock", { [ITEMS.nothing]: "message8" }));
        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("forts", -690));
        // All interactive events end here

        const { gearAdded, springAdded, targetAdded } = this.state;
        this.goto(gears, gearAdded ? 4 : 1);
        this.goto(spring, springAdded ? 3 : 1);
        this.goto(target, targetAdded ? 3 : 1);
    }

    soundOnTicks(sprite, pose, sound, ...ticks) {
        for(const tick of ticks) {
            this.onLoopFrame(sprite, pose, tick, () => this.playSound(sound));
        }
    }

    heldAction(group, actions) {
        if(actions[this.game.heldItem] == null) {
            this.showMessage("misc", "message8");
            return;
        }

        super.heldAction(group, actions);
    }

    fitPart(stateKey, part, pose) {
        const { state } = this;
        this.game.heldItem = ITEMS.nothing;
        state[stateKey] = true;
        state.clockFixed = state.gearAdded && state.springAdded && state.targetAdded;
        this.goto(part, pose);
    }
}
