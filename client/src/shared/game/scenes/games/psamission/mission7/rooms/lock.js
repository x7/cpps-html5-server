import { MissionRoom } from "../../missionRoom.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const COMBINATION = "KEY";
const COLUMN_WIDTH = 180;
const FALLING_LETTERS = { 16: 418, 17: 413, 18: 473, 19: 533, 20: 593, 21: 578, 22: 573 };

export class LockRoom extends MissionRoom {
    create() {
        this.still = true;
        this.comboTried = false;

        // padlock
        const padlock = this.add.sprite(-57, -55, "padlock/0001");
        this.padlock = padlock;

        const leftExit = this.addHitArea(-63, -32, "leftExitHit", false);
        const rightExit = this.addHitArea(1181, -32, "rightExitHit", false);

        this.letters = [];
        for(let column = 0; column < COMBINATION.length; column++) {
            this.addLetter(column * COLUMN_WIDTH);
        }

        // Creating animations starts here
        this.createSequence("padlock", 2, 36);
        // Creating animations ends here

        this.soundOnFrames(padlock, "unlock", 15);
        for(const [frame, y] of Object.entries(FALLING_LETTERS)) {
            this.onFrame(padlock, frame, () => this.letters.forEach((letter) => letter.setY(y)));
        }

        // All interactive events start here
        this.closeUpExits([leftExit, rightExit], () => {
            if(this.comboTried) {
                this.showMessage("HQ", "message11");
            }

            this.game.goToRoom("hq", -3300);
        });
        // All interactive events end here

        this.state.needMagnet = true;
    }

    addLetter(x) {
        // letter
        const letter = this.addText(541 + x, 433, "", { font: "ClubPenguinSecretAgent2Bold", size: 120 });
        letter.setText(ALPHABET[Math.floor(Math.random() * ALPHABET.length)]);
        this.letters.push(letter);

        const upArrow = this.addButton("upArrow", [516 + x, 322], [516 + x, 322], [519 + x, 325]);
        const downArrow = this.addButton("downArrow", [516 + x, 586], [516 + x, 586], [519 + x, 589]);
        for(const arrow of [upArrow, upArrow.picture, downArrow, downArrow.picture]) {
            this.showOnFrames(this.padlock, arrow, 1);
        }

        upArrow.on("pointerup", () => this.turnLetter(letter, 1));
        downArrow.on("pointerup", () => this.turnLetter(letter, -1));
    }

    turnLetter(letter, step) {
        const idx = ALPHABET.indexOf(letter.text) + step;
        letter.setText(ALPHABET.at(idx % ALPHABET.length));
        this.comboTried = true;
        if(this.letters.some((entry, column) => entry.text !== COMBINATION[column])) {
            return;
        }

        this.game.lockControls(true);
        this.state.needMagnet = false;
        this.play(this.padlock, 2, () => {
            this.state.lockOpen = true;
            this.game.lockControls(false);
            this.game.goToRoom("hq", -3280);
        });
    }
}
