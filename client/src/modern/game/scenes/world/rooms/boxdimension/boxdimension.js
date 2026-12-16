import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_MAP, SCENE_ROOM_BOX_DIMENSION } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { walkToPoint } from "../../walkHelper";

export class BoxDimensionScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BOX_DIMENSION);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "boxdimension",
			paths: ["assets/world/rooms/boxdimension/boxdimension.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "boxdimension-hit-triggers",
			paths: ["assets/world/rooms/boxdimension/boxdimension-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "boxdimension_walking_trigger",
			paths: ["assets/world/rooms/boxdimension/boxdimension_walking_trigger.png"]
		});
	}

	createContent() {
		// boxdimensionBlock
		const boxdimensionBlock = this.add.image(0, 0, "boxdimension", "DefineSprite_22");
		boxdimensionBlock.setOrigin(0, 0);
		boxdimensionBlock.visible = false;

		// boxdimensionBackground24
		const boxdimensionBackground24 = this.add.image(-19.9, -20, "boxdimension", "DefineSprite_24");
		boxdimensionBackground24.setOrigin(0, 0);

		// boxdimensionBackground29
		const boxdimensionBackground29 = this.add.image(-821.5, 78.8, "boxdimension", "boxdimension_background_29_idle_0001");
		boxdimensionBackground29.setOrigin(0, 0);

		// boxdimensionBackground63
		const boxdimensionBackground63 = this.add.image(-140, -45, "boxdimension", "DefineSprite_63");
		boxdimensionBackground63.setOrigin(0, 0);

		// boxdimensionFloata
		const boxdimensionFloata = this.add.image(363.4, 156.9, "boxdimension", "boxdimension_floata_idle_0001");
		boxdimensionFloata.setOrigin(0, 0);

		// boxdimensionFloata3
		const boxdimensionFloata3 = this.add.image(53.7, 181.2, "boxdimension", "boxdimension_floata_3_idle_0001");
		boxdimensionFloata3.setOrigin(0, 0);

		// boxdimensionFloata4
		const boxdimensionFloata4 = this.add.image(67.9, 125.8, "boxdimension", "boxdimension_floata_4_idle_0001");
		boxdimensionFloata4.setOrigin(0, 0);

		// boxdimensionFloata5
		const boxdimensionFloata5 = this.add.image(23, 469.1, "boxdimension", "boxdimension_floata_5_idle_0001");
		boxdimensionFloata5.setOrigin(0, 0);

		// boxdimensionFloata6
		const boxdimensionFloata6 = this.add.image(56.4, 552.9, "boxdimension", "boxdimension_floata_6_idle_0001");
		boxdimensionFloata6.setOrigin(0, 0);

		// boxdimensionFloata7
		const boxdimensionFloata7 = this.add.image(69.6, 485.3, "boxdimension", "boxdimension_floata_7_idle_0001");
		boxdimensionFloata7.setOrigin(0, 0);

		// boxdimensionFloata8
		const boxdimensionFloata8 = this.add.image(146.4, 487.9, "boxdimension", "boxdimension_floata_8_idle_0001");
		boxdimensionFloata8.setOrigin(0, 0);

		// boxdimensionFloata9
		const boxdimensionFloata9 = this.add.image(234.8, 340.2, "boxdimension", "boxdimension_floata_9_idle_0001");
		boxdimensionFloata9.setOrigin(0, 0);

		// boxdimensionFloata10
		const boxdimensionFloata10 = this.add.image(-31.7, 403.6, "boxdimension", "boxdimension_floata_10_idle_0001");
		boxdimensionFloata10.setOrigin(0, 0);

		// boxdimensionFloata11
		const boxdimensionFloata11 = this.add.image(-63.9, 540, "boxdimension", "boxdimension_floata_11_idle_0001");
		boxdimensionFloata11.setOrigin(0, 0);

		// boxdimensionFloata12
		const boxdimensionFloata12 = this.add.image(826.3, 123.9, "boxdimension", "boxdimension_floata_12_idle_0001");
		boxdimensionFloata12.setOrigin(0, 0);

		// boxdimensionFloata13
		const boxdimensionFloata13 = this.add.image(879.6, 144.6, "boxdimension", "boxdimension_floata_13_idle_0001");
		boxdimensionFloata13.setOrigin(0, 0);

		// boxdimensionFloata14
		const boxdimensionFloata14 = this.add.image(795.7, 164.7, "boxdimension", "boxdimension_floata_14_idle_0001");
		boxdimensionFloata14.setOrigin(0, 0);

		// boxdimensionFloata15
		const boxdimensionFloata15 = this.add.image(875.6, -13.7, "boxdimension", "boxdimension_floata_15_idle_0001");
		boxdimensionFloata15.setOrigin(0, 0);

		// boxdimensionFloata16
		const boxdimensionFloata16 = this.add.image(984.6, 4, "boxdimension", "boxdimension_floata_16_idle_0001");
		boxdimensionFloata16.setOrigin(0, 0);

		// boxdimensionFloata17
		const boxdimensionFloata17 = this.add.image(576.1, 152.8, "boxdimension", "boxdimension_floata_17_idle_0001");
		boxdimensionFloata17.setOrigin(0, 0);

		// boxdimensionFloata18
		const boxdimensionFloata18 = this.add.image(659.3, 55.5, "boxdimension", "boxdimension_floata_18_idle_0001");
		boxdimensionFloata18.setOrigin(0, 0);

		// boxdimensionFloata19
		const boxdimensionFloata19 = this.add.image(872.8, 51, "boxdimension", "boxdimension_floata_19_idle_0001");
		boxdimensionFloata19.setOrigin(0, 0);

		// boxdimensionFloata20
		const boxdimensionFloata20 = this.add.image(480.8, 6.5, "boxdimension", "boxdimension_floata_20_idle_0001");
		boxdimensionFloata20.setOrigin(0, 0);

		// boxdimensionFloata21
		const boxdimensionFloata21 = this.add.image(48.5, 313.8, "boxdimension", "boxdimension_floata_21_idle_0001");
		boxdimensionFloata21.setOrigin(0, 0);

		// boxdimensionBackground129
		const boxdimensionBackground129 = this.add.image(855.4, -21.5, "boxdimension", "boxdimension_background_129_idle_0001");
		boxdimensionBackground129.setOrigin(0, 0);

		// boxdimensionBackground1292
		const boxdimensionBackground1292 = this.add.sprite(1071.6089, -17.9825, "boxdimension", "boxdimension_background_129_2_idle_0001");
		boxdimensionBackground1292.setOrigin(0, 0);

		// boxdimensionBackground1292Cover
		const boxdimensionBackground1292Cover = this.add.image(1067.4, -21.5, "boxdimension", "boxdimension_background_129_2_cover_idle_0001");
		boxdimensionBackground1292Cover.setOrigin(0, 0);

		// boxdimensionBackground1293
		const boxdimensionBackground1293 = this.add.sprite(1082.7399, 0.4349, "boxdimension", "boxdimension_background_129_3_idle_0001");
		boxdimensionBackground1293.setOrigin(0, 0);

		// boxdimensionBackground1293Cover
		const boxdimensionBackground1293Cover = this.add.image(1078.4, -4.5, "boxdimension", "boxdimension_background_129_3_cover_idle_0001");
		boxdimensionBackground1293Cover.setOrigin(0, 0);

		// boxdimensionFloatc
		const boxdimensionFloatc = this.add.image(1410.8, 339.8, "boxdimension", "boxdimension_floatc_idle_0001");
		boxdimensionFloatc.setOrigin(0, 0);

		// boxdimensionPuffleanim
		const boxdimensionPuffleanim = this.add.image(-212.9, 311.5, "boxdimension", "boxdimension_puffleanim_idle_0001");
		boxdimensionPuffleanim.setOrigin(0, 0);

		// boxdimensionPlatform01
		const boxdimensionPlatform01 = this.add.image(102.6, 191.1, "boxdimension", "boxdimension_platform01_idle_0001");
		boxdimensionPlatform01.setOrigin(0, 0);

		// boxdimensionPortalBtn
		const boxdimensionPortalBtn = this.add.image(1154.2, 50.3, "boxdimension", "Shape_206");
		boxdimensionPortalBtn.setOrigin(0, 0);
		boxdimensionPortalBtn.alpha = 0.001;

		// boxdimension210
		const boxdimension210 = this.add.image(-343.3, 662.2, "boxdimension", "DefineSprite_210");
		boxdimension210.setOrigin(0, 0);

		// boxdimensionForeground217
		const boxdimensionForeground217 = this.add.image(1314.7, 648.9, "boxdimension", "boxdimension_foreground_217_idle_0001");
		boxdimensionForeground217.setOrigin(0, 0);
		boxdimensionForeground217.setDepth(900001);

		// boxdimensionForeground2173
		const boxdimensionForeground2173 = this.add.image(1069.1, 775.5, "boxdimension", "boxdimension_foreground_217_3_idle_0001");
		boxdimensionForeground2173.setOrigin(0, 0);
		boxdimensionForeground2173.setDepth(900001);

		// boxdimensionForeground2174
		const boxdimensionForeground2174 = this.add.image(-56, 626.6, "boxdimension", "boxdimension_foreground_217_4_idle_0001");
		boxdimensionForeground2174.setOrigin(0, 0);
		boxdimensionForeground2174.setDepth(900001);

		// boxdimensionPortal
		const boxdimensionPortal = this.add.image(1103.9, 198.9, "boxdimension", "DefineSprite_220");
		boxdimensionPortal.setOrigin(0, 0);
		boxdimensionPortal.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boxdimension_background_129_2_idle",
			"phaserAnimationKey": "boxdimension_background_129_2_idle_play",
			"textureKey": "boxdimension",
			"framePrefix": "boxdimension_background_129_2_idle_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boxdimension_background_129_3_idle",
			"phaserAnimationKey": "boxdimension_background_129_3_idle_play",
			"textureKey": "boxdimension",
			"framePrefix": "boxdimension_background_129_3_idle_",
			"frames": Array.from({ length: 25 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		this.tweens.add({ targets: boxdimensionBackground29, x: [-821.5, -21.5], duration: 83333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata, y: [156.9, 157.3, 157.7, 158.1, 158.5, 158.8, 159.1, 159.5, 159.8, 160, 160.3, 160.5, 160.7, 160.9, 161.1, 161.3, 161.4, 161.5, 161.6, 161.7, 161.8, 161.9, 161.9, 162, 162, 162, 162, 162, 162, 162, 162, 162, 162, 162, 161.9, 161.9, 161.8, 161.8, 161.7, 161.6, 161.4, 161.3, 161.1, 160.9, 160.7, 160.5, 160.3, 160, 159.7, 159.4, 159, 158.7, 158.3, 157.9, 157.5, 157.1, 156.7, 156.3, 155.9, 155.5, 155.2, 154.9, 154.5, 154.2, 154, 153.7, 153.5, 153.3, 153.1, 152.9, 152.7, 152.6, 152.5, 152.4, 152.3, 152.2, 152.1, 152.1, 152, 152, 152, 152, 152, 152, 152, 152, 152, 152, 152, 152.1, 152.1, 152.2, 152.2, 152.3, 152.4, 152.6, 152.7, 152.9, 153.1, 153.3, 153.5, 153.7, 154, 154.3, 154.6, 155, 155.3, 155.7, 156.1, 156.5, 156.9], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata3, y: [181.2, 180.9, 180.5, 180.2, 180, 179.7, 179.5, 179.3, 179.1, 178.9, 178.7, 178.6, 178.5, 178.4, 178.3, 178.2, 178.1, 178.1, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178.1, 178.1, 178.2, 178.2, 178.3, 178.4, 178.6, 178.7, 178.9, 179.1, 179.3, 179.5, 179.7, 180, 180.3, 180.6, 181, 181.3, 181.7, 182.1, 182.5, 182.9, 183.3, 183.7, 184.1, 184.5, 184.8, 185.1, 185.5, 185.8, 186, 186.3, 186.5, 186.7, 186.9, 187.1, 187.3, 187.4, 187.5, 187.6, 187.7, 187.8, 187.9, 187.9, 188, 188, 188, 188, 188, 188, 188, 188, 188, 188, 188, 187.9, 187.9, 187.8, 187.8, 187.7, 187.6, 187.4, 187.3, 187.1, 186.9, 186.7, 186.5, 186.3, 186, 185.7, 185.4, 185, 184.7, 184.3, 183.9, 183.5, 183.1, 182.7, 182.3, 181.9, 181.5, 181.2], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata4, y: [125.8, 125.8, 125.8, 125.8, 125.8, 125.8, 125.8, 125.8, 125.8, 125.9, 126, 126.1, 126.3, 126.4, 126.7, 126.9, 127.2, 127.5, 127.9, 128.3, 128.8, 129.3, 129.8, 130.4, 131.1, 131.8, 132.5, 133.2, 134, 134.8, 135.6, 136.4, 137.2, 138, 138.7, 139.4, 140.1, 140.7, 141.3, 141.9, 142.4, 142.9, 143.3, 143.7, 144, 144.3, 144.6, 144.9, 145.1, 145.3, 145.4, 145.5, 145.6, 145.7, 145.8, 145.8, 145.8, 145.8, 145.8, 145.8, 145.8, 145.8, 145.8, 145.8, 145.7, 145.6, 145.5, 145.3, 145.2, 144.9, 144.7, 144.4, 144.1, 143.7, 143.3, 142.8, 142.3, 141.8, 141.2, 140.5, 139.8, 139.1, 138.4, 137.6, 136.8, 136, 135.2, 134.4, 133.6, 132.9, 132.2, 131.5, 130.9, 130.3, 129.7, 129.2, 128.7, 128.3, 127.9, 127.6, 127.3, 127, 126.7, 126.5, 126.3, 126.2, 126.1, 126, 125.9, 125.8, 125.8], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata5, y: [469.1, 468.8, 468.5, 468.2, 467.9, 467.6, 467.3, 466.9, 466.6, 466.3, 466.1, 465.8, 465.5, 465.3, 465.1, 464.9, 464.7, 464.5, 464.3, 464.2, 464.1, 464, 463.9, 463.8, 463.7, 463.7, 463.6, 463.6, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.5, 463.6, 463.6, 463.7, 463.8, 463.8, 463.9, 464.1, 464.2, 464.3, 464.5, 464.7, 464.9, 465.1, 465.4, 465.6, 465.9, 466.2, 466.5, 466.8, 467.1, 467.4, 467.7, 468.1, 468.4, 468.7, 468.9, 469.2, 469.5, 469.7, 469.9, 470.1, 470.3, 470.5, 470.7, 470.8, 470.9, 471, 471.1, 471.2, 471.3, 471.3, 471.4, 471.4, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.5, 471.4, 471.4, 471.3, 471.2, 471.2, 471.1, 470.9, 470.8, 470.7, 470.5, 470.3, 470.1, 469.9, 469.6, 469.4, 469.1], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata6, y: [552.9, 553.1, 553.3, 553.5, 553.6, 553.7, 553.8, 553.9, 554, 554.1, 554.1, 554.2, 554.2, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.3, 554.2, 554.2, 554.1, 554, 554, 553.9, 553.7, 553.6, 553.5, 553.3, 553.1, 552.9, 552.7, 552.4, 552.2, 551.9, 551.6, 551.3, 551, 550.7, 550.4, 550.1, 549.7, 549.4, 549.1, 548.9, 548.6, 548.3, 548.1, 547.9, 547.7, 547.5, 547.3, 547.1, 547, 546.9, 546.8, 546.7, 546.6, 546.5, 546.5, 546.4, 546.4, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.3, 546.4, 546.4, 546.5, 546.6, 546.6, 546.7, 546.9, 547, 547.1, 547.3, 547.5, 547.7, 547.9, 548.2, 548.4, 548.7, 549, 549.3, 549.6, 549.9, 550.2, 550.5, 550.9, 551.2, 551.5, 551.7, 552, 552.3, 552.5, 552.7, 552.9], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata7, y: [485.3, 485.4, 485.6, 485.9, 486.1, 486.4, 486.7, 487, 487.4, 487.8, 488.2, 488.6, 489.1, 489.5, 490, 490.5, 491, 491.4, 491.9, 492.3, 492.8, 493.2, 493.6, 493.9, 494.2, 494.6, 494.8, 495.1, 495.3, 495.5, 495.7, 495.9, 496, 496.2, 496.3, 496.4, 496.4, 496.5, 496.5, 496.6, 496.6, 496.6, 496.6, 496.6, 496.6, 496.6, 496.6, 496.6, 496.6, 496.5, 496.5, 496.4, 496.3, 496.2, 496.1, 495.9, 495.8, 495.6, 495.3, 495.1, 494.8, 494.5, 494.2, 493.8, 493.4, 493, 492.6, 492.1, 491.7, 491.2, 490.7, 490.2, 489.8, 489.3, 488.9, 488.4, 488, 487.6, 487.3, 487, 486.6, 486.4, 486.1, 485.9, 485.7, 485.5, 485.3, 485.2, 485, 484.9, 484.8, 484.8, 484.7, 484.7, 484.6, 484.6, 484.6, 484.6, 484.6, 484.6, 484.6, 484.6, 484.6, 484.6, 484.7, 484.7, 484.8, 484.9, 485, 485.1, 485.3], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata8, y: [487.9, 488, 488, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488.1, 488, 488, 487.9, 487.8, 487.8, 487.7, 487.5, 487.4, 487.3, 487.1, 486.9, 486.7, 486.5, 486.2, 486, 485.7, 485.4, 485.1, 484.8, 484.5, 484.2, 483.9, 483.5, 483.2, 482.9, 482.7, 482.4, 482.1, 481.9, 481.7, 481.5, 481.3, 481.1, 480.9, 480.8, 480.7, 480.6, 480.5, 480.4, 480.3, 480.3, 480.2, 480.2, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.1, 480.2, 480.2, 480.3, 480.4, 480.4, 480.5, 480.7, 480.8, 480.9, 481.1, 481.3, 481.5, 481.7, 482, 482.2, 482.5, 482.8, 483.1, 483.4, 483.7, 484, 484.3, 484.7, 485, 485.3, 485.5, 485.8, 486.1, 486.3, 486.5, 486.7, 486.9, 487.1, 487.3, 487.4, 487.5, 487.6, 487.7, 487.8, 487.9, 487.9], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata9, y: [340.2, 340.1, 339.9, 339.6, 339.4, 339.1, 338.8, 338.5, 338.1, 337.7, 337.3, 336.9, 336.4, 336, 335.5, 335, 334.5, 334.1, 333.6, 333.2, 332.7, 332.3, 331.9, 331.6, 331.3, 330.9, 330.7, 330.4, 330.2, 330, 329.8, 329.6, 329.5, 329.3, 329.2, 329.1, 329.1, 329, 329, 328.9, 328.9, 328.9, 328.9, 328.9, 328.9, 328.9, 328.9, 328.9, 328.9, 329, 329, 329.1, 329.2, 329.3, 329.4, 329.6, 329.7, 329.9, 330.2, 330.4, 330.7, 331, 331.3, 331.7, 332.1, 332.5, 332.9, 333.4, 333.8, 334.3, 334.8, 335.3, 335.7, 336.2, 336.6, 337.1, 337.5, 337.9, 338.2, 338.5, 338.9, 339.1, 339.4, 339.6, 339.8, 340, 340.2, 340.3, 340.5, 340.6, 340.7, 340.7, 340.8, 340.8, 340.9, 340.9, 340.9, 340.9, 340.9, 340.9, 340.9, 340.9, 340.9, 340.9, 340.8, 340.8, 340.7, 340.6, 340.5, 340.4, 340.2], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata10, y: [403.6, 404, 404.4, 404.7, 405, 405.4, 405.6, 405.9, 406.1, 406.3, 406.5, 406.7, 406.8, 407, 407.1, 407.2, 407.2, 407.3, 407.3, 407.4, 407.4, 407.4, 407.4, 407.4, 407.4, 407.4, 407.4, 407.4, 407.4, 407.3, 407.3, 407.2, 407.1, 407, 406.9, 406.7, 406.6, 406.4, 406.1, 405.9, 405.6, 405.3, 405, 404.6, 404.2, 403.8, 403.4, 402.9, 402.5, 402, 401.5, 401, 400.6, 400.1, 399.7, 399.2, 398.8, 398.4, 398.1, 397.8, 397.4, 397.2, 396.9, 396.7, 396.5, 396.3, 396.1, 396, 395.8, 395.7, 395.6, 395.6, 395.5, 395.5, 395.4, 395.4, 395.4, 395.4, 395.4, 395.4, 395.4, 395.4, 395.4, 395.4, 395.5, 395.5, 395.6, 395.7, 395.8, 395.9, 396.1, 396.2, 396.4, 396.7, 396.9, 397.2, 397.5, 397.8, 398.2, 398.6, 399, 399.4, 399.9, 400.3, 400.8, 401.3, 401.8, 402.2, 402.7, 403.1, 403.6], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata11, y: [540, 539.9, 539.8, 539.8, 539.7, 539.7, 539.7, 539.7, 539.7, 539.7, 539.7, 539.7, 539.7, 539.7, 539.8, 539.9, 540, 540.1, 540.2, 540.4, 540.6, 540.8, 541.1, 541.4, 541.7, 542.1, 542.5, 542.9, 543.4, 543.9, 544.5, 545, 545.6, 546.3, 546.9, 547.5, 548.2, 548.8, 549.4, 550, 550.6, 551.1, 551.6, 552.1, 552.6, 553, 553.3, 553.7, 554, 554.3, 554.5, 554.8, 554.9, 555.1, 555.3, 555.4, 555.5, 555.6, 555.6, 555.7, 555.7, 555.7, 555.7, 555.7, 555.7, 555.7, 555.7, 555.7, 555.7, 555.6, 555.5, 555.4, 555.3, 555.2, 555, 554.8, 554.6, 554.3, 554, 553.7, 553.3, 552.9, 552.5, 552, 551.5, 550.9, 550.4, 549.8, 549.1, 548.5, 547.9, 547.2, 546.6, 546, 545.4, 544.8, 544.3, 543.8, 543.3, 542.8, 542.4, 542.1, 541.7, 541.4, 541.1, 540.9, 540.6, 540.5, 540.3, 540.1, 540], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata12, y: [123.9, 123.5, 123.1, 122.7, 122.3, 122, 121.7, 121.3, 121, 120.8, 120.5, 120.3, 120.1, 119.9, 119.7, 119.5, 119.4, 119.3, 119.2, 119.1, 119, 118.9, 118.9, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.8, 118.9, 118.9, 119, 119, 119.1, 119.2, 119.4, 119.5, 119.7, 119.9, 120.1, 120.3, 120.5, 120.8, 121.1, 121.4, 121.8, 122.1, 122.5, 122.9, 123.3, 123.7, 124.1, 124.5, 124.9, 125.3, 125.6, 125.9, 126.3, 126.6, 126.8, 127.1, 127.3, 127.5, 127.7, 127.9, 128.1, 128.2, 128.3, 128.4, 128.5, 128.6, 128.7, 128.7, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.8, 128.7, 128.7, 128.6, 128.6, 128.5, 128.4, 128.2, 128.1, 127.9, 127.7, 127.5, 127.3, 127.1, 126.8, 126.5, 126.2, 125.8, 125.5, 125.1, 124.7, 124.3, 123.9], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata13, y: [144.6, 144.7, 144.8, 144.9, 145, 145.2, 145.3, 145.5, 145.8, 146, 146.3, 146.6, 146.9, 147.3, 147.7, 148.1, 148.5, 149, 149.4, 149.9, 150.4, 150.9, 151.3, 151.8, 152.2, 152.7, 153.1, 153.5, 153.8, 154.1, 154.5, 154.7, 155, 155.2, 155.4, 155.6, 155.8, 155.9, 156.1, 156.2, 156.3, 156.3, 156.4, 156.4, 156.5, 156.5, 156.5, 156.5, 156.5, 156.5, 156.5, 156.5, 156.5, 156.5, 156.4, 156.4, 156.3, 156.2, 156.1, 156, 155.8, 155.7, 155.5, 155.2, 155, 154.7, 154.4, 154.1, 153.7, 153.3, 152.9, 152.5, 152, 151.6, 151.1, 150.6, 150.1, 149.7, 149.2, 148.8, 148.3, 147.9, 147.5, 147.2, 146.9, 146.5, 146.3, 146, 145.8, 145.6, 145.4, 145.2, 145.1, 144.9, 144.8, 144.7, 144.7, 144.6, 144.6, 144.5, 144.5, 144.5, 144.5, 144.5, 144.5, 144.5, 144.5, 144.5, 144.5, 144.6, 144.6], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata14, y: [164.7, 164.4, 164, 163.7, 163.4, 163.2, 162.9, 162.8, 162.6, 162.4, 162.3, 162.2, 162.1, 162.1, 162, 162, 162, 162, 162, 162, 162, 162, 162, 162, 162.1, 162.2, 162.3, 162.4, 162.5, 162.7, 162.9, 163.1, 163.4, 163.7, 164, 164.4, 164.8, 165.2, 165.7, 166.2, 166.8, 167.3, 167.9, 168.6, 169.2, 169.8, 170.5, 171.1, 171.7, 172.3, 172.9, 173.4, 173.9, 174.4, 174.9, 175.3, 175.6, 176, 176.3, 176.6, 176.8, 177.1, 177.2, 177.4, 177.6, 177.7, 177.8, 177.9, 177.9, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178, 177.9, 177.8, 177.7, 177.6, 177.5, 177.3, 177.1, 176.9, 176.6, 176.3, 176, 175.6, 175.2, 174.8, 174.3, 173.8, 173.2, 172.7, 172.1, 171.4, 170.8, 170.2, 169.5, 168.9, 168.3, 167.7, 167.1, 166.6, 166.1, 165.6, 165.1, 164.7], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata15, y: [-13.7, -13.4, -13.1, -12.7, -12.3, -11.9, -11.5, -11, -10.6, -10.1, -9.6, -9.1, -8.7, -8.2, -7.8, -7.3, -6.9, -6.5, -6.2, -5.9, -5.5, -5.3, -5, -4.8, -4.6, -4.4, -4.2, -4.1, -3.9, -3.8, -3.7, -3.7, -3.6, -3.6, -3.5, -3.5, -3.5, -3.5, -3.5, -3.5, -3.5, -3.5, -3.5, -3.5, -3.6, -3.6, -3.7, -3.8, -3.9, -4, -4.2, -4.3, -4.5, -4.8, -5, -5.3, -5.6, -5.9, -6.3, -6.7, -7.1, -7.5, -8, -8.4, -8.9, -9.4, -9.9, -10.3, -10.8, -11.2, -11.7, -12.1, -12.5, -12.8, -13.1, -13.5, -13.7, -14, -14.2, -14.4, -14.6, -14.8, -14.9, -15.1, -15.2, -15.3, -15.3, -15.4, -15.4, -15.5, -15.5, -15.5, -15.5, -15.5, -15.5, -15.5, -15.5, -15.5, -15.5, -15.4, -15.4, -15.3, -15.2, -15.1, -15, -14.8, -14.7, -14.5, -14.2, -14, -13.7], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata16, y: [4, 3.7, 3.6, 3.4, 3.2, 3.1, 3, 2.9, 2.9, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.9, 3, 3.1, 3.2, 3.3, 3.5, 3.7, 3.9, 4.2, 4.5, 4.8, 5.2, 5.6, 6, 6.5, 7, 7.6, 8.1, 8.7, 9.4, 10, 10.6, 11.3, 11.9, 12.5, 13.1, 13.7, 14.2, 14.7, 15.2, 15.7, 16.1, 16.4, 16.8, 17.1, 17.4, 17.6, 17.9, 18, 18.2, 18.4, 18.5, 18.6, 18.7, 18.7, 18.8, 18.8, 18.8, 18.8, 18.8, 18.8, 18.8, 18.8, 18.8, 18.8, 18.7, 18.6, 18.5, 18.4, 18.3, 18.1, 17.9, 17.7, 17.4, 17.1, 16.8, 16.4, 16, 15.6, 15.1, 14.6, 14, 13.5, 12.9, 12.2, 11.6, 11, 10.3, 9.7, 9.1, 8.5, 7.9, 7.4, 6.9, 6.4, 5.9, 5.5, 5.2, 4.8, 4.5, 4.2, 4], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata17, y: [152.8, 153, 153.1, 153.3, 153.4, 153.5, 153.5, 153.6, 153.6, 153.7, 153.7, 153.7, 153.7, 153.7, 153.7, 153.7, 153.7, 153.7, 153.7, 153.6, 153.6, 153.5, 153.4, 153.3, 153.2, 153, 152.9, 152.7, 152.4, 152.2, 151.9, 151.6, 151.3, 150.9, 150.5, 150.1, 149.7, 149.2, 148.8, 148.3, 147.8, 147.3, 146.9, 146.4, 146, 145.5, 145.1, 144.7, 144.4, 144.1, 143.7, 143.5, 143.2, 143, 142.8, 142.6, 142.4, 142.3, 142.1, 142, 141.9, 141.9, 141.8, 141.8, 141.7, 141.7, 141.7, 141.7, 141.7, 141.7, 141.7, 141.7, 141.7, 141.7, 141.8, 141.8, 141.9, 142, 142.1, 142.2, 142.4, 142.5, 142.7, 143, 143.2, 143.5, 143.8, 144.1, 144.5, 144.9, 145.3, 145.7, 146.2, 146.6, 147.1, 147.6, 148.1, 148.5, 149, 149.4, 149.9, 150.3, 150.7, 151, 151.3, 151.7, 151.9, 152.2, 152.4, 152.6, 152.8], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata18, y: [55.5, 55.5, 55.5, 55.5, 55.6, 55.7, 55.8, 55.9, 56, 56.2, 56.4, 56.6, 56.9, 57.2, 57.5, 57.9, 58.3, 58.7, 59.2, 59.7, 60.3, 60.8, 61.4, 62.1, 62.7, 63.3, 64, 64.6, 65.2, 65.8, 66.4, 66.9, 67.4, 67.9, 68.4, 68.8, 69.1, 69.5, 69.8, 70.1, 70.3, 70.6, 70.7, 70.9, 71.1, 71.2, 71.3, 71.4, 71.4, 71.5, 71.5, 71.5, 71.5, 71.5, 71.5, 71.5, 71.5, 71.5, 71.5, 71.4, 71.3, 71.2, 71.1, 71, 70.8, 70.6, 70.4, 70.1, 69.8, 69.5, 69.1, 68.7, 68.3, 67.8, 67.3, 66.7, 66.2, 65.6, 64.9, 64.3, 63.7, 63, 62.4, 61.8, 61.2, 60.6, 60.1, 59.6, 59.1, 58.6, 58.2, 57.9, 57.5, 57.2, 56.9, 56.7, 56.4, 56.3, 56.1, 55.9, 55.8, 55.7, 55.6, 55.6, 55.5, 55.5, 55.5, 55.5, 55.5, 55.5, 55.5], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata19, y: [51, 50.5, 50, 49.4, 48.7, 48, 47.3, 46.6, 45.8, 45, 44.2, 43.4, 42.6, 41.8, 41.1, 40.4, 39.7, 39.1, 38.5, 37.9, 37.4, 36.9, 36.5, 36.1, 35.8, 35.5, 35.2, 34.9, 34.7, 34.5, 34.4, 34.3, 34.2, 34.1, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34.1, 34.2, 34.3, 34.5, 34.6, 34.9, 35.1, 35.4, 35.7, 36.1, 36.5, 37, 37.5, 38, 38.6, 39.3, 40, 40.7, 41.4, 42.2, 43, 43.8, 44.6, 45.4, 46.2, 46.9, 47.6, 48.3, 48.9, 49.5, 50.1, 50.6, 51.1, 51.5, 51.9, 52.2, 52.5, 52.8, 53.1, 53.3, 53.5, 53.6, 53.7, 53.8, 53.9, 54, 54, 54, 54, 54, 54, 54, 54, 54, 54, 53.9, 53.8, 53.7, 53.5, 53.4, 53.1, 52.9, 52.6, 52.3, 51.9, 51.5, 51], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata20, y: [6.5, 7.2, 7.9, 8.7, 9.5, 10.3, 11.1, 11.9, 12.7, 13.4, 14.1, 14.8, 15.4, 16, 16.6, 17.1, 17.6, 18, 18.4, 18.7, 19, 19.3, 19.6, 19.8, 20, 20.1, 20.2, 20.3, 20.4, 20.5, 20.5, 20.5, 20.5, 20.5, 20.5, 20.5, 20.5, 20.5, 20.5, 20.4, 20.3, 20.2, 20, 19.9, 19.6, 19.4, 19.1, 18.8, 18.4, 18, 17.5, 17, 16.5, 15.9, 15.2, 14.5, 13.8, 13.1, 12.3, 11.5, 10.7, 9.9, 9.1, 8.3, 7.6, 6.9, 6.2, 5.6, 5, 4.4, 3.9, 3.4, 3, 2.6, 2.3, 2, 1.7, 1.4, 1.2, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.6, 0.7, 0.8, 1, 1.1, 1.4, 1.6, 1.9, 2.2, 2.6, 3, 3.5, 4, 4.5, 5.1, 5.8, 6.5], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionFloata21, y: [313.8, 313.8, 313.9, 314, 314.1, 314.3, 314.5, 314.8, 315.1, 315.5, 315.9, 316.4, 317, 317.6, 318.3, 319, 319.9, 320.8, 321.7, 322.7, 323.8, 325, 326.1, 327.3, 328.5, 329.7, 330.9, 332, 333.2, 334.2, 335.2, 336.2, 337.1, 337.9, 338.7, 339.4, 340, 340.6, 341.1, 341.6, 342, 342.4, 342.7, 343, 343.2, 343.4, 343.5, 343.7, 343.7, 343.8, 343.8, 343.8, 343.8, 343.8, 343.8, 343.8, 343.8, 343.7, 343.6, 343.5, 343.3, 343.1, 342.8, 342.5, 342.2, 341.8, 341.3, 340.8, 340.2, 339.5, 338.8, 338.1, 337.3, 336.4, 335.5, 334.5, 333.5, 332.4, 331.3, 330.2, 329, 327.9, 326.7, 325.6, 324.5, 323.5, 322.5, 321.5, 320.6, 319.8, 319, 318.2, 317.6, 317, 316.4, 315.9, 315.5, 315.1, 314.8, 314.5, 314.3, 314.1, 314, 313.9, 313.8, 313.8, 313.8, 313.8, 313.8, 313.8, 313.8], duration: 4583, repeat: -1, interpolation: "linear" });
		boxdimensionBackground1292.play("boxdimension_background_129_2_idle_play");
		boxdimensionBackground1293.play("boxdimension_background_129_3_idle_play");
		this.tweens.add({ targets: boxdimensionFloatc, y: [339.8, 339.8, 339.8, 339.7, 339.6, 339.5, 339.3, 339.2, 338.9, 338.7, 338.4, 338.1, 337.7, 337.3, 336.8, 336.3, 335.8, 335.2, 334.5, 333.8, 333.1, 332.4, 331.6, 330.8, 330, 329.2, 328.4, 327.6, 326.9, 326.2, 325.5, 324.9, 324.3, 323.7, 323.2, 322.7, 322.3, 321.9, 321.6, 321.3, 321, 320.7, 320.5, 320.3, 320.2, 320.1, 320, 319.9, 319.8, 319.8, 319.8, 319.8, 319.8, 319.8, 319.8, 319.8, 319.8, 319.9, 319.9, 320, 320.1, 320.3, 320.5, 320.7, 321, 321.3, 321.6, 322, 322.4, 322.9, 323.4, 324, 324.6, 325.2, 325.9, 326.6, 327.4, 328.2, 329, 329.8, 330.5, 331.3, 332.1, 332.8, 333.5, 334.2, 334.8, 335.4, 335.9, 336.4, 336.9, 337.3, 337.7, 338, 338.3, 338.6, 338.9, 339.1, 339.3, 339.4, 339.5, 339.6, 339.7, 339.8, 339.8, 339.8, 339.8, 339.8, 339.8, 339.8, 339.8], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionForeground217, y: [648.9, 648.9, 648.9, 648.9, 648.9, 648.9, 648.9, 648.9, 648.9, 649, 649.1, 649.2, 649.4, 649.5, 649.8, 650, 650.3, 650.6, 651, 651.4, 651.9, 652.4, 652.9, 653.5, 654.2, 654.9, 655.6, 656.3, 657.1, 657.9, 658.7, 659.5, 660.3, 661.1, 661.8, 662.5, 663.2, 663.8, 664.4, 665, 665.5, 666, 666.4, 666.8, 667.1, 667.4, 667.7, 668, 668.2, 668.4, 668.5, 668.6, 668.7, 668.8, 668.9, 668.9, 668.9, 668.9, 668.9, 668.9, 668.9, 668.9, 668.9, 668.9, 668.8, 668.7, 668.6, 668.4, 668.3, 668.1, 667.8, 667.5, 667.2, 666.9, 666.5, 666.1, 665.6, 665.1, 664.5, 664, 663.3, 662.7, 662, 661.3, 660.6, 659.8, 659, 658.3, 657.5, 656.8, 656.1, 655.4, 654.7, 654, 653.4, 652.9, 652.3, 651.9, 651.4, 651, 650.6, 650.3, 650, 649.8, 649.6, 649.4, 649.2, 649.1, 649, 649, 648.9], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionForeground2173, y: [775.5, 774.7, 774, 773.2, 772.5, 771.8, 771.1, 770.4, 769.7, 769.1, 768.6, 768, 767.6, 767.1, 766.7, 766.3, 766, 765.7, 765.5, 765.3, 765.1, 764.9, 764.8, 764.7, 764.7, 764.6, 764.6, 764.6, 764.6, 764.6, 764.6, 764.6, 764.6, 764.6, 764.7, 764.8, 764.9, 765.1, 765.2, 765.5, 765.7, 766, 766.3, 766.7, 767.1, 767.6, 768.1, 768.6, 769.2, 769.9, 770.6, 771.3, 772, 772.8, 773.6, 774.4, 775.2, 776, 776.8, 777.5, 778.2, 778.9, 779.5, 780.1, 780.7, 781.2, 781.7, 782.1, 782.5, 782.8, 783.1, 783.4, 783.7, 783.9, 784.1, 784.2, 784.3, 784.4, 784.5, 784.6, 784.6, 784.6, 784.6, 784.6, 784.6, 784.6, 784.6, 784.6, 784.6, 784.5, 784.4, 784.3, 784.1, 784, 783.8, 783.5, 783.2, 782.9, 782.6, 782.2, 781.8, 781.3, 780.8, 780.2, 779.7, 779, 778.4, 777.7, 777, 776.3, 775.5], duration: 4583, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: boxdimensionForeground2174, y: [626.6, 627.9, 629.3, 630.7, 632.2, 633.7, 635.2, 636.7, 638.3, 639.7, 641.2, 642.6, 643.9, 645.2, 646.4, 647.6, 648.6, 649.6, 650.5, 651.3, 652, 652.7, 653.2, 653.7, 654.2, 654.5, 654.8, 655.1, 655.3, 655.4, 655.5, 655.5, 655.5, 655.5, 655.5, 655.5, 655.5, 655.5, 655.4, 655.3, 655.1, 654.9, 654.6, 654.2, 653.8, 653.3, 652.8, 652.2, 651.5, 650.7, 649.8, 648.9, 647.9, 646.8, 645.6, 644.4, 643.1, 641.7, 640.3, 638.8, 637.3, 635.8, 634.3, 632.7, 631.3, 629.8, 628.4, 627.1, 625.8, 624.6, 623.4, 622.4, 621.4, 620.5, 619.7, 619, 618.3, 617.8, 617.3, 616.8, 616.5, 616.2, 615.9, 615.7, 615.6, 615.5, 615.5, 615.5, 615.5, 615.5, 615.5, 615.5, 615.5, 615.6, 615.7, 615.9, 616.1, 616.4, 616.8, 617.2, 617.7, 618.2, 618.8, 619.5, 620.3, 621.2, 622.1, 623.1, 624.2, 625.4, 626.6], duration: 4583, repeat: -1, interpolation: "linear" });
		// Creating animations ends here

		// boxdimensionWalkingTrigger
		const boxdimensionWalkingTrigger = this.physics.add.sprite(760, 480, "boxdimension_walking_trigger");
		boxdimensionWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "boxdimension_walking_trigger");
		this.triggers.push([boxdimensionWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// boxdimensionPortalTrigger
		const boxdimensionPortalTrigger = this.add.image(1208, 256, "boxdimension-hit-triggers", "boxdimensionPortalTrigger");
		boxdimensionPortalTrigger.visible = false;
		this.triggers.push([boxdimensionPortalTrigger, () => {
			if(!isNewTriggerEntry(this, "boxdimensionPortalTrigger")) {
				return;
			}

			this.sceneManager.launch(SCENE_MAP);
			this.sceneManager.sendToTop(SCENE_MAP);
		}]);

		// Setting all interactives sprites starts here
		boxdimensionPortalBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		boxdimensionPortalBtn.on("pointerup", () => {
			walkToPoint(this, 1200, 250);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
