import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "startscreen",
			paths: ["assets/start/startscreen.json"]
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
		// startBackground
		const startBackground = this.add.image(0, 0, "startscreen", "start-screen/background");
		startBackground.setOrigin(0, 0);

		// startBillboard
		const startBillboard = this.add.image(140, 35, "start-billboard");
		startBillboard.setOrigin(0, 0);

		// startPanel
		const startPanel = this.add.image(126.7, 581, "startscreen", "start-screen/panel");
		startPanel.setOrigin(0, 0);

		// startLogo
		const startLogo = this.add.image(629.2, 607, "startscreen", "start-screen/logo");
		startLogo.setOrigin(0, 0);

		// startCreatePenguin
		const startCreatePenguin = this.add.image(189.6, 714, "startscreen", "start-screen/createPenguin0001");
		startCreatePenguin.setOrigin(0, 0);

		// startCreateButton
		const startCreateButton = this.add.image(350, 786.4, "startscreen", "start-screen/button");
		startCreateButton.setOrigin(0, 0);

		// startCreateButtonOver
		const startCreateButtonOver = this.add.image(350, 786.4, "startscreen", "start-screen/buttonOver");
		startCreateButtonOver.setOrigin(0, 0);
		startCreateButtonOver.alpha = 0;

		// startCreateButtonTop
		const startCreateButtonTop = this.add.image(349, 785.4, "startscreen", "start-screen/buttonTop");
		startCreateButtonTop.setOrigin(0, 0);

		// startCreateButtonText
		const startCreateButtonText = this.add.bitmapText(526.2, 832.4, "BurbankSmallBold", "Create a Penguin", 30);
		startCreateButtonText.setOrigin(0.5, 0.5);

		// startLoginButton
		const startLoginButton = this.add.image(884, 786.4, "startscreen", "start-screen/button");
		startLoginButton.setOrigin(0, 0);

		// startLoginButtonOver
		const startLoginButtonOver = this.add.image(884, 786.4, "startscreen", "start-screen/buttonOver");
		startLoginButtonOver.setOrigin(0, 0);
		startLoginButtonOver.alpha = 0;

		// startLoginButtonTop
		const startLoginButtonTop = this.add.image(883, 785.4, "startscreen", "start-screen/buttonTop");
		startLoginButtonTop.setOrigin(0, 0);

		// startLoginButtonText
		const startLoginButtonText = this.add.bitmapText(1060.2, 832.4, "BurbankSmallBold", "Login", 30);
		startLoginButtonText.setOrigin(0.5, 0.5);

		// startLoginPenguin
		const startLoginPenguin = this.add.image(1206.3, 706.4, "startscreen", "start-screen/loginPenguin0001");
		startLoginPenguin.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		startCreateButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		startLoginButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		startCreateButton.on("pointerover", () => {
			this.tweens.add({ targets: startCreateButtonOver, alpha: 1, duration: 300, ease: "Quart.easeOut" });
			startCreatePenguin.setFrame("start-screen/createPenguin0002");
		});

		startCreateButton.on("pointerout", () => {
			this.tweens.add({ targets: startCreateButtonOver, alpha: 0, duration: 300, ease: "Quart.easeOut" });
			startCreatePenguin.setFrame("start-screen/createPenguin0001");
		});

		startCreateButton.on("pointerup", () => {
			displayLoading(SCENE_START_SCREEN, "Loading Register");
			removeLoading({
				"currentScene": SCENE_START_SCREEN,
				"goToScene": SCENE_REGISTER,
				"goToSceneText": null,
				"callback": null
			});
		});

		startLoginButton.on("pointerover", () => {
			this.tweens.add({ targets: startLoginButtonOver, alpha: 1, duration: 300, ease: "Quart.easeOut" });
			startLoginPenguin.setFrame("start-screen/loginPenguin0002");
		});

		startLoginButton.on("pointerout", () => {
			this.tweens.add({ targets: startLoginButtonOver, alpha: 0, duration: 300, ease: "Quart.easeOut" });
			startLoginPenguin.setFrame("start-screen/loginPenguin0001");
		});

		startLoginButton.on("pointerup", () => {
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
