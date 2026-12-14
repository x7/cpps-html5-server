import { SledRacingScene as SharedSledRacingScene } from "../../../../../shared/game/scenes/games/sledracing/sledracing.js";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, hideRoom, showRoom } from "../gameHelper";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendLeaveSledPacket, sendSledMovePacket, sendSledReadyPacket } from "../../../../network/packets/world/waddlePacket";
import { SCENE_GAME_PROMPT, SCENE_GAME_SLED_RACING } from "../../sceneNames";

export class SledRacingScene extends SharedSledRacingScene {
    constructor() {
        super(SCENE_GAME_SLED_RACING);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getBodyColor(colour) {
        return getColorTint(colour);
    }

    askQuit(onConfirm) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: "Are you sure you want to quit this game?", onConfirm: onConfirm });
    }

    sendReady() {
        sendSledReadyPacket();
    }

    sendMove(code, y, time) {
        sendSledMovePacket(code, y, time);
    }

    sendGameOver(score, exitRoom) {
        endMinigame(this, score, exitRoom);
    }

    leaveGame(room) {
        sendLeaveSledPacket();
        if(room != null) {
            sendJoinRoomPacket(room);
        }
    }
}
