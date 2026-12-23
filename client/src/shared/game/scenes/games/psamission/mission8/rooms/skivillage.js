import { Mission8Room } from "../mission8Room.js";

const LIFT_START = 320;

export class SkiVillageRoom extends Mission8Room {
    create() {
        this.width = 3375;
        this.loops = true;

        // skivillageBackground
        this.add.image(-1485, -4, "skivillageBackground");
        this.add.image(2515, -4, "skivillageBackgroundPart2");

        // skivillageBackgroundPart3
        this.add.image(6515, -4, "skivillageBackgroundPart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");

        // chair1
        this.addLoop(1393, 37, "chair1", 340, LIFT_START);

        // chair2
        this.addLoop(2246, 180, "chair2", 340, LIFT_START);

        // beltBack
        this.addLoop(2045, 281, "beltBack", 340, LIFT_START);

        // skiLift
        this.add.image(1407, 36, "skiLift");

        // belt
        this.addLoop(2052, 285, "belt", 340, LIFT_START);

        // chair3
        this.addLoop(1389, 40, "chair3", 340, LIFT_START);

        // chair4
        this.addLoop(1859, 188, "chair4", 340, LIFT_START);

        // wheel
        this.add.image(1761, 110, "wheel");

        const beachButton = this.addHitArea(241, 222, "beachButtonHit");
        const skiLiftButton = this.addHitArea(2404, 183, "skiLiftButtonHit");
        const dockButton = this.addHitArea(4849, 338, "dockButtonHit");
        const mountainButton = this.addHitArea(1307, 18, "mountainButtonHit");
        const skiHillButton = this.addHitArea(2062, 273, "skiHillButtonHit");

        const lodgeDoor = this.addButton("lodgeDoor", [3013, 251], [3015, 245], [3002, 237]);

        const sportShopDoor = this.addButton("sportShopDoor", [3542, 313], [3553, 314], [3544, 314]);

        const starfishButton = this.addHitArea(52, 448, "starfishButtonHit");
        const windowsButton = this.addHitArea(3544, -6, "windowsButtonHit");

        // Creating animations starts here
        this.createSequence("tubes", 2, 34, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(lodgeDoor, "up", () => this.showMessage("skiVillage", "message2"));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -1110));
        this.exitButton(skiLiftButton, "up", () => this.showMessage("skiVillage", "message1"));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3140));
        this.exitButton(mountainButton, "up", () => this.showMessage("skiVillage", "message3"));
        skiHillButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        starfishButton.on("pointerup", () => this.showMessage("skiVillage", "message5"));
        windowsButton.on("pointerup", () => this.showMessage("skiVillage", "message6"));
        // All interactive events end here
    }
}
