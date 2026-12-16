import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_CATALOG_LIGHT, SCENE_ROOM_BEACH, SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class LightHouseScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LIGHT_HOUSE, "Lighthouse");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "light",
			paths: ["assets/world/rooms/light/light.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "light_walking_trigger",
			paths: ["assets/world/rooms/light/light_walking_trigger.png"]
		});
	}

	createContent() {
		// lightBackground
		const lightBackground = this.add.image(-42, -17.1, "light", "DefineSprite_166");
		lightBackground.setOrigin(0, 0);
		lightBackground.visible = false;

		// lightBackground12
		const lightBackground12 = this.add.image(-42, 431, "light", "Shape_12");
		lightBackground12.setOrigin(0, 0);

		// lightBackground14
		const lightBackground14 = this.add.image(819.7, 241.1, "light", "DefineSprite_14");
		lightBackground14.setOrigin(0, 0);

		// lightBackground15
		const lightBackground15 = this.add.image(-12, -6, "light", "Shape_15");
		lightBackground15.setOrigin(0, 0);

		// lightBackground16
		const lightBackground16 = this.add.image(649.7, 287.7, "light", "Shape_16");
		lightBackground16.setOrigin(0, 0);

		// lightBackground17
		const lightBackground17 = this.add.image(528.9, 366.1, "light", "Shape_17");
		lightBackground17.setOrigin(0, 0);

		// lightBackground18
		const lightBackground18 = this.add.image(580.6, 317.7, "light", "Shape_18");
		lightBackground18.setOrigin(0, 0);

		// lightBackground19
		const lightBackground19 = this.add.image(526, 264.6, "light", "Shape_19");
		lightBackground19.setOrigin(0, 0);

		// lightBackground20
		const lightBackground20 = this.add.image(140.1, 306.6, "light", "Shape_20");
		lightBackground20.setOrigin(0, 0);

		// lightBackground21
		const lightBackground21 = this.add.image(67.7, -4.8, "light", "Shape_21");
		lightBackground21.setOrigin(0, 0);

		// lightBackground22
		const lightBackground22 = this.add.image(2, 246.5, "light", "Shape_22");
		lightBackground22.setOrigin(0, 0);

		// lightBackground23
		const lightBackground23 = this.add.image(250.4, 295.6, "light", "Shape_23");
		lightBackground23.setOrigin(0, 0);

		// lightBackground24
		const lightBackground24 = this.add.image(258.9, 370.2, "light", "Shape_24");
		lightBackground24.setOrigin(0, 0);

		// lightBackground25
		const lightBackground25 = this.add.image(403.8, 461.9, "light", "Shape_25");
		lightBackground25.setOrigin(0, 0);

		// lightBackground26
		const lightBackground26 = this.add.image(873, 272.9, "light", "Shape_26");
		lightBackground26.setOrigin(0, 0);

		// lightBackground27
		const lightBackground27 = this.add.image(1163.7, 447.4, "light", "Shape_27");
		lightBackground27.setOrigin(0, 0);

		// lightBackground28
		const lightBackground28 = this.add.image(1179.5, 467, "light", "Shape_28");
		lightBackground28.setOrigin(0, 0);

		// lightBackground29
		const lightBackground29 = this.add.image(1189.5, 485.1, "light", "Shape_29");
		lightBackground29.setOrigin(0, 0);

		// lightBackground30
		const lightBackground30 = this.add.image(1202.3, 506.5, "light", "Shape_30");
		lightBackground30.setOrigin(0, 0);

		// lightBackground31
		const lightBackground31 = this.add.image(1216.4, 525.2, "light", "Shape_31");
		lightBackground31.setOrigin(0, 0);

		// lightBackground32
		const lightBackground32 = this.add.image(1145.8, 466.8, "light", "Shape_32");
		lightBackground32.setOrigin(0, 0);

		// lightBackground33
		const lightBackground33 = this.add.image(1156.5, 483.6, "light", "Shape_33");
		lightBackground33.setOrigin(0, 0);

		// lightBackground34
		const lightBackground34 = this.add.image(1168.6, 497.8, "light", "Shape_34");
		lightBackground34.setOrigin(0, 0);

		// lightBackground35
		const lightBackground35 = this.add.image(1186.2, 515.4, "light", "Shape_35");
		lightBackground35.setOrigin(0, 0);

		// lightBackground352
		const lightBackground352 = this.add.image(1186.2, 515.4, "light", "Shape_35");
		lightBackground352.setOrigin(0, 0);

		// lightBackground36
		const lightBackground36 = this.add.image(1142.1, 443.5, "light", "Shape_36");
		lightBackground36.setOrigin(0, 0);

		// lightBackground37
		const lightBackground37 = this.add.image(1162, 461.2, "light", "Shape_37");
		lightBackground37.setOrigin(0, 0);

		// lightBackground38
		const lightBackground38 = this.add.image(1172.9, 477.3, "light", "Shape_38");
		lightBackground38.setOrigin(0, 0);

		// lightBackground39
		const lightBackground39 = this.add.image(1179.8, 501, "light", "Shape_39");
		lightBackground39.setOrigin(0, 0);

		// lightBackground40
		const lightBackground40 = this.add.image(1198.8, 517.7, "light", "Shape_40");
		lightBackground40.setOrigin(0, 0);

		// lightBackground392
		const lightBackground392 = this.add.image(1210.6, 541, "light", "Shape_39");
		lightBackground392.setOrigin(0, 0);

		// lightBackground282
		const lightBackground282 = this.add.image(1201.9, 541.8, "light", "Shape_28");
		lightBackground282.setOrigin(0, 0);

		// lightBackground272
		const lightBackground272 = this.add.image(1232.1, 546.6, "light", "Shape_27");
		lightBackground272.setOrigin(0, 0);

		// lightBackground372
		const lightBackground372 = this.add.image(1230.8, 558, "light", "Shape_37");
		lightBackground372.setOrigin(0, 0);

		// lightBackground292
		const lightBackground292 = this.add.image(1216.2466, 558.3918, "light", "Shape_29");
		lightBackground292.setOrigin(0, 0);
		lightBackground292.scaleX = 0.9996;
		lightBackground292.scaleY = 0.9996;
		lightBackground292.angle = -6.0141;

		// lightBackground273
		const lightBackground273 = this.add.image(1247.7, 563, "light", "Shape_27");
		lightBackground273.setOrigin(0, 0);

		// lightBackground302
		const lightBackground302 = this.add.image(1234, 578.3, "light", "Shape_30");
		lightBackground302.setOrigin(0, 0);
		lightBackground302.scaleX = 0.9998;
		lightBackground302.scaleY = 0.9998;
		lightBackground302.angle = 3.769;

		// lightBackground362
		const lightBackground362 = this.add.image(1242.5, 574.7, "light", "Shape_36");
		lightBackground362.setOrigin(0, 0);

		// lightBackground274
		const lightBackground274 = this.add.image(1169.3, 533, "light", "Shape_27");
		lightBackground274.setOrigin(0, 0);

		// lightBackground363
		const lightBackground363 = this.add.image(1162.9, 513.1, "light", "Shape_36");
		lightBackground363.setOrigin(0, 0);

		// lightBackground393
		const lightBackground393 = this.add.image(1143.3971, 497.8668, "light", "Shape_39");
		lightBackground393.setOrigin(0, 0);
		lightBackground393.scaleX = 0.9995;
		lightBackground393.scaleY = 0.9995;
		lightBackground393.angle = -9.5667;

		// lightBackground373
		const lightBackground373 = this.add.image(1140.64, 473.8662, "light", "Shape_37");
		lightBackground373.setOrigin(0, 0);
		lightBackground373.scaleX = 0.9997;
		lightBackground373.scaleY = 0.9997;
		lightBackground373.angle = 6.0616;

		// lightBackground402
		const lightBackground402 = this.add.image(1213.9856, 571.2325, "light", "Shape_40");
		lightBackground402.setOrigin(0, 0);
		lightBackground402.scaleX = 0.9997;
		lightBackground402.scaleY = 0.9997;
		lightBackground402.angle = 4.5418;

		// lightBackground403
		const lightBackground403 = this.add.image(1128.9571, 458.7854, "light", "Shape_40");
		lightBackground403.setOrigin(0, 0);
		lightBackground403.scaleX = 0.9995;
		lightBackground403.scaleY = 0.9995;
		lightBackground403.angle = 8.0153;

		// lightBackground374
		const lightBackground374 = this.add.image(1198, 551.6, "light", "Shape_37");
		lightBackground374.setOrigin(0, 0);

		// lightBackground394
		const lightBackground394 = this.add.image(1179, 536.2, "light", "Shape_39");
		lightBackground394.setOrigin(0, 0);

		// lightBackground275
		const lightBackground275 = this.add.image(1148.7, 516.6, "light", "Shape_27");
		lightBackground275.setOrigin(0, 0);
		lightBackground275.scaleX = 1.1616;
		lightBackground275.scaleY = 0.9948;
		lightBackground275.angle = -1.2781;

		// lightBackground303
		const lightBackground303 = this.add.image(1136.4, 496.4, "light", "Shape_30");
		lightBackground303.setOrigin(0, 0);
		lightBackground303.scaleX = 0.786;
		lightBackground303.scaleY = 1.1633;
		lightBackground303.angle = -0.8643;

		// lightBackground404
		const lightBackground404 = this.add.image(1152.5571, 525.9854, "light", "Shape_40");
		lightBackground404.setOrigin(0, 0);
		lightBackground404.scaleX = 0.9995;
		lightBackground404.scaleY = 0.9995;
		lightBackground404.angle = 8.0153;

		// lightBackground304
		const lightBackground304 = this.add.image(1124.8, 483.1, "light", "Shape_30");
		lightBackground304.setOrigin(0, 0);
		lightBackground304.scaleX = 0.9998;
		lightBackground304.scaleY = 0.9998;
		lightBackground304.angle = 3.769;

		// lightBackground342
		const lightBackground342 = this.add.image(1183.4, 550.2, "light", "Shape_34");
		lightBackground342.setOrigin(0, 0);
		lightBackground342.scaleX = 1.0095;
		lightBackground342.scaleY = 0.9906;
		lightBackground342.angle = 7.8529;

		// lightBackground405
		const lightBackground405 = this.add.image(1165.4954, 546.9835, "light", "Shape_40");
		lightBackground405.setOrigin(0, 0);
		lightBackground405.scaleX = 0.9999;
		lightBackground405.scaleY = 0.9999;
		lightBackground405.angle = 2.5042;

		// lightBackground293
		const lightBackground293 = this.add.image(1197.5988, 573.6962, "light", "Shape_29");
		lightBackground293.setOrigin(0, 0);
		lightBackground293.scaleX = 1.0096;
		lightBackground293.scaleY = 0.9899;
		lightBackground293.angle = 3.9864;

		// lightBackground382
		const lightBackground382 = this.add.image(1179.0941, 567.0641, "light", "Shape_38");
		lightBackground382.setOrigin(0, 0);
		lightBackground382.scaleX = 0.9995;
		lightBackground382.scaleY = 0.9995;
		lightBackground382.angle = -0.8118;

		// lightBackground276
		const lightBackground276 = this.add.image(1155, 547.2, "light", "Shape_27");
		lightBackground276.setOrigin(0, 0);
		lightBackground276.scaleX = 0.9986;
		lightBackground276.scaleY = 0.9986;
		lightBackground276.angle = 1.7065;

		// lightBackground353
		const lightBackground353 = this.add.image(1134.6, 525.6, "light", "Shape_35");
		lightBackground353.setOrigin(0, 0);
		lightBackground353.scaleX = 0.9971;
		lightBackground353.scaleY = 0.9971;
		lightBackground353.angle = -4.6916;

		// lightBackground294
		const lightBackground294 = this.add.image(1133.5, 445.5, "light", "Shape_29");
		lightBackground294.setOrigin(0, 0);

		// lightBackground277
		const lightBackground277 = this.add.image(1149.7, 429.4, "light", "Shape_27");
		lightBackground277.setOrigin(0, 0);

		// lightBackground375
		const lightBackground375 = this.add.image(1131.6, 423.2, "light", "Shape_37");
		lightBackground375.setOrigin(0, 0);

		// lightBackground406
		const lightBackground406 = this.add.image(1235.4418, 521.8734, "light", "Shape_40");
		lightBackground406.setOrigin(0, 0);
		lightBackground406.scaleX = 0.9991;
		lightBackground406.scaleY = 0.9991;
		lightBackground406.angle = 9.235;

		// lightBackground376
		const lightBackground376 = this.add.image(1254, 541.6, "light", "Shape_37");
		lightBackground376.setOrigin(0, 0);

		// lightBackground305
		const lightBackground305 = this.add.image(1251.5, 532.5, "light", "Shape_30");
		lightBackground305.setOrigin(0, 0);

		// lightBackground395
		const lightBackground395 = this.add.image(1211.7995, 504.9858, "light", "Shape_39");
		lightBackground395.setOrigin(0, 0);
		lightBackground395.scaleX = 0.9998;
		lightBackground395.scaleY = 0.9998;
		lightBackground395.angle = -4.0618;

		// lightBackground354
		const lightBackground354 = this.add.image(1234.2, 507.8, "light", "Shape_35");
		lightBackground354.setOrigin(0, 0);

		// lightBackground295
		const lightBackground295 = this.add.image(1223.1, 486.7, "light", "Shape_29");
		lightBackground295.setOrigin(0, 0);

		// lightBackground364
		const lightBackground364 = this.add.image(1199.7, 482.3, "light", "Shape_36");
		lightBackground364.setOrigin(0, 0);

		// lightBackground306
		const lightBackground306 = this.add.image(1208.3, 469.3, "light", "Shape_30");
		lightBackground306.setOrigin(0, 0);
		lightBackground306.scaleX = 1.0093;
		lightBackground306.scaleY = 0.9908;
		lightBackground306.angle = 7.7645;

		// lightBackground407
		const lightBackground407 = this.add.image(1192.2231, 459.5863, "light", "Shape_40");
		lightBackground407.setOrigin(0, 0);
		lightBackground407.scaleX = 0.9994;
		lightBackground407.scaleY = 0.9994;
		lightBackground407.angle = 10.7976;

		// lightBackground296
		const lightBackground296 = this.add.image(1198.0794, 448.2187, "light", "Shape_29");
		lightBackground296.setOrigin(0, 0);
		lightBackground296.scaleX = 1.0073;
		lightBackground296.scaleY = 0.8771;
		lightBackground296.angle = 2.7984;

		// lightBackground396
		const lightBackground396 = this.add.image(1172.6934, 449.9498, "light", "Shape_39");
		lightBackground396.setOrigin(0, 0);
		lightBackground396.scaleX = 0.9992;
		lightBackground396.scaleY = 0.9992;
		lightBackground396.angle = -14.5364;

		// lightBackground283
		const lightBackground283 = this.add.image(1183.9, 432.6, "light", "Shape_28");
		lightBackground283.setOrigin(0, 0);

		// lightBackground383
		const lightBackground383 = this.add.image(1169.8941, 426.2641, "light", "Shape_38");
		lightBackground383.setOrigin(0, 0);
		lightBackground383.scaleX = 0.9995;
		lightBackground383.scaleY = 0.9995;
		lightBackground383.angle = -0.8118;

		// lightBackground377
		const lightBackground377 = this.add.image(1239.8972, 487.8191, "light", "Shape_37");
		lightBackground377.setOrigin(0, 0);
		lightBackground377.scaleX = 0.8934;
		lightBackground377.scaleY = 0.9997;
		lightBackground377.angle = -4.3277;

		// lightBackground365
		const lightBackground365 = this.add.image(1218.9, 463.5, "light", "Shape_36");
		lightBackground365.setOrigin(0, 0);

		// lightBackground397
		const lightBackground397 = this.add.image(1200.6955, 453.8574, "light", "Shape_39");
		lightBackground397.setOrigin(0, 0);
		lightBackground397.scaleX = 1.0006;
		lightBackground397.scaleY = 0.9983;
		lightBackground397.angle = -12.2932;

		// lightBackground297
		const lightBackground297 = this.add.image(1225.686, 450.4989, "light", "Shape_29");
		lightBackground297.setOrigin(0, 0);
		lightBackground297.scaleX = 0.9993;
		lightBackground297.scaleY = 0.9993;
		lightBackground297.angle = 0.5731;

		// lightBackground398
		const lightBackground398 = this.add.image(1223, 593.4, "light", "Shape_39");
		lightBackground398.setOrigin(0, 0);

		// lightBackground312
		const lightBackground312 = this.add.image(1245.3, 600.8, "light", "Shape_31");
		lightBackground312.setOrigin(0, 0);
		lightBackground312.scaleX = 0.9996;
		lightBackground312.scaleY = 0.9996;
		lightBackground312.angle = -6.3115;

		// lightBackground366
		const lightBackground366 = this.add.image(1192.9962, 586.4704, "light", "Shape_36");
		lightBackground366.setOrigin(0, 0);
		lightBackground366.scaleX = 0.9997;
		lightBackground366.scaleY = 0.9997;
		lightBackground366.angle = 5.7748;

		// lightBackground284
		const lightBackground284 = this.add.image(1215.5, 593, "light", "Shape_28");
		lightBackground284.setOrigin(0, 0);

		// lightBackground399
		const lightBackground399 = this.add.image(1143.4, 564.6, "light", "Shape_39");
		lightBackground399.setOrigin(0, 0);

		// lightBackground367
		const lightBackground367 = this.add.image(1241.4667, 608.4102, "light", "Shape_36");
		lightBackground367.setOrigin(0, 0);
		lightBackground367.scaleX = 0.9986;
		lightBackground367.scaleY = 0.9986;
		lightBackground367.angle = 17.4963;

		// lightBackground278
		const lightBackground278 = this.add.image(1227.1, 607.4, "light", "Shape_27");
		lightBackground278.setOrigin(0, 0);
		lightBackground278.scaleX = 1.1616;
		lightBackground278.scaleY = 0.9948;
		lightBackground278.angle = -1.2781;

		// lightBackground279
		const lightBackground279 = this.add.image(1262, 619.2, "light", "Shape_27");
		lightBackground279.setOrigin(0, 0);
		lightBackground279.scaleX = 0.9994;
		lightBackground279.scaleY = 0.9994;
		lightBackground279.angle = 10.2642;

		// lightBackground408
		const lightBackground408 = this.add.image(1262.4512, 596.2248, "light", "Shape_40");
		lightBackground408.setOrigin(0, 0);
		lightBackground408.scaleX = 0.9995;
		lightBackground408.scaleY = 0.9995;
		lightBackground408.angle = 8.5601;

		// lightBackground409
		const lightBackground409 = this.add.image(1276.975, 618.0272, "light", "Shape_40");
		lightBackground409.setOrigin(0, 0);
		lightBackground409.scaleX = 0.9986;
		lightBackground409.scaleY = 0.9986;
		lightBackground409.angle = 25.8289;

		// lightBackground355
		const lightBackground355 = this.add.image(1263, 577.8, "light", "Shape_35");
		lightBackground355.setOrigin(0, 0);

		// lightBackground2710
		const lightBackground2710 = this.add.image(922.1, 303.4, "light", "Shape_27");
		lightBackground2710.setOrigin(0, 0);

		// lightBackground285
		const lightBackground285 = this.add.image(937.9, 323, "light", "Shape_28");
		lightBackground285.setOrigin(0, 0);

		// lightBackground298
		const lightBackground298 = this.add.image(947.9, 341.1, "light", "Shape_29");
		lightBackground298.setOrigin(0, 0);

		// lightBackground307
		const lightBackground307 = this.add.image(960.7, 362.5, "light", "Shape_30");
		lightBackground307.setOrigin(0, 0);

		// lightBackground313
		const lightBackground313 = this.add.image(974.8, 381.2, "light", "Shape_31");
		lightBackground313.setOrigin(0, 0);

		// lightBackground322
		const lightBackground322 = this.add.image(904.2, 322.8, "light", "Shape_32");
		lightBackground322.setOrigin(0, 0);

		// lightBackground332
		const lightBackground332 = this.add.image(914.9, 339.6, "light", "Shape_33");
		lightBackground332.setOrigin(0, 0);

		// lightBackground343
		const lightBackground343 = this.add.image(927, 353.8, "light", "Shape_34");
		lightBackground343.setOrigin(0, 0);

		// lightBackground356
		const lightBackground356 = this.add.image(944.6, 371.4, "light", "Shape_35");
		lightBackground356.setOrigin(0, 0);

		// lightBackground357
		const lightBackground357 = this.add.image(944.6, 371.4, "light", "Shape_35");
		lightBackground357.setOrigin(0, 0);

		// lightBackground368
		const lightBackground368 = this.add.image(900.5, 299.5, "light", "Shape_36");
		lightBackground368.setOrigin(0, 0);

		// lightBackground378
		const lightBackground378 = this.add.image(920.4, 317.2, "light", "Shape_37");
		lightBackground378.setOrigin(0, 0);

		// lightBackground384
		const lightBackground384 = this.add.image(931.3, 333.3, "light", "Shape_38");
		lightBackground384.setOrigin(0, 0);

		// lightBackground3910
		const lightBackground3910 = this.add.image(938.2, 357, "light", "Shape_39");
		lightBackground3910.setOrigin(0, 0);

		// lightBackground4010
		const lightBackground4010 = this.add.image(957.2, 373.7, "light", "Shape_40");
		lightBackground4010.setOrigin(0, 0);

		// lightBackground3911
		const lightBackground3911 = this.add.image(969, 397, "light", "Shape_39");
		lightBackground3911.setOrigin(0, 0);

		// lightBackground286
		const lightBackground286 = this.add.image(960.3, 397.8, "light", "Shape_28");
		lightBackground286.setOrigin(0, 0);

		// lightBackground2711
		const lightBackground2711 = this.add.image(990.5, 402.6, "light", "Shape_27");
		lightBackground2711.setOrigin(0, 0);

		// lightBackground379
		const lightBackground379 = this.add.image(989.2, 414, "light", "Shape_37");
		lightBackground379.setOrigin(0, 0);

		// lightBackground299
		const lightBackground299 = this.add.image(974.6466, 414.3918, "light", "Shape_29");
		lightBackground299.setOrigin(0, 0);
		lightBackground299.scaleX = 0.9996;
		lightBackground299.scaleY = 0.9996;
		lightBackground299.angle = -6.0141;

		// lightBackground2712
		const lightBackground2712 = this.add.image(1006.1, 419, "light", "Shape_27");
		lightBackground2712.setOrigin(0, 0);

		// lightBackground308
		const lightBackground308 = this.add.image(992.4, 434.3, "light", "Shape_30");
		lightBackground308.setOrigin(0, 0);
		lightBackground308.scaleX = 0.9998;
		lightBackground308.scaleY = 0.9998;
		lightBackground308.angle = 3.769;

		// lightBackground369
		const lightBackground369 = this.add.image(1000.9, 430.7, "light", "Shape_36");
		lightBackground369.setOrigin(0, 0);

		// lightBackground2713
		const lightBackground2713 = this.add.image(927.7, 389, "light", "Shape_27");
		lightBackground2713.setOrigin(0, 0);

		// lightBackground3610
		const lightBackground3610 = this.add.image(921.3999, 368.5068, "light", "Shape_36");
		lightBackground3610.setOrigin(0, 0);
		lightBackground3610.angle = 0.5561;

		// lightBackground3912
		const lightBackground3912 = this.add.image(901.7971, 353.8668, "light", "Shape_39");
		lightBackground3912.setOrigin(0, 0);
		lightBackground3912.scaleX = 0.9995;
		lightBackground3912.scaleY = 0.9995;
		lightBackground3912.angle = -9.5667;

		// lightBackground3710
		const lightBackground3710 = this.add.image(899.04, 329.8662, "light", "Shape_37");
		lightBackground3710.setOrigin(0, 0);
		lightBackground3710.scaleX = 0.9997;
		lightBackground3710.scaleY = 0.9997;
		lightBackground3710.angle = 6.0616;

		// lightBackground4011
		const lightBackground4011 = this.add.image(972.3856, 427.2325, "light", "Shape_40");
		lightBackground4011.setOrigin(0, 0);
		lightBackground4011.scaleX = 0.9997;
		lightBackground4011.scaleY = 0.9997;
		lightBackground4011.angle = 4.5418;

		// lightBackground4012
		const lightBackground4012 = this.add.image(886.5571, 314.3854, "light", "Shape_40");
		lightBackground4012.setOrigin(0, 0);
		lightBackground4012.scaleX = 0.9995;
		lightBackground4012.scaleY = 0.9995;
		lightBackground4012.angle = 8.0153;

		// lightBackground3711
		const lightBackground3711 = this.add.image(956.4, 407.6, "light", "Shape_37");
		lightBackground3711.setOrigin(0, 0);

		// lightBackground3913
		const lightBackground3913 = this.add.image(937.4, 392.2, "light", "Shape_39");
		lightBackground3913.setOrigin(0, 0);

		// lightBackground2714
		const lightBackground2714 = this.add.image(906.5, 370.2, "light", "Shape_27");
		lightBackground2714.setOrigin(0, 0);
		lightBackground2714.scaleX = 1.1973;
		lightBackground2714.scaleY = 0.9651;
		lightBackground2714.angle = 9.1281;

		// lightBackground4013
		const lightBackground4013 = this.add.image(893.2354, 361.4111, "light", "Shape_40");
		lightBackground4013.setOrigin(0, 0);
		lightBackground4013.scaleX = 0.9991;
		lightBackground4013.scaleY = 0.9458;
		lightBackground4013.angle = 9.757;

		// lightBackground309
		const lightBackground309 = this.add.image(894, 351.2, "light", "Shape_30");
		lightBackground309.setOrigin(0, 0);
		lightBackground309.scaleX = 0.7943;
		lightBackground309.scaleY = 1.2789;
		lightBackground309.angle = 9.2213;

		// lightBackground4014
		const lightBackground4014 = this.add.image(910.9571, 381.9854, "light", "Shape_40");
		lightBackground4014.setOrigin(0, 0);
		lightBackground4014.scaleX = 0.9995;
		lightBackground4014.scaleY = 0.9995;
		lightBackground4014.angle = 8.0153;

		// lightBackground344
		const lightBackground344 = this.add.image(941.8, 407, "light", "Shape_34");
		lightBackground344.setOrigin(0, 0);
		lightBackground344.scaleX = 1.0042;
		lightBackground344.scaleY = 0.9958;
		lightBackground344.angle = 5.2232;

		// lightBackground4015
		const lightBackground4015 = this.add.image(923.8954, 402.9835, "light", "Shape_40");
		lightBackground4015.setOrigin(0, 0);
		lightBackground4015.scaleX = 0.9999;
		lightBackground4015.scaleY = 0.9999;
		lightBackground4015.angle = 2.5042;

		// lightBackground2910
		const lightBackground2910 = this.add.image(955.9988, 429.6962, "light", "Shape_29");
		lightBackground2910.setOrigin(0, 0);
		lightBackground2910.scaleX = 1.0096;
		lightBackground2910.scaleY = 0.9899;
		lightBackground2910.angle = 3.9864;

		// lightBackground385
		const lightBackground385 = this.add.image(937.4941, 423.0641, "light", "Shape_38");
		lightBackground385.setOrigin(0, 0);
		lightBackground385.scaleX = 0.9995;
		lightBackground385.scaleY = 0.9995;
		lightBackground385.angle = -0.8118;

		// lightBackground2715
		const lightBackground2715 = this.add.image(913.4, 403.2, "light", "Shape_27");
		lightBackground2715.setOrigin(0, 0);
		lightBackground2715.scaleX = 0.9986;
		lightBackground2715.scaleY = 0.9986;
		lightBackground2715.angle = 1.7065;

		// lightBackground358
		const lightBackground358 = this.add.image(891.1, 383.7, "light", "Shape_35");
		lightBackground358.setOrigin(0, 0);
		lightBackground358.scaleX = 0.9971;
		lightBackground358.scaleY = 0.9029;
		lightBackground358.angle = -4.6916;

		// lightBackground3914
		const lightBackground3914 = this.add.image(889.4, 398.2, "light", "Shape_39");
		lightBackground3914.setOrigin(0, 0);

		// lightBackground2911
		const lightBackground2911 = this.add.image(890.7, 298.1692, "light", "Shape_29");
		lightBackground2911.setOrigin(0, 0);
		lightBackground2911.scaleX = 1.0009;
		lightBackground2911.scaleY = 1.1912;
		lightBackground2911.angle = 2.4613;

		// lightBackground2716
		const lightBackground2716 = this.add.image(908.1, 285.4, "light", "Shape_27");
		lightBackground2716.setOrigin(0, 0);

		// lightBackground3712
		const lightBackground3712 = this.add.image(890.4, 278.4, "light", "Shape_37");
		lightBackground3712.setOrigin(0, 0);

		// lightBackground4016
		const lightBackground4016 = this.add.image(993.6556, 377.8082, "light", "Shape_40");
		lightBackground4016.setOrigin(0, 0);
		lightBackground4016.scaleX = 1.0507;
		lightBackground4016.scaleY = 0.9991;
		lightBackground4016.angle = 9.2355;

		// lightBackground3713
		const lightBackground3713 = this.add.image(1013.5781, 397.6, "light", "Shape_37");
		lightBackground3713.setOrigin(0, 0);
		lightBackground3713.scaleX = 0.7701;

		// lightBackground3010
		const lightBackground3010 = this.add.image(1010.2, 387.5, "light", "Shape_30");
		lightBackground3010.setOrigin(0, 0);
		lightBackground3010.scaleX = 1.0092;
		lightBackground3010.scaleY = 0.9902;
		lightBackground3010.angle = 1.5648;

		// lightBackground359
		const lightBackground359 = this.add.image(993, 364.6, "light", "Shape_35");
		lightBackground359.setOrigin(0, 0);
		lightBackground359.scaleY = 0.9385;

		// lightBackground2912
		const lightBackground2912 = this.add.image(981.5, 342.7, "light", "Shape_29");
		lightBackground2912.setOrigin(0, 0);

		// lightBackground3611
		const lightBackground3611 = this.add.image(958.1, 338.3, "light", "Shape_36");
		lightBackground3611.setOrigin(0, 0);

		// lightBackground3011
		const lightBackground3011 = this.add.image(966.7, 325.3, "light", "Shape_30");
		lightBackground3011.setOrigin(0, 0);
		lightBackground3011.scaleX = 1.0093;
		lightBackground3011.scaleY = 0.9908;
		lightBackground3011.angle = 7.7645;

		// lightBackground4017
		const lightBackground4017 = this.add.image(950.6231, 315.5863, "light", "Shape_40");
		lightBackground4017.setOrigin(0, 0);
		lightBackground4017.scaleX = 0.9994;
		lightBackground4017.scaleY = 0.9994;
		lightBackground4017.angle = 10.7976;

		// lightBackground2913
		const lightBackground2913 = this.add.image(957.2794, 304.2187, "light", "Shape_29");
		lightBackground2913.setOrigin(0, 0);
		lightBackground2913.scaleX = 1.0073;
		lightBackground2913.scaleY = 0.8771;
		lightBackground2913.angle = 2.7984;

		// lightBackground3915
		const lightBackground3915 = this.add.image(931.0934, 305.9498, "light", "Shape_39");
		lightBackground3915.setOrigin(0, 0);
		lightBackground3915.scaleX = 0.9992;
		lightBackground3915.scaleY = 0.9992;
		lightBackground3915.angle = -14.5364;

		// lightBackground3714
		const lightBackground3714 = this.add.image(996.2972, 343.4191, "light", "Shape_37");
		lightBackground3714.setOrigin(0, 0);
		lightBackground3714.scaleX = 0.8934;
		lightBackground3714.scaleY = 0.9997;
		lightBackground3714.angle = -4.3277;

		// lightBackground3916
		const lightBackground3916 = this.add.image(970.1995, 360.9858, "light", "Shape_39");
		lightBackground3916.setOrigin(0, 0);
		lightBackground3916.scaleX = 0.9998;
		lightBackground3916.scaleY = 0.9998;
		lightBackground3916.angle = -4.0618;

		// lightBackground3612
		const lightBackground3612 = this.add.image(975.7, 320.3, "light", "Shape_36");
		lightBackground3612.setOrigin(0, 0);

		// lightBackground3917
		const lightBackground3917 = this.add.image(962.7986, 307.4764, "light", "Shape_39");
		lightBackground3917.setOrigin(0, 0);
		lightBackground3917.scaleY = 0.9978;
		lightBackground3917.angle = -6.7741;

		// lightBackground3918
		const lightBackground3918 = this.add.image(981.4, 449.4, "light", "Shape_39");
		lightBackground3918.setOrigin(0, 0);

		// lightBackground314
		const lightBackground314 = this.add.image(1003.7, 456.8, "light", "Shape_31");
		lightBackground314.setOrigin(0, 0);
		lightBackground314.scaleX = 0.9996;
		lightBackground314.scaleY = 0.9996;
		lightBackground314.angle = -6.3115;

		// lightBackground3613
		const lightBackground3613 = this.add.image(951.3962, 442.4704, "light", "Shape_36");
		lightBackground3613.setOrigin(0, 0);
		lightBackground3613.scaleX = 0.9997;
		lightBackground3613.scaleY = 0.9997;
		lightBackground3613.angle = 5.7748;

		// lightBackground287
		const lightBackground287 = this.add.image(973.9, 449, "light", "Shape_28");
		lightBackground287.setOrigin(0, 0);

		// lightBackground3614
		const lightBackground3614 = this.add.image(999.8667, 464.4102, "light", "Shape_36");
		lightBackground3614.setOrigin(0, 0);
		lightBackground3614.scaleX = 0.9986;
		lightBackground3614.scaleY = 0.9986;
		lightBackground3614.angle = 17.4963;

		// lightBackground2717
		const lightBackground2717 = this.add.image(984.7, 464.6, "light", "Shape_27");
		lightBackground2717.setOrigin(0, 0);
		lightBackground2717.scaleX = 1.1616;
		lightBackground2717.scaleY = 0.9948;
		lightBackground2717.angle = -1.2781;

		// lightBackground2718
		const lightBackground2718 = this.add.image(1020.4, 475.2, "light", "Shape_27");
		lightBackground2718.setOrigin(0, 0);
		lightBackground2718.scaleX = 0.9994;
		lightBackground2718.scaleY = 0.9994;
		lightBackground2718.angle = 10.2642;

		// lightBackground4018
		const lightBackground4018 = this.add.image(1020.8512, 452.2248, "light", "Shape_40");
		lightBackground4018.setOrigin(0, 0);
		lightBackground4018.scaleX = 0.9995;
		lightBackground4018.scaleY = 0.9995;
		lightBackground4018.angle = 8.5601;

		// lightBackground3510
		const lightBackground3510 = this.add.image(1023.4, 434.2, "light", "Shape_35");
		lightBackground3510.setOrigin(0, 0);
		lightBackground3510.scaleY = 0.9692;

		// lightBackground315
		const lightBackground315 = this.add.image(998.4, 327.2, "light", "Shape_31");
		lightBackground315.setOrigin(0, 0);
		lightBackground315.scaleX = 1.0127;
		lightBackground315.scaleY = 0.9874;
		lightBackground315.angle = -9.0905;

		// lightBackground4019
		const lightBackground4019 = this.add.image(1011.6556, 362.2082, "light", "Shape_40");
		lightBackground4019.setOrigin(0, 0);
		lightBackground4019.scaleX = 1.0507;
		lightBackground4019.scaleY = 0.9991;
		lightBackground4019.angle = 9.2355;

		// lightBackground3615
		const lightBackground3615 = this.add.image(1017.7998, 414.8159, "light", "Shape_36");
		lightBackground3615.setOrigin(0, 0);
		lightBackground3615.angle = 1.3046;

		// lightBackground2914
		const lightBackground2914 = this.add.image(1026.0183, 404.7317, "light", "Shape_29");
		lightBackground2914.setOrigin(0, 0);
		lightBackground2914.scaleX = 1.0064;
		lightBackground2914.scaleY = 0.8764;
		lightBackground2914.angle = -12.9492;

		// lightBackground2719
		const lightBackground2719 = this.add.image(1012, 349.5, "light", "Shape_27");
		lightBackground2719.setOrigin(0, 0);
		lightBackground2719.scaleX = 1.1611;
		lightBackground2719.scaleY = 0.9944;
		lightBackground2719.angle = 6.523;

		// lightBackground4020
		const lightBackground4020 = this.add.image(920, 282.5, "light", "Shape_40");
		lightBackground4020.setOrigin(0, 0);

		// lightBackground2915
		const lightBackground2915 = this.add.image(938.2608, 285.997, "light", "Shape_29");
		lightBackground2915.setOrigin(0, 0);
		lightBackground2915.scaleX = 0.9988;
		lightBackground2915.scaleY = 0.9988;
		lightBackground2915.angle = -2.492;

		// lightBackground2720
		const lightBackground2720 = this.add.image(985.3, 309.4, "light", "Shape_27");
		lightBackground2720.setOrigin(0, 0);
		lightBackground2720.scaleX = 0.913;
		lightBackground2720.scaleY = 0.913;

		// lightBackground2721
		const lightBackground2721 = this.add.image(974.2, 285.2, "light", "Shape_27");
		lightBackground2721.setOrigin(0, 0);
		lightBackground2721.scaleX = 1.1604;
		lightBackground2721.scaleY = 1.0262;
		lightBackground2721.angle = 16.5558;

		// lightBackground3616
		const lightBackground3616 = this.add.image(952.6995, 282.2251, "light", "Shape_36");
		lightBackground3616.setOrigin(0, 0);
		lightBackground3616.scaleX = 0.9999;
		lightBackground3616.scaleY = 0.849;
		lightBackground3616.angle = 2.0578;

		// lightBackground3919
		const lightBackground3919 = this.add.image(866.3991, 296.1814, "light", "Shape_39");
		lightBackground3919.setOrigin(0, 0);
		lightBackground3919.scaleX = 0.9997;
		lightBackground3919.scaleY = 0.9997;
		lightBackground3919.angle = -5.3267;

		// lightBackground3617
		const lightBackground3617 = this.add.image(1025.4898, 380.4166, "light", "Shape_36");
		lightBackground3617.setOrigin(0, 0);
		lightBackground3617.scaleX = 0.9994;
		lightBackground3617.scaleY = 0.9994;
		lightBackground3617.angle = 9.5964;

		// lightBackground3012
		const lightBackground3012 = this.add.image(1030.3, 371.3, "light", "Shape_30");
		lightBackground3012.setOrigin(0, 0);
		lightBackground3012.scaleX = 1.0093;
		lightBackground3012.scaleY = 0.9908;
		lightBackground3012.angle = 7.7645;

		// lightBackground2722
		const lightBackground2722 = this.add.image(924.8, 264.9, "light", "Shape_27");
		lightBackground2722.setOrigin(0, 0);
		lightBackground2722.scaleX = 1.1605;
		lightBackground2722.scaleY = 0.9939;
		lightBackground2722.angle = 15.5303;

		// lightBackground3920
		const lightBackground3920 = this.add.image(903.2981, 266.173, "light", "Shape_39");
		lightBackground3920.setOrigin(0, 0);
		lightBackground3920.scaleX = 0.9995;
		lightBackground3920.scaleY = 0.9995;
		lightBackground3920.angle = -7.7725;

		// lightBackground4021
		const lightBackground4021 = this.add.image(1043.8472, 397.304, "light", "Shape_40");
		lightBackground4021.setOrigin(0, 0);
		lightBackground4021.scaleX = 0.9988;
		lightBackground4021.scaleY = 0.9988;
		lightBackground4021.angle = 15.2583;

		// lightBackground2723
		const lightBackground2723 = this.add.image(1045.7, 388.6, "light", "Shape_27");
		lightBackground2723.setOrigin(0, 0);

		// lightBackground386
		const lightBackground386 = this.add.image(1015.9012, 323.0985, "light", "Shape_38");
		lightBackground386.setOrigin(0, 0);
		lightBackground386.scaleX = 1.0939;
		lightBackground386.scaleY = 1.102;
		lightBackground386.angle = -0.5539;

		// lightBackground4022
		const lightBackground4022 = this.add.image(1000.2231, 301.5863, "light", "Shape_40");
		lightBackground4022.setOrigin(0, 0);
		lightBackground4022.scaleX = 0.9994;
		lightBackground4022.scaleY = 0.9994;
		lightBackground4022.angle = 10.7976;

		// lightBackground3618
		const lightBackground3618 = this.add.image(987.8898, 284.4166, "light", "Shape_36");
		lightBackground3618.setOrigin(0, 0);
		lightBackground3618.scaleX = 0.9994;
		lightBackground3618.scaleY = 0.9994;
		lightBackground3618.angle = 9.5964;

		// lightBackground2916
		const lightBackground2916 = this.add.image(1015.5192, 306.276, "light", "Shape_29");
		lightBackground2916.setOrigin(0, 0);
		lightBackground2916.scaleX = 0.9143;
		lightBackground2916.scaleY = 1.5285;
		lightBackground2916.angle = -14.0395;

		// lightBackground2917
		const lightBackground2917 = this.add.image(1008.0265, 292.2055, "light", "Shape_29");
		lightBackground2917.setOrigin(0, 0);
		lightBackground2917.scaleX = 1.0054;
		lightBackground2917.scaleY = 0.8755;
		lightBackground2917.angle = 5.3214;

		// lightBackground3013
		const lightBackground3013 = this.add.image(991.1, 275.7, "light", "Shape_30");
		lightBackground3013.setOrigin(0, 0);
		lightBackground3013.scaleX = 1.0093;
		lightBackground3013.scaleY = 0.9908;
		lightBackground3013.angle = 7.7645;

		// lightBackground3619
		const lightBackground3619 = this.add.image(936.1962, 263.6704, "light", "Shape_36");
		lightBackground3619.setOrigin(0, 0);
		lightBackground3619.scaleX = 0.9997;
		lightBackground3619.scaleY = 0.9997;
		lightBackground3619.angle = 5.7748;

		// lightBackground316
		const lightBackground316 = this.add.image(949.2, 273.5, "light", "Shape_31");
		lightBackground316.setOrigin(0, 0);
		lightBackground316.scaleX = 1.003;
		lightBackground316.scaleY = 0.9936;
		lightBackground316.angle = -17.1862;

		// lightBackground387
		const lightBackground387 = this.add.image(1032.1, 348.9, "light", "Shape_38");
		lightBackground387.setOrigin(0, 0);

		// lightBackground2918
		const lightBackground2918 = this.add.image(1035.1797, 329.1041, "light", "Shape_29");
		lightBackground2918.setOrigin(0, 0);
		lightBackground2918.scaleX = 1.0712;
		lightBackground2918.scaleY = 1.3041;
		lightBackground2918.angle = -8.8118;

		// lightBackground3715
		const lightBackground3715 = this.add.image(1051.4675, 368.7588, "light", "Shape_37");
		lightBackground3715.setOrigin(0, 0);
		lightBackground3715.scaleX = 0.7693;
		lightBackground3715.scaleY = 0.999;
		lightBackground3715.angle = 9.3233;

		// lightBackground317
		const lightBackground317 = this.add.image(1049.4, 356.1, "light", "Shape_31");
		lightBackground317.setOrigin(0, 0);
		lightBackground317.scaleX = 0.9998;
		lightBackground317.scaleY = 0.9998;
		lightBackground317.angle = -3.0453;

		// lightBackground3620
		const lightBackground3620 = this.add.image(1056.9, 384.7, "light", "Shape_36");
		lightBackground3620.setOrigin(0, 0);

		// lightBackground3014
		const lightBackground3014 = this.add.image(1064.8, 375.3, "light", "Shape_30");
		lightBackground3014.setOrigin(0, 0);
		lightBackground3014.scaleX = 0.9993;
		lightBackground3014.scaleY = 0.9993;
		lightBackground3014.angle = -12.2682;

		// lightBackground2724
		const lightBackground2724 = this.add.image(1080.1, 386.2, "light", "Shape_27");
		lightBackground2724.setOrigin(0, 0);

		// lightBackground3511
		const lightBackground3511 = this.add.image(1093.1, 404.6, "light", "Shape_35");
		lightBackground3511.setOrigin(0, 0);
		lightBackground3511.scaleX = 1.0033;
		lightBackground3511.scaleY = 0.8762;
		lightBackground3511.angle = 9.3598;

		// lightBackground4023
		const lightBackground4023 = this.add.image(1101.3962, 408.8665, "light", "Shape_40");
		lightBackground4023.setOrigin(0, 0);
		lightBackground4023.scaleX = 0.9999;
		lightBackground4023.scaleY = 0.9999;
		lightBackground4023.angle = 2.2722;

		// lightBackground2919
		const lightBackground2919 = this.add.image(878.7, 274.1692, "light", "Shape_29");
		lightBackground2919.setOrigin(0, 0);
		lightBackground2919.scaleX = 1.0009;
		lightBackground2919.scaleY = 1.1912;
		lightBackground2919.angle = 2.4613;

		// lightBackground3716
		const lightBackground3716 = this.add.image(867.6, 260.4, "light", "Shape_37");
		lightBackground3716.setOrigin(0, 0);

		// lightBackground3015
		const lightBackground3015 = this.add.image(893.5, 266.9, "light", "Shape_30");
		lightBackground3015.setOrigin(0, 0);

		// lightBackground3016
		const lightBackground3016 = this.add.image(1104.6, 431.9, "light", "Shape_30");
		lightBackground3016.setOrigin(0, 0);
		lightBackground3016.scaleX = 1.0092;
		lightBackground3016.scaleY = 0.9902;
		lightBackground3016.angle = 1.5648;

		// lightBackground4024
		const lightBackground4024 = this.add.image(875.6818, 343.0173, "light", "Shape_40");
		lightBackground4024.setOrigin(0, 0);
		lightBackground4024.scaleX = 1.0505;
		lightBackground4024.scaleY = 0.999;
		lightBackground4024.angle = 6.7332;

		// lightBackground4025
		const lightBackground4025 = this.add.image(982.7603, 475.0206, "light", "Shape_40");
		lightBackground4025.setOrigin(0, 0);
		lightBackground4025.scaleX = 1.1267;
		lightBackground4025.scaleY = 1.3571;
		lightBackground4025.angle = 9.986;

		// lightBackground3621
		const lightBackground3621 = this.add.image(865.8899, 327.2159, "light", "Shape_36");
		lightBackground3621.setOrigin(0, 0);
		lightBackground3621.scaleX = 0.9994;
		lightBackground3621.scaleY = 0.9994;
		lightBackground3621.angle = 9.5362;

		// lightBackground323
		const lightBackground323 = this.add.image(888.2, 334.7, "light", "Shape_32");
		lightBackground323.setOrigin(0, 0);
		lightBackground323.scaleX = 0.9991;
		lightBackground323.scaleY = 0.8846;
		lightBackground323.angle = 14.6163;

		// lightBackground2725
		const lightBackground2725 = this.add.image(871.6, 311.2, "light", "Shape_27");
		lightBackground2725.setOrigin(0, 0);
		lightBackground2725.scaleX = 1.1561;
		lightBackground2725.scaleY = 1.1406;
		lightBackground2725.angle = 10.2819;

		// lightBackground388
		const lightBackground388 = this.add.image(859.225, 304.6253, "light", "Shape_38");
		lightBackground388.setOrigin(0, 0);
		lightBackground388.scaleX = 0.8047;
		lightBackground388.scaleY = 1.102;
		lightBackground388.angle = -0.5541;

		// lightBackground3921
		const lightBackground3921 = this.add.image(868.1975, 383.1693, "light", "Shape_39");
		lightBackground3921.setOrigin(0, 0);
		lightBackground3921.scaleX = 0.9995;
		lightBackground3921.scaleY = 0.9995;
		lightBackground3921.angle = -8.8238;

		// lightBackground2726
		const lightBackground2726 = this.add.image(875.6, 363.1, "light", "Shape_27");
		lightBackground2726.setOrigin(0, 0);
		lightBackground2726.scaleX = 1.1611;
		lightBackground2726.scaleY = 0.9944;
		lightBackground2726.angle = 6.523;

		// lightBackground389
		const lightBackground389 = this.add.image(857.9104, 361.4109, "light", "Shape_38");
		lightBackground389.setOrigin(0, 0);
		lightBackground389.scaleX = 0.9595;
		lightBackground389.scaleY = 0.8876;
		lightBackground389.angle = -0.554;

		// lightBackground4026
		const lightBackground4026 = this.add.image(968.7682, 459.1532, "light", "Shape_40");
		lightBackground4026.setOrigin(0, 0);
		lightBackground4026.scaleX = 0.9983;
		lightBackground4026.scaleY = 0.9983;
		lightBackground4026.angle = 6.2056;

		// lightBackground3512
		const lightBackground3512 = this.add.image(925.6, 424.1, "light", "Shape_35");
		lightBackground3512.setOrigin(0, 0);
		lightBackground3512.scaleX = 0.7803;
		lightBackground3512.scaleY = 0.7323;
		lightBackground3512.angle = 3.5461;

		// lightBackground2727
		const lightBackground2727 = this.add.image(933.6, 444.5, "light", "Shape_27");
		lightBackground2727.setOrigin(0, 0);
		lightBackground2727.scaleX = 1.136;
		lightBackground2727.scaleY = 1.1613;
		lightBackground2727.angle = 2.0075;

		// lightBackground318
		const lightBackground318 = this.add.image(998.4, 488.4, "light", "Shape_31");
		lightBackground318.setOrigin(0, 0);

		// lightBackground3922
		const lightBackground3922 = this.add.image(945.5997, 476.708, "light", "Shape_39");
		lightBackground3922.setOrigin(0, 0);
		lightBackground3922.scaleX = 0.9994;
		lightBackground3922.scaleY = 0.9994;
		lightBackground3922.angle = 2.2812;

		// lightBackground2920
		const lightBackground2920 = this.add.image(968.3, 482.7341, "light", "Shape_29");
		lightBackground2920.setOrigin(0, 0);
		lightBackground2920.scaleX = 0.9529;
		lightBackground2920.scaleY = 0.9529;

		// lightBackground2728
		const lightBackground2728 = this.add.image(951.7, 467, "light", "Shape_27");
		lightBackground2728.setOrigin(0, 0);
		lightBackground2728.scaleX = 0.913;
		lightBackground2728.scaleY = 0.913;

		// lightBackground3513
		const lightBackground3513 = this.add.image(870.5, 393.2, "light", "Shape_35");
		lightBackground3513.setOrigin(0, 0);
		lightBackground3513.scaleX = 1.0241;
		lightBackground3513.scaleY = 0.8937;
		lightBackground3513.angle = -8.9021;

		// lightBackground41
		const lightBackground41 = this.add.image(857.6, 268.5, "light", "Shape_41");
		lightBackground41.setOrigin(0, 0);

		// lightBackground262
		const lightBackground262 = this.add.image(873, 272.9, "light", "Shape_26");
		lightBackground262.setOrigin(0, 0);

		// lightBackground2729
		const lightBackground2729 = this.add.image(1163.7, 447.4, "light", "Shape_27");
		lightBackground2729.setOrigin(0, 0);

		// lightBackground288
		const lightBackground288 = this.add.image(1179.5, 467, "light", "Shape_28");
		lightBackground288.setOrigin(0, 0);

		// lightBackground2921
		const lightBackground2921 = this.add.image(1189.5, 485.1, "light", "Shape_29");
		lightBackground2921.setOrigin(0, 0);

		// lightBackground3017
		const lightBackground3017 = this.add.image(1202.3, 506.5, "light", "Shape_30");
		lightBackground3017.setOrigin(0, 0);

		// lightBackground319
		const lightBackground319 = this.add.image(1216.4, 525.2, "light", "Shape_31");
		lightBackground319.setOrigin(0, 0);

		// lightBackground324
		const lightBackground324 = this.add.image(1145.8, 466.8, "light", "Shape_32");
		lightBackground324.setOrigin(0, 0);

		// lightBackground333
		const lightBackground333 = this.add.image(1156.5, 483.6, "light", "Shape_33");
		lightBackground333.setOrigin(0, 0);

		// lightBackground345
		const lightBackground345 = this.add.image(1168.6, 497.8, "light", "Shape_34");
		lightBackground345.setOrigin(0, 0);

		// lightBackground3514
		const lightBackground3514 = this.add.image(1186.2, 515.4, "light", "Shape_35");
		lightBackground3514.setOrigin(0, 0);

		// lightBackground3515
		const lightBackground3515 = this.add.image(1186.2, 515.4, "light", "Shape_35");
		lightBackground3515.setOrigin(0, 0);

		// lightBackground3622
		const lightBackground3622 = this.add.image(1142.1, 443.5, "light", "Shape_36");
		lightBackground3622.setOrigin(0, 0);

		// lightBackground3717
		const lightBackground3717 = this.add.image(1162, 461.2, "light", "Shape_37");
		lightBackground3717.setOrigin(0, 0);

		// lightBackground3810
		const lightBackground3810 = this.add.image(1172.9, 477.3, "light", "Shape_38");
		lightBackground3810.setOrigin(0, 0);

		// lightBackground3923
		const lightBackground3923 = this.add.image(1179.8, 501, "light", "Shape_39");
		lightBackground3923.setOrigin(0, 0);

		// lightBackground4027
		const lightBackground4027 = this.add.image(1198.8, 517.7, "light", "Shape_40");
		lightBackground4027.setOrigin(0, 0);

		// lightBackground3924
		const lightBackground3924 = this.add.image(1210.6, 541, "light", "Shape_39");
		lightBackground3924.setOrigin(0, 0);

		// lightBackground289
		const lightBackground289 = this.add.image(1201.9, 541.8, "light", "Shape_28");
		lightBackground289.setOrigin(0, 0);

		// lightBackground2730
		const lightBackground2730 = this.add.image(1232.1, 546.6, "light", "Shape_27");
		lightBackground2730.setOrigin(0, 0);

		// lightBackground3718
		const lightBackground3718 = this.add.image(1230.8, 558, "light", "Shape_37");
		lightBackground3718.setOrigin(0, 0);

		// lightBackground2922
		const lightBackground2922 = this.add.image(1216.2466, 558.3918, "light", "Shape_29");
		lightBackground2922.setOrigin(0, 0);
		lightBackground2922.scaleX = 0.9996;
		lightBackground2922.scaleY = 0.9996;
		lightBackground2922.angle = -6.0141;

		// lightBackground2731
		const lightBackground2731 = this.add.image(1247.7, 563, "light", "Shape_27");
		lightBackground2731.setOrigin(0, 0);

		// lightBackground3018
		const lightBackground3018 = this.add.image(1234, 578.3, "light", "Shape_30");
		lightBackground3018.setOrigin(0, 0);
		lightBackground3018.scaleX = 0.9998;
		lightBackground3018.scaleY = 0.9998;
		lightBackground3018.angle = 3.769;

		// lightBackground3623
		const lightBackground3623 = this.add.image(1242.5, 574.7, "light", "Shape_36");
		lightBackground3623.setOrigin(0, 0);

		// lightBackground2732
		const lightBackground2732 = this.add.image(1169.3, 533, "light", "Shape_27");
		lightBackground2732.setOrigin(0, 0);

		// lightBackground3624
		const lightBackground3624 = this.add.image(1162.9, 513.1, "light", "Shape_36");
		lightBackground3624.setOrigin(0, 0);

		// lightBackground3925
		const lightBackground3925 = this.add.image(1143.3971, 497.8668, "light", "Shape_39");
		lightBackground3925.setOrigin(0, 0);
		lightBackground3925.scaleX = 0.9995;
		lightBackground3925.scaleY = 0.9995;
		lightBackground3925.angle = -9.5667;

		// lightBackground3719
		const lightBackground3719 = this.add.image(1140.64, 473.8662, "light", "Shape_37");
		lightBackground3719.setOrigin(0, 0);
		lightBackground3719.scaleX = 0.9997;
		lightBackground3719.scaleY = 0.9997;
		lightBackground3719.angle = 6.0616;

		// lightBackground4028
		const lightBackground4028 = this.add.image(1213.9856, 571.2325, "light", "Shape_40");
		lightBackground4028.setOrigin(0, 0);
		lightBackground4028.scaleX = 0.9997;
		lightBackground4028.scaleY = 0.9997;
		lightBackground4028.angle = 4.5418;

		// lightBackground4029
		const lightBackground4029 = this.add.image(1128.9571, 458.7854, "light", "Shape_40");
		lightBackground4029.setOrigin(0, 0);
		lightBackground4029.scaleX = 0.9995;
		lightBackground4029.scaleY = 0.9995;
		lightBackground4029.angle = 8.0153;

		// lightBackground3720
		const lightBackground3720 = this.add.image(1198, 551.6, "light", "Shape_37");
		lightBackground3720.setOrigin(0, 0);

		// lightBackground3926
		const lightBackground3926 = this.add.image(1179, 536.2, "light", "Shape_39");
		lightBackground3926.setOrigin(0, 0);

		// lightBackground2733
		const lightBackground2733 = this.add.image(1148.7, 516.6, "light", "Shape_27");
		lightBackground2733.setOrigin(0, 0);
		lightBackground2733.scaleX = 1.1616;
		lightBackground2733.scaleY = 0.9948;
		lightBackground2733.angle = -1.2781;

		// lightBackground3019
		const lightBackground3019 = this.add.image(1136.4, 496.4, "light", "Shape_30");
		lightBackground3019.setOrigin(0, 0);
		lightBackground3019.scaleX = 0.786;
		lightBackground3019.scaleY = 1.1633;
		lightBackground3019.angle = -0.8643;

		// lightBackground4030
		const lightBackground4030 = this.add.image(1152.5571, 525.9854, "light", "Shape_40");
		lightBackground4030.setOrigin(0, 0);
		lightBackground4030.scaleX = 0.9995;
		lightBackground4030.scaleY = 0.9995;
		lightBackground4030.angle = 8.0153;

		// lightBackground3020
		const lightBackground3020 = this.add.image(1124.8, 483.1, "light", "Shape_30");
		lightBackground3020.setOrigin(0, 0);
		lightBackground3020.scaleX = 0.9998;
		lightBackground3020.scaleY = 0.9998;
		lightBackground3020.angle = 3.769;

		// lightBackground346
		const lightBackground346 = this.add.image(1183.4, 550.2, "light", "Shape_34");
		lightBackground346.setOrigin(0, 0);
		lightBackground346.scaleX = 1.0095;
		lightBackground346.scaleY = 0.9906;
		lightBackground346.angle = 7.8529;

		// lightBackground4031
		const lightBackground4031 = this.add.image(1165.4954, 546.9835, "light", "Shape_40");
		lightBackground4031.setOrigin(0, 0);
		lightBackground4031.scaleX = 0.9999;
		lightBackground4031.scaleY = 0.9999;
		lightBackground4031.angle = 2.5042;

		// lightBackground2923
		const lightBackground2923 = this.add.image(1197.5988, 573.6962, "light", "Shape_29");
		lightBackground2923.setOrigin(0, 0);
		lightBackground2923.scaleX = 1.0096;
		lightBackground2923.scaleY = 0.9899;
		lightBackground2923.angle = 3.9864;

		// lightBackground3811
		const lightBackground3811 = this.add.image(1179.0941, 567.0641, "light", "Shape_38");
		lightBackground3811.setOrigin(0, 0);
		lightBackground3811.scaleX = 0.9995;
		lightBackground3811.scaleY = 0.9995;
		lightBackground3811.angle = -0.8118;

		// lightBackground2734
		const lightBackground2734 = this.add.image(1155, 547.2, "light", "Shape_27");
		lightBackground2734.setOrigin(0, 0);
		lightBackground2734.scaleX = 0.9986;
		lightBackground2734.scaleY = 0.9986;
		lightBackground2734.angle = 1.7065;

		// lightBackground3516
		const lightBackground3516 = this.add.image(1134.6, 525.6, "light", "Shape_35");
		lightBackground3516.setOrigin(0, 0);
		lightBackground3516.scaleX = 0.9971;
		lightBackground3516.scaleY = 0.9971;
		lightBackground3516.angle = -4.6916;

		// lightBackground2924
		const lightBackground2924 = this.add.image(1133.5, 445.5, "light", "Shape_29");
		lightBackground2924.setOrigin(0, 0);

		// lightBackground2735
		const lightBackground2735 = this.add.image(1149.7, 429.4, "light", "Shape_27");
		lightBackground2735.setOrigin(0, 0);

		// lightBackground3721
		const lightBackground3721 = this.add.image(1131.6, 423.2, "light", "Shape_37");
		lightBackground3721.setOrigin(0, 0);

		// lightBackground4032
		const lightBackground4032 = this.add.image(1235.4418, 521.8734, "light", "Shape_40");
		lightBackground4032.setOrigin(0, 0);
		lightBackground4032.scaleX = 0.9991;
		lightBackground4032.scaleY = 0.9991;
		lightBackground4032.angle = 9.235;

		// lightBackground3722
		const lightBackground3722 = this.add.image(1254, 541.6, "light", "Shape_37");
		lightBackground3722.setOrigin(0, 0);

		// lightBackground3021
		const lightBackground3021 = this.add.image(1251.5, 532.5, "light", "Shape_30");
		lightBackground3021.setOrigin(0, 0);

		// lightBackground3927
		const lightBackground3927 = this.add.image(1211.7995, 504.9858, "light", "Shape_39");
		lightBackground3927.setOrigin(0, 0);
		lightBackground3927.scaleX = 0.9998;
		lightBackground3927.scaleY = 0.9998;
		lightBackground3927.angle = -4.0618;

		// lightBackground3517
		const lightBackground3517 = this.add.image(1234.2, 507.8, "light", "Shape_35");
		lightBackground3517.setOrigin(0, 0);

		// lightBackground2925
		const lightBackground2925 = this.add.image(1223.1, 486.7, "light", "Shape_29");
		lightBackground2925.setOrigin(0, 0);

		// lightBackground3625
		const lightBackground3625 = this.add.image(1199.7, 482.3, "light", "Shape_36");
		lightBackground3625.setOrigin(0, 0);

		// lightBackground3022
		const lightBackground3022 = this.add.image(1208.3, 469.3, "light", "Shape_30");
		lightBackground3022.setOrigin(0, 0);
		lightBackground3022.scaleX = 1.0093;
		lightBackground3022.scaleY = 0.9908;
		lightBackground3022.angle = 7.7645;

		// lightBackground4033
		const lightBackground4033 = this.add.image(1192.2231, 459.5863, "light", "Shape_40");
		lightBackground4033.setOrigin(0, 0);
		lightBackground4033.scaleX = 0.9994;
		lightBackground4033.scaleY = 0.9994;
		lightBackground4033.angle = 10.7976;

		// lightBackground2926
		const lightBackground2926 = this.add.image(1198.0794, 448.2187, "light", "Shape_29");
		lightBackground2926.setOrigin(0, 0);
		lightBackground2926.scaleX = 1.0073;
		lightBackground2926.scaleY = 0.8771;
		lightBackground2926.angle = 2.7984;

		// lightBackground3928
		const lightBackground3928 = this.add.image(1172.6934, 449.9498, "light", "Shape_39");
		lightBackground3928.setOrigin(0, 0);
		lightBackground3928.scaleX = 0.9992;
		lightBackground3928.scaleY = 0.9992;
		lightBackground3928.angle = -14.5364;

		// lightBackground2810
		const lightBackground2810 = this.add.image(1183.9, 432.6, "light", "Shape_28");
		lightBackground2810.setOrigin(0, 0);

		// lightBackground3812
		const lightBackground3812 = this.add.image(1169.8941, 426.2641, "light", "Shape_38");
		lightBackground3812.setOrigin(0, 0);
		lightBackground3812.scaleX = 0.9995;
		lightBackground3812.scaleY = 0.9995;
		lightBackground3812.angle = -0.8118;

		// lightBackground3723
		const lightBackground3723 = this.add.image(1239.8972, 487.8191, "light", "Shape_37");
		lightBackground3723.setOrigin(0, 0);
		lightBackground3723.scaleX = 0.8934;
		lightBackground3723.scaleY = 0.9997;
		lightBackground3723.angle = -4.3277;

		// lightBackground3626
		const lightBackground3626 = this.add.image(1218.9, 463.5, "light", "Shape_36");
		lightBackground3626.setOrigin(0, 0);

		// lightBackground3929
		const lightBackground3929 = this.add.image(1200.6955, 453.8574, "light", "Shape_39");
		lightBackground3929.setOrigin(0, 0);
		lightBackground3929.scaleX = 1.0006;
		lightBackground3929.scaleY = 0.9983;
		lightBackground3929.angle = -12.2932;

		// lightBackground2927
		const lightBackground2927 = this.add.image(1225.686, 450.4989, "light", "Shape_29");
		lightBackground2927.setOrigin(0, 0);
		lightBackground2927.scaleX = 0.9993;
		lightBackground2927.scaleY = 0.9993;
		lightBackground2927.angle = 0.5731;

		// lightBackground3930
		const lightBackground3930 = this.add.image(1223, 593.4, "light", "Shape_39");
		lightBackground3930.setOrigin(0, 0);

		// lightBackground3110
		const lightBackground3110 = this.add.image(1245.3, 600.8, "light", "Shape_31");
		lightBackground3110.setOrigin(0, 0);
		lightBackground3110.scaleX = 0.9996;
		lightBackground3110.scaleY = 0.9996;
		lightBackground3110.angle = -6.3115;

		// lightBackground3627
		const lightBackground3627 = this.add.image(1192.9962, 586.4704, "light", "Shape_36");
		lightBackground3627.setOrigin(0, 0);
		lightBackground3627.scaleX = 0.9997;
		lightBackground3627.scaleY = 0.9997;
		lightBackground3627.angle = 5.7748;

		// lightBackground2811
		const lightBackground2811 = this.add.image(1215.5, 593, "light", "Shape_28");
		lightBackground2811.setOrigin(0, 0);

		// lightBackground3931
		const lightBackground3931 = this.add.image(1143.4, 564.6, "light", "Shape_39");
		lightBackground3931.setOrigin(0, 0);

		// lightBackground3628
		const lightBackground3628 = this.add.image(1241.4667, 608.4102, "light", "Shape_36");
		lightBackground3628.setOrigin(0, 0);
		lightBackground3628.scaleX = 0.9986;
		lightBackground3628.scaleY = 0.9986;
		lightBackground3628.angle = 17.4963;

		// lightBackground2736
		const lightBackground2736 = this.add.image(1227.1, 607.4, "light", "Shape_27");
		lightBackground2736.setOrigin(0, 0);
		lightBackground2736.scaleX = 1.1616;
		lightBackground2736.scaleY = 0.9948;
		lightBackground2736.angle = -1.2781;

		// lightBackground2737
		const lightBackground2737 = this.add.image(1262, 619.2, "light", "Shape_27");
		lightBackground2737.setOrigin(0, 0);
		lightBackground2737.scaleX = 0.9994;
		lightBackground2737.scaleY = 0.9994;
		lightBackground2737.angle = 10.2642;

		// lightBackground4034
		const lightBackground4034 = this.add.image(1262.4512, 596.2248, "light", "Shape_40");
		lightBackground4034.setOrigin(0, 0);
		lightBackground4034.scaleX = 0.9995;
		lightBackground4034.scaleY = 0.9995;
		lightBackground4034.angle = 8.5601;

		// lightBackground4035
		const lightBackground4035 = this.add.image(1276.975, 618.0272, "light", "Shape_40");
		lightBackground4035.setOrigin(0, 0);
		lightBackground4035.scaleX = 0.9986;
		lightBackground4035.scaleY = 0.9986;
		lightBackground4035.angle = 25.8289;

		// lightBackground3518
		const lightBackground3518 = this.add.image(1263, 577.8, "light", "Shape_35");
		lightBackground3518.setOrigin(0, 0);

		// lightBackground2738
		const lightBackground2738 = this.add.image(922.1, 303.4, "light", "Shape_27");
		lightBackground2738.setOrigin(0, 0);

		// lightBackground2812
		const lightBackground2812 = this.add.image(937.9, 323, "light", "Shape_28");
		lightBackground2812.setOrigin(0, 0);

		// lightBackground2928
		const lightBackground2928 = this.add.image(947.9, 341.1, "light", "Shape_29");
		lightBackground2928.setOrigin(0, 0);

		// lightBackground3023
		const lightBackground3023 = this.add.image(960.7, 362.5, "light", "Shape_30");
		lightBackground3023.setOrigin(0, 0);

		// lightBackground3111
		const lightBackground3111 = this.add.image(974.8, 381.2, "light", "Shape_31");
		lightBackground3111.setOrigin(0, 0);

		// lightBackground325
		const lightBackground325 = this.add.image(904.2, 322.8, "light", "Shape_32");
		lightBackground325.setOrigin(0, 0);

		// lightBackground334
		const lightBackground334 = this.add.image(914.9, 339.6, "light", "Shape_33");
		lightBackground334.setOrigin(0, 0);

		// lightBackground347
		const lightBackground347 = this.add.image(927, 353.8, "light", "Shape_34");
		lightBackground347.setOrigin(0, 0);

		// lightBackground3519
		const lightBackground3519 = this.add.image(944.6, 371.4, "light", "Shape_35");
		lightBackground3519.setOrigin(0, 0);

		// lightBackground3520
		const lightBackground3520 = this.add.image(944.6, 371.4, "light", "Shape_35");
		lightBackground3520.setOrigin(0, 0);

		// lightBackground3629
		const lightBackground3629 = this.add.image(900.5, 299.5, "light", "Shape_36");
		lightBackground3629.setOrigin(0, 0);

		// lightBackground3724
		const lightBackground3724 = this.add.image(920.4, 317.2, "light", "Shape_37");
		lightBackground3724.setOrigin(0, 0);

		// lightBackground3813
		const lightBackground3813 = this.add.image(931.3, 333.3, "light", "Shape_38");
		lightBackground3813.setOrigin(0, 0);

		// lightBackground3932
		const lightBackground3932 = this.add.image(938.2, 357, "light", "Shape_39");
		lightBackground3932.setOrigin(0, 0);

		// lightBackground4036
		const lightBackground4036 = this.add.image(957.2, 373.7, "light", "Shape_40");
		lightBackground4036.setOrigin(0, 0);

		// lightBackground3933
		const lightBackground3933 = this.add.image(969, 397, "light", "Shape_39");
		lightBackground3933.setOrigin(0, 0);

		// lightBackground2813
		const lightBackground2813 = this.add.image(960.3, 397.8, "light", "Shape_28");
		lightBackground2813.setOrigin(0, 0);

		// lightBackground2739
		const lightBackground2739 = this.add.image(990.5, 402.6, "light", "Shape_27");
		lightBackground2739.setOrigin(0, 0);

		// lightBackground3725
		const lightBackground3725 = this.add.image(989.2, 414, "light", "Shape_37");
		lightBackground3725.setOrigin(0, 0);

		// lightBackground2929
		const lightBackground2929 = this.add.image(974.6466, 414.3918, "light", "Shape_29");
		lightBackground2929.setOrigin(0, 0);
		lightBackground2929.scaleX = 0.9996;
		lightBackground2929.scaleY = 0.9996;
		lightBackground2929.angle = -6.0141;

		// lightBackground2740
		const lightBackground2740 = this.add.image(1006.1, 419, "light", "Shape_27");
		lightBackground2740.setOrigin(0, 0);

		// lightBackground3024
		const lightBackground3024 = this.add.image(992.4, 434.3, "light", "Shape_30");
		lightBackground3024.setOrigin(0, 0);
		lightBackground3024.scaleX = 0.9998;
		lightBackground3024.scaleY = 0.9998;
		lightBackground3024.angle = 3.769;

		// lightBackground3630
		const lightBackground3630 = this.add.image(1000.9, 430.7, "light", "Shape_36");
		lightBackground3630.setOrigin(0, 0);

		// lightBackground2741
		const lightBackground2741 = this.add.image(927.7, 389, "light", "Shape_27");
		lightBackground2741.setOrigin(0, 0);

		// lightBackground3631
		const lightBackground3631 = this.add.image(921.3999, 368.5068, "light", "Shape_36");
		lightBackground3631.setOrigin(0, 0);
		lightBackground3631.angle = 0.5561;

		// lightBackground3934
		const lightBackground3934 = this.add.image(901.7971, 353.8668, "light", "Shape_39");
		lightBackground3934.setOrigin(0, 0);
		lightBackground3934.scaleX = 0.9995;
		lightBackground3934.scaleY = 0.9995;
		lightBackground3934.angle = -9.5667;

		// lightBackground3726
		const lightBackground3726 = this.add.image(899.04, 329.8662, "light", "Shape_37");
		lightBackground3726.setOrigin(0, 0);
		lightBackground3726.scaleX = 0.9997;
		lightBackground3726.scaleY = 0.9997;
		lightBackground3726.angle = 6.0616;

		// lightBackground4037
		const lightBackground4037 = this.add.image(972.3856, 427.2325, "light", "Shape_40");
		lightBackground4037.setOrigin(0, 0);
		lightBackground4037.scaleX = 0.9997;
		lightBackground4037.scaleY = 0.9997;
		lightBackground4037.angle = 4.5418;

		// lightBackground4038
		const lightBackground4038 = this.add.image(886.5571, 314.3854, "light", "Shape_40");
		lightBackground4038.setOrigin(0, 0);
		lightBackground4038.scaleX = 0.9995;
		lightBackground4038.scaleY = 0.9995;
		lightBackground4038.angle = 8.0153;

		// lightBackground3727
		const lightBackground3727 = this.add.image(956.4, 407.6, "light", "Shape_37");
		lightBackground3727.setOrigin(0, 0);

		// lightBackground3935
		const lightBackground3935 = this.add.image(937.4, 392.2, "light", "Shape_39");
		lightBackground3935.setOrigin(0, 0);

		// lightBackground2742
		const lightBackground2742 = this.add.image(906.5, 370.2, "light", "Shape_27");
		lightBackground2742.setOrigin(0, 0);
		lightBackground2742.scaleX = 1.1973;
		lightBackground2742.scaleY = 0.9651;
		lightBackground2742.angle = 9.1281;

		// lightBackground4039
		const lightBackground4039 = this.add.image(893.2354, 361.4111, "light", "Shape_40");
		lightBackground4039.setOrigin(0, 0);
		lightBackground4039.scaleX = 0.9991;
		lightBackground4039.scaleY = 0.9458;
		lightBackground4039.angle = 9.757;

		// lightBackground3025
		const lightBackground3025 = this.add.image(894, 351.2, "light", "Shape_30");
		lightBackground3025.setOrigin(0, 0);
		lightBackground3025.scaleX = 0.7943;
		lightBackground3025.scaleY = 1.2789;
		lightBackground3025.angle = 9.2213;

		// lightBackground4040
		const lightBackground4040 = this.add.image(910.9571, 381.9854, "light", "Shape_40");
		lightBackground4040.setOrigin(0, 0);
		lightBackground4040.scaleX = 0.9995;
		lightBackground4040.scaleY = 0.9995;
		lightBackground4040.angle = 8.0153;

		// lightBackground348
		const lightBackground348 = this.add.image(941.8, 407, "light", "Shape_34");
		lightBackground348.setOrigin(0, 0);
		lightBackground348.scaleX = 1.0042;
		lightBackground348.scaleY = 0.9958;
		lightBackground348.angle = 5.2232;

		// lightBackground4041
		const lightBackground4041 = this.add.image(923.8954, 402.9835, "light", "Shape_40");
		lightBackground4041.setOrigin(0, 0);
		lightBackground4041.scaleX = 0.9999;
		lightBackground4041.scaleY = 0.9999;
		lightBackground4041.angle = 2.5042;

		// lightBackground2930
		const lightBackground2930 = this.add.image(955.9988, 429.6962, "light", "Shape_29");
		lightBackground2930.setOrigin(0, 0);
		lightBackground2930.scaleX = 1.0096;
		lightBackground2930.scaleY = 0.9899;
		lightBackground2930.angle = 3.9864;

		// lightBackground3814
		const lightBackground3814 = this.add.image(937.4941, 423.0641, "light", "Shape_38");
		lightBackground3814.setOrigin(0, 0);
		lightBackground3814.scaleX = 0.9995;
		lightBackground3814.scaleY = 0.9995;
		lightBackground3814.angle = -0.8118;

		// lightBackground2743
		const lightBackground2743 = this.add.image(913.4, 403.2, "light", "Shape_27");
		lightBackground2743.setOrigin(0, 0);
		lightBackground2743.scaleX = 0.9986;
		lightBackground2743.scaleY = 0.9986;
		lightBackground2743.angle = 1.7065;

		// lightBackground3521
		const lightBackground3521 = this.add.image(891.1, 383.7, "light", "Shape_35");
		lightBackground3521.setOrigin(0, 0);
		lightBackground3521.scaleX = 0.9971;
		lightBackground3521.scaleY = 0.9029;
		lightBackground3521.angle = -4.6916;

		// lightBackground3936
		const lightBackground3936 = this.add.image(889.4, 398.2, "light", "Shape_39");
		lightBackground3936.setOrigin(0, 0);

		// lightBackground2931
		const lightBackground2931 = this.add.image(890.7, 298.1692, "light", "Shape_29");
		lightBackground2931.setOrigin(0, 0);
		lightBackground2931.scaleX = 1.0009;
		lightBackground2931.scaleY = 1.1912;
		lightBackground2931.angle = 2.4613;

		// lightBackground2744
		const lightBackground2744 = this.add.image(908.1, 285.4, "light", "Shape_27");
		lightBackground2744.setOrigin(0, 0);

		// lightBackground3728
		const lightBackground3728 = this.add.image(890.4, 278.4, "light", "Shape_37");
		lightBackground3728.setOrigin(0, 0);

		// lightBackground4042
		const lightBackground4042 = this.add.image(993.6556, 377.8082, "light", "Shape_40");
		lightBackground4042.setOrigin(0, 0);
		lightBackground4042.scaleX = 1.0507;
		lightBackground4042.scaleY = 0.9991;
		lightBackground4042.angle = 9.2355;

		// lightBackground3729
		const lightBackground3729 = this.add.image(1013.5781, 397.6, "light", "Shape_37");
		lightBackground3729.setOrigin(0, 0);
		lightBackground3729.scaleX = 0.7701;

		// lightBackground3026
		const lightBackground3026 = this.add.image(1010.2, 387.5, "light", "Shape_30");
		lightBackground3026.setOrigin(0, 0);
		lightBackground3026.scaleX = 1.0092;
		lightBackground3026.scaleY = 0.9902;
		lightBackground3026.angle = 1.5648;

		// lightBackground3522
		const lightBackground3522 = this.add.image(993, 364.6, "light", "Shape_35");
		lightBackground3522.setOrigin(0, 0);
		lightBackground3522.scaleY = 0.9385;

		// lightBackground2932
		const lightBackground2932 = this.add.image(981.5, 342.7, "light", "Shape_29");
		lightBackground2932.setOrigin(0, 0);

		// lightBackground3632
		const lightBackground3632 = this.add.image(958.1, 338.3, "light", "Shape_36");
		lightBackground3632.setOrigin(0, 0);

		// lightBackground3027
		const lightBackground3027 = this.add.image(966.7, 325.3, "light", "Shape_30");
		lightBackground3027.setOrigin(0, 0);
		lightBackground3027.scaleX = 1.0093;
		lightBackground3027.scaleY = 0.9908;
		lightBackground3027.angle = 7.7645;

		// lightBackground4043
		const lightBackground4043 = this.add.image(950.6231, 315.5863, "light", "Shape_40");
		lightBackground4043.setOrigin(0, 0);
		lightBackground4043.scaleX = 0.9994;
		lightBackground4043.scaleY = 0.9994;
		lightBackground4043.angle = 10.7976;

		// lightBackground2933
		const lightBackground2933 = this.add.image(957.2794, 304.2187, "light", "Shape_29");
		lightBackground2933.setOrigin(0, 0);
		lightBackground2933.scaleX = 1.0073;
		lightBackground2933.scaleY = 0.8771;
		lightBackground2933.angle = 2.7984;

		// lightBackground3937
		const lightBackground3937 = this.add.image(931.0934, 305.9498, "light", "Shape_39");
		lightBackground3937.setOrigin(0, 0);
		lightBackground3937.scaleX = 0.9992;
		lightBackground3937.scaleY = 0.9992;
		lightBackground3937.angle = -14.5364;

		// lightBackground3730
		const lightBackground3730 = this.add.image(996.2972, 343.4191, "light", "Shape_37");
		lightBackground3730.setOrigin(0, 0);
		lightBackground3730.scaleX = 0.8934;
		lightBackground3730.scaleY = 0.9997;
		lightBackground3730.angle = -4.3277;

		// lightBackground3938
		const lightBackground3938 = this.add.image(970.1995, 360.9858, "light", "Shape_39");
		lightBackground3938.setOrigin(0, 0);
		lightBackground3938.scaleX = 0.9998;
		lightBackground3938.scaleY = 0.9998;
		lightBackground3938.angle = -4.0618;

		// lightBackground3633
		const lightBackground3633 = this.add.image(975.7, 320.3, "light", "Shape_36");
		lightBackground3633.setOrigin(0, 0);

		// lightBackground3939
		const lightBackground3939 = this.add.image(962.7986, 307.4764, "light", "Shape_39");
		lightBackground3939.setOrigin(0, 0);
		lightBackground3939.scaleY = 0.9978;
		lightBackground3939.angle = -6.7741;

		// lightBackground3940
		const lightBackground3940 = this.add.image(981.4, 449.4, "light", "Shape_39");
		lightBackground3940.setOrigin(0, 0);

		// lightBackground3112
		const lightBackground3112 = this.add.image(1003.7, 456.8, "light", "Shape_31");
		lightBackground3112.setOrigin(0, 0);
		lightBackground3112.scaleX = 0.9996;
		lightBackground3112.scaleY = 0.9996;
		lightBackground3112.angle = -6.3115;

		// lightBackground3634
		const lightBackground3634 = this.add.image(951.3962, 442.4704, "light", "Shape_36");
		lightBackground3634.setOrigin(0, 0);
		lightBackground3634.scaleX = 0.9997;
		lightBackground3634.scaleY = 0.9997;
		lightBackground3634.angle = 5.7748;

		// lightBackground2814
		const lightBackground2814 = this.add.image(973.9, 449, "light", "Shape_28");
		lightBackground2814.setOrigin(0, 0);

		// lightBackground3635
		const lightBackground3635 = this.add.image(999.8667, 464.4102, "light", "Shape_36");
		lightBackground3635.setOrigin(0, 0);
		lightBackground3635.scaleX = 0.9986;
		lightBackground3635.scaleY = 0.9986;
		lightBackground3635.angle = 17.4963;

		// lightBackground2745
		const lightBackground2745 = this.add.image(984.7, 464.6, "light", "Shape_27");
		lightBackground2745.setOrigin(0, 0);
		lightBackground2745.scaleX = 1.1616;
		lightBackground2745.scaleY = 0.9948;
		lightBackground2745.angle = -1.2781;

		// lightBackground2746
		const lightBackground2746 = this.add.image(1020.4, 475.2, "light", "Shape_27");
		lightBackground2746.setOrigin(0, 0);
		lightBackground2746.scaleX = 0.9994;
		lightBackground2746.scaleY = 0.9994;
		lightBackground2746.angle = 10.2642;

		// lightBackground4044
		const lightBackground4044 = this.add.image(1020.8512, 452.2248, "light", "Shape_40");
		lightBackground4044.setOrigin(0, 0);
		lightBackground4044.scaleX = 0.9995;
		lightBackground4044.scaleY = 0.9995;
		lightBackground4044.angle = 8.5601;

		// lightBackground3523
		const lightBackground3523 = this.add.image(1023.4, 434.2, "light", "Shape_35");
		lightBackground3523.setOrigin(0, 0);
		lightBackground3523.scaleY = 0.9692;

		// lightBackground3113
		const lightBackground3113 = this.add.image(998.4, 327.2, "light", "Shape_31");
		lightBackground3113.setOrigin(0, 0);
		lightBackground3113.scaleX = 1.0127;
		lightBackground3113.scaleY = 0.9874;
		lightBackground3113.angle = -9.0905;

		// lightBackground4045
		const lightBackground4045 = this.add.image(1011.6556, 362.2082, "light", "Shape_40");
		lightBackground4045.setOrigin(0, 0);
		lightBackground4045.scaleX = 1.0507;
		lightBackground4045.scaleY = 0.9991;
		lightBackground4045.angle = 9.2355;

		// lightBackground3636
		const lightBackground3636 = this.add.image(1017.7998, 414.8159, "light", "Shape_36");
		lightBackground3636.setOrigin(0, 0);
		lightBackground3636.angle = 1.3046;

		// lightBackground2934
		const lightBackground2934 = this.add.image(1026.0183, 404.7317, "light", "Shape_29");
		lightBackground2934.setOrigin(0, 0);
		lightBackground2934.scaleX = 1.0064;
		lightBackground2934.scaleY = 0.8764;
		lightBackground2934.angle = -12.9492;

		// lightBackground2747
		const lightBackground2747 = this.add.image(1012, 349.5, "light", "Shape_27");
		lightBackground2747.setOrigin(0, 0);
		lightBackground2747.scaleX = 1.1611;
		lightBackground2747.scaleY = 0.9944;
		lightBackground2747.angle = 6.523;

		// lightBackground4046
		const lightBackground4046 = this.add.image(920, 282.5, "light", "Shape_40");
		lightBackground4046.setOrigin(0, 0);

		// lightBackground2935
		const lightBackground2935 = this.add.image(938.2608, 285.997, "light", "Shape_29");
		lightBackground2935.setOrigin(0, 0);
		lightBackground2935.scaleX = 0.9988;
		lightBackground2935.scaleY = 0.9988;
		lightBackground2935.angle = -2.492;

		// lightBackground2748
		const lightBackground2748 = this.add.image(985.3, 309.4, "light", "Shape_27");
		lightBackground2748.setOrigin(0, 0);
		lightBackground2748.scaleX = 0.913;
		lightBackground2748.scaleY = 0.913;

		// lightBackground2749
		const lightBackground2749 = this.add.image(974.2, 285.2, "light", "Shape_27");
		lightBackground2749.setOrigin(0, 0);
		lightBackground2749.scaleX = 1.1604;
		lightBackground2749.scaleY = 1.0262;
		lightBackground2749.angle = 16.5558;

		// lightBackground3637
		const lightBackground3637 = this.add.image(952.6995, 282.2251, "light", "Shape_36");
		lightBackground3637.setOrigin(0, 0);
		lightBackground3637.scaleX = 0.9999;
		lightBackground3637.scaleY = 0.849;
		lightBackground3637.angle = 2.0578;

		// lightBackground3941
		const lightBackground3941 = this.add.image(866.3991, 296.1814, "light", "Shape_39");
		lightBackground3941.setOrigin(0, 0);
		lightBackground3941.scaleX = 0.9997;
		lightBackground3941.scaleY = 0.9997;
		lightBackground3941.angle = -5.3267;

		// lightBackground3638
		const lightBackground3638 = this.add.image(1025.4898, 380.4166, "light", "Shape_36");
		lightBackground3638.setOrigin(0, 0);
		lightBackground3638.scaleX = 0.9994;
		lightBackground3638.scaleY = 0.9994;
		lightBackground3638.angle = 9.5964;

		// lightBackground3028
		const lightBackground3028 = this.add.image(1030.3, 371.3, "light", "Shape_30");
		lightBackground3028.setOrigin(0, 0);
		lightBackground3028.scaleX = 1.0093;
		lightBackground3028.scaleY = 0.9908;
		lightBackground3028.angle = 7.7645;

		// lightBackground2750
		const lightBackground2750 = this.add.image(924.8, 264.9, "light", "Shape_27");
		lightBackground2750.setOrigin(0, 0);
		lightBackground2750.scaleX = 1.1605;
		lightBackground2750.scaleY = 0.9939;
		lightBackground2750.angle = 15.5303;

		// lightBackground3942
		const lightBackground3942 = this.add.image(903.2981, 266.173, "light", "Shape_39");
		lightBackground3942.setOrigin(0, 0);
		lightBackground3942.scaleX = 0.9995;
		lightBackground3942.scaleY = 0.9995;
		lightBackground3942.angle = -7.7725;

		// lightBackground4047
		const lightBackground4047 = this.add.image(1043.8472, 397.304, "light", "Shape_40");
		lightBackground4047.setOrigin(0, 0);
		lightBackground4047.scaleX = 0.9988;
		lightBackground4047.scaleY = 0.9988;
		lightBackground4047.angle = 15.2583;

		// lightBackground2751
		const lightBackground2751 = this.add.image(1045.7, 388.6, "light", "Shape_27");
		lightBackground2751.setOrigin(0, 0);

		// lightBackground3815
		const lightBackground3815 = this.add.image(1015.9012, 323.0985, "light", "Shape_38");
		lightBackground3815.setOrigin(0, 0);
		lightBackground3815.scaleX = 1.0939;
		lightBackground3815.scaleY = 1.102;
		lightBackground3815.angle = -0.5539;

		// lightBackground4048
		const lightBackground4048 = this.add.image(1000.2231, 301.5863, "light", "Shape_40");
		lightBackground4048.setOrigin(0, 0);
		lightBackground4048.scaleX = 0.9994;
		lightBackground4048.scaleY = 0.9994;
		lightBackground4048.angle = 10.7976;

		// lightBackground3639
		const lightBackground3639 = this.add.image(987.8898, 284.4166, "light", "Shape_36");
		lightBackground3639.setOrigin(0, 0);
		lightBackground3639.scaleX = 0.9994;
		lightBackground3639.scaleY = 0.9994;
		lightBackground3639.angle = 9.5964;

		// lightBackground2936
		const lightBackground2936 = this.add.image(1015.5192, 306.276, "light", "Shape_29");
		lightBackground2936.setOrigin(0, 0);
		lightBackground2936.scaleX = 0.9143;
		lightBackground2936.scaleY = 1.5285;
		lightBackground2936.angle = -14.0395;

		// lightBackground2937
		const lightBackground2937 = this.add.image(1008.0265, 292.2055, "light", "Shape_29");
		lightBackground2937.setOrigin(0, 0);
		lightBackground2937.scaleX = 1.0054;
		lightBackground2937.scaleY = 0.8755;
		lightBackground2937.angle = 5.3214;

		// lightBackground3029
		const lightBackground3029 = this.add.image(991.1, 275.7, "light", "Shape_30");
		lightBackground3029.setOrigin(0, 0);
		lightBackground3029.scaleX = 1.0093;
		lightBackground3029.scaleY = 0.9908;
		lightBackground3029.angle = 7.7645;

		// lightBackground3640
		const lightBackground3640 = this.add.image(936.1962, 263.6704, "light", "Shape_36");
		lightBackground3640.setOrigin(0, 0);
		lightBackground3640.scaleX = 0.9997;
		lightBackground3640.scaleY = 0.9997;
		lightBackground3640.angle = 5.7748;

		// lightBackground3114
		const lightBackground3114 = this.add.image(949.2, 273.5, "light", "Shape_31");
		lightBackground3114.setOrigin(0, 0);
		lightBackground3114.scaleX = 1.003;
		lightBackground3114.scaleY = 0.9936;
		lightBackground3114.angle = -17.1862;

		// lightBackground3816
		const lightBackground3816 = this.add.image(1032.1, 348.9, "light", "Shape_38");
		lightBackground3816.setOrigin(0, 0);

		// lightBackground2938
		const lightBackground2938 = this.add.image(1035.1797, 329.1041, "light", "Shape_29");
		lightBackground2938.setOrigin(0, 0);
		lightBackground2938.scaleX = 1.0712;
		lightBackground2938.scaleY = 1.3041;
		lightBackground2938.angle = -8.8118;

		// lightBackground3731
		const lightBackground3731 = this.add.image(1051.4675, 368.7588, "light", "Shape_37");
		lightBackground3731.setOrigin(0, 0);
		lightBackground3731.scaleX = 0.7693;
		lightBackground3731.scaleY = 0.999;
		lightBackground3731.angle = 9.3233;

		// lightBackground3115
		const lightBackground3115 = this.add.image(1049.4, 356.1, "light", "Shape_31");
		lightBackground3115.setOrigin(0, 0);
		lightBackground3115.scaleX = 0.9998;
		lightBackground3115.scaleY = 0.9998;
		lightBackground3115.angle = -3.0453;

		// lightBackground3641
		const lightBackground3641 = this.add.image(1056.9, 384.7, "light", "Shape_36");
		lightBackground3641.setOrigin(0, 0);

		// lightBackground3030
		const lightBackground3030 = this.add.image(1064.8, 375.3, "light", "Shape_30");
		lightBackground3030.setOrigin(0, 0);
		lightBackground3030.scaleX = 0.9993;
		lightBackground3030.scaleY = 0.9993;
		lightBackground3030.angle = -12.2682;

		// lightBackground2752
		const lightBackground2752 = this.add.image(1080.1, 386.2, "light", "Shape_27");
		lightBackground2752.setOrigin(0, 0);

		// lightBackground3524
		const lightBackground3524 = this.add.image(1093.1, 404.6, "light", "Shape_35");
		lightBackground3524.setOrigin(0, 0);
		lightBackground3524.scaleX = 1.0033;
		lightBackground3524.scaleY = 0.8762;
		lightBackground3524.angle = 9.3598;

		// lightBackground4049
		const lightBackground4049 = this.add.image(1101.3962, 408.8665, "light", "Shape_40");
		lightBackground4049.setOrigin(0, 0);
		lightBackground4049.scaleX = 0.9999;
		lightBackground4049.scaleY = 0.9999;
		lightBackground4049.angle = 2.2722;

		// lightBackground2939
		const lightBackground2939 = this.add.image(878.7, 274.1692, "light", "Shape_29");
		lightBackground2939.setOrigin(0, 0);
		lightBackground2939.scaleX = 1.0009;
		lightBackground2939.scaleY = 1.1912;
		lightBackground2939.angle = 2.4613;

		// lightBackground3732
		const lightBackground3732 = this.add.image(867.6, 260.4, "light", "Shape_37");
		lightBackground3732.setOrigin(0, 0);

		// lightBackground3031
		const lightBackground3031 = this.add.image(893.5, 266.9, "light", "Shape_30");
		lightBackground3031.setOrigin(0, 0);

		// lightBackground3032
		const lightBackground3032 = this.add.image(1104.6, 431.9, "light", "Shape_30");
		lightBackground3032.setOrigin(0, 0);
		lightBackground3032.scaleX = 1.0092;
		lightBackground3032.scaleY = 0.9902;
		lightBackground3032.angle = 1.5648;

		// lightBackground4050
		const lightBackground4050 = this.add.image(875.6818, 343.0173, "light", "Shape_40");
		lightBackground4050.setOrigin(0, 0);
		lightBackground4050.scaleX = 1.0505;
		lightBackground4050.scaleY = 0.999;
		lightBackground4050.angle = 6.7332;

		// lightBackground4051
		const lightBackground4051 = this.add.image(982.7603, 475.0206, "light", "Shape_40");
		lightBackground4051.setOrigin(0, 0);
		lightBackground4051.scaleX = 1.1267;
		lightBackground4051.scaleY = 1.3571;
		lightBackground4051.angle = 9.986;

		// lightBackground3642
		const lightBackground3642 = this.add.image(865.8899, 327.2159, "light", "Shape_36");
		lightBackground3642.setOrigin(0, 0);
		lightBackground3642.scaleX = 0.9994;
		lightBackground3642.scaleY = 0.9994;
		lightBackground3642.angle = 9.5362;

		// lightBackground326
		const lightBackground326 = this.add.image(888.2, 334.7, "light", "Shape_32");
		lightBackground326.setOrigin(0, 0);
		lightBackground326.scaleX = 0.9991;
		lightBackground326.scaleY = 0.8846;
		lightBackground326.angle = 14.6163;

		// lightBackground2753
		const lightBackground2753 = this.add.image(871.6, 311.2, "light", "Shape_27");
		lightBackground2753.setOrigin(0, 0);
		lightBackground2753.scaleX = 1.1561;
		lightBackground2753.scaleY = 1.1406;
		lightBackground2753.angle = 10.2819;

		// lightBackground3817
		const lightBackground3817 = this.add.image(859.225, 304.6253, "light", "Shape_38");
		lightBackground3817.setOrigin(0, 0);
		lightBackground3817.scaleX = 0.8047;
		lightBackground3817.scaleY = 1.102;
		lightBackground3817.angle = -0.5541;

		// lightBackground3943
		const lightBackground3943 = this.add.image(868.1975, 383.1693, "light", "Shape_39");
		lightBackground3943.setOrigin(0, 0);
		lightBackground3943.scaleX = 0.9995;
		lightBackground3943.scaleY = 0.9995;
		lightBackground3943.angle = -8.8238;

		// lightBackground2754
		const lightBackground2754 = this.add.image(875.6, 363.1, "light", "Shape_27");
		lightBackground2754.setOrigin(0, 0);
		lightBackground2754.scaleX = 1.1611;
		lightBackground2754.scaleY = 0.9944;
		lightBackground2754.angle = 6.523;

		// lightBackground3818
		const lightBackground3818 = this.add.image(857.9104, 361.4109, "light", "Shape_38");
		lightBackground3818.setOrigin(0, 0);
		lightBackground3818.scaleX = 0.9595;
		lightBackground3818.scaleY = 0.8876;
		lightBackground3818.angle = -0.554;

		// lightBackground4052
		const lightBackground4052 = this.add.image(968.7682, 459.1532, "light", "Shape_40");
		lightBackground4052.setOrigin(0, 0);
		lightBackground4052.scaleX = 0.9983;
		lightBackground4052.scaleY = 0.9983;
		lightBackground4052.angle = 6.2056;

		// lightBackground3525
		const lightBackground3525 = this.add.image(925.6, 424.1, "light", "Shape_35");
		lightBackground3525.setOrigin(0, 0);
		lightBackground3525.scaleX = 0.7803;
		lightBackground3525.scaleY = 0.7323;
		lightBackground3525.angle = 3.5461;

		// lightBackground2755
		const lightBackground2755 = this.add.image(933.6, 444.5, "light", "Shape_27");
		lightBackground2755.setOrigin(0, 0);
		lightBackground2755.scaleX = 1.136;
		lightBackground2755.scaleY = 1.1613;
		lightBackground2755.angle = 2.0075;

		// lightBackground3116
		const lightBackground3116 = this.add.image(998.4, 488.4, "light", "Shape_31");
		lightBackground3116.setOrigin(0, 0);

		// lightBackground3944
		const lightBackground3944 = this.add.image(945.5997, 476.708, "light", "Shape_39");
		lightBackground3944.setOrigin(0, 0);
		lightBackground3944.scaleX = 0.9994;
		lightBackground3944.scaleY = 0.9994;
		lightBackground3944.angle = 2.2812;

		// lightBackground2940
		const lightBackground2940 = this.add.image(968.3, 482.7341, "light", "Shape_29");
		lightBackground2940.setOrigin(0, 0);
		lightBackground2940.scaleX = 0.9529;
		lightBackground2940.scaleY = 0.9529;

		// lightBackground2756
		const lightBackground2756 = this.add.image(951.7, 467, "light", "Shape_27");
		lightBackground2756.setOrigin(0, 0);
		lightBackground2756.scaleX = 0.913;
		lightBackground2756.scaleY = 0.913;

		// lightBackground3526
		const lightBackground3526 = this.add.image(870.5, 393.2, "light", "Shape_35");
		lightBackground3526.setOrigin(0, 0);
		lightBackground3526.scaleX = 1.0241;
		lightBackground3526.scaleY = 0.8937;
		lightBackground3526.angle = -8.9021;

		// lightBackground412
		const lightBackground412 = this.add.image(857.6, 268.5, "light", "Shape_41");
		lightBackground412.setOrigin(0, 0);

		// lightBackground60
		const lightBackground60 = this.add.image(228.8454, -9.2, "light", "DefineSprite_60");
		lightBackground60.setOrigin(0, 0);
		lightBackground60.visible = false;

		// lightBackground6046
		const lightBackground6046 = this.add.sprite(228.8454, -9.2, "light", "DefineSprite_46/DefineSprite_46_0001");
		lightBackground6046.setOrigin(0, 0);

		// lightBackground61
		const lightBackground61 = this.add.image(-21.5, -16.2, "light", "Shape_61");
		lightBackground61.setOrigin(0, 0);

		// lightBackground62
		const lightBackground62 = this.add.image(1479.6, 564.3, "light", "Shape_62");
		lightBackground62.setOrigin(0, 0);
		lightBackground62.scaleX = 1.3133;
		lightBackground62.scaleY = 0.9996;
		lightBackground62.angle = 6.0654;

		// lightBackground63
		const lightBackground63 = this.add.image(1462.5, 507.8, "light", "Shape_63");
		lightBackground63.setOrigin(0, 0);
		lightBackground63.scaleX = 0.7998;
		lightBackground63.scaleY = 1.2686;
		lightBackground63.angle = 0.5017;

		// lightBackground64
		const lightBackground64 = this.add.image(1445.4, 454.8, "light", "Shape_64");
		lightBackground64.setOrigin(0, 0);
		lightBackground64.scaleX = 0.7895;
		lightBackground64.scaleY = 0.8889;

		// lightBackground65
		const lightBackground65 = this.add.image(1426.3, 402.5, "light", "Shape_65");
		lightBackground65.setOrigin(0, 0);
		lightBackground65.scaleY = 0.8893;

		// lightBackground642
		const lightBackground642 = this.add.image(1412.6, 358.8, "light", "Shape_64");
		lightBackground642.setOrigin(0, 0);
		lightBackground642.scaleX = 0.6812;
		lightBackground642.scaleY = 0.7247;

		// lightBackground66
		const lightBackground66 = this.add.image(1381.6, 318.7, "light", "Shape_66");
		lightBackground66.setOrigin(0, 0);
		lightBackground66.scaleX = 0.8904;
		lightBackground66.scaleY = 0.6324;

		// lightBackground632
		const lightBackground632 = this.add.image(1350.4, 307.2, "light", "Shape_63");
		lightBackground632.setOrigin(0, 0);
		lightBackground632.scaleX = 0.6923;
		lightBackground632.scaleY = 0.7015;

		// lightBackground652
		const lightBackground652 = this.add.image(1312.2, 299.5, "light", "Shape_65");
		lightBackground652.setOrigin(0, 0);
		lightBackground652.scaleX = 1.0051;
		lightBackground652.scaleY = 0.5561;

		// lightBackground622
		const lightBackground622 = this.add.image(1277.8, 298.8, "light", "Shape_62");
		lightBackground622.setOrigin(0, 0);
		lightBackground622.scaleX = 1.332;
		lightBackground622.scaleY = 0.45;

		// lightBackground643
		const lightBackground643 = this.add.image(1249, 295.8, "light", "Shape_64");
		lightBackground643.setOrigin(0, 0);
		lightBackground643.scaleX = 0.7809;
		lightBackground643.scaleY = 0.4477;
		lightBackground643.angle = 0.5206;

		// lightBackground633
		const lightBackground633 = this.add.image(1229.3, 267.4, "light", "Shape_63");
		lightBackground633.setOrigin(0, 0);
		lightBackground633.scaleX = 0.6716;
		lightBackground633.scaleY = 0.6716;

		// lightBackground653
		const lightBackground653 = this.add.image(1206.7, 240.3, "light", "Shape_65");
		lightBackground653.setOrigin(0, 0);
		lightBackground653.scaleY = 0.5605;

		// lightBackground654
		const lightBackground654 = this.add.image(1179.6, 198, "light", "Shape_65");
		lightBackground654.setOrigin(0, 0);
		lightBackground654.scaleY = 0.5582;

		// lightBackground662
		const lightBackground662 = this.add.image(1157.9, 163, "light", "Shape_66");
		lightBackground662.setOrigin(0, 0);
		lightBackground662.scaleX = 0.8904;
		lightBackground662.scaleY = 0.605;

		// lightBackground663
		const lightBackground663 = this.add.image(1128.4, 136.7, "light", "Shape_66");
		lightBackground663.setOrigin(0, 0);
		lightBackground663.scaleX = 0.7808;
		lightBackground663.scaleY = 0.6053;

		// lightBackground634
		const lightBackground634 = this.add.image(1086.8, 124.3, "light", "Shape_63");
		lightBackground634.setOrigin(0, 0);
		lightBackground634.scaleX = 0.6903;
		lightBackground634.scaleY = 0.7959;

		// lightBackground635
		const lightBackground635 = this.add.image(1039.8, 117.1, "light", "Shape_63");
		lightBackground635.setOrigin(0, 0);
		lightBackground635.scaleX = 0.6923;
		lightBackground635.scaleY = 0.791;

		// lightBackground655
		const lightBackground655 = this.add.image(993.4, 111, "light", "Shape_65");
		lightBackground655.setOrigin(0, 0);
		lightBackground655.scaleY = 0.7785;

		// lightBackground664
		const lightBackground664 = this.add.image(950.2, 106.4, "light", "Shape_66");
		lightBackground664.setOrigin(0, 0);
		lightBackground664.scaleX = 0.7808;
		lightBackground664.scaleY = 0.7368;

		// lightBackground665
		const lightBackground665 = this.add.image(911, 104.7, "light", "Shape_66");
		lightBackground665.setOrigin(0, 0);
		lightBackground665.scaleX = 0.7752;
		lightBackground665.scaleY = 0.7119;

		// lightBackground666
		const lightBackground666 = this.add.image(868.7, 103.8, "light", "Shape_66");
		lightBackground666.setOrigin(0, 0);
		lightBackground666.scaleX = 0.8904;
		lightBackground666.scaleY = 0.657;

		// lightBackground636
		const lightBackground636 = this.add.image(822.5, 101.1, "light", "Shape_63");
		lightBackground636.setOrigin(0, 0);
		lightBackground636.scaleX = 0.7949;
		lightBackground636.scaleY = 0.7629;

		// lightBackground667
		const lightBackground667 = this.add.image(779.3, 95.2, "light", "Shape_66");
		lightBackground667.setOrigin(0, 0);
		lightBackground667.scaleX = 0.7808;
		lightBackground667.scaleY = 0.7115;

		// lightBackground668
		const lightBackground668 = this.add.image(723.2, 91.9, "light", "Shape_66");
		lightBackground668.setOrigin(0, 0);
		lightBackground668.scaleX = 0.8904;
		lightBackground668.scaleY = 0.7363;

		// lightBackground656
		const lightBackground656 = this.add.image(674.5, 92.7, "light", "Shape_65");
		lightBackground656.setOrigin(0, 0);
		lightBackground656.scaleY = 0.7502;
		lightBackground656.angle = -0.5141;

		// lightBackground637
		const lightBackground637 = this.add.image(627.6, 91.4, "light", "Shape_63");
		lightBackground637.setOrigin(0, 0);
		lightBackground637.scaleX = 0.8203;
		lightBackground637.scaleY = 0.848;
		lightBackground637.angle = -3.517;

		// lightBackground669
		const lightBackground669 = this.add.image(581.8, 94.6, "light", "Shape_66");
		lightBackground669.setOrigin(0, 0);
		lightBackground669.scaleX = 0.9998;
		lightBackground669.scaleY = 0.7117;
		lightBackground669.angle = -2.7651;

		// lightBackground657
		const lightBackground657 = this.add.image(536.6, 95.4, "light", "Shape_65");
		lightBackground657.setOrigin(0, 0);
		lightBackground657.scaleX = 0.9997;
		lightBackground657.scaleY = 0.7541;
		lightBackground657.angle = -4.2811;

		// lightBackground638
		const lightBackground638 = this.add.image(492.5, 97.5, "light", "Shape_63");
		lightBackground638.setOrigin(0, 0);
		lightBackground638.scaleX = 0.844;
		lightBackground638.scaleY = 0.8256;
		lightBackground638.angle = -3.051;

		// lightBackground6610
		const lightBackground6610 = this.add.image(454.4, 100.2, "light", "Shape_66");
		lightBackground6610.setOrigin(0, 0);
		lightBackground6610.scaleX = 0.8902;
		lightBackground6610.scaleY = 0.689;
		lightBackground6610.angle = -3.7692;

		// lightBackground639
		const lightBackground639 = this.add.image(412.6, 105.6, "light", "Shape_63");
		lightBackground639.setOrigin(0, 0);
		lightBackground639.scaleX = 0.9419;
		lightBackground639.scaleY = 0.7639;
		lightBackground639.angle = -4.0046;

		// lightBackground658
		const lightBackground658 = this.add.image(369.6, 111.7, "light", "Shape_65");
		lightBackground658.setOrigin(0, 0);
		lightBackground658.scaleX = 1.0232;
		lightBackground658.scaleY = 0.6642;
		lightBackground658.angle = -4.033;

		// lightBackground6611
		const lightBackground6611 = this.add.image(328.4, 113.7, "light", "Shape_66");
		lightBackground6611.setOrigin(0, 0);
		lightBackground6611.scaleX = 0.7857;
		lightBackground6611.scaleY = 0.689;
		lightBackground6611.angle = -3.0438;

		// lightBackground6310
		const lightBackground6310 = this.add.image(285.7, 120.2, "light", "Shape_63");
		lightBackground6310.setOrigin(0, 0);
		lightBackground6310.scaleX = 0.7947;
		lightBackground6310.scaleY = 0.8213;
		lightBackground6310.angle = -4.5595;

		// lightBackground623
		const lightBackground623 = this.add.image(240.4, 127.9, "light", "Shape_62");
		lightBackground623.setOrigin(0, 0);
		lightBackground623.scaleX = 1.3224;
		lightBackground623.scaleY = 0.6509;

		// lightBackground6311
		const lightBackground6311 = this.add.image(188.3, 140.3, "light", "Shape_63");
		lightBackground6311.setOrigin(0, 0);
		lightBackground6311.scaleX = 0.6925;
		lightBackground6311.scaleY = 0.5229;

		// lightBackground67
		const lightBackground67 = this.add.image(402.8, -4.3, "light", "Shape_67");
		lightBackground67.setOrigin(0, 0);

		// lightBackground68
		const lightBackground68 = this.add.image(172.8, 91, "light", "Shape_68");
		lightBackground68.setOrigin(0, 0);

		// lightBackground69
		const lightBackground69 = this.add.image(91.7, 229.5, "light", "Shape_69");
		lightBackground69.setOrigin(0, 0);

		// lightBackground70
		const lightBackground70 = this.add.image(87.8, 325.4, "light", "Shape_70");
		lightBackground70.setOrigin(0, 0);

		// lightBackground75
		const lightBackground75 = this.add.sprite(64.2, 246.5, "light", "DefineSprite_75/DefineSprite_75_0001");
		lightBackground75.setOrigin(0, 0);

		// lightBackground76
		const lightBackground76 = this.add.image(678.5, 388.1, "light", "Shape_76");
		lightBackground76.setOrigin(0, 0);

		// lightBackground77
		const lightBackground77 = this.add.image(901.4, 330.3, "light", "Shape_77");
		lightBackground77.setOrigin(0, 0);

		// lightBackground78
		const lightBackground78 = this.add.image(977.1, 468.6, "light", "Shape_78");
		lightBackground78.setOrigin(0, 0);

		// lightBackground79
		const lightBackground79 = this.add.image(995.1, 457.8, "light", "Shape_79");
		lightBackground79.setOrigin(0, 0);

		// lightBackground80
		const lightBackground80 = this.add.image(1028, 344.5, "light", "Shape_80");
		lightBackground80.setOrigin(0, 0);

		// lightBackground127
		const lightBackground127 = this.add.image(1238.7765, 380.0628, "light", "DefineSprite_127");
		lightBackground127.setOrigin(0, 0);
		lightBackground127.visible = false;
		lightBackground127.scaleX = -0.6001;
		lightBackground127.scaleY = 0.6746;
		lightBackground127.angle = -11.6008;

		// lightMusicCatObjBtn
		const lightMusicCatObjBtn = this.add.zone(1166.712, 544.5015, 193.7706, 300.0923);

		// lightMusicCatObjBtnStates
		const lightMusicCatObjBtnStates = this.add.sprite(1096, 398, "light", "lightMusicCatObjBtnStates0001");
		lightMusicCatObjBtnStates.setOrigin(0, 0);

		// lightBackground128
		const lightBackground128 = this.add.image(584.5, -7.6, "light", "Shape_128");
		lightBackground128.setOrigin(0, 0);

		// lightBackground136
		const lightBackground136 = this.add.image(815.8, -16.2, "light", "DefineSprite_136");
		lightBackground136.setOrigin(0, 0);

		// lightBackground137
		const lightBackground137 = this.add.image(1464, -1.8, "light", "Shape_137");
		lightBackground137.setOrigin(0, 0);

		// lightBackground138
		const lightBackground138 = this.add.image(1233.9, 186.7, "light", "Shape_138");
		lightBackground138.setOrigin(0, 0);

		// lightBackground139
		const lightBackground139 = this.add.image(1310.3, 63, "light", "Shape_139");
		lightBackground139.setOrigin(0, 0);

		// lightBackground140
		const lightBackground140 = this.add.image(1420.6, 230.5, "light", "Shape_140");
		lightBackground140.setOrigin(0, 0);

		// lightBackground143
		const lightBackground143 = this.add.image(1336.8, 235.5, "light", "DefineSprite_143");
		lightBackground143.setOrigin(0, 0);

		// lightBackground146
		const lightBackground146 = this.add.image(1124.9, -17.1, "light", "DefineSprite_146");
		lightBackground146.setOrigin(0, 0);

		// lightBackground148
		const lightBackground148 = this.add.image(635.6, 466.7, "light", "DefineSprite_148");
		lightBackground148.setOrigin(0, 0);

		// lightBackground153
		const lightBackground153 = this.add.image(309.5, 293.8, "light", "DefineSprite_153");
		lightBackground153.setOrigin(0, 0);
		lightBackground153.visible = false;

		// lightBackground153149
		const lightBackground153149 = this.add.image(309.5, 293.8, "light", "Shape_149");
		lightBackground153149.setOrigin(0, 0);

		// lightBackground153152
		const lightBackground153152 = this.add.sprite(311.6, 294, "light", "DefineSprite_152/DefineSprite_152_0001");
		lightBackground153152.setOrigin(0, 0);

		// lightBackground155
		const lightBackground155 = this.add.image(-27.8, 511.5, "light", "DefineSprite_155");
		lightBackground155.setOrigin(0, 0);

		// lightBackground157
		const lightBackground157 = this.add.image(425.7, 515, "light", "DefineSprite_157");
		lightBackground157.setOrigin(0, 0);

		// lightBackground159
		const lightBackground159 = this.add.image(-22.8, 468.4, "light", "DefineSprite_159");
		lightBackground159.setOrigin(0, 0);

		// lightBackground161
		const lightBackground161 = this.add.image(139.7, 767, "light", "DefineSprite_161");
		lightBackground161.setOrigin(0, 0);

		// lightBackground163
		const lightBackground163 = this.add.image(-1, 745.7, "light", "DefineSprite_163");
		lightBackground163.setOrigin(0, 0);

		// lightBackground165
		const lightBackground165 = this.add.image(331.5, 755.3, "light", "DefineSprite_165");
		lightBackground165.setOrigin(0, 0);

		// lightBeachBtn
		const lightBeachBtn = this.add.image(390.7, 287.5, "light", "Shape_169");
		lightBeachBtn.setOrigin(0, 0);
		lightBeachBtn.alpha = 0.001;
		lightBeachBtn.setDepth(190224);

		// lightBeachBtnUp
		const lightBeachBtnUp = this.add.image(391.2, 285.9, "light", "Shape_167");
		lightBeachBtnUp.setOrigin(0, 0);
		lightBeachBtnUp.setDepth(190224);

		// lightBeachBtnDownOver
		const lightBeachBtnDownOver = this.add.image(396.1, 291.9, "light", "Shape_168");
		lightBeachBtnDownOver.setOrigin(0, 0);
		lightBeachBtnDownOver.visible = false;
		lightBeachBtnDownOver.setDepth(190224);

		// light175
		const light175 = this.add.image(595.4, 269, "light", "light175Idle0001");
		light175.setOrigin(0, 0);
		light175.setDepth(239311);

		// light1752
		const light1752 = this.add.sprite(621, 282.1, "light", "light1752Idle0001");
		light1752.setOrigin(0, 0);
		light1752.setDepth(239311);

		// light177
		const light177 = this.add.image(14.3, -68.9, "light", "DefineSprite_177");
		light177.setOrigin(0, 0);
		light177.setDepth(293643);

		// light179
		const light179 = this.add.image(708.9, 605.0004, "light", "DefineSprite_179");
		light179.setOrigin(0, 0);
		light179.setDepth(321354);

		// light1792
		const light1792 = this.add.image(901, 618.1004, "light", "DefineSprite_179");
		light1792.setOrigin(0, 0);
		light1792.setDepth(327450);

		// light1793
		const light1793 = this.add.image(931.3, 702.1004, "light", "DefineSprite_179");
		light1793.setOrigin(0, 0);
		light1793.setDepth(369465);

		// light181
		const light181 = this.add.image(682.7, 740.3999, "light", "DefineSprite_181");
		light181.setOrigin(0, 0);
		light181.setDepth(367341);

		// light1812
		const light1812 = this.add.image(888.1, 839.2999, "light", "DefineSprite_181");
		light1812.setOrigin(0, 0);
		light1812.setDepth(416444);

		// light183
		const light183 = this.add.image(680.2, 710.5006, "light", "DefineSprite_183");
		light183.setOrigin(0, 0);
		light183.setDepth(382340);

		// light1832
		const light1832 = this.add.image(885.6, 808.2006, "light", "DefineSprite_183");
		light1832.setOrigin(0, 0);
		light1832.setDepth(431442);

		// light185
		const light185 = this.add.image(588.7, 817.8, "light", "DefineSprite_185");
		light185.setOrigin(0, 0);
		light185.setDepth(407294);

		// light187
		const light187 = this.add.image(579.5, 782.0258, "light", "DefineSprite_187");
		light187.setOrigin(0, 0);
		light187.setDepth(424289);

		// light189
		const light189 = this.add.image(320.5, 627.5, "light", "DefineSprite_189");
		light189.setOrigin(0, 0);
		light189.setDepth(293160);

		// light191
		const light191 = this.add.image(292.3, 563.2, "light", "DefineSprite_191");
		light191.setOrigin(0, 0);
		light191.setDepth(316146);

		// light196
		const light196 = this.add.image(311.4, 591.7, "light", "DefineSprite_196");
		light196.setOrigin(0, 0);
		light196.setDepth(334155);

		// light199
		const light199 = this.add.sprite(-58.2, 772.3, "light", "DefineSprite_199/DefineSprite_199_0001");
		light199.setOrigin(0, 0);
		light199.setDepth(452037);

		// lightDrumsLocal
		const lightDrumsLocal = this.add.sprite(67.2, 422.2, "light", "DefineSprite_249/DefineSprite_249_0001");
		lightDrumsLocal.setOrigin(0, 0);
		lightDrumsLocal.setDepth(254088);

		// lightDrumBtn
		const lightDrumBtn = this.add.image(114, 425, "light", "Shape_222");
		lightDrumBtn.setOrigin(0, 0);
		lightDrumBtn.alpha = 0.001;
		lightDrumBtn.setDepth(254088);

		// lightMusicCatBtn
		const lightMusicCatBtn = this.add.zone(1438.8474, 901.8922, 135.3256, 97.3789);
		lightMusicCatBtn.setDepth(FOREGROUND_DEPTH);

		// lightMusicCatBtnUp
		const lightMusicCatBtnUp = this.add.image(1374.2287, 864.7453, "light", "DefineSprite_270");
		lightMusicCatBtnUp.setOrigin(0, 0);
		lightMusicCatBtnUp.scaleX = 0.9161;
		lightMusicCatBtnUp.scaleY = 0.9161;
		lightMusicCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// lightMusicCatBtnDownOver
		const lightMusicCatBtnDownOver = this.add.image(1371.1846, 863.0866, "light", "DefineSprite_270");
		lightMusicCatBtnDownOver.setOrigin(0, 0);
		lightMusicCatBtnDownOver.scaleX = 0.9703;
		lightMusicCatBtnDownOver.scaleY = 0.9703;
		lightMusicCatBtnDownOver.visible = false;
		lightMusicCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// lightBeaconBtn
		const lightBeaconBtn = this.add.zone(247.6, 2.7, 133.5, 109.4);
		lightBeaconBtn.setOrigin(0, 0);

		// lightBeaconSignCover
		const lightBeaconSignCover = this.add.sprite(240, 2, "light", "lightBeaconSignCover0001");
		lightBeaconSignCover.setOrigin(0, 0);

		// lightBeaconSign
		const lightBeaconSign = this.add.sprite(240, 2, "light", "lightBeaconSign0001");
		lightBeaconSign.setOrigin(0, 0);

		// lightBeaconSignFront
		const lightBeaconSignFront = this.add.sprite(240, 2, "light", "lightBeaconSignFront0001");
		lightBeaconSignFront.setOrigin(0, 0);

		// lightWalkingTrigger
		const lightWalkingTrigger = this.add.image(759, 326, "light_walking_trigger");
		lightWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 759, 326, "light_walking_trigger");

		// lightBeaconExit
		const lightBeaconExit = this.add.image(124.4, 143.1, "light", "DefineSprite_251");
		lightBeaconExit.setOrigin(0, 0);
		lightBeaconExit.alpha = 0.001;
		this.triggers.push([lightBeaconExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACON, 350, 810);
		}]);

		// lightBeachExit
		const lightBeachExit = this.add.image(402.1, 446.5, "light", "DefineSprite_253");
		lightBeachExit.setOrigin(0, 0);
		lightBeachExit.alpha = 0.001;
		this.triggers.push([lightBeachExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACH, 550, 490);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lightBackground75Animation",
			"phaserAnimationKey": "lightBackground75AnimationPlay",
			"textureKey": "light",
			"framePrefix": "DefineSprite_75/DefineSprite_75_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lightBackground153152Animation",
			"phaserAnimationKey": "lightBackground153152AnimationPlay",
			"textureKey": "light",
			"framePrefix": "DefineSprite_152/DefineSprite_152_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "light1752Idle",
			"phaserAnimationKey": "light1752IdlePlay",
			"textureKey": "light",
			"framePrefix": "light1752Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "light199Animation",
			"phaserAnimationKey": "light199AnimationPlay",
			"textureKey": "light",
			"framePrefix": "DefineSprite_199/DefineSprite_199_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lightBackground6046Animation",
			"phaserAnimationKey": "lightBackground6046AnimationPlay",
			"textureKey": "light",
			"framePrefix": "DefineSprite_46/DefineSprite_46_",
			"frames": [...Array.from({ length: 25 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		lightBackground12.visible = true;
		lightBackground14.visible = true;
		lightBackground15.visible = true;
		lightBackground16.visible = true;
		lightBackground17.visible = true;
		lightBackground18.visible = true;
		lightBackground19.visible = true;
		lightBackground20.visible = true;
		lightBackground21.visible = true;
		lightBackground22.visible = true;
		lightBackground23.visible = true;
		lightBackground24.visible = true;
		lightBackground25.visible = true;
		lightBackground26.visible = true;
		lightBackground27.visible = true;
		lightBackground28.visible = true;
		lightBackground29.visible = true;
		lightBackground30.visible = true;
		lightBackground31.visible = true;
		lightBackground32.visible = true;
		lightBackground33.visible = true;
		lightBackground34.visible = true;
		lightBackground35.visible = true;
		lightBackground352.visible = true;
		lightBackground36.visible = true;
		lightBackground37.visible = true;
		lightBackground38.visible = true;
		lightBackground39.visible = true;
		lightBackground40.visible = true;
		lightBackground392.visible = true;
		lightBackground282.visible = true;
		lightBackground272.visible = true;
		lightBackground372.visible = true;
		lightBackground292.visible = true;
		lightBackground273.visible = true;
		lightBackground302.visible = true;
		lightBackground362.visible = true;
		lightBackground274.visible = true;
		lightBackground363.visible = true;
		lightBackground393.visible = true;
		lightBackground373.visible = true;
		lightBackground402.visible = true;
		lightBackground403.visible = true;
		lightBackground374.visible = true;
		lightBackground394.visible = true;
		lightBackground275.visible = true;
		lightBackground303.visible = true;
		lightBackground404.visible = true;
		lightBackground304.visible = true;
		lightBackground342.visible = true;
		lightBackground405.visible = true;
		lightBackground293.visible = true;
		lightBackground382.visible = true;
		lightBackground276.visible = true;
		lightBackground353.visible = true;
		lightBackground294.visible = true;
		lightBackground277.visible = true;
		lightBackground375.visible = true;
		lightBackground406.visible = true;
		lightBackground376.visible = true;
		lightBackground305.visible = true;
		lightBackground395.visible = true;
		lightBackground354.visible = true;
		lightBackground295.visible = true;
		lightBackground364.visible = true;
		lightBackground306.visible = true;
		lightBackground407.visible = true;
		lightBackground296.visible = true;
		lightBackground396.visible = true;
		lightBackground283.visible = true;
		lightBackground383.visible = true;
		lightBackground377.visible = true;
		lightBackground365.visible = true;
		lightBackground397.visible = true;
		lightBackground297.visible = true;
		lightBackground398.visible = true;
		lightBackground312.visible = true;
		lightBackground366.visible = true;
		lightBackground284.visible = true;
		lightBackground399.visible = true;
		lightBackground367.visible = true;
		lightBackground278.visible = true;
		lightBackground279.visible = true;
		lightBackground408.visible = true;
		lightBackground409.visible = true;
		lightBackground355.visible = true;
		lightBackground2710.visible = true;
		lightBackground285.visible = true;
		lightBackground298.visible = true;
		lightBackground307.visible = true;
		lightBackground313.visible = true;
		lightBackground322.visible = true;
		lightBackground332.visible = true;
		lightBackground343.visible = true;
		lightBackground356.visible = true;
		lightBackground357.visible = true;
		lightBackground368.visible = true;
		lightBackground378.visible = true;
		lightBackground384.visible = true;
		lightBackground3910.visible = true;
		lightBackground4010.visible = true;
		lightBackground3911.visible = true;
		lightBackground286.visible = true;
		lightBackground2711.visible = true;
		lightBackground379.visible = true;
		lightBackground299.visible = true;
		lightBackground2712.visible = true;
		lightBackground308.visible = true;
		lightBackground369.visible = true;
		lightBackground2713.visible = true;
		lightBackground3610.visible = true;
		lightBackground3912.visible = true;
		lightBackground3710.visible = true;
		lightBackground4011.visible = true;
		lightBackground4012.visible = true;
		lightBackground3711.visible = true;
		lightBackground3913.visible = true;
		lightBackground2714.visible = true;
		lightBackground4013.visible = true;
		lightBackground309.visible = true;
		lightBackground4014.visible = true;
		lightBackground344.visible = true;
		lightBackground4015.visible = true;
		lightBackground2910.visible = true;
		lightBackground385.visible = true;
		lightBackground2715.visible = true;
		lightBackground358.visible = true;
		lightBackground3914.visible = true;
		lightBackground2911.visible = true;
		lightBackground2716.visible = true;
		lightBackground3712.visible = true;
		lightBackground4016.visible = true;
		lightBackground3713.visible = true;
		lightBackground3010.visible = true;
		lightBackground359.visible = true;
		lightBackground2912.visible = true;
		lightBackground3611.visible = true;
		lightBackground3011.visible = true;
		lightBackground4017.visible = true;
		lightBackground2913.visible = true;
		lightBackground3915.visible = true;
		lightBackground3714.visible = true;
		lightBackground3916.visible = true;
		lightBackground3612.visible = true;
		lightBackground3917.visible = true;
		lightBackground3918.visible = true;
		lightBackground314.visible = true;
		lightBackground3613.visible = true;
		lightBackground287.visible = true;
		lightBackground3614.visible = true;
		lightBackground2717.visible = true;
		lightBackground2718.visible = true;
		lightBackground4018.visible = true;
		lightBackground3510.visible = true;
		lightBackground315.visible = true;
		lightBackground4019.visible = true;
		lightBackground3615.visible = true;
		lightBackground2914.visible = true;
		lightBackground2719.visible = true;
		lightBackground4020.visible = true;
		lightBackground2915.visible = true;
		lightBackground2720.visible = true;
		lightBackground2721.visible = true;
		lightBackground3616.visible = true;
		lightBackground3919.visible = true;
		lightBackground3617.visible = true;
		lightBackground3012.visible = true;
		lightBackground2722.visible = true;
		lightBackground3920.visible = true;
		lightBackground4021.visible = true;
		lightBackground2723.visible = true;
		lightBackground386.visible = true;
		lightBackground4022.visible = true;
		lightBackground3618.visible = true;
		lightBackground2916.visible = true;
		lightBackground2917.visible = true;
		lightBackground3013.visible = true;
		lightBackground3619.visible = true;
		lightBackground316.visible = true;
		lightBackground387.visible = true;
		lightBackground2918.visible = true;
		lightBackground3715.visible = true;
		lightBackground317.visible = true;
		lightBackground3620.visible = true;
		lightBackground3014.visible = true;
		lightBackground2724.visible = true;
		lightBackground3511.visible = true;
		lightBackground4023.visible = true;
		lightBackground2919.visible = true;
		lightBackground3716.visible = true;
		lightBackground3015.visible = true;
		lightBackground3016.visible = true;
		lightBackground4024.visible = true;
		lightBackground4025.visible = true;
		lightBackground3621.visible = true;
		lightBackground323.visible = true;
		lightBackground2725.visible = true;
		lightBackground388.visible = true;
		lightBackground3921.visible = true;
		lightBackground2726.visible = true;
		lightBackground389.visible = true;
		lightBackground4026.visible = true;
		lightBackground3512.visible = true;
		lightBackground2727.visible = true;
		lightBackground318.visible = true;
		lightBackground3922.visible = true;
		lightBackground2920.visible = true;
		lightBackground2728.visible = true;
		lightBackground3513.visible = true;
		lightBackground41.visible = true;
		lightBackground262.visible = true;
		lightBackground2729.visible = true;
		lightBackground288.visible = true;
		lightBackground2921.visible = true;
		lightBackground3017.visible = true;
		lightBackground319.visible = true;
		lightBackground324.visible = true;
		lightBackground333.visible = true;
		lightBackground345.visible = true;
		lightBackground3514.visible = true;
		lightBackground3515.visible = true;
		lightBackground3622.visible = true;
		lightBackground3717.visible = true;
		lightBackground3810.visible = true;
		lightBackground3923.visible = true;
		lightBackground4027.visible = true;
		lightBackground3924.visible = true;
		lightBackground289.visible = true;
		lightBackground2730.visible = true;
		lightBackground3718.visible = true;
		lightBackground2922.visible = true;
		lightBackground2731.visible = true;
		lightBackground3018.visible = true;
		lightBackground3623.visible = true;
		lightBackground2732.visible = true;
		lightBackground3624.visible = true;
		lightBackground3925.visible = true;
		lightBackground3719.visible = true;
		lightBackground4028.visible = true;
		lightBackground4029.visible = true;
		lightBackground3720.visible = true;
		lightBackground3926.visible = true;
		lightBackground2733.visible = true;
		lightBackground3019.visible = true;
		lightBackground4030.visible = true;
		lightBackground3020.visible = true;
		lightBackground346.visible = true;
		lightBackground4031.visible = true;
		lightBackground2923.visible = true;
		lightBackground3811.visible = true;
		lightBackground2734.visible = true;
		lightBackground3516.visible = true;
		lightBackground2924.visible = true;
		lightBackground2735.visible = true;
		lightBackground3721.visible = true;
		lightBackground4032.visible = true;
		lightBackground3722.visible = true;
		lightBackground3021.visible = true;
		lightBackground3927.visible = true;
		lightBackground3517.visible = true;
		lightBackground2925.visible = true;
		lightBackground3625.visible = true;
		lightBackground3022.visible = true;
		lightBackground4033.visible = true;
		lightBackground2926.visible = true;
		lightBackground3928.visible = true;
		lightBackground2810.visible = true;
		lightBackground3812.visible = true;
		lightBackground3723.visible = true;
		lightBackground3626.visible = true;
		lightBackground3929.visible = true;
		lightBackground2927.visible = true;
		lightBackground3930.visible = true;
		lightBackground3110.visible = true;
		lightBackground3627.visible = true;
		lightBackground2811.visible = true;
		lightBackground3931.visible = true;
		lightBackground3628.visible = true;
		lightBackground2736.visible = true;
		lightBackground2737.visible = true;
		lightBackground4034.visible = true;
		lightBackground4035.visible = true;
		lightBackground3518.visible = true;
		lightBackground2738.visible = true;
		lightBackground2812.visible = true;
		lightBackground2928.visible = true;
		lightBackground3023.visible = true;
		lightBackground3111.visible = true;
		lightBackground325.visible = true;
		lightBackground334.visible = true;
		lightBackground347.visible = true;
		lightBackground3519.visible = true;
		lightBackground3520.visible = true;
		lightBackground3629.visible = true;
		lightBackground3724.visible = true;
		lightBackground3813.visible = true;
		lightBackground3932.visible = true;
		lightBackground4036.visible = true;
		lightBackground3933.visible = true;
		lightBackground2813.visible = true;
		lightBackground2739.visible = true;
		lightBackground3725.visible = true;
		lightBackground2929.visible = true;
		lightBackground2740.visible = true;
		lightBackground3024.visible = true;
		lightBackground3630.visible = true;
		lightBackground2741.visible = true;
		lightBackground3631.visible = true;
		lightBackground3934.visible = true;
		lightBackground3726.visible = true;
		lightBackground4037.visible = true;
		lightBackground4038.visible = true;
		lightBackground3727.visible = true;
		lightBackground3935.visible = true;
		lightBackground2742.visible = true;
		lightBackground4039.visible = true;
		lightBackground3025.visible = true;
		lightBackground4040.visible = true;
		lightBackground348.visible = true;
		lightBackground4041.visible = true;
		lightBackground2930.visible = true;
		lightBackground3814.visible = true;
		lightBackground2743.visible = true;
		lightBackground3521.visible = true;
		lightBackground3936.visible = true;
		lightBackground2931.visible = true;
		lightBackground2744.visible = true;
		lightBackground3728.visible = true;
		lightBackground4042.visible = true;
		lightBackground3729.visible = true;
		lightBackground3026.visible = true;
		lightBackground3522.visible = true;
		lightBackground2932.visible = true;
		lightBackground3632.visible = true;
		lightBackground3027.visible = true;
		lightBackground4043.visible = true;
		lightBackground2933.visible = true;
		lightBackground3937.visible = true;
		lightBackground3730.visible = true;
		lightBackground3938.visible = true;
		lightBackground3633.visible = true;
		lightBackground3939.visible = true;
		lightBackground3940.visible = true;
		lightBackground3112.visible = true;
		lightBackground3634.visible = true;
		lightBackground2814.visible = true;
		lightBackground3635.visible = true;
		lightBackground2745.visible = true;
		lightBackground2746.visible = true;
		lightBackground4044.visible = true;
		lightBackground3523.visible = true;
		lightBackground3113.visible = true;
		lightBackground4045.visible = true;
		lightBackground3636.visible = true;
		lightBackground2934.visible = true;
		lightBackground2747.visible = true;
		lightBackground4046.visible = true;
		lightBackground2935.visible = true;
		lightBackground2748.visible = true;
		lightBackground2749.visible = true;
		lightBackground3637.visible = true;
		lightBackground3941.visible = true;
		lightBackground3638.visible = true;
		lightBackground3028.visible = true;
		lightBackground2750.visible = true;
		lightBackground3942.visible = true;
		lightBackground4047.visible = true;
		lightBackground2751.visible = true;
		lightBackground3815.visible = true;
		lightBackground4048.visible = true;
		lightBackground3639.visible = true;
		lightBackground2936.visible = true;
		lightBackground2937.visible = true;
		lightBackground3029.visible = true;
		lightBackground3640.visible = true;
		lightBackground3114.visible = true;
		lightBackground3816.visible = true;
		lightBackground2938.visible = true;
		lightBackground3731.visible = true;
		lightBackground3115.visible = true;
		lightBackground3641.visible = true;
		lightBackground3030.visible = true;
		lightBackground2752.visible = true;
		lightBackground3524.visible = true;
		lightBackground4049.visible = true;
		lightBackground2939.visible = true;
		lightBackground3732.visible = true;
		lightBackground3031.visible = true;
		lightBackground3032.visible = true;
		lightBackground4050.visible = true;
		lightBackground4051.visible = true;
		lightBackground3642.visible = true;
		lightBackground326.visible = true;
		lightBackground2753.visible = true;
		lightBackground3817.visible = true;
		lightBackground3943.visible = true;
		lightBackground2754.visible = true;
		lightBackground3818.visible = true;
		lightBackground4052.visible = true;
		lightBackground3525.visible = true;
		lightBackground2755.visible = true;
		lightBackground3116.visible = true;
		lightBackground3944.visible = true;
		lightBackground2940.visible = true;
		lightBackground2756.visible = true;
		lightBackground3526.visible = true;
		lightBackground412.visible = true;
		lightBackground6046.visible = true;
		lightBackground6046.setFrame("DefineSprite_46/DefineSprite_46_0001");
		lightBackground61.visible = true;
		lightBackground62.visible = true;
		lightBackground63.visible = true;
		lightBackground64.visible = true;
		lightBackground65.visible = true;
		lightBackground642.visible = true;
		lightBackground66.visible = true;
		lightBackground632.visible = true;
		lightBackground652.visible = true;
		lightBackground622.visible = true;
		lightBackground643.visible = true;
		lightBackground633.visible = true;
		lightBackground653.visible = true;
		lightBackground654.visible = true;
		lightBackground662.visible = true;
		lightBackground663.visible = true;
		lightBackground634.visible = true;
		lightBackground635.visible = true;
		lightBackground655.visible = true;
		lightBackground664.visible = true;
		lightBackground665.visible = true;
		lightBackground666.visible = true;
		lightBackground636.visible = true;
		lightBackground667.visible = true;
		lightBackground668.visible = true;
		lightBackground656.visible = true;
		lightBackground637.visible = true;
		lightBackground669.visible = true;
		lightBackground657.visible = true;
		lightBackground638.visible = true;
		lightBackground6610.visible = true;
		lightBackground639.visible = true;
		lightBackground658.visible = true;
		lightBackground6611.visible = true;
		lightBackground6310.visible = true;
		lightBackground623.visible = true;
		lightBackground6311.visible = true;
		lightBackground67.visible = true;
		lightBackground68.visible = true;
		lightBackground69.visible = true;
		lightBackground70.visible = true;
		lightBackground75.visible = true;
		lightBackground75.play("lightBackground75AnimationPlay");
		lightBackground76.visible = true;
		lightBackground77.visible = true;
		lightBackground78.visible = true;
		lightBackground79.visible = true;
		lightBackground80.visible = true;
		lightBackground128.visible = true;
		lightBackground136.visible = true;
		lightBackground137.visible = true;
		lightBackground138.visible = true;
		lightBackground139.visible = true;
		lightBackground140.visible = true;
		lightBackground143.visible = true;
		lightBackground146.visible = true;
		lightBackground148.visible = true;
		lightBackground153149.visible = true;
		lightBackground153152.visible = true;
		lightBackground153152.play("lightBackground153152AnimationPlay");
		lightBackground155.visible = true;
		lightBackground157.visible = true;
		lightBackground159.visible = true;
		lightBackground161.visible = true;
		lightBackground163.visible = true;
		lightBackground165.visible = true;
		lightBackground6046.visible = true;
		lightBackground6046.setFrame("DefineSprite_46/DefineSprite_46_0001");
		lightBackground153149.visible = true;
		lightBackground153152.visible = true;
		lightBackground153152.play("lightBackground153152AnimationPlay");
		light1752.play("light1752IdlePlay");
		light199.play("light199AnimationPlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lightBeaconSignSwing",
			"phaserAnimationKey": "lightBeaconSignSwingPlay",
			"textureKey": "light",
			"framePrefix": "lightBeaconSign",
			"frames": ["0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		lightMusicCatObjBtn.setInteractive({ useHandCursor: true });
		lightBeachBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lightDrumBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lightMusicCatBtn.setInteractive({ useHandCursor: true });
		lightBackground6046.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lightBeaconBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here


		lightBeachBtn.on("pointerover", () => {
			lightBeachBtnUp.visible = false;
			lightBeachBtnDownOver.visible = true;
		});

		lightBeachBtn.on("pointerout", () => {
			lightBeachBtnUp.visible = true;
			lightBeachBtnDownOver.visible = false;
		});

		lightMusicCatBtn.on("pointerover", () => {
			lightMusicCatBtnUp.visible = false;
			lightMusicCatBtnDownOver.visible = true;
		});

		lightMusicCatBtn.on("pointerout", () => {
			lightMusicCatBtnUp.visible = true;
			lightMusicCatBtnDownOver.visible = false;
		});

		lightBackground6046.on("pointerover", () => {
			lightBackground6046.play("lightBackground6046AnimationPlay");
		});

		lightMusicCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHT);
		});

		lightMusicCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHT);
		});

		lightBeachBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(470, 494);
		});

		lightBeaconBtn.on("pointerup", () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BEACON, 350, 810);
		});

		lightDrumBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(174, 450);
		});
		lightMusicCatObjBtn.on("pointerover", () => {
			lightMusicCatObjBtnStates.setFrame("lightMusicCatObjBtnStates0002");
		});

		lightMusicCatObjBtn.on("pointerout", () => {
			lightMusicCatObjBtnStates.setFrame("lightMusicCatObjBtnStates0001");
		});

		lightBeaconBtn.on("pointerover", () => {
			lightBeaconSign.play("lightBeaconSignSwingPlay");
		});
		// All interactive events end here

		super.createContent(800, 600);
	}
}
