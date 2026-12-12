import { PizzatronScene as SharedPizzatronScene } from "../../../../../shared/game/scenes/games/pizzatron/pizzatron";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_PIZZATRON } from "../../sceneNames";

export class PizzatronScene extends SharedPizzatronScene {
    constructor() {
        super(SCENE_GAME_PIZZATRON);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getBodyColor() {
        return getColorTint(this.sceneManager.getCurrentScene().client.getColor());
    }
}
