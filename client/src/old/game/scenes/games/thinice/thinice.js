import { ThinIceScene as SharedThinIceScene } from '../../../../../shared/game/scenes/games/thinice/thinice.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_THIN_ICE } from '../../sceneNames.js';

export class ThinIceScene extends SharedThinIceScene {
	constructor() {
		super(SCENE_GAME_THIN_ICE);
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
}
