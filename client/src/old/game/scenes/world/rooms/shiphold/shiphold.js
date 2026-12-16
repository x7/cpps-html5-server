import Phaser from 'phaser';
import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_PIRATE, SCENE_ROOM_PIRATE_SHIP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS, SCENE_CLOSEUP_ROCKHOPPER_NOTE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class ShipHoldScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_HOLD, "Ship Hold");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shiphold",
			paths: ["assets/world/rooms/shiphold/shiphold.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shiphold_walking_trigger",
			paths: ["assets/world/rooms/shiphold/shiphold_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shiphold_music",
			paths: ["assets/world/rooms/shiphold/shiphold_music.mp3"]
		});
	}

	createContent() {
		// shipholdBackground
		const shipholdBackground = this.add.image(-13, -31.4, "shiphold", "shipholdBackgroundIdle0001");
		shipholdBackground.setOrigin(0, 0);

		// shipholdDoorstate
		const shipholdDoorstate = this.add.sprite(1258, 240.4, "shiphold", "DefineSprite_90/DefineSprite_90_0001");
		shipholdDoorstate.setOrigin(0, 0);
		shipholdDoorstate.setDepth(202662);

		// shipholdNoteBtn
		const shipholdNoteBtn = this.add.zone(1337.7, 405.7, 69.6, 115.4);
		shipholdNoteBtn.setDepth(202662);

		// shipholdNoteBtnDownOverUp
		const shipholdNoteBtnDownOverUp = this.add.image(1308.4, 357.5, "shiphold", "Shape_80");
		shipholdNoteBtnDownOverUp.setOrigin(0, 0);
		shipholdNoteBtnDownOverUp.setDepth(202662);

		// shipholdNoteBtnDownOver
		const shipholdNoteBtnDownOver = this.add.image(1302.9, 348, "shiphold", "Shape_82");
		shipholdNoteBtnDownOver.setOrigin(0, 0);
		shipholdNoteBtnDownOver.visible = false;
		shipholdNoteBtnDownOver.setDepth(202662);

		// shipholdNoteBtnDownOverUp2
		const shipholdNoteBtnDownOverUp2 = this.add.image(1306.4, 351.5, "shiphold", "Shape_80");
		shipholdNoteBtnDownOverUp2.setOrigin(0, 0);
		shipholdNoteBtnDownOverUp2.setDepth(202662);

		// shipholdNoteBtnDownOverUp3
		const shipholdNoteBtnDownOverUp3 = this.add.image(1313.4, 362, "shiphold", "Shape_81");
		shipholdNoteBtnDownOverUp3.setOrigin(0, 0);
		shipholdNoteBtnDownOverUp3.setDepth(202662);

		// shiphold92
		const shiphold92 = this.add.image(773.1, 431.3, "shiphold", "DefineSprite_92");
		shiphold92.setOrigin(0, 0);
		shiphold92.setDepth(244411);

		// shipholdTable
		const shipholdTable = this.add.image(-2.5, 424.1, "shiphold", "shipholdTableIdle0001");
		shipholdTable.setOrigin(0, 0);
		shipholdTable.setDepth(323216);

		// shiphold112
		const shiphold112 = this.add.image(75.8, 563.8, "shiphold", "DefineSprite_112");
		shiphold112.setOrigin(0, 0);
		shiphold112.setDepth(367065);

		// shiphold114
		const shiphold114 = this.add.image(-4.2, 637.3, "shiphold", "DefineSprite_114");
		shiphold114.setOrigin(0, 0);
		shiphold114.setDepth(367019);

		// shiphold116
		const shiphold116 = this.add.image(27.8, 725.5, "shiphold", "DefineSprite_116");
		shiphold116.setOrigin(0, 0);
		shiphold116.setDepth(394026);

		// shiphold118
		const shiphold118 = this.add.image(-21.5, 792.7, "shiphold", "DefineSprite_118");
		shiphold118.setOrigin(0, 0);
		shiphold118.setDepth(419029);

		// shiphold121
		const shiphold121 = this.add.image(1207.5, 254.2, "shiphold", "DefineSprite_121");
		shiphold121.setOrigin(0, 0);
		shiphold121.setDepth(338685);

		// shipholdForeground
		const shipholdForeground = this.add.image(-2.5, 831.9, "shiphold", "DefineSprite_124");
		shipholdForeground.setOrigin(0, 0);
		shipholdForeground.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtn
		const shipholdCatalogueBtn = this.add.image(1363.1784, 833.1998, "shiphold", "Shape_125");
		shipholdCatalogueBtn.setOrigin(0, 0);
		shipholdCatalogueBtn.scaleX = 1.0809;
		shipholdCatalogueBtn.scaleY = 1.0809;
		shipholdCatalogueBtn.alpha = 0.001;
		shipholdCatalogueBtn.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtnUp
		const shipholdCatalogueBtnUp = this.add.image(1363.1784, 833.1998, "shiphold", "Shape_125");
		shipholdCatalogueBtnUp.setOrigin(0, 0);
		shipholdCatalogueBtnUp.scaleX = 1.0809;
		shipholdCatalogueBtnUp.scaleY = 1.0809;
		shipholdCatalogueBtnUp.setTintMode(Phaser.TintModes.FILL);
		shipholdCatalogueBtnUp.setTint(0xffffff);
		shipholdCatalogueBtnUp.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtnDownOver
		const shipholdCatalogueBtnDownOver = this.add.image(1361.6235, 848.541, "shiphold", "Shape_125");
		shipholdCatalogueBtnDownOver.setOrigin(0, 0);
		shipholdCatalogueBtnDownOver.scaleX = 1.0809;
		shipholdCatalogueBtnDownOver.scaleY = 1.0809;
		shipholdCatalogueBtnDownOver.angle = -15.0001;
		shipholdCatalogueBtnDownOver.setTintMode(Phaser.TintModes.FILL);
		shipholdCatalogueBtnDownOver.setTint(0xffffff);
		shipholdCatalogueBtnDownOver.visible = false;
		shipholdCatalogueBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtnUp2
		const shipholdCatalogueBtnUp2 = this.add.image(1367.7, 836.5, "shiphold", "Shape_125");
		shipholdCatalogueBtnUp2.setOrigin(0, 0);
		shipholdCatalogueBtnUp2.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtnDownOver2
		const shipholdCatalogueBtnDownOver2 = this.add.image(1366.8448, 850.5582, "shiphold", "Shape_125");
		shipholdCatalogueBtnDownOver2.setOrigin(0, 0);
		shipholdCatalogueBtnDownOver2.angle = -15;
		shipholdCatalogueBtnDownOver2.visible = false;
		shipholdCatalogueBtnDownOver2.setDepth(FOREGROUND_DEPTH);

		// shipholdCatalogueBtnDownOverUp
		const shipholdCatalogueBtnDownOverUp = this.add.image(1419.8, 830.4, "shiphold", "Shape_126");
		shipholdCatalogueBtnDownOverUp.setOrigin(0, 0);
		shipholdCatalogueBtnDownOverUp.setDepth(FOREGROUND_DEPTH);

		// shipholdShipquartersBtn
		const shipholdShipquartersBtn = this.add.zone(1263.9, 240.4, 134.0, 329.4);
		shipholdShipquartersBtn.setOrigin(0, 0);

		// shipholdWalkingTrigger
		const shipholdWalkingTrigger = this.add.image(760, 419, "shiphold_walking_trigger");
		shipholdWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 419, "shiphold_walking_trigger");

		// shipholdShipExit
		const shipholdShipExit = this.add.image(1274.5, 666.6, "shiphold", "DefineSprite_130");
		shipholdShipExit.setOrigin(0, 0);
		shipholdShipExit.scaleX = 1.002;
		shipholdShipExit.scaleY = 0.601;
		shipholdShipExit.alpha = 0.001;
		this.triggers.push([shipholdShipExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PIRATE_SHIP, 740, 520);
		}]);

		// shipholdPirateTrigger
		const shipholdPirateTrigger = this.add.image(1.3, 461, "shiphold", "DefineSprite_132");
		shipholdPirateTrigger.setOrigin(0, 0);
		shipholdPirateTrigger.alpha = 0.001;
		this.triggers.push([shipholdPirateTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_PIRATE);
		}]);

		// shipholdDoorExit
		const shipholdDoorExit = this.add.image(1191.9999, 476, "shiphold", "DefineSprite_134");
		shipholdDoorExit.setOrigin(0, 0);
		shipholdDoorExit.scaleX = 1.0034;
		shipholdDoorExit.scaleY = 0.6032;
		shipholdDoorExit.alpha = 0.001;
		this.triggers.push([shipholdDoorExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SHIP_QUARTERS, 250, 450);
		}]);

		// Setting all interactives sprites starts here
		shipholdNoteBtn.setInteractive({ useHandCursor: true });
		shipholdCatalogueBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipholdShipquartersBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shipholdNoteBtn.on("pointerover", () => {
			shipholdNoteBtnDownOver.visible = true;
		});

		shipholdNoteBtn.on("pointerout", () => {
			shipholdNoteBtnDownOver.visible = false;
		});

		shipholdCatalogueBtn.on("pointerover", () => {
			shipholdCatalogueBtnUp.visible = false;
			shipholdCatalogueBtnUp2.visible = false;
			shipholdCatalogueBtnDownOver.visible = true;
			shipholdCatalogueBtnDownOver2.visible = true;
		});

		shipholdCatalogueBtn.on("pointerout", () => {
			shipholdCatalogueBtnUp.visible = true;
			shipholdCatalogueBtnUp2.visible = true;
			shipholdCatalogueBtnDownOver.visible = false;
			shipholdCatalogueBtnDownOver2.visible = false;
		});

		shipholdShipquartersBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1320, 500);
		});

		shipholdNoteBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_ROCKHOPPER_NOTE);
		});

		shipholdCatalogueBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_PIRATE);
		});
		// All interactive events end here

		playMusic(this, "shiphold_music");

		super.createContent(1220, 780);
	}
}
