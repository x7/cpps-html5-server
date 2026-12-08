import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates, addHoverAnimation } from '../../../../shared/game/scenes/buttonHelper.js';
import { showFirstView, showNewPlayer, forgetPenguin, dropSavedToken } from '../../../../shared/game/login/savedPenguinViews.js';
import { login, goToStart, SAVED_CLIENT } from './loginHelper.js';
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_DEVICE, SCENE_REGISTER } from '../sceneNames.js';
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';

export class LoginScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN);
	}

	init(data) {
		super.init(data)
		this.username = null;
		this.password = null;
		this.rememberMeComputer = false;
		this.rememberMyPassword = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "loginscreen",
			paths: ["assets/login/loginscreen.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "saved",
			paths: ["assets/login/saved/saved.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCComicrazyBoldItal",
			paths: ["assets/fonts/cpCCComicrazyBoldItal.ttf"]
		});
	}

	async createContent() {
		// loginBackground
		const loginBackground = this.add.image(0, 0, "loginscreen", "login-screen/background");
		loginBackground.setOrigin(0, 0);

		// loginForgotPasswordHover
		const loginForgotPasswordHover = this.add.image(538.9, 551.6, "loginscreen", "login-screen/linkOver");
		loginForgotPasswordHover.setOrigin(0, 0);
		loginForgotPasswordHover.alpha = 0.001;

		// loginCreatePenguinHover
		const loginCreatePenguinHover = this.add.image(453.7, 624, "loginscreen", "login-screen/createOver");
		loginCreatePenguinHover.setOrigin(0, 0);
		loginCreatePenguinHover.alpha = 0.001;

		// loginBackButtonHover
		const loginBackButtonHover = this.add.image(538.9, 840.9, "loginscreen", "login-screen/linkOver");
		loginBackButtonHover.setOrigin(0, 0);
		loginBackButtonHover.alpha = 0.001;

		// loginLoginButton
		const loginLoginButton = this.add.image(604.5, 417.6, "loginscreen", "login-screen/button");
		loginLoginButton.setOrigin(0, 0);

		// loginStatic
		const loginStatic = this.add.image(260, 160, "loginscreen", "login-screen/static");
		loginStatic.setOrigin(0, 0);

		// loginBackText
		const loginBackText = this.add.image(614, 858.9, "loginscreen", "login-screen/backText");
		loginBackText.setOrigin(0, 0);

		// loginNewPlayer
		const loginNewPlayer = this.add.container(0, 0, [loginForgotPasswordHover, loginCreatePenguinHover, loginBackButtonHover, loginLoginButton, loginStatic, loginBackText]);

		// loginSelectionCards
		const loginSelectionCards = this.add.container(0, 0);

		// loginSelectionDifferentOver
		const loginSelectionDifferentOver = this.add.sprite(434, 834, "saved", "saved/differentOver0001");
		loginSelectionDifferentOver.setOrigin(0, 0);
		loginSelectionDifferentOver.visible = false;

		// loginSelectionDifferentText
		const loginSelectionDifferentText = this.add.image(558, 862, "saved", "saved/differentText");
		loginSelectionDifferentText.setOrigin(0, 0);

		// loginSelectionDifferentHit
		const loginSelectionDifferentHit = this.add.zone(446.9, 838.8, 632, 72);
		loginSelectionDifferentHit.setOrigin(0, 0);

		// loginSelection
		const loginSelection = this.add.container(0, 0, [loginSelectionCards, loginSelectionDifferentOver, loginSelectionDifferentText, loginSelectionDifferentHit]);
		loginSelection.visible = false;

		// loginPlayerFrame
		const loginPlayerFrame = this.add.image(236, 90, "saved", "saved/loginCard");
		loginPlayerFrame.setOrigin(0, 0);

		// loginPlayerCard
		const loginPlayerCard = this.add.container(0, 0);

		// loginPlayerSignIn
		const loginPlayerSignIn = this.add.image(781, 431, "saved", "saved/signIn");
		loginPlayerSignIn.setOrigin(0, 0);

		// loginPlayerForgotOver
		const loginPlayerForgotOver = this.add.sprite(641, 561, "saved", "saved/linkOver0001");
		loginPlayerForgotOver.setOrigin(0, 0);
		loginPlayerForgotOver.visible = false;

		// loginPlayerRemoveOver
		const loginPlayerRemoveOver = this.add.sprite(641, 621, "saved", "saved/linkOver0001");
		loginPlayerRemoveOver.setOrigin(0, 0);
		loginPlayerRemoveOver.visible = false;

		// loginPlayerDifferentOver
		const loginPlayerDifferentOver = this.add.sprite(432, 835, "saved", "saved/loginDifferentOver0001");
		loginPlayerDifferentOver.setOrigin(0, 0);
		loginPlayerDifferentOver.visible = false;

		// loginPlayerStatic
		const loginPlayerStatic = this.add.image(561, 170, "saved", "saved/loginStatic");
		loginPlayerStatic.setOrigin(0, 0);

		// loginPlayerForgotHit
		const loginPlayerForgotHit = this.add.zone(645.5, 564.9, 632, 72);
		loginPlayerForgotHit.setOrigin(0, 0);

		// loginPlayerRemoveHit
		const loginPlayerRemoveHit = this.add.zone(645.5, 624.9, 632, 72);
		loginPlayerRemoveHit.setOrigin(0, 0);

		// loginPlayerDifferentHit
		const loginPlayerDifferentHit = this.add.zone(444.9, 838.9, 632, 72);
		loginPlayerDifferentHit.setOrigin(0, 0);

		// loginPlayer
		const loginPlayer = this.add.container(0, 0, [loginPlayerFrame, loginPlayerCard, loginPlayerSignIn, loginPlayerForgotOver, loginPlayerRemoveOver, loginPlayerDifferentOver, loginPlayerStatic, loginPlayerForgotHit, loginPlayerRemoveHit, loginPlayerDifferentHit]);
		loginPlayer.visible = false;

		// loginRememberMeComputerCheckbox
		const loginRememberMeComputerCheckbox = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkbox");
		loginRememberMeComputerCheckbox.setOrigin(0, 0);

		// loginRememberMeComputerCheckboxTicked
		const loginRememberMeComputerCheckboxTicked = this.add.image(544.5, 278.4, "loginscreen", "login-screen/checkboxChecked");
		loginRememberMeComputerCheckboxTicked.setOrigin(0, 0);
		loginRememberMeComputerCheckboxTicked.visible = false;

		// loginRememberPasswordCheckbox
		const loginRememberPasswordCheckbox = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkbox");
		loginRememberPasswordCheckbox.setOrigin(0, 0);

		// loginRememberPasswordCheckboxTicked
		const loginRememberPasswordCheckboxTicked = this.add.image(544.5, 334.4, "loginscreen", "login-screen/checkboxChecked");
		loginRememberPasswordCheckboxTicked.setOrigin(0, 0);
		loginRememberPasswordCheckboxTicked.visible = false;

		// Dom elements start here
		const inputStyle = `
			box-sizing: border-box;
			width: 400px;
			height: 46px;
			font-size: 40px;
			line-height: 46px;
			border: none;
			padding: 0 4px;
			font-family: cpBurbankSmall, Arial, sans-serif;
			background: transparent;
			color: #000000;
			caret-color: #000000;
			outline: none;
			box-shadow: none;
		`;

		this.penguinInput = this.add.dom(833, 186.4, 'input', inputStyle);
		this.penguinInput.id = 'loginPenguinUsernameInput'
		this.penguinInput.node.type = 'text';
		this.penguinInput.node.autocomplete = 'off';
		this.penguinInput.node.spellcheck = false;
		this.penguinInput.node.maxLength = 12;

		this.passwordInput = this.add.dom(833, 246.4, 'input', inputStyle);
		this.passwordInput.id = 'loginPasswordInput'
		this.passwordInput.node.type = 'text';
		this.passwordInput.node.autocomplete = 'off';
		this.passwordInput.node.spellcheck = false;
		this.passwordInput.node.maxLength = 32;
		this.passwordInput.node.style.setProperty('-webkit-textfield-decoration-container', 'none');
		this.passwordInput.node.style.setProperty('::-ms-reveal', 'display:none');
		this.passwordInput.node.style.setProperty('::-ms-clear', 'display:none');
		// Dom elements end here

		// Dom elements events start here
		this.penguinInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter" || event.key == "Tab") {
				event.preventDefault();
				this.passwordInput.node.focus();
			}
		});

		this.passwordInput.node.addEventListener("keydown", async (event) => {
			if(event.key == "Tab") {
				event.preventDefault();
				this.penguinInput.node.focus();
				return;
			}

			if(event.key == "Enter") {
				event.preventDefault();
				await login({ username: this.username, password: this.password, scene: this });
			}
		});

		this.penguinInput.node.addEventListener("input", (event) => {
			const input = event.target.value;
			this.username = input;
		});

		this.passwordInput.node.addEventListener("beforeinput", () => {
			dropSavedToken(this, SAVED_CLIENT);
		});

		this.hiddenPassword = "";
		this.passwordInput.node.addEventListener("input", (event) => {
			const input = event.target.value;
			const inputType = event.inputType;

			if(input.length == 0) {
				this.password = "";
				return;
			}

			if(input.length > 1) {
				if(inputType == "insertText") {
					const lastCharacter = input.split('')[input.length - 1];
					this.password = this.password + lastCharacter;
				} else {
					this.password = this.password.slice(0, -1)
				}
			} else {
				this.password = input;
			}

			if(input.length < this.hiddenPassword.length) {
				this.hiddenPassword = this.hiddenPassword.slice(0, input.length);
			}

			if(input.length > this.hiddenPassword.length) {
				this.hiddenPassword += "*".repeat(input.length - this.hiddenPassword.length);
			}

			this.passwordInput.node.value = this.hiddenPassword;
		});
		// Dom elements events end here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_saved_link_over",
			"phaserAnimationKey": "login_saved_link_over_play",
			"textureKey": "saved",
			"framePrefix": "saved/linkOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_saved_different_over",
			"phaserAnimationKey": "login_saved_different_over_play",
			"textureKey": "saved",
			"framePrefix": "saved/differentOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_saved_login_different_over",
			"phaserAnimationKey": "login_saved_login_different_over_play",
			"textureKey": "saved",
			"framePrefix": "saved/loginDifferentOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});
		// Creating animations ends here

		// Setting global instances start here
		this.login_remember_me_computer_checkbox_ticked = loginRememberMeComputerCheckboxTicked;
		this.login_remember_password_checkbox_ticked = loginRememberPasswordCheckboxTicked;
		this.rememberMeChecks = [loginRememberMeComputerCheckbox, loginRememberMeComputerCheckboxTicked];
		this.rememberPasswordChecks = [loginRememberPasswordCheckbox, loginRememberPasswordCheckboxTicked];
		this.loginViews = { newPlayer: loginNewPlayer, selection: loginSelection, player: loginPlayer };
		this.selectionCards = loginSelectionCards;
		this.playerCard = loginPlayerCard;
		// Setting global instances end here

		// Setting all interactives sprites starts here
		loginForgotPasswordHover.setInteractive({ useHandCursor: true });
		loginCreatePenguinHover.setInteractive({ useHandCursor: true });
		loginBackButtonHover.setInteractive({ useHandCursor: true });
		loginLoginButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginRememberMeComputerCheckbox.setInteractive({ useHandCursor: true });
		loginRememberPasswordCheckbox.setInteractive({ useHandCursor: true });
		this.login_remember_me_computer_checkbox_ticked.setInteractive({ useHandCursor: true });
		this.login_remember_password_checkbox_ticked.setInteractive({ useHandCursor: true });
		loginSelectionDifferentHit.setInteractive({ useHandCursor: true });
		loginPlayerSignIn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginPlayerForgotHit.setInteractive({ useHandCursor: true });
		loginPlayerRemoveHit.setInteractive({ useHandCursor: true });
		loginPlayerDifferentHit.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		loginForgotPasswordHover.on("pointerover", () => {
			loginForgotPasswordHover.alpha = 1;
		});

		loginForgotPasswordHover.on("pointerout", () => {
			loginForgotPasswordHover.alpha = 0.001;
		});

		loginCreatePenguinHover.on("pointerover", () => {
			loginCreatePenguinHover.alpha = 1;
		});

		loginCreatePenguinHover.on("pointerout", () => {
			loginCreatePenguinHover.alpha = 0.001;
		});

		loginCreatePenguinHover.on("pointerup", () => {
			displayLoading(SCENE_LOGIN, "Loading Register");
			removeLoading({
				currentScene: SCENE_LOGIN,
				goToScene: SCENE_REGISTER,
				goToSceneText: null,
				callback: null
			});
		});

		loginBackButtonHover.on("pointerover", () => {
			loginBackButtonHover.alpha = 1;
		});

		loginBackButtonHover.on("pointerout", () => {
			loginBackButtonHover.alpha = 0.001;
		});

		loginBackButtonHover.on("pointerup", () => {
			goToStart();
		});

		loginLoginButton.on("pointerover", () => {
			loginLoginButton.setFrame("login-screen/buttonOver");
		});

		loginLoginButton.on("pointerout", () => {
			loginLoginButton.setFrame("login-screen/button");
		});

		loginLoginButton.on("pointerdown", () => {
			loginLoginButton.setFrame("login-screen/buttonDown");
		});

		loginLoginButton.on("pointerup", async () => {
			loginLoginButton.setFrame("login-screen/buttonOver");
			await login({ username: this.username, password: this.password, scene: this });
		});

		loginRememberMeComputerCheckbox.on("pointerdown", () => {
			loginRememberMeComputerCheckbox.visible = false;
			this.login_remember_me_computer_checkbox_ticked.visible = true;
		});

		this.login_remember_me_computer_checkbox_ticked.on("pointerdown", () => {
			loginRememberMeComputerCheckbox.visible = true;
			this.login_remember_me_computer_checkbox_ticked.visible = false;
		});

		loginRememberPasswordCheckbox.on("pointerdown", () => {
			this.sceneManager.pause(SCENE_LOGIN);
			this.sceneManager.launch(SCENE_LOGIN_SHARED_DEVICE);
		});

		this.login_remember_password_checkbox_ticked.on("pointerdown", () => {
			loginRememberPasswordCheckbox.visible = true;
			this.login_remember_password_checkbox_ticked.visible = false;
		});

		addButtonStates(loginPlayerSignIn, "saved/signIn");
		addHoverAnimation(loginSelectionDifferentHit, loginSelectionDifferentOver, "login_saved_different_over_play");
		addHoverAnimation(loginPlayerForgotHit, loginPlayerForgotOver, "login_saved_link_over_play");
		addHoverAnimation(loginPlayerRemoveHit, loginPlayerRemoveOver, "login_saved_link_over_play");
		addHoverAnimation(loginPlayerDifferentHit, loginPlayerDifferentOver, "login_saved_login_different_over_play");

		loginSelectionDifferentHit.on("pointerup", () => {
			showNewPlayer(this, SAVED_CLIENT);
		});

		loginPlayerSignIn.on("pointerup", async () => {
			await login({ username: this.username, password: this.password, scene: this });
		});

		loginPlayerForgotHit.on("pointerup", () => {
			// TODO: open the forgot password page
		});

		loginPlayerRemoveHit.on("pointerup", () => {
			forgetPenguin(this, SAVED_CLIENT);
		});

		loginPlayerDifferentHit.on("pointerup", () => {
			showNewPlayer(this, SAVED_CLIENT);
		});
		// All interactive events end here

		showFirstView(this, SAVED_CLIENT);

		this.events.on('resume', this.resume, this);
		this.events.once('shutdown', this.shutdown, this);
	}

	resume() {
		this.game.domContainer.style.display = 'block';
	}

	shutdown() {
		this.penguinInput.destroy();
		this.passwordInput.destroy();
	}
}
