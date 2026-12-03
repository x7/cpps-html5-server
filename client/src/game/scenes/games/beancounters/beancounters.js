import { createAnimation } from "../../../../animations/animations";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_GAME_BEAN_COUNTERS } from "../../sceneNames";
import colorData from "../../../gamedata/games/beancounters/colors.json";
import layoutData from "../../../gamedata/games/beancounters/layout.json";
import uiData from "../../../gamedata/games/beancounters/ui.json";
import { addBanner, addButtonLabel, addFrameImage, addHudText, addImage, addInstructionTexts, backAdvPage, closeGame, getFramePos, nextAdvPage, playSound, setupGame, showAdvPage, showMenu, startGame } from "./beancountersHelper";
import { onGamePointerDown, updateGame } from "./beancountersGame";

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
            type: ASSET_TYPES.PACK,
            name: "beancounters",
            paths: ["assets/games/beancounters/beancounters-pack.json"]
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

        // beans_blocker
        const beans_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        beans_blocker.setOrigin(0, 0);

        // title_group
        const title_group = this.add.container(0, 0);
        addFrameImage(this, title_group, "f1_bg", 0, 0);
        addFrameImage(this, title_group, "title_candy_thread", 0, 0);

        // title_candy_bag
        const title_candy_bag = addFrameImage(this, title_group, "title_candy_bag", 0, 0);

        // title_logo
        addImage(this, title_group, "logo", 791, -13);

        // norm_group
        const norm_group = this.add.container(0, 0);

        // play_btn
        const play_btn = addFrameImage(this, norm_group, "play_btn", 0, 0);
        addButtonLabel(this, norm_group, "play_btn", gameText.play);

        // inst_btn
        const inst_btn = addFrameImage(this, norm_group, "inst_btn", 0, 0);
        addButtonLabel(this, norm_group, "inst_btn", gameText.instructions);

        // norm_inst_group
        const norm_inst_group = this.add.container(0, 0);
        addFrameImage(this, norm_inst_group, "norm_instructions", 17, 15);

        // inst_heavy_top
        const heavyPosition = getFramePos("inst_heavy_peng_1", 17, 15);
        const inst_heavy_top = this.add.sprite(heavyPosition.x, heavyPosition.y, "beancounters", "beancounters/inst_heavy_peng_1");
        inst_heavy_top.setOrigin(0, 0);

        // inst_heavy_bottom
        const inst_heavy_bottom = this.add.sprite(heavyPosition.x - 627.6, heavyPosition.y + 426.1, "beancounters", "beancounters/inst_heavy_peng_1");
        inst_heavy_bottom.setOrigin(0, 0);

        // inst_mouse
        const mouseOffset = layoutData.frames.inst_mouse_click_1;
        const inst_mouse = this.add.sprite(597.5 + mouseOffset[0] * 0.488, 795.1 + mouseOffset[1] * 0.488, "beancounters", "beancounters/inst_mouse_click_1");
        inst_mouse.setOrigin(0, 0);
        inst_mouse.setScale(0.488);
        norm_inst_group.add([inst_heavy_top, inst_heavy_bottom, inst_mouse]);
        addInstructionTexts(this, norm_inst_group, uiData.instructions.normal);

        // norm_start_btn
        const norm_start_btn = addFrameImage(this, norm_inst_group, "norm_start_btn", 0, 0);
        addButtonLabel(this, norm_inst_group, "norm_start_btn", gameText.start);

        // adv_group
        const adv_group = this.add.container(0, 0);

        // hard_btn
        const hard_btn = addFrameImage(this, adv_group, "hard_btn", 0, 0);
        addButtonLabel(this, adv_group, "hard_btn", gameText.hard);

        // expert_btn
        const expert_btn = addFrameImage(this, adv_group, "expert_btn", 0, 0);
        addButtonLabel(this, adv_group, "expert_btn", gameText.expert);

        // extreme_btn
        const extreme_btn = addFrameImage(this, adv_group, "extreme_btn", 0, 0);
        addButtonLabel(this, adv_group, "extreme_btn", gameText.extreme);

        // adv_inst_group
        const adv_inst_group = this.add.container(0, 0);

        // adv_pages
        const adv_pages = [];
        for(let i = 0; i < uiData.instructions.advanced.length; i++) {
            const page = this.add.container(0, 0);
            addFrameImage(this, page, `adv_screen_${i + 2}`, 208, 0);
            addInstructionTexts(this, page, uiData.instructions.advanced[i]);
            adv_inst_group.add(page);
            adv_pages.push(page);
        }

        // adv_back_btn
        const adv_back_btn = addFrameImage(this, adv_inst_group, "adv_back_btn", 0, 0);
        addButtonLabel(this, adv_inst_group, "adv_back_btn", gameText.back);

        // adv_next_btn
        const adv_next_btn = addFrameImage(this, adv_inst_group, "adv_next_btn", 0, 0);
        const adv_next_label = addButtonLabel(this, adv_inst_group, "adv_next_btn", gameText.next);

        // game_group
        const game_group = this.add.container(0, 0);
        addFrameImage(this, game_group, "game_bg", 0, 0);

        // color_sign
        const color_sign = this.add.container(0, 0);
        addFrameImage(this, color_sign, "color_sign_bg", 0, 0);
        game_group.add(color_sign);

        const color_sign_sections = [];
        for(let i = 1; i <= colorData.all.length; i++) {
            const section = addFrameImage(this, color_sign, `color_sign_${i}`, 0, 0);
            section.visible = false;
            color_sign_sections.push(section);
        }

        // peng
        const peng = addFrameImage(this, game_group, "peng_1", anchors.peng[0], anchors.peng[1]);

        // candy_peng
        const candy_peng = addFrameImage(this, game_group, "candy_peng_1", anchors.peng[0], anchors.peng[1]);

        // candy_held_bags
        const candy_held_bags = [];
        for(let i = 0; i < 5; i++) {
            const bag = addImage(this, game_group, "candy_held_bag", -500, -500);
            bag.visible = false;
            candy_held_bags.push(bag);
        }

        // platform
        addFrameImage(this, game_group, "platform", 0, 0);

        // stack
        const stack = addFrameImage(this, game_group, "stack_1", anchors.stack[0], anchors.stack[1]);
        stack.visible = false;

        // stack_layer
        const stack_layer = this.add.container(0, 0);
        game_group.add(stack_layer);

        // return_bag
        const return_bag = addImage(this, game_group, "candy_bag_spin_1", -500, -500);
        return_bag.setOrigin(0.5, 0.5);
        return_bag.visible = false;

        // flying_layer
        const flying_layer = this.add.container(0, 0);
        game_group.add(flying_layer);

        // truck
        const truck = addFrameImage(this, game_group, "truck_1", anchors.truck[0], anchors.truck[1]);

        // candy_truck
        const candy_truck = addFrameImage(this, game_group, "candy_truck_1", anchors.candy_truck[0], anchors.candy_truck[1]);

        // fg_snow
        addFrameImage(this, game_group, "fg_snow", 0, 0);

        // effects
        const effects = {};
        for(const name in layoutData.effects) {
            const effect = addImage(this, game_group, `${layoutData.effects[name].prefix}1`, -500, -500);
            effect.visible = false;
            effects[name] = effect;
        }

        // hud
        const lives_value = addHudText(this, game_group, gameText.lives, 245);
        const truck_value = addHudText(this, game_group, gameText.truck, 530);
        const score_value = addHudText(this, game_group, gameText.score, 785);
        const bag_drops_value = addHudText(this, game_group, gameText.bagDrops, 1295);

        // banners
        const level_up_text = addBanner(this, game_group, 769.2, 292.4, gameText.truckUnloaded);
        const try_again_text = addBanner(this, game_group, 774.2, 492.4, gameText.tryAgain);
        const match_colors_text = addBanner(this, game_group, 760, 178.5, gameText.matchColors);
        const game_over_text = addBanner(this, game_group, 779.8, 533.1, gameText.gameOver);

        // you_win_group
        const you_win_group = this.add.container(0, 0);
        you_win_group.visible = false;
        game_group.add(you_win_group);
        addFrameImage(this, you_win_group, "youwin_box", 0, 0);

        // you_win_title
        const you_win_title = this.add.text(779.8, 220, gameText.congratulations, styles.winTitle);
        you_win_title.setOrigin(0.5, 0.5);

        // you_win_bonus
        const you_win_bonus = this.add.text(779.8, 390, gameText.bonus, styles.winBonus);
        you_win_bonus.setOrigin(0.5, 0.5);
        you_win_group.add([you_win_title, you_win_bonus]);

        // youwin_getpaid_btn
        const youwin_getpaid_btn = addFrameImage(this, you_win_group, "youwin_getpaid_btn", 0, 0);

        // you_win_paid
        const you_win_paid = this.add.text(779.8, 595, gameText.getPaid, styles.winPaid);
        you_win_paid.setOrigin(0.5, 0.5);
        you_win_group.add(you_win_paid);

        // close_btn
        const close_btn = addFrameImage(this, null, "close_btn", 0, 0);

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

        const menu_buttons = [play_btn, inst_btn, norm_start_btn, hard_btn, expert_btn, extreme_btn, adv_back_btn, adv_next_btn];

        // Setting all interactives sprites starts here
        beans_blocker.setInteractive();
        title_candy_bag.setInteractive({ pixelPerfect: true, useHandCursor: true });
        youwin_getpaid_btn.setInteractive({ useHandCursor: true });
        close_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });

        for(const button of menu_buttons) {
            button.setInteractive({ useHandCursor: true });
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        for(const button of [...menu_buttons, title_candy_bag, youwin_getpaid_btn, close_btn]) {
            addButtonStates(button, button.frame.name);
        }

        for(const button of [...menu_buttons, title_candy_bag]) {
            button.on("pointerover", () => {
                playSound(this, "sound_switch", 1);
            });
        }

        title_candy_bag.on("pointerup", () => {
            showMenu(this, "advanced");
        });

        play_btn.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        inst_btn.on("pointerup", () => {
            showMenu(this, "instructions");
        });

        norm_start_btn.on("pointerup", () => {
            startGame(this, 1, 0);
        });

        hard_btn.on("pointerup", () => {
            showAdvPage(this, 1, 0);
        });

        expert_btn.on("pointerup", () => {
            showAdvPage(this, 2, 0);
        });

        extreme_btn.on("pointerup", () => {
            showAdvPage(this, 3, 0);
        });

        adv_back_btn.on("pointerup", () => {
            backAdvPage(this);
        });

        adv_next_btn.on("pointerup", () => {
            nextAdvPage(this);
        });

        youwin_getpaid_btn.on("pointerup", () => {
            closeGame(this);
        });

        close_btn.on("pointerup", () => {
            closeGame(this);
        });

        beans_blocker.on("pointerdown", () => {
            onGamePointerDown(this);
        });
        // All interactive events end here

        inst_heavy_top.play("bc_inst_heavy_peng_play");
        inst_heavy_bottom.play("bc_inst_heavy_peng_play");
        inst_mouse.play("bc_inst_mouse_click_play");

        this.titleGroup = title_group;
        this.normGroup = norm_group;
        this.normInstGroup = norm_inst_group;
        this.advGroup = adv_group;
        this.advInstGroup = adv_inst_group;
        this.advPages = adv_pages;
        this.advNextLabel = adv_next_label;
        this.gameGroup = game_group;
        this.colorSignGroup = color_sign;
        this.colorSignSections = color_sign_sections;
        this.pengSprite = peng;
        this.candyPengSprite = candy_peng;
        this.heldBags = candy_held_bags;
        this.stackSprite = stack;
        this.stackLayer = stack_layer;
        this.returnBagSprite = return_bag;
        this.flyingLayer = flying_layer;
        this.truckSprite = truck;
        this.candyTruckSprite = candy_truck;
        this.effectSprites = effects;
        this.livesValue = lives_value;
        this.truckValue = truck_value;
        this.scoreValue = score_value;
        this.bagDropsValue = bag_drops_value;
        this.levelUpText = level_up_text;
        this.tryAgainText = try_again_text;
        this.matchColorsText = match_colors_text;
        this.gameOverText = game_over_text;
        this.youWinGroup = you_win_group;

        setupGame(this);
        showMenu(this, "title");
        this.sceneManager.sendToTop(SCENE_GAME_BEAN_COUNTERS);
    }

    update(time, delta) {
        updateGame(this, delta);
    }
}
