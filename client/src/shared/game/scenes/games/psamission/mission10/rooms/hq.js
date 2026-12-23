import { setUpGadgetDoor, setUpHqMessages, setUpHqProps, setUpSportShopDoor } from "../../hqParts.js";
import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

export class HQRoom extends Mission10Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = {
            groupAll: [
                { frame: 1, x: 5212, y: 574 }, { frame: 11, x: 4572, y: 579 }, { frame: 14, x: 4996, y: 544 },
                { frame: 20, x: 4572, y: 579 }, { frame: 21, x: 5198, y: 558 }, { frame: 22, x: 4996, y: 544 },
                { frame: 23, x: 5200, y: 562 }, { frame: 24, x: 4996, y: 544 }, { frame: 32, x: 4572, y: 579 },
                { frame: 33, x: 4615, y: 485 }, { frame: 37, x: 4996, y: 544 }, { frame: 38, x: 4615, y: 485 },
                { frame: 39, x: 5200, y: 562 }, { frame: 40, x: 4615, y: 485 }, { frame: 41, x: 4776, y: 573 },
                { frame: 43, x: 4615, y: 485 }, { frame: 46, x: 5200, y: 562 }, { frame: 47, x: 4507, y: 437 },
                { frame: 55, x: 4996, y: 544 }, { frame: 56, x: 5200, y: 562 }, { frame: 57, x: 4996, y: 544 },
                { frame: 58, x: 4507, y: 437 }, { frame: 59, x: 4996, y: 544 }, { frame: 61, x: 5200, y: 562 },
                { frame: 62, x: 4572, y: 579 }, { frame: 63, x: 4996, y: 544 }
            ]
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

        // controlDesk
        this.add.image(3766, 45, "controlDesk");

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

        this.addHitArea(383, 453, "eyeScannerButtonHit");
        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");

        // hqFront
        this.add.image(27, 125, "hqFront");

        // solarBox
        const solarBox = this.add.sprite(5180, 470, "solarBox/0001");

        // groupAll
        const groupAll = this.add.sprite(2810, -208, "groupAll/0001/0001");
        const groupAllPart2 = this.add.sprite(2810, -208, "groupAllPart2/0001");

        // groupAllPart3
        const groupAllPart3 = this.add.sprite(2810, -208, "groupAllPart3/0001");

        // groupAllPart4
        const groupAllPart4 = this.add.sprite(2810, -208, "groupAllPart4/0001");

        // groupAllPart5
        const groupAllPart5 = this.add.sprite(2810, -208, "groupAllPart5/0001");

        // groupAllPart6
        const groupAllPart6 = this.add.sprite(2810, -208, "groupAllPart6/0001");

        // groupAllPart7
        const groupAllPart7 = this.add.sprite(2810, -208, "groupAllPart7/0001");

        // groupAllPart8
        const groupAllPart8 = this.add.sprite(2810, -208, "groupAllPart8/0001");

        // deskPapers
        this.add.image(3766, 547, "deskPapers");

        // deskLamp
        const deskLamp = this.add.sprite(3758, 297, "deskLamp/0001");

        const deskLampButton = this.addHitArea(3795, 343, "deskLampButtonHit");

        // deskBook
        this.add.image(3888, 530, "deskBook");

        // groupAllPart9
        const groupAllPart9 = this.add.sprite(2810, -208, "groupAllPart9/0001");

        // groupAllPart10
        const groupAllPart10 = this.add.sprite(2810, -208, "groupAllPart10/0001");

        // groupAllPart11
        const groupAllPart11 = this.add.sprite(2810, -208, "groupAllPart11/0001");

        // groupAllPart12
        const groupAllPart12 = this.add.sprite(2810, -208, "groupAllPart12/0001");

        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const inventionsButton = this.addHitArea(44, 168, "inventionsButtonHit");
        const jetPackGuyButton = this.addZone(4518, 535, 189, 347);
        const gButton = this.addZone(4780, 460, 189, 321);
        const rookieButton = this.addZone(4986, 557, 189, 347);
        const reportButton = this.addZone(4886, 474, 189, 321);

        // Creating animations starts here
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        this.createPoses("groupAll", 110, [3, 5, 6, 7, 9, 12], 35);
        this.createPoses("groupAll", 109, [17, 18], 34);
        this.createLoopWithIntro("groupAll/0019", 91, 166);
        this.createLoopWithIntro("groupAll/0020", 34, 78);
        this.createLoopWithIntro("groupAll/0021", 10, 54);
        this.createLoopWithIntro("groupAll/0022", 124, 199);
        this.createLoopWithIntro("groupAll/0023", 6, 50);
        this.createLoopWithIntro("groupAll/0024", 7, 82);
        this.createLoopWithIntro("groupAll/0026", 57, 132);
        this.createLoopWithIntro("groupAll/0028", 9, 84);
        this.createPoses("groupAll", 104, [29, 30], 29);
        this.createPoses("groupAll", 76, [48, 50, 51, 52, 53, 54]);
        this.createLoopWithIntro("groupAll/0041", 7, 76);
        this.createLoopWithIntro("groupAll/0043", 15, 76);
        this.createPoses("groupAll", 76, [56, 57, 58], 44);
        this.createLoopWithIntro("groupAll/0040", 45, 76);
        this.createLoopWithIntro("groupAll/0039", 65, 76);
        this.createLoopWithIntro("groupAll/0032", 58, 137);
        this.createAnimation("groupAll/0035", 125);
        this.createLoopWithIntro("groupAll/0037", 12, 125);
        this.createLoopWithIntro("groupAll/0036", 58, 125);
        this.createLoopWithIntro("groupAll/0033", 102, 125);
        this.createLoopWithIntro("groupAll/0038", 120, 125);
        this.createPoses("groupAll", 79, [34, 42]);
        this.createLoopWithIntro("groupAll/0044", 62, 81);
        this.createLoopWithIntro("groupAll/0049", 44, 118);
        this.createLoopWithIntro("groupAll/0059", 51, 126);
        this.createPoses("groupAll", 119, [60, 61, 62, 63, 64, 67, 68, 71, 72, 73, 74, 75, 76, 77], 44);
        this.createFilm("groupAll", 1, 36);
        this.createFilm("groupAll", 2, 36);
        this.createFilm("groupAll", 4, 36);
        this.createFilm("groupAll", 8, 36);
        this.createFilm("groupAll", 10, 36);
        this.createFilm("groupAll", 13, 36);
        this.createFilm("groupAll", 11, 110);
        this.createFilm("groupAll", 14, 109);
        this.createFilm("groupAll", 15, 35);
        this.createFilm("groupAll", 16, 35);
        this.createFilm("groupAll", 25, 6);
        this.createFilm("groupAll", 27, 6);
        this.createFilm("groupAll", 45, 69);
        this.createFilm("groupAll", 46, 45);
        this.createFilm("groupAll", 65, 45);
        this.createFilm("groupAll", 69, 45);
        this.createFilm("groupAll", 70, 45);
        this.createFilm("groupAll", 78, 45);
        this.createFilm("groupAll", 47, 176);
        this.createFilm("groupAll", 66, 70);
        this.createLoopWithIntro("groupAll/0031", 63, 76);
        this.createLoopWithIntro("groupAll/0055", 57, 76);
        // Creating animations ends here

        groupAll.labels = {
            start1: 1, rookieTurn: 2, rookieTalking1: 3, rookieListening1: 4, rookieTalking2: 5, rookieTalking3: 6,
            rookieTalking4: 7, rookieListening2: 8, rookieTalking5: 9, rookieTurnBack: 10, jetPackGuyTurning: 11,
            jetPackGuyTurn: 12, jetPackGuyTurnBack: 13, gTurning: 14, gTurnBack1: 15, listening1: 16, gTalking1: 17,
            gTalking2: 18, gTalking3: 19, gJPGTalking1: 20, gRookieTalking1: 21, gTalking4: 22, gRookieTalking2: 23,
            gTalking5: 24, listening2: 25, gClosed: 26, listening3: 27, gGlad: 28, gMoment: 29, gActually: 30,
            gDispatch: 31, jetPackGuyWhat: 32, herbertHello: 33, herbertListening1: 34, herbertSurprise: 35,
            herbertFix: 36, gWhatHerb: 37, herbertHeadsUp: 38, rookieHerb: 39, herbertWhat: 40, allRookie: 41,
            herbertListeningRookie: 42, herbertPuffle: 43, herbertLookLively: 44, herbertOff: 45, rookieUmm: 46,
            directorEnter: 47, directorExcellent: 48, directorListening1: 49, directorGreetings: 50,
            directorCodename: 51, directorIndeed: 52, directorHope: 53, directorGUpdate: 54, gRookie: 55,
            rookieOhGood: 56, gGolden: 57, directorFocus: 58, gJetPack: 59, gAgent: 60, rookieWoohoo: 61,
            jetPackGuyGoodIdea: 62, gCertain: 63, gReady: 64, allListening1: 65, agentsLeave: 66, gRemember: 67,
            gAnything: 68, gListening1: 69, start2: 70, gInformed: 71, gJPG: 72, gWellDone: 73, gKeep: 74,
            gExcellent: 75, gMove: 77, gone: 78
        };
        this.followFrames(groupAll, groupAllPart2, groupAllPart3, groupAllPart4, groupAllPart5, groupAllPart6, groupAllPart7, groupAllPart8, groupAllPart9, groupAllPart10, groupAllPart11, groupAllPart12);
        this.characters = { groupAll: groupAll };
        this.busyPoses = ["rookieTurnBack", "jetPackGuyTurnBack", "gTurnBack1", "herbertOff", "directorEnter", "agentsLeave"];
        this.groupAll = groupAll;
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(deskLamp, deskLampButton, 1);
        this.showOnFrames(groupAll, jetPackGuyButton, 1);
        this.showOnFrames(groupAll, gButton, 1);
        this.showOnFrames(groupAll, rookieButton, 1);
        this.showOnFrames(groupAll, reportButton, 70);
        this.onPoseEnd(groupAll, "rookieTurn", 20, () => this.startDialog("groupAll", this.state.rookieInto ? 21 : 1));
        this.onPoseEnd(groupAll, "jetPackGuyTurning", 25, () => this.startDialog("groupAll", 3));
        this.onPoseEnd(groupAll, "gTurning", 24, () => this.startDialog("groupAll", 4));
        this.onPoseEnd(groupAll, "rookieTurnBack", 11, () => this.backToWork());
        this.onPoseEnd(groupAll, "jetPackGuyTurnBack", 12, () => this.backToWork());
        this.onPoseEnd(groupAll, "gTurnBack1", 22, () => this.backToWork());
        this.onPoseEnd(groupAll, "herbertOff", 69, () => this.startDialog("groupAll", 10));
        this.onPoseEnd(groupAll, "directorEnter", 103, () => this.startDialog("groupAll", 11));
        this.onPoseEnd(groupAll, "agentsLeave", 70, () => this.chatTo("groupAll", 14, -2000));

        // Setting all interactives sprites starts here
        this.makeClickable(solarBox);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        setUpGadgetDoor(this, { gadgetDoor, gadgetDoorButton, cameras });
        setUpSportShopDoor(this, { sportShopDoor, doorClosing, doorButton });
        jetPackGuyButton.on("pointerup", () => this.turnTo("jetPackGuyTurning", -1910));
        rookieButton.on("pointerup", () => this.turnTo("rookieTurn", -1910));
        gButton.on("pointerup", () => this.turnTo("gTurning", -1890));
        reportButton.on("pointerup", () => this.talkTo("groupAll", this.reportLine(), -2000));
        solarBox.on("pointerup", () => this.takeSolarPanel(solarBox));
        this.exitButton(doorButton, "up", () => this.game.goToRoom("sportshop", -580));
        this.exitButton(gadgetDoorButton, "up", () => this.showMessage("HQ", "message8"));
        monitorsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        // All interactive events end here

        const { magnetThroughWall, haveMission, haveSolar, seeKlutzy, seenKlutzy } = this.state;
        cameras.forEach((camera) => this.goto(camera, 1));
        this.goto(groupAll, haveMission ? "start2" : "start1");
        if(magnetThroughWall) {
            this.goto(groupAll, "gone");
        }

        this.goto(solarBox, haveSolar ? 2 : 1);
        mapLight.visible = seeKlutzy;
        mapLight2.visible = seenKlutzy;
    }

    backToWork() {
        this.game.lockControls(false);
        this.goto(this.groupAll, "start1");
    }

    turnTo(pose, screenX) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.game.lockControls(true);
        this.scrollTo(screenX);
        this.goto(this.groupAll, pose);
    }

    reportLine() {
        const { klutzyConvo, seenKlutzy, jetPackGuyAirborne, solarInstalled } = this.state;
        if(klutzyConvo) {
            return 19;
        }

        if(seenKlutzy) {
            return 16;
        }

        if(jetPackGuyAirborne) {
            return solarInstalled ? 20 : 17;
        }

        return solarInstalled ? 18 : 15;
    }

    takeSolarPanel(solarBox) {
        if(this.state.haveSolar) {
            this.showMessage("HQ", "message30");
            return;
        }

        this.takeItem(ITEMS.solarPanel, "haveSolar");
        this.goto(solarBox, this.state.haveSolar ? 2 : 1);
    }
}
