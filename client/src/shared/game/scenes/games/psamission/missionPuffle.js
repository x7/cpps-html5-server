import { currentFrame, MissionLayer } from "./missionLayer.js";

export class MissionPuffle extends MissionLayer {
    createPuffle(x, y) {
        // puffle
        this.puffle = this.add.sprite(x, y, "puffle/0001");
        this.puffle.labels = { stay: 1, hopLeft: 2, hopRight: 3, fedPuffle: 4 };

        // Creating animations starts here
        this.createAnimation("puffle/0001", 70);
        this.createAnimation("puffle/0002", 8);
        this.createAnimation("puffle/0003", 8);
        // Creating animations ends here

        this.makeClickable(this.puffle);
        this.puffle.on("pointerup", () => this.feedPuffle());

        this.goto(this.puffle, "stay");
        this.puffle.visible = false;
        this.lastScreenX = null;
    }

    feedPuffle() {}

    showPuffle(visible) {
        this.puffle.visible = visible;
    }

    tick() {
        const screenX = this.game.shell.screen.x;
        const lastScreenX = this.lastScreenX ?? screenX;
        if(currentFrame(this.puffle) === 4) {
            return;
        }

        this.lastScreenX = screenX;
        if(screenX === lastScreenX) {
            this.hop("stay");
            return;
        }

        this.hop(lastScreenX < screenX ? "hopLeft" : "hopRight");
    }

    hop(label) {
        if(currentFrame(this.puffle) !== this.puffle.labels[label]) {
            this.goto(this.puffle, label);
        }
    }
}
