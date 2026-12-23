import { Mission11Room } from "../mission11Room.js";

export class TownRoom extends Mission11Room {
    create() {
        this.width = 1893;

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // coffeeShop
        this.add.image(3573, 493, "coffeeShop");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // coffeeTables
        this.add.image(257, -5, "coffeeTables");

        // nightClubSign
        this.add.sprite(1548, 73, "nightClubSign/0001");

        // spotLight1
        this.addLoop(1414, -290, "spotLight1", 70);

        // spotLight2
        this.addLoop(1604, -337, "spotLight2", 70);

        // townFront
        this.add.image(-82, 117, "townFront");

        const dockButton = this.addHitArea(277, 204, "dockButtonHit");
        const fortsButton = this.addHitArea(3150, 177, "fortsButtonHit");

        const coffeeDoor = this.addButton("coffeeDoor", [1279, 479], [1279, 479], [1279, 479]);

        const nightClubDoor = this.addButton("nightClubDoor", [1585, 327], [1585, 321], [1682, 519]);

        const giftShopDoor = this.addButton("giftShopDoor", [2492, 439], [2492, 439], [2492, 439]);

        // ballBox
        this.add.image(2366, 620, "ballBox");

        // Creating animations starts here
        // Creating animations ends here

        // All interactive events start here
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -1710));
        this.exitButton(coffeeDoor, "up", () => this.showMessage("town", "message3"));
        this.exitButton(nightClubDoor, "up", () => this.showMessage("town", "message2"));
        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -1530));
        this.exitButton(fortsButton, "up", () => this.showMessage("town", "message1"));
        // All interactive events end here
    }
}
