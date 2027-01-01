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
		this.starting = true;
		sendFieldOpPacket("start");
	}

	startDrill() {
		this.starting = false;
		loadDrill(this.hub, ClientPenguin.getClient().getFieldOp().game, (won) => this.endDrill(won));
	}

	endDrill(won) {
		if(!won) {
			this.startDrill();
			return;
		}

		closeDrill(this.hub);
		sendFieldOpPacket("finish");
	}
}
