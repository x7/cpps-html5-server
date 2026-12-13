import { FindFourScene as SharedFindFourScene } from '../../../../../shared/game/scenes/games/findfour/findfour.js';
import { leaveFourTable } from '../../../../../shared/game/tables/fourTables.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendTableMovePacket } from '../../../../network/packets/world/tablePacket.js';
import { SCENE_GAME_FIND_FOUR } from '../../sceneNames.js';

export class FindFourScene extends SharedFindFourScene {
	constructor() {
		super(SCENE_GAME_FIND_FOUR);
	}

	askQuit(onConfirm) {
		showPrompt("question", "Are you sure you want to quit this game?", null, () => {
			closePrompt();
			onConfirm();
		});
	}

	showQuitMessage(message) {
		showPrompt("ok", message);
	}

	sendMove(column) {
		sendTableMovePacket(column);
	}

	leaveTable(sendLeave) {
		leaveFourTable(this.room, sendLeave);
	}
}
