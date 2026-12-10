import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { closeBackyardInfo } from "../../world/rooms/backyard/backyardHelper";
import { SCENE_INTERFACE_BACKYARD_INFO } from "../../sceneNames";

export class InterfaceBackyardInfoScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_BACKYARD_INFO);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "backyardinfo",
			paths: ["assets/interfaces/backyardinfo/backyardinfo.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
		// backyardinfoPromptCover
		const backyardinfoPromptCover = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
		backyardinfoPromptCover.setOrigin(0, 0);

		// backyardinfoPromptArt1
		const backyardinfoPromptArt1 = this.add.image(140, 34, "backyardinfo", "backyardinfo/promptArt1");
		backyardinfoPromptArt1.setOrigin(0, 0);

		// backyardinfoPromptHeader
		const backyardinfoPromptHeader = this.add.text(749.5, 231, "Welcome to your backyard!", {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "48px",
			color: "#351912",
			align: "center",
			shadow: { offsetX: 1.4, offsetY: 1.4, color: "#ffffff", blur: 0, fill: true }
		});
		backyardinfoPromptHeader.setOrigin(0.5, 0.5);

		// backyardinfoPromptContent
		const backyardinfoPromptContent = this.add.text(849, 500.5, "• Now members can adopt up to 75 puffles!\n• You can move puffles between\nyour igloo and backyard.\n• Your puffles' stats stay the same\nwhile they're in your backyard.", {
			fontFamily: "cpBurbankSmall",
			fontSize: "24px",
			color: "#351912",
			wordWrap: { width: 403 }
		});
		backyardinfoPromptContent.setOrigin(0, 0.5);

		// backyardinfoPromptOkButton
		const backyardinfoPromptOkButton = this.add.image(684, 684, "backyardinfo", "backyardinfo/promptOkButton");
		backyardinfoPromptOkButton.setOrigin(0, 0);

		// backyardinfoPromptCloseButton
		const backyardinfoPromptCloseButton = this.add.image(1331, 25, "backyardinfo", "backyardinfo/promptCloseButton");
		backyardinfoPromptCloseButton.setOrigin(0, 0);

		// backyardinfoPrompt
		this.add.container(0, 0, [
			backyardinfoPromptCover,
			backyardinfoPromptArt1,
			backyardinfoPromptHeader,
			backyardinfoPromptContent,
			backyardinfoPromptOkButton,
			backyardinfoPromptCloseButton
		]);

		// Setting all interactives sprites starts here
		backyardinfoPromptCover.setInteractive();
		backyardinfoPromptOkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		backyardinfoPromptCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(backyardinfoPromptOkButton, "backyardinfo/promptOkButton");

		backyardinfoPromptOkButton.on("pointerup", () => {
			closeBackyardInfo(this);
		});

		backyardinfoPromptCloseButton.on("pointerup", () => {
			closeBackyardInfo(this);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_BACKYARD_INFO);
	}
}
