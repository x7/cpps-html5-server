import { PuffleRescueScene as SharedPuffleRescueScene } from "../../../../../shared/game/scenes/games/pufflerescue/pufflerescue";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_PUFFLE_RESCUE } from "../../sceneNames";

export class PuffleRescueScene extends SharedPuffleRescueScene {
    constructor() {
        super(SCENE_GAME_PUFFLE_RESCUE);
    }

    hideWorld() {
        startMinigame(this);
    }

    sendGameOver(score, exitRoom = null, exitSpot = []) {
        endMinigame(this, score, exitRoom, exitSpot);
    }

    showWorld() {
        showRoom(this);
    }

    getBodyColor() {
        return getColorTint(this.getClient().getColor());
    }

    getPlayerName() {
        return this.getClient().getUsername();
    }

    hasItem(itemId) {
        return this.getClient().ownsItem(itemId);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
