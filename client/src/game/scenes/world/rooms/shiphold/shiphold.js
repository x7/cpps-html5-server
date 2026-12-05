import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_PIRATE, SCENE_CLOSEUP_ROCKHOPPER_NOTE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { addButtonStates } from "../../../buttonHelper";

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
			type: ASSET_TYPES.PACK,
			name: "shiphold",
			paths: ["assets/world/rooms/shiphold/shiphold-pack.json"]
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

		// shipholdNoteBtn
		const shipholdNoteBtn = this.add.zone(1337.7, 405.7, 69.6, 115.4);

		// shipholdNoteBtnDownOver
		const shipholdNoteBtnDownOver = this.add.image(1302.9, 348, "shiphold", "Shape_100");
		shipholdNoteBtnDownOver.setOrigin(0, 0);
		shipholdNoteBtnDownOver.visible = false;

		// shipholdNoteBtnDownOverUp
		const shipholdNoteBtnDownOverUp = this.add.image(1306.4, 351.5, "shiphold", "Shape_98");
		shipholdNoteBtnDownOverUp.setOrigin(0, 0);

		// shipholdNoteBtnDownOverUp2
		const shipholdNoteBtnDownOverUp2 = this.add.image(1313.4, 362, "shiphold", "Shape_99");
		shipholdNoteBtnDownOverUp2.setOrigin(0, 0);

		// shiphold110
		const shiphold110 = this.add.image(773.1, 431.3, "shiphold", "DefineSprite_110");
		shiphold110.setOrigin(0, 0);

		// shipholdTable
		const shipholdTable = this.add.image(-2.5, 424.1, "shiphold", "shiphold_table_idle_0001");
		shipholdTable.setOrigin(0, 0);

		// shiphold135
		const shiphold135 = this.add.image(75.8, 563.8, "shiphold", "DefineSprite_135");
		shiphold135.setOrigin(0, 0);

		// shiphold137
		const shiphold137 = this.add.image(-4.2, 637.3, "shiphold", "DefineSprite_137");
		shiphold137.setOrigin(0, 0);

		// shiphold139
		const shiphold139 = this.add.image(27.8, 725.5, "shiphold", "DefineSprite_139");
		shiphold139.setOrigin(0, 0);

		// shiphold141
		const shiphold141 = this.add.image(-21.5, 792.7, "shiphold", "DefineSprite_141");
		shiphold141.setOrigin(0, 0);

		// shiphold144
		const shiphold144 = this.add.image(1207.5, 254.2, "shiphold", "DefineSprite_144");
		shiphold144.setOrigin(0, 0);

		// shipholdForeground
		const shipholdForeground = this.add.image(-191.8, 417.2, "shiphold", "DefineSprite_156");
		shipholdForeground.setOrigin(0, 0);

		// shipholdShip
		const shipholdShip = this.add.image(1274.5, 666.6, "shiphold", "DefineSprite_158");
		shipholdShip.setOrigin(0, 0);
		shipholdShip.scaleX = 1.6667;
		shipholdShip.scaleY = 0.6;
		shipholdShip.visible = false;

		// shipholdDoor
		const shipholdDoor = this.add.image(1191.9999, 476, "shiphold", "DefineSprite_160");
		shipholdDoor.setOrigin(0, 0);
		shipholdDoor.scaleX = 1.6667;
		shipholdDoor.scaleY = 0.6;
		shipholdDoor.visible = false;

		// shipholdCatalogueButton
		const shipholdCatalogueButton = this.add.image(1362, 819, "shiphold", "catalogueButton");
		shipholdCatalogueButton.setOrigin(0, 0);

		// shipHoldWalkingTriggerPng
		const shipHoldWalkingTriggerPng = this.physics.add.sprite(760, 413, "ship_hold_walking_trigger");
		shipHoldWalkingTriggerPng.alpha = 0.001;
		shipHoldWalkingTriggerPng.alphaTopLeft = 0.001;
		shipHoldWalkingTriggerPng.alphaTopRight = 0.001;
		shipHoldWalkingTriggerPng.alphaBottomLeft = 0.001;
		shipHoldWalkingTriggerPng.alphaBottomRight = 0.001;
		shipHoldWalkingTriggerPng.body.setSize(1520, 837, false);

		// shipHoldPirateShipTrigger
		const shipHoldPirateShipTrigger = this.physics.add.sprite(1386, 799, "shiphold", "Trigger_ship_hold_upstairs_trigger");
		shipHoldPirateShipTrigger.alpha = 0.001;
		shipHoldPirateShipTrigger.alphaTopLeft = 0.001;
		shipHoldPirateShipTrigger.alphaTopRight = 0.001;
		shipHoldPirateShipTrigger.alphaBottomLeft = 0.001;
		shipHoldPirateShipTrigger.alphaBottomRight = 0.001;
		shipHoldPirateShipTrigger.body.setSize(246, 289, false);

		// shipHoldCaptainQuartersTrigger
		const shipHoldCaptainQuartersTrigger = this.physics.add.sprite(1316, 514, "shiphold", "Trigger_ship_hold_captain_quarters_trigger");
		shipHoldCaptainQuartersTrigger.alpha = 0.001;
		shipHoldCaptainQuartersTrigger.alphaTopLeft = 0.001;
		shipHoldCaptainQuartersTrigger.alphaTopRight = 0.001;
		shipHoldCaptainQuartersTrigger.alphaBottomLeft = 0.001;
		shipHoldCaptainQuartersTrigger.alphaBottomRight = 0.001;
		shipHoldCaptainQuartersTrigger.body.setSize(197, 76, false);

		this.collisionMap = this.createCollisionMap(this, 760, 413, "ship_hold_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([shipHoldWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([shipHoldPirateShipTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP);
		}]);

		this.triggers.push([shipHoldCaptainQuartersTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_QUARTERS);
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
