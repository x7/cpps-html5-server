import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class AuntArcticRoom extends MissionRoom {
    create() {
        this.width = 1374;
        this.anchors = {
            aunt: [
                { frame: 2, x: 987, y: 327 },
                { frame: 3, x: 1043, y: 325 },
                { frame: 4, x: 1015, y: 325 },
                { frame: 5, x: 985, y: 329 },
                { frame: 7, x: 1005, y: 355 },
                { frame: 9, x: 987, y: 355 },
                { frame: 10, x: 987, y: 337 },
                { frame: 12, x: 987, y: 359 }
            ]
        };

        // auntarcticBackground
        this.add.image(-1, 20, "auntarcticBackground");

        // globe
        const globe = this.add.sprite(577, 252, "globe/0001");
        const globeButton = this.addHitArea(573, 246, "globeButtonHit");

        // auntarcticLayer9
        this.add.image(219, 415, "auntarcticLayer9");

        // recyclingBin
        const recyclingBin = this.add.sprite(401, 393, "recyclingBin/0001");
        const binOpenButton = this.addHitArea(444, 431, "binOpenButtonHit");
        const binCloseButton = this.addHitArea(444, 431, "binCloseButtonHit");

        // auntarcticLayer12
        this.add.image(2151, 586, "auntarcticLayer12");

        const doorBtn = this.addHitArea(134, 197, "doorBtnHit");

        // aunt
        const aunt = this.add.sprite(796, 221, "aunt/0001");
        aunt.labels = { start1: 1, default1: 2, panicking: 3, thinking: 4, pleading: 5, holdingPictures: 7, start2: 8, hugging: 9, confused: 10, laughing: 11, end: 12 };
        const auntButton = this.addHitArea(817, 210, "auntButtonHit");
        const auntPicturesButton = this.addHitArea(828, 239, "auntPicturesButtonHit");

        // windowBlind
        const windowBlind = this.add.sprite(1646, 224, "windowBlind/0001");
        const blindOpenButton = this.addHitArea(1787, 95, "blindOpenButtonHit");
        const blindCloseButton = this.addHitArea(1787, 95, "blindCloseButtonHit");
        const cameraBagButton = this.addHitArea(2158, 583, "cameraBagButtonHit");

        // pinkPuffle
        const pinkPuffle = this.add.sprite(1652, 443, "pinkPuffle/0001");
        const pinkPuffleButton = this.addHitArea(1675, 506, "pinkPuffleButtonHit");
        const pinkPuffleCombButton = this.addHitArea(1675, 506, "pinkPuffleCombButtonHit");

        // bluePuffle
        const bluePuffle = this.add.sprite(1846, 570, "bluePuffle/0001");
        const bluePuffleButton = this.addHitArea(1864, 598, "bluePuffleButtonHit");
        const bluePuffleCombButton = this.addHitArea(1847, 601, "bluePuffleCombButtonHit");

        // blackPuffle
        const blackPuffle = this.add.sprite(1973, 395, "blackPuffle/0001");
        const blackPuffleButton = this.addHitArea(1987, 415, "blackPuffleButtonHit");
        const blackPuffleCombButton = this.addHitArea(1977, 414, "blackPuffleCombButtonHit");

        // auntarcticLayer42
        this.add.image(2238, 525, "auntarcticLayer42");

        // toyBox
        const toyBox = this.add.sprite(1936, 649, "toyBox/0001");
        const toyBoxButton = this.addHitArea(2003, 646, "toyBoxButtonHit");

        // Creating animations starts here
        this.createSequence("globe", 2, 70, { rewind: true });
        this.createSequence("pinkPuffle", 2, 71, { rewind: true });
        this.createSequence("bluePuffle", 2, 52, { rewind: true });
        this.createSequence("blackPuffle", 2, 48, { rewind: true });
        this.createSequence("toyBox", 2, 18, { rewind: true });
        // Creating animations ends here

        this.characters.aunt = aunt;
        this.showOnFrames(recyclingBin, binOpenButton, 1, 3);
        this.showOnFrames(recyclingBin, binCloseButton, 4);
        this.showOnFrames(aunt, auntButton, 1);
        this.showOnFrames(aunt, auntPicturesButton, 8);
        this.showOnFrames(windowBlind, blindOpenButton, 1);
        this.showOnFrames(windowBlind, blindCloseButton, 2);
        this.showOnFrames(pinkPuffle, pinkPuffleButton, 1);
        this.showOnFrames(pinkPuffle, pinkPuffleCombButton, 2, 71);
        this.showOnFrames(bluePuffle, bluePuffleButton, 1);
        this.showOnFrames(bluePuffle, bluePuffleCombButton, 2, 52);
        this.showOnFrames(blackPuffle, blackPuffleButton, 1);
        this.showOnFrames(blackPuffle, blackPuffleCombButton, 2, 48);
        this.showOnFrames(toyBox, toyBoxButton, 1);
        this.soundOnFrames(toyBox, "boing", 2);
        this.onFrame(aunt, 12, () => this.game.goToRoom("conclusion"));

        // All interactive events start here
        globeButton.on("pointerup", () => this.play(globe, 2));

        binOpenButton.on("pointerup", () => {
            this.playSound("paper");
            this.nextFrame(recyclingBin);
        });

        binCloseButton.on("pointerup", () => {
            this.playSound("paper");
            this.goto(recyclingBin, 1);
        });

        doorBtn.on("pointerup", () => {
            if(!this.state.auntConvo1) {
                this.showMessage("auntarctic", "message1");
                return;
            }

            this.game.shell.map.open();
        });

        auntButton.on("pointerup", () => this.talkToAunt());

        auntPicturesButton.on("pointerup", () => {
            this.startDialog("aunt", 6);
            this.scrollTo(-200);
        });

        blindOpenButton.on("pointerup", () => {
            this.nextFrame(windowBlind);
            this.playSound("switch");
        });

        blindCloseButton.on("pointerup", () => {
            this.prevFrame(windowBlind);
            this.playSound("switch");
        });

        cameraBagButton.on("pointerup", () => {
            if(this.state.auntArcticMode < 2) {
                this.showMessage("auntarctic", "message2");
            }
        });

        this.bindPuffle(pinkPuffle, pinkPuffleButton, pinkPuffleCombButton);
        this.bindPuffle(bluePuffle, bluePuffleButton, bluePuffleCombButton);
        this.bindPuffle(blackPuffle, blackPuffleButton, blackPuffleCombButton);

        toyBoxButton.on("pointerover", () => this.play(toyBox, 2));
        // All interactive events end here
    }

    enter() {
        super.enter();
        if(this.state.auntArcticMode === 2) {
            this.startDialog("aunt", 7);
            this.scrollTo(-200);

            return;
        }

        if(this.state.spyGavePictures) {
            this.goto(this.characters.aunt, "start2");
        }
    }

    bindPuffle(puffle, button, comb) {
        button.on("pointerover", () => {
            this.playSound("puffle1");
            this.play(puffle, 2);
        });

        comb.on("pointerup", () => {
            if(this.holding(ITEMS.comb)) {
                this.showMessage("auntarctic", "message3");
            }
        });
    }

    talkToAunt() {
        if(this.holding(ITEMS.pictures)) {
            this.game.heldItem = ITEMS.nothing;
            this.startDialog("aunt", 6);
            this.state.spyGavePictures = true;
            this.scrollTo(-200);

            return;
        }

        this.startDialog("aunt", this.state.auntConvo1 ? 5 : 1);
        this.scrollTo(-200);
    }
}
