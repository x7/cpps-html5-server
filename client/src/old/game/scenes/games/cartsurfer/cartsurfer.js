import { CartSurferScene as SharedCartSurferScene } from '../../../../../shared/game/scenes/games/cartsurfer/cartsurfer.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_CART_SURFER } from '../../sceneNames.js';

export class CartSurferScene extends SharedCartSurferScene {
	constructor() {
		super(SCENE_GAME_CART_SURFER);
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
