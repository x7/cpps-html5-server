import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class HQRoom extends MissionRoom {
    create() {
        this.width = 3580;
        this.loops = true;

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
        this.add.image(27, -22, "hqFurniture");
        this.add.image(4027, -22, "hqFurniturePart2");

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

        // lamps
        this.add.image(1680, 44, "lamps");

        // bookcase
        this.add.image(5680, 44, "bookcase");

        const inventionsButton = this.addHitArea(51, 159, "inventionsButtonHit");
        const monitorsButton = this.addHitArea(3800, 62, "monitorsButtonHit");
        const noticeBoardButton = this.addHitArea(5457, 149, "noticeBoardButtonHit");
        const mapButton = this.addHitArea(5998, 93, "mapButtonHit");
        const cabinetButton = this.addHitArea(6754, 105, "cabinetButtonHit");

        // gadgetRoomInside
        this.add.image(633, 282, "gadgetRoomInside");

        // gadgetDoor
        const gadgetDoor = this.add.sprite(632, 214, "gadgetDoor/0001");

        // camera2
        const camera2 = this.add.sprite(816, 29, "camera2/0001");

        // camera1
        const camera1 = this.add.sprite(469, 94, "camera1/0001");

        // doorFrame
        this.add.image(549, 326, "doorFrame");

        // eyeScanner
        this.add.image(380, 294, "eyeScanner");

        // doorWay
        this.add.image(512, 131, "doorWay");

        // camera3
        const camera3 = this.add.sprite(1094, 77, "camera3/0001");

        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");
        const eyeScannerButton = this.addHitArea(383, 453, "eyeScannerButtonHit");
        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        // hqText
        this.addText(5494, 206, "KEEP UP THE GOOD WORK AGENTS!", { font: "CCFaceFront", size: 28, align: "center", width: 302, wrap: true, lineSpacing: 4 });

        // Creating animations starts here
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        // Creating animations ends here

        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(bubble, bubbleButton, 1);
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

        gadgetDoorButton.on("pointerover", () => {
            cameras.forEach((camera) => this.goto(camera, 2));
            this.play(gadgetDoor, 2);
        });

        gadgetDoorButton.on("pointerout", () => {
            cameras.forEach((camera) => this.goto(camera, 1));
            this.play(gadgetDoor, 7);
        });

        this.exitButton(gadgetDoorButton, "up", () => this.game.goToRoom("gadgetroom", -560));
        bubbleButton.on("pointerup", () => this.play(bubble, 2));
        deskLampButton.on("pointerup", () => this.play(deskLamp, 2));
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        coffeeButton.on("pointerup", () => this.showMessage("HQ", "message1"));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        noticeBoardButton.on("pointerup", () => this.showMessage("HQ", "message3"));
        mapButton.on("pointerup", () => this.showMessage("HQ", "message4"));
        cabinetButton.on("pointerup", () => this.showMessage("HQ", "message5"));
        inventionsButton.on("pointerup", () => this.showMessage("HQ", "message6"));
        cameraButton.on("pointerup", () => this.showMessage("HQ", "message7"));
        cameraButton2.on("pointerup", () => this.showMessage("HQ", "message7"));
        cameraButton3.on("pointerup", () => this.showMessage("HQ", "message7"));
        eyeScannerButton.on("pointerup", () => this.showMessage("HQ", "message8"));
        // All interactive events end here

        cameras.forEach((camera) => this.goto(camera, 1));
    }
}
