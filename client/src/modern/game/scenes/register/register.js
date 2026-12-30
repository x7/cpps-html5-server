import { createColorSwatches, selectPenguinColor, toggleCheckbox, createErrorBubble, registerPenguin, createInputCss, onFieldInput } from './registerHelper.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { MAX_PASSWORD_LENGTH } from '../../../../shared/game/register/passwordRules.js';
import { SCENE_REGISTER } from '../sceneNames.js';
import swatchData from '../../gamedata/register/colorSwatches.json';
import { openSafetyPage, openTermsPage } from "../../../../shared/game/sitePages.js";

// Todo: Error prompts

const ART_SCALE = 2 / 2.25;
const FONT = "Burbank, Arial Rounded MT Bold, sans-serif";

const TITLE_STYLE = { "color": "#2C2C2E", "fontFamily": FONT, "fontSize": "24px", "resolution": 2 };
const BUBBLE_STYLE = { "color": "#FDFDFD", "fontFamily": FONT, "fontSize": "36px", "resolution": 2 };
const CONDITIONS_STYLE = { "color": "#525252", "fontFamily": FONT, "fontSize": "20px", "resolution": 2 };
const PLACEHOLDER_STYLE = { "color": "#D3D5D8", "fontFamily": FONT, "fontSize": "20px", "resolution": 2 };
const CHECKBOX_STYLE = { "color": "#666666", "fontFamily": FONT, "fontSize": "16px", "resolution": 2 };
const LINK_STYLE = { "color": "#0153DC", "fontFamily": FONT, "fontSize": "16px", "resolution": 2 };

export class RegisterScene extends BaseScene {
    constructor() {
        super(SCENE_REGISTER);
    }

	init(data) {
		super.init(data);
		this.username = null;
		this.password = null;
		this.confirmPassword = null;
		this.email = null;
		this.penguinColor = swatchData[0].colorId;
		this.currentSelectedColor = null;
		this.agreedTerms = false;
		this.agreedRules = false;
		this.submitting = false;
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "create",
			paths: ["assets/register/create.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.ANIMATION,
			name: "create-animations",
			paths: ["assets/register/create-animations.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.BITMAP_FONT,
			name: "BurbankSmallBold",
			paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
		});
	}

	createContent() {
		// registerStage
		const registerStage = this.add.rectangle(0, 0, 1520, 960, 0x21C0F0);
		registerStage.setOrigin(0, 0);

		// registerMainBackground
		const registerMainBackground = this.add.image(0, 0, "create", "create-module/mainBackgroundSignUp");
		registerMainBackground.setOrigin(0, 0);
		registerMainBackground.setDisplaySize(1520, 960);

		// registerLogo
		const registerLogo = this.add.image(36, -4, "create", "create-module/logo");
		registerLogo.setOrigin(0, 0);
		registerLogo.setScale(1);

		// registerPaperDoll
		const registerPaperDoll = this.add.image(247.6, 200, "create", "create-module/paperdollOutline");
		registerPaperDoll.setOrigin(0, 0);
		registerPaperDoll.setScale(ART_SCALE);

		// penguinColorFill
		this.penguinColorFill = this.add.image(247.6, 200, "create", "create-module/paperdollContentFill");
		this.penguinColorFill.setOrigin(0, 0);
		this.penguinColorFill.setScale(ART_SCALE);

		// registerNameBubble
		const registerNameBubble = this.add.image(150, 664.4, "create", "create-module/largeProgressBubble");
		registerNameBubble.setOrigin(0, 0);
		registerNameBubble.setScale(ART_SCALE);

		// registerNameBubbleText
		const registerNameBubbleText = this.add.text(178, 676, "1.", BUBBLE_STYLE);
		registerNameBubbleText.setFontSize(46);

		// registerNameTitle
		const registerNameTitle = this.add.text(249, 702, "Create Penguin Name:", TITLE_STYLE);

		// registerNameField
		const registerNameField = this.add.image(243.1, 744, "create", "create-module/chooseNameField");
		registerNameField.setOrigin(0, 0);
		registerNameField.setScale(ART_SCALE);

		// registerNameConditions
		const registerNameConditions = this.add.image(251.1, 839.4, "create", "create-module/nameConditions");
		registerNameConditions.setOrigin(0, 0);
		registerNameConditions.setScale(ART_SCALE);

		// registerNameConditionsText
		const registerNameConditionsText = this.add.text(265, 832, "4 – 16 letters and numbers\nDo not use your real name", CONDITIONS_STYLE);
		registerNameConditionsText.setLineSpacing(-8);

		// registerColorBubble
		const registerColorBubble = this.add.image(740, 84, "create", "create-module/smallProgressBubble");
		registerColorBubble.setOrigin(0, 0);
		registerColorBubble.setScale(ART_SCALE);

		// registerColorBubbleText
		const registerColorBubbleText = this.add.text(756, 91, "2.", BUBBLE_STYLE);

		// registerColorTitle
		const registerColorTitle = this.add.text(811, 101, "Choose Penguin Color:", TITLE_STYLE);

		// registerPasswordBubble
		const registerPasswordBubble = this.add.image(740, 294, "create", "create-module/smallProgressBubble");
		registerPasswordBubble.setOrigin(0, 0);
		registerPasswordBubble.setScale(ART_SCALE);

		// registerPasswordBubbleText
		const registerPasswordBubbleText = this.add.text(756, 301, "3.", BUBBLE_STYLE);

		// registerPasswordTitle
		const registerPasswordTitle = this.add.text(811, 311, "Create Password:", TITLE_STYLE);

		// registerPasswordField
		const registerPasswordField = this.add.image(804.9, 349.1, "create", "create-module/passwordField");
		registerPasswordField.setOrigin(0, 0);
		registerPasswordField.setScale(ART_SCALE);

		// registerConfirmPasswordField
		const registerConfirmPasswordField = this.add.image(804.9, 419.1, "create", "create-module/passwordField");
		registerConfirmPasswordField.setOrigin(0, 0);
		registerConfirmPasswordField.setScale(ART_SCALE);

		// registerEmailBubble
		const registerEmailBubble = this.add.image(740, 500, "create", "create-module/smallProgressBubble");
		registerEmailBubble.setOrigin(0, 0);
		registerEmailBubble.setScale(ART_SCALE);

		// registerEmailBubbleText
		const registerEmailBubbleText = this.add.text(756, 507, "4.", BUBBLE_STYLE);

		// registerEmailTitle
		const registerEmailTitle = this.add.text(811, 517, "Parent's Email Address:", TITLE_STYLE);

		// registerEmailField
		const registerEmailField = this.add.image(804.9, 555.1, "create", "create-module/emailField");
		registerEmailField.setOrigin(0, 0);
		registerEmailField.setScale(ART_SCALE);

		// registerEmailConditions
		const registerEmailConditions = this.add.image(818.9, 633.4, "create", "create-module/emailConditions");
		registerEmailConditions.setOrigin(0, 0);
		registerEmailConditions.setScale(ART_SCALE);

		// registerEmailConditionsText
		const registerEmailConditionsText = this.add.text(833, 626, "Club Penguin will send your parent an email with an activation code.", CHECKBOX_STYLE);
		registerEmailConditionsText.setColor("#525252");
		registerEmailConditionsText.setWordWrapWidth(470);

		// registerTermsBox
		const registerTermsBox = this.add.rectangle(830, 710, 34, 34, 0xFFFFFF);
		registerTermsBox.setOrigin(0, 0);
		registerTermsBox.setStrokeStyle(4, 0xCFD0D4);
		registerTermsBox.setInteractive({ useHandCursor: true });

		// registerTermsCheck
		const registerTermsCheck = this.add.image(832.5, 700.5, "create", "create-module/checkmark");
		registerTermsCheck.setOrigin(0, 0);
		registerTermsCheck.setScale(ART_SCALE);
		registerTermsCheck.visible = false;

		// registerTermsText
		const registerTermsText = this.add.text(878, 716, "I agree to the Club Penguin ", CHECKBOX_STYLE);

		// registerTermsLink
		const registerTermsLink = this.add.text(registerTermsText.x + registerTermsText.width, 716, "Terms of Use", LINK_STYLE);
		registerTermsLink.setInteractive({ useHandCursor: true });

		// registerRulesBox
		const registerRulesBox = this.add.rectangle(830, 760, 34, 34, 0xFFFFFF);
		registerRulesBox.setOrigin(0, 0);
		registerRulesBox.setStrokeStyle(4, 0xCFD0D4);
		registerRulesBox.setInteractive({ useHandCursor: true });

		// registerRulesCheck
		const registerRulesCheck = this.add.image(832.5, 750.5, "create", "create-module/checkmark");
		registerRulesCheck.setOrigin(0, 0);
		registerRulesCheck.setScale(ART_SCALE);
		registerRulesCheck.visible = false;

		// registerRulesText
		const registerRulesText = this.add.text(878, 766, "I agree to follow the ", CHECKBOX_STYLE);

		// registerRulesLink
		const registerRulesLink = this.add.text(registerRulesText.x + registerRulesText.width, 766, "Club Penguin Rules", LINK_STYLE);
		registerRulesLink.setInteractive({ useHandCursor: true });

		// registerNextButton
		const registerNextButton = this.add.image(1088.4, 810, "create", "create-module/nextButton");
		registerNextButton.setOrigin(0, 0);
		registerNextButton.setScale(251.6 / 240, ART_SCALE);
		registerNextButton.setInteractive({ useHandCursor: true });

		// registerNextButtonText
		const registerNextButtonText = this.add.text(1190, 841, "Next", { "color": "#FFFFFF", "fontFamily": FONT, "fontSize": "32px", "resolution": 2 });
		registerNextButtonText.setOrigin(0.5, 0.5);

		// registerNextButtonArrow
		const registerNextButtonArrow = this.add.image(1287.6, 825, "create", "create-module/nextButtonArrow");
		registerNextButtonArrow.setOrigin(0, 0);
		registerNextButtonArrow.setScale(0.81);

		// placeholders
		this.usernamePlaceholder = this.add.text(266, 774, "Penguin Name", PLACEHOLDER_STYLE);
		this.usernamePlaceholder.setFontSize(24);
		this.passwordPlaceholder = this.add.text(824, 364, "Enter password", PLACEHOLDER_STYLE);
		this.confirmPasswordPlaceholder = this.add.text(824, 434, "Confirm Password", PLACEHOLDER_STYLE);
		this.emailPlaceholder = this.add.text(824, 570, "Enter parent's email address", PLACEHOLDER_STYLE);

		// colorSwatches
		const colorSwatches = createColorSwatches(this, 804.9, 144, ART_SCALE);
		selectPenguinColor(this, colorSwatches[0].swatch, colorSwatches[0].selected);

		// errors
		this.errors = {
			name: createErrorBubble(this, 119.2, 625, "create-module/errorBubble", 391.2, 700),
			password: createErrorBubble(this, 764.9, 230, "create-module/errorBubble", 1036.9, 305),
			email: createErrorBubble(this, 764.9, 455, "create-module/errorBubble", 1036.9, 530),
			terms: createErrorBubble(this, 657, 578, "create-module/errorBubble", 929, 654),
			rules: createErrorBubble(this, 683, 770, "create-module/errorBubbleReversed", 913, 851)
		};

		// inputs
		const fields = [
			{ key: "username", box: registerNameField, placeholder: this.usernamePlaceholder, error: this.errors.name, type: "text", fontSize: 24, maxLength: 16 },
			{ key: "password", box: registerPasswordField, placeholder: this.passwordPlaceholder, error: this.errors.password, type: "password", fontSize: 20, maxLength: MAX_PASSWORD_LENGTH },
			{ key: "confirmPassword", box: registerConfirmPasswordField, placeholder: this.confirmPasswordPlaceholder, error: this.errors.password, type: "password", fontSize: 20, maxLength: MAX_PASSWORD_LENGTH },
			{ key: "email", box: registerEmailField, placeholder: this.emailPlaceholder, error: this.errors.email, type: "text", fontSize: 20, maxLength: 254 }
		];

		this.inputs = fields.map((field) => {
			const width = field.box.displayWidth - 40;
			const height = field.box.displayHeight - 12;
			const input = this.add.dom(field.box.x + 20 + width / 2, field.box.y + 6 + height / 2, "input", createInputCss(width, height, field.fontSize));

			input.node.type = field.type;
			input.node.autocomplete = "off";
			input.node.spellcheck = false;

			if(field.maxLength != null) {
				input.node.maxLength = field.maxLength;
			}

			input.node.addEventListener("input", (event) => {
				onFieldInput(this, event, field.placeholder, field.key, field.error);
			});

			return input;
		});

		// events
		registerTermsBox.on("pointerdown", () => {
			toggleCheckbox(this, registerTermsCheck, "agreedTerms", this.errors.terms);
		});

		registerRulesBox.on("pointerdown", () => {
			toggleCheckbox(this, registerRulesCheck, "agreedRules", this.errors.rules);
		});

		registerTermsLink.on("pointerup", () => {
			openTermsPage();
		});

		registerRulesLink.on("pointerup", () => {
			openSafetyPage();
		});

		addButtonStates(registerNextButton, "create-module/nextButton");
		registerNextButton.on("pointerup", () => {
			registerPenguin(this);
		});

		this.events.once("shutdown", () => {
			this.inputs.forEach((input) => input.destroy());
		});
	}
}
