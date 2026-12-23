import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class PlazaRoom extends Mission9Room {
    create() {
        this.width = 1520;
        this.anchors = {
            plazaPengs: [
                { frame: 2, x: 1725, y: 519 }, { frame: 4, x: 1517, y: 504 }, { frame: 5, x: 1725, y: 519 },
                { frame: 6, x: 1517, y: 504 }, { frame: 7, x: 1725, y: 519 }, { frame: 8, x: 1517, y: 504 },
                { frame: 9, x: 1725, y: 519 }, { frame: 10, x: 1517, y: 504 }, { frame: 11, x: 1725, y: 519 },
                { frame: 12, x: 1517, y: 504 }, { frame: 13, x: 1725, y: 519 }, { frame: 14, x: 1517, y: 504 },
                { frame: 15, x: 1725, y: 519 }, { frame: 16, x: 1517, y: 504 }, { frame: 19, x: 1725, y: 519 },
                { frame: 20, x: 1517, y: 504 }, { frame: 21, x: 1725, y: 519 }, { frame: 22, x: 1517, y: 504 },
                { frame: 23, x: 1725, y: 519 }, { frame: 24, x: 1517, y: 504 }, { frame: 25, x: 1725, y: 519 },
                { frame: 26, x: 1517, y: 504 }, { frame: 27, x: 1725, y: 519 }, { frame: 28, x: 1517, y: 504 },
                { frame: 29, x: 1725, y: 519 }, { frame: 30, x: 1517, y: 504 }, { frame: 31, x: 1725, y: 519 },
                { frame: 32, x: 1517, y: 504 }, { frame: 34, x: 1725, y: 519 }, { frame: 35, x: 1517, y: 504 },
                { frame: 36, x: 1725, y: 519 }, { frame: 37, x: 1517, y: 504 }, { frame: 41, x: 1725, y: 519 }
            ]
        };

        // plazaBackground
        this.add.image(-14, 0, "plazaBackground");

        // petShop
        this.add.image(405, 422, "petShop");

        // flagPole
        this.add.image(371, 302, "flagPole");

        // orangeFlag
        this.addLoop(337, 310, "orangeFlag", 16);

        // snowFort
        this.add.image(279, 358, "snowFort");

        // plazaFront
        this.add.image(-21, -4, "plazaFront");

        // stage
        this.add.image(1304, 5, "stage");

        // stageLights
        this.addLoop(1373, 123, "stageLights", 16);

        // stageSign
        this.add.image(1378, 135, "stageSign");

        // stageFront
        this.add.image(1396, 156, "stageFront");

        // plazaPengs
        const plazaPengs = this.add.sprite(903, 141, "plazaPengs/0001/0001");
        const plazaPengsPart2 = this.add.sprite(903, 141, "plazaPengsPart2/0001/0001");

        // plazaPengsPart3
        const plazaPengsPart3 = this.add.sprite(903, 141, "plazaPengsPart3/0001/0001");

        // plazaPengsPart4
        const plazaPengsPart4 = this.add.sprite(903, 141, "plazaPengsPart4/0001/0001");

        const forestButton = this.addHitArea(2670, 164, "forestButtonHit");
        const petShopButton = this.addHitArea(901, 439, "petShopButtonHit");
        const stageButton = this.addHitArea(1423, 425, "stageButtonHit");
        const stageButton2 = this.addHitArea(1739, 423, "stageButton2Hit");
        const fortsButton = this.addHitArea(192, 196, "fortsButtonHit");
        const manholeButton = this.addHitArea(1207, 625, "manholeButtonHit");

        const pizzaDoor = this.addButton("pizzaDoor", [2013, 402], [2013, 402], [2011, 397]);
        const pengsButton = this.addZone(1392, 482, 465, 322);
        const stuckPengsButton = this.addZone(1392, 482, 465, 322);
        const freePengsButton = this.addZone(1392, 482, 465, 322);
        const gumButton = this.addZone(1577, 482, 91, 91);
        const gumButton2 = this.addZone(1577, 629, 91, 91);

        // Creating animations starts here
        this.createPoses("plazaPengs", 75, [1, 21, 23, 27, 31, 34, 41]);
        this.createPoses("plazaPengs", 75, [4, 5, 33], 9);
        this.createLoopWithIntro("plazaPengs/0010", 11, 75);
        this.createLoopWithIntro("plazaPengs/0011", 13, 75);
        this.createPoses("plazaPengs", 75, [12, 13, 14, 15], 14);
        this.createPoses("plazaPengs", 75, [18, 20, 22, 24, 26], 22);
        this.createLoopWithIntro("plazaPengs/0007", 29, 75);
        this.createLoopWithIntro("plazaPengs/0028", 39, 75);
        this.createPoses("plazaPengs", 75, [30, 32, 35, 40], 49);
        this.createLoopWithIntro("plazaPengs/0006", 50, 75);
        this.createLoopWithIntro("plazaPengs/0002", 68, 75);
        this.createPoses("plazaPengs", 79, [16, 17, 37, 38, 39]);
        this.createFilm("plazaPengs", 3, 58);
        this.createFilm("plazaPengs", 9, 158);
        this.createLoopWithIntro("plazaPengs/0008", 61, 75);
        this.createPoses("plazaPengs", 75, [19, 25], 18);
        this.createPoses("plazaPengs", 75, [29, 36], 62);
        // Creating animations ends here

        plazaPengs.labels = {
            start: 1, yellowTalk1: 2, bowling: 3, greenTalk1: 4, yellowTalk2: 5, greenTalk2: 6, yellowTalk3: 7, greenTalk3: 8,
            blowingBubble: 9, greenTalk4: 10, yellowTalk4: 11, greenTalk5: 12, yellowTalk5: 13, greenTalk6: 14, yellowTalk6: 15,
            stuckListening: 16, stuck: 17, greenTalk7: 18, yellowTalk7: 19, greenTalk8: 20, yellowTalk8: 21, greenTalk9: 22,
            yellowTalk9: 23, greenTalk10: 24, yellowTalk10: 25, greenTalk11: 26, yellowTalk11: 27, greenTalk12: 28,
            yellowTalk12: 29, greenTalk13: 30, yellowTalk13: 31, greenTalk14: 32, greenTalk15: 33, yellowTalk14: 34,
            greenTalk16: 35, yellowTalk15: 36, freeListening: 37, gettingGum: 38, free: 39, greenTalk17: 40, yellowTalk16: 41,
            gone: 42
        };
        this.followFrames(plazaPengs, plazaPengsPart2, plazaPengsPart3, plazaPengsPart4);
        this.characters = { plazaPengs: plazaPengs };
        this.stageButtons = [stageButton, stageButton2];
        this.showOnFrames(plazaPengs, pengsButton, 1);
        this.showOnFrames(plazaPengs, stuckPengsButton, 17);
        this.showOnFrames(plazaPengs, gumButton, 17);
        this.showOnFrames(plazaPengs, gumButton2, 17);
        this.showOnFrames(plazaPengs, freePengsButton, 39);
        this.soundOnPose(plazaPengs, "bowling", "bowlingHit", 10);
        this.soundOnPose(plazaPengs, "blowingBubble", "bubblePop", 102);
        this.onPoseEnd(plazaPengs, "bowling", 31, () => this.startDialog("plazaPengs", 2));
        this.onPoseEnd(plazaPengs, "blowingBubble", 158, () => {
            this.state.needGum = true;
            this.startDialog("plazaPengs", 3);
        });

        // All interactive events start here
        pengsButton.on("pointerup", () => this.talkTo("plazaPengs", 1, -410));
        stuckPengsButton.on("pointerup", () => this.talkTo("plazaPengs", 6, -410));
        freePengsButton.on("pointerup", () => this.talkTo("plazaPengs", 9, -410));
        gumButton.on("pointerup", () => {
            if(this.emptyHanded) {
                this.playSound("pop", 1, 50);
            }

            this.talkTo("plazaPengs", 7, -410);
        });

        gumButton2.on("pointerup", () => this.talkTo("plazaPengs", 7, -410));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts", -880));
        this.exitButton(forestButton, "up", () => this.game.goToRoom("forest", -1040));
        this.exitButton(petShopButton, "up", () => this.showMessage("plaza", "message1"));
        this.exitButton(pizzaDoor, "up", () => this.showMessage("plaza", "message3"));
        this.exitButton(manholeButton, "up", () => this.showMessage("plaza", "message11"));
        this.stageButtons.forEach((button) => this.exitButton(button, "up", () => this.showMessage("plaza", "message2")));
        // All interactive events end here

        this.placePlazaPengs(plazaPengs);
        this.showObjects(this.stageButtons, this.state.haveGum);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "gettingGum") {
            this.getGum();
        }
    }

    getGum() {
        if(this.game.swapItem(1, ITEMS.gum)) {
            this.state.haveGum = true;
        }

        super.gotoCharacter("plazaPengs", "free");
    }
}
