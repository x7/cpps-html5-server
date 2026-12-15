import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import newspaperShell from "./newspaperShell.json";
import { canScroll, createPaper, getScrollTarget, getScrollZone, hideScrollButtons, scrollTo, scrollToTopAndFlip, showPage, showScrollButton, stopScrolling } from "./newspaperHelper.js";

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

        const issueData = this.issue ? this.cache.json.get(`${this.issue}-data`) : this.shell.current;
        this.newsData = { ...newspaperShell, ...issueData };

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
        const newspaperCloseButton = this.add.image(newspaperShell.closeButton.x, newspaperShell.closeButton.y, this.shellKey, "newspaper/close");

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
            scrollTo(this, getScrollTarget(this, "up"), 4, null);
        });

        newspaperScrollDownButton.on("pointerdown", () => {
            scrollTo(this, getScrollTarget(this, "down"), 4, null);
        });
        // All interactive events end here

        // input events start here
        this.input.on("pointermove", (pointer) => {
            this.hoverScroll(pointer.y);
        });

        this.input.on("wheel", (pointer, objects, deltaX, deltaY) => {
            if(!canScroll(this)) {
                return;
            }

            scrollTo(this, this.paper.y - Math.sign(deltaY) * 24, 3, null);
        });

        this.input.keyboard.on("keydown", (event) => {
            this.pressKey(event.key);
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

    hoverScroll(y) {
        if(!canScroll(this)) {
            return;
        }

        const zone = getScrollZone(this, y);
        if(zone === this.scrollZone) {
            return;
        }

        this.scrollZone = zone;
        if(zone == null) {
            stopScrolling(this);
            return;
        }

        showScrollButton(this, this.getScrollButton(zone));
        scrollTo(this, getScrollTarget(this, zone), 1, null);
    }

    pressKey(key) {
        if(!canScroll(this) || this.scrolling) {
            return;
        }

        if(key === "ArrowLeft" || key === "ArrowRight") {
            scrollToTopAndFlip(this, null);
            return;
        }

        const zones = { ArrowUp: "up", ArrowDown: "down" };
        const zone = zones[key];
        if(zone == null) {
            return;
        }

        showScrollButton(this, this.getScrollButton(zone));
        scrollTo(this, getScrollTarget(this, zone), 4, null);
    }

    getScrollButton(zone) {
        if(zone === "up") {
            return this.scrollUpButton;
        }

        return this.scrollDownButton;
    }
}
