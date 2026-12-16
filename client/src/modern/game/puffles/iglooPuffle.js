import { RoomPuffle } from "../../../shared/game/puffles/roomPuffle";
import { sendPuffleActionPacket } from "../../network/packets/puffle/pufflePacket";
import { getPuffleColour, getPuffleTexture } from "./puffleHelper";
import { pickSpotInReach } from "../../../shared/game/igloo/iglooFloor.js";
import { showPuffleRadialMenu } from "../scenes/interfaces/puffle/radialMenuHelper";

export class IglooPuffle extends RoomPuffle {
    constructor(scene, data, owned) {
        super(scene, data, owned, { hunger: 32, angry: 33, tired: 26 });
        this.lowStat = 20;
        this.angryAverage = 9;
        this.superHappyAverage = 80;
    }

    createPuffle(x, y) {
        const colour = getPuffleColour(this.data);
        this.createSprite(x, y, getPuffleTexture("igloo", colour), colour);
    }

    onClick() {
        showPuffleRadialMenu(this.data, this.sprite);
    }

    setStats(data) {
        this.data = { ...this.data, ...data };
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
}
