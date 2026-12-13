import { MancalaScene as SharedMancalaScene } from '../../../../../shared/game/scenes/games/mancala/mancala.js';
import { withTableActions } from '../tables/tableActions.js';
import { SCENE_GAME_MANCALA } from '../../sceneNames.js';

export class MancalaScene extends withTableActions(SharedMancalaScene, SCENE_GAME_MANCALA) {
}
