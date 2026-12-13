import { FindFourScene as SharedFindFourScene } from '../../../../../shared/game/scenes/games/findfour/findfour.js';
import { withTableActions } from '../tables/tableActions.js';
import { SCENE_GAME_FIND_FOUR } from '../../sceneNames.js';

export class FindFourScene extends withTableActions(SharedFindFourScene, SCENE_GAME_FIND_FOUR) {
}
