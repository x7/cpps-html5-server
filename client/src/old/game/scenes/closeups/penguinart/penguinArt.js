import { PenguinArtScene as SharedPenguinArtScene, SUBMIT_CLOSED } from '../../../../../shared/game/scenes/closeups/penguinart/penguinArt.js';
import { displayError } from '../../error/errorHelper.js';
import { SCENE_CLOSEUP_PENGUIN_ART } from '../../sceneNames.js';

export class PenguinArtScene extends SharedPenguinArtScene {
    constructor() {
        super(SCENE_CLOSEUP_PENGUIN_ART);
    }

    showSubmitClosed() {
        displayError({ errorMessage: SUBMIT_CLOSED });
    }
}
