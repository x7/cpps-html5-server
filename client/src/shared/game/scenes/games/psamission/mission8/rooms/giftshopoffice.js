import { currentFrame } from "../../missionLayer.js";
import { isMessy, isShopSunk, Mission8Room } from "../mission8Room.js";

export class GiftShopOfficeRoom extends Mission8Room {
    static extraLayers(state) {
        return [isMessy(state) ? "giftshopofficemessy" : "giftshopofficeclean"];
    }

    create() {
        this.width = 3580;
        this.loops = true;

        // giftshopofficeBackground
        this.add.image(-4, -174, "giftshopofficeBackground");
        this.add.image(3996, -174, "giftshopofficeBackgroundPart2");

        // toyChest
        const toyChest = this.add.sprite(1316, 444, "toyChest/0001");

        const toyChestButton = this.addHitArea(1430, 457, "toyChestButtonHit");

        // officeDesk
        this.add.image(1548, 70, "officeDesk");
        this.add.image(5548, 469, "officeDeskPart2");

        // recycleBin
        const recycleBin = this.add.sprite(3930, 444, "recycleBin/0001");

        const recycleBinButton = this.addHitArea(3983, 505, "recycleBinButtonHit");

        // officeFurniture
        this.add.image(4154, 103, "officeFurniture");

        // guitarStrings
        const guitarStrings = this.add.sprite(6893, 332, "guitarStrings/0001");

        const guitarButton = this.addHitArea(6893, 332, "guitarButtonHit");

        // jesterHat
        const jesterHat = this.add.sprite(5942, 201, "jesterHat/0001");

        const jesterHatButton = this.addHitArea(5970, 221, "jesterHatButtonHit");

        // ceilingLight
        this.add.image(390, -157, "ceilingLight");
        this.add.image(4390, -157, "ceilingLightPart2");

        const bulletinButton = this.addHitArea(4762, 115, "bulletinButtonHit");
        const underCouchButton = this.addHitArea(5993, 655, "underCouchButtonHit");

        // doorMc
        const doorMc = this.add.sprite(2560, 133, "doorMc/0001");

        const roofDoorButton = this.addHitArea(2548, 175, "roofDoorButtonHit");

        // giftShopDoorOver
        const giftShopDoorOver = this.add.image(3199, 316, "giftShopDoorOver");
        const giftShopDoor = this.addHitArea(3193, 191, "giftShopDoorHit");
        const windowButton = this.addHitArea(5694, 157, "windowButtonHit");
        const windowButton2 = this.addHitArea(6584, 157, "windowButton2Hit");
        const computerButton = this.addHitArea(4234, 237, "computerButtonHit");
        const chartButton = this.addHitArea(363, 122, "chartButtonHit");

        // Creating animations starts here
        this.createSequence("toyChest", 2, 77, { rewind: true });
        this.createSequence("guitarStrings", 2, 15, { rewind: true });
        this.createSequence("jesterHat", 2, 12, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(guitarStrings, "guitar", 2);
        this.soundOnFrames(jesterHat, "jingle", 2);

        // All interactive events start here
        this.showOnHover(giftShopDoor, giftShopDoorOver);
        toyChestButton.on("pointerdown", () => this.play(toyChest, 2));
        recycleBinButton.on("pointerup", () => this.goto(recycleBin, currentFrame(recycleBin) % 4 + 1));
        guitarButton.on("pointerover", () => this.play(guitarStrings, 2));
        jesterHatButton.on("pointerup", () => this.play(jesterHat, 2));
        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -3070));
        this.exitButton(roofDoorButton, "up", () => this.showMessage("giftShopOffice", "message1"));
        computerButton.on("pointerup", () => this.showMessage("giftShopOffice", "message2"));
        underCouchButton.on("pointerup", () => this.showMessage("giftShopOffice", "message3"));
        bulletinButton.on("pointerup", () => this.showMessage("giftShopOffice", "message4"));
        chartButton.on("pointerup", () => this.showMessage("giftShopOffice", "message5"));
        this.exitButton(windowButton, "up", () => this.climbOut());
        this.exitButton(windowButton2, "up", () => this.climbOut());
        // All interactive events end here

        this.goto(doorMc, 1);
    }

    climbOut() {
        if(!isShopSunk(this.state)) {
            this.showMessage("giftShopOffice", "message6");
            return;
        }

        this.game.goToRoom("town", -910);
    }
}
