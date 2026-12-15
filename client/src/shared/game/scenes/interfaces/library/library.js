import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { launchMinigame } from '../../../minigames/minigames.js';
import { BaseScene } from '../../baseScene.js';
import { playSteps } from '../../stepHelper.js';

const ASSET_PATH = "/shared/assets/interfaces/library";
const ALPHA_OVER = 0.4;
const HIDDEN = 0.001;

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
            name: this.atlasKey(),
            paths: [`${ASSET_PATH}/${this.atlasKey()}.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "library-data",
            paths: [`${ASSET_PATH}/library-data.json`]
        });
    }

    atlasKey() {
        return `library-${this.book}`;
    }

    createContent() {
        const blocker = this.add.zone(0, 0, 1520, 960);
        blocker.setOrigin(0, 0);
        blocker.setInteractive();

        this.pages = this.cache.json.get("library-data")[this.book].pages;
        this.layer = null;
        this.showPage(0);
        this.sceneManager.sendToTop(this.sceneKey);
    }

    showPage(idx) {
        if(this.layer) {
            this.layer.destroy();
        }

        this.time.removeAllEvents();
        this.layer = this.add.container(0, 0);
        this.page = this.addPiece(`page${idx}`, 1);
        for(const item of this.pages[idx].items) {
            this.addItem(item);
        }
    }

    addItem(item) {
        const [over, out] = this.hoverHandlers(item.hover ?? {});
        const target = this.addHitArea(item);
        target.on("pointerover", over);
        target.on("pointerout", out);
        target.on("pointerup", () => this.runAction(item.action));
    }

    addHitArea(item) {
        if(item.hitPiece) {
            const image = this.addPiece(item.hitPiece, HIDDEN);
            image.setInteractive({ pixelPerfect: true, useHandCursor: true });

            return image;
        }

        const [x, y, width, height] = item.hit;
        const zone = this.add.zone(x, y, width, height);
        zone.setOrigin(0, 0);
        zone.setInteractive({ useHandCursor: true });
        this.layer.add(zone);

        return zone;
    }

    hoverHandlers(hover) {
        if(hover.type === "patch") {
            const image = this.addPiece(hover.piece, 1);
            image.setVisible(false);

            return [() => image.setVisible(true), () => image.setVisible(false)];
        }

        if(hover.type === "swap") {
            const { page } = this;
            const normal = page.frame.name;

            return [() => page.setFrame(hover.piece), () => page.setFrame(normal)];
        }

        if(hover.type === "alpha") {
            const image = this.addPiece(hover.piece, 0);

            return [() => image.setAlpha(ALPHA_OVER), () => image.setAlpha(0)];
        }

        if(hover.type === "turn") {
            const image = this.addPiece(`${hover.piece}:0`, 1);
            const show = (frame) => image.setFrame(`${hover.piece}:${frame % hover.frames}`);
            const over = () => playSteps(this, image, hover.over, hover.off - 1, show);
            const out = () => playSteps(this, image, hover.off, hover.frames, show);

            return [over, out];
        }

        return [() => {}, () => {}];
    }

    addPiece(frame, alpha) {
        const image = this.add.image(0, 0, this.atlasKey(), frame);
        image.setAlpha(alpha);
        this.layer.add(image);

        return image;
    }

    openGame(name) {
        this.sceneManager.stop(this.sceneKey);
        launchMinigame(this.sceneManager, this.hooks.games[name]);
    }

    runAction([type, value]) {
        const actions = {
            page: () => this.showPage(value),
            close: () => this.sceneManager.stop(this.sceneKey),
            item: () => this.hooks.pickUpItem(value),
            open: () => this.sceneManager.launch(this.hooks.bookScene, { book: value }),
            game: () => this.openGame(value)
        };

        actions[type]();
    }
}
