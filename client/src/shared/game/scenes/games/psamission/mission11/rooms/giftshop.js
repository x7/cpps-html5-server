import { currentFrame } from "../../missionLayer.js";
import { Mission11Room } from "../mission11Room.js";

export class GiftShopRoom extends Mission11Room {
    create() {
        this.width = 3791;
        this.loops = true;
        this.anchors = { giftRookie: [{ frame: 1, x: 2500, y: 456 }] };

        // giftshopBackground
        this.add.image(0, -105, "giftshopBackground");
        this.add.image(4000, -105, "giftshopBackgroundPart2");

        // speaker
        const speaker = this.add.sprite(658, 22, "speaker/0001");

        const speakerButton = this.addHitArea(658, 74, "speakerButtonHit");

        // shelves
        this.add.image(70, -42, "shelves");
        this.add.image(4070, -42, "shelvesPart2");

        // hangingLight
        const hangingLight = this.add.sprite(4128, -64, "hangingLight/0001");

        const lightButton = this.addHitArea(4248, 177, "lightButtonHit");

        // ceiling
        this.add.image(42, -83, "ceiling");
        this.add.image(4042, -83, "ceilingPart2");

        // officeDoor
        const officeDoor = this.add.sprite(7245, 74, "officeDoor/0001");

        // vaultWall
        this.add.image(6156, -24, "vaultWall");

        // cashRegister
        const cashRegister = this.add.sprite(4080, 332, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(4134, 442, "cashRegisterButtonHit");

        // phone
        const phone = this.add.sprite(4412, 442, "phone/0001");

        const phoneButton = this.addHitArea(4427, 493, "phoneButtonHit");

        // townDoor
        const townDoor = this.add.sprite(3162, 92, "townDoor/0001");

        // corn
        const corn = this.add.sprite(2884, 747, "corn/0001");

        // giftRookie
        const giftRookie = this.add.sprite(2264, 346, "giftRookie/0001/0001");
        const giftRookiePart2 = this.add.sprite(2264, 346, "giftRookiePart2/0001/0001");

        // giftRookiePart3
        const giftRookiePart3 = this.add.sprite(2264, 346, "giftRookiePart3/0001/0001");

        // giftRookiePart4
        const giftRookiePart4 = this.add.sprite(2264, 346, "giftRookiePart4/0001/0001");

        const townDoorButton = this.addHitArea(3197, 182, "townDoorButtonHit");
        const officeDoorButton = this.addHitArea(7298, 182, "officeDoorButtonHit");
        const changeRoomButton = this.addHitArea(799, 337, "changeRoomButtonHit");
        const bootsButton = this.addHitArea(5816, 179, "bootsButtonHit");
        const vaultButton = this.addHitArea(6354, 139, "vaultButtonHit");
        const rookieButton = this.addZone(2473, 412, 170, 406);

        // Creating animations starts here
        this.createSequence("speaker", 2, 37, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 35, { rewind: true });
        this.createSequence("phone", 2, 55, { rewind: true });
        this.createPoses("giftRookie", 37, [1, 27]);
        this.createPoses("giftRookie", 76, [4, 5, 7, 8, 12, 16, 17, 19, 20, 22, 23, 25, 26]);
        this.createFilm("giftRookie", 2, 92);
        this.createFilm("giftRookie", 10, 108);
        this.createFilm("giftRookie", 13, 108);
        this.createFilm("giftRookie", 11, 25);
        this.createFilm("giftRookie", 14, 25);
        this.createFilm("giftRookie", 28, 16);
        // Creating animations ends here

        giftRookie.labels = {
            start1: 1, turn1: 2, listening1: 3, what: 4, beenBusy: 5, listening2: 6, noWorries: 7, maybe: 8, listening3: 9,
            well: 10, listening4: 11, oh: 12, who: 13, listening5: 15, moreClues: 16, findSomething: 17, listening6: 18,
            include: 19, did: 20, listening7: 21, didFind: 23, listening8: 24, lunch: 25, report: 26, turnBack: 28,
            empty: 29
        };
        this.followFrames(giftRookie, giftRookiePart2, giftRookiePart3, giftRookiePart4);
        this.characters = { giftRookie: giftRookie };
        this.giftRookie = giftRookie;
        this.showOnFrames(giftRookie, rookieButton, 1);
        this.soundOnFrames(speaker, "bump", 3, 15, 27);
        this.soundOnFrames(cashRegister, "cashRegister", 5, 25);
        this.onPoseEnd(giftRookie, "turn1", 18, () => this.startDialog("giftRookie", this.pickLine()));
        this.onPoseEnd(giftRookie, "turnBack", 16, () => this.goto(giftRookie, "start1"));

        // Setting all interactives sprites starts here
        this.makeClickable(corn);
        // Setting all interactives sprites ends here

        // All interactive events start here
        rookieButton.on("pointerup", () => this.greetRookie());
        corn.on("pointerup", () => this.takeCorn(corn, "giftCorn"));
        speakerButton.on("pointerup", () => this.play(speaker, 2));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        cashRegisterButton.on("pointerup", () => this.play(cashRegister, currentFrame(cashRegister) + 1));
        lightButton.on("pointerup", () => {
            this.playSound("switch");
            this.goto(hangingLight, 3 - currentFrame(hangingLight));
        });

        townDoorButton.on("pointerover", () => this.goto(townDoor, 2));
        townDoorButton.on("pointerout", () => this.goto(townDoor, 1));
        this.exitButton(townDoorButton, "up", () => this.game.goToRoom("town", -750));
        officeDoorButton.on("pointerover", () => this.goto(officeDoor, 2));
        officeDoorButton.on("pointerout", () => this.goto(officeDoor, 1));
        this.exitButton(officeDoorButton, "up", () => this.game.goToRoom("giftshopoffice", -1520));
        changeRoomButton.on("pointerup", () => this.showMessage("giftShop", "message1"));
        bootsButton.on("pointerup", () => this.showMessage("giftShop", "message2"));
        vaultButton.on("pointerup", () => this.showMessage("giftShop", "message3"));
        // All interactive events end here

        const { computerHacked, haveMission, giftCorn } = this.state;
        this.goto(giftRookie, haveMission && !computerHacked ? "start1" : "empty");
        corn.visible = !giftCorn;
    }

    greetRookie() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.scrollTo(-1000);
        this.game.lockControls(true);
        this.goto(this.giftRookie, "turn1");
    }

    pickLine() {
        const { giftRookie, haveCorn, jpgIntro } = this.state;
        this.showedCorn = giftRookie && haveCorn;
        if(!giftRookie) {
            return 1;
        }

        if(haveCorn) {
            return 10;
        }

        return jpgIntro ? 8 : 9;
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "turnBack" && this.showedCorn) {
            this.callAgentBack();
        }
    }
}
