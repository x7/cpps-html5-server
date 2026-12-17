import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { SCENE_CLOSEUP_EPF_WELCOME } from '../../sceneNames.js';

export class EpfWelcomeScene extends MovieScene {
    constructor() {
        super(SCENE_CLOSEUP_EPF_WELCOME);
    }

    init(data) {
        super.init(data);
        this.setMovie({
            assetKey: "epfinitiated",
            assetPath: "assets/interfaces/epfinitiated"
        });
    }

    createContent() {
        // epfWelcomeBlocker
        const epfWelcomeBlocker = this.add.zone(0, 0, 1520, 960);
        epfWelcomeBlocker.setOrigin(0, 0);
        epfWelcomeBlocker.setInteractive();

        super.createContent();
    }

    createShell() {
        return { close: () => this.closeGame() };
    }

    createExtras() {
        return {
            getCurrentInterface: () => ({ closeContent: () => this.closeGame() }),
            getCurrentShell: () => ({ getLanguageAbbreviation: () => "EN" })
        };
    }
}
