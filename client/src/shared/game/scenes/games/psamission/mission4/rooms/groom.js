import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class GRoom extends MissionRoom {
    create() {
        this.width = 3140;
        this.loops = true;

        // groomBackground
        this.add.image(0, -32, "groomBackground");
        this.add.image(4000, -32, "groomBackgroundPart2");

        // lavaLamp1
        this.addLoop(4470, 357, "lavaLamp1", 207);

        // lavaLamp2
        this.addLoop(4474, 324, "lavaLamp2", 204);

        // lavaLamp3
        this.addLoop(4473, 284, "lavaLamp3", 349);

        // lavaLamp4
        this.addLoop(4457, 261, "lavaLamp4", 509);

        // lavaLamp5
        this.addLoop(4489, 257, "lavaLamp5", 720);

        // computerDesk
        this.add.image(3183, -2, "computerDesk");

        // bin
        const bin = this.add.sprite(4573, 400, "bin/0001");

        const binButton = this.addHitArea(4571, 421, "binButtonHit");

        // windowWall
        this.add.image(4556, 139, "windowWall");

        // globe
        const globe = this.add.sprite(5592, 294, "globe/0001");

        const globeButton = this.addHitArea(5588, 286, "globeButtonHit");

        // aquariumWall
        this.add.image(18, -5, "aquariumWall");
        this.add.image(4018, -5, "aquariumWallPart2");

        // fish
        this.addLoop(83, 324, "fish", 349);

        // furniture
        this.add.image(18, 17, "furniture");
        this.add.image(4018, 17, "furniturePart2");

        const computerButton = this.addHitArea(3754, 233, "computerButtonHit");

        // exitDoorOver
        const exitDoorOver = this.add.image(2816, 256, "exitDoorOver");
        const exitDoor = this.addHitArea(2789, 159, "exitDoorHit");
        const windowButton = this.addHitArea(4929, 127, "windowButtonHit");
        const windowButton2 = this.addHitArea(5733, 127, "windowButton2Hit");
        const pinsButton = this.addHitArea(2002, 77, "pinsButtonHit");
        const booksButton = this.addHitArea(3204, 329, "booksButtonHit");
        const monitorButton = this.addHitArea(3515, 88, "monitorButtonHit");
        const monitorButton2 = this.addHitArea(3829, 62, "monitorButton2Hit");
        const monitorButton3 = this.addHitArea(4149, 77, "monitorButton3Hit");
        const lavaLampButton = this.addHitArea(4467, 249, "lavaLampButtonHit");
        const radiatorButton = this.addHitArea(4891, 409, "radiatorButtonHit");
        const vacuumButton = this.addHitArea(5239, 340, "vacuumButtonHit");
        const mobileButton = this.addHitArea(5337, 49, "mobileButtonHit");
        const blueprintsButton = this.addHitArea(5479, 340, "blueprintsButtonHit");
        const starsButton = this.addHitArea(6043, 119, "starsButtonHit");
        const suitcaseButton = this.addHitArea(6043, 447, "suitcaseButtonHit");
        const suppliesButton = this.addHitArea(58, 98, "suppliesButtonHit");
        const aquariumButton = this.addHitArea(22, 270, "aquariumButtonHit");
        const periodicTableButton = this.addHitArea(544, 51, "periodicTableButtonHit");
        const microscopeButton = this.addHitArea(570, 342, "microscopeButtonHit");
        const postersButton = this.addHitArea(1126, 77, "postersButtonHit");
        const clockButton = this.addHitArea(1594, 102, "clockButtonHit");
        const couchButton = this.addHitArea(1356, 316, "couchButtonHit");
        const foxButton = this.addHitArea(1814, 301, "foxButtonHit");
        const snailButton = this.addHitArea(2034, 395, "snailButtonHit");
        const pigButton = this.addHitArea(2194, 407, "pigButtonHit");
        const teaButton = this.addHitArea(2332, 423, "teaButtonHit");
        const coatsButton = this.addHitArea(2579, 220, "coatsButtonHit");

        // tripod
        const tripod = this.add.sprite(5772, 214, "tripod/0001");

        // Creating animations starts here
        this.createSequence("globe", 2, 55, { rewind: true });
        // Creating animations ends here

        const tripodButton = this.addZone(5795, 322, 210, 314);
        this.tripod = tripod;
        this.showOnFrames(tripod, tripodButton, 2);

        // Setting all interactives sprites starts here
        this.makeClickable(tripod);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.showOnHover(exitDoor, exitDoorOver);
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        globeButton.on("pointerup", () => this.play(globe, 2));
        tripod.on("pointerup", () => this.useTripod());
        tripodButton.on("pointerup", () => this.useTripod());
        computerButton.on("pointerup", () => this.showMessage("gRoom", "message5"));
        windowButton.on("pointerup", () => this.showMessage("gRoom", "message6"));
        windowButton2.on("pointerup", () => this.showMessage("gRoom", "message6"));
        pinsButton.on("pointerup", () => this.showMessage("gRoom", "message7"));
        booksButton.on("pointerup", () => this.showMessage("gRoom", "message8"));
        monitorButton.on("pointerup", () => this.showMessage("gRoom", "message9"));
        monitorButton2.on("pointerup", () => this.showMessage("gRoom", "message9"));
        monitorButton3.on("pointerup", () => this.showMessage("gRoom", "message9"));
        lavaLampButton.on("pointerup", () => this.showMessage("gRoom", "message10"));
        radiatorButton.on("pointerup", () => this.showMessage("gRoom", "message11"));
        vacuumButton.on("pointerup", () => this.showMessage("gRoom", "message12"));
        mobileButton.on("pointerup", () => this.showMessage("gRoom", "message13"));
        blueprintsButton.on("pointerup", () => this.showMessage("gRoom", "message14"));
        starsButton.on("pointerup", () => this.showMessage("gRoom", "message15"));
        suitcaseButton.on("pointerup", () => this.showMessage("gRoom", "message16"));
        suppliesButton.on("pointerup", () => this.showMessage("gRoom", "message17"));
        aquariumButton.on("pointerup", () => this.showMessage("gRoom", "message18"));
        periodicTableButton.on("pointerup", () => this.showMessage("gRoom", "message19"));
        microscopeButton.on("pointerup", () => this.showMessage("gRoom", "message20"));
        postersButton.on("pointerup", () => this.showMessage("gRoom", "message21"));
        clockButton.on("pointerup", () => this.showMessage("gRoom", "message22"));
        couchButton.on("pointerup", () => this.showMessage("gRoom", "message23"));
        foxButton.on("pointerup", () => this.showMessage("gRoom", "message24"));
        snailButton.on("pointerup", () => this.showMessage("gRoom", "message25"));
        pigButton.on("pointerup", () => this.showMessage("gRoom", "message26"));
        teaButton.on("pointerup", () => this.showMessage("gRoom", "message27"));
        coatsButton.on("pointerup", () => this.showMessage("gRoom", "message28"));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("sportshop", -3070));
        // All interactive events end here

        this.goto(tripod, this.state.telescopeInGRoom ? 1 : 2);
    }

    useTripod() {
        const { game, state } = this;
        if(this.emptyHanded && state.telescopeInGRoom) {
            game.goToRoom("telescope");
            return;
        }

        this.heldAction("gRoom", {
            [ITEMS.nothing]: "message1",
            [ITEMS.wrench]: state.telescopeInGRoom ? "message3" : "message2",
            [ITEMS.telescope]: () => this.placeTelescope()
        }, "message2");
    }

    placeTelescope() {
        this.game.heldItem = ITEMS.nothing;
        this.state.telescopeInGRoom = true;
        this.playSound("pop", 1, 80);
        this.goto(this.tripod, 1);
        this.showMessage("gRoom", "message4");
    }
}
