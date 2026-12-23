import { setUpGadgetDoor, setUpHqMessages, setUpHqProps, setUpSportShopDoor } from "../../hqParts.js";
import { CrabRoom } from "../crabRoom.js";

export class HQRoom extends CrabRoom {
    create() {
        this.width = 3580;
        this.loops = true;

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
        this.addLoop(4101, 243, "monitorScreen", 140);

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

        // sportShopDoor
        const sportShopDoor = this.add.sprite(3002, 183, "sportShopDoor/0001");

        // doorClosing
        const doorClosing = this.add.sprite(3002, 183, "doorClosing/0001");

        const doorButton = this.addHitArea(2987, 181, "doorButtonHit");

        // sportShopDoorFrame
        this.add.image(2901, -13, "sportShopDoorFrame");

        // runningCrab
        const runningCrab = this.add.sprite(3045, 515, "runningCrab/0001");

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
        this.createAnimation("runningCrab/0001", 102);
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("runningCrab", 2, 132);
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        // Creating animations ends here

        const cameras = [camera1, camera2, camera3];

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        setUpGadgetDoor(this, { gadgetDoor, gadgetDoorButton, cameras });
        setUpSportShopDoor(this, { sportShopDoor, doorClosing, doorButton });
        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));
        this.exitButton(gadgetDoorButton, "up", () => this.game.goToRoom("gadgetroom", -560));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        eyeScannerButton.on("pointerup", () => this.showMessage("HQ", "message8"));
        // All interactive events end here

        cameras.forEach((camera) => this.goto(camera, 1));
        runningCrab.visible = false;
        if(!this.state.crabEscaped) {
            return;
        }

        this.watchForCrab(runningCrab, {
            left: -1650, right: -730, screenX: -1050, seenFrame: 131, seenIn: ["crabHQ"],
            onSeen: () => this.play(doorClosing, 2, () => {
                this.goto(sportShopDoor, 1);
                this.goto(doorClosing, 1);
            })
        });
        this.onFrame(runningCrab, 2, () => this.play(sportShopDoor, 2));
    }
}
