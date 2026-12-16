import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_ROOM_MINE_SHACK, SCENE_ROOM_RECYCLING_PLANT } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class RecyclingPlantScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_RECYCLING_PLANT, "Recycling Plant");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "eco",
			paths: ["assets/world/rooms/eco/eco.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "eco_walking_trigger",
			paths: ["assets/world/rooms/eco/eco_walking_trigger.png"]
		});
	}

	createContent() {
		// ecoBackground160
		const ecoBackground160 = this.add.image(-11.0061, -105.0537, "eco", "DefineSprite_160");
		ecoBackground160.setOrigin(0, 0);

		// ecoExitBtn
		const ecoExitBtn = this.add.zone(56.4931, 417.1882, 220.3731, 427.7392);

		// ecoExitBtnStates
		const ecoExitBtnStates = this.add.sprite(0, 207, "eco", "ecoExitBtnStates0001");
		ecoExitBtnStates.setOrigin(0, 0);

		// ecoRedlight
		const ecoRedlight = this.add.sprite(16.3025, 218.9983, "eco", "DefineSprite_180/DefineSprite_180_0001");
		ecoRedlight.setOrigin(0, 0);

		// ecoBackground182
		const ecoBackground182 = this.add.image(1097.3114, 285.7933, "eco", "DefineSprite_182");
		ecoBackground182.setOrigin(0, 0);

		// ecoWalllights
		const ecoWalllights = this.add.sprite(1055.1057, 133.6992, "eco", "DefineSprite_185/DefineSprite_185_0001");
		ecoWalllights.setOrigin(0, 0);

		// ecoBackground192
		const ecoBackground192 = this.add.image(1130.462, 327.33, "eco", "DefineSprite_192");
		ecoBackground192.setOrigin(0, 0);
		ecoBackground192.scaleX = -1.0023;
		ecoBackground192.scaleY = 1.0079;

		// ecoMachineend
		const ecoMachineend = this.add.image(883.4921, -36.4314, "eco", "ecoMachineendIdle0001");
		ecoMachineend.setOrigin(0, 0);
		ecoMachineend.scaleX = 0.9999;

		// ecoMachineend2
		const ecoMachineend2 = this.add.sprite(858.0499, 270.4248, "eco", "ecoMachineend2Idle0001");
		ecoMachineend2.setOrigin(0, 0);
		ecoMachineend2.scaleX = 0.9999;

		// ecoBackground272
		const ecoBackground272 = this.add.image(947.1091, 356.3963, "eco", "DefineSprite_272");
		ecoBackground272.setOrigin(0, 0);

		// ecoBackground286
		const ecoBackground286 = this.add.image(1244.2224, -4.8279, "eco", "DefineSprite_286");
		ecoBackground286.setOrigin(0, 0);

		// ecoMachine2
		const ecoMachine2 = this.add.image(-86.8894, 130.2119, "eco", "ecoMachine2Idle0001");
		ecoMachine2.setOrigin(0, 0);
		ecoMachine2.scaleX = 0.9999;

		// ecoMachine22
		const ecoMachine22 = this.add.sprite(363.2624, 270.4248, "eco", "ecoMachine22Idle0001");
		ecoMachine22.setOrigin(0, 0);
		ecoMachine22.scaleX = 0.9999;

		// ecoMachine22Cover
		const ecoMachine22Cover = this.add.image(407.3044, 356.4326, "eco", "ecoMachine22CoverIdle0001");
		ecoMachine22Cover.setOrigin(0, 0);
		ecoMachine22Cover.scaleX = 0.9999;

		// ecoBigmachine
		const ecoBigmachine = this.add.sprite(547.325, 88.5834, "eco", "DefineSprite_425/DefineSprite_425_0001");
		ecoBigmachine.setOrigin(0, 0);

		// ecoBackground450
		const ecoBackground450 = this.add.image(778.205, 369.2338, "eco", "ecoBackground450Idle0001");
		ecoBackground450.setOrigin(0, 0);
		ecoBackground450.scaleX = 0.9999;

		// ecoSwitchBtn
		const ecoSwitchBtn = this.add.image(866.7945, 364.6334, "eco", "Shape_436");
		ecoSwitchBtn.setOrigin(0, 0);
		ecoSwitchBtn.scaleX = -0.9999;
		ecoSwitchBtn.alpha = 0.001;

		// ecoPressbuttonBtn
		const ecoPressbuttonBtn = this.add.image(826.9436, 398.1487, "eco", "Shape_447");
		ecoPressbuttonBtn.setOrigin(0, 0);
		ecoPressbuttonBtn.scaleX = 1.0883;
		ecoPressbuttonBtn.scaleY = 1.0923;
		ecoPressbuttonBtn.angle = 3.6822;
		ecoPressbuttonBtn.alpha = 0.001;

		// ecoMachine1
		const ecoMachine1 = this.add.sprite(-91.5617, 28.0832, "eco", "DefineSprite_483/DefineSprite_483_0001");
		ecoMachine1.setOrigin(0, 0);

		// ecoJunkdetect
		const ecoJunkdetect = this.add.image(28.8965, -127.5117, "eco", "ecoJunkdetectIdle0001");
		ecoJunkdetect.setOrigin(0, 0);
		ecoJunkdetect.scaleX = 0.9999;

		// ecoJunkspawn
		const ecoJunkspawn = this.add.sprite(92.8029, -122.2018, "eco", "DefineSprite_488/DefineSprite_488_0001");
		ecoJunkspawn.setOrigin(0, 0);

		// ecoBelt1control
		const ecoBelt1control = this.add.image(153.4813, -123.1113, "eco", "ecoBelt1controlIdle0001");
		ecoBelt1control.setOrigin(0, 0);
		ecoBelt1control.scaleX = 0.9999;

		// ecoMachinecontrol
		const ecoMachinecontrol = this.add.image(214.1738, -119.5109, "eco", "ecoMachinecontrolIdle0001");
		ecoMachinecontrol.setOrigin(0, 0);
		ecoMachinecontrol.scaleX = 0.9999;

		// ecoBackground497
		const ecoBackground497 = this.add.image(28.215, -191.2258, "eco", "ecoBackground497Idle0001");
		ecoBackground497.setOrigin(0, 0);
		ecoBackground497.scaleX = 0.9999;

		// ecoBackground499
		const ecoBackground499 = this.add.image(150.0817, -74.0068, "eco", "ecoBackground499Idle0001");
		ecoBackground499.setOrigin(0, 0);
		ecoBackground499.scaleX = 0.9999;

		// ecoReset
		const ecoReset = this.add.sprite(271.2027, -115.7019, "eco", "DefineSprite_502/DefineSprite_502_0001");
		ecoReset.setOrigin(0, 0);

		// eco510
		const eco510 = this.add.image(77.3881, 862.3554, "eco", "DefineSprite_510");
		eco510.setOrigin(0, 0);
		eco510.scaleX = -1.0031;
		eco510.scaleY = 1.0066;
		eco510.setDepth(476018);

		// eco515
		const eco515 = this.add.image(-48, 605.1, "eco", "DefineSprite_515");
		eco515.setOrigin(0, 0);
		eco515.setDepth(378016);

		// eco634
		const eco634 = this.add.image(307.7208, 545.7596, "eco", "eco634Idle0001");
		eco634.setOrigin(0, 0);
		eco634.scaleX = 1.0021;
		eco634.scaleY = 0.9979;
		eco634.angle = -1.6553;
		eco634.setDepth(338208);

		// eco6342
		const eco6342 = this.add.sprite(398.389, 715.0536, "eco", "eco6342Idle0001");
		eco6342.setOrigin(0, 0);
		eco6342.scaleX = 1.0021;
		eco6342.scaleY = 0.9979;
		eco6342.angle = -1.6553;
		eco6342.setDepth(338208);

		// eco6342Cover
		const eco6342Cover = this.add.image(422.6159, 695.385, "eco", "eco6342CoverIdle0001");
		eco6342Cover.setOrigin(0, 0);
		eco6342Cover.scaleX = 1.0021;
		eco6342Cover.scaleY = 0.9979;
		eco6342Cover.angle = -1.6553;
		eco6342Cover.setDepth(338208);

		// ecoComputerbuttonsBtn
		const ecoComputerbuttonsBtn = this.add.image(356.3818, 678.4628, "eco", "Shape_542");
		ecoComputerbuttonsBtn.setOrigin(0, 0);
		ecoComputerbuttonsBtn.scaleX = 1.3921;
		ecoComputerbuttonsBtn.scaleY = 1.3863;
		ecoComputerbuttonsBtn.angle = -1.6553;
		ecoComputerbuttonsBtn.alpha = 0.001;
		ecoComputerbuttonsBtn.setDepth(338208);

		// eco642
		const eco642 = this.add.image(312.4, 770.2, "eco", "DefineSprite_642");
		eco642.setOrigin(0, 0);
		eco642.setDepth(391173);

		// eco644
		const eco644 = this.add.image(807.6, 767.8, "eco", "DefineSprite_644");
		eco644.setOrigin(0, 0);
		eco644.setTint(0xfff5f5);
		eco644.setDepth(424450);

		// eco6442
		const eco6442 = this.add.image(875.6, 807.8, "eco", "DefineSprite_644");
		eco6442.setOrigin(0, 0);
		eco6442.setTint(0xf5fff5);
		eco6442.setDepth(424450);

		// eco6443
		const eco6443 = this.add.image(839.6, 737.8, "eco", "DefineSprite_644");
		eco6443.setOrigin(0, 0);
		eco6443.setDepth(424450);

		// eco658
		const eco658 = this.add.image(1254, 449.4, "eco", "DefineSprite_658");
		eco658.setOrigin(0, 0);
		eco658.setDepth(226658);

		// eco664
		const eco664 = this.add.image(1218.4, 482.4, "eco", "DefineSprite_664");
		eco664.setOrigin(0, 0);
		eco664.setDepth(243638);

		// eco669
		const eco669 = this.add.image(1182.6, 508.5, "eco", "DefineSprite_669");
		eco669.setOrigin(0, 0);
		eco669.setDepth(256620);

		// eco698
		const eco698 = this.add.sprite(1206.9, 633, "eco", "DefineSprite_698/DefineSprite_698_0001");
		eco698.setOrigin(0, 0);
		eco698.setDepth(399675);

		// ecoDeskcomputerBtn
		const ecoDeskcomputerBtn = this.add.image(1332.9654, 640.7358, "eco", "Shape_496");
		ecoDeskcomputerBtn.setOrigin(0, 0);
		ecoDeskcomputerBtn.scaleX = 1.0551;
		ecoDeskcomputerBtn.scaleY = 0.6753;
		ecoDeskcomputerBtn.alpha = 0.001;
		ecoDeskcomputerBtn.setDepth(399675);

		// eco700
		const eco700 = this.add.image(1349.8, 832.5, "eco", "DefineSprite_700");
		eco700.setOrigin(0, 0);
		eco700.setDepth(420698);

		// eco704
		const eco704 = this.add.image(1398.8, 809.4, "eco", "DefineSprite_704");
		eco704.setOrigin(0, 0);
		eco704.setDepth(439714);

		// eco709
		const eco709 = this.add.image(1292, 427.4, "eco", "DefineSprite_709");
		eco709.setOrigin(0, 0);
		eco709.setDepth(217678);

		// eco714
		const eco714 = this.add.image(1328.9, 340.4, "eco", "DefineSprite_714");
		eco714.setOrigin(0, 0);
		eco714.setDepth(207698);

		// eco724
		const eco724 = this.add.image(1220.9, 186.2, "eco", "DefineSprite_724");
		eco724.setOrigin(0, 0);
		eco724.setDepth(93660);

		// eco729
		const eco729 = this.add.image(1234.3, 142.7, "eco", "DefineSprite_729");
		eco729.setOrigin(0, 0);
		eco729.setDepth(172659);

		// eco7292
		const eco7292 = this.add.image(1336.6, 271.9, "eco", "DefineSprite_729");
		eco7292.setOrigin(0, 0);
		eco7292.setDepth(172659);

		// eco7293
		const eco7293 = this.add.image(1282.3, 201.4, "eco", "DefineSprite_729");
		eco7293.setOrigin(0, 0);
		eco7293.setDepth(172659);

		// eco734
		const eco734 = this.add.image(1237.3, 124.6, "eco", "DefineSprite_734");
		eco734.setOrigin(0, 0);
		eco734.setDepth(95676);

		// eco744
		const eco744 = this.add.image(1417.8713, -49.0207, "eco", "eco744Idle0001");
		eco744.setOrigin(0, 0);
		eco744.scaleX = 1.1799;
		eco744.scaleY = 1.1799;
		eco744.setDepth(122731);

		// ecoFuseboxBtn
		const ecoFuseboxBtn = this.add.image(1415.6296, 82.0612, "eco", "Shape_496");
		ecoFuseboxBtn.setOrigin(0, 0);
		ecoFuseboxBtn.scaleX = 1.1799;
		ecoFuseboxBtn.scaleY = 1.1799;
		ecoFuseboxBtn.alpha = 0.001;
		ecoFuseboxBtn.setDepth(122731);

		// eco726
		const eco726 = this.add.image(1232.3411, 491.8, "eco", "DefineSprite_726");
		eco726.setOrigin(0, 0);
		eco726.scaleY = 1.0235;
		eco726.setDepth(249621);

		// eco728
		const eco728 = this.add.image(1241.418, 451.3, "eco", "DefineSprite_728");
		eco728.setOrigin(0, 0);
		eco728.scaleX = 1.0556;
		eco728.scaleY = 1.0022;
		eco728.setDepth(249621);

		// eco7262
		const eco7262 = this.add.image(1267.4411, 465.4, "eco", "DefineSprite_726");
		eco7262.setOrigin(0, 0);
		eco7262.scaleY = 1.0235;
		eco7262.setDepth(236639);

		// eco7282
		const eco7282 = this.add.image(1276.518, 424.9, "eco", "DefineSprite_728");
		eco7282.setOrigin(0, 0);
		eco7282.scaleX = 1.0556;
		eco7282.scaleY = 1.0022;
		eco7282.setDepth(236639);

		// eco7263
		const eco7263 = this.add.image(1303.5411, 437.1, "eco", "DefineSprite_726");
		eco7263.setOrigin(0, 0);
		eco7263.scaleY = 1.0235;
		eco7263.setDepth(221657);

		// eco7283
		const eco7283 = this.add.image(1312.618, 396.6, "eco", "DefineSprite_728");
		eco7283.setOrigin(0, 0);
		eco7283.scaleX = 1.0556;
		eco7283.scaleY = 1.0022;
		eco7283.setDepth(221657);

		// eco7264
		const eco7264 = this.add.image(1339.4411, 413.4, "eco", "DefineSprite_726");
		eco7264.setOrigin(0, 0);
		eco7264.scaleY = 1.0235;
		eco7264.setDepth(210675);

		// eco7284
		const eco7284 = this.add.image(1348.518, 372.9, "eco", "DefineSprite_728");
		eco7284.setOrigin(0, 0);
		eco7284.scaleX = 1.0556;
		eco7284.scaleY = 1.0022;
		eco7284.setDepth(210675);

		// eco750
		const eco750 = this.add.image(1194.7, 141.6, "eco", "DefineSprite_750");
		eco750.setOrigin(0, 0);
		eco750.setDepth(265650);

		// eco7267
		const eco7267 = this.add.image(1328.8411, 570.5, "eco", "DefineSprite_726");
		eco7267.setOrigin(0, 0);
		eco7267.scaleY = 1.0235;
		eco7267.setDepth(288669);

		// eco7286
		const eco7286 = this.add.image(1337.918, 530, "eco", "DefineSprite_728");
		eco7286.setOrigin(0, 0);
		eco7286.scaleX = 1.0556;
		eco7286.scaleY = 1.0022;
		eco7286.setDepth(288669);

		// eco7268
		const eco7268 = this.add.image(1287.8411, 596.1, "eco", "DefineSprite_726");
		eco7268.setOrigin(0, 0);
		eco7268.scaleY = 1.0235;
		eco7268.setDepth(301649);

		// eco7287
		const eco7287 = this.add.image(1296.918, 555.6, "eco", "DefineSprite_728");
		eco7287.setOrigin(0, 0);
		eco7287.scaleX = 1.0556;
		eco7287.scaleY = 1.0022;
		eco7287.setDepth(301649);

		// eco7269
		const eco7269 = this.add.image(1371.4411, 542.3, "eco", "DefineSprite_726");
		eco7269.setOrigin(0, 0);
		eco7269.scaleY = 1.0235;
		eco7269.setDepth(274691);

		// eco7288
		const eco7288 = this.add.image(1380.518, 501.8, "eco", "DefineSprite_728");
		eco7288.setOrigin(0, 0);
		eco7288.scaleX = 1.0556;
		eco7288.scaleY = 1.0022;
		eco7288.setDepth(274691);

		// eco72610
		const eco72610 = this.add.image(1414.3411, 514.3, "eco", "DefineSprite_726");
		eco72610.setOrigin(0, 0);
		eco72610.scaleY = 1.0235;
		eco72610.setDepth(260712);

		// eco7289
		const eco7289 = this.add.image(1423.418, 473.8, "eco", "DefineSprite_728");
		eco7289.setOrigin(0, 0);
		eco7289.scaleX = 1.0556;
		eco7289.scaleY = 1.0022;
		eco7289.setDepth(260712);

		// eco72611
		const eco72611 = this.add.image(1466.0411, 490.7, "eco", "DefineSprite_726");
		eco72611.setOrigin(0, 0);
		eco72611.scaleY = 1.0235;
		eco72611.setDepth(248738);

		// eco72810
		const eco72810 = this.add.image(1475.118, 450.2, "eco", "DefineSprite_728");
		eco72810.setOrigin(0, 0);
		eco72810.scaleX = 1.0556;
		eco72810.scaleY = 1.0022;
		eco72810.setDepth(248738);

		// eco754
		const eco754 = this.add.image(1247.5, 455.3628, "eco", "DefineSprite_754");
		eco754.setOrigin(0, 0);
		eco754.scaleX = 1.0025;
		eco754.scaleY = 0.9997;
		eco754.angle = -2.3583;
		eco754.setDepth(314701);

		// ecoChair2Btn
		const ecoChair2Btn = this.add.image(1342.7, 829.5, "eco", "Shape_758");
		ecoChair2Btn.setOrigin(0, 0);
		ecoChair2Btn.alpha = 0.001;
		ecoChair2Btn.setDepth(432699);

		// ecoChair1Btn
		const ecoChair1Btn = this.add.image(290.9, 762, "eco", "Shape_760");
		ecoChair1Btn.setOrigin(0, 0);
		ecoChair1Btn.alpha = 0.001;
		ecoChair1Btn.setDepth(399172);

		// ecoWalkingTrigger
		const ecoWalkingTrigger = this.add.image(760, 355.5, "eco_walking_trigger");
		ecoWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 355.5, "eco_walking_trigger");

		// ecoShackExit
		const ecoShackExit = this.add.image(30.9, 469.6, "eco", "DefineSprite_756");
		ecoShackExit.setOrigin(0, 0);
		ecoShackExit.alpha = 0.001;
		this.triggers.push([ecoShackExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_MINE_SHACK, 244, 506);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ecoMachineend2Idle",
			"phaserAnimationKey": "ecoMachineend2IdlePlay",
			"textureKey": "eco",
			"framePrefix": "ecoMachineend2Idle",
			"frames": Array.from({ length: 130 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ecoMachine22Idle",
			"phaserAnimationKey": "ecoMachine22IdlePlay",
			"textureKey": "eco",
			"framePrefix": "ecoMachine22Idle",
			"frames": Array.from({ length: 130 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ecoBigmachineAnimation",
			"phaserAnimationKey": "ecoBigmachineAnimationPlay",
			"textureKey": "eco",
			"framePrefix": "DefineSprite_425/DefineSprite_425_",
			"frames": Array.from({ length: 2 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ecoMachine1Animation",
			"phaserAnimationKey": "ecoMachine1AnimationPlay",
			"textureKey": "eco",
			"framePrefix": "DefineSprite_483/DefineSprite_483_",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "ecoJunkspawnAnimation",
			"phaserAnimationKey": "ecoJunkspawnAnimationPlay",
			"textureKey": "eco",
			"framePrefix": "DefineSprite_488/DefineSprite_488_",
			"frames": Array.from({ length: 240 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "eco6342Idle",
			"phaserAnimationKey": "eco6342IdlePlay",
			"textureKey": "eco",
			"framePrefix": "eco6342Idle",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "eco698Animation",
			"phaserAnimationKey": "eco698AnimationPlay",
			"textureKey": "eco",
			"framePrefix": "DefineSprite_698/DefineSprite_698_",
			"frames": Array.from({ length: 20 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		ecoMachineend2.play("ecoMachineend2IdlePlay");
		ecoMachine22.play("ecoMachine22IdlePlay");
		ecoBigmachine.play("ecoBigmachineAnimationPlay");
		ecoMachine1.play("ecoMachine1AnimationPlay");
		ecoJunkspawn.play("ecoJunkspawnAnimationPlay");
		eco6342.play("eco6342IdlePlay");
		eco698.play("eco698AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		ecoExitBtn.setInteractive({ useHandCursor: true });
		ecoSwitchBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ecoPressbuttonBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ecoComputerbuttonsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ecoDeskcomputerBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ecoFuseboxBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		ecoChair2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		ecoChair1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here


		ecoExitBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(140, 528);
		});

		ecoChair1Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(344, 798);
		});

		ecoChair2Btn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1404, 864);
		});
		ecoExitBtn.on("pointerover", () => {
			ecoExitBtnStates.setFrame("ecoExitBtnStates0002");
		});

		ecoExitBtn.on("pointerout", () => {
			ecoExitBtnStates.setFrame("ecoExitBtnStates0001");
		});
		// All interactive events end here

		super.createContent(260, 578);
	}
}
