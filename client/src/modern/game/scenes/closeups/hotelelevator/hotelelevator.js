import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_HOTEL_ROOF, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";

export class HotelElevatorScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_HOTEL_ELEVATOR);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "hotelelevator",
			paths: ["assets/closeups/hotelelevator/hotelelevator.json"]
		});
	}

	createContent() {
		// hotelelevatorPanel
		const hotelelevatorPanel = this.add.image(0, 0, "hotelelevator", "hotelelevator/panel");
		hotelelevatorPanel.setOrigin(0, 0);

		// hotelelevatorRoofButton
		const hotelelevatorRoofButton = this.add.image(138, 212, "hotelelevator", "hotelelevator/roof");
		hotelelevatorRoofButton.setOrigin(0, 0);

		// hotelelevatorGymButton
		const hotelelevatorGymButton = this.add.image(138, 428, "hotelelevator", "hotelelevator/gym");
		hotelelevatorGymButton.setOrigin(0, 0);

		// hotelelevatorLobbyButton
		const hotelelevatorLobbyButton = this.add.image(138, 644, "hotelelevator", "hotelelevator/lobby");
		hotelelevatorLobbyButton.setOrigin(0, 0);

		// hotelelevatorCloseButton
		const hotelelevatorCloseButton = this.add.image(1438, 30, "hotelelevator", "hotelelevator/close");
		hotelelevatorCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		hotelelevatorPanel.setInteractive();
		hotelelevatorRoofButton.setInteractive({ useHandCursor: true });
		hotelelevatorGymButton.setInteractive({ useHandCursor: true });
		hotelelevatorLobbyButton.setInteractive({ useHandCursor: true });
		hotelelevatorCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(hotelelevatorRoofButton, "hotelelevator/roof");
		addButtonStates(hotelelevatorGymButton, "hotelelevator/gym");
		addButtonStates(hotelelevatorLobbyButton, "hotelelevator/lobby");

		hotelelevatorRoofButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_ROOF);
		});

		hotelelevatorGymButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_SPA);
		});

		hotelelevatorLobbyButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
		});

		hotelelevatorCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
	}
}
