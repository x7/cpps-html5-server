import { currentFrame } from "../../missionLayer.js";
import { Mission11Room } from "../mission11Room.js";

export class GiftShopOfficeRoom extends Mission11Room {
    create() {
        this.width = 3580;
        this.loops = true;
        this.anchors = { JPG: [{ frame: 1, x: 5022, y: 430 }] };

        // giftshopofficeBackground
        this.add.image(-4, -174, "giftshopofficeBackground");
        this.add.image(3996, -174, "giftshopofficeBackgroundPart2");

        // toyChest
        const toyChest = this.add.sprite(1316, 444, "toyChest/0001");

        const toyChestButton = this.addHitArea(1430, 457, "toyChestButtonHit");

        // officeDesk
        this.add.image(1666, 70, "officeDesk");

        // recycleBin
        const recycleBin = this.add.sprite(3930, 444, "recycleBin/0001");

        const recycleBinButton = this.addHitArea(3983, 505, "recycleBinButtonHit");

        // officeFurniture
        this.add.image(4154, 103, "officeFurniture");

        // guitarStrings
        const guitarStrings = this.add.sprite(6893, 333, "guitarStrings/0001");

        const guitarButton = this.addHitArea(6893, 332, "guitarButtonHit");

        // jesterHat
        const jesterHat = this.add.sprite(5942, 201, "jesterHat/0001");

        const jesterHatButton = this.addHitArea(5970, 221, "jesterHatButtonHit");

        // ceilingLight
        this.add.image(3107, -157, "ceilingLight");

        const chartButton = this.addHitArea(358, 133, "chartButtonHit");
        const underCouchButton = this.addHitArea(5993, 655, "underCouchButtonHit");

        // roofDoor
        this.add.sprite(2560, 133, "roofDoor/0001");

        // JPG
        const JPG = this.add.sprite(3265, 259, "JPG/0001/0001");
        const JPGPart2 = this.add.sprite(3265, 259, "JPGPart2/0001/0001");

        // JPGPart3
        const JPGPart3 = this.add.sprite(3265, 259, "JPGPart3/0001/0001");

        // JPGPart4
        const JPGPart4 = this.add.sprite(3265, 259, "JPGPart4/0001/0001");

        // toaster
        const toaster = this.add.sprite(3801, 652, "toaster/0001");

        // corn
        const corn = this.add.sprite(4522, 674, "corn/0001");

        const roofDoorButton = this.addHitArea(2548, 175, "roofDoorButtonHit");

        // giftShopDoorOver
        const giftShopDoorOver = this.add.image(3199, 316, "giftShopDoorOver");
        const giftShopDoor = this.addHitArea(3193, 191, "giftShopDoorHit");
        const bulletinButton = this.addHitArea(4769, 114, "bulletinButtonHit");
        const jetPackGuyButton = this.addZone(4902, 391, 228, 396);

        // Creating animations starts here
        this.createSequence("toyChest", 2, 77, { rewind: true });
        this.createSequence("guitarStrings", 2, 15, { rewind: true });
        this.createSequence("jesterHat", 2, 12, { rewind: true });
        this.createAnimation("JPG/0001", 75);
        this.createAnimation("JPG/0004", 76);
        this.createLoopWithIntro("JPG/0002", 11, 76);
        this.createPoses("JPG", 76, [3, 5], 14);
        // Creating animations ends here

        JPG.labels = {
            start1: 1, talking1: 2, listening1: 3, talkPoint: 4, empty1: 6, empty2: 7
        };
        this.followFrames(JPG, JPGPart2, JPGPart3, JPGPart4);
        this.characters = { JPG: JPG };
        this.showOnFrames(JPG, jetPackGuyButton, 1);
        this.soundOnFrames(guitarStrings, "guitar", 2);
        this.soundOnFrames(jesterHat, "jingle", 2);

        // Setting all interactives sprites starts here
        this.makeClickable(corn);
        this.makeClickable(toaster);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.showOnHover(giftShopDoor, giftShopDoorOver);
        jetPackGuyButton.on("pointerup", () => this.talkTo("JPG", this.pickLine(), -1950));
        corn.on("pointerup", () => this.takeCorn(corn, "officeCorn"));
        toaster.on("pointerup", () => this.goto(toaster, currentFrame(toaster) === 1 ? 3 : 1));
        toyChestButton.on("pointerdown", () => this.play(toyChest, 2));
        recycleBinButton.on("pointerup", () => this.goto(recycleBin, currentFrame(recycleBin) % 4 + 1));
        guitarButton.on("pointerover", () => this.play(guitarStrings, 2));
        jesterHatButton.on("pointerup", () => this.play(jesterHat, 2));
        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -3070));
        this.exitButton(roofDoorButton, "up", () => this.showMessage("giftShopOffice", "message1"));
        underCouchButton.on("pointerup", () => this.showMessage("giftShopOffice", "message3"));
        bulletinButton.on("pointerup", () => this.showMessage("giftShopOffice", "message4"));
        chartButton.on("pointerup", () => this.showMessage("giftShopOffice", "message5"));
        // All interactive events end here

        const { computerHacked, haveMission, officeCorn } = this.state;
        this.goto(JPG, haveMission && !computerHacked ? "start1" : "empty2");
        if(computerHacked) {
            this.goto(JPG, "empty1");
        }

        corn.visible = !officeCorn;
    }

    pickLine() {
        const { jpgIntro, haveCorn } = this.state;
        if(!jpgIntro) {
            return 1;
        }

        return haveCorn ? 5 : 4;
    }
}
