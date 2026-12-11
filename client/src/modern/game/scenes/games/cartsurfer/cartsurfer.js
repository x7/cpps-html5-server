import { CartSurferScene as SharedCartSurferScene } from "../../../../../shared/game/scenes/games/cartsurfer/cartsurfer";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_CART_SURFER } from "../../sceneNames";

export class CartSurferScene extends SharedCartSurferScene {
    constructor() {
        super(SCENE_GAME_CART_SURFER);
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
