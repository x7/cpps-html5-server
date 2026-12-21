import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

const ONES = ["", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE"];
const TENS = ["", "TEN", "TWENTY", "THIRTY", "FORTY", "FIFTY", "SIXTY", "SEVENTY", "EIGHTY", "NINETY"];
const BOING_FRAMES = [31, 36, 42, 48, 53, 59, 65, 70, 76, 82, 87, 93, 99, 104, 110, 116, 127, 144, 161];

export class PetShopRoom extends MissionRoom {
    create() {
        this.width = 1245;
        this.height = 467;

        // petshopBackground
        this.add.image(0, 25, "petshopBackground");

        // pets
        const pets = this.add.sprite(980, 209, "pets/0001");

        // fish
        this.addLoop(585, 462, "fish1", 95);
        this.addLoop(568, 487, "fish2", 95);
        this.addLoop(560, 455, "fish3", 95);
        this.addLoop(551, 475, "fish4", 95);

        // puffle
        const puffle = this.add.sprite(169, 220, "puffle/0001");
        const puffleButton = this.addHitArea(182, 265, "puffleButtonHit");
        const puffleCombButton = this.addHitArea(182, 265, "puffleCombButtonHit");

        // petshopLayer23
        this.add.image(0, 25, "petshopLayer23");

        const doorBtn = this.addHitArea(1691, 158, "doorBtnHit", false);
        const petsButton = this.addHitArea(1001, 526, "petsButtonHit");

        // sleepingPuffle
        const sleepingPuffle = this.add.sprite(517, 233, "sleepingPuffle/0001");
        const sleepingPuffleButton = this.addHitArea(459, 399, "sleepingPuffleButtonHit");

        // socksNote
        const socksNote = this.add.sprite(196, 164, "socksNote/0001");
        const noteOpenButton = this.addHitArea(175, 588, "noteOpenButtonHit");
        const noteCloseButton = this.addHitArea(401, 182, "noteCloseButtonHit");

        // noteCloseCross
        const noteCloseCross = this.add.image(1142, 192, "noteCloseCrossHit");
        const noteCloseCrossHit = this.addHitArea(1142, 192, "noteCloseCrossHitHit");

        // socksNotePart1Txt
        const socksNotePart1Txt = this.addText(441, 210, "", { font: "ClubPenguinSecretAgent2", size: 52, align: "center", width: 758, wrap: true });

        // socksWordsAmountTxt
        const socksWordsAmountTxt = this.addText(441, 364, "", { font: "ClubPenguinSecretAgent2", size: 52, align: "center", width: 758 });

        // socksNotePart2Txt
        const socksNotePart2Txt = this.addText(441, 480, "", { font: "ClubPenguinSecretAgent2", size: 52, align: "center", width: 758 });

        // Creating animations starts here
        this.createAnimation("pets/0001", 65);
        this.createAnimation("pets/0002", 195);
        this.createAnimation("puffle/0001", 100);
        this.createAnimation("puffle/0002", 85);
        this.createAnimation("sleepingPuffle/0002", 34);
        // Creating animations ends here

        this.goto(pets, 1);
        this.goto(puffle, 1);

        this.showOnFrames(puffle, puffleButton, 1);
        this.showOnFrames(puffle, puffleCombButton, 2);
        this.showOnFrames(socksNote, noteOpenButton, 1);
        this.showOnFrames(socksNote, noteCloseButton, 2);
        this.showOnFrames(socksNote, noteCloseCross, 2);
        this.showOnFrames(socksNote, noteCloseCrossHit, 2);
        this.showOnFrames(socksNote, socksNotePart1Txt, 2);
        this.showOnFrames(socksNote, socksWordsAmountTxt, 2);
        this.showOnFrames(socksNote, socksNotePart2Txt, 2);
        this.showOnFrames(sleepingPuffle, sleepingPuffleButton, 1);
        this.onFrame(socksNote, 2, () => {
            const socks = this.state.socksAmount;
            socksNotePart1Txt.setText("G HAS ");
            socksWordsAmountTxt.setText(`${TENS[Math.floor(socks / 10)]} ${ONES[socks % 10]}`);
            socksNotePart2Txt.setText(" PAIRS OF SOCKS");
        });

        this.onLoopFrame(pets, 2, 2, () => this.playSound("boing"));
        this.onLoopFrame(pets, 2, 8, () => this.playSound("boing"));
        this.onLoopFrame(pets, 2, 14, () => this.playSound("boing"));
        this.onLoopFrame(pets, 2, 19, () => this.playSound("boing", 1, 80));
        this.onLoopFrame(pets, 2, 25, () => this.playSound("boing", 1, 60));
        for(const frame of BOING_FRAMES) {
            this.onLoopFrame(pets, 2, frame, () => this.playSound("boing", 1, 40));
        }

        this.onLoopFrame(pets, 2, 195, () => this.prevFrame(pets));
        this.onLoopFrame(puffle, 2, 85, () => this.prevFrame(puffle));
        this.onLoopFrame(sleepingPuffle, 2, 34, () => this.prevFrame(sleepingPuffle));

        // All interactive events start here
        puffleButton.on("pointerover", () => {
            this.playSound("puffle1");
            this.nextFrame(puffle);
        });

        puffleCombButton.on("pointerup", () => {
            if(this.holding(ITEMS.comb)) {
                this.showMessage("petshop", "message1");
            }
        });

        noteOpenButton.on("pointerup", () => {
            this.playSound("map");
            this.nextFrame(socksNote);
        });

        noteCloseButton.on("pointerup", () => this.prevFrame(socksNote));
        noteCloseCrossHit.on("pointerup", () => this.prevFrame(socksNote));

        this.exitButton(doorBtn, "up", () => this.game.shell.map.open());

        petsButton.on("pointerup", () => {
            if(this.holding(ITEMS.comb)) {
                this.showMessage("petshop", "message2");
            }

            this.nextFrame(pets);
        });

        sleepingPuffleButton.on("pointerup", () => this.nextFrame(sleepingPuffle));
        // All interactive events end here
    }
}
