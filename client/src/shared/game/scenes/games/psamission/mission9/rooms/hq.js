import { setUpGadgetDoor, setUpHqMessages, setUpHqProps, setUpSportShopDoor } from "../../hqParts.js";
import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class HQRoom extends Mission9Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = {
            gMid: [{ frame: 1, x: 6530, y: 451 }],
            gEnd: [{ frame: 1, x: 4298, y: 506 }]
        };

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

        // monitors
        this.add.image(3932, 56, "monitors");

        // staticScreen
        const staticScreen = this.addLoop(4551, 316, "staticScreen", 10);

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

        // cupboard
        this.add.image(5680, 44, "cupboard");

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
        const gadgetDoorButton = this.addHitArea(540, 143, "gadgetDoorButtonHit");

        // hqFront
        this.add.image(27, 125, "hqFront");

        // mapNotes
        const mapNotes = this.add.sprite(6026, 95, "mapNotes/0001");

        // binoculars
        const binoculars = this.add.sprite(6025, 384, "binoculars/0001");

        // gMid
        const gMid = this.add.sprite(6026, 95, "gMid/0001/0001");
        const gMidPart2 = this.add.sprite(6026, 95, "gMidPart2/0001/0001");

        // gMidPart3
        const gMidPart3 = this.add.sprite(6026, 95, "gMidPart3/0001/0001");

        // gMidPart4
        const gMidPart4 = this.add.sprite(6026, 95, "gMidPart4/0001/0001");

        // gEnd
        const gEnd = this.add.sprite(4133, 389, "gEnd/0001/0001");
        const gEndPart2 = this.add.sprite(4133, 389, "gEndPart2/0001/0001");

        // gEndPart3
        const gEndPart3 = this.add.sprite(4133, 389, "gEndPart3/0001/0001");

        // gEndPart4
        const gEndPart4 = this.add.sprite(4133, 389, "gEndPart4/0001/0001");

        // chair
        this.add.image(4701, 509, "chair");

        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const inventionsButton = this.addHitArea(44, 168, "inventionsButtonHit");
        const monitorsButton = this.addHitArea(3800, 62, "monitorsButtonHit");
        const gMidButton = this.addZone(6322, 365, 209, 393);
        const gEndButton = this.addZone(4245, 398, 203, 425);
        const staticButton = this.addZone(4555, 315, 107, 107);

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
        this.createAnimation("gMid/0001", 54);
        this.createLoopWithIntro("gMid/0003", 6, 81);
        this.createLoopWithIntro("gMid/0005", 10, 85);
        this.createLoopWithIntro("gMid/0007", 11, 86);
        this.createFilm("gMid", 2, 99);
        this.createFilm("gMid", 4, 7);
        this.createFilm("gMid", 6, 12);
        this.createFilm("gMid", 8, 25);
        this.createAnimation("gEnd/0001", 30);
        this.createLoopWithIntro("gEnd/0003", 6, 81);
        this.createLoopWithIntro("gEnd/0006", 10, 85);
        this.createFilm("gEnd", 2, 99);
        this.createFilm("gEnd", 4, 7);
        this.createFilm("gEnd", 5, 7);
        this.createFilm("gEnd", 7, 15);
        // Creating animations ends here

        gMid.labels = {
            start: 1, turning: 2, talking: 3, listening: 4, pointing: 5, listeningPointing: 6, explaining: 7, turningBack: 8, gone: 9
        };
        this.followFrames(gMid, gMidPart2, gMidPart3, gMidPart4);
        gEnd.labels = { start: 1, turning: 2, talking: 3, listening: 4, end: 5, pointing: 6, watching: 7, gone: 8 };
        this.followFrames(gEnd, gEndPart2, gEndPart3, gEndPart4);
        this.characters = { gMid: gMid, gEnd: gEnd };
        this.busyPoses = ["turningBack", "watching"];
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(gMid, gMidButton, 1);
        this.showOnFrames(gEnd, gEndButton, 1);
        this.onPoseEnd(gMid, "turning", 25, () => {
            this.startDialogAfter(100, "gMid", this.state.takeBinocs ? 4 : 1);
            this.state.takeBinocs = true;
        });

        this.onPoseEnd(gMid, "turningBack", 25, () => {
            this.game.lockControls(false);
            this.goto(gMid, "start");
        });

        this.onPoseEnd(gEnd, "watching", 15, () => this.game.goToRoom("video"));

        // Setting all interactives sprites starts here
        this.makeClickable(binoculars);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        setUpGadgetDoor(this, { gadgetDoor, gadgetDoorButton, cameras });
        setUpSportShopDoor(this, { sportShopDoor, doorClosing, doorButton });
        gMidButton.on("pointerup", () => this.talkToG(gMid));
        gEndButton.on("pointerup", () => this.talkTo("gEnd", 1, -1810));
        binoculars.on("pointerup", () => this.takeBinoculars(binoculars));
        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));
        this.exitButton(gadgetDoorButton, "up", () => this.game.goToRoom("gadgetroom", -560));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        eyeScannerButton.on("pointerup", () => this.showMessage("HQ", "message8"));
        staticButton.on("pointerup", () => this.showMessage("HQ", this.state.setCam ? "message12" : "message2"));
        // All interactive events end here

        const { allT, setCam, haveBinocs } = this.state;
        cameras.forEach((camera) => this.goto(camera, 1));
        this.goto(gMid, allT && !setCam ? "start" : "gone");
        this.goto(gEnd, setCam ? "start" : "gone");
        this.showObjects([staticScreen, mapNotes], setCam);
        binoculars.visible = !haveBinocs;
    }

    talkToG(gMid) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(-2760);
        this.game.lockControls(true);
        this.goto(gMid, "turning");
    }

    takeBinoculars(binoculars) {
        if(!this.state.takeBinocs) {
            this.showMessage("HQ", "message11");
            return;
        }

        this.takeItem(ITEMS.binoculars, "haveBinocs", binoculars);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "end") {
            this.game.goToRoom("conclusion");
        }
    }
}
