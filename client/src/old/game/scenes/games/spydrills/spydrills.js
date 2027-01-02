import { SpyDrillsScene as SharedSpyDrillsScene } from '../../../../../shared/game/scenes/games/spydrills/spydrills.js';
import { sendFinishDrillPacket, sendRollDrillsPacket, sendStartDrillPacket } from '../../../../network/packets/world/epfPacket.js';
import { leaveMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { closePrompt, showPrompt } from '../../prompt/promptHelper.js';
import { SCENE_GAME_SPY_DRILLS } from '../../sceneNames.js';

export class SpyDrillsScene extends SharedSpyDrillsScene {
	constructor() {
		super(SCENE_GAME_SPY_DRILLS);
	}

	hideWorld() {
		startMinigame(this);
	}

	showWorld() {
		showRoom(this);
	}

	askQuit(onConfirm) {
		showPrompt("question", "Are you sure you want to quit this game?", null, () => {
			closePrompt();
			onConfirm();
		});
	}

	sendRoll() {
		sendRollDrillsPacket();
	}

	sendDrillStart(drill, attempt) {
		sendStartDrillPacket(drill, attempt);
	}

	sendDrillWon(drill, moves) {
		sendFinishDrillPacket(drill, moves);
	}

	leaveGame() {
		leaveMinigame(this);
	}
}
