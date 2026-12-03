import { createAnimation } from "../../../../animations/animations";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { SCENE_CATALOG_NINJA } from "../../sceneNames";
import { hideCatalogSecrets, showCatalogSecret, turnCatalogPage } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class NinjaCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_NINJA);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "ninjacatalog",
			paths: ["assets/catalogs/ninja/ninjacatalog-pack.json"]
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

		// ninjacatalog_overlay
		const ninjacatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		ninjacatalog_overlay.setOrigin(0, 0);

		// ninjacatalog_page_1
		const ninjacatalog_page_1 = this.add.image(449, 61, "ninjacatalog", "ninjacatalog/page1");
		ninjacatalog_page_1.setOrigin(0, 0);

		// ninjacatalog_cover_button_1
		const ninjacatalog_cover_button_1 = this.add.zone(768.5, 459.5, 639, 797);

		// ninjacatalog_close_button_1
		const ninjacatalog_close_button_1 = this.add.zone(1063.5, 85.5, 49, 49);

		// ninjacatalog_next_button_1
		const ninjacatalog_next_button_1 = this.add.zone(1031.5, 778, 49, 122);

		// ninjacatalog_page_2
		const ninjacatalog_page_2 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page2");
		ninjacatalog_page_2.setOrigin(0, 0);
		ninjacatalog_page_2.visible = false;

		// ninjacatalog_close_button_2
		const ninjacatalog_close_button_2 = this.add.zone(1338.5, 91, 49, 50);
		ninjacatalog_close_button_2.visible = false;

		// ninjacatalog_cards_button_1
		const ninjacatalog_cards_button_1 = this.add.zone(1110, 841.5, 158, 117);
		ninjacatalog_cards_button_1.visible = false;

		// ninjacatalog_buy_cards_button_1
		const ninjacatalog_buy_cards_button_1 = this.add.zone(1053, 702.5, 204, 99);
		ninjacatalog_buy_cards_button_1.visible = false;

		// ninjacatalog_next_button_2
		const ninjacatalog_next_button_2 = this.add.zone(1319, 748, 50, 122);
		ninjacatalog_next_button_2.visible = false;

		// ninjacatalog_previous_button_1
		const ninjacatalog_previous_button_1 = this.add.zone(197, 747, 50, 122);
		ninjacatalog_previous_button_1.visible = false;

		// ninjacatalog_card_glow
		const ninjacatalog_card_glow = this.add.sprite(793, 314, "ninjacatalog", "ninjacatalog/cardglow/cardglow0001");
		ninjacatalog_card_glow.setOrigin(0, 0);
		ninjacatalog_card_glow.visible = false;

		// ninjacatalog_page_3
		const ninjacatalog_page_3 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page3");
		ninjacatalog_page_3.setOrigin(0, 0);
		ninjacatalog_page_3.visible = false;

		// ninjacatalog_page_3_item_5040_buy_button
		const ninjacatalog_page_3_item_5040_buy_button = this.add.zone(1059, 724.5, 204, 99);
		ninjacatalog_page_3_item_5040_buy_button.visible = false;

		// ninjacatalog_page_3_item_4034_buy_button
		const ninjacatalog_page_3_item_4034_buy_button = this.add.zone(463, 724.5, 204, 99);
		ninjacatalog_page_3_item_4034_buy_button.visible = false;

		// ninjacatalog_page_4
		const ninjacatalog_page_4 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page4");
		ninjacatalog_page_4.setOrigin(0, 0);
		ninjacatalog_page_4.visible = false;

		// ninjacatalog_page_4_item_1230_buy_button
		const ninjacatalog_page_4_item_1230_buy_button = this.add.zone(1200.5, 315.5, 203, 99);
		ninjacatalog_page_4_item_1230_buy_button.visible = false;

		// ninjacatalog_page_4_item_4332_buy_button
		const ninjacatalog_page_4_item_4332_buy_button = this.add.zone(1200.5, 612.5, 203, 99);
		ninjacatalog_page_4_item_4332_buy_button.visible = false;

		// ninjacatalog_page_4_item_4132_buy_button
		const ninjacatalog_page_4_item_4132_buy_button = this.add.zone(581, 370.5, 204, 99);
		ninjacatalog_page_4_item_4132_buy_button.visible = false;

		// ninjacatalog_page_4_item_5012_buy_button
		const ninjacatalog_page_4_item_5012_buy_button = this.add.zone(581, 651, 204, 100);
		ninjacatalog_page_4_item_5012_buy_button.visible = false;

		// ninjacatalog_page_4_secret_885_button
		const ninjacatalog_page_4_secret_885_button = this.add.zone(714, 130.5, 102, 101);
		ninjacatalog_page_4_secret_885_button.visible = false;

		// ninjacatalog_page_5
		const ninjacatalog_page_5 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page5");
		ninjacatalog_page_5.setOrigin(0, 0);
		ninjacatalog_page_5.visible = false;

		// ninjacatalog_page_5_secret_979_button
		const ninjacatalog_page_5_secret_979_button = this.add.zone(824.5, 130.5, 105, 101);
		ninjacatalog_page_5_secret_979_button.visible = false;

		// ninjacatalog_page_5_item_4337_buy_button
		const ninjacatalog_page_5_item_4337_buy_button = this.add.zone(338, 630, 204, 100);
		ninjacatalog_page_5_item_4337_buy_button.visible = false;

		// ninjacatalog_page_5_item_1232_buy_button
		const ninjacatalog_page_5_item_1232_buy_button = this.add.zone(338, 333.5, 204, 99);
		ninjacatalog_page_5_item_1232_buy_button.visible = false;

		// ninjacatalog_page_5_item_4335_buy_button
		const ninjacatalog_page_5_item_4335_buy_button = this.add.zone(1196.5, 356.5, 203, 99);
		ninjacatalog_page_5_item_4335_buy_button.visible = false;

		// ninjacatalog_page_5_item_4075_buy_button
		const ninjacatalog_page_5_item_4075_buy_button = this.add.zone(1196, 622.5, 204, 99);
		ninjacatalog_page_5_item_4075_buy_button.visible = false;

		// ninjacatalog_page_5_secret_887_button
		const ninjacatalog_page_5_secret_887_button = this.add.zone(714, 734, 102, 100);
		ninjacatalog_page_5_secret_887_button.visible = false;

		// ninjacatalog_page_6
		const ninjacatalog_page_6 = this.add.image(122, 66, "ninjacatalog", "ninjacatalog/page6");
		ninjacatalog_page_6.setOrigin(0, 0);
		ninjacatalog_page_6.visible = false;

		// ninjacatalog_page_6_furniture_786_buy_button
		const ninjacatalog_page_6_furniture_786_buy_button = this.add.zone(1171.5, 364, 131, 66);
		ninjacatalog_page_6_furniture_786_buy_button.visible = false;

		// ninjacatalog_page_6_furniture_525_buy_button
		const ninjacatalog_page_6_furniture_525_buy_button = this.add.zone(903, 692, 132, 66);
		ninjacatalog_page_6_furniture_525_buy_button.visible = false;

		// ninjacatalog_page_7
		const ninjacatalog_page_7 = this.add.image(450, 61, "ninjacatalog", "ninjacatalog/page7");
		ninjacatalog_page_7.setOrigin(0, 0);
		ninjacatalog_page_7.visible = false;

		// ninjacatalog_previous_button_2
		const ninjacatalog_previous_button_2 = this.add.zone(492, 773, 50, 122);
		ninjacatalog_previous_button_2.visible = false;

		// ninjacatalog_close_button_3
		const ninjacatalog_close_button_3 = this.add.zone(1073.5, 85.5, 49, 49);
		ninjacatalog_close_button_3.visible = false;

		// ninjacatalog_coins_text
		const ninjacatalog_coins_text = this.add.text(936, 837, ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontStyle: "italic",
			fontSize: "22px",
			color: "#312412"
		});
		ninjacatalog_coins_text.setOrigin(0.5, 0.5);
		ninjacatalog_coins_text.angle = 0.7;
		ninjacatalog_coins_text.visible = false;

		// ninjacatalog_secret_overlay
		const ninjacatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		ninjacatalog_secret_overlay.setOrigin(0, 0);
		ninjacatalog_secret_overlay.visible = false;

		// ninjacatalog_secret_4_8
		const ninjacatalog_secret_4_8 = this.add.image(528, 116, "ninjacatalog", "ninjacatalog/secret_4_8");
		ninjacatalog_secret_4_8.setOrigin(0, 0);
		ninjacatalog_secret_4_8.visible = false;

		// ninjacatalog_secret_4_8_close_button
		const ninjacatalog_secret_4_8_close_button = this.add.zone(1004, 139, 46, 46);
		ninjacatalog_secret_4_8_close_button.visible = false;

		// ninjacatalog_secret_4_8_item_1231_buy_button
		const ninjacatalog_secret_4_8_item_1231_buy_button = this.add.zone(671.5, 317.5, 187, 91);
		ninjacatalog_secret_4_8_item_1231_buy_button.visible = false;

		// ninjacatalog_secret_4_8_item_4333_buy_button
		const ninjacatalog_secret_4_8_item_4333_buy_button = this.add.zone(672, 612.5, 186, 91);
		ninjacatalog_secret_4_8_item_4333_buy_button.visible = false;

		// ninjacatalog_secret_5_9
		const ninjacatalog_secret_5_9 = this.add.image(526, 123, "ninjacatalog", "ninjacatalog/secret_5_9");
		ninjacatalog_secret_5_9.setOrigin(0, 0);
		ninjacatalog_secret_5_9.visible = false;

		// ninjacatalog_secret_5_9_item_4334_buy_button
		const ninjacatalog_secret_5_9_item_4334_buy_button = this.add.zone(773, 619.5, 186, 91);
		ninjacatalog_secret_5_9_item_4334_buy_button.visible = false;

		// ninjacatalog_secret_5_9_close_button
		const ninjacatalog_secret_5_9_close_button = this.add.zone(1003, 146, 46, 46);
		ninjacatalog_secret_5_9_close_button.visible = false;

		// ninjacatalog_secret_5_8
		const ninjacatalog_secret_5_8 = this.add.image(525, 124, "ninjacatalog", "ninjacatalog/secret_5_8");
		ninjacatalog_secret_5_8.setOrigin(0, 0);
		ninjacatalog_secret_5_8.visible = false;

		// ninjacatalog_secret_5_8_close_button
		const ninjacatalog_secret_5_8_close_button = this.add.zone(1001, 147, 46, 46);
		ninjacatalog_secret_5_8_close_button.visible = false;

		// ninjacatalog_secret_5_8_item_1233_buy_button
		const ninjacatalog_secret_5_8_item_1233_buy_button = this.add.zone(660.5, 325.5, 187, 91);
		ninjacatalog_secret_5_8_item_1233_buy_button.visible = false;

		// ninjacatalog_secret_5_8_item_4336_buy_button
		const ninjacatalog_secret_5_8_item_4336_buy_button = this.add.zone(660.5, 620.5, 187, 91);
		ninjacatalog_secret_5_8_item_4336_buy_button.visible = false;

		const pages = [
			[ninjacatalog_page_1, ninjacatalog_cover_button_1, ninjacatalog_close_button_1, ninjacatalog_next_button_1],
			[ninjacatalog_page_2, ninjacatalog_card_glow, ninjacatalog_close_button_2, ninjacatalog_cards_button_1, ninjacatalog_buy_cards_button_1, ninjacatalog_next_button_2, ninjacatalog_previous_button_1, ninjacatalog_coins_text],
			[ninjacatalog_page_3, ninjacatalog_close_button_2, ninjacatalog_next_button_2, ninjacatalog_previous_button_1, ninjacatalog_page_3_item_5040_buy_button, ninjacatalog_page_3_item_4034_buy_button, ninjacatalog_coins_text],
			[ninjacatalog_page_4, ninjacatalog_close_button_2, ninjacatalog_next_button_2, ninjacatalog_previous_button_1, ninjacatalog_page_4_item_1230_buy_button, ninjacatalog_page_4_item_4332_buy_button, ninjacatalog_page_4_item_4132_buy_button, ninjacatalog_page_4_item_5012_buy_button, ninjacatalog_page_4_secret_885_button, ninjacatalog_coins_text],
			[ninjacatalog_page_5, ninjacatalog_close_button_2, ninjacatalog_next_button_2, ninjacatalog_previous_button_1, ninjacatalog_page_5_secret_979_button, ninjacatalog_page_5_item_4337_buy_button, ninjacatalog_page_5_item_1232_buy_button, ninjacatalog_page_5_item_4335_buy_button, ninjacatalog_page_5_item_4075_buy_button, ninjacatalog_page_5_secret_887_button, ninjacatalog_coins_text],
			[ninjacatalog_page_6, ninjacatalog_close_button_2, ninjacatalog_next_button_2, ninjacatalog_previous_button_1, ninjacatalog_page_6_furniture_786_buy_button, ninjacatalog_page_6_furniture_525_buy_button, ninjacatalog_coins_text],
			[ninjacatalog_page_7, ninjacatalog_previous_button_2, ninjacatalog_close_button_3]
		];

		const secrets = {
			"4_8": [ninjacatalog_secret_overlay, ninjacatalog_secret_4_8, ninjacatalog_secret_4_8_close_button, ninjacatalog_secret_4_8_item_1231_buy_button, ninjacatalog_secret_4_8_item_4333_buy_button],
			"5_9": [ninjacatalog_secret_overlay, ninjacatalog_secret_5_9, ninjacatalog_secret_5_9_item_4334_buy_button, ninjacatalog_secret_5_9_close_button],
			"5_8": [ninjacatalog_secret_overlay, ninjacatalog_secret_5_8, ninjacatalog_secret_5_8_close_button, ninjacatalog_secret_5_8_item_1233_buy_button, ninjacatalog_secret_5_8_item_4336_buy_button]
		};

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ninjacatalog_card_glow_animation",
			"phaserAnimationKey": "ninjacatalog_card_glow_animation_play",
			"textureKey": "ninjacatalog",
			"framePrefix": "ninjacatalog/cardglow/cardglow",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		ninjacatalog_card_glow.play("ninjacatalog_card_glow_animation_play");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		ninjacatalog_overlay.setInteractive();
		ninjacatalog_secret_overlay.setInteractive();
		ninjacatalog_cover_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_close_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_next_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_close_button_2.setInteractive({ useHandCursor: true });
		ninjacatalog_cards_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_buy_cards_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_next_button_2.setInteractive({ useHandCursor: true });
		ninjacatalog_previous_button_1.setInteractive({ useHandCursor: true });
		ninjacatalog_page_3_item_5040_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_3_item_4034_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_4_item_1230_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_4_item_4332_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_4_item_4132_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_4_item_5012_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_4_secret_885_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_secret_979_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_item_4337_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_item_1232_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_item_4335_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_item_4075_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_5_secret_887_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_6_furniture_786_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_page_6_furniture_525_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_previous_button_2.setInteractive({ useHandCursor: true });
		ninjacatalog_close_button_3.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_4_8_close_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_4_8_item_1231_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_4_8_item_4333_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_5_9_item_4334_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_5_9_close_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_5_8_close_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_5_8_item_1233_buy_button.setInteractive({ useHandCursor: true });
		ninjacatalog_secret_5_8_item_4336_buy_button.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		ninjacatalog_page_3_item_5040_buy_button.on("pointerup", () => {
			// TODO: buy item 5040
			showFeatureNotAdded();
		});

		ninjacatalog_page_3_item_4034_buy_button.on("pointerup", () => {
			// TODO: buy item 4034
			showFeatureNotAdded();
		});

		ninjacatalog_page_4_item_1230_buy_button.on("pointerup", () => {
			// TODO: buy item 1230
			showFeatureNotAdded();
		});

		ninjacatalog_page_4_item_4332_buy_button.on("pointerup", () => {
			// TODO: buy item 4332
			showFeatureNotAdded();
		});

		ninjacatalog_page_4_item_4132_buy_button.on("pointerup", () => {
			// TODO: buy item 4132
			showFeatureNotAdded();
		});

		ninjacatalog_page_4_item_5012_buy_button.on("pointerup", () => {
			// TODO: buy item 5012
			showFeatureNotAdded();
		});

		ninjacatalog_page_5_item_4337_buy_button.on("pointerup", () => {
			// TODO: buy item 4337
			showFeatureNotAdded();
		});

		ninjacatalog_page_5_item_1232_buy_button.on("pointerup", () => {
			// TODO: buy item 1232
			showFeatureNotAdded();
		});

		ninjacatalog_page_5_item_4335_buy_button.on("pointerup", () => {
			// TODO: buy item 4335
			showFeatureNotAdded();
		});

		ninjacatalog_page_5_item_4075_buy_button.on("pointerup", () => {
			// TODO: buy item 4075
			showFeatureNotAdded();
		});

		ninjacatalog_page_6_furniture_786_buy_button.on("pointerup", () => {
			// TODO: buy furniture 786
		});

		ninjacatalog_page_6_furniture_525_buy_button.on("pointerup", () => {
			// TODO: buy furniture 525
		});

		ninjacatalog_secret_4_8_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalog_secret_4_8_item_1231_buy_button.on("pointerup", () => {
			// TODO: buy item 1231
			showFeatureNotAdded();
		});

		ninjacatalog_secret_4_8_item_4333_buy_button.on("pointerup", () => {
			// TODO: buy item 4333
			showFeatureNotAdded();
		});

		ninjacatalog_secret_5_9_item_4334_buy_button.on("pointerup", () => {
			// TODO: buy item 4334
			showFeatureNotAdded();
		});

		ninjacatalog_secret_5_9_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalog_secret_5_8_close_button.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		ninjacatalog_secret_5_8_item_1233_buy_button.on("pointerup", () => {
			// TODO: buy item 1233
			showFeatureNotAdded();
		});

		ninjacatalog_secret_5_8_item_4336_buy_button.on("pointerup", () => {
			// TODO: buy item 4336
			showFeatureNotAdded();
		});

		ninjacatalog_page_4_secret_885_button.on("pointerup", () => {
			showCatalogSecret(secrets, "4_885");
		});

		ninjacatalog_page_5_secret_979_button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_979");
		});

		ninjacatalog_page_5_secret_887_button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_887");
		});

		ninjacatalog_cover_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalog_close_button_1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		ninjacatalog_next_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalog_close_button_2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});

		ninjacatalog_cards_button_1.on("pointerup", () => {
			// TODO: show ninja progress cards
		});

		ninjacatalog_buy_cards_button_1.on("pointerup", () => {
			// TODO: buy power cards
		});

		ninjacatalog_next_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		ninjacatalog_previous_button_1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		ninjacatalog_previous_button_2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		ninjacatalog_close_button_3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_NINJA);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_NINJA);
	}
}
