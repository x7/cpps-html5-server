import { PizzatronScene as SharedPizzatronScene } from '../../../../../shared/game/scenes/games/pizzatron/pizzatron.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_PIZZATRON } from '../../sceneNames.js';

export class PizzatronScene extends SharedPizzatronScene {
	constructor() {
		super(SCENE_GAME_PIZZATRON);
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
}
