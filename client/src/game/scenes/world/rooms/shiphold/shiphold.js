import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_ROCKHOPPER_NOTE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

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
		// shiphold_block
		const shiphold_block = this.add.image(0, 0, "shiphold", "DefineSprite_9");
		shiphold_block.setOrigin(0, 0);
		shiphold_block.visible = false;

		// shiphold_background
		const shiphold_background = this.add.image(-13, -31.4, "shiphold", "shiphold_background_idle_0001");
		shiphold_background.setOrigin(0, 0);

		// shiphold_doorstate
		const shiphold_doorstate = this.add.sprite(1258, 240.4, "shiphold", "DefineSprite_108/DefineSprite_108_0001");
		shiphold_doorstate.setOrigin(0, 0);

		// shiphold_note_btn
		const shiphold_note_btn = this.add.zone(1337.7, 405.7, 69.6, 115.4);

		// shiphold_note_btn_down_over
		const shiphold_note_btn_down_over = this.add.image(1302.9, 348, "shiphold", "Shape_100");
		shiphold_note_btn_down_over.setOrigin(0, 0);
		shiphold_note_btn_down_over.visible = false;

		// shiphold_note_btn_down_over_up
		const shiphold_note_btn_down_over_up = this.add.image(1306.4, 351.5, "shiphold", "Shape_98");
		shiphold_note_btn_down_over_up.setOrigin(0, 0);

		// shiphold_note_btn_down_over_up_2
		const shiphold_note_btn_down_over_up_2 = this.add.image(1313.4, 362, "shiphold", "Shape_99");
		shiphold_note_btn_down_over_up_2.setOrigin(0, 0);

		// shiphold_110
		const shiphold_110 = this.add.image(773.1, 431.3, "shiphold", "DefineSprite_110");
		shiphold_110.setOrigin(0, 0);

		// shiphold_table
		const shiphold_table = this.add.image(-2.5, 424.1, "shiphold", "shiphold_table_idle_0001");
		shiphold_table.setOrigin(0, 0);

		// shiphold_135
		const shiphold_135 = this.add.image(75.8, 563.8, "shiphold", "DefineSprite_135");
		shiphold_135.setOrigin(0, 0);

		// shiphold_137
		const shiphold_137 = this.add.image(-4.2, 637.3, "shiphold", "DefineSprite_137");
		shiphold_137.setOrigin(0, 0);

		// shiphold_139
		const shiphold_139 = this.add.image(27.8, 725.5, "shiphold", "DefineSprite_139");
		shiphold_139.setOrigin(0, 0);

		// shiphold_141
		const shiphold_141 = this.add.image(-21.5, 792.7, "shiphold", "DefineSprite_141");
		shiphold_141.setOrigin(0, 0);

		// shiphold_144
		const shiphold_144 = this.add.image(1207.5, 254.2, "shiphold", "DefineSprite_144");
		shiphold_144.setOrigin(0, 0);

		// shiphold_foreground
		const shiphold_foreground = this.add.image(-191.8, 417.2, "shiphold", "DefineSprite_156");
		shiphold_foreground.setOrigin(0, 0);

		// shiphold_ship
		const shiphold_ship = this.add.image(1274.5, 666.6, "shiphold", "DefineSprite_158");
		shiphold_ship.setOrigin(0, 0);
		shiphold_ship.scaleX = 1.6667;
		shiphold_ship.scaleY = 0.6;
		shiphold_ship.visible = false;

		// shiphold_door
		const shiphold_door = this.add.image(1191.9999, 476, "shiphold", "DefineSprite_160");
		shiphold_door.setOrigin(0, 0);
		shiphold_door.scaleX = 1.6667;
		shiphold_door.scaleY = 0.6;
		shiphold_door.visible = false;


		// ship_hold_walking_trigger_png
		const ship_hold_walking_trigger_png = this.physics.add.sprite(760, 413, "ship_hold_walking_trigger");
		ship_hold_walking_trigger_png.alpha = 0.001;
		ship_hold_walking_trigger_png.alphaTopLeft = 0.001;
		ship_hold_walking_trigger_png.alphaTopRight = 0.001;
		ship_hold_walking_trigger_png.alphaBottomLeft = 0.001;
		ship_hold_walking_trigger_png.alphaBottomRight = 0.001;
		ship_hold_walking_trigger_png.body.setSize(1520, 837, false);

		// ship_hold_pirate_ship_trigger
		const ship_hold_pirate_ship_trigger = this.physics.add.sprite(1386, 799, "shiphold", "Trigger_ship_hold_upstairs_trigger");
		ship_hold_pirate_ship_trigger.alpha = 0.001;
		ship_hold_pirate_ship_trigger.alphaTopLeft = 0.001;
		ship_hold_pirate_ship_trigger.alphaTopRight = 0.001;
		ship_hold_pirate_ship_trigger.alphaBottomLeft = 0.001;
		ship_hold_pirate_ship_trigger.alphaBottomRight = 0.001;
		ship_hold_pirate_ship_trigger.body.setSize(246, 289, false);

		// ship_hold_captain_quarters_trigger
		const ship_hold_captain_quarters_trigger = this.physics.add.sprite(1316, 514, "shiphold", "Trigger_ship_hold_captain_quarters_trigger");
		ship_hold_captain_quarters_trigger.alpha = 0.001;
		ship_hold_captain_quarters_trigger.alphaTopLeft = 0.001;
		ship_hold_captain_quarters_trigger.alphaTopRight = 0.001;
		ship_hold_captain_quarters_trigger.alphaBottomLeft = 0.001;
		ship_hold_captain_quarters_trigger.alphaBottomRight = 0.001;
		ship_hold_captain_quarters_trigger.body.setSize(197, 76, false);

		this.collisionMap = this.createCollisionMap(this, 760, 413, "ship_hold_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([ship_hold_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([ship_hold_pirate_ship_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PIRATE_SHIP);
		}]);

		this.triggers.push([ship_hold_captain_quarters_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_QUARTERS);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		shiphold_note_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shiphold_note_btn.on("pointerover", () => {
			shiphold_note_btn_down_over.visible = true;
		});

		shiphold_note_btn.on("pointerout", () => {
			shiphold_note_btn_down_over.visible = false;
		});

		shiphold_note_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
