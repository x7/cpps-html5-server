import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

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

        const phoneButton = this.addHitArea(5783, 70, "phoneButtonHit");

        // stool
        this.add.image(5879, 477, "stool");

        // candle
        this.add.image(1551, 168, "candle");

        // candleFlame
        const candleFlame = this.add.sprite(1686, 44, "candleFlame/0001");

        const candleButton = this.addHitArea(1662, 111, "candleButtonHit");

        // pineCones
        this.add.image(1034, 393, "pineCones");

        // clockFace
        this.add.image(983, 102, "clockFace");

        // hourHand
        const hourHand = this.add.sprite(1107, 238, "hourHand/0001");

        // minuteHand
        const minuteHand = this.add.sprite(1107, 213, "minuteHand/0001");

        // cuckoo
        const cuckoo = this.add.sprite(1081, 134, "cuckoo/0001");

        // pendulum
        this.add.image(1047, 297, "pendulum");

        const exitDoor = this.addButton("exitDoor", [704, 191], [704, 162], [702, 190]);

        // couchWall
        this.add.image(1864, -10, "couchWall");

        // fireplaceBack
        this.add.image(3404, 437, "fireplaceBack");

        // fire
        this.addLoop(3417, 386, "fire", 10);

        // fireplaceLogs
        this.add.image(3329, 467, "fireplaceLogs");

        // fishingPole
        const fishingPole = this.add.sprite(2701, 145, "fishingPole/0001");

        const fishingPoleButton = this.addHitArea(2681, 145, "fishingPoleButtonHit");

        // coolBox
        this.add.image(2669, 415, "coolBox");

        const closedDoorButton = this.addHitArea(2486, 108, "closedDoorButtonHit");
        const atticButton = this.addHitArea(2936, -36, "atticButtonHit");
        const couchButton = this.addHitArea(1819, 287, "couchButtonHit");
        const sofaButton = this.addHitArea(1237, 283, "sofaButtonHit");
        const mulletButton = this.addHitArea(1891, -13, "mulletButtonHit");
        const fireplaceButton = this.addHitArea(3303, 324, "fireplaceButtonHit");
        const armchairButton = this.addHitArea(3933, 272, "armchairButtonHit");
        const bookcaseButton = this.addHitArea(4883, 114, "bookcaseButtonHit");
        const skiGearButton = this.addHitArea(5219, 38, "skiGearButtonHit");
        const umbrellasButton = this.addHitArea(459, 230, "umbrellasButtonHit");
        const chestButton = this.addHitArea(85, 404, "chestButtonHit");

        // Creating animations starts here
        this.createSequence("phone", 2, 60, { rewind: true });
        this.createSequence("candleFlame", 2, 30, { rewind: true });
        this.createSequence("cuckoo", 2, 27, { rewind: true });
        // Creating animations ends here

        hourHand.setDisplayOrigin(5.5, 3).setPosition(1112.5, 241);
        minuteHand.setDisplayOrigin(5.5, 27.5).setPosition(1112.5, 240.5);
        this.hourHand = hourHand;
        this.minuteHand = minuteHand;
        this.cuckoo = cuckoo;
        this.showOnFrames(tableLamp, lampButton, 1);
        this.showOnFrames(tableLamp, lampButton2, 2);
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

        phoneButton.on("pointerup", () => this.play(phone, 2));

        candleButton.on("pointerover", () => {
            if(currentFrame(candleFlame) === 1) {
                this.play(candleFlame, 2);
            }
        });

        fishingPoleButton.on("pointerup", () => {
            this.takeItem(ITEMS.fishingRod, "havePole", fishingPole, fishingPoleButton);
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("skivillage", -830));
        closedDoorButton.on("pointerup", () => this.showMessage("lodge", "message1"));
        this.exitButton(atticButton, "up", () => this.showMessage("lodge", "message2"));
        couchButton.on("pointerup", () => this.showMessage("lodge", "message3"));
        sofaButton.on("pointerup", () => this.showMessage("lodge", "message4"));
        mulletButton.on("pointerup", () => this.showMessage("lodge", "message5"));
        fireplaceButton.on("pointerup", () => this.showMessage("lodge", "message6"));
        armchairButton.on("pointerup", () => this.showMessage("lodge", "message7"));
        bookcaseButton.on("pointerup", () => this.showMessage("lodge", "message8"));
        skiGearButton.on("pointerup", () => this.showMessage("lodge", "message9"));
        umbrellasButton.on("pointerup", () => this.showMessage("lodge", "message10"));
        chestButton.on("pointerup", () => this.showMessage("lodge", "message11"));
        // All interactive events end here

        fishingPole.visible = !this.state.havePole;
        fishingPoleButton.visible = !this.state.havePole;
        this.setClock();
    }

    tick() {
        this.setClock();
    }

    setClock() {
        const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
        const minutes = now.getMinutes();
        this.hourHand.setAngle(now.getHours() * 30 - 90);
        this.minuteHand.setAngle(minutes * 6);
        const halfHour = minutes % 30 === 0 && now.getSeconds() === 0;
        if(halfHour && currentFrame(this.cuckoo) === 1) {
            this.play(this.cuckoo, 2);
        }
    }
}
