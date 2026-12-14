import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { uiData, setTrackData } from "./cartsurferData.js";
import { addBodyImage, addButton, addField, addImage, closeGame, createClipView, createLifeIcons, setupMusic } from "./cartsurferHelper.js";
import { gameOver, handleKeyDown, handleKeyUp, render, resetGameState, startPlaying, tick } from "./cartsurferGame.js";

const ASSET_PATH = "/shared/assets/games/cartsurfer";
const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold"];
const CAPTURE_KEYS = [32, 37, 38, 39, 40];

export class CartSurferScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "cartsurfer",
            paths: [`${ASSET_PATH}/cartsurfer.json`]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.JSON,
            name: "cartsurferTrack",
            paths: [`${ASSET_PATH}/track.json`]
        });

        for(const font of FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        this.load.audio("backgroundLoop", `${ASSET_PATH}/backgroundLoop.mp3`);
        for(const sound of uiData.sounds) {
            this.load.audio(sound, `${ASSET_PATH}/${sound}.mp3`);
        }
    }

    createContent() {
        setTrackData(this.cache.json.get("cartsurferTrack"));
        resetGameState(this);
        this.bodyColor = this.getBodyColor();
        this.tickAccumulator = 0;

        // gameGroup
        const gameGroup = this.add.container(uiData.game.x, uiData.game.y);

        // trackView
        const trackView = createClipView(this, gameGroup, 0, 0);

        // cartView
        const cartView = createClipView(this, gameGroup, uiData.cart.x, uiData.cart.y);

        // livesHolder
        const livesHolder = this.add.container(0, 0);
        livesHolder.setVisible(false);

        // lifeIcons
        const lifeIcons = createLifeIcons(this, livesHolder);

        // scoreHolder
        const scoreHolder = this.add.container(0, 0);
        scoreHolder.setVisible(false);

        // scoreBack
        const scoreBack = addField(this, scoreHolder, uiData.texts.score.score2, "000000");

        // scoreFront
        const scoreFront = addField(this, scoreHolder, uiData.texts.score.score1, "0");

        // scoreLabel
        addField(this, scoreHolder, uiData.texts.score.score_label, uiData.strings.score_score);

        // pointHolder
        const pointHolder = this.add.container(0, 0);

        // pointBox
        const pointBox = this.add.container(uiData.point.x, uiData.point.y);
        pointBox.setVisible(false);
        pointHolder.add(pointBox);

        // pointText
        const pointText = addField(this, pointBox, uiData.texts.point, "aaa");

        // restartBox
        const restart = uiData.images.restartMessage;
        const restartBox = this.add.container(restart.originX, restart.originY);
        restartBox.setVisible(false);

        // restartMessage
        const restartMessage = addImage(this, restartBox, "restartMessage");
        restartMessage.setPosition(restart.x - restart.originX, restart.y - restart.originY);

        // startScreen
        const startScreen = this.add.container(0, 0);

        // startBack
        addImage(this, startScreen, "startBack");

        // startBackBody
        addBodyImage(this, startScreen, "startBackBody", this.bodyColor);

        // startPlay
        const startPlay = addButton(this, startScreen, "startPlay");

        // startInstructions
        const startInstructions = addButton(this, startScreen, "startInstructions");

        // startText
        addImage(this, startScreen, "startText");

        // title
        addImage(this, startScreen, "title");

        // instructionsPanel
        const instructionsPanel = this.add.container(0, 0);
        instructionsPanel.setVisible(false);
        startScreen.add(instructionsPanel);

        // instructions
        addImage(this, instructionsPanel, "instructions");

        // instructionsBody
        addBodyImage(this, instructionsPanel, "instructionsBody", this.bodyColor);

        // instructionsTexts
        for(const field of uiData.texts.instructions) {
            addField(this, instructionsPanel, field, uiData.strings[field.key]);
        }

        // instructionsPlay
        const instructionsPlay = addButton(this, instructionsPanel, "instructionsPlay");

        // instructionsPlayText
        addImage(this, instructionsPanel, "instructionsPlayText");

        // exitHolder
        const exitHolder = this.add.container(0, 0);

        // exit
        const exit = addButton(this, exitHolder, "exit");

        this.trackView = trackView;
        this.cartView = cartView;
        this.livesHolder = livesHolder;
        this.lifeIcons = lifeIcons;
        this.scoreHolder = scoreHolder;
        this.scoreBack = scoreBack;
        this.scoreFront = scoreFront;
        this.pointHolder = pointHolder;
        this.pointBox = pointBox;
        this.pointText = pointText;
        this.restartBox = restartBox;
        this.startScreen = startScreen;

        // All interactive events start here
        startPlay.on("pointerup", () => {
            startPlaying(this);
        });

        startInstructions.on("pointerup", () => {
            instructionsPanel.setVisible(true);
        });

        instructionsPlay.on("pointerup", () => {
            startPlaying(this);
        });

        exit.on("pointerup", () => {
            gameOver(this);
        });

        this.input.keyboard.addCapture(CAPTURE_KEYS);
        this.input.keyboard.on("keydown", (event) => {
            handleKeyDown(this, event);
        });

        this.input.keyboard.on("keyup", (event) => {
            handleKeyUp(this, event);
        });

        this.events.once("shutdown", () => {
            this.input.keyboard.removeCapture(CAPTURE_KEYS);
        });
        // All interactive events end here

        this.hideWorld();
        setupMusic(this);
        render(this);

        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        const tickTime = 1000 / uiData.frameRate;
        this.tickAccumulator = Math.min(this.tickAccumulator + delta, tickTime * 5);

        while(this.tickAccumulator >= tickTime) {
            this.tickAccumulator -= tickTime;
            tick(this);
        }
    }
}
