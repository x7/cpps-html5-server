import { CardJitsuFireScene as SharedCardJitsuFireScene } from "../../../../../shared/game/scenes/games/cardjitsufire/cardjitsufire.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendFireMovePacket, sendFireReadyPacket, sendLeaveFirePacket } from "../../../../network/packets/world/waddlePacket";
import { SCENE_GAME_CARD_JITSU_FIRE } from "../../sceneNames";

export class CardJitsuFireScene extends SharedCardJitsuFireScene {
    constructor() {
        super(SCENE_GAME_CARD_JITSU_FIRE);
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

    sendReady() {
        sendFireReadyPacket();
    }

    sendMove(choice, value) {
        sendFireMovePacket(choice, value);
    }

    leaveGame(room) {
        sendLeaveFirePacket();
        sendJoinRoomPacket(room);
    }
}
