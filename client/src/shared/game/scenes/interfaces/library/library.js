import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { BaseScene } from '../../baseScene.js';
import { getAtlasKey, showPage } from "./libraryHelper.js";

const ASSET_PATH = "/shared/assets/interfaces/library";
export class BookBaseScene extends BaseScene {
    constructor(sceneKey, book, hooks) {
        super(sceneKey);
        this.sceneKey = sceneKey;
        this.book = book;
        this.hooks = hooks;
    }

    init(data = {}) {
        super.init(data);
        if(data.book) {
            this.book = data.book;
        }
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: getAtlasKey(this),
            paths: [`${ASSET_PATH}/${getAtlasKey(this)}.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "library-data",
            paths: [`${ASSET_PATH}/library-data.json`]
        });
    }

    createContent() {
        const blocker = this.add.zone(0, 0, 1520, 960);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();

        this.pages = this.cache.json.get("library-data")[this.book].pages;
        this.layer = null;
        showPage(this, 0);
        this.sceneManager.sendToTop(this.sceneKey);
    }
}
