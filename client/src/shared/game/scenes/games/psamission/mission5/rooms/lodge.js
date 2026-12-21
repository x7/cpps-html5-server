import { setClock } from "../../missionClock.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class LodgeRoom extends MissionRoom {
    create() {
        this.width = 3150;
        this.loops = true;
        this.anchors = {
            scared: [
                { frame: 3, x: 2071, y: 448 },
                { frame: 4, x: 2060, y: 450 }
            ]
        };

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

        // stool
        this.add.image(5879, 477, "stool");

        // wallCandle
        const wallCandle = this.add.sprite(1551, 111, "wallCandle/0001");

        const candleButton = this.addHitArea(1662, 111, "candleButtonHit");

        // clock
        this.add.image(983, 102, "clock");

        // hourHand
        const hourHand = this.add.image(1107, 238, "hourHand");

        // minuteHand
        const minuteHand = this.add.image(1107, 213, "minuteHand");

        // cuckoo
        const cuckoo = this.add.sprite(1081, 134, "cuckoo/0001");

        // pendulum
        this.add.image(1047, 297, "pendulum");

        const exitDoor = this.addButton("exitDoor", [704, 191], [704, 162], [702, 190]);

        const fishingDoor = this.addButton("fishingDoor", [2467, 59], [2467, 59], [2476, 52]);

        // couchWall
        this.add.image(1864, -10, "couchWall");

        // fireplaceBack
        this.add.image(3405, 437, "fireplaceBack");

        // fire
        this.addLoop(3417, 386, "fire", 10);

        // fireplaceLogs
        this.add.image(3329, 467, "fireplaceLogs");

        // coolBox
        this.add.image(2669, 145, "coolBox");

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

        // scared
        const scared = this.add.sprite(1846, 314, "scared/0001");

        const scaredButton = this.addHitArea(1928, 425, "scaredButtonHit");

        // tracks
        const tracks = this.add.image(737, 576, "tracks");
        // Creating animations starts here
        this.createAnimation("wallCandle/0001", 14);
        this.createAnimation("scared/0001", 71);
        this.createAnimation("scared/0003", 75);
        this.createAnimation("scared/0005", 75);
        this.createSequence("phone", 2, 60, { rewind: true });
        this.createSequence("cuckoo", 2, 27, { rewind: true });
        // Creating animations ends here

        scared.labels = { start: 1, default1: 2, talking: 3, default2: 4, pointing: 5 };
        this.characters = { scared: scared };
        this.tracks = [tracks];
        this.hands = { hour: hourHand, minute: minuteHand };
        this.cuckoo = cuckoo;
        hourHand.setDisplayOrigin(5.5, 3).setPosition(1112.5, 241);
        minuteHand.setDisplayOrigin(5.5, 27.5).setPosition(1112.5, 240.5);
        this.showOnFrames(tableLamp, lampButton, 1);
        this.showOnFrames(tableLamp, lampButton2, 2);
        this.showOnFrames(wallCandle, candleButton, 1);
        this.showOnFrames(scared, scaredButton, 1);
        this.soundOnFrames(cuckoo, "cuckoo", 6);

        // All interactive events start here
        lampButton.on("pointerup", () => {
            this.goto(tableLamp, 2);
            this.playSound("switch", 1, 70);
        });

        lampButton2.on("pointerup", () => {
            this.goto(tableLamp, 1);
            this.playSound("switch", 1, 80);
        });

        candleButton.on("pointerup", () => {
            if(this.state.haveCandle) {
                this.showMessage("pizza", "message22");
                return;
            }

            this.takeItem(ITEMS.candle, "haveCandle");
            this.state.lodgeCandleTaken = this.state.haveCandle;
            this.goto(wallCandle, this.state.haveCandle ? 2 : 1);
        });

        scaredButton.on("pointerup", () => {
            this.scrollTo(-690);
            this.startDialog("scared", 1);
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("skivillage", -830));
        this.exitButton(fishingDoor, "up", () => this.game.goToRoom("behindlodge"));
        this.exitButton(atticButton, "up", () => this.showMessage("lodge", "message10"));
        phoneButton.on("pointerup", () => this.play(phone, 2));
        chestButton.on("pointerup", () => this.showMessage("lodge", "message1"));
        umbrellasButton.on("pointerup", () => this.showMessage("lodge", "message2"));
        sofaButton.on("pointerup", () => this.showMessage("lodge", "message3"));
        couchButton.on("pointerup", () => this.showMessage("lodge", "message4"));
        mulletButton.on("pointerup", () => this.showMessage("lodge", "message5"));
        fireplaceButton.on("pointerup", () => this.showMessage("lodge", "message6"));
        armchairButton.on("pointerup", () => this.showMessage("lodge", "message7"));
        bookcaseButton.on("pointerup", () => this.showMessage("lodge", "message8"));
        skiGearButton.on("pointerup", () => this.showMessage("lodge", "message9"));
        // All interactive events end here

        const { haveTracking, haveCrab, lodgeCandleTaken } = this.state;
        scared.visible = haveTracking && !haveCrab;
        this.goto(scared, "start");
        this.goto(wallCandle, lodgeCandleTaken ? 2 : 1);
        setClock(this, this.hands, this.cuckoo);
    }

    tick() {
        setClock(this, this.hands, this.cuckoo);
    }
}
