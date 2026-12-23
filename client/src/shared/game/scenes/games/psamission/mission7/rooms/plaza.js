import { Mission7Room } from "../mission7Room.js";

export class PlazaRoom extends Mission7Room {
    create() {
        this.width = 1662;

        // plazaBackground
        this.add.image(-14, 0, "plazaBackground");

        // flagPole
        this.add.image(371, 302, "flagPole");

        // orangeFlag
        this.addLoop(337, 310, "orangeFlag", 16);

        // snowFort
        this.add.image(279, 358, "snowFort");

        // petShop
        this.add.image(439, 14, "petShop");

        // pizzaParlor
        this.add.image(1850, 51, "pizzaParlor");

        const pizzaDoor = this.addButton("pizzaDoor", [2014, 402], [2014, 402], [2012, 398]);

        // plazaFront
        this.add.image(-21, -4, "plazaFront");

        // stage
        this.add.image(1304, 5, "stage");

        // stageLights
        this.addLoop(1373, 123, "stageLights", 16);

        // stageSign
        this.add.image(1378, 135, "stageSign");

        // stageFront
        this.add.image(1396, 156, "stageFront");

        const forestButton = this.addHitArea(2670, 164, "forestButtonHit");
        const snowButton = this.addHitArea(316, 630, "snowButtonHit");
        const petShopButton = this.addHitArea(901, 439, "petShopButtonHit");
        const stageButton = this.addHitArea(1423, 425, "stageButtonHit");
        const stageButton2 = this.addHitArea(1739, 423, "stageButton2Hit");
        const fortsButton = this.addHitArea(192, 196, "fortsButtonHit");
        const manholeButton = this.addHitArea(1207, 625, "manholeButtonHit");
        // All interactive events start here
        this.addSnow(snowButton);
        this.exitButton(pizzaDoor, "up", () => this.game.goToRoom("pizza", -1580));
        this.exitButton(petShopButton, "up", () => this.game.goToRoom("petshop", -440));
        this.exitButton(stageButton, "up", () => this.game.goToRoom("theatre", -880));
        this.exitButton(stageButton2, "up", () => this.game.goToRoom("theatre", -880));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts", -880));
        this.exitButton(forestButton, "up", () => this.showMessage("plaza", "message10"));
        this.exitButton(manholeButton, "up", () => this.showMessage("plaza", "message11"));
        // All interactive events end here
    }
}
