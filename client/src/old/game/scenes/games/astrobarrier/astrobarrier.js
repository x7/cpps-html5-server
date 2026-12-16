import { AstroBarrierScene as SharedAstroBarrierScene } from '../../../../../shared/game/scenes/games/astrobarrier/astrobarrier.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { SCENE_GAME_ASTRO_BARRIER } from '../../sceneNames.js';

export class AstroBarrierScene extends SharedAstroBarrierScene {
	constructor() {
		super(SCENE_GAME_ASTRO_BARRIER);
	}

	hideWorld() {
		startMinigame(this);
	}

	sendGameOver(score, exitRoom = null) {
		endMinigame(this, score, exitRoom);
	}

	showWorld() {
		showRoom(this);
	}
}
