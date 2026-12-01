import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';
import { SCENE_LOGIN, SCENE_REGISTER, SCENE_START_SCREEN } from '../sceneNames.js';

export class StartScene extends BaseScene {
	constructor() {
		super(SCENE_START_SCREEN);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "startscreen",
			paths: ["assets/start/startscreen-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "start-billboard",
			paths: ["assets/start/billboard.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.BITMAP_FONT,
			name: "BurbankSmallBold",
			paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
		});
	}

	createContent() {
		// start_background
		const start_background = this.add.image(0, 0, "startscreen", "start-screen/background");
		start_background.setOrigin(0, 0);

		// start_billboard
		const start_billboard = this.add.image(140, 35, "start-billboard");
		start_billboard.setOrigin(0, 0);

		// start_panel
		const start_panel = this.add.image(126.7, 581, "startscreen", "start-screen/panel");
		start_panel.setOrigin(0, 0);

		// start_logo
		const start_logo = this.add.image(629.2, 607, "startscreen", "start-screen/logo");
		start_logo.setOrigin(0, 0);

		// start_create_penguin
		const start_create_penguin = this.add.image(189.6, 714, "startscreen", "start-screen/createPenguin0001");
		start_create_penguin.setOrigin(0, 0);

		// start_create_button
		const start_create_button = this.add.image(350, 786.4, "startscreen", "start-screen/button");
		start_create_button.setOrigin(0, 0);

		// start_create_button_over
		const start_create_button_over = this.add.image(350, 786.4, "startscreen", "start-screen/buttonOver");
		start_create_button_over.setOrigin(0, 0);
		start_create_button_over.alpha = 0;

		// start_create_button_top
		const start_create_button_top = this.add.image(349, 785.4, "startscreen", "start-screen/buttonTop");
		start_create_button_top.setOrigin(0, 0);

		// start_create_button_text
		const start_create_button_text = this.add.bitmapText(526.2, 832.4, "BurbankSmallBold", "Create a Penguin", 30);
		start_create_button_text.setOrigin(0.5, 0.5);

		// start_login_button
		const start_login_button = this.add.image(884, 786.4, "startscreen", "start-screen/button");
		start_login_button.setOrigin(0, 0);

		// start_login_button_over
		const start_login_button_over = this.add.image(884, 786.4, "startscreen", "start-screen/buttonOver");
		start_login_button_over.setOrigin(0, 0);
		start_login_button_over.alpha = 0;

		// start_login_button_top
		const start_login_button_top = this.add.image(883, 785.4, "startscreen", "start-screen/buttonTop");
		start_login_button_top.setOrigin(0, 0);

		// start_login_button_text
		const start_login_button_text = this.add.bitmapText(1060.2, 832.4, "BurbankSmallBold", "Login", 30);
		start_login_button_text.setOrigin(0.5, 0.5);

		// start_login_penguin
		const start_login_penguin = this.add.image(1206.3, 706.4, "startscreen", "start-screen/loginPenguin0001");
		start_login_penguin.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		start_create_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		start_login_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		start_create_button.on("pointerover", () => {
			this.tweens.add({ targets: start_create_button_over, alpha: 1, duration: 300, ease: "Quart.easeOut" });
			start_create_penguin.setFrame("start-screen/createPenguin0002");
		});

		start_create_button.on("pointerout", () => {
			this.tweens.add({ targets: start_create_button_over, alpha: 0, duration: 300, ease: "Quart.easeOut" });
			start_create_penguin.setFrame("start-screen/createPenguin0001");
		});

		start_create_button.on("pointerup", () => {
			displayLoading(SCENE_START_SCREEN, "Loading Register");
			removeLoading({
				"currentScene": SCENE_START_SCREEN,
				"goToScene": SCENE_REGISTER,
				"goToSceneText": null,
				"callback": null
			});
		});

		start_login_button.on("pointerover", () => {
			this.tweens.add({ targets: start_login_button_over, alpha: 1, duration: 300, ease: "Quart.easeOut" });
			start_login_penguin.setFrame("start-screen/loginPenguin0002");
		});

		start_login_button.on("pointerout", () => {
			this.tweens.add({ targets: start_login_button_over, alpha: 0, duration: 300, ease: "Quart.easeOut" });
			start_login_penguin.setFrame("start-screen/loginPenguin0001");
		});

		start_login_button.on("pointerup", () => {
			displayLoading(SCENE_START_SCREEN, "Loading Login");
			removeLoading({
				"currentScene": SCENE_START_SCREEN,
				"goToScene": SCENE_LOGIN,
				"goToSceneText": null,
				"callback": null
			});
		});
		// All interactive events end here

		this.events.emit("scene-awake");
	}
}
