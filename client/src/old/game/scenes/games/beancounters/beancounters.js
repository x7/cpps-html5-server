import { createAnimation } from '../../../../../shared/animations/animations.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_GAME_BEAN_COUNTERS } from '../../sceneNames.js';
import colorData from '../../../gamedata/games/beancounters/colors.json';
import layoutData from '../../../gamedata/games/beancounters/layout.json';
import uiData from '../../../gamedata/games/beancounters/ui.json';
import { addBanner, addButtonLabel, addFrameImage, addHudText, addImage, addInstructionTexts, backAdvPage, closeGame, getCoins, getFramePos, nextAdvPage, playSound, setupGame, showAdvPage, showMenu, startGame } from './beancountersHelper.js';
import { onGamePointerDown, updateGame } from './beancountersGame.js';

const WIN_BONUS = 60;

const GAME_FONTS = [
    "Klickclack",
    "cpBurbankSmall",
    "cpBurbankSmallBold"
];

export class BeanCountersScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_BEAN_COUNTERS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "beancounters",
            paths: ["assets/games/beancounters/beancounters.json"]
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
        const gameText = uiData.text;
        const styles = uiData.styles;
        const anchors = layoutData.anchors;

        // beansBlocker
        const beansBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        beansBlocker.setOrigin(0, 0);

        // titleGroup
        const titleGroup = this.add.container(0, 0);
        addFrameImage(this, titleGroup, "f1_bg", 0, 0);
        addFrameImage(this, titleGroup, "title_candy_thread", 0, 0);

        // titleCandyBag
        const titleCandyBag = addFrameImage(this, titleGroup, "title_candy_bag", 0, 0);

        // title_logo
        addImage(this, titleGroup, "logo", 791, -13);

        // normGroup
        const normGroup = this.add.container(0, 0);

        // playBtn
        const playBtn = addFrameImage(this, normGroup, "play_btn", 0, 0);
        addButtonLabel(this, normGroup, "play_btn", gameText.play);

        // instBtn
        const instBtn = addFrameImage(this, normGroup, "inst_btn", 0, 0);
        addButtonLabel(this, normGroup, "inst_btn", gameText.instructions);

        // normInstGroup
        const normInstGroup = this.add.container(0, 0);
        addFrameImage(this, normInstGroup, "norm_instructions", 17, 15);

        // instHeavyTop
        const heavyPosition = getFramePos("inst_heavy_peng_1", 17, 15);
        const instHeavyTop = this.add.sprite(heavyPosition.x, heavyPosition.y, "beancounters", "beancounters/inst_heavy_peng_1");
        instHeavyTop.setOrigin(0, 0);

        // instHeavyBottom
        const instHeavyBottom = this.add.sprite(heavyPosition.x - 627.6, heavyPosition.y + 426.1, "beancounters", "beancounters/inst_heavy_peng_1");
        instHeavyBottom.setOrigin(0, 0);

        // instMouse
        const mouseOffset = layoutData.frames.inst_mouse_click_1;
        const instMouse = this.add.sprite(597.5 + mouseOffset.x * 0.488, 795.1 + mouseOffset.y * 0.488, "beancounters", "beancounters/inst_mouse_click_1");
        instMouse.setOrigin(0, 0);
        instMouse.setScale(0.488);
        normInstGroup.add([instHeavyTop, instHeavyBottom, instMouse]);
        addInstructionTexts(this, normInstGroup, uiData.instructions.normal);

        // normStartBtn
        const normStartBtn = addFrameImage(this, normInstGroup, "norm_start_btn", 0, 0);
        addButtonLabel(this, normInstGroup, "norm_start_btn", gameText.start);

        // advGroup
        const advGroup = this.add.container(0, 0);

        // hardBtn
        const hardBtn = addFrameImage(this, advGroup, "hard_btn", 0, 0);
        addButtonLabel(this, advGroup, "hard_btn", gameText.hard);

        // expertBtn
        const expertBtn = addFrameImage(this, advGroup, "expert_btn", 0, 0);
        addButtonLabel(this, advGroup, "expert_btn", gameText.expert);

        // extremeBtn
        const extremeBtn = addFrameImage(this, advGroup, "extreme_btn", 0, 0);
        addButtonLabel(this, advGroup, "extreme_btn", gameText.extreme);

        // advInstGroup
        const advInstGroup = this.add.container(0, 0);

        // advPages
        const advPages = [];
        for(let i = 0; i < uiData.instructions.advanced.length; i++) {
            const page = this.add.container(0, 0);
            addFrameImage(this, page, `adv_screen_${i + 2}`, 208, 0);
            addInstructionTexts(this, page, uiData.instructions.advanced[i]);
            advInstGroup.add(page);
            advPages.push(page);
        }

        // advBackBtn
        const advBackBtn = addFrameImage(this, advInstGroup, "adv_back_btn", 0, 0);
        addButtonLabel(this, advInstGroup, "adv_back_btn", gameText.back);

        // advNextBtn
        const advNextBtn = addFrameImage(this, advInstGroup, "adv_next_btn", 0, 0);
        const advNextLabel = addButtonLabel(this, advInstGroup, "adv_next_btn", gameText.next);

        // gameGroup
        const gameGroup = this.add.container(0, 0);
        addFrameImage(this, gameGroup, "game_bg", 0, 0);

        // colorSign
        const colorSign = this.add.container(0, 0);
        addFrameImage(this, colorSign, "color_sign_bg", 0, 0);
        gameGroup.add(colorSign);

        const colorSignSections = [];
        for(let i = 1; i <= Object.keys(colorData.wheel).length; i++) {
            const section = addFrameImage(this, colorSign, `color_sign_${i}`, 0, 0);
            section.visible = false;
            colorSignSections.push(section);
        }

        // peng
        const peng = addFrameImage(this, gameGroup, "peng_1", anchors.peng.x, anchors.peng.y);

        // candyPeng
        const candyPeng = addFrameImage(this, gameGroup, "candy_peng_1", anchors.peng.x, anchors.peng.y);

        // candyHeldBags
        const candyHeldBags = [];
        for(let i = 0; i < 5; i++) {
            const bag = addImage(this, gameGroup, "candy_held_bag", -500, -500);
            bag.visible = false;
            candyHeldBags.push(bag);
        }

        // platform
        addFrameImage(this, gameGroup, "platform", 0, 0);

        // stack
        const stack = addFrameImage(this, gameGroup, "stack_1", anchors.stack.x, anchors.stack.y);
        stack.visible = false;

        // stackLayer
        const stackLayer = this.add.container(0, 0);
        gameGroup.add(stackLayer);

        // returnBag
        const returnBag = addImage(this, gameGroup, "candy_bag_spin_1", -500, -500);
        returnBag.setOrigin(0.5, 0.5);
        returnBag.visible = false;

        // flyingLayer
        const flyingLayer = this.add.container(0, 0);
        gameGroup.add(flyingLayer);

        // truck
        const truck = addFrameImage(this, gameGroup, "truck_1", anchors.truck.x, anchors.truck.y);

        // candyTruck
        const candyTruck = addFrameImage(this, gameGroup, "candy_truck_1", anchors.candy_truck.x, anchors.candy_truck.y);

        // fg_snow
        addFrameImage(this, gameGroup, "fg_snow", 0, 0);

        // effects
        const effects = {};
        for(const name in layoutData.effects) {
            const effect = addImage(this, gameGroup, `${layoutData.effects[name].prefix}1`, -500, -500);
            effect.visible = false;
            effects[name] = effect;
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
        addFrameImage(this, youWinGroup, "youwin_box", 0, 0);

        // youWinTitle
        const youWinTitle = this.add.text(779.8, 220, gameText.congratulations, styles.winTitle);
        youWinTitle.setOrigin(0.5, 0.5);

        // youWinBonus
        const youWinBonus = this.add.text(779.8, 390, gameText.bonus, styles.winBonus);
        youWinBonus.setOrigin(0.5, 0.5);
        youWinGroup.add([youWinTitle, youWinBonus]);

        // youwinGetpaidBtn
        const youwinGetpaidBtn = addFrameImage(this, youWinGroup, "youwin_getpaid_btn", 0, 0);

        // youWinPaid
        const youWinPaid = this.add.text(779.8, 595, gameText.getPaid, styles.winPaid);
        youWinPaid.setOrigin(0.5, 0.5);
        youWinGroup.add(youWinPaid);

        // closeBtn
        const closeBtn = addFrameImage(this, null, "close_btn", 0, 0);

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

        const menuButtons = [playBtn, instBtn, normStartBtn, hardBtn, expertBtn, extremeBtn, advBackBtn, advNextBtn];

        // Setting all interactives sprites starts here
        beansBlocker.setInteractive();
        titleCandyBag.setInteractive({ pixelPerfect: true, useHandCursor: true });
        youwinGetpaidBtn.setInteractive({ useHandCursor: true });
        closeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });

        for(const button of menuButtons) {
            button.setInteractive({ useHandCursor: true });
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const button of [...menuButtons, titleCandyBag, youwinGetpaidBtn, closeBtn]) {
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

        playBtn.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        instBtn.on("pointerup", () => {
            showMenu(this, "instructions");
        });

        normStartBtn.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        hardBtn.on("pointerup", () => {
            showAdvPage(this, 1, 0);
        });

        expertBtn.on("pointerup", () => {
            showAdvPage(this, 2, 0);
        });

        extremeBtn.on("pointerup", () => {
            showAdvPage(this, 3, 0);
        });

        advBackBtn.on("pointerup", () => {
            backAdvPage(this);
        });

        advNextBtn.on("pointerup", () => {
            nextAdvPage(this);
        });

        youwinGetpaidBtn.on("pointerup", () => {
            getCoins(this, WIN_BONUS);
        });

        closeBtn.on("pointerup", () => {
            getCoins(this, 0);
        });

        beansBlocker.on("pointerdown", () => {
            onGamePointerDown(this);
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

        setupGame(this);
        showMenu(this, "title");
        this.sceneManager.sendToTop(SCENE_GAME_BEAN_COUNTERS);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        updateGame(this, delta);
    }
}
