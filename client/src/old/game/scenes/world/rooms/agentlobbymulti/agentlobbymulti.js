import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_EPF_COMMAND_ROOM, SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_SKI_VILLAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class EverydayPhoningFacilityScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_EVERYDAY_PHONING_FACILITY, "Everyday Phoning Facility");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "agentlobbymulti",
			paths: ["assets/world/rooms/agentlobbymulti/agentlobbymulti.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "agentlobbymulti_walking_trigger",
			paths: ["assets/world/rooms/agentlobbymulti/agentlobbymulti_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "agentlobbymulti_music",
			paths: ["assets/world/rooms/agentlobbymulti/agentlobbymulti_music.mp3"]
		});
	}

	createContent() {
		// agentlobbymultiBackground
		const agentlobbymultiBackground = this.add.sprite(-91, -353.2, "agentlobbymulti", "DefineSprite_410/DefineSprite_410_0001");
		agentlobbymultiBackground.setOrigin(0, 0);
		agentlobbymultiBackground.visible = false;

		// agentlobbymultiBackground60
		const agentlobbymultiBackground60 = this.add.image(-91, -28.8, "agentlobbymulti", "DefineSprite_60");
		agentlobbymultiBackground60.setOrigin(0, 0);

		// agentlobbymultiBackground92
		const agentlobbymultiBackground92 = this.add.image(956, 405.8, "agentlobbymulti", "DefineSprite_92");
		agentlobbymultiBackground92.setOrigin(0, 0);

		// agentlobbymultiBackground130
		const agentlobbymultiBackground130 = this.add.image(1012.3034, -4.1954, "agentlobbymulti", "DefineSprite_130");
		agentlobbymultiBackground130.setOrigin(0, 0);

		// agentlobbymultiCommand01Btn
		const agentlobbymultiCommand01Btn = this.add.image(1262.8282, -353.2274, "agentlobbymulti", "Shape_112");
		agentlobbymultiCommand01Btn.setOrigin(0, 0);
		agentlobbymultiCommand01Btn.scaleX = 0.9882;
		agentlobbymultiCommand01Btn.scaleY = 0.9948;
		agentlobbymultiCommand01Btn.alpha = 0.001;

		// agentlobbymultiVillageBtn
		const agentlobbymultiVillageBtn = this.add.image(137.0957, 269.4826, "agentlobbymulti", "Shape_135");
		agentlobbymultiVillageBtn.setOrigin(0, 0);
		agentlobbymultiVillageBtn.alpha = 0.001;

		// agentlobbymultiVillageBtnUp
		const agentlobbymultiVillageBtnUp = this.add.image(137.0957, 269.4826, "agentlobbymulti", "DefineSprite_132");
		agentlobbymultiVillageBtnUp.setOrigin(0, 0);

		// agentlobbymultiVillageBtnUp2
		const agentlobbymultiVillageBtnUp2 = this.add.image(182.7985, 422.5966, "agentlobbymulti", "Shape_133");
		agentlobbymultiVillageBtnUp2.setOrigin(0, 0);

		// agentlobbymultiVillageBtnDownOver
		const agentlobbymultiVillageBtnDownOver = this.add.image(137.0957, 269.4826, "agentlobbymulti", "Shape_134");
		agentlobbymultiVillageBtnDownOver.setOrigin(0, 0);
		agentlobbymultiVillageBtnDownOver.visible = false;

		// agentlobbymultiBackground142
		const agentlobbymultiBackground142 = this.add.image(241.4042, 482.682, "agentlobbymulti", "DefineSprite_142");
		agentlobbymultiBackground142.setOrigin(0, 0);

		// agentlobbymultiBackground312
		const agentlobbymultiBackground312 = this.add.image(631.3, 158.3, "agentlobbymulti", "DefineSprite_312");
		agentlobbymultiBackground312.setOrigin(0, 0);

		// agentlobbymultiBackground332
		const agentlobbymultiBackground332 = this.add.sprite(454.3042, 79.7, "agentlobbymulti", "DefineSprite_332/DefineSprite_332_0001");
		agentlobbymultiBackground332.setOrigin(0, 0);

		// agentlobbymultiEventplanner
		const agentlobbymultiEventplanner = this.add.image(8, -144, "agentlobbymulti", "agentlobbymultiEventplannerIdle0001");
		agentlobbymultiEventplanner.setOrigin(0, 0);

		// agentlobbymultiBasebr
		const agentlobbymultiBasebr = this.add.image(1196.1, 759, "agentlobbymulti", "DefineSprite_416");
		agentlobbymultiBasebr.setOrigin(0, 0);
		agentlobbymultiBasebr.setDepth(380598);

		// agentlobbymultiBasebl
		const agentlobbymultiBasebl = this.add.image(-29.6, 764.2, "agentlobbymulti", "DefineSprite_418");
		agentlobbymultiBasebl.setOrigin(0, 0);
		agentlobbymultiBasebl.setDepth(386155);

		// agentlobbymultiCamhudscanlines
		const agentlobbymultiCamhudscanlines = this.add.sprite(0, -2, "agentlobbymulti", "DefineSprite_464/DefineSprite_464_0001");
		agentlobbymultiCamhudscanlines.setOrigin(0, 0);
		agentlobbymultiCamhudscanlines.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiCamhudscan
		const agentlobbymultiCamhudscan = this.add.image(-2, -2, "agentlobbymulti", "agentlobbymultiCamhudscanIdle0001");
		agentlobbymultiCamhudscan.setOrigin(0, 0);
		agentlobbymultiCamhudscan.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiCamhudtextbox
		const agentlobbymultiCamhudtextbox = this.add.sprite(0, 0, "agentlobbymulti", "DefineSprite_469/DefineSprite_469_0001");
		agentlobbymultiCamhudtextbox.setOrigin(0, 0);
		agentlobbymultiCamhudtextbox.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiCamhudtext
		const agentlobbymultiCamhudtext = this.add.sprite(1076.0029, 32, "agentlobbymulti", "DefineSprite_481/DefineSprite_481_0001");
		agentlobbymultiCamhudtext.setOrigin(0, 0);
		agentlobbymultiCamhudtext.scaleX = 1.0003;
		agentlobbymultiCamhudtext.scaleY = 0.9997;
		agentlobbymultiCamhudtext.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiCamhudborder
		const agentlobbymultiCamhudborder = this.add.sprite(0, 0, "agentlobbymulti", "DefineSprite_483/DefineSprite_483_0001");
		agentlobbymultiCamhudborder.setOrigin(0, 0);
		agentlobbymultiCamhudborder.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiAimer
		const agentlobbymultiAimer = this.add.sprite(-1200.8, -1240.9, "agentlobbymulti", "DefineSprite_500/DefineSprite_500_0001");
		agentlobbymultiAimer.setOrigin(0, 0);
		agentlobbymultiAimer.visible = false;
		agentlobbymultiAimer.setDepth(FOREGROUND_DEPTH);

		// agentlobbymultiAgentcheck
		const agentlobbymultiAgentcheck = this.add.sprite(127.5, -125.8, "agentlobbymulti", "DefineSprite_523/DefineSprite_523_0001");
		agentlobbymultiAgentcheck.setOrigin(0, 0);

		// agentlobbymultiPillar
		const agentlobbymultiPillar = this.add.image(930, 420, "agentlobbymulti", "DefineSprite_525");
		agentlobbymultiPillar.setOrigin(0, 0);
		agentlobbymultiPillar.visible = false;

		// agentlobbymultiDoor
		const agentlobbymultiDoor = this.add.image(200, 510, "agentlobbymulti", "DefineSprite_525");
		agentlobbymultiDoor.setOrigin(0, 0);
		agentlobbymultiDoor.visible = false;

		// agentlobbymultiPillarbl
		const agentlobbymultiPillarbl = this.add.image(0, 0, "agentlobbymulti", "baked/pillarbl");
		agentlobbymultiPillarbl.setOrigin(0, 0);
		agentlobbymultiPillarbl.setDepth(390116);

		// agentlobbymultiPillarbr
		const agentlobbymultiPillarbr = this.add.image(1272, 0, "agentlobbymulti", "baked/pillarbr");
		agentlobbymultiPillarbr.setOrigin(0, 0);
		agentlobbymultiPillarbr.setDepth(382628);

		// agentlobbymultiWalkingTrigger
		const agentlobbymultiWalkingTrigger = this.add.image(784.3, 455.6, "agentlobbymulti_walking_trigger");
		agentlobbymultiWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 784.3, 455.6, "agentlobbymulti_walking_trigger");

		// agentlobbymultiVillageExit
		const agentlobbymultiVillageExit = this.add.image(166, 530, "agentlobbymulti", "DefineSprite_516");
		agentlobbymultiVillageExit.setOrigin(0, 0);
		agentlobbymultiVillageExit.alpha = 0.001;
		this.triggers.push([agentlobbymultiVillageExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_VILLAGE, 1152, 510);
		}]);

		// agentlobbymultiCommandExit
		const agentlobbymultiCommandExit = this.add.sprite(988.8, 400, "agentlobbymulti", "DefineSprite_519/DefineSprite_519_0001");
		agentlobbymultiCommandExit.setOrigin(0, 0);
		agentlobbymultiCommandExit.alpha = 0.001;
		this.triggers.push([agentlobbymultiCommandExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_EPF_COMMAND_ROOM, 1130, 300);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobbymultiBackground332Animation",
			"phaserAnimationKey": "agentlobbymultiBackground332AnimationPlay",
			"textureKey": "agentlobbymulti",
			"framePrefix": "DefineSprite_332/DefineSprite_332_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		agentlobbymultiBackground60.visible = true;
		agentlobbymultiBackground92.visible = true;
		agentlobbymultiBackground130.visible = true;
		agentlobbymultiBackground142.visible = true;
		agentlobbymultiBackground312.visible = true;
		agentlobbymultiBackground332.visible = true;
		agentlobbymultiBackground332.play("agentlobbymultiBackground332AnimationPlay");
		this.tweens.add({ targets: agentlobbymultiCamhudscan, y: [-2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, -2, 1.8, 5.6, 9.4, 13.2, 17, 20.8, 24.6, 28.3, 32.2, 35.9, 39.7, 43.5, 47.3, 51.1, 54.9, 58.7, 62.5, 66.3, 70.1, 73.9, 77.7, 81.5, 85.3, 89.1, 92.9, 96.7, 100.5, 104.3, 108, 111.8, 115.6, 119.4, 123.2, 127, 130.8, 134.6, 138.4, 142.2, 146, 149.8, 153.6, 157.4, 161.2, 165, 168.8, 172.6, 176.3, 180.1, 183.9, 187.7, 191.5, 195.3, 199.1, 202.9, 206.7, 210.5, 214.3, 218.1, 221.9, 225.7, 229.5, 233.3, 237, 240.8, 244.6, 248.4, 252.2, 256, 259.8, 263.6, 267.4, 271.2, 275, 278.8, 282.6, 286.4, 290.2, 294, 297.8, 301.6, 305.3, 309.1, 312.9, 316.7, 320.5, 324.3, 328.1, 331.9, 335.7, 339.5, 343.3, 347.1, 350.9, 354.7, 358.5, 362.3, 366.1, 369.9, 373.7, 377.5, 381.2, 385, 388.8, 392.6, 396.4, 400.2, 404, 407.8, 411.6, 415.4, 419.2, 423, 426.8, 430.6, 434.4, 438.2, 442, 445.7, 449.5, 453.3, 457.1, 460.9, 464.7, 468.5, 472.3, 476.1, 479.9, 483.7, 487.5, 491.3, 495.1, 498.9, 502.7, 506.5, 510.3, 514.1, 517.8, 521.6, 525.4, 529.2, 533, 536.8, 540.6, 544.4, 548.2, 552, 555.8, 559.6, 563.4, 567.2, 571, 574.8, 578.5, 582.3, 586.2, 589.9, 593.7, 597.5, 601.3, 605.1, 608.9, 612.7, 616.5, 620.3, 624.1, 627.9, 631.7, 635.5, 639.3, 643.1, 646.9, 650.6, 654.4, 658.2, 662, 665.8, 669.6, 673.4, 677.2, 681, 684.8, 688.6, 692.4, 696.2, 700, 703.8, 707.6, 711.4, 715.2, 719, 722.7, 726.5, 730.3, 734.1, 737.9, 741.7, 745.5, 749.3, 753.1, 756.9, 760.7, 764.5, 768.3, 772.1, 775.9, 779.7, 783.5, 787.2, 791, 794.8, 798.6, 802.4, 806.2, 810, 813.8, 817.6, 821.4, 825.2, 829, 832.8, 836.6, 840.4, 844.2, 848, 851.8, 855.5, 859.3, 863.1, 866.9, 870.7, 874.5, 878.3, 882.1, 885.9, 889.7, 893.5, 897.3, 901.1, 904.9, 908.7, 912.5, 916.3, 920.1, 923.9, 927.6, 931.4, 935.2, 939, 942.8, 946.6, 950.4, 954.2, 958, 958, 958, 958, 958, 958, 958, 958, 958, 958, 958, 958], duration: 11458, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [275] });
		// Creating animations ends here

		// Setting all interactives sprites starts here
		agentlobbymultiCommand01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbymultiVillageBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		agentlobbymultiVillageBtn.on("pointerover", () => {
			agentlobbymultiVillageBtnUp.visible = false;
			agentlobbymultiVillageBtnUp2.visible = false;
			agentlobbymultiVillageBtnDownOver.visible = true;
		});

		agentlobbymultiVillageBtn.on("pointerout", () => {
			agentlobbymultiVillageBtnUp.visible = true;
			agentlobbymultiVillageBtnUp2.visible = true;
			agentlobbymultiVillageBtnDownOver.visible = false;
		});

		agentlobbymultiVillageBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(250, 594);
		});
		// All interactive events end here

		playMusic(this, "agentlobbymulti_music");

		super.createContent(300, 610);
	}
}
