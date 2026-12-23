import { currentFrame } from "../../missionLayer.js";
import { Mission8Room } from "../mission8Room.js";

export class BoilerRoom extends Mission8Room {
    create() {
        this.width = 3584;
        this.loops = true;
        this.anchors = {
            herbEnd: [
                { frame: 1, x: 2342, y: 402 },
                { frame: 19, x: 2202, y: 404 },
                { frame: 20, x: 3058, y: 356 },
                { frame: 22, x: 3085, y: 433 }
            ]
        };

        // boilerroomBackground
        this.add.image(-1, -74, "boilerroomBackground");
        this.add.image(3999, -74, "boilerroomBackgroundPart2");

        // lightSwitch
        const lightSwitch = this.add.sprite(3807, -46, "lightSwitch/0001");

        // cabinet
        this.add.image(4602, -61, "cabinet");

        // mopBucket
        const mopBucket = this.add.sprite(6053, 294, "mopBucket/0001");

        const mopBucketButton = this.addHitArea(6114, 576, "mopBucketButtonHit");

        // brokenWall
        this.add.image(472, -74, "brokenWall");
        this.add.image(4472, -74, "brokenWallPart2");

        const caveDoorButton = this.addHitArea(4013, 215, "caveDoorButtonHit");
        const ladderButton = this.addHitArea(5100, -87, "ladderButtonHit");

        const fuseBoxDoor = this.addButton("fuseBoxDoor", [762, 283], [763, 273], [763, 285]);

        const toolBoxButton = this.addHitArea(306, 295, "toolBoxButtonHit");
        const toolBoxButton2 = this.addHitArea(263, 463, "toolBoxButton2Hit");
        const wrenchButton = this.addHitArea(143, 171, "wrenchButtonHit");
        const umbrellaButton = this.addHitArea(229, 161, "umbrellaButtonHit");
        const hammerButton = this.addHitArea(71, 193, "hammerButtonHit");
        const valveButton = this.addHitArea(1553, 341, "valveButtonHit");
        const drawersButton2 = this.addHitArea(4932, 385, "drawersButton2Hit");
        const caveButton = this.addHitArea(2941, 123, "caveButtonHit");
        const drawersButton = this.addHitArea(4683, 375, "drawersButtonHit");

        // herbert
        const herbert = this.add.sprite(1723, -69, "herbert/0001");
        const herbertPart2 = this.add.sprite(1723, -69, "herbertPart2/0001");

        // herbertSteam
        const herbertSteam = this.add.sprite(1723, -69, "herbertSteam/0001");

        // herbertPart3
        const herbertPart3 = this.add.sprite(1723, -69, "herbertPart3/0001");

        // herbertPart4
        const herbertPart4 = this.add.sprite(1723, -69, "herbertPart4/0001");
        const lightSwitchButton = this.addZone(4449, 419, 82, 95);
        const herbertButton = this.addZone(2163, 333, 241, 457);
        const brokenBoilerButton = this.addZone(2211, 176, 612, 505);
        const fixedBoilerButton = this.addZone(2081, 166, 396, 379);

        // Creating animations starts here
        this.createSequence("mopBucket", 2, 35, { rewind: true });
        this.createPoses("herbert", 76, [2, 3, 8, 10, 13, 22, 23]);
        this.createPoses("herbert", 76, [7, 9, 11, 12, 14, 15, 16, 17], 3);
        this.createLoopWithIntro("herbert/0006", 21, 76);
        this.createLoopWithIntro("herbert/0019", 29, 76);
        this.createLoopWithIntro("herbert/0004", 12, 77);
        this.createLoopWithIntro("herbert/0005", 25, 101);
        this.createLoopWithIntro("herbert/0018", 73, 149);
        this.createLoopWithIntro("herbert/0020", 64, 140);
        this.createFilm("herbert", 21, 30);
        this.createAnimation("herbert/0024", 2);
        // Creating animations ends here

        herbert.labels = {
            gone: 1, start: 2, working: 3, reaching: 4, grabbing: 5, shocked: 6, surprised: 7, default1: 8, complaining: 9,
            default2: 10, ranting: 11, mocking: 12, default3: 13, laughing: 14, denying: 15, scheming: 16, threatening: 17,
            smashing: 18, escaping: 19, running: 20, leaving: 21, boilerBroken: 22, phoneCall: 23, fixed: 24
        };
        this.characters = { herbEnd: herbert };
        this.busyPoses = ["grabbing", "smashing", "running", "leaving"];
        herbertSteam.setScale(2);
        this.followFrames(herbert, herbertPart2, herbertSteam, herbertPart3, herbertPart4);
        this.showOnFrames(herbert, herbertButton, 2);
        this.showOnFrames(herbert, brokenBoilerButton, 22);
        this.showOnFrames(herbert, fixedBoilerButton, 24);
        this.soundOnPose(herbert, "smashing", "boilerSmash", 35);
        this.soundOnPose(herbert, "escaping", "boilerCreak", 2);
        this.soundOnPose(herbert, "escaping", "steam", 3, 44);
        this.onPoseEnd(herbert, "grabbing", 26, () => this.startDialog("herbEnd", 2));
        this.onPoseEnd(herbert, "smashing", 74, () => this.startDialog("herbEnd", 10));
        this.onPoseEnd(herbert, "running", 64, () => this.startDialog("herbEnd", 11));
        this.onPoseEnd(herbert, "leaving", 30, () => {
            this.state.gCon = "boiler";
            this.state.herbInBoiler = false;
            const { haveGear, gearLoose } = this.state;
            this.startDialog("herbEnd", haveGear || gearLoose ? 12 : 13);
        });

        // All interactive events start here
        herbertButton.on("pointerup", () => this.chatTo("herbEnd", 1, -930));
        fixedBoilerButton.on("pointerup", () => this.showMessage("boilerRoom", "message21"));
        brokenBoilerButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("misc", "message8");
                return;
            }

            this.game.goToRoom("pipes");
        });

        lightSwitchButton.on("pointerup", () => this.switchLights(lightSwitch, currentFrame(lightSwitch) === 2));
        mopBucketButton.on("pointerup", () => {
            if(currentFrame(mopBucket) <= 6 || currentFrame(mopBucket) >= 22) {
                this.play(mopBucket, 2);
            }
        });

        fuseBoxDoor.on("pointerup", () => this.showMessage("boilerRoom", "message2"));
        toolBoxButton.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        toolBoxButton2.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        wrenchButton.on("pointerup", () => this.showMessage("boilerRoom", "message3"));
        umbrellaButton.on("pointerup", () => this.showMessage("boilerRoom", "message4"));
        hammerButton.on("pointerup", () => this.showMessage("boilerRoom", "message5"));
        valveButton.on("pointerup", () => this.showMessage("boilerRoom", "message6"));
        drawersButton.on("pointerup", () => this.showMessage("boilerRoom", "message7"));
        drawersButton2.on("pointerup", () => this.showMessage("boilerRoom", "message7"));
        this.exitButton(caveDoorButton, "up", () => this.showMessage("boilerRoom", "message1"));
        this.exitButton(caveButton, "up", () => this.game.goToRoom("ugboiler", -500));
        this.exitButton(ladderButton, "up", () => this.game.goToRoom("nightclub", -1150));
        // All interactive events end here

        this.goto(lightSwitch, this.state.darkRooms.includes("boilerroom") ? 2 : 1);
        this.placeHerbert(herbert);
    }

    enter() {
        super.enter();
        this.playSound("boilerMusic", 999);
        if(this.state.ending === true) {
            this.state.ending = "gotMessage";
            this.scene.time.delayedCall(50, () => this.game.ringPhone("GPhone", 2));
        }
    }

    placeHerbert(herbert) {
        const { boilerFixed, herbInBoiler } = this.state;
        this.goto(herbert, herbInBoiler ? "start" : "boilerBroken");
        if(boilerFixed) {
            this.goto(herbert, "fixed");
        }
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "phoneCall") {
            this.goto(this.characters.herbEnd, "boilerBroken");
            this.scene.time.delayedCall(50, () => this.game.ringPhone("GPhone", 1));
        }
    }

    switchLights(lightSwitch, on) {
        this.playSound("switch");
        this.game.shell.lights.switchLights("boilerroom", on);
        this.goto(lightSwitch, on ? 1 : 2);
    }
}
