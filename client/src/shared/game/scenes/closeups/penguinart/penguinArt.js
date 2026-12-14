import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { BaseScene } from '../../baseScene.js';
import { addButtonStates } from '../../buttonHelper.js';

const ASSET_PATH = "/shared/assets";
export const SUBMIT_CLOSED = "Art submissions are closed.";
const ART_AREA = { x: 261, y: 113.1, width: 990, height: 740 };

export class PenguinArtScene extends BaseScene {
    constructor(sceneKey) {
        super(sceneKey);
        this.sceneKey = sceneKey;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "penguinart",
            paths: [`${ASSET_PATH}/interfaces/penguinart/penguinart.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpBurbankSmallBlack",
            paths: [`${ASSET_PATH}/fonts/cpBurbankSmallBlack.ttf`]
        });

        this.load.json("penguinartList", `${ASSET_PATH}/interfaces/penguinart/art.json`);
    }

    createContent() {
        // penguinartBlocker
        const penguinartBlocker = this.add.zone(0, 0, 1520, 960);
        penguinartBlocker.setOrigin(0, 0);

        // penguinartBackground
        this.add.image(0, 0, "penguinart", "background");

        // penguinartArtwork
        const penguinartArtwork = this.add.image(ART_AREA.x, ART_AREA.y, "penguinart", "plate");
        penguinartArtwork.setOrigin(0, 0);
        penguinartArtwork.visible = false;

        // penguinartOverlay
        this.add.image(0, 0, "penguinart", "overlay");

        // penguinartLoading
        const penguinartLoading = this.add.sprite(744.3, 488.2, "penguinart", "loading:0");
        penguinartLoading.visible = false;

        // penguinartPlate
        this.add.image(976.7, 830.6, "penguinart", "plate");

        // penguinartPage
        const penguinartPage = this.add.text(1159, 864, "", { fontFamily: "cpBurbankSmallBlack", fontSize: "26px", color: "#000000", align: "center" });
        penguinartPage.setOrigin(0.5, 0.5);

        // penguinartPrevious
        const penguinartPrevious = this.add.image(215.6, 468.4, "penguinart", "arrow");

        // penguinartNext
        const penguinartNext = this.add.image(1300.9, 468.4, "penguinart", "arrow");
        penguinartNext.setScale(-1, 1);

        // penguinartClose
        const penguinartClose = this.add.image(1472, 50.1, "penguinart", "close");

        // penguinartSubmit
        const penguinartSubmit = this.add.image(695, 521, "penguinart", "submit");

        this.artwork = penguinartArtwork;
        this.loading = penguinartLoading;
        this.page = penguinartPage;
        this.artIndex = 0;
        this.artList = this.cache.json.get("penguinartList") ?? [];

        // Setting all interactives sprites starts here
        penguinartBlocker.setInteractive();
        for(const button of [penguinartPrevious, penguinartNext, penguinartClose, penguinartSubmit]) {
            button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(penguinartPrevious, "arrow");
        addButtonStates(penguinartNext, "arrow");
        addButtonStates(penguinartClose, "close");
        addButtonStates(penguinartSubmit, "submit");

        penguinartPrevious.on("pointerup", () => this.showArt(this.artIndex - 1));
        penguinartNext.on("pointerup", () => this.showArt(this.artIndex + 1));
        penguinartClose.on("pointerup", () => this.sceneManager.stop(this.sceneKey));
        penguinartSubmit.on("pointerup", () => this.showSubmitClosed());
        // All interactive events end here

        if(!this.anims.exists("penguinart_loading")) {
            this.anims.create({
                key: "penguinart_loading",
                frames: this.anims.generateFrameNames("penguinart", { prefix: "loading:", start: 1, end: 19 }),
                frameRate: 24,
                repeat: -1
            });
        }

        this.showArt(0);
        this.sceneManager.sendToTop(this.sceneKey);
    }

    showSubmitClosed() {

    }

    showArt(idx) {
        const count = this.artList.length;
        if(count === 0) {
            return;
        }

        this.artIndex = (idx + count) % count;
        this.page.setText(`${this.artIndex + 1} / ${count}`);
        this.loadArt(this.artList[this.artIndex]);
    }

    loadArt(url) {
        const key = `penguinart_${url}`;
        if(this.textures.exists(key)) {
            this.setArt(key);
            return;
        }

        this.artwork.visible = false;
        this.loading.visible = true;
        this.loading.play("penguinart_loading");
        this.load.image(key, url);
        this.load.once(`filecomplete-image-${key}`, () => {
            if(this.artList[this.artIndex] === url) {
                this.setArt(key);
            }
        });
        this.load.once("loaderror", () => this.stopLoading());
        this.load.start();
    }

    setArt(key) {
        this.stopLoading();
        this.artwork.setTexture(key);
        this.artwork.setDisplaySize(ART_AREA.width, ART_AREA.height);
        this.artwork.visible = true;
    }

    stopLoading() {
        this.loading.stop();
        this.loading.visible = false;
    }
}
