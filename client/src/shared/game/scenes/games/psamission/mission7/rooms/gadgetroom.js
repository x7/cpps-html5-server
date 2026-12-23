import Phaser from "phaser";
import { setUpGadgetMessages, setUpGadgetProps } from "../../gadgetRoomParts.js";
import { frameNumber } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const TRAY_ITEMS = { [ITEMS.iceSpring]: "iceSpring", [ITEMS.snowGear]: "snow" };
const NEXT_STOP = {
    snowOn: "snowIn", iceSpringOn: "iceSpringIn", snowIn: "snowOut", iceIn: "iceOut",
    iceSpringIn: "iceSpringOut", springIn: "springOut"
};
const INSIDE = { snowIn: "snow", iceIn: "ice", iceSpringIn: "iceSpring", springIn: "spring" };
const CHANGES = { snowFreeze: "iceIn", snowWater: "none", snowFire: "none", iceFire: "none", iceSpringFire: "springIn" };
const PHOTO_LENGTH = 123;
const CHAMBER_FILMS = {
    none: { 2: 160, 9: 160, 10: 233, 11: 120 },
    snow: { 3: 160, 4: 160, 12: 160, 13: 233, 14: 120 },
    ice: { 5: 160, 15: 160, 16: 234, 17: 120 },
    iceSpring: { 6: 160, 7: 160, 18: 160, 19: 233, 20: 120 },
    spring: { 8: 160, 21: 160, 22: 233, 23: 120 }
};

function chamberItem(testChamber) {
    return testChamber.replace(/(On|In|Out)$/, "");
}

function chamberLayers(item) {
    return item === "none" ? ["chamber"] : ["chamber", `chamber${item.toLowerCase()}`];
}

export class GadgetRoom extends Mission7Room {
    static extraLayers({ testChamber }) {
        return chamberLayers(chamberItem(testChamber));
    }

    create() {
        this.width = 3140;
        this.loops = true;

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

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

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");

        // testItems
        const testItems = this.add.sprite(253, 267, "testItems/0001");

        const trayButton = this.addHitArea(742, 364, "trayButtonHit");
        const outTrayButton = this.addHitArea(222, 317, "outTrayButtonHit");
        const snowGearButton = this.addHitArea(771, 292, "snowGearButtonHit");
        const iceSpringButton = this.addHitArea(771, 292, "iceSpringButtonHit");
        const fullTrayButton = this.addHitArea(742, 364, "fullTrayButtonHit");
        const iceSpringOutButton = this.addHitArea(266, 263, "iceSpringOutButtonHit");
        const springOutButton = this.addHitArea(284, 280, "springOutButtonHit");
        const iceGearOutButton = this.addHitArea(247, 256, "iceGearOutButtonHit");

        // lifePreserver
        const lifePreserver = this.add.sprite(4526, 130, "lifePreserver/0001");

        // sailBoat
        const sailBoat = this.add.sprite(3630, 222, "sailBoat/0001");

        const sailBoatButton = this.addHitArea(3680, 225, "sailBoatButtonHit");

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

        // photo
        const photo = this.add.sprite(3554, -45, "photo/0001");

        // wiperBody
        const wiperBody = this.add.sprite(2907, -104, "wiperBody/0002/0001");

        // wiper
        const wiper = this.add.sprite(2815, -104, "wiper/0002/0001");
        const thingamajigButton = this.addZone(4974, 362, 158, 217);
        const oldFanButton = this.addZone(1116, 105, 186, 266);
        const oldSpyPhoneButton = this.addZone(1316, 92, 84, 259);
        const oldJetPackButton = this.addZone(1441, 157, 129, 163);
        const oldGrabberButton = this.addZone(1356, 356, 702, 329);
        const redButton = this.addZone(4082, 381, 70, 52);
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
        const snowGearOutButton = this.addZone(243, 256, 152, 192);

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createSequence("hat", 2, 100, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createSequence("sailBoat", 2, 193, { rewind: true });
        this.createSequence("thingamajigPart1", 2, 762);
        this.createAnimation("testItems/0002", 10, 0);
        this.createAnimation("testItems/0003", 10, 0);
        this.createAnimation("photo/0002", PHOTO_LENGTH, 0);
        this.createAnimation("wiperBody/0002", PHOTO_LENGTH, 0);
        this.createAnimation("wiper/0002", PHOTO_LENGTH, 0);
        // Creating animations ends here

        testItems.labels = {
            none: 1, snow: 2, iceSpring: 3, snowOn: 4, iceSpringOn: 5, iceSpringOut: 6, springOut: 7, snowOut: 8, iceOut: 9
        };
        this.testItems = testItems;
        this.messageTime = messageTime;
        this.addChamber(testItems);
        const machineParts = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machineParts);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(mallet, malletButton, 1);
        this.showOnFrames(sailBoat, sailBoatButton, 1);
        this.showOnFrames(testItems, trayButton, 1);
        this.showOnFrames(testItems, outTrayButton, 1, 5);
        this.showOnFrames(testItems, snowGearButton, 4);
        this.showOnFrames(testItems, iceSpringButton, 5);
        this.showOnFrames(testItems, fullTrayButton, 6, 9);
        this.showOnFrames(testItems, iceSpringOutButton, 6);
        this.showOnFrames(testItems, springOutButton, 7);
        this.showOnFrames(testItems, snowGearOutButton, 8);
        this.showOnFrames(testItems, iceGearOutButton, 9);
        this.showOnFrames(photo, redButton, 1);
        this.soundOnFrames(sailBoat, "boatHorn", 12);
        this.soundOnFrames(sailBoat, "boatSplash", 165);
        this.soundOnFrames(hqDoor, "gadgetDoorOpen", 2);
        this.soundOnFrames(hqDoor, "gadgetDoorClose", 7);
        this.soundOnFrames(thingamajigPart1, "boatHorn", 465);
        this.soundOnFrames(thingamajigPart1, "machineWhirr", 483);
        this.soundOnFrames(thingamajigPart1, "machineHiss", 526);
        this.soundOnFrames(thingamajigPart1, "machineClunk", 568);
        this.soundOnFrames(thingamajigPart1, "machineDing", 601);
        this.onFrame(thingamajigPart1, 650, () => this.game.lockControls(false));
        this.onLoopFrame(photo, 2, 72, () => this.playSound("snowSplat"));
        this.onLoopFrame(photo, 2, PHOTO_LENGTH, () => {
            this.game.lockControls(false);
            this.goto(photo, 1);
            this.showObjects([wiperBody, wiper], false);
        });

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

        redButton.on("pointerdown", () => {
            this.game.lockControls(true);
            this.scrollTo(-1700);
            this.showObjects([wiperBody, wiper], true);
            for(const part of [photo, wiperBody, wiper]) {
                this.goto(part, 2);
            }
        });

        trayButton.on("pointerup", () => this.useTray());
        outTrayButton.on("pointerup", () => this.showMessage("gadget", "message19"));
        fullTrayButton.on("pointerup", () => this.showMessage("gadget", "message20"));
        snowGearButton.on("pointerup", () => this.takeTestItem(ITEMS.snowGear));
        iceSpringButton.on("pointerup", () => this.takeTestItem(ITEMS.iceSpring));
        iceSpringOutButton.on("pointerup", () => this.takeTestItem(ITEMS.iceSpring));
        springOutButton.on("pointerup", () => this.takeTestItem(ITEMS.spring));
        snowGearOutButton.on("pointerup", () => this.takeTestItem(ITEMS.snowGear));
        iceGearOutButton.on("pointerup", () => this.takeTestItem(ITEMS.iceGear));
        this.showWhilePressed(freezeButton, freezeButtonDown);
        this.showWhilePressed(waterButton, waterButtonDown);
        this.showWhilePressed(fireButton, fireButtonDown);
        slideButton.on("pointerup", () => this.slideTray());
        freezeButton.on("pointerup", () => this.testItem("Freeze"));
        waterButton.on("pointerup", () => this.testItem("Water"));
        fireButton.on("pointerup", () => this.testItem("Fire"));
        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        hatButton.on("pointerup", () => this.play(hat, 2));
        sailBoatButton.on("pointerup", () => this.play(sailBoat, 2));
        ringButton.on("pointerup", () => this.swapLifePreserver(lifePreserver, "havePerserver"));
        oldFanButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        oldGrabberButton.on("pointerup", () => this.showMessage("gadget", "message14"));
        oldJetPackButton.on("pointerdown", () => this.showMessage("gadget", "message15"));
        oldSpyPhoneButton.on("pointerdown", () => this.showMessage("gadget", "message16"));
        // All interactive events end here

        wiperBody.setTint(this.scene.getPlayerColor()).setTintMode(Phaser.TintModes.FILL);
        this.showObjects([wiperBody, wiper], false);
        lifePreserver.visible = !this.state.havePerserver;
        this.goto(testItems, "none");
        this.goto(testItems, this.state.testChamber);
        this.goto(this.chamber, this.stillPose());
    }

    addChamber(testItems) {
        // chamber
        const chamber = this.add.sprite(128, -7, "chamber/0001");
        const chamberPart2 = this.add.sprite(128, -7, "chamberPart2/0001");

        // chamberPart3
        const chamberPart3 = this.add.sprite(128, -7, "chamberPart3/0001");

        // chamberPart4
        const chamberPart4 = this.add.sprite(128, -7, "chamberPart4/0001");
        chamber.labels = {
            none: 1, run: 2, snowIn: 3, snowOut: 4, iceOut: 5, iceSpringIn: 6, iceSpringOut: 7, springOut: 8,
            freeze: 9, water: 10, fire: 11, snowFreeze: 12, snowWater: 13, snowFire: 14, iceFreeze: 15, iceWater: 16,
            iceFire: 17, iceSpringFreeze: 18, iceSpringWater: 19, iceSpringFire: 20, springFreeze: 21, springWater: 22,
            springFire: 23, snowStill: 24, iceStill: 25, iceSpringStill: 26, springStill: 27
        };
        this.chamber = chamber;
        this.createChamberFilms("none");
        this.createChamberFilms(chamberItem(this.state.testChamber));
        const chamberParts = [chamberPart2, chamberPart3, chamberPart4];
        this.followFrames(chamber, ...chamberParts);
        for(const part of [chamber, ...chamberParts]) {
            this.container.moveBelow(part, testItems);
        }

        this.soundOnPoses([2, 3, 4, 5, 6, 7, 8], "chamberSlide", 35, 143);
        this.soundOnPoses([9, 12, 15, 18, 21], "chamberFreeze", 58);
        this.soundOnPoses([12], "snowCrackle", 70);
        this.soundOnPoses([12], "iceForm", 88);
        this.soundOnPoses([10, 13, 16, 19, 22], "waterValve", 4);
        this.soundOnPoses([10, 13, 16, 19, 22], "waterPour", 85);
        this.soundOnPoses([10, 13, 16, 19, 22], "waterDrain", 140, 226);
        this.soundOnPoses([11, 14, 17, 20, 23], "chamberFire", 3);
    }

    createChamberFilms(item) {
        if(item === this.filmItem) {
            return;
        }

        this.filmItem = item;
        for(const [pose, length] of Object.entries(CHAMBER_FILMS[item])) {
            this.createAnimation(`chamber/${frameNumber(pose)}`, length, 0);
        }
    }

    loadChamberFilms(item, onReady) {
        if(item === "none" || item === this.filmItem) {
            onReady?.();
            return;
        }

        this.swapLayers(chamberLayers(item), () => {
            this.createChamberFilms(item);
            onReady?.();
        });
    }

    loadNextFilms() {
        this.loadChamberFilms(chamberItem(this.state.testChamber));
    }

    soundOnPoses(poses, sound, ...ticks) {
        for(const pose of poses) {
            ticks.forEach((tick) => this.onLoopFrame(this.chamber, pose, tick, () => this.playSound(sound)));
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
        const chamberFull = this.state.testChamber !== "none";
        const item = TRAY_ITEMS[heldItem];
        if(this.emptyHanded) {
            this.showMessage("gadget", chamberFull ? "message20" : "message18");
            return;
        }

        if(item == null) {
            this.showMessage("gadget", "message17");
            return;
        }

        if(chamberFull) {
            this.showMessage("gadget", "message20");
            return;
        }

        if(this.putDown(heldItem)) {
            this.state.testChamber = `${item}On`;
            this.goto(this.testItems, item);
            this.loadNextFilms();
        }
    }

    takeTestItem(item) {
        if(this.game.swapItem(ITEMS.nothing, item)) {
            this.state.testChamber = "none";
            this.goto(this.testItems, "none");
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
            this.showMessage("gadget", "message21");
            return;
        }

        this.state.testChamber = nextStop;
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
        if(state.testChamber === "none") {
            state.haveGear = false;
        }

        this.runChamber(film);
    }

    runChamber(film) {
        const pose = this.findFrame(this.chamber, film);
        const item = Object.keys(CHAMBER_FILMS).find((name) => CHAMBER_FILMS[name][pose] != null);
        this.game.lockControls(true);
        this.loadChamberFilms(item, () => this.playChamber(film));
    }

    playChamber(film) {
        const { chamber, testItems } = this;
        if(film.endsWith("In")) {
            this.goto(testItems, "none");
        }

        this.goto(chamber, film);
        chamber.once("animationcomplete", () => {
            this.game.lockControls(false);
            this.goto(chamber, this.stillPose());
            this.loadNextFilms();
            if(film.endsWith("Out")) {
                this.goto(testItems, film);
            }
        });
    }
}
