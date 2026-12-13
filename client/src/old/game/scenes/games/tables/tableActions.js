import { leaveRoomTable } from '../../../../../shared/game/tables/roomTables.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { sendTableMovePacket } from '../../../../network/packets/world/tablePacket.js';

// old prompts and packets for a shared table game widget
export function withTableActions(Base, key) {
	return class extends Base {
		constructor() {
			super(key);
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

		sendMove(move) {
			sendTableMovePacket(move);
		}

		leaveTable(sendLeave) {
			leaveRoomTable(this.room, sendLeave);
		}
	};
}
