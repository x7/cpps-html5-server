import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_WILD_CARE_PROMPT, SCENE_ROOM_PUFFLE_HOTEL_LOBBY } from "../../sceneNames";

const TEXT_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#ffffff", align: "center" };
const BUTTON_STYLE = { ...TEXT_STYLE, fontSize: "28px" };
const LOBBY_DOOR = { x: 760, y: 420 };

export class WildCarePromptScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_WILD_CARE_PROMPT);
	}

	init(data) {
		super.init(data);

		this.puffle = data.puffle;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "wildcareprompt",
			paths: ["assets/closeups/wildcareprompt/wildcareprompt.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmall",
			paths: ["assets/fonts/cpBurbankSmall.ttf"]
		});
	}

	createContent() {
		// wildcarepromptBlocker
		const wildcarepromptBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.5);
		wildcarepromptBlocker.setOrigin(0, 0);

		// wildcarepromptWindow
		const wildcarepromptWindow = this.add.image(347, 157, "wildcareprompt", "wildcareprompt/window");
		wildcarepromptWindow.setOrigin(0, 0);

		// wildcarepromptNoButton
		const wildcarepromptNoButton = this.add.image(389, 645, "wildcareprompt", "wildcareprompt/noButton");
		wildcarepromptNoButton.setOrigin(0, 0);

		// wildcarepromptGoButton
		const wildcarepromptGoButton = this.add.image(745, 645, "wildcareprompt", "wildcareprompt/goButton");
		wildcarepromptGoButton.setOrigin(0, 0);

		// wildcarepromptText
		const wildcarepromptText = this.add.text(761, 530, "Walk your puffle creatures to\nthe Puffle Hotel to care for them.", TEXT_STYLE);
		wildcarepromptText.setOrigin(0.5, 0.5);

		// wildcarepromptNoText
		const wildcarepromptNoText = this.add.text(543, 698, "No Thanks", BUTTON_STYLE);
		wildcarepromptNoText.setOrigin(0.5, 0.5);

		// wildcarepromptGoText
		const wildcarepromptGoText = this.add.text(912, 698, "Go There", BUTTON_STYLE);
		wildcarepromptGoText.setOrigin(0, 0.5);

		// Setting all interactives sprites starts here
		wildcarepromptBlocker.setInteractive();
		wildcarepromptNoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		wildcarepromptGoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(wildcarepromptNoButton, "wildcareprompt/noButton");
		addButtonStates(wildcarepromptGoButton, "wildcareprompt/goButton");

		wildcarepromptNoButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WILD_CARE_PROMPT);
		});

		wildcarepromptGoButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_WILD_CARE_PROMPT);
			sendPuffleActionPacket(this.puffle.id, "walk", { walking: true });
			sendJoinRoomPacket(SCENE_ROOM_PUFFLE_HOTEL_LOBBY, LOBBY_DOOR.x, LOBBY_DOOR.y);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_WILD_CARE_PROMPT);
	}
}
