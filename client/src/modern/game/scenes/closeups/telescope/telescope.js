import { TelescopeScene as SharedTelescopeScene } from "../../../../../shared/game/scenes/closeups/telescope/telescope.js";
import { SCENE_CLOSEUP_TELESCOPE } from "../../sceneNames.js";

export class TelescopeScene extends SharedTelescopeScene {
    constructor() {
        super(SCENE_CLOSEUP_TELESCOPE);
    }
}
