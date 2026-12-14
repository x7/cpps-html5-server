import { PuffleRoundupScene as SharedPuffleRoundupScene } from '../../../../../shared/game/scenes/games/roundup/roundup.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_PUFFLE_ROUNDUP } from '../../sceneNames.js';

export class PuffleRoundupScene extends SharedPuffleRoundupScene {
	constructor() {
		super(SCENE_GAME_PUFFLE_ROUNDUP);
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
