import { sendPuffleCarePacket, sendPuffleFramePacket, sendPuffleInteractPacket, sendPuffleMovePacket, sendPuffleWalkPacket } from "../../network/packets/penguin/pufflePacket.js";
import { findInteractiveFurniture, hasInteractiveFurniture } from "./puffleFurniture.js";
import { cancelPuffleInteraction, playFurnitureInteraction } from "./puffleFurnitureAnimation.js";
import { pickSpotInReach } from "../../../shared/game/igloo/iglooFloor.js";
import { showPuffleWidget } from "../scenes/interfaces/puffle/puffleWidgetHelper.js";
import { RoomPuffle } from "../../../shared/game/puffles/roomPuffle.js";

export const PUFFLE_COLOURS = ["blue", "pink", "black", "green", "purple", "red", "yellow", "white", "orange", "brown"];

const CARE_INTERACTIONS = { rest: "rest", food: "feed" };

export class Puffle extends RoomPuffle {
    constructor(scene, data, owned) {
        super(scene, data, owned, { hunger: 32, health: 33, rest: 26 });
        this.interactionEnabled = true;
        this.interaction = null;
        this.notifyLevel = 20;
        this.interactionLevel = 70;
        this.superPlayLevel = 80;
        this.springLevel = 50;
        this.angryRest = 20;
        this.angryHappy = 10;
        this.walkHunger = 40;
        this.angryFrame = 33;
        this.depthPadding = 4;
    }

    createPuffle(x, y) {
        const colour = this.getColour();
        this.createSprite(x, y, `puffle_${colour}`, colour);
    }

    onClick() {
        if(this.interaction == null) {
            showPuffleWidget(this);
        }
    }

    getColour() {
        return PUFFLE_COLOURS[this.data.type] ?? PUFFLE_COLOURS[0];
    }

    getHappy() {
        return Math.round((this.data.health + this.data.hunger + this.data.rest) / 3);
    }

    setStats(data) {
        const walking = this.data.walking;
        this.data = { ...this.data, ...data };
        if(walking === this.data.walking) {
            return;
        }

        this.updateVisible();
        this.stopBrain();
        if(!this.data.walking) {
            this.startBrain();
        }
    }

    isShown() {
        return super.isShown() && this.interaction?.state !== "playing";
    }

    canThink() {
        return super.canThink() && this.interaction == null;
    }

    moveTo(x, y) {
        super.moveTo(x, y, this.getHappy() > this.springLevel);
    }

    onMoveComplete() {
        const interaction = this.interaction;
        if(interaction?.state === "starting") {
            interaction.state = "playing";
            this.updateVisible();
            playFurnitureInteraction(this, interaction.item, () => this.endInteraction());
            return;
        }

        if(interaction?.state === "ending") {
            this.interaction = null;
            this.updateVisible();
            this.startBrain();
        }
    }

    interact(item) {
        const point = { x: item.data.x, y: item.data.y + this.depthPadding };
        cancelPuffleInteraction(this);
        this.stopBrain();

        this.interaction = { item, state: "starting" };
        item.puffleInteraction = true;
        this.setPath([{ x: this.sprite.x, y: this.sprite.y }, point]);
        this.moveOnPath();
    }

    endInteraction() {
        this.interaction.item.puffleInteraction = false;
        this.interaction.state = "ending";
        this.updateVisible();
        this.setPath([...this.lastPath].reverse());
        this.moveOnPath();
    }

    getLowMoods() {
        return {
            hunger: this.data.hunger < this.notifyLevel,
            health: this.data.health < this.notifyLevel,
            rest: this.data.rest < this.notifyLevel
        };
    }

    requestFrame(frame) {
        sendPuffleFramePacket(this.data.id, frame);
    }

    trySelfInteraction() {
        const ready = this.data.rest >= this.interactionLevel && this.getHappy() >= this.interactionLevel && this.data.hunger >= this.interactionLevel;
        if(!this.interactionEnabled || !ready) {
            return false;
        }

        const kinds = [];
        for(const kind of ["play", "rest"]) {
            if(hasInteractiveFurniture(this.scene, kind)) {
                kinds.push(kind);
            }
        }

        if(kinds.length === 0) {
            return false;
        }

        const kind = kinds[Math.round(Math.random() * (kinds.length - 1))];
        if(this.requestInteraction(kind, true)) {
            return true;
        }

        this.requestMove();

        return true;
    }

    requestPlay() {
        if(this.isAngry(this.getHappy() < this.angryHappy)) {
            return;
        }

        if(this.getHappy() < this.superPlayLevel && this.requestInteraction("play", false)) {
            return;
        }

        sendPuffleCarePacket(this.data.id, "play");
    }

    requestCare(action, itemId = null) {
        const kind = CARE_INTERACTIONS[action];
        if(kind != null && itemId == null && this.requestInteraction(kind, false)) {
            return;
        }

        sendPuffleCarePacket(this.data.id, kind ?? action, itemId);
    }

    requestWalk() {
        if(this.data.walking || this.isAngry(this.data.hunger < this.walkHunger)) {
            return;
        }

        sendPuffleWalkPacket(this.data.id, true);
    }

    isAngry(unhappy) {
        if(this.data.rest >= this.angryRest && !unhappy) {
            return false;
        }

        this.showFrame(this.angryFrame);

        return true;
    }

    requestInteraction(kind, self) {
        const index = findInteractiveFurniture(this.scene, kind, this);
        if(index < 0) {
            return false;
        }

        sendPuffleInteractPacket(this.data.id, kind, index, self);

        return true;
    }

    requestMove() {
        const point = pickSpotInReach(this.scene, this.sprite);
        sendPuffleMovePacket(this.data.id, point.x, point.y);
    }
}

