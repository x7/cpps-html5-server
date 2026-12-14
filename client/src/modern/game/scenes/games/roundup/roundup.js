import { PuffleRoundupScene as SharedPuffleRoundupScene } from "../../../../../shared/game/scenes/games/roundup/roundup";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_PUFFLE_ROUNDUP } from "../../sceneNames";

export class PuffleRoundupScene extends SharedPuffleRoundupScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_ROUNDUP);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }
}
