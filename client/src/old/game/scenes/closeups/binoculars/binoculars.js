import { BinocularsScene as SharedBinocularsScene } from "../../../../../shared/game/scenes/closeups/binoculars/binoculars.js";
import { SCENE_CLOSEUP_BINOCULARS } from "../../sceneNames.js";

export class BinocularsScene extends SharedBinocularsScene {
    constructor() {
        super(SCENE_CLOSEUP_BINOCULARS);
    }
}
