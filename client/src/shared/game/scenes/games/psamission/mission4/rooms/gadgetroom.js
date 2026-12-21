import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class GadgetRoom extends MissionRoom {
    create() {
        this.width = 3140;
        this.loops = true;

        // gadgetroomBackground
        this.add.image(-2, -32, "gadgetroomBackground");
        this.add.image(3998, -32, "gadgetroomBackgroundPart2");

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
        this.add.image(2728, 88, "surveillance");

        // hat
        const hat = this.add.sprite(2875, 229, "hat/0001");

        const hatButton = this.addHitArea(3110, 263, "hatButtonHit");

        // sledSign
        this.add.image(1163, 622, "sledSign");

        // messageBoard
        this.add.sprite(3482, 23, "messageBoard/0001");

        // shoeShelf
        this.add.image(4501, 130, "shoeShelf");

        // shoe
        const shoe = this.add.sprite(4496, 247, "shoe/0001");

        const shoeButton = this.addHitArea(4512, 264, "shoeButtonHit");

        // mallet
        const mallet = this.add.sprite(4306, 270, "mallet/0001");

        const malletButton = this.addHitArea(4300, 273, "malletButtonHit");

        // jetPackWall
        this.add.image(3203, 338, "jetPackWall");

        // balloon
        const balloon = this.add.sprite(3318, 105, "balloon/0001");

        const balloonButton = this.addHitArea(3356, 106, "balloonButtonHit");

        // gadgetShelves
        this.add.image(1328, 125, "gadgetShelves");
        this.add.image(5328, 125, "gadgetShelvesPart2");

        // boomBox
        const boomBox = this.add.sprite(3364, -103, "boomBox/0001");

        const boomBoxButton = this.addHitArea(3964, 309, "boomBoxButtonHit");

        // alarmClock
        const alarmClock = this.add.sprite(3702, 194, "alarmClock/0001");

        const alarmClockButton = this.addHitArea(3717, 283, "alarmClockButtonHit");

        // workBenches
        this.add.image(176, -4, "workBenches");
        this.add.image(4176, -4, "workBenchesPart2");

        // thingamajig
        this.add.image(4727, 88, "thingamajig");

        // thingamajigPart1
        const thingamajigPart1 = this.add.sprite(4940, 360, "thingamajigPart1/0001");
        const thingamajigPart2 = this.add.sprite(5000, 0, "thingamajigPart2/0001");

        // thingamajigPart3
        const thingamajigPart3 = this.add.sprite(5380, 360, "thingamajigPart3/0001");

        // thingamajigPart4
        const thingamajigPart4 = this.add.sprite(5680, 140, "thingamajigPart4/0001");

        // thingamajigPart5
        const thingamajigPart5 = this.add.sprite(5680, -20, "thingamajigPart5/0001");

        // thingamajigPart6
        const thingamajigPart6 = this.add.sprite(5820, 140, "thingamajigPart6/0001");

        // thingamajigPart7
        const thingamajigPart7 = this.add.sprite(6060, 160, "thingamajigPart7/0001");

        const thingamajigButton = this.addHitArea(4974, 362, "thingamajigButtonHit");

        // gadgetRoomFront
        this.add.image(-169, -122, "gadgetRoomFront");
        this.add.image(3831, -122, "gadgetRoomFrontPart2");

        // shooter
        const shooter = this.add.sprite(4309, 83, "shooter/0001");

        // hqInside
        this.add.image(2093, 188, "hqInside");

        // hqDoor
        const hqDoor = this.add.sprite(2136, 160, "hqDoor/0001");

        // doorWay
        this.add.image(2002, 66, "doorWay");

        const hqDoorButton = this.addHitArea(2056, 85, "hqDoorButtonHit");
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
        const fanButton = this.addHitArea(1124, 111, "fanButtonHit");
        const spyPhoneButton = this.addHitArea(1306, 95, "spyPhoneButtonHit");
        const rocketButton = this.addHitArea(1452, 151, "rocketButtonHit");
        const sledButton = this.addHitArea(1374, 395, "sledButtonHit");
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
        // Creating animations ends here

        this.messageTime = messageTime;
        const machine = [thingamajigPart2, thingamajigPart3, thingamajigPart4, thingamajigPart5, thingamajigPart6, thingamajigPart7];
        this.followFrames(thingamajigPart1, ...machine);
        this.showOnFrames(thingamajigPart1, thingamajigButton, 1);
        this.showOnFrames(balloon, balloonButton, 1);
        this.soundOnFrames(balloon, "balloon", 2);
        this.onFrame(alarmClock, 20, () => this.playSound("alarmClock", 4));
        this.soundOnFrames(hqDoor, "slideOpen", 2);
        this.soundOnFrames(hqDoor, "slideShut", 7);

        // Setting all interactives sprites starts here
        this.makeClickable(shooter);
        // Setting all interactives sprites ends here

        // All interactive events start here
        hatButton.on("pointerup", () => this.play(hat, 2));
        shoeButton.on("pointerup", () => this.play(shoe, 2));
        malletButton.on("pointerup", () => this.play(mallet, 2));
        balloonButton.on("pointerup", () => this.play(balloon, 2));
        boomBoxButton.on("pointerup", () => this.play(boomBox, 2));
        alarmClockButton.on("pointerup", () => this.play(alarmClock, 2));
        notesButton.on("pointerup", () => this.showMessage("gadgetRoom", "message2"));
        labCoatButton.on("pointerup", () => this.showMessage("gadgetRoom", "message3"));
        blueprintsButton.on("pointerup", () => this.showMessage("gadgetRoom", "message4"));
        jetPackButton.on("pointerup", () => this.showMessage("gadgetRoom", "message5"));
        messageButton.on("pointerup", () => this.showMessage("gadgetRoom", "message6"));
        anvilButton.on("pointerup", () => this.showMessage("gadgetRoom", "message7"));
        toolsButton.on("pointerup", () => this.showMessage("gadgetRoom", "message8"));
        ringButton.on("pointerup", () => this.showMessage("gadgetRoom", "message9"));
        disguiseButton.on("pointerup", () => this.showMessage("gadgetRoom", "message10"));
        robotButton.on("pointerup", () => this.showMessage("gadgetRoom", "message11"));
        testChamberButton.on("pointerup", () => this.showMessage("gadgetRoom", "message12"));
        fanButton.on("pointerup", () => this.showMessage("gadgetRoom", "message13"));
        spyPhoneButton.on("pointerup", () => this.showMessage("gadgetRoom", "message14"));
        rocketButton.on("pointerup", () => this.showMessage("gadgetRoom", "message15"));
        sledButton.on("pointerup", () => this.showMessage("gadgetRoom", "message16"));

        thingamajigButton.on("pointerup", () => {
            this.scrollTo(-2400);
            this.game.scrollable = false;
            this.play(thingamajigPart1, 2, () => this.game.lockControls(false));
        });

        shooter.on("pointerup", () => {
            this.showMessage("gadgetRoom", "message1");
            this.takeItem(ITEMS.lifeShooter, "haveShooter", shooter);
        });

        hqDoorButton.on("pointerover", () => this.play(hqDoor, 2));
        hqDoorButton.on("pointerout", () => this.play(hqDoor, 7));
        this.exitButton(hqDoorButton, "up", () => this.game.goToRoom("hq", -240));
        // All interactive events end here

        shooter.visible = !this.state.haveShooter;
    }

    enter() {
        super.enter();
        this.enteredAt = this.scene.time.now;
    }

    tick() {
        const seconds = Math.floor((this.scene.time.now - this.enteredAt) / 1000);
        this.messageTime.setText(String(9641398925 - seconds));
    }
}
