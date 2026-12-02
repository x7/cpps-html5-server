import { enableRememberMeBoxes } from '../../loginHelper.js';
import { BaseScene } from '../../../baseScene.js';
import { ASSET_TYPES } from '../../../../assets/assetTypes.js';
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_PASSWORD } from '../../../sceneNames.js';

const SLIDE_DELAY = 70 / 24 * 1000;

export class LoginSavePasswordPromptScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN_SHARED_PASSWORD);
	}

	init(data = {}) {
		data["launchScene"] = true;
		super.init(data);
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "savepassword",
			paths: ["assets/login/savepassword-pack.json"]
		});
	}

	createContent() {
		// login_save_password_blocker
		const login_save_password_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.25);
		login_save_password_blocker.setOrigin(0, 0);

		// login_save_password_illustration
		const login_save_password_illustration = this.add.image(0, 0, "savepassword", "save-password/illustration1");
		login_save_password_illustration.setOrigin(0, 0);

		// login_save_password_background_gui
		const login_save_password_background_gui = this.add.image(237.2, 109.3, "savepassword", "save-password/panel");
		login_save_password_background_gui.setOrigin(0, 0);

		// login_save_password_message
		const login_save_password_message = this.add.image(357.2, 304.3, "savepassword", "save-password/message1");
		login_save_password_message.setOrigin(0, 0);

		// login_save_password_save_password_button
		const login_save_password_save_password_button = this.add.image(318.2, 712.3, "savepassword", "save-password/button");
		login_save_password_save_password_button.setOrigin(0, 0);

		// login_save_password_dont_save_password_button
		const login_save_password_dont_save_password_button = this.add.image(639.2, 713.3, "savepassword", "save-password/button");
		login_save_password_dont_save_password_button.setOrigin(0, 0);

		// login_save_password_learn_more_button
		const login_save_password_learn_more_button = this.add.image(1015.2, 743.3, "savepassword", "save-password/learnButton");
		login_save_password_learn_more_button.setOrigin(0, 0);

		// login_save_password_exit_button
		const login_save_password_exit_button = this.add.image(1216.2, 127.3, "savepassword", "save-password/close");
		login_save_password_exit_button.setOrigin(0, 0);

		// login_save_password_labels
		const login_save_password_labels = this.add.image(365.2, 736.3, "savepassword", "save-password/labels");
		login_save_password_labels.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		login_save_password_blocker.setInteractive();
		login_save_password_save_password_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		login_save_password_dont_save_password_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		login_save_password_learn_more_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		login_save_password_exit_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		this.setupButton(login_save_password_save_password_button, "button", () => {
			enableRememberMeBoxes(this.sceneManager.get("LoginScene"));
			this.closePrompt();
		});

		this.setupButton(login_save_password_dont_save_password_button, "button", () => {
			this.closePrompt();
		});

		this.setupButton(login_save_password_learn_more_button, "learnButton", () => {
			// TODO: learn more page redirect
		});

		this.setupButton(login_save_password_exit_button, "close", () => {
			this.closePrompt();
		});
		// All interactive events end here

		const slides = [
			{ x: 291.2, y: 233.3 },
			{ x: 272.2, y: 217.3 },
			{ x: 306.2, y: 255.3 }
		];
		let idx = 0;

		const showSlide = () => {
			const slide = slides[idx];
			login_save_password_illustration.setFrame(`save-password/illustration${idx + 1}`);
			login_save_password_illustration.setPosition(slide.x, slide.y);
			login_save_password_message.setFrame(`save-password/message${idx + 1}`);
			idx = (idx + 1) % slides.length;
		};

		showSlide();
		this.time.addEvent({ delay: SLIDE_DELAY, callback: showSlide, loop: true });

		this.sceneManager.sendToTop(SCENE_LOGIN_SHARED_PASSWORD);
	}

	setupButton(button, frame, onClick) {
		button.on("pointerover", () => {
			button.setFrame(`save-password/${frame}Over`);
		});

		button.on("pointerout", () => {
			button.setFrame(`save-password/${frame}`);
		});

		button.on("pointerdown", () => {
			button.setFrame(`save-password/${frame}Down`);
		});

		button.on("pointerup", () => {
			button.setFrame(`save-password/${frame}Over`);
			onClick();
		});
	}

	closePrompt() {
		this.sceneManager.resume(SCENE_LOGIN);
		this.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
	}
}
