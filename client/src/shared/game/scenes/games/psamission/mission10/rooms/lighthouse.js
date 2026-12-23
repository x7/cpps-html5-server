import { setUpInstruments } from "../../lighthouseParts.js";
import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

export class LightHouseRoom extends Mission10Room {
    create() {
        this.width = 2800;
        this.loops = true;

        // lighthouseBackground
        this.add.image(0, 0, "lighthouseBackground");
        this.add.image(4000, 0, "lighthouseBackgroundPart2");

        // piano
        const piano = this.add.sprite(580, 434, "piano/0001");

        const pianoButton = this.addHitArea(577, 429, "pianoButtonHit");

        // bench
        this.add.image(476, 604, "bench");

        // guitar
        const guitar = this.add.sprite(304, 155, "guitar/0001");

        const guitarButton = this.addHitArea(457, 196, "guitarButtonHit");

        // lighthouseFront
        this.add.image(24, -110, "lighthouseFront");
        this.add.image(4024, -110, "lighthouseFrontPart2");

        // cymbal
        const cymbal = this.add.sprite(1191, 222, "cymbal/0001");

        const cymbalButton = this.addHitArea(1194, 220, "cymbalButtonHit");

        // cymbal2
        const cymbal2 = this.add.sprite(910, 211, "cymbal2/0001");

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
        const suppliesButton = this.addHitArea(4255, 79, "suppliesButtonHit");

        const beachDoor = this.addButton("beachDoor", [1603, 215], [1610, 220], [1610, 220]);

        // barrel
        const barrel = this.add.sprite(4665, 351, "barrel/0001");

        const stairsButton = this.addHitArea(3002, -28, "stairsButtonHit");
        const netButton = this.addHitArea(2476, 428, "netButtonHit");

        // Creating animations starts here
        this.createSequence("piano", 2, 40, { rewind: true });
        this.createSequence("guitar", 2, 15, { rewind: true });
        this.createSequence("cymbal", 2, 30, { rewind: true });
        this.createSequence("cymbal2", 2, 30, { rewind: true });
        this.createSequence("tomTom", 2, 10, { rewind: true });
        this.createSequence("bassDrum", 2, 6, { rewind: true });
        this.createSequence("tomTom2", 2, 6, { rewind: true });
        this.createSequence("hiHat", 2, 6, { rewind: true });
        this.createSequence("floorDrum", 2, 6, { rewind: true });
        // Creating animations ends here

        this.soundOnFrames(piano, "piano", 4);

        // Setting all interactives sprites starts here
        this.makeClickable(barrel);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpInstruments(this, {
            piano, pianoButton, guitar, guitarButton, cymbal, cymbalButton, cymbal2, cymbal2Button, tomTom, tomTomButton,
            tomTom2, tomTom2Button, hiHat, hiHatButton, floorDrum, floorDrumButton, bassDrum, bassDrumButton
        });

        barrel.on("pointerup", () => this.takeItem(ITEMS.creamSoda, "haveBarrel", barrel));
        this.exitButton(beachDoor, "up", () => this.game.goToRoom("beach", -160));
        this.exitButton(stairsButton, "up", () => this.showMessage("lighthouse", "message7"));
        bottleButton.on("pointerup", () => this.showMessage("lighthouse", "message1"));
        ropeButton.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        ropeButton2.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wheelButton.on("pointerup", () => this.showMessage("lighthouse", "message3"));
        fishButton.on("pointerup", () => this.showMessage("lighthouse", "message4"));
        suppliesButton.on("pointerup", () => this.showMessage("lighthouse", "message5"));
        netButton.on("pointerup", () => this.showMessage("beach", "message1"));
        // All interactive events end here

        barrel.visible = !this.state.haveBarrel;
    }
}
