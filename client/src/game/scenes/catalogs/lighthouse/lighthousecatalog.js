import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_LIGHTHOUSE } from "../../sceneNames";
import { turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class LighthouseCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_LIGHTHOUSE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "lighthousecatalog",
			paths: ["assets/catalogs/lighthouse/lighthousecatalog-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		this.catalogPage = 0;

		// lighthousecatalogOverlay
		const lighthousecatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x323232, 0.4);
		lighthousecatalogOverlay.setOrigin(0, 0);

		// lighthousecatalogCover
		const lighthousecatalogCover = this.add.image(433, 26, "lighthousecatalog", "lighthousecatalog/page1");
		lighthousecatalogCover.setOrigin(0, 0);

		// lighthousecatalogPageOne
		const lighthousecatalogPageOne = this.add.image(39, 26, "lighthousecatalog", "lighthousecatalog/page2");
		lighthousecatalogPageOne.setOrigin(0, 0);
		lighthousecatalogPageOne.visible = false;

		// lighthousecatalogPageTwo
		const lighthousecatalogPageTwo = this.add.image(39, 26, "lighthousecatalog", "lighthousecatalog/page3");
		lighthousecatalogPageTwo.setOrigin(0, 0);
		lighthousecatalogPageTwo.visible = false;

		// lighthousecatalogBackCover
		const lighthousecatalogBackCover = this.add.image(422, 30, "lighthousecatalog", "lighthousecatalog/page4");
		lighthousecatalogBackCover.setOrigin(0, 0);
		lighthousecatalogBackCover.visible = false;

		// lighthousecatalogTubaBuyButton
		const lighthousecatalogTubaBuyButton = this.add.image(184, 157, "lighthousecatalog", "lighthousecatalog/tubaBuy");
		lighthousecatalogTubaBuyButton.setOrigin(0, 0);
		lighthousecatalogTubaBuyButton.visible = false;

		// lighthousecatalogRedGuitarBuyButton
		const lighthousecatalogRedGuitarBuyButton = this.add.image(180, 413, "lighthousecatalog", "lighthousecatalog/redGuitarBuy");
		lighthousecatalogRedGuitarBuyButton.setOrigin(0, 0);
		lighthousecatalogRedGuitarBuyButton.visible = false;

		// lighthousecatalogBlueGuitarBuyButton
		const lighthousecatalogBlueGuitarBuyButton = this.add.image(350, 647, "lighthousecatalog", "lighthousecatalog/blueGuitarBuy");
		lighthousecatalogBlueGuitarBuyButton.setOrigin(0, 0);
		lighthousecatalogBlueGuitarBuyButton.visible = false;

		// lighthousecatalogBlueBassBuyButton
		const lighthousecatalogBlueBassBuyButton = this.add.image(242, 197, "lighthousecatalog", "lighthousecatalog/blueBassBuy");
		lighthousecatalogBlueBassBuyButton.setOrigin(0, 0);
		lighthousecatalogBlueBassBuyButton.visible = false;

		// lighthousecatalogKeytarBuyButton
		const lighthousecatalogKeytarBuyButton = this.add.image(776, 157, "lighthousecatalog", "lighthousecatalog/keytarBuy");
		lighthousecatalogKeytarBuyButton.setOrigin(0, 0);
		lighthousecatalogKeytarBuyButton.visible = false;

		// lighthousecatalogDrumsticksBuyButton
		const lighthousecatalogDrumsticksBuyButton = this.add.image(988, 189, "lighthousecatalog", "lighthousecatalog/drumsticksBuy");
		lighthousecatalogDrumsticksBuyButton.setOrigin(0, 0);
		lighthousecatalogDrumsticksBuyButton.visible = false;

		// lighthousecatalogSnareDrumBuyButton
		const lighthousecatalogSnareDrumBuyButton = this.add.image(1184, 121, "lighthousecatalog", "lighthousecatalog/snareDrumBuy");
		lighthousecatalogSnareDrumBuyButton.setOrigin(0, 0);
		lighthousecatalogSnareDrumBuyButton.visible = false;

		// lighthousecatalogTrumpetBuyButton
		const lighthousecatalogTrumpetBuyButton = this.add.image(1066, 399, "lighthousecatalog", "lighthousecatalog/trumpetBuy");
		lighthousecatalogTrumpetBuyButton.setOrigin(0, 0);
		lighthousecatalogTrumpetBuyButton.visible = false;

		// lighthousecatalogOrangeGuitarBuyButton
		const lighthousecatalogOrangeGuitarBuyButton = this.add.image(404, 745, "lighthousecatalog", "lighthousecatalog/orangeGuitarBuy");
		lighthousecatalogOrangeGuitarBuyButton.setOrigin(0, 0);
		lighthousecatalogOrangeGuitarBuyButton.visible = false;

		// lighthousecatalogAcousticGuitarBuyButton
		const lighthousecatalogAcousticGuitarBuyButton = this.add.image(988, 735, "lighthousecatalog", "lighthousecatalog/acousticGuitarBuy");
		lighthousecatalogAcousticGuitarBuyButton.setOrigin(0, 0);
		lighthousecatalogAcousticGuitarBuyButton.visible = false;

		// lighthousecatalogMicrophoneSecretButton
		const lighthousecatalogMicrophoneSecretButton = this.add.zone(480, 135, 100, 104);
		lighthousecatalogMicrophoneSecretButton.visible = false;

		// lighthousecatalogViolinSecretButton
		const lighthousecatalogViolinSecretButton = this.add.zone(606, 107, 100, 104);
		lighthousecatalogViolinSecretButton.visible = false;

		// lighthousecatalogCoverNextButton
		const lighthousecatalogCoverNextButton = this.add.image(1032, 655, "lighthousecatalog", "lighthousecatalog/nextPage");
		lighthousecatalogCoverNextButton.setOrigin(0, 0);

		// lighthousecatalogCoverCloseButton
		const lighthousecatalogCoverCloseButton = this.add.image(1095, 20, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalogCoverCloseButton.setOrigin(0, 0);

		// lighthousecatalogNextButton
		const lighthousecatalogNextButton = this.add.image(1352, 656, "lighthousecatalog", "lighthousecatalog/nextPage");
		lighthousecatalogNextButton.setOrigin(0, 0);
		lighthousecatalogNextButton.visible = false;

		// lighthousecatalogPreviousButton
		const lighthousecatalogPreviousButton = this.add.image(74, 655, "lighthousecatalog", "lighthousecatalog/previousPage");
		lighthousecatalogPreviousButton.setOrigin(0, 0);
		lighthousecatalogPreviousButton.visible = false;

		// lighthousecatalogCloseButton
		const lighthousecatalogCloseButton = this.add.image(1407, 18, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalogCloseButton.setOrigin(0, 0);
		lighthousecatalogCloseButton.visible = false;

		// lighthousecatalogBackCoverPreviousButton
		const lighthousecatalogBackCoverPreviousButton = this.add.image(461, 659, "lighthousecatalog", "lighthousecatalog/previousPage");
		lighthousecatalogBackCoverPreviousButton.setOrigin(0, 0);
		lighthousecatalogBackCoverPreviousButton.visible = false;

		// lighthousecatalogBackCoverCloseButton
		const lighthousecatalogBackCoverCloseButton = this.add.image(1117, 40, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalogBackCoverCloseButton.setOrigin(0, 0);
		lighthousecatalogBackCoverCloseButton.visible = false;

		// lighthousecatalogCoins
		const lighthousecatalogCoins = this.add.image(776, 832, "lighthousecatalog", "lighthousecatalog/coins");
		lighthousecatalogCoins.setOrigin(0, 0);
		lighthousecatalogCoins.visible = false;

		// lighthousecatalogCoinsText
		const lighthousecatalogCoinsText = this.add.text(881, 888, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#332611",
			align: "center"
		});
		lighthousecatalogCoinsText.setOrigin(0.5, 0.5);
		lighthousecatalogCoinsText.angle = -6.4;
		lighthousecatalogCoinsText.visible = false;

		// lighthousecatalogSecretOverlay
		const lighthousecatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		lighthousecatalogSecretOverlay.setOrigin(0, 0);
		lighthousecatalogSecretOverlay.visible = false;

		// lighthousecatalogSecretViolin
		const lighthousecatalogSecretViolin = this.add.image(508, 179, "lighthousecatalog", "lighthousecatalog/secretViolin");
		lighthousecatalogSecretViolin.setOrigin(0, 0);
		lighthousecatalogSecretViolin.visible = false;

		// lighthousecatalogSecretMicrophone
		const lighthousecatalogSecretMicrophone = this.add.image(508, 179, "lighthousecatalog", "lighthousecatalog/secretMicrophone");
		lighthousecatalogSecretMicrophone.setOrigin(0, 0);
		lighthousecatalogSecretMicrophone.visible = false;

		// lighthousecatalogViolinBuyButton
		const lighthousecatalogViolinBuyButton = this.add.image(697, 573, "lighthousecatalog", "lighthousecatalog/violinBuy");
		lighthousecatalogViolinBuyButton.setOrigin(0, 0);
		lighthousecatalogViolinBuyButton.visible = false;

		// lighthousecatalogMicrophoneBuyButton
		const lighthousecatalogMicrophoneBuyButton = this.add.image(689, 575, "lighthousecatalog", "lighthousecatalog/microphoneBuy");
		lighthousecatalogMicrophoneBuyButton.setOrigin(0, 0);
		lighthousecatalogMicrophoneBuyButton.visible = false;

		// lighthousecatalogSecretCloseButton
		const lighthousecatalogSecretCloseButton = this.add.image(994, 170, "lighthousecatalog", "lighthousecatalog/secretClose");
		lighthousecatalogSecretCloseButton.setOrigin(0, 0);
		lighthousecatalogSecretCloseButton.visible = false;

		const pages = [
			[lighthousecatalogCover, lighthousecatalogCoverNextButton, lighthousecatalogCoverCloseButton],
			[lighthousecatalogPageOne, lighthousecatalogTubaBuyButton, lighthousecatalogRedGuitarBuyButton, lighthousecatalogBlueGuitarBuyButton, lighthousecatalogMicrophoneSecretButton, lighthousecatalogNextButton, lighthousecatalogPreviousButton, lighthousecatalogCloseButton, lighthousecatalogCoins, lighthousecatalogCoinsText],
			[lighthousecatalogPageTwo, lighthousecatalogBlueBassBuyButton, lighthousecatalogKeytarBuyButton, lighthousecatalogDrumsticksBuyButton, lighthousecatalogSnareDrumBuyButton, lighthousecatalogTrumpetBuyButton, lighthousecatalogOrangeGuitarBuyButton, lighthousecatalogAcousticGuitarBuyButton, lighthousecatalogViolinSecretButton, lighthousecatalogNextButton, lighthousecatalogPreviousButton, lighthousecatalogCloseButton, lighthousecatalogCoins, lighthousecatalogCoinsText],
			[lighthousecatalogBackCover, lighthousecatalogBackCoverPreviousButton, lighthousecatalogBackCoverCloseButton]
		];

		const violinSecret = [lighthousecatalogSecretOverlay, lighthousecatalogSecretViolin, lighthousecatalogViolinBuyButton, lighthousecatalogSecretCloseButton];
		const microphoneSecret = [lighthousecatalogSecretOverlay, lighthousecatalogSecretMicrophone, lighthousecatalogMicrophoneBuyButton, lighthousecatalogSecretCloseButton];

		// Setting all interactives sprites starts here
		lighthousecatalogOverlay.setInteractive();
		lighthousecatalogTubaBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogRedGuitarBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogBlueGuitarBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogBlueBassBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogKeytarBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogDrumsticksBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogSnareDrumBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogTrumpetBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogOrangeGuitarBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogAcousticGuitarBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogMicrophoneSecretButton.setInteractive({ useHandCursor: true });
		lighthousecatalogViolinSecretButton.setInteractive({ useHandCursor: true });
		lighthousecatalogCoverNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogCoverCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogNextButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogPreviousButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogBackCoverPreviousButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogBackCoverCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogSecretOverlay.setInteractive();
		lighthousecatalogViolinBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogMicrophoneBuyButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalogSecretCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		lighthousecatalogTubaBuyButton.on("pointerup", () => {
			// TODO: buy item 293 (tuba)
			showFeatureNotAdded();
		});

		lighthousecatalogRedGuitarBuyButton.on("pointerup", () => {
			// TODO: buy item 233 (red electric guitar)
			showFeatureNotAdded();
		});

		lighthousecatalogBlueGuitarBuyButton.on("pointerup", () => {
			// TODO: buy item 5063 (blue electric guitar)
			showFeatureNotAdded();
		});

		lighthousecatalogBlueBassBuyButton.on("pointerup", () => {
			// TODO: buy item 729 (blue electric bass)
			showFeatureNotAdded();
		});

		lighthousecatalogKeytarBuyButton.on("pointerup", () => {
			// TODO: buy item 5066 (green keytar)
			showFeatureNotAdded();
		});

		lighthousecatalogDrumsticksBuyButton.on("pointerup", () => {
			// TODO: buy item 340 (drumsticks)
			showFeatureNotAdded();
		});

		lighthousecatalogSnareDrumBuyButton.on("pointerup", () => {
			// TODO: buy item 180 (snare drum)
			showFeatureNotAdded();
		});

		lighthousecatalogTrumpetBuyButton.on("pointerup", () => {
			// TODO: buy item 5014 (trumpet)
			showFeatureNotAdded();
		});

		lighthousecatalogOrangeGuitarBuyButton.on("pointerup", () => {
			// TODO: buy item 5064 (orange double necked guitar)
			showFeatureNotAdded();
		});

		lighthousecatalogAcousticGuitarBuyButton.on("pointerup", () => {
			// TODO: buy item 234 (acoustic guitar)
			showFeatureNotAdded();
		});

		lighthousecatalogViolinBuyButton.on("pointerup", () => {
			// TODO: buy item 343 (violin)
			showFeatureNotAdded();
		});

		lighthousecatalogMicrophoneBuyButton.on("pointerup", () => {
			// TODO: buy item 732 (microphone)
			showFeatureNotAdded();
		});

		lighthousecatalogCoverNextButton.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		lighthousecatalogNextButton.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		lighthousecatalogPreviousButton.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		lighthousecatalogBackCoverPreviousButton.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		lighthousecatalogViolinSecretButton.on("pointerup", () => {
			for(const object of violinSecret) {
				object.visible = true;
			}
		});

		lighthousecatalogMicrophoneSecretButton.on("pointerup", () => {
			for(const object of microphoneSecret) {
				object.visible = true;
			}
		});

		lighthousecatalogSecretOverlay.on("pointerup", () => {
			for(const object of [...violinSecret, ...microphoneSecret]) {
				object.visible = false;
			}
		});

		lighthousecatalogSecretCloseButton.on("pointerup", () => {
			for(const object of [...violinSecret, ...microphoneSecret]) {
				object.visible = false;
			}
		});

		lighthousecatalogCoverCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthousecatalogCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthousecatalogBackCoverCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_LIGHTHOUSE);
	}
}
