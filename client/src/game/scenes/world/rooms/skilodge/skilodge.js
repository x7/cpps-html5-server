import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_SKI_LODGE, SCENE_ROOM_ATTIC, SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_LODGE, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SKI_LODGE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"skilodge_sfx_DoorLClose.mp3",
	"skilodge_sfx_DoorLOpen.mp3",
	"skilodge_sfx_DoorMClose.mp3",
	"skilodge_sfx_DoorMOpen.mp3",
	"skilodge_sfx_DoorRClose.mp3",
	"skilodge_sfx_DoorROpen.mp3",
	"skilodge_sfx_LightOff.mp3",
	"skilodge_sfx_LightOn.mp3",
	"skilodge_sound_323.mp3"
];

export class SkiLodgeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SKI_LODGE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "skilodge",
			paths: ["assets/world/rooms/skilodge/skilodge-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ski_lodge_walking_trigger",
			"paths": ["assets/world/rooms/skilodge/ski_lodge_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/skilodge/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": SKI_LODGE_ROOM_MUSIC,
			"paths": [`assets/world/rooms/skilodge/${SKI_LODGE_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// skilodge_background
		const skilodge_background = this.add.image(-256.6, -355.5, "skilodge", "skilodge_background_idle_0001");
		skilodge_background.setOrigin(0, 0);

		// skilodge_background_2
		const skilodge_background_2 = this.add.sprite(388.1, 125.4, "skilodge", "skilodge_background_2_idle_0001");
		skilodge_background_2.setOrigin(0, 0);

		// skilodge_background_2_cover
		const skilodge_background_2_cover = this.add.image(383.8, 121, "skilodge", "skilodge_background_2_cover_idle_0001");
		skilodge_background_2_cover.setOrigin(0, 0);

		// skilodge_puffle_btn
		const skilodge_puffle_btn = this.add.image(356.3, 62, "skilodge", "Shape_82");
		skilodge_puffle_btn.setOrigin(0, 0);
		skilodge_puffle_btn.alpha = 0.001;

		// skilodge_attic_btn
		const skilodge_attic_btn = this.add.image(1153.4927, 41.0727, "skilodge", "Shape_82");
		skilodge_attic_btn.setOrigin(0, 0);
		skilodge_attic_btn.scaleX = 1.3268;
		skilodge_attic_btn.scaleY = 1.3548;
		skilodge_attic_btn.alpha = 0.001;

		// skilodge_village_btn
		const skilodge_village_btn = this.add.image(30.5647, 322.4563, "skilodge", "Shape_82");
		skilodge_village_btn.setOrigin(0, 0);
		skilodge_village_btn.scaleX = 0.9945;
		skilodge_village_btn.scaleY = 0.9246;
		skilodge_village_btn.angle = -38.3377;
		skilodge_village_btn.alpha = 0.001;

		// skilodge_fish_btn
		const skilodge_fish_btn = this.add.image(918.2, 60, "skilodge", "Shape_82");
		skilodge_fish_btn.setOrigin(0, 0);
		skilodge_fish_btn.alpha = 0.001;

		// skilodge_132
		const skilodge_132 = this.add.image(1214, 414, "skilodge", "DefineSprite_132");
		skilodge_132.setOrigin(0, 0);

		// skilodge_134
		const skilodge_134 = this.add.image(684.7, 413.9, "skilodge", "DefineSprite_134");
		skilodge_134.setOrigin(0, 0);

		// skilodge_136
		const skilodge_136 = this.add.image(547.1, 441.9, "skilodge", "DefineSprite_136");
		skilodge_136.setOrigin(0, 0);

		// skilodge_138
		const skilodge_138 = this.add.image(576.6, 362.7, "skilodge", "DefineSprite_138");
		skilodge_138.setOrigin(0, 0);

		// skilodge_140
		const skilodge_140 = this.add.image(594.7, 519.9, "skilodge", "DefineSprite_140");
		skilodge_140.setOrigin(0, 0);

		// skilodge_142
		const skilodge_142 = this.add.image(1011.6, 478.2, "skilodge", "DefineSprite_142");
		skilodge_142.setOrigin(0, 0);

		// skilodge_145
		const skilodge_145 = this.add.image(619.7, 718, "skilodge", "DefineSprite_145");
		skilodge_145.setOrigin(0, 0);

		// skilodge_147
		const skilodge_147 = this.add.image(503.8, 687.9, "skilodge", "DefineSprite_147");
		skilodge_147.setOrigin(0, 0);

		// skilodge_village
		const skilodge_village = this.add.sprite(28.1, 272.7, "skilodge", "DefineSprite_158/DefineSprite_158_0001");
		skilodge_village.setOrigin(0, 0);

		// skilodge_159
		const skilodge_159 = this.add.image(857.6, 541.7, "skilodge", "DefineSprite_159");
		skilodge_159.setOrigin(0, 0);

		// skilodge_161
		const skilodge_161 = this.add.image(179.5, 359.8, "skilodge", "DefineSprite_161");
		skilodge_161.setOrigin(0, 0);

		// skilodge_178
		const skilodge_178 = this.add.image(-40.8, 462.1, "skilodge", "DefineSprite_178");
		skilodge_178.setOrigin(0, 0);

		// skilodge_180
		const skilodge_180 = this.add.image(75.6, 585.4, "skilodge", "DefineSprite_180");
		skilodge_180.setOrigin(0, 0);

		// skilodge_182
		const skilodge_182 = this.add.image(-141.5, 508.1, "skilodge", "DefineSprite_182");
		skilodge_182.setOrigin(0, 0);

		// skilodge_339
		const skilodge_339 = this.add.image(1234.9, -48.9, "skilodge", "skilodge_339_idle_0001");
		skilodge_339.setOrigin(0, 0);

		// skilodge_339_2
		const skilodge_339_2 = this.add.sprite(1330.6432, 493.0196, "skilodge", "skilodge_339_2_idle_0001");
		skilodge_339_2.setOrigin(0, 0);

		// skilodge_339_2_cover
		const skilodge_339_2_cover = this.add.image(1325.7, 488.9, "skilodge", "skilodge_339_2_cover_idle_0001");
		skilodge_339_2_cover.setOrigin(0, 0);

		// skilodge_341
		const skilodge_341 = this.add.image(1231.5, 729.8, "skilodge", "DefineSprite_341");
		skilodge_341.setOrigin(0, 0);

		// skilodge_343
		const skilodge_343 = this.add.image(815.4, 264.1, "skilodge", "DefineSprite_343");
		skilodge_343.setOrigin(0, 0);

		// skilodge_fish_door
		const skilodge_fish_door = this.add.sprite(859.4, 55.7, "skilodge", "DefineSprite_352/DefineSprite_352_0001");
		skilodge_fish_door.setOrigin(0, 0);

		// skilodge_attic
		const skilodge_attic = this.add.sprite(1163.2, -15.5, "skilodge", "DefineSprite_355/DefineSprite_355_0001");
		skilodge_attic.setOrigin(0, 0);

		// skilodge_village_2
		const skilodge_village_2 = this.add.image(314.8, 422.1, "skilodge", "DefineSprite_357");
		skilodge_village_2.setOrigin(0, 0);
		skilodge_village_2.scaleY = -1;
		skilodge_village_2.angle = 180;
		skilodge_village_2.visible = false;

		// skilodge_fish
		const skilodge_fish = this.add.image(898.8, 260, "skilodge", "DefineSprite_359");
		skilodge_fish.setOrigin(0, 0);
		skilodge_fish.visible = false;

		// skilodge_attic_2
		const skilodge_attic_2 = this.add.image(1181.9, 176.9, "skilodge", "DefineSprite_360");
		skilodge_attic_2.setOrigin(0, 0);
		skilodge_attic_2.visible = false;

		// skilodge_table205
		const skilodge_table205 = this.add.image(878.602, 533.2112, "skilodge", "DefineSprite_362");
		skilodge_table205.setOrigin(0, 0);
		skilodge_table205.visible = false;

		// skilodge_table206
		const skilodge_table206 = this.add.image(748.702, 671.1112, "skilodge", "DefineSprite_362");
		skilodge_table206.setOrigin(0, 0);
		skilodge_table206.visible = false;

		// skilodge_table207
		const skilodge_table207 = this.add.image(1036.702, 667.1112, "skilodge", "DefineSprite_362");
		skilodge_table207.setOrigin(0, 0);
		skilodge_table207.visible = false;

		// skilodge_pufflewild
		const skilodge_pufflewild = this.add.image(359.1, 260, "skilodge", "DefineSprite_359");
		skilodge_pufflewild.setOrigin(0, 0);
		skilodge_pufflewild.visible = false;

		// skilodge_table206_2
		const skilodge_table206_2 = this.add.image(914.7, 601.6, "skilodge", "skilodge_table206_2_idle_0001");
		skilodge_table206_2.setOrigin(0, 0);
		skilodge_table206_2.scaleY = -1;
		skilodge_table206_2.angle = 180;

		// skilodge_table206_2_2
		const skilodge_table206_2_2 = this.add.sprite(908.3, 553.1, "skilodge", "skilodge_table206_2_2_idle_0001");
		skilodge_table206_2_2.setOrigin(0, 0);
		skilodge_table206_2_2.scaleY = -1;
		skilodge_table206_2_2.angle = 180;

		// skilodge_game_btn
		const skilodge_game_btn = this.add.image(888.6, 554.9, "skilodge", "Shape_367");
		skilodge_game_btn.setOrigin(0, 0);
		skilodge_game_btn.scaleX = 2;
		skilodge_game_btn.scaleY = -2;
		skilodge_game_btn.angle = 180;
		skilodge_game_btn.alpha = 0.001;

		// skilodge_table207_2
		const skilodge_table207_2 = this.add.image(1043.6, 643.1, "skilodge", "skilodge_table207_2_idle_0001");
		skilodge_table207_2.setOrigin(0, 0);

		// skilodge_table207_2_2
		const skilodge_table207_2_2 = this.add.sprite(1050, 594.6, "skilodge", "skilodge_table207_2_2_idle_0001");
		skilodge_table207_2_2.setOrigin(0, 0);

		// skilodge_game_btn_2
		const skilodge_game_btn_2 = this.add.image(1069.7, 596.4, "skilodge", "Shape_367");
		skilodge_game_btn_2.setOrigin(0, 0);
		skilodge_game_btn_2.scaleX = 2;
		skilodge_game_btn_2.scaleY = 2;
		skilodge_game_btn_2.alpha = 0.001;

		// skilodge_table205_2
		const skilodge_table205_2 = this.add.image(1072.7, 493.6, "skilodge", "skilodge_table205_2_idle_0001");
		skilodge_table205_2.setOrigin(0, 0);
		skilodge_table205_2.scaleY = -1;
		skilodge_table205_2.angle = 180;

		// skilodge_table205_2_2
		const skilodge_table205_2_2 = this.add.sprite(1066.3, 445.1, "skilodge", "skilodge_table205_2_2_idle_0001");
		skilodge_table205_2_2.setOrigin(0, 0);
		skilodge_table205_2_2.scaleY = -1;
		skilodge_table205_2_2.angle = 180;

		// skilodge_game_btn_3
		const skilodge_game_btn_3 = this.add.image(1046.6, 446.9, "skilodge", "Shape_367");
		skilodge_game_btn_3.setOrigin(0, 0);
		skilodge_game_btn_3.scaleX = 2;
		skilodge_game_btn_3.scaleY = -2;
		skilodge_game_btn_3.angle = 180;
		skilodge_game_btn_3.alpha = 0.001;

		// skilodge_foreground_391
		const skilodge_foreground_391 = this.add.image(-145.6, 459.3, "skilodge", "DefineSprite_391");
		skilodge_foreground_391.setOrigin(0, 0);

		// skilodge_foreground_394
		const skilodge_foreground_394 = this.add.image(728.5, 458, "skilodge", "DefineSprite_394");
		skilodge_foreground_394.setOrigin(0, 0);

		// skilodge_foreground_396
		const skilodge_foreground_396 = this.add.image(1239.1, -64.3, "skilodge", "DefineSprite_396");
		skilodge_foreground_396.setOrigin(0, 0);

		// skilodge_foreground_398
		const skilodge_foreground_398 = this.add.image(-161, -64.3, "skilodge", "DefineSprite_398");
		skilodge_foreground_398.setOrigin(0, 0);

		// skilodge_lodge_cat_btn
		const skilodge_lodge_cat_btn = this.add.zone(1446.25, 897, 125.3, 107.8);

		// skilodge_lodge_cat_btn_up
		const skilodge_lodge_cat_btn_up = this.add.image(1388.9, 848.7, "skilodge", "Shape_400");
		skilodge_lodge_cat_btn_up.setOrigin(0, 0);

		// skilodge_lodge_cat_btn_down_over
		const skilodge_lodge_cat_btn_down_over = this.add.image(1383.6, 844.2, "skilodge", "Shape_401");
		skilodge_lodge_cat_btn_down_over.setOrigin(0, 0);
		skilodge_lodge_cat_btn_down_over.visible = false;

		// skilodge_block
		const skilodge_block = this.add.image(0, 0, "skilodge", "DefineSprite_406");
		skilodge_block.setOrigin(0, 0);
		skilodge_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_background_2_idle",
			"phaserAnimationKey": "skilodge_background_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_background_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_background_2_puffle_btn_over",
			"phaserAnimationKey": "skilodge_background_2_puffle_btn_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_background_2_puffle_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_339_2_idle",
			"phaserAnimationKey": "skilodge_339_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_339_2_idle_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table206_2_2_idle",
			"phaserAnimationKey": "skilodge_table206_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table206_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table206_2_2_table206_over",
			"phaserAnimationKey": "skilodge_table206_2_2_table206_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table206_2_2_table206_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table207_2_2_idle",
			"phaserAnimationKey": "skilodge_table207_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table207_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table207_2_2_table207_over",
			"phaserAnimationKey": "skilodge_table207_2_2_table207_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table207_2_2_table207_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table205_2_2_idle",
			"phaserAnimationKey": "skilodge_table205_2_2_idle_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table205_2_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "skilodge_table205_2_2_table205_over",
			"phaserAnimationKey": "skilodge_table205_2_2_table205_over_play",
			"textureKey": "skilodge",
			"framePrefix": "skilodge_table205_2_2_table205_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		skilodge_339_2.play("skilodge_339_2_idle_play");
		// Creating animations ends here

		// ski_lodge_walking_trigger
		const ski_lodge_walking_trigger = this.physics.add.sprite(764, 474, "ski_lodge_walking_trigger");
		ski_lodge_walking_trigger.alpha = 0.001;
		ski_lodge_walking_trigger.alphaTopLeft = 0.001;
		ski_lodge_walking_trigger.alphaTopRight = 0.001;
		ski_lodge_walking_trigger.alphaBottomLeft = 0.001;
		ski_lodge_walking_trigger.alphaBottomRight = 0.001;
		ski_lodge_walking_trigger.body.setSize(1520, 960, false);

		// skI_lodge_attic_trigger
		const skI_lodge_attic_trigger = this.physics.add.sprite(1272, 255, "skilodge", "Trigger_skI_lodge_attic_trigger");
		skI_lodge_attic_trigger.alpha = 0.001;
		skI_lodge_attic_trigger.alphaTopLeft = 0.001;
		skI_lodge_attic_trigger.alphaTopRight = 0.001;
		skI_lodge_attic_trigger.alphaBottomLeft = 0.001;
		skI_lodge_attic_trigger.alphaBottomRight = 0.001;
		skI_lodge_attic_trigger.body.setSize(176, 183, false);

		// ski_lodge_ski_village_trigger
		const ski_lodge_ski_village_trigger = this.physics.add.sprite(60, 506, "skilodge", "Trigger_ski_lodge_ski_village_trigger");
		ski_lodge_ski_village_trigger.scaleY = 0.6364569419401336;
		ski_lodge_ski_village_trigger.alpha = 0.001;
		ski_lodge_ski_village_trigger.alphaTopLeft = 0.001;
		ski_lodge_ski_village_trigger.alphaTopRight = 0.001;
		ski_lodge_ski_village_trigger.alphaBottomLeft = 0.001;
		ski_lodge_ski_village_trigger.alphaBottomRight = 0.001;

		// ski_lodge_puffle_wild_trigger
		const ski_lodge_puffle_wild_trigger = this.physics.add.sprite(440, 280, "skilodge", "Trigger_ski_lodge_puffle_wild_trigger");
		ski_lodge_puffle_wild_trigger.scaleX = 0.6117869784785134;
		ski_lodge_puffle_wild_trigger.alpha = 0.001;
		ski_lodge_puffle_wild_trigger.alphaTopLeft = 0.001;
		ski_lodge_puffle_wild_trigger.alphaTopRight = 0.001;
		ski_lodge_puffle_wild_trigger.alphaBottomLeft = 0.001;
		ski_lodge_puffle_wild_trigger.alphaBottomRight = 0.001;
		ski_lodge_puffle_wild_trigger.body.setSize(189, 74, false);

		this.collisionMap = this.createCollisionMap(this, 764, 474, "ski_lodge_walking_trigger");

		// skilodge_fish_game_trigger
		const skilodge_fish_game_trigger = this.add.rectangle(993.1, 297, 188.6, 74);
		skilodge_fish_game_trigger.alpha = 0.001;
		skilodge_fish_game_trigger.isFilled = true;
		this.physics.add.existing(skilodge_fish_game_trigger);

		// skilodge_table205_game_trigger
		const skilodge_table205_game_trigger = this.add.rectangle(968.8, 587.1, 180.4, 107.7);
		skilodge_table205_game_trigger.alpha = 0.001;
		skilodge_table205_game_trigger.isFilled = true;
		this.physics.add.existing(skilodge_table205_game_trigger);

		// skilodge_table206_game_trigger
		const skilodge_table206_game_trigger = this.add.rectangle(838.9, 725, 180.4, 107.7);
		skilodge_table206_game_trigger.alpha = 0.001;
		skilodge_table206_game_trigger.isFilled = true;
		this.physics.add.existing(skilodge_table206_game_trigger);

		// skilodge_table207_game_trigger
		const skilodge_table207_game_trigger = this.add.rectangle(1126.9, 721, 180.4, 107.7);
		skilodge_table207_game_trigger.alpha = 0.001;
		skilodge_table207_game_trigger.isFilled = true;
		this.physics.add.existing(skilodge_table207_game_trigger);

		// Setting triggers starts here
		this.triggers.push([ski_lodge_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([skI_lodge_attic_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_ATTIC);
		}]);

		this.triggers.push([ski_lodge_ski_village_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		this.triggers.push([ski_lodge_puffle_wild_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_WILD);
		}]);

		this.triggers.push([ski_lodge_ski_village_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);
		this.triggers.push([skilodge_fish_game_trigger, () => {
			onGameTrigger(this, "skilodge_fish_game_trigger");
		}]);

		this.triggers.push([skilodge_table205_game_trigger, () => {
			onGameTrigger(this, "skilodge_table205_game_trigger");
		}]);

		this.triggers.push([skilodge_table206_game_trigger, () => {
			onGameTrigger(this, "skilodge_table206_game_trigger");
		}]);

		this.triggers.push([skilodge_table207_game_trigger, () => {
			onGameTrigger(this, "skilodge_table207_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		skilodge_puffle_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_attic_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_village_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_fish_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_lodge_cat_btn.setInteractive({ useHandCursor: true });
		skilodge_table205_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_table206_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		skilodge_table207_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, skilodge_fish_btn, "fish_hint", 1019.1, 190);
		addHint(this, skilodge_table205_2, "four_hint", 1026.2, 441.7);
		addHint(this, skilodge_game_btn_3, "four_hint", 1026.2, 441.7);
		addHint(this, skilodge_table206_2, "four_hint", 868.2, 549.7);
		addHint(this, skilodge_game_btn, "four_hint", 868.2, 549.7);
		addHint(this, skilodge_table207_2, "four_hint", 1090.1, 591.2);
		addHint(this, skilodge_game_btn_2, "four_hint", 1090.1, 591.2);

		skilodge_puffle_btn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorRClose");
			skilodge_background_2.play({ key: "skilodge_background_2_idle_play", startFrame: 0 });
		});

		skilodge_puffle_btn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorROpen");
			skilodge_background_2.play("skilodge_background_2_puffle_btn_over_play");
		});

		skilodge_attic_btn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_LightOff");
			skilodge_attic.setFrame("DefineSprite_355/DefineSprite_355_0001");
		});

		skilodge_attic_btn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_LightOn");
			skilodge_attic.setFrame("DefineSprite_355/DefineSprite_355_0002");
		});

		skilodge_village_btn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorLClose");
			skilodge_village.setFrame("DefineSprite_158/DefineSprite_158_0001");
		});

		skilodge_village_btn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorLOpen");
			skilodge_village.setFrame("DefineSprite_158/DefineSprite_158_0002");
		});

		skilodge_fish_btn.on("pointerout", () => {
			this.audioManager.play("skilodge_sfx_DoorRClose");
			skilodge_fish_door.setFrame("DefineSprite_352/DefineSprite_352_0001");
		});

		skilodge_fish_btn.on("pointerover", () => {
			this.audioManager.play("skilodge_sfx_DoorROpen");
			skilodge_fish_door.setFrame("DefineSprite_352/DefineSprite_352_0002");
		});

		skilodge_lodge_cat_btn.on("pointerover", () => {
			skilodge_lodge_cat_btn_up.visible = false;
			skilodge_lodge_cat_btn_down_over.visible = true;
		});

		skilodge_lodge_cat_btn.on("pointerout", () => {
			skilodge_lodge_cat_btn_up.visible = true;
			skilodge_lodge_cat_btn_down_over.visible = false;
		});

		skilodge_table205_2.on("pointerover", () => {
			skilodge_table205_2_2.play("skilodge_table205_2_2_table205_over_play");
		});

		skilodge_table205_2.on("pointerout", () => {
			skilodge_table205_2_2.play({ key: "skilodge_table205_2_2_idle_play", startFrame: 0 });
		});

		skilodge_table206_2.on("pointerover", () => {
			skilodge_table206_2_2.play("skilodge_table206_2_2_table206_over_play");
		});

		skilodge_table206_2.on("pointerout", () => {
			skilodge_table206_2_2.play({ key: "skilodge_table206_2_2_idle_play", startFrame: 0 });
		});

		skilodge_table207_2.on("pointerover", () => {
			skilodge_table207_2_2.play("skilodge_table207_2_2_table207_over_play");
		});

		skilodge_table207_2.on("pointerout", () => {
			skilodge_table207_2_2.play({ key: "skilodge_table207_2_2_idle_play", startFrame: 0 });
		});

		skilodge_lodge_cat_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKI_LODGE);
		});

		skilodge_game_btn_3.on("pointerover", () => {
			skilodge_table205_2_2.play("skilodge_table205_2_2_table205_over_play");
		});

		skilodge_game_btn_3.on("pointerout", () => {
			skilodge_table205_2_2.play({ key: "skilodge_table205_2_2_idle_play", startFrame: 0 });
		});

		skilodge_game_btn.on("pointerover", () => {
			skilodge_table206_2_2.play("skilodge_table206_2_2_table206_over_play");
		});

		skilodge_game_btn.on("pointerout", () => {
			skilodge_table206_2_2.play({ key: "skilodge_table206_2_2_idle_play", startFrame: 0 });
		});

		skilodge_game_btn_2.on("pointerover", () => {
			skilodge_table207_2_2.play("skilodge_table207_2_2_table207_over_play");
		});

		skilodge_game_btn_2.on("pointerout", () => {
			skilodge_table207_2_2.play({ key: "skilodge_table207_2_2_idle_play", startFrame: 0 });
		});
		// All interactive events end here

		this.audioManager.play(SKI_LODGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
