import Phaser from "phaser";
import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { fitTitle, getStampFrame, hasCoins } from '../../../../../shared/game/minigames/minigames.js';
import { closeEndGame, getCoinsText, getInfoText, setGauge, showCardFrame, showEndFrame } from "./endGameHelper.js";
import { setupStampList, showStampPage } from "./endGameStamps.js";
import { SCENE_END_GAME } from '../../sceneNames.js';

const TITLE_WIDTH = 530;
const HOWTO_LINES = [
	"Complete special tasks in games,",
	"at parties, and around Club Penguin.",
	"Click        on your player card",
	"to access your stamp book",
	"and learn more."
];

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "endgameStamps",
			paths: ["assets/interfaces/endgame/stamps.json"]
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
		const endGaugeMask = new Phaser.GameObjects.Image(this, 760, 514, "endgame", "gaugeBar");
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

		// endHowtoPage
		const endHowtoPage = this.add.container(494, 252);

		// howtoPageText
		const howtoPageText = this.add.text(4, 0, HOWTO_LINES, { ...smallStyle, lineSpacing: 4 });
		endHowtoPage.add(howtoPageText);

		// howtoPageStamp
		const howtoPageStamp = this.add.image(75, 72, "endgame", "stampIcon");
		howtoPageStamp.setOrigin(0, 0);
		endHowtoPage.add(howtoPageStamp);

		// endCloseButton
		const endCloseButton = this.add.image(1077.2, 132.1, "endgame", "close");

		// endStampList
		const endStampList = this.add.container(0, 666);

		// stampListBg
		const stampListBg = this.add.image(770.5, -1, "endgameStamps", "list/1");
		endStampList.add(stampListBg);

		// stampItems
		const stampItems = this.add.container(0, 0);
		endStampList.add(stampItems);

		// stampPrev
		const stampPrev = this.add.image(481, -5, "endgame", "arrow");
		stampPrev.angle = 90;
		stampPrev.visible = false;
		endStampList.add(stampPrev);

		// stampNext
		const stampNext = this.add.image(1059.3, -5, "endgame", "arrow");
		stampNext.angle = -90;
		stampNext.visible = false;
		endStampList.add(stampNext);

		// descBox
		const descBox = this.add.container(0, 0);
		descBox.visible = false;

		// descLeft
		const descLeft = this.add.image(0, 0, "endgameStamps", "descLeft");
		descBox.add(descLeft);

		// descMiddle
		const descMiddle = this.add.image(111.9, 0, "endgameStamps", "descMiddle");
		descBox.add(descMiddle);

		// descRight
		const descRight = this.add.image(116, 0, "endgameStamps", "descRight");
		descBox.add(descRight);

		// descBadge
		const descBadge = this.add.image(116, 0, "endgameStamps", "descBadge");
		descBox.add(descBadge);

		// descTitle
		const descTitle = this.add.text(22.9, 22.7, "", { fontFamily: "cpBurbankSmallBold", fontSize: "26px", color: "#000000" });
		descBox.add(descTitle);

		// descText
		const descText = this.add.text(23, 58.7, "", { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#595959", wordWrap: { width: 248 } });
		descBox.add(descText);

		// Setting global instances starts here
		this.endView = {
			frame: endFrame,
			gaugeBar: endGaugeBar,
			gaugeMask: endGaugeMask,
			gaugeText: endGaugeText,
			title: endTitle,
			coins: endCoins,
			stamps: endStamps,
			stampList: endStampList,
			info: endInfo,
			howtoButton: endHowtoButton,
			howtoText: endHowtoText,
			howtoPage: endHowtoPage,
			close: endCloseButton
		};
		this.stampListBg = stampListBg;
		this.stampItems = stampItems;
		this.stampPrev = stampPrev;
		this.stampNext = stampNext;
		this.descBox = descBox;
		this.descMiddle = descMiddle;
		this.descRight = descRight;
		this.descBadge = descBadge;
		this.descTitle = descTitle;
		this.descText = descText;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		endBlock.setInteractive();
		endHowtoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		endCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stampPrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stampNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(endHowtoButton, "howto");
		addButtonStates(endCloseButton, "close");
		addButtonStates(stampPrev, "arrow");
		addButtonStates(stampNext, "arrow");

		stampPrev.on("pointerup", () => showStampPage(this, this.stampPage - 1));
		stampNext.on("pointerup", () => showStampPage(this, this.stampPage + 1));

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

			closeEndGame(this);
		});
		// All interactive events end here

		this.endFrame = getStampFrame(packet);
		if(packet.totalGameStamps > 0) {
			setGauge(this, packet);
		}

		const showFrame = hasCoins(packet) ? showEndFrame : showCardFrame;
		setupStampList(this, packet.stamps);
		showFrame(this, this.endFrame);
		this.sceneManager.sendToTop(this.sys.settings.key);
	}
}
