import { CatchinWavesScene as SharedCatchinWavesScene } from '../../../../../shared/game/scenes/games/catchinwaves/catchinwaves.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_CATCHIN_WAVES } from '../../sceneNames.js';

const RED_PUFFLE_HAND = 755;

export class CatchinWavesScene extends SharedCatchinWavesScene {
	constructor() {
		super(SCENE_GAME_CATCHIN_WAVES);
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

	hasRedPuffle() {
		return this.getHandItem() === RED_PUFFLE_HAND;
	}
}
