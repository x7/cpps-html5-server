import { SledRacingScene as SharedSledRacingScene } from '../../../../../shared/game/scenes/games/sledracing/sledracing.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { endMinigame, hideRoom, showRoom } from '../gameHelper.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { sendLeaveSledPacket, sendSledMovePacket, sendSledReadyPacket } from '../../../../network/packets/world/waddlePacket.js';
import { SCENE_GAME_SLED_RACING } from '../../sceneNames.js';

export class SledRacingScene extends SharedSledRacingScene {
	constructor() {
		super(SCENE_GAME_SLED_RACING);
	}

	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}

	getBodyColor(colour) {
		return getColorTint(colour);
	}

	askQuit(onConfirm) {
		showPrompt("question", "Are you sure you want to quit this game?", null, () => {
			closePrompt();
			onConfirm();
		});
	}

	sendReady() {
		sendSledReadyPacket();
	}

	sendMove(code, y, time) {
		sendSledMovePacket(code, y, time);
	}

	sendGameOver(score, exitRoom) {
		endMinigame(this, score, exitRoom);
	}

	leaveGame(room) {
		sendLeaveSledPacket();
		if(room != null) {
			sendJoinRoomPacket(room);
		}
	}
}
