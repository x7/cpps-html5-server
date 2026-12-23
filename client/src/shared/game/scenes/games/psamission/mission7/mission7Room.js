import { MissionRoom } from "../missionRoom.js";
import { ITEMS } from "./items.js";

export class Mission7Room extends MissionRoom {
    addSnow(snowButton, snow = ITEMS.badSnow) {
        snowButton.on("pointerup", () => {
            if(this.holding(ITEMS.bucket)) {
                this.game.shell.missionLayer.fillBucket(snow);
            }
        });
    }

    swapLifePreserver(lifePreserver, stateKey) {
        if(this.holding(ITEMS.lifePreserver) && this.putDown(ITEMS.lifePreserver)) {
            this.state[stateKey] = false;
            lifePreserver.visible = true;

            return;
        }

        if(this.emptyHanded && !this.state[stateKey]) {
            this.takeItem(ITEMS.lifePreserver, stateKey, lifePreserver);
            return;
        }

        this.showMessage("gadget", "message22");
    }
}
