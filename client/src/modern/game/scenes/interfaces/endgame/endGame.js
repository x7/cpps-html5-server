import Phaser from "phaser";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { fitTitle, hasCoins, hasDoubleCoins } from "../../../../../shared/game/minigames/minigames.js";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { SCENE_END_GAME, SCENE_ROOM_CLOTHES_SHOP, SCENE_ROOM_PET_SHOP } from "../../sceneNames.js";
import { addLabel, closeEndGame, getAmountShift, getWindowName, hideCoins, setupCoins, shrinkWindow } from "./endGameHelper.js";
import { PANE_WIDTH, PANE_X, scrollStamps, setupStamps } from "./endGameStamps.js";

const SHADOW_TITLE = "#003567";
const SHADOW_COINS = "#0051a0";
const AMOUNT_X = 943;
const TITLE_WIDTH = 760;

export class EndGameScene extends BaseScene {
    constructor() {
        super(SCENE_END_GAME);
    }

    init(data = {}) {
        super.init(data);

        this.packet = data.packet;
        this.minigame = data.game;
        this.onClose = data.onClose;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "endgame",
            paths: ["assets/interfaces/endgame/endgame.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "endgameStamps",
            paths: ["assets/interfaces/endgame/stamps.json"]
        });

        for(const sound of ["coin", "coinDouble"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.AUDIO,
                name: `endgame_${sound}`,
                paths: [`assets/interfaces/endgame/${sound}.mp3`]
            });
        }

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
        const packet = this.packet;
        const hasStamps = packet.totalGameStamps > 0;
        const windowName = getWindowName(packet);

        // endBlock
        const endBlock = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        endBlock.setOrigin(0, 0);

        // endFrame
        this.add.image(0, 0, "endgame", `frame/${windowName}`);

        // endStampsFrame
        const endStampsFrame = this.add.image(0, 0, "endgame", hasCoins(packet) ? "stamps/both" : "stamps/stamps");
        endStampsFrame.visible = hasStamps;

        // endStarburst
        const endStarburst = this.add.sprite(760, 121.7, "endgame", "starburst:0");

        // endLogo
        const endLogo = this.add.image(760, 121.7, "endgame", `logo/${this.minigame.logo}`);

        // endTitle
        const endTitle = addLabel(this, 760, 153.5, this.minigame.title ?? this.minigame.name, 52, { shadow: SHADOW_TITLE, blur: 5 });
        fitTitle(endTitle, TITLE_WIDTH);

        // endClose
        const endClose = this.add.image(1200, 82, "endgame", "close");

        // endCoinArt
        const endCoinArt = this.add.image(348, 220.2, "endgame", hasDoubleCoins(packet) ? "coinArt/double" : "coinArt/regular");

        // endMultipliers
        const endMultipliers = [this.add.sprite(443, 271, "endgame", "multiplier:0"), this.add.sprite(1056, 271, "endgame", "multiplier:0")];

        // endCoinsEarned
        const endCoinsEarned = addLabel(this, 893.1, 248.8, "Coins earned:", 48, { originX: 1, align: "right", shadow: SHADOW_COINS });

        // endCoinsAmount
        const endCoinsAmount = addLabel(this, AMOUNT_X - getAmountShift(packet.earned), 252, "", 48, { shadow: SHADOW_COINS });

        // endCoinsTotal
        const endCoinsTotal = addLabel(this, 762.2, 287.4, `Your total coins: ${packet.coins}`, 24, { color: "#004592" });

        // endRatio
        const endRatio = addLabel(this, 777.25, 349.25, `${packet.gameStamps}/${packet.totalGameStamps}`, 22, { shadow: "#0062ae", blur: 3 });

        // endPane
        const endPane = this.add.container(PANE_X, 420);

        // endPaneMask
        const endPaneMask = new Phaser.GameObjects.Rectangle(this, PANE_X, 159, PANE_WIDTH, 302, 0xffffff);
        endPaneMask.setOrigin(0, 0);
        endPane.enableFilters();
        endPane.filters.external.addMask(endPaneMask);

        // endScrollLeft
        const endScrollLeft = this.add.image(390, 403.4, "endgame", "arrow");
        endScrollLeft.setScale(-1, 1);

        // endScrollRight
        const endScrollRight = this.add.image(1136, 403.4, "endgame", "arrow");

        // endSpend
        const endSpend = addLabel(this, 760, 523.5, "Use your coins to:", 24);

        // endClothes
        const endClothes = this.add.image(487.7, 607.8, "endgame", "clothes");

        // endPet
        const endPet = this.add.image(761.3, 605.5, "endgame", "pet");

        // endIgloo
        const endIgloo = this.add.image(1026.8, 607.9, "endgame", "igloo");

        // endClothesText
        const endClothesText = addLabel(this, 492.6, 669.6, "Buy new clothing", 20, { shadow: SHADOW_COINS });

        // endPetText
        const endPetText = addLabel(this, 760, 669.1, "Adopt a pet", 20, { shadow: SHADOW_COINS });

        // endIglooText
        const endIglooText = addLabel(this, 1027.2, 669.1, "Decorate your igloo", 20, { shadow: SHADOW_COINS });

        // endDone
        const endDone = this.add.image(509.9, 686.1, "endgame", "done");

        // endDoneText
        const endDoneText = addLabel(this, 760.95, 736.1, "Done", 40, { shadow: SHADOW_TITLE });

        // endTooltip
        const endTooltip = this.add.container(0, 0);
        const tooltipArt = this.add.image(0, 0, "endgame", "tooltip");
        const tooltipTitle = addLabel(this, 12, 27.2, "", 24, { color: "#000000", originX: 0, align: "left", wrap: 218, metrics: true });
        tooltipTitle.setName("title");
        const tooltipBody = addLabel(this, 12.1, 99.3, "", 20, { font: "cpBurbankSmall", color: "#595959", originX: 0, align: "left", wrap: 244, metrics: true });
        tooltipBody.setName("description");
        const tooltipMember = this.add.image(232.5, 16.9, "endgame", "memberBadge");
        tooltipMember.setName("member");
        endTooltip.add([tooltipArt, tooltipTitle, tooltipBody, tooltipMember]);
        endTooltip.visible = false;

        // Setting global instances starts here
        this.endView = {
            logo: endLogo,
            starburst: endStarburst,
            title: endTitle,
            close: endClose,
            coinArt: endCoinArt,
            multipliers: endMultipliers,
            coinsEarned: endCoinsEarned,
            coinsAmount: endCoinsAmount,
            coinsTotal: endCoinsTotal,
            ratio: endRatio,
            pane: endPane,
            paneMask: endPaneMask,
            scrollLeft: endScrollLeft,
            scrollRight: endScrollRight,
            spend: endSpend,
            shopButtons: [endClothes, endPet, endIgloo],
            shopTexts: [endClothesText, endPetText, endIglooText],
            done: endDone,
            doneText: endDoneText,
            tooltip: endTooltip
        };
        // Setting global instances ends here

        // Setting all interactives sprites starts here
        endBlock.setInteractive();
        for(const button of [endClose, endDone, endClothes, endPet, endIgloo, endScrollLeft, endScrollRight]) {
            button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        }

        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(endDone, "done");
        addButtonStates(endClothes, "clothes");
        addButtonStates(endPet, "pet");
        addButtonStates(endIgloo, "igloo");
        addButtonStates(endScrollLeft, "arrow");
        addButtonStates(endScrollRight, "arrow");

        endClose.on("pointerup", () => closeEndGame(this, null));
        endDone.on("pointerup", () => closeEndGame(this, null));
        endClothes.on("pointerup", () => closeEndGame(this, SCENE_ROOM_CLOTHES_SHOP));
        endPet.on("pointerup", () => closeEndGame(this, SCENE_ROOM_PET_SHOP));
        endIgloo.on("pointerup", () => closeEndGame(this, getIglooRoom(ClientPenguin.getClient().getUsername())));
        endScrollLeft.on("pointerup", () => scrollStamps(this, -1));
        endScrollRight.on("pointerup", () => scrollStamps(this, 1));
        // All interactive events end here

        if(!this.anims.exists("endgame_starburst")) {
            this.anims.create({
                key: "endgame_starburst",
                frames: this.anims.generateFrameNames("endgame", { prefix: "starburst:", start: 0, end: 79 }),
                frameRate: 24,
                repeat: -1
            });
        }

        if(!this.anims.exists("endgame_stampBurst")) {
            this.anims.create({
                key: "endgame_stampBurst",
                frames: this.anims.generateFrameNames("endgame", { prefix: "stampBurst:", start: 0, end: 79 }),
                frameRate: 24,
                repeat: -1
            });
        }

        endStarburst.play("endgame_starburst");
        setupStamps(this, hasStamps);
        if(hasCoins(packet)) {
            setupCoins(this);
        }

        if(windowName === "coins") {
            shrinkWindow(this);
        }

        if(windowName === "stamps") {
            hideCoins(this);
        }

        this.sceneManager.sendToTop(this.sys.settings.key);
    }
}
