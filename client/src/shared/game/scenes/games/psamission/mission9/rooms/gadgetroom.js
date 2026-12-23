import { setUpGadgetMessages, setUpGadgetProps } from "../../gadgetRoomParts.js";
import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class GadgetRoom extends Mission9Room {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = { g: [{ frame: 1, x: 3718, y: 365 }] };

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

        // selfDestruct
        this.add.image(3482, 23, "selfDestruct");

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
        const thingamajigPart1 = this.add.sprite(4940, 400, "thingamajigPart1/0001");
        const thingamajigPart2 = this.add.sprite(4960, 40, "thingamajigPart2/0001");

        // thingamajigPart3
        const thingamajigPart3 = this.add.sprite(5180, -20, "thingamajigPart3/0001");

        // thingamajigPart4
        const thingamajigPart4 = this.add.sprite(5380, 400, "thingamajigPart4/0001");

        // thingamajigPart5
        const thingamajigPart5 = this.add.sprite(5760, 140, "thingamajigPart5/0001");

        // thingamajigPart6
        const thingamajigPart6 = this.add.sprite(5760, -20, "thingamajigPart6/0001");

        // thingamajigPart7
        const thingamajigPart7 = this.add.sprite(6060, 140, "thingamajigPart7/0001");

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

        // testChamber
        this.add.image(128, -7, "testChamber");

        // testChamberButton
        const testChamberButton = this.add.image(507, 116, "testChamberButton");

        // lifePreserver
        this.add.sprite(4526, 130, "lifePreserver/0001");

        // plantSign
        this.add.image(4307, 98, "plantSign");

        // hammer
        this.add.sprite(4074, 113, "hammer/0001");

        // oldSubmarine
        this.add.image(1356, 235, "oldSubmarine");

        // wrenches
        this.add.image(4170, 120, "wrenches");

        // transmitter2
        const transmitter2 = this.add.sprite(4042, 253, "transmitter2/0001");

        // transmitter3
        const transmitter3 = this.add.sprite(4032, 487, "transmitter3/0001");

        // duck
        const duck = this.add.sprite(4247, 572, "duck/0001");

        // kitePlans
        const kitePlans = this.add.sprite(3909, 139, "kitePlans/0001");

        // transmitter1
        const transmitter1 = this.add.sprite(3890, 239, "transmitter1/0001");

        // g
        const g = this.add.sprite(3475, 224, "g/0001/0001");
        const gPart2 = this.add.sprite(3475, 224, "gPart2/0001/0001");

        // gPart3
        const gPart3 = this.add.sprite(3475, 224, "gPart3/0001/0001");

        // gPart4
        const gPart4 = this.add.sprite(3475, 224, "gPart4/0001/0001");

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
        const thingamajigButton = this.addZone(4974, 362, 158, 217);
        const oldGrabberButton = this.addZone(1356, 356, 702, 329);
        const gButton = this.addZone(3668, 287, 199, 419);

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createSequence("hat", 2, 101, { rewind: true });
        this.createSequence("thingamajigPart1", 2, 762);
        this.createAnimation("g/0001", 75);
        this.createAnimation("g/0004", 76);
        this.createPoses("g", 76, [3, 7], 6);
        this.createLoopWithIntro("g/0005", 11, 76);
        this.createLoopWithIntro("g/0006", 8, 182);
        this.createFilm("g", 2, 27);
        this.createFilm("g", 8, 98);
        // Creating animations ends here

        g.labels = {
            start: 1, turning: 2, talking: 3, listening: 4, pointing: 5, listeningPointing: 6, explaining: 7, turningBack: 8, gone: 9
        };
        this.followFrames(g, gPart2, gPart3, gPart4);
        this.characters = { g: g };
        this.busyPoses = ["turningBack"];
        this.messageTime = messageTime;
        this.g = g;
        const machineParts = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machineParts);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(mallet, malletButton, 1);
        this.showOnFrames(g, gButton, 1);
        this.soundOnFrames(hqDoor, "gadgetDoorOpen", 2);
        this.soundOnFrames(hqDoor, "gadgetDoorClose", 7);
        this.soundOnFrames(thingamajigPart1, "machineClick", 154);
        this.onFrame(thingamajigPart1, 650, () => this.game.lockControls(false));
        this.onPoseEnd(g, "turning", 27, () => this.startDialogAfter(100, "g", this.pickLine()));
        this.onPoseEnd(g, "turningBack", 23, () => {
            this.game.lockControls(false);
            this.goto(g, "start");
        });

        // Setting all interactives sprites starts here
        this.makeClickable(hat);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpGadgetMessages(this, {
            robotButton, jetPackButton, javaButton, anvilButton, messageButton, toolsButton, blueprintsButton,
            labCoatButton, notesButton
        });
        setUpGadgetProps(this, { hqDoor, hqDoorButton, shoe, shoeButton, mallet, malletButton, balloon, balloonButton });
        gButton.on("pointerup", () => this.talkToG());
        this.addGadget(transmitter1, ITEMS.transmitter1, "haveTM1");
        this.addGadget(transmitter2, ITEMS.transmitter2, "haveTM2");
        this.addGadget(transmitter3, ITEMS.transmitter3, "haveTM3");
        this.addGadget(duck, ITEMS.flatDuck, "haveDuck");
        this.addGadget(kitePlans, ITEMS.kitePlans, "havePlans");
        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2400);
            this.game.lockControls(true);
            this.play(thingamajigPart1, 2);
        });

        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        hat.on("pointerdown", () => this.play(hat, 2));
        testChamberButton.on("pointerup", () => this.showMessage("gadget", "message2"));
        oldFanButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        ringButton.on("pointerup", () => this.showMessage("gadget", "message9"));
        oldGrabberButton.on("pointerup", () => this.showMessage("gadget", "message14"));
        oldJetPackButton.on("pointerup", () => this.showMessage("gadget", "message15"));
        oldSpyPhoneButton.on("pointerup", () => this.showMessage("gadget", "message16"));
        // All interactive events end here

        this.goto(g, this.state.allT ? "gone" : "start");
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }

    addGadget(gadget, item, stateKey) {
        this.makeClickable(gadget);
        gadget.visible = !this.state[stateKey];
        gadget.on("pointerup", () => {
            if(this.state.haveMission) {
                this.takeItem(item, stateKey, gadget);
                return;
            }

            this.showMessage("gadget", "message18");
        });
    }

    pickLine() {
        const { haveMission, gIntro } = this.state;
        if(haveMission) {
            return 10;
        }

        return gIntro ? 4 : 1;
    }

    talkToG() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(-1600);
        this.game.lockControls(true);
        this.goto(this.g, "turning");
    }
}
