import { setUpGadgetMessages, setUpGadgetProps } from "../../gadgetRoomParts.js";
import { ITEMS } from "../items.js";
import { Mission11Room } from "../mission11Room.js";

const HQ_X = -240;
const MACHINE_LENGTH = 1009;
const INSIDE = { canIn: "can", canWaterIn: "canWater", canIceIn: "canIce" };
const NEXT_STOP = { canOn: "canIn", canWaterOn: "canWaterIn", canIn: "canOut", canWaterIn: "canWaterOut", canIceIn: "canIceOut" };
const TRAY_ITEMS = { [ITEMS.can]: "can", [ITEMS.canWithWater]: "canWater" };
const STUCK_MESSAGES = { canIceOut: "message24", haveIce: "message23" };
const CHANGES = {
    canWaterFreeze: "canIceIn", canWater: "canWaterIn", canIceWater: "canWaterIn", canWaterFire: "canIn", canIceFire: "canIn"
};

export class GadgetRoom extends Mission11Room {
    create() {
        this.width = 3140;
        this.loops = true;

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

        // thingamajigPart1
        const thingamajigPart1 = this.add.sprite(4648, -57, "thingamajigPart1/0001");
        this.add.sprite(4648, -57, "thingamajigPart2/0001");

        // thingamajigPart3
        this.add.sprite(4648, -57, "thingamajigPart3/0001");

        // thingamajigPart4
        this.add.sprite(4648, -57, "thingamajigPart4/0001");

        // workBenches
        this.add.image(222, -3, "workBenches");
        this.add.image(4222, -3, "workBenchesPart2");

        // oldGadgets
        this.add.image(1019, 92, "oldGadgets");

        // birdStand
        this.add.image(2829, 44, "birdStand");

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
        this.add.image(2728, 88, "surveillance");

        // messageBoard
        this.add.image(3482, 23, "messageBoard");

        // hat
        const hat = this.add.sprite(2875, 229, "hat/0001");

        const hatButton = this.addHitArea(3110, 263, "hatButtonHit");

        // shoeShelf
        this.add.image(1149, 627, "shoeShelf");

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

        // gadgetRoomFront
        this.add.image(-169, -122, "gadgetRoomFront");
        this.add.image(3831, -122, "gadgetRoomFrontPart2");

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");

        // chamber
        const chamber = this.add.sprite(72, -7, "chamber/0001");
        const chamberPart2 = this.add.sprite(72, -7, "chamberPart2/0001");

        // chamberPart3
        const chamberPart3 = this.add.sprite(72, -7, "chamberPart3/0001");

        // chamberPart4
        const chamberPart4 = this.add.sprite(72, -7, "chamberPart4/0001");

        // chamberPart5
        const chamberPart5 = this.add.sprite(72, -7, "chamberPart5/0001");

        // chamberPart6
        const chamberPart6 = this.add.sprite(72, -7, "chamberPart6/0001");

        // chamberPart7
        const chamberPart7 = this.add.sprite(72, -7, "chamberPart7/0001");

        // chamberPart8
        const chamberPart8 = this.add.sprite(72, -7, "chamberPart8/0001");

        // testItems
        const testItems = this.add.sprite(147, 261, "testItems/0001");

        const trayButton = this.addHitArea(742, 364, "trayButtonHit");
        const outTrayButton = this.addHitArea(222, 317, "outTrayButtonHit");
        const canButton = this.addHitArea(771, 292, "canButtonHit");
        const fullTrayButton = this.addHitArea(742, 364, "fullTrayButtonHit");
        const canWaterButton = this.addHitArea(771, 292, "canWaterButtonHit");
        const iceLensButton = this.addHitArea(189, 655, "iceLensButtonHit");

        // lifePreserver
        this.add.sprite(4526, 130, "lifePreserver/0001");

        // toolShelf
        this.add.image(4307, 98, "toolShelf");

        const notesButton = this.addHitArea(2732, 283, "notesButtonHit");
        const labCoatButton = this.addHitArea(2890, 283, "labCoatButtonHit");
        const blueprintsButton = this.addHitArea(2994, 283, "blueprintsButtonHit");
        const jetPackButton = this.addHitArea(3202, 361, "jetPackButtonHit");
        const messageButton = this.addHitArea(3518, 187, "messageButtonHit");
        const anvilButton = this.addHitArea(3454, 461, "anvilButtonHit");
        const toolsButton = this.addHitArea(4088, 97, "toolsButtonHit");
        const robotButton = this.addHitArea(6, 133, "robotButtonHit");
        const javaButton = this.addHitArea(3324, 397, "javaButtonHit");
        const ringButton = this.addHitArea(4525, 119, "ringButtonHit");
        const bootsButton = this.addHitArea(3731, 315, "bootsButtonHit");
        const thingamajigButton = this.addZone(4974, 362, 158, 217);
        const slideButton = this.addZone(378, 556, 242, 154);

        // freezeButtonDown
        const freezeButtonDown = this.add.image(419, 497, "freezeButtonDown");
        const freezeButton = this.addZone(422, 500, 66, 47);

        // waterButtonDown
        const waterButtonDown = this.add.image(490, 504, "waterButtonDown");
        const waterButton = this.addZone(493, 507, 66, 47);

        // fireButtonDown
        const fireButtonDown = this.add.image(562, 510, "fireButtonDown");
        const fireButton = this.addZone(565, 513, 66, 47);
        const canOutButton = this.addZone(331, 277, 173, 180);
        const canWaterOutButton = this.addZone(331, 277, 173, 180);
        const oldFanButton = this.addZone(1116, 105, 186, 266);
        const oldSpyPhoneButton = this.addZone(1316, 92, 84, 259);
        const oldJetPackButton = this.addZone(1441, 157, 129, 163);
        const oldGrabberButton = this.addZone(1356, 356, 702, 329);

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createSequence("hat", 2, 100, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createAnimation("testItems/0002", 10, 0);
        this.createAnimation("testItems/0005", 10, 0);
        this.createSequence("thingamajigPart1", 2, MACHINE_LENGTH);
        this.createFilm("chamber", 2, 160);
        this.createFilm("chamber", 3, 160);
        this.createFilm("chamber", 4, 160);
        this.createFilm("chamber", 5, 160);
        this.createFilm("chamber", 6, 160);
        this.createFilm("chamber", 8, 160);
        this.createFilm("chamber", 11, 160);
        this.createFilm("chamber", 12, 160);
        this.createFilm("chamber", 13, 160);
        this.createFilm("chamber", 7, 193);
        this.createFilm("chamber", 9, 233);
        this.createFilm("chamber", 14, 233);
        this.createFilm("chamber", 15, 233);
        this.createFilm("chamber", 16, 233);
        this.createFilm("chamber", 10, 120);
        this.createFilm("chamber", 17, 120);
        this.createFilm("chamber", 18, 120);
        this.createFilm("chamber", 19, 120);
        // Creating animations ends here

        chamber.labels = {
            none: 1, run: 2, canIn: 3, canWaterIn: 4, canOut: 5, canWaterOut: 6, canIceOut: 7, freeze: 8, water: 9, fire: 10,
            canFreeze: 11, canWaterFreeze: 12, canIceFreeze: 13, canWater: 14, canWaterWater: 15, canIceWater: 16,
            canFire: 17, canWaterFire: 18, canIceFire: 19, canStill: 20, canWaterStill: 21, canIceStill: 22
        };
        this.followFrames(chamber, chamberPart2, chamberPart3, chamberPart4, chamberPart5, chamberPart6, chamberPart7, chamberPart8);
        testItems.labels = { none: 1, can: 2, canOn: 3, canOut: 4, canWater: 5, canWaterOn: 6, canWaterOut: 7, canIceOut: 9, haveIce: 10 };
        this.chamber = chamber;
        this.testItems = testItems;
        this.messageTime = messageTime;
        this.addChamberSounds();
        this.showOnFrames(mallet, malletButton, 1);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(testItems, trayButton, 1);
        this.showOnFrames(testItems, outTrayButton, 1, 3);
        this.showOnFrames(testItems, canButton, 3);
        this.showOnFrames(testItems, fullTrayButton, 4);
        this.showOnFrames(testItems, canOutButton, 4);
        this.showOnFrames(testItems, canWaterButton, 6);
        this.showOnFrames(testItems, canWaterOutButton, 7);
        this.showOnFrames(testItems, iceLensButton, 9);
        this.soundOnFrames(hqDoor, "gadgetDoorOpen", 2);
        this.soundOnFrames(hqDoor, "gadgetDoorClose", 7);
        this.addMachineSounds(thingamajigPart1);
        this.onFrame(thingamajigPart1, MACHINE_LENGTH, () => this.game.lockControls(false));

        // All interactive events start here
        setUpGadgetMessages(this, {
            robotButton, jetPackButton, javaButton, anvilButton, messageButton, toolsButton, blueprintsButton,
            labCoatButton, notesButton
        });
        setUpGadgetProps(this, { hqDoor, hqDoorButton, shoe, shoeButton, mallet, malletButton, balloon, balloonButton });
        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2400);
            this.game.lockControls(true);
            this.play(thingamajigPart1, 2);
        });

        this.showWhilePressed(freezeButton, freezeButtonDown);
        this.showWhilePressed(waterButton, waterButtonDown);
        this.showWhilePressed(fireButton, fireButtonDown);
        slideButton.on("pointerup", () => this.slideTray());
        freezeButton.on("pointerup", () => this.testItem("Freeze"));
        waterButton.on("pointerup", () => this.testItem("Water"));
        fireButton.on("pointerup", () => this.testItem("Fire"));
        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", HQ_X));
        hatButton.on("pointerup", () => this.play(hat, 2));
        trayButton.on("pointerup", () => this.useTray());
        outTrayButton.on("pointerup", () => this.showMessage("gadget", "message19"));
        fullTrayButton.on("pointerup", () => this.showMessage("gadget", "message20"));
        canButton.on("pointerup", () => this.takeTestItem(ITEMS.can, "none"));
        canOutButton.on("pointerup", () => this.takeTestItem(ITEMS.can, "none"));
        canWaterButton.on("pointerup", () => this.takeTestItem(ITEMS.canWithWater, "none"));
        canWaterOutButton.on("pointerup", () => this.takeTestItem(ITEMS.canWithWater, "none"));
        iceLensButton.on("pointerup", () => this.takeTestItem(ITEMS.iceLens, "haveIce"));
        oldFanButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        oldGrabberButton.on("pointerup", () => this.showMessage("gadget", "message14"));
        oldJetPackButton.on("pointerdown", () => this.showMessage("gadget", "message15"));
        oldSpyPhoneButton.on("pointerdown", () => this.showMessage("gadget", "message16"));
        ringButton.on("pointerup", () => this.showMessage("gadget", "message22"));
        this.lookAt(bootsButton, "gadget", "message25");
        // All interactive events end here

        this.goto(testItems, this.state.testChamber);
        this.goto(chamber, this.stillPose());
    }

    addChamberSounds() {
        this.soundOnPoses(["run", "canIn", "canWaterIn", "canOut", "canWaterOut", "canIceOut"], "chamberSlide", 35, 143);
        this.soundOnPoses(["freeze", "canFreeze", "canWaterFreeze", "canIceFreeze"], "chamberFreeze", 58);
        this.soundOnPoses(["water", "canWater", "canWaterWater", "canIceWater"], "waterValve", 4);
        this.soundOnPoses(["water", "canWater", "canWaterWater", "canIceWater"], "waterPour", 85);
        this.soundOnPoses(["water", "canWater", "canWaterWater", "canIceWater"], "waterDrain", 140, 226);
        this.soundOnPoses(["fire", "canFire", "canWaterFire", "canIceFire"], "chamberFire", 3);
    }

    addMachineSounds(machine) {
        this.soundOnFrames(machine, "machineLever", 4);
        this.soundOnFrames(machine, "machineTick", 44);
        this.soundOnFrames(machine, "machineRoll", 56);
        this.soundOnFrames(machine, "machineBounce", 72);
        this.soundOnFrames(machine, "machineSnap", 111);
        this.soundOnFrames(machine, "machineHop", 103);
        this.soundOnFrames(machine, "machineLand", 115);
        this.soundOnFrames(machine, "machineTube", 423);
        this.soundOnFrames(machine, "machineWhistle", 541);
        this.soundOnFrames(machine, "machineKnock", 865, 893, 912, 914);
        this.soundOnFrames(machine, "machineStop", 913);
        this.onFrame(machine, 92, () => {
            this.playSound("machineSnap");
            this.playSound("machineEngine");
        });
    }

    soundOnPoses(poses, sound, ...ticks) {
        for(const pose of poses) {
            this.soundOnPose(this.chamber, pose, sound, ...ticks);
        }
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }

    stillPose() {
        const inside = INSIDE[this.state.testChamber];

        return inside == null ? "none" : `${inside}Still`;
    }

    useTray() {
        const { heldItem } = this.game;
        if(this.emptyHanded) {
            this.showMessage("gadget", "message18");
            return;
        }

        const item = TRAY_ITEMS[heldItem];
        if(item == null) {
            this.showMessage("gadget", "message17");
            return;
        }

        const { testChamber } = this.state;
        if(testChamber !== "none") {
            this.showMessage("gadget", testChamber === "haveIce" ? "message23" : "message20");
            return;
        }

        if(this.putDown(heldItem)) {
            this.state.testChamber = `${item}On`;
            this.goto(this.testItems, item);
        }
    }

    takeTestItem(item, testChamber) {
        if(this.game.swapItem(ITEMS.nothing, item)) {
            this.state.testChamber = testChamber;
            this.goto(this.testItems, testChamber);
        }
    }

    slideTray() {
        const { testChamber } = this.state;
        if(testChamber === "none") {
            this.runChamber("run");
            return;
        }

        const nextStop = NEXT_STOP[testChamber];
        if(nextStop == null) {
            this.showMessage("gadget", STUCK_MESSAGES[testChamber] ?? "message21");
            return;
        }

        this.state.testChamber = nextStop;
        this.goto(this.testItems, "none");
        this.runChamber(nextStop);
    }

    testItem(test) {
        const { state } = this;
        const inside = INSIDE[state.testChamber];
        if(inside == null) {
            this.runChamber(test.toLowerCase());
            return;
        }

        const film = inside + test;
        state.testChamber = CHANGES[film] ?? state.testChamber;
        this.runChamber(film);
    }

    runChamber(film) {
        const { chamber, testItems } = this;
        this.game.lockControls(true);
        this.goto(chamber, film);
        chamber.once("animationcomplete", () => {
            this.game.lockControls(false);
            this.goto(chamber, this.stillPose());
            if(film.endsWith("Out")) {
                this.goto(testItems, film);
            }
        });
    }
}
