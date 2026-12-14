import { DanceContestScene as SharedDanceContestScene } from "../../../../../shared/game/scenes/games/dancecontest/dancecontest";
import { getColorTint } from "../../../penguin/penguinClothing";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { endMinigame, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_DANCE_CONTEST } from "../../sceneNames";

const PURPLE_PUFFLE = 4;

export class DanceContestScene extends SharedDanceContestScene {
    constructor() {
        super(SCENE_GAME_DANCE_CONTEST);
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

    hasPurplePuffle() {
        return this.getClient().getPuffle()?.type === PURPLE_PUFFLE;
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }

    showFeatureNotAdded() {
        showFeatureNotAdded();
    }
}
