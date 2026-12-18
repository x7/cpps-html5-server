import { CardJitsuWaterScene as SharedCardJitsuWaterScene } from "../../../../../shared/game/scenes/games/cardjitsuwater/cardjitsuwater.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendWaterMovePacket, sendWaterReadyPacket, sendLeaveWaterPacket } from "../../../../network/packets/world/waddlePacket";
import { SCENE_GAME_CARD_JITSU_WATER } from "../../sceneNames";

export class CardJitsuWaterScene extends SharedCardJitsuWaterScene {
    constructor() {
        super(SCENE_GAME_CARD_JITSU_WATER);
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
        sendWaterReadyPacket();
    }

    sendMove(choice, value) {
        sendWaterMovePacket(choice, value);
    }

    leaveGame(room) {
        sendLeaveWaterPacket();
        sendJoinRoomPacket(room);
    }
}
