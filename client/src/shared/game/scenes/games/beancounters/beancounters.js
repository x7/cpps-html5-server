import { createAnimation } from "../../../../animations/animations.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import colorData from "../../../gamedata/games/beancounters/colors.json";
import levelData from "../../../gamedata/games/beancounters/levels.json";
import uiData from "../../../gamedata/games/beancounters/ui.json";
import { addArt, addBanner, addButtonLabel, addHudText, addImage, addInstructionTexts, playSound } from "./beancountersHelper.js";
import { backAdvPage, nextAdvPage, showAdvPage, showMenu } from "./beancountersMenus.js";
import { startGame } from "./beancountersLevels.js";
import { throwBag } from "./beancountersBags.js";
import { TRUCK_X, updateGame } from "./beancountersGame.js";
import { EFFECTS } from "./beancountersItems.js";
import { PENGUIN_START_X, PENGUIN_Y } from "./beancountersPenguin.js";

const WIN_BONUS_POINTS = 600;

const GAME_FONTS = [
    "Klickclack",
    "cpBurbankSmall",
    "cpBurbankSmallBold"
];

export class BeanCountersScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "beancounters",
            paths: ["assets/games/beancounters/beancounters.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "beancountersFlights",
            paths: ["/shared/assets/games/beancounters/flights.json"]
        });

        for(const font of GAME_FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const sound of uiData.sounds) {
            this.load.audio(sound, `assets/games/beancounters/${sound}.mp3`);
        }
    }

    createContent() {
        this.flights = this.cache.json.get("beancountersFlights");

        const gameText = uiData.text;
        const styles = uiData.styles;

        // beansBlocker
        const beansBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        beansBlocker.setOrigin(0, 0);

        // titleGroup
        const titleGroup = this.add.container(0, 0);
        addImage(this, titleGroup, "f1_bg", 0, 0);
        addImage(this, titleGroup, "title_candy_thread", 154, 758);

        // titleCandyBag
        const titleCandyBag = addImage(this, titleGroup, "title_candy_bag", 94, 825);

        // title_logo
        addImage(this, titleGroup, "logo", 791, -13);

        // normGroup
        const normGroup = this.add.container(0, 0);

        // playBtn
        const playButton = addImage(this, normGroup, "play_btn", 1050, 660);
        addButtonLabel(this, normGroup, playButton, gameText.play);

        // instBtn
        const instButton = addImage(this, normGroup, "inst_btn", 1050, 799);
        addButtonLabel(this, normGroup, instButton, gameText.instructions);

        // normInstGroup
        const normInstGroup = this.add.container(0, 0);
        addImage(this, normInstGroup, "norm_instructions", 12, 10);

        // instHeavyTop
        const instHeavyTop = this.add.sprite(768, 199, "beancounters", "beancounters/inst_heavy_peng_1");
        instHeavyTop.setOrigin(0, 0);

        // instHeavyBottom
        const instHeavyBottom = this.add.sprite(140, 625, "beancounters", "beancounters/inst_heavy_peng_1");
        instHeavyBottom.setOrigin(0, 0);

        // instMouse
        const instMouse = this.add.sprite(513, 718, "beancounters", "beancounters/inst_mouse_click_1");
        instMouse.setOrigin(0, 0);
        instMouse.setScale(0.488);
        normInstGroup.add([instHeavyTop, instHeavyBottom, instMouse]);
        addInstructionTexts(this, normInstGroup, uiData.instructions.normal);

        // normStartBtn
        const normStartButton = addImage(this, normInstGroup, "norm_start_btn", 1196, 859);
        addButtonLabel(this, normInstGroup, normStartButton, gameText.start);

        // advGroup
        const advGroup = this.add.container(0, 0);

        // hardBtn
        const hardButton = addImage(this, advGroup, "hard_btn", 1047, 566);
        addButtonLabel(this, advGroup, hardButton, gameText.hard);

        // expertBtn
        const expertButton = addImage(this, advGroup, "expert_btn", 1047, 690);
        addButtonLabel(this, advGroup, expertButton, gameText.expert);

        // extremeBtn
        const extremeButton = addImage(this, advGroup, "extreme_btn", 1047, 814);
        addButtonLabel(this, advGroup, extremeButton, gameText.extreme);

        // advInstGroup
        const advInstGroup = this.add.container(0, 0);

        // advPages
        const advPages = [];
        for(let i = 0; i < uiData.instructions.advanced.length; i++) {
            const page = this.add.container(0, 0);
            addArt(this, page, `adv_screen_${i + 2}`, 208, 0);
            addInstructionTexts(this, page, uiData.instructions.advanced[i]);
            advInstGroup.add(page);
            advPages.push(page);
        }

        // advBackBtn
        const advBackButton = addImage(this, advInstGroup, "adv_back_btn", 70, 861);
        addButtonLabel(this, advInstGroup, advBackButton, gameText.back);

        // advNextBtn
        const advNextButton = addImage(this, advInstGroup, "adv_next_btn", 1190, 861);
        const advNextLabel = addButtonLabel(this, advInstGroup, advNextButton, gameText.next);

        // gameGroup
        const gameGroup = this.add.container(0, 0);
        addImage(this, gameGroup, "game_bg", 0, 0);

        // colorSign
        const colorSign = this.add.container(0, 0);
        addImage(this, colorSign, "color_sign_bg", 0, 235);
        gameGroup.add(colorSign);

        const colorSignSections = [];
        for(let i = 1; i <= Object.keys(colorData.wheel).length; i++) {
            const section = addArt(this, colorSign, `color_sign_${i}`, 564, 440);
            section.visible = false;
            colorSignSections.push(section);
        }

        // peng
        const peng = addArt(this, gameGroup, "peng_1", PENGUIN_START_X, PENGUIN_Y);

        // candyPeng
        const candyPeng = addArt(this, gameGroup, "candy_peng_1", PENGUIN_START_X, PENGUIN_Y);

        // candyHeldBags
        const candyHeldBags = [];
        for(let i = 0; i < 5; i++) {
            const bag = addArt(this, gameGroup, "candy_held_bag", 0, 0);
            bag.visible = false;
            candyHeldBags.push(bag);
        }

        // platform
        addImage(this, gameGroup, "platform", 0, 753);

        // stack
        const stack = addArt(this, gameGroup, "stack_1", 130, 770);
        stack.visible = false;

        // stackLayer
        const stackLayer = this.add.container(0, 0);
        gameGroup.add(stackLayer);

        // returnBag
        const returnBag = addArt(this, gameGroup, "candy_bag_spin_1", 0, 0);
        returnBag.visible = false;

        // flyingLayer
        const flyingLayer = this.add.container(0, 0);
        gameGroup.add(flyingLayer);

        // truck
        const truck = addArt(this, gameGroup, "truck_1", TRUCK_X, 541);

        // candyTruck
        const candyTruck = addArt(this, gameGroup, "candy_truck_1", TRUCK_X, 535);

        // fg_snow
        addImage(this, gameGroup, "fg_snow", 0, 869);

        // effects
        const effects = {};
        for(const [name, { art }] of Object.entries(EFFECTS)) {
            effects[name] = addArt(this, gameGroup, `${art}1`, 0, 0);
            effects[name].visible = false;
        }

        // hud
        const livesValue = addHudText(this, gameGroup, gameText.lives, 245);
        const truckValue = addHudText(this, gameGroup, gameText.truck, 530);
        const scoreValue = addHudText(this, gameGroup, gameText.score, 785);
        const bagDropsValue = addHudText(this, gameGroup, gameText.bagDrops, 1295);

        // banners
        const levelUpText = addBanner(this, gameGroup, 769.2, 292.4, gameText.truckUnloaded);
        const tryAgainText = addBanner(this, gameGroup, 774.2, 492.4, gameText.tryAgain);
        const matchColorsText = addBanner(this, gameGroup, 760, 178.5, gameText.matchColors);
        const gameOverText = addBanner(this, gameGroup, 779.8, 533.1, gameText.gameOver);

        // youWinGroup
        const youWinGroup = this.add.container(0, 0);
        youWinGroup.visible = false;
        gameGroup.add(youWinGroup);
        addImage(this, youWinGroup, "youwin_box", 289, 119);

        // youWinTitle
        const youWinTitle = this.add.text(779.8, 220, gameText.congratulations, styles.winTitle);
        youWinTitle.setOrigin(0.5, 0.5);

        // youWinBonus
        const youWinBonus = this.add.text(779.8, 390, gameText.bonus, styles.winBonus);
        youWinBonus.setOrigin(0.5, 0.5);
        youWinGroup.add([youWinTitle, youWinBonus]);

        // youwinGetpaidBtn
        const youwinGetpaidButton = addImage(this, youWinGroup, "youwin_getpaid_btn", 356, 550);

        // youWinPaid
        const youWinPaid = this.add.text(779.8, 595, gameText.getPaid, styles.winPaid);
        youWinPaid.setOrigin(0.5, 0.5);
        youWinGroup.add(youWinPaid);

        // closeBtn
        const closeButton = addImage(this, null, "close_btn", 1446, 12);

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "bc_inst_heavy_peng",
            "phaserAnimationKey": "bc_inst_heavy_peng_play",
            "textureKey": "beancounters",
            "framePrefix": "beancounters/inst_heavy_peng_",
            "frames": Array.from({ length: 12 }, (_, i) => String(i + 1)),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "bc_inst_mouse_click",
            "phaserAnimationKey": "bc_inst_mouse_click_play",
            "textureKey": "beancounters",
            "framePrefix": "beancounters/inst_mouse_click_",
            "frames": Array.from({ length: 10 }, (_, i) => String(i + 1)),
            "frameRate": 24,
            "repeat": -1
        });
        // Creating animations ends here

        const menuButtons = [playButton, instButton, normStartButton, hardButton, expertButton, extremeButton, advBackButton, advNextButton];

        // Setting all interactives sprites starts here
        beansBlocker.setInteractive();
        titleCandyBag.setInteractive({ pixelPerfect: true, useHandCursor: true });
        youwinGetpaidButton.setInteractive({ useHandCursor: true });
        closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

        for(const button of menuButtons) {
            button.setInteractive({ useHandCursor: true });
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const button of [...menuButtons, titleCandyBag, youwinGetpaidButton, closeButton]) {
            addButtonStates(button, button.frame.name);
        }

        for(const button of [...menuButtons, titleCandyBag]) {
            button.on("pointerover", () => {
                playSound(this, "sound_switch", 1);
            });
        }

        titleCandyBag.on("pointerup", () => {
            showMenu(this, "advanced");
        });

        playButton.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        instButton.on("pointerup", () => {
            showMenu(this, "instructions");
        });

        normStartButton.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        hardButton.on("pointerup", () => {
            showAdvPage(this, 1, 0);
        });

        expertButton.on("pointerup", () => {
            showAdvPage(this, 2, 0);
        });

        extremeButton.on("pointerup", () => {
            showAdvPage(this, 3, 0);
        });

        advBackButton.on("pointerup", () => {
            backAdvPage(this);
        });

        advNextButton.on("pointerup", () => {
            nextAdvPage(this);
        });

        youwinGetpaidButton.on("pointerup", () => {
            this.sendGameOver((this.gameState?.score ?? 0) + WIN_BONUS_POINTS);
        });

        closeButton.on("pointerup", () => {
            this.sendGameOver(this.gameState?.score ?? 0);
        });

        beansBlocker.on("pointerdown", () => {
            throwBag(this);
        });
        // All interactive events end here

        instHeavyTop.play("bc_inst_heavy_peng_play");
        instHeavyBottom.play("bc_inst_heavy_peng_play");
        instMouse.play("bc_inst_mouse_click_play");

        this.titleGroup = titleGroup;
        this.normGroup = normGroup;
        this.normInstGroup = normInstGroup;
        this.advGroup = advGroup;
        this.advInstGroup = advInstGroup;
        this.advPages = advPages;
        this.advNextLabel = advNextLabel;
        this.gameGroup = gameGroup;
        this.colorSignGroup = colorSign;
        this.colorSignSections = colorSignSections;
        this.pengSprite = peng;
        this.candyPengSprite = candyPeng;
        this.heldBags = candyHeldBags;
        this.stackSprite = stack;
        this.stackLayer = stackLayer;
        this.returnBagSprite = returnBag;
        this.flyingLayer = flyingLayer;
        this.truckSprite = truck;
        this.candyTruckSprite = candyTruck;
        this.effectSprites = effects;
        this.livesValue = livesValue;
        this.truckValue = truckValue;
        this.scoreValue = scoreValue;
        this.bagDropsValue = bagDropsValue;
        this.levelUpText = levelUpText;
        this.tryAgainText = tryAgainText;
        this.matchColorsText = matchColorsText;
        this.gameOverText = gameOverText;
        this.youWinGroup = youWinGroup;

        this.playing = false;
        this.difficulty = 0;
        this.advPage = 0;
        this.gameState = structuredClone(levelData.startState);
        this.music = this.sound.add("music_101", { loop: true, volume: 0.7 });
        this.music.play();
        this.hideWorld();
        showMenu(this, "title");
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        this.music.stop();
        this.music.destroy();
        this.showWorld();

        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        updateGame(this, delta);
    }
}
