import { setUpGadgetMessages, setUpGadgetProps } from "../../gadgetRoomParts.js";
import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

const GREETINGS = { intro: 2, herb: 11, boiler: 17, mission: 16, dock: 8 };

export class GadgetRoom extends Mission8Room {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = { g: [{ frame: 1, x: 3312, y: 394 }] };

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

        // workBenches
        this.add.image(222, -3, "workBenches");
        this.add.image(4222, -3, "workBenchesPart2");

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

        // birdStand
        this.add.image(2728, 88, "birdStand");

        // messageBoard
        this.add.image(3482, 23, "messageBoard");

        // shoeShelf
        this.add.image(1149, 272, "shoeShelf");

        // shoe
        const shoe = this.add.sprite(4496, 247, "shoe/0001");

        const shoeButton = this.addHitArea(4512, 264, "shoeButtonHit");

        // mallet
        const mallet = this.add.sprite(4306, 270, "mallet/0001");

        const malletButton = this.addHitArea(4300, 273, "malletButtonHit");

        // jetPackWall
        this.add.image(3203, 125, "jetPackWall");

        // balloon
        const balloon = this.add.sprite(3294, 177, "balloon/0001");

        const balloonButton = this.addHitArea(3356, 178, "balloonButtonHit");

        // thingamajig
        this.add.image(4727, 23, "thingamajig");

        // thingamajigPart1
        const thingamajigPart1 = this.add.sprite(4940, 360, "thingamajigPart1/0001");
        const thingamajigPart2 = this.add.sprite(5000, 40, "thingamajigPart2/0001");

        // thingamajigPart3
        const thingamajigPart3 = this.add.sprite(5180, 0, "thingamajigPart3/0001");

        // thingamajigPart4
        const thingamajigPart4 = this.add.sprite(5380, 360, "thingamajigPart4/0001");

        // thingamajigPart5
        const thingamajigPart5 = this.add.sprite(5680, 140, "thingamajigPart5/0001");

        // thingamajigPart6
        const thingamajigPart6 = this.add.sprite(5680, -20, "thingamajigPart6/0001");

        // thingamajigPart7
        const thingamajigPart7 = this.add.sprite(5840, 140, "thingamajigPart7/0001");

        // gadgetRoomFront
        this.add.image(-169, -122, "gadgetRoomFront");
        this.add.image(3831, -122, "gadgetRoomFrontPart2");

        // hat
        const hat = this.add.sprite(3110, 229, "hat/0001");

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");

        // testChamberFrame
        this.add.image(4104, 151, "testChamberFrame");

        // testChamber
        this.add.image(128, -7, "testChamber");

        // testChamberButton
        const testChamberButton = this.add.image(507, 116, "testChamberButton");

        // lifePreserver
        this.add.sprite(4526, 130, "lifePreserver/0001");

        // plantSign
        this.add.image(4307, 98, "plantSign");

        // hammer
        const hammer = this.add.sprite(4074, 113, "hammer/0001");

        // oldGrabber
        const oldGrabber = this.add.image(1356, 235, "oldGrabber");

        // wrenches
        this.add.image(4170, 120, "wrenches");

        // helium
        const helium = this.add.sprite(1000, 403, "helium/0001");

        // safe
        const safe = this.add.sprite(3675, 321, "safe/0001");

        const lunchButton = this.addHitArea(3754, 373, "lunchButtonHit");

        // bowlingBall
        const bowlingBall = this.add.sprite(3794, 153, "bowlingBall/0001");

        // g
        const g = this.add.sprite(2996, 323, "g/0001/0001");
        const gPart2 = this.add.sprite(2996, 323, "gPart2/0001/0001");

        // gPart3
        const gPart3 = this.add.sprite(2996, 323, "gPart3/0001/0001");

        // gPart4
        const gPart4 = this.add.sprite(2996, 323, "gPart4/0001/0001");

        const notesButton = this.addHitArea(2732, 283, "notesButtonHit");
        const labCoatButton = this.addHitArea(2890, 283, "labCoatButtonHit");
        const blueprintsButton = this.addHitArea(2994, 283, "blueprintsButtonHit");
        const jetPackButton = this.addHitArea(3202, 361, "jetPackButtonHit");
        const messageButton = this.addHitArea(3518, 187, "messageButtonHit");
        const anvilButton = this.addHitArea(3454, 461, "anvilButtonHit");
        const toolsButton = this.addHitArea(4168, 117, "toolsButtonHit");
        const robotButton = this.addHitArea(6, 133, "robotButtonHit");
        const javaButton = this.addHitArea(3324, 397, "javaButtonHit");
        const ringButton = this.addHitArea(4525, 119, "ringButtonHit");
        const oldFanButton = this.addHitArea(1125, 113, "oldFanButtonHit");
        const oldSpyPhoneButton = this.addHitArea(1311, 139, "oldSpyPhoneButtonHit");
        const oldJetPackButton = this.addHitArea(1457, 157, "oldJetPackButtonHit");
        const fishPosterButton = this.addHitArea(6084, 123, "fishPosterButtonHit");
        const gButton = this.addZone(3160, 338, 203, 289);
        const thingamajigButton = this.addZone(4974, 362, 158, 217);

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createSequence("hat", 2, 100);
        this.createSequence("hat", 101, 101, { rewind: true });
        this.createSequence("bowlingBall", 2, 78);
        this.createSequence("thingamajigPart1", 2, 762);
        this.createAnimation("g/0001", 75);
        this.createPoses("g", 76, [2, 3, 4, 5, 6, 7, 8, 9]);
        this.createLoopWithIntro("g/0012", 28, 77);
        this.createLoopWithIntro("g/0013", 18, 94);
        // Creating animations ends here

        g.labels = {
            start: 1, talking: 2, default1: 3, shake: 4, tremor: 5, secondTremor: 6, warning: 7, default2: 8, wishingLuck: 9,
            gone: 10, showingChart: 12, foldingChart: 13
        };
        this.characters = { g: g };
        this.messageTime = messageTime;
        const machineParts = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machineParts);
        this.followFrames(g, gPart2, gPart3, gPart4);
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(mallet, malletButton, 1);
        this.soundOnFrames(hqDoor, "gadgetDoorOpen", 2);
        this.soundOnFrames(hqDoor, "gadgetDoorClose", 7);
        this.soundOnFrames(bowlingBall, "ballLift", 4);
        this.soundOnFrames(bowlingBall, "ballCrash", 59);
        this.soundOnFrames(thingamajigPart1, "boatHorn", 465);
        this.soundOnFrames(thingamajigPart1, "machineWhirr", 483);
        this.soundOnFrames(thingamajigPart1, "machineClank", 555);
        this.soundOnFrames(thingamajigPart1, "machineBell", 594);
        this.onFrame(thingamajigPart1, 650, () => this.game.lockControls(false));
        this.onFrame(bowlingBall, 78, () => this.game.lockControls(false));
        this.onPoseEnd(g, "foldingChart", 19, () => this.goto(g, "default1"));

        // Setting all interactives sprites starts here
        this.makeClickable(hat);
        this.makeClickable(helium);
        this.makeClickable(hammer);
        this.makeClickable(safe);
        this.makeClickable(bowlingBall);
        this.makeClickable(oldGrabber);
        this.makeClickable(testChamberButton);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpGadgetMessages(this, {
            robotButton, jetPackButton, javaButton, anvilButton, messageButton, toolsButton, blueprintsButton,
            labCoatButton, notesButton
        });
        setUpGadgetProps(this, { hqDoor, hqDoorButton, shoe, shoeButton, mallet, malletButton, balloon, balloonButton });
        gButton.on("pointerup", () => this.greetG());
        helium.on("pointerup", () => this.takeHelium(helium));
        hammer.on("pointerup", () => this.takeItem(ITEMS.hammer, "haveHammer", hammer));
        hat.on("pointerover", () => this.play(hat, 2));
        hat.on("pointerup", () => this.takeItem(ITEMS.propellerHat, "haveFedora", hat));
        safe.on("pointerup", () => this.goto(safe, 2));
        lunchButton.on("pointerup", () => this.showMessage("gadget", "message19"));
        bowlingBall.on("pointerup", () => {
            this.scrollTo(-1640);
            this.game.lockControls(true);
            this.play(bowlingBall, 2);
        });

        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2400);
            this.game.lockControls(true);
            this.play(thingamajigPart1, 2);
        });

        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        testChamberButton.on("pointerup", () => this.showMessage("gadget", "message2"));
        oldFanButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        ringButton.on("pointerup", () => this.showMessage("gadget", "message9"));
        oldGrabber.on("pointerup", () => this.showMessage("gadget", "message14"));
        oldJetPackButton.on("pointerup", () => this.showMessage("gadget", "message15"));
        oldSpyPhoneButton.on("pointerup", () => this.showMessage("gadget", "message16"));
        fishPosterButton.on("pointerup", () => this.showMessage("gadget", "message20"));
        // All interactive events end here

        const { boilerFixed, haveHammer, haveHelium, haveFedora } = this.state;
        hammer.visible = !haveHammer && !boilerFixed;
        helium.visible = !haveHelium;
        hat.visible = !haveFedora;
        this.showObjects([jetPackButton, javaButton, anvilButton], boilerFixed);
        this.showOnFrames(safe, lunchButton, 2);
        this.goto(g, boilerFixed ? "gone" : "start");
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }

    greetG() {
        const { gCon, askG } = this.state;
        this.scrollTo(-1410);
        if(askG && gCon === "mission") {
            this.startDialog("g", 9);
            return;
        }

        if(GREETINGS[gCon] != null) {
            this.startDialog("g", GREETINGS[gCon]);
            return;
        }

        this.goto(this.characters.g, "shake");
        this.shakeScreen(() => this.startDialogAfter(500, "g", 1));
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "tremor") {
            this.shakeScreen(() => this.startDialog("g", 7));
        }

        if(frame === "secondTremor") {
            this.shakeScreen(() => this.startDialog("g", 15));
        }
    }

    takeHelium(helium) {
        if(!this.state.askedG) {
            this.state.askG = true;
            this.showMessage("gadget", "message18");

            return;
        }

        this.takeItem(ITEMS.superHelium, "haveHelium", helium);
    }
}
