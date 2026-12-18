import { WaterDojoRoom } from "../../../../../../../shared/game/scenes/world/rooms/dojowater/dojowater.js";
import { CardDojoScene } from "../cardDojoScene.js";
import { SCENE_CLOSEUP_WATER_INSTRUCTIONS, SCENE_CLOSEUP_WATER_LEGEND, SCENE_GAME_WATER_SENSEI, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_WATER_DOJO } from "../../../../sceneNames";
import { onWaterWaddle, setupWaterMats } from "./waterdojoHelper.js";

const WATER_DOJO = {
	room: "dojowater",
	hint: "w.app.hint.cjwater",
	sensei: SCENE_GAME_WATER_SENSEI,
	deck: "hasWaterDeck",
	exitX: 580,
	exitY: 420,
	setupMats: setupWaterMats,
	joinMat: onWaterWaddle
};

const WaterDojo = WaterDojoRoom(CardDojoScene, {
	legend: SCENE_CLOSEUP_WATER_LEGEND,
	instructions: SCENE_CLOSEUP_WATER_INSTRUCTIONS,
	cards: SCENE_INTERFACE_NINJA_PROGRESS
});

export class WaterDojoScene extends WaterDojo {
	constructor() {
		super(SCENE_ROOM_WATER_DOJO, WATER_DOJO);
	}
}
