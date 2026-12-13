import { AquaGrabberScene as SharedAquaGrabberScene } from "../../../../../shared/game/scenes/games/aquagrabber/aquagrabber";
import { getColorTint } from "../../../penguin/penguinClothing";
import { hideRoom, showRoom } from "../gameHelper";
import { SCENE_GAME_AQUA_GRABBER } from "../../sceneNames";

// puffleHelper is left out on purpose, importing it here breaks its import cycle
const PINK_PUFFLE = 1;

export class AquaGrabberScene extends SharedAquaGrabberScene {
    constructor() {
        super(SCENE_GAME_AQUA_GRABBER);
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getClient() {
        return this.sceneManager.getCurrentScene().client;
    }

    getBodyColor() {
        return getColorTint(this.getClient().getColor());
    }

    // the puffle helper only ever came along for pink puffles
    hasPuffle() {
        const puffle = this.getClient().getPuffle();

        return puffle?.type === PINK_PUFFLE;
    }
}
