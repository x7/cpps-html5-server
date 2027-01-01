import Phaser from 'phaser';
import { SpyDrillsScene } from '../../../../../shared/game/scenes/games/spydrills/spydrills.js';
import { closeDrill, createDrillStage, loadDrill } from '../../../../../shared/game/scenes/games/spydrills/drillsHub.js';
import { sendFieldOpPacket } from '../../../../network/packets/world/epfPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { phoneScreen, placeOnPhone } from '../../interfaces/epfphone/epfphoneFieldOps.js';
import { SCENE_GAME_FIELD_OP } from '../../sceneNames.js';

export class FieldOpGameScene extends SpyDrillsScene {
	constructor() {
		super(SCENE_GAME_FIELD_OP);
	}

	startGame(movieHolder) {
		placeOnPhone(this, movieHolder);
		this.hub = createDrillStage(this, movieHolder, phoneScreen.width / 2, phoneScreen.height / 2);
		this.hub.loading.visible = true;
		this.askPuzzle();
	}

	askPuzzle() {
		this.starting = true;
		this.attempt = Phaser.Math.Between(1, 1000000);
		sendFieldOpPacket("start", { "attempt": this.attempt });
	}

	receivePuzzle(puzzle, attempt) {
		// an answer from before the phone was closed and opened again
		if(attempt !== this.attempt) {
			return;
		}

		this.starting = false;
		loadDrill(this.hub, ClientPenguin.getClient().getFieldOp().game, (won, moves) => this.endDrill(won, moves), puzzle);
	}

	endDrill(won, moves) {
		if(!won) {
			this.askPuzzle();
			return;
		}

		closeDrill(this.hub);
		sendFieldOpPacket("finish", { "moves": moves });
	}
}
