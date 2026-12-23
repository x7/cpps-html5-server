import { Mission11Room } from "../mission11Room.js";

export class DockRoom extends Mission11Room {
    create() {
        this.width = 3140;
        this.loops = true;

        // dockBackground
        this.add.image(-2, 20, "dockBackground");
        this.add.image(3998, 20, "dockBackgroundPart2");

        // boat
        this.addLoop(640, 348, "boat", 80);

        // dockFront
        this.add.image(0, 80, "dockFront");
        this.add.image(4000, 80, "dockFrontPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // town
        this.add.image(1939, 199, "town");

        // water
        const water = this.add.sprite(5489, 131, "water/0001");

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");
        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addZone(625, 332, 476, 210);
        const waterButton = this.addZone(5241, 361, 1232, 103);

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        this.createAnimation("water/0002", 60, 0);
        // Creating animations ends here

        water.labels = { still: 1, filling: 2 };
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        boatButton.on("pointerup", () => this.showMessage("dock", "message1"));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        // All interactive events end here

        this.setUpWater(water, waterButton, -2490);
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }
}
