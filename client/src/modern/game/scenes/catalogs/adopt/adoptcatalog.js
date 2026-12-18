import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { showAdoptDialog } from "./adoptDialogHelper";
import { SCENE_CATALOG_ADOPT, SCENE_ROOM_PUFFLE_HOTEL_LOBBY } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import adoptData from "../../../gamedata/catalogs/adopt.json";
import { canAdopt, clearSelection, createPuffleAnimations, queueAmbient, selectPuffle, showChosenPuffle } from "./adoptcatalogHelper";

const ADOPT_FONTS = [
	"cpBurbankSmall",
	"cpBurbankSmallBold"
];

const SPARKLE_SPOTS = [
	{ x: 54, y: 496 },
	{ x: 168, y: 492 },
	{ x: 298, y: 506 },
	{ x: 102, y: 572 }
];

export class AdoptCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_ADOPT);
	}

	init(data) {
		super.init(data);
		this.puffleName = data.puffleName;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "adoptcatalog",
			paths: ["assets/catalogs/adopt/adoptcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.JSON,
			name: "adoptanims",
			paths: ["assets/catalogs/adopt/adopt_anims.json"]
		});

		for(const font of ADOPT_FONTS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		const labelStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "21px", color: "#1a1a1a" };
		const factStyle = { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#333333", wordWrap: { width: 320 } };

		this.selectedPuffle = null;
		this.penSprites = {};
		createPuffleAnimations(this, this.cache.json.get("adoptanims"));

		// adoptBlocker
		const adoptBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		adoptBlocker.setOrigin(0, 0);

		// adoptPenBg
		const adoptPenBg = this.add.image(0, 0, "adoptcatalog", "pen_bg");
		adoptPenBg.setOrigin(0, 0);

		// adoptRainbowPoster
		const adoptRainbowPoster = this.add.image(375, 0, "adoptcatalog", "poster_rainbow");
		adoptRainbowPoster.setOrigin(0, 0);

		// adoptGoldPoster
		const adoptGoldPoster = this.add.image(590, 0, "adoptcatalog", "poster_gold");
		adoptGoldPoster.setOrigin(0, 0);

		// adoptFoodBowl
		const adoptFoodBowl = this.add.image(646, 76, "adoptcatalog", "food_bowl");
		adoptFoodBowl.setOrigin(0, 0);

		// adoptSpotlight
		const adoptSpotlight = this.add.graphics();
		adoptSpotlight.visible = false;

		// adoptPenPuffles
		const penPuffles = adoptData.puffles.slice().sort((first, second) => first.penY - second.penY);
		for(const puffle of penPuffles) {
			const penPuffle = this.add.sprite(puffle.penX, puffle.penY, "adoptcatalog", `puffle_${puffle.key}_amb_0`);
			penPuffle.setOrigin(0.5, 0.95);
			penPuffle.setScale(1.32);
			this.penSprites[puffle.key] = penPuffle;
		}

		// adoptClipboard
		const adoptClipboard = this.add.image(1080, 70, "adoptcatalog", "clipboard");
		adoptClipboard.setOrigin(0, 0);

		// defaultGroup
		const defaultGroup = this.add.container(1134, 162);
		defaultGroup.setAngle(2.2);

		// adoptEveryoneText
		const adoptEveryoneText = this.add.text(176, 26, "Puffles for everyone", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#222222" });
		adoptEveryoneText.setOrigin(0.5, 0.5);

		// adoptCountText
		const adoptCountText = this.add.text(22, 634, "Your puffles: 0", { fontFamily: "cpBurbankSmall", fontSize: "22px", color: "#222222" });
		adoptCountText.setOrigin(0, 0.5);
		defaultGroup.add([adoptEveryoneText, adoptCountText]);

		// adoptPuffleButtons
		const adoptPuffleButtons = [];
		for(const puffle of adoptData.puffles) {
			const puffleButton = this.add.image(puffle.gridX, puffle.gridY, "adoptcatalog", `btn_${puffle.key}_up`);
			puffleButton.setOrigin(0, 0);
			puffleButton.setScale(1.1);
			defaultGroup.add(puffleButton);
			adoptPuffleButtons.push(puffleButton);
		}

		// factsGroup
		const factsGroup = this.add.container(1138, 158);
		factsGroup.setAngle(2.2);
		factsGroup.visible = false;

		// adoptFactIcon
		const adoptFactIcon = this.add.image(16, 18, "adoptcatalog", "icon_blue");
		adoptFactIcon.setOrigin(0, 0);

		// adoptFactTitle
		const adoptFactTitle = this.add.text(114, 50, "", { fontFamily: "cpBurbankSmallBold", fontSize: "34px", color: "#1e2228", wordWrap: { width: 230 } });
		adoptFactTitle.setOrigin(0, 0.5);

		// adoptFactLine
		const adoptFactLine = this.add.rectangle(176, 96, 315, 3, 0xd8cfd6);

		// adoptAttitudeLabel
		const adoptAttitudeLabel = this.add.text(16, 112, "Personality", labelStyle);

		// adoptAttitudeText
		const adoptAttitudeText = this.add.text(16, 142, "", factStyle);

		// adoptSnackLabel
		const adoptSnackLabel = this.add.text(16, 206, "Favorite Snack", labelStyle);

		// adoptSnackText
		const adoptSnackText = this.add.text(16, 236, "", factStyle);

		// adoptCoolLabel
		const adoptCoolLabel = this.add.text(16, 300, "Cool Fact", labelStyle);

		// adoptCoolText
		const adoptCoolText = this.add.text(16, 330, "", factStyle);

		// adoptButton
		const adoptButton = this.add.image(176, 534, "adoptcatalog", "adopt_up");
		adoptButton.setScale(0.84);

		// adoptButtonText
		const adoptButtonText = this.add.text(176, 534, "Adopt", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#4a2d00" });
		adoptButtonText.setOrigin(0.5, 0.5);

		// adoptSparkles
		const adoptSparkles = [];
		for(const spot of SPARKLE_SPOTS) {
			const sparkle = this.add.text(spot.x, spot.y, "✦", { fontFamily: "Arial", fontSize: "22px", color: "#ffffff" });
			sparkle.setOrigin(0.5, 0.5);
			sparkle.setAlpha(0.2);
			sparkle.setScale(0.5);
			adoptSparkles.push(sparkle);
		}

		// adoptCoinIcon
		const adoptCoinIcon = this.add.image(238, 604, "adoptcatalog", "coin_icon");
		adoptCoinIcon.setOrigin(0, 0);

		// adoptPrice
		const adoptPrice = this.add.text(276, 624, "", { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#2d241c" });
		adoptPrice.setOrigin(0, 0.5);

		// adoptBackText
		const adoptBackText = this.add.text(16, 624, "< Back", { fontFamily: "cpBurbankSmall", fontSize: "19px", color: "#4d6b8a" });
		adoptBackText.setOrigin(0, 0.5);
		factsGroup.add([adoptFactIcon, adoptFactTitle, adoptFactLine, adoptAttitudeLabel, adoptAttitudeText, adoptSnackLabel, adoptSnackText, adoptCoolLabel, adoptCoolText, adoptButton, adoptButtonText, ...adoptSparkles, adoptCoinIcon, adoptPrice, adoptBackText]);

		// adoptCoins
		const adoptCoins = this.add.text(1202, 878, `Your coins:\n${ClientPenguin.getClient().getCoins()}`, { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#1e2a0c", align: "center" });
		adoptCoins.setOrigin(0.5, 0.5);
		adoptCoins.setAngle(-2);

		// adoptClose
		const adoptClose = this.add.image(1470, 44, "adoptcatalog", "close_btn");

		// goldPopup
		const goldPopup = this.add.container(0, 0);
		goldPopup.visible = false;

		// goldPopupDim
		const goldPopupDim = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.45);
		goldPopupDim.setOrigin(0, 0);

		// goldPopupPoster
		const goldPopupPoster = this.add.container(183.84, 97.6);
		goldPopupPoster.setScale(0.88);

		// goldPopupImage
		const goldPopupImage = this.add.image(0, 0, "adoptcatalog", "gold_poster");
		goldPopupImage.setOrigin(0, 0);

		// goldPopupOk
		const goldPopupOk = this.add.image(491, 690, "adoptcatalog", "ok_btn");
		goldPopupOk.setOrigin(0, 0);
		goldPopupPoster.add([goldPopupImage, goldPopupOk]);

		// goldPopupClose
		const goldPopupClose = this.add.image(1284, 112, "adoptcatalog", "close_btn");
		goldPopup.add([goldPopupDim, goldPopupPoster, goldPopupClose]);

		// rainbowPopup
		const rainbowPopup = this.add.container(0, 0);
		rainbowPopup.visible = false;

		// rainbowPopupDim
		const rainbowPopupDim = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.45);
		rainbowPopupDim.setOrigin(0, 0);

		// rainbowPopupPoster
		const rainbowPopupPoster = this.add.container(183.84, 97.6);
		rainbowPopupPoster.setScale(0.88);

		// rainbowPopupImage
		const rainbowPopupImage = this.add.image(0, 0, "adoptcatalog", "rainbow_poster");
		rainbowPopupImage.setOrigin(0, 0);

		// rainbowPopupHotel
		const rainbowPopupHotel = this.add.image(416, 701, "adoptcatalog", "hotel_btn");
		rainbowPopupHotel.setOrigin(0, 0);
		rainbowPopupPoster.add([rainbowPopupImage, rainbowPopupHotel]);

		// rainbowPopupClose
		const rainbowPopupClose = this.add.image(1284, 112, "adoptcatalog", "close_btn");
		rainbowPopup.add([rainbowPopupDim, rainbowPopupPoster, rainbowPopupClose]);

		const closeButtons = [adoptClose, goldPopupClose, rainbowPopupClose];

		// Setting all interactives sprites starts here
		adoptBlocker.setInteractive();
		adoptRainbowPoster.setInteractive({ useHandCursor: true });
		adoptGoldPoster.setInteractive({ useHandCursor: true });
		adoptButton.setInteractive({ useHandCursor: true });
		adoptBackText.setInteractive({ useHandCursor: true });
		goldPopupDim.setInteractive();
		goldPopupOk.setInteractive({ useHandCursor: true });
		rainbowPopupDim.setInteractive();
		rainbowPopupHotel.setInteractive({ useHandCursor: true });

		for(const penPuffle of Object.values(this.penSprites)) {
			penPuffle.setInteractive({ useHandCursor: true });
		}

		for(const puffleButton of adoptPuffleButtons) {
			puffleButton.setInteractive({ useHandCursor: true });
		}

		for(const closeButton of closeButtons) {
			closeButton.setInteractive({ useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(adoptRainbowPoster, "poster_rainbow");
		addButtonStates(adoptGoldPoster, "poster_gold");
		addButtonStates(goldPopupOk, "ok_btn");
		addButtonStates(rainbowPopupHotel, "hotel_btn");

		adoptRainbowPoster.on("pointerup", () => {
			rainbowPopup.visible = true;
		});

		adoptGoldPoster.on("pointerup", () => {
			goldPopup.visible = true;
		});

		goldPopupOk.on("pointerup", () => {
			goldPopup.visible = false;
		});

		goldPopupClose.on("pointerup", () => {
			goldPopup.visible = false;
		});

		rainbowPopupClose.on("pointerup", () => {
			rainbowPopup.visible = false;
		});

		rainbowPopupHotel.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
		});

		adoptClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_ADOPT);
		});

		for(const closeButton of closeButtons) {
			closeButton.on("pointerover", () => {
				closeButton.setScale(1.1);
			});

			closeButton.on("pointerout", () => {
				closeButton.setScale(1);
			});

			closeButton.on("pointerdown", () => {
				closeButton.setScale(0.95);
			});
		}

		adoptButton.on("pointerover", () => {
			adoptButton.setFrame("adopt_over");
		});

		adoptButton.on("pointerout", () => {
			adoptButton.setFrame("adopt_up");
		});

		adoptButton.on("pointerdown", () => {
			adoptButton.setFrame("adopt_down");
		});

		adoptButton.on("pointerup", () => {
			adoptButton.setFrame("adopt_over");
			if(!canAdopt(this, this.selectedPuffle)) {
				return;
			}

			showAdoptDialog(this, this.selectedPuffle);
		});

		adoptBackText.on("pointerover", () => {
			adoptBackText.setColor("#114488");
		});

		adoptBackText.on("pointerout", () => {
			adoptBackText.setColor("#4d6b8a");
		});

		adoptBackText.on("pointerup", () => {
			clearSelection(this);
		});

		for(let i = 0; i < adoptData.puffles.length; i++) {
			const puffle = adoptData.puffles[i];
			const penPuffle = this.penSprites[puffle.key];
			const puffleButton = adoptPuffleButtons[i];

			penPuffle.on("pointerover", () => {
				if(this.selectedPuffle !== puffle) {
					penPuffle.setScale(1.38);
				}
			});

			penPuffle.on("pointerout", () => {
				if(this.selectedPuffle !== puffle) {
					penPuffle.setScale(1.32);
				}
			});

			penPuffle.on("pointerup", () => {
				selectPuffle(this, puffle);
			});

			penPuffle.on("animationcomplete", () => {
				queueAmbient(this, puffle, 400, 1800);
			});

			puffleButton.on("pointerover", () => {
				puffleButton.setFrame(`btn_${puffle.key}_over`);
			});

			puffleButton.on("pointerout", () => {
				puffleButton.setFrame(`btn_${puffle.key}_up`);
			});

			puffleButton.on("pointerup", () => {
				selectPuffle(this, puffle);
			});

			queueAmbient(this, puffle, 0, 1400);
		}
		// All interactive events end here

		for(let i = 0; i < adoptSparkles.length; i++) {
			this.tweens.add({
				targets: adoptSparkles[i],
				alpha: { from: 0.15, to: 1 },
				scale: { from: 0.45, to: 1.15 },
				duration: 650,
				delay: i * 260,
				yoyo: true,
				repeat: -1
			});
		}

		this.spotlight = adoptSpotlight;
		this.defaultGroup = defaultGroup;
		this.factsGroup = factsGroup;
		this.factIcon = adoptFactIcon;
		this.factTitle = adoptFactTitle;
		this.factAttitude = adoptAttitudeText;
		this.factSnacks = adoptSnackText;
		this.factCool = adoptCoolText;
		this.factPrice = adoptPrice;
		this.posters = { gold: goldPopup, rainbow: rainbowPopup };
		showChosenPuffle(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_ADOPT);
	}
}
