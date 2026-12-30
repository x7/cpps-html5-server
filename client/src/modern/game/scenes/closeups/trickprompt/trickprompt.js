import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { joinMyIgloo } from "../../interfaces/igloo/iglooMapHelper";
import { SCENE_CLOSEUP_TRICK_PROMPT, SCENE_ROOM_PET_SHOP } from "../../sceneNames";

const TEXT_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center" };
const BUTTON_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#ffffff" };

const PROMPTS = {
	noPuffle: { icon: { x: 698, y: 312 }, text: "Adopt a puffle to teach it tricks!", button: "Go to Pet Shop", go: goToPetShop },
	notWalking: { icon: { x: 660, y: 333 }, text: "Walk your puffle to teach it tricks!", button: "Go to Igloo", go: joinMyIgloo }
};

function goToPetShop() {
	if(ClientPenguin.getClient().getCurrentRoom() !== SCENE_ROOM_PET_SHOP) {
		sendJoinRoomPacket(SCENE_ROOM_PET_SHOP);
	}
}

export class TrickPromptScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TRICK_PROMPT);
	}

	init(data) {
		super.init(data);

		this.promptName = data.prompt;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "trickprompt",
			paths: ["assets/closeups/trickprompt/trickprompt.json"]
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
		const prompt = PROMPTS[this.promptName];

		// trickpromptBlocker
		const trickpromptBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
		trickpromptBlocker.setOrigin(0, 0);

		// trickpromptWindow
		const trickpromptWindow = this.add.image(344, 246, "trickprompt", "trickprompt/window");
		trickpromptWindow.setOrigin(0, 0);

		// trickpromptIcon
		const trickpromptIcon = this.add.image(prompt.icon.x, prompt.icon.y, "trickprompt", `trickprompt/${this.promptName}`);
		trickpromptIcon.setOrigin(0, 0);

		// trickpromptGoButton
		const trickpromptGoButton = this.add.image(575, 557, "trickprompt", "trickprompt/goButton");
		trickpromptGoButton.setOrigin(0, 0);

		// trickpromptClose
		const trickpromptClose = this.add.image(1139, 239, "trickprompt", "trickprompt/close");
		trickpromptClose.setOrigin(0, 0);

		// trickpromptText
		const trickpromptText = this.add.text(760, 497, prompt.text, TEXT_STYLE);
		trickpromptText.setOrigin(0.5, 0.5);

		// trickpromptGoText
		const trickpromptGoText = this.add.text(761, 602, prompt.button, BUTTON_STYLE);
		trickpromptGoText.setOrigin(0.5, 0.5);
		trickpromptGoText.setShadow(4, 4, "#003668", 0);

		// Setting all interactives sprites starts here
		trickpromptBlocker.setInteractive();
		trickpromptGoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		trickpromptClose.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(trickpromptGoButton, "trickprompt/goButton");

		trickpromptGoButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TRICK_PROMPT);
			prompt.go(this);
		});

		trickpromptClose.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TRICK_PROMPT);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TRICK_PROMPT);
	}
}
