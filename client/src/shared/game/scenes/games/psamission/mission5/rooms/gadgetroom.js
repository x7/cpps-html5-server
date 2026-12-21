import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class GadgetRoom extends MissionRoom {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = {
            g: [
                { frame: 4, x: 4269, y: 363 },
                { frame: 6, x: 4287, y: 363 },
                { frame: 10, x: 4269, y: 363 },
                { frame: 12, x: 4243, y: 365 },
                { frame: 18, x: 3595, y: 373 },
                { frame: 19, x: 3565, y: 373 },
                { frame: 20, x: 3571, y: 373 },
                { frame: 21, x: 3607, y: 373 },
                { frame: 27, x: 4213, y: 399 },
                { frame: 28, x: 4205, y: 407 },
                { frame: 29, x: 4213, y: 399 },
                { frame: 30, x: 4191, y: 419 },
                { frame: 33, x: 4213, y: 399 }
            ]
        };

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

        // wallTop
        this.add.image(1709, 5, "wallTop");

        // messageBoard
        this.add.image(3482, 23, "messageBoard");

        // testChamber
        this.add.image(222, -3, "testChamber");
        this.add.image(4222, -3, "testChamberPart2");

        // birdScreen
        this.add.image(2761, 99, "birdScreen");

        // bird1
        this.addLoop(2809, 129, "bird1", 109);

        // bird2
        this.addLoop(2814, 121, "bird2", 109);

        // bird3
        this.addLoop(2814, 125, "bird3", 109);

        // bird4
        this.addLoop(2769, 137, "bird4", 109);

        // bird5
        this.addLoop(2774, 129, "bird5", 109);

        // bird6
        this.addLoop(2774, 133, "bird6", 109);

        // surveillance
        this.add.image(1163, 88, "surveillance");

        // hat
        const hat = this.add.sprite(2875, 229, "hat/0001");

        const hatButton = this.addHitArea(3110, 263, "hatButtonHit");

        // shoeShelf
        this.add.image(1156, 26, "shoeShelf");

        // shoe
        const shoe = this.add.sprite(4496, 247, "shoe/0001");

        const shoeButton = this.addHitArea(4512, 264, "shoeButtonHit");

        // mallet
        const mallet = this.add.sprite(4306, 270, "mallet/0001");

        const malletButton = this.addHitArea(4300, 273, "malletButtonHit");

        // jetPackWall
        this.add.image(3203, 338, "jetPackWall");

        // balloon
        const balloon = this.add.sprite(3294, 177, "balloon/0001");

        const balloonButton = this.addHitArea(3356, 178, "balloonButtonHit");

        // workBenches
        this.add.image(176, -4, "workBenches");
        this.add.image(4176, -4, "workBenchesPart2");

        // thingamajigPart1
        const thingamajigPart1 = this.add.sprite(4940, 360, "thingamajigPart1/0001");
        const thingamajigPart2 = this.add.sprite(5000, 40, "thingamajigPart2/0001");
        const thingamajigPart3 = this.add.sprite(5180, 0, "thingamajigPart3/0001");
        const thingamajigPart4 = this.add.sprite(5380, 360, "thingamajigPart4/0001");
        const thingamajigPart5 = this.add.sprite(5680, 140, "thingamajigPart5/0001");
        const thingamajigPart6 = this.add.sprite(5680, -20, "thingamajigPart6/0001");
        const thingamajigPart7 = this.add.sprite(5800, 140, "thingamajigPart7/0001");

        // thingamajig
        this.add.image(4727, 23, "thingamajig");

        const thingamajigButton = this.addHitArea(4974, 362, "thingamajigButtonHit");

        // gadgetRoomFront
        this.add.image(-169, -122, "gadgetRoomFront");
        this.add.image(3831, -122, "gadgetRoomFrontPart2");

        // shooter
        this.add.image(4309, 83, "shooter");

        // fan
        const fan = this.add.image(1124, 100, "fan");

        // fanSign
        this.add.image(1153, 320, "fanSign");

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");

        // analyzerScreen
        const analyzerScreen = this.add.sprite(3955, 253, "analyzerScreen/0001");

        // calibrator
        const calibrator = this.add.sprite(3510, 40, "calibrator/0001");

        const notesButton = this.addHitArea(2732, 283, "notesButtonHit");
        const labCoatButton = this.addHitArea(2890, 283, "labCoatButtonHit");
        const blueprintsButton = this.addHitArea(2994, 283, "blueprintsButtonHit");
        const jetPackButton = this.addHitArea(3202, 361, "jetPackButtonHit");
        const messageButton = this.addHitArea(3518, 187, "messageButtonHit");
        const anvilButton = this.addHitArea(3454, 461, "anvilButtonHit");
        const toolsButton = this.addHitArea(4088, 97, "toolsButtonHit");
        const ringButton = this.addHitArea(4512, 117, "ringButtonHit");
        const disguiseButton = this.addHitArea(4324, 387, "disguiseButtonHit");
        const robotButton = this.addHitArea(-2, 133, "robotButtonHit");
        const testChamberButton = this.addHitArea(402, 101, "testChamberButtonHit");
        const spyPhoneButton = this.addHitArea(1306, 95, "spyPhoneButtonHit");
        const rocketButton = this.addHitArea(1452, 151, "rocketButtonHit");
        const sledButton = this.addHitArea(1374, 395, "sledButtonHit");
        const analyzerButton = this.addHitArea(3980, 359, "analyzerButtonHit");
        const shooterButton = this.addHitArea(4313, 90, "shooterButtonHit");
        const javaButton = this.addHitArea(3324, 397, "javaButtonHit");

        // g
        const g = this.add.sprite(3390, 284, "g/0001");

        // caughtCrab
        const caughtCrab = this.add.sprite(3697, 385, "caughtCrab/0001/0001");

        const gButton = this.addHitArea(3981, 323, "gButtonHit");
        const gFixingButton = this.addHitArea(4174, 323, "gFixingButtonHit");
        const gMissionButton = this.addHitArea(4174, 323, "gMissionButtonHit");
        const gHeadsetButton = this.addHitArea(3457, 315, "gHeadsetButtonHit");
        const gCrabButton = this.addHitArea(4101, 323, "gCrabButtonHit");
        const gEvidenceButton = this.addHitArea(4102, 323, "gEvidenceButtonHit");

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createAnimation("g/0004", 75);
        this.createAnimation("g/0005", 75);
        this.createAnimation("g/0006", 75);
        this.createAnimation("g/0010", 75);
        this.createAnimation("g/0011", 75);
        this.createAnimation("g/0012", 75);
        this.createAnimation("g/0016", 18);
        this.createAnimation("g/0018", 75);
        this.createAnimation("g/0019", 75);
        this.createAnimation("g/0020", 75);
        this.createAnimation("g/0021", 75);
        this.createAnimation("g/0027", 75);
        this.createAnimation("g/0028", 75);
        this.createAnimation("g/0029", 75);
        this.createSequence("hat", 2, 100, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createAnimation("g/0030", 75);
        this.createAnimation("g/0033", 75);
        this.createAnimation("g/0034", 75);
        this.createAnimation("caughtCrab/0001", 40);
        this.createAnimation("caughtCrab/0002", 52);
        this.createLoopWithIntro("caughtCrab/0003", 113, 126);
        this.createAnimation("calibrator/0002", 68, 0);
        this.createAnimation("calibrator/0003", 80, 0);
        this.createAnimation("calibrator/0004", 82, 0);
        this.createSequence("thingamajigPart1", 2, 762);
        // Creating animations ends here

        g.labels = {
            start: 1, default1: 2, start2: 3, talking: 4, pointingWrench: 5, cheering: 6, default2: 7, start3: 8,
            explaining: 10, showingFur: 11, pointing: 12, start4: 16, default3: 17, calibrating: 18, waving: 19,
            shrugging: 20, thinking: 21, start5: 25, default4: 26, chatting: 27, wondering: 28, advising: 29,
            liftingCrab: 30, start6: 31, default5: 32, holdingCrab: 33, startled: 34, leaving: 36
        };
        this.characters = { g: g };
        this.caughtCrab = caughtCrab;
        this.calibrator = calibrator;
        this.messageTime = messageTime;
        const machineParts = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machineParts);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(shoe, shoeButton, 1);
        this.showOnFrames(balloon, balloonButton, 1);
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(g, gFixingButton, 3);
        this.showOnFrames(g, gMissionButton, 8);
        this.showOnFrames(g, gHeadsetButton, 16);
        this.showOnFrames(g, gCrabButton, 25);
        this.showOnFrames(g, gEvidenceButton, 31);
        this.soundOnFrames(balloon, "balloon", 2);
        this.soundOnFrames(hqDoor, "slideOpen", 2);
        this.soundOnFrames(hqDoor, "slideClose", 7);
        this.soundOnFrames(thingamajigPart1, "toaster", 472);
        for(const [frame, step] of [[2, 1], [2, 67], [3, 2], [3, 78], [4, 1], [4, 81]]) {
            this.onLoopFrame(calibrator, frame, step, () => this.playSound("pop", 1, 70));
        }

        this.onLoopFrame(calibrator, 3, 34, () => this.playSound("calibratorSpit"));
        this.onLoopFrame(calibrator, 3, 35, () => this.playSound("calibratorFire"));

        // Setting all interactives sprites starts here
        this.makeClickable(fan);
        this.makeClickable(calibrator);
        // Setting all interactives sprites ends here

        // All interactive events start here
        gButton.on("pointerup", () => this.talkToG(this.pickFirstLine()));
        gFixingButton.on("pointerup", () => this.talkToG(5));
        gMissionButton.on("pointerup", () => this.talkToG(this.pickMissionLine()));

        gHeadsetButton.on("pointerup", () => {
            this.heldAction("gadget", {
                [ITEMS.hotCocoa]: () => this.talkToG(28, -1540),
                [ITEMS.hotSauce]: () => this.talkToG(29, -1540),
                [ITEMS.fuel]: () => this.talkToG(30, -1540),
                [ITEMS.nothing]: () => this.talkToG(this.pickHeadsetLine(), -1540)
            }, "message24");
        });

        gCrabButton.on("pointerup", () => {
            this.heldAction("gadget", {
                [ITEMS.crab]: () => this.giveCrab(),
                [ITEMS.nothing]: () => this.talkToG(this.pickCrabLine())
            }, "message24");
        });

        gEvidenceButton.on("pointerup", () => {
            this.heldAction("gadget", {
                [ITEMS.nothing]: () => this.talkToG(this.pickEvidenceLine())
            }, "message24");
        });

        analyzerButton.on("pointerup", () => {
            if(this.state.sawCreature && !this.state.finalFur) {
                this.showMessage("gadget", "message23");
                return;
            }

            this.game.goToRoom("analyzer");
        });

        calibrator.on("pointerup", () => {
            this.heldAction("misc", {
                [ITEMS.hotCocoa]: () => this.addToCalibrator(2, "addedCocoa"),
                [ITEMS.hotSauce]: () => this.addToCalibrator(3, "addedSauce"),
                [ITEMS.fuel]: () => this.addToCalibrator(4, "addedFuel"),
                [ITEMS.nothing]: () => this.takeGoggles()
            }, "message8");
        });

        fan.on("pointerup", () => {
            if(this.emptyHanded) {
                this.takeItem(ITEMS.fan, "haveFan", fan);
            }
        });

        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2400);
            this.game.scrollable = false;
            this.play(thingamajigPart1, 2, () => {
                this.game.scrollable = true;
            });
        });

        hqDoorButton.on("pointerover", () => this.play(hqDoor, 2));
        hqDoorButton.on("pointerout", () => this.play(hqDoor, 7));
        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        hatButton.on("pointerup", () => this.play(hat, 2));
        shoeButton.on("pointerup", () => this.play(shoe, 2));
        malletButton.on("pointerup", () => this.play(mallet, 2));
        balloonButton.on("pointerup", () => this.play(balloon, 2));
        robotButton.on("pointerup", () => this.showMessage("gadget", "message1"));
        testChamberButton.on("pointerup", () => this.showMessage("gadget", "message2"));
        shooterButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        jetPackButton.on("pointerup", () => this.showMessage("gadget", "message4"));
        javaButton.on("pointerup", () => this.showMessage("gadget", "message5"));
        anvilButton.on("pointerup", () => this.showMessage("gadget", "message6"));
        messageButton.on("pointerup", () => this.showMessage("gadget", "message7"));
        toolsButton.on("pointerup", () => this.showMessage("gadget", "message8"));
        ringButton.on("pointerup", () => this.showMessage("gadget", "message9"));
        disguiseButton.on("pointerup", () => this.showMessage("gadget", "message10"));
        blueprintsButton.on("pointerup", () => this.showMessage("gadget", "message11"));
        labCoatButton.on("pointerup", () => this.showMessage("gadget", "message12"));
        notesButton.on("pointerup", () => this.showMessage("gadget", "message13"));
        sledButton.on("pointerup", () => this.showMessage("gadget", "message14"));
        rocketButton.on("pointerup", () => this.showMessage("gadget", "message15"));
        spyPhoneButton.on("pointerup", () => this.showMessage("gadget", "message16"));
        // All interactive events end here

        const { haveFan, haveTracking, trackingReady, fur1Analyzed, fur2Analyzed, fur3Analyzed } = this.state;
        fan.visible = !haveFan;
        caughtCrab.visible = false;
        this.goto(analyzerScreen, [fur1Analyzed, fur2Analyzed, fur3Analyzed].filter(Boolean).length + 1);
        this.goto(calibrator, trackingReady ? 5 : 1);
        if(haveTracking) {
            this.goto(calibrator, 6);
        }

        this.greetAgent();
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }

    greetAgent() {
        const { fixing, fur1Analyzed, fur2Analyzed, fur3Analyzed, gaveFur, gaveMission, sawCreature, gaveCrab } = this.state;
        if(fur3Analyzed) {
            this.reportFur("default5", 24, 500);
            return;
        }

        if(gaveCrab) {
            this.gotoCharacter("g", "start6");
            return;
        }

        if(sawCreature || gaveMission) {
            this.gotoCharacter("g", sawCreature ? "start5" : "start4");
            return;
        }

        if(fur2Analyzed) {
            this.reportFur("default2", 8, 500);
            return;
        }

        if(fur1Analyzed && !gaveFur) {
            this.reportFur("default2", 6, 0);
            return;
        }

        if(gaveFur) {
            this.gotoCharacter("g", "start3");
            return;
        }

        this.gotoCharacter("g", fixing ? "start2" : "start");
    }

    reportFur(pose, line, delay) {
        this.scrollTo(-1600);
        this.gotoCharacter("g", pose);
        this.startDialogAfter(delay, "g", line);
    }

    talkToG(line, screenX = -1600) {
        this.scrollTo(screenX);
        this.startDialog("g", line);
    }

    pickFirstLine() {
        const { fixing, comeback } = this.state;
        if(fixing) {
            return 5;
        }

        return comeback ? 2 : 1;
    }

    pickMissionLine() {
        const { gaveMission, messConvo, pizzaMessConvo } = this.state;
        if(!gaveMission) {
            return 7;
        }

        return messConvo || pizzaMessConvo ? 9 : 26;
    }

    pickHeadsetLine() {
        const { trackingReady, haveCocoa, haveFuel, haveHSauce, needToCalibrate, messConvo, pizzaMessConvo } = this.state;
        if(trackingReady) {
            return 14;
        }

        if(haveCocoa && haveFuel && haveHSauce) {
            return needToCalibrate ? 12 : 11;
        }

        return messConvo || pizzaMessConvo ? 10 : 27;
    }

    pickCrabLine() {
        const { finalFur, needEvidence, waitingForCrab, crabCaught } = this.state;
        if(finalFur || needEvidence) {
            return this.pickEvidenceLine();
        }

        if(waitingForCrab) {
            return 18;
        }

        return crabCaught ? 16 : 15;
    }

    pickEvidenceLine() {
        const { finalFur, haveFur } = this.state;
        if(finalFur) {
            return 23;
        }

        return haveFur ? 21 : 22;
    }

    giveCrab() {
        if(!this.state.waitingForCrab) {
            this.showMessage("gadget", "message24");
            return;
        }

        this.game.heldItem = ITEMS.nothing;
        this.state.gaveCrab = true;
        this.talkToG(this.state.haveFur ? 20 : 19);
    }

    gotoCharacter(name, frame) {
        if(frame === "giveFur") {
            this.game.heldItem = ITEMS.furSample;
            this.playSound("pop");
            this.state.gaveFur = true;
            super.gotoCharacter(name, "start3");
            return;
        }

        super.gotoCharacter(name, frame);
        if(frame === "leaving") {
            this.game.lockControls(true);
            this.scene.time.delayedCall(250, () => this.game.goToRoom("conclusion"));
            return;
        }

        this.showCaughtCrab(currentFrame(this.characters.g));
    }

    showCaughtCrab(frame) {
        const poses = { 30: 1, 34: 3 };
        this.caughtCrab.visible = frame >= 30;
        this.goto(this.caughtCrab, poses[frame] ?? 2);
    }

    addToCalibrator(frame, stateKey) {
        const { game, calibrator } = this;
        game.heldItem = ITEMS.nothing;
        game.lockControls(true);
        this.goto(calibrator, frame);
        calibrator.once("animationcomplete", () => {
            this.state[stateKey] = true;
            game.lockControls(false);
            this.finishCalibrating();
        });
    }

    finishCalibrating() {
        const { addedCocoa, addedSauce, addedFuel, toldCreature, needToCalibrate } = this.state;
        this.state.trackingReady = addedCocoa && addedSauce && addedFuel;
        this.goto(this.calibrator, this.state.trackingReady ? 5 : 1);
        if(this.state.trackingReady && !toldCreature) {
            this.talkToG(needToCalibrate ? 13 : 25, -1540);
        }
    }

    takeGoggles() {
        const { trackingReady, haveTracking } = this.state;
        if(haveTracking) {
            this.showMessage("gadget", "message20");
            return;
        }

        if(!trackingReady) {
            this.showMessage("gadget", "message21");
            return;
        }

        this.takeItem(ITEMS.trackingGoggles, "haveTracking");
        this.goto(this.calibrator, this.state.haveTracking ? 6 : 5);
    }
}
