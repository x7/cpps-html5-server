import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_FRIENDS } from "../../sceneNames";
import { answerRequest, findPlayer, getRequestList } from "./friendsHelper";
import { showPlayerCard } from "../playercard/playerCardHelper";
import { hideBubble, queueNotification, setTextResolution } from "./friendsBubble";
import { PANEL_SCALE, closeFind, createButton, createClip, createFoundItem, createTile, createTiles, layoutPanel, showFilter, textStyle, togglePanel, updateClips, updateFindText } from "./friendsPanel";
import { createSlider, stepSlider } from "./friendsSlider";

export class InterfaceFriendsScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_FRIENDS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "friends",
            paths: ["assets/interfaces/friends/friends.json"]
        });
    }

    createContent() {
        this.requestsOpen = true;
        this.findOpen = false;
        this.panelWidth = null;
        this.notifications = [];
        this.requestRows = [];

        // panel
        const panel = this.add.container(0, 8 + 42 * PANEL_SCALE);
        panel.setScale(PANEL_SCALE);
        panel.visible = false;

        // panelFrame
        const panelFrame = this.add.nineslice(-25, -25, "friends", "friends/panel", 230, 407, 25, 25, 25, 25);
        panelFrame.setOrigin(0, 0);
        panel.add(panelFrame);

        // panelHeader
        const panelHeader = this.add.image(36.5, -42, "friends", "friends/header");
        panelHeader.setOrigin(0, 0);
        panel.add(panelHeader);

        // dragZone
        const dragZone = this.add.zone(-25, -42, 230, 56);
        dragZone.setOrigin(0, 0);
        panel.add(dragZone);

        // panelIcon
        const panelIcon = this.add.image(43, -10, "friends", "friends/icon");
        panelIcon.setOrigin(0, 0);
        panel.add(panelIcon);

        // panelTitle
        const panelTitle = this.add.text(72, -9, "Friends", textStyle(18));
        panel.add(panelTitle);

        // panelCount
        const panelCount = this.add.text(186, -6, "", textStyle(13, "#004080"));
        panel.add(panelCount);

        // panelClose
        const panelClose = this.add.image(164, -12, "friends", "friends/close");
        panelClose.setOrigin(0, 0);
        panel.add(panelClose);

        // grid
        const grid = this.add.container(-10, 20);
        panel.add(grid);

        // gridSlider
        const gridSlider = createSlider(this, () => layoutPanel(this));
        panel.add(gridSlider);

        // requestsBack
        const requestsBack = this.add.rectangle(-15, 274, 328, 150, 0x0280CD);
        requestsBack.setOrigin(0, 0);
        panel.add(requestsBack);

        // requestsDivider
        const requestsDivider = this.add.image(-15, 274, "friends", "friends/divider");
        requestsDivider.setOrigin(0, 0);
        panel.add(requestsDivider);

        // requestList
        const requestList = this.add.container(0, 0);
        panel.add(requestList);

        // requestsSlider
        const requestsSlider = createSlider(this, () => layoutPanel(this));
        panel.add(requestsSlider);

        // requestsHandle
        const requestsHandle = this.add.image(105.5, 258, "friends", "friends/requestsClose");
        requestsHandle.setOrigin(0, 0);
        panel.add(requestsHandle);

        // requestsCount
        const requestsCount = this.add.image(181, 251, "friends", "friends/count");
        requestsCount.setOrigin(0, 0);
        panel.add(requestsCount);

        // requestsCountText
        const requestsCountText = this.add.text(190, 260, "", textStyle(10));
        requestsCountText.setOrigin(0.5, 0.5);
        panel.add(requestsCountText);

        // findBox
        const findBox = this.add.container(0, 282);
        findBox.visible = false;
        panel.add(findBox);

        // findBoxFrame
        const findBoxFrame = this.add.nineslice(-20, -20, "friends", "friends/findbox", 336, 190, 20, 20, 20, 20);
        findBoxFrame.setOrigin(0, 0);
        findBox.add(findBoxFrame);

        // findBoxMessage
        const findBoxMessage = this.add.text(148, 60, "", textStyle(12));
        findBoxMessage.setOrigin(0.5, 0.5);
        findBoxMessage.setAlign("center");
        findBox.add(findBoxMessage);

        // findResult
        const findResult = createFoundItem(this);
        findBox.add(findResult);

        // findBoxClose
        const findBoxClose = this.add.image(283, -13, "friends", "friends/close");
        findBoxClose.setOrigin(0, 0);
        findBox.add(findBoxClose);

        // findDivider
        const findDivider = this.add.image(-16, 408, "friends", "friends/divider");
        findDivider.setOrigin(0, 0);
        panel.add(findDivider);

        // findInputBack
        const findInputBack = this.add.nineslice(10, 416, "friends", "friends/input", 233, 26, 10, 10, 0, 0);
        findInputBack.setOrigin(0, 0);
        panel.add(findInputBack);

        // findText
        const findText = this.add.text(16, 420, "", textStyle(13, "#000000", false));
        panel.add(findText);

        // findPlaceholder
        const findPlaceholder = this.add.text(16, 420, "Enter Name", textStyle(13, "#999999", false));
        panel.add(findPlaceholder);

        // findCaret
        const findCaret = this.add.rectangle(16, 422, 1, 15, 0x000000);
        findCaret.setOrigin(0, 0);
        findCaret.visible = false;
        panel.add(findCaret);

        // findInput
        const findInput = this.add.dom(16, 420, "input", {
            width: "1px",
            height: "1px",
            color: "transparent",
            caretColor: "transparent",
            background: "transparent",
            outline: "none",
            pointerEvents: "none",
            border: "none",
            padding: "0",
            margin: "0"
        });
        findInput.setOrigin(0, 0);
        findInput.node.maxLength = 12;
        findInput.node.autocomplete = "off";
        findInput.node.spellcheck = false;
        panel.add(findInput);

        // findButton
        const findButton = createButton(this, "Find");
        findButton.setPosition(258, 419);
        panel.add(findButton);

        // bestHint
        const bestHint = this.add.container(0, 0);
        bestHint.visible = false;
        panel.add(bestHint);

        // bestHintFrame
        const bestHintFrame = this.add.nineslice(22, 55, "friends", "friends/bubble", 190, 80, 25, 25, 25, 25);
        bestHintFrame.setOrigin(0, 0);
        bestHint.add(bestHintFrame);

        // bestHintArrow
        const bestHintArrow = this.add.image(80, 39, "friends", "friends/arrowUp");
        bestHintArrow.setOrigin(0, 0);
        bestHint.add(bestHintArrow);

        // bestHintIcon
        const bestHintIcon = this.add.image(37, 70, "friends", "friends/best");
        bestHintIcon.setOrigin(0, 0);
        bestHint.add(bestHintIcon);

        // bestHintText
        const bestHintText = this.add.text(91, 72, "Choose your best friends", textStyle(12, "#000000"));
        bestHintText.setWordWrapWidth(85);
        bestHint.add(bestHintText);

        // bestHintClose
        const bestHintClose = this.add.image(183, 62, "friends", "friends/bubbleClose");
        bestHintClose.setOrigin(0, 0);
        bestHint.add(bestHintClose);

        // bubble
        const bubble = this.add.container(1053, 775);
        bubble.setScale(1.15);
        bubble.visible = false;

        // bubbleFrame
        const bubbleFrame = this.add.nineslice(0, 0, "friends", "friends/bubble", 170, 80, 25, 25, 25, 25);
        bubbleFrame.setOrigin(0, 0);
        bubble.add(bubbleFrame);

        // bubbleArrow
        const bubbleArrow = this.add.image(58, 78, "friends", "friends/arrowDown");
        bubbleArrow.setOrigin(0, 0);
        bubble.add(bubbleArrow);

        // bubbleAvatar
        const bubbleAvatar = this.add.image(5, 10, "friends", "friends/penguin60");
        bubbleAvatar.setOrigin(0, 0);
        bubble.add(bubbleAvatar);

        // bubbleName
        const bubbleName = this.add.text(70, 17, "", textStyle(11, "#000000"));
        bubble.add(bubbleName);

        // bubbleMessage
        const bubbleMessage = this.add.text(70, 31, "", textStyle(11, "#000000", false));
        bubble.add(bubbleMessage);

        // bubbleRoom
        const bubbleRoom = this.add.text(69, 50, "", textStyle(9, "#000000"));
        bubble.add(bubbleRoom);

        // bubbleYes
        const bubbleYes = createButton(this, "+ Add Friend");
        bubble.add(bubbleYes);

        // bubbleNo
        const bubbleNo = createButton(this, "No Thanks");
        bubble.add(bubbleNo);

        // bubbleClose
        const bubbleClose = this.add.image(141, 7, "friends", "friends/bubbleClose");
        bubbleClose.setOrigin(0, 0);
        bubble.add(bubbleClose);

        setTextResolution(bubble, bubble.scaleX);

        this.panel = panel;
        this.panelFrame = panelFrame;
        this.panelHeader = panelHeader;
        this.dragZone = dragZone;
        this.panelIcon = panelIcon;
        this.panelTitle = panelTitle;
        this.panelCount = panelCount;
        this.panelClose = panelClose;
        this.grid = grid;
        this.gridClip = createClip(this, grid);
        this.gridSlider = gridSlider;
        this.requestsBack = requestsBack;
        this.requestsDivider = requestsDivider;
        this.requestList = requestList;
        this.requestsClip = createClip(this, requestList);
        this.requestsSlider = requestsSlider;
        this.requestsHandle = requestsHandle;
        this.requestsCount = requestsCount;
        this.requestsCountText = requestsCountText;
        this.findBox = findBox;
        this.findBoxFrame = findBoxFrame;
        this.findBoxMessage = findBoxMessage;
        this.findResult = findResult;
        this.findBoxClose = findBoxClose;
        this.findDivider = findDivider;
        this.findInputBack = findInputBack;
        this.findInput = findInput;
        this.findText = findText;
        this.findPlaceholder = findPlaceholder;
        this.findCaret = findCaret;
        this.findButton = findButton;
        this.bestHint = bestHint;
        this.bubble = bubble;
        this.bubbleFrame = bubbleFrame;
        this.bubbleAvatar = bubbleAvatar;
        this.bubbleName = bubbleName;
        this.bubbleMessage = bubbleMessage;
        this.bubbleRoom = bubbleRoom;
        this.bubbleYes = bubbleYes;
        this.bubbleNo = bubbleNo;
        this.bubbleClose = bubbleClose;

        this.tiles = createTiles(this);
        this.filterTiles = [createTile(this), createTile(this), createTile(this)];
        findBox.add(this.filterTiles);
        findBox.bringToTop(findBoxClose);

        // Setting all interactives sprites starts here
        panelFrame.setInteractive();
        bubbleFrame.setInteractive();
        findBoxFrame.setInteractive();
        dragZone.setInteractive({ draggable: true, useHandCursor: true });
        panelClose.setInteractive({ useHandCursor: true });
        findBoxClose.setInteractive({ useHandCursor: true });
        bestHintClose.setInteractive({ useHandCursor: true });
        bubbleClose.setInteractive({ useHandCursor: true });
        requestsHandle.setInteractive({ useHandCursor: true });
        findInputBack.setInteractive({ cursor: "text" });
        bubbleAvatar.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(panelClose, "friends/close");
        addButtonStates(findBoxClose, "friends/close");
        addButtonStates(bestHintClose, "friends/bubbleClose");
        addButtonStates(bubbleClose, "friends/bubbleClose");

        panelClose.on("pointerup", () => {
            panelClose.setFrame("friends/close");
            togglePanel(this);
        });

        findBoxClose.on("pointerup", () => {
            findBoxClose.setFrame("friends/close");
            closeFind(this);
        });

        bestHintClose.on("pointerup", () => {
            bestHintClose.setFrame("friends/bubbleClose");
            bestHint.visible = false;
        });

        bubbleClose.on("pointerup", () => {
            bubbleClose.setFrame("friends/bubbleClose");
            hideBubble(this);
        });

        dragZone.on("dragstart", (pointer) => {
            this.dragOffset = { x: pointer.worldX - panel.x, y: pointer.worldY - panel.y };
        });

        dragZone.on("drag", (pointer) => {
            const width = (this.panelWidth + 50) * PANEL_SCALE;
            const x = pointer.worldX - this.dragOffset.x;
            const y = pointer.worldY - this.dragOffset.y;

            panel.x = Phaser.Math.Clamp(x, 25 * PANEL_SCALE, 1520 - width + 25 * PANEL_SCALE);
            panel.y = Phaser.Math.Clamp(y, 42 * PANEL_SCALE, 900);
            updateClips(this);
        });

        requestsHandle.on("pointerup", () => {
            this.requestsOpen = !this.requestsOpen;
            layoutPanel(this);
        });

        this.input.on("wheel", (pointer, over, dx, dy) => {
            if(!panel.visible || !panelFrame.getBounds().contains(pointer.x, pointer.y)) {
                return;
            }

            let slider = gridSlider;
            if(requestList.visible && this.requestsClip.world.contains(pointer.x, pointer.y)) {
                slider = requestsSlider;
            }

            stepSlider(slider, Math.sign(dy));
        });

        findButton.back.on("pointerup", () => {
            findPlayer(findInput.node.value);
        });

        findInputBack.on("pointerdown", () => {
            setTimeout(() => findInput.node.focus());
        });

        findInput.node.addEventListener("keydown", (event) => {
            if(event.key === "Enter") {
                findPlayer(findInput.node.value);
            }
        });

        findInput.node.addEventListener("input", () => {
            updateFindText(this);
            showFilter(this, findInput.node.value);
        });

        findInput.node.addEventListener("focus", () => {
            updateFindText(this);
        });

        findInput.node.addEventListener("blur", () => {
            updateFindText(this);
        });

        bubbleAvatar.on("pointerup", () => {
            if(bubble.notification.players.length === 1) {
                showPlayerCard(bubble.notification.player.username, false);
            }
        });

        bubbleYes.back.on("pointerup", () => {
            answerRequest(bubble.notification.player, true);
        });

        bubbleNo.back.on("pointerup", () => {
            answerRequest(bubble.notification.player, false);
        });

        this.blurFindInput = (event) => {
            if(event.target !== findInput.node) {
                findInput.node.blur();
            }
        };
        document.addEventListener("pointerdown", this.blurFindInput);
        // All interactive events end here

        this.time.addEvent({
            delay: 500,
            loop: true,
            callback: () => {
                findCaret.visible = document.activeElement === findInput.node && !findCaret.visible;
            }
        });

        this.events.once("shutdown", () => {
            document.removeEventListener("pointerdown", this.blurFindInput);
        });

        this.sys.game.domContainer.style.display = "block";
        layoutPanel(this);

        for(const player of getRequestList()) {
            queueNotification(this, { type: "request", player: player });
        }

        this.sceneManager.sendToTop(SCENE_INTERFACE_FRIENDS);
    }
}
