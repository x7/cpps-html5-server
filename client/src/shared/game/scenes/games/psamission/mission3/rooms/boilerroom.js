import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class BoilerRoom extends MissionRoom {
    create() {
        this.width = 3581;
        this.loops = true;

        // boilerroomBackground
        this.add.image(-1, -74, "boilerroomBackground");
        this.add.image(3999, -74, "boilerroomBackgroundPart2");

        // lightSwitch
        const lightSwitch = this.add.sprite(3806, -47, "lightSwitch/0001");

        const lightSwitchOffButton = this.addHitArea(4447, 416, "lightSwitchOffButtonHit");
        const lightSwitchOnButton = this.addHitArea(4447, 415, "lightSwitchOnButtonHit");

        // cabinet
        this.add.image(4600, -61, "cabinet");

        // mopBucket
        const mopBucket = this.add.sprite(6052, 294, "mopBucket/0001");

        const mopBucketButton = this.addHitArea(6112, 576, "mopBucketButtonHit");

        // toolBox
        this.add.image(34, 129, "toolBox");

        const caveDoorButton = this.addHitArea(4012, 215, "caveDoorButtonHit");
        const ladderButton = this.addHitArea(5098, -87, "ladderButtonHit");

        const fuseBoxDoor = this.addButton("fuseBoxDoor", [762, 283], [762, 273], [763, 285]);

        const toolBoxButton = this.addHitArea(306, 295, "toolBoxButtonHit");
        const toolBoxButton2 = this.addHitArea(263, 463, "toolBoxButton2Hit");
        const wrenchButton = this.addHitArea(143, 171, "wrenchButtonHit");
        const umbrellaButton = this.addHitArea(229, 161, "umbrellaButtonHit");
        const hammerButton = this.addHitArea(71, 193, "hammerButtonHit");
        const valveButton = this.addHitArea(1552, 341, "valveButtonHit");
        const drawersButton = this.addHitArea(4682, 375, "drawersButtonHit");
        const drawersButton2 = this.addHitArea(4931, 385, "drawersButton2Hit");

        // Creating animations starts here
        this.createSequence("mopBucket", 2, 35, { rewind: true });
        // Creating animations ends here

        this.showOnFrames(lightSwitch, lightSwitchOffButton, 1);
        this.showOnFrames(lightSwitch, lightSwitchOnButton, 2);

        // All interactive events start here
        lightSwitchOffButton.on("pointerup", () => this.switchLights(lightSwitch, false));
        lightSwitchOnButton.on("pointerup", () => this.switchLights(lightSwitch, true));

        mopBucketButton.on("pointerup", () => {
            if(currentFrame(mopBucket) <= 6 || currentFrame(mopBucket) >= 22) {
                this.play(mopBucket, 2);
            }
        });

        fuseBoxDoor.on("pointerup", () => {
            if(this.state.powerOn) {
                this.showMessage("boilerRoom", "message2");
                return;
            }

            this.game.goToRoom("fusebox");
        });

        toolBoxButton.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        toolBoxButton2.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        wrenchButton.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        umbrellaButton.on("pointerup", () => this.showMessage("boilerRoom", "message4"));
        hammerButton.on("pointerup", () => this.showMessage("boilerRoom", "message5"));
        valveButton.on("pointerup", () => this.showMessage("boilerRoom", "message6"));
        drawersButton.on("pointerup", () => this.showMessage("boilerRoom", "message7"));
        drawersButton2.on("pointerup", () => this.showMessage("boilerRoom", "message7"));

        this.exitButton(caveDoorButton, "up", () => this.showMessage("boilerRoom", "message1"));
        this.exitButton(ladderButton, "up", () => this.game.goToRoom("nightclub", -1150));
        // All interactive events end here

        this.goto(lightSwitch, this.state.darkRooms.includes("boilerroom") ? 2 : 1);
    }

    enter() {
        super.enter();
        if(!this.state.powerOn) {
            this.state.visitedBoilerRoom = true;
            return;
        }

        this.playSound("boilerMusic", 999);
    }

    switchLights(lightSwitch, on) {
        if(on && !this.state.powerOn) {
            this.showMessage("boilerRoom", "message8");
            return;
        }

        this.playSound("switch");
        this.game.shell.lights.switchLights("boilerroom", on);
        this.goto(lightSwitch, on ? 1 : 2);
    }
}

export class FuseBoxRoom extends MissionRoom {
    create() {
        this.still = true;

        // fuseboxBackground
        this.add.image(-14, -16, "fuseboxBackground");

        this.fuses = [];
        for(let row = 0; row < 3; row++) {
            this.fuses.push(this.createFuseRow(row));
        }

        // darkMc
        this.darkMc = this.add.sprite(-20, -22, "darkMc/0001");

        this.blocker = this.addBlocker(0, 0, "blocker");
        this.blocker.visible = false;

        // instructions
        const instructions = this.add.sprite(419, 36, "instructions/0001");
        const instructionsButton = this.addHitArea(1184, 265, "instructionsButtonHit");
        const closeInstructions = this.addHitArea(2, 1, "closeInstructionsHit");

        const leftExit = this.addHitArea(0, 70, "leftExitHit", false);
        const rightExit = this.addHitArea(1367, 70, "rightExitHit", false);
        const topExit = this.addHitArea(-17, -28, "topExitHit", false);
        const bottomExit = this.addHitArea(-1, 820, "bottomExitHit", false);

        this.showOnFrames(instructions, instructionsButton, 1);
        this.showOnFrames(instructions, closeInstructions, 2);

        // All interactive events start here
        instructionsButton.on("pointerup", () => this.goto(instructions, 2));
        closeInstructions.on("pointerup", () => this.goto(instructions, 1));
        this.closeUpExits([leftExit, rightExit, topExit, bottomExit], () => this.game.goToRoom("boilerroom", -70));
        // All interactive events end here

        this.checkFuses();
    }

    enter() {
        super.enter();
        this.state.visitedFuse = true;
    }

    createFuseRow(row) {
        const fuses = [];
        for(let col = 0; col < 3; col++) {
            const lit = Math.floor(Math.random() * 2) + 1;

            // fuse
            const fuse = this.add.sprite(489 + col * 190, 181 + row * 190, `fuse/000${lit}`);
            this.makeClickable(fuse);
            fuse.on("pointerup", () => this.clickFuse(row, col));
            fuses.push(fuse);
        }

        return fuses;
    }

    clickFuse(row, col) {
        const cross = [[row, col], [row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]];
        for(const [fuseRow, fuseCol] of cross) {
            const fuse = this.fuses[fuseRow]?.[fuseCol];
            if(fuse != null) {
                this.goto(fuse, 3 - currentFrame(fuse));
            }
        }

        this.checkFuses();
    }

    checkFuses() {
        if(this.fuses.flat().some((fuse) => currentFrame(fuse) === 1)) {
            return;
        }

        this.blocker.visible = true;
        this.goto(this.darkMc, 2);
        this.state.powerOn = true;
        this.game.shell.lights.switchLights("nightclub", true);
        this.game.shell.lights.switchLights("boilerroom", true);
        this.showMessage("fuseBox", "message1");
    }
}
