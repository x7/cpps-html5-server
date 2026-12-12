import { JetPackAdventureScene as SharedJetPackAdventureScene } from "../../../../../shared/game/scenes/games/jetpack/jetpack";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_JET_PACK_ADVENTURE } from "../../sceneNames";

const GREEN_PUFFLE = 3;

export class JetPackAdventureScene extends SharedJetPackAdventureScene {
    constructor() {
        super(SCENE_GAME_JET_PACK_ADVENTURE);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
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
