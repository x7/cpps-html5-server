import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_LIGHTHOUSE, SCENE_ROOM_BEACH, SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"lighthouse_acousticGuitarTrack.mp3",
	"lighthouse_bassGuitarTrack.mp3",
	"lighthouse_drumTrack.mp3",
	"lighthouse_electricGuitarTrack.mp3",
	"lighthouse_sfx_DoorClose.mp3",
	"lighthouse_sfx_DoorOpen.mp3",
	"lighthouse_tromboneTrack.mp3",
	"lighthouse_tubaTrack.mp3"
];

export class LighthouseScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LIGHT_HOUSE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lighthouse",
			paths: ["assets/world/rooms/lighthouse/lighthouse.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lighthouse-hit-triggers",
			paths: ["assets/world/rooms/lighthouse/lighthouse-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "lighthouse_walk_trigger",
			"paths": ["assets/world/rooms/lighthouse/lighthouse_walk_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/lighthouse/" + file]
			});
		}
	}

	createContent() {
		// lighthouseBackground
		const lighthouseBackground = this.add.image(-42, -17.1, "lighthouse", "DefineSprite_178");
		lighthouseBackground.setOrigin(0, 0);
		lighthouseBackground.visible = false;

		// lighthouseBackground14
		const lighthouseBackground14 = this.add.image(-42, 431, "lighthouse", "Shape_14");
		lighthouseBackground14.setOrigin(0, 0);

		// lighthouseBackground16
		const lighthouseBackground16 = this.add.image(819.7, 241.1, "lighthouse", "DefineSprite_16");
		lighthouseBackground16.setOrigin(0, 0);

		// lighthouseBackground17
		const lighthouseBackground17 = this.add.image(-12, -6, "lighthouse", "Shape_17");
		lighthouseBackground17.setOrigin(0, 0);

		// lighthouseBackground18
		const lighthouseBackground18 = this.add.image(649.7, 287.7, "lighthouse", "Shape_18");
		lighthouseBackground18.setOrigin(0, 0);

		// lighthouseBackground19
		const lighthouseBackground19 = this.add.image(528.9, 366.1, "lighthouse", "Shape_19");
		lighthouseBackground19.setOrigin(0, 0);

		// lighthouseBackground20
		const lighthouseBackground20 = this.add.image(580.6, 317.7, "lighthouse", "Shape_20");
		lighthouseBackground20.setOrigin(0, 0);

		// lighthouseBackground21
		const lighthouseBackground21 = this.add.image(526, 264.6, "lighthouse", "Shape_21");
		lighthouseBackground21.setOrigin(0, 0);

		// lighthouseBackground22
		const lighthouseBackground22 = this.add.image(140.1, 306.6, "lighthouse", "Shape_22");
		lighthouseBackground22.setOrigin(0, 0);

		// lighthouseBackground23
		const lighthouseBackground23 = this.add.image(67.7, -4.8, "lighthouse", "Shape_23");
		lighthouseBackground23.setOrigin(0, 0);

		// lighthouseBackground24
		const lighthouseBackground24 = this.add.image(2, 246.5, "lighthouse", "Shape_24");
		lighthouseBackground24.setOrigin(0, 0);

		// lighthouseBackground25
		const lighthouseBackground25 = this.add.image(250.4, 295.6, "lighthouse", "Shape_25");
		lighthouseBackground25.setOrigin(0, 0);

		// lighthouseBackground26
		const lighthouseBackground26 = this.add.image(258.9, 370.2, "lighthouse", "Shape_26");
		lighthouseBackground26.setOrigin(0, 0);

		// lighthouseBackground27
		const lighthouseBackground27 = this.add.image(403.8, 461.9, "lighthouse", "Shape_27");
		lighthouseBackground27.setOrigin(0, 0);

		// lighthouseBackground28
		const lighthouseBackground28 = this.add.image(873, 272.9, "lighthouse", "Shape_28");
		lighthouseBackground28.setOrigin(0, 0);

		// lighthouseBackground29
		const lighthouseBackground29 = this.add.image(1163.7, 447.4, "lighthouse", "Shape_29");
		lighthouseBackground29.setOrigin(0, 0);

		// lighthouseBackground30
		const lighthouseBackground30 = this.add.image(1179.5, 467, "lighthouse", "Shape_30");
		lighthouseBackground30.setOrigin(0, 0);

		// lighthouseBackground31
		const lighthouseBackground31 = this.add.image(1189.5, 485.1, "lighthouse", "Shape_31");
		lighthouseBackground31.setOrigin(0, 0);

		// lighthouseBackground32
		const lighthouseBackground32 = this.add.image(1202.3, 506.5, "lighthouse", "Shape_32");
		lighthouseBackground32.setOrigin(0, 0);

		// lighthouseBackground33
		const lighthouseBackground33 = this.add.image(1216.4, 525.2, "lighthouse", "Shape_33");
		lighthouseBackground33.setOrigin(0, 0);

		// lighthouseBackground34
		const lighthouseBackground34 = this.add.image(1145.8, 466.8, "lighthouse", "Shape_34");
		lighthouseBackground34.setOrigin(0, 0);

		// lighthouseBackground35
		const lighthouseBackground35 = this.add.image(1156.5, 483.6, "lighthouse", "Shape_35");
		lighthouseBackground35.setOrigin(0, 0);

		// lighthouseBackground36
		const lighthouseBackground36 = this.add.image(1168.6, 497.8, "lighthouse", "Shape_36");
		lighthouseBackground36.setOrigin(0, 0);

		// lighthouseBackground37
		const lighthouseBackground37 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouseBackground37.setOrigin(0, 0);

		// lighthouseBackground372
		const lighthouseBackground372 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouseBackground372.setOrigin(0, 0);

		// lighthouseBackground38
		const lighthouseBackground38 = this.add.image(1142.1, 443.5, "lighthouse", "Shape_38");
		lighthouseBackground38.setOrigin(0, 0);

		// lighthouseBackground39
		const lighthouseBackground39 = this.add.image(1162, 461.2, "lighthouse", "Shape_39");
		lighthouseBackground39.setOrigin(0, 0);

		// lighthouseBackground40
		const lighthouseBackground40 = this.add.image(1172.9, 477.3, "lighthouse", "Shape_40");
		lighthouseBackground40.setOrigin(0, 0);

		// lighthouseBackground41
		const lighthouseBackground41 = this.add.image(1179.8, 501, "lighthouse", "Shape_41");
		lighthouseBackground41.setOrigin(0, 0);

		// lighthouseBackground42
		const lighthouseBackground42 = this.add.image(1198.8, 517.7, "lighthouse", "Shape_42");
		lighthouseBackground42.setOrigin(0, 0);

		// lighthouseBackground412
		const lighthouseBackground412 = this.add.image(1210.6, 541, "lighthouse", "Shape_41");
		lighthouseBackground412.setOrigin(0, 0);

		// lighthouseBackground302
		const lighthouseBackground302 = this.add.image(1201.9, 541.8, "lighthouse", "Shape_30");
		lighthouseBackground302.setOrigin(0, 0);

		// lighthouseBackground292
		const lighthouseBackground292 = this.add.image(1232.1, 546.6, "lighthouse", "Shape_29");
		lighthouseBackground292.setOrigin(0, 0);

		// lighthouseBackground392
		const lighthouseBackground392 = this.add.image(1230.8, 558, "lighthouse", "Shape_39");
		lighthouseBackground392.setOrigin(0, 0);

		// lighthouseBackground312
		const lighthouseBackground312 = this.add.image(1216.2466, 558.3918, "lighthouse", "Shape_31");
		lighthouseBackground312.setOrigin(0, 0);
		lighthouseBackground312.scaleX = 0.9996;
		lighthouseBackground312.scaleY = 0.9996;
		lighthouseBackground312.angle = -6.0141;

		// lighthouseBackground293
		const lighthouseBackground293 = this.add.image(1247.7, 563, "lighthouse", "Shape_29");
		lighthouseBackground293.setOrigin(0, 0);

		// lighthouseBackground322
		const lighthouseBackground322 = this.add.image(1234, 578.3, "lighthouse", "Shape_32");
		lighthouseBackground322.setOrigin(0, 0);
		lighthouseBackground322.scaleX = 0.9998;
		lighthouseBackground322.scaleY = 0.9998;
		lighthouseBackground322.angle = 3.769;

		// lighthouseBackground382
		const lighthouseBackground382 = this.add.image(1242.5, 574.7, "lighthouse", "Shape_38");
		lighthouseBackground382.setOrigin(0, 0);

		// lighthouseBackground294
		const lighthouseBackground294 = this.add.image(1169.3, 533, "lighthouse", "Shape_29");
		lighthouseBackground294.setOrigin(0, 0);

		// lighthouseBackground383
		const lighthouseBackground383 = this.add.image(1162.9, 513.1, "lighthouse", "Shape_38");
		lighthouseBackground383.setOrigin(0, 0);

		// lighthouseBackground413
		const lighthouseBackground413 = this.add.image(1143.3971, 497.8668, "lighthouse", "Shape_41");
		lighthouseBackground413.setOrigin(0, 0);
		lighthouseBackground413.scaleX = 0.9995;
		lighthouseBackground413.scaleY = 0.9995;
		lighthouseBackground413.angle = -9.5667;

		// lighthouseBackground393
		const lighthouseBackground393 = this.add.image(1140.64, 473.8662, "lighthouse", "Shape_39");
		lighthouseBackground393.setOrigin(0, 0);
		lighthouseBackground393.scaleX = 0.9997;
		lighthouseBackground393.scaleY = 0.9997;
		lighthouseBackground393.angle = 6.0616;

		// lighthouseBackground422
		const lighthouseBackground422 = this.add.image(1213.9856, 571.2325, "lighthouse", "Shape_42");
		lighthouseBackground422.setOrigin(0, 0);
		lighthouseBackground422.scaleX = 0.9997;
		lighthouseBackground422.scaleY = 0.9997;
		lighthouseBackground422.angle = 4.5418;

		// lighthouseBackground423
		const lighthouseBackground423 = this.add.image(1128.9571, 458.7854, "lighthouse", "Shape_42");
		lighthouseBackground423.setOrigin(0, 0);
		lighthouseBackground423.scaleX = 0.9995;
		lighthouseBackground423.scaleY = 0.9995;
		lighthouseBackground423.angle = 8.0153;

		// lighthouseBackground394
		const lighthouseBackground394 = this.add.image(1198, 551.6, "lighthouse", "Shape_39");
		lighthouseBackground394.setOrigin(0, 0);

		// lighthouseBackground414
		const lighthouseBackground414 = this.add.image(1179, 536.2, "lighthouse", "Shape_41");
		lighthouseBackground414.setOrigin(0, 0);

		// lighthouseBackground295
		const lighthouseBackground295 = this.add.image(1148.7, 516.6, "lighthouse", "Shape_29");
		lighthouseBackground295.setOrigin(0, 0);
		lighthouseBackground295.scaleX = 1.1616;
		lighthouseBackground295.scaleY = 0.9948;
		lighthouseBackground295.angle = -1.2781;

		// lighthouseBackground323
		const lighthouseBackground323 = this.add.image(1136.4, 496.4, "lighthouse", "Shape_32");
		lighthouseBackground323.setOrigin(0, 0);
		lighthouseBackground323.scaleX = 0.786;
		lighthouseBackground323.scaleY = 1.1633;
		lighthouseBackground323.angle = -0.8643;

		// lighthouseBackground424
		const lighthouseBackground424 = this.add.image(1152.5571, 525.9854, "lighthouse", "Shape_42");
		lighthouseBackground424.setOrigin(0, 0);
		lighthouseBackground424.scaleX = 0.9995;
		lighthouseBackground424.scaleY = 0.9995;
		lighthouseBackground424.angle = 8.0153;

		// lighthouseBackground324
		const lighthouseBackground324 = this.add.image(1124.8, 483.1, "lighthouse", "Shape_32");
		lighthouseBackground324.setOrigin(0, 0);
		lighthouseBackground324.scaleX = 0.9998;
		lighthouseBackground324.scaleY = 0.9998;
		lighthouseBackground324.angle = 3.769;

		// lighthouseBackground362
		const lighthouseBackground362 = this.add.image(1183.4, 550.2, "lighthouse", "Shape_36");
		lighthouseBackground362.setOrigin(0, 0);
		lighthouseBackground362.scaleX = 1.0095;
		lighthouseBackground362.scaleY = 0.9906;
		lighthouseBackground362.angle = 7.8529;

		// lighthouseBackground425
		const lighthouseBackground425 = this.add.image(1165.4954, 546.9835, "lighthouse", "Shape_42");
		lighthouseBackground425.setOrigin(0, 0);
		lighthouseBackground425.scaleX = 0.9999;
		lighthouseBackground425.scaleY = 0.9999;
		lighthouseBackground425.angle = 2.5042;

		// lighthouseBackground313
		const lighthouseBackground313 = this.add.image(1197.5988, 573.6962, "lighthouse", "Shape_31");
		lighthouseBackground313.setOrigin(0, 0);
		lighthouseBackground313.scaleX = 1.0096;
		lighthouseBackground313.scaleY = 0.9899;
		lighthouseBackground313.angle = 3.9864;

		// lighthouseBackground402
		const lighthouseBackground402 = this.add.image(1179.0941, 567.0641, "lighthouse", "Shape_40");
		lighthouseBackground402.setOrigin(0, 0);
		lighthouseBackground402.scaleX = 0.9995;
		lighthouseBackground402.scaleY = 0.9995;
		lighthouseBackground402.angle = -0.8118;

		// lighthouseBackground296
		const lighthouseBackground296 = this.add.image(1155, 547.2, "lighthouse", "Shape_29");
		lighthouseBackground296.setOrigin(0, 0);
		lighthouseBackground296.scaleX = 0.9986;
		lighthouseBackground296.scaleY = 0.9986;
		lighthouseBackground296.angle = 1.7065;

		// lighthouseBackground373
		const lighthouseBackground373 = this.add.image(1134.6, 525.6, "lighthouse", "Shape_37");
		lighthouseBackground373.setOrigin(0, 0);
		lighthouseBackground373.scaleX = 0.9971;
		lighthouseBackground373.scaleY = 0.9971;
		lighthouseBackground373.angle = -4.6916;

		// lighthouseBackground314
		const lighthouseBackground314 = this.add.image(1133.5, 445.5, "lighthouse", "Shape_31");
		lighthouseBackground314.setOrigin(0, 0);

		// lighthouseBackground297
		const lighthouseBackground297 = this.add.image(1149.7, 429.4, "lighthouse", "Shape_29");
		lighthouseBackground297.setOrigin(0, 0);

		// lighthouseBackground395
		const lighthouseBackground395 = this.add.image(1131.6, 423.2, "lighthouse", "Shape_39");
		lighthouseBackground395.setOrigin(0, 0);

		// lighthouseBackground426
		const lighthouseBackground426 = this.add.image(1235.4418, 521.8734, "lighthouse", "Shape_42");
		lighthouseBackground426.setOrigin(0, 0);
		lighthouseBackground426.scaleX = 0.9991;
		lighthouseBackground426.scaleY = 0.9991;
		lighthouseBackground426.angle = 9.235;

		// lighthouseBackground396
		const lighthouseBackground396 = this.add.image(1254, 541.6, "lighthouse", "Shape_39");
		lighthouseBackground396.setOrigin(0, 0);

		// lighthouseBackground325
		const lighthouseBackground325 = this.add.image(1251.5, 532.5, "lighthouse", "Shape_32");
		lighthouseBackground325.setOrigin(0, 0);

		// lighthouseBackground415
		const lighthouseBackground415 = this.add.image(1211.7995, 504.9858, "lighthouse", "Shape_41");
		lighthouseBackground415.setOrigin(0, 0);
		lighthouseBackground415.scaleX = 0.9998;
		lighthouseBackground415.scaleY = 0.9998;
		lighthouseBackground415.angle = -4.0618;

		// lighthouseBackground374
		const lighthouseBackground374 = this.add.image(1234.2, 507.8, "lighthouse", "Shape_37");
		lighthouseBackground374.setOrigin(0, 0);

		// lighthouseBackground315
		const lighthouseBackground315 = this.add.image(1223.1, 486.7, "lighthouse", "Shape_31");
		lighthouseBackground315.setOrigin(0, 0);

		// lighthouseBackground384
		const lighthouseBackground384 = this.add.image(1199.7, 482.3, "lighthouse", "Shape_38");
		lighthouseBackground384.setOrigin(0, 0);

		// lighthouseBackground326
		const lighthouseBackground326 = this.add.image(1208.3, 469.3, "lighthouse", "Shape_32");
		lighthouseBackground326.setOrigin(0, 0);
		lighthouseBackground326.scaleX = 1.0093;
		lighthouseBackground326.scaleY = 0.9908;
		lighthouseBackground326.angle = 7.7645;

		// lighthouseBackground427
		const lighthouseBackground427 = this.add.image(1192.2231, 459.5863, "lighthouse", "Shape_42");
		lighthouseBackground427.setOrigin(0, 0);
		lighthouseBackground427.scaleX = 0.9994;
		lighthouseBackground427.scaleY = 0.9994;
		lighthouseBackground427.angle = 10.7976;

		// lighthouseBackground316
		const lighthouseBackground316 = this.add.image(1198.0794, 448.2187, "lighthouse", "Shape_31");
		lighthouseBackground316.setOrigin(0, 0);
		lighthouseBackground316.scaleX = 1.0073;
		lighthouseBackground316.scaleY = 0.8771;
		lighthouseBackground316.angle = 2.7984;

		// lighthouseBackground416
		const lighthouseBackground416 = this.add.image(1172.6934, 449.9498, "lighthouse", "Shape_41");
		lighthouseBackground416.setOrigin(0, 0);
		lighthouseBackground416.scaleX = 0.9992;
		lighthouseBackground416.scaleY = 0.9992;
		lighthouseBackground416.angle = -14.5364;

		// lighthouseBackground303
		const lighthouseBackground303 = this.add.image(1183.9, 432.6, "lighthouse", "Shape_30");
		lighthouseBackground303.setOrigin(0, 0);

		// lighthouseBackground403
		const lighthouseBackground403 = this.add.image(1169.8941, 426.2641, "lighthouse", "Shape_40");
		lighthouseBackground403.setOrigin(0, 0);
		lighthouseBackground403.scaleX = 0.9995;
		lighthouseBackground403.scaleY = 0.9995;
		lighthouseBackground403.angle = -0.8118;

		// lighthouseBackground397
		const lighthouseBackground397 = this.add.image(1239.8972, 487.8191, "lighthouse", "Shape_39");
		lighthouseBackground397.setOrigin(0, 0);
		lighthouseBackground397.scaleX = 0.8934;
		lighthouseBackground397.scaleY = 0.9997;
		lighthouseBackground397.angle = -4.3277;

		// lighthouseBackground385
		const lighthouseBackground385 = this.add.image(1218.9, 463.5, "lighthouse", "Shape_38");
		lighthouseBackground385.setOrigin(0, 0);

		// lighthouseBackground417
		const lighthouseBackground417 = this.add.image(1200.6955, 453.8574, "lighthouse", "Shape_41");
		lighthouseBackground417.setOrigin(0, 0);
		lighthouseBackground417.scaleX = 1.0006;
		lighthouseBackground417.scaleY = 0.9983;
		lighthouseBackground417.angle = -12.2932;

		// lighthouseBackground317
		const lighthouseBackground317 = this.add.image(1225.686, 450.4989, "lighthouse", "Shape_31");
		lighthouseBackground317.setOrigin(0, 0);
		lighthouseBackground317.scaleX = 0.9993;
		lighthouseBackground317.scaleY = 0.9993;
		lighthouseBackground317.angle = 0.5731;

		// lighthouseBackground418
		const lighthouseBackground418 = this.add.image(1223, 593.4, "lighthouse", "Shape_41");
		lighthouseBackground418.setOrigin(0, 0);

		// lighthouseBackground332
		const lighthouseBackground332 = this.add.image(1245.3, 600.8, "lighthouse", "Shape_33");
		lighthouseBackground332.setOrigin(0, 0);
		lighthouseBackground332.scaleX = 0.9996;
		lighthouseBackground332.scaleY = 0.9996;
		lighthouseBackground332.angle = -6.3115;

		// lighthouseBackground386
		const lighthouseBackground386 = this.add.image(1192.9962, 586.4704, "lighthouse", "Shape_38");
		lighthouseBackground386.setOrigin(0, 0);
		lighthouseBackground386.scaleX = 0.9997;
		lighthouseBackground386.scaleY = 0.9997;
		lighthouseBackground386.angle = 5.7748;

		// lighthouseBackground304
		const lighthouseBackground304 = this.add.image(1215.5, 593, "lighthouse", "Shape_30");
		lighthouseBackground304.setOrigin(0, 0);

		// lighthouseBackground419
		const lighthouseBackground419 = this.add.image(1143.4, 564.6, "lighthouse", "Shape_41");
		lighthouseBackground419.setOrigin(0, 0);

		// lighthouseBackground387
		const lighthouseBackground387 = this.add.image(1241.4667, 608.4102, "lighthouse", "Shape_38");
		lighthouseBackground387.setOrigin(0, 0);
		lighthouseBackground387.scaleX = 0.9986;
		lighthouseBackground387.scaleY = 0.9986;
		lighthouseBackground387.angle = 17.4963;

		// lighthouseBackground298
		const lighthouseBackground298 = this.add.image(1227.1, 607.4, "lighthouse", "Shape_29");
		lighthouseBackground298.setOrigin(0, 0);
		lighthouseBackground298.scaleX = 1.1616;
		lighthouseBackground298.scaleY = 0.9948;
		lighthouseBackground298.angle = -1.2781;

		// lighthouseBackground299
		const lighthouseBackground299 = this.add.image(1262, 619.2, "lighthouse", "Shape_29");
		lighthouseBackground299.setOrigin(0, 0);
		lighthouseBackground299.scaleX = 0.9994;
		lighthouseBackground299.scaleY = 0.9994;
		lighthouseBackground299.angle = 10.2642;

		// lighthouseBackground428
		const lighthouseBackground428 = this.add.image(1262.4512, 596.2248, "lighthouse", "Shape_42");
		lighthouseBackground428.setOrigin(0, 0);
		lighthouseBackground428.scaleX = 0.9995;
		lighthouseBackground428.scaleY = 0.9995;
		lighthouseBackground428.angle = 8.5601;

		// lighthouseBackground429
		const lighthouseBackground429 = this.add.image(1276.975, 618.0272, "lighthouse", "Shape_42");
		lighthouseBackground429.setOrigin(0, 0);
		lighthouseBackground429.scaleX = 0.9986;
		lighthouseBackground429.scaleY = 0.9986;
		lighthouseBackground429.angle = 25.8289;

		// lighthouseBackground375
		const lighthouseBackground375 = this.add.image(1263, 577.8, "lighthouse", "Shape_37");
		lighthouseBackground375.setOrigin(0, 0);

		// lighthouseBackground2910
		const lighthouseBackground2910 = this.add.image(922.1, 303.4, "lighthouse", "Shape_29");
		lighthouseBackground2910.setOrigin(0, 0);

		// lighthouseBackground305
		const lighthouseBackground305 = this.add.image(937.9, 323, "lighthouse", "Shape_30");
		lighthouseBackground305.setOrigin(0, 0);

		// lighthouseBackground318
		const lighthouseBackground318 = this.add.image(947.9, 341.1, "lighthouse", "Shape_31");
		lighthouseBackground318.setOrigin(0, 0);

		// lighthouseBackground327
		const lighthouseBackground327 = this.add.image(960.7, 362.5, "lighthouse", "Shape_32");
		lighthouseBackground327.setOrigin(0, 0);

		// lighthouseBackground333
		const lighthouseBackground333 = this.add.image(974.8, 381.2, "lighthouse", "Shape_33");
		lighthouseBackground333.setOrigin(0, 0);

		// lighthouseBackground342
		const lighthouseBackground342 = this.add.image(904.2, 322.8, "lighthouse", "Shape_34");
		lighthouseBackground342.setOrigin(0, 0);

		// lighthouseBackground352
		const lighthouseBackground352 = this.add.image(914.9, 339.6, "lighthouse", "Shape_35");
		lighthouseBackground352.setOrigin(0, 0);

		// lighthouseBackground363
		const lighthouseBackground363 = this.add.image(927, 353.8, "lighthouse", "Shape_36");
		lighthouseBackground363.setOrigin(0, 0);

		// lighthouseBackground376
		const lighthouseBackground376 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouseBackground376.setOrigin(0, 0);

		// lighthouseBackground377
		const lighthouseBackground377 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouseBackground377.setOrigin(0, 0);

		// lighthouseBackground388
		const lighthouseBackground388 = this.add.image(900.5, 299.5, "lighthouse", "Shape_38");
		lighthouseBackground388.setOrigin(0, 0);

		// lighthouseBackground398
		const lighthouseBackground398 = this.add.image(920.4, 317.2, "lighthouse", "Shape_39");
		lighthouseBackground398.setOrigin(0, 0);

		// lighthouseBackground404
		const lighthouseBackground404 = this.add.image(931.3, 333.3, "lighthouse", "Shape_40");
		lighthouseBackground404.setOrigin(0, 0);

		// lighthouseBackground4110
		const lighthouseBackground4110 = this.add.image(938.2, 357, "lighthouse", "Shape_41");
		lighthouseBackground4110.setOrigin(0, 0);

		// lighthouseBackground4210
		const lighthouseBackground4210 = this.add.image(957.2, 373.7, "lighthouse", "Shape_42");
		lighthouseBackground4210.setOrigin(0, 0);

		// lighthouseBackground4111
		const lighthouseBackground4111 = this.add.image(969, 397, "lighthouse", "Shape_41");
		lighthouseBackground4111.setOrigin(0, 0);

		// lighthouseBackground306
		const lighthouseBackground306 = this.add.image(960.3, 397.8, "lighthouse", "Shape_30");
		lighthouseBackground306.setOrigin(0, 0);

		// lighthouseBackground2911
		const lighthouseBackground2911 = this.add.image(990.5, 402.6, "lighthouse", "Shape_29");
		lighthouseBackground2911.setOrigin(0, 0);

		// lighthouseBackground399
		const lighthouseBackground399 = this.add.image(989.2, 414, "lighthouse", "Shape_39");
		lighthouseBackground399.setOrigin(0, 0);

		// lighthouseBackground319
		const lighthouseBackground319 = this.add.image(974.6466, 414.3918, "lighthouse", "Shape_31");
		lighthouseBackground319.setOrigin(0, 0);
		lighthouseBackground319.scaleX = 0.9996;
		lighthouseBackground319.scaleY = 0.9996;
		lighthouseBackground319.angle = -6.0141;

		// lighthouseBackground2912
		const lighthouseBackground2912 = this.add.image(1006.1, 419, "lighthouse", "Shape_29");
		lighthouseBackground2912.setOrigin(0, 0);

		// lighthouseBackground328
		const lighthouseBackground328 = this.add.image(992.4, 434.3, "lighthouse", "Shape_32");
		lighthouseBackground328.setOrigin(0, 0);
		lighthouseBackground328.scaleX = 0.9998;
		lighthouseBackground328.scaleY = 0.9998;
		lighthouseBackground328.angle = 3.769;

		// lighthouseBackground389
		const lighthouseBackground389 = this.add.image(1000.9, 430.7, "lighthouse", "Shape_38");
		lighthouseBackground389.setOrigin(0, 0);

		// lighthouseBackground2913
		const lighthouseBackground2913 = this.add.image(927.7, 389, "lighthouse", "Shape_29");
		lighthouseBackground2913.setOrigin(0, 0);

		// lighthouseBackground3810
		const lighthouseBackground3810 = this.add.image(921.3999, 368.5068, "lighthouse", "Shape_38");
		lighthouseBackground3810.setOrigin(0, 0);
		lighthouseBackground3810.angle = 0.5561;

		// lighthouseBackground4112
		const lighthouseBackground4112 = this.add.image(901.7971, 353.8668, "lighthouse", "Shape_41");
		lighthouseBackground4112.setOrigin(0, 0);
		lighthouseBackground4112.scaleX = 0.9995;
		lighthouseBackground4112.scaleY = 0.9995;
		lighthouseBackground4112.angle = -9.5667;

		// lighthouseBackground3910
		const lighthouseBackground3910 = this.add.image(899.04, 329.8662, "lighthouse", "Shape_39");
		lighthouseBackground3910.setOrigin(0, 0);
		lighthouseBackground3910.scaleX = 0.9997;
		lighthouseBackground3910.scaleY = 0.9997;
		lighthouseBackground3910.angle = 6.0616;

		// lighthouseBackground4211
		const lighthouseBackground4211 = this.add.image(972.3856, 427.2325, "lighthouse", "Shape_42");
		lighthouseBackground4211.setOrigin(0, 0);
		lighthouseBackground4211.scaleX = 0.9997;
		lighthouseBackground4211.scaleY = 0.9997;
		lighthouseBackground4211.angle = 4.5418;

		// lighthouseBackground4212
		const lighthouseBackground4212 = this.add.image(886.5571, 314.3854, "lighthouse", "Shape_42");
		lighthouseBackground4212.setOrigin(0, 0);
		lighthouseBackground4212.scaleX = 0.9995;
		lighthouseBackground4212.scaleY = 0.9995;
		lighthouseBackground4212.angle = 8.0153;

		// lighthouseBackground3911
		const lighthouseBackground3911 = this.add.image(956.4, 407.6, "lighthouse", "Shape_39");
		lighthouseBackground3911.setOrigin(0, 0);

		// lighthouseBackground4113
		const lighthouseBackground4113 = this.add.image(937.4, 392.2, "lighthouse", "Shape_41");
		lighthouseBackground4113.setOrigin(0, 0);

		// lighthouseBackground2914
		const lighthouseBackground2914 = this.add.image(906.5, 370.2, "lighthouse", "Shape_29");
		lighthouseBackground2914.setOrigin(0, 0);
		lighthouseBackground2914.scaleX = 1.1973;
		lighthouseBackground2914.scaleY = 0.9651;
		lighthouseBackground2914.angle = 9.1281;

		// lighthouseBackground4213
		const lighthouseBackground4213 = this.add.image(893.2354, 361.4111, "lighthouse", "Shape_42");
		lighthouseBackground4213.setOrigin(0, 0);
		lighthouseBackground4213.scaleX = 0.9991;
		lighthouseBackground4213.scaleY = 0.9458;
		lighthouseBackground4213.angle = 9.757;

		// lighthouseBackground329
		const lighthouseBackground329 = this.add.image(894, 351.2, "lighthouse", "Shape_32");
		lighthouseBackground329.setOrigin(0, 0);
		lighthouseBackground329.scaleX = 0.7943;
		lighthouseBackground329.scaleY = 1.2789;
		lighthouseBackground329.angle = 9.2213;

		// lighthouseBackground4214
		const lighthouseBackground4214 = this.add.image(910.9571, 381.9854, "lighthouse", "Shape_42");
		lighthouseBackground4214.setOrigin(0, 0);
		lighthouseBackground4214.scaleX = 0.9995;
		lighthouseBackground4214.scaleY = 0.9995;
		lighthouseBackground4214.angle = 8.0153;

		// lighthouseBackground364
		const lighthouseBackground364 = this.add.image(941.8, 407, "lighthouse", "Shape_36");
		lighthouseBackground364.setOrigin(0, 0);
		lighthouseBackground364.scaleX = 1.0042;
		lighthouseBackground364.scaleY = 0.9958;
		lighthouseBackground364.angle = 5.2232;

		// lighthouseBackground4215
		const lighthouseBackground4215 = this.add.image(923.8954, 402.9835, "lighthouse", "Shape_42");
		lighthouseBackground4215.setOrigin(0, 0);
		lighthouseBackground4215.scaleX = 0.9999;
		lighthouseBackground4215.scaleY = 0.9999;
		lighthouseBackground4215.angle = 2.5042;

		// lighthouseBackground3110
		const lighthouseBackground3110 = this.add.image(955.9988, 429.6962, "lighthouse", "Shape_31");
		lighthouseBackground3110.setOrigin(0, 0);
		lighthouseBackground3110.scaleX = 1.0096;
		lighthouseBackground3110.scaleY = 0.9899;
		lighthouseBackground3110.angle = 3.9864;

		// lighthouseBackground405
		const lighthouseBackground405 = this.add.image(937.4941, 423.0641, "lighthouse", "Shape_40");
		lighthouseBackground405.setOrigin(0, 0);
		lighthouseBackground405.scaleX = 0.9995;
		lighthouseBackground405.scaleY = 0.9995;
		lighthouseBackground405.angle = -0.8118;

		// lighthouseBackground2915
		const lighthouseBackground2915 = this.add.image(913.4, 403.2, "lighthouse", "Shape_29");
		lighthouseBackground2915.setOrigin(0, 0);
		lighthouseBackground2915.scaleX = 0.9986;
		lighthouseBackground2915.scaleY = 0.9986;
		lighthouseBackground2915.angle = 1.7065;

		// lighthouseBackground378
		const lighthouseBackground378 = this.add.image(891.1, 383.7, "lighthouse", "Shape_37");
		lighthouseBackground378.setOrigin(0, 0);
		lighthouseBackground378.scaleX = 0.9971;
		lighthouseBackground378.scaleY = 0.9029;
		lighthouseBackground378.angle = -4.6916;

		// lighthouseBackground4114
		const lighthouseBackground4114 = this.add.image(889.4, 398.2, "lighthouse", "Shape_41");
		lighthouseBackground4114.setOrigin(0, 0);

		// lighthouseBackground3111
		const lighthouseBackground3111 = this.add.image(890.7, 298.1692, "lighthouse", "Shape_31");
		lighthouseBackground3111.setOrigin(0, 0);
		lighthouseBackground3111.scaleX = 1.0009;
		lighthouseBackground3111.scaleY = 1.1912;
		lighthouseBackground3111.angle = 2.4613;

		// lighthouseBackground2916
		const lighthouseBackground2916 = this.add.image(908.1, 285.4, "lighthouse", "Shape_29");
		lighthouseBackground2916.setOrigin(0, 0);

		// lighthouseBackground3912
		const lighthouseBackground3912 = this.add.image(890.4, 278.4, "lighthouse", "Shape_39");
		lighthouseBackground3912.setOrigin(0, 0);

		// lighthouseBackground4216
		const lighthouseBackground4216 = this.add.image(993.6556, 377.8082, "lighthouse", "Shape_42");
		lighthouseBackground4216.setOrigin(0, 0);
		lighthouseBackground4216.scaleX = 1.0507;
		lighthouseBackground4216.scaleY = 0.9991;
		lighthouseBackground4216.angle = 9.2355;

		// lighthouseBackground3913
		const lighthouseBackground3913 = this.add.image(1013.5781, 397.6, "lighthouse", "Shape_39");
		lighthouseBackground3913.setOrigin(0, 0);
		lighthouseBackground3913.scaleX = 0.7701;

		// lighthouseBackground3210
		const lighthouseBackground3210 = this.add.image(1010.2, 387.5, "lighthouse", "Shape_32");
		lighthouseBackground3210.setOrigin(0, 0);
		lighthouseBackground3210.scaleX = 1.0092;
		lighthouseBackground3210.scaleY = 0.9902;
		lighthouseBackground3210.angle = 1.5648;

		// lighthouseBackground379
		const lighthouseBackground379 = this.add.image(993, 364.6, "lighthouse", "Shape_37");
		lighthouseBackground379.setOrigin(0, 0);
		lighthouseBackground379.scaleY = 0.9385;

		// lighthouseBackground3112
		const lighthouseBackground3112 = this.add.image(981.5, 342.7, "lighthouse", "Shape_31");
		lighthouseBackground3112.setOrigin(0, 0);

		// lighthouseBackground3811
		const lighthouseBackground3811 = this.add.image(958.1, 338.3, "lighthouse", "Shape_38");
		lighthouseBackground3811.setOrigin(0, 0);

		// lighthouseBackground3211
		const lighthouseBackground3211 = this.add.image(966.7, 325.3, "lighthouse", "Shape_32");
		lighthouseBackground3211.setOrigin(0, 0);
		lighthouseBackground3211.scaleX = 1.0093;
		lighthouseBackground3211.scaleY = 0.9908;
		lighthouseBackground3211.angle = 7.7645;

		// lighthouseBackground4217
		const lighthouseBackground4217 = this.add.image(950.6231, 315.5863, "lighthouse", "Shape_42");
		lighthouseBackground4217.setOrigin(0, 0);
		lighthouseBackground4217.scaleX = 0.9994;
		lighthouseBackground4217.scaleY = 0.9994;
		lighthouseBackground4217.angle = 10.7976;

		// lighthouseBackground3113
		const lighthouseBackground3113 = this.add.image(957.2794, 304.2187, "lighthouse", "Shape_31");
		lighthouseBackground3113.setOrigin(0, 0);
		lighthouseBackground3113.scaleX = 1.0073;
		lighthouseBackground3113.scaleY = 0.8771;
		lighthouseBackground3113.angle = 2.7984;

		// lighthouseBackground4115
		const lighthouseBackground4115 = this.add.image(931.0934, 305.9498, "lighthouse", "Shape_41");
		lighthouseBackground4115.setOrigin(0, 0);
		lighthouseBackground4115.scaleX = 0.9992;
		lighthouseBackground4115.scaleY = 0.9992;
		lighthouseBackground4115.angle = -14.5364;

		// lighthouseBackground3914
		const lighthouseBackground3914 = this.add.image(996.2972, 343.4191, "lighthouse", "Shape_39");
		lighthouseBackground3914.setOrigin(0, 0);
		lighthouseBackground3914.scaleX = 0.8934;
		lighthouseBackground3914.scaleY = 0.9997;
		lighthouseBackground3914.angle = -4.3277;

		// lighthouseBackground4116
		const lighthouseBackground4116 = this.add.image(970.1995, 360.9858, "lighthouse", "Shape_41");
		lighthouseBackground4116.setOrigin(0, 0);
		lighthouseBackground4116.scaleX = 0.9998;
		lighthouseBackground4116.scaleY = 0.9998;
		lighthouseBackground4116.angle = -4.0618;

		// lighthouseBackground3812
		const lighthouseBackground3812 = this.add.image(975.7, 320.3, "lighthouse", "Shape_38");
		lighthouseBackground3812.setOrigin(0, 0);

		// lighthouseBackground4117
		const lighthouseBackground4117 = this.add.image(962.7986, 307.4764, "lighthouse", "Shape_41");
		lighthouseBackground4117.setOrigin(0, 0);
		lighthouseBackground4117.scaleY = 0.9978;
		lighthouseBackground4117.angle = -6.7741;

		// lighthouseBackground4118
		const lighthouseBackground4118 = this.add.image(981.4, 449.4, "lighthouse", "Shape_41");
		lighthouseBackground4118.setOrigin(0, 0);

		// lighthouseBackground334
		const lighthouseBackground334 = this.add.image(1003.7, 456.8, "lighthouse", "Shape_33");
		lighthouseBackground334.setOrigin(0, 0);
		lighthouseBackground334.scaleX = 0.9996;
		lighthouseBackground334.scaleY = 0.9996;
		lighthouseBackground334.angle = -6.3115;

		// lighthouseBackground3813
		const lighthouseBackground3813 = this.add.image(951.3962, 442.4704, "lighthouse", "Shape_38");
		lighthouseBackground3813.setOrigin(0, 0);
		lighthouseBackground3813.scaleX = 0.9997;
		lighthouseBackground3813.scaleY = 0.9997;
		lighthouseBackground3813.angle = 5.7748;

		// lighthouseBackground307
		const lighthouseBackground307 = this.add.image(973.9, 449, "lighthouse", "Shape_30");
		lighthouseBackground307.setOrigin(0, 0);

		// lighthouseBackground3814
		const lighthouseBackground3814 = this.add.image(999.8667, 464.4102, "lighthouse", "Shape_38");
		lighthouseBackground3814.setOrigin(0, 0);
		lighthouseBackground3814.scaleX = 0.9986;
		lighthouseBackground3814.scaleY = 0.9986;
		lighthouseBackground3814.angle = 17.4963;

		// lighthouseBackground2917
		const lighthouseBackground2917 = this.add.image(984.7, 464.6, "lighthouse", "Shape_29");
		lighthouseBackground2917.setOrigin(0, 0);
		lighthouseBackground2917.scaleX = 1.1616;
		lighthouseBackground2917.scaleY = 0.9948;
		lighthouseBackground2917.angle = -1.2781;

		// lighthouseBackground2918
		const lighthouseBackground2918 = this.add.image(1020.4, 475.2, "lighthouse", "Shape_29");
		lighthouseBackground2918.setOrigin(0, 0);
		lighthouseBackground2918.scaleX = 0.9994;
		lighthouseBackground2918.scaleY = 0.9994;
		lighthouseBackground2918.angle = 10.2642;

		// lighthouseBackground4218
		const lighthouseBackground4218 = this.add.image(1020.8512, 452.2248, "lighthouse", "Shape_42");
		lighthouseBackground4218.setOrigin(0, 0);
		lighthouseBackground4218.scaleX = 0.9995;
		lighthouseBackground4218.scaleY = 0.9995;
		lighthouseBackground4218.angle = 8.5601;

		// lighthouseBackground3710
		const lighthouseBackground3710 = this.add.image(1023.4, 434.2, "lighthouse", "Shape_37");
		lighthouseBackground3710.setOrigin(0, 0);
		lighthouseBackground3710.scaleY = 0.9692;

		// lighthouseBackground335
		const lighthouseBackground335 = this.add.image(998.4, 327.2, "lighthouse", "Shape_33");
		lighthouseBackground335.setOrigin(0, 0);
		lighthouseBackground335.scaleX = 1.0127;
		lighthouseBackground335.scaleY = 0.9874;
		lighthouseBackground335.angle = -9.0905;

		// lighthouseBackground4219
		const lighthouseBackground4219 = this.add.image(1011.6556, 362.2082, "lighthouse", "Shape_42");
		lighthouseBackground4219.setOrigin(0, 0);
		lighthouseBackground4219.scaleX = 1.0507;
		lighthouseBackground4219.scaleY = 0.9991;
		lighthouseBackground4219.angle = 9.2355;

		// lighthouseBackground3815
		const lighthouseBackground3815 = this.add.image(1017.7998, 414.8159, "lighthouse", "Shape_38");
		lighthouseBackground3815.setOrigin(0, 0);
		lighthouseBackground3815.angle = 1.3046;

		// lighthouseBackground3114
		const lighthouseBackground3114 = this.add.image(1026.0183, 404.7317, "lighthouse", "Shape_31");
		lighthouseBackground3114.setOrigin(0, 0);
		lighthouseBackground3114.scaleX = 1.0064;
		lighthouseBackground3114.scaleY = 0.8764;
		lighthouseBackground3114.angle = -12.9492;

		// lighthouseBackground2919
		const lighthouseBackground2919 = this.add.image(1012, 349.5, "lighthouse", "Shape_29");
		lighthouseBackground2919.setOrigin(0, 0);
		lighthouseBackground2919.scaleX = 1.1611;
		lighthouseBackground2919.scaleY = 0.9944;
		lighthouseBackground2919.angle = 6.523;

		// lighthouseBackground4220
		const lighthouseBackground4220 = this.add.image(920, 282.5, "lighthouse", "Shape_42");
		lighthouseBackground4220.setOrigin(0, 0);

		// lighthouseBackground3115
		const lighthouseBackground3115 = this.add.image(938.2608, 285.997, "lighthouse", "Shape_31");
		lighthouseBackground3115.setOrigin(0, 0);
		lighthouseBackground3115.scaleX = 0.9988;
		lighthouseBackground3115.scaleY = 0.9988;
		lighthouseBackground3115.angle = -2.492;

		// lighthouseBackground2920
		const lighthouseBackground2920 = this.add.image(985.3, 309.4, "lighthouse", "Shape_29");
		lighthouseBackground2920.setOrigin(0, 0);
		lighthouseBackground2920.scaleX = 0.913;
		lighthouseBackground2920.scaleY = 0.913;

		// lighthouseBackground2921
		const lighthouseBackground2921 = this.add.image(974.2, 285.2, "lighthouse", "Shape_29");
		lighthouseBackground2921.setOrigin(0, 0);
		lighthouseBackground2921.scaleX = 1.1604;
		lighthouseBackground2921.scaleY = 1.0262;
		lighthouseBackground2921.angle = 16.5558;

		// lighthouseBackground3816
		const lighthouseBackground3816 = this.add.image(952.6995, 282.2251, "lighthouse", "Shape_38");
		lighthouseBackground3816.setOrigin(0, 0);
		lighthouseBackground3816.scaleX = 0.9999;
		lighthouseBackground3816.scaleY = 0.849;
		lighthouseBackground3816.angle = 2.0578;

		// lighthouseBackground4119
		const lighthouseBackground4119 = this.add.image(866.3991, 296.1814, "lighthouse", "Shape_41");
		lighthouseBackground4119.setOrigin(0, 0);
		lighthouseBackground4119.scaleX = 0.9997;
		lighthouseBackground4119.scaleY = 0.9997;
		lighthouseBackground4119.angle = -5.3267;

		// lighthouseBackground3817
		const lighthouseBackground3817 = this.add.image(1025.4898, 380.4166, "lighthouse", "Shape_38");
		lighthouseBackground3817.setOrigin(0, 0);
		lighthouseBackground3817.scaleX = 0.9994;
		lighthouseBackground3817.scaleY = 0.9994;
		lighthouseBackground3817.angle = 9.5964;

		// lighthouseBackground3212
		const lighthouseBackground3212 = this.add.image(1030.3, 371.3, "lighthouse", "Shape_32");
		lighthouseBackground3212.setOrigin(0, 0);
		lighthouseBackground3212.scaleX = 1.0093;
		lighthouseBackground3212.scaleY = 0.9908;
		lighthouseBackground3212.angle = 7.7645;

		// lighthouseBackground2922
		const lighthouseBackground2922 = this.add.image(924.8, 264.9, "lighthouse", "Shape_29");
		lighthouseBackground2922.setOrigin(0, 0);
		lighthouseBackground2922.scaleX = 1.1605;
		lighthouseBackground2922.scaleY = 0.9939;
		lighthouseBackground2922.angle = 15.5303;

		// lighthouseBackground4120
		const lighthouseBackground4120 = this.add.image(903.2981, 266.173, "lighthouse", "Shape_41");
		lighthouseBackground4120.setOrigin(0, 0);
		lighthouseBackground4120.scaleX = 0.9995;
		lighthouseBackground4120.scaleY = 0.9995;
		lighthouseBackground4120.angle = -7.7725;

		// lighthouseBackground4221
		const lighthouseBackground4221 = this.add.image(1043.8472, 397.304, "lighthouse", "Shape_42");
		lighthouseBackground4221.setOrigin(0, 0);
		lighthouseBackground4221.scaleX = 0.9988;
		lighthouseBackground4221.scaleY = 0.9988;
		lighthouseBackground4221.angle = 15.2583;

		// lighthouseBackground2923
		const lighthouseBackground2923 = this.add.image(1045.7, 388.6, "lighthouse", "Shape_29");
		lighthouseBackground2923.setOrigin(0, 0);

		// lighthouseBackground406
		const lighthouseBackground406 = this.add.image(1015.9012, 323.0985, "lighthouse", "Shape_40");
		lighthouseBackground406.setOrigin(0, 0);
		lighthouseBackground406.scaleX = 1.0939;
		lighthouseBackground406.scaleY = 1.102;
		lighthouseBackground406.angle = -0.5539;

		// lighthouseBackground4222
		const lighthouseBackground4222 = this.add.image(1000.2231, 301.5863, "lighthouse", "Shape_42");
		lighthouseBackground4222.setOrigin(0, 0);
		lighthouseBackground4222.scaleX = 0.9994;
		lighthouseBackground4222.scaleY = 0.9994;
		lighthouseBackground4222.angle = 10.7976;

		// lighthouseBackground3818
		const lighthouseBackground3818 = this.add.image(987.8898, 284.4166, "lighthouse", "Shape_38");
		lighthouseBackground3818.setOrigin(0, 0);
		lighthouseBackground3818.scaleX = 0.9994;
		lighthouseBackground3818.scaleY = 0.9994;
		lighthouseBackground3818.angle = 9.5964;

		// lighthouseBackground3116
		const lighthouseBackground3116 = this.add.image(1015.5192, 306.276, "lighthouse", "Shape_31");
		lighthouseBackground3116.setOrigin(0, 0);
		lighthouseBackground3116.scaleX = 0.9143;
		lighthouseBackground3116.scaleY = 1.5285;
		lighthouseBackground3116.angle = -14.0395;

		// lighthouseBackground3117
		const lighthouseBackground3117 = this.add.image(1008.0265, 292.2055, "lighthouse", "Shape_31");
		lighthouseBackground3117.setOrigin(0, 0);
		lighthouseBackground3117.scaleX = 1.0054;
		lighthouseBackground3117.scaleY = 0.8755;
		lighthouseBackground3117.angle = 5.3214;

		// lighthouseBackground3213
		const lighthouseBackground3213 = this.add.image(991.1, 275.7, "lighthouse", "Shape_32");
		lighthouseBackground3213.setOrigin(0, 0);
		lighthouseBackground3213.scaleX = 1.0093;
		lighthouseBackground3213.scaleY = 0.9908;
		lighthouseBackground3213.angle = 7.7645;

		// lighthouseBackground3819
		const lighthouseBackground3819 = this.add.image(936.1962, 263.6704, "lighthouse", "Shape_38");
		lighthouseBackground3819.setOrigin(0, 0);
		lighthouseBackground3819.scaleX = 0.9997;
		lighthouseBackground3819.scaleY = 0.9997;
		lighthouseBackground3819.angle = 5.7748;

		// lighthouseBackground336
		const lighthouseBackground336 = this.add.image(949.2, 273.5, "lighthouse", "Shape_33");
		lighthouseBackground336.setOrigin(0, 0);
		lighthouseBackground336.scaleX = 1.003;
		lighthouseBackground336.scaleY = 0.9936;
		lighthouseBackground336.angle = -17.1862;

		// lighthouseBackground407
		const lighthouseBackground407 = this.add.image(1032.1, 348.9, "lighthouse", "Shape_40");
		lighthouseBackground407.setOrigin(0, 0);

		// lighthouseBackground3118
		const lighthouseBackground3118 = this.add.image(1035.1797, 329.1041, "lighthouse", "Shape_31");
		lighthouseBackground3118.setOrigin(0, 0);
		lighthouseBackground3118.scaleX = 1.0712;
		lighthouseBackground3118.scaleY = 1.3041;
		lighthouseBackground3118.angle = -8.8118;

		// lighthouseBackground3915
		const lighthouseBackground3915 = this.add.image(1051.4675, 368.7588, "lighthouse", "Shape_39");
		lighthouseBackground3915.setOrigin(0, 0);
		lighthouseBackground3915.scaleX = 0.7693;
		lighthouseBackground3915.scaleY = 0.999;
		lighthouseBackground3915.angle = 9.3233;

		// lighthouseBackground337
		const lighthouseBackground337 = this.add.image(1049.4, 356.1, "lighthouse", "Shape_33");
		lighthouseBackground337.setOrigin(0, 0);
		lighthouseBackground337.scaleX = 0.9998;
		lighthouseBackground337.scaleY = 0.9998;
		lighthouseBackground337.angle = -3.0453;

		// lighthouseBackground3820
		const lighthouseBackground3820 = this.add.image(1056.9, 384.7, "lighthouse", "Shape_38");
		lighthouseBackground3820.setOrigin(0, 0);

		// lighthouseBackground3214
		const lighthouseBackground3214 = this.add.image(1064.8, 375.3, "lighthouse", "Shape_32");
		lighthouseBackground3214.setOrigin(0, 0);
		lighthouseBackground3214.scaleX = 0.9993;
		lighthouseBackground3214.scaleY = 0.9993;
		lighthouseBackground3214.angle = -12.2682;

		// lighthouseBackground2924
		const lighthouseBackground2924 = this.add.image(1080.1, 386.2, "lighthouse", "Shape_29");
		lighthouseBackground2924.setOrigin(0, 0);

		// lighthouseBackground3711
		const lighthouseBackground3711 = this.add.image(1093.1, 404.6, "lighthouse", "Shape_37");
		lighthouseBackground3711.setOrigin(0, 0);
		lighthouseBackground3711.scaleX = 1.0033;
		lighthouseBackground3711.scaleY = 0.8762;
		lighthouseBackground3711.angle = 9.3598;

		// lighthouseBackground4223
		const lighthouseBackground4223 = this.add.image(1101.3962, 408.8665, "lighthouse", "Shape_42");
		lighthouseBackground4223.setOrigin(0, 0);
		lighthouseBackground4223.scaleX = 0.9999;
		lighthouseBackground4223.scaleY = 0.9999;
		lighthouseBackground4223.angle = 2.2722;

		// lighthouseBackground3119
		const lighthouseBackground3119 = this.add.image(878.7, 274.1692, "lighthouse", "Shape_31");
		lighthouseBackground3119.setOrigin(0, 0);
		lighthouseBackground3119.scaleX = 1.0009;
		lighthouseBackground3119.scaleY = 1.1912;
		lighthouseBackground3119.angle = 2.4613;

		// lighthouseBackground3916
		const lighthouseBackground3916 = this.add.image(867.6, 260.4, "lighthouse", "Shape_39");
		lighthouseBackground3916.setOrigin(0, 0);

		// lighthouseBackground3215
		const lighthouseBackground3215 = this.add.image(893.5, 266.9, "lighthouse", "Shape_32");
		lighthouseBackground3215.setOrigin(0, 0);

		// lighthouseBackground3216
		const lighthouseBackground3216 = this.add.image(1104.6, 431.9, "lighthouse", "Shape_32");
		lighthouseBackground3216.setOrigin(0, 0);
		lighthouseBackground3216.scaleX = 1.0092;
		lighthouseBackground3216.scaleY = 0.9902;
		lighthouseBackground3216.angle = 1.5648;

		// lighthouseBackground4224
		const lighthouseBackground4224 = this.add.image(875.6818, 343.0173, "lighthouse", "Shape_42");
		lighthouseBackground4224.setOrigin(0, 0);
		lighthouseBackground4224.scaleX = 1.0505;
		lighthouseBackground4224.scaleY = 0.999;
		lighthouseBackground4224.angle = 6.7332;

		// lighthouseBackground4225
		const lighthouseBackground4225 = this.add.image(982.7603, 475.0206, "lighthouse", "Shape_42");
		lighthouseBackground4225.setOrigin(0, 0);
		lighthouseBackground4225.scaleX = 1.1267;
		lighthouseBackground4225.scaleY = 1.3571;
		lighthouseBackground4225.angle = 9.986;

		// lighthouseBackground3821
		const lighthouseBackground3821 = this.add.image(865.8899, 327.2159, "lighthouse", "Shape_38");
		lighthouseBackground3821.setOrigin(0, 0);
		lighthouseBackground3821.scaleX = 0.9994;
		lighthouseBackground3821.scaleY = 0.9994;
		lighthouseBackground3821.angle = 9.5362;

		// lighthouseBackground343
		const lighthouseBackground343 = this.add.image(888.2, 334.7, "lighthouse", "Shape_34");
		lighthouseBackground343.setOrigin(0, 0);
		lighthouseBackground343.scaleX = 0.9991;
		lighthouseBackground343.scaleY = 0.8846;
		lighthouseBackground343.angle = 14.6163;

		// lighthouseBackground2925
		const lighthouseBackground2925 = this.add.image(871.6, 311.2, "lighthouse", "Shape_29");
		lighthouseBackground2925.setOrigin(0, 0);
		lighthouseBackground2925.scaleX = 1.1561;
		lighthouseBackground2925.scaleY = 1.1406;
		lighthouseBackground2925.angle = 10.2819;

		// lighthouseBackground408
		const lighthouseBackground408 = this.add.image(859.225, 304.6253, "lighthouse", "Shape_40");
		lighthouseBackground408.setOrigin(0, 0);
		lighthouseBackground408.scaleX = 0.8047;
		lighthouseBackground408.scaleY = 1.102;
		lighthouseBackground408.angle = -0.5541;

		// lighthouseBackground4121
		const lighthouseBackground4121 = this.add.image(868.1975, 383.1693, "lighthouse", "Shape_41");
		lighthouseBackground4121.setOrigin(0, 0);
		lighthouseBackground4121.scaleX = 0.9995;
		lighthouseBackground4121.scaleY = 0.9995;
		lighthouseBackground4121.angle = -8.8238;

		// lighthouseBackground2926
		const lighthouseBackground2926 = this.add.image(875.6, 363.1, "lighthouse", "Shape_29");
		lighthouseBackground2926.setOrigin(0, 0);
		lighthouseBackground2926.scaleX = 1.1611;
		lighthouseBackground2926.scaleY = 0.9944;
		lighthouseBackground2926.angle = 6.523;

		// lighthouseBackground409
		const lighthouseBackground409 = this.add.image(857.9104, 361.4109, "lighthouse", "Shape_40");
		lighthouseBackground409.setOrigin(0, 0);
		lighthouseBackground409.scaleX = 0.9595;
		lighthouseBackground409.scaleY = 0.8876;
		lighthouseBackground409.angle = -0.554;

		// lighthouseBackground4226
		const lighthouseBackground4226 = this.add.image(968.7682, 459.1532, "lighthouse", "Shape_42");
		lighthouseBackground4226.setOrigin(0, 0);
		lighthouseBackground4226.scaleX = 0.9983;
		lighthouseBackground4226.scaleY = 0.9983;
		lighthouseBackground4226.angle = 6.2056;

		// lighthouseBackground3712
		const lighthouseBackground3712 = this.add.image(925.6, 424.1, "lighthouse", "Shape_37");
		lighthouseBackground3712.setOrigin(0, 0);
		lighthouseBackground3712.scaleX = 0.7803;
		lighthouseBackground3712.scaleY = 0.7323;
		lighthouseBackground3712.angle = 3.5461;

		// lighthouseBackground2927
		const lighthouseBackground2927 = this.add.image(933.6, 444.5, "lighthouse", "Shape_29");
		lighthouseBackground2927.setOrigin(0, 0);
		lighthouseBackground2927.scaleX = 1.136;
		lighthouseBackground2927.scaleY = 1.1613;
		lighthouseBackground2927.angle = 2.0075;

		// lighthouseBackground338
		const lighthouseBackground338 = this.add.image(998.4, 488.4, "lighthouse", "Shape_33");
		lighthouseBackground338.setOrigin(0, 0);

		// lighthouseBackground4122
		const lighthouseBackground4122 = this.add.image(945.5997, 476.708, "lighthouse", "Shape_41");
		lighthouseBackground4122.setOrigin(0, 0);
		lighthouseBackground4122.scaleX = 0.9994;
		lighthouseBackground4122.scaleY = 0.9994;
		lighthouseBackground4122.angle = 2.2812;

		// lighthouseBackground3120
		const lighthouseBackground3120 = this.add.image(968.3, 482.7341, "lighthouse", "Shape_31");
		lighthouseBackground3120.setOrigin(0, 0);
		lighthouseBackground3120.scaleX = 0.9529;
		lighthouseBackground3120.scaleY = 0.9529;

		// lighthouseBackground2928
		const lighthouseBackground2928 = this.add.image(951.7, 467, "lighthouse", "Shape_29");
		lighthouseBackground2928.setOrigin(0, 0);
		lighthouseBackground2928.scaleX = 0.913;
		lighthouseBackground2928.scaleY = 0.913;

		// lighthouseBackground3713
		const lighthouseBackground3713 = this.add.image(870.5, 393.2, "lighthouse", "Shape_37");
		lighthouseBackground3713.setOrigin(0, 0);
		lighthouseBackground3713.scaleX = 1.0241;
		lighthouseBackground3713.scaleY = 0.8937;
		lighthouseBackground3713.angle = -8.9021;

		// lighthouseBackground43
		const lighthouseBackground43 = this.add.image(857.6, 268.5, "lighthouse", "Shape_43");
		lighthouseBackground43.setOrigin(0, 0);

		// lighthouseBackground282
		const lighthouseBackground282 = this.add.image(873, 272.9, "lighthouse", "Shape_28");
		lighthouseBackground282.setOrigin(0, 0);

		// lighthouseBackground2929
		const lighthouseBackground2929 = this.add.image(1163.7, 447.4, "lighthouse", "Shape_29");
		lighthouseBackground2929.setOrigin(0, 0);

		// lighthouseBackground308
		const lighthouseBackground308 = this.add.image(1179.5, 467, "lighthouse", "Shape_30");
		lighthouseBackground308.setOrigin(0, 0);

		// lighthouseBackground3121
		const lighthouseBackground3121 = this.add.image(1189.5, 485.1, "lighthouse", "Shape_31");
		lighthouseBackground3121.setOrigin(0, 0);

		// lighthouseBackground3217
		const lighthouseBackground3217 = this.add.image(1202.3, 506.5, "lighthouse", "Shape_32");
		lighthouseBackground3217.setOrigin(0, 0);

		// lighthouseBackground339
		const lighthouseBackground339 = this.add.image(1216.4, 525.2, "lighthouse", "Shape_33");
		lighthouseBackground339.setOrigin(0, 0);

		// lighthouseBackground344
		const lighthouseBackground344 = this.add.image(1145.8, 466.8, "lighthouse", "Shape_34");
		lighthouseBackground344.setOrigin(0, 0);

		// lighthouseBackground353
		const lighthouseBackground353 = this.add.image(1156.5, 483.6, "lighthouse", "Shape_35");
		lighthouseBackground353.setOrigin(0, 0);

		// lighthouseBackground365
		const lighthouseBackground365 = this.add.image(1168.6, 497.8, "lighthouse", "Shape_36");
		lighthouseBackground365.setOrigin(0, 0);

		// lighthouseBackground3714
		const lighthouseBackground3714 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouseBackground3714.setOrigin(0, 0);

		// lighthouseBackground3715
		const lighthouseBackground3715 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouseBackground3715.setOrigin(0, 0);

		// lighthouseBackground3822
		const lighthouseBackground3822 = this.add.image(1142.1, 443.5, "lighthouse", "Shape_38");
		lighthouseBackground3822.setOrigin(0, 0);

		// lighthouseBackground3917
		const lighthouseBackground3917 = this.add.image(1162, 461.2, "lighthouse", "Shape_39");
		lighthouseBackground3917.setOrigin(0, 0);

		// lighthouseBackground4010
		const lighthouseBackground4010 = this.add.image(1172.9, 477.3, "lighthouse", "Shape_40");
		lighthouseBackground4010.setOrigin(0, 0);

		// lighthouseBackground4123
		const lighthouseBackground4123 = this.add.image(1179.8, 501, "lighthouse", "Shape_41");
		lighthouseBackground4123.setOrigin(0, 0);

		// lighthouseBackground4227
		const lighthouseBackground4227 = this.add.image(1198.8, 517.7, "lighthouse", "Shape_42");
		lighthouseBackground4227.setOrigin(0, 0);

		// lighthouseBackground4124
		const lighthouseBackground4124 = this.add.image(1210.6, 541, "lighthouse", "Shape_41");
		lighthouseBackground4124.setOrigin(0, 0);

		// lighthouseBackground309
		const lighthouseBackground309 = this.add.image(1201.9, 541.8, "lighthouse", "Shape_30");
		lighthouseBackground309.setOrigin(0, 0);

		// lighthouseBackground2930
		const lighthouseBackground2930 = this.add.image(1232.1, 546.6, "lighthouse", "Shape_29");
		lighthouseBackground2930.setOrigin(0, 0);

		// lighthouseBackground3918
		const lighthouseBackground3918 = this.add.image(1230.8, 558, "lighthouse", "Shape_39");
		lighthouseBackground3918.setOrigin(0, 0);

		// lighthouseBackground3122
		const lighthouseBackground3122 = this.add.image(1216.2466, 558.3918, "lighthouse", "Shape_31");
		lighthouseBackground3122.setOrigin(0, 0);
		lighthouseBackground3122.scaleX = 0.9996;
		lighthouseBackground3122.scaleY = 0.9996;
		lighthouseBackground3122.angle = -6.0141;

		// lighthouseBackground2931
		const lighthouseBackground2931 = this.add.image(1247.7, 563, "lighthouse", "Shape_29");
		lighthouseBackground2931.setOrigin(0, 0);

		// lighthouseBackground3218
		const lighthouseBackground3218 = this.add.image(1234, 578.3, "lighthouse", "Shape_32");
		lighthouseBackground3218.setOrigin(0, 0);
		lighthouseBackground3218.scaleX = 0.9998;
		lighthouseBackground3218.scaleY = 0.9998;
		lighthouseBackground3218.angle = 3.769;

		// lighthouseBackground3823
		const lighthouseBackground3823 = this.add.image(1242.5, 574.7, "lighthouse", "Shape_38");
		lighthouseBackground3823.setOrigin(0, 0);

		// lighthouseBackground2932
		const lighthouseBackground2932 = this.add.image(1169.3, 533, "lighthouse", "Shape_29");
		lighthouseBackground2932.setOrigin(0, 0);

		// lighthouseBackground3824
		const lighthouseBackground3824 = this.add.image(1162.9, 513.1, "lighthouse", "Shape_38");
		lighthouseBackground3824.setOrigin(0, 0);

		// lighthouseBackground4125
		const lighthouseBackground4125 = this.add.image(1143.3971, 497.8668, "lighthouse", "Shape_41");
		lighthouseBackground4125.setOrigin(0, 0);
		lighthouseBackground4125.scaleX = 0.9995;
		lighthouseBackground4125.scaleY = 0.9995;
		lighthouseBackground4125.angle = -9.5667;

		// lighthouseBackground3919
		const lighthouseBackground3919 = this.add.image(1140.64, 473.8662, "lighthouse", "Shape_39");
		lighthouseBackground3919.setOrigin(0, 0);
		lighthouseBackground3919.scaleX = 0.9997;
		lighthouseBackground3919.scaleY = 0.9997;
		lighthouseBackground3919.angle = 6.0616;

		// lighthouseBackground4228
		const lighthouseBackground4228 = this.add.image(1213.9856, 571.2325, "lighthouse", "Shape_42");
		lighthouseBackground4228.setOrigin(0, 0);
		lighthouseBackground4228.scaleX = 0.9997;
		lighthouseBackground4228.scaleY = 0.9997;
		lighthouseBackground4228.angle = 4.5418;

		// lighthouseBackground4229
		const lighthouseBackground4229 = this.add.image(1128.9571, 458.7854, "lighthouse", "Shape_42");
		lighthouseBackground4229.setOrigin(0, 0);
		lighthouseBackground4229.scaleX = 0.9995;
		lighthouseBackground4229.scaleY = 0.9995;
		lighthouseBackground4229.angle = 8.0153;

		// lighthouseBackground3920
		const lighthouseBackground3920 = this.add.image(1198, 551.6, "lighthouse", "Shape_39");
		lighthouseBackground3920.setOrigin(0, 0);

		// lighthouseBackground4126
		const lighthouseBackground4126 = this.add.image(1179, 536.2, "lighthouse", "Shape_41");
		lighthouseBackground4126.setOrigin(0, 0);

		// lighthouseBackground2933
		const lighthouseBackground2933 = this.add.image(1148.7, 516.6, "lighthouse", "Shape_29");
		lighthouseBackground2933.setOrigin(0, 0);
		lighthouseBackground2933.scaleX = 1.1616;
		lighthouseBackground2933.scaleY = 0.9948;
		lighthouseBackground2933.angle = -1.2781;

		// lighthouseBackground3219
		const lighthouseBackground3219 = this.add.image(1136.4, 496.4, "lighthouse", "Shape_32");
		lighthouseBackground3219.setOrigin(0, 0);
		lighthouseBackground3219.scaleX = 0.786;
		lighthouseBackground3219.scaleY = 1.1633;
		lighthouseBackground3219.angle = -0.8643;

		// lighthouseBackground4230
		const lighthouseBackground4230 = this.add.image(1152.5571, 525.9854, "lighthouse", "Shape_42");
		lighthouseBackground4230.setOrigin(0, 0);
		lighthouseBackground4230.scaleX = 0.9995;
		lighthouseBackground4230.scaleY = 0.9995;
		lighthouseBackground4230.angle = 8.0153;

		// lighthouseBackground3220
		const lighthouseBackground3220 = this.add.image(1124.8, 483.1, "lighthouse", "Shape_32");
		lighthouseBackground3220.setOrigin(0, 0);
		lighthouseBackground3220.scaleX = 0.9998;
		lighthouseBackground3220.scaleY = 0.9998;
		lighthouseBackground3220.angle = 3.769;

		// lighthouseBackground366
		const lighthouseBackground366 = this.add.image(1183.4, 550.2, "lighthouse", "Shape_36");
		lighthouseBackground366.setOrigin(0, 0);
		lighthouseBackground366.scaleX = 1.0095;
		lighthouseBackground366.scaleY = 0.9906;
		lighthouseBackground366.angle = 7.8529;

		// lighthouseBackground4231
		const lighthouseBackground4231 = this.add.image(1165.4954, 546.9835, "lighthouse", "Shape_42");
		lighthouseBackground4231.setOrigin(0, 0);
		lighthouseBackground4231.scaleX = 0.9999;
		lighthouseBackground4231.scaleY = 0.9999;
		lighthouseBackground4231.angle = 2.5042;

		// lighthouseBackground3123
		const lighthouseBackground3123 = this.add.image(1197.5988, 573.6962, "lighthouse", "Shape_31");
		lighthouseBackground3123.setOrigin(0, 0);
		lighthouseBackground3123.scaleX = 1.0096;
		lighthouseBackground3123.scaleY = 0.9899;
		lighthouseBackground3123.angle = 3.9864;

		// lighthouseBackground4011
		const lighthouseBackground4011 = this.add.image(1179.0941, 567.0641, "lighthouse", "Shape_40");
		lighthouseBackground4011.setOrigin(0, 0);
		lighthouseBackground4011.scaleX = 0.9995;
		lighthouseBackground4011.scaleY = 0.9995;
		lighthouseBackground4011.angle = -0.8118;

		// lighthouseBackground2934
		const lighthouseBackground2934 = this.add.image(1155, 547.2, "lighthouse", "Shape_29");
		lighthouseBackground2934.setOrigin(0, 0);
		lighthouseBackground2934.scaleX = 0.9986;
		lighthouseBackground2934.scaleY = 0.9986;
		lighthouseBackground2934.angle = 1.7065;

		// lighthouseBackground3716
		const lighthouseBackground3716 = this.add.image(1134.6, 525.6, "lighthouse", "Shape_37");
		lighthouseBackground3716.setOrigin(0, 0);
		lighthouseBackground3716.scaleX = 0.9971;
		lighthouseBackground3716.scaleY = 0.9971;
		lighthouseBackground3716.angle = -4.6916;

		// lighthouseBackground3124
		const lighthouseBackground3124 = this.add.image(1133.5, 445.5, "lighthouse", "Shape_31");
		lighthouseBackground3124.setOrigin(0, 0);

		// lighthouseBackground2935
		const lighthouseBackground2935 = this.add.image(1149.7, 429.4, "lighthouse", "Shape_29");
		lighthouseBackground2935.setOrigin(0, 0);

		// lighthouseBackground3921
		const lighthouseBackground3921 = this.add.image(1131.6, 423.2, "lighthouse", "Shape_39");
		lighthouseBackground3921.setOrigin(0, 0);

		// lighthouseBackground4232
		const lighthouseBackground4232 = this.add.image(1235.4418, 521.8734, "lighthouse", "Shape_42");
		lighthouseBackground4232.setOrigin(0, 0);
		lighthouseBackground4232.scaleX = 0.9991;
		lighthouseBackground4232.scaleY = 0.9991;
		lighthouseBackground4232.angle = 9.235;

		// lighthouseBackground3922
		const lighthouseBackground3922 = this.add.image(1254, 541.6, "lighthouse", "Shape_39");
		lighthouseBackground3922.setOrigin(0, 0);

		// lighthouseBackground3221
		const lighthouseBackground3221 = this.add.image(1251.5, 532.5, "lighthouse", "Shape_32");
		lighthouseBackground3221.setOrigin(0, 0);

		// lighthouseBackground4127
		const lighthouseBackground4127 = this.add.image(1211.7995, 504.9858, "lighthouse", "Shape_41");
		lighthouseBackground4127.setOrigin(0, 0);
		lighthouseBackground4127.scaleX = 0.9998;
		lighthouseBackground4127.scaleY = 0.9998;
		lighthouseBackground4127.angle = -4.0618;

		// lighthouseBackground3717
		const lighthouseBackground3717 = this.add.image(1234.2, 507.8, "lighthouse", "Shape_37");
		lighthouseBackground3717.setOrigin(0, 0);

		// lighthouseBackground3125
		const lighthouseBackground3125 = this.add.image(1223.1, 486.7, "lighthouse", "Shape_31");
		lighthouseBackground3125.setOrigin(0, 0);

		// lighthouseBackground3825
		const lighthouseBackground3825 = this.add.image(1199.7, 482.3, "lighthouse", "Shape_38");
		lighthouseBackground3825.setOrigin(0, 0);

		// lighthouseBackground3222
		const lighthouseBackground3222 = this.add.image(1208.3, 469.3, "lighthouse", "Shape_32");
		lighthouseBackground3222.setOrigin(0, 0);
		lighthouseBackground3222.scaleX = 1.0093;
		lighthouseBackground3222.scaleY = 0.9908;
		lighthouseBackground3222.angle = 7.7645;

		// lighthouseBackground4233
		const lighthouseBackground4233 = this.add.image(1192.2231, 459.5863, "lighthouse", "Shape_42");
		lighthouseBackground4233.setOrigin(0, 0);
		lighthouseBackground4233.scaleX = 0.9994;
		lighthouseBackground4233.scaleY = 0.9994;
		lighthouseBackground4233.angle = 10.7976;

		// lighthouseBackground3126
		const lighthouseBackground3126 = this.add.image(1198.0794, 448.2187, "lighthouse", "Shape_31");
		lighthouseBackground3126.setOrigin(0, 0);
		lighthouseBackground3126.scaleX = 1.0073;
		lighthouseBackground3126.scaleY = 0.8771;
		lighthouseBackground3126.angle = 2.7984;

		// lighthouseBackground4128
		const lighthouseBackground4128 = this.add.image(1172.6934, 449.9498, "lighthouse", "Shape_41");
		lighthouseBackground4128.setOrigin(0, 0);
		lighthouseBackground4128.scaleX = 0.9992;
		lighthouseBackground4128.scaleY = 0.9992;
		lighthouseBackground4128.angle = -14.5364;

		// lighthouseBackground3010
		const lighthouseBackground3010 = this.add.image(1183.9, 432.6, "lighthouse", "Shape_30");
		lighthouseBackground3010.setOrigin(0, 0);

		// lighthouseBackground4012
		const lighthouseBackground4012 = this.add.image(1169.8941, 426.2641, "lighthouse", "Shape_40");
		lighthouseBackground4012.setOrigin(0, 0);
		lighthouseBackground4012.scaleX = 0.9995;
		lighthouseBackground4012.scaleY = 0.9995;
		lighthouseBackground4012.angle = -0.8118;

		// lighthouseBackground3923
		const lighthouseBackground3923 = this.add.image(1239.8972, 487.8191, "lighthouse", "Shape_39");
		lighthouseBackground3923.setOrigin(0, 0);
		lighthouseBackground3923.scaleX = 0.8934;
		lighthouseBackground3923.scaleY = 0.9997;
		lighthouseBackground3923.angle = -4.3277;

		// lighthouseBackground3826
		const lighthouseBackground3826 = this.add.image(1218.9, 463.5, "lighthouse", "Shape_38");
		lighthouseBackground3826.setOrigin(0, 0);

		// lighthouseBackground4129
		const lighthouseBackground4129 = this.add.image(1200.6955, 453.8574, "lighthouse", "Shape_41");
		lighthouseBackground4129.setOrigin(0, 0);
		lighthouseBackground4129.scaleX = 1.0006;
		lighthouseBackground4129.scaleY = 0.9983;
		lighthouseBackground4129.angle = -12.2932;

		// lighthouseBackground3127
		const lighthouseBackground3127 = this.add.image(1225.686, 450.4989, "lighthouse", "Shape_31");
		lighthouseBackground3127.setOrigin(0, 0);
		lighthouseBackground3127.scaleX = 0.9993;
		lighthouseBackground3127.scaleY = 0.9993;
		lighthouseBackground3127.angle = 0.5731;

		// lighthouseBackground4130
		const lighthouseBackground4130 = this.add.image(1223, 593.4, "lighthouse", "Shape_41");
		lighthouseBackground4130.setOrigin(0, 0);

		// lighthouseBackground3310
		const lighthouseBackground3310 = this.add.image(1245.3, 600.8, "lighthouse", "Shape_33");
		lighthouseBackground3310.setOrigin(0, 0);
		lighthouseBackground3310.scaleX = 0.9996;
		lighthouseBackground3310.scaleY = 0.9996;
		lighthouseBackground3310.angle = -6.3115;

		// lighthouseBackground3827
		const lighthouseBackground3827 = this.add.image(1192.9962, 586.4704, "lighthouse", "Shape_38");
		lighthouseBackground3827.setOrigin(0, 0);
		lighthouseBackground3827.scaleX = 0.9997;
		lighthouseBackground3827.scaleY = 0.9997;
		lighthouseBackground3827.angle = 5.7748;

		// lighthouseBackground3011
		const lighthouseBackground3011 = this.add.image(1215.5, 593, "lighthouse", "Shape_30");
		lighthouseBackground3011.setOrigin(0, 0);

		// lighthouseBackground4131
		const lighthouseBackground4131 = this.add.image(1143.4, 564.6, "lighthouse", "Shape_41");
		lighthouseBackground4131.setOrigin(0, 0);

		// lighthouseBackground3828
		const lighthouseBackground3828 = this.add.image(1241.4667, 608.4102, "lighthouse", "Shape_38");
		lighthouseBackground3828.setOrigin(0, 0);
		lighthouseBackground3828.scaleX = 0.9986;
		lighthouseBackground3828.scaleY = 0.9986;
		lighthouseBackground3828.angle = 17.4963;

		// lighthouseBackground2936
		const lighthouseBackground2936 = this.add.image(1227.1, 607.4, "lighthouse", "Shape_29");
		lighthouseBackground2936.setOrigin(0, 0);
		lighthouseBackground2936.scaleX = 1.1616;
		lighthouseBackground2936.scaleY = 0.9948;
		lighthouseBackground2936.angle = -1.2781;

		// lighthouseBackground2937
		const lighthouseBackground2937 = this.add.image(1262, 619.2, "lighthouse", "Shape_29");
		lighthouseBackground2937.setOrigin(0, 0);
		lighthouseBackground2937.scaleX = 0.9994;
		lighthouseBackground2937.scaleY = 0.9994;
		lighthouseBackground2937.angle = 10.2642;

		// lighthouseBackground4234
		const lighthouseBackground4234 = this.add.image(1262.4512, 596.2248, "lighthouse", "Shape_42");
		lighthouseBackground4234.setOrigin(0, 0);
		lighthouseBackground4234.scaleX = 0.9995;
		lighthouseBackground4234.scaleY = 0.9995;
		lighthouseBackground4234.angle = 8.5601;

		// lighthouseBackground4235
		const lighthouseBackground4235 = this.add.image(1276.975, 618.0272, "lighthouse", "Shape_42");
		lighthouseBackground4235.setOrigin(0, 0);
		lighthouseBackground4235.scaleX = 0.9986;
		lighthouseBackground4235.scaleY = 0.9986;
		lighthouseBackground4235.angle = 25.8289;

		// lighthouseBackground3718
		const lighthouseBackground3718 = this.add.image(1263, 577.8, "lighthouse", "Shape_37");
		lighthouseBackground3718.setOrigin(0, 0);

		// lighthouseBackground2938
		const lighthouseBackground2938 = this.add.image(922.1, 303.4, "lighthouse", "Shape_29");
		lighthouseBackground2938.setOrigin(0, 0);

		// lighthouseBackground3012
		const lighthouseBackground3012 = this.add.image(937.9, 323, "lighthouse", "Shape_30");
		lighthouseBackground3012.setOrigin(0, 0);

		// lighthouseBackground3128
		const lighthouseBackground3128 = this.add.image(947.9, 341.1, "lighthouse", "Shape_31");
		lighthouseBackground3128.setOrigin(0, 0);

		// lighthouseBackground3223
		const lighthouseBackground3223 = this.add.image(960.7, 362.5, "lighthouse", "Shape_32");
		lighthouseBackground3223.setOrigin(0, 0);

		// lighthouseBackground3311
		const lighthouseBackground3311 = this.add.image(974.8, 381.2, "lighthouse", "Shape_33");
		lighthouseBackground3311.setOrigin(0, 0);

		// lighthouseBackground345
		const lighthouseBackground345 = this.add.image(904.2, 322.8, "lighthouse", "Shape_34");
		lighthouseBackground345.setOrigin(0, 0);

		// lighthouseBackground354
		const lighthouseBackground354 = this.add.image(914.9, 339.6, "lighthouse", "Shape_35");
		lighthouseBackground354.setOrigin(0, 0);

		// lighthouseBackground367
		const lighthouseBackground367 = this.add.image(927, 353.8, "lighthouse", "Shape_36");
		lighthouseBackground367.setOrigin(0, 0);

		// lighthouseBackground3719
		const lighthouseBackground3719 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouseBackground3719.setOrigin(0, 0);

		// lighthouseBackground3720
		const lighthouseBackground3720 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouseBackground3720.setOrigin(0, 0);

		// lighthouseBackground3829
		const lighthouseBackground3829 = this.add.image(900.5, 299.5, "lighthouse", "Shape_38");
		lighthouseBackground3829.setOrigin(0, 0);

		// lighthouseBackground3924
		const lighthouseBackground3924 = this.add.image(920.4, 317.2, "lighthouse", "Shape_39");
		lighthouseBackground3924.setOrigin(0, 0);

		// lighthouseBackground4013
		const lighthouseBackground4013 = this.add.image(931.3, 333.3, "lighthouse", "Shape_40");
		lighthouseBackground4013.setOrigin(0, 0);

		// lighthouseBackground4132
		const lighthouseBackground4132 = this.add.image(938.2, 357, "lighthouse", "Shape_41");
		lighthouseBackground4132.setOrigin(0, 0);

		// lighthouseBackground4236
		const lighthouseBackground4236 = this.add.image(957.2, 373.7, "lighthouse", "Shape_42");
		lighthouseBackground4236.setOrigin(0, 0);

		// lighthouseBackground4133
		const lighthouseBackground4133 = this.add.image(969, 397, "lighthouse", "Shape_41");
		lighthouseBackground4133.setOrigin(0, 0);

		// lighthouseBackground3013
		const lighthouseBackground3013 = this.add.image(960.3, 397.8, "lighthouse", "Shape_30");
		lighthouseBackground3013.setOrigin(0, 0);

		// lighthouseBackground2939
		const lighthouseBackground2939 = this.add.image(990.5, 402.6, "lighthouse", "Shape_29");
		lighthouseBackground2939.setOrigin(0, 0);

		// lighthouseBackground3925
		const lighthouseBackground3925 = this.add.image(989.2, 414, "lighthouse", "Shape_39");
		lighthouseBackground3925.setOrigin(0, 0);

		// lighthouseBackground3129
		const lighthouseBackground3129 = this.add.image(974.6466, 414.3918, "lighthouse", "Shape_31");
		lighthouseBackground3129.setOrigin(0, 0);
		lighthouseBackground3129.scaleX = 0.9996;
		lighthouseBackground3129.scaleY = 0.9996;
		lighthouseBackground3129.angle = -6.0141;

		// lighthouseBackground2940
		const lighthouseBackground2940 = this.add.image(1006.1, 419, "lighthouse", "Shape_29");
		lighthouseBackground2940.setOrigin(0, 0);

		// lighthouseBackground3224
		const lighthouseBackground3224 = this.add.image(992.4, 434.3, "lighthouse", "Shape_32");
		lighthouseBackground3224.setOrigin(0, 0);
		lighthouseBackground3224.scaleX = 0.9998;
		lighthouseBackground3224.scaleY = 0.9998;
		lighthouseBackground3224.angle = 3.769;

		// lighthouseBackground3830
		const lighthouseBackground3830 = this.add.image(1000.9, 430.7, "lighthouse", "Shape_38");
		lighthouseBackground3830.setOrigin(0, 0);

		// lighthouseBackground2941
		const lighthouseBackground2941 = this.add.image(927.7, 389, "lighthouse", "Shape_29");
		lighthouseBackground2941.setOrigin(0, 0);

		// lighthouseBackground3831
		const lighthouseBackground3831 = this.add.image(921.3999, 368.5068, "lighthouse", "Shape_38");
		lighthouseBackground3831.setOrigin(0, 0);
		lighthouseBackground3831.angle = 0.5561;

		// lighthouseBackground4134
		const lighthouseBackground4134 = this.add.image(901.7971, 353.8668, "lighthouse", "Shape_41");
		lighthouseBackground4134.setOrigin(0, 0);
		lighthouseBackground4134.scaleX = 0.9995;
		lighthouseBackground4134.scaleY = 0.9995;
		lighthouseBackground4134.angle = -9.5667;

		// lighthouseBackground3926
		const lighthouseBackground3926 = this.add.image(899.04, 329.8662, "lighthouse", "Shape_39");
		lighthouseBackground3926.setOrigin(0, 0);
		lighthouseBackground3926.scaleX = 0.9997;
		lighthouseBackground3926.scaleY = 0.9997;
		lighthouseBackground3926.angle = 6.0616;

		// lighthouseBackground4237
		const lighthouseBackground4237 = this.add.image(972.3856, 427.2325, "lighthouse", "Shape_42");
		lighthouseBackground4237.setOrigin(0, 0);
		lighthouseBackground4237.scaleX = 0.9997;
		lighthouseBackground4237.scaleY = 0.9997;
		lighthouseBackground4237.angle = 4.5418;

		// lighthouseBackground4238
		const lighthouseBackground4238 = this.add.image(886.5571, 314.3854, "lighthouse", "Shape_42");
		lighthouseBackground4238.setOrigin(0, 0);
		lighthouseBackground4238.scaleX = 0.9995;
		lighthouseBackground4238.scaleY = 0.9995;
		lighthouseBackground4238.angle = 8.0153;

		// lighthouseBackground3927
		const lighthouseBackground3927 = this.add.image(956.4, 407.6, "lighthouse", "Shape_39");
		lighthouseBackground3927.setOrigin(0, 0);

		// lighthouseBackground4135
		const lighthouseBackground4135 = this.add.image(937.4, 392.2, "lighthouse", "Shape_41");
		lighthouseBackground4135.setOrigin(0, 0);

		// lighthouseBackground2942
		const lighthouseBackground2942 = this.add.image(906.5, 370.2, "lighthouse", "Shape_29");
		lighthouseBackground2942.setOrigin(0, 0);
		lighthouseBackground2942.scaleX = 1.1973;
		lighthouseBackground2942.scaleY = 0.9651;
		lighthouseBackground2942.angle = 9.1281;

		// lighthouseBackground4239
		const lighthouseBackground4239 = this.add.image(893.2354, 361.4111, "lighthouse", "Shape_42");
		lighthouseBackground4239.setOrigin(0, 0);
		lighthouseBackground4239.scaleX = 0.9991;
		lighthouseBackground4239.scaleY = 0.9458;
		lighthouseBackground4239.angle = 9.757;

		// lighthouseBackground3225
		const lighthouseBackground3225 = this.add.image(894, 351.2, "lighthouse", "Shape_32");
		lighthouseBackground3225.setOrigin(0, 0);
		lighthouseBackground3225.scaleX = 0.7943;
		lighthouseBackground3225.scaleY = 1.2789;
		lighthouseBackground3225.angle = 9.2213;

		// lighthouseBackground4240
		const lighthouseBackground4240 = this.add.image(910.9571, 381.9854, "lighthouse", "Shape_42");
		lighthouseBackground4240.setOrigin(0, 0);
		lighthouseBackground4240.scaleX = 0.9995;
		lighthouseBackground4240.scaleY = 0.9995;
		lighthouseBackground4240.angle = 8.0153;

		// lighthouseBackground368
		const lighthouseBackground368 = this.add.image(941.8, 407, "lighthouse", "Shape_36");
		lighthouseBackground368.setOrigin(0, 0);
		lighthouseBackground368.scaleX = 1.0042;
		lighthouseBackground368.scaleY = 0.9958;
		lighthouseBackground368.angle = 5.2232;

		// lighthouseBackground4241
		const lighthouseBackground4241 = this.add.image(923.8954, 402.9835, "lighthouse", "Shape_42");
		lighthouseBackground4241.setOrigin(0, 0);
		lighthouseBackground4241.scaleX = 0.9999;
		lighthouseBackground4241.scaleY = 0.9999;
		lighthouseBackground4241.angle = 2.5042;

		// lighthouseBackground3130
		const lighthouseBackground3130 = this.add.image(955.9988, 429.6962, "lighthouse", "Shape_31");
		lighthouseBackground3130.setOrigin(0, 0);
		lighthouseBackground3130.scaleX = 1.0096;
		lighthouseBackground3130.scaleY = 0.9899;
		lighthouseBackground3130.angle = 3.9864;

		// lighthouseBackground4014
		const lighthouseBackground4014 = this.add.image(937.4941, 423.0641, "lighthouse", "Shape_40");
		lighthouseBackground4014.setOrigin(0, 0);
		lighthouseBackground4014.scaleX = 0.9995;
		lighthouseBackground4014.scaleY = 0.9995;
		lighthouseBackground4014.angle = -0.8118;

		// lighthouseBackground2943
		const lighthouseBackground2943 = this.add.image(913.4, 403.2, "lighthouse", "Shape_29");
		lighthouseBackground2943.setOrigin(0, 0);
		lighthouseBackground2943.scaleX = 0.9986;
		lighthouseBackground2943.scaleY = 0.9986;
		lighthouseBackground2943.angle = 1.7065;

		// lighthouseBackground3721
		const lighthouseBackground3721 = this.add.image(891.1, 383.7, "lighthouse", "Shape_37");
		lighthouseBackground3721.setOrigin(0, 0);
		lighthouseBackground3721.scaleX = 0.9971;
		lighthouseBackground3721.scaleY = 0.9029;
		lighthouseBackground3721.angle = -4.6916;

		// lighthouseBackground4136
		const lighthouseBackground4136 = this.add.image(889.4, 398.2, "lighthouse", "Shape_41");
		lighthouseBackground4136.setOrigin(0, 0);

		// lighthouseBackground3131
		const lighthouseBackground3131 = this.add.image(890.7, 298.1692, "lighthouse", "Shape_31");
		lighthouseBackground3131.setOrigin(0, 0);
		lighthouseBackground3131.scaleX = 1.0009;
		lighthouseBackground3131.scaleY = 1.1912;
		lighthouseBackground3131.angle = 2.4613;

		// lighthouseBackground2944
		const lighthouseBackground2944 = this.add.image(908.1, 285.4, "lighthouse", "Shape_29");
		lighthouseBackground2944.setOrigin(0, 0);

		// lighthouseBackground3928
		const lighthouseBackground3928 = this.add.image(890.4, 278.4, "lighthouse", "Shape_39");
		lighthouseBackground3928.setOrigin(0, 0);

		// lighthouseBackground4242
		const lighthouseBackground4242 = this.add.image(993.6556, 377.8082, "lighthouse", "Shape_42");
		lighthouseBackground4242.setOrigin(0, 0);
		lighthouseBackground4242.scaleX = 1.0507;
		lighthouseBackground4242.scaleY = 0.9991;
		lighthouseBackground4242.angle = 9.2355;

		// lighthouseBackground3929
		const lighthouseBackground3929 = this.add.image(1013.5781, 397.6, "lighthouse", "Shape_39");
		lighthouseBackground3929.setOrigin(0, 0);
		lighthouseBackground3929.scaleX = 0.7701;

		// lighthouseBackground3226
		const lighthouseBackground3226 = this.add.image(1010.2, 387.5, "lighthouse", "Shape_32");
		lighthouseBackground3226.setOrigin(0, 0);
		lighthouseBackground3226.scaleX = 1.0092;
		lighthouseBackground3226.scaleY = 0.9902;
		lighthouseBackground3226.angle = 1.5648;

		// lighthouseBackground3722
		const lighthouseBackground3722 = this.add.image(993, 364.6, "lighthouse", "Shape_37");
		lighthouseBackground3722.setOrigin(0, 0);
		lighthouseBackground3722.scaleY = 0.9385;

		// lighthouseBackground3132
		const lighthouseBackground3132 = this.add.image(981.5, 342.7, "lighthouse", "Shape_31");
		lighthouseBackground3132.setOrigin(0, 0);

		// lighthouseBackground3832
		const lighthouseBackground3832 = this.add.image(958.1, 338.3, "lighthouse", "Shape_38");
		lighthouseBackground3832.setOrigin(0, 0);

		// lighthouseBackground3227
		const lighthouseBackground3227 = this.add.image(966.7, 325.3, "lighthouse", "Shape_32");
		lighthouseBackground3227.setOrigin(0, 0);
		lighthouseBackground3227.scaleX = 1.0093;
		lighthouseBackground3227.scaleY = 0.9908;
		lighthouseBackground3227.angle = 7.7645;

		// lighthouseBackground4243
		const lighthouseBackground4243 = this.add.image(950.6231, 315.5863, "lighthouse", "Shape_42");
		lighthouseBackground4243.setOrigin(0, 0);
		lighthouseBackground4243.scaleX = 0.9994;
		lighthouseBackground4243.scaleY = 0.9994;
		lighthouseBackground4243.angle = 10.7976;

		// lighthouseBackground3133
		const lighthouseBackground3133 = this.add.image(957.2794, 304.2187, "lighthouse", "Shape_31");
		lighthouseBackground3133.setOrigin(0, 0);
		lighthouseBackground3133.scaleX = 1.0073;
		lighthouseBackground3133.scaleY = 0.8771;
		lighthouseBackground3133.angle = 2.7984;

		// lighthouseBackground4137
		const lighthouseBackground4137 = this.add.image(931.0934, 305.9498, "lighthouse", "Shape_41");
		lighthouseBackground4137.setOrigin(0, 0);
		lighthouseBackground4137.scaleX = 0.9992;
		lighthouseBackground4137.scaleY = 0.9992;
		lighthouseBackground4137.angle = -14.5364;

		// lighthouseBackground3930
		const lighthouseBackground3930 = this.add.image(996.2972, 343.4191, "lighthouse", "Shape_39");
		lighthouseBackground3930.setOrigin(0, 0);
		lighthouseBackground3930.scaleX = 0.8934;
		lighthouseBackground3930.scaleY = 0.9997;
		lighthouseBackground3930.angle = -4.3277;

		// lighthouseBackground4138
		const lighthouseBackground4138 = this.add.image(970.1995, 360.9858, "lighthouse", "Shape_41");
		lighthouseBackground4138.setOrigin(0, 0);
		lighthouseBackground4138.scaleX = 0.9998;
		lighthouseBackground4138.scaleY = 0.9998;
		lighthouseBackground4138.angle = -4.0618;

		// lighthouseBackground3833
		const lighthouseBackground3833 = this.add.image(975.7, 320.3, "lighthouse", "Shape_38");
		lighthouseBackground3833.setOrigin(0, 0);

		// lighthouseBackground4139
		const lighthouseBackground4139 = this.add.image(962.7986, 307.4764, "lighthouse", "Shape_41");
		lighthouseBackground4139.setOrigin(0, 0);
		lighthouseBackground4139.scaleY = 0.9978;
		lighthouseBackground4139.angle = -6.7741;

		// lighthouseBackground4140
		const lighthouseBackground4140 = this.add.image(981.4, 449.4, "lighthouse", "Shape_41");
		lighthouseBackground4140.setOrigin(0, 0);

		// lighthouseBackground3312
		const lighthouseBackground3312 = this.add.image(1003.7, 456.8, "lighthouse", "Shape_33");
		lighthouseBackground3312.setOrigin(0, 0);
		lighthouseBackground3312.scaleX = 0.9996;
		lighthouseBackground3312.scaleY = 0.9996;
		lighthouseBackground3312.angle = -6.3115;

		// lighthouseBackground3834
		const lighthouseBackground3834 = this.add.image(951.3962, 442.4704, "lighthouse", "Shape_38");
		lighthouseBackground3834.setOrigin(0, 0);
		lighthouseBackground3834.scaleX = 0.9997;
		lighthouseBackground3834.scaleY = 0.9997;
		lighthouseBackground3834.angle = 5.7748;

		// lighthouseBackground3014
		const lighthouseBackground3014 = this.add.image(973.9, 449, "lighthouse", "Shape_30");
		lighthouseBackground3014.setOrigin(0, 0);

		// lighthouseBackground3835
		const lighthouseBackground3835 = this.add.image(999.8667, 464.4102, "lighthouse", "Shape_38");
		lighthouseBackground3835.setOrigin(0, 0);
		lighthouseBackground3835.scaleX = 0.9986;
		lighthouseBackground3835.scaleY = 0.9986;
		lighthouseBackground3835.angle = 17.4963;

		// lighthouseBackground2945
		const lighthouseBackground2945 = this.add.image(984.7, 464.6, "lighthouse", "Shape_29");
		lighthouseBackground2945.setOrigin(0, 0);
		lighthouseBackground2945.scaleX = 1.1616;
		lighthouseBackground2945.scaleY = 0.9948;
		lighthouseBackground2945.angle = -1.2781;

		// lighthouseBackground2946
		const lighthouseBackground2946 = this.add.image(1020.4, 475.2, "lighthouse", "Shape_29");
		lighthouseBackground2946.setOrigin(0, 0);
		lighthouseBackground2946.scaleX = 0.9994;
		lighthouseBackground2946.scaleY = 0.9994;
		lighthouseBackground2946.angle = 10.2642;

		// lighthouseBackground4244
		const lighthouseBackground4244 = this.add.image(1020.8512, 452.2248, "lighthouse", "Shape_42");
		lighthouseBackground4244.setOrigin(0, 0);
		lighthouseBackground4244.scaleX = 0.9995;
		lighthouseBackground4244.scaleY = 0.9995;
		lighthouseBackground4244.angle = 8.5601;

		// lighthouseBackground3723
		const lighthouseBackground3723 = this.add.image(1023.4, 434.2, "lighthouse", "Shape_37");
		lighthouseBackground3723.setOrigin(0, 0);
		lighthouseBackground3723.scaleY = 0.9692;

		// lighthouseBackground3313
		const lighthouseBackground3313 = this.add.image(998.4, 327.2, "lighthouse", "Shape_33");
		lighthouseBackground3313.setOrigin(0, 0);
		lighthouseBackground3313.scaleX = 1.0127;
		lighthouseBackground3313.scaleY = 0.9874;
		lighthouseBackground3313.angle = -9.0905;

		// lighthouseBackground4245
		const lighthouseBackground4245 = this.add.image(1011.6556, 362.2082, "lighthouse", "Shape_42");
		lighthouseBackground4245.setOrigin(0, 0);
		lighthouseBackground4245.scaleX = 1.0507;
		lighthouseBackground4245.scaleY = 0.9991;
		lighthouseBackground4245.angle = 9.2355;

		// lighthouseBackground3836
		const lighthouseBackground3836 = this.add.image(1017.7998, 414.8159, "lighthouse", "Shape_38");
		lighthouseBackground3836.setOrigin(0, 0);
		lighthouseBackground3836.angle = 1.3046;

		// lighthouseBackground3134
		const lighthouseBackground3134 = this.add.image(1026.0183, 404.7317, "lighthouse", "Shape_31");
		lighthouseBackground3134.setOrigin(0, 0);
		lighthouseBackground3134.scaleX = 1.0064;
		lighthouseBackground3134.scaleY = 0.8764;
		lighthouseBackground3134.angle = -12.9492;

		// lighthouseBackground2947
		const lighthouseBackground2947 = this.add.image(1012, 349.5, "lighthouse", "Shape_29");
		lighthouseBackground2947.setOrigin(0, 0);
		lighthouseBackground2947.scaleX = 1.1611;
		lighthouseBackground2947.scaleY = 0.9944;
		lighthouseBackground2947.angle = 6.523;

		// lighthouseBackground4246
		const lighthouseBackground4246 = this.add.image(920, 282.5, "lighthouse", "Shape_42");
		lighthouseBackground4246.setOrigin(0, 0);

		// lighthouseBackground3135
		const lighthouseBackground3135 = this.add.image(938.2608, 285.997, "lighthouse", "Shape_31");
		lighthouseBackground3135.setOrigin(0, 0);
		lighthouseBackground3135.scaleX = 0.9988;
		lighthouseBackground3135.scaleY = 0.9988;
		lighthouseBackground3135.angle = -2.492;

		// lighthouseBackground2948
		const lighthouseBackground2948 = this.add.image(985.3, 309.4, "lighthouse", "Shape_29");
		lighthouseBackground2948.setOrigin(0, 0);
		lighthouseBackground2948.scaleX = 0.913;
		lighthouseBackground2948.scaleY = 0.913;

		// lighthouseBackground2949
		const lighthouseBackground2949 = this.add.image(974.2, 285.2, "lighthouse", "Shape_29");
		lighthouseBackground2949.setOrigin(0, 0);
		lighthouseBackground2949.scaleX = 1.1604;
		lighthouseBackground2949.scaleY = 1.0262;
		lighthouseBackground2949.angle = 16.5558;

		// lighthouseBackground3837
		const lighthouseBackground3837 = this.add.image(952.6995, 282.2251, "lighthouse", "Shape_38");
		lighthouseBackground3837.setOrigin(0, 0);
		lighthouseBackground3837.scaleX = 0.9999;
		lighthouseBackground3837.scaleY = 0.849;
		lighthouseBackground3837.angle = 2.0578;

		// lighthouseBackground4141
		const lighthouseBackground4141 = this.add.image(866.3991, 296.1814, "lighthouse", "Shape_41");
		lighthouseBackground4141.setOrigin(0, 0);
		lighthouseBackground4141.scaleX = 0.9997;
		lighthouseBackground4141.scaleY = 0.9997;
		lighthouseBackground4141.angle = -5.3267;

		// lighthouseBackground3838
		const lighthouseBackground3838 = this.add.image(1025.4898, 380.4166, "lighthouse", "Shape_38");
		lighthouseBackground3838.setOrigin(0, 0);
		lighthouseBackground3838.scaleX = 0.9994;
		lighthouseBackground3838.scaleY = 0.9994;
		lighthouseBackground3838.angle = 9.5964;

		// lighthouseBackground3228
		const lighthouseBackground3228 = this.add.image(1030.3, 371.3, "lighthouse", "Shape_32");
		lighthouseBackground3228.setOrigin(0, 0);
		lighthouseBackground3228.scaleX = 1.0093;
		lighthouseBackground3228.scaleY = 0.9908;
		lighthouseBackground3228.angle = 7.7645;

		// lighthouseBackground2950
		const lighthouseBackground2950 = this.add.image(924.8, 264.9, "lighthouse", "Shape_29");
		lighthouseBackground2950.setOrigin(0, 0);
		lighthouseBackground2950.scaleX = 1.1605;
		lighthouseBackground2950.scaleY = 0.9939;
		lighthouseBackground2950.angle = 15.5303;

		// lighthouseBackground4142
		const lighthouseBackground4142 = this.add.image(903.2981, 266.173, "lighthouse", "Shape_41");
		lighthouseBackground4142.setOrigin(0, 0);
		lighthouseBackground4142.scaleX = 0.9995;
		lighthouseBackground4142.scaleY = 0.9995;
		lighthouseBackground4142.angle = -7.7725;

		// lighthouseBackground4247
		const lighthouseBackground4247 = this.add.image(1043.8472, 397.304, "lighthouse", "Shape_42");
		lighthouseBackground4247.setOrigin(0, 0);
		lighthouseBackground4247.scaleX = 0.9988;
		lighthouseBackground4247.scaleY = 0.9988;
		lighthouseBackground4247.angle = 15.2583;

		// lighthouseBackground2951
		const lighthouseBackground2951 = this.add.image(1045.7, 388.6, "lighthouse", "Shape_29");
		lighthouseBackground2951.setOrigin(0, 0);

		// lighthouseBackground4015
		const lighthouseBackground4015 = this.add.image(1015.9012, 323.0985, "lighthouse", "Shape_40");
		lighthouseBackground4015.setOrigin(0, 0);
		lighthouseBackground4015.scaleX = 1.0939;
		lighthouseBackground4015.scaleY = 1.102;
		lighthouseBackground4015.angle = -0.5539;

		// lighthouseBackground4248
		const lighthouseBackground4248 = this.add.image(1000.2231, 301.5863, "lighthouse", "Shape_42");
		lighthouseBackground4248.setOrigin(0, 0);
		lighthouseBackground4248.scaleX = 0.9994;
		lighthouseBackground4248.scaleY = 0.9994;
		lighthouseBackground4248.angle = 10.7976;

		// lighthouseBackground3839
		const lighthouseBackground3839 = this.add.image(987.8898, 284.4166, "lighthouse", "Shape_38");
		lighthouseBackground3839.setOrigin(0, 0);
		lighthouseBackground3839.scaleX = 0.9994;
		lighthouseBackground3839.scaleY = 0.9994;
		lighthouseBackground3839.angle = 9.5964;

		// lighthouseBackground3136
		const lighthouseBackground3136 = this.add.image(1015.5192, 306.276, "lighthouse", "Shape_31");
		lighthouseBackground3136.setOrigin(0, 0);
		lighthouseBackground3136.scaleX = 0.9143;
		lighthouseBackground3136.scaleY = 1.5285;
		lighthouseBackground3136.angle = -14.0395;

		// lighthouseBackground3137
		const lighthouseBackground3137 = this.add.image(1008.0265, 292.2055, "lighthouse", "Shape_31");
		lighthouseBackground3137.setOrigin(0, 0);
		lighthouseBackground3137.scaleX = 1.0054;
		lighthouseBackground3137.scaleY = 0.8755;
		lighthouseBackground3137.angle = 5.3214;

		// lighthouseBackground3229
		const lighthouseBackground3229 = this.add.image(991.1, 275.7, "lighthouse", "Shape_32");
		lighthouseBackground3229.setOrigin(0, 0);
		lighthouseBackground3229.scaleX = 1.0093;
		lighthouseBackground3229.scaleY = 0.9908;
		lighthouseBackground3229.angle = 7.7645;

		// lighthouseBackground3840
		const lighthouseBackground3840 = this.add.image(936.1962, 263.6704, "lighthouse", "Shape_38");
		lighthouseBackground3840.setOrigin(0, 0);
		lighthouseBackground3840.scaleX = 0.9997;
		lighthouseBackground3840.scaleY = 0.9997;
		lighthouseBackground3840.angle = 5.7748;

		// lighthouseBackground3314
		const lighthouseBackground3314 = this.add.image(949.2, 273.5, "lighthouse", "Shape_33");
		lighthouseBackground3314.setOrigin(0, 0);
		lighthouseBackground3314.scaleX = 1.003;
		lighthouseBackground3314.scaleY = 0.9936;
		lighthouseBackground3314.angle = -17.1862;

		// lighthouseBackground4016
		const lighthouseBackground4016 = this.add.image(1032.1, 348.9, "lighthouse", "Shape_40");
		lighthouseBackground4016.setOrigin(0, 0);

		// lighthouseBackground3138
		const lighthouseBackground3138 = this.add.image(1035.1797, 329.1041, "lighthouse", "Shape_31");
		lighthouseBackground3138.setOrigin(0, 0);
		lighthouseBackground3138.scaleX = 1.0712;
		lighthouseBackground3138.scaleY = 1.3041;
		lighthouseBackground3138.angle = -8.8118;

		// lighthouseBackground3931
		const lighthouseBackground3931 = this.add.image(1051.4675, 368.7588, "lighthouse", "Shape_39");
		lighthouseBackground3931.setOrigin(0, 0);
		lighthouseBackground3931.scaleX = 0.7693;
		lighthouseBackground3931.scaleY = 0.999;
		lighthouseBackground3931.angle = 9.3233;

		// lighthouseBackground3315
		const lighthouseBackground3315 = this.add.image(1049.4, 356.1, "lighthouse", "Shape_33");
		lighthouseBackground3315.setOrigin(0, 0);
		lighthouseBackground3315.scaleX = 0.9998;
		lighthouseBackground3315.scaleY = 0.9998;
		lighthouseBackground3315.angle = -3.0453;

		// lighthouseBackground3841
		const lighthouseBackground3841 = this.add.image(1056.9, 384.7, "lighthouse", "Shape_38");
		lighthouseBackground3841.setOrigin(0, 0);

		// lighthouseBackground3230
		const lighthouseBackground3230 = this.add.image(1064.8, 375.3, "lighthouse", "Shape_32");
		lighthouseBackground3230.setOrigin(0, 0);
		lighthouseBackground3230.scaleX = 0.9993;
		lighthouseBackground3230.scaleY = 0.9993;
		lighthouseBackground3230.angle = -12.2682;

		// lighthouseBackground2952
		const lighthouseBackground2952 = this.add.image(1080.1, 386.2, "lighthouse", "Shape_29");
		lighthouseBackground2952.setOrigin(0, 0);

		// lighthouseBackground3724
		const lighthouseBackground3724 = this.add.image(1093.1, 404.6, "lighthouse", "Shape_37");
		lighthouseBackground3724.setOrigin(0, 0);
		lighthouseBackground3724.scaleX = 1.0033;
		lighthouseBackground3724.scaleY = 0.8762;
		lighthouseBackground3724.angle = 9.3598;

		// lighthouseBackground4249
		const lighthouseBackground4249 = this.add.image(1101.3962, 408.8665, "lighthouse", "Shape_42");
		lighthouseBackground4249.setOrigin(0, 0);
		lighthouseBackground4249.scaleX = 0.9999;
		lighthouseBackground4249.scaleY = 0.9999;
		lighthouseBackground4249.angle = 2.2722;

		// lighthouseBackground3139
		const lighthouseBackground3139 = this.add.image(878.7, 274.1692, "lighthouse", "Shape_31");
		lighthouseBackground3139.setOrigin(0, 0);
		lighthouseBackground3139.scaleX = 1.0009;
		lighthouseBackground3139.scaleY = 1.1912;
		lighthouseBackground3139.angle = 2.4613;

		// lighthouseBackground3932
		const lighthouseBackground3932 = this.add.image(867.6, 260.4, "lighthouse", "Shape_39");
		lighthouseBackground3932.setOrigin(0, 0);

		// lighthouseBackground3231
		const lighthouseBackground3231 = this.add.image(893.5, 266.9, "lighthouse", "Shape_32");
		lighthouseBackground3231.setOrigin(0, 0);

		// lighthouseBackground3232
		const lighthouseBackground3232 = this.add.image(1104.6, 431.9, "lighthouse", "Shape_32");
		lighthouseBackground3232.setOrigin(0, 0);
		lighthouseBackground3232.scaleX = 1.0092;
		lighthouseBackground3232.scaleY = 0.9902;
		lighthouseBackground3232.angle = 1.5648;

		// lighthouseBackground4250
		const lighthouseBackground4250 = this.add.image(875.6818, 343.0173, "lighthouse", "Shape_42");
		lighthouseBackground4250.setOrigin(0, 0);
		lighthouseBackground4250.scaleX = 1.0505;
		lighthouseBackground4250.scaleY = 0.999;
		lighthouseBackground4250.angle = 6.7332;

		// lighthouseBackground4251
		const lighthouseBackground4251 = this.add.image(982.7603, 475.0206, "lighthouse", "Shape_42");
		lighthouseBackground4251.setOrigin(0, 0);
		lighthouseBackground4251.scaleX = 1.1267;
		lighthouseBackground4251.scaleY = 1.3571;
		lighthouseBackground4251.angle = 9.986;

		// lighthouseBackground3842
		const lighthouseBackground3842 = this.add.image(865.8899, 327.2159, "lighthouse", "Shape_38");
		lighthouseBackground3842.setOrigin(0, 0);
		lighthouseBackground3842.scaleX = 0.9994;
		lighthouseBackground3842.scaleY = 0.9994;
		lighthouseBackground3842.angle = 9.5362;

		// lighthouseBackground346
		const lighthouseBackground346 = this.add.image(888.2, 334.7, "lighthouse", "Shape_34");
		lighthouseBackground346.setOrigin(0, 0);
		lighthouseBackground346.scaleX = 0.9991;
		lighthouseBackground346.scaleY = 0.8846;
		lighthouseBackground346.angle = 14.6163;

		// lighthouseBackground2953
		const lighthouseBackground2953 = this.add.image(871.6, 311.2, "lighthouse", "Shape_29");
		lighthouseBackground2953.setOrigin(0, 0);
		lighthouseBackground2953.scaleX = 1.1561;
		lighthouseBackground2953.scaleY = 1.1406;
		lighthouseBackground2953.angle = 10.2819;

		// lighthouseBackground4017
		const lighthouseBackground4017 = this.add.image(859.225, 304.6253, "lighthouse", "Shape_40");
		lighthouseBackground4017.setOrigin(0, 0);
		lighthouseBackground4017.scaleX = 0.8047;
		lighthouseBackground4017.scaleY = 1.102;
		lighthouseBackground4017.angle = -0.5541;

		// lighthouseBackground4143
		const lighthouseBackground4143 = this.add.image(868.1975, 383.1693, "lighthouse", "Shape_41");
		lighthouseBackground4143.setOrigin(0, 0);
		lighthouseBackground4143.scaleX = 0.9995;
		lighthouseBackground4143.scaleY = 0.9995;
		lighthouseBackground4143.angle = -8.8238;

		// lighthouseBackground2954
		const lighthouseBackground2954 = this.add.image(875.6, 363.1, "lighthouse", "Shape_29");
		lighthouseBackground2954.setOrigin(0, 0);
		lighthouseBackground2954.scaleX = 1.1611;
		lighthouseBackground2954.scaleY = 0.9944;
		lighthouseBackground2954.angle = 6.523;

		// lighthouseBackground4018
		const lighthouseBackground4018 = this.add.image(857.9104, 361.4109, "lighthouse", "Shape_40");
		lighthouseBackground4018.setOrigin(0, 0);
		lighthouseBackground4018.scaleX = 0.9595;
		lighthouseBackground4018.scaleY = 0.8876;
		lighthouseBackground4018.angle = -0.554;

		// lighthouseBackground4252
		const lighthouseBackground4252 = this.add.image(968.7682, 459.1532, "lighthouse", "Shape_42");
		lighthouseBackground4252.setOrigin(0, 0);
		lighthouseBackground4252.scaleX = 0.9983;
		lighthouseBackground4252.scaleY = 0.9983;
		lighthouseBackground4252.angle = 6.2056;

		// lighthouseBackground3725
		const lighthouseBackground3725 = this.add.image(925.6, 424.1, "lighthouse", "Shape_37");
		lighthouseBackground3725.setOrigin(0, 0);
		lighthouseBackground3725.scaleX = 0.7803;
		lighthouseBackground3725.scaleY = 0.7323;
		lighthouseBackground3725.angle = 3.5461;

		// lighthouseBackground2955
		const lighthouseBackground2955 = this.add.image(933.6, 444.5, "lighthouse", "Shape_29");
		lighthouseBackground2955.setOrigin(0, 0);
		lighthouseBackground2955.scaleX = 1.136;
		lighthouseBackground2955.scaleY = 1.1613;
		lighthouseBackground2955.angle = 2.0075;

		// lighthouseBackground3316
		const lighthouseBackground3316 = this.add.image(998.4, 488.4, "lighthouse", "Shape_33");
		lighthouseBackground3316.setOrigin(0, 0);

		// lighthouseBackground4144
		const lighthouseBackground4144 = this.add.image(945.5997, 476.708, "lighthouse", "Shape_41");
		lighthouseBackground4144.setOrigin(0, 0);
		lighthouseBackground4144.scaleX = 0.9994;
		lighthouseBackground4144.scaleY = 0.9994;
		lighthouseBackground4144.angle = 2.2812;

		// lighthouseBackground3140
		const lighthouseBackground3140 = this.add.image(968.3, 482.7341, "lighthouse", "Shape_31");
		lighthouseBackground3140.setOrigin(0, 0);
		lighthouseBackground3140.scaleX = 0.9529;
		lighthouseBackground3140.scaleY = 0.9529;

		// lighthouseBackground2956
		const lighthouseBackground2956 = this.add.image(951.7, 467, "lighthouse", "Shape_29");
		lighthouseBackground2956.setOrigin(0, 0);
		lighthouseBackground2956.scaleX = 0.913;
		lighthouseBackground2956.scaleY = 0.913;

		// lighthouseBackground3726
		const lighthouseBackground3726 = this.add.image(870.5, 393.2, "lighthouse", "Shape_37");
		lighthouseBackground3726.setOrigin(0, 0);
		lighthouseBackground3726.scaleX = 1.0241;
		lighthouseBackground3726.scaleY = 0.8937;
		lighthouseBackground3726.angle = -8.9021;

		// lighthouseBackground432
		const lighthouseBackground432 = this.add.image(857.6, 268.5, "lighthouse", "Shape_43");
		lighthouseBackground432.setOrigin(0, 0);

		// lighthouseBackground65
		const lighthouseBackground65 = this.add.image(228.8454, -9.2, "lighthouse", "DefineSprite_65");
		lighthouseBackground65.setOrigin(0, 0);
		lighthouseBackground65.visible = false;

		// lighthouseBackground6548
		const lighthouseBackground6548 = this.add.sprite(228.8454, -9.2, "lighthouse", "DefineSprite_48/DefineSprite_48_0001");
		lighthouseBackground6548.setOrigin(0, 0);

		// lighthouseBackground66
		const lighthouseBackground66 = this.add.image(-21.5, -16.2, "lighthouse", "Shape_66");
		lighthouseBackground66.setOrigin(0, 0);

		// lighthouseBackground67
		const lighthouseBackground67 = this.add.image(1479.6, 564.3, "lighthouse", "Shape_67");
		lighthouseBackground67.setOrigin(0, 0);
		lighthouseBackground67.scaleX = 1.3133;
		lighthouseBackground67.scaleY = 0.9996;
		lighthouseBackground67.angle = 6.0654;

		// lighthouseBackground68
		const lighthouseBackground68 = this.add.image(1462.5, 507.8, "lighthouse", "Shape_68");
		lighthouseBackground68.setOrigin(0, 0);
		lighthouseBackground68.scaleX = 0.7998;
		lighthouseBackground68.scaleY = 1.2686;
		lighthouseBackground68.angle = 0.5017;

		// lighthouseBackground69
		const lighthouseBackground69 = this.add.image(1445.4, 454.8, "lighthouse", "Shape_69");
		lighthouseBackground69.setOrigin(0, 0);
		lighthouseBackground69.scaleX = 0.7895;
		lighthouseBackground69.scaleY = 0.8889;

		// lighthouseBackground70
		const lighthouseBackground70 = this.add.image(1426.3, 402.5, "lighthouse", "Shape_70");
		lighthouseBackground70.setOrigin(0, 0);
		lighthouseBackground70.scaleY = 0.8893;

		// lighthouseBackground692
		const lighthouseBackground692 = this.add.image(1412.6, 358.8, "lighthouse", "Shape_69");
		lighthouseBackground692.setOrigin(0, 0);
		lighthouseBackground692.scaleX = 0.6812;
		lighthouseBackground692.scaleY = 0.7247;

		// lighthouseBackground71
		const lighthouseBackground71 = this.add.image(1381.6, 318.7, "lighthouse", "Shape_71");
		lighthouseBackground71.setOrigin(0, 0);
		lighthouseBackground71.scaleX = 0.8904;
		lighthouseBackground71.scaleY = 0.6324;

		// lighthouseBackground682
		const lighthouseBackground682 = this.add.image(1350.4, 307.2, "lighthouse", "Shape_68");
		lighthouseBackground682.setOrigin(0, 0);
		lighthouseBackground682.scaleX = 0.6923;
		lighthouseBackground682.scaleY = 0.7015;

		// lighthouseBackground702
		const lighthouseBackground702 = this.add.image(1312.2, 299.5, "lighthouse", "Shape_70");
		lighthouseBackground702.setOrigin(0, 0);
		lighthouseBackground702.scaleX = 1.0051;
		lighthouseBackground702.scaleY = 0.5561;

		// lighthouseBackground672
		const lighthouseBackground672 = this.add.image(1277.8, 298.8, "lighthouse", "Shape_67");
		lighthouseBackground672.setOrigin(0, 0);
		lighthouseBackground672.scaleX = 1.332;
		lighthouseBackground672.scaleY = 0.45;

		// lighthouseBackground693
		const lighthouseBackground693 = this.add.image(1249, 295.8, "lighthouse", "Shape_69");
		lighthouseBackground693.setOrigin(0, 0);
		lighthouseBackground693.scaleX = 0.7809;
		lighthouseBackground693.scaleY = 0.4477;
		lighthouseBackground693.angle = 0.5206;

		// lighthouseBackground683
		const lighthouseBackground683 = this.add.image(1229.3, 267.4, "lighthouse", "Shape_68");
		lighthouseBackground683.setOrigin(0, 0);
		lighthouseBackground683.scaleX = 0.6716;
		lighthouseBackground683.scaleY = 0.6716;

		// lighthouseBackground703
		const lighthouseBackground703 = this.add.image(1206.7, 240.3, "lighthouse", "Shape_70");
		lighthouseBackground703.setOrigin(0, 0);
		lighthouseBackground703.scaleY = 0.5605;

		// lighthouseBackground704
		const lighthouseBackground704 = this.add.image(1179.6, 198, "lighthouse", "Shape_70");
		lighthouseBackground704.setOrigin(0, 0);
		lighthouseBackground704.scaleY = 0.5582;

		// lighthouseBackground712
		const lighthouseBackground712 = this.add.image(1157.9, 163, "lighthouse", "Shape_71");
		lighthouseBackground712.setOrigin(0, 0);
		lighthouseBackground712.scaleX = 0.8904;
		lighthouseBackground712.scaleY = 0.605;

		// lighthouseBackground713
		const lighthouseBackground713 = this.add.image(1128.4, 136.7, "lighthouse", "Shape_71");
		lighthouseBackground713.setOrigin(0, 0);
		lighthouseBackground713.scaleX = 0.7808;
		lighthouseBackground713.scaleY = 0.6053;

		// lighthouseBackground684
		const lighthouseBackground684 = this.add.image(1086.8, 124.3, "lighthouse", "Shape_68");
		lighthouseBackground684.setOrigin(0, 0);
		lighthouseBackground684.scaleX = 0.6903;
		lighthouseBackground684.scaleY = 0.7959;

		// lighthouseBackground685
		const lighthouseBackground685 = this.add.image(1039.8, 117.1, "lighthouse", "Shape_68");
		lighthouseBackground685.setOrigin(0, 0);
		lighthouseBackground685.scaleX = 0.6923;
		lighthouseBackground685.scaleY = 0.791;

		// lighthouseBackground705
		const lighthouseBackground705 = this.add.image(993.4, 111, "lighthouse", "Shape_70");
		lighthouseBackground705.setOrigin(0, 0);
		lighthouseBackground705.scaleY = 0.7785;

		// lighthouseBackground714
		const lighthouseBackground714 = this.add.image(950.2, 106.4, "lighthouse", "Shape_71");
		lighthouseBackground714.setOrigin(0, 0);
		lighthouseBackground714.scaleX = 0.7808;
		lighthouseBackground714.scaleY = 0.7368;

		// lighthouseBackground715
		const lighthouseBackground715 = this.add.image(911, 104.7, "lighthouse", "Shape_71");
		lighthouseBackground715.setOrigin(0, 0);
		lighthouseBackground715.scaleX = 0.7752;
		lighthouseBackground715.scaleY = 0.7119;

		// lighthouseBackground716
		const lighthouseBackground716 = this.add.image(868.7, 103.8, "lighthouse", "Shape_71");
		lighthouseBackground716.setOrigin(0, 0);
		lighthouseBackground716.scaleX = 0.8904;
		lighthouseBackground716.scaleY = 0.657;

		// lighthouseBackground686
		const lighthouseBackground686 = this.add.image(822.5, 101.1, "lighthouse", "Shape_68");
		lighthouseBackground686.setOrigin(0, 0);
		lighthouseBackground686.scaleX = 0.7949;
		lighthouseBackground686.scaleY = 0.7629;

		// lighthouseBackground717
		const lighthouseBackground717 = this.add.image(779.3, 95.2, "lighthouse", "Shape_71");
		lighthouseBackground717.setOrigin(0, 0);
		lighthouseBackground717.scaleX = 0.7808;
		lighthouseBackground717.scaleY = 0.7115;

		// lighthouseBackground718
		const lighthouseBackground718 = this.add.image(723.2, 91.9, "lighthouse", "Shape_71");
		lighthouseBackground718.setOrigin(0, 0);
		lighthouseBackground718.scaleX = 0.8904;
		lighthouseBackground718.scaleY = 0.7363;

		// lighthouseBackground706
		const lighthouseBackground706 = this.add.image(674.5, 92.7, "lighthouse", "Shape_70");
		lighthouseBackground706.setOrigin(0, 0);
		lighthouseBackground706.scaleY = 0.7502;
		lighthouseBackground706.angle = -0.5141;

		// lighthouseBackground687
		const lighthouseBackground687 = this.add.image(627.6, 91.4, "lighthouse", "Shape_68");
		lighthouseBackground687.setOrigin(0, 0);
		lighthouseBackground687.scaleX = 0.8203;
		lighthouseBackground687.scaleY = 0.848;
		lighthouseBackground687.angle = -3.517;

		// lighthouseBackground719
		const lighthouseBackground719 = this.add.image(581.8, 94.6, "lighthouse", "Shape_71");
		lighthouseBackground719.setOrigin(0, 0);
		lighthouseBackground719.scaleX = 0.9998;
		lighthouseBackground719.scaleY = 0.7117;
		lighthouseBackground719.angle = -2.7651;

		// lighthouseBackground707
		const lighthouseBackground707 = this.add.image(536.6, 95.4, "lighthouse", "Shape_70");
		lighthouseBackground707.setOrigin(0, 0);
		lighthouseBackground707.scaleX = 0.9997;
		lighthouseBackground707.scaleY = 0.7541;
		lighthouseBackground707.angle = -4.2811;

		// lighthouseBackground688
		const lighthouseBackground688 = this.add.image(492.5, 97.5, "lighthouse", "Shape_68");
		lighthouseBackground688.setOrigin(0, 0);
		lighthouseBackground688.scaleX = 0.844;
		lighthouseBackground688.scaleY = 0.8256;
		lighthouseBackground688.angle = -3.051;

		// lighthouseBackground7110
		const lighthouseBackground7110 = this.add.image(454.4, 100.2, "lighthouse", "Shape_71");
		lighthouseBackground7110.setOrigin(0, 0);
		lighthouseBackground7110.scaleX = 0.8902;
		lighthouseBackground7110.scaleY = 0.689;
		lighthouseBackground7110.angle = -3.7692;

		// lighthouseBackground689
		const lighthouseBackground689 = this.add.image(412.6, 105.6, "lighthouse", "Shape_68");
		lighthouseBackground689.setOrigin(0, 0);
		lighthouseBackground689.scaleX = 0.9419;
		lighthouseBackground689.scaleY = 0.7639;
		lighthouseBackground689.angle = -4.0046;

		// lighthouseBackground708
		const lighthouseBackground708 = this.add.image(369.6, 111.7, "lighthouse", "Shape_70");
		lighthouseBackground708.setOrigin(0, 0);
		lighthouseBackground708.scaleX = 1.0232;
		lighthouseBackground708.scaleY = 0.6642;
		lighthouseBackground708.angle = -4.033;

		// lighthouseBackground7111
		const lighthouseBackground7111 = this.add.image(328.4, 113.7, "lighthouse", "Shape_71");
		lighthouseBackground7111.setOrigin(0, 0);
		lighthouseBackground7111.scaleX = 0.7857;
		lighthouseBackground7111.scaleY = 0.689;
		lighthouseBackground7111.angle = -3.0438;

		// lighthouseBackground6810
		const lighthouseBackground6810 = this.add.image(285.7, 120.2, "lighthouse", "Shape_68");
		lighthouseBackground6810.setOrigin(0, 0);
		lighthouseBackground6810.scaleX = 0.7947;
		lighthouseBackground6810.scaleY = 0.8213;
		lighthouseBackground6810.angle = -4.5595;

		// lighthouseBackground673
		const lighthouseBackground673 = this.add.image(240.4, 127.9, "lighthouse", "Shape_67");
		lighthouseBackground673.setOrigin(0, 0);
		lighthouseBackground673.scaleX = 1.3224;
		lighthouseBackground673.scaleY = 0.6509;

		// lighthouseBackground6811
		const lighthouseBackground6811 = this.add.image(188.3, 140.3, "lighthouse", "Shape_68");
		lighthouseBackground6811.setOrigin(0, 0);
		lighthouseBackground6811.scaleX = 0.6925;
		lighthouseBackground6811.scaleY = 0.5229;

		// lighthouseBackground72
		const lighthouseBackground72 = this.add.image(402.8, -4.3, "lighthouse", "Shape_72");
		lighthouseBackground72.setOrigin(0, 0);

		// lighthouseBackground73
		const lighthouseBackground73 = this.add.image(172.8, 91, "lighthouse", "Shape_73");
		lighthouseBackground73.setOrigin(0, 0);

		// lighthouseBackground74
		const lighthouseBackground74 = this.add.image(91.7, 229.5, "lighthouse", "Shape_74");
		lighthouseBackground74.setOrigin(0, 0);

		// lighthouseBackground75
		const lighthouseBackground75 = this.add.image(87.8, 325.4, "lighthouse", "Shape_75");
		lighthouseBackground75.setOrigin(0, 0);

		// lighthouseBackground80
		const lighthouseBackground80 = this.add.sprite(64.2, 246.5, "lighthouse", "DefineSprite_80/DefineSprite_80_0001");
		lighthouseBackground80.setOrigin(0, 0);

		// lighthouseBackground81
		const lighthouseBackground81 = this.add.image(678.5, 388.1, "lighthouse", "Shape_81");
		lighthouseBackground81.setOrigin(0, 0);

		// lighthouseBackground82
		const lighthouseBackground82 = this.add.image(901.4, 330.3, "lighthouse", "Shape_82");
		lighthouseBackground82.setOrigin(0, 0);

		// lighthouseBackground83
		const lighthouseBackground83 = this.add.image(977.1, 468.6, "lighthouse", "Shape_83");
		lighthouseBackground83.setOrigin(0, 0);

		// lighthouseBackground84
		const lighthouseBackground84 = this.add.image(995.1, 457.8, "lighthouse", "Shape_84");
		lighthouseBackground84.setOrigin(0, 0);

		// lighthouseBackground85
		const lighthouseBackground85 = this.add.image(1028, 344.5, "lighthouse", "Shape_85");
		lighthouseBackground85.setOrigin(0, 0);

		// lighthouseMusicCatObjBtn
		const lighthouseMusicCatObjBtn = this.add.zone(1166.712, 544.5015, 193.7706, 300.0923);

		// lighthouseMusicCatObjBtnUp
		const lighthouseMusicCatObjBtnUp = this.add.image(1238.5659, 410.5077, "lighthouse", "DefineSprite_96");
		lighthouseMusicCatObjBtnUp.setOrigin(0, 0);
		lighthouseMusicCatObjBtnUp.scaleX = 0.6001;
		lighthouseMusicCatObjBtnUp.scaleY = -0.6746;
		lighthouseMusicCatObjBtnUp.angle = 168.3992;

		// lighthouseMusicCatObjBtnDownOver
		const lighthouseMusicCatObjBtnDownOver = this.add.image(1236.1903, 380.5937, "lighthouse", "DefineSprite_101");
		lighthouseMusicCatObjBtnDownOver.setOrigin(0, 0);
		lighthouseMusicCatObjBtnDownOver.scaleX = 0.6001;
		lighthouseMusicCatObjBtnDownOver.scaleY = -0.6746;
		lighthouseMusicCatObjBtnDownOver.angle = 168.3992;
		lighthouseMusicCatObjBtnDownOver.visible = false;

		// lighthouseMusicCatObjBtnUp2
		const lighthouseMusicCatObjBtnUp2 = this.add.image(1249.6366, 530.9887, "lighthouse", "DefineSprite_100");
		lighthouseMusicCatObjBtnUp2.setOrigin(0, 0);
		lighthouseMusicCatObjBtnUp2.scaleX = 0.6001;
		lighthouseMusicCatObjBtnUp2.scaleY = -0.6746;
		lighthouseMusicCatObjBtnUp2.angle = 168.3992;

		// lighthouseMusicCatObjBtnDownOver2
		const lighthouseMusicCatObjBtnDownOver2 = this.add.image(1250.3095, 529.5003, "lighthouse", "DefineSprite_103");
		lighthouseMusicCatObjBtnDownOver2.setOrigin(0, 0);
		lighthouseMusicCatObjBtnDownOver2.scaleX = 0.6061;
		lighthouseMusicCatObjBtnDownOver2.scaleY = -0.6814;
		lighthouseMusicCatObjBtnDownOver2.angle = 168.3992;
		lighthouseMusicCatObjBtnDownOver2.visible = false;

		// lighthouseBackground136
		const lighthouseBackground136 = this.add.image(584.5, -7.6, "lighthouse", "Shape_136");
		lighthouseBackground136.setOrigin(0, 0);

		// lighthouseBackground146
		const lighthouseBackground146 = this.add.image(815.8, -16.2, "lighthouse", "DefineSprite_146");
		lighthouseBackground146.setOrigin(0, 0);

		// lighthouseBackground147
		const lighthouseBackground147 = this.add.image(1464, -1.8, "lighthouse", "Shape_147");
		lighthouseBackground147.setOrigin(0, 0);

		// lighthouseBackground148
		const lighthouseBackground148 = this.add.image(1233.9, 186.7, "lighthouse", "Shape_148");
		lighthouseBackground148.setOrigin(0, 0);

		// lighthouseBackground149
		const lighthouseBackground149 = this.add.image(1310.3, 63, "lighthouse", "Shape_149");
		lighthouseBackground149.setOrigin(0, 0);

		// lighthouseBackground150
		const lighthouseBackground150 = this.add.image(1420.6, 230.5, "lighthouse", "Shape_150");
		lighthouseBackground150.setOrigin(0, 0);

		// lighthouseBackground154
		const lighthouseBackground154 = this.add.image(1336.8, 235.5, "lighthouse", "DefineSprite_154");
		lighthouseBackground154.setOrigin(0, 0);

		// lighthouseBackground158
		const lighthouseBackground158 = this.add.image(1124.9, -17.1, "lighthouse", "DefineSprite_158");
		lighthouseBackground158.setOrigin(0, 0);

		// lighthouseBackground160
		const lighthouseBackground160 = this.add.image(635.6, 466.7, "lighthouse", "DefineSprite_160");
		lighthouseBackground160.setOrigin(0, 0);

		// lighthouseBackground165
		const lighthouseBackground165 = this.add.image(309.5, 293.8, "lighthouse", "DefineSprite_165");
		lighthouseBackground165.setOrigin(0, 0);
		lighthouseBackground165.visible = false;

		// lighthouseBackground165161
		const lighthouseBackground165161 = this.add.image(309.5, 293.8, "lighthouse", "Shape_161");
		lighthouseBackground165161.setOrigin(0, 0);

		// lighthouseBackground165164
		const lighthouseBackground165164 = this.add.sprite(311.6, 294, "lighthouse", "DefineSprite_164/DefineSprite_164_0001");
		lighthouseBackground165164.setOrigin(0, 0);

		// lighthouseBackground167
		const lighthouseBackground167 = this.add.image(-27.8, 511.5, "lighthouse", "DefineSprite_167");
		lighthouseBackground167.setOrigin(0, 0);

		// lighthouseBackground169
		const lighthouseBackground169 = this.add.image(425.7, 515, "lighthouse", "DefineSprite_169");
		lighthouseBackground169.setOrigin(0, 0);

		// lighthouseBackground171
		const lighthouseBackground171 = this.add.image(-22.8, 468.4, "lighthouse", "DefineSprite_171");
		lighthouseBackground171.setOrigin(0, 0);

		// lighthouseBackground173
		const lighthouseBackground173 = this.add.image(139.7, 767, "lighthouse", "DefineSprite_173");
		lighthouseBackground173.setOrigin(0, 0);

		// lighthouseBackground175
		const lighthouseBackground175 = this.add.image(-1, 745.7, "lighthouse", "DefineSprite_175");
		lighthouseBackground175.setOrigin(0, 0);

		// lighthouseBackground177
		const lighthouseBackground177 = this.add.image(331.5, 755.3, "lighthouse", "DefineSprite_177");
		lighthouseBackground177.setOrigin(0, 0);

		// lighthouseBeachBtn
		const lighthouseBeachBtn = this.add.image(390.7, 287.5, "lighthouse", "Shape_181");
		lighthouseBeachBtn.setOrigin(0, 0);
		lighthouseBeachBtn.alpha = 0.001;

		// lighthouseBeachBtnUp
		const lighthouseBeachBtnUp = this.add.image(391.2, 285.9, "lighthouse", "Shape_179");
		lighthouseBeachBtnUp.setOrigin(0, 0);

		// lighthouseBeachBtnDownOver
		const lighthouseBeachBtnDownOver = this.add.image(396.1, 291.9, "lighthouse", "Shape_180");
		lighthouseBeachBtnDownOver.setOrigin(0, 0);
		lighthouseBeachBtnDownOver.visible = false;

		// lighthouse187
		const lighthouse187 = this.add.image(595.4, 269, "lighthouse", "lighthouse_187_idle_0001");
		lighthouse187.setOrigin(0, 0);
		lighthouse187.setDepth(239311);

		// lighthouse1872
		const lighthouse1872 = this.add.sprite(621, 282.1, "lighthouse", "lighthouse_187_2_idle_0001");
		lighthouse1872.setOrigin(0, 0);
		lighthouse1872.setDepth(239311);

		// lighthouse189
		const lighthouse189 = this.add.image(14.3, -68.9, "lighthouse", "DefineSprite_189");
		lighthouse189.setOrigin(0, 0);
		lighthouse189.setDepth(293643);

		// lighthouse191
		const lighthouse191 = this.add.image(708.9, 605.0004, "lighthouse", "DefineSprite_191");
		lighthouse191.setOrigin(0, 0);
		lighthouse191.setDepth(321354);

		// lighthouse1912
		const lighthouse1912 = this.add.image(901, 618.1004, "lighthouse", "DefineSprite_191");
		lighthouse1912.setOrigin(0, 0);
		lighthouse1912.setDepth(327450);

		// lighthouse1913
		const lighthouse1913 = this.add.image(931.3, 702.1004, "lighthouse", "DefineSprite_191");
		lighthouse1913.setOrigin(0, 0);
		lighthouse1913.setDepth(369465);

		// lighthouse193
		const lighthouse193 = this.add.image(682.7, 740.3999, "lighthouse", "DefineSprite_193");
		lighthouse193.setOrigin(0, 0);
		lighthouse193.setDepth(367341);

		// lighthouse1932
		const lighthouse1932 = this.add.image(888.1, 839.2999, "lighthouse", "DefineSprite_193");
		lighthouse1932.setOrigin(0, 0);
		lighthouse1932.setDepth(416444);

		// lighthouse195
		const lighthouse195 = this.add.image(680.2, 710.5006, "lighthouse", "DefineSprite_195");
		lighthouse195.setOrigin(0, 0);
		lighthouse195.setDepth(382340);

		// lighthouse1952
		const lighthouse1952 = this.add.image(885.6, 808.2006, "lighthouse", "DefineSprite_195");
		lighthouse1952.setOrigin(0, 0);
		lighthouse1952.setDepth(431442);

		// lighthouse197
		const lighthouse197 = this.add.image(588.7, 817.8, "lighthouse", "DefineSprite_197");
		lighthouse197.setOrigin(0, 0);
		lighthouse197.setDepth(407294);

		// lighthouse199
		const lighthouse199 = this.add.image(579.5, 782.0258, "lighthouse", "DefineSprite_199");
		lighthouse199.setOrigin(0, 0);
		lighthouse199.setDepth(424289);

		// lighthouse201
		const lighthouse201 = this.add.image(320.5, 627.5, "lighthouse", "DefineSprite_201");
		lighthouse201.setOrigin(0, 0);
		lighthouse201.setDepth(293160);

		// lighthouse203
		const lighthouse203 = this.add.image(292.3, 563.2, "lighthouse", "DefineSprite_203");
		lighthouse203.setOrigin(0, 0);
		lighthouse203.setDepth(316146);

		// lighthouse208
		const lighthouse208 = this.add.image(311.4, 591.7, "lighthouse", "DefineSprite_208");
		lighthouse208.setOrigin(0, 0);
		lighthouse208.setDepth(334155);

		// lighthouse211
		const lighthouse211 = this.add.sprite(-58.2, 772.3, "lighthouse", "DefineSprite_211/DefineSprite_211_0001");
		lighthouse211.setOrigin(0, 0);
		lighthouse211.setDepth(452037);

		// lighthouseDrumsLocal
		const lighthouseDrumsLocal = this.add.sprite(67.2, 422.2, "lighthouse", "DefineSprite_261/DefineSprite_261_0001");
		lighthouseDrumsLocal.setOrigin(0, 0);
		lighthouseDrumsLocal.setDepth(254088);

		// lighthouseDrumBtn
		const lighthouseDrumBtn = this.add.image(114, 425, "lighthouse", "Shape_234");
		lighthouseDrumBtn.setOrigin(0, 0);
		lighthouseDrumBtn.alpha = 0.001;
		lighthouseDrumBtn.setDepth(254088);

		// lighthouseBeacon
		const lighthouseBeacon = this.add.image(124.4, 143.1, "lighthouse", "DefineSprite_263");
		lighthouseBeacon.setOrigin(0, 0);
		lighthouseBeacon.visible = false;

		// lighthouseBeach
		const lighthouseBeach = this.add.image(402.1, 446.5, "lighthouse", "DefineSprite_265");
		lighthouseBeach.setOrigin(0, 0);
		lighthouseBeach.visible = false;

		// lighthouseDrumsTriggerClip
		const lighthouseDrumsTriggerClip = this.add.image(68, 424, "lighthouse", "DefineSprite_267");
		lighthouseDrumsTriggerClip.setOrigin(0, 0);
		lighthouseDrumsTriggerClip.visible = false;

		// lighthouseMusicCatBtn
		const lighthouseMusicCatBtn = this.add.zone(1420.9028, 894.2888, 140.0681, 105.6236);
		lighthouseMusicCatBtn.setDepth(950000);

		// lighthouseMusicCatBtnUp
		const lighthouseMusicCatBtnUp = this.add.image(1388.3363, 841.4769, "lighthouse", "Shape_275");
		lighthouseMusicCatBtnUp.setOrigin(0, 0);
		lighthouseMusicCatBtnUp.scaleX = 0.9161;
		lighthouseMusicCatBtnUp.scaleY = 0.9161;
		lighthouseMusicCatBtnUp.setDepth(950000);

		// lighthouseMusicCatBtnDownOver
		const lighthouseMusicCatBtnDownOver = this.add.image(1350.8688, 841.4769, "lighthouse", "Shape_278");
		lighthouseMusicCatBtnDownOver.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver.scaleX = 0.9161;
		lighthouseMusicCatBtnDownOver.scaleY = 0.9161;
		lighthouseMusicCatBtnDownOver.visible = false;
		lighthouseMusicCatBtnDownOver.setDepth(950000);

		// lighthouseMusicCatBtnUp2
		const lighthouseMusicCatBtnUp2 = this.add.image(1440.2778, 891.0367, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp2.setOrigin(0, 0);
		lighthouseMusicCatBtnUp2.scaleX = 0.1361;
		lighthouseMusicCatBtnUp2.scaleY = 0.1361;
		lighthouseMusicCatBtnUp2.angle = -33.0616;
		lighthouseMusicCatBtnUp2.setDepth(950000);

		// lighthouseMusicCatBtnDownOver2
		const lighthouseMusicCatBtnDownOver2 = this.add.image(1410.8718, 870.2418, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver2.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver2.scaleX = 0.1174;
		lighthouseMusicCatBtnDownOver2.scaleY = 0.1174;
		lighthouseMusicCatBtnDownOver2.angle = -33.0599;
		lighthouseMusicCatBtnDownOver2.visible = false;
		lighthouseMusicCatBtnDownOver2.setDepth(950000);

		// lighthouseMusicCatBtnUp3
		const lighthouseMusicCatBtnUp3 = this.add.image(1426.9031, 903.5869, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp3.setOrigin(0, 0);
		lighthouseMusicCatBtnUp3.scaleX = 0.1347;
		lighthouseMusicCatBtnUp3.scaleY = 0.1347;
		lighthouseMusicCatBtnUp3.angle = -24.756;
		lighthouseMusicCatBtnUp3.setDepth(950000);

		// lighthouseMusicCatBtnDownOver3
		const lighthouseMusicCatBtnDownOver3 = this.add.image(1428.5521, 860.5313, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver3.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver3.scaleX = 0.1146;
		lighthouseMusicCatBtnDownOver3.scaleY = 0.1146;
		lighthouseMusicCatBtnDownOver3.angle = -18.1211;
		lighthouseMusicCatBtnDownOver3.visible = false;
		lighthouseMusicCatBtnDownOver3.setDepth(950000);

		// lighthouseMusicCatBtnUp4
		const lighthouseMusicCatBtnUp4 = this.add.image(1408.0319, 900.0142, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp4.setOrigin(0, 0);
		lighthouseMusicCatBtnUp4.scaleX = 0.144;
		lighthouseMusicCatBtnUp4.scaleY = 0.1413;
		lighthouseMusicCatBtnUp4.angle = -4.9965;
		lighthouseMusicCatBtnUp4.setDepth(950000);

		// lighthouseMusicCatBtnDownOver4
		const lighthouseMusicCatBtnDownOver4 = this.add.image(1441.7436, 880.5934, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver4.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver4.scaleX = 0.1601;
		lighthouseMusicCatBtnDownOver4.scaleY = 0.1601;
		lighthouseMusicCatBtnDownOver4.angle = -18.8906;
		lighthouseMusicCatBtnDownOver4.visible = false;
		lighthouseMusicCatBtnDownOver4.setDepth(950000);

		// lighthouseMusicCatBtnUp5
		const lighthouseMusicCatBtnUp5 = this.add.image(1454.5686, 880.0438, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp5.setOrigin(0, 0);
		lighthouseMusicCatBtnUp5.scaleX = 0.119;
		lighthouseMusicCatBtnUp5.scaleY = 0.136;
		lighthouseMusicCatBtnUp5.angle = -43.6012;
		lighthouseMusicCatBtnUp5.setDepth(950000);

		// lighthouseMusicCatBtnDownOver5
		const lighthouseMusicCatBtnDownOver5 = this.add.image(1431.9415, 903.2205, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver5.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver5.scaleX = 0.1391;
		lighthouseMusicCatBtnDownOver5.scaleY = 0.1391;
		lighthouseMusicCatBtnDownOver5.angle = -16.6469;
		lighthouseMusicCatBtnDownOver5.visible = false;
		lighthouseMusicCatBtnDownOver5.setDepth(950000);

		// lighthouseMusicCatBtnUp6
		const lighthouseMusicCatBtnUp6 = this.add.image(1413.8032, 865.753, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp6.setOrigin(0, 0);
		lighthouseMusicCatBtnUp6.scaleX = 0.1107;
		lighthouseMusicCatBtnUp6.scaleY = 0.1107;
		lighthouseMusicCatBtnUp6.angle = -21.9344;
		lighthouseMusicCatBtnUp6.setDepth(950000);

		// lighthouseMusicCatBtnDownOver6
		const lighthouseMusicCatBtnDownOver6 = this.add.image(1456.3092, 899.4646, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver6.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver6.scaleX = 0.1062;
		lighthouseMusicCatBtnDownOver6.scaleY = 0.1062;
		lighthouseMusicCatBtnDownOver6.angle = -17.8674;
		lighthouseMusicCatBtnDownOver6.visible = false;
		lighthouseMusicCatBtnDownOver6.setDepth(950000);

		// lighthouseMusicCatBtnUp7
		const lighthouseMusicCatBtnUp7 = this.add.image(1400.8865, 866.7607, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp7.setOrigin(0, 0);
		lighthouseMusicCatBtnUp7.scaleX = 0.1036;
		lighthouseMusicCatBtnUp7.scaleY = 0.1036;
		lighthouseMusicCatBtnUp7.angle = 0.0541;
		lighthouseMusicCatBtnUp7.setDepth(950000);

		// lighthouseMusicCatBtnDownOver7
		const lighthouseMusicCatBtnDownOver7 = this.add.image(1422.1395, 886.8227, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver7.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver7.scaleX = 0.1174;
		lighthouseMusicCatBtnDownOver7.scaleY = 0.1174;
		lighthouseMusicCatBtnDownOver7.angle = -17.341;
		lighthouseMusicCatBtnDownOver7.visible = false;
		lighthouseMusicCatBtnDownOver7.setDepth(950000);

		// lighthouseMusicCatBtnUp8
		const lighthouseMusicCatBtnUp8 = this.add.image(1428.6437, 861.539, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp8.setOrigin(0, 0);
		lighthouseMusicCatBtnUp8.scaleX = 0.1095;
		lighthouseMusicCatBtnUp8.scaleY = 0.1095;
		lighthouseMusicCatBtnUp8.angle = -18.31;
		lighthouseMusicCatBtnUp8.setDepth(950000);

		// lighthouseMusicCatBtnDownOver8
		const lighthouseMusicCatBtnDownOver8 = this.add.image(1443.3925, 861.2642, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnDownOver8.setOrigin(0, 0);
		lighthouseMusicCatBtnDownOver8.scaleX = 0.1146;
		lighthouseMusicCatBtnDownOver8.scaleY = 0.1146;
		lighthouseMusicCatBtnDownOver8.angle = -9.6117;
		lighthouseMusicCatBtnDownOver8.visible = false;
		lighthouseMusicCatBtnDownOver8.setDepth(950000);

		// lighthouseMusicCatBtnUp9
		const lighthouseMusicCatBtnUp9 = this.add.image(1442.6596, 853.844, "lighthouse", "DefineSprite_277");
		lighthouseMusicCatBtnUp9.setOrigin(0, 0);
		lighthouseMusicCatBtnUp9.scaleX = 0.0967;
		lighthouseMusicCatBtnUp9.scaleY = 0.0967;
		lighthouseMusicCatBtnUp9.angle = -5.0235;
		lighthouseMusicCatBtnUp9.setDepth(950000);

		// lighthouseBlock
		const lighthouseBlock = this.add.image(-2, -2, "lighthouse", "DefineSprite_282");
		lighthouseBlock.setOrigin(0, 0);
		lighthouseBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_80_animation",
			"phaserAnimationKey": "lighthouse_background_80_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_80/DefineSprite_80_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_165_164_animation",
			"phaserAnimationKey": "lighthouse_background_165_164_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_164/DefineSprite_164_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_187_2_idle",
			"phaserAnimationKey": "lighthouse_187_2_idle_play",
			"textureKey": "lighthouse",
			"framePrefix": "lighthouse_187_2_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_211_animation",
			"phaserAnimationKey": "lighthouse_211_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_211/DefineSprite_211_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_65_48_animation",
			"phaserAnimationKey": "lighthouse_background_65_48_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_48/DefineSprite_48_",
			"frames": [...Array.from({ length: 25 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		lighthouseBackground14.visible = true;
		lighthouseBackground16.visible = true;
		lighthouseBackground17.visible = true;
		lighthouseBackground18.visible = true;
		lighthouseBackground19.visible = true;
		lighthouseBackground20.visible = true;
		lighthouseBackground21.visible = true;
		lighthouseBackground22.visible = true;
		lighthouseBackground23.visible = true;
		lighthouseBackground24.visible = true;
		lighthouseBackground25.visible = true;
		lighthouseBackground26.visible = true;
		lighthouseBackground27.visible = true;
		lighthouseBackground28.visible = true;
		lighthouseBackground29.visible = true;
		lighthouseBackground30.visible = true;
		lighthouseBackground31.visible = true;
		lighthouseBackground32.visible = true;
		lighthouseBackground33.visible = true;
		lighthouseBackground34.visible = true;
		lighthouseBackground35.visible = true;
		lighthouseBackground36.visible = true;
		lighthouseBackground37.visible = true;
		lighthouseBackground372.visible = true;
		lighthouseBackground38.visible = true;
		lighthouseBackground39.visible = true;
		lighthouseBackground40.visible = true;
		lighthouseBackground41.visible = true;
		lighthouseBackground42.visible = true;
		lighthouseBackground412.visible = true;
		lighthouseBackground302.visible = true;
		lighthouseBackground292.visible = true;
		lighthouseBackground392.visible = true;
		lighthouseBackground312.visible = true;
		lighthouseBackground293.visible = true;
		lighthouseBackground322.visible = true;
		lighthouseBackground382.visible = true;
		lighthouseBackground294.visible = true;
		lighthouseBackground383.visible = true;
		lighthouseBackground413.visible = true;
		lighthouseBackground393.visible = true;
		lighthouseBackground422.visible = true;
		lighthouseBackground423.visible = true;
		lighthouseBackground394.visible = true;
		lighthouseBackground414.visible = true;
		lighthouseBackground295.visible = true;
		lighthouseBackground323.visible = true;
		lighthouseBackground424.visible = true;
		lighthouseBackground324.visible = true;
		lighthouseBackground362.visible = true;
		lighthouseBackground425.visible = true;
		lighthouseBackground313.visible = true;
		lighthouseBackground402.visible = true;
		lighthouseBackground296.visible = true;
		lighthouseBackground373.visible = true;
		lighthouseBackground314.visible = true;
		lighthouseBackground297.visible = true;
		lighthouseBackground395.visible = true;
		lighthouseBackground426.visible = true;
		lighthouseBackground396.visible = true;
		lighthouseBackground325.visible = true;
		lighthouseBackground415.visible = true;
		lighthouseBackground374.visible = true;
		lighthouseBackground315.visible = true;
		lighthouseBackground384.visible = true;
		lighthouseBackground326.visible = true;
		lighthouseBackground427.visible = true;
		lighthouseBackground316.visible = true;
		lighthouseBackground416.visible = true;
		lighthouseBackground303.visible = true;
		lighthouseBackground403.visible = true;
		lighthouseBackground397.visible = true;
		lighthouseBackground385.visible = true;
		lighthouseBackground417.visible = true;
		lighthouseBackground317.visible = true;
		lighthouseBackground418.visible = true;
		lighthouseBackground332.visible = true;
		lighthouseBackground386.visible = true;
		lighthouseBackground304.visible = true;
		lighthouseBackground419.visible = true;
		lighthouseBackground387.visible = true;
		lighthouseBackground298.visible = true;
		lighthouseBackground299.visible = true;
		lighthouseBackground428.visible = true;
		lighthouseBackground429.visible = true;
		lighthouseBackground375.visible = true;
		lighthouseBackground2910.visible = true;
		lighthouseBackground305.visible = true;
		lighthouseBackground318.visible = true;
		lighthouseBackground327.visible = true;
		lighthouseBackground333.visible = true;
		lighthouseBackground342.visible = true;
		lighthouseBackground352.visible = true;
		lighthouseBackground363.visible = true;
		lighthouseBackground376.visible = true;
		lighthouseBackground377.visible = true;
		lighthouseBackground388.visible = true;
		lighthouseBackground398.visible = true;
		lighthouseBackground404.visible = true;
		lighthouseBackground4110.visible = true;
		lighthouseBackground4210.visible = true;
		lighthouseBackground4111.visible = true;
		lighthouseBackground306.visible = true;
		lighthouseBackground2911.visible = true;
		lighthouseBackground399.visible = true;
		lighthouseBackground319.visible = true;
		lighthouseBackground2912.visible = true;
		lighthouseBackground328.visible = true;
		lighthouseBackground389.visible = true;
		lighthouseBackground2913.visible = true;
		lighthouseBackground3810.visible = true;
		lighthouseBackground4112.visible = true;
		lighthouseBackground3910.visible = true;
		lighthouseBackground4211.visible = true;
		lighthouseBackground4212.visible = true;
		lighthouseBackground3911.visible = true;
		lighthouseBackground4113.visible = true;
		lighthouseBackground2914.visible = true;
		lighthouseBackground4213.visible = true;
		lighthouseBackground329.visible = true;
		lighthouseBackground4214.visible = true;
		lighthouseBackground364.visible = true;
		lighthouseBackground4215.visible = true;
		lighthouseBackground3110.visible = true;
		lighthouseBackground405.visible = true;
		lighthouseBackground2915.visible = true;
		lighthouseBackground378.visible = true;
		lighthouseBackground4114.visible = true;
		lighthouseBackground3111.visible = true;
		lighthouseBackground2916.visible = true;
		lighthouseBackground3912.visible = true;
		lighthouseBackground4216.visible = true;
		lighthouseBackground3913.visible = true;
		lighthouseBackground3210.visible = true;
		lighthouseBackground379.visible = true;
		lighthouseBackground3112.visible = true;
		lighthouseBackground3811.visible = true;
		lighthouseBackground3211.visible = true;
		lighthouseBackground4217.visible = true;
		lighthouseBackground3113.visible = true;
		lighthouseBackground4115.visible = true;
		lighthouseBackground3914.visible = true;
		lighthouseBackground4116.visible = true;
		lighthouseBackground3812.visible = true;
		lighthouseBackground4117.visible = true;
		lighthouseBackground4118.visible = true;
		lighthouseBackground334.visible = true;
		lighthouseBackground3813.visible = true;
		lighthouseBackground307.visible = true;
		lighthouseBackground3814.visible = true;
		lighthouseBackground2917.visible = true;
		lighthouseBackground2918.visible = true;
		lighthouseBackground4218.visible = true;
		lighthouseBackground3710.visible = true;
		lighthouseBackground335.visible = true;
		lighthouseBackground4219.visible = true;
		lighthouseBackground3815.visible = true;
		lighthouseBackground3114.visible = true;
		lighthouseBackground2919.visible = true;
		lighthouseBackground4220.visible = true;
		lighthouseBackground3115.visible = true;
		lighthouseBackground2920.visible = true;
		lighthouseBackground2921.visible = true;
		lighthouseBackground3816.visible = true;
		lighthouseBackground4119.visible = true;
		lighthouseBackground3817.visible = true;
		lighthouseBackground3212.visible = true;
		lighthouseBackground2922.visible = true;
		lighthouseBackground4120.visible = true;
		lighthouseBackground4221.visible = true;
		lighthouseBackground2923.visible = true;
		lighthouseBackground406.visible = true;
		lighthouseBackground4222.visible = true;
		lighthouseBackground3818.visible = true;
		lighthouseBackground3116.visible = true;
		lighthouseBackground3117.visible = true;
		lighthouseBackground3213.visible = true;
		lighthouseBackground3819.visible = true;
		lighthouseBackground336.visible = true;
		lighthouseBackground407.visible = true;
		lighthouseBackground3118.visible = true;
		lighthouseBackground3915.visible = true;
		lighthouseBackground337.visible = true;
		lighthouseBackground3820.visible = true;
		lighthouseBackground3214.visible = true;
		lighthouseBackground2924.visible = true;
		lighthouseBackground3711.visible = true;
		lighthouseBackground4223.visible = true;
		lighthouseBackground3119.visible = true;
		lighthouseBackground3916.visible = true;
		lighthouseBackground3215.visible = true;
		lighthouseBackground3216.visible = true;
		lighthouseBackground4224.visible = true;
		lighthouseBackground4225.visible = true;
		lighthouseBackground3821.visible = true;
		lighthouseBackground343.visible = true;
		lighthouseBackground2925.visible = true;
		lighthouseBackground408.visible = true;
		lighthouseBackground4121.visible = true;
		lighthouseBackground2926.visible = true;
		lighthouseBackground409.visible = true;
		lighthouseBackground4226.visible = true;
		lighthouseBackground3712.visible = true;
		lighthouseBackground2927.visible = true;
		lighthouseBackground338.visible = true;
		lighthouseBackground4122.visible = true;
		lighthouseBackground3120.visible = true;
		lighthouseBackground2928.visible = true;
		lighthouseBackground3713.visible = true;
		lighthouseBackground43.visible = true;
		lighthouseBackground282.visible = true;
		lighthouseBackground2929.visible = true;
		lighthouseBackground308.visible = true;
		lighthouseBackground3121.visible = true;
		lighthouseBackground3217.visible = true;
		lighthouseBackground339.visible = true;
		lighthouseBackground344.visible = true;
		lighthouseBackground353.visible = true;
		lighthouseBackground365.visible = true;
		lighthouseBackground3714.visible = true;
		lighthouseBackground3715.visible = true;
		lighthouseBackground3822.visible = true;
		lighthouseBackground3917.visible = true;
		lighthouseBackground4010.visible = true;
		lighthouseBackground4123.visible = true;
		lighthouseBackground4227.visible = true;
		lighthouseBackground4124.visible = true;
		lighthouseBackground309.visible = true;
		lighthouseBackground2930.visible = true;
		lighthouseBackground3918.visible = true;
		lighthouseBackground3122.visible = true;
		lighthouseBackground2931.visible = true;
		lighthouseBackground3218.visible = true;
		lighthouseBackground3823.visible = true;
		lighthouseBackground2932.visible = true;
		lighthouseBackground3824.visible = true;
		lighthouseBackground4125.visible = true;
		lighthouseBackground3919.visible = true;
		lighthouseBackground4228.visible = true;
		lighthouseBackground4229.visible = true;
		lighthouseBackground3920.visible = true;
		lighthouseBackground4126.visible = true;
		lighthouseBackground2933.visible = true;
		lighthouseBackground3219.visible = true;
		lighthouseBackground4230.visible = true;
		lighthouseBackground3220.visible = true;
		lighthouseBackground366.visible = true;
		lighthouseBackground4231.visible = true;
		lighthouseBackground3123.visible = true;
		lighthouseBackground4011.visible = true;
		lighthouseBackground2934.visible = true;
		lighthouseBackground3716.visible = true;
		lighthouseBackground3124.visible = true;
		lighthouseBackground2935.visible = true;
		lighthouseBackground3921.visible = true;
		lighthouseBackground4232.visible = true;
		lighthouseBackground3922.visible = true;
		lighthouseBackground3221.visible = true;
		lighthouseBackground4127.visible = true;
		lighthouseBackground3717.visible = true;
		lighthouseBackground3125.visible = true;
		lighthouseBackground3825.visible = true;
		lighthouseBackground3222.visible = true;
		lighthouseBackground4233.visible = true;
		lighthouseBackground3126.visible = true;
		lighthouseBackground4128.visible = true;
		lighthouseBackground3010.visible = true;
		lighthouseBackground4012.visible = true;
		lighthouseBackground3923.visible = true;
		lighthouseBackground3826.visible = true;
		lighthouseBackground4129.visible = true;
		lighthouseBackground3127.visible = true;
		lighthouseBackground4130.visible = true;
		lighthouseBackground3310.visible = true;
		lighthouseBackground3827.visible = true;
		lighthouseBackground3011.visible = true;
		lighthouseBackground4131.visible = true;
		lighthouseBackground3828.visible = true;
		lighthouseBackground2936.visible = true;
		lighthouseBackground2937.visible = true;
		lighthouseBackground4234.visible = true;
		lighthouseBackground4235.visible = true;
		lighthouseBackground3718.visible = true;
		lighthouseBackground2938.visible = true;
		lighthouseBackground3012.visible = true;
		lighthouseBackground3128.visible = true;
		lighthouseBackground3223.visible = true;
		lighthouseBackground3311.visible = true;
		lighthouseBackground345.visible = true;
		lighthouseBackground354.visible = true;
		lighthouseBackground367.visible = true;
		lighthouseBackground3719.visible = true;
		lighthouseBackground3720.visible = true;
		lighthouseBackground3829.visible = true;
		lighthouseBackground3924.visible = true;
		lighthouseBackground4013.visible = true;
		lighthouseBackground4132.visible = true;
		lighthouseBackground4236.visible = true;
		lighthouseBackground4133.visible = true;
		lighthouseBackground3013.visible = true;
		lighthouseBackground2939.visible = true;
		lighthouseBackground3925.visible = true;
		lighthouseBackground3129.visible = true;
		lighthouseBackground2940.visible = true;
		lighthouseBackground3224.visible = true;
		lighthouseBackground3830.visible = true;
		lighthouseBackground2941.visible = true;
		lighthouseBackground3831.visible = true;
		lighthouseBackground4134.visible = true;
		lighthouseBackground3926.visible = true;
		lighthouseBackground4237.visible = true;
		lighthouseBackground4238.visible = true;
		lighthouseBackground3927.visible = true;
		lighthouseBackground4135.visible = true;
		lighthouseBackground2942.visible = true;
		lighthouseBackground4239.visible = true;
		lighthouseBackground3225.visible = true;
		lighthouseBackground4240.visible = true;
		lighthouseBackground368.visible = true;
		lighthouseBackground4241.visible = true;
		lighthouseBackground3130.visible = true;
		lighthouseBackground4014.visible = true;
		lighthouseBackground2943.visible = true;
		lighthouseBackground3721.visible = true;
		lighthouseBackground4136.visible = true;
		lighthouseBackground3131.visible = true;
		lighthouseBackground2944.visible = true;
		lighthouseBackground3928.visible = true;
		lighthouseBackground4242.visible = true;
		lighthouseBackground3929.visible = true;
		lighthouseBackground3226.visible = true;
		lighthouseBackground3722.visible = true;
		lighthouseBackground3132.visible = true;
		lighthouseBackground3832.visible = true;
		lighthouseBackground3227.visible = true;
		lighthouseBackground4243.visible = true;
		lighthouseBackground3133.visible = true;
		lighthouseBackground4137.visible = true;
		lighthouseBackground3930.visible = true;
		lighthouseBackground4138.visible = true;
		lighthouseBackground3833.visible = true;
		lighthouseBackground4139.visible = true;
		lighthouseBackground4140.visible = true;
		lighthouseBackground3312.visible = true;
		lighthouseBackground3834.visible = true;
		lighthouseBackground3014.visible = true;
		lighthouseBackground3835.visible = true;
		lighthouseBackground2945.visible = true;
		lighthouseBackground2946.visible = true;
		lighthouseBackground4244.visible = true;
		lighthouseBackground3723.visible = true;
		lighthouseBackground3313.visible = true;
		lighthouseBackground4245.visible = true;
		lighthouseBackground3836.visible = true;
		lighthouseBackground3134.visible = true;
		lighthouseBackground2947.visible = true;
		lighthouseBackground4246.visible = true;
		lighthouseBackground3135.visible = true;
		lighthouseBackground2948.visible = true;
		lighthouseBackground2949.visible = true;
		lighthouseBackground3837.visible = true;
		lighthouseBackground4141.visible = true;
		lighthouseBackground3838.visible = true;
		lighthouseBackground3228.visible = true;
		lighthouseBackground2950.visible = true;
		lighthouseBackground4142.visible = true;
		lighthouseBackground4247.visible = true;
		lighthouseBackground2951.visible = true;
		lighthouseBackground4015.visible = true;
		lighthouseBackground4248.visible = true;
		lighthouseBackground3839.visible = true;
		lighthouseBackground3136.visible = true;
		lighthouseBackground3137.visible = true;
		lighthouseBackground3229.visible = true;
		lighthouseBackground3840.visible = true;
		lighthouseBackground3314.visible = true;
		lighthouseBackground4016.visible = true;
		lighthouseBackground3138.visible = true;
		lighthouseBackground3931.visible = true;
		lighthouseBackground3315.visible = true;
		lighthouseBackground3841.visible = true;
		lighthouseBackground3230.visible = true;
		lighthouseBackground2952.visible = true;
		lighthouseBackground3724.visible = true;
		lighthouseBackground4249.visible = true;
		lighthouseBackground3139.visible = true;
		lighthouseBackground3932.visible = true;
		lighthouseBackground3231.visible = true;
		lighthouseBackground3232.visible = true;
		lighthouseBackground4250.visible = true;
		lighthouseBackground4251.visible = true;
		lighthouseBackground3842.visible = true;
		lighthouseBackground346.visible = true;
		lighthouseBackground2953.visible = true;
		lighthouseBackground4017.visible = true;
		lighthouseBackground4143.visible = true;
		lighthouseBackground2954.visible = true;
		lighthouseBackground4018.visible = true;
		lighthouseBackground4252.visible = true;
		lighthouseBackground3725.visible = true;
		lighthouseBackground2955.visible = true;
		lighthouseBackground3316.visible = true;
		lighthouseBackground4144.visible = true;
		lighthouseBackground3140.visible = true;
		lighthouseBackground2956.visible = true;
		lighthouseBackground3726.visible = true;
		lighthouseBackground432.visible = true;
		lighthouseBackground6548.visible = true;
		lighthouseBackground6548.setFrame("DefineSprite_48/DefineSprite_48_0001");
		lighthouseBackground66.visible = true;
		lighthouseBackground67.visible = true;
		lighthouseBackground68.visible = true;
		lighthouseBackground69.visible = true;
		lighthouseBackground70.visible = true;
		lighthouseBackground692.visible = true;
		lighthouseBackground71.visible = true;
		lighthouseBackground682.visible = true;
		lighthouseBackground702.visible = true;
		lighthouseBackground672.visible = true;
		lighthouseBackground693.visible = true;
		lighthouseBackground683.visible = true;
		lighthouseBackground703.visible = true;
		lighthouseBackground704.visible = true;
		lighthouseBackground712.visible = true;
		lighthouseBackground713.visible = true;
		lighthouseBackground684.visible = true;
		lighthouseBackground685.visible = true;
		lighthouseBackground705.visible = true;
		lighthouseBackground714.visible = true;
		lighthouseBackground715.visible = true;
		lighthouseBackground716.visible = true;
		lighthouseBackground686.visible = true;
		lighthouseBackground717.visible = true;
		lighthouseBackground718.visible = true;
		lighthouseBackground706.visible = true;
		lighthouseBackground687.visible = true;
		lighthouseBackground719.visible = true;
		lighthouseBackground707.visible = true;
		lighthouseBackground688.visible = true;
		lighthouseBackground7110.visible = true;
		lighthouseBackground689.visible = true;
		lighthouseBackground708.visible = true;
		lighthouseBackground7111.visible = true;
		lighthouseBackground6810.visible = true;
		lighthouseBackground673.visible = true;
		lighthouseBackground6811.visible = true;
		lighthouseBackground72.visible = true;
		lighthouseBackground73.visible = true;
		lighthouseBackground74.visible = true;
		lighthouseBackground75.visible = true;
		lighthouseBackground80.visible = true;
		lighthouseBackground80.play("lighthouse_background_80_animation_play");
		lighthouseBackground81.visible = true;
		lighthouseBackground82.visible = true;
		lighthouseBackground83.visible = true;
		lighthouseBackground84.visible = true;
		lighthouseBackground85.visible = true;
		lighthouseBackground136.visible = true;
		lighthouseBackground146.visible = true;
		lighthouseBackground147.visible = true;
		lighthouseBackground148.visible = true;
		lighthouseBackground149.visible = true;
		lighthouseBackground150.visible = true;
		lighthouseBackground154.visible = true;
		lighthouseBackground158.visible = true;
		lighthouseBackground160.visible = true;
		lighthouseBackground165161.visible = true;
		lighthouseBackground165164.visible = true;
		lighthouseBackground165164.play("lighthouse_background_165_164_animation_play");
		lighthouseBackground167.visible = true;
		lighthouseBackground169.visible = true;
		lighthouseBackground171.visible = true;
		lighthouseBackground173.visible = true;
		lighthouseBackground175.visible = true;
		lighthouseBackground177.visible = true;
		lighthouseBackground6548.visible = true;
		lighthouseBackground6548.setFrame("DefineSprite_48/DefineSprite_48_0001");
		lighthouseBackground165161.visible = true;
		lighthouseBackground165164.visible = true;
		lighthouseBackground165164.play("lighthouse_background_165_164_animation_play");
		lighthouse1872.play("lighthouse_187_2_idle_play");
		lighthouse211.play("lighthouse_211_animation_play");
		// Creating animations ends here

		// lighthouseWalkTrigger
		const lighthouseWalkTrigger = this.physics.add.sprite(760, 480, "lighthouse_walk_trigger");
		lighthouseWalkTrigger.alpha = 0.001;
		lighthouseWalkTrigger.alphaTopLeft = 0.001;
		lighthouseWalkTrigger.alphaTopRight = 0.001;
		lighthouseWalkTrigger.alphaBottomLeft = 0.001;
		lighthouseWalkTrigger.alphaBottomRight = 0.001;

		// lighthouseBeaconTrigger
		const lighthouseBeaconTrigger = this.add.image(292, 217, "lighthouse-hit-triggers", "lighthouseBeaconTrigger");
		lighthouseBeaconTrigger.visible = false;

		// lighthouseBeachTrigger
		const lighthouseBeachTrigger = this.add.image(504, 486, "lighthouse-hit-triggers", "lighthouseBeachTrigger");
		lighthouseBeachTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "lighthouse_walk_trigger");

		// Setting triggers starts here
		this.triggers.push([lighthouseWalkTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([lighthouseBeaconTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACON, 350, 810);
		}]);

		this.triggers.push([lighthouseBeachTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH, 550, 490);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		lighthouseMusicCatObjBtn.setInteractive({ useHandCursor: true });
		lighthouseBeachBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthouseDrumBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthouseMusicCatBtn.setInteractive({ useHandCursor: true });
		lighthouseBackground6548.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		lighthouseMusicCatObjBtn.on("pointerover", () => {
			lighthouseMusicCatObjBtnUp.visible = false;
			lighthouseMusicCatObjBtnUp2.visible = false;
			lighthouseMusicCatObjBtnDownOver.visible = true;
			lighthouseMusicCatObjBtnDownOver2.visible = true;
		});

		lighthouseMusicCatObjBtn.on("pointerout", () => {
			lighthouseMusicCatObjBtnUp.visible = true;
			lighthouseMusicCatObjBtnUp2.visible = true;
			lighthouseMusicCatObjBtnDownOver.visible = false;
			lighthouseMusicCatObjBtnDownOver2.visible = false;
		});

		lighthouseBeachBtn.on("pointerover", () => {
			lighthouseBeachBtnUp.visible = false;
			lighthouseBeachBtnDownOver.visible = true;
			this.audioManager.play("lighthouse_sfx_DoorOpen");
		});

		lighthouseBeachBtn.on("pointerout", () => {
			lighthouseBeachBtnUp.visible = true;
			lighthouseBeachBtnDownOver.visible = false;
			this.audioManager.play("lighthouse_sfx_DoorClose");
		});

		lighthouseMusicCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthouseMusicCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthouseMusicCatBtn.on("pointerover", () => {
			lighthouseMusicCatBtnUp.visible = false;
			lighthouseMusicCatBtnUp2.visible = false;
			lighthouseMusicCatBtnUp3.visible = false;
			lighthouseMusicCatBtnUp4.visible = false;
			lighthouseMusicCatBtnUp5.visible = false;
			lighthouseMusicCatBtnUp6.visible = false;
			lighthouseMusicCatBtnUp7.visible = false;
			lighthouseMusicCatBtnUp8.visible = false;
			lighthouseMusicCatBtnUp9.visible = false;
			lighthouseMusicCatBtnDownOver.visible = true;
			lighthouseMusicCatBtnDownOver2.visible = true;
			lighthouseMusicCatBtnDownOver3.visible = true;
			lighthouseMusicCatBtnDownOver4.visible = true;
			lighthouseMusicCatBtnDownOver5.visible = true;
			lighthouseMusicCatBtnDownOver6.visible = true;
			lighthouseMusicCatBtnDownOver7.visible = true;
			lighthouseMusicCatBtnDownOver8.visible = true;
		});

		lighthouseMusicCatBtn.on("pointerout", () => {
			lighthouseMusicCatBtnUp.visible = true;
			lighthouseMusicCatBtnUp2.visible = true;
			lighthouseMusicCatBtnUp3.visible = true;
			lighthouseMusicCatBtnUp4.visible = true;
			lighthouseMusicCatBtnUp5.visible = true;
			lighthouseMusicCatBtnUp6.visible = true;
			lighthouseMusicCatBtnUp7.visible = true;
			lighthouseMusicCatBtnUp8.visible = true;
			lighthouseMusicCatBtnUp9.visible = true;
			lighthouseMusicCatBtnDownOver.visible = false;
			lighthouseMusicCatBtnDownOver2.visible = false;
			lighthouseMusicCatBtnDownOver3.visible = false;
			lighthouseMusicCatBtnDownOver4.visible = false;
			lighthouseMusicCatBtnDownOver5.visible = false;
			lighthouseMusicCatBtnDownOver6.visible = false;
			lighthouseMusicCatBtnDownOver7.visible = false;
			lighthouseMusicCatBtnDownOver8.visible = false;
		});

		lighthouseBackground6548.on("pointerover", () => {
			lighthouseBackground6548.play("lighthouse_background_65_48_animation_play");
		});

		lighthouseBackground6548.on("pointerup", () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACON, 350, 810);
		});
		lighthouseBeachBtn.on("pointerup", () => {
			walkToPoint(this, 470, 494);
		});

		lighthouseDrumBtn.on("pointerup", () => {
			walkToPoint(this, 174, 450);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
