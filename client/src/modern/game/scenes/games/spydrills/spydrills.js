import { SpyDrillsScene as SharedSpyDrillsScene } from "../../../../../shared/game/scenes/games/spydrills/spydrills";
import { sendFinishDrillPacket, sendRollDrillsPacket, sendStartDrillPacket } from "../../../../network/packets/world/drillsPacket";
import { leaveMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_PROMPT, SCENE_GAME_SPY_DRILLS } from "../../sceneNames";

export class SpyDrillsScene extends SharedSpyDrillsScene {
    constructor() {
        super(SCENE_GAME_SPY_DRILLS);
    }

    hideWorld() {
        startMinigame(this);
    }

    showWorld() {
        showRoom(this);
    }

    askQuit(onConfirm) {
        this.sceneManager.launch(SCENE_GAME_PROMPT, { message: "Are you sure you want to quit this game?", onConfirm: onConfirm });
    }

    sendRoll() {
        sendRollDrillsPacket();
    }

    sendDrillStart(drill, attempt) {
        sendStartDrillPacket(drill, attempt);
    }

    sendDrillWon(drill, moves) {
        sendFinishDrillPacket(drill, moves);
    }

    leaveGame() {
        leaveMinigame(this);
    }
}
