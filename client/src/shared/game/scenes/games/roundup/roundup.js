import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { BaseScene } from '../../baseScene.js';
import { addButtonStates } from '../../buttonHelper.js';
import levelData from '../../../gamedata/games/roundup/levels.json';
import { ASSET_PATH, FONTS, STYLES, addHighlight, closeGame, createPetAnimations, readMasks, setupGame, showScreen } from './roundupHelper.js';
import { startRound, tick } from './roundupGame.js';

export class PuffleRoundupScene extends BaseScene {
    constructor(sceneKey) {
        super(sceneKey);
        this.sceneKey = sceneKey;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "roundup",
            paths: [`${ASSET_PATH}/games/roundup/roundup.json`]
        });

        for(const font of FONTS) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`${ASSET_PATH}/fonts/${font}.ttf`]
            });
        }

        this.load.audio("roundupCapture1", `${ASSET_PATH}/games/roundup/capture1.mp3`);
        this.load.audio("roundupCapture2", `${ASSET_PATH}/games/roundup/capture2.mp3`);
        this.load.audio("roundupEscape", `${ASSET_PATH}/games/roundup/escape.mp3`);
    }

    createContent() {
        this.pets = [];
        this.totalCoins = 0;
        this.playing = false;
        this.tickAccumulator = 0;

        createPetAnimations(this);
        readMasks(this);

        // bg
        const bg = this.add.image(0, 0, "roundup", "bg");
        bg.setOrigin(0, 0);

        // gameGroup
        const gameGroup = this.add.container(0, 0);
        gameGroup.setDepth(1);

        // gameArt
        const gameArt = this.add.image(598, 478, "roundup", "gameArt");
        gameArt.setOrigin(0, 0);

        gameGroup.add(gameArt);

        // panel
        const panel = this.add.image(406, 111, "roundup", "panel");
        panel.setOrigin(0, 0);
        panel.setDepth(4);

        // titleGroup
        const titleGroup = this.add.container(0, 0);
        titleGroup.setDepth(5);

        // titleArt
        const titleArt = this.add.image(481, 309, "roundup", "titleArt");
        titleArt.setOrigin(0, 0);

        // titleText
        const titleText = this.add.text(757.9, 169.8, "PUFFLE ROUNDUP", STYLES.title);
        titleText.setOrigin(0.5, 0);

        // titlePlayText
        const titlePlayText = this.add.text(922.1, 562, "PLAY", STYLES.titlePlay);
        titlePlayText.setOrigin(0.5, 0);

        // titlePlayButton
        const titlePlayButton = this.add.image(773, 552, "roundup", "playOver");
        titlePlayButton.setOrigin(0, 0);

        titleGroup.add([titleArt, titleText, titlePlayText, titlePlayButton]);

        // instructionsGroup
        const instructionsGroup = this.add.container(0, 0);
        instructionsGroup.setDepth(5);

        // instructionsArt
        const instructionsArt = this.add.image(528, 423, "roundup", "instructionsArt");
        instructionsArt.setOrigin(0, 0);

        // instructionsLabel
        const instructionsLabel = this.add.text(758.5, 187.6, "INSTRUCTIONS:", STYLES.label);
        instructionsLabel.setOrigin(0.5, 0);

        // instructionsText
        const instructionsText = this.add.text(759.2, 241.6, "Move your mouse around, \"herding\" as many puffles as you can into the brown pen.", STYLES.body);
        instructionsText.setOrigin(0.5, 0);

        // scoringLabel
        const scoringLabel = this.add.text(859, 349.4, "SCORING:", STYLES.smallLabel);
        scoringLabel.setOrigin(0.5, 0);

        // scoringText
        const scoringText = this.add.text(859, 403.4, "Your score will be based on the number of puffles you can catch within the shortest amount of time.", STYLES.narrowBody);
        scoringText.setOrigin(0.5, 0);

        // instructionsPlayText
        const instructionsPlayText = this.add.text(861.4, 564.6, "PLAY", STYLES.play);
        instructionsPlayText.setOrigin(0.5, 0);

        // instructionsPlayButton
        const instructionsPlayButton = this.add.image(656, 557, "roundup", "instructionsPlayOver");
        instructionsPlayButton.setOrigin(0, 0);

        instructionsGroup.add([instructionsArt, instructionsLabel, instructionsText, scoringLabel, scoringText, instructionsPlayText, instructionsPlayButton]);

        // endGroup
        const endGroup = this.add.container(0, 0);
        endGroup.setDepth(5);

        // endTitle
        const endTitle = this.add.text(758.2, 181.6, "SCORE:", STYLES.endTitle);
        endTitle.setOrigin(0.5, 0);

        // endSeconds
        const endSeconds = this.add.text(758.2, 256.6, "", STYLES.endLine);
        endSeconds.setOrigin(0.5, 0);

        // endTimes
        const endTimes = this.add.image(752, 294, "roundup", "endTimes");
        endTimes.setOrigin(0, 0);

        // endCaught
        const endCaught = this.add.text(758.2, 322.6, "", STYLES.endLine);
        endCaught.setOrigin(0.5, 0);

        // endScore
        const endScore = this.add.text(759.2, 396.6, "", STYLES.endSmall);
        endScore.setOrigin(0.5, 0);

        // endCoins
        const endCoins = this.add.text(760.2, 443.6, "", STYLES.endSmall);
        endCoins.setOrigin(0.5, 0);

        // endTotal
        const endTotal = this.add.text(760.2, 495.8, "", STYLES.endLine);
        endTotal.setOrigin(0.5, 0);

        // playMoreText
        const playMoreText = this.add.text(625.8, 574, "PLAY MORE", STYLES.playMore);
        playMoreText.setOrigin(0.5, 0);

        // finishText
        const finishText = this.add.text(931, 574.2, "FINISH", STYLES.finish);
        finishText.setOrigin(0.5, 0);

        // playMoreButton
        const playMoreButton = this.add.image(469, 557, "roundup", "playMoreOver");
        playMoreButton.setOrigin(0, 0);

        // finishButton
        const finishButton = this.add.image(798, 557, "roundup", "finishOver");
        finishButton.setOrigin(0, 0);

        endGroup.add([endTitle, endSeconds, endTimes, endCaught, endScore, endCoins, endTotal, playMoreText, finishText, playMoreButton, finishButton]);

        // hudGroup
        const hudGroup = this.add.container(0, 0);
        hudGroup.setDepth(10);

        // caughtLabel
        const caughtLabel = this.add.text(282.8, 20, "CAUGHT:", STYLES.hud);
        caughtLabel.setOrigin(1, 0);

        // escapedLabel
        const escapedLabel = this.add.text(282.8, 60, "ESCAPED:", STYLES.hud);
        escapedLabel.setOrigin(1, 0);

        // capturedText
        const capturedText = this.add.text(295.9, 20, "0", STYLES.hud);

        // escapedText
        const escapedText = this.add.text(295.9, 60, "0", STYLES.hud);

        // clock
        const clock = this.add.image(1384, 63, "roundup", "clock1");

        // timerText
        const timerText = this.add.text(1383, 48.2, String(levelData.rules.totalSeconds), STYLES.timer);
        timerText.setOrigin(0.5, 0);

        hudGroup.add([caughtLabel, escapedLabel, capturedText, escapedText, clock, timerText]);

        // foreground
        const foreground = this.add.image(0, 391, "roundup", "foreground");
        foreground.setOrigin(0, 0);
        foreground.setDepth(11);

        // closeButton
        const closeButton = this.add.image(1437, 21, "roundup", "close");
        closeButton.setOrigin(0, 0);
        closeButton.setDepth(12);

        this.titleGroup = titleGroup;
        this.instructionsGroup = instructionsGroup;
        this.gameGroup = gameGroup;
        this.hudGroup = hudGroup;
        this.endGroup = endGroup;
        this.panel = panel;
        this.capturedText = capturedText;
        this.escapedText = escapedText;
        this.clock = clock;
        this.timerText = timerText;
        this.endSeconds = endSeconds;
        this.endCaught = endCaught;
        this.endScore = endScore;
        this.endCoins = endCoins;
        this.endTotal = endTotal;

        // Setting all interactives sprites starts here
        addHighlight(this, titlePlayButton, "roundupCapture1");
        addHighlight(this, instructionsPlayButton, "roundupCapture1");
        addHighlight(this, playMoreButton);
        addHighlight(this, finishButton);
        closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(closeButton, "close");
        // Setting all interactives sprites ends here

        // All interactive events start here
        titlePlayButton.on("pointerup", () => {
            showScreen(this, "instructions");
        });

        instructionsPlayButton.on("pointerup", () => {
            startRound(this);
        });

        playMoreButton.on("pointerup", () => {
            startRound(this);
        });

        finishButton.on("pointerup", () => {
            this.sendGameOver(this.totalCoins * 10);
        });

        closeButton.on("pointerup", () => {
            this.sendGameOver(this.totalCoins * 10);
        });
        // All interactive events end here

        setupGame(this);
        showScreen(this, "title");
        this.sceneManager.sendToTop(this.sceneKey);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        if(!this.playing) {
            return;
        }

        const tickTime = 1000 / levelData.rules.frameRate;
        this.tickAccumulator += delta;

        let steps = 0;
        while(this.playing && this.tickAccumulator >= tickTime && steps < 5) {
            this.tickAccumulator -= tickTime;
            steps += 1;
            tick(this);
        }
    }
}
