import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_HOTEL_ROOF, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../sceneNames";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";

export class HotelElevatorScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_HOTEL_ELEVATOR);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "hotelelevator",
			paths: ["assets/closeups/hotelelevator/hotelelevator-pack.json"]
		});
	}

	createContent() {
		// hotelelevator_panel
		const hotelelevator_panel = this.add.image(0, 0, "hotelelevator", "hotelelevator/panel");
		hotelelevator_panel.setOrigin(0, 0);

		// hotelelevator_roof_button
		const hotelelevator_roof_button = this.add.image(138, 212, "hotelelevator", "hotelelevator/roof_up");
		hotelelevator_roof_button.setOrigin(0, 0);

		// hotelelevator_gym_button
		const hotelelevator_gym_button = this.add.image(138, 428, "hotelelevator", "hotelelevator/gym_up");
		hotelelevator_gym_button.setOrigin(0, 0);

		// hotelelevator_lobby_button
		const hotelelevator_lobby_button = this.add.image(138, 644, "hotelelevator", "hotelelevator/lobby_up");
		hotelelevator_lobby_button.setOrigin(0, 0);

		// hotelelevator_close_button
		const hotelelevator_close_button = this.add.image(1438, 30, "hotelelevator", "hotelelevator/close");
		hotelelevator_close_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		hotelelevator_panel.setInteractive();
		hotelelevator_roof_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		hotelelevator_gym_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		hotelelevator_lobby_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		hotelelevator_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		hotelelevator_roof_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_ROOF);
		});

		hotelelevator_gym_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_SPA);
		});

		hotelelevator_lobby_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
		});

		hotelelevator_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_HOTEL_ELEVATOR);
	}
}
