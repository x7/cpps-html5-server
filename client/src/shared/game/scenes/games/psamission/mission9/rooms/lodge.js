import { setUpLodgeLamp, setUpLodgeMessages } from "../../lodgeParts.js";
import { setClock } from "../../missionClock.js";
import { CHIPS, CHIP_PILES, FULL_CHIP_PILE, ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class LodgeRoom extends Mission9Room {
    create() {
        this.width = 3150;
        this.loops = true;
        this.anchors = {
            lodgePengs: [
                { frame: 2, x: 1844, y: 488 }, { frame: 3, x: 1580, y: 444 }, { frame: 4, x: 1844, y: 488 },
                { frame: 8, x: 1580, y: 444 }, { frame: 11, x: 1844, y: 488 }
            ]
        };

        // lodgeBackground
        this.add.image(0, -20, "lodgeBackground");
        this.add.image(4000, -20, "lodgeBackgroundPart2");

        // tableLamp
        const tableLamp = this.add.sprite(4482, 6, "tableLamp/0001");

        const lampButton2 = this.addHitArea(4523, 177, "lampButton2Hit");
        const lampButton = this.addHitArea(4523, 177, "lampButtonHit");

        // lodgeWall
        this.add.image(4793, -11, "lodgeWall");

        // phone
        const phone = this.add.sprite(5786, 71, "phone/0001");

        const phoneButton = this.addHitArea(5784, 70, "phoneButtonHit");

        // clock
        this.add.image(983, 102, "clock");
        this.add.image(4983, 102, "clockPart2");

        // hourHand
        const hourHand = this.add.image(1107, 238, "hourHand");

        // minuteHand
        const minuteHand = this.add.image(1107, 213, "minuteHand");

        // cuckoo
        const cuckoo = this.add.sprite(1081, 134, "cuckoo/0001");

        // candleHolder
        this.add.image(1551, 168, "candleHolder");

        // wallCandle
        const wallCandle = this.add.sprite(1686, 44, "wallCandle/0001");

        const candleButton = this.addHitArea(1662, 111, "candleButtonHit");

        // fireplaceBack
        this.add.image(3405, 437, "fireplaceBack");

        // fire
        this.addLoop(3417, 386, "fire", 10);

        // fireplaceLogs
        this.add.image(3329, 467, "fireplaceLogs");

        const fishingDoor = this.addButton("fishingDoor", [2467, 59], [2467, 59], [2476, 52]);

        // fishingGear
        this.add.image(2667, 145, "fishingGear");

        // chip6
        const chip6 = this.add.sprite(325, 316, "chip6/0001");

        // chip8
        const chip8 = this.add.sprite(5911, 476, "chip8/0001");

        // chip7
        const chip7 = this.add.sprite(3058, 392, "chip7/0001");

        const atticButton = this.addHitArea(2936, -36, "atticButtonHit");
        const sofaButton = this.addHitArea(1237, 283, "sofaButtonHit");
        const mulletButton = this.addHitArea(1891, -13, "mulletButtonHit");
        const fireplaceButton = this.addHitArea(3303, 324, "fireplaceButtonHit");
        const armchairButton = this.addHitArea(3933, 272, "armchairButtonHit");
        const bookcaseButton = this.addHitArea(4883, 114, "bookcaseButtonHit");
        const skiGearButton = this.addHitArea(5219, 38, "skiGearButtonHit");
        const umbrellasButton = this.addHitArea(459, 230, "umbrellasButtonHit");
        const chestButton = this.addHitArea(85, 404, "chestButtonHit");
        const couchButton = this.addHitArea(1819, 287, "couchButtonHit");

        const exitDoor = this.addButton("exitDoor", [704, 191], [704, 162], [702, 190]);

        // lodgePengs
        const lodgePengs = this.add.sprite(1392, 365, "lodgePengs/0001/0001");
        const lodgePengsPart2 = this.add.sprite(1392, 365, "lodgePengsPart2/0001/0001");

        // lodgePengsPart3
        const lodgePengsPart3 = this.add.sprite(1392, 365, "lodgePengsPart3/0001/0001");

        // lodgePengsPart4
        const lodgePengsPart4 = this.add.sprite(1392, 365, "lodgePengsPart4/0001/0001");

        // chipPile
        const chipPile = this.add.sprite(1653, 623, "chipPile/0001");
        const pengsButton = this.addZone(1480, 364, 483, 397);

        // Creating animations starts here
        this.createAnimation("wallCandle/0001", 14);
        this.createSequence("phone", 2, 60, { rewind: true });
        this.createSequence("wallCandle", 2, 30, { rewind: true });
        this.createSequence("cuckoo", 2, 27, { rewind: true });
        this.createAnimation("lodgePengs/0001", 75);
        this.createPoses("lodgePengs", 76, [2, 3]);
        this.createPoses("lodgePengs", 233, [6, 8], 8);
        this.createAnimation("lodgePengs/0007", 45);
        this.createLoopWithIntro("lodgePengs/0010", 15, 240);
        this.createLoopWithIntro("lodgePengs/0011", 11, 236);
        this.createFilm("lodgePengs", 4, 238);
        this.createFilm("lodgePengs", 5, 89);
        this.createFilm("lodgePengs", 9, 91);
        // Creating animations ends here

        lodgePengs.labels = {
            start: 1, arguing: 2, arguing2: 3, turning: 4, turning2: 5, talking: 6, listening: 7, talking2: 8,
            turningBack: 9, cheering: 10, cheering2: 11
        };
        this.followFrames(lodgePengs, lodgePengsPart2, lodgePengsPart3, lodgePengsPart4);
        this.characters = { lodgePengs: lodgePengs };
        this.busyPoses = ["turningBack"];
        this.hands = { hour: hourHand, minute: minuteHand };
        this.cuckoo = cuckoo;
        this.pengs = lodgePengs;
        this.chipPile = chipPile;
        hourHand.setDisplayOrigin(5.5, 3).setPosition(1112.5, 241);
        minuteHand.setDisplayOrigin(5.5, 27.5).setPosition(1112.5, 240.5);
        this.showOnFrames(wallCandle, candleButton, 1);
        this.soundOnFrames(cuckoo, "cuckoo", 6);
        this.onPoseEnd(lodgePengs, "turning2", 14, () => this.startDialog("lodgePengs", this.pickLine()));
        this.onPoseEnd(lodgePengs, "turningBack", 16, () => {
            this.game.lockControls(false);
            this.goto(lodgePengs, "start");
        });

        // All interactive events start here
        setUpLodgeMessages(this, {
            chestButton, umbrellasButton, sofaButton, couchButton, mulletButton, fireplaceButton, armchairButton,
            bookcaseButton, skiGearButton
        });
        setUpLodgeLamp(this, { tableLamp, lampButton, lampButton2 });
        pengsButton.on("pointerup", () => this.talkToPengs());
        candleButton.on("pointerover", () => this.play(wallCandle, 2));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("skivillage", -910));
        this.exitButton(atticButton, "up", () => this.game.goToRoom("attic", -870));
        this.exitButton(fishingDoor, "up", () => this.goFishing());
        phoneButton.on("pointerup", () => this.play(phone, 2));
        // All interactive events end here

        this.addChips({ chip6: [chip6, ITEMS.yellowChip], chip7: [chip7, ITEMS.yellowChip], chip8: [chip8, ITEMS.redChip] });
        chipPile.visible = this.state.gaveChips;
        this.goto(lodgePengs, "start");
        setClock(this, this.hands, this.cuckoo);
    }

    tick() {
        setClock(this, this.hands, this.cuckoo);
    }

    goFishing() {
        if(this.state.takeBinocs) {
            this.game.goToRoom("behindlodge");
            return;
        }

        this.showMessage("lodge", "message22");
    }

    pickLine() {
        const { gaveChips, chipNum } = this.state;
        if(gaveChips) {
            return 5;
        }

        return chipNum > 0 ? 4 : 3;
    }

    talkToPengs() {
        const { gaveChips, lodgeIntro, chipNum } = this.state;
        const { heldItem } = this.game;
        if(gaveChips) {
            this.showMessage("lodge", "message18");
            return;
        }

        if(heldItem === FULL_CHIP_PILE) {
            this.giveChips();
            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("lodge", this.heldItemMessage(heldItem));
            return;
        }

        if(chipNum >= 8 && lodgeIntro) {
            this.showMessage("lodge", "message23");
            return;
        }

        this.scrollTo(-500);
        if(lodgeIntro) {
            this.turnPengs();
            return;
        }

        this.startDialog("lodgePengs", 1);
    }

    heldItemMessage(heldItem) {
        const { lodgeIntro, chipNum } = this.state;
        if(!lodgeIntro) {
            return "message19";
        }

        if(![...CHIPS, ...CHIP_PILES].includes(heldItem)) {
            return "message16";
        }

        return chipNum >= 8 ? "message17" : "message15";
    }

    giveChips() {
        this.game.heldItem = ITEMS.nothing;
        this.chipPile.visible = true;
        this.state.gaveChips = true;
        this.scrollTo(-500);
        this.turnPengs();
    }

    turnPengs() {
        this.game.lockControls(true);
        this.goto(this.pengs, "turning2");
    }
}
