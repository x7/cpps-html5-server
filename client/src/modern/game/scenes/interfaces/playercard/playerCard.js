import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates, addModeratorButton } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { createSortMenu, toggleSortMenu, closeSortMenu, drawPaperDoll, getCardPenguin, getSortText, isMascot, movePlayerCard, openPostcards, openStampBook, placePlayerCard } from "./playerCardHelper";
import { getMascotBackground } from "../../prompt/buyItemHelper";
import { createAnimation } from "../../../../../shared/animations/animations";
import { showFeatureNotAdded } from "../../error/errorHelper";
import { closeHint, showHint } from "../../hintHelper";
import { changeInventoryPage, createInventoryGrid, drawInventory } from "./inventoryHelper";
import { sendGetInventoryPacket } from "../../../../network/packets/penguin/inventoryPacket";
import { clickBuddyButton, clickIgnoreButton, getBuddyButton, getIgnoreHint, isFriend, isFriendOnline } from "../friends/friendsHelper";
import { sendFindBuddyPacket, sendModeratorPlayerPacket } from "../../../../network/packets/friends/friendPacket";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper";
import { countStamps } from "../../../../../shared/game/scenes/stampbook/stampbookHelper";
import stampsData from "../../../gamedata/interfaces/stamps.json";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";

export class InterfacePlayerCardScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_PLAYER_CARD);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.isMine = data.isMine;
        this.buddyButton = null;
        this.homeButton = null;
        this.inventoryOpen = false;
        this.inventoryType = ClientPenguin.getClient().inventoryType;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "playercard",
            paths: ["assets/interfaces/playercard/playercard.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "playercard-extra",
            paths: ["assets/interfaces/playercard/playercard-extra.json"]
        });
    }

    createContent() {
        const textStyle = { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#000000" };

        // playercardContainer
        const playercardContainer = this.add.container(0, 0);
        placePlayerCard(playercardContainer);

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

        this.createBadge(playercardContainer);

        this.paperDoll = { photo: playercardPhoto, body: playercardBody, outline: playercardOutline, items: playercardItems };
        this.refreshPaperDoll();

        // playercardName
        const playercardName = this.add.text(443.5, 190, getDisplayName(this.username), { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" });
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

        if(!this.isMine) {
            this.createOtherCardButtons(playercardContainer);
        }

        if(!this.isMine && ClientPenguin.getClient().isModerator()) {
            addModeratorButton(this, playercardContainer, "playercard-extra", "buttons/moderator", () => sendModeratorPlayerPacket(this.username));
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

            movePlayerCard(playercardContainer, pointer.x - this.drag.x, pointer.y - this.drag.y);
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
        const playercardStamps = this.add.text(298, 714, `Your Stamps: ${client.getStamps().length}/${countStamps(stampsData.categories)}`, textStyle);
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
        const sortText = getSortText(this.inventoryType);
        const playercardSortLabel = this.add.text(902, 746, sortText, { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#000000" });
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
            openStampBook(this);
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

    createBadge(container) {
        const penguin = getCardPenguin(this.username, this.isMine);
        if(penguin != null && !penguin.isMember()) {
            const playercardStar = this.add.image(238.6, 181.7, "playercard-extra", "memberStar");
            playercardStar.setOrigin(0, 0);
            container.add(playercardStar);
            return;
        }

        const level = penguin == null ? 1 : penguin.getMembershipBadge();

        // playercardBadge
        const playercardBadge = this.add.sprite(243.5, 179.5, "playercard-extra", "memberBadge/memberBadge_0001");
        playercardBadge.setOrigin(0, 0);
        container.add(playercardBadge);

        // playercardBadgeChevron
        const playercardBadgeChevron = this.add.sprite(243.5, 179.5, "playercard-extra", "memberBadge/memberBadge_0001");
        playercardBadgeChevron.setOrigin(0, 0);
        playercardBadgeChevron.visible = level >= 2 && level <= 5;
        container.add(playercardBadgeChevron);

        // playercardBadgeRibbon
        const playercardBadgeRibbon = this.add.sprite(243.5, 179.5, "playercard-extra", "memberBadge/ribbon_0001");
        playercardBadgeRibbon.setOrigin(0, 0);
        container.add(playercardBadgeRibbon);

        // Creating animations starts here
        if(!this.anims.exists("playercard_member_badge_play")) {
            createAnimation({
                "scene": this,
                "logicalAnimationKey": "playercard_member_badge",
                "phaserAnimationKey": "playercard_member_badge_play",
                "textureKey": "playercard-extra",
                "framePrefix": "memberBadge/memberBadge_",
                "frames": Array.from({ length: 110 }, (_, i) => String(i + 1).padStart(4, "0")),
                "frameRate": 24,
                "repeat": -1
            });
        }

        if(!this.anims.exists("playercard_member_ribbon_play")) {
            createAnimation({
                "scene": this,
                "logicalAnimationKey": "playercard_member_ribbon",
                "phaserAnimationKey": "playercard_member_ribbon_play",
                "textureKey": "playercard-extra",
                "framePrefix": "memberBadge/ribbon_",
                "frames": Array.from({ length: 110 }, (_, i) => String(i + 1).padStart(4, "0")),
                "frameRate": 24,
                "repeat": -1
            });
        }

        playercardBadge.play("playercard_member_badge_play");
        playercardBadgeRibbon.play("playercard_member_ribbon_play");
        if(playercardBadgeChevron.visible) {
            if(!this.anims.exists(`playercard_member_chevron${level}_play`)) {
                createAnimation({
                    "scene": this,
                    "logicalAnimationKey": `playercard_member_chevron${level}`,
                    "phaserAnimationKey": `playercard_member_chevron${level}_play`,
                    "textureKey": "playercard-extra",
                    "framePrefix": `memberBadge/chevron${level}_`,
                    "frames": Array.from({ length: 110 }, (_, i) => String(i + 1).padStart(4, "0")),
                    "frameRate": 24,
                    "repeat": -1
                });
            }

            playercardBadgeChevron.play(`playercard_member_chevron${level}_play`);
        }

        // Creating animations ends here
    }

    createOtherCardButtons(container) {
        const buttons = [
            { name: "buddy", x: 262.1 },
            { name: "profile", x: 322.1, hint: "find_hint" },
            { name: "home", x: 382, hint: "visit_igloo_hint" },
            { name: "mail", x: 442, hint: "postcard_hint" },
            { name: "stamps", x: 502, hint: "stampbook_hint" },
            { name: "ignore", x: 562, hint: "ignore_hint" },
            { name: "report", x: 622, hint: "report_hint" }
        ];

        const mascot = isMascot(this.username);
        if(mascot) {
            buttons.splice(1, 1, { name: "gift", x: 322.1, hint: "free_item_hint" });
        }

        for(const button of buttons) {
            if(mascot && button.name !== "gift") {
                container.add(this.add.image(button.x, 707, "playercard-extra", `buttons/${button.name}Disabled`));
                continue;
            }

            const image = this.add.image(button.x, 707, "playercard-extra", `buttons/${button.name}`);
            image.setInteractive({ pixelPerfect: true, useHandCursor: true });
            container.add(image);

            image.on("pointerover", () => {
                image.setFrame(this.getButtonFrame(button, "Over"));
                showHint(this, this.getButtonHint(button), container.x + button.x, container.y + 657);
            });

            image.on("pointerout", () => {
                image.setFrame(this.getButtonFrame(button));
                closeHint(this);
            });

            image.on("pointerdown", () => {
                image.setFrame(this.getButtonFrame(button, "Down"));
            });

            image.on("pointerup", () => {
                image.setFrame(this.getButtonFrame(button));
                this.clickCardButton(button);
            });

            if(button.name === "buddy") {
                this.buddyButton = image;
            }

            if(button.name === "home") {
                this.homeButton = image;
            }

            if(button.name === "profile") {
                this.findButton = image;
            }

            if(button.name === "ignore") {
                this.ignoreButton = image;
            }
        }

        this.refreshBuddyButton();
    }

    getButtonFrame(button, state = "") {
        const name = button.name === "buddy" ? getBuddyButton(this.username).frame : button.name;

        return `buttons/${name}${state}`;
    }

    getButtonHint(button) {
        if(button.name === "ignore") {
            return getIgnoreHint(this.username);
        }

        if(button.name !== "buddy") {
            return button.hint;
        }

        return getBuddyButton(this.username).hint;
    }

    clickCardButton(button) {
        if(button.name === "gift") {
            closeHint(this);
            getMascotBackground(this.username);
            return;
        }

        if(button.name === "stamps") {
            openStampBook(this);
            return;
        }

        if(button.name === "mail") {
            openPostcards(this);
            return;
        }

        if(button.name === "profile") {
            closeHint(this);
            sendFindBuddyPacket(this.username);
            return;
        }

        if(button.name === "ignore") {
            closeHint(this);
            clickIgnoreButton(this.username);
            return;
        }

        if(button.name === "home") {
            this.sceneManager.stop(SCENE_INTERFACE_PLAYER_CARD);
            onJoinRoomTrigger(getIglooRoom(this.username));
            return;
        }

        if(button.name !== "buddy") {
            showFeatureNotAdded();
            return;
        }

        closeHint(this);
        clickBuddyButton(this.username);
    }

    refreshBuddyButton() {
        this.buddyButton?.setFrame(this.getButtonFrame({ name: "buddy" }));
        this.homeButton?.setVisible(isFriend(this.username));
        this.setButtonEnabled(this.findButton, "profile", isFriendOnline(this.username));
        this.setButtonEnabled(this.ignoreButton, "ignore", !isMascot(this.username));
    }

    setButtonEnabled(image, name, enabled) {
        if(image == null) {
            return;
        }

        image.setFrame(enabled ? `buttons/${name}` : `buttons/${name}Disabled`);
        image.input.enabled = enabled;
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
