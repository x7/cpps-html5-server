import { setUpInstruments } from "../../lighthouseParts.js";
import { ITEMS } from "../items.js";
import { isShopSunk, Mission8Room } from "../mission8Room.js";

export class LightHouseRoom extends Mission8Room {
    create() {
        this.width = 2800;
        this.loops = true;
        this.anchors = { barrelPenguin: [{ frame: 1, x: 4929, y: 522 }], balloonPenguin: [{ frame: 1, x: 761, y: 312 }] };

        // lighthouseBackground
        this.add.image(0, 0, "lighthouseBackground");

        // leak
        const leak = this.addLoop(5046, 180, "leak", 90);
        this.add.image(4000, 0, "lighthouseBackgroundPart2");

        // guitar
        const guitar = this.add.sprite(304, 155, "guitar/0001");

        const guitarButton = this.addHitArea(457, 196, "guitarButtonHit");

        // lighthouseFront
        this.add.image(24, -110, "lighthouseFront");
        this.add.image(4024, -110, "lighthouseFrontPart2");

        const stairsButton = this.addHitArea(3002, -28, "stairsButtonHit");
        const netButton = this.addHitArea(2476, 428, "netButtonHit");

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
        const wallRopeButton = this.addHitArea(2191, 567, "wallRopeButtonHit");
        const wallRopeButton2 = this.addHitArea(2664, 621, "wallRopeButton2Hit");
        const gearButton = this.addHitArea(4269, 41, "gearButtonHit");

        const exitDoor = this.addButton("exitDoor", [1603, 215], [1610, 220], [1610, 220]);

        // barrelPenguin
        const barrelPenguin = this.add.sprite(3898, 356, "barrelPenguin/0001/0001");
        const barrelPenguinPart2 = this.add.sprite(3898, 356, "barrelPenguinPart2/0001/0001");

        // barrelPenguinPart3
        const barrelPenguinPart3 = this.add.sprite(3898, 356, "barrelPenguinPart3/0001/0001");

        // barrelPenguinPart4
        const barrelPenguinPart4 = this.add.sprite(3898, 356, "barrelPenguinPart4/0001/0001");

        // balloonPenguin
        const balloonPenguin = this.add.sprite(162, 17, "balloonPenguin/0001/0001");
        const balloonPenguinPart2 = this.add.sprite(162, 17, "balloonPenguinPart2/0001/0001");

        // balloonPenguinPart3
        const balloonPenguinPart3 = this.add.sprite(162, 17, "balloonPenguinPart3/0001/0001");

        // balloonPenguinPart4
        const balloonPenguinPart4 = this.add.sprite(162, 17, "balloonPenguinPart4/0001/0001");

        // piano
        const piano = this.add.sprite(580, 434, "piano/0001");

        const pianoButton = this.addHitArea(577, 429, "pianoButtonHit");

        // balloonBox
        const balloonBox = this.add.image(508, 404, "balloonBox");

        const barrelsButton = this.addHitArea(3896, 352, "barrelsButtonHit");
        const barrelPenguinButton = this.addZone(4769, 416, 518, 480);
        const clipboardButton = this.addZone(4769, 394, 292, 502);
        const balloonPenguinButton = this.addZone(659, 226, 209, 285);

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
        this.createAnimation("barrelPenguin/0001", 456);
        this.createPoses("barrelPenguin", 700, [2, 4, 7]);
        this.createPoses("barrelPenguin", 248, [3, 5]);
        this.createAnimation("barrelPenguin/0006", 620);
        this.createAnimation("barrelPenguin/0008", 124);
        this.createAnimation("balloonPenguin/0001", 75);
        this.createPoses("balloonPenguin", 76, [2, 4]);
        this.createAnimation("balloonPenguin/0003", 69);
        // Creating animations ends here

        barrelPenguin.labels = {
            start: 1, talking: 2, default1: 3, pointing: 4, default2: 5, start2: 6, planning: 7, clipboardWaiting: 8
        };
        balloonPenguin.labels = { start: 1, talking: 2, notTalking: 3, pointing: 4 };
        this.characters = { barrelPenguin: barrelPenguin, balloonPenguin: balloonPenguin };
        this.followFrames(barrelPenguin, barrelPenguinPart2, barrelPenguinPart3, barrelPenguinPart4);
        this.followFrames(balloonPenguin, balloonPenguinPart2, balloonPenguinPart3, balloonPenguinPart4);
        this.showOnFrames(barrelPenguin, barrelPenguinButton, 1);
        this.showOnFrames(barrelPenguin, clipboardButton, 6);
        this.showOnFrames(balloonPenguin, balloonPenguinButton, 1);
        this.soundOnFrames(piano, "piano", 4);

        this.soundOnFrames(leak, "sodaLeak", 1, 46);

        // Setting all interactives sprites starts here
        this.makeClickable(balloonBox);
        // Setting all interactives sprites ends here

        // All interactive events start here
        setUpInstruments(this, {
            piano, pianoButton, guitar, guitarButton, cymbal, cymbalButton, cymbal2, cymbal2Button, tomTom, tomTomButton,
            tomTom2, tomTom2Button, hiHat, hiHatButton, floorDrum, floorDrumButton, bassDrum, bassDrumButton
        });

        netButton.on("pointerup", () => this.takeNet("lighthouse", "message6"));
        balloonBox.on("pointerup", () => {
            if(!this.state.balloonsAvailable) {
                this.showMessage("lighthouse", "message8");
                return;
            }

            this.takeItem(ITEMS.balloonBox, "gotBalloons", balloonBox);
        });

        barrelsButton.on("pointerup", () => this.takeBarrel());
        barrelPenguinButton.on("pointerup", () => {
            this.chatTo("barrelPenguin", this.state.barrelAvailable ? 2 : 1, -2030);
        });

        clipboardButton.on("pointerup", () => this.chatTo("barrelPenguin", 4, -2030));
        balloonPenguinButton.on("pointerup", () => this.chatTo("balloonPenguin", this.state.gotBalloons ? 2 : 1, -30));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("beach", -160));
        this.exitButton(stairsButton, "up", () => this.showMessage("lighthouse", "message7"));
        bottleButton.on("pointerup", () => this.showMessage("lighthouse", "message1"));
        wallRopeButton.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wallRopeButton2.on("pointerup", () => this.showMessage("lighthouse", "message2"));
        wheelButton.on("pointerup", () => this.showMessage("lighthouse", "message3"));
        fishButton.on("pointerup", () => this.showMessage("lighthouse", "message4"));
        gearButton.on("pointerup", () => this.showMessage("lighthouse", "message5"));
        // All interactive events end here

        const shopSunk = isShopSunk(this.state);
        balloonBox.visible = !this.state.gotBalloons;
        leak.visible = shopSunk;
        this.goto(barrelPenguin, shopSunk ? "start" : "start2");
        this.goto(balloonPenguin, "start");
    }

    takeBarrel() {
        const { state, game } = this;
        if(game.shell.inventory.hasItem(ITEMS.barrel)) {
            this.showMessage("inventory", "message8");
            return;
        }

        if(state.barrelAvailable) {
            game.swapItem(ITEMS.nothing, ITEMS.barrel);
            return;
        }

        this.showMessage("lighthouse", isShopSunk(state) ? "message9" : "message10");
    }
}
