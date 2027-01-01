import { PuffleRescueScene as SharedPuffleRescueScene } from '../../../../../shared/game/scenes/games/pufflerescue/pufflerescue.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_PUFFLE_RESCUE } from '../../sceneNames.js';
import { sendGetInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket.js';

export class PuffleRescueScene extends SharedPuffleRescueScene {
	constructor() {
		super(SCENE_GAME_PUFFLE_RESCUE);
	}

	createContent() {
		super.createContent();
		sendGetInventoryPacket();
	}

	hideWorld() {
		startMinigame(this);
	}

	sendGameOver(score, exitRoom = null, exitSpot = []) {
		endMinigame(this, score, exitRoom, exitSpot);
	}

	showWorld() {
		showRoom(this);
	}

	getBodyColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}

	getPlayerName() {
		return ClientPenguin.getClient().getUsername();
	}

	hasItem(itemId) {
		return ClientPenguin.getClient().ownsItem(itemId);
	}
}
