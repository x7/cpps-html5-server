import { NewsArchiveBaseScene } from '../../../../../shared/game/scenes/interfaces/newsarchive/newsArchive.js';
import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { SCENE_CATALOG_FURNITURE, SCENE_INTERFACE_ARCHIVE_PAPER, SCENE_INTERFACE_NEWS_ARCHIVE } from '../../sceneNames.js';

const ASSET_PATH = "assets/interfaces/newsarchive";

export class NewsArchiveScene extends NewsArchiveBaseScene {
    constructor() {
        super(SCENE_INTERFACE_NEWS_ARCHIVE, { version: "old", paperScene: SCENE_INTERFACE_ARCHIVE_PAPER });
    }
}

export class ArchivePaperScene extends MovieScene {
    constructor() {
        super(SCENE_INTERFACE_ARCHIVE_PAPER);
    }

    init(data) {
        super.init(data);
        this.setMovie({
            assetKey: `newsarchive_${data.issue}_`,
            assetPath: `${ASSET_PATH}/${data.issue}`,
            fontPath: `${ASSET_PATH}/fonts`
        });
    }

    createContent() {
        // archivePaperBlocker
        const archivePaperBlocker = this.add.zone(0, 0, 1520, 960);
        archivePaperBlocker.setOrigin(0, 0);
        archivePaperBlocker.setInteractive();

        super.createContent();
    }

    createShell() {
        return {
            close: () => this.closeGame(),
            showWindow: () => showFeatureNotAdded(),
            getURL: () => showFeatureNotAdded(),
            showCatalogue: () => this.sceneManager.launch(SCENE_CATALOG_FURNITURE),
            showHint: () => {},
            closeHint: () => {}
        };
    }

    createExtras(shell) {
        return { getURL: shell.getURL };
    }
}
