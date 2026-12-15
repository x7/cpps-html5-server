import Phaser from "phaser";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { fitTitle, hasDoubleCoins } from "../../../../../shared/game/minigames/minigames.js";
import { getIglooRoom } from "../../../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { SCENE_END_GAME, SCENE_ROOM_CLOTHES_SHOP, SCENE_ROOM_PET_SHOP } from "../../sceneNames.js";
import { PANE_START, PANE_WIDTH, STAMP_STEP, getAmountShift, getLogoFrame, getMainFrame, getStampList, isStampShown, placeCoins, placeMain, placeStamps, scrollStamps, showTooltip, startTally } from "./endGameHelper.js";

const SHADOW_TITLE = "#003567";
const SHADOW_COINS = "#0051a0";
const SHADED = 0x9999dd;
const AMOUNT_X = 942.95;
const ASCENT = 0.95;
const DESCENT = 0.25;
const LEADING = 4;
const TITLE_WIDTH = 760;

function getFlashMetrics(size) {
    return { ascent: Math.round(size * ASCENT), descent: Math.round(size * DESCENT), fontSize: Math.round(size * (ASCENT + DESCENT)) };
}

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

    addLabel(x, y, text, size, options = {}) {
        const label = this.add.text(x, y, text, {
            fontFamily: options.font ?? "cpBurbankSmallBold",
            fontSize: `${size}px`,
            color: options.color ?? "#ffffff",
            align: options.align ?? "center",
            wordWrap: options.wrap ? { width: options.wrap } : null,
            lineSpacing: options.metrics ? LEADING : 0,
            metrics: options.metrics ? getFlashMetrics(size) : undefined
        });
        label.setOrigin(options.originX ?? 0.5, options.originY ?? 0.5);

        if(options.shadow) {
            const blur = options.blur ?? 4;
            label.setStroke(options.shadow, blur * 2);
            label.setShadow(0, 0, options.shadow, blur * 2, true, true);
        }

        return label;
    }

    createContent() {
        const packet = this.packet;
        const frame = getMainFrame(packet);
        const stamps = getStampList(packet);

        // endBlock
        const endBlock = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        endBlock.setOrigin(0, 0);

        // endFrame
        this.add.image(0, 0, "endgame", `frame/${frame}`);

        // endStampsFrame
        const endStampsFrame = this.add.image(0, 0, "endgame", "stamps/both");
        endStampsFrame.visible = frame === "both";

        // endStarburst
        const endStarburst = this.add.sprite(760, 121.7, "endgame", "starburst:0");

        // endLogo
        const endLogo = this.add.image(760, 121.7, "endgame", getLogoFrame(this.minigame.logo));

        // endTitle
        const endTitle = this.addLabel(760, 153.5, this.minigame.name, 52, { shadow: SHADOW_TITLE, blur: 5 });
        fitTitle(endTitle, TITLE_WIDTH);

        // endClose
        const endClose = this.add.image(1200, 82, "endgame", "close");

        // endCoinArt
        const endCoinArt = this.add.image(348, 220.2, "endgame", hasDoubleCoins(packet) ? "coinArt/double" : "coinArt/regular");

        // endMultipliers
        const endMultipliers = [this.add.sprite(0, 0, "endgame", "multiplier:0"), this.add.sprite(0, 0, "endgame", "multiplier:0")];

        // endCoinsEarned
        const endCoinsEarned = this.addLabel(893.1, 248.8, "Coins earned:", 48, { originX: 1, align: "right", shadow: SHADOW_COINS });

        // endCoinsAmount
        const endCoinsAmount = this.addLabel(AMOUNT_X - getAmountShift(packet.earned), 249, "", 48, { shadow: SHADOW_COINS });

        // endCoinsTotal
        const endCoinsTotal = this.addLabel(762.2, 287.4, `Your total coins: ${packet.coins}`, 24, { color: "#004592" });

        // endRatio
        const endRatio = this.addLabel(777.25, 349.25, `${packet.gameStamps}/${packet.totalGameStamps}`, 22, { shadow: "#0062ae", blur: 3 });

        // endPane
        const endPane = this.add.container(0, 0);

        // endPaneMask
        const endPaneMask = new Phaser.GameObjects.Rectangle(this, PANE_START, 0, PANE_WIDTH, 302, 0xffffff);
        endPaneMask.setOrigin(0, 0);
        endPane.enableFilters();
        endPane.filters.external.addMask(endPaneMask);

        // endScrollLeft
        const endScrollLeft = this.add.image(390, 403.4, "endgame", "arrow");
        endScrollLeft.setScale(-1, 1);

        // endScrollRight
        const endScrollRight = this.add.image(1136, 403.4, "endgame", "arrow");

        // endSpend
        const endSpend = this.addLabel(760, 523.5, "Use your coins to:", 24);

        // endClothes
        const endClothes = this.add.image(487.7, 607.8, "endgame", "clothes");

        // endPet
        const endPet = this.add.image(761.3, 605.5, "endgame", "pet");

        // endIgloo
        const endIgloo = this.add.image(1026.8, 607.9, "endgame", "igloo");

        // endClothesText
        const endClothesText = this.addLabel(492.6, 669.6, "Buy new clothing", 20, { shadow: SHADOW_COINS });

        // endPetText
        const endPetText = this.addLabel(760, 669.1, "Adopt a pet", 20, { shadow: SHADOW_COINS });

        // endIglooText
        const endIglooText = this.addLabel(1027.2, 669.1, "Decorate your igloo", 20, { shadow: SHADOW_COINS });

        // endDone
        const endDone = this.add.image(509.9, 681.1, "endgame", "done");

        // endDoneText
        const endDoneText = this.addLabel(760.95, 731.1, "Done", 40, { shadow: SHADOW_TITLE });

        // endTooltip
        const endTooltip = this.add.container(0, 0);
        const tooltipArt = this.add.image(0, 0, "endgame", "tooltip");
        const tooltipTitle = this.addLabel(12, 27.2, "", 24, { color: "#000000", originX: 0, align: "left", wrap: 218, metrics: true });
        tooltipTitle.setName("title");
        const tooltipBody = this.addLabel(12.1, 99.3, "", 20, { font: "cpBurbankSmall", color: "#595959", originX: 0, align: "left", wrap: 244, metrics: true });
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

        endClose.on("pointerup", () => this.closeEndGame(null));
        endDone.on("pointerup", () => this.closeEndGame(null));
        endClothes.on("pointerup", () => this.closeEndGame(SCENE_ROOM_CLOTHES_SHOP));
        endPet.on("pointerup", () => this.closeEndGame(SCENE_ROOM_PET_SHOP));
        endIgloo.on("pointerup", () => this.closeEndGame(getIglooRoom(ClientPenguin.getClient().getUsername())));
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
        placeMain(this, frame);
        this.setupCoins(frame);
        this.setupStamps(frame, stamps);
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    setupCoins(frame) {
        placeCoins(this, frame);
        startTally(this, this.packet);

        if(!this.anims.exists("endgame_multiplier")) {
            this.anims.create({
                key: "endgame_multiplier",
                frames: this.anims.generateFrameNames("endgame", { prefix: "multiplier:", start: 0, end: 44 }),
                frameRate: 24
            });
        }

        for(const multiplier of this.endView.multipliers) {
            multiplier.visible = hasDoubleCoins(this.packet);
            multiplier.play("endgame_multiplier");
        }
    }

    setupStamps(frame, stamps) {
        const view = this.endView;
        for(const piece of [view.ratio, view.pane, view.scrollLeft, view.scrollRight]) {
            piece.visible = frame === "both";
        }

        if(frame !== "both") {
            return;
        }

        placeStamps(this, frame, stamps.length);
        stamps.forEach((stamp, idx) => this.addStamp(stamp, idx));
    }

    addStamp(stamp, idx) {
        const x = idx * STAMP_STEP + STAMP_STEP / 2;
        if(stamp.state !== "default") {
            const burst = this.add.sprite(x, 0, "endgame", "stampBurst:0");
            burst.play("endgame_stampBurst");
            this.endView.pane.add(burst);
        }

        const icon = this.add.image(x, 0, "endgameStamps", String(stamp.id));
        this.endView.pane.add(icon);

        if(stamp.state === "default") {
            const shade = this.add.image(x, 0, "endgameStamps", String(stamp.id));
            shade.setTint(SHADED);
            shade.setTintMode(Phaser.TintModes.FILL);
            shade.setAlpha(0.7);
            this.endView.pane.add(shade);
        }

        icon.setInteractive({ pixelPerfect: true });
        icon.on("pointerover", () => {
            if(isStampShown(this, icon)) {
                showTooltip(this, stamp, icon);
            }
        });
        icon.on("pointerout", () => {
            this.endView.tooltip.visible = false;
        });
    }

    closeEndGame(room) {
        this.sceneManager.stop(this.sys.settings.key);
        this.onClose(room);
    }
}
