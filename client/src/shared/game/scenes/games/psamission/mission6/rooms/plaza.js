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

        const pizzaDoor = this.addButton("pizzaDoor", [2013, 402], [2013, 402], [2011, 397]);

        const petShopButton = this.addHitArea(901, 439, "petShopButtonHit");
        const stageButton = this.addHitArea(1423, 425, "stageButtonHit");
        const stageButton2 = this.addHitArea(1739, 423, "stageButton2Hit");
        const fortsButton = this.addHitArea(192, 196, "fortsButtonHit");
        // All interactive events start here
        this.exitButton(pizzaDoor, "up", () => this.game.goToRoom("pizza", -1580));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts", -880));
        this.exitButton(forestButton, "up", () => this.showMessage("plaza", "message10"));
        this.exitButton(petShopButton, "up", () => this.showMessage("plaza", "message1"));
        this.exitButton(stageButton, "up", () => this.showMessage("plaza", "message2"));
        this.exitButton(stageButton2, "up", () => this.showMessage("plaza", "message2"));
        // All interactive events end here
    }
}
