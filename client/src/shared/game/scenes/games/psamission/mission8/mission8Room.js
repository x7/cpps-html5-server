import { StoryRoom } from "../storyRoom.js";
import { ITEMS } from "./items.js";

const SHAKE_DISTANCE = 10;

export function isMessy({ herbInBoiler, drillHole }) {
    return herbInBoiler && drillHole;
}

export function isShopSunk({ drillHole, giftShopFixed }) {
    return drillHole && !giftShopFixed;
}

export class Mission8Room extends StoryRoom {
    setMessy(...objects) {
        const pose = isMessy(this.state) ? 2 : 1;
        objects.forEach((object) => this.goto(object, pose));
    }

    takeNet(group, message) {
        if(this.state.haveNet) {
            this.showMessage(group, message);
            return;
        }

        this.takeItem(ITEMS.net, "haveNet");
    }

    shakeScreen(onDone) {
        const { screen } = this;
        const { x, y } = screen;
        const shift = () => Math.floor(Math.random() * SHAKE_DISTANCE * 2) - SHAKE_DISTANCE;
        let stepsLeft = 30 + Math.floor(Math.random() * 20);
        this.game.lockControls(true);
        this.playSound("quake", 1, 35);

        const shaking = this.scene.time.addEvent({
            delay: 1000 / 24,
            loop: true,
            callback: () => {
                stepsLeft--;
                if(stepsLeft > 0) {
                    screen.setPosition(x + shift(), y + shift());
                    return;
                }

                shaking.remove();
                screen.setPosition(x, y);
                this.game.lockControls(false);
                onDone();
            }
        });
    }
}
