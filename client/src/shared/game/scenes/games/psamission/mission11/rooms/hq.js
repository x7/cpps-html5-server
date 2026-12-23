import { setUpHqMessages, setUpHqProps } from "../../hqParts.js";
import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission11Room } from "../mission11Room.js";

const G_X = -1890;
const CLOCK_TICKS = 24;

export class HQRoom extends Mission11Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = {
            g: [
                { frame: 1, x: 4130, y: 464 }, { frame: 24, x: 4616, y: 494 }, { frame: 25, x: 4957, y: 496 },
                { frame: 26, x: 4616, y: 494 }, { frame: 27, x: 4957, y: 496 }, { frame: 28, x: 4130, y: 464 },
                { frame: 29, x: 4957, y: 496 }, { frame: 30, x: 4616, y: 494 }, { frame: 31, x: 4957, y: 496 },
                { frame: 32, x: 4616, y: 494 }, { frame: 39, x: 4130, y: 464 }, { frame: 41, x: 4957, y: 496 },
                { frame: 51, x: 4130, y: 464 }, { frame: 55, x: 4957, y: 496 }, { frame: 64, x: 4130, y: 464 },
                { frame: 65, x: 4957, y: 496 }, { frame: 75, x: 5281, y: 416 }, { frame: 79, x: 4842, y: 526 },
                { frame: 80, x: 4616, y: 494 }, { frame: 82, x: 4842, y: 526 }, { frame: 83, x: 5261, y: 404 },
                { frame: 86, x: 5334, y: 525 }, { frame: 88, x: 3259, y: 450 }, { frame: 94, x: 6865, y: 286 },
                { frame: 97, x: 6691, y: 472 }, { frame: 98, x: 6865, y: 286 }
            ]
        };

        // hqBackground
        this.add.image(0, -74, "hqBackground");
        this.add.image(4000, -74, "hqBackgroundPart2");

        // screens
        const screens = this.add.sprite(3799, 56, "screens/0001");

        // hqFurniture
        this.add.image(1680, 44, "hqFurniture");

        // cupboard
        this.add.image(5680, 44, "cupboard");

        const monitorsButton = this.addHitArea(3800, 64, "monitorsButtonHit");
        const noticeBoardButton = this.addHitArea(5457, 149, "noticeBoardButtonHit");
        const cabinetButton = this.addHitArea(6754, 105, "cabinetButtonHit");

        // sportShopDoor
        const sportShopDoor = this.add.sprite(3002, 183, "sportShopDoor/0001");

        // doorClosing
        const doorClosing = this.add.sprite(3002, 183, "doorClosing/0001");

        const doorButton = this.addHitArea(2987, 181, "doorButtonHit");

        // waterCooler
        this.add.image(2466, -13, "waterCooler");

        // bubble
        const bubble = this.add.sprite(2517, 308, "bubble/0001");

        const bubbleButton = this.addHitArea(2469, 277, "bubbleButtonHit");

        // bin
        const bin = this.add.sprite(4012, 650, "bin/0001");

        const binButton = this.addHitArea(4032, 652, "binButtonHit");

        // islandMap
        this.add.image(5977, 58, "islandMap");

        // mapLight1
        const mapLight1 = this.addLoop(6135, 210, "mapLight1", 14);

        // mapLight2
        const mapLight2 = this.addLoop(6212, 293, "mapLight2", 14);

        // gadgetRoomInside
        this.add.image(633, 281, "gadgetRoomInside");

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
        const eyeScanner = this.add.sprite(380, 294, "eyeScanner/0001");

        const eyeScannerButton = this.addHitArea(383, 453, "eyeScannerButtonHit");
        const gadgetDoorButton = this.addHitArea(539, 142, "gadgetDoorButtonHit");

        // hqFront
        this.add.image(27, 125, "hqFront");

        // monitorStatic
        const monitorStatic = this.addLoop(3843, 281, "monitorStatic", 12);

        // epfDoor
        const epfDoor = this.add.image(6655, 49, "epfDoor");

        // doorPanel
        const doorPanel = this.add.sprite(6538, -107, "doorPanel/0001");

        const doorPanelButton = this.addHitArea(6555, 251, "doorPanelButtonHit");

        // doorNote
        const doorNote = this.add.sprite(6806, 120, "doorNote/0001");

        const doorNoteButton = this.addHitArea(6678, 62, "doorNoteButtonHit");

        // doorHandle
        const doorHandle = this.add.sprite(6216, 372, "doorHandle/0001");

        const doorHandleButton = this.addHitArea(6382, 389, "doorHandleButtonHit");

        // deskLamp
        const deskLamp = this.add.sprite(3757, 297, "deskLamp/0001");

        const deskLampButton = this.addHitArea(3794, 343, "deskLampButtonHit");

        // g
        const g = this.add.sprite(462, -143, "g/0001/0001");
        const gPart2 = this.add.sprite(462, -143, "gPart2/0001");

        // gPart3
        const gPart3 = this.add.sprite(462, -143, "gPart3/0001");

        // gPart4
        const gPart4 = this.add.sprite(462, -143, "gPart4/0001");

        // gPart5
        const gPart5 = this.add.sprite(462, -143, "gPart5/0001");

        // gPart6
        const gPart6 = this.add.sprite(462, -143, "gPart6/0001");

        // gPart7
        const gPart7 = this.add.sprite(462, -143, "gPart7/0001");

        // gPart8
        const gPart8 = this.add.sprite(462, -143, "gPart8/0001/0001");

        // popcornMachine
        const popcornMachine = this.add.image(5363, 279, "popcornMachine");

        // clockTxt
        const clockTxt = this.addText(5289, 598, "8925", { font: "DSDigital", size: 40, color: "#cc0000", align: "right", width: 190 });
        clockTxt.setAngle(7);

        // gPart9
        const gPart9 = this.add.sprite(462, -143, "gPart9/0001");

        // gPart10
        const gPart10 = this.add.sprite(462, -143, "gPart10/0001");

        // gPart11
        const gPart11 = this.add.sprite(462, -143, "gPart11/0001");

        // gPart12
        const gPart12 = this.add.sprite(462, -143, "gPart12/0001");

        // gPart13
        const gPart13 = this.add.sprite(462, -143, "gPart13/0001");

        const coffeeButton = this.addHitArea(2027, 399, "coffeeButtonHit");
        const cameraButton = this.addHitArea(1092, 62, "cameraButtonHit");
        const cameraButton2 = this.addHitArea(835, 24, "cameraButton2Hit");
        const cameraButton3 = this.addHitArea(502, 93, "cameraButton3Hit");
        const inventionsButton = this.addHitArea(44, 168, "inventionsButtonHit");
        const mapButton = this.addHitArea(5998, 80, "mapButtonHit");
        const rookieButton = this.addZone(4895, 452, 211, 427);
        const disarmButton = this.addZone(5251, 460, 211, 427);
        const lookoutButton = this.addZone(3125, 343, 211, 427);

        // Creating animations starts here
        this.createAnimation("screens/0001", 134);
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("gadgetDoor", 2, 6);
        this.createSequence("gadgetDoor", 7, 10, { rewind: true });
        this.createSequence("sportShopDoor", 2, 60);
        this.createSequence("doorClosing", 2, 9);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        this.createAnimation("eyeScanner/0002", 179, 0);
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("doorHandle", 2, 38);
        this.createSequence("doorNote", 2, 29, { rewind: true });
        this.createSequence("doorPanel", 2, 41);
        this.createAnimation("g/0001", 59);
        this.createLoopWithIntro("g/0004", 4, 79);
        this.createLoopWithIntro("g/0005", 119, 194);
        this.createLoopWithIntro("g/0006", 23, 98);
        this.createLoopWithIntro("g/0008", 10, 85);
        this.createAnimation("g/0017", 34);
        this.createLoopWithIntro("g/0020", 6, 81);
        this.createAnimation("g/0034", 150);
        this.createPoses("g", 150, [30, 31], 16);
        this.createLoopWithIntro("g/0026", 46, 150);
        this.createLoopWithIntro("g/0027", 48, 150);
        this.createPoses("g", 150, [25, 28, 29, 33, 35, 36], 71);
        this.createLoopWithIntro("g/0023", 87, 150);
        this.createLoopWithIntro("g/0024", 97, 150);
        this.createPoses("g", 76, [38, 39, 40, 44, 46, 51, 55, 64, 66, 68]);
        this.createLoopWithIntro("g/0032", 16, 76);
        this.createPoses("g", 75, [75, 83]);
        this.createAnimation("g/0079", 108);
        this.createAnimation("g/0085", 120);
        this.createFilm("g", 2, 99);
        this.createFilm("g", 18, 99);
        this.createFilm("g", 3, 7);
        this.createFilm("g", 19, 7);
        this.createFilm("g", 7, 24);
        this.createFilm("g", 76, 24);
        this.createFilm("g", 9, 11);
        this.createFilm("g", 10, 43);
        this.createFilm("g", 21, 87);
        this.createFilm("g", 22, 166);
        this.createFilm("g", 37, 150);
        this.createFilm("g", 49, 100);
        this.createFilm("g", 53, 100);
        this.createFilm("g", 65, 100);
        this.createFilm("g", 67, 100);
        this.createFilm("g", 74, 61);
        this.createFilm("g", 78, 36);
        this.createFilm("g", 80, 60);
        this.createFilm("g", 97, 60);
        this.createFilm("g", 82, 37);
        this.createFilm("g", 84, 106);
        this.createFilm("g", 88, 18);
        this.createFilm("g", 90, 25);
        this.createFilm("g", 94, 128);
        this.createFilm("g", 101, 58);
        this.createLoopWithIntro("g/0081", 53, 75);
        this.createPoses("g", 75, [86, 95, 96, 98, 99, 100], 65);
        // Creating animations ends here

        g.labels = {
            start1: 1, gTurn1: 2, gListening1: 3, gTalking1: 4, gGlasses: 5, gSeeds: 6, gSeedsListening: 7, gPoint1: 8,
            gListening2: 9, gTurnBack1: 10, start2: 17, gTurn2: 18, gListening3: 19, gTalking2: 20, screenChange: 21,
            herbertAppear: 22, gTalking3: 23, herbertTalking1: 24, rookieTalking1: 25, herbertLaugh: 26, rookieTalking2: 27,
            gWhisper: 28, gWork: 29, herbertTalking2: 30, rookieTalking3: 31, herbertTalking3: 32, agentTalking1: 33,
            herbertTalking4: 34, klutzy: 35, herbertTalking5: 36, shutDown: 37, agentTalking2: 38, gTalking4: 39, gTalking5: 40,
            agentTalking3: 44, rookieTalking4: 46, turnBack2: 49, start3: 51, gTurn3: 53, rookieTalking5: 55, gTalking40: 64,
            gTurning40: 65, agentTalking40: 66, turnBack40: 67, start40: 68, transportIn: 74, start4: 75, turn4: 76,
            gRemoveCover: 78, rookieClocksBroken: 79, herbertOnScreen: 80, herbertTalkEnd: 81, herbertOut: 82,
            gTalkDisarm: 83, disarm: 84, start5: 85, gFindWayOut: 86, rookieTurnDoor: 88, rookieTurnBack: 90, dotEnter: 94,
            dotListening: 95, dotFriend: 96, dotGEnter: 97, dotTime: 98, allListening: 99, dotPhone: 100, teleporter: 101
        };
        this.followFrames(g, gPart2, gPart3, gPart4, gPart5, gPart6, gPart7, gPart8, gPart9, gPart10, gPart11, gPart12, gPart13);
        this.characters = { g: g };
        this.busyPoses = ["screenChange", "shutDown", "gRemoveCover", "herbertOnScreen", "herbertOut", "disarm", "dotEnter", "dotGEnter", "teleporter"];
        this.g = g;
        this.clockTxt = clockTxt;
        this.time = 8925;
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(deskLamp, deskLampButton, 1);
        this.showOnFrames(doorHandle, doorHandleButton, 1);
        this.showOnFrames(doorNote, doorNoteButton, 1);
        this.showOnFrames(doorPanel, doorPanelButton, 41);
        this.showOnFrames(g, monitorStatic, 17, 101);
        this.showOnFrames(g, rookieButton, 51);
        this.showOnFrames(g, disarmButton, 85);
        this.showOnFrames(g, lookoutButton, 85);
        for(const part of [epfDoor, doorPanel, doorNote, doorHandle]) {
            this.showOnFrames(g, part, 85, 93);
        }

        this.showOnFrames(g, popcornMachine, 75, 93);
        this.showOnFrames(g, clockTxt, 75, 93);
        this.soundOnFrames(sportShopDoor, "doorOpen", 2);
        this.onFrame(doorClosing, 5, () => {
            this.playSound("doorOpen");
            this.playSound("doorClose");
        });

        this.soundOnFrames(gadgetDoor, "slideOpen", 2);
        this.soundOnFrames(gadgetDoor, "slideClose", 7);
        this.soundOnFrames(doorHandle, "handleTurn", 7, 32);
        this.soundOnFrames(doorPanel, "panelSlide", 16);
        this.soundOnFrames(doorPanel, "panelOpen", 28);
        this.onLoopFrame(eyeScanner, 2, 2, () => this.playSound("scan"));
        this.onLoopFrame(eyeScanner, 2, 115, () => this.playSound("scanDone"));
        this.onLoopFrame(eyeScanner, 2, 179, () => this.goto(eyeScanner, 1));
        this.soundOnPose(g, "transportIn", "beamDown", 15);
        this.soundOnPose(g, "transportIn", "beamEnd", 39);
        this.soundOnPose(g, "gRemoveCover", "coverOff", 20);
        this.soundOnPose(g, "dotEnter", "dotLand", 73, 81);
        this.soundOnPose(g, "dotEnter", "handleTurn", 73, 81);
        this.soundOnPose(g, "dotEnter", "dotJump", 81);
        this.soundOnPose(g, "teleporter", "beamDown", 18);
        this.soundOnPose(g, "teleporter", "beamEnd", 42);
        this.onFrame(doorHandle, 15, () => this.play(doorPanel, 2));
        this.onFrame(doorNote, 16, () => this.game.shell.missionLayer.openNote());
        this.addPoseEvents(g);

        // All interactive events start here
        setUpHqMessages(this, {
            coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2,
            cameraButton3
        });
        setUpHqProps(this, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton });
        for(const pose of [1, 17, 51, 68]) {
            const gButton = this.addZone(4069, 377, 211, 427);
            this.showOnFrames(g, gButton, pose);
            gButton.on("pointerup", () => this.greetG());
        }

        rookieButton.on("pointerup", () => this.talkTo("g", 21, G_X));
        disarmButton.on("pointerup", () => this.talkTo("g", 26, -2300));
        lookoutButton.on("pointerup", () => this.talkTo("g", 27, -1190));
        doorHandleButton.on("pointerup", () => this.play(doorHandle, 2));
        doorNoteButton.on("pointerup", () => this.play(doorNote, 2));
        doorPanelButton.on("pointerup", () => this.game.goToRoom("colorlock"));
        doorButton.on("pointerover", () => {
            if(this.state.endScene) {
                return;
            }

            this.goto(doorClosing, 1);
            this.play(sportShopDoor, 2);
        });

        doorButton.on("pointerout", () => {
            if(this.state.endScene) {
                return;
            }

            sportShopDoor.stop();
            this.play(doorClosing, 2, () => {
                this.goto(sportShopDoor, 1);
                this.goto(doorClosing, 1);
            });
        });

        this.exitButton(doorButton, "up", () => this.leaveToSportShop());
        gadgetDoorButton.on("pointerover", () => {
            if(this.state.needToEscape) {
                return;
            }

            cameras.forEach((camera) => this.goto(camera, 2));
            this.play(gadgetDoor, 2);
        });

        gadgetDoorButton.on("pointerout", () => {
            if(this.state.needToEscape) {
                return;
            }

            cameras.forEach((camera) => this.goto(camera, 1));
            this.play(gadgetDoor, 7);
        });

        this.exitButton(gadgetDoorButton, "up", () => this.enterGadgetRoom());
        eyeScannerButton.on("pointerup", () => this.scanEye(eyeScanner));
        monitorsButton.on("pointerup", () => this.lookAtMonitors());
        // All interactive events end here

        const { computerHacked, stopHerb, endScene } = this.state;
        cameras.forEach((camera) => this.goto(camera, 1));
        this.showObjects(cameras, !endScene);
        this.goto(screens, computerHacked ? 2 : 1);
        mapLight1.visible = computerHacked || stopHerb;
        mapLight2.visible = !mapLight1.visible;
    }

    addPoseEvents(g) {
        this.onPoseEnd(g, "gTurn1", 25, () => this.startDialog("g", this.pickLine()));
        this.onPoseEnd(g, "gTurnBack1", 25, () => this.goto(g, "start1"));
        this.onPoseEnd(g, "gTurn2", 25, () => this.startDialog("g", 16));
        this.onPoseEnd(g, "screenChange", 87, () => this.goto(g, "herbertAppear"));
        this.onPoseEnd(g, "herbertAppear", 59, () => this.startDialog("g", 17));
        this.onPoseEnd(g, "shutDown", 29, () => this.startDialog("g", 19));
        this.onPoseEnd(g, "turnBack2", 25, () => this.goto(g, this.state.stopHerb ? "start3" : "start1"));
        this.onPoseEnd(g, "gTurn3", 25, () => this.startDialog("g", 20));
        this.onPoseEnd(g, "gTurning40", 25, () => this.startDialog("g", 30));
        this.onPoseEnd(g, "turnBack40", 25, () => this.goto(g, "start40"));
        this.onPoseEnd(g, "transportIn", 60, () => this.goto(g, "turn4"));
        this.onPoseEnd(g, "turn4", 23, () => this.startDialog("g", 22));
        this.onPoseEnd(g, "gRemoveCover", 35, () => this.startDialog("g", 23));
        this.onPoseEnd(g, "herbertOnScreen", 2, () => this.scrollTo(-1900));
        this.onPoseEnd(g, "herbertOnScreen", 58, () => this.startDialog("g", 24));
        this.onPoseEnd(g, "herbertOut", 36, () => this.chatTo("g", 25, -2080));
        this.onPoseEnd(g, "disarm", 105, () => {
            this.game.lockControls(false);
            this.goto(g, "start5");
        });

        this.onPoseEnd(g, "rookieTurnDoor", 17, () => this.startDialog("g", 27));
        this.onPoseEnd(g, "rookieTurnBack", 24, () => this.goto(g, "start5"));
        this.onPoseEnd(g, "dotEnter", 127, () => this.startDialog("g", 28));
        this.onPoseEnd(g, "dotGEnter", 59, () => this.startDialog("g", 29));
        this.onPoseEnd(g, "teleporter", 57, () => this.game.goToRoom("skivillage", -1280));
    }

    enter() {
        super.enter();
        const { g, game, state } = this;
        if(state.colorLockOpen) {
            this.scrollTo(-2890);
            this.playScene("dotEnter");

            return;
        }

        if(state.needToEscape) {
            this.goto(g, "start5");
            return;
        }

        if(state.endScene) {
            state.needToEscape = true;
            game.shell.inventory.removeItem(ITEMS.directions);
            game.shell.missionLayer.showDirections(false);
            game.shell.showMapButton(false);
            this.scrollTo(-2180);
            this.playScene("transportIn");

            return;
        }

        if(state.stopHerb) {
            this.goto(g, "start40");
            return;
        }

        this.goto(g, state.computerHacked ? "start2" : "start1");
    }

    playScene(pose) {
        this.goto(this.g, pose);
        this.game.lockControls(true);
    }

    pickLine() {
        const { haveMission, gIntro } = this.state;
        if(haveMission) {
            return 14;
        }

        return gIntro ? 4 : 1;
    }

    greetG() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        const turns = { 1: "gTurn1", 17: "gTurn2", 51: "gTurn3", 68: "gTurning40" };
        this.scrollTo(G_X);
        this.playScene(turns[currentFrame(this.g)]);
    }

    leaveToSportShop() {
        if(this.state.endScene) {
            this.showMessage("HQ", "message12");
            return;
        }

        this.game.goToRoom("sportshop", -580);
    }

    enterGadgetRoom() {
        if(this.state.needToEscape) {
            this.showMessage("HQ", "message8");
            return;
        }

        this.game.goToRoom("gadgetroom", -560);
    }

    scanEye(eyeScanner) {
        if(!this.state.needToEscape) {
            this.showMessage("HQ", "message11");
            return;
        }

        this.goto(eyeScanner, 2);
    }

    lookAtMonitors() {
        const { computerHacked, endScene } = this.state;
        this.showMessage("HQ", computerHacked || endScene ? "message10" : "message2");
    }

    tick() {
        if(!this.clockTxt.visible) {
            return;
        }

        this.clockTicks = (this.clockTicks ?? 0) + 1;
        if(this.clockTicks % CLOCK_TICKS === 0) {
            this.time--;
            this.clockTxt.setText(this.time);
        }
    }
}
