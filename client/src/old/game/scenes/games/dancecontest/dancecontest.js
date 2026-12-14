import { DanceContestScene as SharedDanceContestScene } from '../../../../../shared/game/scenes/games/dancecontest/dancecontest.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_DANCE_CONTEST } from '../../sceneNames.js';

const PURPLE_PUFFLE_HAND = 754;

export class DanceContestScene extends SharedDanceContestScene {
	constructor() {
		super(SCENE_GAME_DANCE_CONTEST);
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

	hasPurplePuffle() {
		return ClientPenguin.getClient().getItems().hand === PURPLE_PUFFLE_HAND;
	}

	showFeatureNotAdded() {
		showFeatureNotAdded();
	}
}
