import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_DANCE_CLUB } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"boilerroom_sfx_DoorClose.mp3",
	"boilerroom_sfx_DoorOpen.mp3",
	"boilerroom_sound_60.mp3",
	"boilerroom_sound_61.mp3"
];

export class BoilerRoomScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BOILER_ROOM);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "boilerroom",
			paths: ["assets/world/rooms/boilerroom/boilerroom-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "boiler_room_walking_trigger",
			"paths": ["assets/world/rooms/boilerroom/boiler_room_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/boilerroom/" + file]
			});
		}
	}

	createContent() {
		// boilerroom_block
		const boilerroom_block = this.add.image(0, 0, "boilerroom", "DefineSprite_23");
		boilerroom_block.setOrigin(0, 0);
		boilerroom_block.visible = false;

		// boilerroom_background
		const boilerroom_background = this.add.image(-4.0002, -6.9991, "boilerroom", "DefineSprite_40");
		boilerroom_background.setOrigin(0, 0);
		boilerroom_background.scaleY = 0.9998;

		// boilerroom_dance
		const boilerroom_dance = this.add.image(937.2131, 499.5983, "boilerroom", "DefineSprite_42");
		boilerroom_dance.setOrigin(0, 0);
		boilerroom_dance.scaleX = 3.9996;
		boilerroom_dance.scaleY = 0.4285;
		boilerroom_dance.visible = false;

		// boilerroom_cave
		const boilerroom_cave = this.add.image(469.0124, 493.9597, "boilerroom", "DefineSprite_44");
		boilerroom_cave.setOrigin(0, 0);
		boilerroom_cave.visible = false;

		// boilerroom_51
		const boilerroom_51 = this.add.sprite(239.9, 126.9, "boilerroom", "DefineSprite_51/DefineSprite_51_0001");
		boilerroom_51.setOrigin(0, 0);

		// boilerroom_cab3
		const boilerroom_cab3 = this.add.sprite(735.1926, 479.3111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab3.setOrigin(0, 0);

		// boilerroom_cab2
		const boilerroom_cab2 = this.add.sprite(738.2926, 404.6111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab2.setOrigin(0, 0);

		// boilerroom_cab1
		const boilerroom_cab1 = this.add.sprite(740.9926, 329.8111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab1.setOrigin(0, 0);

		// boilerroom_cab6
		const boilerroom_cab6 = this.add.sprite(851.1926, 479.3111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab6.setOrigin(0, 0);

		// boilerroom_cab5
		const boilerroom_cab5 = this.add.sprite(854.2926, 404.6111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab5.setOrigin(0, 0);

		// boilerroom_cab4
		const boilerroom_cab4 = this.add.sprite(856.9926, 329.8111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroom_cab4.setOrigin(0, 0);

		// boilerroom_dance_btn
		const boilerroom_dance_btn = this.add.image(965.9, -1.1, "boilerroom", "Shape_64");
		boilerroom_dance_btn.setOrigin(0, 0);
		boilerroom_dance_btn.alpha = 0.001;

		// boilerroom_cave_btn
		const boilerroom_cave_btn = this.add.image(511.1789, 166.4673, "boilerroom", "Shape_75");
		boilerroom_cave_btn.setOrigin(0, 0);
		boilerroom_cave_btn.scaleX = 0.408;
		boilerroom_cave_btn.scaleY = 0.408;
		boilerroom_cave_btn.alpha = 0.001;

		// boilerroom_cave_btn_down_over_up
		const boilerroom_cave_btn_down_over_up = this.add.image(502.8151, 165.0393, "boilerroom", "Shape_66");
		boilerroom_cave_btn_down_over_up.setOrigin(0, 0);
		boilerroom_cave_btn_down_over_up.scaleX = 0.408;
		boilerroom_cave_btn_down_over_up.scaleY = 0.408;

		// boilerroom_cave_btn_up
		const boilerroom_cave_btn_up = this.add.image(524.1937, 189.1515, "boilerroom", "Shape_67");
		boilerroom_cave_btn_up.setOrigin(0, 0);
		boilerroom_cave_btn_up.scaleX = 0.408;
		boilerroom_cave_btn_up.scaleY = 0.408;

		// boilerroom_cave_btn_down_over
		const boilerroom_cave_btn_down_over = this.add.image(526.7233, 195.5569, "boilerroom", "Shape_72");
		boilerroom_cave_btn_down_over.setOrigin(0, 0);
		boilerroom_cave_btn_down_over.scaleX = 0.408;
		boilerroom_cave_btn_down_over.scaleY = 0.408;
		boilerroom_cave_btn_down_over.visible = false;

		// boilerroom_cave_btn_down_over_2
		const boilerroom_cave_btn_down_over_2 = this.add.image(565.4256, 364.1261, "boilerroom", "DefineSprite_74");
		boilerroom_cave_btn_down_over_2.setOrigin(0, 0);
		boilerroom_cave_btn_down_over_2.scaleX = 0.1703;
		boilerroom_cave_btn_down_over_2.scaleY = 0.1735;
		boilerroom_cave_btn_down_over_2.angle = 32.2108;
		boilerroom_cave_btn_down_over_2.visible = false;

		// boilerroom_cave_btn_down_over_up_2
		const boilerroom_cave_btn_down_over_up_2 = this.add.image(525.5605, 219.8323, "boilerroom", "DefineSprite_69");
		boilerroom_cave_btn_down_over_up_2.setOrigin(0, 0);
		boilerroom_cave_btn_down_over_up_2.scaleX = 0.204;
		boilerroom_cave_btn_down_over_up_2.scaleY = 0.204;

		// boilerroom_cave_btn_up_2
		const boilerroom_cave_btn_up_2 = this.add.image(599.0802, 358.2631, "boilerroom", "DefineSprite_71");
		boilerroom_cave_btn_up_2.setOrigin(0, 0);
		boilerroom_cave_btn_up_2.scaleX = 0.204;
		boilerroom_cave_btn_up_2.scaleY = 0.204;

		// boilerroom_archives_btn
		const boilerroom_archives_btn = this.add.zone(1427.5, 853.75, 96, 107.5);

		// boilerroom_archives_btn_up
		const boilerroom_archives_btn_up = this.add.image(1379.5, 810.2, "boilerroom", "Shape_77");
		boilerroom_archives_btn_up.setOrigin(0, 0);

		// boilerroom_archives_btn_down_over
		const boilerroom_archives_btn_down_over = this.add.image(1379.5, 800, "boilerroom", "Shape_79");
		boilerroom_archives_btn_down_over.setOrigin(0, 0);
		boilerroom_archives_btn_down_over.visible = false;

		// boilerroom_archives_btn_down_over_up
		const boilerroom_archives_btn_down_over_up = this.add.image(1383.5, 814.2, "boilerroom", "Shape_78");
		boilerroom_archives_btn_down_over_up.setOrigin(0, 0);

		// boilerroom_archives_btn_down_over_2
		const boilerroom_archives_btn_down_over_2 = this.add.image(1395.8, 804, "boilerroom", "Shape_80");
		boilerroom_archives_btn_down_over_2.setOrigin(0, 0);
		boilerroom_archives_btn_down_over_2.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_51_animation",
			"phaserAnimationKey": "boilerroom_51_animation_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_51/DefineSprite_51_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_cab1_animation",
			"phaserAnimationKey": "boilerroom_cab1_animation_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_cab1_animation_2",
			"phaserAnimationKey": "boilerroom_cab1_animation_2_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": [...Array.from({ length: 4 }, (_, i) => String(i + 6).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		boilerroom_51.play("boilerroom_51_animation_play");
		// Creating animations ends here

		// boiler_room_walking_trigger
		const boiler_room_walking_trigger = this.physics.add.sprite(762, 453, "boiler_room_walking_trigger");
		boiler_room_walking_trigger.alpha = 0.001;
		boiler_room_walking_trigger.alphaTopLeft = 0.001;
		boiler_room_walking_trigger.alphaTopRight = 0.001;
		boiler_room_walking_trigger.alphaBottomLeft = 0.001;
		boiler_room_walking_trigger.alphaBottomRight = 0.001;
		boiler_room_walking_trigger.body.setSize(1520, 917, false);

		// boiler_room_dance_club_trigger
		const boiler_room_dance_club_trigger = this.add.ellipse(1037, 497, 128, 128);
		boiler_room_dance_club_trigger.scaleX = 0.7584106997209328;
		boiler_room_dance_club_trigger.scaleY = 0.516698858554303;
		boiler_room_dance_club_trigger.alpha = 0.001;
		boiler_room_dance_club_trigger.isFilled = true;
		this.physics.add.existing(boiler_room_dance_club_trigger);

		// boiler_room_cave_trigger
		const boiler_room_cave_trigger = this.add.ellipse(593, 484, 128, 128);
		boiler_room_cave_trigger.scaleX = 1.042483966965941;
		boiler_room_cave_trigger.scaleY = 0.516698858554303;
		boiler_room_cave_trigger.alpha = 0.001;
		boiler_room_cave_trigger.isFilled = true;
		this.physics.add.existing(boiler_room_cave_trigger);

		this.collisionMap = this.createCollisionMap(this, 762, 453, "boiler_room_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([boiler_room_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([boiler_room_dance_club_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB);
		}]);

		this.triggers.push([boiler_room_cave_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		boilerroom_dance_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerroom_cave_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerroom_archives_btn.setInteractive({ useHandCursor: true });
		boilerroom_cab1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, boilerroom_cab1, "archives_hint", 807.2, 320.6);

		boilerroom_cave_btn.on("pointerover", () => {
			boilerroom_cave_btn_up.visible = false;
			boilerroom_cave_btn_up_2.visible = false;
			boilerroom_cave_btn_down_over.visible = true;
			boilerroom_cave_btn_down_over_2.visible = true;
			this.audioManager.play("boilerroom_sfx_DoorOpen");
		});

		boilerroom_cave_btn.on("pointerout", () => {
			boilerroom_cave_btn_up.visible = true;
			boilerroom_cave_btn_up_2.visible = true;
			boilerroom_cave_btn_down_over.visible = false;
			boilerroom_cave_btn_down_over_2.visible = false;
			this.audioManager.play("boilerroom_sfx_DoorClose");
		});

		boilerroom_archives_btn.on("pointerover", () => {
			boilerroom_archives_btn_up.visible = false;
			boilerroom_archives_btn_down_over.visible = true;
			boilerroom_archives_btn_down_over_2.visible = true;
		});

		boilerroom_archives_btn.on("pointerout", () => {
			boilerroom_archives_btn_up.visible = true;
			boilerroom_archives_btn_down_over.visible = false;
			boilerroom_archives_btn_down_over_2.visible = false;
		});

		boilerroom_cab1.on("pointerover", () => {
			boilerroom_cab1.play("boilerroom_cab1_animation_play");
			this.audioManager.play("boilerroom_sound_60");
		});

		boilerroom_cab1.on("pointerout", () => {
			boilerroom_cab1.play("boilerroom_cab1_animation_2_play");
			this.audioManager.play("boilerroom_sound_61");
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
