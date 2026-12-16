import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_ROOM_CAVE_MINE, SCENE_ROOM_FOREST, SCENE_ROOM_HIDDEN_LAKE, SCENE_ROOM_UNDERWATER } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class HiddenLakeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_HIDDEN_LAKE, "Hidden Lake");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lake",
			paths: ["assets/world/rooms/lake/lake.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "lake_walking_trigger",
			paths: ["assets/world/rooms/lake/lake_walking_trigger.png"]
		});
	}

	createContent() {
		// lake7
		const lake7 = this.add.image(-6, -44, "lake", "DefineSprite_7");
		lake7.setOrigin(0, 0);

		// lake10
		const lake10 = this.add.image(143.4, 363.1, "lake", "lake10Idle0001");
		lake10.setOrigin(0, 0);

		// lakeBackground12
		const lakeBackground12 = this.add.image(0, -31.5, "lake", "DefineSprite_12");
		lakeBackground12.setOrigin(0, 0);

		// lakeSquiddoor
		const lakeSquiddoor = this.add.sprite(1322.6, -147.3, "lake", "DefineSprite_36/DefineSprite_36_0001");
		lakeSquiddoor.setOrigin(0, 0);
		lakeSquiddoor.visible = false;

		// lakeSquiddoorOpen
		const lakeSquiddoorOpen = this.add.sprite(1326, 430, "lake", "lakeSquiddoorOpen0001");
		lakeSquiddoorOpen.setOrigin(0, 0);

		// lakeKeyclueBtn
		const lakeKeyclueBtn = this.add.zone(1362.9, 507.2, 44.6, 71.4);

		// lakeKeyclueBtnDownOver
		const lakeKeyclueBtnDownOver = this.add.image(1340.6, 471.5, "lake", "Shape_20");
		lakeKeyclueBtnDownOver.setOrigin(0, 0);
		lakeKeyclueBtnDownOver.visible = false;
		lakeKeyclueBtnDownOver.visible = false;

		// lakeKeyclueBtnDownOverUp
		const lakeKeyclueBtnDownOverUp = this.add.image(1344.6, 475.5, "lake", "DefineSprite_19");
		lakeKeyclueBtnDownOverUp.setOrigin(0, 0);
		lakeKeyclueBtnDownOverUp.visible = false;

		// lakePizzaBtn
		const lakePizzaBtn = this.add.image(1383.7303, 481.8918, "lake", "Shape_22");
		lakePizzaBtn.setOrigin(0, 0);
		lakePizzaBtn.scaleX = 0.7437;
		lakePizzaBtn.scaleY = 1.7637;
		lakePizzaBtn.alpha = 0.001;

		// lake47
		const lake47 = this.add.sprite(730.2529, 429.3876, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake47.setOrigin(0, 0);
		lake47.scaleX = -0.8109;
		lake47.scaleY = 0.7043;
		lake47.angle = -0.9122;
		lake47.setTint(0x4d4d4d);

		// lake472
		const lake472 = this.add.sprite(757.2021, 430.7355, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake472.setOrigin(0, 0);
		lake472.scaleX = -0.7981;
		lake472.scaleY = 0.7335;
		lake472.angle = -1.1436;
		lake472.setTint(0x4d4d4d);

		// lake473
		const lake473 = this.add.sprite(1088.2992, 434.8114, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake473.setOrigin(0, 0);
		lake473.scaleX = -0.9023;
		lake473.scaleY = 0.7838;
		lake473.angle = -0.9138;
		lake473.setTint(0x4d4d4d);

		// lake474
		const lake474 = this.add.sprite(1124.0659, 434.6057, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake474.setOrigin(0, 0);
		lake474.scaleX = -0.7975;
		lake474.scaleY = 0.7341;
		lake474.angle = -2.3918;
		lake474.setTint(0x4d4d4d);

		// lake222
		const lake222 = this.add.image(225.8, 150.7, "lake", "DefineSprite_222");
		lake222.setOrigin(0, 0);

		// lake81
		const lake81 = this.add.sprite(996.3023, 113.3369, "lake", "DefineSprite_81/DefineSprite_81_0001");
		lake81.setOrigin(0, 0);
		lake81.scaleX = 1.0056;
		lake81.scaleY = 0.9396;
		lake81.angle = 1.7224;

		// lake88
		const lake88 = this.add.sprite(985.3309, 366.3303, "lake", "DefineSprite_88/DefineSprite_88_0001");
		lake88.setOrigin(0, 0);
		lake88.scaleX = 0.6296;
		lake88.scaleY = 1.0162;
		lake88.angle = 7.0592;

		// lake812
		const lake812 = this.add.sprite(791.0619, 105.9367, "lake", "DefineSprite_81/DefineSprite_81_0001");
		lake812.setOrigin(0, 0);
		lake812.scaleX = -0.9055;
		lake812.scaleY = 1.0019;
		lake812.angle = -0.1327;

		// lake882
		const lake882 = this.add.sprite(638.4309, 360.0303, "lake", "DefineSprite_88/DefineSprite_88_0001");
		lake882.setOrigin(0, 0);
		lake882.scaleX = 0.6296;
		lake882.scaleY = 1.0162;
		lake882.angle = 7.0592;

		// lake223
		const lake223 = this.add.image(650.3, 420.9, "lake", "DefineSprite_223");
		lake223.setOrigin(0, 0);

		// lake475
		const lake475 = this.add.sprite(707.0926, 116.15, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake475.setOrigin(0, 0);
		lake475.scaleX = -0.5005;
		lake475.scaleY = 0.7751;
		lake475.angle = -6.9316;
		lake475.setTint(0x707070);

		// lake476
		const lake476 = this.add.sprite(766.2013, 109.3972, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake476.setOrigin(0, 0);
		lake476.scaleX = -0.6621;
		lake476.scaleY = 1.0254;
		lake476.angle = -6.9299;
		lake476.setTint(0x707070);

		// lake477
		const lake477 = this.add.sprite(1103.2074, 129.45, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake477.setOrigin(0, 0);
		lake477.scaleX = 0.5005;
		lake477.scaleY = 0.7751;
		lake477.angle = 6.9316;
		lake477.setTint(0x707070);

		// lake478
		const lake478 = this.add.sprite(1043.9987, 118.1972, "lake", "DefineSprite_47/DefineSprite_47_0001");
		lake478.setOrigin(0, 0);
		lake478.scaleX = 0.6621;
		lake478.scaleY = 1.0254;
		lake478.angle = 6.9299;
		lake478.setTint(0x707070);

		// lakeBg
		const lakeBg = this.add.image(-6, -6.4, "lake", "DefineSprite_125");
		lakeBg.setOrigin(0, 0);

		// lakeBackground131
		const lakeBackground131 = this.add.image(423.8289, -0.5906, "lake", "DefineSprite_131");
		lakeBackground131.setOrigin(0, 0);

		// lake133
		const lake133 = this.add.sprite(391.8357, 641.8013, "lake", "DefineSprite_133/DefineSprite_133_0001");
		lake133.setOrigin(0, 0);
		lake133.scaleX = 3.0464;
		lake133.scaleY = 3.0712;
		lake133.angle = 58.6644;

		// lake1332
		const lake1332 = this.add.sprite(401.9622, 835.2411, "lake", "DefineSprite_133/DefineSprite_133_0001");
		lake1332.setOrigin(0, 0);
		lake1332.scaleX = 1.6748;
		lake1332.scaleY = 1.6885;
		lake1332.angle = -22.583;

		// lake134
		const lake134 = this.add.sprite(341.0497, 179.7721, "lake", "DefineSprite_134/DefineSprite_134_0001");
		lake134.setOrigin(0, 0);
		lake134.scaleX = 1.0246;
		lake134.scaleY = 1.0195;
		lake134.angle = 10.3144;

		// lake1333
		const lake1333 = this.add.sprite(837.3454, 403.0468, "lake", "DefineSprite_133/DefineSprite_133_0001");
		lake1333.setOrigin(0, 0);
		lake1333.scaleX = 1.6727;
		lake1333.scaleY = 1.6864;
		lake1333.angle = 43.3496;

		// lake1334
		const lake1334 = this.add.sprite(1248.2474, 381.917, "lake", "DefineSprite_133/DefineSprite_133_0001");
		lake1334.setOrigin(0, 0);
		lake1334.scaleX = 1.9597;
		lake1334.scaleY = 1.9757;
		lake1334.angle = 58.667;

		// lake138
		const lake138 = this.add.image(365.9699, 196.5522, "lake", "DefineSprite_138");
		lake138.setOrigin(0, 0);
		lake138.scaleX = -1.0037;
		lake138.scaleY = 1.0047;
		lake138.setDepth(145144);

		// lake140
		const lake140 = this.add.image(251.6, 288.7, "lake", "DefineSprite_140");
		lake140.setOrigin(0, 0);
		lake140.setDepth(151163);

		// lake142
		const lake142 = this.add.image(561.5, 254.9, "lake", "DefineSprite_142");
		lake142.setOrigin(0, 0);
		lake142.setDepth(153305);

		// lake144
		const lake144 = this.add.image(284, 334.5, "lake", "DefineSprite_144");
		lake144.setOrigin(0, 0);
		lake144.setDepth(174164);

		// lake146
		const lake146 = this.add.image(192, 250.5, "lake", "DefineSprite_146");
		lake146.setOrigin(0, 0);
		lake146.setDepth(164115);

		// lake148
		const lake148 = this.add.image(523.1, 301.5, "lake", "DefineSprite_148");
		lake148.setOrigin(0, 0);
		lake148.setDepth(213288);

		// lake150
		const lake150 = this.add.image(433, 413.4, "lake", "DefineSprite_150");
		lake150.setOrigin(0, 0);
		lake150.setDepth(224263);

		// lake152
		const lake152 = this.add.image(-7.5, 283.6, "lake", "DefineSprite_152");
		lake152.setOrigin(0, 0);
		lake152.setDepth(285023);

		// lake109
		const lake109 = this.add.image(15.5, 588, "lake", "DefineSprite_109");
		lake109.setOrigin(0, 0);
		lake109.setDepth(301044);

		// lake1092
		const lake1092 = this.add.image(9.4, 622.9, "lake", "DefineSprite_109");
		lake1092.setOrigin(0, 0);
		lake1092.setDepth(301044);

		// lake155
		const lake155 = this.add.image(-7.5, 549.9, "lake", "DefineSprite_155");
		lake155.setOrigin(0, 0);
		lake155.setDepth(329031);

		// lake158
		const lake158 = this.add.image(68, -252.1, "lake", "DefineSprite_158");
		lake158.setOrigin(0, 0);

		// lake161
		const lake161 = this.add.image(68.1, 669.8, "lake", "DefineSprite_161");
		lake161.setOrigin(0, 0);
		lake161.setDepth(367110);

		// lake165
		const lake165 = this.add.image(0, 652.1, "lake", "DefineSprite_165");
		lake165.setOrigin(0, 0);
		lake165.setDepth(419088);

		// lake167
		const lake167 = this.add.image(377.6, 467.7, "lake", "Merged_167");
		lake167.setOrigin(0, 0);
		lake167.setDepth(275165);

		// lakeForeground
		const lakeForeground = this.add.image(-9.5, -7.5, "lake", "DefineSprite_212");
		lakeForeground.setOrigin(0, 0);
		lakeForeground.setDepth(FOREGROUND_DEPTH);

		// lakeWalkingTrigger
		const lakeWalkingTrigger = this.add.image(759.5, 480, "lake_walking_trigger");
		lakeWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 759.5, 480, "lake_walking_trigger");

		// lakeCavedigExit
		const lakeCavedigExit = this.add.image(-9.0745, 302.9923, "lake", "DefineSprite_214");
		lakeCavedigExit.setOrigin(0, 0);
		lakeCavedigExit.scaleX = 0.8972;
		lakeCavedigExit.scaleY = 0.897;
		lakeCavedigExit.alpha = 0.001;
		this.triggers.push([lakeCavedigExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_CAVE_MINE, 1318, 560);
		}]);

		// lakeDoorExit
		const lakeDoorExit = this.add.image(1295.1, 478.5, "lake", "DefineSprite_216");
		lakeDoorExit.setOrigin(0, 0);
		lakeDoorExit.alpha = 0.001;
		this.triggers.push([lakeDoorExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_UNDERWATER, 540, 474);
		}]);

		// lakeForestExit
		const lakeForestExit = this.add.image(376.636, 7.7927, "lake", "DefineSprite_214");
		lakeForestExit.setOrigin(0, 0);
		lakeForestExit.scaleX = 0.8972;
		lakeForestExit.scaleY = 1.0376;
		lakeForestExit.angle = 15;
		lakeForestExit.alpha = 0.001;
		this.triggers.push([lakeForestExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_FOREST, 470, 690);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake47Animation",
			"phaserAnimationKey": "lake47AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake472Animation",
			"phaserAnimationKey": "lake472AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake473Animation",
			"phaserAnimationKey": "lake473AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake474Animation",
			"phaserAnimationKey": "lake474AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake81Animation",
			"phaserAnimationKey": "lake81AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_81/DefineSprite_81_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake88Animation",
			"phaserAnimationKey": "lake88AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_88/DefineSprite_88_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake812Animation",
			"phaserAnimationKey": "lake812AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_81/DefineSprite_81_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake882Animation",
			"phaserAnimationKey": "lake882AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_88/DefineSprite_88_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake475Animation",
			"phaserAnimationKey": "lake475AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake476Animation",
			"phaserAnimationKey": "lake476AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake477Animation",
			"phaserAnimationKey": "lake477AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake478Animation",
			"phaserAnimationKey": "lake478AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_47/DefineSprite_47_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake133Animation",
			"phaserAnimationKey": "lake133AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_133/DefineSprite_133_",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake1332Animation",
			"phaserAnimationKey": "lake1332AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_133/DefineSprite_133_",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake134Animation",
			"phaserAnimationKey": "lake134AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_134/DefineSprite_134_",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake1333Animation",
			"phaserAnimationKey": "lake1333AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_133/DefineSprite_133_",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lake1334Animation",
			"phaserAnimationKey": "lake1334AnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_133/DefineSprite_133_",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lakeSquiddoorAnimation",
			"phaserAnimationKey": "lakeSquiddoorAnimationPlay",
			"textureKey": "lake",
			"framePrefix": "DefineSprite_36/DefineSprite_36_",
			"frames": [...Array.from({ length: 8 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		this.tweens.add({ targets: lake10, x: [143.4, 144.4, 145.3, 146.3, 147.3, 148.2, 149.2, 150.2, 151.1, 152.1, 153.1, 154, 155, 156, 156.9, 157.9, 158.9, 159.9, 160.8, 161.8, 162.8, 163.7, 164.7, 165.7, 166.6, 167.6, 168.6, 169.5, 170.5, 171.5, 172.4, 173.4, 174.4, 175.3, 176.3, 177.3, 178.2, 179.2, 180.2, 181.1, 182.1, 183.1, 184, 185, 186, 186.9, 187.9, 188.9, 189.9, 190.8, 191.8, 192.8, 193.7, 194.7, 195.7, 196.6, 197.6, 198.6, 199.5, 200.5, 201.5, 202.4, 203.4, 204.4, 205.3, 206.3, 207.3, 208.2, 209.2, 210.2, 211.1, 212.1, 213.1, 214, 215, 216, 216.9, 217.9, 218.9, 219.9, 220.8, 221.8, 222.8, 223.7, 224.7, 225.7, 226.6, 227.6, 228.6, 229.5, 230.5, 231.5, 232.4, 233.4, 234.4, 235.3, 236.3, 237.3, 238.2, 239.2, 240.2, 241.1, 242.1, 243.1, 244, 245, 246, 246.9, 247.9, 248.9, 249.9, 250.8, 251.8, 252.8, 253.7, 254.7, 255.7, 256.6, 257.6, 258.6, 259.5, 260.5, 261.5, 262.4, 263.4, 262.4, 261.5, 260.5, 259.6, 258.6, 257.6, 256.7, 255.7, 254.8, 253.8, 252.8, 251.9, 250.9, 250, 249, 248, 247.1, 246.1, 245.2, 244.2, 243.2, 242.3, 241.3, 240.4, 239.4, 238.4, 237.5, 236.5, 235.6, 234.6, 233.6, 232.7, 231.7, 230.8, 229.8, 228.8, 227.9, 226.9, 226, 225, 224, 223.1, 222.1, 221.2, 220.2, 219.2, 218.3, 217.3, 216.4, 215.4, 214.4, 213.5, 212.5, 211.6, 210.6, 209.6, 208.7, 207.7, 206.8, 205.8, 204.8, 203.9, 202.9, 202, 201, 200, 199.1, 198.1, 197.2, 196.2, 195.2, 194.3, 193.3, 192.4, 191.4, 190.4, 189.5, 188.5, 187.6, 186.6, 185.6, 184.7, 183.7, 182.8, 181.8, 180.8, 179.9, 178.9, 178, 177, 176, 175.1, 174.1, 173.2, 172.2, 171.2, 170.3, 169.3, 168.4, 167.4, 166.4, 165.5, 164.5, 163.6, 162.6, 161.6, 160.7, 159.7, 158.8, 157.8, 156.8, 155.9, 154.9, 154, 153, 152, 151.1, 150.1, 149.2, 148.2, 147.2, 146.3, 145.3, 144.4, 143.4, 143.4], duration: 10417, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [250] });
		lake47.play("lake47AnimationPlay");
		lake472.play("lake472AnimationPlay");
		lake473.play("lake473AnimationPlay");
		lake474.play("lake474AnimationPlay");
		lake81.play("lake81AnimationPlay");
		lake88.play("lake88AnimationPlay");
		lake812.play("lake812AnimationPlay");
		lake882.play("lake882AnimationPlay");
		lake475.play("lake475AnimationPlay");
		lake476.play("lake476AnimationPlay");
		lake477.play("lake477AnimationPlay");
		lake478.play("lake478AnimationPlay");
		lake133.play("lake133AnimationPlay");
		lake1332.play("lake1332AnimationPlay");
		lake134.play("lake134AnimationPlay");
		lake1333.play("lake1333AnimationPlay");
		lake1334.play("lake1334AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		// Setting all interactives sprites ends here

		// All interactive events start here



		// All interactive events end here

		super.createContent(314, 580);
	}
}
