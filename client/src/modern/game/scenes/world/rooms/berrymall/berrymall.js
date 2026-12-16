import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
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
			type: ASSET_TYPES.MULTIATLAS,
			name: "berrymall",
			paths: ["assets/world/rooms/berrymall/berrymall.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "berrymall-hit-triggers",
			paths: ["assets/world/rooms/berrymall/berrymall-hit-triggers.json"]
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
		// berrymallBackground94
		const berrymallBackground94 = this.add.image(-126.4, -24.2, "berrymall", "DefineSprite_94");
		berrymallBackground94.setOrigin(0, 0);

		// berrymallBackground108
		const berrymallBackground108 = this.add.sprite(432.6, 321.4, "berrymall", "DefineSprite_108/DefineSprite_108_0001");
		berrymallBackground108.setOrigin(0, 0);

		// berrymallDoor
		const berrymallDoor = this.add.sprite(127.5, 450.6, "berrymall", "DefineSprite_113/DefineSprite_113_0001");
		berrymallDoor.setOrigin(0, 0);

		// berrymallBackground123
		const berrymallBackground123 = this.add.sprite(816.9, 320.8, "berrymall", "DefineSprite_123/DefineSprite_123_0001");
		berrymallBackground123.setOrigin(0, 0);

		// berrymall126
		const berrymall126 = this.add.image(1394.4, 619.2, "berrymall", "DefineSprite_126");
		berrymall126.setOrigin(0, 0);
		berrymall126.setTint(0xd9d9d9);
		berrymall126.setDepth(336719);

		// berrymall158
		const berrymall158 = this.add.image(1410.5, 664.1, "berrymall", "DefineSprite_158");
		berrymall158.setOrigin(0, 0);
		berrymall158.setTint(0xd9d9d9);
		berrymall158.setDepth(364745);

		// berrymall1322
		const berrymall1322 = this.add.image(1423.3003, 706.5002, "berrymall", "DefineSprite_132");
		berrymall1322.setOrigin(0, 0);
		berrymall1322.scaleX = 1.0241;
		berrymall1322.scaleY = 1.04;
		berrymall1322.setTint(0xd9d9d9);
		berrymall1322.setDepth(364745);

		// berrymall178
		const berrymall178 = this.add.image(315.5, 83.7, "berrymall", "DefineSprite_178");
		berrymall178.setOrigin(0, 0);
		berrymall178.setDepth(140219);

		// berrymall180
		const berrymall180 = this.add.image(1366.8, 544.2, "berrymall", "DefineSprite_180");
		berrymall180.setOrigin(0, 0);
		berrymall180.setTint(0xbcbcbc);
		berrymall180.setDepth(295716);

		// berrymall182
		const berrymall182 = this.add.image(870, 711.2, "berrymall", "DefineSprite_182");
		berrymall182.setOrigin(0, 0);
		berrymall182.setDepth(384461);

		// berrymall128
		const berrymall128 = this.add.image(956.8, 823.2, "berrymall", "DefineSprite_128");
		berrymall128.setOrigin(0, 0);
		berrymall128.setDepth(401499);

		// berrymall130
		const berrymall130 = this.add.image(918.6, 736.5, "berrymall", "DefineSprite_130");
		berrymall130.setOrigin(0, 0);
		berrymall130.setDepth(401499);

		// berrymall132
		const berrymall132 = this.add.image(949.7003, 736.2002, "berrymall", "DefineSprite_132");
		berrymall132.setOrigin(0, 0);
		berrymall132.scaleX = 1.0241;
		berrymall132.scaleY = 1.04;
		berrymall132.setDepth(401499);

		// berrymallPlate02
		const berrymallPlate02 = this.add.sprite(936.1288, 746.6499, "berrymall", "DefineSprite_154/DefineSprite_154_0001");
		berrymallPlate02.setOrigin(0, 0);
		berrymallPlate02.setDepth(401499);

		// berrymall184
		const berrymall184 = this.add.image(996.7, 781.6, "berrymall", "DefineSprite_184");
		berrymall184.setOrigin(0, 0);
		berrymall184.setDepth(401499);

		// berrymall187
		const berrymall187 = this.add.image(1003.2, 833.9, "berrymall", "DefineSprite_187");
		berrymall187.setOrigin(0, 0);
		berrymall187.setDepth(422516);

		// berrymall1822
		const berrymall1822 = this.add.image(1111.6, 714.6, "berrymall", "DefineSprite_182");
		berrymall1822.setOrigin(0, 0);
		berrymall1822.setDepth(385582);

		// berrymall1282
		const berrymall1282 = this.add.image(1206.8, 826.2, "berrymall", "DefineSprite_128");
		berrymall1282.setOrigin(0, 0);
		berrymall1282.setDepth(402624);

		// berrymall1302
		const berrymall1302 = this.add.image(1168.8, 739.5, "berrymall", "DefineSprite_130");
		berrymall1302.setOrigin(0, 0);
		berrymall1302.setDepth(402624);

		// berrymall190
		const berrymall190 = this.add.image(1257.4, 776.8, "berrymall", "DefineSprite_190");
		berrymall190.setOrigin(0, 0);
		berrymall190.setDepth(402624);

		// berrymall157
		const berrymall157 = this.add.image(1191.9, 751.4, "berrymall", "DefineSprite_157");
		berrymall157.setOrigin(0, 0);
		berrymall157.setDepth(402624);

		// berrymall1872
		const berrymall1872 = this.add.image(1247.6, 840.1, "berrymall", "DefineSprite_187");
		berrymall1872.setOrigin(0, 0);
		berrymall1872.scaleX = 1.008;
		berrymall1872.scaleY = -1.0119;
		berrymall1872.angle = 180;
		berrymall1872.setDepth(425601);

		// berrymall194
		const berrymall194 = this.add.image(1231.9, 825.1, "berrymall", "DefineSprite_194");
		berrymall194.setOrigin(0, 0);
		berrymall194.scaleX = 1.0113;
		berrymall194.scaleY = -1.002;
		berrymall194.angle = 180;
		berrymall194.setDepth(451610);

		// berrymall1942
		const berrymall1942 = this.add.image(1019.7, 819, "berrymall", "DefineSprite_194");
		berrymall1942.setOrigin(0, 0);
		berrymall1942.setDepth(448540);

		// berrymall197
		const berrymall197 = this.add.image(1300.3, 258.7, "berrymall", "DefineSprite_197");
		berrymall197.setOrigin(0, 0);
		berrymall197.setDepth(154684);

		// berrymall203
		const berrymall203 = this.add.image(-75.2, 198.2, "berrymall", "DefineSprite_203");
		berrymall203.setOrigin(0, 0);
		berrymall203.setDepth(156025);

		// berrymall206
		const berrymall206 = this.add.image(1515.8, -13.5, "berrymall", "DefineSprite_206");
		berrymall206.setOrigin(0, 0);
		berrymall206.setTint(0xcccccc);
		berrymall206.setDepth(218787);

		// berrymall209
		const berrymall209 = this.add.image(1159, 417.1, "berrymall", "DefineSprite_209");
		berrymall209.setOrigin(0, 0);
		berrymall209.scaleX = 1.0061;
		berrymall209.scaleY = -1.0023;
		berrymall209.angle = 180;
		berrymall209.setDepth(326562);

		// berrymall213
		const berrymall213 = this.add.image(642.9, 413.6, "berrymall", "DefineSprite_213");
		berrymall213.setOrigin(0, 0);
		berrymall213.setDepth(274380);

		// berrymall228
		const berrymall228 = this.add.sprite(706.524, 490.9428, "berrymall", "DefineSprite_228/DefineSprite_228_0001");
		berrymall228.setOrigin(0, 0);
		berrymall228.scaleX = 0.6485;
		berrymall228.scaleY = 1.0035;
		berrymall228.setDepth(274380);

		// berrymall231
		const berrymall231 = this.add.image(1283.5, 831.1, "berrymall", "DefineSprite_231");
		berrymall231.setOrigin(0, 0);
		berrymall231.setDepth(421661);

		// berrymall233
		const berrymall233 = this.add.image(1312.4, 809.5, "berrymall", "DefineSprite_233");
		berrymall233.setOrigin(0, 0);
		berrymall233.setDepth(447662);

		// berrymall237
		const berrymall237 = this.add.image(-53.5, 673.2, "berrymall", "DefineSprite_237");
		berrymall237.setOrigin(0, 0);
		berrymall237.setDepth(360003);

		// berrymall242
		const berrymall242 = this.add.image(-134.1, 641.4, "berrymall", "DefineSprite_242");
		berrymall242.setOrigin(0, 0);

		// berrymall2092
		const berrymall2092 = this.add.image(360.4, 417.1, "berrymall", "DefineSprite_209");
		berrymall2092.setOrigin(0, 0);
		berrymall2092.setDepth(326196);

		// berrymall2312
		const berrymall2312 = this.add.image(1446.5759, 735.833, "berrymall", "DefineSprite_231");
		berrymall2312.setOrigin(0, 0);
		berrymall2312.scaleX = 1.0043;
		berrymall2312.scaleY = -1.0056;
		berrymall2312.angle = -176.9989;
		berrymall2312.setDepth(372701);

		// berrymall245
		const berrymall245 = this.add.image(1355.1, 709.3, "berrymall", "DefineSprite_245");
		berrymall245.setOrigin(0, 0);
		berrymall245.setDepth(397698);

		// berrymall247
		const berrymall247 = this.add.image(100.6, 523.7, "berrymall", "DefineSprite_247");
		berrymall247.setOrigin(0, 0);
		berrymall247.setDepth(378065);

		// berrymall249
		const berrymall249 = this.add.image(1157.7, 593.1, "berrymall", "DefineSprite_249");
		berrymall249.setOrigin(0, 0);
		berrymall249.setDepth(314606);

		// berrymall254
		const berrymall254 = this.add.image(1252.8, 552.3, "berrymall", "DefineSprite_254");
		berrymall254.setOrigin(0, 0);
		berrymall254.setDepth(327650);

		// berrymall258
		const berrymall258 = this.add.image(180.9, 45.5, "berrymall", "DefineSprite_258");
		berrymall258.setOrigin(0, 0);
		berrymall258.setDepth(161128);

		// berrymall260
		const berrymall260 = this.add.image(-109.2, -13.1, "berrymall", "DefineSprite_260");
		berrymall260.setOrigin(0, 0);
		berrymall260.setDepth(223027);

		// berrymall267
		const berrymall267 = this.add.image(645.5, 165.2, "berrymall", "DefineSprite_267");
		berrymall267.setOrigin(0, 0);
		berrymall267.setDepth(152379);

		// berrymall284
		const berrymall284 = this.add.image(925.8, 83.8, "berrymall", "DefineSprite_284");
		berrymall284.setOrigin(0, 0);
		berrymall284.setDepth(140521);

		// berrymall2562
		const berrymall2562 = this.add.image(1266.1, 44.8, "berrymall", "DefineSprite_256");
		berrymall2562.setOrigin(0, 0);
		berrymall2562.scaleX = 1.0058;
		berrymall2562.scaleY = -1.0017;
		berrymall2562.angle = 180;
		berrymall2562.setDepth(153607);

		// berrymall2472
		const berrymall2472 = this.add.image(1570.1, 634.9, "berrymall", "DefineSprite_247");
		berrymall2472.setOrigin(0, 0);
		berrymall2472.scaleX = 1.0013;
		berrymall2472.scaleY = -1.0026;
		berrymall2472.angle = 180;
		berrymall2472.setDepth(438780);

		// berrymallCostumeTrunk
		const berrymallCostumeTrunk = this.add.sprite(1238.5696, 254.8, "berrymall", "berrymall_costume_trunk_idle_0001");
		berrymallCostumeTrunk.setOrigin(0, 0);
		berrymallCostumeTrunk.setDepth(159643);

		// berrymallStoreGlow
		const berrymallStoreGlow = this.add.sprite(1188.9, -40, "berrymall", "DefineSprite_327/DefineSprite_327_0001");
		berrymallStoreGlow.setOrigin(0, 0);
		berrymallStoreGlow.setDepth(156643);

		// berrymall345
		const berrymall345 = this.add.image(1431.9025, 241.2023, "berrymall", "DefineSprite_345");
		berrymall345.setOrigin(0, 0);
		berrymall345.scaleX = 1.005;
		berrymall345.scaleY = 1.0009;
		berrymall345.angle = 0.0009;
		berrymall345.setDepth(203735);

		// berrymallPlazaBtn
		const berrymallPlazaBtn = this.add.image(148.8, 466.7, "berrymall", "Shape_346");
		berrymallPlazaBtn.setOrigin(0, 0);
		berrymallPlazaBtn.alpha = 0.001;

		// berrymallCostumesBtn
		const berrymallCostumesBtn = this.add.image(1172, 34, "berrymall", "Shape_348");
		berrymallCostumesBtn.setOrigin(0, 0);
		berrymallCostumesBtn.alpha = 0.001;

		// berrymallForeground369
		const berrymallForeground369 = this.add.image(-102.3, 35.4, "berrymall", "DefineSprite_369");
		berrymallForeground369.setOrigin(0, 0);
		berrymallForeground369.setDepth(900001);

		// berrymallFountainCollider
		const berrymallFountainCollider = this.add.image(668, 479.4, "berrymall", "DefineSprite_371");
		berrymallFountainCollider.setOrigin(0, 0);
		berrymallFountainCollider.alpha = 0.012;
		berrymallFountainCollider.setDepth(900001);

		// berrymallLangAnvils
		const berrymallLangAnvils = this.add.sprite(470.9, 103.9, "berrymall", "DefineSprite_383/DefineSprite_383_0001");
		berrymallLangAnvils.setOrigin(0, 0);
		berrymallLangAnvils.setDepth(900001);

		// berrymallLangFragile
		const berrymallLangFragile = this.add.sprite(994.4, 98.2, "berrymall", "DefineSprite_396/DefineSprite_396_0001");
		berrymallLangFragile.setOrigin(0, 0);
		berrymallLangFragile.setDepth(900001);

		// berrymallBlock
		const berrymallBlock = this.add.image(0, 0, "berrymall", "DefineSprite_399");
		berrymallBlock.setOrigin(0, 0);
		berrymallBlock.visible = false;

		// berrymallPlaza
		const berrymallPlaza = this.add.image(130.8482, 519.5193, "berrymall", "DefineSprite_401");
		berrymallPlaza.setOrigin(0, 0);
		berrymallPlaza.scaleX = 0.1999;
		berrymallPlaza.scaleY = 0.9591;
		berrymallPlaza.angle = -22.1907;
		berrymallPlaza.visible = false;

		// berrymallEscalatorTrigger1
		const berrymallEscalatorTrigger1 = this.add.image(429.9, 652, "berrymall", "DefineSprite_403");
		berrymallEscalatorTrigger1.setOrigin(0, 0);
		berrymallEscalatorTrigger1.scaleX = 1.3919;
		berrymallEscalatorTrigger1.scaleY = 1.398;
		berrymallEscalatorTrigger1.visible = false;

		// berrymallEscalatorTrigger2
		const berrymallEscalatorTrigger2 = this.add.image(1018.8512, 344.0003, "berrymall", "DefineSprite_403");
		berrymallEscalatorTrigger2.setOrigin(0, 0);
		berrymallEscalatorTrigger2.scaleX = 1.0028;
		berrymallEscalatorTrigger2.scaleY = -0.7816;
		berrymallEscalatorTrigger2.angle = 180;
		berrymallEscalatorTrigger2.visible = false;

		// berrymallCostume
		const berrymallCostume = this.add.image(1180.3, 324.1, "berrymall", "DefineSprite_405");
		berrymallCostume.setOrigin(0, 0);
		berrymallCostume.visible = false;

		// berrymallCostumeBtn
		const berrymallCostumeBtn = this.add.zone(1426.65, 883.25, 152.9, 115.3);
		berrymallCostumeBtn.setDepth(950000);

		// berrymallCostumeBtnUp
		const berrymallCostumeBtnUp = this.add.image(1391.1, 825.6, "berrymall", "Shape_408");
		berrymallCostumeBtnUp.setOrigin(0, 0);
		berrymallCostumeBtnUp.setDepth(950000);

		// berrymallCostumeBtnDownOver
		const berrymallCostumeBtnDownOver = this.add.image(1350.2, 825.6, "berrymall", "Shape_410");
		berrymallCostumeBtnDownOver.setOrigin(0, 0);
		berrymallCostumeBtnDownOver.visible = false;
		berrymallCostumeBtnDownOver.setDepth(950000);

		// berrymallCostumeBtnUp2
		const berrymallCostumeBtnUp2 = this.add.image(1409.7, 841.5, "berrymall", "Shape_409");
		berrymallCostumeBtnUp2.setOrigin(0, 0);
		berrymallCostumeBtnUp2.setDepth(950000);

		// berrymallCostumeBtnDownOver2
		const berrymallCostumeBtnDownOver2 = this.add.image(1415.9, 837.6, "berrymall", "Shape_411");
		berrymallCostumeBtnDownOver2.setOrigin(0, 0);
		berrymallCostumeBtnDownOver2.visible = false;
		berrymallCostumeBtnDownOver2.setDepth(950000);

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

		berrymallBackground108.play("berrymall_background_108_animation_play");
		berrymallBackground123.play("berrymall_background_123_animation_play");
		berrymall228.play("berrymall_228_animation_play");
		// Creating animations ends here

		// berryMallWalkingTriggerPng
		const berryMallWalkingTriggerPng = this.physics.add.sprite(760, 480, "berry_mall_walking_trigger");
		berryMallWalkingTriggerPng.alpha = 0.001;
		berryMallWalkingTriggerPng.alphaTopLeft = 0.001;
		berryMallWalkingTriggerPng.alphaTopRight = 0.001;
		berryMallWalkingTriggerPng.alphaBottomLeft = 0.001;
		berryMallWalkingTriggerPng.alphaBottomRight = 0.001;

		// berryMallPlazaTriggerPng
		const berryMallPlazaTriggerPng = this.add.image(231, 596, "berrymall-hit-triggers", "berryMallPlazaTriggerPng");
		berryMallPlazaTriggerPng.visible = false;

		// berryMallCostumeTrunkTrigger
		const berryMallCostumeTrunkTrigger = this.add.image(1270, 356, "berrymall-hit-triggers", "berryMallCostumeTrunkTrigger");
		berryMallCostumeTrunkTrigger.visible = false;

		// berryMallEscalatorUpTrigger
		const berryMallEscalatorUpTrigger = this.add.image(533, 687, "berrymall-hit-triggers", "berryMallEscalatorUpTrigger");
		berryMallEscalatorUpTrigger.visible = false;

		// berryMallEscalatorDownTrigger
		const berryMallEscalatorDownTrigger = this.add.image(931, 364, "berrymall-hit-triggers", "berryMallEscalatorDownTrigger");
		berryMallEscalatorDownTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "berry_mall_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([berryMallWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([berryMallPlazaTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 936, 510);
		}]);

		this.triggers.push([berryMallCostumeTrunkTrigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_COSTUME);
		}]);

		this.triggers.push([berryMallEscalatorUpTrigger, () => {
			rideEscalator(this, "up");
		}]);

		this.triggers.push([berryMallEscalatorDownTrigger, () => {
			rideEscalator(this, "down");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		berrymallPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		berrymallCostumesBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		berrymallCostumeBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		berrymallPlazaBtn.on("pointerout", () => {
			this.audioManager.play("berrymall_sfx_DoorClose");
			berrymallDoor.setFrame("DefineSprite_113/DefineSprite_113_0001");
		});

		berrymallPlazaBtn.on("pointerover", () => {
			this.audioManager.play("berrymall_sfx_DoorOpen");
			berrymallDoor.setFrame("DefineSprite_113/DefineSprite_113_0002");
		});

		berrymallCostumesBtn.on("pointerup", () => {
			walkToPoint(this, 1250, 360);
		});

		berrymallCostumesBtn.on("pointerout", () => {
			this.audioManager.play("berrymall_sfx_ChestClose");
			berrymallStoreGlow.setFrame("DefineSprite_327/DefineSprite_327_0001");
			berrymallCostumeTrunk.play({ key: "berrymall_costume_trunk_idle_play", startFrame: 0 });
		});

		berrymallCostumesBtn.on("pointerover", () => {
			this.audioManager.play("berrymall_sfx_ChestOpen");
			berrymallStoreGlow.setFrame("DefineSprite_327/DefineSprite_327_0002");
			berrymallCostumeTrunk.play("berrymall_costume_trunk_costumes_btn_over_play");
		});

		berrymallCostumeBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COSTUME);
		});

		berrymallCostumeBtn.on("pointerover", () => {
			berrymallCostumeBtnUp.visible = false;
			berrymallCostumeBtnUp2.visible = false;
			berrymallCostumeBtnDownOver.visible = true;
			berrymallCostumeBtnDownOver2.visible = true;
		});

		berrymallCostumeBtn.on("pointerout", () => {
			berrymallCostumeBtnUp.visible = true;
			berrymallCostumeBtnUp2.visible = true;
			berrymallCostumeBtnDownOver.visible = false;
			berrymallCostumeBtnDownOver2.visible = false;
		});
		berrymallPlazaBtn.on("pointerup", () => {
			walkToPoint(this, 230, 670);
		});
		// All interactive events end here

		this.audioManager.play(BERRY_MALL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
