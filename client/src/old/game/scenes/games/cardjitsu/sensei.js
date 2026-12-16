import { SenseiScene as SharedSenseiScene } from '../../../../../shared/game/scenes/games/cardjitsu/sensei.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { sendGetNinjaPacket, sendJoinMatchPacket, sendJoinSenseiPacket, sendLeaveMatchPacket, sendVisitSenseiPacket } from '../../../../network/packets/world/waddlePacket.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { SCENE_GAME_SENSEI, SCENE_ROOM_DOJO } from '../../sceneNames.js';

const STARTER_DECK = 821;

export class SenseiScene extends SharedSenseiScene {
	constructor() {
		super(SCENE_GAME_SENSEI);
	}

	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}

	getPlayerColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}

	leaveRoom() {
		sendVisitSenseiPacket();
	}

	requestNinja() {
		sendGetNinjaPacket(true);
	}

	giveStarterDeck() {
		sendGetNinjaPacket();
		ClientPenguin.getClient().getInventory().push({ id: STARTER_DECK, type: 9 });
	}

	sendJoinMatch() {
		sendJoinMatchPacket();
	}

	sendJoinSensei() {
		sendJoinSenseiPacket();
	}

	sendLeaveMatch() {
		sendLeaveMatchPacket();
	}

	rejoinRoom() {
		sendJoinRoomPacket(SCENE_ROOM_DOJO);
	}
}
