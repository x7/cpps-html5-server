import { CardJitsuWaterScene as SharedCardJitsuWaterScene } from '../../../../../shared/game/scenes/games/cardjitsuwater/cardjitsuwater.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { sendWaterMovePacket, sendWaterReadyPacket, sendLeaveWaterPacket } from '../../../../network/packets/world/waddlePacket.js';
import { SCENE_GAME_CARD_JITSU_WATER } from '../../sceneNames.js';

export class CardJitsuWaterScene extends SharedCardJitsuWaterScene {
	constructor() {
		super(SCENE_GAME_CARD_JITSU_WATER);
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

	sendReady() {
		sendWaterReadyPacket();
	}

	sendMove(choice, value) {
		sendWaterMovePacket(choice, value);
	}

	leaveGame(room) {
		sendLeaveWaterPacket();
		sendJoinRoomPacket(room);
	}
}
