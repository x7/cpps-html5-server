import { WaterSenseiScene as SharedWaterSenseiScene } from "../../../../../shared/game/scenes/games/cardjitsuwater/waterSensei.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendGetWaterDeckPacket, sendGetNinjaPacket, sendJoinMatchPacket, sendJoinSenseiPacket, sendLeaveMatchPacket, sendVisitSenseiPacket } from "../../../../network/packets/world/waddlePacket";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { SCENE_GAME_WATER_SENSEI, SCENE_ROOM_WATER_DOJO } from "../../sceneNames";

export class WaterSenseiScene extends SharedWaterSenseiScene {
    constructor() {
        super(SCENE_GAME_WATER_SENSEI);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getPlayerColor(colour) {
        return getColorTint(colour);
    }

    getWornItems() {
        return Object.values(this.getClient().items).map(Number);
    }

    leaveRoom() {
        sendVisitSenseiPacket();
    }

    requestNinja() {
        sendGetNinjaPacket(true);
    }

    giveStarterDeck() {
        sendGetWaterDeckPacket();
    }

    sendJoinMatch() {
        sendJoinMatchPacket();
    }

    sendJoinSensei() {
        sendJoinSenseiPacket();
    }

    sendLeaveMatch() {
        sendLeaveMatchPacket();
    }

    rejoinRoom() {
        this.getClient().setCurrentRoom(null);
        sendJoinRoomPacket(SCENE_ROOM_WATER_DOJO);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
