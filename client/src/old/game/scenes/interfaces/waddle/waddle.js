import { WaddleScene } from '../../../../../shared/game/scenes/waddle/waddleScene.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getWaddleTitle, leaveWaddle } from '../../world/waddles/waddleHelper.js';
import { SCENE_INTERFACE_WADDLE } from '../../sceneNames.js';

export class InterfaceWaddleScene extends WaddleScene {
	constructor() {
		super(SCENE_INTERFACE_WADDLE, { fonts: ["cpArialNarrow"], titleFont: "cpArialNarrow", nameFont: "Arial" });
	}

	getTitle() {
		return getWaddleTitle(this.waddle);
	}

	getUsername() {
		return ClientPenguin.getClient().getUsername();
	}

	leaveWaddle() {
		leaveWaddle(this.room);
	}
}
