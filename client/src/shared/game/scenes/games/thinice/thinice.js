import { createAnimation } from "../../../../animations/animations.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import uiData from "../../../gamedata/games/thinice/ui.json";
import { showInstructions } from "./thiniceDemo.js";
import { updateGame } from "./thiniceGame.js";
import { addArrow, addZone, buildGrid, playSound, showScreen } from "./thiniceHelper.js";
import { resetLevel, startGame } from "./thiniceLevel.js";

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

        for(const font of uiData.assets.fonts) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const sound of uiData.assets.sounds) {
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
        const titleLogo = this.add.image(uiData.logo.x, uiData.logo.y, "thinice", "thinice/logo");
        titleLogo.setOrigin(0, 0);

        titleGroup.add([titleBackground, titleLogo]);

        // titleStart
        const titleStart = addZone(this, titleGroup, uiData.title.start);

        // instructionsGroup
        const instructionsGroup = this.add.container(0, 0);

        // instructionsBg
        const instructionsBackground = this.add.image(0, 0, "thinice", "thinice/bgMachine");
        instructionsBackground.setOrigin(0, 0);

        // instructionImage
        const instructionImage = this.add.image(uiData.instructions.page.x, uiData.instructions.page.y, "thinice", uiData.instructions.pages[0]);
        instructionImage.setOrigin(0, 0);

        // demoMelts
        const demoMelts = this.add.container(0, 0);

        // demoPuffle
        const demoPuffle = this.add.sprite(0, 0, "thinice", "thinice/puffle_0001");
        demoPuffle.setOrigin(0.5, 0.5);
        demoPuffle.visible = false;

        // demoKeysPressed
        const keysPressed = uiData.instructions.keysPressed;
        const demoKeysPressed = this.add.image(keysPressed.x, keysPressed.y, "thinice", "thinice/keysRight");
        demoKeysPressed.setOrigin(0, 0);
        demoKeysPressed.visible = false;

        // instructionsLogo
        const instructionsLogo = this.add.image(uiData.logo.x, uiData.logo.y, "thinice", "thinice/logo");
        instructionsLogo.setOrigin(0, 0);

        instructionsGroup.add([instructionsBackground, instructionImage, demoMelts, demoPuffle, demoKeysPressed, instructionsLogo]);

        // instructionPlay
        const instructionPlay = addZone(this, instructionsGroup, uiData.instructions.play);

        // instructionBack
        const instructionBack = addZone(this, instructionsGroup, uiData.instructions.back);

        // instructionNext
        const instructionNext = addZone(this, instructionsGroup, uiData.instructions.next);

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

        const hud = uiData.game.hud;
        const hudStyle = uiData.styles.hudNumber;

        // levelValue
        const levelValue = this.add.text(hud.level.x, hud.level.y, "1", hudStyle);
        levelValue.setOrigin(0, 0);

        // meltedValue
        const meltedValue = this.add.text(hud.melted.x, hud.melted.y, "0", hudStyle);
        meltedValue.setOrigin(1, 0);

        // goalValue
        const goalValue = this.add.text(hud.goal.x, hud.goal.y, "12", hudStyle);
        goalValue.setOrigin(0, 0);

        // solvedValue
        const solvedValue = this.add.text(hud.solved.x, hud.solved.y, "0", hudStyle);
        solvedValue.setOrigin(0, 0);

        // pointsValue
        const pointsValue = this.add.text(hud.points.x, hud.points.y, "0", hudStyle);
        pointsValue.setOrigin(0, 0);

        gameGroup.add([gameBackground, grid, block, warp1, warp2, player, levelValue, meltedValue, goalValue, solvedValue, pointsValue]);

        // gameReset
        const gameReset = addZone(this, gameGroup, uiData.game.reset);

        // arrows
        const arrows = {
            up: addArrow(this, gameGroup, "up"),
            down: addArrow(this, gameGroup, "down"),
            left: addArrow(this, gameGroup, "left"),
            right: addArrow(this, gameGroup, "right")
        };

        // endGroup
        const endGroup = this.add.container(0, 0);

        // endBg
        const endBackground = this.add.image(0, 0, "thinice", "thinice/bgEnd");
        endBackground.setOrigin(0, 0);
        endGroup.add(endBackground);

        // endValues
        const endValues = {};
        for(const row of uiData.end.rows) {
            const label = this.add.text(uiData.end.labelX, row.y, row.label, uiData.styles.endLabel);
            label.setOrigin(0, 0.5);

            const value = this.add.text(uiData.end.valueX, row.y, "0", uiData.styles.endValue);
            value.setOrigin(1, 0.5);

            endGroup.add([label, value]);
            endValues[row.value] = value;
        }

        // endGetCoins
        const endGetCoins = addZone(this, endGroup, uiData.end.getCoins);

        // closeButton
        const closeButton = this.add.image(uiData.close.x, uiData.close.y, "thinice", "thinice/close");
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
