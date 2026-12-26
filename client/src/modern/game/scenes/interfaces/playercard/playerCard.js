import Phaser from "phaser";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates, addModeratorButton } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../sceneNames";
import { createBadge } from "./playerCardBadge.js";
import { createMyCard } from "./playerCardInventory.js";
import { createOtherCardButtons } from "./playerCardButtons.js";
import { movePlayerCard, placePlayerCard } from "./playerCardHelper.js";
import { refreshPaperDoll } from "./playerCardDoll.js";
import { sendGetGemsPacket } from "../../../../network/packets/penguin/gemsPacket.js";
import { sendModeratorPlayerPacket } from "../../../../network/packets/friends/friendPacket";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";

export class InterfacePlayerCardScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_PLAYER_CARD);
    }

    init(data) {
        super.init(data);
        this.username = data.username;
        this.isMine = data.isMine;
        this.cardButtons = {};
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
        const playercardBackground = this.add.image(210, 111, "playercard", this.isMine ? "playercard/cardMine" : "playercard/cardOther");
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

        createBadge(this, playercardContainer);

        this.paperDoll = { photo: playercardPhoto, body: playercardBody, outline: playercardOutline, items: playercardItems };
        refreshPaperDoll(this);
        sendGetGemsPacket(this.username);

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
            createMyCard(this, playercardContainer, textStyle);
        }

        if(!this.isMine) {
            createOtherCardButtons(this, playercardContainer);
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
}
