import { getPenguinTime } from "../../missionClock.js";
import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class AtticRoom extends Mission9Room {
    create() {
        this.width = 3000;
        this.loops = true;

        // atticBackground
        this.add.image(-305, -28, "atticBackground");
        this.add.image(3695, -28, "atticBackgroundPart2");

        // wallClock
        this.addLoop(4786, 87, "wallClock", 47);

        // atticWall
        this.add.image(-345, 51, "atticWall");
        this.add.image(3655, 51, "atticWallPart2");

        // puffleClock
        this.addLoop(4625, 126, "puffleClock", 47);

        // atticFurniture
        this.add.image(451, -24, "atticFurniture");
        this.add.image(4451, -24, "atticFurniturePart2");

        // lamp
        const lamp = this.add.sprite(169, 50, "lamp/0001");

        const lampButton = this.addHitArea(279, 146, "lampButtonHit");

        // couches
        this.add.image(660, 639, "couches");

        const couchButton2 = this.addHitArea(851, 297, "couchButton2Hit");
        const couchButton = this.addHitArea(1587, 289, "couchButtonHit");

        // chip2
        const chip2 = this.add.sprite(1495, 364, "chip2/0001");

        // string
        const string = this.add.sprite(1962, 771, "string/0001");

        // chip1
        const chip1 = this.add.sprite(512, 369, "chip1/0001");

        // chip3
        const chip3 = this.add.sprite(3691, 522, "chip3/0001");

        // atticLayer2
        this.add.image(5009, 363, "atticLayer2");

        // atticLayer22
        this.add.image(5173, 133, "atticLayer22");

        // atticClip2Track1
        this.addLoop(5173, 133, "atticClip2Track1", 10);

        // atticLayer4
        this.add.image(5189, 365, "atticLayer4");

        // atticClip4Track1
        this.addLoop(5188, 365, "atticClip4Track1", 6);

        // atticLayer6
        this.add.image(5304, 342, "atticLayer6");

        // atticClip6Track1
        this.addLoop(5303, 342, "atticClip6Track1", 14);

        this.addHitArea(5179, 161, "buttonBtnHit");

        // chip5
        const chip5 = this.add.sprite(5058, 497, "chip5/0001");

        // chip4
        const chip4 = this.add.sprite(4300, 435, "chip4/0001");

        // rockingHorse
        const rockingHorse = this.add.sprite(3669, 207, "rockingHorse/0001");

        const lodgeButton = this.addHitArea(2438, 521, "lodgeButtonHit");
        const findFourButton = this.addHitArea(2131, 383, "findFourButtonHit");
        const jackhammerButton = this.addHitArea(5654, 308, "jackhammerButtonHit");
        const puffleClockButton = this.addHitArea(4623, 124, "puffleClockButtonHit");
        const typewriterButton = this.addHitArea(4298, 313, "typewriterButtonHit");
        const flowersButton = this.addHitArea(4515, 306, "flowersButtonHit");
        const papersButton = this.addHitArea(4206, 228, "papersButtonHit");

        // Creating animations starts here
        this.createSequence("rockingHorse", 2, 73, { rewind: true });
        // Creating animations ends here

        this.clocks = [this.addClock(4855, 200, 1), this.addClock(4690, 269, 0.5)];

        // Setting all interactives sprites starts here
        this.makeClickable(rockingHorse);
        this.makeClickable(string);
        // Setting all interactives sprites ends here

        // All interactive events start here
        string.on("pointerup", () => this.takeItem(ITEMS.string, "haveString", string));
        lampButton.on("pointerup", () => {
            this.playSound("switch", 1, 70);
            this.goto(lamp, 3 - currentFrame(lamp));
        });

        this.exitButton(lodgeButton, "up", () => this.game.goToRoom("lodge", -890));
        rockingHorse.on("pointerup", () => this.play(rockingHorse, 2));
        couchButton.on("pointerup", () => this.showMessage("lodge", "message3"));
        couchButton2.on("pointerup", () => this.showMessage("lodge", "message4"));
        findFourButton.on("pointerup", () => this.showMessage("attic", "message1"));
        puffleClockButton.on("pointerup", () => this.showMessage("attic", "message2"));
        typewriterButton.on("pointerup", () => this.showMessage("attic", "message3"));
        flowersButton.on("pointerup", () => this.showMessage("attic", "message4"));
        papersButton.on("pointerup", () => this.showMessage("attic", "message5"));
        jackhammerButton.on("pointerup", () => this.showMessage("attic", "message6"));
        // All interactive events end here

        string.visible = !this.state.haveString;
        this.addChips({
            chip1: [chip1, ITEMS.redChip],
            chip2: [chip2, ITEMS.yellowChip],
            chip3: [chip3, ITEMS.yellowChip],
            chip4: [chip4, ITEMS.yellowChip],
            chip5: [chip5, ITEMS.redChip]
        });
        this.setClocks();
    }

    tick() {
        this.setClocks();
    }

    addClock(x, y, size) {
        // hourHand
        const hourHand = this.add.image(x, y, "clockHand");
        hourHand.setDisplayOrigin(3, 38).setScale(size, size * 0.73);

        // minuteHand
        const minuteHand = this.add.image(x, y, "clockHand");
        minuteHand.setDisplayOrigin(3, 38).setScale(size);

        return { hour: hourHand, minute: minuteHand };
    }

    setClocks() {
        const now = getPenguinTime();
        for(const { hour, minute } of this.clocks) {
            hour.setAngle(now.getHours() * 30);
            minute.setAngle(now.getMinutes() * 6);
        }
    }
}
