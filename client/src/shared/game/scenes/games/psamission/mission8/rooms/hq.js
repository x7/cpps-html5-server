import { setUpGadgetDoor, setUpHqMessages, setUpHqProps, setUpSportShopDoor } from "../../hqParts.js";
import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { isShopSunk, Mission8Room } from "../mission8Room.js";

export class HQRoom extends Mission8Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = { gEnd: [{ frame: 1, x: 6035, y: 471 }, { frame: 9, x: 5975, y: 471 }] };

        // hqBackground
        this.add.image(0, -74, "hqBackground");
        this.add.image(4000, -74, "hqBackgroundPart2");

        // bubble
        const bubble = this.add.sprite(2517, 308, "bubble/0001");

        const bubbleButton = this.addHitArea(2469, 277, "bubbleButtonHit");

        // hqFurniture
        this.add.image(93, -22, "hqFurniture");
        this.add.image(4093, -22, "hqFurniturePart2");

        // monitorsLeft
        this.add.image(3799, 59, "monitorsLeft");

        // monitorScreen
        this.addLoop(4101, 243, "monitorScreen", 140);

        // monitorsRight
        this.add.image(4095, 190, "monitorsRight");

        // clubScreen
        const clubScreen = this.add.sprite(4550, 186, "clubScreen/0001");

        // monitors
        this.add.image(3932, 56, "monitors");

        // townScreen
        const townScreen = this.add.sprite(4382, 186, "townScreen/0001");

        // dockScreen
        const dockScreen = this.add.sprite(4234, 199, "dockScreen/0001");

        // coffeeScreen
        const coffeeScreen = this.add.sprite(4356, 315, "coffeeScreen/0001");

        // mainMonitor
        this.add.image(4784, 65, "mainMonitor");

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

        // bookcase
        this.add.image(5438, 44, "bookcase");

        // islandMap
        this.add.image(5977, 58, "islandMap");

        // mapLight
        const mapLight = this.addLoop(6180, 354, "mapLight", 14);

        // mapLight2
        const mapLight2 = this.addLoop(6213, 294, "mapLight2", 14);

        // lamps
        this.add.image(1680, 49, "lamps");

        // cupboard
        this.add.image(5680, 49, "cupboard");

        // g
        const g = this.add.sprite(5776, 384, "g/0001");
        const gPart2 = this.add.sprite(5776, 384, "gPart2/0001");

        // gPart3
        const gPart3 = this.add.sprite(5776, 384, "gPart3/0001");

        // gPart4
        const gPart4 = this.add.sprite(5776, 384, "gPart4/0001");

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

        // gadgetRoomInside
        this.add.image(633, 282, "gadgetRoomInside");

        // gadgetDoor
        const gadgetDoor = this.add.sprite(632, 214, "gadgetDoor/0001");

        // camera2
        const camera2 = this.add.sprite(816, 29, "camera2/0001");

        // doorWay
        this.add.image(512, 131, "doorWay");

        // camera1
        const camera1 = this.add.sprite(469, 94, "camera1/0001");

        // camera3
        const camera3 = this.add.sprite(1094, 77, "camera3/0001");

        // doorFrame
        this.add.image(549, 326, "doorFrame");

        // eyeScanner
        this.add.image(380, 294, "eyeScanner");

        const eyeScannerButton = this.addHitArea(383, 453, "eyeScannerButtonHit");
        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");

        // hqFront
        this.add.image(27, 125, "hqFront");
        this.add.image(4027, 125, "hqFrontPart2");

        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const inventionsButton = this.addHitArea(44, 168, "inventionsButtonHit");
        const mirrorButton = this.addHitArea(1284, 168, "mirrorButtonHit");
        const noticeButton = this.addHitArea(2196, 133, "noticeButtonHit");
        const monitorsButton = this.addHitArea(3800, 62, "monitorsButtonHit");
        const gButton = this.addZone(5907, 423, 203, 429);

        // hqText
        this.addText(5494, 206, "TREMORS FELT OVER ISLAND", { font: "CCFaceFront", size: 28, align: "center", width: 302, wrap: true, lineSpacing: 4 });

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
        this.createPoses("g", 75, [3, 5]);
        this.createAnimation("g/0009", 76);
        this.createPoses("g", 69, [10, 11]);
        // Creating animations ends here

        g.labels = {
            gone: 1, start: 2, pointing: 3, default1: 4, talking: 5, default2: 6, waiting: 7, endWithoutGear: 8,
            takingGear: 9, holdingGear: 10, end: 11
        };
        this.characters = { gEnd: g };
        this.followFrames(g, gPart2, gPart3, gPart4);
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(g, gButton, 2, 7);

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        setUpGadgetDoor(this, { gadgetDoor, gadgetDoorButton, cameras });
        setUpSportShopDoor(this, { sportShopDoor, doorClosing, doorButton });
        gButton.on("pointerup", () => this.talkToG(currentFrame(g)));
        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));
        this.exitButton(gadgetDoorButton, "up", () => this.game.goToRoom("gadgetroom", -560));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        eyeScannerButton.on("pointerup", () => this.showMessage("HQ", "message8"));
        mirrorButton.on("pointerup", () => this.showMessage("HQ", "message9"));
        noticeButton.on("pointerup", () => this.showMessage("HQ", "message10"));
        // All interactive events end here

        cameras.forEach((camera) => this.goto(camera, 1));
        this.showScreens({ mapLight, mapLight2, townScreen, dockScreen, coffeeScreen });
        this.setMessy(clubScreen);
        this.placeG(g);
    }

    showScreens({ mapLight, mapLight2, townScreen, dockScreen, coffeeScreen }) {
        const { drillHole, boilerFixed, endBoiler, pickedUpJar } = this.state;
        const shopSunk = isShopSunk(this.state);
        this.goto(townScreen, shopSunk ? 2 : 1);
        this.goto(dockScreen, drillHole ? 2 : 1);
        this.goto(coffeeScreen, drillHole && !pickedUpJar ? 2 : 1);
        mapLight.visible = drillHole && !boilerFixed;
        mapLight2.visible = shopSunk || (endBoiler && !boilerFixed);
    }

    placeG(g) {
        const { boilerFixed, gNeedGear } = this.state;
        this.goto(g, boilerFixed ? "start" : "gone");
        if(gNeedGear) {
            this.goto(g, "waiting");
        }
    }

    talkToG(pose) {
        if(pose === 2) {
            this.chatTo("gEnd", this.state.haveGear ? 1 : 2, -2710);
            return;
        }

        if(this.holding(ITEMS.gear)) {
            this.game.heldItem = ITEMS.nothing;
            this.chatTo("gEnd", 3, -2710);

            return;
        }

        this.talkTo("gEnd", 6, -2710);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "end" || frame === "endWithoutGear") {
            this.game.goToRoom("conclusion");
        }
    }
}
