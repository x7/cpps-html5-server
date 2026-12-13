import { FindFourScene as SharedFindFourScene } from "../../../../../shared/game/scenes/games/findfour/findfour.js";
import { leaveFourTable } from "../../../../../shared/game/tables/fourTables.js";
import { sendTableMovePacket } from "../../../../network/packets/world/tablePacket";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_PROMPT } from "../../sceneNames";

export class FindFourScene extends SharedFindFourScene {
    constructor() {
        super(SCENE_GAME_FIND_FOUR);
    }

    askQuit(onConfirm) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: "Are you sure you want to quit this game?", onConfirm: onConfirm });
    }

    showQuitMessage(message) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: message, type: "ok" });
    }

    sendMove(column) {
        sendTableMovePacket(column);
    }

    leaveTable(sendLeave) {
        leaveFourTable(this.room, sendLeave);
    }
}
