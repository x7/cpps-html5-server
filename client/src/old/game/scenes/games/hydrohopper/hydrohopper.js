import { HydroHopperScene as SharedHydroHopperScene } from '../../../../../shared/game/scenes/games/hydrohopper/hydrohopper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_HYDRO_HOPPER } from '../../sceneNames.js';

export class HydroHopperScene extends SharedHydroHopperScene {
	constructor() {
		super(SCENE_GAME_HYDRO_HOPPER);
	}

	hideWorld() {
		startMinigame(this);
	}

	sendGameOver(score, exitRoom = null) {
		endMinigame(this, score, exitRoom);
	}

	showWorld() {
		showRoom(this);
	}

	getBodyColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}

	getHandItem() {
		return ClientPenguin.getClient().getItems().hand;
	}
}
