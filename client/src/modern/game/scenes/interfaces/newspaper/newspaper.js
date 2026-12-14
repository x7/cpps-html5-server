import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_NEWSPAPER } from "../../sceneNames";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import newspaperData from "../../../gamedata/interfaces/newspaper.json";
import { canScroll, createPaper, getScrollTarget, getScrollZone, hideScrollButtons, scrollTo, scrollToTopAndFlip, showPage, showScrollButton, stopScrolling } from "./newspaperHelper";

export class InterfaceNewspaperScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_NEWSPAPER);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "newspaper",
            paths: ["assets/interfaces/newspaper/newspaper.json"]
        });
    }

    createContent() {
        this.scrolling = false;
        this.flipping = false;
        this.overlayOpen = false;
        this.scrollZone = null;

        createPaper(this);
        showPage(this, "front");

        // newspaperScrollUpButton
        const newspaperScrollUpButton = this.add.image(0, 0, "newspaper", "newspaper/scrollButton");
        newspaperScrollUpButton.setOrigin(0, 1);
        newspaperScrollUpButton.setScale(1, -1);

        // newspaperScrollDownButton
        const newspaperScrollDownButton = this.add.image(0, 960, "newspaper", "newspaper/scrollButton");
        newspaperScrollDownButton.setOrigin(0, 1);

        // newspaperCloseButton
        const newspaperCloseButton = this.add.image(newspaperData.closeButton.x, newspaperData.closeButton.y, "newspaper", "newspaper/close");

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
            this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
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

        ClientPenguin.getClient()?.startReading();
        this.events.once("shutdown", () => ClientPenguin.getClient()?.stopReading());

        this.sceneManager.sendToTop(SCENE_INTERFACE_NEWSPAPER);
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
