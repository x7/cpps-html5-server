import { BookBaseScene } from '../../../../../shared/game/scenes/interfaces/library/library.js';
import { buyItem } from '../../prompt/buyItemHelper.js';
import { SCENE_GAME_BURNT_OUT_BULBS, SCENE_GAME_LIME_GREEN_DOJO_CLEAN, SCENE_GAME_MY_PUFFLE, SCENE_INTERFACE_BOOK, SCENE_INTERFACE_LIBRARY } from '../../sceneNames.js';

const GAMES = {
    book1: SCENE_GAME_MY_PUFFLE,
    book2: SCENE_GAME_BURNT_OUT_BULBS,
    book3: SCENE_GAME_LIME_GREEN_DOJO_CLEAN
};

const HOOKS = { bookScene: SCENE_INTERFACE_BOOK, pickUpItem: buyItem, games: GAMES };

export class LibraryScene extends BookBaseScene {
    constructor() {
        super(SCENE_INTERFACE_LIBRARY, "library", HOOKS);
    }
}

export class BookScene extends BookBaseScene {
    constructor() {
        super(SCENE_INTERFACE_BOOK, null, HOOKS);
    }
}
