import { CartSurferScene as SharedCartSurferScene } from '../../../../../shared/game/scenes/games/cartsurfer/cartsurfer.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_CART_SURFER } from '../../sceneNames.js';

const BLACK_PUFFLE_HAND = 752;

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

	hasPuffle() {
		return ClientPenguin.getClient().getItems().hand === BLACK_PUFFLE_HAND;
	}

	getBodyColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}
}
