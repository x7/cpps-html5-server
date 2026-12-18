import { WaterSenseiScene as SharedWaterSenseiScene } from '../../../../../shared/game/scenes/games/cardjitsuwater/waterSensei.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { sendGetWaterDeckPacket, sendGetNinjaPacket, sendJoinMatchPacket, sendJoinSenseiPacket, sendLeaveMatchPacket, sendVisitSenseiPacket } from '../../../../network/packets/world/waddlePacket.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { SCENE_GAME_WATER_SENSEI, SCENE_ROOM_WATER_DOJO } from '../../sceneNames.js';

const DECKS = [821, 8010];

export class WaterSenseiScene extends SharedWaterSenseiScene {
	constructor() {
		super(SCENE_GAME_WATER_SENSEI);
	}

	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}

	getPlayerColor(colour) {
		return getColorTint(colour);
	}

	getWornItems() {
		return Object.values(ClientPenguin.getClient().items).map(Number);
	}

	leaveRoom() {
		sendVisitSenseiPacket();
	}

	requestNinja() {
		sendGetNinjaPacket(true);
	}

	giveStarterDeck() {
		sendGetWaterDeckPacket();
		const inventory = ClientPenguin.getClient().getInventory();
		const missingDecks = DECKS.filter((deck) => !inventory.some((item) => Number(item.id) === deck));
		for(const id of missingDecks) {
			inventory.push({ id, type: 9 });
		}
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
		sendJoinRoomPacket(SCENE_ROOM_WATER_DOJO);
	}
}
