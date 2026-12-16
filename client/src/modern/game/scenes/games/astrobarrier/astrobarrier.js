import { AstroBarrierScene as SharedAstroBarrierScene } from "../../../../../shared/game/scenes/games/astrobarrier/astrobarrier";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_ASTRO_BARRIER } from "../../sceneNames";

export class AstroBarrierScene extends SharedAstroBarrierScene {
    constructor() {
        super(SCENE_GAME_ASTRO_BARRIER);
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
