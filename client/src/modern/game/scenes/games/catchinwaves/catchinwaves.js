import { CatchinWavesScene as SharedCatchinWavesScene } from "../../../../../shared/game/scenes/games/catchinwaves/catchinwaves";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_CATCHIN_WAVES } from "../../sceneNames";

const RED_PUFFLE = 5;

export class CatchinWavesScene extends SharedCatchinWavesScene {
    constructor() {
        super(SCENE_GAME_CATCHIN_WAVES);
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

    getHandItem() {
        return this.getClient().getItems().hand;
    }

    hasRedPuffle() {
        return this.getClient().getPuffle()?.type === RED_PUFFLE;
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
