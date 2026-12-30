import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { restrictInput } from '../inputHelper.js';
import { MAX_PASSWORD_LENGTH } from '../../../../shared/game/register/passwordRules.js';
import { showCreateView, startAgain, setCheckbox, selectRulesLanguage, submitRules, selectPenguinColor, submitChoose, submitProtect, openActivatePage } from './createHelper.js';
import { openSafetyPage, openTermsPage } from '../../../../shared/game/sitePages.js';
import { SCENE_CREATE } from '../sceneNames.js';

export class CreateScene extends BaseScene {
	constructor() {
		super(SCENE_CREATE);
	}

	init(data) {
		super.init(data);

		this.penguinColor = 1;
		this.penguinBodies = [];
		this.penguinName = "";
		this.agreed = false;
		this.submitting = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "create",
			paths: ["assets/create/create.json"]
		});
	}

	createContent() {
		// createBackground
		const createBackground = this.add.image(0, 0, "create", "create/background");
		createBackground.setOrigin(0, 0);

		// createSafety
		const createSafety = this.add.image(1224, 150, "create", "create/safety");
		createSafety.setOrigin(0, 0);

		// createStartAgain
		const createStartAgain = this.add.image(1017, 36, "create", "create/startAgain");
		createStartAgain.setOrigin(0, 0);

		// createSafetyText
		const createSafetyText = this.add.image(1223, 198, "create", "create/safetyText");
		createSafetyText.setOrigin(0, 0);

		// createRulesView
		const createRulesView = this.add.container(0, 0);

		// createRulesPage
		const createRulesPage = this.add.image(133, 21, "create", "create/rulesPageEn");
		createRulesPage.setOrigin(0, 0);

		// createRulesContinue
		const createRulesContinue = this.add.image(1365, 812, "create", "create/rulesContinueEn");
		createRulesContinue.setOrigin(1, 0);

		// createRulesContinueText
		const createRulesContinueText = this.add.image(1243, 848, "create", "create/rulesContinueTextEn");

		// createTermsLink
		const createTermsLink = this.add.zone(739.6, 834.2, 125.3, 30);
		createTermsLink.setOrigin(0, 0);

		// createRulesCheckbox
		const createRulesCheckbox = this.add.image(572, 780, "create", "create/checkbox");
		createRulesCheckbox.setOrigin(0, 0);

		// createTermsCheckbox
		const createTermsCheckbox = this.add.image(572, 831, "create", "create/checkbox");
		createTermsCheckbox.setOrigin(0, 0);

		// createLanguageDescription
		const createLanguageDescription = this.add.text(831.2, 309.1, "See the rules in another language:", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });
		createLanguageDescription.setOrigin(1, 0);

		// createLanguageBox
		const createLanguageBox = this.add.image(840, 303, "create", "create/languageBox");
		createLanguageBox.setOrigin(0, 0);

		// createLanguageLabel
		const createLanguageLabel = this.add.text(849.6, 307.5, "English", { fontFamily: "Arial", fontSize: "20px", fontStyle: "bold", color: "#666666" });
		createRulesView.add([createRulesPage, createRulesContinue, createRulesContinueText, createTermsLink, createRulesCheckbox, createTermsCheckbox, createLanguageDescription, createLanguageBox, createLanguageLabel]);

		// createLanguageEnglish
		const createLanguageEnglish = this.add.image(840, 335, "create", "create/languageOption");
		createLanguageEnglish.setOrigin(0, 0);

		// createLanguageEnglishText
		const createLanguageEnglishText = this.add.text(857.6, 340.2, "English", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguagePortuguese
		const createLanguagePortuguese = this.add.image(840, 365.4, "create", "create/languageOption");
		createLanguagePortuguese.setOrigin(0, 0);

		// createLanguagePortugueseText
		const createLanguagePortugueseText = this.add.text(857.6, 370.6, "Português", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageFrench
		const createLanguageFrench = this.add.image(840, 395.8, "create", "create/languageOption");
		createLanguageFrench.setOrigin(0, 0);

		// createLanguageFrenchText
		const createLanguageFrenchText = this.add.text(857.6, 401, "Français", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageSpanish
		const createLanguageSpanish = this.add.image(840, 426.2, "create", "create/languageOption");
		createLanguageSpanish.setOrigin(0, 0);

		// createLanguageSpanishText
		const createLanguageSpanishText = this.add.text(857.6, 431.4, "Español", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageDanish
		const createLanguageDanish = this.add.image(840, 456.6, "create", "create/languageOption");
		createLanguageDanish.setOrigin(0, 0);

		// createLanguageDanishText
		const createLanguageDanishText = this.add.text(857.6, 461.8, "Dansk", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageNorwegian
		const createLanguageNorwegian = this.add.image(840, 487, "create", "create/languageOption");
		createLanguageNorwegian.setOrigin(0, 0);

		// createLanguageNorwegianText
		const createLanguageNorwegianText = this.add.text(857.6, 492.2, "Norsk", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageSwedish
		const createLanguageSwedish = this.add.image(840, 517.4, "create", "create/languageOption");
		createLanguageSwedish.setOrigin(0, 0);

		// createLanguageSwedishText
		const createLanguageSwedishText = this.add.text(857.6, 522.6, "Svenska", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageFinnish
		const createLanguageFinnish = this.add.image(840, 547.8, "create", "create/languageOption");
		createLanguageFinnish.setOrigin(0, 0);

		// createLanguageFinnishText
		const createLanguageFinnishText = this.add.text(857.6, 553, "Suomi", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageTurkish
		const createLanguageTurkish = this.add.image(840, 578.2, "create", "create/languageOption");
		createLanguageTurkish.setOrigin(0, 0);

		// createLanguageTurkishText
		const createLanguageTurkishText = this.add.text(857.6, 583.4, "Türkçe", { fontFamily: "Arial", fontSize: "20px", color: "#666666" });

		// createLanguageOptions
		const createLanguageOptions = this.add.container(0, 0, [createLanguageEnglish, createLanguageEnglishText, createLanguagePortuguese, createLanguagePortugueseText, createLanguageFrench, createLanguageFrenchText, createLanguageSpanish, createLanguageSpanishText, createLanguageDanish, createLanguageDanishText, createLanguageNorwegian, createLanguageNorwegianText, createLanguageSwedish, createLanguageSwedishText, createLanguageFinnish, createLanguageFinnishText, createLanguageTurkish, createLanguageTurkishText]);
		createLanguageOptions.visible = false;
		createRulesView.add(createLanguageOptions);

		// createChooseView
		const createChooseView = this.add.container(0, 0);

		// createChoosePage
		const createChoosePage = this.add.image(441, 21, "create", "create/choosePage");
		createChoosePage.setOrigin(0, 0);

		// createChoosePenguinBody
		const createChoosePenguinBody = this.add.image(139, 388, "create", "create/penguinBody");
		createChoosePenguinBody.setOrigin(0, 0);

		// createChoosePenguin
		const createChoosePenguin = this.add.image(134, 386, "create", "create/penguin");
		createChoosePenguin.setOrigin(0, 0);

		// createChooseContinue
		const createChooseContinue = this.add.image(1100, 812, "create", "create/chooseContinue");
		createChooseContinue.setOrigin(0, 0);

		// createChooseContinueText
		const createChooseContinueText = this.add.image(1139, 831, "create", "create/chooseContinueText");
		createChooseContinueText.setOrigin(0, 0);
		createChooseView.add([createChoosePage, createChoosePenguinBody, createChoosePenguin, createChooseContinue, createChooseContinueText]);

		// createSwatch1
		const createSwatch1 = this.add.image(577, 592, "create", "create/swatch1");
		createSwatch1.setOrigin(0, 0);

		// createSwatch2
		const createSwatch2 = this.add.image(645, 592, "create", "create/swatch2");
		createSwatch2.setOrigin(0, 0);

		// createSwatch3
		const createSwatch3 = this.add.image(849, 660, "create", "create/swatch3");
		createSwatch3.setOrigin(0, 0);

		// createSwatch4
		const createSwatch4 = this.add.image(577, 660, "create", "create/swatch4");
		createSwatch4.setOrigin(0, 0);

		// createSwatch5
		const createSwatch5 = this.add.image(917, 660, "create", "create/swatch5");
		createSwatch5.setOrigin(0, 0);

		// createSwatch6
		const createSwatch6 = this.add.image(985, 592, "create", "create/swatch6");
		createSwatch6.setOrigin(0, 0);

		// createSwatch7
		const createSwatch7 = this.add.image(781, 592, "create", "create/swatch7");
		createSwatch7.setOrigin(0, 0);

		// createSwatch8
		const createSwatch8 = this.add.image(849, 592, "create", "create/swatch8");
		createSwatch8.setOrigin(0, 0);

		// createSwatch9
		const createSwatch9 = this.add.image(781, 660, "create", "create/swatch9");
		createSwatch9.setOrigin(0, 0);

		// createSwatch10
		const createSwatch10 = this.add.image(713, 592, "create", "create/swatch10");
		createSwatch10.setOrigin(0, 0);

		// createSwatch11
		const createSwatch11 = this.add.image(917, 592, "create", "create/swatch11");
		createSwatch11.setOrigin(0, 0);

		// createSwatch12
		const createSwatch12 = this.add.image(645, 660, "create", "create/swatch12");
		createSwatch12.setOrigin(0, 0);

		// createSwatch13
		const createSwatch13 = this.add.image(713, 660, "create", "create/swatch13");
		createSwatch13.setOrigin(0, 0);

		// createSwatchBorders
		const createSwatchBorders = this.add.image(575, 590, "create", "create/swatchBorders");
		createSwatchBorders.setOrigin(0, 0);

		// createSwatch15
		const createSwatch15 = this.add.image(985, 660, "create", "create/swatch15");
		createSwatch15.setOrigin(0, 0);

		// createSwatchSelected
		const createSwatchSelected = this.add.image(0, 0, "create", "create/swatchSelected");
		createSwatchSelected.setOrigin(0, 0);
		createChooseView.add([createSwatch1, createSwatch2, createSwatch3, createSwatch4, createSwatch5, createSwatch6, createSwatch7, createSwatch8, createSwatch9, createSwatch10, createSwatch11, createSwatch12, createSwatch13, createSwatchBorders, createSwatch15, createSwatchSelected]);

		// createProtectView
		const createProtectView = this.add.container(0, 0);

		// createProtectPenguinBody
		const createProtectPenguinBody = this.add.image(139, 388, "create", "create/penguinBody");
		createProtectPenguinBody.setOrigin(0, 0);

		// createProtectPenguin
		const createProtectPenguin = this.add.image(134, 386, "create", "create/penguin");
		createProtectPenguin.setOrigin(0, 0);

		// createProtectPage
		const createProtectPage = this.add.image(527, 21, "create", "create/protectPage");
		createProtectPage.setOrigin(0, 0);

		// createProtectContinue
		const createProtectContinue = this.add.image(1100, 812, "create", "create/protectContinue");
		createProtectContinue.setOrigin(0, 0);

		// createProtectContinueText
		const createProtectContinueText = this.add.image(1139, 831, "create", "create/protectContinueText");
		createProtectContinueText.setOrigin(0, 0);

		// createProtectName
		const createProtectName = this.add.text(299, 784, "", { fontFamily: "Arial", fontSize: "24px", fontStyle: "bold", color: "#01539c" });
		createProtectName.setOrigin(0.5, 0);

		// createPasswordTip
		const createPasswordTip = this.add.image(543, 433, "create", "create/passwordTip");
		createPasswordTip.setOrigin(0, 0);

		// createConfirmPasswordTip
		const createConfirmPasswordTip = this.add.image(543, 489, "create", "create/confirmPasswordTip");
		createConfirmPasswordTip.setOrigin(0, 0);
		createProtectView.add([createProtectPenguinBody, createProtectPenguin, createProtectPage, createProtectContinue, createProtectContinueText, createProtectName, createPasswordTip, createConfirmPasswordTip]);

		// createAlmostView
		const createAlmostView = this.add.container(0, 0);

		// createAlmostNotification
		const createAlmostNotification = this.add.text(652.9, 483.5, "", { fontFamily: "Arial", fontSize: "24px", color: "#333333" });
		createAlmostNotification.setWordWrapWidth(406);

		// createAlmostPage
		const createAlmostPage = this.add.image(189, 21, "create", "create/almostPage");
		createAlmostPage.setOrigin(0, 0);

		// createAlmostPenguinBody
		const createAlmostPenguinBody = this.add.image(165, 320, "create", "create/almostPenguinBody");
		createAlmostPenguinBody.setOrigin(0, 0);

		// createAlmostPenguin
		const createAlmostPenguin = this.add.image(163, 318, "create", "create/almostPenguin");
		createAlmostPenguin.setOrigin(0, 0);

		// createAlmostResend
		const createAlmostResend = this.add.text(652.9, 600, "Didn't get an email?", { fontFamily: "Arial", fontSize: "24px", color: "#0066cc" });
		createAlmostView.add([createAlmostNotification, createAlmostPage, createAlmostPenguinBody, createAlmostPenguin, createAlmostResend]);

		// Dom elements start here
		const inputStyle = `
			font-family: Arial, sans-serif;
			background: transparent;
			border: none;
			outline: none;
			padding: 0;
			margin: 0;
			caret-color: #000000;
		`;

		const createNameInput = this.add.dom(611, 399.5, "input", `${inputStyle} width: 417px; height: 43.8px; line-height: 43.8px; font-size: 32px; text-align: center; color: #000000;`);
		createNameInput.setOrigin(0, 0);
		createNameInput.node.type = "text";
		createNameInput.node.autocomplete = "off";
		createNameInput.node.spellcheck = false;
		createNameInput.node.maxLength = 12;

		const createPasswordInput = this.add.dom(538.4, 422.8, "input", `${inputStyle} width: 351.5px; height: 30.4px; line-height: 30.4px; font-size: 20px; color: #666666;`);
		createPasswordInput.setOrigin(0, 0);
		createPasswordInput.node.type = "password";
		createPasswordInput.node.autocomplete = "off";
		createPasswordInput.node.spellcheck = false;
		createPasswordInput.node.maxLength = MAX_PASSWORD_LENGTH;

		const createConfirmPasswordInput = this.add.dom(538.5, 481.3, "input", `${inputStyle} width: 353.4px; height: 30.4px; line-height: 30.4px; font-size: 20px; color: #666666;`);
		createConfirmPasswordInput.setOrigin(0, 0);
		createConfirmPasswordInput.node.type = "password";
		createConfirmPasswordInput.node.autocomplete = "off";
		createConfirmPasswordInput.node.spellcheck = false;
		createConfirmPasswordInput.node.maxLength = MAX_PASSWORD_LENGTH;

		const createEmailInput = this.add.dom(630.5, 718.5, "input", `${inputStyle} width: 357.1px; height: 37.5px; line-height: 37.5px; font-size: 20px; color: #666666;`);
		createEmailInput.setOrigin(0, 0);
		createEmailInput.node.type = "text";
		createEmailInput.node.autocomplete = "off";
		createEmailInput.node.spellcheck = false;
		createEmailInput.node.maxLength = 254;
		// Dom elements end here

		// Setting global instances starts here
		this.createViews = { rules: createRulesView, choose: createChooseView, protect: createProtectView, almost: createAlmostView };
		this.viewInputs = { choose: [createNameInput], protect: [createPasswordInput, createConfirmPasswordInput, createEmailInput] };
		this.nameInput = createNameInput;
		this.passwordInput = createPasswordInput;
		this.confirmPasswordInput = createConfirmPasswordInput;
		this.emailInput = createEmailInput;
		this.startAgainButton = createStartAgain;
		this.rulesPage = createRulesPage;
		this.rulesContinue = createRulesContinue;
		this.rulesContinueText = createRulesContinueText;
		this.termsLink = createTermsLink;
		this.languageOptions = createLanguageOptions;
		this.rulesCheckbox = createRulesCheckbox;
		this.termsCheckbox = createTermsCheckbox;
		this.languageLabel = createLanguageLabel;
		this.protectName = createProtectName;
		this.passwordTip = createPasswordTip;
		this.confirmPasswordTip = createConfirmPasswordTip;
		this.almostNotification = createAlmostNotification;
		this.resendText = createAlmostResend;
		this.swatches = { 1: createSwatch1, 2: createSwatch2, 3: createSwatch3, 4: createSwatch4, 5: createSwatch5, 6: createSwatch6, 7: createSwatch7, 8: createSwatch8, 9: createSwatch9, 10: createSwatch10, 11: createSwatch11, 12: createSwatch12, 13: createSwatch13, 15: createSwatch15 };
		this.swatchSelected = createSwatchSelected;
		this.penguinBodies = [createChoosePenguinBody, createProtectPenguinBody, createAlmostPenguinBody];
		// Setting global instances ends here

		selectPenguinColor(this);
		selectRulesLanguage(this, "English");
		showCreateView(this, "rules");

		// Setting all interactives sprites starts here
		createSafety.setInteractive({ pixelPerfect: true, useHandCursor: true });
		createAlmostResend.setInteractive({ useHandCursor: true });
		createStartAgain.setInteractive({ useHandCursor: true });
		createRulesCheckbox.setInteractive({ useHandCursor: true });
		createTermsCheckbox.setInteractive({ useHandCursor: true });
		createRulesContinue.setInteractive({ pixelPerfect: true, useHandCursor: true });
		createTermsLink.setInteractive({ useHandCursor: true });
		createLanguageBox.setInteractive({ useHandCursor: true });
		createSwatch1.setInteractive({ useHandCursor: true });
		createSwatch2.setInteractive({ useHandCursor: true });
		createSwatch3.setInteractive({ useHandCursor: true });
		createSwatch4.setInteractive({ useHandCursor: true });
		createSwatch5.setInteractive({ useHandCursor: true });
		createSwatch6.setInteractive({ useHandCursor: true });
		createSwatch7.setInteractive({ useHandCursor: true });
		createSwatch8.setInteractive({ useHandCursor: true });
		createSwatch9.setInteractive({ useHandCursor: true });
		createSwatch10.setInteractive({ useHandCursor: true });
		createSwatch11.setInteractive({ useHandCursor: true });
		createSwatch12.setInteractive({ useHandCursor: true });
		createSwatch13.setInteractive({ useHandCursor: true });
		createSwatch15.setInteractive({ useHandCursor: true });
		createLanguageEnglish.setInteractive({ useHandCursor: true });
		createLanguagePortuguese.setInteractive({ useHandCursor: true });
		createLanguageFrench.setInteractive({ useHandCursor: true });
		createLanguageSpanish.setInteractive({ useHandCursor: true });
		createLanguageDanish.setInteractive({ useHandCursor: true });
		createLanguageNorwegian.setInteractive({ useHandCursor: true });
		createLanguageSwedish.setInteractive({ useHandCursor: true });
		createLanguageFinnish.setInteractive({ useHandCursor: true });
		createLanguageTurkish.setInteractive({ useHandCursor: true });
		createChooseContinue.setInteractive({ pixelPerfect: true, useHandCursor: true });
		createProtectContinue.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		createAlmostResend.on("pointerup", () => {
			openActivatePage(this);
		});

		addButtonStates(createSafety, "create/safety");
		addButtonStates(createStartAgain, "create/startAgain");
		addButtonStates(createChooseContinue, "create/chooseContinue");
		addButtonStates(createProtectContinue, "create/protectContinue");
		addButtonStates(createSwatch1, "create/swatch1");
		addButtonStates(createSwatch2, "create/swatch2");
		addButtonStates(createSwatch3, "create/swatch3");
		addButtonStates(createSwatch4, "create/swatch4");
		addButtonStates(createSwatch5, "create/swatch5");
		addButtonStates(createSwatch6, "create/swatch6");
		addButtonStates(createSwatch7, "create/swatch7");
		addButtonStates(createSwatch8, "create/swatch8");
		addButtonStates(createSwatch9, "create/swatch9");
		addButtonStates(createSwatch10, "create/swatch10");
		addButtonStates(createSwatch11, "create/swatch11");
		addButtonStates(createSwatch12, "create/swatch12");
		addButtonStates(createSwatch13, "create/swatch13");
		addButtonStates(createSwatch15, "create/swatch15");
		addButtonStates(createLanguageEnglish, "create/languageOption");
		addButtonStates(createLanguagePortuguese, "create/languageOption");
		addButtonStates(createLanguageFrench, "create/languageOption");
		addButtonStates(createLanguageSpanish, "create/languageOption");
		addButtonStates(createLanguageDanish, "create/languageOption");
		addButtonStates(createLanguageNorwegian, "create/languageOption");
		addButtonStates(createLanguageSwedish, "create/languageOption");
		addButtonStates(createLanguageFinnish, "create/languageOption");
		addButtonStates(createLanguageTurkish, "create/languageOption");

		createSafety.on("pointerup", () => {
			openSafetyPage();
		});

		createStartAgain.on("pointerup", () => {
			startAgain(this);
		});

		createRulesCheckbox.on("pointerdown", () => {
			setCheckbox(createRulesCheckbox, !createRulesCheckbox.checked);
		});

		createTermsCheckbox.on("pointerdown", () => {
			setCheckbox(createTermsCheckbox, !createTermsCheckbox.checked);
		});

		createRulesContinue.on("pointerover", () => {
			createRulesContinue.setFrame(this.rulesContinueFrame + "Over");
		});

		createRulesContinue.on("pointerout", () => {
			createRulesContinue.setFrame(this.rulesContinueFrame);
		});

		createRulesContinue.on("pointerup", () => {
			submitRules(this);
		});

		createTermsLink.on("pointerup", () => {
			openTermsPage();
		});

		createLanguageBox.on("pointerup", () => {
			createLanguageOptions.visible = !createLanguageOptions.visible;
		});

		createLanguageEnglish.on("pointerup", () => {
			createLanguageEnglish.setFrame("create/languageOption");
			selectRulesLanguage(this, "English");
		});

		createLanguagePortuguese.on("pointerup", () => {
			createLanguagePortuguese.setFrame("create/languageOption");
			selectRulesLanguage(this, "Português");
		});

		createLanguageFrench.on("pointerup", () => {
			createLanguageFrench.setFrame("create/languageOption");
			selectRulesLanguage(this, "Français");
		});

		createLanguageSpanish.on("pointerup", () => {
			createLanguageSpanish.setFrame("create/languageOption");
			selectRulesLanguage(this, "Español");
		});

		createLanguageDanish.on("pointerup", () => {
			createLanguageDanish.setFrame("create/languageOption");
			selectRulesLanguage(this, "Dansk");
		});

		createLanguageNorwegian.on("pointerup", () => {
			createLanguageNorwegian.setFrame("create/languageOption");
			selectRulesLanguage(this, "Norsk");
		});

		createLanguageSwedish.on("pointerup", () => {
			createLanguageSwedish.setFrame("create/languageOption");
			selectRulesLanguage(this, "Svenska");
		});

		createLanguageFinnish.on("pointerup", () => {
			createLanguageFinnish.setFrame("create/languageOption");
			selectRulesLanguage(this, "Suomi");
		});

		createLanguageTurkish.on("pointerup", () => {
			createLanguageTurkish.setFrame("create/languageOption");
			selectRulesLanguage(this, "Türkçe");
		});

		createSwatch1.on("pointerdown", () => {
			selectPenguinColor(this, 1);
		});

		createSwatch2.on("pointerdown", () => {
			selectPenguinColor(this, 2);
		});

		createSwatch3.on("pointerdown", () => {
			selectPenguinColor(this, 3);
		});

		createSwatch4.on("pointerdown", () => {
			selectPenguinColor(this, 4);
		});

		createSwatch5.on("pointerdown", () => {
			selectPenguinColor(this, 5);
		});

		createSwatch6.on("pointerdown", () => {
			selectPenguinColor(this, 6);
		});

		createSwatch7.on("pointerdown", () => {
			selectPenguinColor(this, 7);
		});

		createSwatch8.on("pointerdown", () => {
			selectPenguinColor(this, 8);
		});

		createSwatch9.on("pointerdown", () => {
			selectPenguinColor(this, 9);
		});

		createSwatch10.on("pointerdown", () => {
			selectPenguinColor(this, 10);
		});

		createSwatch11.on("pointerdown", () => {
			selectPenguinColor(this, 11);
		});

		createSwatch12.on("pointerdown", () => {
			selectPenguinColor(this, 12);
		});

		createSwatch13.on("pointerdown", () => {
			selectPenguinColor(this, 13);
		});

		createSwatch15.on("pointerdown", () => {
			selectPenguinColor(this, 15);
		});

		createChooseContinue.on("pointerup", () => {
			submitChoose(this);
		});

		createProtectContinue.on("pointerup", () => {
			submitProtect(this);
		});
		// All interactive events end here

		// Dom elements events start here
		createNameInput.node.addEventListener("input", () => {
			restrictInput(createNameInput.node);
		});

		createPasswordInput.node.addEventListener("focus", () => {
			createPasswordTip.visible = false;
		});

		createPasswordInput.node.addEventListener("blur", () => {
			createPasswordTip.visible = createPasswordInput.node.value == "";
		});

		createConfirmPasswordInput.node.addEventListener("focus", () => {
			createConfirmPasswordTip.visible = false;
		});

		createConfirmPasswordInput.node.addEventListener("blur", () => {
			createConfirmPasswordTip.visible = createConfirmPasswordInput.node.value == "";
		});
		// Dom elements events end here
	}
}
