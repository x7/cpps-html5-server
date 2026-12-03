import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_COSTUME, SCENE_ROOM_BERRY_MALL, SCENE_ROOM_PLAZA } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { BERRY_MALL_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { rideEscalator } from "./berrymallHelper";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"berrymall_sfx_ChestClose.mp3",
	"berrymall_sfx_ChestOpen.mp3",
	"berrymall_sfx_DoorClose.mp3",
	"berrymall_sfx_DoorOpen.mp3",
	"berrymall_sfx_coin_1.mp3",
	"berrymall_sfx_coin_2.mp3",
	"berrymall_sfx_coin_3.mp3",
	"berrymall_sfx_coin_water_1.mp3",
	"berrymall_sfx_coin_water_2.mp3",
	"berrymall_sfx_coin_water_3.mp3",
	"berrymall_sfx_collect.mp3"
];

export class BerryMallScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BERRY_MALL);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "berrymall",
			paths: ["assets/world/rooms/berrymall/berrymall-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "berry_mall_walking_trigger",
			"paths": ["assets/world/rooms/berrymall/berry_mall_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/berrymall/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": BERRY_MALL_ROOM_MUSIC,
			"paths": [`assets/world/rooms/berrymall/${BERRY_MALL_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// berrymall_background_94
		const berrymall_background_94 = this.add.image(-126.4, -24.2, "berrymall", "DefineSprite_94");
		berrymall_background_94.setOrigin(0, 0);

		// berrymall_background_108
		const berrymall_background_108 = this.add.sprite(432.6, 321.4, "berrymall", "DefineSprite_108/DefineSprite_108_0001");
		berrymall_background_108.setOrigin(0, 0);

		// berrymall_door
		const berrymall_door = this.add.sprite(127.5, 450.6, "berrymall", "DefineSprite_113/DefineSprite_113_0001");
		berrymall_door.setOrigin(0, 0);

		// berrymall_background_123
		const berrymall_background_123 = this.add.sprite(816.9, 320.8, "berrymall", "DefineSprite_123/DefineSprite_123_0001");
		berrymall_background_123.setOrigin(0, 0);

		// berrymall_126
		const berrymall_126 = this.add.image(1394.4, 619.2, "berrymall", "DefineSprite_126");
		berrymall_126.setOrigin(0, 0);
		berrymall_126.setTint(0xd9d9d9);

		// berrymall_158
		const berrymall_158 = this.add.image(1410.5, 664.1, "berrymall", "DefineSprite_158");
		berrymall_158.setOrigin(0, 0);
		berrymall_158.setTint(0xd9d9d9);

		// berrymall_132_2
		const berrymall_132_2 = this.add.image(1423.3003, 706.5002, "berrymall", "DefineSprite_132");
		berrymall_132_2.setOrigin(0, 0);
		berrymall_132_2.scaleX = 1.0241;
		berrymall_132_2.scaleY = 1.04;
		berrymall_132_2.setTint(0xd9d9d9);

		// berrymall_178
		const berrymall_178 = this.add.image(315.5, 83.7, "berrymall", "DefineSprite_178");
		berrymall_178.setOrigin(0, 0);

		// berrymall_180
		const berrymall_180 = this.add.image(1366.8, 544.2, "berrymall", "DefineSprite_180");
		berrymall_180.setOrigin(0, 0);
		berrymall_180.setTint(0xbcbcbc);

		// berrymall_182
		const berrymall_182 = this.add.image(870, 711.2, "berrymall", "DefineSprite_182");
		berrymall_182.setOrigin(0, 0);

		// berrymall_128
		const berrymall_128 = this.add.image(956.8, 823.2, "berrymall", "DefineSprite_128");
		berrymall_128.setOrigin(0, 0);

		// berrymall_130
		const berrymall_130 = this.add.image(918.6, 736.5, "berrymall", "DefineSprite_130");
		berrymall_130.setOrigin(0, 0);

		// berrymall_132
		const berrymall_132 = this.add.image(949.7003, 736.2002, "berrymall", "DefineSprite_132");
		berrymall_132.setOrigin(0, 0);
		berrymall_132.scaleX = 1.0241;
		berrymall_132.scaleY = 1.04;

		// berrymall_plate02
		const berrymall_plate02 = this.add.sprite(936.1288, 746.6499, "berrymall", "DefineSprite_154/DefineSprite_154_0001");
		berrymall_plate02.setOrigin(0, 0);

		// berrymall_184
		const berrymall_184 = this.add.image(996.7, 781.6, "berrymall", "DefineSprite_184");
		berrymall_184.setOrigin(0, 0);

		// berrymall_187
		const berrymall_187 = this.add.image(1003.2, 833.9, "berrymall", "DefineSprite_187");
		berrymall_187.setOrigin(0, 0);

		// berrymall_182_2
		const berrymall_182_2 = this.add.image(1111.6, 714.6, "berrymall", "DefineSprite_182");
		berrymall_182_2.setOrigin(0, 0);

		// berrymall_128_2
		const berrymall_128_2 = this.add.image(1206.8, 826.2, "berrymall", "DefineSprite_128");
		berrymall_128_2.setOrigin(0, 0);

		// berrymall_130_2
		const berrymall_130_2 = this.add.image(1168.8, 739.5, "berrymall", "DefineSprite_130");
		berrymall_130_2.setOrigin(0, 0);

		// berrymall_190
		const berrymall_190 = this.add.image(1257.4, 776.8, "berrymall", "DefineSprite_190");
		berrymall_190.setOrigin(0, 0);

		// berrymall_157
		const berrymall_157 = this.add.image(1191.9, 751.4, "berrymall", "DefineSprite_157");
		berrymall_157.setOrigin(0, 0);

		// berrymall_187_2
		const berrymall_187_2 = this.add.image(1247.6, 840.1, "berrymall", "DefineSprite_187");
		berrymall_187_2.setOrigin(0, 0);
		berrymall_187_2.scaleX = 1.008;
		berrymall_187_2.scaleY = -1.0119;
		berrymall_187_2.angle = 180;

		// berrymall_194
		const berrymall_194 = this.add.image(1231.9, 825.1, "berrymall", "DefineSprite_194");
		berrymall_194.setOrigin(0, 0);
		berrymall_194.scaleX = 1.0113;
		berrymall_194.scaleY = -1.002;
		berrymall_194.angle = 180;

		// berrymall_194_2
		const berrymall_194_2 = this.add.image(1019.7, 819, "berrymall", "DefineSprite_194");
		berrymall_194_2.setOrigin(0, 0);

		// berrymall_197
		const berrymall_197 = this.add.image(1300.3, 258.7, "berrymall", "DefineSprite_197");
		berrymall_197.setOrigin(0, 0);

		// berrymall_203
		const berrymall_203 = this.add.image(-75.2, 198.2, "berrymall", "DefineSprite_203");
		berrymall_203.setOrigin(0, 0);

		// berrymall_206
		const berrymall_206 = this.add.image(1515.8, -13.5, "berrymall", "DefineSprite_206");
		berrymall_206.setOrigin(0, 0);
		berrymall_206.setTint(0xcccccc);

		// berrymall_209
		const berrymall_209 = this.add.image(1159, 417.1, "berrymall", "DefineSprite_209");
		berrymall_209.setOrigin(0, 0);
		berrymall_209.scaleX = 1.0061;
		berrymall_209.scaleY = -1.0023;
		berrymall_209.angle = 180;

		// berrymall_213
		const berrymall_213 = this.add.image(642.9, 413.6, "berrymall", "DefineSprite_213");
		berrymall_213.setOrigin(0, 0);

		// berrymall_228
		const berrymall_228 = this.add.sprite(706.524, 490.9428, "berrymall", "DefineSprite_228/DefineSprite_228_0001");
		berrymall_228.setOrigin(0, 0);
		berrymall_228.scaleX = 0.6485;
		berrymall_228.scaleY = 1.0035;

		// berrymall_231
		const berrymall_231 = this.add.image(1283.5, 831.1, "berrymall", "DefineSprite_231");
		berrymall_231.setOrigin(0, 0);

		// berrymall_233
		const berrymall_233 = this.add.image(1312.4, 809.5, "berrymall", "DefineSprite_233");
		berrymall_233.setOrigin(0, 0);

		// berrymall_237
		const berrymall_237 = this.add.image(-53.5, 673.2, "berrymall", "DefineSprite_237");
		berrymall_237.setOrigin(0, 0);

		// berrymall_242
		const berrymall_242 = this.add.image(-134.1, 641.4, "berrymall", "DefineSprite_242");
		berrymall_242.setOrigin(0, 0);

		// berrymall_209_2
		const berrymall_209_2 = this.add.image(360.4, 417.1, "berrymall", "DefineSprite_209");
		berrymall_209_2.setOrigin(0, 0);

		// berrymall_231_2
		const berrymall_231_2 = this.add.image(1446.5759, 735.833, "berrymall", "DefineSprite_231");
		berrymall_231_2.setOrigin(0, 0);
		berrymall_231_2.scaleX = 1.0043;
		berrymall_231_2.scaleY = -1.0056;
		berrymall_231_2.angle = -176.9989;

		// berrymall_245
		const berrymall_245 = this.add.image(1355.1, 709.3, "berrymall", "DefineSprite_245");
		berrymall_245.setOrigin(0, 0);

		// berrymall_247
		const berrymall_247 = this.add.image(100.6, 523.7, "berrymall", "DefineSprite_247");
		berrymall_247.setOrigin(0, 0);

		// berrymall_249
		const berrymall_249 = this.add.image(1157.7, 593.1, "berrymall", "DefineSprite_249");
		berrymall_249.setOrigin(0, 0);

		// berrymall_254
		const berrymall_254 = this.add.image(1252.8, 552.3, "berrymall", "DefineSprite_254");
		berrymall_254.setOrigin(0, 0);

		// berrymall_258
		const berrymall_258 = this.add.image(180.9, 45.5, "berrymall", "DefineSprite_258");
		berrymall_258.setOrigin(0, 0);

		// berrymall_260
		const berrymall_260 = this.add.image(-109.2, -13.1, "berrymall", "DefineSprite_260");
		berrymall_260.setOrigin(0, 0);

		// berrymall_267
		const berrymall_267 = this.add.image(645.5, 165.2, "berrymall", "DefineSprite_267");
		berrymall_267.setOrigin(0, 0);

		// berrymall_284
		const berrymall_284 = this.add.image(925.8, 83.8, "berrymall", "DefineSprite_284");
		berrymall_284.setOrigin(0, 0);

		// berrymall_256_2
		const berrymall_256_2 = this.add.image(1266.1, 44.8, "berrymall", "DefineSprite_256");
		berrymall_256_2.setOrigin(0, 0);
		berrymall_256_2.scaleX = 1.0058;
		berrymall_256_2.scaleY = -1.0017;
		berrymall_256_2.angle = 180;

		// berrymall_247_2
		const berrymall_247_2 = this.add.image(1570.1, 634.9, "berrymall", "DefineSprite_247");
		berrymall_247_2.setOrigin(0, 0);
		berrymall_247_2.scaleX = 1.0013;
		berrymall_247_2.scaleY = -1.0026;
		berrymall_247_2.angle = 180;

		// berrymall_costume_trunk
		const berrymall_costume_trunk = this.add.sprite(1238.5696, 254.8, "berrymall", "berrymall_costume_trunk_idle_0001");
		berrymall_costume_trunk.setOrigin(0, 0);

		// berrymall_store_glow
		const berrymall_store_glow = this.add.sprite(1188.9, -40, "berrymall", "DefineSprite_327/DefineSprite_327_0001");
		berrymall_store_glow.setOrigin(0, 0);

		// berrymall_345
		const berrymall_345 = this.add.image(1431.9025, 241.2023, "berrymall", "DefineSprite_345");
		berrymall_345.setOrigin(0, 0);
		berrymall_345.scaleX = 1.005;
		berrymall_345.scaleY = 1.0009;
		berrymall_345.angle = 0.0009;

		// berrymall_plaza_btn
		const berrymall_plaza_btn = this.add.image(148.8, 466.7, "berrymall", "Shape_346");
		berrymall_plaza_btn.setOrigin(0, 0);
		berrymall_plaza_btn.alpha = 0.001;

		// berrymall_costumes_btn
		const berrymall_costumes_btn = this.add.image(1172, 34, "berrymall", "Shape_348");
		berrymall_costumes_btn.setOrigin(0, 0);
		berrymall_costumes_btn.alpha = 0.001;

		// berrymall_foreground_369
		const berrymall_foreground_369 = this.add.image(-102.3, 35.4, "berrymall", "DefineSprite_369");
		berrymall_foreground_369.setOrigin(0, 0);

		// berrymall_fountain_collider
		const berrymall_fountain_collider = this.add.image(668, 479.4, "berrymall", "DefineSprite_371");
		berrymall_fountain_collider.setOrigin(0, 0);
		berrymall_fountain_collider.alpha = 0.012;

		// berrymall_lang_anvils
		const berrymall_lang_anvils = this.add.sprite(470.9, 103.9, "berrymall", "DefineSprite_383/DefineSprite_383_0001");
		berrymall_lang_anvils.setOrigin(0, 0);

		// berrymall_lang_fragile
		const berrymall_lang_fragile = this.add.sprite(994.4, 98.2, "berrymall", "DefineSprite_396/DefineSprite_396_0001");
		berrymall_lang_fragile.setOrigin(0, 0);

		// berrymall_block
		const berrymall_block = this.add.image(0, 0, "berrymall", "DefineSprite_399");
		berrymall_block.setOrigin(0, 0);
		berrymall_block.visible = false;

		// berrymall_plaza
		const berrymall_plaza = this.add.image(130.8482, 519.5193, "berrymall", "DefineSprite_401");
		berrymall_plaza.setOrigin(0, 0);
		berrymall_plaza.scaleX = 0.1999;
		berrymall_plaza.scaleY = 0.9591;
		berrymall_plaza.angle = -22.1907;
		berrymall_plaza.visible = false;

		// berrymall_escalator_trigger_1
		const berrymall_escalator_trigger_1 = this.add.image(429.9, 652, "berrymall", "DefineSprite_403");
		berrymall_escalator_trigger_1.setOrigin(0, 0);
		berrymall_escalator_trigger_1.scaleX = 1.3919;
		berrymall_escalator_trigger_1.scaleY = 1.398;
		berrymall_escalator_trigger_1.visible = false;

		// berrymall_escalator_trigger_2
		const berrymall_escalator_trigger_2 = this.add.image(1018.8512, 344.0003, "berrymall", "DefineSprite_403");
		berrymall_escalator_trigger_2.setOrigin(0, 0);
		berrymall_escalator_trigger_2.scaleX = 1.0028;
		berrymall_escalator_trigger_2.scaleY = -0.7816;
		berrymall_escalator_trigger_2.angle = 180;
		berrymall_escalator_trigger_2.visible = false;

		// berrymall_costume
		const berrymall_costume = this.add.image(1180.3, 324.1, "berrymall", "DefineSprite_405");
		berrymall_costume.setOrigin(0, 0);
		berrymall_costume.visible = false;

		// berrymall_costume_btn
		const berrymall_costume_btn = this.add.zone(1426.65, 883.25, 152.9, 115.3);

		// berrymall_costume_btn_up
		const berrymall_costume_btn_up = this.add.image(1391.1, 825.6, "berrymall", "Shape_408");
		berrymall_costume_btn_up.setOrigin(0, 0);

		// berrymall_costume_btn_down_over
		const berrymall_costume_btn_down_over = this.add.image(1350.2, 825.6, "berrymall", "Shape_410");
		berrymall_costume_btn_down_over.setOrigin(0, 0);
		berrymall_costume_btn_down_over.visible = false;

		// berrymall_costume_btn_up_2
		const berrymall_costume_btn_up_2 = this.add.image(1409.7, 841.5, "berrymall", "Shape_409");
		berrymall_costume_btn_up_2.setOrigin(0, 0);

		// berrymall_costume_btn_down_over_2
		const berrymall_costume_btn_down_over_2 = this.add.image(1415.9, 837.6, "berrymall", "Shape_411");
		berrymall_costume_btn_down_over_2.setOrigin(0, 0);
		berrymall_costume_btn_down_over_2.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "berrymall_background_108_animation",
			"phaserAnimationKey": "berrymall_background_108_animation_play",
			"textureKey": "berrymall",
			"framePrefix": "DefineSprite_108/DefineSprite_108_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "berrymall_background_123_animation",
			"phaserAnimationKey": "berrymall_background_123_animation_play",
			"textureKey": "berrymall",
			"framePrefix": "DefineSprite_123/DefineSprite_123_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "berrymall_228_animation",
			"phaserAnimationKey": "berrymall_228_animation_play",
			"textureKey": "berrymall",
			"framePrefix": "DefineSprite_228/DefineSprite_228_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "berrymall_costume_trunk_idle",
			"phaserAnimationKey": "berrymall_costume_trunk_idle_play",
			"textureKey": "berrymall",
			"framePrefix": "berrymall_costume_trunk_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "berrymall_costume_trunk_costumes_btn_over",
			"phaserAnimationKey": "berrymall_costume_trunk_costumes_btn_over_play",
			"textureKey": "berrymall",
			"framePrefix": "berrymall_costume_trunk_costumes_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		berrymall_background_108.play("berrymall_background_108_animation_play");
		berrymall_background_123.play("berrymall_background_123_animation_play");
		berrymall_228.play("berrymall_228_animation_play");
		// Creating animations ends here

		// berry_mall_walking_trigger_png
		const berry_mall_walking_trigger_png = this.physics.add.sprite(761, 481, "berry_mall_walking_trigger");
		berry_mall_walking_trigger_png.alpha = 0.001;
		berry_mall_walking_trigger_png.alphaTopLeft = 0.001;
		berry_mall_walking_trigger_png.alphaTopRight = 0.001;
		berry_mall_walking_trigger_png.alphaBottomLeft = 0.001;
		berry_mall_walking_trigger_png.alphaBottomRight = 0.001;
		berry_mall_walking_trigger_png.body.setSize(1520, 960, false);

		// berry_mall_plaza_trigger_png
		const berry_mall_plaza_trigger_png = this.physics.add.sprite(226, 602, "berrymall", "Trigger_berry_mall_plaza_trigger");
		berry_mall_plaza_trigger_png.scaleX = 0.6783849239360802;
		berry_mall_plaza_trigger_png.scaleY = 0.5574969267340029;
		berry_mall_plaza_trigger_png.alpha = 0.001;
		berry_mall_plaza_trigger_png.alphaTopLeft = 0.001;
		berry_mall_plaza_trigger_png.alphaTopRight = 0.001;
		berry_mall_plaza_trigger_png.alphaBottomLeft = 0.001;
		berry_mall_plaza_trigger_png.alphaBottomRight = 0.001;
		berry_mall_plaza_trigger_png.body.setSize(200, 300, false);

		// berry_mall_costume_trunk_trigger
		const berry_mall_costume_trunk_trigger = this.add.rectangle(1269.5, 355.5, 179, 63);
		berry_mall_costume_trunk_trigger.alpha = 0.001;
		berry_mall_costume_trunk_trigger.isFilled = true;
		this.physics.add.existing(berry_mall_costume_trunk_trigger);

		// berry_mall_escalator_up_trigger
		const berry_mall_escalator_up_trigger = this.add.rectangle(550, 670, 130, 30);
		berry_mall_escalator_up_trigger.alpha = 0.001;
		berry_mall_escalator_up_trigger.isFilled = true;
		this.physics.add.existing(berry_mall_escalator_up_trigger);

		// berry_mall_escalator_down_trigger
		const berry_mall_escalator_down_trigger = this.add.rectangle(935, 368, 90, 22);
		berry_mall_escalator_down_trigger.alpha = 0.001;
		berry_mall_escalator_down_trigger.isFilled = true;
		this.physics.add.existing(berry_mall_escalator_down_trigger);

		this.collisionMap = this.createCollisionMap(this, 761, 481, "berry_mall_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([berry_mall_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([berry_mall_plaza_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([berry_mall_costume_trunk_trigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_COSTUME);
		}]);

		this.triggers.push([berry_mall_escalator_up_trigger, () => {
			rideEscalator(this, 0);
		}]);

		this.triggers.push([berry_mall_escalator_down_trigger, () => {
			rideEscalator(this, 1);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		berrymall_plaza_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		berrymall_costumes_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		berrymall_costume_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		berrymall_plaza_btn.on("pointerout", () => {
			this.audioManager.play("berrymall_sfx_DoorClose");
			berrymall_door.setFrame("DefineSprite_113/DefineSprite_113_0001");
		});

		berrymall_plaza_btn.on("pointerover", () => {
			this.audioManager.play("berrymall_sfx_DoorOpen");
			berrymall_door.setFrame("DefineSprite_113/DefineSprite_113_0002");
		});

		berrymall_costumes_btn.on("pointerup", () => {
			walkToPoint(this, 1250, 360);
		});

		berrymall_costumes_btn.on("pointerout", () => {
			this.audioManager.play("berrymall_sfx_ChestClose");
			berrymall_store_glow.setFrame("DefineSprite_327/DefineSprite_327_0001");
			berrymall_costume_trunk.play({ key: "berrymall_costume_trunk_idle_play", startFrame: 0 });
		});

		berrymall_costumes_btn.on("pointerover", () => {
			this.audioManager.play("berrymall_sfx_ChestOpen");
			berrymall_store_glow.setFrame("DefineSprite_327/DefineSprite_327_0002");
			berrymall_costume_trunk.play("berrymall_costume_trunk_costumes_btn_over_play");
		});

		berrymall_costume_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COSTUME);
		});

		berrymall_costume_btn.on("pointerover", () => {
			berrymall_costume_btn_up.visible = false;
			berrymall_costume_btn_up_2.visible = false;
			berrymall_costume_btn_down_over.visible = true;
			berrymall_costume_btn_down_over_2.visible = true;
		});

		berrymall_costume_btn.on("pointerout", () => {
			berrymall_costume_btn_up.visible = true;
			berrymall_costume_btn_up_2.visible = true;
			berrymall_costume_btn_down_over.visible = false;
			berrymall_costume_btn_down_over_2.visible = false;
		});
		// All interactive events end here

		this.audioManager.play(BERRY_MALL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
