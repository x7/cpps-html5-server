import { MISSION_1 } from '../../../../../shared/game/scenes/games/psamission/mission1/mission.js';
import { MISSION_2 } from '../../../../../shared/game/scenes/games/psamission/mission2/mission.js';
import { MISSION_3 } from '../../../../../shared/game/scenes/games/psamission/mission3/mission.js';
import { MISSION_4 } from '../../../../../shared/game/scenes/games/psamission/mission4/mission.js';
import { MISSION_5 } from '../../../../../shared/game/scenes/games/psamission/mission5/mission.js';
import { MISSION_6 } from '../../../../../shared/game/scenes/games/psamission/mission6/mission.js';
import { MISSION_7 } from '../../../../../shared/game/scenes/games/psamission/mission7/mission.js';
import { MISSION_8 } from '../../../../../shared/game/scenes/games/psamission/mission8/mission.js';
import { MISSION_9 } from '../../../../../shared/game/scenes/games/psamission/mission9/mission.js';
import { MISSION_10 } from '../../../../../shared/game/scenes/games/psamission/mission10/mission.js';
import { MISSION_11 } from '../../../../../shared/game/scenes/games/psamission/mission11/mission.js';
import { PsaMissionScene } from '../../../../../shared/game/scenes/games/psamission/psaMission.js';
import { sendMissionRoomPacket, sendPsaRewardPacket } from '../../../../network/packets/world/epfPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { buyItem } from '../../prompt/buyItemHelper.js';
import { hideRoom, showRoom } from '../gameHelper.js';
import { SCENE_GAME_PSA_MISSION_1, SCENE_GAME_PSA_MISSION_2, SCENE_GAME_PSA_MISSION_3, SCENE_GAME_PSA_MISSION_4, SCENE_GAME_PSA_MISSION_5, SCENE_GAME_PSA_MISSION_6, SCENE_GAME_PSA_MISSION_7, SCENE_GAME_PSA_MISSION_8, SCENE_GAME_PSA_MISSION_9, SCENE_GAME_PSA_MISSION_10, SCENE_GAME_PSA_MISSION_11, SCENE_INTERFACE_EPF_PHONE, SCENE_INTERFACE_PSA_MISSIONS } from '../../sceneNames.js';

class OldPsaMissionScene extends PsaMissionScene {
	hideWorld() {
		hideRoom(this);
	}

	showWorld() {
		showRoom(this);
	}

	ownsItem(itemId) {
		return ClientPenguin.getClient().ownsItem(itemId);
	}

	getPlayerColor() {
		return getColorTint(ClientPenguin.getClient().getColor());
	}

	buyItem(itemId) {
		buyItem(itemId);
	}

	sendRoom(room) {
		sendMissionRoomPacket(this.mission.number, room);
	}

	finish(medals) {
		const client = ClientPenguin.getClient();
		sendPsaRewardPacket(this.mission.number, medals > 30);
		client.setEpfMedals(client.getEpfMedals() + medals, client.getEpfCareerMedals() + medals);
	}

	openCatalog() {
		this.sceneManager.launch(SCENE_INTERFACE_EPF_PHONE);
	}

	leave(showMissions) {
		this.closeGame();
		if(showMissions) {
			this.sceneManager.launch(SCENE_INTERFACE_PSA_MISSIONS);
		}
	}
}

export class PsaMission1Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_1, MISSION_1);
	}
}

export class PsaMission2Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_2, MISSION_2);
	}
}

export class PsaMission3Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_3, MISSION_3);
	}
}

export class PsaMission4Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_4, MISSION_4);
	}
}

export class PsaMission5Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_5, MISSION_5);
	}
}

export class PsaMission6Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_6, MISSION_6);
	}
}

export class PsaMission7Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_7, MISSION_7);
	}
}

export class PsaMission8Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_8, MISSION_8);
	}
}

export class PsaMission9Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_9, MISSION_9);
	}
}

export class PsaMission10Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_10, MISSION_10);
	}
}

export class PsaMission11Scene extends OldPsaMissionScene {
	constructor() {
		super(SCENE_GAME_PSA_MISSION_11, MISSION_11);
	}
}
