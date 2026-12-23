import { Mission11Room } from "../mission11Room.js";

export class BeachRoom extends Mission11Room {
    create() {
        this.width = 2800;
        this.loops = true;

        // beachBackground
        this.add.image(-58, -38, "beachBackground");
        this.add.image(3942, -38, "beachBackgroundPart2");

        // water
        const water = this.add.sprite(3684, 32, "water/0001");

        // chair
        this.add.image(3833, 309, "chair");

        // bucket
        const bucket = this.add.sprite(3368, 417, "bucket/0001");

        const skiVillageButton = this.addHitArea(1292, 277, "skiVillageButtonHit");
        const dockButton = this.addHitArea(2402, 223, "dockButtonHit");

        const lighthouseDoor = this.addButton("lighthouseDoor", [784, 253], [784, 253], [788, 249]);

        const buoyButton = this.addHitArea(184, 315, "buoyButtonHit");
        const suppliesButton = this.addHitArea(370, 297, "suppliesButtonHit");
        const netButton = this.addHitArea(322, 491, "netButtonHit");
        const waterButton = this.addZone(3101, 293, 1589, 73);

        // Creating animations starts here
        this.createAnimation("water/0002", 60, 0);
        // Creating animations ends here

        water.labels = { still: 1, filling: 2 };

        // Setting all interactives sprites starts here
        this.makeClickable(bucket);
        // Setting all interactives sprites ends here

        // All interactive events start here
        netButton.on("pointerup", () => this.showMessage("beach", "message1"));
        buoyButton.on("pointerup", () => this.showMessage("beach", "message2"));
        suppliesButton.on("pointerup", () => this.showMessage("beach", "message3"));
        bucket.on("pointerup", () => this.showMessage("beach", "message1"));
        this.exitButton(lighthouseDoor, "up", () => this.game.goToRoom("lighthouse", -250));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -160));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3130));
        // All interactive events end here

        this.setUpWater(water, waterButton, -1620);
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }
}
