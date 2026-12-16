import { RoomPuffle } from "../../../shared/game/puffles/roomPuffle";
import { sendPuffleActionPacket } from "../../network/packets/puffle/pufflePacket";
import { getPuffleColour, getPuffleTexture } from "./puffleHelper";
import { PuffleHat } from "./puffleHat";
import { pickSpotInReach } from "../../../shared/game/igloo/iglooFloor.js";
import { showPuffleRadialMenu } from "../scenes/interfaces/puffle/radialMenuHelper";

export class IglooPuffle extends RoomPuffle {
    constructor(scene, data, owned) {
        super(scene, data, owned, { hunger: 32, angry: 33, tired: 26 });
        this.lowStat = 20;
        this.angryAverage = 9;
        this.superHappyAverage = 80;
        this.hat = null;
        this.followPuffle = () => this.moveHat();
    }

    createPuffle(x, y) {
        const colour = getPuffleColour(this.data);
        this.createSprite(x, y, getPuffleTexture("igloo", colour), colour);
        this.scene.events.on("postupdate", this.followPuffle);
        this.sprite.once("destroy", () => this.scene.events.off("postupdate", this.followPuffle));
        this.putOnHat();
    }

    putOnHat() {
        this.hat?.destroy();
        this.hat = null;
        if(this.data.hat > 0) {
            this.hat = new PuffleHat(this.scene, this.data.hat, "igloo");
        }
    }

    moveHat() {
        if(!this.sprite.visible) {
            this.hat?.hide();
            return;
        }

        this.hat?.show(this.sprite.frame.name, this.sprite.x, this.sprite.y);
        this.hat?.setDepth(this.sprite.depth);
    }

    onClick() {
        showPuffleRadialMenu(this.data, this.sprite);
    }

    setStats(data) {
        const oldHat = this.data.hat;
        this.data = { ...this.data, ...data };
        if(this.data.hat !== oldHat) {
            this.putOnHat();
        }
    }

    getAverage() {
        return Math.ceil((this.data.food + this.data.play + this.data.rest) / 3);
    }

    isSuperHappy() {
        return this.getAverage() >= this.superHappyAverage;
    }

    moveTo(x, y) {
        super.moveTo(x, y, this.isSuperHappy());
    }

    getLowMoods() {
        return {
            hunger: this.data.food <= this.lowStat,
            angry: this.getAverage() <= this.angryAverage,
            tired: this.data.rest <= this.lowStat
        };
    }

    requestFrame(frame) {
        sendPuffleActionPacket(this.data.id, "frame", { frame });
    }

    requestMove() {
        const point = pickSpotInReach(this.scene, this.sprite);
        sendPuffleActionPacket(this.data.id, "move", { x: point.x, y: point.y });
    }

    destroy() {
        this.hat?.destroy();
        this.hat = null;
        super.destroy();
    }
}
