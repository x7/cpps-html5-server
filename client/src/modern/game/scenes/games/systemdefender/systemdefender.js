import { SystemDefenderScene as SharedSystemDefenderScene } from "../../../../../shared/game/scenes/games/systemdefender/systemdefender";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_SYSTEM_DEFENDER } from "../../sceneNames";

export class SystemDefenderScene extends SharedSystemDefenderScene {
    constructor() {
        super(SCENE_GAME_SYSTEM_DEFENDER);
    }

    hideWorld() {
        startMinigame(this);
    }

    sendGameOver(score, exitRoom = null) {
        endMinigame(this, score, exitRoom);
    }

    showWorld() {
        showRoom(this);
    }
}
