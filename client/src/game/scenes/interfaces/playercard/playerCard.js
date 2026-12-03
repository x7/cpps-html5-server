import Phaser from "phaser";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { createSortMenu, toggleSortMenu, closeSortMenu } from "./playerCardHelper";
import playerColors from "../../../gamedata/interfaces/playerColors.json";
import { showFeatureNotAdded } from "../../error/errorHelper";

const DEFAULT_COLOUR = 5;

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

        // playercard_container
        const playercard_container = this.add.container(0, 0);

        // playercard_background
        let backgroundFrame = "playercard/cardOther";
        if(this.isMine) {
            backgroundFrame = "playercard/cardMine";
        }

        const playercard_background = this.add.image(210, 111, "playercard", backgroundFrame);
        playercard_background.setOrigin(0, 0);
        playercard_container.add(playercard_background);

        // playercard_body
        const playercard_body = this.add.image(307, 317, "playercard", "playercard/body");
        playercard_body.setOrigin(0, 0);
        playercard_body.setTint(parseInt(playerColors[DEFAULT_COLOUR], 16));
        playercard_body.setTintMode(Phaser.TintModes.FILL);
        playercard_container.add(playercard_body);

        // playercard_outline
        const playercard_outline = this.add.image(301, 314, "playercard", "playercard/outline");
        playercard_outline.setOrigin(0, 0);
        playercard_container.add(playercard_outline);

        // playercard_name
        const playercard_name = this.add.text(443.5, 190, this.username, { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" });
        playercard_name.setOrigin(0.5, 0);
        playercard_container.add(playercard_name);

        // playercard_close_button
        const playercard_close_button = this.add.image(589, 177, "playercard", "playercard/close");
        playercard_close_button.setOrigin(0, 0);
        playercard_container.add(playercard_close_button);

        this.background = playercard_background;
        if(this.isMine) {
            this.createMyCard(playercard_container, textStyle);
        }

        // Setting all interactives sprites starts here
        playercard_background.setInteractive({ pixelPerfect: true });
        playercard_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(playercard_close_button, "playercard/close");

        playercard_close_button.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
        });

        playercard_background.on("pointerdown", (pointer) => {
            this.drag = {
                x: pointer.x - playercard_container.x,
                y: pointer.y - playercard_container.y
            };
        });

        this.input.on("pointermove", (pointer) => {
            if(this.drag == null) {
                return;
            }

            playercard_container.x = pointer.x - this.drag.x;
            playercard_container.y = pointer.y - this.drag.y;
        });

        this.input.on("pointerup", () => {
            this.drag = null;
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_PLAYER_CARD);
    }

    createMyCard(container, textStyle) {
        const client = ClientPenguin.getClient();

        // playercard_stamps_button
        const playercard_stamps_button = this.add.image(232.4, 696.8, "playercard", "playercard/stamps");
        playercard_stamps_button.setOrigin(0, 0);
        container.add(playercard_stamps_button);

        // playercard_coins
        const playercard_coins = this.add.text(298, 667, `Your Coins: ${client.getCoins()}`, textStyle);
        container.add(playercard_coins);

        // playercard_stamps
        const playercard_stamps = this.add.text(298, 714, "Your Stamps: 0/355", textStyle);
        container.add(playercard_stamps);

        // playercard_inventory
        const playercard_inventory = this.add.container(0, 0);
        playercard_inventory.visible = false;
        container.add(playercard_inventory);

        // playercard_page_prev
        const playercard_page_prev = this.add.image(1089, 178, "playercard", "playercard/pagePrev");
        playercard_page_prev.setOrigin(0, 0);

        // playercard_page_next
        const playercard_page_next = this.add.image(1089, 648, "playercard", "playercard/pageNext");
        playercard_page_next.setOrigin(0, 0);

        // playercard_sort_bar
        const playercard_sort_bar = this.add.image(736, 725, "playercard", "playercard/sortBar");
        playercard_sort_bar.setOrigin(0, 0);

        playercard_inventory.add([playercard_page_prev, playercard_page_next, playercard_sort_bar]);

        // playercard_sort_label
        const playercard_sort_label = this.add.text(902, 746, "Head Items", { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#000000" });
        playercard_sort_label.setOrigin(0.5, 0);

        this.sortLabel = playercard_sort_label;
        createSortMenu(this, playercard_inventory);

        // playercard_sort_button
        const playercard_sort_button = this.add.image(752, 733, "playercard", "playercard/sortButton");
        playercard_sort_button.setOrigin(0, 0);
        playercard_inventory.add([playercard_sort_button, playercard_sort_label]);

        // playercard_tab_open
        const playercard_tab_open = this.add.zone(671, 214, 40, 212);
        playercard_tab_open.setOrigin(0, 0);
        container.add(playercard_tab_open);

        // playercard_tab_close
        const playercard_tab_close = this.add.zone(1162, 214, 47, 212);
        playercard_tab_close.setOrigin(0, 0);
        container.add(playercard_tab_close);

        this.inventory = playercard_inventory;
        this.tabs = { open: playercard_tab_open, close: playercard_tab_close };

        // Setting all interactives sprites starts here
        playercard_stamps_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercard_page_prev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercard_page_next.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercard_sort_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        playercard_tab_open.setInteractive({ useHandCursor: true });
        playercard_tab_close.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(playercard_stamps_button, "playercard/stamps");
        addButtonStates(playercard_page_prev, "playercard/pagePrev");
        addButtonStates(playercard_page_next, "playercard/pageNext");
        addButtonStates(playercard_sort_button, "playercard/sortButton");

        playercard_stamps_button.on("pointerup", () => {
            showFeatureNotAdded();
        });

        playercard_sort_button.on("pointerup", () => {
            toggleSortMenu(this);
        });

        playercard_tab_open.on("pointerup", () => {
            this.setInventoryOpen(true);
        });

        playercard_tab_close.on("pointerup", () => {
            this.setInventoryOpen(false);
        });
        // All interactive events end here

        this.setInventoryOpen(false);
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
        this.background.input?.hitArea.setSize(this.background.width, this.background.height);
    }
}
