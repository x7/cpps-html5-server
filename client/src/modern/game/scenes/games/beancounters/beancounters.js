import { BeanCountersScene as SharedBeanCountersScene } from "../../../../../shared/game/scenes/games/beancounters/beancounters";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_BEAN_COUNTERS } from "../../sceneNames";

export class BeanCountersScene extends SharedBeanCountersScene {
    constructor() {
        super(SCENE_GAME_BEAN_COUNTERS);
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
