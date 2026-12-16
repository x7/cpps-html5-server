import { FireSenseiScene as SharedFireSenseiScene } from "../../../../../shared/game/scenes/games/cardjitsufire/fireSensei.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendGetFireDeckPacket, sendGetNinjaPacket, sendJoinMatchPacket, sendJoinSenseiPacket, sendLeaveMatchPacket, sendVisitSenseiPacket } from "../../../../network/packets/world/waddlePacket";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { SCENE_GAME_FIRE_SENSEI, SCENE_ROOM_FIRE_DOJO } from "../../sceneNames";

export class FireSenseiScene extends SharedFireSenseiScene {
    constructor() {
        super(SCENE_GAME_FIRE_SENSEI);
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
        sendGetFireDeckPacket();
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
        sendJoinRoomPacket(SCENE_ROOM_FIRE_DOJO);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
