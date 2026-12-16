import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { createPaper, showPage } from "./newspaperPaper.js";
import { pressKey } from "./newspaperNavigation.js";
import { canScroll, hideScrollButtons, hoverScroll, scrollTo, scrollToEnd, stopScrolling } from "./newspaperScroll.js";

const ARCHIVE_PATH = "/shared/assets/interfaces/newsarchive";

export class NewspaperBaseScene extends BaseScene {
    constructor(sceneKey, shell) {
        super(sceneKey);
        this.sceneKey = sceneKey;
        this.shell = shell;
    }

    init(data = {}) {
        super.init(data);
        this.issue = data.issue ?? null;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: this.shell.key,
            paths: [this.shell.path]
        });

        if(this.issue == null) {
            return;
        }

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: this.issue,
            paths: [`${ARCHIVE_PATH}/${this.issue}.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: `${this.issue}-data`,
            paths: [`${ARCHIVE_PATH}/${this.issue}-data.json`]
        });
    }

    createContent() {
        this.scrolling = false;
        this.flipping = false;
        this.overlayOpen = false;
        this.scrollZone = null;
        this.shellKey = this.shell.key;
        this.issueKey = this.issue;

        this.newsData = this.issue ? this.cache.json.get(`${this.issue}-data`) : this.shell.current;

        createPaper(this);
        showPage(this, "front");

        // newspaperScrollUpButton
        const newspaperScrollUpButton = this.add.image(0, 0, this.shellKey, "newspaper/scrollButton");
        newspaperScrollUpButton.setOrigin(0, 1);
        newspaperScrollUpButton.setScale(1, -1);

        // newspaperScrollDownButton
        const newspaperScrollDownButton = this.add.image(0, 960, this.shellKey, "newspaper/scrollButton");
        newspaperScrollDownButton.setOrigin(0, 1);

        // newspaperCloseButton
        const newspaperCloseButton = this.add.image(1470, 44, this.shellKey, "newspaper/close");

        this.scrollUpButton = newspaperScrollUpButton;
        this.scrollDownButton = newspaperScrollDownButton;
        this.scrollUpButton.alpha = 1;
        this.scrollDownButton.alpha = 1;
        this.time.delayedCall(500, () => {
            hideScrollButtons(this);
        });

        // Setting all interactives sprites starts here
        newspaperScrollUpButton.setInteractive({ useHandCursor: true });
        newspaperScrollDownButton.setInteractive({ useHandCursor: true });
        newspaperCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        newspaperScrollUpButton.input.enabled = false;
        newspaperScrollDownButton.input.enabled = false;
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(newspaperCloseButton, "newspaper/close");

        newspaperCloseButton.on("pointerup", () => {
            this.sceneManager.stop(this.sceneKey);
        });

        newspaperScrollUpButton.on("pointerdown", () => {
            scrollToEnd(this, "up");
        });

        newspaperScrollDownButton.on("pointerdown", () => {
            scrollToEnd(this, "down");
        });
        // All interactive events end here

        // input events start here
        this.input.on("pointermove", (pointer) => {
            hoverScroll(this, pointer.y);
        });

        this.input.on("wheel", (pointer, objects, deltaX, deltaY) => {
            if(!canScroll(this)) {
                return;
            }

            scrollTo(this, this.paper.y - Math.sign(deltaY) * 24, 3);
        });

        this.input.keyboard.on("keydown", (event) => {
            pressKey(this, event.key);
        });

        this.input.keyboard.on("keyup", (event) => {
            if(event.key === "ArrowUp" || event.key === "ArrowDown") {
                stopScrolling(this);
            }
        });
        // input events end here

        this.shell.onOpen?.();
        this.events.once("shutdown", () => this.shell.onClose?.());

        this.sceneManager.sendToTop(this.sceneKey);
    }
}
