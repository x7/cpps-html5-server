import { currentFrame } from "../missionLayer.js";
import { ITEMS } from "./items.js";
import { Mission8Room } from "./mission8Room.js";

const HOLD_TIME = 15000;
const FALLS = { balloon: "fall", rise: "fall", net: "catchNoStakes", stakes: "catchStakes" };

export class RescueRoom extends Mission8Room {
    clickGiftShop() {
        const pose = this.giftShopPose();
        const step = this.rescueSteps[pose];
        if(step == null) {
            return;
        }

        this.useItem(step.item, () => this.startStep(step.next), () => this.showMessage("giftShopAnim", step.hint));
    }

    giftShopPose() {
        const { labels } = this.giftShop;
        const frame = currentFrame(this.giftShop);

        return Object.keys(labels).find((label) => labels[label] === frame);
    }

    startStep(pose) {
        this.game.lockControls(true);
        this.scrollTo(this.giftShopX);
        this.goto(this.giftShop, pose);
        this.stopFallTimer();
        if(pose === "hammer") {
            this.state.giftShopFixed = this.fixedPose;
            return;
        }

        if(pose === "net") {
            this.state.haveNet = false;
        }

        this.fallTimer = this.scene.time.delayedCall(HOLD_TIME, () => this.goto(this.giftShop, FALLS[pose]));
    }

    finishStep(item = ITEMS.nothing) {
        this.game.lockControls(false);
        if(this.emptyHanded) {
            this.game.heldItem = item;
        }
    }

    dropGiftShop(message) {
        this.game.lockControls(false);
        this.showMessage("giftShopAnim", message);
        this.goto(this.giftShop, "sunk");
    }

    stopFallTimer() {
        this.fallTimer?.remove();
        this.fallTimer = null;
    }

    destroy() {
        this.stopFallTimer();
        super.destroy();
    }
}
