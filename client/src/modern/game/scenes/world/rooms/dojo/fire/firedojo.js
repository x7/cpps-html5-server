import { FireDojoRoom } from "../../../../../../../shared/game/scenes/world/rooms/dojofire/dojofire.js";
import { CardDojoScene } from "../cardDojoScene.js";
import { SCENE_CLOSEUP_FIRE_INSTRUCTIONS, SCENE_CLOSEUP_FIRE_LEGEND, SCENE_GAME_FIRE_SENSEI, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_FIRE_DOJO } from "../../../../sceneNames";
import { onFireWaddle, setupFireMats } from "./firedojoHelper.js";

const FIRE_DOJO = {
	room: "dojofire",
	hint: "w.app.hint.cjfire",
	sensei: SCENE_GAME_FIRE_SENSEI,
	deck: "hasFireDeck",
	exitX: 360,
	exitY: 540,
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
		super(SCENE_ROOM_FIRE_DOJO, FIRE_DOJO);
	}
}
