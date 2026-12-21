import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class HQRoom extends MissionRoom {
    create() {
        this.width = 3581;
        this.loops = true;
        this.anchors = {
            g: [
                { frame: 18, x: 4863, y: 483 },
                { frame: 26, x: 4874, y: 469 },
                { frame: 64, x: 4874, y: 467 }
            ]
        };

        // hqdooropen
        const hqdooropen = this.add.sprite(2985, 131, "hqdooropen/0001");

        const doorButton = this.addHitArea(2986, 200, "doorButtonHit");

        // hqBackground
        this.add.image(-3, -55, "hqBackground");
        this.add.image(3997, -55, "hqBackgroundPart2");

        // bubble
        const bubble = this.add.sprite(2516, 327, "bubble/0001");

        const bubbleButton = this.addHitArea(2468, 296, "bubbleButtonHit");

        // hqEquipment
        this.add.image(24, -4, "hqEquipment");
        this.add.image(4024, -4, "hqEquipmentPart2");

        // monitors
        const monitors = this.add.sprite(3799, 73, "monitors/0001");

        // controlDesk
        this.add.image(3765, 60, "controlDesk");

        // deskLamp
        const deskLamp = this.add.sprite(3758, 316, "deskLamp/0001");

        const deskLampButton = this.addHitArea(3795, 362, "deskLampButtonHit");

        // papers
        this.add.image(3888, 517, "papers");

        // bin
        const bin = this.add.sprite(4011, 669, "bin/0001");

        const binButton = this.addHitArea(4031, 671, "binButtonHit");

        // mapScreen
        this.add.image(5438, 63, "mapScreen");

        // alarm
        const alarm = this.addLoop(6246, 305, "alarm", 14);

        // alarmGlow
        const alarmGlow = this.addLoop(6234, 292, "alarmGlow", 14);

        // lamps
        this.add.image(1678, 68, "lamps");

        // bookcase
        this.add.image(5678, 68, "bookcase");

        // camera2
        const camera2 = this.add.sprite(819, 45, "camera2/0001");

        const securityDoorButton = this.addHitArea(533, 168, "securityDoorButtonHit");

        // camera1
        const camera1 = this.add.sprite(472, 110, "camera1/0001");

        // camera3
        const camera3 = this.add.sprite(1097, 92, "camera3/0001");

        // eyeScanner
        const eyeScanner = this.add.sprite(378, 313, "eyeScanner/0001");

        const eyeScannerButton = this.addHitArea(381, 474, "eyeScannerButtonHit");
        const inventionsButton = this.addHitArea(43, 198, "inventionsButtonHit");
        const tableButton = this.addHitArea(2021, 437, "tableButtonHit");

        // hqText
        this.addText(5507, 228, "KEEP UP THE GOOD WORK AGENTS!", { font: "CCFaceFront", size: 32, align: "center", width: 302, wrap: true, lineSpacing: 4 });

        // drawer
        const drawer = this.add.sprite(4959, 630, "drawer/0001");
        const drawerButton = this.addHitArea(4977, 639, "drawerButtonHit");

        // g
        const g = this.add.sprite(4531, 198, "g/0001");
        const gButton = this.addHitArea(4723, 398, "gButtonHit");
        const videoButton = this.addHitArea(4521, 173, "videoButtonHit");
        const gEvidenceButton = this.addHitArea(4765, 422, "gEvidenceButtonHit");

        // flashMc
        const flashMc = this.add.sprite(6028, 461, "flashMc/0001");

        // Creating animations starts here
        this.createAnimation("monitors/0001", 140);
        this.createAnimation("camera2/0001", 470);
        this.createAnimation("camera1/0001", 470);
        this.createAnimation("camera3/0001", 470);
        this.createAnimation("g/0018", 75);
        this.createLoopWithIntro("g/0025", 5, 55);
        this.createLoopWithIntro("g/0026", 5, 155);
        this.createLoopWithIntro("g/0063", 5, 55);
        this.createLoopWithIntro("g/0064", 5, 155);
        this.createSequence("hqdooropen", 2, 28, { rewind: true });
        this.createSequence("bubble", 2, 42, { rewind: true });
        this.createSequence("deskLamp", 2, 51, { rewind: true });
        this.createSequence("g", 2, 16);
        this.createSequence("g", 22, 25);
        this.createSequence("g", 27, 63);
        this.createSequence("g", 66, 79);
        this.createSequence("g", 67, 79);
        this.createAnimation("camera1/0002", 50, 0);
        this.createAnimation("camera2/0002", 50, 0);
        this.createAnimation("camera3/0002", 4, 0);
        this.createAnimation("eyeScanner/0002", 179, 0);
        // Creating animations ends here

        g.labels = {
            default: 17,
            talking: 18,
            checkedDoor: 19,
            powerOn: 20,
            checkEvidence: 21,
            pointToScreen: 22,
            thinking: 26,
            openDrawer: 27,
            showingDrawer: 64,
            default2: 65,
            turnBackFront: 66,
            turnBack: 67,
            giveEvidence: 80,
            conclusion: 81
        };
        this.characters = { g: g };
        this.g = g;
        this.monitors = monitors;
        const cameras = [camera1, camera2, camera3];
        this.showOnFrames(bubble, bubbleButton, 1);
        this.showOnFrames(drawer, drawerButton, 2);
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(g, videoButton, 25);
        this.showOnFrames(g, gEvidenceButton, 80);
        this.soundOnFrames(bubble, "bubble", 2);
        this.soundOnFrames(deskLamp, "lampSqueak", 13);
        this.soundOnFrames(g, "chair", 6, 32, 61, 71);
        this.onFrame(g, 59, () => {
            this.playSound("drawerOpen");
            this.state.drawerOpen = true;
            this.goto(drawer, 2);
        });

        this.onLoopFrame(eyeScanner, 2, 2, () => this.playSound("scan"));
        this.onLoopFrame(eyeScanner, 2, 115, () => this.playSound("scanDone"));

        // Setting all interactives sprites starts here
        this.makeClickable(flashMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        doorButton.on("pointerover", () => {
            if(currentFrame(hqdooropen) === 1) {
                this.play(hqdooropen, 2);
            }
        });

        this.exitButton(doorButton, "up", () => this.showMessage("HQ", "message11"));

        securityDoorButton.on("pointerover", () => cameras.forEach((camera) => this.goto(camera, 2)));
        securityDoorButton.on("pointerout", () => cameras.forEach((camera) => this.goto(camera, 1)));
        this.exitButton(securityDoorButton, "up", () => this.showMessage("HQ", "message8"));

        bubbleButton.on("pointerup", () => this.play(bubble, 2));
        deskLampButton.on("pointerup", () => this.play(deskLamp, 2));
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        inventionsButton.on("pointerup", () => this.showMessage("HQ", "message2"));
        tableButton.on("pointerup", () => this.showMessage("HQ", "message3"));

        eyeScannerButton.on("pointerup", () => {
            this.goto(eyeScanner, 2);
            eyeScanner.once("animationcomplete", () => this.goto(eyeScanner, 1));
        });

        flashMc.on("pointerup", () => {
            this.showMessage("HQ", "message1");
            this.takeItem(ITEMS.flashLight, "haveFlashLight", flashMc);
        });

        drawerButton.on("pointerup", () => this.openDrawer());
        gButton.on("pointerup", () => this.callG());
        gEvidenceButton.on("pointerup", () => this.showEvidence());
        videoButton.on("pointerup", () => this.game.goToRoom("videoscreen"));
        // All interactive events end here

        const { powerOn, boxBlown, drawerOpen, haveFlashLight } = this.state;
        alarm.visible = !powerOn || !boxBlown;
        alarmGlow.visible = alarm.visible;
        flashMc.visible = !haveFlashLight;
        this.goto(drawer, drawerOpen ? 2 : 1);
        for(const camera of cameras) {
            this.goto(camera, 1);
        }

        this.showMonitors();
    }

    enter() {
        super.enter();
        if(this.state.viewedVideo && !this.state.viewedVideo2) {
            this.startDialog("g", 4);
            this.scrollTo(-1910);
        }
    }

    tick() {
        this.showMonitors();
    }

    showMonitors() {
        const scrolling = this.game.leftscroll || this.game.rightscroll;
        let frame = scrolling ? 2 : 1;
        if(!this.state.powerOn) {
            frame = 3;
        }

        if(frame !== this.monitorFrame) {
            this.monitorFrame = frame;
            this.goto(this.monitors, frame);
        }
    }

    openDrawer() {
        if(!this.emptyHanded) {
            this.showMessage("HQ", "message10");
            return;
        }

        if(!this.game.invOn) {
            this.showMessage("HQ", "message9");
            return;
        }

        this.game.goToRoom("drawer");
    }

    callG() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(-1910);
        this.game.shell.spyPhone.close();
        this.game.lockControls(true);
        this.play(this.g, 2, () => {
            this.game.lockControls(false);
            this.startDialog("g", this.pickLine());
        });
    }

    pickLine() {
        const { state } = this;
        if(state.gaveMission) {
            return this.pickPowerLine();
        }

        if(state.needEvidence) {
            return state.haveEvidence ? 17 : 16;
        }

        if(state.boxBlown) {
            return 13;
        }

        if(state.viewedVideo) {
            return this.pickRoofLine();
        }

        if(state.readyForVideo) {
            return 3;
        }

        return state.gotMessage || state.foundCoins ? 2 : 1;
    }

    pickPowerLine() {
        const { state } = this;
        if(state.powerOn) {
            return 27;
        }

        if(state.visitedFuse) {
            return 24;
        }

        return state.visitedNC || state.visitedBoilerRoom ? 23 : 22;
    }

    pickRoofLine() {
        const { state } = this;
        if(state.drawerOpen) {
            return 9;
        }

        if(!state.knowRoof) {
            return 6;
        }

        return state.checkedDoor ? 11 : 10;
    }

    showEvidence() {
        this.scrollTo(-1910);
        if(this.holding(ITEMS.fur)) {
            this.game.heldItem = ITEMS.nothing;
            this.startDialog("g", 19);
            return;
        }

        if(this.emptyHanded) {
            this.startDialog("g", this.state.haveEvidence ? 17 : 16);
            return;
        }

        this.showMessage("HQ", this.game.heldItem >= ITEMS.roofKey ? "message6" : "message7");
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        const { state, g } = this;
        const actions = {
            checkedDoor: () => this.startDialog("g", state.checkedDoor ? 12 : 5),
            powerOn: () => this.startDialog("g", state.powerOn ? 26 : 29),
            checkEvidence: () => this.startDialog("g", state.haveEvidence ? 18 : 15),
            pointToScreen: () => this.play(g, frame),
            openDrawer: () => this.takeOutDrawer(),
            turnBackFront: () => this.play(g, frame, () => this.goto(g, 1)),
            turnBack: () => this.play(g, frame, () => this.goto(g, 1))
        };
        if(frame === "thinking") {
            state.viewedVideo2 = true;
        }

        actions[frame]?.();
    }

    takeOutDrawer() {
        this.game.lockControls(true);
        this.play(this.g, "openDrawer", () => {
            this.game.lockControls(false);
            this.startDialog("g", 8);
        });
    }
}

export class DrawerRoom extends MissionRoom {
    create() {
        this.still = true;

        // drawerBackground
        this.add.image(2, -20, "drawerBackground");

        const drawerButton = this.addHitArea(217, 93, "drawerButtonHit");

        // key19
        const key19 = this.add.sprite(853, 160, "key19/0001");

        // key17
        const key17 = this.add.sprite(564, 115, "key17/0001");

        // key14
        const key14 = this.add.sprite(228, 107, "key14/0001");

        // key15
        const key15 = this.add.sprite(338, 242, "key15/0001");

        // key16
        const key16 = this.add.sprite(387, 382, "key16/0001");

        // key18
        const key18 = this.add.sprite(845, 252, "key18/0001");

        const leftExit = this.addHitArea(11, 62, "leftExitHit", false);
        const rightExit = this.addHitArea(1422, 62, "rightExitHit", false);
        const topExit = this.addHitArea(10, -8, "topExitHit", false);
        const bottomExit = this.addHitArea(10, 812, "bottomExitHit", false);

        this.keys = { 14: key14, 15: key15, 16: key16, 17: key17, 18: key18, 19: key19 };

        // All interactive events start here
        for(const [item, key] of Object.entries(this.keys)) {
            this.makeClickable(key);
            key.on("pointerup", () => this.takeKey(Number(item), key));
            key.visible = !this.state[`key${item}`];
        }

        drawerButton.on("pointerup", () => this.putKeyBack());
        this.closeUpExits([leftExit, rightExit, topExit, bottomExit], () => this.game.goToRoom("hq", -1910));
        // All interactive events end here
    }

    takeKey(item, key) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message7");
            return;
        }

        if(this.state.haveKey) {
            this.showMessage("drawer", "message1");
            return;
        }

        this.takeItem(item, `key${item}`, key);
        this.state.haveKey = !key.visible;
    }

    putKeyBack() {
        const item = this.game.heldItem;
        if(item < 14 || !this.game.swapItem(item, 1)) {
            return;
        }

        this.keys[item].visible = true;
        this.state[`key${item}`] = false;
        this.state.haveKey = false;
    }
}

export class VideoScreenRoom extends MissionRoom {
    create() {
        this.still = true;

        // screen
        this.add.image(0, 0, "screen");

        // video
        this.addLoop(203, 61, "video", 105);

        const leftExit = this.addHitArea(0, 65, "leftExitHit", false);
        const rightExit = this.addHitArea(1285, 64, "rightExitHit", false);
        const topExit = this.addHitArea(-1, -5, "topExitHit", false);
        const bottomExit = this.addHitArea(-1, 815, "bottomExitHit", false);
        this.closeUpExits([leftExit, rightExit, topExit, bottomExit], () => this.game.goToRoom("hq", -1910));
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.state.viewedVideo = true;
    }
}
