import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { BaseScene } from '../../baseScene.js';
import { addButtonStates } from '../../buttonHelper.js';
import { addPaper } from "./newsArchiveHelper.js";

const ASSET_PATH = "/shared/assets/interfaces/newsarchive";
export class NewsArchiveBaseScene extends BaseScene {
    constructor(sceneKey, hooks) {
        super(sceneKey);
        this.sceneKey = sceneKey;
        this.hooks = hooks;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "newsarchive-drawer",
            paths: [`${ASSET_PATH}/newsarchive-drawer.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "newsarchive-drawer-data",
            paths: [`${ASSET_PATH}/newsarchive-drawerData.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "newsarchive-list",
            paths: [`${ASSET_PATH}/newsarchive-list.json`]
        });

        for(const font of ["cpBurbankSmall", "cpBurbankSmallBold"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }
    }

    createContent() {
        const data = this.cache.json.get("newsarchive-drawer-data");
        const issues = this.cache.json.get("newsarchive-list")[this.hooks.version];

        const blocker = this.add.zone(0, 0, 1520, 960);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();

        this.add.image(0, 0, "newsarchive-drawer", "back");
        for(let index = data.papers.length - 1; index >= 0; index--) {
            addPaper(this, data, data.papers[index], issues[index]);
        }

        this.add.image(0, 0, "newsarchive-drawer", "front");

        const close = this.add.image(0, 0, "newsarchive-drawer", "close");
        close.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(close, "close");
        close.on("pointerup", () => this.sceneManager.stop(this.sceneKey));

        this.sceneManager.sendToTop(this.sceneKey);
    }
}
