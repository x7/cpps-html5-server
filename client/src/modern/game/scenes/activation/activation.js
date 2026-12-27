import { BaseScene } from "../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { SCENE_ACTIVATION } from "../sceneNames.js";
import { addActivationButton, addActivationInput, closeActivation, sendEmail, sendForgotPassword, showActivationView } from "./activationHelper.js";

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

		// forgotView
		const forgotView = this.add.container(0, 0);

		// forgotTitle
		const forgotTitle = this.add.text(710, 290, "Forgot Your Password?", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a" });

		// forgotNameBox
		const forgotNameBox = this.add.image(678, 346, "activation", "activation/input");
		forgotNameBox.setOrigin(0, 0);

		// forgotEmailBox
		const forgotEmailBox = this.add.image(678, 446, "activation", "activation/input");
		forgotEmailBox.setOrigin(0, 0);
		forgotView.add([forgotTitle, forgotNameBox, forgotEmailBox]);

		addActivationButton(this, forgotView, 967, 612, "sendButton", "Submit", () => sendForgotPassword(this));

		// confirmView
		const confirmView = this.add.container(0, 0);

		// confirmTitle
		const confirmTitle = this.add.text(710, 290, "Ask your parent to check their email.", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a", wordWrap: { width: 516 } });

		// confirmSentTo
		const confirmSentTo = this.add.text(710, 410, "", { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#00408a" });

		// confirmEmail
		const confirmEmail = this.add.text(710, 449, "", { fontFamily: "cpBurbankSmallBold", fontSize: "22px", color: "#00408a", wordWrap: { width: 516, useAdvancedWrap: true } });
		confirmView.add([confirmTitle, confirmSentTo, confirmEmail]);

		addActivationButton(this, confirmView, 967, 612, "sendButton", "OK", () => closeActivation(this));

		// Dom elements start here
		const emailInput = addActivationInput(this, 452, "Parent email address", 254, this.email);
		const forgotName = addActivationInput(this, 362, "Penguin name", 16, this.username ?? "");
		const forgotEmail = addActivationInput(this, 462, "Parent email address", 254);
		// Dom elements end here

		// Setting global instances starts here
		this.popup = activationPopup;
		this.views = { oops: oopsView, change: changeView, forgot: forgotView, confirm: confirmView };
		this.emailInput = emailInput;
		this.forgotName = forgotName;
		this.forgotEmail = forgotEmail;
		this.errorBubble = changeErrorBubble;
		this.errorText = changeErrorText;
		this.confirmSentTo = confirmSentTo;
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

		for(const input of [forgotName, forgotEmail]) {
			input.node.addEventListener("keydown", (event) => {
				if(event.key === "Enter") {
					sendForgotPassword(this);
				}
			});
		}
		// All interactive events end here

		showActivationView(this, this.firstView);
		this.sceneManager.sendToTop(SCENE_ACTIVATION);
	}
}
