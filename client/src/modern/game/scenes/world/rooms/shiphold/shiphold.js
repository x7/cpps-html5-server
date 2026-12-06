import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_PIRATE, SCENE_CLOSEUP_ROCKHOPPER_NOTE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { addButtonStates } from "../../../../../../shared/game/scenes/buttonHelper";

const ROOM_SOUNDS = [
	"shiphold_sfx_DoorClose.mp3",
	"shiphold_sfx_DoorOpen.mp3"
];

export class ShipHoldScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_HOLD);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shiphold",
			paths: ["assets/world/rooms/shiphold/shiphold.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shiphold-hit-triggers",
			paths: ["assets/world/rooms/shiphold/shiphold-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ship_hold_walking_trigger",
			"paths": ["assets/world/rooms/shiphold/ship_hold_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/shiphold/" + file]
			});
		}
	}

	createContent() {
		// shipholdBlock
		const shipholdBlock = this.add.image(0, 0, "shiphold", "DefineSprite_9");
		shipholdBlock.setOrigin(0, 0);
		shipholdBlock.visible = false;

		// shipholdBackground
		const shipholdBackground = this.add.image(-13, -31.4, "shiphold", "shiphold_background_idle_0001");
		shipholdBackground.setOrigin(0, 0);

		// shipholdDoorstate
		const shipholdDoorstate = this.add.sprite(1258, 240.4, "shiphold", "DefineSprite_108/DefineSprite_108_0001");
		shipholdDoorstate.setOrigin(0, 0);
		shipholdDoorstate.setDepth(202662);

		// shipholdNoteBtn
		const shipholdNoteBtn = this.add.zone(1337.7, 405.7, 69.6, 115.4);

		// shipholdNoteBtnDownOver
		const shipholdNoteBtnDownOver = this.add.image(1302.9, 348, "shiphold", "Shape_100");
		shipholdNoteBtnDownOver.setOrigin(0, 0);
		shipholdNoteBtnDownOver.visible = false;
		shipholdNoteBtnDownOver.setDepth(202662);

		// shipholdNoteBtnDownOverUp
		const shipholdNoteBtnDownOverUp = this.add.image(1306.4, 351.5, "shiphold", "Shape_98");
		shipholdNoteBtnDownOverUp.setOrigin(0, 0);
		shipholdNoteBtnDownOverUp.setDepth(202662);

		// shipholdNoteBtnDownOverUp2
		const shipholdNoteBtnDownOverUp2 = this.add.image(1313.4, 362, "shiphold", "Shape_99");
		shipholdNoteBtnDownOverUp2.setOrigin(0, 0);
		shipholdNoteBtnDownOverUp2.setDepth(202662);

		// shiphold110
		const shiphold110 = this.add.image(773.1, 431.3, "shiphold", "DefineSprite_110");
		shiphold110.setOrigin(0, 0);
		shiphold110.setDepth(244411);

		// shipholdTable
		const shipholdTable = this.add.image(-2.5, 424.1, "shiphold", "shiphold_table_idle_0001");
		shipholdTable.setOrigin(0, 0);
		shipholdTable.setDepth(323216);

		// shiphold135
		const shiphold135 = this.add.image(75.8, 563.8, "shiphold", "DefineSprite_135");
		shiphold135.setOrigin(0, 0);
		shiphold135.setDepth(367065);

		// shiphold137
		const shiphold137 = this.add.image(-4.2, 637.3, "shiphold", "DefineSprite_137");
		shiphold137.setOrigin(0, 0);
		shiphold137.setDepth(367019);

		// shiphold139
		const shiphold139 = this.add.image(27.8, 725.5, "shiphold", "DefineSprite_139");
		shiphold139.setOrigin(0, 0);
		shiphold139.setDepth(394026);

		// shiphold141
		const shiphold141 = this.add.image(-21.5, 792.7, "shiphold", "DefineSprite_141");
		shiphold141.setOrigin(0, 0);
		shiphold141.setDepth(419029);

		// shiphold144
		const shiphold144 = this.add.image(1207.5, 254.2, "shiphold", "DefineSprite_144");
		shiphold144.setOrigin(0, 0);
		shiphold144.setDepth(338685);

		// shipholdForeground
		const shipholdForeground = this.add.image(-191.8, 417.2, "shiphold", "DefineSprite_156");
		shipholdForeground.setOrigin(0, 0);
		shipholdForeground.setDepth(900001);

		// shipholdShip
		const shipholdShip = this.add.image(1274.5, 666.6, "shiphold", "DefineSprite_158");
		shipholdShip.setOrigin(0, 0);
		shipholdShip.scaleX = 1.6667;
		shipholdShip.scaleY = 0.6;
		shipholdShip.visible = false;
		shipholdShip.setDepth(900001);

		// shipholdDoor
		const shipholdDoor = this.add.image(1191.9999, 476, "shiphold", "DefineSprite_160");
		shipholdDoor.setOrigin(0, 0);
		shipholdDoor.scaleX = 1.6667;
		shipholdDoor.scaleY = 0.6;
		shipholdDoor.visible = false;
		shipholdDoor.setDepth(900001);

		// shipholdCatalogueButton
		const shipholdCatalogueButton = this.add.image(1362, 819, "shiphold", "catalogueButton");
		shipholdCatalogueButton.setOrigin(0, 0);
		shipholdCatalogueButton.setDepth(950000);

		// shipHoldWalkingTriggerPng
		const shipHoldWalkingTriggerPng = this.physics.add.sprite(760, 480, "ship_hold_walking_trigger");
		shipHoldWalkingTriggerPng.alpha = 0.001;
		shipHoldWalkingTriggerPng.alphaTopLeft = 0.001;
		shipHoldWalkingTriggerPng.alphaTopRight = 0.001;
		shipHoldWalkingTriggerPng.alphaBottomLeft = 0.001;
		shipHoldWalkingTriggerPng.alphaBottomRight = 0.001;

		// shipHoldPirateShipTrigger
		const shipHoldPirateShipTrigger = this.add.image(1397, 811, "shiphold-hit-triggers", "shipHoldPirateShipTrigger");
		shipHoldPirateShipTrigger.visible = false;

		// shipHoldCaptainQuartersTrigger
		const shipHoldCaptainQuartersTrigger = this.add.image(1291, 514, "shiphold-hit-triggers", "shipHoldCaptainQuartersTrigger");
		shipHoldCaptainQuartersTrigger.visible = false;

		this.collisionMap = this.createCollisionMap(this, 760, 480, "ship_hold_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([shipHoldWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([shipHoldPirateShipTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP, 740, 520);
		}]);

		this.triggers.push([shipHoldCaptainQuartersTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_QUARTERS, 250, 450);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		shipholdNoteBtn.setInteractive({ useHandCursor: true });
		shipholdCatalogueButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipholdNoteBtn.on("pointerover", () => {
			shipholdNoteBtnDownOver.visible = true;
		});

		shipholdNoteBtn.on("pointerout", () => {
			shipholdNoteBtnDownOver.visible = false;
		});

		shipholdNoteBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
		});

		addButtonStates(shipholdCatalogueButton, "catalogueButton");
		shipholdCatalogueButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_PIRATE);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
