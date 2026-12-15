import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { BaseScene } from '../../baseScene.js';
import { addButtonStates } from '../../buttonHelper.js';
import { playSteps } from '../../stepHelper.js';

const ASSET_PATH = "/shared/assets/interfaces/newsarchive";
const TEXT_COLOR = "#333333";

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
        for(let idx = data.papers.length - 1; idx >= 0; idx--) {
            this.addPaper(data, data.papers[idx], issues[idx]);
        }

        this.add.image(0, 0, "newsarchive-drawer", "front");

        const close = this.add.image(0, 0, "newsarchive-drawer", "close");
        close.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(close, "close");
        close.on("pointerup", () => this.sceneManager.stop(this.sceneKey));

        this.sceneManager.sendToTop(this.sceneKey);
    }

    addPaper(data, paper, issue) {
        const holder = this.add.container(paper.x, paper.y);
        holder.setScale(paper.scaleX, paper.scaleY);

        const art = this.add.container(0, data.artY[0]);
        art.add(this.add.image(0, 0, "newsarchive-drawer", "art"));
        art.add(this.addText(data.texts.date, issue.date, "cpBurbankSmall", 20, "left"));
        art.add(this.addText(data.texts.issue, `Issue #${issue.issue}`, "cpBurbankSmall", 20, "right"));
        art.add(this.addText(data.texts.title, issue.title.toUpperCase(), "cpBurbankSmallBold", 50, "center", 2));
        holder.add(art);

        const hit = this.add.zone(data.hit.x, data.hit.y, data.hit.width, data.hit.height);
        hit.setOrigin(0, 0);
        hit.setInteractive({ useHandCursor: true });
        holder.add(hit);

        hit.on("pointerover", () => this.moveArt(art, data, data.up));
        hit.on("pointerout", () => this.moveArt(art, data, data.down));
        hit.on("pointerup", () => this.sceneManager.launch(this.hooks.paperScene, { issue: issue.key }));
    }

    addText(rect, value, font, size, align, spacing = 0) {
        return this.add.text(rect.x, rect.y, value, {
            fontFamily: font,
            fontSize: `${size}px`,
            color: TEXT_COLOR,
            align: align,
            fixedWidth: rect.width,
            letterSpacing: spacing
        });
    }

    moveArt(art, data, [from, to]) {
        playSteps(this, art, from, to, (frame) => {
            art.y = data.artY[frame];
        });
    }
}
