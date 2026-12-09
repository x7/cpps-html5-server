import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene } from '../roomScene.js';
import { SCENE_INTERFACE_MAP, SCENE_ROOM_IGLOO } from '../../../sceneNames.js';

export class IglooScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_IGLOO, "Igloo");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloo",
			paths: ["assets/world/rooms/igloo/igloo.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "igloo_walking_trigger",
			paths: ["assets/world/rooms/igloo/igloo_walking_trigger.png"]
		});
	}

	createContent() {
		// iglooLocation
		const iglooLocation = this.add.image(0, 0, "igloo", "iglooLocation");
		iglooLocation.setOrigin(0, 0);

		// iglooBackground
		const iglooBackground = this.add.image(325, 49, "igloo", "iglooBackground");
		iglooBackground.setOrigin(0, 0);

		// iglooDoor
		const iglooDoor = this.add.image(434, 356, "igloo", "iglooDoor");
		iglooDoor.setOrigin(0, 0);

		// iglooWalkingTrigger
		const iglooWalkingTrigger = this.add.image(760, 480, "igloo_walking_trigger");
		iglooWalkingTrigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "igloo_walking_trigger");

		// iglooMapTrigger
		const iglooMapTrigger = this.add.image(435, 480, "igloo", "iglooMapTrigger");
		iglooMapTrigger.setOrigin(0, 0);
		iglooMapTrigger.alpha = 0.001;
		this.triggers.push([iglooMapTrigger, () => {
			this.sceneManager.launch(SCENE_INTERFACE_MAP);
		}]);

		// Setting all interactives sprites starts here
		iglooDoor.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		iglooDoor.on("pointerover", () => {
			iglooDoor.setFrame("iglooDoorOver");
		});

		iglooDoor.on("pointerout", () => {
			iglooDoor.setFrame("iglooDoor");
		});

		iglooDoor.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(500, 540);
		});
		// All interactive events end here

		super.createContent(760, 640);
	}
}
