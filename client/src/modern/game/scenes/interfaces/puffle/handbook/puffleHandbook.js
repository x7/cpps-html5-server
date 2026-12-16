import { BookBaseScene } from "../../../../../../shared/game/scenes/interfaces/library/library.js";
import { SCENE_INTERFACE_PUFFLE_HANDBOOK } from "../../../sceneNames";
import { adoptFromHandbook } from "./puffleHandbookHelper.js";

export class PuffleHandbookScene extends BookBaseScene {
	constructor() {
		super(SCENE_INTERFACE_PUFFLE_HANDBOOK, "pufflehandbook", { adoptPuffle: adoptFromHandbook });
	}
}
