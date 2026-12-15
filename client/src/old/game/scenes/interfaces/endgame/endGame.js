import Phaser from "phaser";
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { fitTitle, getStampFrame } from '../../../../../shared/game/minigames/minigames.js';
import { getCoinsText, getInfoText, setGauge, showEndFrame } from './endGameHelper.js';
import { SCENE_END_GAME } from '../../sceneNames.js';

const TITLE_WIDTH = 530;

export class EndGameScene extends BaseScene {
	constructor() {
		super(SCENE_END_GAME);
	}

	init(data = {}) {
		super.init(data);

		this.packet = data.packet;
		this.minigame = data.game;
		this.onClose = data.onClose;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "endgame",
			paths: ["assets/interfaces/endgame/endgame.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBlack",
			paths: ["assets/fonts/cpBurbankSmallBlack.ttf"]
		});
	}

	createContent() {
		const packet = this.packet;
		const gameName = this.minigame.name;
		const titleStyle = { fontFamily: "cpBurbankSmallBlack", fontSize: "50px", color: "#ededed" };
		const bigStyle = { fontFamily: "cpBurbankSmallBlack", fontSize: "40px", color: "#ffffff" };
		const smallStyle = { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#ffffff" };
		const boldStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "32px", color: "#ffffff", align: "center", letterSpacing: -0.6 };

		// endBlock
		const endBlock = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0);
		endBlock.setOrigin(0, 0);

		// endFrame
		const endFrame = this.add.image(760, 480, "endgame", "frame/noStamps");

		// endGaugeBar
		const endGaugeBar = this.add.image(760, 514, "endgame", "gaugeBar");

		// endGaugeMask
		const endGaugeMask = new Phaser.GameObjects.Rectangle(this, 521.6, 494, 476.8, 40, 0xffffff);
		endGaugeMask.setOrigin(0, 0);
		endGaugeBar.enableFilters();
		endGaugeBar.filters.external.addMask(endGaugeMask);

		// endGaugeText
		const endGaugeText = this.add.text(0, 499.8, "", { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#333333" });

		// endTitle
		const endTitle = this.add.container(0, 0);

		// endTitleShadow
		const endTitleShadow = this.add.text(327.7, 6, gameName, { ...titleStyle, color: "#003299" });
		endTitleShadow.setOrigin(0.5, 0);
		fitTitle(endTitleShadow, TITLE_WIDTH);

		// endTitleText
		const endTitleText = this.add.text(325.7, 4, gameName, titleStyle);
		endTitleText.setOrigin(0.5, 0);
		fitTitle(endTitleText, TITLE_WIDTH);

		// endEarnedText
		const endEarnedText = this.add.text(325.7, 59.9, "You've earned:", smallStyle);
		endEarnedText.setOrigin(0.5, 0);
		endTitle.add([endTitleShadow, endTitleText, endEarnedText]);

		// endCoins
		const endCoins = this.add.container(0, 0);

		// endCoinsShadow
		const endCoinsShadow = this.add.text(124, 30, getCoinsText(packet), { ...bigStyle, color: "#003399" });

		// endCoinsText
		const endCoinsText = this.add.text(119.6, 26, getCoinsText(packet), bigStyle);

		// endCoinsTotal
		const endCoinsTotal = this.add.text(121.6, 71.4, `Your total coins: ${packet.coins}`, smallStyle);
		endCoins.add([endCoinsShadow, endCoinsText, endCoinsTotal]);

		// endStamps
		const endStamps = this.add.container(0, 0);
		const stampsText = `${packet.gameStamps} of ${packet.totalGameStamps}`;

		// endStampsShadow
		const endStampsShadow = this.add.text(122, 24, stampsText, { ...bigStyle, color: "#003399" });

		// endStampsText
		const endStampsText = this.add.text(118, 20, stampsText, bigStyle);

		// endStampsTotal
		const endStampsTotal = this.add.text(121.6, 71.4, `${gameName} Stamps`, smallStyle);
		endStamps.add([endStampsShadow, endStampsText, endStampsTotal]);

		// endInfo
		const endInfo = this.add.text(760, 680, getInfoText(packet, gameName), { ...boldStyle, wordWrap: { width: 584 } });
		endInfo.setOrigin(0.5, 0);

		// endHowtoButton
		const endHowtoButton = this.add.image(764, 659.3, "endgame", "howto");

		// endHowtoText
		const endHowtoText = this.add.text(630.9, 641.4, "How to earn stamps", { ...boldStyle, fontSize: "34px", align: "left" });

		// endCloseButton
		const endCloseButton = this.add.image(1077.2, 132.1, "endgame", "close");

		// TODO: stamp list with the newly earned stamps once games save their stamps

		// Setting global instances starts here
		this.endView = {
			frame: endFrame,
			gauge: [endGaugeBar, endGaugeText],
			gaugeBar: endGaugeBar,
			gaugeText: endGaugeText,
			title: endTitle,
			coins: endCoins,
			stamps: endStamps,
			info: endInfo,
			howtoButton: endHowtoButton,
			howtoText: endHowtoText,
			close: endCloseButton
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		endBlock.setInteractive();
		endHowtoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		endCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(endHowtoButton, "howto");
		addButtonStates(endCloseButton, "close");

		// TODO: how-to page content lives in prompts/end_game_howto.swf, not archived yet
		endHowtoButton.on("pointerup", () => {
			this.endFrame = "howto";
			showEndFrame(this, this.endFrame);
		});

		endCloseButton.on("pointerup", () => {
			if(this.endFrame === "howto") {
				this.endFrame = "noNewStamps";
				showEndFrame(this, this.endFrame);
				return;
			}

			this.closeEndGame();
		});
		// All interactive events end here

		this.endFrame = getStampFrame(packet);
		if(packet.totalGameStamps > 0) {
			setGauge(this, packet);
		}

		showEndFrame(this, this.endFrame);
		this.sceneManager.sendToTop(this.sys.settings.key);
	}

	closeEndGame() {
		this.sceneManager.stop(this.sys.settings.key);
		this.onClose();
	}
}
