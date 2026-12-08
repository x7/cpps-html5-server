import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, buyCatalogItem, refreshCatalogInput, setCatalogHitArea } from '../catalogHelper.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CATALOG_LIGHT } from '../../sceneNames.js';

export class LightCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_LIGHT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lightcatalog",
			paths: ["assets/catalogs/light/lightcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		const coins = ClientPenguin.getClient().getCoins();

		// lightcatalogBlocker
		const lightcatalogBlocker = this.add.zone(0, 0, 1520, 960);
		lightcatalogBlocker.setOrigin(0, 0);

		// lightcatalogPage1Art1
		const lightcatalogPage1Art1 = this.add.image(0, 0, "lightcatalog", "lightcatalog/page1Art1");
		lightcatalogPage1Art1.setOrigin(0, 0);

		// lightcatalogPage1Buy1
		const lightcatalogPage1Buy1 = this.add.image(497, 311, "lightcatalog", "lightcatalog/page1Buy1");
		lightcatalogPage1Buy1.setOrigin(0, 0);

		// lightcatalogPage1Buy1Button
		const lightcatalogPage1Buy1Button = this.add.zone(497, 311, 156, 52);
		lightcatalogPage1Buy1Button.setOrigin(0, 0);

		// lightcatalogPage1Art2
		const lightcatalogPage1Art2 = this.add.image(537, 320, "lightcatalog", "lightcatalog/page1Art2");
		lightcatalogPage1Art2.setOrigin(0, 0);

		// lightcatalogPage1Buy2
		const lightcatalogPage1Buy2 = this.add.image(314, 519, "lightcatalog", "lightcatalog/page1Buy2");
		lightcatalogPage1Buy2.setOrigin(0, 0);

		// lightcatalogPage1Buy2Button
		const lightcatalogPage1Buy2Button = this.add.zone(314, 519, 156, 52);
		lightcatalogPage1Buy2Button.setOrigin(0, 0);

		// lightcatalogPage1Art3
		const lightcatalogPage1Art3 = this.add.image(357, 531, "lightcatalog", "lightcatalog/page1Art3");
		lightcatalogPage1Art3.setOrigin(0, 0);

		// lightcatalogPage1Buy3
		const lightcatalogPage1Buy3 = this.add.image(280, 710, "lightcatalog", "lightcatalog/page1Buy3");
		lightcatalogPage1Buy3.setOrigin(0, 0);

		// lightcatalogPage1Buy3Button
		const lightcatalogPage1Buy3Button = this.add.zone(280, 710, 156, 52);
		lightcatalogPage1Buy3Button.setOrigin(0, 0);

		// lightcatalogPage1Art4
		const lightcatalogPage1Art4 = this.add.image(322, 721, "lightcatalog", "lightcatalog/page1Art4");
		lightcatalogPage1Art4.setOrigin(0, 0);

		// lightcatalogPage1Buy4
		const lightcatalogPage1Buy4 = this.add.image(832, 709, "lightcatalog", "lightcatalog/page1Buy4");
		lightcatalogPage1Buy4.setOrigin(0, 0);

		// lightcatalogPage1Buy4Button
		const lightcatalogPage1Buy4Button = this.add.zone(832, 709, 156, 52);
		lightcatalogPage1Buy4Button.setOrigin(0, 0);

		// lightcatalogPage1Art5
		const lightcatalogPage1Art5 = this.add.image(872, 720, "lightcatalog", "lightcatalog/page1Art5");
		lightcatalogPage1Art5.setOrigin(0, 0);

		// lightcatalogPage1Buy5
		const lightcatalogPage1Buy5 = this.add.image(1076, 518, "lightcatalog", "lightcatalog/page1Buy5");
		lightcatalogPage1Buy5.setOrigin(0, 0);

		// lightcatalogPage1Buy5Button
		const lightcatalogPage1Buy5Button = this.add.zone(1076, 518, 156, 52);
		lightcatalogPage1Buy5Button.setOrigin(0, 0);

		// lightcatalogPage1Art6
		const lightcatalogPage1Art6 = this.add.image(1119, 530, "lightcatalog", "lightcatalog/page1Art6");
		lightcatalogPage1Art6.setOrigin(0, 0);

		// lightcatalogPage1Buy6
		const lightcatalogPage1Buy6 = this.add.image(1050, 311, "lightcatalog", "lightcatalog/page1Buy6");
		lightcatalogPage1Buy6.setOrigin(0, 0);

		// lightcatalogPage1Buy6Button
		const lightcatalogPage1Buy6Button = this.add.zone(1050, 311, 156, 52);
		lightcatalogPage1Buy6Button.setOrigin(0, 0);

		// lightcatalogPage1Art7
		const lightcatalogPage1Art7 = this.add.image(1090, 323, "lightcatalog", "lightcatalog/page1Art7");
		lightcatalogPage1Art7.setOrigin(0, 0);

		// lightcatalogPage1Close
		const lightcatalogPage1Close = this.add.image(1251, 61, "lightcatalog", "lightcatalog/page1Close");
		lightcatalogPage1Close.setOrigin(0, 0);

		// lightcatalogPage1CloseButton
		const lightcatalogPage1CloseButton = this.add.zone(1251, 61, 57, 56);
		lightcatalogPage1CloseButton.setOrigin(0, 0);

		// lightcatalogPage1Coins
		const lightcatalogPage1Coins = this.add.text(574.5, 902.2, "YOUR COINS: " + coins, {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "32px",
			color: "#000000",
			align: "center",
			fixedWidth: 384
		});

		// lightcatalogPage1
		const lightcatalogPage1 = this.add.container(0, 0, [
			lightcatalogPage1Art1,
			lightcatalogPage1Buy1,
			lightcatalogPage1Buy1Button,
			lightcatalogPage1Art2,
			lightcatalogPage1Buy2,
			lightcatalogPage1Buy2Button,
			lightcatalogPage1Art3,
			lightcatalogPage1Buy3,
			lightcatalogPage1Buy3Button,
			lightcatalogPage1Art4,
			lightcatalogPage1Buy4,
			lightcatalogPage1Buy4Button,
			lightcatalogPage1Art5,
			lightcatalogPage1Buy5,
			lightcatalogPage1Buy5Button,
			lightcatalogPage1Art6,
			lightcatalogPage1Buy6,
			lightcatalogPage1Buy6Button,
			lightcatalogPage1Art7,
			lightcatalogPage1Close,
			lightcatalogPage1CloseButton,
			lightcatalogPage1Coins
		]);

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			lightcatalogPage1
		];
		this.catalogClips = {};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, lightcatalogPage1CloseButton, "lightcatalog/page1CloseHit", 4);
		lightcatalogPage1Buy6Button.setInteractive({ useHandCursor: true });
		lightcatalogPage1Buy5Button.setInteractive({ useHandCursor: true });
		lightcatalogPage1Buy4Button.setInteractive({ useHandCursor: true });
		lightcatalogPage1Buy3Button.setInteractive({ useHandCursor: true });
		lightcatalogPage1Buy2Button.setInteractive({ useHandCursor: true });
		lightcatalogPage1Buy1Button.setInteractive({ useHandCursor: true });
		lightcatalogBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(lightcatalogPage1Buy1Button, lightcatalogPage1Buy1, "lightcatalog/page1Buy1");

		lightcatalogPage1Buy1Button.on("pointerup", () => {
			buyCatalogItem(729);
		});

		addCatalogButtonStates(lightcatalogPage1Buy2Button, lightcatalogPage1Buy2, "lightcatalog/page1Buy2");

		lightcatalogPage1Buy2Button.on("pointerup", () => {
			buyCatalogItem(293);
		});

		addCatalogButtonStates(lightcatalogPage1Buy3Button, lightcatalogPage1Buy3, "lightcatalog/page1Buy3");

		lightcatalogPage1Buy3Button.on("pointerup", () => {
			buyCatalogItem(233);
		});

		addCatalogButtonStates(lightcatalogPage1Buy4Button, lightcatalogPage1Buy4, "lightcatalog/page1Buy4");

		lightcatalogPage1Buy4Button.on("pointerup", () => {
			buyCatalogItem(180);
		});

		addCatalogButtonStates(lightcatalogPage1Buy5Button, lightcatalogPage1Buy5, "lightcatalog/page1Buy5");

		lightcatalogPage1Buy5Button.on("pointerup", () => {
			buyCatalogItem(340);
		});

		addCatalogButtonStates(lightcatalogPage1Buy6Button, lightcatalogPage1Buy6, "lightcatalog/page1Buy6");

		lightcatalogPage1Buy6Button.on("pointerup", () => {
			buyCatalogItem(234);
		});

		addCatalogButtonStates(lightcatalogPage1CloseButton, lightcatalogPage1Close, "lightcatalog/page1Close");

		lightcatalogPage1CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHT);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_CATALOG_LIGHT);
	}
}
