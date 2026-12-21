import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class HQRoom extends MissionRoom {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = {
            g: [
                { frame: 1, x: 1820, y: 381 },
                { frame: 6, x: 408, y: 435 }
            ]
        };

        const doorButton = this.addHitArea(2987, 181, "doorButtonHit");

        // sportShopDoor
        const sportShopDoor = this.add.sprite(3002, 183, "sportShopDoor/0001");

        // doorClosing
        const doorClosing = this.add.sprite(3002, 183, "doorClosing/0001");

        // hqBackground
        this.add.image(0, -74, "hqBackground");
        this.add.image(4000, -74, "hqBackgroundPart2");

        // bubble
        const bubble = this.add.sprite(2517, 308, "bubble/0001");

        const bubbleButton = this.addHitArea(2469, 277, "bubbleButtonHit");

        // hqFurniture
        this.add.image(27, 30, "hqFurniture");

        // flashMc
        const flashMc = this.add.sprite(85, 196, "flashMc/0001");

        // hqEquipment
        this.add.image(46, -22, "hqEquipment");
        this.add.image(4046, -22, "hqEquipmentPart2");

        // monitorsLeft
        this.add.image(3799, 59, "monitorsLeft");

        // monitorScreen
        this.add.image(4101, 243, "monitorScreen");

        // monitors
        this.add.image(3932, 56, "monitors");

        // controlDesk
        this.add.image(3766, 45, "controlDesk");

        // deskLamp
        const deskLamp = this.add.sprite(3758, 297, "deskLamp/0001");

        const deskLampButton = this.addHitArea(3795, 343, "deskLampButtonHit");

        // papers
        this.add.image(3888, 498, "papers");

        // bin
        const bin = this.add.sprite(4012, 650, "bin/0001");

        const binButton = this.addHitArea(4032, 652, "binButtonHit");

        // mapScreen
        this.add.image(5438, 44, "mapScreen");

        // alarm
        this.addLoop(6127, 190, "alarm", 14);

        // alarmGlow
        this.addLoop(6115, 178, "alarmGlow", 14);

        // lamps
        this.add.image(1680, 49, "lamps");

        // bookcase
        this.add.image(5680, 49, "bookcase");

        const inventionsButton = this.addHitArea(51, 159, "inventionsButtonHit");
        const monitorsButton = this.addHitArea(3800, 62, "monitorsButtonHit");
        const mapButton = this.addHitArea(5998, 93, "mapButtonHit");
        const cabinetButton = this.addHitArea(6754, 105, "cabinetButtonHit");

        // gadgetRoomInside
        this.add.image(633, 282, "gadgetRoomInside");

        // gadgetDoor
        const gadgetDoor = this.add.sprite(632, 214, "gadgetDoor/0001");

        // camera2
        const camera2 = this.add.sprite(816, 29, "camera2/0001");

        // doorFrame
        this.add.image(549, 326, "doorFrame");

        // eyeScanner
        const eyeScanner = this.add.sprite(380, 294, "eyeScanner/0001");

        // doorWay
        this.add.image(512, 131, "doorWay");

        // camera1
        const camera1 = this.add.sprite(469, 94, "camera1/0001");

        // camera3
        const camera3 = this.add.sprite(1094, 77, "camera3/0001");

        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");
        const eyeScannerButton = this.addHitArea(383, 453, "eyeScannerButtonHit");

        // g
        const g = this.add.sprite(-1187, 303, "g/0001");

        const gButton = this.addHitArea(1714, 312, "gButtonHit");
        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const noticeBoardButton = this.addHitArea(5457, 149, "noticeBoardButtonHit");

        // hqText
        this.addText(5492, 202, "CAUTION ON SKI HILL AVALANCHE ALERT", { font: "CCFaceFront", size: 28, align: "center", width: 302, wrap: true, lineSpacing: 4 });

        // Creating animations starts here
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createAnimation("g/0001", 175);
        this.createAnimation("g/0002", 175);
        this.createAnimation("g/0003", 175);
        this.createAnimation("g/0004", 75);
        this.createAnimation("g/0006", 75);
        this.createAnimation("g/0007", 175);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        this.createAnimation("eyeScanner/0002", 179, 0);
        this.createAnimation("eyeScanner/0003", 179, 0);
        this.createAnimation("g/0005", 214, 0);
        this.createAnimation("g/0008", 75, 0);
        // Creating animations ends here

        g.labels = { start: 1, default1: 2, default2: 3, talking: 4, walkToScanner: 5, talkingAtScanner: 6, waitingAtScanner: 7, walkAway: 8, gone: 9 };
        this.characters = { g: g };
        this.g = g;
        this.eyeScanner = eyeScanner;
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(bubble, bubbleButton, 1);
        this.showOnFrames(g, gButton, 1, 3);
        this.soundOnFrames(sportShopDoor, "doorOpen", 2);
        this.soundOnFrames(sportShopDoor, "doorLock", 19);
        this.soundOnFrames(sportShopDoor, "doorBolt", 36);
        this.soundOnFrames(sportShopDoor, "doorTurn", 45);
        this.soundOnFrames(sportShopDoor, "doorThud", 57);
        this.onFrame(doorClosing, 5, () => {
            this.playSound("doorOpen");
            this.playSound("doorClose");
        });

        this.soundOnFrames(bubble, "bubble", 2);
        this.soundOnFrames(deskLamp, "lampSqueak", 13);
        this.soundOnFrames(gadgetDoor, "slideOpen", 2);
        this.soundOnFrames(gadgetDoor, "slideClose", 7);
        for(const scan of [2, 3]) {
            this.onLoopFrame(eyeScanner, scan, 2, () => this.playSound("scan"));
        }

        this.onLoopFrame(eyeScanner, 2, 115, () => this.playSound("scanDone"));
        this.onLoopFrame(eyeScanner, 3, 115, () => this.playSound("scanUnlock"));
        for(let step = 3; step <= 75; step += 6) {
            this.onLoopFrame(g, 5, step, () => this.playSound("footstep"));
            this.onLoopFrame(g, 8, step, () => this.playSound("footstep"));
        }

        this.onLoopFrame(g, 5, 82, () => this.scanEye(3));

        // Setting all interactives sprites starts here
        this.makeClickable(flashMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        doorButton.on("pointerover", () => {
            this.goto(doorClosing, 1);
            this.play(sportShopDoor, 2);
        });

        doorButton.on("pointerout", () => {
            sportShopDoor.stop();
            this.play(doorClosing, 2, () => {
                this.goto(sportShopDoor, 1);
                this.goto(doorClosing, 1);
            });
        });

        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));

        bubbleButton.on("pointerup", () => this.play(bubble, 2));
        deskLampButton.on("pointerup", () => this.play(deskLamp, 2));
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        inventionsButton.on("pointerup", () => this.showMessage("HQ", "message3"));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message4"));
        mapButton.on("pointerup", () => this.showMessage("HQ", "message6"));
        cabinetButton.on("pointerup", () => this.showMessage("HQ", "message7"));
        coffeeButton.on("pointerup", () => this.showMessage("HQ", "message1"));
        cameraButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        cameraButton2.on("pointerup", () => this.showMessage("HQ", "message2"));
        cameraButton3.on("pointerup", () => this.showMessage("HQ", "message2"));
        noticeBoardButton.on("pointerup", () => this.showMessage("HQ", "message5"));

        gadgetDoorButton.on("pointerover", () => {
            cameras.forEach((camera) => this.goto(camera, 2));
            if(this.state.gadgetRoomOpen) {
                this.play(gadgetDoor, 2);
            }
        });

        gadgetDoorButton.on("pointerout", () => {
            cameras.forEach((camera) => this.goto(camera, 1));
            if(this.state.gadgetRoomOpen) {
                this.play(gadgetDoor, 7);
            }
        });

        this.exitButton(gadgetDoorButton, "up", () => this.enterGadgetRoom());

        eyeScannerButton.on("pointerup", () => {
            if(this.state.gadgetRoomOpen) {
                this.showMessage("HQ", "message9");
                return;
            }

            this.scanEye(2);
        });

        flashMc.on("pointerup", () => {
            this.showMessage("HQ", "message10");
            this.takeItem(ITEMS.flashLight, "haveFlashLight", flashMc);
        });

        gButton.on("pointerup", () => this.talkTo("g", this.pickLine(), -560));
        // All interactive events end here

        flashMc.visible = !this.state.haveFlashLight;
        this.goto(g, this.game.lastFrames.g ?? "start");
        cameras.forEach((camera) => this.goto(camera, 1));
    }

    enterGadgetRoom() {
        if(this.state.gadgetRoomOpen) {
            this.game.goToRoom("gadgetroom", -560);
            return;
        }

        this.state.triedDoor = true;
        this.showMessage("HQ", "message8");
    }

    scanEye(frame) {
        this.goto(this.eyeScanner, frame);
        this.eyeScanner.once("animationcomplete", () => {
            this.goto(this.eyeScanner, 1);
            this.state.gadgetRoomOpen = true;
        });
    }

    pickLine() {
        const { triedDoor, askedG } = this.state;
        if(!askedG) {
            return 1;
        }

        return triedDoor ? 6 : 5;
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "default2") {
            this.state.askedG = true;
        }

        if(frame === "walkToScanner") {
            this.walkToScanner();
        }

        if(frame === "walkAway") {
            this.walkAway();
        }
    }

    walkToScanner() {
        const startX = this.screen.x;
        this.game.lockControls(true);
        const followG = () => {
            const step = Number(this.g.frame.name.split("/")[2]);
            this.screen.x = startX + Math.min(step, 74) * 16;
        };
        this.g.on("animationupdate", followG);
        this.g.once("animationcomplete", () => {
            this.g.off("animationupdate", followG);
            this.state.gadgetRoomOpen = true;
            this.game.lockControls(false);
            this.startDialog("g", 3);
        });
    }

    walkAway() {
        this.game.lockControls(true);
        this.g.once("animationcomplete", () => {
            this.goto(this.g, "gone");
            this.game.lockControls(false);
        });
    }
}
