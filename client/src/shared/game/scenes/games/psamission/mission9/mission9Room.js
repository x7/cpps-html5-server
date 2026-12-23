import { StoryRoom } from "../storyRoom.js";

const TRANSMITTER_STATES = ["duckT", "kiteT", "cartT"];

export class Mission9Room extends StoryRoom {
    placeTransmitter(stateKey) {
        this.state[stateKey] = true;
        this.state.allT = TRANSMITTER_STATES.every((key) => this.state[key]);
    }

    reportTransmitters(delay) {
        if(!this.state.allT) {
            return;
        }

        this.game.lockControls(true);
        this.scene.time.delayedCall(delay, () => this.game.ringPhone("GPhone", 1));
    }

    placePlazaPengs(plazaPengs) {
        const { haveGum, needGum } = this.state;
        this.goto(plazaPengs, needGum ? "stuck" : "start");
        if(haveGum) {
            this.goto(plazaPengs, "gone");
        }
    }

    addChips(chips) {
        for(const [stateKey, [chip, item]] of Object.entries(chips)) {
            this.makeClickable(chip);
            chip.visible = !this.state[stateKey];
            chip.on("pointerup", () => this.takeChip(item, stateKey, chip));
        }
    }

    takeChip(item, stateKey, chip) {
        this.takeItem(item, stateKey, chip);
        if(this.state[stateKey]) {
            this.state.chipNum++;
        }
    }
}
