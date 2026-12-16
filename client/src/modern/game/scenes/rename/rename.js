import { BaseScene } from "../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { SCENE_RENAME } from "../sceneNames.js";
import { addActivationButton } from "../activation/activationHelper.js";
import { closeRename, finishRename, saveName } from "./renameHelper.js";

export class RenameScene extends BaseScene {
	constructor() {
		super(SCENE_RENAME);
	}

	init(data) {
		super.init(data);

		this.username = data.username;
		this.token = data.token;
		this.inputs = data.inputs ?? [];
		this.onRename = data.onRename;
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
		// renameCover
		const renameCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		renameCover.setOrigin(0, 0);

		// renamePopup
		const renamePopup = this.add.image(330, 133, "activation", "activation/sad");
		renamePopup.setOrigin(0, 0);

		// renameClose
		const renameClose = this.add.image(1202, 153, "activation", "activation/close");
		renameClose.setOrigin(0, 0);

		// nameView
		const nameView = this.add.container(0, 0);

		// nameTitle
		const nameTitle = this.add.text(710, 290, "Pick a new name", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a", wordWrap: { width: 516 } });

		// nameMessage
		const nameMessage = this.add.text(710, 346, `Sorry, ${this.username} wasn't approved. Choose another name for your penguin.`, { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#00408a", wordWrap: { width: 516 } });

		// nameInputBox
		const nameInputBox = this.add.image(678, 436, "activation", "activation/input");
		nameInputBox.setOrigin(0, 0);
		nameView.add([nameTitle, nameMessage, nameInputBox]);

		addActivationButton(this, nameView, 967, 612, "sendButton", "Save Name", () => saveName(this));

		// nameErrorBubble
		const nameErrorBubble = this.add.container(0, 0);
		nameErrorBubble.visible = false;

		// nameErrorBubbleImage
		const nameErrorBubbleImage = this.add.image(689, 324, "activation", "activation/bubble");
		nameErrorBubbleImage.setOrigin(0, 0);

		// nameErrorText
		const nameErrorText = this.add.text(958, 377, "", { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#6abefc", align: "center", wordWrap: { width: 480 } });
		nameErrorText.setOrigin(0.5, 0.5);
		nameErrorBubble.add([nameErrorBubbleImage, nameErrorText]);
		nameView.add(nameErrorBubble);

		// savedView
		const savedView = this.add.container(0, 0);
		savedView.visible = false;

		// savedTitle
		const savedTitle = this.add.text(710, 290, "Your new name is being checked.", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a", wordWrap: { width: 516 } });

		// savedMessage
		const savedMessage = this.add.text(710, 410, "From now on, log in as", { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#00408a" });

		// savedName
		const savedName = this.add.text(710, 449, "", { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#00408a" });
		savedView.add([savedTitle, savedMessage, savedName]);

		addActivationButton(this, savedView, 967, 612, "sendButton", "OK", () => finishRename(this));

		// Dom elements start here
		const nameInput = this.add.dom(702, 452, "input", "width: 508px; height: 54px; line-height: 54px; padding: 0; border: none; outline: none; background: transparent; font-family: cpBurbankSmallBold, Arial, sans-serif; font-size: 26px; text-align: center; color: #000000;");
		nameInput.setOrigin(0, 0);
		nameInput.node.type = "text";
		nameInput.node.autocomplete = "off";
		nameInput.node.spellcheck = false;
		nameInput.node.maxLength = 16;
		nameInput.node.placeholder = "New penguin name";
		// Dom elements end here

		// Setting global instances starts here
		this.popup = renamePopup;
		this.closeButton = renameClose;
		this.nameView = nameView;
		this.savedView = savedView;
		this.savedName = savedName;
		this.nameInput = nameInput;
		this.errorBubble = nameErrorBubble;
		this.errorText = nameErrorText;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		renameCover.setInteractive();
		renameClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		renameClose.on("pointerup", () => {
			this.time.delayedCall(0, () => closeRename(this));
		});

		nameInput.node.addEventListener("focus", () => {
			nameErrorBubble.visible = false;
		});

		nameInput.node.addEventListener("keydown", (event) => {
			if(event.key === "Enter") {
				saveName(this);
			}
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_RENAME);
	}
}
