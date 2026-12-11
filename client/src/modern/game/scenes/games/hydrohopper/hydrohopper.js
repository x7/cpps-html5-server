import { HydroHopperScene as SharedHydroHopperScene } from "../../../../../shared/game/scenes/games/hydrohopper/hydrohopper";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_HYDRO_HOPPER } from "../../sceneNames";

export class HydroHopperScene extends SharedHydroHopperScene {
    constructor() {
        super(SCENE_GAME_HYDRO_HOPPER);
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

    getHandItem() {
        return this.getClient().getItems().hand;
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }
}
