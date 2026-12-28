import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { placeOnPhone } from '../../interfaces/epfphone/epfphoneFieldOps.js';
import { SCENE_FIELD_OP_COMPLETE } from '../../sceneNames.js';
import { showObjectiveView, updateMessage } from './fieldOpCompleteHelper.js';

export class FieldOpCompleteScene extends MovieScene {
	constructor() {
		super(SCENE_FIELD_OP_COMPLETE);
	}

	init(data) {
		super.init(data);
		this.message = null;
		this.setMovie({
			assetKey: "fieldopcomplete_",
			assetPath: "assets/interfaces/fieldopcomplete"
		});
	}

	startGame(movieHolder) {
		placeOnPhone(this, movieHolder);
		super.startGame(movieHolder);
		showObjectiveView(this);
	}

	tick() {
		super.tick();
		updateMessage(this.message);
	}
}
