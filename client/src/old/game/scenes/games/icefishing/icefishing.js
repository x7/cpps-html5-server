import { IceFishingScene as SharedIceFishingScene } from '../../../../../shared/game/scenes/games/icefishing/icefishing.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_ICE_FISHING } from '../../sceneNames.js';

const GRAY_ROD = 321;

export class IceFishingScene extends SharedIceFishingScene {
	constructor() {
		super(SCENE_GAME_ICE_FISHING);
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

	hasGrayRod() {
		return Object.values(ClientPenguin.getClient().getItems()).includes(GRAY_ROD);
	}
}
