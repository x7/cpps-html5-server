import { FindFourScene as SharedFindFourScene } from "../../../../../shared/game/scenes/games/findfour/findfour.js";
import { withTableActions } from "../tables/tableActions";
import { SCENE_GAME_FIND_FOUR } from "../../sceneNames";

export class FindFourScene extends withTableActions(SharedFindFourScene, SCENE_GAME_FIND_FOUR) {
}
