import { PizzatronScene as SharedPizzatronScene } from "../../../../../shared/game/scenes/games/pizzatron/pizzatron";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_PIZZATRON } from "../../sceneNames";

export class PizzatronScene extends SharedPizzatronScene {
    constructor() {
        super(SCENE_GAME_PIZZATRON);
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

    getBodyColor() {
        return getColorTint(this.sceneManager.getCurrentScene().client.getColor());
    }
}
