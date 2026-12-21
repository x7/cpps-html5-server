import { MissionRoom } from "../../missionRoom.js";

export class SkiVillageRoom extends MissionRoom {
    create() {
        this.width = 3375;
        this.loops = true;

        // skivillageBackground
        this.add.image(-41, 0, "skivillageBackground");
        this.add.image(3959, 0, "skivillageBackgroundPart2");

        const lodgeDoor = this.addButton("lodgeDoor", [3014, 251], [3015, 245], [3003, 237]);

        // village
        this.add.image(0, 25, "village");
        this.add.image(4000, 25, "villagePart2");

        // sportShop
        this.add.image(3337, -4, "sportShop");

        const sportShopDoor = this.addButton("sportShopDoor", [3543, 313], [3554, 314], [3544, 314]);

        // skiHill
        this.add.image(-1485, 70, "skiHill");
        this.add.image(2515, 70, "skiHillPart2");
        this.add.image(6515, 70, "skiHillPart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");

        // chair1
        this.addLoop(1393, 37, "chair1", 340);

        // chair2
        this.addLoop(2246, 180, "chair2", 340);

        // beltBack
        this.addLoop(2045, 281, "beltBack", 340);

        // skiLift
        this.add.image(1407, 36, "skiLift");

        // belt
        this.addLoop(2052, 285, "belt", 340);

        // chair3
        this.addLoop(1389, 40, "chair3", 340);

        // chair4
        this.addLoop(1859, 188, "chair4", 340);

        // wheel
        this.add.image(1761, 110, "wheel");

        const beachButton = this.addHitArea(241, 222, "beachButtonHit");
        const skiLiftButton = this.addHitArea(2404, 183, "skiLiftButtonHit");
        const dockButton = this.addHitArea(4849, 338, "dockButtonHit");
        const mountainButton = this.addHitArea(1421, 111, "mountainButtonHit");
        const skiHillButton = this.addHitArea(2062, 273, "skiHillButtonHit");

        // tracks
        const tracks = this.add.image(539, 533, "tracks");
        const tracksPart2 = this.add.image(2539, 533, "tracksPart2");
        const tracksPart4 = this.add.image(6539, 533, "tracksPart4");
        // Creating animations starts here
        this.createSequence("tubes", 2, 34, { rewind: true });
        // Creating animations ends here

        this.tracks = [tracks, tracksPart2, tracksPart4];
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -310));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -180));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -670));
        this.exitButton(skiLiftButton, "up", () => this.showMessage("skiVillage", "message1"));
        this.exitButton(mountainButton, "up", () => this.showMessage("skiVillage", "message2"));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        skiHillButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        // All interactive events end here
    }
}
