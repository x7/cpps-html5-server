import { setUpGadgetDoor, setUpHqMessages, setUpHqProps, setUpSportShopDoor } from "../../hqParts.js";
import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

export class HQRoom extends Mission7Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = { g: [{ frame: 1, x: 4880, y: 412 }] };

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

        this.addHitArea(7717, 361, "monitorButtonHit");

        // mainMonitor
        this.add.image(4382, 65, "mainMonitor");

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

        // mapLight
        this.addLoop(6277, 284, "mapLight", 14);

        // mapLightGlow
        this.addLoop(6265, 272, "mapLightGlow", 14);

        // lamps
        this.add.image(1680, 49, "lamps");

        // cupboard
        this.add.image(5680, 49, "cupboard");

        const noticeBoardButton = this.addHitArea(5457, 149, "noticeBoardButtonHit");
        const mapButton = this.addHitArea(5998, 93, "mapButtonHit");
        const cabinetButton = this.addHitArea(6754, 105, "cabinetButtonHit");
        const monitorsButton = this.addHitArea(3800, 62, "monitorsButtonHit");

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

        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");
        const eyeScannerButton = this.addHitArea(383, 453, "eyeScannerButtonHit");

        // inventionCabinet
        const inventionCabinet = this.add.sprite(-97, 125, "inventionCabinet/0001");

        const lockButton = this.addHitArea(40, 317, "lockButtonHit");
        const magnetButton = this.addHitArea(46, 330, "magnetButtonHit");
        const emptyShelfButton = this.addHitArea(46, 330, "emptyShelfButtonHit");

        // g
        const g = this.add.sprite(4693, 327, "g/0001/0001");

        // footageMonitor
        const footageMonitor = this.add.sprite(4545, 309, "footageMonitor/0001");

        const footageButton = this.addHitArea(4546, 310, "footageButtonHit");
        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const inventionsButton = this.addHitArea(36, 485, "inventionsButtonHit");
        const gButton = this.addZone(4759, 340, 241, 350);

        // hqText
        this.addText(5494, 206, "KEEP UP THE GOOD WORK AGENTS!", { font: "CCFaceFront", size: 28, align: "center", width: 302, wrap: true, lineSpacing: 4 });

        // Creating animations starts here
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createAnimation("footageMonitor/0002", 47);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        this.createPoses("g", 75, [1, 7, 8, 9]);
        this.createAnimation("g/0002", 17, 0);
        this.createAnimation("g/0010", 17, 0);
        // Creating animations ends here

        g.labels = {
            start: 1, turning: 2, turningBack: 3, briefingAgent: 4, default1: 5, waitingAtMonitor: 6,
            talking: 7, pointing: 8, thinking: 9, turningAway: 10, gone: 11
        };
        this.characters = { g: g };
        this.footageMonitor = footageMonitor;
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(g, gButton, 1, 10);
        this.showOnFrames(inventionCabinet, lockButton, 1);
        this.showOnFrames(inventionCabinet, magnetButton, 2);
        this.showOnFrames(inventionCabinet, emptyShelfButton, 3);
        this.showOnFrames(footageMonitor, footageButton, 2);

        this.onLoopFrame(g, 2, 17, () => {
            this.game.lockControls(false);
            this.gotoCharacter("g", "turningBack");
        });
        this.onLoopFrame(g, 10, 17, () => {
            this.game.lockControls(false);
            this.goto(g, "start");
        });

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        setUpGadgetDoor(this, { gadgetDoor, gadgetDoorButton, cameras });
        setUpSportShopDoor(this, { sportShopDoor, doorClosing, doorButton });
        gButton.on("pointerup", () => this.talkToG(g));
        lockButton.on("pointerup", () => this.game.goToRoom("lock"));
        magnetButton.on("pointerup", () => {
            this.takeItem(ITEMS.magnet, "haveMagnet");
            if(this.state.haveMagnet) {
                this.goto(inventionCabinet, 3);
            }
        });

        emptyShelfButton.on("pointerup", () => {
            if(!this.holding(ITEMS.magnet)) {
                this.showMessage("HQ", "message10");
                return;
            }

            if(this.putDown(ITEMS.magnet)) {
                this.state.haveMagnet = false;
                this.goto(inventionCabinet, 2);
            }
        });

        footageButton.on("pointerdown", () => this.game.goToRoom("footage"));
        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));
        this.exitButton(gadgetDoorButton, "up", () => this.game.goToRoom("gadgetroom", -560));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        eyeScannerButton.on("pointerup", () => this.showMessage("HQ", "message8"));
        // All interactive events end here

        cameras.forEach((camera) => this.goto(camera, 1));
        this.goto(inventionCabinet, this.cabinetPose());
        this.goto(footageMonitor, this.state.videoWaiting ? 2 : 1);
        this.placeG(g);
    }

    cabinetPose() {
        const { lockOpen, haveMagnet } = this.state;
        if(!lockOpen) {
            return 1;
        }

        return haveMagnet ? 3 : 2;
    }

    placeG(g) {
        const { haveIceSpring, videoViewed, videoConvo } = this.state;
        if(haveIceSpring) {
            this.goto(g, "gone");
            return;
        }

        if(videoViewed && !videoConvo) {
            this.state.videoConvo = true;
            this.goto(g, "default1");
            this.startDialogAfter(800, "g", 6);

            return;
        }

        this.goto(g, "start");
    }

    talkToG(g) {
        this.scrollTo(-1910);
        if(currentFrame(g) !== 1) {
            this.gotoCharacter("g", "turningBack");
            return;
        }

        this.game.lockControls(true);
        this.goto(g, "turning");
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "turningBack") {
            this.startDialog("g", this.pickLine());
        }

        if(frame === "briefingAgent") {
            this.startDialog("g", 7);
        }

        if(frame === "waitingAtMonitor") {
            this.state.videoWaiting = true;
            this.goto(this.footageMonitor, 2);
        }

        if(frame === "turningAway") {
            this.game.lockControls(true);
        }
    }

    pickLine() {
        const { needMagnet, videoViewed, videoWaiting, gComeback } = this.state;
        if(videoViewed) {
            return needMagnet ? 9 : 8;
        }

        if(videoWaiting) {
            return 5;
        }

        return gComeback ? 2 : 1;
    }
}
