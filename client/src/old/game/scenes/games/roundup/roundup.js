import { PuffleRoundupScene as SharedPuffleRoundupScene } from '../../../../../shared/game/scenes/games/roundup/roundup.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_PUFFLE_ROUNDUP } from '../../sceneNames.js';

export class PuffleRoundupScene extends SharedPuffleRoundupScene {
	constructor() {
		super(SCENE_GAME_PUFFLE_ROUNDUP);
	}

	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}
}
