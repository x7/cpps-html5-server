import { Mission7Room } from "../mission7Room.js";

const LIFT_START = 320;

export class SkiVillageRoom extends Mission7Room {
    create() {
        this.width = 3375;
        this.loops = true;
        this.anchors = {
            snowman: [
                { frame: 2, x: 221, y: 473 },
                { frame: 3, x: -437, y: 399 },
                { frame: 4, x: 221, y: 473 },
                { frame: 5, x: -437, y: 399 },
                { frame: 6, x: 225, y: 453 },
                { frame: 8, x: -437, y: 399 },
                { frame: 9, x: 189, y: 453 },
                { frame: 10, x: -437, y: 399 },
                { frame: 11, x: 221, y: 473 },
                { frame: 12, x: -437, y: 399 },
                { frame: 13, x: 225, y: 453 },
                { frame: 14, x: -437, y: 399 }
            ]
        };

        // skivillageBackground
        this.add.image(-41, 0, "skivillageBackground");
        this.add.image(3959, 0, "skivillageBackgroundPart2");

        const lodgeDoor = this.addButton("lodgeDoor", [3014, 251], [3015, 245], [3003, 237]);

        // tourBooth
        this.add.image(0, 25, "tourBooth");
        this.add.image(4000, 25, "tourBoothPart2");

        // sportShop
        this.add.image(3337, -4, "sportShop");

        const sportShopDoor = this.addButton("sportShopDoor", [3543, 313], [3554, 314], [3544, 314]);

        // sportShopSign
        this.add.image(3518, 198, "sportShopSign");

        // village
        this.add.image(-1485, 70, "village");
        this.add.image(2515, 70, "villagePart2");

        // villagePart3
        this.add.image(6515, 70, "villagePart3");

        // tubes
        const tubes = this.add.sprite(3588, 363, "tubes/0001");

        const tubesButton = this.addHitArea(3639, 470, "tubesButtonHit");
        const snowButton = this.addHitArea(14, 554, "snowButtonHit");
        snowButton.setScale(2);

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

        // snowmanBuilders
        const snowmanBuilders = this.add.sprite(-527, 303, "snowmanBuilders/0001/0001");
        const snowmanBuildersPart2 = this.add.sprite(-527, 303, "snowmanBuildersPart2/0001/0001");

        // snowmanBuildersPart3
        const snowmanBuildersPart3 = this.add.sprite(-527, 303, "snowmanBuildersPart3/0001/0001");

        // snowmanBuildersPart4
        const snowmanBuildersPart4 = this.add.sprite(-527, 303, "snowmanBuildersPart4/0001/0001");
        const buildersButton = this.addZone(112, 390, 237, 344);

        // Creating animations starts here
        this.createSequence("tubes", 2, 34, { rewind: true });
        this.createPoses("snowmanBuilders", 75, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
        // Creating animations ends here

        snowmanBuilders.labels = {
            start: 1, complaining: 2, explaining: 3, doubting: 4, lecturing: 5, staring: 6, accusing: 7, insisting: 8,
            asking: 9, answering: 10, demanding: 11, revealing: 12, pondering: 13, answering2: 14, start2: 15
        };
        this.characters = { snowman: snowmanBuilders };
        this.followFrames(snowmanBuilders, snowmanBuildersPart2, snowmanBuildersPart3, snowmanBuildersPart4);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);

        // All interactive events start here
        this.addSnow(snowButton);
        buildersButton.on("pointerup", () => {
            const { snowmanChat } = this.state;
            this.state.snowmanChat = true;
            this.scrollTo(-2980);
            this.startDialog("snowman", snowmanChat ? 2 : 1);
        });

        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(lodgeDoor, "up", () => this.showMessage("skiVillage", "message2"));
        this.exitButton(sportShopDoor, "up", () => this.game.goToRoom("sportshop", -1460));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(skiLiftButton, "up", () => this.showMessage("skiVillage", "message1"));
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -3140));
        this.exitButton(mountainButton, "up", () => this.showMessage("skiVillage", "message3"));
        skiHillButton.on("pointerup", () => this.showMessage("skiVillage", "message4"));
        // All interactive events end here

        this.goto(snowmanBuilders, this.state.snowmanChat ? "start2" : "start");
    }
}
