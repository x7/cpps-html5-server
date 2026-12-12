import { DanceContestScene as SharedDanceContestScene } from '../../../../../shared/game/scenes/games/dancecontest/dancecontest.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_DANCE_CONTEST } from '../../sceneNames.js';

const PURPLE_PUFFLE_HAND = 754;

export class DanceContestScene extends SharedDanceContestScene {
	constructor() {
		super(SCENE_GAME_DANCE_CONTEST);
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

	hasPurplePuffle() {
		return ClientPenguin.getClient().getItems().hand === PURPLE_PUFFLE_HAND;
	}

	showFeatureNotAdded() {
		showFeatureNotAdded();
	}
}
