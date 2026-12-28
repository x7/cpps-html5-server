import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getMyPuffles } from "../../../puffles/puffleHelper";
import { SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT, SCENE_ROOM_PET_SHOP } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";

const MAX_PUFFLES = 75;
const NUGGETS_NEEDED = 15;

export class GoldJackhammerPromptScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "goldjackhammerprompt",
			paths: ["assets/closeups/goldjackhammerprompt/goldjackhammerprompt.json"]
		});
	}

	createContent() {
		// goldjackhammerpromptBlocker
		const goldjackhammerpromptBlocker = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.6);
		goldjackhammerpromptBlocker.setOrigin(0, 0);

		// goldjackhammerpromptWindow
		const goldjackhammerpromptWindow = this.add.image(320, 80, "goldjackhammerprompt", "goldjackhammerprompt/window");
		goldjackhammerpromptWindow.setOrigin(0, 0);

		// goldjackhammerpromptPuffleWindow
		const goldjackhammerpromptPuffleWindow = this.add.image(320, 80, "goldjackhammerprompt", "goldjackhammerprompt/puffleWindow");
		goldjackhammerpromptPuffleWindow.setOrigin(0, 0);
		goldjackhammerpromptPuffleWindow.visible = false;

		// goldjackhammerpromptNuggetsText
		const goldjackhammerpromptNuggetsText = this.add.text(718, 294, "", { "fontFamily": "cpBurbankSmallBold", "fontSize": "68px", "color": "#ffffff" });
		goldjackhammerpromptNuggetsText.setOrigin(0, 0.5);

		// goldjackhammerpromptNeedText
		const goldjackhammerpromptNeedText = this.add.text(758, 417, "You need more gold nuggets\nto activate the jackhammer.", { "fontFamily": "cpBurbankSmallBold", "fontSize": "32px", "color": "#cccccc", "align": "center" });
		goldjackhammerpromptNeedText.setOrigin(0.5, 0.5);

		// goldjackhammerpromptDescription
		const goldjackhammerpromptDescription = this.add.text(768, 620, "Go to the Pet Shop with\na puffle to start your quest.", { "fontFamily": "cpBurbankSmall", "fontSize": "26px", "color": "#ffffff", "align": "center" });
		goldjackhammerpromptDescription.setOrigin(0.5, 0.5);

		// goldjackhammerpromptGoThereButton
		const goldjackhammerpromptGoThereButton = this.add.image(632, 711, "goldjackhammerprompt", "goldjackhammerprompt/goThereButton");
		goldjackhammerpromptGoThereButton.setOrigin(0, 0);

		// goldjackhammerpromptOkButton
		const goldjackhammerpromptOkButton = this.add.image(646, 711, "goldjackhammerprompt", "goldjackhammerprompt/okButton");
		goldjackhammerpromptOkButton.setOrigin(0, 0);
		goldjackhammerpromptOkButton.visible = false;

		// goldjackhammerpromptButtonText
		const goldjackhammerpromptButtonText = this.add.text(762, 753, "Go There!", { "fontFamily": "cpBurbankSmallBold", "fontSize": "27.5px", "color": "#ffff97" });
		goldjackhammerpromptButtonText.setOrigin(0.5, 0.5);

		// goldjackhammerpromptCloseButton
		const goldjackhammerpromptCloseButton = this.add.image(1108, 66, "goldjackhammerprompt", "goldjackhammerprompt/closeButton");
		goldjackhammerpromptCloseButton.setOrigin(0, 0);

		goldjackhammerpromptNuggetsText.setShadow(1.4, 1.4, "#000000", 0);
		goldjackhammerpromptNeedText.setShadow(1.4, 1.4, "#000000", 0);
		goldjackhammerpromptDescription.setShadow(1.4, 1.4, "#000000", 0);

		// TODO: use the real nugget count once puffles can dig up gold nuggets
		goldjackhammerpromptNuggetsText.setText(`0/${NUGGETS_NEEDED}`);

		if(getMyPuffles().length >= MAX_PUFFLES) {
			goldjackhammerpromptWindow.visible = false;
			goldjackhammerpromptPuffleWindow.visible = true;
			goldjackhammerpromptNuggetsText.visible = false;
			goldjackhammerpromptNeedText.visible = false;
			goldjackhammerpromptGoThereButton.visible = false;
			goldjackhammerpromptOkButton.visible = true;
			goldjackhammerpromptDescription.setText("You already own the maximum\nnumber of puffles!");
			goldjackhammerpromptButtonText.setText("OK");
		}

		// Setting all interactives sprites starts here
		goldjackhammerpromptBlocker.setInteractive();
		goldjackhammerpromptGoThereButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		goldjackhammerpromptOkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		goldjackhammerpromptCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(goldjackhammerpromptGoThereButton, "goldjackhammerprompt/goThereButton");
		addButtonStates(goldjackhammerpromptOkButton, "goldjackhammerprompt/okButton");

		goldjackhammerpromptGoThereButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP, 760, 420);
		});

		goldjackhammerpromptOkButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
		});

		goldjackhammerpromptCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
	}
}
