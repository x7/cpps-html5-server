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

    sendGameOver(score, exitRoom = null) {
        endMinigame(this, score, exitRoom);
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

    // TODO: modern keeps no inventory on the client, only worn items count for now
    hasItem(itemId) {
        return Object.values(this.getClient().getItems()).includes(itemId);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
