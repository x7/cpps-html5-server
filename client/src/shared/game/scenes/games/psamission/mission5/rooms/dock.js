import { MissionRoom } from "../../missionRoom.js";

export class DockRoom extends MissionRoom {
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

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");
        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addHitArea(625, 332, "boatButtonHit");

        // tracks
        const tracks = this.add.image(81, 387, "tracks");
        const tracksPart2 = this.add.image(2081, 387, "tracksPart2");
        const tracksPart3 = this.add.image(4081, 387, "tracksPart3");
        const tracksPart4 = this.add.image(6081, 387, "tracksPart4");
        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        // Creating animations ends here

        this.tracks = [tracks, tracksPart2, tracksPart3, tracksPart4];
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1910));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -670));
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
