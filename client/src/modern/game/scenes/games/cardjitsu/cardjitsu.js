import { CardJitsuScene as SharedCardJitsuScene } from "../../../../../shared/game/scenes/games/cardjitsu/cardjitsu.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendCardMovePacket, sendCardReadyPacket, sendLeaveCardPacket } from "../../../../network/packets/world/waddlePacket";
import { SCENE_GAME_CARD_JITSU, SCENE_GAME_PROMPT } from "../../sceneNames";

export class CardJitsuScene extends SharedCardJitsuScene {
    constructor() {
        super(SCENE_GAME_CARD_JITSU);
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

    askQuit(onConfirm) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: "Are you sure you want to quit this game?", onConfirm: onConfirm });
    }

    showMessage(message, onClose) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, type: "ok" });
        this.sceneManager.get(SCENE_GAME_PROMPT).events.once("shutdown", onClose);
    }

    sendReady() {
        sendCardReadyPacket();
    }

    sendMove(instr, value) {
        sendCardMovePacket(instr, value);
    }

    leaveGame(room) {
        sendLeaveCardPacket();
        sendJoinRoomPacket(room);
    }
}
