import { WaterDojoRoom } from '../../../../../../shared/game/scenes/world/rooms/dojowater/dojowater.js';
import { CardDojoScene } from '../dojo/cardDojoScene.js';
import { SCENE_ROOM_WATER_DOJO, SCENE_CLOSEUP_WATER_INSTRUCTIONS, SCENE_CLOSEUP_WATER_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS } from '../../../sceneNames.js';
import { onWaterWaddle, setupWaterMats } from "./dojowaterHelper.js";

const WATER_DOJO = {
	room: "dojowater",
	hint: "water_hint",
	sensei: "watersensei",
	spawnX: 760,
	spawnY: 700,
	exitX: 760,
	exitY: 650,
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
		super(SCENE_ROOM_WATER_DOJO, "Water Dojo", WATER_DOJO);
	}
}
