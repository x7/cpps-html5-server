import Phaser from 'phaser';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { SCENE_GAME_ASTRO_BARRIER } from '../../sceneNames.js';
import uiData from '../../../gamedata/games/astrobarrier/ui.json';
import levelData from '../../../gamedata/games/astrobarrier/levels.json';
import { addBodyText, addDecor, addZone, closeGame, createMessage, createTarget, getCoins, playSound, positionTarget, pressClose, setupGame, showScreen } from './astrobarrierHelper.js';
import { advanceLevel, startGame, updateGame, updateInstructions } from './astroGame.js';

export class AstroBarrierScene extends BaseScene {
    constructor() {
        super(SCENE_GAME_ASTRO_BARRIER);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "astrobarrier",
            paths: ["assets/games/astrobarrier/astrobarrier.json"]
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
            this.load.audio(sound, `assets/games/astrobarrier/${sound}.mp3`);
        }
    }

    createContent() {
        const keyCodes = Phaser.Input.Keyboard.KeyCodes;
        const keyboard = this.input.keyboard;
        const strings = uiData.strings;
        const hud = uiData.hud;
        const spriteScale = levelData.board.spriteScale;

        this.gameState = null;
        this.targets = [];
        this.motion = new Map();
        this.instructionTimer = 0;
        this.keys = {
            left: keyboard.addKey(keyCodes.LEFT),
            right: keyboard.addKey(keyCodes.RIGHT),
            a: keyboard.addKey(keyCodes.A),
            d: keyboard.addKey(keyCodes.D),
            space: keyboard.addKey(keyCodes.SPACE),
            enter: keyboard.addKey(keyCodes.ENTER),
            one: keyboard.addKey(keyCodes.ONE),
            two: keyboard.addKey(keyCodes.TWO),
            three: keyboard.addKey(keyCodes.THREE)
        };

        // titleGroup
        const titleGroup = this.add.container(0, 0);

        // titleBg
        const titleBg = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        titleBg.setOrigin(0, 0);

        // titleShip
        const titleShip = this.add.image(uiData.title.ship.x, uiData.title.ship.y, "astrobarrier", "astrobarrier/menuShip");
        titleShip.setOrigin(0, 0);
        titleShip.setScale(spriteScale);

        // titleHeader
        const titleHeader = this.add.text(uiData.header.x, uiData.header.y, strings.title, uiData.styles.header);
        titleHeader.setOrigin(0.5, 0.5);

        titleGroup.add([titleBg, titleShip, titleHeader]);

        // titleStart
        const titleStart = addZone(this, titleGroup, uiData.title.start);

        // instructionsGroup
        const instructionsGroup = this.add.container(0, 0);
        const instructions = uiData.instructions;

        // instructionsBg
        const instructionsBg = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        instructionsBg.setOrigin(0, 0);

        // instructionsHeader
        const instructionsHeader = this.add.text(uiData.header.x, uiData.header.y, strings.title, uiData.styles.header);
        instructionsHeader.setOrigin(0.5, 0.5);

        // instructionsShoot
        const instructionsShoot = addBodyText(this, instructions.shoot, strings.shoot);

        // instructionsTrack
        const instructionsTrack = addDecor(this, instructions.track);

        // instructionsTarget
        const instructionsTarget = this.add.sprite(0, 0, "astrobarrier", `astrobarrier/${instructions.demo.art}1`);

        // instructionsControls
        const instructionsControls = addBodyText(this, instructions.controls, strings.controls);

        // instructionsEnter
        const instructionsEnter = addBodyText(this, instructions.enter, strings.enter);

        instructionsGroup.add([instructionsBg, instructionsHeader, instructionsShoot, instructionsTrack, instructionsTarget, instructionsControls, instructionsEnter]);

        // instructionsPlay
        const instructionsPlay = addZone(this, instructionsGroup, instructions.play);

        // gameGroup
        const gameGroup = this.add.container(0, 0);

        // gameBg
        const gameBg = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        gameBg.setOrigin(0, 0);

        // decorContainer
        const decorContainer = this.add.container(0, 0);

        // targetContainer
        const targetContainer = this.add.container(0, 0);

        // turretBullet
        const turretBullet = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/turretBullet1");
        turretBullet.setScale(spriteScale);
        turretBullet.visible = false;

        // bullet
        const bullet = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/bullet1");
        bullet.setScale(spriteScale);

        // ship
        const ship = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/ship1");
        ship.setScale(spriteScale);

        // hudTitle
        const hudTitle = this.add.text(hud.title.x, hud.title.y, strings.title, uiData.styles.header);
        hudTitle.setOrigin(0, 0.5);

        // hudLevelLetter
        const hudLevelLetter = this.add.text(hud.levelLabel.x, hud.levelLabel.y, strings.levelLetter, uiData.styles.levelLabel);
        hudLevelLetter.setOrigin(1, 0.5);

        // hudLevel
        const hudLevel = this.add.text(hud.level.x, hud.level.y, "1", uiData.styles.levelNumber);
        hudLevel.setOrigin(0, 0.5);

        // hudShots
        const hudShots = [];
        for(let i = 0; i < hud.shots.max; i++) {
            const shotIcon = this.add.image(hud.shots.x + i * hud.shots.spacing, hud.shots.y, "astrobarrier", "astrobarrier/shotIcon");
            hudShots.push(shotIcon);
        }

        // hudNoShots
        const hudNoShots = this.add.text(hud.noShots.x, hud.noShots.y, strings.noShotsLabel, uiData.styles.hud);
        hudNoShots.setOrigin(0, 0.5);
        hudNoShots.visible = false;

        // hudLives
        const hudLives = this.add.text(hud.lives.x, hud.lives.y, "", uiData.styles.hud);
        hudLives.setOrigin(0, 0.5);

        // hudScore
        const hudScore = this.add.text(hud.score.x, hud.score.y, "0", uiData.styles.hud);
        hudScore.setOrigin(1, 0.5);

        // hudEnter
        const hudEnter = addBodyText(this, hud.enter, strings.enter);
        hudEnter.visible = false;

        // messageContainer
        const messageContainer = createMessage(this);

        gameGroup.add([gameBg, decorContainer, targetContainer, turretBullet, bullet, ship, hudTitle, hudLevelLetter, hudLevel, ...hudShots, hudNoShots, hudLives, hudScore, hudEnter, messageContainer]);

        // endGroup
        const endGroup = this.add.container(0, 0);
        const end = uiData.end;

        // endBg
        const endBg = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        endBg.setOrigin(0, 0);

        // endTitle
        const endTitle = this.add.text(end.title.x, end.title.y, strings.gameOver, uiData.styles.header);
        endTitle.setOrigin(0.5, 0.5);

        endGroup.add([endBg, endTitle]);

        // endRows
        const endValues = {};
        for(const row of end.rows) {
            const rowLabel = this.add.text(end.labelX, row.y, row.label, uiData.styles.hud);
            rowLabel.setOrigin(0, 0.5);

            const rowValue = this.add.text(end.valueX, row.y, "0", uiData.styles.hud);
            rowValue.setOrigin(1, 0.5);

            endGroup.add([rowLabel, rowValue]);
            endValues[row.value] = rowValue;
        }

        // endGetCoinsText
        const endGetCoinsText = this.add.text(end.getCoins.x + end.getCoins.w / 2, end.getCoins.y + end.getCoins.h / 2, strings.getCoins, uiData.styles.button);
        endGetCoinsText.setOrigin(0.5, 0.5);
        endGroup.add(endGetCoinsText);

        // endGetCoins
        const endGetCoins = addZone(this, endGroup, end.getCoins);

        // closeButton
        const closeButton = this.add.image(uiData.close.x, uiData.close.y, "astrobarrier", "astrobarrier/close");
        closeButton.setOrigin(0, 0);

        this.titleGroup = titleGroup;
        this.instructionsGroup = instructionsGroup;
        this.gameGroup = gameGroup;
        this.endGroup = endGroup;
        this.decorContainer = decorContainer;
        this.targetContainer = targetContainer;
        this.turretBullet = turretBullet;
        this.bullet = bullet;
        this.ship = ship;
        this.hudTitle = hudTitle;
        this.hudLevel = hudLevel;
        this.hudShots = hudShots;
        this.hudNoShots = hudNoShots;
        this.hudLives = hudLives;
        this.hudScore = hudScore;
        this.hudEnter = hudEnter;
        this.endTitle = endTitle;
        this.endValues = endValues;
        this.instructionDemo = createTarget(instructions.demo, instructionsTarget);
        positionTarget(this.instructionDemo);

        // Setting all interactives sprites starts here
        closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        addButtonStates(closeButton, "astrobarrier/close");
        // Setting all interactives sprites ends here

        // All interactive events start here
        titleStart.on("pointerup", () => {
            playSound(this, "startgame", 0.5);
            showScreen(this, "instructions");
        });

        instructionsPlay.on("pointerup", () => {
            startGame(this);
        });

        this.messageZone.on("pointerup", () => {
            playSound(this, "startgame", 0.5);
            advanceLevel(this);
        });

        endGetCoins.on("pointerup", () => {
            getCoins(this);
        });

        closeButton.on("pointerup", () => {
            pressClose(this);
        });
        // All interactive events end here

        setupGame(this);
        showScreen(this, "title");
        this.sceneManager.sendToTop(SCENE_GAME_ASTRO_BARRIER);
    }

    closeGame() {
        closeGame(this);
    }

    update(time, delta) {
        if(this.instructionsGroup.visible) {
            updateInstructions(this, delta);
            return;
        }

        if(this.gameState == null) {
            return;
        }

        updateGame(this, delta);
    }
}
