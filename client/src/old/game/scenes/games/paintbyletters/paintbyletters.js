import { PaintByLettersScene } from '../../../../../shared/game/scenes/games/paintbyletters/paintbyletters.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_BURNT_OUT_BULBS, SCENE_GAME_LIME_GREEN_DOJO_CLEAN, SCENE_GAME_MY_PUFFLE } from '../../sceneNames.js';

class BookGameScene extends PaintByLettersScene {
	hideWorld() {
		startMinigame(this);
	}

	sendGameOver(score) {
		endMinigame(this, score);
	}

	showWorld() {
		showRoom(this);
	}

	getColor() {
		return ClientPenguin.getClient().getColor();
	}

	getBodyColor() {
		return getColorTint(this.getColor());
	}

	getHandItem() {
		return ClientPenguin.getClient().getItems().hand;
	}
}

export class MyPuffleScene extends BookGameScene {
	constructor() {
		super(SCENE_GAME_MY_PUFFLE, 'book1');
	}
}

export class BurntOutBulbsScene extends BookGameScene {
	constructor() {
		super(SCENE_GAME_BURNT_OUT_BULBS, 'book2');
	}
}

export class LimeGreenDojoCleanScene extends BookGameScene {
	constructor() {
		super(SCENE_GAME_LIME_GREEN_DOJO_CLEAN, 'book3');
	}
}
