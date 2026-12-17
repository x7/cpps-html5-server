import { JetPackAdventureScene as SharedJetPackAdventureScene } from "../../../../../shared/game/scenes/games/jetpack/jetpack";
import { getColorTint } from "../../../penguin/penguinClothing";
import { endMinigame, loadProgress, saveProgress, showRoom, startMinigame } from "../gameHelper";
import { SCENE_GAME_JET_PACK_ADVENTURE } from "../../sceneNames";

const GREEN_PUFFLE = 3;

export class JetPackAdventureScene extends SharedJetPackAdventureScene {
    constructor() {
        super(SCENE_GAME_JET_PACK_ADVENTURE);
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

    loadProgress() {
        return loadProgress(this);
    }

    saveProgress(progress) {
        saveProgress(this, progress);
    }

    getBodyColor() {
        return getColorTint(this.getClient().getColor());
    }

    hasPuffle() {
        return this.getClient().getPuffle()?.type === GREEN_PUFFLE;
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
