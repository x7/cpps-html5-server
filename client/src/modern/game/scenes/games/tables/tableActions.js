import { leaveRoomTable } from "../../../../../shared/game/tables/roomTables.js";
import { sendTableMovePacket } from "../../../../network/packets/world/tablePacket";
import { SCENE_GAME_PROMPT } from "../../sceneNames";

// modern prompts and packets for a shared table game widget
export function withTableActions(Base, key) {
    return class extends Base {
        constructor() {
            super(key);
        }

        askQuit(onConfirm) {
            this.sceneManager.launch(SCENE_GAME_PROMPT, { message: "Are you sure you want to quit this game?", onConfirm: onConfirm });
        }

        showQuitMessage(message) {
            this.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, type: "ok" });
        }

        sendMove(move) {
            sendTableMovePacket(move);
        }

        leaveTable(sendLeave) {
            leaveRoomTable(this.room, sendLeave);
        }
    };
}
