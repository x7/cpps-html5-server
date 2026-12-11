import { CartSurferScene as SharedCartSurferScene } from '../../../../../shared/game/scenes/games/cartsurfer/cartsurfer.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_CART_SURFER } from '../../sceneNames.js';

export class CartSurferScene extends SharedCartSurferScene {
	constructor() {
		super(SCENE_GAME_CART_SURFER);
	}

	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}

	getBodyColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}
}
