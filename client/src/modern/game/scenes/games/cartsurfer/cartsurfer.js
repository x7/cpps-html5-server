import { CartSurferScene as SharedCartSurferScene } from "../../../../../shared/game/scenes/games/cartsurfer/cartsurfer";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_CART_SURFER } from "../../sceneNames";

export class CartSurferScene extends SharedCartSurferScene {
    constructor() {
        super(SCENE_GAME_CART_SURFER);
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
