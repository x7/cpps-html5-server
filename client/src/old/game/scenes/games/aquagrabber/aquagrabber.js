import { AquaGrabberScene as SharedAquaGrabberScene } from '../../../../../shared/game/scenes/games/aquagrabber/aquagrabber.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_AQUA_GRABBER } from '../../sceneNames.js';

const PINK_PUFFLE = 751;

export class AquaGrabberScene extends SharedAquaGrabberScene {
	constructor() {
		super(SCENE_GAME_AQUA_GRABBER);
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

	hasPuffle() {
		return ClientPenguin.getClient().getItems().hand === PINK_PUFFLE;
	}
}
