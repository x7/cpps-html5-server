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

		// lighthousecatalog_overlay
		const lighthousecatalog_overlay = this.add.rectangle(0, 0, 1520, 960, 0x323232, 0.4);
		lighthousecatalog_overlay.setOrigin(0, 0);

		// lighthousecatalog_cover
		const lighthousecatalog_cover = this.add.image(433, 26, "lighthousecatalog", "lighthousecatalog/page1");
		lighthousecatalog_cover.setOrigin(0, 0);

		// lighthousecatalog_page_one
		const lighthousecatalog_page_one = this.add.image(39, 26, "lighthousecatalog", "lighthousecatalog/page2");
		lighthousecatalog_page_one.setOrigin(0, 0);
		lighthousecatalog_page_one.visible = false;

		// lighthousecatalog_page_two
		const lighthousecatalog_page_two = this.add.image(39, 26, "lighthousecatalog", "lighthousecatalog/page3");
		lighthousecatalog_page_two.setOrigin(0, 0);
		lighthousecatalog_page_two.visible = false;

		// lighthousecatalog_back_cover
		const lighthousecatalog_back_cover = this.add.image(422, 30, "lighthousecatalog", "lighthousecatalog/page4");
		lighthousecatalog_back_cover.setOrigin(0, 0);
		lighthousecatalog_back_cover.visible = false;

		// lighthousecatalog_tuba_buy_button
		const lighthousecatalog_tuba_buy_button = this.add.image(184, 157, "lighthousecatalog", "lighthousecatalog/tubaBuy");
		lighthousecatalog_tuba_buy_button.setOrigin(0, 0);
		lighthousecatalog_tuba_buy_button.visible = false;

		// lighthousecatalog_red_guitar_buy_button
		const lighthousecatalog_red_guitar_buy_button = this.add.image(180, 413, "lighthousecatalog", "lighthousecatalog/redGuitarBuy");
		lighthousecatalog_red_guitar_buy_button.setOrigin(0, 0);
		lighthousecatalog_red_guitar_buy_button.visible = false;

		// lighthousecatalog_blue_guitar_buy_button
		const lighthousecatalog_blue_guitar_buy_button = this.add.image(350, 647, "lighthousecatalog", "lighthousecatalog/blueGuitarBuy");
		lighthousecatalog_blue_guitar_buy_button.setOrigin(0, 0);
		lighthousecatalog_blue_guitar_buy_button.visible = false;

		// lighthousecatalog_blue_bass_buy_button
		const lighthousecatalog_blue_bass_buy_button = this.add.image(242, 197, "lighthousecatalog", "lighthousecatalog/blueBassBuy");
		lighthousecatalog_blue_bass_buy_button.setOrigin(0, 0);
		lighthousecatalog_blue_bass_buy_button.visible = false;

		// lighthousecatalog_keytar_buy_button
		const lighthousecatalog_keytar_buy_button = this.add.image(776, 157, "lighthousecatalog", "lighthousecatalog/keytarBuy");
		lighthousecatalog_keytar_buy_button.setOrigin(0, 0);
		lighthousecatalog_keytar_buy_button.visible = false;

		// lighthousecatalog_drumsticks_buy_button
		const lighthousecatalog_drumsticks_buy_button = this.add.image(988, 189, "lighthousecatalog", "lighthousecatalog/drumsticksBuy");
		lighthousecatalog_drumsticks_buy_button.setOrigin(0, 0);
		lighthousecatalog_drumsticks_buy_button.visible = false;

		// lighthousecatalog_snare_drum_buy_button
		const lighthousecatalog_snare_drum_buy_button = this.add.image(1184, 121, "lighthousecatalog", "lighthousecatalog/snareDrumBuy");
		lighthousecatalog_snare_drum_buy_button.setOrigin(0, 0);
		lighthousecatalog_snare_drum_buy_button.visible = false;

		// lighthousecatalog_trumpet_buy_button
		const lighthousecatalog_trumpet_buy_button = this.add.image(1066, 399, "lighthousecatalog", "lighthousecatalog/trumpetBuy");
		lighthousecatalog_trumpet_buy_button.setOrigin(0, 0);
		lighthousecatalog_trumpet_buy_button.visible = false;

		// lighthousecatalog_orange_guitar_buy_button
		const lighthousecatalog_orange_guitar_buy_button = this.add.image(404, 745, "lighthousecatalog", "lighthousecatalog/orangeGuitarBuy");
		lighthousecatalog_orange_guitar_buy_button.setOrigin(0, 0);
		lighthousecatalog_orange_guitar_buy_button.visible = false;

		// lighthousecatalog_acoustic_guitar_buy_button
		const lighthousecatalog_acoustic_guitar_buy_button = this.add.image(988, 735, "lighthousecatalog", "lighthousecatalog/acousticGuitarBuy");
		lighthousecatalog_acoustic_guitar_buy_button.setOrigin(0, 0);
		lighthousecatalog_acoustic_guitar_buy_button.visible = false;

		// lighthousecatalog_microphone_secret_button
		const lighthousecatalog_microphone_secret_button = this.add.zone(480, 135, 100, 104);
		lighthousecatalog_microphone_secret_button.visible = false;

		// lighthousecatalog_violin_secret_button
		const lighthousecatalog_violin_secret_button = this.add.zone(606, 107, 100, 104);
		lighthousecatalog_violin_secret_button.visible = false;

		// lighthousecatalog_cover_next_button
		const lighthousecatalog_cover_next_button = this.add.image(1032, 655, "lighthousecatalog", "lighthousecatalog/nextPage");
		lighthousecatalog_cover_next_button.setOrigin(0, 0);

		// lighthousecatalog_cover_close_button
		const lighthousecatalog_cover_close_button = this.add.image(1095, 20, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalog_cover_close_button.setOrigin(0, 0);

		// lighthousecatalog_next_button
		const lighthousecatalog_next_button = this.add.image(1352, 656, "lighthousecatalog", "lighthousecatalog/nextPage");
		lighthousecatalog_next_button.setOrigin(0, 0);
		lighthousecatalog_next_button.visible = false;

		// lighthousecatalog_previous_button
		const lighthousecatalog_previous_button = this.add.image(74, 655, "lighthousecatalog", "lighthousecatalog/previousPage");
		lighthousecatalog_previous_button.setOrigin(0, 0);
		lighthousecatalog_previous_button.visible = false;

		// lighthousecatalog_close_button
		const lighthousecatalog_close_button = this.add.image(1407, 18, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalog_close_button.setOrigin(0, 0);
		lighthousecatalog_close_button.visible = false;

		// lighthousecatalog_back_cover_previous_button
		const lighthousecatalog_back_cover_previous_button = this.add.image(461, 659, "lighthousecatalog", "lighthousecatalog/previousPage");
		lighthousecatalog_back_cover_previous_button.setOrigin(0, 0);
		lighthousecatalog_back_cover_previous_button.visible = false;

		// lighthousecatalog_back_cover_close_button
		const lighthousecatalog_back_cover_close_button = this.add.image(1117, 40, "lighthousecatalog", "lighthousecatalog/close");
		lighthousecatalog_back_cover_close_button.setOrigin(0, 0);
		lighthousecatalog_back_cover_close_button.visible = false;

		// lighthousecatalog_coins
		const lighthousecatalog_coins = this.add.image(776, 832, "lighthousecatalog", "lighthousecatalog/coins");
		lighthousecatalog_coins.setOrigin(0, 0);
		lighthousecatalog_coins.visible = false;

		// lighthousecatalog_coins_text
		const lighthousecatalog_coins_text = this.add.text(881, 888, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#332611",
			align: "center"
		});
		lighthousecatalog_coins_text.setOrigin(0.5, 0.5);
		lighthousecatalog_coins_text.angle = -6.4;
		lighthousecatalog_coins_text.visible = false;

		// lighthousecatalog_secret_overlay
		const lighthousecatalog_secret_overlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		lighthousecatalog_secret_overlay.setOrigin(0, 0);
		lighthousecatalog_secret_overlay.visible = false;

		// lighthousecatalog_secret_violin
		const lighthousecatalog_secret_violin = this.add.image(508, 179, "lighthousecatalog", "lighthousecatalog/secretViolin");
		lighthousecatalog_secret_violin.setOrigin(0, 0);
		lighthousecatalog_secret_violin.visible = false;

		// lighthousecatalog_secret_microphone
		const lighthousecatalog_secret_microphone = this.add.image(508, 179, "lighthousecatalog", "lighthousecatalog/secretMicrophone");
		lighthousecatalog_secret_microphone.setOrigin(0, 0);
		lighthousecatalog_secret_microphone.visible = false;

		// lighthousecatalog_violin_buy_button
		const lighthousecatalog_violin_buy_button = this.add.image(697, 573, "lighthousecatalog", "lighthousecatalog/violinBuy");
		lighthousecatalog_violin_buy_button.setOrigin(0, 0);
		lighthousecatalog_violin_buy_button.visible = false;

		// lighthousecatalog_microphone_buy_button
		const lighthousecatalog_microphone_buy_button = this.add.image(689, 575, "lighthousecatalog", "lighthousecatalog/microphoneBuy");
		lighthousecatalog_microphone_buy_button.setOrigin(0, 0);
		lighthousecatalog_microphone_buy_button.visible = false;

		// lighthousecatalog_secret_close_button
		const lighthousecatalog_secret_close_button = this.add.image(994, 170, "lighthousecatalog", "lighthousecatalog/secretClose");
		lighthousecatalog_secret_close_button.setOrigin(0, 0);
		lighthousecatalog_secret_close_button.visible = false;

		const pages = [
			[lighthousecatalog_cover, lighthousecatalog_cover_next_button, lighthousecatalog_cover_close_button],
			[lighthousecatalog_page_one, lighthousecatalog_tuba_buy_button, lighthousecatalog_red_guitar_buy_button, lighthousecatalog_blue_guitar_buy_button, lighthousecatalog_microphone_secret_button, lighthousecatalog_next_button, lighthousecatalog_previous_button, lighthousecatalog_close_button, lighthousecatalog_coins, lighthousecatalog_coins_text],
			[lighthousecatalog_page_two, lighthousecatalog_blue_bass_buy_button, lighthousecatalog_keytar_buy_button, lighthousecatalog_drumsticks_buy_button, lighthousecatalog_snare_drum_buy_button, lighthousecatalog_trumpet_buy_button, lighthousecatalog_orange_guitar_buy_button, lighthousecatalog_acoustic_guitar_buy_button, lighthousecatalog_violin_secret_button, lighthousecatalog_next_button, lighthousecatalog_previous_button, lighthousecatalog_close_button, lighthousecatalog_coins, lighthousecatalog_coins_text],
			[lighthousecatalog_back_cover, lighthousecatalog_back_cover_previous_button, lighthousecatalog_back_cover_close_button]
		];

		const violinSecret = [lighthousecatalog_secret_overlay, lighthousecatalog_secret_violin, lighthousecatalog_violin_buy_button, lighthousecatalog_secret_close_button];
		const microphoneSecret = [lighthousecatalog_secret_overlay, lighthousecatalog_secret_microphone, lighthousecatalog_microphone_buy_button, lighthousecatalog_secret_close_button];

		// Setting all interactives sprites starts here
		lighthousecatalog_overlay.setInteractive();
		lighthousecatalog_tuba_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_red_guitar_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_blue_guitar_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_blue_bass_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_keytar_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_drumsticks_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_snare_drum_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_trumpet_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_orange_guitar_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_acoustic_guitar_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_microphone_secret_button.setInteractive({ useHandCursor: true });
		lighthousecatalog_violin_secret_button.setInteractive({ useHandCursor: true });
		lighthousecatalog_cover_next_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_cover_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_next_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_previous_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_back_cover_previous_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_back_cover_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_secret_overlay.setInteractive();
		lighthousecatalog_violin_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_microphone_buy_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthousecatalog_secret_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		lighthousecatalog_tuba_buy_button.on("pointerup", () => {
			// TODO: buy item 293 (tuba)
			showFeatureNotAdded();
		});

		lighthousecatalog_red_guitar_buy_button.on("pointerup", () => {
			// TODO: buy item 233 (red electric guitar)
			showFeatureNotAdded();
		});

		lighthousecatalog_blue_guitar_buy_button.on("pointerup", () => {
			// TODO: buy item 5063 (blue electric guitar)
			showFeatureNotAdded();
		});

		lighthousecatalog_blue_bass_buy_button.on("pointerup", () => {
			// TODO: buy item 729 (blue electric bass)
			showFeatureNotAdded();
		});

		lighthousecatalog_keytar_buy_button.on("pointerup", () => {
			// TODO: buy item 5066 (green keytar)
			showFeatureNotAdded();
		});

		lighthousecatalog_drumsticks_buy_button.on("pointerup", () => {
			// TODO: buy item 340 (drumsticks)
			showFeatureNotAdded();
		});

		lighthousecatalog_snare_drum_buy_button.on("pointerup", () => {
			// TODO: buy item 180 (snare drum)
			showFeatureNotAdded();
		});

		lighthousecatalog_trumpet_buy_button.on("pointerup", () => {
			// TODO: buy item 5014 (trumpet)
			showFeatureNotAdded();
		});

		lighthousecatalog_orange_guitar_buy_button.on("pointerup", () => {
			// TODO: buy item 5064 (orange double necked guitar)
			showFeatureNotAdded();
		});

		lighthousecatalog_acoustic_guitar_buy_button.on("pointerup", () => {
			// TODO: buy item 234 (acoustic guitar)
			showFeatureNotAdded();
		});

		lighthousecatalog_violin_buy_button.on("pointerup", () => {
			// TODO: buy item 343 (violin)
			showFeatureNotAdded();
		});

		lighthousecatalog_microphone_buy_button.on("pointerup", () => {
			// TODO: buy item 732 (microphone)
			showFeatureNotAdded();
		});

		lighthousecatalog_cover_next_button.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		lighthousecatalog_next_button.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		lighthousecatalog_previous_button.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		lighthousecatalog_back_cover_previous_button.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		lighthousecatalog_violin_secret_button.on("pointerup", () => {
			for(const object of violinSecret) {
				object.visible = true;
			}
		});

		lighthousecatalog_microphone_secret_button.on("pointerup", () => {
			for(const object of microphoneSecret) {
				object.visible = true;
			}
		});

		lighthousecatalog_secret_overlay.on("pointerup", () => {
			for(const object of [...violinSecret, ...microphoneSecret]) {
				object.visible = false;
			}
		});

		lighthousecatalog_secret_close_button.on("pointerup", () => {
			for(const object of [...violinSecret, ...microphoneSecret]) {
				object.visible = false;
			}
		});

		lighthousecatalog_cover_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthousecatalog_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthousecatalog_back_cover_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_LIGHTHOUSE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_LIGHTHOUSE);
	}
}
