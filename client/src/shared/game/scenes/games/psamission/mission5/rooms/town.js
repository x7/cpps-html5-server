import { MissionRoom } from "../../missionRoom.js";

export class TownRoom extends MissionRoom {
    create() {
        this.width = 1893;
        this.height = 500;

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // townHills
        this.add.image(257, 66, "townHills");

        const giftShopDoor = this.addButton("giftShopDoor", [2496, 455], [2497, 446], [2495, 456]);

        // giftShop
        this.add.image(2222, -5, "giftShop");

        // coffeeShop
        this.add.image(883, 1, "coffeeShop");

        const coffeeDoor = this.addButton("coffeeDoor", [1284, 489], [1284, 489], [1280, 487]);

        // coffeeTables
        this.add.image(843, 310, "coffeeTables");

        // nightClubSign
        this.add.sprite(1548, 73, "nightClubSign/0001");

        // spotLight1
        this.addLoop(1414, -290, "spotLight1", 70);

        // spotLight2
        this.addLoop(1604, -337, "spotLight2", 70);

        const nightClubDoor = this.addButton("nightClubDoor", [1561, 330], [1561, 330], [1682, 519]);

        // discoLights
        const discoLights = this.add.sprite(1684, 320, "discoLights/0001");

        // townFront
        this.add.image(-82, 117, "townFront");

        const dockButton = this.addHitArea(277, 204, "dockButtonHit");
        const fortsButton = this.addHitArea(3150, 177, "fortsButtonHit");

        // tracks
        const tracks = this.add.image(286, 437, "tracks");
        // Creating animations starts here
        this.createAnimation("discoLights/0002", 60);
        // Creating animations ends here

        this.tracks = [tracks];

        // All interactive events start here
        nightClubDoor.on("pointerover", () => this.goto(discoLights, 2));
        nightClubDoor.on("pointerout", () => this.goto(discoLights, 1));
        this.exitButton(coffeeDoor, "up", () => this.game.goToRoom("coffee", -1030));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -1710));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts"));
        this.exitButton(giftShopDoor, "up", () => this.showMessage("town", "message1"));
        this.exitButton(nightClubDoor, "up", () => this.showMessage("town", "message2"));
        // All interactive events end here
    }
}
