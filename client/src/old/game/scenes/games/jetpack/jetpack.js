import { JetPackAdventureScene as SharedJetPackAdventureScene } from '../../../../../shared/game/scenes/games/jetpack/jetpack.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_JET_PACK_ADVENTURE } from '../../sceneNames.js';

const GREEN_PUFFLE_HAND = 753;

export class JetPackAdventureScene extends SharedJetPackAdventureScene {
	constructor() {
		super(SCENE_GAME_JET_PACK_ADVENTURE);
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
		return ClientPenguin.getClient().getItems().hand === GREEN_PUFFLE_HAND;
	}
}
