import { IceFishingScene as SharedIceFishingScene } from "../../../../../shared/game/scenes/games/icefishing/icefishing";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_ICE_FISHING } from "../../sceneNames";

const GRAY_ROD = 321;

export class IceFishingScene extends SharedIceFishingScene {
    constructor() {
        super(SCENE_GAME_ICE_FISHING);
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

    hasGrayRod() {
        return Object.values(this.getClient().getItems()).includes(GRAY_ROD);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
