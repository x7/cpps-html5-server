import { SenseiScene as SharedSenseiScene } from "../../../../../shared/game/scenes/games/cardjitsu/sensei.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendGetNinjaPacket, sendJoinMatchPacket, sendJoinSenseiPacket, sendLeaveMatchPacket, sendVisitSenseiPacket } from "../../../../network/packets/world/waddlePacket";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { SCENE_GAME_SENSEI, SCENE_ROOM_DOJO } from "../../sceneNames";

export class SenseiScene extends SharedSenseiScene {
    constructor() {
        super(SCENE_GAME_SENSEI);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getPlayerColor() {
        return getColorTint(this.getClient().getColor());
    }

    leaveRoom() {
        sendVisitSenseiPacket();
    }

    requestNinja() {
        sendGetNinjaPacket(true);
    }

    giveStarterDeck() {
        sendGetNinjaPacket();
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
        sendJoinRoomPacket(SCENE_ROOM_DOJO);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
