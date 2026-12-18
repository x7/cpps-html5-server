import { FireDojoRoom } from '../../../../../../shared/game/scenes/world/rooms/dojofire/dojofire.js';
import { CardDojoScene } from '../dojo/cardDojoScene.js';
import { SCENE_ROOM_FIRE_DOJO, SCENE_CLOSEUP_FIRE_INSTRUCTIONS, SCENE_CLOSEUP_FIRE_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS } from '../../../sceneNames.js';
import { onFireWaddle, setupFireMats } from "./dojofireHelper.js";

const FIRE_DOJO = {
	room: "dojofire",
	hint: "fire_hint",
	sensei: "firesensei",
	spawnX: 1280,
	spawnY: 620,
	exitX: 360,
	exitY: 700,
	setupMats: setupFireMats,
	joinMat: onFireWaddle
};

const FireDojo = FireDojoRoom(CardDojoScene, {
	legend: SCENE_CLOSEUP_FIRE_LEGEND,
	instructions: SCENE_CLOSEUP_FIRE_INSTRUCTIONS,
	cards: SCENE_INTERFACE_NINJA_PROGRESS
});

export class FireDojoScene extends FireDojo {
	constructor() {
		super(SCENE_ROOM_FIRE_DOJO, "Fire Dojo", FIRE_DOJO);
	}
}
