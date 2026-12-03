import { updatePenguinColor, updateSelectedColor, registerPenguin, penguinColors, createInputCss, onUsernameInput, onPasswordInput, onSecondPasswordInput, onEmailInput } from './registerHelper.js';
import { BaseScene } from '../baseScene.js';
import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { SCENE_REGISTER } from '../sceneNames.js';

// Todo: Error prompts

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
        this.penguinColor = penguinColors.teal;
		this.currentSelectedColor = null;
		this.penguinColorDataTag = "penguin_color";
	}

    preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "create",
			paths: ["assets/register/create-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.BITMAP_FONT,
			name: "BurbankSmallBold",
			paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
		});
    }

	createContent() {
		// registerMainBackground
		const registerMainBackground = this.add.image(633, -7, "create", "create-module/mainBackgroundConfirmation");
		registerMainBackground.scaleX = 0.842354994900877;
		registerMainBackground.scaleY = 0.7043206072203547;
		registerMainBackground.setOrigin(0.5, 0);

		// registerClubPenguinLogo
		const registerClubPenguinLogo = this.add.image(16, -3, "create", "create-module/logo");
		registerClubPenguinLogo.scaleX = 0.8270256365654004;
		registerClubPenguinLogo.scaleY = 0.7319500662489749;
		registerClubPenguinLogo.setOrigin(0, 0);

		// registerPenguinBody
		const registerPenguinBody = this.add.image(168, 189, "create", "create-module/paperdollOutline");
		registerPenguinBody.scaleX = 0.6378867510830845;
		registerPenguinBody.scaleY = 0.6186047069759965;
		registerPenguinBody.setOrigin(0, 0);

		// registerChoosePenguinNameBox
		const registerChoosePenguinNameBox = this.add.image(157, 568, "create", "create-module/chooseNameField");
		registerChoosePenguinNameBox.scaleX = 0.75;
		registerChoosePenguinNameBox.scaleY = 0.62;
		registerChoosePenguinNameBox.setOrigin(0, 0);

		// registerCreatePenguinNameText
		const registerCreatePenguinNameText = this.add.text(164, 539, "", {});
		registerCreatePenguinNameText.scaleX = 1.7925058706609729;
		registerCreatePenguinNameText.scaleY = 1.9039375826120126;
		registerCreatePenguinNameText.text = "Create Penguin Name:";
		registerCreatePenguinNameText.setStyle({ "baselineX": 1, "baselineY": 1, "color": "#6B6B6B", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "9.5px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// registerCreatePenguinBubble
		const registerCreatePenguinBubble = this.add.image(77, 521, "create", "create-module/largeProgressBubble");
		registerCreatePenguinBubble.scaleX = 0.6507266318022114;
		registerCreatePenguinBubble.scaleY = 0.6238994133768057;
		registerCreatePenguinBubble.setOrigin(0, 0);

		// registerCreatePenguinBubbleText
		const registerCreatePenguinBubbleText = this.add.text(93, 528, "", {});
		registerCreatePenguinBubbleText.scaleX = 2.4877054298732717;
		registerCreatePenguinBubbleText.scaleY = 2.7706885590922576;
		registerCreatePenguinBubbleText.text = "1.";
		registerCreatePenguinBubbleText.setStyle({ "align": "center", "color": "#FFFFFF", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "14px", "fontStyle": "bold", "stroke": "#FFFFFF", "resolution": 4 });

		// registerChooseNameRequirementsText
		const registerChooseNameRequirementsText = this.add.text(160, 636, "", {});
		registerChooseNameRequirementsText.scaleX = 1.5487428237305858;
		registerChooseNameRequirementsText.scaleY = 1.6566697119179672;
		registerChooseNameRequirementsText.text = "• 4 – 16 letters and numbers\n• Do not use your real name";
		registerChooseNameRequirementsText.setStyle({ "color": "#7a7a7a", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "10px", "fontStyle": "bold", "stroke": "#7a7a7a", "resolution": 4 });

		// registerFinishLoginButton
		const registerFinishLoginButton = this.add.image(1036, 626, "create", "create-module/nextButton");
		registerFinishLoginButton.scaleX = 0.5921897725219171;
		registerFinishLoginButton.scaleY = 0.7819105828441584;
		registerFinishLoginButton.setOrigin(0, 0);

		// create_module_nextButtonHover
		const registerFinishLoginButtonHover = this.add.image(1036, 626, "create", "create-module/nextButtonHover");
		registerFinishLoginButtonHover.scaleX = 0.5921897725219171;
		registerFinishLoginButtonHover.scaleY = 0.7819105828441584;
		registerFinishLoginButtonHover.setOrigin(0, 0);
		registerFinishLoginButtonHover.visible = false;

		// registerFinishLoginButtonArrow
		const registerFinishLoginButtonArrow = this.add.image(1128, 639, "create", "create-module/nextButtonArrow");
		registerFinishLoginButtonArrow.scaleX = 0.9950752732553921;
		registerFinishLoginButtonArrow.scaleY = 0.8115965846131568;
		registerFinishLoginButtonArrow.setOrigin(0, 0);

		// registerFinishLoginButtonText
		const registerFinishLoginButtonText = this.add.text(1036, 624, "", {});
		registerFinishLoginButtonText.scaleX = 1.647632836484964;
		registerFinishLoginButtonText.scaleY = 1.7094473842061118;
		registerFinishLoginButtonText.text = "Next\n";
		registerFinishLoginButtonText.setStyle({ "align": "center", "baselineX": 1, "baselineY": 1, "color": "#FFFFFF", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "20px", "fontStyle": "bold", "maxLines": 1, "stroke": "#0B5E9E", "strokeThickness": 2, "shadow.offsetY": 2, "shadow.color": "#00000055", "shadow.fill": true, "resolution": 4 });
		registerFinishLoginButtonText.setPadding({"left":8,"top":4,"right":8,"bottom":4});

		// registerChoosePenguinColorBubble
		const registerChoosePenguinColorBubble = this.add.image(616, 49, "create", "create-module/largeProgressBubble");
		registerChoosePenguinColorBubble.scaleX = 0.6507266318022114;
		registerChoosePenguinColorBubble.scaleY = 0.6238994133768057;
		registerChoosePenguinColorBubble.setOrigin(0, 0);

		// registerPenguinColorTeal
		const registerPenguinColorTeal = this.add.image(713, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorTeal.scaleX = 0.8345768673365528;
		registerPenguinColorTeal.scaleY = 0.8397749370643428;
		registerPenguinColorTeal.setOrigin(0, 0);
		registerPenguinColorTeal.tintFill = true;
		registerPenguinColorTeal.tintTopLeft = 3065014;
		registerPenguinColorTeal.tintTopRight = 3065014;
		registerPenguinColorTeal.tintBottomLeft = 3065014;
		registerPenguinColorTeal.tintBottomRight = 3065014;
		registerPenguinColorTeal.setData(this.penguinColorDataTag, penguinColors.teal);

		// registerChoosePenguinColorText
		const registerChoosePenguinColorText = this.add.text(717, 70, "", {});
		registerChoosePenguinColorText.scaleX = 1.2911088940826791;
		registerChoosePenguinColorText.scaleY = 1.3911840253627448;
		registerChoosePenguinColorText.text = "Choose Penguin Color:\n";
		registerChoosePenguinColorText.setStyle({ "baselineX": 1, "baselineY": 1, "color": "#6B6B6B", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "12px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// registerChoosePenguinColorBubbleText
		const registerChoosePenguinColorBubbleText = this.add.text(634, 54, "", {});
		registerChoosePenguinColorBubbleText.scaleX = 2.4877054298732717;
		registerChoosePenguinColorBubbleText.scaleY = 2.7706885590922576;
		registerChoosePenguinColorBubbleText.text = "2.\n";
		registerChoosePenguinColorBubbleText.setStyle({ "align": "center", "color": "#FFFFFF", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "14px", "fontStyle": "bold", "stroke": "#FFFFFF", "resolution": 4 });

		// registerCreatePasswordBubble
		const registerCreatePasswordBubble = this.add.image(616, 240, "create", "create-module/largeProgressBubble");
		registerCreatePasswordBubble.scaleX = 0.6507266318022114;
		registerCreatePasswordBubble.scaleY = 0.6238994133768057;
		registerCreatePasswordBubble.setOrigin(0, 0);

		// registerCreatePasswordBubbleText
		const registerCreatePasswordBubbleText = this.add.text(634, 245, "", {});
		registerCreatePasswordBubbleText.scaleX = 2.4877054298732717;
		registerCreatePasswordBubbleText.scaleY = 2.7706885590922576;
		registerCreatePasswordBubbleText.text = "3.\n";
		registerCreatePasswordBubbleText.setStyle({ "align": "center", "color": "#FFFFFF", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "14px", "fontStyle": "bold", "stroke": "#FFFFFF", "resolution": 10 });

		// registerCreatePasswordText
		const registerCreatePasswordText = this.add.text(717, 257, "", {});
		registerCreatePasswordText.scaleX = 1.7925058706609729;
		registerCreatePasswordText.scaleY = 1.9039375826120126;
		registerCreatePasswordText.text = "Create Password:";
		registerCreatePasswordText.setStyle({ "baselineX": 1, "baselineY": 1, "color": "#6B6B6B", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "9.5px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// registerCreatePasswordFirstBox
		const registerCreatePasswordFirstBox = this.add.image(702, 286, "create", "create-module/emailField");
		registerCreatePasswordFirstBox.scaleX = 0.85;
		registerCreatePasswordFirstBox.scaleY = 0.8;
		registerCreatePasswordFirstBox.setOrigin(0, 0);

		// registerCreatePasswordSecondBox
		const registerCreatePasswordSecondBox = this.add.image(702, 349, "create", "create-module/emailField");
		registerCreatePasswordSecondBox.scaleX = 0.85;
		registerCreatePasswordSecondBox.scaleY = 0.8;
		registerCreatePasswordSecondBox.setOrigin(0, 0);

		// registerEmailUnderText
		const registerEmailUnderText = this.add.text(713, 572, "", {});
		registerEmailUnderText.scaleX = 1.8487428237305858;
		registerEmailUnderText.scaleY = 1.654471079768003;
		registerEmailUnderText.text = "• Club Penguin will send your parent\n   an email with an activation code.";
		registerEmailUnderText.setStyle({ "color": "#7a7a7a", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "8px", "fontStyle": "bold", "stroke": "#7a7a7a", "resolution": 4 });
		registerEmailUnderText.setLineSpacing(4);

		// registerEmailBubble
		const registerEmailBubble = this.add.image(616, 445, "create", "create-module/largeProgressBubble");
		registerEmailBubble.scaleX = 0.6507266318022114;
		registerEmailBubble.scaleY = 0.6238994133768057;
		registerEmailBubble.setOrigin(0, 0);

		// registerParentsEmailAddressText
		const registerParentsEmailAddressText = this.add.text(717, 481, "", {});
		registerParentsEmailAddressText.scaleX = 1.6925058706609728;
		registerParentsEmailAddressText.scaleY = 1.8039375826120125;
		registerParentsEmailAddressText.text = "Parent's Email Address:\n";
		registerParentsEmailAddressText.setStyle({ "baselineX": 1, "baselineY": 1, "color": "#6B6B6B", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "9.5px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// registerParentsEmailBox
		const registerParentsEmailBox = this.add.image(704, 507, "create", "create-module/emailField");
		registerParentsEmailBox.scaleX = 0.85;
		registerParentsEmailBox.scaleY = 0.8;
		registerParentsEmailBox.setOrigin(0, 0);

		// registerParentsEmailBubbleText
		const registerParentsEmailBubbleText = this.add.text(634, 452, "", {});
		registerParentsEmailBubbleText.scaleX = 2.4877054298732717;
		registerParentsEmailBubbleText.scaleY = 2.7706885590922576;
		registerParentsEmailBubbleText.text = "4.\n";
		registerParentsEmailBubbleText.setStyle({ "align": "center", "color": "#FFFFFF", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "14px", "fontStyle": "bold", "stroke": "#FFFFFF", "resolution": 4 });

		// registerPasswordRequirementsText
		const registerPasswordRequirementsText = this.add.text(713, 414, "", {});
		registerPasswordRequirementsText.scaleX = 1.8487428237305858;
		registerPasswordRequirementsText.scaleY = 1.654471079768003;
		registerPasswordRequirementsText.text = "• At least 8 characters, one number, one\n  uppercase letter and one special character.";
		registerPasswordRequirementsText.setStyle({ "color": "#7a7a7a", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "8px", "fontStyle": "bold", "stroke": "#7a7a7a", "resolution": 4 });
		registerPasswordRequirementsText.setLineSpacing(4);

		// register_penguin_overlay_color
		this.register_penguin_overlay_color = this.add.image(168, 189, "create", "create-module/paperdollContentFill");
		this.register_penguin_overlay_color.name = "register_penguin_overlay_color";
		this.register_penguin_overlay_color.scaleX = 0.6366517767866403;
		this.register_penguin_overlay_color.scaleY = 0.6186047069759965;
		this.register_penguin_overlay_color.setOrigin(0, 0);
		this.register_penguin_overlay_color.tintFill = true;
		this.register_penguin_overlay_color.tintTopLeft = 3065014;
		this.register_penguin_overlay_color.tintTopRight = 3065014;
		this.register_penguin_overlay_color.tintBottomLeft = 3065014;
		this.register_penguin_overlay_color.tintBottomRight = 3065014;

		// register_create_penguin_display_text
		this.register_create_penguin_display_text = this.add.text(178, 583, "", {});
		this.register_create_penguin_display_text.scaleX = 1.4945494276515807;
		this.register_create_penguin_display_text.scaleY = 1.8598924079869041;
		this.register_create_penguin_display_text.text = "Penguin Name";
		this.register_create_penguin_display_text.setStyle({ "color": "#9c9c9cff", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "14px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// register_email_address_display_text
		this.register_email_address_display_text = this.add.text(722, 520, "", {});
		this.register_email_address_display_text.scaleX = 1.4945494276515807;
		this.register_email_address_display_text.scaleY = 1.8598924079869041;
		this.register_email_address_display_text.text = "Enter parent's email address";
		this.register_email_address_display_text.setStyle({ "color": "#9c9c9cff", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "12px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// register_enter_password_display_text
		this.register_enter_password_display_text = this.add.text(722, 300, "", {});
		this.register_enter_password_display_text.scaleX = 1.4945494276515807;
		this.register_enter_password_display_text.scaleY = 1.8598924079869041;
		this.register_enter_password_display_text.text = "Enter password";
		this.register_enter_password_display_text.setStyle({ "color": "#9c9c9cff", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "12px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// register_reenter_password_display_text
		this.register_reenter_password_display_text = this.add.text(722, 364, "", {});
		this.register_reenter_password_display_text.scaleX = 1.4945494276515807;
		this.register_reenter_password_display_text.scaleY = 1.8598924079869041;
		this.register_reenter_password_display_text.text = "Confirm Password";
		this.register_reenter_password_display_text.setStyle({ "color": "#9c9c9cff", "fontFamily": "Arial Rounded MT Bold, Nunito, Varela Round, sans-serif", "fontSize": "12px", "fontStyle": "bold", "stroke": "", "resolution": 4 });

		// registerPenguinColorDarkBlue
		const registerPenguinColorDarkBlue = this.add.image(778, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorDarkBlue.scaleX = 0.8345768673365528;
		registerPenguinColorDarkBlue.scaleY = 0.8397749370643428;
		registerPenguinColorDarkBlue.setOrigin(0, 0);
		registerPenguinColorDarkBlue.tintFill = true;
		registerPenguinColorDarkBlue.tintTopLeft = 2047112;
		registerPenguinColorDarkBlue.tintTopRight = 2047112;
		registerPenguinColorDarkBlue.tintBottomLeft = 2047112;
		registerPenguinColorDarkBlue.tintBottomRight = 2047112;
		registerPenguinColorDarkBlue.setData(this.penguinColorDataTag, penguinColors.dark_blue);

		// registerPenguinColorGreen
		const registerPenguinColorGreen = this.add.image(843, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorGreen.scaleX = 0.8345768673365528;
		registerPenguinColorGreen.scaleY = 0.8397749370643428;
		registerPenguinColorGreen.setOrigin(0, 0);
		registerPenguinColorGreen.tintFill = true;
		registerPenguinColorGreen.tintTopLeft = 3066993;
		registerPenguinColorGreen.tintTopRight = 3066993;
		registerPenguinColorGreen.tintBottomLeft = 3066993;
		registerPenguinColorGreen.tintBottomRight = 3066993;
		registerPenguinColorGreen.setData(this.penguinColorDataTag, penguinColors.green);

		// registerPenguinColorCoral
		const registerPenguinColorCoral = this.add.image(908, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorCoral.scaleX = 0.8345768673365528;
		registerPenguinColorCoral.scaleY = 0.8397749370643428;
		registerPenguinColorCoral.setOrigin(0, 0);
		registerPenguinColorCoral.tintFill = true;
		registerPenguinColorCoral.tintTopLeft = 16739179;
		registerPenguinColorCoral.tintTopRight = 16739179;
		registerPenguinColorCoral.tintBottomLeft = 16739179;
		registerPenguinColorCoral.tintBottomRight = 16739179;
		registerPenguinColorCoral.setData(this.penguinColorDataTag, penguinColors.coral);

		// registerPenguinColorYellow
		const registerPenguinColorYellow = this.add.image(973, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorYellow.scaleX = 0.8345768673365528;
		registerPenguinColorYellow.scaleY = 0.8397749370643428;
		registerPenguinColorYellow.setOrigin(0, 0);
		registerPenguinColorYellow.tintFill = true;
		registerPenguinColorYellow.tintTopLeft = 16767293;
		registerPenguinColorYellow.tintTopRight = 16767293;
		registerPenguinColorYellow.tintBottomLeft = 16767293;
		registerPenguinColorYellow.tintBottomRight = 16767293;
		registerPenguinColorYellow.setData(this.penguinColorDataTag, penguinColors.yellow);

		// registerPenguinColorPurple
		const registerPenguinColorPurple = this.add.image(1038, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorPurple.scaleX = 0.8345768673365528;
		registerPenguinColorPurple.scaleY = 0.8397749370643428;
		registerPenguinColorPurple.setOrigin(0, 0);
		registerPenguinColorPurple.tintFill = true;
		registerPenguinColorPurple.tintTopLeft = 6966419;
		registerPenguinColorPurple.tintTopRight = 6966419;
		registerPenguinColorPurple.tintBottomLeft = 6966419;
		registerPenguinColorPurple.tintBottomRight = 6966419;
		registerPenguinColorPurple.setData(this.penguinColorDataTag, penguinColors.purple);

		// registerPenguinColorDarkGreen
		const registerPenguinColorDarkGreen = this.add.image(1103, 98, "create", "create-module/swatchContentFill");
		registerPenguinColorDarkGreen.scaleX = 0.8345768673365528;
		registerPenguinColorDarkGreen.scaleY = 0.8397749370643428;
		registerPenguinColorDarkGreen.setOrigin(0, 0);
		registerPenguinColorDarkGreen.tintFill = true;
		registerPenguinColorDarkGreen.tintTopLeft = 1793568;
		registerPenguinColorDarkGreen.tintTopRight = 1793568;
		registerPenguinColorDarkGreen.tintBottomLeft = 1793568;
		registerPenguinColorDarkGreen.tintBottomRight = 1793568;
		registerPenguinColorDarkGreen.setData(this.penguinColorDataTag, penguinColors.dark_green);

		// registerPenguinColorOrange
		const registerPenguinColorOrange = this.add.image(713, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorOrange.scaleX = 0.8345768673365528;
		registerPenguinColorOrange.scaleY = 0.8397749370643428;
		registerPenguinColorOrange.setOrigin(0, 0);
		registerPenguinColorOrange.tintFill = true;
		registerPenguinColorOrange.tintTopLeft = 16747586;
		registerPenguinColorOrange.tintTopRight = 16747586;
		registerPenguinColorOrange.tintBottomLeft = 16747586;
		registerPenguinColorOrange.tintBottomRight = 16747586;
		registerPenguinColorOrange.setData(this.penguinColorDataTag, penguinColors.orange);

		// registerPenguinColorBlack
		const registerPenguinColorBlack = this.add.image(778, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorBlack.scaleX = 0.8345768673365528;
		registerPenguinColorBlack.scaleY = 0.8397749370643428;
		registerPenguinColorBlack.setOrigin(0, 0);
		registerPenguinColorBlack.tintFill = true;
		registerPenguinColorBlack.tintTopLeft = 3026478;
		registerPenguinColorBlack.tintTopRight = 3026478;
		registerPenguinColorBlack.tintBottomLeft = 3026478;
		registerPenguinColorBlack.tintBottomRight = 3026478;
		registerPenguinColorBlack.setData(this.penguinColorDataTag, penguinColors.black);

		// registerPenguinColorLightBlue
		const registerPenguinColorLightBlue = this.add.image(843, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorLightBlue.scaleX = 0.8345768673365528;
		registerPenguinColorLightBlue.scaleY = 0.8397749370643428;
		registerPenguinColorLightBlue.setOrigin(0, 0);
		registerPenguinColorLightBlue.tintFill = true;
		registerPenguinColorLightBlue.tintTopLeft = 3065087;
		registerPenguinColorLightBlue.tintTopRight = 3065087;
		registerPenguinColorLightBlue.tintBottomLeft = 3065087;
		registerPenguinColorLightBlue.tintBottomRight = 3065087;
		registerPenguinColorLightBlue.setData(this.penguinColorDataTag, penguinColors.light_blue);

		// registerPenguinColorLime
		const registerPenguinColorLime = this.add.image(908, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorLime.scaleX = 0.8345768673365528;
		registerPenguinColorLime.scaleY = 0.8397749370643428;
		registerPenguinColorLime.setOrigin(0, 0);
		registerPenguinColorLime.tintFill = true;
		registerPenguinColorLime.tintTopLeft = 8191744;
		registerPenguinColorLime.tintTopRight = 8191744;
		registerPenguinColorLime.tintBottomLeft = 8191744;
		registerPenguinColorLime.tintBottomRight = 8191744;
		registerPenguinColorLime.setData(this.penguinColorDataTag, penguinColors.lime);

		// registerPenguinColorBrown
		const registerPenguinColorBrown = this.add.image(973, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorBrown.scaleX = 0.8345768673365528;
		registerPenguinColorBrown.scaleY = 0.8397749370643428;
		registerPenguinColorBrown.setOrigin(0, 0);
		registerPenguinColorBrown.tintFill = true;
		registerPenguinColorBrown.tintTopLeft = 9268799;
		registerPenguinColorBrown.tintTopRight = 9268799;
		registerPenguinColorBrown.tintBottomLeft = 9268799;
		registerPenguinColorBrown.tintBottomRight = 9268799;
		registerPenguinColorBrown.setData(this.penguinColorDataTag, penguinColors.brown);

		// registerPenguinColorPink
		const registerPenguinColorPink = this.add.image(1038, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorPink.scaleX = 0.8345768673365528;
		registerPenguinColorPink.scaleY = 0.8397749370643428;
		registerPenguinColorPink.setOrigin(0, 0);
		registerPenguinColorPink.tintFill = true;
		registerPenguinColorPink.tintTopLeft = 16736162;
		registerPenguinColorPink.tintTopRight = 16736162;
		registerPenguinColorPink.tintBottomLeft = 16736162;
		registerPenguinColorPink.tintBottomRight = 16736162;
		registerPenguinColorPink.setData(this.penguinColorDataTag, penguinColors.pink);

		// registerPenguinColorRed
		const registerPenguinColorRed = this.add.image(1103, 162, "create", "create-module/swatchContentFill");
		registerPenguinColorRed.scaleX = 0.8345768673365528;
		registerPenguinColorRed.scaleY = 0.8397749370643428;
		registerPenguinColorRed.setOrigin(0, 0);
		registerPenguinColorRed.tintFill = true;
		registerPenguinColorRed.tintTopLeft = 15022389;
		registerPenguinColorRed.tintTopRight = 15022389;
		registerPenguinColorRed.tintBottomLeft = 15022389;
		registerPenguinColorRed.tintBottomRight = 15022389;
		registerPenguinColorRed.setData(this.penguinColorDataTag, penguinColors.red);

		// registerPenguinColorTealNotSelectedOverlay
		const registerPenguinColorTealNotSelectedOverlay = this.add.image(712, 97, "create", "create-module/swatchOutline");
		registerPenguinColorTealNotSelectedOverlay.scaleX = 0.8591034413975879;
		registerPenguinColorTealNotSelectedOverlay.scaleY = 0.856933180792397;
		registerPenguinColorTealNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorTealNotSelectedOverlay.tintFill = true;
		registerPenguinColorTealNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorTealNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorTealNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorTealNotSelectedOverlay.tintBottomRight = 0;

		// register_penguin_color_blue_not_selected_overlay
		const registerPenguinColorDarkBlueNotSelectedOverlay = this.add.image(778, 98, "create", "create-module/swatchOutline");
		registerPenguinColorDarkBlueNotSelectedOverlay.scaleX = 0.8354456763003091;
		registerPenguinColorDarkBlueNotSelectedOverlay.scaleY = 0.8398088895446231;
		registerPenguinColorDarkBlueNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorDarkBlueNotSelectedOverlay.tintFill = true;
		registerPenguinColorDarkBlueNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorDarkBlueNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorDarkBlueNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorDarkBlueNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorGreenNotSelectedOverlay
		const registerPenguinColorGreenNotSelectedOverlay = this.add.image(842, 97, "create", "create-module/swatchOutline");
		registerPenguinColorGreenNotSelectedOverlay.scaleX = 0.8591034413975879;
		registerPenguinColorGreenNotSelectedOverlay.scaleY = 0.856933180792397;
		registerPenguinColorGreenNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorGreenNotSelectedOverlay.tintFill = true;
		registerPenguinColorGreenNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorGreenNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorGreenNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorGreenNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorCoralNotSelectedOverlay
		const registerPenguinColorCoralNotSelectedOverlay = this.add.image(907, 97, "create", "create-module/swatchOutline");
		registerPenguinColorCoralNotSelectedOverlay.scaleX = 0.8591034413975879;
		registerPenguinColorCoralNotSelectedOverlay.scaleY = 0.856933180792397;
		registerPenguinColorCoralNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorCoralNotSelectedOverlay.tintFill = true;
		registerPenguinColorCoralNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorCoralNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorCoralNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorCoralNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorYellowNotSelectedOverlay
		const registerPenguinColorYellowNotSelectedOverlay = this.add.image(972, 97, "create", "create-module/swatchOutline");
		registerPenguinColorYellowNotSelectedOverlay.scaleX = 0.8591034413975879;
		registerPenguinColorYellowNotSelectedOverlay.scaleY = 0.856933180792397;
		registerPenguinColorYellowNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorYellowNotSelectedOverlay.tintFill = true;
		registerPenguinColorYellowNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorYellowNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorYellowNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorYellowNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorPurpleNotSelectedOverlay
		const registerPenguinColorPurpleNotSelectedOverlay = this.add.image(1038, 98, "create", "create-module/swatchOutline");
		registerPenguinColorPurpleNotSelectedOverlay.scaleX = 0.8382221092546285;
		registerPenguinColorPurpleNotSelectedOverlay.scaleY = 0.8437424249603463;
		registerPenguinColorPurpleNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorPurpleNotSelectedOverlay.tintFill = true;
		registerPenguinColorPurpleNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorPurpleNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorPurpleNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorPurpleNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorDarkGreenNotSelectedOverlay
		const registerPenguinColorDarkGreenNotSelectedOverlay = this.add.image(1103, 98, "create", "create-module/swatchOutline");
		registerPenguinColorDarkGreenNotSelectedOverlay.scaleX = 0.8376081125208638;
		registerPenguinColorDarkGreenNotSelectedOverlay.scaleY = 0.8492329747082579;
		registerPenguinColorDarkGreenNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorDarkGreenNotSelectedOverlay.tintFill = true;
		registerPenguinColorDarkGreenNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorDarkGreenNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorDarkGreenNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorDarkGreenNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorOrangeNotSelectedOverlay
		const registerPenguinColorOrangeNotSelectedOverlay = this.add.image(712, 162, "create", "create-module/swatchOutline");
		registerPenguinColorOrangeNotSelectedOverlay.scaleX = 0.8591034413975879;
		registerPenguinColorOrangeNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorOrangeNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorOrangeNotSelectedOverlay.tintFill = true;
		registerPenguinColorOrangeNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorOrangeNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorOrangeNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorOrangeNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorBlackNotSelectedOverlay
		const registerPenguinColorBlackNotSelectedOverlay = this.add.image(778, 162, "create", "create-module/swatchOutline");
		registerPenguinColorBlackNotSelectedOverlay.scaleX = 0.8332509727810387;
		registerPenguinColorBlackNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorBlackNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorBlackNotSelectedOverlay.tintFill = true;
		registerPenguinColorBlackNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorBlackNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorBlackNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorBlackNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorLightBlueNotSelectedOverlay
		const registerPenguinColorLightBlueNotSelectedOverlay = this.add.image(843, 162, "create", "create-module/swatchOutline");
		registerPenguinColorLightBlueNotSelectedOverlay.scaleX = 0.8287994823580699;
		registerPenguinColorLightBlueNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorLightBlueNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorLightBlueNotSelectedOverlay.tintFill = true;
		registerPenguinColorLightBlueNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorLightBlueNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorLightBlueNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorLightBlueNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorLimeNotSelectedOverlay
		const registerPenguinColorLimeNotSelectedOverlay = this.add.image(909, 162, "create", "create-module/swatchOutline");
		registerPenguinColorLimeNotSelectedOverlay.scaleX = 0.8287994823580699;
		registerPenguinColorLimeNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorLimeNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorLimeNotSelectedOverlay.tintFill = true;
		registerPenguinColorLimeNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorLimeNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorLimeNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorLimeNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorBrownNotSelectedOverlay
		const registerPenguinColorBrownNotSelectedOverlay = this.add.image(973, 162, "create", "create-module/swatchOutline");
		registerPenguinColorBrownNotSelectedOverlay.scaleX = 0.8234206148957577;
		registerPenguinColorBrownNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorBrownNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorBrownNotSelectedOverlay.tintFill = true;
		registerPenguinColorBrownNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorBrownNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorBrownNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorBrownNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorPinkNotSelectedOverlay
		const registerPenguinColorPinkNotSelectedOverlay = this.add.image(1038, 162, "create", "create-module/swatchOutline");
		registerPenguinColorPinkNotSelectedOverlay.scaleX = 0.8234206148957577;
		registerPenguinColorPinkNotSelectedOverlay.scaleY = 0.8440148490195766;
		registerPenguinColorPinkNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorPinkNotSelectedOverlay.tintFill = true;
		registerPenguinColorPinkNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorPinkNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorPinkNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorPinkNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorRedNotSelectedOverlay
		const registerPenguinColorRedNotSelectedOverlay = this.add.image(1104, 163, "create", "create-module/swatchOutline");
		registerPenguinColorRedNotSelectedOverlay.scaleX = 0.8234206148957577;
		registerPenguinColorRedNotSelectedOverlay.scaleY = 0.8220667164927843;
		registerPenguinColorRedNotSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorRedNotSelectedOverlay.tintFill = true;
		registerPenguinColorRedNotSelectedOverlay.tintTopLeft = 0;
		registerPenguinColorRedNotSelectedOverlay.tintTopRight = 0;
		registerPenguinColorRedNotSelectedOverlay.tintBottomLeft = 0;
		registerPenguinColorRedNotSelectedOverlay.tintBottomRight = 0;

		// registerPenguinColorTealSelectedOverlay
		const registerPenguinColorTealSelectedOverlay = this.add.image(712, 97, "create", "create-module/swatchSelected");
		registerPenguinColorTealSelectedOverlay.scaleX = 0.8517664006439605;
		registerPenguinColorTealSelectedOverlay.scaleY = 0.8440533587455629;
		registerPenguinColorTealSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorTealSelectedOverlay.visible = true;

		// register_penguin_color_blue_selected_overlay
		const registerPenguinColorDarkBlueSelectedOverlay = this.add.image(778, 98, "create", "create-module/swatchSelected");
		registerPenguinColorDarkBlueSelectedOverlay.scaleX = 0.8354456763003091;
		registerPenguinColorDarkBlueSelectedOverlay.scaleY = 0.8398088895446231;
		registerPenguinColorDarkBlueSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorDarkBlueSelectedOverlay.visible = false;

		// registerPenguinColorGreenSelectedOverlay
		const registerPenguinColorGreenSelectedOverlay = this.add.image(842, 97, "create", "create-module/swatchSelected");
		registerPenguinColorGreenSelectedOverlay.scaleX = 0.8420622665841403;
		registerPenguinColorGreenSelectedOverlay.scaleY = 0.8425738698217964;
		registerPenguinColorGreenSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorGreenSelectedOverlay.visible = false;

		// registerPenguinColorCoralSelectedOverlay
		const registerPenguinColorCoralSelectedOverlay = this.add.image(907, 97, "create", "create-module/swatchSelected");
		registerPenguinColorCoralSelectedOverlay.scaleX = 0.8493544167552075;
		registerPenguinColorCoralSelectedOverlay.scaleY = 0.8474461268955638;
		registerPenguinColorCoralSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorCoralSelectedOverlay.visible = false;

		// registerPenguinColorYellowSelectedOverlay
		const registerPenguinColorYellowSelectedOverlay = this.add.image(972, 97, "create", "create-module/swatchSelected");
		registerPenguinColorYellowSelectedOverlay.scaleX = 0.8493544167552075;
		registerPenguinColorYellowSelectedOverlay.scaleY = 0.8474461268955638;
		registerPenguinColorYellowSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorYellowSelectedOverlay.visible = false;

		// registerPenguinColorPurpleSelectedOverlay
		const registerPenguinColorPurpleSelectedOverlay = this.add.image(1038, 98, "create", "create-module/swatchSelected");
		registerPenguinColorPurpleSelectedOverlay.scaleX = 0.8332158188054465;
		registerPenguinColorPurpleSelectedOverlay.scaleY = 0.8317142339371845;
		registerPenguinColorPurpleSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorPurpleSelectedOverlay.visible = false;

		// registerPenguinColorDarkGreenSelectedOverlay
		const registerPenguinColorDarkGreenSelectedOverlay = this.add.image(1103, 98, "create", "create-module/swatchSelected");
		registerPenguinColorDarkGreenSelectedOverlay.scaleX = 0.82613177790062;
		registerPenguinColorDarkGreenSelectedOverlay.scaleY = 0.8317142339371845;
		registerPenguinColorDarkGreenSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorDarkGreenSelectedOverlay.visible = false;

		// registerPenguinColorOrangeSelectedOverlay
		const registerPenguinColorOrangeSelectedOverlay = this.add.image(712, 162, "create", "create-module/swatchSelected");
		registerPenguinColorOrangeSelectedOverlay.scaleX = 0.8431499251163271;
		registerPenguinColorOrangeSelectedOverlay.scaleY = 0.839838496227611;
		registerPenguinColorOrangeSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorOrangeSelectedOverlay.visible = false;

		// registerPenguinColorBlackSelectedOverlay
		const registerPenguinColorBlackSelectedOverlay = this.add.image(778, 162, "create", "create-module/swatchSelected");
		registerPenguinColorBlackSelectedOverlay.scaleX = 0.8350168830529625;
		registerPenguinColorBlackSelectedOverlay.scaleY = 0.839838496227611;
		registerPenguinColorBlackSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorBlackSelectedOverlay.visible = false;

		// registerPenguinColorLightBlueSelectedOverlay
		const registerPenguinColorLightBlueSelectedOverlay = this.add.image(843, 162, "create", "create-module/swatchSelected");
		registerPenguinColorLightBlueSelectedOverlay.scaleX = 0.8236150038698904;
		registerPenguinColorLightBlueSelectedOverlay.scaleY = 0.839838496227611;
		registerPenguinColorLightBlueSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorLightBlueSelectedOverlay.visible = false;

		// registerPenguinColorLimeSelectedOverlay
		const registerPenguinColorLimeSelectedOverlay = this.add.image(909, 162, "create", "create-module/swatchSelected");
		registerPenguinColorLimeSelectedOverlay.scaleX = 0.8236150038698904;
		registerPenguinColorLimeSelectedOverlay.scaleY = 0.839838496227611;
		registerPenguinColorLimeSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorLimeSelectedOverlay.visible = false;

		// registerPenguinColorBrownSelectedOverlay
		const registerPenguinColorBrownSelectedOverlay = this.add.image(973, 161, "create", "create-module/swatchSelected");
		registerPenguinColorBrownSelectedOverlay.scaleX = 0.8135439677775654;
		registerPenguinColorBrownSelectedOverlay.scaleY = 0.8502526259280397;
		registerPenguinColorBrownSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorBrownSelectedOverlay.visible = false;

		// registerPenguinColorPinkSelectedOverlay
		const registerPenguinColorPinkSelectedOverlay = this.add.image(1038, 162, "create", "create-module/swatchSelected");
		registerPenguinColorPinkSelectedOverlay.scaleX = 0.8135439677775654;
		registerPenguinColorPinkSelectedOverlay.scaleY = 0.8375142830234344;
		registerPenguinColorPinkSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorPinkSelectedOverlay.visible = false;

		// registerPenguinColorRedSelectedOverlay
		const registerPenguinColorRedSelectedOverlay = this.add.image(1104, 163, "create", "create-module/swatchSelected");
		registerPenguinColorRedSelectedOverlay.scaleX = 0.8135439677775654;
		registerPenguinColorRedSelectedOverlay.scaleY = 0.8177652768366382;
		registerPenguinColorRedSelectedOverlay.setOrigin(0, 0);
		registerPenguinColorRedSelectedOverlay.visible = false;

		// registerPenguinNameErrorBubble
		const registerPenguinNameErrorBubble = this.add.image(307, 494, "create", "create-module/errorBubble");
		registerPenguinNameErrorBubble.scaleX = 0.5341448617671243;
		registerPenguinNameErrorBubble.scaleY = 0.6571161645273013;
		registerPenguinNameErrorBubble.setOrigin(0.5, 0.17801);
		registerPenguinNameErrorBubble.visible = false;

		// registerPenguinEmailErrorBubble
		const registerPenguinEmailErrorBubble = this.add.image(846, 638, "create", "create-module/errorBubble");
		registerPenguinEmailErrorBubble.scaleX = 0.5341448617671243;
		registerPenguinEmailErrorBubble.scaleY = 0.6571161645273013;
		registerPenguinEmailErrorBubble.setOrigin(0.5, 0.17801);
		registerPenguinEmailErrorBubble.flipY = true;
		registerPenguinEmailErrorBubble.visible = false;

		// registerPenguinPasswordErrorBubble
		const registerPenguinPasswordErrorBubble = this.add.image(849, 479, "create", "create-module/errorBubble");
		registerPenguinPasswordErrorBubble.scaleX = 0.5341448617671243;
		registerPenguinPasswordErrorBubble.scaleY = 0.6571161645273013;
		registerPenguinPasswordErrorBubble.setOrigin(0.5, 0.17801);
		registerPenguinPasswordErrorBubble.flipY = true;
		registerPenguinPasswordErrorBubble.visible = false;

		// bitmaptext_1
		const registerPenguinNameErrorBubbleText = this.add.bitmapText(207, 508, "BurbankSmallBold", "Username is not valid");
		registerPenguinNameErrorBubbleText.scaleX = 0.6333024185274249;
		registerPenguinNameErrorBubbleText.scaleY = 0.7938425303038038;
		registerPenguinNameErrorBubbleText.tintTopLeft = 65536;
		registerPenguinNameErrorBubbleText.tintTopRight = 0;
		registerPenguinNameErrorBubbleText.tintBottomLeft = 0;
		registerPenguinNameErrorBubbleText.tintBottomRight = 393216;
		registerPenguinNameErrorBubbleText.text = "Username is not valid";
		registerPenguinNameErrorBubbleText.fontSize = 32;
		registerPenguinNameErrorBubbleText.visible = false;

		// Dom elements start here
		const inputPaddingX = 20;
		const inputPaddingY = 10;

		// Username input starts here
		const usernameInputWidth = registerChoosePenguinNameBox.displayWidth - (inputPaddingX * 2);
		const usernameInputHeight = registerChoosePenguinNameBox.displayHeight - (inputPaddingY * 2);
		this.usernameInput = this.add.dom(registerChoosePenguinNameBox.x + inputPaddingX + usernameInputWidth / 2,
  			registerChoosePenguinNameBox.y + inputPaddingY + usernameInputHeight / 2,
  			"input",
  			createInputCss(usernameInputWidth, usernameInputHeight)
		);

		this.usernameInput.setOrigin(0.5, 0.5);
		this.usernameInput.node.id = "register_username_input";
		this.usernameInput.node.type = "text";
		this.usernameInput.node.autocomplete = "off";
		this.usernameInput.node.spellcheck = false;
		this.usernameInput.node.addEventListener("input", (value) => {
			onUsernameInput(this, value);
		});
		// Username input ends here

		// Password input starts here
		const passwordInputWidth = registerCreatePasswordFirstBox.displayWidth - (inputPaddingX * 2);
		const passwordInputHeight = registerCreatePasswordFirstBox.displayHeight - (inputPaddingY * 2);
		this.passwordInput = this.add.dom(registerCreatePasswordFirstBox.x + inputPaddingX + passwordInputWidth / 2,
  			registerCreatePasswordFirstBox.y + inputPaddingY + passwordInputHeight / 2,
  			"input",
  			createInputCss(passwordInputWidth, passwordInputHeight)
		);

		this.passwordInput.setOrigin(0.5, 0.5);
		this.passwordInput.node.id = "register_password_input";
		this.passwordInput.node.type = "password";
		this.passwordInput.node.autocomplete = "off";
		this.passwordInput.node.spellcheck = false;
		this.passwordInput.node.addEventListener("input", (value) => {
			onPasswordInput(this, value);
		});
		// Password input ends here

		// Confirm password input starts here
		const confirmPasswordInputWidth = registerCreatePasswordSecondBox.displayWidth - (inputPaddingX * 2);
		const confirmPasswordInputHeight = registerCreatePasswordSecondBox.displayHeight - (inputPaddingY * 2);
		this.confirmPasswordInput = this.add.dom(registerCreatePasswordSecondBox.x + inputPaddingX + confirmPasswordInputWidth / 2,
  			registerCreatePasswordSecondBox.y + inputPaddingY + confirmPasswordInputHeight / 2,
  			"input",
  			createInputCss(confirmPasswordInputWidth, confirmPasswordInputHeight)
		);

		this.confirmPasswordInput.setOrigin(0.5, 0.5);
		this.confirmPasswordInput.node.id = "register_confirm_password_input";
		this.confirmPasswordInput.node.type = "password";
		this.confirmPasswordInput.node.autocomplete = "off";
		this.confirmPasswordInput.node.spellcheck = false;
		this.confirmPasswordInput.node.addEventListener("input", (value) => {
			onSecondPasswordInput(this, value);
		});
		// Confirm password input ends here

		// Email input starts here
		const emailInputWidth = registerParentsEmailBox.displayWidth - (inputPaddingX * 2);
		const emailInputHeight = registerParentsEmailBox.displayHeight - (inputPaddingY * 2);
		this.emailInput = this.add.dom(registerParentsEmailBox.x + inputPaddingX + emailInputWidth / 2,
  			registerParentsEmailBox.y + inputPaddingY + emailInputHeight / 2,
  			"input",
  			createInputCss(emailInputWidth, emailInputHeight)
		);

		this.emailInput.setOrigin(0.5, 0.5);
		this.emailInput.node.id = "register_email_input";
		this.emailInput.node.type = "text";
		this.emailInput.node.autocomplete = "off";
		this.emailInput.node.spellcheck = false;
		this.emailInput.node.addEventListener("input", (value) => {
			onEmailInput(this, value);
		});
		// Email input ends here

		// Dom elements end here

		// Setting all interactives sprites starts here
		registerFinishLoginButton.setInteractive({ useHandCursor: true });
		registerFinishLoginButtonHover.setInteractive({ useHandCursor: true });
		registerPenguinColorTealNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorDarkBlueNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorGreenNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorCoralNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorYellowNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorPurpleNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorDarkGreenNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorOrangeNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorBlackNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorLightBlueNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorLimeNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorBrownNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorPinkNotSelectedOverlay.setInteractive({ useHandCursor: true });
		registerPenguinColorRedNotSelectedOverlay.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		// Register button events start here
		registerFinishLoginButton.on("pointerover", () => {
			registerFinishLoginButton.visible = false;
			registerFinishLoginButtonHover.visible = true;
		});

		registerFinishLoginButtonHover.on("pointerout", () => {
			registerFinishLoginButton.visible = true;
			registerFinishLoginButtonHover.visible = false;
		});

		registerFinishLoginButtonHover.on("pointerdown", () => {
			registerPenguin({
				username: this.username,
				password: this.password,
				secondPassword: this.confirmPassword,
				email: this.email,
				penguinColor: this.penguinColor
			});
		});
		// Register button events end here

		// All color related events start here
		// Teal
		registerPenguinColorTealNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorTealSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorTeal);
			updateSelectedColor(this, registerPenguinColorTealSelectedOverlay);
		});

		// Dark Blue
		registerPenguinColorDarkBlueNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorDarkBlueSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorDarkBlue);
			updateSelectedColor(this, registerPenguinColorDarkBlueSelectedOverlay);
		});

		// Green
		registerPenguinColorGreenNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorGreenSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorGreen);
			updateSelectedColor(this, registerPenguinColorGreenSelectedOverlay);
		});

		// Coral
		registerPenguinColorCoralNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorCoralSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorCoral);
			updateSelectedColor(this, registerPenguinColorCoralSelectedOverlay);
		});

		// Yellow
		registerPenguinColorYellowNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorYellowSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorYellow);
			updateSelectedColor(this, registerPenguinColorYellowSelectedOverlay);
		});

		// Purple
		registerPenguinColorPurpleNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorPurpleSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorPurple);
			updateSelectedColor(this, registerPenguinColorPurpleSelectedOverlay);
		});

		// Dark Green
		registerPenguinColorDarkGreenNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorDarkGreenSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorDarkGreen);
			updateSelectedColor(this, registerPenguinColorDarkGreenSelectedOverlay);
		});

		// Orange
		registerPenguinColorOrangeNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorOrangeSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorOrange);
			updateSelectedColor(this, registerPenguinColorOrangeSelectedOverlay);
		});

		// Black
		registerPenguinColorBlackNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorBlackSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorBlack);
			updateSelectedColor(this, registerPenguinColorBlackSelectedOverlay);
		});

		// Light Blue
		registerPenguinColorLightBlueNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorLightBlueSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorLightBlue);
			updateSelectedColor(this, registerPenguinColorLightBlueSelectedOverlay);
		});

		// Lime
		registerPenguinColorLimeNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorLimeSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorLime);
			updateSelectedColor(this, registerPenguinColorLimeSelectedOverlay);
		});

		// Brown
		registerPenguinColorBrownNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorBrownSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorBrown);
			updateSelectedColor(this, registerPenguinColorBrownSelectedOverlay);
		});

		// Pink
		registerPenguinColorPinkNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorPinkSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorPink);
			updateSelectedColor(this, registerPenguinColorPinkSelectedOverlay);
		});

		// Red
		registerPenguinColorRedNotSelectedOverlay.on("pointerdown", () => {
			registerPenguinColorRedSelectedOverlay.visible = true;
			updatePenguinColor(this, registerPenguinColorRed);
			updateSelectedColor(this, registerPenguinColorRedSelectedOverlay);
		});
		// All color related events end here

		// Some random extra stuff
		this.currentSelectedColor = registerPenguinColorTealSelectedOverlay;

		// Emit event
		this.events.once("shutdown", this.shutdown);
		this.events.emit("scene-awake");
	}

	shutdown() {
		this.usernameInput.destroy();
		this.passwordInput.destroy();
		this.confirmPasswordInput.destroy();
		this.emailInput.destroy();
	}	
}