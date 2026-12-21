import { MissionRoom } from "../../missionRoom.js";

export class PlazaRoom extends MissionRoom {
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

        // pizzaShop
        this.add.image(1850, 51, "pizzaShop");

        const pizzaDoor = this.addButton("pizzaDoor", [2014, 402], [2014, 402], [2012, 398]);

        // plazaFront
        this.add.image(-21, -4, "plazaFront");

        const forestButton = this.addHitArea(2670, 164, "forestButtonHit");
        const petShopButton = this.addHitArea(941, 439, "petShopButtonHit");
        const fortsButton = this.addHitArea(192, 196, "fortsButtonHit");

        // tracks
        const tracks = this.add.image(180, 402, "tracks");
        this.tracks = [tracks];

        // All interactive events start here
        this.exitButton(pizzaDoor, "up", () => this.game.goToRoom("pizza", -1580));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts", -880));
        this.exitButton(forestButton, "up", () => this.showMessage("plaza", "message10"));
        petShopButton.on("pointerup", () => this.showMessage("plaza", "message1"));
        // All interactive events end here
    }
}
