import { TreasureHuntScene as SharedTreasureHuntScene } from '../../../../../shared/game/scenes/games/treasurehunt/treasurehunt.js';
import { withTableActions } from '../tables/tableActions.js';
import { SCENE_GAME_TREASURE_HUNT } from '../../sceneNames.js';

export class TreasureHuntScene extends withTableActions(SharedTreasureHuntScene, SCENE_GAME_TREASURE_HUNT) {
}
