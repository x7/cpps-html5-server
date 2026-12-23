import { setUpLodgeLamp, setUpLodgeMessages } from "../../lodgeParts.js";
import { setClock } from "../../missionClock.js";
import { MissionRoom } from "../../missionRoom.js";

export class LodgeRoom extends MissionRoom {
    create() {
        this.width = 3150;
        this.loops = true;

        // lodgeBackground
        this.add.image(0, -20, "lodgeBackground");
        this.add.image(4000, -20, "lodgeBackgroundPart2");

        // tableLamp
        const tableLamp = this.add.sprite(4482, 6, "tableLamp/0001");

        const lampButton = this.addHitArea(4523, 177, "lampButtonHit");
        const lampButton2 = this.addHitArea(4523, 177, "lampButton2Hit");

        // lodgeWall
        this.add.image(4793, -11, "lodgeWall");

        // phone
        const phone = this.add.sprite(5786, 71, "phone/0001");

        const phoneButton = this.addHitArea(5784, 70, "phoneButtonHit");

        // clock
        this.add.image(983, 102, "clock");
        this.add.image(4983, 102, "clockPart2");

        // cuckoo
        const cuckoo = this.add.sprite(1081, 134, "cuckoo/0001");

        // hourHand
        const hourHand = this.add.image(1107, 238, "hourHand");

        // minuteHand
        const minuteHand = this.add.image(1107, 213, "minuteHand");

        // clockWeights
        this.add.image(1047, 213, "clockWeights");

        const exitDoor = this.addButton("exitDoor", [704, 191], [704, 162], [702, 190]);

        // candleHolder
        this.add.image(1551, 168, "candleHolder");

        // wallCandle
        const wallCandle = this.add.sprite(1686, 44, "wallCandle/0001");

        const candleButton = this.addHitArea(1662, 111, "candleButtonHit");

        // couchWall
        this.add.image(1864, -10, "couchWall");

        const fishingDoor = this.addButton("fishingDoor", [2467, 59], [2467, 59], [2476, 52]);

        // fireplaceBack
        this.add.image(3405, 437, "fireplaceBack");

        // fire
        this.addLoop(3417, 386, "fire", 10);

        // fireplaceLogs
        this.add.image(3329, 467, "fireplaceLogs");

        // coolBox
        this.add.image(2669, 125, "coolBox");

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

        // Creating animations starts here
        this.createAnimation("wallCandle/0001", 14);
        this.createSequence("phone", 2, 60, { rewind: true });
        this.createSequence("cuckoo", 2, 27, { rewind: true });
        this.createSequence("wallCandle", 2, 30, { rewind: true });
        // Creating animations ends here

        this.hands = { hour: hourHand, minute: minuteHand };
        this.cuckoo = cuckoo;
        hourHand.setDisplayOrigin(5.5, 3).setPosition(1112.5, 241);
        minuteHand.setDisplayOrigin(5.5, 27.5).setPosition(1112.5, 240.5);
        this.showOnFrames(wallCandle, candleButton, 1);
        this.soundOnFrames(cuckoo, "cuckoo", 6);

        // All interactive events start here
        setUpLodgeMessages(this, {
            chestButton, umbrellasButton, sofaButton, couchButton, mulletButton, fireplaceButton, armchairButton,
            bookcaseButton, skiGearButton
        });
        setUpLodgeLamp(this, { tableLamp, lampButton, lampButton2 });
        candleButton.on("pointerover", () => this.play(wallCandle, 2));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("skivillage", -830));
        this.exitButton(fishingDoor, "up", () => this.game.goToRoom("behindlodge"));
        this.exitButton(atticButton, "up", () => this.showMessage("lodge", "message10"));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        // All interactive events end here

        setClock(this, this.hands, this.cuckoo);
    }

    tick() {
        setClock(this, this.hands, this.cuckoo);
    }
}
