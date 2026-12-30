import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates, addHoverAnimation } from '../../../../shared/game/scenes/buttonHelper.js';
import { restrictInput } from '../inputHelper.js';
import { loadScene } from '../loading/loadingHelper.js';
import { setCheckbox, toggleRememberMe, toggleRememberPassword, showPrompt, savePassword, submitLogin, openForgotPassword, SAVED_CLIENT } from './loginHelper.js';
import { showFirstView, showNewPlayer, forgetPenguin, dropSavedToken } from '../../../../shared/game/login/savedPenguinViews.js';
import { SCENE_CREATE, SCENE_LOGIN, SCENE_START_SCREEN } from '../sceneNames.js';
import { openSafetyPage } from '../../../../shared/game/sitePages.js';

export class LoginScene extends BaseScene {
	constructor() {
		super(SCENE_LOGIN);
	}

	init(data) {
		super.init(data);

		this.redemption = data.redemption == true;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "login",
			paths: ["assets/login/login.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "saved",
			paths: ["assets/login/saved/saved.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "loginRedemption",
			paths: ["assets/login/redemption/redemption.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpCCFaceFrontBoldItalic",
			paths: ["assets/fonts/cpCCFaceFrontBoldItalic.ttf"]
		});
	}

	createContent() {
		// loginBackground
		const loginBackground = this.add.image(0, 0, "login", "login/background");
		loginBackground.setOrigin(0, 0);

		// loginPage
		const loginPage = this.add.image(448, 99, "login", "login/page");
		loginPage.setOrigin(0, 0);

		// loginCreateAccountOver
		const loginCreateAccountOver = this.add.sprite(453, 574, "login", "login/createAccountOver0001");
		loginCreateAccountOver.setOrigin(0, 0);
		loginCreateAccountOver.visible = false;

		// loginForgotOver
		const loginForgotOver = this.add.sprite(539, 491, "login", "login/forgotOver0001");
		loginForgotOver.setOrigin(0, 0);
		loginForgotOver.visible = false;

		// loginBackOver
		const loginBackOver = this.add.sprite(539, 761, "login", "login/backOver0001");
		loginBackOver.setOrigin(0, 0);
		loginBackOver.visible = false;

		// loginButton
		const loginButton = this.add.image(604, 357, "login", "login/loginButton");
		loginButton.setOrigin(0, 0);

		// loginLabels
		const loginLabels = this.add.image(577, 395, "login", "login/labels");
		loginLabels.setOrigin(0, 0);

		// loginCreateAccountHit
		const loginCreateAccountHit = this.add.zone(459.2, 582, 609.4, 144);
		loginCreateAccountHit.setOrigin(0, 0);

		// loginForgotHit
		const loginForgotHit = this.add.zone(542.9, 495.6, 432, 72);
		loginForgotHit.setOrigin(0, 0);

		// loginBackHit
		const loginBackHit = this.add.zone(542.9, 764.9, 432, 72);
		loginBackHit.setOrigin(0, 0);

		// loginRedemptionTitle
		const loginRedemptionTitle = this.add.image(503, 40, "loginRedemption", "login/redemptionTitle");
		loginRedemptionTitle.setOrigin(0, 0);
		loginRedemptionTitle.visible = this.redemption;

		// loginNewPlayer
		const loginNewPlayer = this.add.container(0, 0, [loginPage, loginCreateAccountOver, loginForgotOver, loginBackOver, loginButton, loginLabels, loginCreateAccountHit, loginForgotHit, loginBackHit, loginRedemptionTitle]);

		// loginSelectionCards
		const loginSelectionCards = this.add.container(0, 0);

		// loginSelectionDifferentOver
		const loginSelectionDifferentOver = this.add.sprite(434, 834, "saved", "saved/differentOver0001");
		loginSelectionDifferentOver.setOrigin(0, 0);
		loginSelectionDifferentOver.visible = false;

		// loginSelectionDifferentText
		const loginSelectionDifferentText = this.add.image(605, 862, "saved", "saved/differentText");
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
		const loginPlayerForgotOver = this.add.sprite(741, 561, "saved", "saved/linkOver0001");
		loginPlayerForgotOver.setOrigin(0, 0);
		loginPlayerForgotOver.visible = false;

		// loginPlayerRemoveOver
		const loginPlayerRemoveOver = this.add.sprite(741, 621, "saved", "saved/linkOver0001");
		loginPlayerRemoveOver.setOrigin(0, 0);
		loginPlayerRemoveOver.visible = false;

		// loginPlayerDifferentOver
		const loginPlayerDifferentOver = this.add.sprite(432, 835, "saved", "saved/loginDifferentOver0001");
		loginPlayerDifferentOver.setOrigin(0, 0);
		loginPlayerDifferentOver.visible = false;

		// loginPlayerStatic
		const loginPlayerStatic = this.add.image(605, 169, "saved", "saved/loginStatic");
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

		// loginRedemptionBadge
		const loginRedemptionBadge = this.add.image(27, 33, "loginRedemption", "login/redemptionBadge");
		loginRedemptionBadge.setOrigin(0, 0);
		loginRedemptionBadge.visible = this.redemption;

		// loginRememberMeCheckbox
		const loginRememberMeCheckbox = this.add.image(544, 218, "login", "login/checkbox");
		loginRememberMeCheckbox.setOrigin(0, 0);

		// loginRememberPasswordCheckbox
		const loginRememberPasswordCheckbox = this.add.image(544, 274, "login", "login/checkbox");
		loginRememberPasswordCheckbox.setOrigin(0, 0);

		// loginPublicBlocker
		const loginPublicBlocker = this.add.image(0, 0, "login", "login/blocker");
		loginPublicBlocker.setOrigin(0, 0);

		// loginPublicBox
		const loginPublicBox = this.add.image(398, 272, "login", "login/publicBox");
		loginPublicBox.setOrigin(0, 0);

		// loginPublicYes
		const loginPublicYes = this.add.image(509, 527, "login", "login/publicYes");
		loginPublicYes.setOrigin(0, 0);

		// loginPublicNo
		const loginPublicNo = this.add.image(789, 527, "login", "login/publicNo");
		loginPublicNo.setOrigin(0, 0);

		// loginPublicLabels
		const loginPublicLabels = this.add.image(599, 355, "login", "login/publicLabels");
		loginPublicLabels.setOrigin(0, 0);

		// loginPublicPrompt
		const loginPublicPrompt = this.add.container(0, 0, [loginPublicBlocker, loginPublicBox, loginPublicYes, loginPublicNo, loginPublicLabels]);
		loginPublicPrompt.visible = false;

		// loginSaveBlocker
		const loginSaveBlocker = this.add.image(0, 0, "login", "login/saveBlocker");
		loginSaveBlocker.setOrigin(0, 0);

		// loginSaveBox
		const loginSaveBox = this.add.sprite(230, 98, "login", "login/saveBox0001");
		loginSaveBox.setOrigin(0, 0);

		// loginSaveButton
		const loginSaveButton = this.add.image(318, 709, "login", "login/saveButton");
		loginSaveButton.setOrigin(0, 0);

		// loginNoSaveButton
		const loginNoSaveButton = this.add.image(640, 710, "login", "login/noSaveButton");
		loginNoSaveButton.setOrigin(0, 0);

		// loginCloseButton
		const loginCloseButton = this.add.image(1208, 113, "login", "login/closeButton");
		loginCloseButton.setOrigin(0, 0);

		// loginLearnMoreButton
		const loginLearnMoreButton = this.add.image(1015, 739, "login", "login/learnMoreButton");
		loginLearnMoreButton.setOrigin(0, 0);

		// loginSaveTitle
		const loginSaveTitle = this.add.image(322, 158, "login", "login/saveTitle");
		loginSaveTitle.setOrigin(0, 0);

		// loginSaveText
		const loginSaveText = this.add.image(461.5, 761, "login", "login/saveText");

		// loginNoSaveText
		const loginNoSaveText = this.add.image(782.5, 762, "login", "login/noSaveText");

		// loginLearnMoreText
		const loginLearnMoreText = this.add.image(1111.5, 769.5, "login", "login/learnMoreText");

		// loginSavePrompt
		const loginSavePrompt = this.add.container(0, 0, [loginSaveBlocker, loginSaveBox, loginSaveButton, loginNoSaveButton, loginCloseButton, loginLearnMoreButton, loginSaveTitle, loginSaveText, loginNoSaveText, loginLearnMoreText]);
		loginSavePrompt.visible = false;

		// Dom elements start here
		const inputStyle = `
			width: 394px;
			height: 51px;
			line-height: 51px;
			font-family: Arial, sans-serif;
			font-size: 40px;
			color: #000000;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #000000;
		`;

		const loginUsernameInput = this.add.dom(640, 101, "input", inputStyle);
		loginUsernameInput.setOrigin(0, 0);
		loginUsernameInput.node.type = "text";
		loginUsernameInput.node.autocomplete = "off";
		loginUsernameInput.node.spellcheck = false;
		loginUsernameInput.node.maxLength = 12;

		const loginPasswordInput = this.add.dom(640, 161, "input", inputStyle);
		loginPasswordInput.setOrigin(0, 0);
		loginPasswordInput.node.type = "password";
		loginPasswordInput.node.autocomplete = "off";
		loginPasswordInput.node.spellcheck = false;
		loginPasswordInput.node.maxLength = 32;
		// Dom elements end here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_create_account_over",
			"phaserAnimationKey": "login_create_account_over_play",
			"textureKey": "login",
			"framePrefix": "login/createAccountOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_forgot_over",
			"phaserAnimationKey": "login_forgot_over_play",
			"textureKey": "login",
			"framePrefix": "login/forgotOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_back_over",
			"phaserAnimationKey": "login_back_over_play",
			"textureKey": "login",
			"framePrefix": "login/backOver",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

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

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "login_save_box",
			"phaserAnimationKey": "login_save_box_play",
			"textureKey": "login",
			"framePrefix": "login/saveBox",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24 / 70,
			"repeat": -1
		});
		// Creating animations ends here

		// Setting global instances starts here
		this.usernameInput = loginUsernameInput;
		this.passwordInput = loginPasswordInput;
		this.rememberMeCheckbox = loginRememberMeCheckbox;
		this.rememberPasswordCheckbox = loginRememberPasswordCheckbox;
		this.publicPrompt = loginPublicPrompt;
		this.savePrompt = loginSavePrompt;
		this.saveBox = loginSaveBox;
		this.loginViews = { newPlayer: loginNewPlayer, selection: loginSelection, player: loginPlayer };
		this.selectionCards = loginSelectionCards;
		this.playerCard = loginPlayerCard;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		loginButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginRememberMeCheckbox.setInteractive({ useHandCursor: true });
		loginRememberPasswordCheckbox.setInteractive({ useHandCursor: true });
		loginCreateAccountHit.setInteractive({ useHandCursor: true });
		loginForgotHit.setInteractive({ useHandCursor: true });
		loginBackHit.setInteractive({ useHandCursor: true });
		loginPublicBlocker.setInteractive();
		loginPublicYes.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginPublicNo.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginSaveBlocker.setInteractive();
		loginSaveButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginNoSaveButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginLearnMoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginSelectionDifferentHit.setInteractive({ useHandCursor: true });
		loginPlayerSignIn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loginPlayerForgotHit.setInteractive({ useHandCursor: true });
		loginPlayerRemoveHit.setInteractive({ useHandCursor: true });
		loginPlayerDifferentHit.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(loginButton, "login/loginButton");
		addButtonStates(loginPublicYes, "login/publicYes");
		addButtonStates(loginPublicNo, "login/publicNo");
		addButtonStates(loginSaveButton, "login/saveButton");
		addButtonStates(loginNoSaveButton, "login/noSaveButton");
		addButtonStates(loginCloseButton, "login/closeButton");
		addButtonStates(loginLearnMoreButton, "login/learnMoreButton");
		addButtonStates(loginPlayerSignIn, "saved/signIn");
		addHoverAnimation(loginCreateAccountHit, loginCreateAccountOver, "login_create_account_over_play");
		addHoverAnimation(loginForgotHit, loginForgotOver, "login_forgot_over_play");
		addHoverAnimation(loginBackHit, loginBackOver, "login_back_over_play");
		addHoverAnimation(loginSelectionDifferentHit, loginSelectionDifferentOver, "login_saved_different_over_play");
		addHoverAnimation(loginPlayerForgotHit, loginPlayerForgotOver, "login_saved_link_over_play");
		addHoverAnimation(loginPlayerRemoveHit, loginPlayerRemoveOver, "login_saved_link_over_play");
		addHoverAnimation(loginPlayerDifferentHit, loginPlayerDifferentOver, "login_saved_login_different_over_play");

		loginButton.on("pointerup", () => {
			submitLogin(this);
		});

		loginRememberMeCheckbox.on("pointerover", () => {
			setCheckbox(loginRememberMeCheckbox, loginRememberMeCheckbox.checked, true);
		});

		loginRememberMeCheckbox.on("pointerout", () => {
			setCheckbox(loginRememberMeCheckbox, loginRememberMeCheckbox.checked);
		});

		loginRememberMeCheckbox.on("pointerup", () => {
			toggleRememberMe(this);
		});

		loginRememberPasswordCheckbox.on("pointerover", () => {
			setCheckbox(loginRememberPasswordCheckbox, loginRememberPasswordCheckbox.checked, true);
		});

		loginRememberPasswordCheckbox.on("pointerout", () => {
			setCheckbox(loginRememberPasswordCheckbox, loginRememberPasswordCheckbox.checked);
		});

		loginRememberPasswordCheckbox.on("pointerup", () => {
			toggleRememberPassword(this);
		});

		loginCreateAccountHit.on("pointerup", () => {
			loadScene(this, SCENE_CREATE, "Loading Create Penguin");
		});

		loginForgotHit.on("pointerup", () => {
			openForgotPassword(this);
		});

		loginBackHit.on("pointerup", () => {
			loadScene(this, SCENE_START_SCREEN, "Loading Login Screen");
		});

		loginPublicYes.on("pointerup", () => {
			showPrompt(this, this.savePrompt);
		});

		loginPublicNo.on("pointerup", () => {
			showPrompt(this, this.savePrompt);
		});

		loginSaveButton.on("pointerup", () => {
			savePassword(this);
		});

		loginNoSaveButton.on("pointerup", () => {
			showPrompt(this);
		});

		loginCloseButton.on("pointerup", () => {
			showPrompt(this);
		});

		loginLearnMoreButton.on("pointerup", () => {
			openSafetyPage();
		});

		loginSelectionDifferentHit.on("pointerup", () => {
			showNewPlayer(this, SAVED_CLIENT);
		});

		loginPlayerSignIn.on("pointerup", () => {
			submitLogin(this);
		});

		loginPlayerForgotHit.on("pointerup", () => {
			openForgotPassword(this);
		});

		loginPlayerRemoveHit.on("pointerup", () => {
			forgetPenguin(this, SAVED_CLIENT);
		});

		loginPlayerDifferentHit.on("pointerup", () => {
			showNewPlayer(this, SAVED_CLIENT);
		});
		// All interactive events end here

		// Dom elements events start here
		loginUsernameInput.node.addEventListener("input", () => {
			restrictInput(loginUsernameInput.node);
		});

		loginUsernameInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitLogin(this);
			}
		});

		loginPasswordInput.node.addEventListener("beforeinput", () => {
			dropSavedToken(this, SAVED_CLIENT);
		});

		loginPasswordInput.node.addEventListener("keydown", (event) => {
			if(event.key == "Enter") {
				submitLogin(this);
			}
		});
		// Dom elements events end here

		showFirstView(this, SAVED_CLIENT);
	}
}
