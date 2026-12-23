import { setUpGadgetMessages, setUpGadgetProps } from "../../gadgetRoomParts.js";
import { MissionRoom } from "../../missionRoom.js";

export class GadgetRoom extends MissionRoom {
    static extraLayers({ crabEscaped }) {
        return crabEscaped ? [] : ["translator"];
    }

    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = {
            g: [
                { frame: 2, x: 824, y: 418 },
                { frame: 4, x: 832, y: 422 },
                { frame: 11, x: 826, y: 513 },
                { frame: 15, x: 1255, y: 453 }
            ]
        };

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

        // workBenches
        this.add.image(178, -3, "workBenches");
        this.add.image(4178, -3, "workBenchesPart2");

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
        this.add.image(52, 130, "shoeShelf");
        this.add.image(4052, 130, "shoeShelfPart2");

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

        // clockTable
        this.add.image(3395, 125, "clockTable");

        // boomBox
        const boomBox = this.add.sprite(3364, -103, "boomBox/0001");

        const boomBoxButton = this.addHitArea(3964, 309, "boomBoxButtonHit");

        // alarmClock
        const alarmClock = this.add.sprite(3702, 194, "alarmClock/0001");

        const alarmClockButton = this.addHitArea(3717, 283, "alarmClockButtonHit");

        // testChamber
        this.add.image(6, -4, "testChamber");
        this.add.image(4006, -4, "testChamberPart2");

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
        const thingamajigPart7 = this.add.sprite(5820, 140, "thingamajigPart7/0001");

        // thingamajig
        this.add.image(4727, 23, "thingamajig");

        // gadgetRoomFront
        this.add.image(-169, -122, "gadgetRoomFront");
        this.add.image(3831, -122, "gadgetRoomFrontPart2");

        // shooter
        this.add.image(4309, 83, "shooter");

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");
        const notesButton = this.addHitArea(2732, 284, "notesButtonHit");
        const labCoatButton = this.addHitArea(2890, 284, "labCoatButtonHit");
        const blueprintsButton = this.addHitArea(2994, 284, "blueprintsButtonHit");
        const jetPackButton = this.addHitArea(3202, 362, "jetPackButtonHit");
        const messageButton = this.addHitArea(3518, 188, "messageButtonHit");
        const anvilButton = this.addHitArea(3454, 462, "anvilButtonHit");
        const toolsButton = this.addHitArea(4088, 98, "toolsButtonHit");
        const ringButton = this.addHitArea(4512, 118, "ringButtonHit");
        const disguiseButton = this.addHitArea(4324, 388, "disguiseButtonHit");
        const robotButton = this.addHitArea(-86, 133, "robotButtonHit");
        const testChamberButton = this.addHitArea(228, 95, "testChamberButtonHit");
        const shooterButton = this.addHitArea(4313, 90, "shooterButtonHit");
        const javaButton = this.addHitArea(3324, 398, "javaButtonHit");

        // smokingTranslator
        const smokingTranslator = this.add.image(653, 4, "smokingTranslator");

        // g
        const g = this.add.sprite(362, -123, "g/0001/0001");
        const gPart2 = this.add.sprite(362, -123, "gPart2/0001/0001");

        // gPart3
        const gPart3 = this.add.sprite(362, -123, "gPart3/0001/0001");

        // gPart4
        const gPart4 = this.add.sprite(362, -123, "gPart4/0001/0001");

        // gSmoke
        const gSmoke = this.add.sprite(362, -123, "gSmoke/0001/0001");
        gSmoke.setScale(2);
        const gButton = this.addZone(711, 356, 235, 425);
        const translatorButton = this.addZone(1025, 164, 369, 465);
        const crabCageButton = this.addZone(1413, 292, 275, 200);
        const thingamajigButton = this.addZone(4974, 362, 158, 217);
        const gRepairButton = this.addZone(1166, 462, 316, 233);
        const brokenTranslatorButton = this.addZone(1004, 224, 407, 223);

        // messageTime
        const messageTime = this.addText(3508, 116, "", { font: "DSDigital", size: 27, color: "#339900", align: "right", width: 165 });

        // Creating animations starts here
        this.createSequence("hat", 2, 100, { rewind: true });
        this.createSequence("shoe", 2, 55, { rewind: true });
        this.createSequence("mallet", 2, 18, { rewind: true });
        this.createSequence("balloon", 2, 4);
        this.createSequence("boomBox", 2, 165);
        this.createSequence("alarmClock", 2, 150, { rewind: true });
        this.createSequence("hqDoor", 2, 6);
        this.createSequence("hqDoor", 7, 10, { rewind: true });
        this.createSequence("thingamajigPart1", 2, 762);
        this.createAnimation("g/0001", 10);
        this.createAnimation("g/0002", 75);
        this.createAnimation("g/0004", 75);
        this.createAnimation("g/0006", 18, 0);
        this.createAnimation("g/0009", 61, 0);
        this.createLoopWithIntro("g/0010", 79, 97);
        this.createAnimation("g/0011", 325);
        this.createAnimation("g/0012", 18, 0);
        this.createAnimation("g/0013", 18);
        this.createAnimation("g/0014", 53);
        this.createAnimation("g/0015", 9, 0);
        this.createAnimation("g/0016", 76);
        this.createAnimation("g/0017", 53);
        // Creating animations ends here

        g.labels = {
            start: 1, talking: 2, default1: 3, pointing: 4, pullingCord: 6, watching: 7, startled: 8, smoked: 9, coughing: 10,
            pointingAtCrab: 11, dazed: 12, start2: 13, start3: 14, answering: 15, lookingOut: 16, default2: 17
        };
        this.characters = { g: g };
        this.gParts = [g, gPart2, gPart3, gPart4, gSmoke];
        this.hqDoor = hqDoor;
        this.messageTime = messageTime;
        const machineParts = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machineParts);
        this.followFrames(...this.gParts);
        this.showOnFrames(g, gButton, 1);
        this.showOnFrames(g, translatorButton, 1);
        this.showOnFrames(g, crabCageButton, 1);
        this.showOnFrames(g, gRepairButton, 14);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(boomBox, boomBoxButton, 1);
        this.showOnFrames(alarmClock, alarmClockButton, 1);
        this.onFrame(alarmClock, 20, () => this.playSound("alarmClock", 4));
        this.soundOnFrames(hqDoor, "slideOpen", 2);
        this.soundOnFrames(hqDoor, "slideClose", 7);
        this.soundOnFrames(thingamajigPart1, "eggCrack", 460);
        this.soundOnFrames(thingamajigPart1, "eggFry", 552);
        this.soundOnFrames(thingamajigPart1, "toaster", 590);
        this.soundOnFrames(thingamajigPart1, "plateDrop", 599);
        this.onFrame(thingamajigPart1, 650, () => {
            this.game.scrollable = true;
        });

        this.onLoopFrame(g, 6, 8, () => this.playSound("pullCord"));
        for(const [pose, tick] of [[10, 15], [11, 2], [12, 2]]) {
            this.onLoopFrame(g, pose, tick, () => this.playSound("smokeIn"));
            this.onLoopFrame(g, pose, tick + 11, () => this.playSound("smokeOut"));
        }

        // All interactive events start here
        setUpGadgetMessages(this, {
            robotButton, jetPackButton, javaButton, anvilButton, messageButton, toolsButton, blueprintsButton,
            labCoatButton, notesButton
        });
        setUpGadgetProps(this, { hqDoor, hqDoorButton, shoe, shoeButton, mallet, malletButton, balloon, balloonButton });
        gButton.on("pointerup", () => this.talkToG(this.state.comeback ? 2 : 1, -190));
        gRepairButton.on("pointerup", () => this.talkToG(this.state.crabMountain ? 7 : 4, -340));
        translatorButton.on("pointerup", () => this.showMessage("gadget", "message26"));
        brokenTranslatorButton.on("pointerup", () => this.showMessage("gadget", "message25"));
        crabCageButton.on("pointerup", () => this.showMessage("gadget", "message27"));

        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2330);
            this.game.scrollable = false;
            this.play(thingamajigPart1, 2);
        });

        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        hatButton.on("pointerup", () => this.play(hat, 2));
        boomBoxButton.on("pointerup", () => this.play(boomBox, 2));
        alarmClockButton.on("pointerup", () => this.play(alarmClock, 2));
        testChamberButton.on("pointerup", () => this.showMessage("gadget", "message2"));
        shooterButton.on("pointerup", () => this.showMessage("gadget", "message3"));
        ringButton.on("pointerup", () => this.showMessage("gadget", "message9"));
        disguiseButton.on("pointerup", () => this.showMessage("gadget", "message10"));
        // All interactive events end here

        const { crabEscaped, wilderness } = this.state;
        this.goto(g, crabEscaped ? "start3" : "start");
        this.showObjects(this.gParts, !wilderness);
        this.refresh(g);
        smokingTranslator.visible = crabEscaped;
        brokenTranslatorButton.visible = crabEscaped;
        if(!crabEscaped) {
            this.addTranslator(smokingTranslator);
        }
    }

    addTranslator(smokingTranslator) {
        // runningTranslator
        const runningTranslator = this.add.sprite(791, 2, "runningTranslator/0001");
        const runningTranslatorPart2 = this.add.sprite(791, 2, "runningTranslatorPart2/0001");

        // runningTranslatorPart3
        const runningTranslatorPart3 = this.add.sprite(791, 2, "runningTranslatorPart3/0001");

        // runningTranslatorPart4
        const runningTranslatorPart4 = this.add.sprite(791, 2, "runningTranslatorPart4/0001");

        // explosion
        const explosion = this.add.sprite(370, -10, "explosion/0001");

        // brokenTranslator
        const brokenTranslator = this.add.sprite(653, 4, "brokenTranslator/0001");
        const brokenTranslatorPart2 = this.add.sprite(653, 4, "brokenTranslatorPart2/0001");

        // brokenTranslatorPart3
        const brokenTranslatorPart3 = this.add.sprite(653, 4, "brokenTranslatorPart3/0001");

        // brokenTranslatorPart4
        const brokenTranslatorPart4 = this.add.sprite(653, 4, "brokenTranslatorPart4/0001");
        explosion.setScale(2);

        // Creating animations starts here
        this.createSequence("runningTranslator", 2, 311);
        this.createSequence("explosion", 1, 20);
        this.createSequence("brokenTranslator", 1, 250);
        // Creating animations ends here

        this.runningParts = [runningTranslator, runningTranslatorPart2, runningTranslatorPart3, runningTranslatorPart4];
        this.brokenParts = [brokenTranslator, brokenTranslatorPart2, brokenTranslatorPart3, brokenTranslatorPart4];
        this.explosion = explosion;
        this.followFrames(...this.runningParts);
        this.followFrames(...this.brokenParts);
        this.showObjects([explosion, ...this.brokenParts], false);
        for(const part of [...this.runningParts, explosion, ...this.brokenParts]) {
            this.container.moveBelow(part, smokingTranslator);
        }

        this.soundOnFrames(runningTranslator, "translatorStart", 2);
        this.onFrame(runningTranslator, 53, () => this.playSound("translatorStart", 4));
        this.soundOnFrames(runningTranslator, "crabClick", 86, 107, 116);
        this.soundOnFrames(runningTranslator, "translatorShake", 208);
        this.soundOnFrames(runningTranslator, "translatorWhistle", 238);
        this.soundOnFrames(runningTranslator, "translatorBoil", 252);
        this.soundOnFrames(explosion, "explosion", 3);
        this.onFrame(brokenTranslator, 2, () => this.playSound("fire", 999));
        this.soundOnFrames(brokenTranslator, "cageBreak", 93);
        this.soundOnFrames(brokenTranslator, "crabDrop", 101);
        this.soundOnFrames(brokenTranslator, "crabLook", 111);
        this.soundOnFrames(brokenTranslator, "crabGasp", 183);
        this.soundOnFrames(brokenTranslator, "crabRun", 209, 214, 221, 225);
        this.onFrame(runningTranslator, 217, () => this.gotoCharacter("g", "startled"));
        this.onFrame(brokenTranslator, 205, () => this.play(this.hqDoor, 2));
        this.onFrame(brokenTranslator, 246, () => this.play(this.hqDoor, 7));
        for(let frame = 190; frame < 209; frame++) {
            this.onFrame(brokenTranslator, frame, () => this.scrollTo(this.screen.x / 2 - 8));
        }
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
        if(this.state.crabEscaped) {
            this.playSound("fire", 999);
        }
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }

    talkToG(line, screenX) {
        this.scrollTo(screenX);
        this.startDialog("g", line);
    }

    gotoCharacter(name, target) {
        super.gotoCharacter(name, target);
        const { g } = this.characters;
        const nextPoses = { smoked: "coughing", dazed: "start2", answering: "lookingOut" };
        if(nextPoses[target] != null) {
            g.once("animationcomplete", () => this.gotoCharacter(name, nextPoses[target]));
        }

        if(target === "pullingCord") {
            this.game.lockControls(true);
            g.once("animationcomplete", () => this.runTranslator());
        }
    }

    runTranslator() {
        const [runningTranslator] = this.runningParts;
        this.gotoCharacter("g", "watching");
        let below = this.gParts.at(-1);
        for(const part of [...this.runningParts, this.explosion]) {
            this.container.moveAbove(part, below);
            below = part;
        }

        this.play(runningTranslator, 2, () => {
            this.showObjects(this.runningParts, false);
            this.explosion.visible = true;
            this.play(this.explosion, 1, () => this.breakTranslator());
        });
    }

    breakTranslator() {
        const [brokenTranslator] = this.brokenParts;
        this.explosion.visible = false;
        this.showObjects(this.brokenParts, true);
        this.gotoCharacter("g", "smoked");
        this.play(brokenTranslator, 1, () => {
            this.state.crabEscaped = true;
            this.state.pengsConvo = 1;
            this.talkToG(3, -190);
        });
    }
}
