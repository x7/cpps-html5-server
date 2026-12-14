import { CardJitsuScene as SharedCardJitsuScene } from '../../../../../shared/game/scenes/games/cardjitsu/cardjitsu.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket.js';
import { sendCardMovePacket, sendCardReadyPacket, sendLeaveCardPacket } from '../../../../network/packets/world/waddlePacket.js';
import { SCENE_GAME_CARD_JITSU, SCENE_PROMPT } from '../../sceneNames.js';

export class CardJitsuScene extends SharedCardJitsuScene {
	constructor() {
		super(SCENE_GAME_CARD_JITSU);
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

	askQuit(onConfirm) {
		showPrompt("question", "Are you sure you want to quit this game?", null, () => {
			closePrompt();
			onConfirm();
		});
	}

	showMessage(message, onClose) {
		showPrompt("ok", message);
		this.sceneManager.get(SCENE_PROMPT).events.once("shutdown", onClose);
	}

	sendReady() {
		sendCardReadyPacket();
	}

	sendMove(instr, value) {
		sendCardMovePacket(instr, value);
	}

	leaveGame(room) {
		sendLeaveCardPacket();
		sendJoinRoomPacket(room);
	}
}
