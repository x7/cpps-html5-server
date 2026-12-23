import { setUpInstruments } from "../../lighthouseParts.js";
import { ITEMS } from "../items.js";
import { Mission11Room } from "../mission11Room.js";

export class LightHouseRoom extends Mission11Room {
    create() {
        this.width = 2800;
        this.loops = true;

        // lighthouseBackground
        this.add.image(-3, 0, "lighthouseBackground");
        this.add.image(3997, 0, "lighthouseBackgroundPart2");

        // guitar
        const guitar = this.add.sprite(304, 155, "guitar/0001");

        const guitarButton = this.addHitArea(457, 196, "guitarButtonHit");

        // lighthouseFront
        this.add.image(68, -110, "lighthouseFront");
        this.add.image(4068, -110, "lighthouseFrontPart2");

        // cymbal
        const cymbal = this.add.sprite(1191, 222, "cymbal/0001");

        const cymbalButton = this.addHitArea(1194, 220, "cymbalButtonHit");

        // cymbal2
        const cymbal2 = this.add.sprite(909, 211, "cymbal2/0001");

        const cymbal2Button = this.addHitArea(909, 208, "cymbal2ButtonHit");

        // tomTom
        const tomTom = this.add.sprite(998, 207, "tomTom/0001");

        const tomTomButton = this.addHitArea(999, 199, "tomTomButtonHit");

        // bassDrum
        const bassDrum = this.add.sprite(1019, 266, "bassDrum/0001");

        const bassDrumButton = this.addHitArea(1016, 266, "bassDrumButtonHit");

        // tomTom2
        const tomTom2 = this.add.sprite(1107, 216, "tomTom2/0001");

        const tomTom2Button = this.addHitArea(1116, 208, "tomTom2ButtonHit");

        // hiHat
        const hiHat = this.add.sprite(1160, 319, "hiHat/0001");

        const hiHatButton = this.addHitArea(1156, 300, "hiHatButtonHit");

        // floorDrum
        const floorDrum = this.add.sprite(956, 285, "floorDrum/0001");

        const floorDrumButton = this.addHitArea(957, 287, "floorDrumButtonHit");
        const bottleButton = this.addHitArea(2133, 195, "bottleButtonHit");
        const wheelButton = this.addHitArea(2723, 266, "wheelButtonHit");
        const fishButton = this.addHitArea(3403, 391, "fishButtonHit");
        const ropeButton = this.addHitArea(2191, 567, "ropeButtonHit");
        const ropeButton2 = this.addHitArea(2664, 621, "ropeButton2Hit");
        const suppliesButton = this.addHitArea(4163, 319, "suppliesButtonHit");

        const beachDoor = this.addButton("beachDoor", [1603, 215], [1610, 220], [1610, 220]);

        // crates
        this.add.image(4665, 351, "crates");

        const buoyButton = this.addHitArea(3149, 188, "buoyButtonHit");
        const knotsButton = this.addHitArea(4275, 77, "knotsButtonHit");
        const buoyButton3 = this.addHitArea(4807, 117, "buoyButton3Hit");

        // can
        const can = this.add.sprite(2995, 461, "can/0001");

        // cleaningKit
        const cleaningKit = this.add.sprite(97, 298, "cleaningKit/0001");

        // disc
        const disc = this.add.sprite(661, 677, "disc/0001");

        // piano
        const piano = this.add.sprite(580, 434, "piano/0001");

        const pianoButton = this.addHitArea(596, 477, "pianoButtonHit");

        // pillar
        this.add.image(24, 82, "pillar");

        const buoyButton2 = this.addHitArea(1947, 337, "buoyButton2Hit");
        const stairsButton = this.addHitArea(3002, -28, "stairsButtonHit");
        const netButton = this.addHitArea(2476, 428, "netButtonHit");

        // Creating animations starts here
        this.createSequence("guitar", 2, 15, { rewind: true });
        this.createSequence("cymbal", 2, 30, { rewind: true });
        this.createSequence("cymbal2", 2, 30, { rewind: true });
        this.createSequence("tomTom", 2, 10, { rewind: true });
        this.createSequence("bassDrum", 2, 6, { rewind: true });
        this.createSequence("tomTom2", 2, 6, { rewind: true });
        this.createSequence("hiHat", 2, 6, { rewind: true });
        this.createSequence("floorDrum", 2, 6, { rewind: true });
        this.createSequence("piano", 2, 40, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(piano, "piano", 4);

        // Setting all interactives sprites starts here
        this.makeClickable(can);
        this.makeClickable(cleaningKit);
        this.makeClickable(disc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpInstruments(this, {
            piano, pianoButton, guitar, guitarButton, cymbal, cymbalButton, cymbal2, cymbal2Button, tomTom, tomTomButton,
            tomTom2, tomTom2Button, hiHat, hiHatButton, floorDrum, floorDrumButton, bassDrum, bassDrumButton
        });

        can.on("pointerup", () => this.takeItem(ITEMS.can, "haveCan", can));
        cleaningKit.on("pointerup", () => this.takeItem(ITEMS.cleaningKit, "haveCleaning", cleaningKit));
        disc.on("pointerup", () => this.takeItem(ITEMS.dirtyDisc, "haveDisc", disc));
        this.exitButton(beachDoor, "up", () => this.game.goToRoom("beach", -160));
        this.exitButton(stairsButton, "up", () => this.game.goToRoom("beacon", -100));
        bottleButton.on("pointerup", () => this.showMessage("lighthouse", "message1"));
        ropeButton.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        ropeButton2.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wheelButton.on("pointerup", () => this.showMessage("lighthouse", "message3"));
        fishButton.on("pointerup", () => this.showMessage("lighthouse", "message4"));
        suppliesButton.on("pointerup", () => this.showMessage("lighthouse", "message5"));
        netButton.on("pointerup", () => this.showMessage("lighthouse", "message9"));
        knotsButton.on("pointerup", () => this.showMessage("lighthouse", "message10"));
        buoyButton.on("pointerup", () => this.showMessage("lighthouse", "message8"));
        buoyButton2.on("pointerup", () => this.showMessage("lighthouse", "message8"));
        buoyButton3.on("pointerup", () => this.showMessage("lighthouse", "message8"));
        // All interactive events end here

        const { haveCan, haveCleaning, haveDisc } = this.state;
        can.visible = !haveCan;
        cleaningKit.visible = !haveCleaning;
        disc.visible = !haveDisc;
    }
}
