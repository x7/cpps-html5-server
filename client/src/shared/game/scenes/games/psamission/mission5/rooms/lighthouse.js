import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class LightHouseRoom extends MissionRoom {
    create() {
        this.width = 2800;
        this.loops = true;
        this.anchors = {
            scaredPengs: [
                { frame: 2, x: 3934, y: 288 },
                { frame: 4, x: 4128, y: 332 },
                { frame: 5, x: 4164, y: 354 },
                { frame: 6, x: 3929, y: 290 },
                { frame: 7, x: 3893, y: 334 },
                { frame: 9, x: 4163, y: 381 }
            ]
        };

        // lighthouseBackground
        this.add.image(0, 0, "lighthouseBackground");
        this.add.image(4000, 0, "lighthouseBackgroundPart2");

        const exitDoor = this.addButton("exitDoor", [1603, 215], [1610, 220], [1610, 220]);

        // stage
        this.add.image(13, 33, "stage");

        // piano
        const piano = this.add.sprite(580, 434, "piano/0001");

        const pianoButton = this.addHitArea(577, 429, "pianoButtonHit");

        // pianoBench
        this.add.image(476, 604, "pianoBench");

        // guitar
        const guitar = this.add.sprite(304, 155, "guitar/0001");

        const guitarButton = this.addHitArea(457, 196, "guitarButtonHit");

        // lighthouseFront
        this.add.image(24, -110, "lighthouseFront");
        this.add.image(4024, -110, "lighthouseFrontPart2");

        // rope
        const rope = this.add.image(4995, 486, "rope");

        const ropeButton = this.addHitArea(5115, 489, "ropeButtonHit");

        // cymbal
        const cymbal = this.add.sprite(1191, 222, "cymbal/0001");

        const cymbalButton = this.addHitArea(1194, 220, "cymbalButtonHit");

        // cymbal2
        const cymbal2 = this.add.sprite(910, 211, "cymbal2/0001");

        const cymbal2Button = this.addHitArea(909, 208, "cymbal2ButtonHit");

        // tomTom
        const tomTom = this.add.sprite(998, 207, "tomTom/0001");

        const tomTomButton = this.addHitArea(999, 199, "tomTomButtonHit");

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
        const wallRopeButton = this.addHitArea(2191, 567, "wallRopeButtonHit");
        const wallRopeButton2 = this.addHitArea(2664, 621, "wallRopeButton2Hit");
        const gearButton = this.addHitArea(4255, 79, "gearButtonHit");

        // bassDrum
        const bassDrum = this.add.sprite(1019, 266, "bassDrum/0001");

        const bassDrumButton = this.addHitArea(1016, 266, "bassDrumButtonHit");
        const stairsButton = this.addHitArea(3002, -28, "stairsButtonHit");
        const netButton = this.addHitArea(2476, 428, "netButtonHit");

        // scaredPengs
        const scaredPengs = this.add.sprite(3775, 192, "scaredPengs/0001");

        const scaredPengsButton = this.addHitArea(3795, 187, "scaredPengsButtonHit");

        // tracks
        const tracks = this.add.image(1480, -222, "tracks");
        const tracksPart2 = this.add.image(3480, -222, "tracksPart2");
        // Creating animations starts here
        this.createAnimation("scaredPengs/0002", 75);
        this.createAnimation("scaredPengs/0005", 75);
        this.createAnimation("scaredPengs/0006", 75);
        this.createAnimation("scaredPengs/0007", 75);
        this.createAnimation("scaredPengs/0009", 75);
        this.createSequence("piano", 2, 40, { rewind: true });
        this.createSequence("guitar", 2, 15, { rewind: true });
        this.createSequence("cymbal", 2, 30, { rewind: true });
        this.createSequence("cymbal2", 2, 30, { rewind: true });
        this.createSequence("tomTom", 2, 10, { rewind: true });
        this.createSequence("tomTom2", 2, 6, { rewind: true });
        this.createSequence("hiHat", 2, 6, { rewind: true });
        this.createSequence("floorDrum", 2, 6, { rewind: true });
        this.createSequence("bassDrum", 2, 6, { rewind: true });
        // Creating animations ends here

        scaredPengs.labels = { start: 1, redTalking: 2, default1: 3, yellowTalking: 4, yellowArguing: 5, redArguing: 6, scared: 7, default3: 8, yellowReplying: 9 };
        this.characters = { scaredPengs: scaredPengs };
        this.tracks = [tracks, tracksPart2];
        this.showOnFrames(scaredPengs, scaredPengsButton, 1);
        this.soundOnFrames(piano, "piano", 4);
        this.soundOnFrames(guitar, "guitar", 2);
        this.soundOnFrames(cymbal, "cymbal", 2);
        this.soundOnFrames(cymbal2, "cymbal2", 2);
        this.soundOnFrames(tomTom, "tomTom", 2);
        this.soundOnFrames(tomTom2, "tomTom2", 2);
        this.soundOnFrames(hiHat, "hiHat", 2);
        this.soundOnFrames(floorDrum, "floorDrum", 2);
        this.soundOnFrames(bassDrum, "bassDrum", 2);

        // All interactive events start here
        pianoButton.on("pointerup", () => this.play(piano, 2));
        guitarButton.on("pointerover", () => this.play(guitar, 2));
        cymbalButton.on("pointerup", () => this.play(cymbal, 2));
        cymbal2Button.on("pointerup", () => this.play(cymbal2, 2));
        tomTomButton.on("pointerup", () => this.play(tomTom, 2));
        tomTom2Button.on("pointerup", () => this.play(tomTom2, 2));
        hiHatButton.on("pointerup", () => this.play(hiHat, 2));
        floorDrumButton.on("pointerup", () => this.play(floorDrum, 2));
        bassDrumButton.on("pointerup", () => this.play(bassDrum, 2));

        ropeButton.on("pointerup", () => {
            if(this.emptyHanded) {
                this.takeItem(ITEMS.rope, "haveRope", rope, ropeButton);
            }
        });

        netButton.on("pointerup", () => {
            if(this.state.haveNet) {
                this.showMessage("lighthouse", "message6");
                return;
            }

            this.takeItem(ITEMS.net, "haveNet");
        });

        scaredPengsButton.on("pointerup", () => {
            this.scrollTo(-1700);
            this.startDialog("scaredPengs", this.pickLine());
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("beach", -370));
        this.exitButton(stairsButton, "up", () => this.game.goToRoom("beacon"));
        bottleButton.on("pointerup", () => this.showMessage("lighthouse", "message1"));
        wallRopeButton.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wallRopeButton2.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wheelButton.on("pointerup", () => this.showMessage("lighthouse", "message3"));
        fishButton.on("pointerup", () => this.showMessage("lighthouse", "message4"));
        gearButton.on("pointerup", () => this.showMessage("lighthouse", "message5"));
        // All interactive events end here

        this.showObjects([rope, ropeButton], !this.state.haveRope);
        scaredPengs.visible = !this.state.haveTracking;
        this.goto(scaredPengs, "start");
    }

    pickLine() {
        const { checkBeacon, stoppedArguing } = this.state;
        if(checkBeacon) {
            return 3;
        }

        return stoppedArguing ? 4 : 1;
    }
}
