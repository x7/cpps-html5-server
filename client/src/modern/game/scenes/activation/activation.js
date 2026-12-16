import { BaseScene } from "../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { SCENE_ACTIVATION } from "../sceneNames.js";
import { addActivationButton, closeActivation, sendEmail, showActivationView } from "./activationHelper.js";

export class ActivationScene extends BaseScene {
	constructor() {
		super(SCENE_ACTIVATION);
	}

	init(data) {
		super.init(data);

		this.firstView = data.view ?? "oops";
		this.username = data.username;
		this.password = data.password;
		this.email = data.email ?? "";
		this.inputs = data.inputs ?? [];
		this.sending = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "activation",
			paths: ["assets/interfaces/activation/activation.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		// activationCover
		const activationCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		activationCover.setOrigin(0, 0);

		// activationPopup
		const activationPopup = this.add.image(330, 133, "activation", "activation/happy");
		activationPopup.setOrigin(0, 0);

		// activationClose
		const activationClose = this.add.image(1202, 153, "activation", "activation/close");
		activationClose.setOrigin(0, 0);

		// oopsView
		const oopsView = this.add.container(0, 0);

		// oopsPanel
		const oopsPanel = this.add.image(684, 345, "activation", "activation/messagePanel");
		oopsPanel.setOrigin(0, 0);

		// oopsTitle
		const oopsTitle = this.add.text(708, 288, "Oops!", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a" });

		// oopsMessage
		const oopsMessage = this.add.text(708, 430, "Your parent needs to activate your account so you can keep playing. Ask them to check their email for the activation link.", { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#3a611a", wordWrap: { width: 510 } });
		oopsMessage.setOrigin(0, 0.5);
		oopsView.add([oopsPanel, oopsTitle, oopsMessage]);

		addActivationButton(this, oopsView, 685, 613, "wideButton", "Didn't get an email?", () => showActivationView(this, "change"));
		addActivationButton(this, oopsView, 1040, 613, "okButton", "OK", () => closeActivation(this));

		// changeView
		const changeView = this.add.container(0, 0);

		// changeTitle
		const changeTitle = this.add.text(710, 306, "Resend activation email to:", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a", wordWrap: { width: 516 } });

		// changeInputBox
		const changeInputBox = this.add.image(678, 436, "activation", "activation/input");
		changeInputBox.setOrigin(0, 0);
		changeView.add([changeTitle, changeInputBox]);

		addActivationButton(this, changeView, 967, 612, "sendButton", "Send Email", () => sendEmail(this));

		// changeErrorBubble
		const changeErrorBubble = this.add.container(0, 0);

		// changeErrorBubbleImage
		const changeErrorBubbleImage = this.add.image(689, 324, "activation", "activation/bubble");
		changeErrorBubbleImage.setOrigin(0, 0);

		// changeErrorText
		const changeErrorText = this.add.text(958, 377, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#6abefc", align: "center", wordWrap: { width: 480 } });
		changeErrorText.setOrigin(0.5, 0.5);
		changeErrorBubble.add([changeErrorBubbleImage, changeErrorText]);
		changeView.add(changeErrorBubble);

		// confirmView
		const confirmView = this.add.container(0, 0);

		// confirmTitle
		const confirmTitle = this.add.text(710, 290, "Ask your parent to check their email.", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a", wordWrap: { width: 516 } });

		// confirmSentTo
		const confirmSentTo = this.add.text(710, 410, "An activation link was sent to", { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#00408a" });

		// confirmEmail
		const confirmEmail = this.add.text(710, 449, "", { fontFamily: "cpBurbankSmallBold", fontSize: "22px", color: "#00408a", wordWrap: { width: 516, useAdvancedWrap: true } });
		confirmView.add([confirmTitle, confirmSentTo, confirmEmail]);

		addActivationButton(this, confirmView, 967, 612, "sendButton", "OK", () => closeActivation(this));

		// Dom elements start here
		const emailInput = this.add.dom(702, 452, "input", "width: 508px; height: 54px; line-height: 54px; padding: 0; border: none; outline: none; background: transparent; font-family: cpBurbankSmallBold, Arial, sans-serif; font-size: 26px; text-align: center; color: #000000;");
		emailInput.setOrigin(0, 0);
		emailInput.node.type = "text";
		emailInput.node.autocomplete = "off";
		emailInput.node.spellcheck = false;
		emailInput.node.maxLength = 254;
		emailInput.node.placeholder = "Parent email address";
		emailInput.node.value = this.email;
		// Dom elements end here

		// Setting global instances starts here
		this.popup = activationPopup;
		this.views = { oops: oopsView, change: changeView, confirm: confirmView };
		this.emailInput = emailInput;
		this.errorBubble = changeErrorBubble;
		this.errorText = changeErrorText;
		this.confirmEmail = confirmEmail;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		activationCover.setInteractive();
		activationClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		activationClose.on("pointerup", () => {
			this.time.delayedCall(0, () => closeActivation(this));
		});

		emailInput.node.addEventListener("focus", () => {
			changeErrorBubble.visible = false;
		});

		emailInput.node.addEventListener("keydown", (event) => {
			if(event.key === "Enter") {
				sendEmail(this);
			}
		});
		// All interactive events end here

		showActivationView(this, this.firstView);
		this.sceneManager.sendToTop(SCENE_ACTIVATION);
	}
}
