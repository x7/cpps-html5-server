import { BaseScene } from "../../baseScene.js";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { finishGame, handleKeyDown, handleKeyUp, resetGameState, startPlaying, updateGame } from "./cartsurferGame.js";
import { addBodyImage, addButton, addField, addImage, createLifeIcons } from "./cartsurferHelper.js";
import { createClipView, drawGame } from "./cartsurferView.js";
import { ARROW_KEYS, SPACE } from "../keys.js";

const ASSET_PATH = "/shared/assets/games/cartsurfer";
const FONTS = ["cpBurbankSmall", "cpBurbankSmallBold"];
const CAPTURE_KEYS = [SPACE, ...ARROW_KEYS];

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
        for(const sound of ["ding", "lean"]) {
            this.load.audio(sound, `${ASSET_PATH}/${sound}.mp3`);
        }
    }

    createContent() {
        this.trackData = this.cache.json.get("cartsurferTrack");
        resetGameState(this);
        this.bodyColor = this.getBodyColor();
        this.unplayedTime = 0;

        // gameGroup
        const gameGroup = this.add.container(760, 479.4);

        // trackView
        const trackView = createClipView(this, gameGroup, 0, 0);

        // cartView
        const cartView = createClipView(this, gameGroup, 2.7, 286.2);

        // livesHolder
        const livesHolder = this.add.container(0, 0);
        livesHolder.setVisible(false);

        // lifeIcons
        const lifeIcons = createLifeIcons(this, livesHolder);

        // scoreHolder
        const scoreHolder = this.add.container(0, 0);
        scoreHolder.setVisible(false);

        // scoreBack
        const scoreBack = addField(this, scoreHolder, {
            font: "cpBurbankSmall",
            size: 68.0,
            color: "#000000",
            align: "right",
            x: 1149.0,
            y: 91.7,
            width: 277.2,
            height: 104.7,
            leading: 0.0,
            wrap: false
        }, "000000");

        // scoreFront
        const scoreFront = addField(this, scoreHolder, {
            font: "cpBurbankSmall",
            size: 68.0,
            color: "#ffffff",
            align: "right",
            x: 1149.0,
            y: 91.7,
            width: 277.2,
            height: 104.7,
            leading: 0.0,
            wrap: false
        }, "0");

        // scoreLabel
        addField(this, scoreHolder, {
            font: "cpBurbankSmall",
            size: 24.0,
            color: "#ffffff",
            align: "right",
            x: 863.2,
            y: 116.3,
            width: 282.2,
            height: 46.0,
            leading: 0.0,
            wrap: false
        }, "SCORE:");

        // pointHolder
        const pointHolder = this.add.container(0, 0);

        // pointBox
        const pointBox = this.add.container(746.9, 261.4);
        pointBox.setVisible(false);
        pointHolder.add(pointBox);

        // pointText
        const pointText = addField(this, pointBox, {
            font: "cpBurbankSmallBold",
            size: 96.0,
            color: "#d0e2fd",
            align: "center",
            x: -252.5,
            y: -53.7,
            width: 504.9,
            height: 138.4,
            leading: 0.0,
            wrap: false,
            outline: { color: "#000000", thickness: 8, blur: 10.0 }
        }, "aaa");

        // restartBox
        const restartBox = this.add.container(760, 367);
        restartBox.setVisible(false);

        // restartMessage
        const restartMessage = addImage(this, restartBox, "restartMessage", 398, 284);
        restartMessage.x -= restartBox.x;
        restartMessage.y -= restartBox.y;

        // startScreen
        const startScreen = this.add.container(0, 0);

        // startBack
        addImage(this, startScreen, "startBack", 1, 0);

        // startBackBody
        addBodyImage(this, startScreen, "startBackBody", 155, 36, this.bodyColor);

        // startPlay
        const startPlay = addButton(this, startScreen, "startPlay", 1071, 717);

        // startInstructions
        const startInstructions = addButton(this, startScreen, "startInstructions", 1071, 828);

        // startText
        addImage(this, startScreen, "startText", 1146, 748);

        // title
        addImage(this, startScreen, "title", 965, 55);

        // instructionsPanel
        const instructionsPanel = this.add.container(0, 0);
        instructionsPanel.setVisible(false);
        startScreen.add(instructionsPanel);

        // instructions
        addImage(this, instructionsPanel, "instructions", 32, 30);

        // instructionsBody
        addBodyImage(this, instructionsPanel, "instructionsBody", 432, 110, this.bodyColor);

        // instructionsTexts
        addField(this, instructionsPanel, {
            font: "cpBurbankSmall",
            size: 20.0,
            color: "#333333",
            align: "center",
            x: 131,
            y: 788,
            width: 158,
            height: 40,
            leading: 0.0,
            wrap: false,
            valign: "center"
        }, "space bar");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#252325",
            align: "left",
            x: 100.0,
            y: 104.6,
            width: 443.9,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "MOVE");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 28.0,
            color: "#000000",
            align: "left",
            x: 99.6,
            y: 167.4,
            width: 279.3,
            height: 151.6,
            leading: -4.0,
            wrap: true
        }, "Use the left and right keys to lean the cart.");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#252325",
            align: "left",
            x: 100.2,
            y: 529.0,
            width: 620.0,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "JUMP");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 28.0,
            color: "#000000",
            align: "left",
            x: 100.1,
            y: 593.0,
            width: 268.8,
            height: 187.9,
            leading: -6.0,
            wrap: true
        }, "Press space to jump. Combine moves to earn more points.");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#252325",
            align: "right",
            x: 1007.4,
            y: 102.9,
            width: 425.3,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "STAND");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 28.0,
            color: "#000000",
            align: "left",
            x: 1184.3,
            y: 162.7,
            width: 266.5,
            height: 156.3,
            leading: -4.0,
            wrap: true
        }, "Up and down keys change how you ride the cart.");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 28.0,
            color: "#000000",
            align: "left",
            x: 1184.3,
            y: 593.6,
            width: 264.5,
            height: 197.3,
            leading: -4.0,
            wrap: true
        }, "Be careful! If you lean too far you'll crash.");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#252325",
            align: "right",
            x: 1068.7,
            y: 528.7,
            width: 357.9,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "CRASH");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#ffffff",
            align: "left",
            x: 94.9,
            y: 99.5,
            width: 443.9,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "MOVE");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#ffffff",
            align: "left",
            x: 95.1,
            y: 523.9,
            width: 620.0,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "JUMP");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#ffffff",
            align: "right",
            x: 1002.3,
            y: 97.8,
            width: 425.3,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "STAND");
        addField(this, instructionsPanel, {
            font: "cpBurbankSmallBold",
            size: 56.0,
            color: "#ffffff",
            align: "right",
            x: 1063.6,
            y: 523.6,
            width: 357.9,
            height: 74.1,
            leading: 4.0,
            wrap: true
        }, "CRASH");

        // instructionsPlay
        const instructionsPlay = addButton(this, instructionsPanel, "instructionsPlay", 1179, 791);

        // instructionsPlayText
        addImage(this, instructionsPanel, "instructionsPlayText", 1261.0, 819.5);

        // exitHolder
        const exitHolder = this.add.container(0, 0);

        // exit
        const exit = addButton(this, exitHolder, "exit", 1441, 25);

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
            finishGame(this);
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
        this.music = this.sound.add("backgroundLoop", { loop: true, volume: 0.75 });
        this.music.play();
        drawGame(this);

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
