import Phaser from "phaser";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { createSortMenu, toggleSortMenu, closeSortMenu, drawPaperDoll, getCardPenguin } from "./playerCardHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { changeInventoryPage, createInventoryGrid, drawInventory } from "./inventoryHelper";
import { sendGetInventoryPacket } from "../../../../network/packets/penguin/inventoryPacket";

export class InterfacePlayerCardScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_PLAYER_CARD);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.isMine = data.isMine;
        this.inventoryOpen = false;
        this.inventoryType = "head";
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "playercard",
            paths: ["assets/interfaces/playercard/playercard-pack.json"]
        });
    }

    createContent() {
        const textStyle = { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#000000" };

        // playercardContainer
        const playercardContainer = this.add.container(0, 0);

        // playercardBackground
        let backgroundFrame = "playercard/cardOther";
        if(this.isMine) {
            backgroundFrame = "playercard/cardMine";
        }

        const playercardBackground = this.add.image(210, 111, "playercard", backgroundFrame);
        playercardBackground.setOrigin(0, 0);
        playercardContainer.add(playercardBackground);

        // playercardPhoto
        const playercardPhoto = this.add.container(0, 0);
        playercardContainer.add(playercardPhoto);

        // playercardBody
        const playercardBody = this.add.image(307, 317, "playercard", "playercard/body");
        playercardBody.setOrigin(0, 0);
        playercardBody.setTintMode(Phaser.TintModes.FILL);
        playercardContainer.add(playercardBody);

        // playercardOutline
        const playercardOutline = this.add.image(301, 314, "playercard", "playercard/outline");
        playercardOutline.setOrigin(0, 0);
        playercardContainer.add(playercardOutline);

        // playercardItems
        const playercardItems = this.add.container(0, 0);
        playercardContainer.add(playercardItems);

        // playercardBadge
        const playercardBadge = this.add.image(241, 182, "playercard", "playercard/memberBadge");
        playercardBadge.setOrigin(0, 0);
        playercardContainer.add(playercardBadge);

        this.paperDoll = { photo: playercardPhoto, body: playercardBody, items: playercardItems };
        this.refreshPaperDoll();

        // playercardName
        const playercardName = this.add.text(443.5, 190, this.username, { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" });
        playercardName.setOrigin(0.5, 0);
        playercardContainer.add(playercardName);

        // playercardCloseButton
        const playercardCloseButton = this.add.image(589, 177, "playercard", "playercard/close");
        playercardCloseButton.setOrigin(0, 0);
        playercardContainer.add(playercardCloseButton);

        this.background = playercardBackground;
        if(this.isMine) {
            this.createMyCard(playercardContainer, textStyle);
        }

        // Setting all interactives sprites starts here
        playercardBackground.setInteractive({ pixelPerfect: true });
        playercardCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(playercardCloseButton, "playercard/close");

        playercardCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
        });

        playercardBackground.on("pointerdown", (pointer) => {
            this.drag = {
                x: pointer.x - playercardContainer.x,
                y: pointer.y - playercardContainer.y
            };
        });

        this.input.on("pointermove", (pointer) => {
            if(this.drag == null) {
                return;
            }

            playercardContainer.x = pointer.x - this.drag.x;
            playercardContainer.y = pointer.y - this.drag.y;
        });

        this.input.on("pointerup", () => {
            this.drag = null;
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_PLAYER_CARD);
    }

    createMyCard(container, textStyle) {
        const client = ClientPenguin.getClient();

        // playercardStampsButton
        const playercardStampsButton = this.add.image(232.4, 696.8, "playercard", "playercard/stamps");
        playercardStampsButton.setOrigin(0, 0);
        container.add(playercardStampsButton);

        // playercardCoins
        const playercardCoins = this.add.text(298, 667, `Your Coins: ${client.getCoins()}`, textStyle);
        container.add(playercardCoins);

        // playercardStamps
        const playercardStamps = this.add.text(298, 714, "Your Stamps: 0/355", textStyle);
        container.add(playercardStamps);

        // playercardInventory
        const playercardInventory = this.add.container(0, 0);
        playercardInventory.visible = false;
        container.add(playercardInventory);

        // playercardPagePrev
        const playercardPagePrev = this.add.image(1089, 178, "playercard", "playercard/pagePrev");
        playercardPagePrev.setOrigin(0, 0);

        // playercardPageNext
        const playercardPageNext = this.add.image(1089, 648, "playercard", "playercard/pageNext");
        playercardPageNext.setOrigin(0, 0);

        // playercardSortBar
        const playercardSortBar = this.add.image(736, 725, "playercard", "playercard/sortBar");
        playercardSortBar.setOrigin(0, 0);

        playercardInventory.add([playercardPagePrev, playercardPageNext, playercardSortBar]);
        createInventoryGrid(this, playercardInventory);

        // playercardSortLabel
        const playercardSortLabel = this.add.text(902, 746, "Head Items", { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#000000" });
        playercardSortLabel.setOrigin(0.5, 0);

        this.sortLabel = playercardSortLabel;
        createSortMenu(this, playercardInventory);

        // playercardSortButton
        const playercardSortButton = this.add.image(752, 733, "playercard", "playercard/sortButton");
        playercardSortButton.setOrigin(0, 0);
        playercardInventory.add([playercardSortButton, playercardSortLabel]);

        // playercardTabOpen
        const playercardTabOpen = this.add.zone(671, 214, 40, 212);
        playercardTabOpen.setOrigin(0, 0);
        container.add(playercardTabOpen);

        // playercardTabClose
        const playercardTabClose = this.add.zone(1162, 214, 47, 212);
        playercardTabClose.setOrigin(0, 0);
        container.add(playercardTabClose);

        this.inventory = playercardInventory;
        this.pageButtons = { prev: playercardPagePrev, next: playercardPageNext };
        this.tabs = { open: playercardTabOpen, close: playercardTabClose };

        // Setting all interactives sprites starts here
        playercardStampsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercardPagePrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercardPageNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercardSortButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercardTabOpen.setInteractive({ useHandCursor: true });
        playercardTabClose.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(playercardStampsButton, "playercard/stamps");
        addButtonStates(playercardPagePrev, "playercard/pagePrev");
        addButtonStates(playercardPageNext, "playercard/pageNext");
        addButtonStates(playercardSortButton, "playercard/sortButton");

        playercardStampsButton.on("pointerup", () => {
            showFeatureNotAdded();
        });

        playercardPagePrev.on("pointerup", () => {
            changeInventoryPage(this, -1);
        });

        playercardPageNext.on("pointerup", () => {
            changeInventoryPage(this, 1);
        });

        playercardSortButton.on("pointerup", () => {
            toggleSortMenu(this);
        });

        playercardTabOpen.on("pointerup", () => {
            this.setInventoryOpen(true);
        });

        playercardTabClose.on("pointerup", () => {
            this.setInventoryOpen(false);
        });
        // All interactive events end here

        this.setInventoryOpen(false);
        drawInventory(this);
        sendGetInventoryPacket();
    }

    refreshPaperDoll() {
        drawPaperDoll(this, getCardPenguin(this.username, this.isMine));
    }

    setInventoryOpen(open) {
        this.inventoryOpen = open;
        this.inventory.visible = open;
        this.tabs.open.input.enabled = !open;
        this.tabs.close.input.enabled = open;
        closeSortMenu(this);

        let frame = "playercard/cardMine";
        if(open) {
            frame = "playercard/cardInventory";
        }

        this.background.setFrame(frame);
    }
}
