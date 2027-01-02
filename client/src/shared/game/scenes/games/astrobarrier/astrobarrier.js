import Phaser from "phaser";
import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { addButtonStates } from "../../buttonHelper.js";
import { advanceLevel, startGame, updateGame, updateInstructions } from "./astrobarrierGame.js";
import { addBodyText, addZone, createMessage, playSound, pressClose, showScreen } from "./astrobarrierHelper.js";
import { addDecor, createTarget, positionTarget } from "./astrobarrierTargets.js";
import { checkMember } from "../../../membership/membership.js";
import { recordEvent } from "../../../minigames/gameRecorder.js";

export class AstroBarrierScene extends BaseScene {
    constructor(key) {
        super(key);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "astrobarrier",
            paths: ["assets/games/astrobarrier/astrobarrier.json"]
        });

        for(const font of ["cpBurbankSmallBold", "cpBurbankSmall"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        for(const sound of ["shoot", "barrierHit", "yellowHit", "slide", "oneup", "orangeSwitch", "turretSplode", "gunSplode", "win", "levelDone", "gameOver", "startgame"]) {
            this.load.audio(sound, `assets/games/astrobarrier/${sound}.mp3`);
        }
    }

    createContent() {
        const keyCodes = Phaser.Input.Keyboard.KeyCodes;
        const keyboard = this.input.keyboard;
        const headerStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "34px", color: "#ffffff" };
        const hudStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: "#ffff00" };
        const enterText = "Press ENTER to continue";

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
        const titleBackground = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        titleBackground.setOrigin(0, 0);

        // titleShip
        const titleShip = this.add.image(551, 177, "astrobarrier", "astrobarrier/menuShip");
        titleShip.setOrigin(0, 0);
        titleShip.setScale(0.7);

        // titleHeader
        const titleHeader = this.add.text(764, 123, "Astro Barrier", headerStyle);
        titleHeader.setOrigin(0.5, 0.5);

        titleGroup.add([titleBackground, titleShip, titleHeader]);

        // titleStart
        const titleStart = addZone(this, titleGroup, { x: 632, y: 666, w: 274, h: 64 });

        // instructionsGroup
        const instructionsGroup = this.add.container(0, 0);

        // instructionsBg
        const instructionsBackground = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        instructionsBackground.setOrigin(0, 0);

        // instructionsHeader
        const instructionsHeader = this.add.text(764, 123, "Astro Barrier", headerStyle);
        instructionsHeader.setOrigin(0.5, 0.5);

        // instructionsShoot
        const instructionsShoot = addBodyText(this, 765, 185, 464, "You must shoot all the moving targets.");

        // instructionsTrack
        const instructionsTrack = addDecor(this, { art: "trackStraight", x: 200, y: 165 });

        // instructionsTarget
        const instructionsTarget = this.add.sprite(0, 0, "astrobarrier", "astrobarrier/target1");

        // instructionsControls
        const instructionsControls = addBodyText(this, 762, 358, 472, "Press the LEFT and RIGHT arrow keys to move your ship.\n\nPress the SPACEBAR to shoot. (Be careful! You have limited bullets!)");

        // instructionsEnter
        const instructionsEnter = addBodyText(this, 765, 666, 494, enterText);

        instructionsGroup.add([instructionsBackground, instructionsHeader, instructionsShoot, instructionsTrack, instructionsTarget, instructionsControls, instructionsEnter]);

        // instructionsPlay
        const instructionsPlay = addZone(this, instructionsGroup, { x: 632, y: 666, w: 274, h: 64 });

        // gameGroup
        const gameGroup = this.add.container(0, 0);

        // gameBg
        const gameBackground = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        gameBackground.setOrigin(0, 0);

        // decorContainer
        const decorContainer = this.add.container(0, 0);

        // targetContainer
        const targetContainer = this.add.container(0, 0);

        // turretBullet
        const turretBullet = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/turretBullet1");
        turretBullet.setScale(0.7);
        turretBullet.visible = false;

        // bullet
        const bullet = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/bullet1");
        bullet.setScale(0.7);

        // ship
        const ship = this.add.sprite(-100, -100, "astrobarrier", "astrobarrier/ship1");
        ship.setScale(0.7);

        // hudTitle
        const hudTitle = this.add.text(522, 123, "Astro Barrier", headerStyle);
        hudTitle.setOrigin(0, 0.5);

        // hudLevelLetter
        const hudLevelLetter = this.add.text(979, 123, "L", { fontFamily: "cpBurbankSmallBold", fontSize: "35px", color: "#ffffff" });
        hudLevelLetter.setOrigin(1, 0.5);

        // hudLevel
        const hudLevel = this.add.text(983, 124, "1", { fontFamily: "cpBurbankSmall", fontSize: "33px", color: "#ffffff" });
        hudLevel.setOrigin(0, 0.5);

        // hudShots
        const hudShots = [];
        for(let i = 0; i < 10; i++) {
            const shotIcon = this.add.image(514 + i * 20, 812, "astrobarrier", "astrobarrier/shotIcon");
            hudShots.push(shotIcon);
        }

        // hudNoShots
        const hudNoShots = this.add.text(505, 812, "0 Shots", hudStyle);
        hudNoShots.setOrigin(0, 0.5);
        hudNoShots.visible = false;

        // hudLives
        const hudLives = this.add.text(760, 812, "", hudStyle);
        hudLives.setOrigin(0, 0.5);

        // hudScore
        const hudScore = this.add.text(1016, 812, "0", hudStyle);
        hudScore.setOrigin(1, 0.5);

        // hudEnter
        const hudEnter = addBodyText(this, 760, 760, 520, enterText);
        hudEnter.visible = false;

        // messageContainer
        const messageContainer = createMessage(this);

        gameGroup.add([gameBackground, decorContainer, targetContainer, turretBullet, bullet, ship, hudTitle, hudLevelLetter, hudLevel, ...hudShots, hudNoShots, hudLives, hudScore, hudEnter, messageContainer]);

        // endGroup
        const endGroup = this.add.container(0, 0);

        // endBg
        const endBackground = this.add.image(0, 0, "astrobarrier", "astrobarrier/bgGame");
        endBackground.setOrigin(0, 0);

        // endTitle
        const endTitle = this.add.text(760, 230, "Game Over", headerStyle);
        endTitle.setOrigin(0.5, 0.5);


        // levelLabel
        const levelLabel = this.add.text(600, 330, "Level", hudStyle);
        levelLabel.setOrigin(0, 0.5);

        // levelValue
        const levelValue = this.add.text(940, 330, "0", hudStyle);
        levelValue.setOrigin(1, 0.5);

        // scoreLabel
        const scoreLabel = this.add.text(600, 390, "Score", hudStyle);
        scoreLabel.setOrigin(0, 0.5);

        // scoreValue
        const scoreValue = this.add.text(940, 390, "0", hudStyle);
        scoreValue.setOrigin(1, 0.5);

        // livesLabel
        const livesLabel = this.add.text(600, 450, "Lives", hudStyle);
        livesLabel.setOrigin(0, 0.5);

        // livesValue
        const livesValue = this.add.text(940, 450, "0", hudStyle);
        livesValue.setOrigin(1, 0.5);

        // coinsLabel
        const coinsLabel = this.add.text(600, 510, "Coins", hudStyle);
        coinsLabel.setOrigin(0, 0.5);

        // coinsValue
        const coinsValue = this.add.text(940, 510, "0", hudStyle);
        coinsValue.setOrigin(1, 0.5);

        endGroup.add([endBackground, endTitle, levelLabel, levelValue, scoreLabel, scoreValue, livesLabel, livesValue, coinsLabel, coinsValue]);

        const endValues = {
            level: levelValue,
            score: scoreValue,
            lives: livesValue,
            coins: coinsValue
        };

        // endGetCoinsText
        const endGetCoinsText = this.add.text(769, 632, "GET COINS", { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: "#ffff00" });
        endGetCoinsText.setOrigin(0.5, 0.5);
        endGroup.add(endGetCoinsText);

        // endGetCoins
        const endGetCoins = addZone(this, endGroup, { x: 632, y: 600, w: 274, h: 64 });

        // closeButton
        const closeButton = this.add.image(1435, 33, "astrobarrier", "astrobarrier/close");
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
        const demoTarget = {
            art: "target",
            path: [{ tick: 1, x: 53, y: 165 }, { tick: 41, x: 348, y: 165 }, { tick: 81, x: 53, y: 165 }]
        };
        this.instructionDemo = createTarget(demoTarget, instructionsTarget);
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
            if(this.gameState.message === "member" && !checkMember(this, "game_astrobarrier")) {
                return;
            }

            playSound(this, "startgame", 0.5);
            recordEvent("continue");
            advanceLevel(this);
        });

        endGetCoins.on("pointerup", () => {
            this.sendGameOver(this.gameState?.score ?? 0);
        });

        closeButton.on("pointerup", () => {
            pressClose(this);
        });
        // All interactive events end here

        this.hideWorld();
        showScreen(this, "title");
        this.sceneManager.sendToTop(this.sys.settings.key);
    }

    closeGame() {
        this.showWorld();

        this.sceneManager.stop(this.sys.settings.key);
    }

    update(time, delta) {
        if(this.instructionsGroup.visible) {
            updateInstructions(this, delta);
            return;
        }

        updateGame(this, delta);
    }
}
