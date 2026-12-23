import { Mission10Room } from "../mission10Room.js";

const LIFT_START = 320;

export class SkiVillageRoom extends Mission10Room {
    create() {
        this.width = 3375;
        this.loops = true;

        // skivillageBackground
        this.add.image(-41, -4, "skivillageBackground");
        this.add.image(3959, -4, "skivillageBackgroundPart2");

        // farDock
        const farDock = this.add.sprite(4976, 475, "farDock/0001");

        // hills
        this.add.image(-1485, 70, "hills");
        this.add.image(2515, 70, "hillsPart2");

        // hillsPart3
        this.add.image(6515, 70, "hillsPart3");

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

        const starfishButton = this.addHitArea(58, 451, "starfishButtonHit");
        const officeWindow1 = this.addHitArea(3564, 47, "officeWindow1Hit");
        const officeWindow2 = this.addHitArea(3746, -7, "officeWindow2Hit");
        const officeWindow3 = this.addHitArea(4062, -17, "officeWindow3Hit");

        // Creating animations starts here
        this.createSequence("tubes", 2, 34, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach", -1110));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3140));
        this.exitButton(mountainButton, "up", () => this.showMessage("skiVillage", "message3"));
        this.exitButton(lodgeDoor, "up", () => this.showMessage("skiVillage", "message2"));
        skiHillButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        skiLiftButton.on("pointerup", () => this.showMessage("skiVillage", "message1"));
        starfishButton.on("pointerup", () => this.showMessage("skiVillage", "message5"));
        for(const officeWindow of [officeWindow1, officeWindow2, officeWindow3]) {
            officeWindow.on("pointerup", () => this.showMessage("skiVillage", "message6"));
        }

        // All interactive events end here

        this.goto(farDock, this.state.haveRope ? 2 : 1);
    }
}
