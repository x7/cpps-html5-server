import { createAnimation } from "../../../../animations/animations.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { showInstructions, stopDemo } from "./thiniceDemo.js";
import { updateGame } from "./thiniceGame.js";
import { addArrow, addZone, buildGrid, playSound, showScreen } from "./thiniceHelper.js";
import { resetLevel, startGame } from "./thiniceLevel.js";
import { showMembersOnly } from "../../../membership/membership.js";

export class ThinIceScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "thinice",
            paths: ["assets/games/thinice/thinice.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "thinicemember",
            paths: ["assets/games/thinice/thinicemember.json"]
        });

        for(const font of ["cpBurbankBgWdBold", "cpBurbankSmallBold"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const sound of ["click", "melt", "thickIce", "key", "coinBag", "push", "warp", "sink", "ignite", "complete"]) {
            this.load.audio(sound, `assets/games/thinice/${sound}.mp3`);
        }

        this.load.audio("music", "assets/games/thinice/music.mp3");
    }

    createContent() {
        this.unplayedTime = 0;
        this.playing = false;
        this.instructionPage = 0;
        this.held = { up: false, down: false, left: false, right: false };
        this.cursors = this.input.keyboard.createCursorKeys();

        // titleGroup
        const titleGroup = this.add.container(0, 0);

        // titleBg
        const titleBackground = this.add.image(0, 0, "thinice", "thinice/bgTitle");
        titleBackground.setOrigin(0, 0);

        // titleLogo
        const titleLogo = this.add.image(454, 74, "thinice", "thinice/logo");
        titleLogo.setOrigin(0, 0);

        titleGroup.add([titleBackground, titleLogo]);

        // titleStart
        const titleStart = addZone(this, titleGroup, { x: 648, y: 764, w: 191, h: 47 });

        // instructionsGroup
        const instructionsGroup = this.add.container(0, 0);

        // instructionsBg
        const instructionsBackground = this.add.image(0, 0, "thinice", "thinice/bgMachine");
        instructionsBackground.setOrigin(0, 0);

        // instructionImage
        const instructionImage = this.add.image(288, 48, "thinice", "thinice/title2");
        instructionImage.setOrigin(0, 0);

        // demoMelts
        const demoMelts = this.add.container(0, 0);

        // demoPuffle
        const demoPuffle = this.add.sprite(0, 0, "thinice", "thinice/puffle_0001");
        demoPuffle.setOrigin(0.5, 0.5);
        demoPuffle.visible = false;

        // demoKeysPressed
        const demoKeysPressed = this.add.image(384, 272, "thinice", "thinice/keysRight");
        demoKeysPressed.setOrigin(0, 0);
        demoKeysPressed.visible = false;

        // instructionsLogo
        const instructionsLogo = this.add.image(454, 74, "thinice", "thinice/logo");
        instructionsLogo.setOrigin(0, 0);

        instructionsGroup.add([instructionsBackground, instructionImage, demoMelts, demoPuffle, demoKeysPressed, instructionsLogo]);

        // instructionPlay
        const instructionPlay = addZone(this, instructionsGroup, { x: 317, y: 765, w: 189, h: 46 });

        // instructionBack
        const instructionBack = addZone(this, instructionsGroup, { x: 793, y: 765, w: 189, h: 46 });

        // instructionNext
        const instructionNext = addZone(this, instructionsGroup, { x: 993, y: 765, w: 189, h: 46 });

        // gameGroup
        const gameGroup = this.add.container(0, 0);

        // gameBg
        const gameBackground = this.add.image(0, 0, "thinice", "thinice/bgGame");
        gameBackground.setOrigin(0, 0);

        // grid
        const grid = buildGrid(this);

        // block
        const block = this.add.sprite(-500, -500, "thinice", "thinice/movable");
        block.setOrigin(0, 0);
        block.visible = false;

        // warp1
        const warp1 = this.add.sprite(-500, -500, "thinice", "thinice/warpNormal_0001");
        warp1.setOrigin(0, 0);
        warp1.visible = false;

        // warp2
        const warp2 = this.add.sprite(-500, -500, "thinice", "thinice/warpNormal_0001");
        warp2.setOrigin(0, 0);
        warp2.visible = false;

        // player
        const player = this.add.sprite(-500, -500, "thinice", "thinice/puffle_0001");
        player.setOrigin(0, 0);

        const hudStyle = { fontFamily: "cpBurbankBgWdBold", fontSize: "31.5px", color: "#004f9d", letterSpacing: -3.15 };

        // levelValue
        const levelValue = this.add.text(498, 53, "1", hudStyle);
        levelValue.setOrigin(0, 0);

        // meltedValue
        const meltedValue = this.add.text(705, 52, "0", hudStyle);
        meltedValue.setOrigin(1, 0);

        // goalValue
        const goalValue = this.add.text(733, 53, "12", hudStyle);
        goalValue.setOrigin(0, 0);

        // solvedValue
        const solvedValue = this.add.text(1113, 52, "0", hudStyle);
        solvedValue.setOrigin(0, 0);

        // pointsValue
        const pointsValue = this.add.text(1103, 816, "0", hudStyle);
        pointsValue.setOrigin(0, 0);

        gameGroup.add([gameBackground, grid, block, warp1, warp2, player, levelValue, meltedValue, goalValue, solvedValue, pointsValue]);

        // gameReset
        const gameReset = addZone(this, gameGroup, { x: 310, y: 820, w: 176, h: 31 });

        // arrows
        const arrows = {
            up: addArrow(this, gameGroup, "up", "thinice/arrowUp", 656.2, 870.1, { x: 702, y: 888, w: 88, h: 30 }),
            down: addArrow(this, gameGroup, "down", "thinice/arrowDown", 647.4, 914.5, { x: 702, y: 930, w: 88, h: 34 }),
            left: addArrow(this, gameGroup, "left", "thinice/arrowSide", 643.3, 891.8, { x: 658, y: 902, w: 46, h: 46 }),
            right: addArrow(this, gameGroup, "right", "thinice/arrowSide", 846.6, 892, { x: 788, y: 902, w: 46, h: 46 })
        };
        arrows.left.flipX = true;

        // endGroup
        const endGroup = this.add.container(0, 0);

        // endBg
        const endBackground = this.add.image(0, 0, "thinice", "thinice/bgEnd");
        endBackground.setOrigin(0, 0);

        const endStyle = { fontFamily: "cpBurbankBgWdBold", fontSize: "26px", color: "#004f9d" };

        // solvedStagesLabel
        const solvedStagesLabel = this.add.text(500, 320, "LEVELS SOLVED", endStyle);
        solvedStagesLabel.setOrigin(0, 0.5);

        // solvedStagesValue
        const solvedStagesValue = this.add.text(1020, 320, "0", endStyle);
        solvedStagesValue.setOrigin(1, 0.5);

        // firstTriesLabel
        const firstTriesLabel = this.add.text(500, 380, "LEVELS SOLVED ON FIRST TRY", endStyle);
        firstTriesLabel.setOrigin(0, 0.5);

        // firstTriesValue
        const firstTriesValue = this.add.text(1020, 380, "0", endStyle);
        firstTriesValue.setOrigin(1, 0.5);

        // coinBagsLabel
        const coinBagsLabel = this.add.text(500, 440, "COIN BAGS COLLECTED", endStyle);
        coinBagsLabel.setOrigin(0, 0.5);

        // coinBagsValue
        const coinBagsValue = this.add.text(1020, 440, "0", endStyle);
        coinBagsValue.setOrigin(1, 0.5);

        // iceMeltedLabel
        const iceMeltedLabel = this.add.text(500, 500, "TOTAL ICE MELTED", endStyle);
        iceMeltedLabel.setOrigin(0, 0.5);

        // iceMeltedValue
        const iceMeltedValue = this.add.text(1020, 500, "0", endStyle);
        iceMeltedValue.setOrigin(1, 0.5);

        // timeBonusLabel
        const timeBonusLabel = this.add.text(500, 560, "SOLVED GAME QUICKLY BONUS", endStyle);
        timeBonusLabel.setOrigin(0, 0.5);

        // timeBonusValue
        const timeBonusValue = this.add.text(1020, 560, "0", endStyle);
        timeBonusValue.setOrigin(1, 0.5);

        // scoreLabel
        const scoreLabel = this.add.text(500, 640, "TOTAL POINTS", endStyle);
        scoreLabel.setOrigin(0, 0.5);

        // scoreValue
        const scoreValue = this.add.text(1020, 640, "0", endStyle);
        scoreValue.setOrigin(1, 0.5);

        // coinsLabel
        const coinsLabel = this.add.text(500, 700, "COINS EARNED", endStyle);
        coinsLabel.setOrigin(0, 0.5);

        // coinsValue
        const coinsValue = this.add.text(1020, 700, "0", endStyle);
        coinsValue.setOrigin(1, 0.5);

        endGroup.add([endBackground, solvedStagesLabel, solvedStagesValue, firstTriesLabel, firstTriesValue, coinBagsLabel, coinBagsValue, iceMeltedLabel, iceMeltedValue, timeBonusLabel, timeBonusValue, scoreLabel, scoreValue, coinsLabel, coinsValue]);

        const endValues = {
            solvedStages: solvedStagesValue,
            firstTries: firstTriesValue,
            coinBags: coinBagsValue,
            iceMelted: iceMeltedValue,
            timeBonus: timeBonusValue,
            score: scoreValue,
            coins: coinsValue,
            timeBonusLabel: timeBonusLabel,
            memberContinue: endMemberContinue
        };

        // endGetCoins
        const endGetCoins = addZone(this, endGroup, { x: 910, y: 800, w: 281, h: 47 });

        // endMemberContinue
        const endMemberContinue = this.add.image(309, 796, "thinicemember", "thinice/memberContinue");
        endMemberContinue.setOrigin(0, 0);
        endMemberContinue.setInteractive({ pixelPerfect: true, useHandCursor: true });
        endGroup.add(endMemberContinue);

        // closeButton
        const closeButton = this.add.image(1356, 78, "thinice", "thinice/close");
        closeButton.setOrigin(0.5, 0.5);

        this.titleGroup = titleGroup;
        this.instructionsGroup = instructionsGroup;
        this.gameGroup = gameGroup;
        this.endGroup = endGroup;
        this.instructionImage = instructionImage;
        this.instructionBack = instructionBack;
        this.instructionNext = instructionNext;
        this.demoMelts = demoMelts;
        this.demoPuffle = demoPuffle;
        this.demoKeysPressed = demoKeysPressed;
        this.player = player;
        this.block = block;
        this.warp1 = warp1;
        this.warp2 = warp2;
        this.arrows = arrows;
        this.levelValue = levelValue;
        this.meltedValue = meltedValue;
        this.goalValue = goalValue;
        this.solvedValue = solvedValue;
        this.pointsValue = pointsValue;
        this.endValues = endValues;

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_puffle",
            "phaserAnimationKey": "thinice_puffle_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/puffle_",
            "frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_sink",
            "phaserAnimationKey": "thinice_sink_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/puffleSink_",
            "frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_ignite",
            "phaserAnimationKey": "thinice_ignite_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/puffleIgnite_",
            "frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 23,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_water",
            "phaserAnimationKey": "thinice_water_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/water_",
            "frames": Array.from({ length: 39 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_melt",
            "phaserAnimationKey": "thinice_melt_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/tile22_",
            "frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 23,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_warpNormal",
            "phaserAnimationKey": "thinice_warpNormal_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/warpNormal_",
            "frames": Array.from({ length: 21 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 18,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_warpCharge",
            "phaserAnimationKey": "thinice_warpCharge_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/warpCharge_",
            "frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 18,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_tile6",
            "phaserAnimationKey": "thinice_tile6_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/tile6_",
            "frames": Array.from({ length: 32 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_tile8",
            "phaserAnimationKey": "thinice_tile8_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/tile8_",
            "frames": Array.from({ length: 32 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "thinice_tile9",
            "phaserAnimationKey": "thinice_tile9_play",
            "textureKey": "thinice",
            "framePrefix": "thinice/tile9_",
            "frames": Array.from({ length: 32 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });
        // Creating animations ends here

        player.play("thinice_puffle_play");
        demoPuffle.play("thinice_puffle_play");

        // Setting all interactives sprites starts here
        closeButton.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        titleStart.on("pointerup", () => {
            playSound(this, "click", 1);
            showInstructions(this, 0);
        });

        instructionPlay.on("pointerup", () => {
            playSound(this, "click", 1);
            stopDemo(this);
            startGame(this);
        });

        instructionBack.on("pointerup", () => {
            playSound(this, "click", 1);
            showInstructions(this, this.instructionPage - 1);
        });

        instructionNext.on("pointerup", () => {
            playSound(this, "click", 1);
            showInstructions(this, this.instructionPage + 1);
        });

        gameReset.on("pointerup", () => {
            playSound(this, "click", 1);
            resetLevel(this);
        });

        endGetCoins.on("pointerup", () => {
            playSound(this, "click", 1);
            this.sendGameOver(this.gameState?.score);
        });

        addButtonStates(endMemberContinue, "thinice/memberContinue");
        endMemberContinue.on("pointerup", () => {
            playSound(this, "click", 1);
            showMembersOnly(this, "game_thinice");
        });

        addButtonStates(closeButton, "thinice/close");
        closeButton.on("pointerup", () => {
            this.sendGameOver(this.gameState?.score);
        });
        // All interactive events end here

        this.music = this.sound.add("music", { loop: true, volume: 0.6 });
        this.music.play();
        this.hideWorld();
        showScreen(this, "title");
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
