import { MissionRoom } from "../../missionRoom.js";

export class DockRoom extends MissionRoom {
    create() {
        this.width = 3140;
        this.loops = true;

        // dockBackground
        this.add.image(-11, 20, "dockBackground");
        this.add.image(3989, 20, "dockBackgroundPart2");

        // boat
        this.addLoop(640, 348, "boat", 80);

        // dockFront
        this.add.image(-10, 80, "dockFront");
        this.add.image(3990, 80, "dockFrontPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // town
        this.add.image(1939, 199, "town");

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");
        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addHitArea(625, 332, "boatButtonHit");

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(beachButton, "up", () => this.showMessage("skiVillage", "message7"));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        this.exitButton(boatButton, "up", () => this.showMessage("dock", "message1"));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        // All interactive events end here
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }
}
