import Phaser from "phaser";
import { getColorById } from './registerHelper.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { openActivation } from "../activation/activationHelper.js";
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';
import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { SCENE_REGISTER_CONFIRMATION, SCENE_START_SCREEN } from '../sceneNames.js';
import confirmation from '../../gamedata/register/confirmation.json';

const ART_SCALE = 2 / 2.25;
const FONT = "Burbank, Arial Rounded MT Bold, sans-serif";

export class RegisterConfirmationScene extends BaseScene {
    constructor() {
        super(SCENE_REGISTER_CONFIRMATION);
    }

	init(data) {
		super.init(data);
		this.username = data.username ?? "";
		this.email = data.email ?? "";
		this.penguinColor = data.penguinColor ?? 15;
		this.password = data.password;
		this.emailSent = data.emailSent ?? false;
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
	}

	createContent() {
		// confirmationStage
		const confirmationStage = this.add.rectangle(0, 0, 1520, 960, 0x21C0F0);
		confirmationStage.setOrigin(0, 0);

		// confirmationBackground
		const confirmationBackground = this.add.image(0, 0, "create", "create-module/mainBackgroundConfirmation");
		confirmationBackground.setOrigin(0, 0);
		confirmationBackground.setDisplaySize(1520, 960);

		// confirmationLogo
		const confirmationLogo = this.add.image(36, -4, "create", "create-module/logo");
		confirmationLogo.setOrigin(0, 0);
		confirmationLogo.setScale(1);
		confirmationLogo.setInteractive({ useHandCursor: true });

		// confirmationPanel
		const confirmationPanel = this.add.image(54.9, 57.2, "create", "create-module/confirmationAsset");
		confirmationPanel.setOrigin(0, 0);
		confirmationPanel.setScale(0.9745, 0.9163);

		// confirmationPaperDoll
		const confirmationPaperDoll = this.add.image(340, 196, "create", "create-module/paperdollAlternateOutline");
		confirmationPaperDoll.setOrigin(0, 0);
		confirmationPaperDoll.setScale(ART_SCALE);

		// confirmationColorFill
		const confirmationColorFill = this.add.image(340, 196, "create", "create-module/paperdollAlternateContentFill");
		confirmationColorFill.setOrigin(0, 0);
		confirmationColorFill.setScale(ART_SCALE);
		confirmationColorFill.setTint(getColorById(this.penguinColor)).setTintMode(Phaser.TintModes.FILL);

		// confirmationEnvelope
		const confirmationEnvelope = this.add.image(344, 300, "create", "create-module/envelope");
		confirmationEnvelope.setOrigin(0.5, 0.5);
		confirmationEnvelope.setScale(ART_SCALE * 0.816);

		// confirmationChatText
		const confirmationChatText = this.add.text(783, 200, confirmation.chat, { "color": "#313131", "fontFamily": FONT, "fontSize": "28px", "align": "center", "resolution": 2 });
		confirmationChatText.setOrigin(0.5, 0.5);
		confirmationChatText.setWordWrapWidth(280);

		// confirmationPenguinName
		const confirmationPenguinName = this.add.text(537, 738, this.username, { "color": "#22A4F3", "fontFamily": FONT, "fontSize": "44px", "resolution": 2 });
		confirmationPenguinName.setOrigin(0.5, 0);

		// confirmationInfoText
		const confirmationInfoText = this.add.text(531, 794, confirmation.info, { "color": "#616161", "fontFamily": FONT, "fontSize": "16px", "align": "center", "resolution": 2 });
		confirmationInfoText.setOrigin(0.5, 0);
		confirmationInfoText.setWordWrapWidth(810);

		// confirmationActivationText
		const confirmationActivationText = this.add.text(538, 820, confirmation.activation, { "color": "#616161", "fontFamily": FONT, "fontSize": "20px", "fontStyle": "normal", "resolution": 2 });
		confirmationActivationText.setOrigin(0.5, 0);

		// confirmationEmailText
		const confirmationEmailText = this.add.text(538, 844, this.email, { "color": "#616161", "fontFamily": FONT, "fontSize": "20px", "resolution": 2 });
		confirmationEmailText.setOrigin(0.5, 0);

		// confirmationResendText
		const confirmationResendText = this.add.text(538, 870, "Didn't get an email?", { "color": "#22A4F3", "fontFamily": FONT, "fontSize": "20px", "resolution": 2 });
		confirmationResendText.setOrigin(0.5, 0);
		confirmationResendText.setInteractive({ useHandCursor: true });
		confirmationResendText.visible = this.emailSent;

		// confirmationBadge
		const confirmationBadge = this.add.image(1221, 222, "create", "create-module/badge0001");
		confirmationBadge.setOrigin(0.5, 0.5);
		confirmationBadge.setScale(ART_SCALE);

		// confirmationMemberTitle
		const confirmationMemberTitle = this.add.text(1221, 310, confirmation.membershipTitle, { "color": "#0280CD", "fontFamily": FONT, "fontSize": "34px", "resolution": 2 });
		confirmationMemberTitle.setOrigin(0.5, 0);

		// confirmationMemberPerks
		confirmation.membershipPerks.forEach((perk, index) => {
			const perkY = 380 + index * 66;

			const heading = this.add.text(1221, perkY, perk.heading, { "color": "#616161", "fontFamily": FONT, "fontSize": "23px", "resolution": 2 });
			heading.setOrigin(0.5, 0);

			const body = this.add.text(1221, perkY + 27, perk.body, { "color": "#616161", "fontFamily": FONT, "fontSize": "23px", "fontStyle": "normal", "resolution": 2 });
			body.setOrigin(0.5, 0);
		});

		// confirmationMemberButton
		const confirmationMemberButton = this.add.image(1047.9, 754.8, "create", "create-module/memberButton");
		confirmationMemberButton.setOrigin(0, 0);
		confirmationMemberButton.setScale(ART_SCALE);
		confirmationMemberButton.setInteractive({ useHandCursor: true });

		// confirmationMemberButtonText
		const confirmationMemberButtonText = this.add.text(1221, 793, confirmation.learnMore, { "color": "#5A3200", "fontFamily": FONT, "fontSize": "24px", "align": "center", "stroke": "#FFE9A6", "strokeThickness": 3, "resolution": 2 });
		confirmationMemberButtonText.setOrigin(0.5, 0.5);
		confirmationMemberButtonText.setLineSpacing(-6);

		// events
		addButtonStates(confirmationMemberButton, "create-module/memberButton");

		confirmationResendText.on("pointerup", () => {
			openActivation({
				view: "change",
				username: this.username,
				password: this.password,
				email: this.email
			});
		});

		confirmationLogo.on("pointerup", () => {
			displayLoading(SCENE_REGISTER_CONFIRMATION, "Loading");
			removeLoading({
				"currentScene": SCENE_REGISTER_CONFIRMATION,
				"goToScene": SCENE_START_SCREEN,
				"goToSceneText": null,
				"callback": null
			});
		});
	}
}
