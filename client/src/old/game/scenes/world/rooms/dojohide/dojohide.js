import Phaser from 'phaser';
import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_CATALOG_NINJA, SCENE_CLOSEUP_FIRE_PATH_NOTE, SCENE_CLOSEUP_WATER_PATH_NOTE, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_DOJO_HIDEOUT, SCENE_ROOM_FIRE_DOJO, SCENE_ROOM_WATER_DOJO } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { enterPath, hidePath, playPathSounds, risePath, setupDoor, setupPathNote, setupPathStairs, setupStones, showPathNote } from './dojohideHelper.js';
import { lightStones } from '../../../../../../shared/game/scenes/ninjaStones.js';
import { addHint } from '../../../hintHelper.js';
import { sendGetNinjaPacket } from '../../../../../network/packets/world/waddlePacket.js';

export class DojoHideoutScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOJO_HIDEOUT, "Ninja Hideout");
		this.fire = true;
		this.water = true;
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojohide",
			paths: ["assets/world/rooms/dojohide/dojohide.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojohidepath",
			paths: ["assets/world/rooms/dojohide/dojohidepath.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojohidedoor",
			paths: ["assets/world/rooms/dojohide/dojohidedoor.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojohidestones",
			paths: ["assets/world/rooms/dojohide/dojohidestones.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojohideglow",
			paths: ["assets/world/rooms/dojohide/dojohideglow.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojohide_walking_trigger",
			paths: ["assets/world/rooms/dojohide/dojohide_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_268",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_268.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_273",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_273.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_282",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_282.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_288",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_288.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_344",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_344.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_364",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_364.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_379",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_379.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_394",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_394.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_sound_409",
			paths: ["assets/world/rooms/dojohide/dojohide_sound_409.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojohide_music",
			paths: ["assets/world/rooms/dojohide/dojohide_music.mp3"]
		});
	}

	createContent() {
		// dojohideBackground
		const dojohideBackground = this.add.image(-22, -21, "dojohide", "dojohideBackgroundIdle0001");
		dojohideBackground.setOrigin(0, 0);

		// dojohideWaterStone
		const dojohideWaterStone = this.add.sprite(0, 0, "dojohidestones", "dojohide/waterStone0001");
		dojohideWaterStone.setOrigin(0, 0);
		dojohideWaterStone.visible = false;

		// dojohideFireStone
		const dojohideFireStone = this.add.sprite(0, 0, "dojohidestones", "dojohide/fireStone0001");
		dojohideFireStone.setOrigin(0, 0);
		dojohideFireStone.visible = false;

		// dojohideWaterLight
		const dojohideWaterLight = this.add.image(0, 0, "dojohideglow", "dojohide/waterLight");
		dojohideWaterLight.setOrigin(0, 0);
		dojohideWaterLight.visible = false;

		// dojohideFireLight
		const dojohideFireLight = this.add.image(0, 0, "dojohideglow", "dojohide/fireLight");
		dojohideFireLight.setOrigin(0, 0);
		dojohideFireLight.visible = false;

		// dojohideDojoextBtn
		const dojohideDojoextBtn = this.add.image(314, 252.5, "dojohide", "Shape_147");
		dojohideDojoextBtn.setOrigin(0, 0);
		dojohideDojoextBtn.alpha = 0.001;

		// dojohideDojoextBtnUp
		const dojohideDojoextBtnUp = this.add.image(328, 261, "dojohide", "Shape_144");
		dojohideDojoextBtnUp.setOrigin(0, 0);

		// dojohideDojoextBtnDownOver
		const dojohideDojoextBtnDownOver = this.add.image(349.9, 266.4, "dojohide", "Shape_146");
		dojohideDojoextBtnDownOver.setOrigin(0, 0);
		dojohideDojoextBtnDownOver.visible = false;

		// dojohideDojoextBtnDownOverUp
		const dojohideDojoextBtnDownOverUp = this.add.image(321.4, 253, "dojohide", "Shape_145");
		dojohideDojoextBtnDownOverUp.setOrigin(0, 0);

		// dojohide151
		const dojohide151 = this.add.image(1408.1, 663.7, "dojohide", "DefineSprite_151");
		dojohide151.setOrigin(0, 0);
		dojohide151.setDepth(376737);

		// dojohide153
		const dojohide153 = this.add.image(1440, 723.1, "dojohide", "DefineSprite_153");
		dojohide153.setOrigin(0, 0);
		dojohide153.setDepth(391745);

		// dojohide155
		const dojohide155 = this.add.image(15.4, 356, "dojohide", "DefineSprite_155");
		dojohide155.setOrigin(0, 0);
		dojohide155.setDepth(271018);

		// dojohide157
		const dojohide157 = this.add.image(132.7, 300, "dojohide", "DefineSprite_157");
		dojohide157.setOrigin(0, 0);
		dojohide157.setDepth(230079);

		// dojohide159
		const dojohide159 = this.add.image(258.9, 245.4, "dojohide", "DefineSprite_159");
		dojohide159.setOrigin(0, 0);
		dojohide159.setDepth(196139);

		// dojohide161
		const dojohide161 = this.add.image(448.7, 243.6, "dojohide", "DefineSprite_161");
		dojohide161.setOrigin(0, 0);
		dojohide161.setDepth(195235);

		// dojohide1552
		const dojohide1552 = this.add.image(1503.4, 364.7915, "dojohide", "DefineSprite_155");
		dojohide1552.setOrigin(0, 0);
		dojohide1552.scaleX = -1.0136;
		dojohide1552.scaleY = 0.9713;
		dojohide1552.setDepth(272740);

		// dojohide1572
		const dojohide1572 = this.add.image(1386.1, 310.7549, "dojohide", "DefineSprite_157");
		dojohide1572.setOrigin(0, 0);
		dojohide1572.scaleX = -1.0057;
		dojohide1572.scaleY = 0.9645;
		dojohide1572.setDepth(232679);

		// dojohide1592
		const dojohide1592 = this.add.image(1259.9, 254.8693, "dojohide", "DefineSprite_159");
		dojohide1592.setOrigin(0, 0);
		dojohide1592.scaleX = -1.0158;
		dojohide1592.scaleY = 0.9628;
		dojohide1592.setDepth(197620);

		// dojohide1612
		const dojohide1612 = this.add.image(1070.1, 251.0013, "dojohide", "DefineSprite_161");
		dojohide1612.setOrigin(0, 0);
		dojohide1612.scaleX = -1.0067;
		dojohide1612.scaleY = 0.9606;
		dojohide1612.setDepth(196523);

		// dojohide163
		const dojohide163 = this.add.image(227.1, 400.5, "dojohide", "DefineSprite_163");
		dojohide163.setOrigin(0, 0);
		dojohide163.setDepth(231167);

		// dojohide165
		const dojohide165 = this.add.image(250.6, 406.5, "dojohide", "DefineSprite_165");
		dojohide165.setOrigin(0, 0);
		dojohide165.setDepth(241156);

		// dojohide167
		const dojohide167 = this.add.image(564.5, 291, "dojohide", "DefineSprite_167");
		dojohide167.setOrigin(0, 0);
		dojohide167.setDepth(205299);

		// dojohide169
		const dojohide169 = this.add.image(392.1, 346.9, "dojohide", "DefineSprite_169");
		dojohide169.setOrigin(0, 0);
		dojohide169.setDepth(240239);

		// dojohide173
		const dojohide173 = this.add.image(909.5, 276.3, "dojohide", "DefineSprite_173");
		dojohide173.setOrigin(0, 0);
		dojohide173.setDepth(204480);

		// dojohide175
		const dojohide175 = this.add.image(949.3, 348.9, "dojohide", "DefineSprite_175");
		dojohide175.setOrigin(0, 0);
		dojohide175.setDepth(237517);

		// dojohide177
		const dojohide177 = this.add.image(1067.1, 370.5, "dojohide", "DefineSprite_177");
		dojohide177.setOrigin(0, 0);
		dojohide177.setDepth(231588);

		// dojohide179
		const dojohide179 = this.add.image(1204.4, 473, "dojohide", "DefineSprite_179");
		dojohide179.setOrigin(0, 0);
		dojohide179.setDepth(250635);

		// dojohide181
		const dojohide181 = this.add.image(1139, 406.5, "dojohide", "DefineSprite_181");
		dojohide181.setOrigin(0, 0);
		dojohide181.setDepth(241601);

		// dojohideStore214
		const dojohideStore214 = this.add.image(488, -10, "dojohide", "DefineSprite_214");
		dojohideStore214.setOrigin(0, 0);
		dojohideStore214.setDepth(212384);

		// dojohideStoresign
		const dojohideStoresign = this.add.image(607, 61.5, "dojohide", "DefineSprite_242");
		dojohideStoresign.setOrigin(0, 0);
		dojohideStoresign.setDepth(212384);

		// dojohide245
		const dojohide245 = this.add.image(1032.8, 478.5, "dojohide", "DefineSprite_245");
		dojohide245.setOrigin(0, 0);
		dojohide245.setDepth(248531);

		// dojohidePathfirestate
		const dojohidePathfirestate = this.add.image(0, 793, "dojohidepath", "dojohidePathfireBase");
		dojohidePathfirestate.setOrigin(0, 0);
		dojohidePathfirestate.setDepth(244106);

		// dojohidePathfire
		const dojohidePathfire = this.add.sprite(0, 182, "dojohidepath", "dojohidePathfire0001");
		dojohidePathfire.setOrigin(0, 0);
		dojohidePathfire.setDepth(244106);

		// dojohideFireDoor
		const dojohideFireDoor = this.add.image(0, 0, "dojohidedoor", "dojohide/fireDoor0039");
		dojohideFireDoor.setOrigin(0, 0);
		dojohideFireDoor.setDepth(244106);
		dojohideFireDoor.visible = false;

		// dojohide349
		const dojohide349 = this.add.image(-21.5, 657.2, "dojohide", "DefineSprite_349");
		dojohide349.setOrigin(0, 0);
		dojohide349.setDepth(376024);

		// dojohideGong01
		const dojohideGong01 = this.add.sprite(61.5, 162, "dojohide", "DefineSprite_365/DefineSprite_365_0001");
		dojohideGong01.setOrigin(0, 0);
		dojohideGong01.setDepth(73062);

		// dojohideGong01Btn
		const dojohideGong01Btn = this.add.image(92.3, 186.2, "dojohide", "Shape_362");
		dojohideGong01Btn.setOrigin(0, 0);
		dojohideGong01Btn.alpha = 0.001;
		dojohideGong01Btn.setDepth(73062);

		// dojohideGong04
		const dojohideGong04 = this.add.sprite(1276, -21.5, "dojohide", "DefineSprite_380/DefineSprite_380_0001");
		dojohideGong04.setOrigin(0, 0);
		dojohideGong04.setDepth(10705);

		// dojohideGong04Btn
		const dojohideGong04Btn = this.add.image(1293, 51.4, "dojohide", "Shape_377");
		dojohideGong04Btn.setOrigin(0, 0);
		dojohideGong04Btn.alpha = 0.001;
		dojohideGong04Btn.setDepth(10705);

		// dojohideGong02
		const dojohideGong02 = this.add.sprite(319.6, 98.5, "dojohide", "DefineSprite_395/DefineSprite_395_0001");
		dojohideGong02.setOrigin(0, 0);
		dojohideGong02.setDepth(42195);

		// dojohideGong02Btn
		const dojohideGong02Btn = this.add.image(326.1, 112.7, "dojohide", "Shape_392");
		dojohideGong02Btn.setOrigin(0, 0);
		dojohideGong02Btn.alpha = 0.001;
		dojohideGong02Btn.setDepth(42195);

		// dojohideGong03
		const dojohideGong03 = this.add.sprite(1035, 60, "dojohide", "DefineSprite_410/DefineSprite_410_0001");
		dojohideGong03.setOrigin(0, 0);
		dojohideGong03.setDepth(24564);

		// dojohideGong03Btn
		const dojohideGong03Btn = this.add.image(1056.5, 81.1, "dojohide", "Shape_407");
		dojohideGong03Btn.setOrigin(0, 0);
		dojohideGong03Btn.alpha = 0.001;
		dojohideGong03Btn.setDepth(24564);

		// dojohideStonefire
		const dojohideStonefire = this.add.image(363.9, -102, "dojohide", "dojohideStonefireIdle0001");
		dojohideStonefire.setOrigin(0, 0);
		dojohideStonefire.setDepth(273211);

		// dojohideStonefire2
		const dojohideStonefire2 = this.add.sprite(374.8, 341, "dojohide", "dojohideStonefire2Idle0001");
		dojohideStonefire2.setOrigin(0, 0);
		dojohideStonefire2.setDepth(273211);

		// dojohideStonefire3
		const dojohideStonefire3 = this.add.sprite(459.6429, 400.2, "dojohide", "dojohideStonefire3Idle0001");
		dojohideStonefire3.setOrigin(0, 0);
		dojohideStonefire3.setDepth(273211);

		// dojohideStonefire4
		const dojohideStonefire4 = this.add.sprite(449.6429, 400.2, "dojohide", "dojohideStonefire4Idle0001");
		dojohideStonefire4.setOrigin(0, 0);
		dojohideStonefire4.setDepth(273211);

		// dojohideStonefire5
		const dojohideStonefire5 = this.add.sprite(439.6429, 400.2, "dojohide", "dojohideStonefire5Idle0001");
		dojohideStonefire5.setOrigin(0, 0);
		dojohideStonefire5.setDepth(273211);

		// dojohideStonefire5Cover
		const dojohideStonefire5Cover = this.add.image(455.8, 550.5, "dojohide", "dojohideStonefire5CoverIdle0001");
		dojohideStonefire5Cover.setOrigin(0, 0);
		dojohideStonefire5Cover.setDepth(273211);

		// dojohideStonefire6
		const dojohideStonefire6 = this.add.sprite(429.6429, 400.2, "dojohide", "dojohideStonefire6Idle0001");
		dojohideStonefire6.setOrigin(0, 0);
		dojohideStonefire6.setDepth(273211);

		// dojohideStonefire7
		const dojohideStonefire7 = this.add.sprite(419.6429, 400.2, "dojohide", "dojohideStonefire7Idle0001");
		dojohideStonefire7.setOrigin(0, 0);
		dojohideStonefire7.setDepth(273211);

		// dojohideStonefire8
		const dojohideStonefire8 = this.add.sprite(409.6429, 400.2, "dojohide", "dojohideStonefire8Idle0001");
		dojohideStonefire8.setOrigin(0, 0);
		dojohideStonefire8.setDepth(273211);

		// dojohideStonefire9
		const dojohideStonefire9 = this.add.sprite(399.6429, 400.2, "dojohide", "dojohideStonefire9Idle0001");
		dojohideStonefire9.setOrigin(0, 0);
		dojohideStonefire9.setDepth(273211);

		// dojohideStonefire10
		const dojohideStonefire10 = this.add.sprite(389.6429, 400.2, "dojohide", "dojohideStonefire10Idle0001");
		dojohideStonefire10.setOrigin(0, 0);
		dojohideStonefire10.setDepth(273211);

		// dojohideStonefire11
		const dojohideStonefire11 = this.add.sprite(379.6429, 400.2, "dojohide", "dojohideStonefire11Idle0001");
		dojohideStonefire11.setOrigin(0, 0);
		dojohideStonefire11.setDepth(273211);

		// dojohideStonefire11Cover
		const dojohideStonefire11Cover = this.add.image(365.9, 564.3, "dojohide", "dojohideStonefire11CoverIdle0001");
		dojohideStonefire11Cover.setOrigin(0, 0);
		dojohideStonefire11Cover.setDepth(273211);

		// dojohideStonefireBtn
		const dojohideStonefireBtn = this.add.image(379, 444.6, "dojohide", "Shape_432");
		dojohideStonefireBtn.setOrigin(0, 0);
		dojohideStonefireBtn.alpha = 0.001;
		dojohideStonefireBtn.setDepth(273211);

		// dojohideStonefireBtnUp
		const dojohideStonefireBtnUp = this.add.image(378.5, 444.1, "dojohide", "DefineSprite_429");
		dojohideStonefireBtnUp.setOrigin(0, 0);
		dojohideStonefireBtnUp.visible = false;
		dojohideStonefireBtnUp.setDepth(273211);

		// dojohideStonefireBtnOver
		const dojohideStonefireBtnOver = this.add.image(373.3, 436.2, "dojohide", "Shape_430");
		dojohideStonefireBtnOver.setOrigin(0, 0);
		dojohideStonefireBtnOver.visible = false;
		dojohideStonefireBtnOver.setDepth(273211);

		// dojohideStonefireBtnDown
		const dojohideStonefireBtnDown = this.add.image(371.8, 441.1, "dojohide", "Shape_431");
		dojohideStonefireBtnDown.setOrigin(0, 0);
		dojohideStonefireBtnDown.visible = false;
		dojohideStonefireBtnDown.setDepth(273211);

		// dojohideStonefireBtnUp412
		const dojohideStonefireBtnUp412 = this.add.image(378.5, 444.1, "dojohide", "Shape_412");
		dojohideStonefireBtnUp412.setOrigin(0, 0);
		dojohideStonefireBtnUp412.setDepth(273211);

		// dojohideStonefireBtnUp427
		const dojohideStonefireBtnUp427 = this.add.sprite(397.8, 456.4, "dojohide", "DefineSprite_427/DefineSprite_427_0001");
		dojohideStonefireBtnUp427.setOrigin(0, 0);
		dojohideStonefireBtnUp427.setDepth(273211);

		// dojohideStonefireBtnUp428
		const dojohideStonefireBtnUp428 = this.add.image(401, 504.5, "dojohide", "Shape_428");
		dojohideStonefireBtnUp428.setOrigin(0, 0);
		dojohideStonefireBtnUp428.setDepth(273211);

		// dojohideStonefireBtnOver2
		const dojohideStonefireBtnOver2 = this.add.image(376.1996, 439.1795, "dojohide", "DefineSprite_429");
		dojohideStonefireBtnOver2.setOrigin(0, 0);
		dojohideStonefireBtnOver2.scaleX = 1.04;
		dojohideStonefireBtnOver2.scaleY = 1.04;
		dojohideStonefireBtnOver2.visible = false;
		dojohideStonefireBtnOver2.setDepth(273211);

		// dojohideStonefireBtnDown2
		const dojohideStonefireBtnDown2 = this.add.image(374.6251, 444.1, "dojohide", "DefineSprite_429");
		dojohideStonefireBtnDown2.setOrigin(0, 0);
		dojohideStonefireBtnDown2.scaleX = 1.075;
		dojohideStonefireBtnDown2.visible = false;
		dojohideStonefireBtnDown2.setDepth(273211);

		// dojohideStonefireFloor
		const dojohideStonefireFloor = this.add.image(364, 564, "dojohidepath", "dojohideStonefireFloor");
		dojohideStonefireFloor.setOrigin(0, 0);
		dojohideStonefireFloor.setDepth(273211);

		// dojohideStonewater
		const dojohideStonewater = this.add.image(1024.8, -100.6, "dojohide", "dojohideStonewaterIdle0001");
		dojohideStonewater.setOrigin(0, 0);
		dojohideStonewater.setDepth(274556);

		// dojohideStonewater2
		const dojohideStonewater2 = this.add.sprite(1056.4, 342.4, "dojohide", "dojohideStonewater2Idle0001");
		dojohideStonewater2.setOrigin(0, 0);
		dojohideStonewater2.setDepth(274556);

		// dojohideStonewater3
		const dojohideStonewater3 = this.add.sprite(1135.6429, 401.6, "dojohide", "dojohideStonewater3Idle0001");
		dojohideStonewater3.setOrigin(0, 0);
		dojohideStonewater3.setDepth(274556);

		// dojohideStonewater4
		const dojohideStonewater4 = this.add.sprite(1125.6429, 401.6, "dojohide", "dojohideStonewater4Idle0001");
		dojohideStonewater4.setOrigin(0, 0);
		dojohideStonewater4.setDepth(274556);

		// dojohideStonewater5
		const dojohideStonewater5 = this.add.sprite(1115.6429, 401.6, "dojohide", "dojohideStonewater5Idle0001");
		dojohideStonewater5.setOrigin(0, 0);
		dojohideStonewater5.setDepth(274556);

		// dojohideStonewater6
		const dojohideStonewater6 = this.add.sprite(1105.6429, 401.6, "dojohide", "dojohideStonewater6Idle0001");
		dojohideStonewater6.setOrigin(0, 0);
		dojohideStonewater6.setDepth(274556);

		// dojohideStonewater7
		const dojohideStonewater7 = this.add.sprite(1095.6429, 401.6, "dojohide", "dojohideStonewater7Idle0001");
		dojohideStonewater7.setOrigin(0, 0);
		dojohideStonewater7.setDepth(274556);

		// dojohideStonewater8
		const dojohideStonewater8 = this.add.sprite(1085.6429, 401.6, "dojohide", "dojohideStonewater8Idle0001");
		dojohideStonewater8.setOrigin(0, 0);
		dojohideStonewater8.setDepth(274556);

		// dojohideStonewater9
		const dojohideStonewater9 = this.add.sprite(1075.6429, 401.6, "dojohide", "dojohideStonewater9Idle0001");
		dojohideStonewater9.setOrigin(0, 0);
		dojohideStonewater9.setDepth(274556);

		// dojohideStonewater10
		const dojohideStonewater10 = this.add.sprite(1065.6429, 401.6, "dojohide", "dojohideStonewater10Idle0001");
		dojohideStonewater10.setOrigin(0, 0);
		dojohideStonewater10.setDepth(274556);

		// dojohideStonewater11
		const dojohideStonewater11 = this.add.sprite(1055.6429, 401.6, "dojohide", "dojohideStonewater11Idle0001");
		dojohideStonewater11.setOrigin(0, 0);
		dojohideStonewater11.setDepth(274556);

		// dojohideStonewater11Cover
		const dojohideStonewater11Cover = this.add.image(1046.8, 551.9, "dojohide", "dojohideStonewater11CoverIdle0001");
		dojohideStonewater11Cover.setOrigin(0, 0);
		dojohideStonewater11Cover.setDepth(274556);

		// dojohideStonewaterBtn
		const dojohideStonewaterBtn = this.add.image(1070, 446, "dojohide", "Shape_432");
		dojohideStonewaterBtn.setOrigin(0, 0);
		dojohideStonewaterBtn.alpha = 0.001;
		dojohideStonewaterBtn.setDepth(274556);

		// dojohideStonewaterBtnUp
		const dojohideStonewaterBtnUp = this.add.image(1057.7, 445.5, "dojohide", "DefineSprite_464");
		dojohideStonewaterBtnUp.setOrigin(0, 0);
		dojohideStonewaterBtnUp.visible = false;
		dojohideStonewaterBtnUp.setDepth(274556);

		// dojohideStonewaterBtnOver
		const dojohideStonewaterBtnOver = this.add.image(1051.9, 437.7, "dojohide", "Shape_465");
		dojohideStonewaterBtnOver.setOrigin(0, 0);
		dojohideStonewaterBtnOver.visible = false;
		dojohideStonewaterBtnOver.setDepth(274556);

		// dojohideStonewaterBtnDown
		const dojohideStonewaterBtnDown = this.add.image(1050, 442.5, "dojohide", "Shape_466");
		dojohideStonewaterBtnDown.setOrigin(0, 0);
		dojohideStonewaterBtnDown.visible = false;
		dojohideStonewaterBtnDown.setDepth(274556);

		// dojohideStonewaterBtnUp449
		const dojohideStonewaterBtnUp449 = this.add.image(1057.7, 445.5, "dojohide", "Shape_449");
		dojohideStonewaterBtnUp449.setOrigin(0, 0);
		dojohideStonewaterBtnUp449.setDepth(274556);

		// dojohideStonewaterBtnUp462
		const dojohideStonewaterBtnUp462 = this.add.sprite(1089.7, 457.8, "dojohide", "DefineSprite_462/DefineSprite_462_0001");
		dojohideStonewaterBtnUp462.setOrigin(0, 0);
		dojohideStonewaterBtnUp462.setDepth(274556);

		// dojohideStonewaterBtnUp463
		const dojohideStonewaterBtnUp463 = this.add.image(1081.5, 507.1, "dojohide", "Shape_463");
		dojohideStonewaterBtnUp463.setOrigin(0, 0);
		dojohideStonewaterBtnUp463.setDepth(274556);

		// dojohideStonewaterBtnOver2
		const dojohideStonewaterBtnOver2 = this.add.image(1054.9275, 440.5795, "dojohide", "DefineSprite_464");
		dojohideStonewaterBtnOver2.setOrigin(0, 0);
		dojohideStonewaterBtnOver2.scaleX = 1.04;
		dojohideStonewaterBtnOver2.scaleY = 1.04;
		dojohideStonewaterBtnOver2.visible = false;
		dojohideStonewaterBtnOver2.setDepth(274556);

		// dojohideStonewaterBtnDown2
		const dojohideStonewaterBtnDown2 = this.add.image(1052.9402, 445.5, "dojohide", "DefineSprite_464");
		dojohideStonewaterBtnDown2.setOrigin(0, 0);
		dojohideStonewaterBtnDown2.scaleX = 1.075;
		dojohideStonewaterBtnDown2.visible = false;
		dojohideStonewaterBtnDown2.setDepth(274556);

		// dojohideStonewaterFloor
		const dojohideStonewaterFloor = this.add.image(1025, 566, "dojohidepath", "dojohideStonewaterFloor");
		dojohideStonewaterFloor.setOrigin(0, 0);
		dojohideStonewaterFloor.setDepth(274556);

		// dojohideGameBtn
		const dojohideGameBtn = this.add.image(203.2, 789.4, "dojohide", "Shape_496");
		dojohideGameBtn.setOrigin(0, 0);
		dojohideGameBtn.alpha = 0.001;
		dojohideGameBtn.setDepth(384165);

		// dojohideGameBtnStates
		const dojohideGameBtnStates = this.add.sprite(196, 786, "dojohide", "dojohideGameBtnStates0001");
		dojohideGameBtnStates.setOrigin(0, 0);
		dojohideGameBtnStates.setDepth(384165);

		// dojohideGameBtn2
		const dojohideGameBtn2 = this.add.image(1051.4, 790.4, "dojohide", "Shape_503");
		dojohideGameBtn2.setOrigin(0, 0);
		dojohideGameBtn2.alpha = 0.001;
		dojohideGameBtn2.setDepth(385589);

		// dojohideGameBtn2States
		const dojohideGameBtn2States = this.add.sprite(1043, 786, "dojohide", "dojohideGameBtn2States0001");
		dojohideGameBtn2States.setOrigin(0, 0);
		dojohideGameBtn2States.setDepth(385589);

		// dojohideGameBtn3
		const dojohideGameBtn3 = this.add.zone(448.715, 628.71, 216.5993, 69.7298);
		dojohideGameBtn3.setDepth(290225);

		// dojohideGameBtn3States
		const dojohideGameBtn3States = this.add.sprite(339, 596, "dojohide", "dojohideGameBtn3States0001");
		dojohideGameBtn3States.setOrigin(0, 0);
		dojohideGameBtn3States.setDepth(290225);

		// dojohideGameBtn4
		const dojohideGameBtn4 = this.add.zone(1071.2858, 628.71, 216.6004, 69.7298);
		dojohideGameBtn4.setDepth(288533);

		// dojohideGameBtn4States
		const dojohideGameBtn4States = this.add.sprite(962, 596, "dojohide", "dojohideGameBtn4States0001");
		dojohideGameBtn4States.setOrigin(0, 0);
		dojohideGameBtn4States.setDepth(288533);

		// dojohideCheckfire
		const dojohideCheckfire = this.add.sprite(-80, 0, "dojohide", "DefineSprite_514/DefineSprite_514_0001");
		dojohideCheckfire.setOrigin(0, 0);

		// dojohideCheckfirestand
		const dojohideCheckfirestand = this.add.sprite(-140, 0, "dojohide", "DefineSprite_517/DefineSprite_517_0001");
		dojohideCheckfirestand.setOrigin(0, 0);

		// dojohideCheckfirestoneani
		const dojohideCheckfirestoneani = this.add.sprite(-200, 0, "dojohide", "DefineSprite_518/DefineSprite_518_0001");
		dojohideCheckfirestoneani.setOrigin(0, 0);

		// dojohideCheckwater
		const dojohideCheckwater = this.add.sprite(-80, 60, "dojohide", "DefineSprite_519/DefineSprite_519_0001");
		dojohideCheckwater.setOrigin(0, 0);

		// dojohideCheckwaterstand
		const dojohideCheckwaterstand = this.add.sprite(-140, 60, "dojohide", "DefineSprite_520/DefineSprite_520_0001");
		dojohideCheckwaterstand.setOrigin(0, 0);

		// dojohideCheckwaterstoneani
		const dojohideCheckwaterstoneani = this.add.sprite(-200, 60, "dojohide", "DefineSprite_521/DefineSprite_521_0001");
		dojohideCheckwaterstoneani.setOrigin(0, 0);

		// dojohideGlowwater01
		const dojohideGlowwater01 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow01");
		dojohideGlowwater01.visible = false;
		dojohideGlowwater01.setOrigin(0, 0);
		dojohideGlowwater01.setDepth(301377);

		// dojohideGlowwater02
		const dojohideGlowwater02 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow02");
		dojohideGlowwater02.visible = false;
		dojohideGlowwater02.setOrigin(0, 0);
		dojohideGlowwater02.setDepth(306378);

		// dojohideGlowwater03
		const dojohideGlowwater03 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow03");
		dojohideGlowwater03.visible = false;
		dojohideGlowwater03.setOrigin(0, 0);
		dojohideGlowwater03.setDepth(311380);

		// dojohideGlowwater04
		const dojohideGlowwater04 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow04");
		dojohideGlowwater04.visible = false;
		dojohideGlowwater04.setOrigin(0, 0);
		dojohideGlowwater04.setDepth(316383);

		// dojohideGlowwater05
		const dojohideGlowwater05 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow05");
		dojohideGlowwater05.visible = false;
		dojohideGlowwater05.setOrigin(0, 0);
		dojohideGlowwater05.setDepth(321385);

		// dojohideGlowwater06
		const dojohideGlowwater06 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow06");
		dojohideGlowwater06.visible = false;
		dojohideGlowwater06.setOrigin(0, 0);
		dojohideGlowwater06.setDepth(326388);

		// dojohideGlowwater07
		const dojohideGlowwater07 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow07");
		dojohideGlowwater07.visible = false;
		dojohideGlowwater07.setOrigin(0, 0);
		dojohideGlowwater07.setDepth(331391);

		// dojohideGlowwater08
		const dojohideGlowwater08 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow08");
		dojohideGlowwater08.visible = false;
		dojohideGlowwater08.setOrigin(0, 0);
		dojohideGlowwater08.setDepth(336397);

		// dojohideGlowwater09
		const dojohideGlowwater09 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow09");
		dojohideGlowwater09.visible = false;
		dojohideGlowwater09.setOrigin(0, 0);
		dojohideGlowwater09.setDepth(341410);

		// dojohideGlowwater10
		const dojohideGlowwater10 = this.add.image(0, 0, "dojohideglow", "dojohide/waterGlow10");
		dojohideGlowwater10.visible = false;
		dojohideGlowwater10.setOrigin(0, 0);
		dojohideGlowwater10.setDepth(346427);

		// dojohideGlowfire01
		const dojohideGlowfire01 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow01");
		dojohideGlowfire01.visible = false;
		dojohideGlowfire01.setOrigin(0, 0);
		dojohideGlowfire01.setDepth(326329);

		// dojohideGlowfire02
		const dojohideGlowfire02 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow02");
		dojohideGlowfire02.visible = false;
		dojohideGlowfire02.setOrigin(0, 0);
		dojohideGlowfire02.setDepth(331326);

		// dojohideGlowfire03
		const dojohideGlowfire03 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow03");
		dojohideGlowfire03.visible = false;
		dojohideGlowfire03.setOrigin(0, 0);
		dojohideGlowfire03.setDepth(336324);

		// dojohideGlowfire04
		const dojohideGlowfire04 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow04");
		dojohideGlowfire04.visible = false;
		dojohideGlowfire04.setOrigin(0, 0);
		dojohideGlowfire04.setDepth(341318);

		// dojohideGlowfire05
		const dojohideGlowfire05 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow05");
		dojohideGlowfire05.visible = false;
		dojohideGlowfire05.setOrigin(0, 0);
		dojohideGlowfire05.setDepth(346313);

		// dojohideGlowfire06
		const dojohideGlowfire06 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow06");
		dojohideGlowfire06.visible = false;
		dojohideGlowfire06.setOrigin(0, 0);
		dojohideGlowfire06.setDepth(351311);

		// dojohideGlowfire07
		const dojohideGlowfire07 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow07");
		dojohideGlowfire07.visible = false;
		dojohideGlowfire07.setOrigin(0, 0);
		dojohideGlowfire07.setDepth(356310);

		// dojohideGlowfire08
		const dojohideGlowfire08 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow08");
		dojohideGlowfire08.visible = false;
		dojohideGlowfire08.setOrigin(0, 0);
		dojohideGlowfire08.setDepth(361310);

		// dojohideGlowfire09
		const dojohideGlowfire09 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow09");
		dojohideGlowfire09.visible = false;
		dojohideGlowfire09.setOrigin(0, 0);
		dojohideGlowfire09.setDepth(366309);

		// dojohideGlowfire10
		const dojohideGlowfire10 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow10");
		dojohideGlowfire10.visible = false;
		dojohideGlowfire10.setOrigin(0, 0);
		dojohideGlowfire10.setDepth(371308);

		// dojohideGlowfire11
		const dojohideGlowfire11 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow11");
		dojohideGlowfire11.visible = false;
		dojohideGlowfire11.setOrigin(0, 0);
		dojohideGlowfire11.setDepth(376307);

		// dojohideGlowfire12
		const dojohideGlowfire12 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow12");
		dojohideGlowfire12.visible = false;
		dojohideGlowfire12.setOrigin(0, 0);
		dojohideGlowfire12.setDepth(381307);

		// dojohideGlowfire13
		const dojohideGlowfire13 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow13");
		dojohideGlowfire13.visible = false;
		dojohideGlowfire13.setOrigin(0, 0);
		dojohideGlowfire13.setDepth(386305);

		// dojohideGlowfire14
		const dojohideGlowfire14 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow14");
		dojohideGlowfire14.visible = false;
		dojohideGlowfire14.setOrigin(0, 0);
		dojohideGlowfire14.setDepth(391304);

		// dojohideGlowfire15
		const dojohideGlowfire15 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow15");
		dojohideGlowfire15.visible = false;
		dojohideGlowfire15.setOrigin(0, 0);
		dojohideGlowfire15.setDepth(396303);

		// dojohideGlowfire16
		const dojohideGlowfire16 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow16");
		dojohideGlowfire16.visible = false;
		dojohideGlowfire16.setOrigin(0, 0);
		dojohideGlowfire16.setDepth(401302);

		// dojohideGlowfire17
		const dojohideGlowfire17 = this.add.image(0, 0, "dojohideglow", "dojohide/fireGlow17");
		dojohideGlowfire17.visible = false;
		dojohideGlowfire17.setOrigin(0, 0);
		dojohideGlowfire17.setDepth(406301);

		// dojohideNinjaBtn
		const dojohideNinjaBtn = this.add.zone(1405.55, 748.6, 152.9, 121.2);
		dojohideNinjaBtn.setDepth(FOREGROUND_DEPTH);

		// dojohideNinjaBtnStates
		const dojohideNinjaBtnStates = this.add.sprite(1329, 688, "dojohide", "dojohideNinjaBtnStates0001");
		dojohideNinjaBtnStates.setOrigin(0, 0);
		dojohideNinjaBtnStates.setDepth(FOREGROUND_DEPTH);

		// dojohideCardsBtn
		const dojohideCardsBtn = this.add.image(1342.4, 819.5, "dojohide", "Shape_622");
		dojohideCardsBtn.setOrigin(0, 0);
		dojohideCardsBtn.alpha = 0.001;
		dojohideCardsBtn.setDepth(FOREGROUND_DEPTH);

		// dojohideCardsBtnUp
		const dojohideCardsBtnUp = this.add.image(1350.9, 820.9, "dojohide", "DefineSprite_619");
		dojohideCardsBtnUp.setOrigin(0, 0);
		dojohideCardsBtnUp.setDepth(FOREGROUND_DEPTH);

		// dojohideCardsBtnDownOver
		const dojohideCardsBtnDownOver = this.add.image(1344.67, 818.45, "dojohide", "DefineSprite_621");
		dojohideCardsBtnDownOver.setOrigin(0, 0);
		dojohideCardsBtnDownOver.visible = false;
		dojohideCardsBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// dojohidePathwaterstate
		const dojohidePathwaterstate = this.add.sprite(502, 185, "dojohidepath", "dojohidePathwater0001");
		dojohidePathwaterstate.setOrigin(0, 0);
		dojohidePathwaterstate.setDepth(279303);

		// dojohideWaterDoor
		const dojohideWaterDoor = this.add.image(0, 0, "dojohidedoor", "dojohide/waterDoor0039");
		dojohideWaterDoor.setOrigin(0, 0);
		dojohideWaterDoor.setDepth(279303);
		dojohideWaterDoor.visible = false;

		// dojohideStairsfireBtn
		const dojohideStairsfireBtn = this.add.zone(120, 441, 230, 314.1);
		dojohideStairsfireBtn.setOrigin(0, 0);
		dojohideStairsfireBtn.setDepth(244106);

		// dojohideStairswaterBtn
		const dojohideStairswaterBtn = this.add.zone(612, 365.4, 302.2, 214);
		dojohideStairswaterBtn.setOrigin(0, 0);
		dojohideStairswaterBtn.setDepth(279303);

		// dojohideNotefireBtn
		const dojohideNotefireBtn = this.add.zone(293.1, 595, 42.2, 199.6);
		dojohideNotefireBtn.setDepth(244107);

		// dojohideNotewaterBtn
		const dojohideNotewaterBtn = this.add.zone(763.8, 508.2, 109, 156);
		dojohideNotewaterBtn.setDepth(279304);

		// dojohideWalkingTrigger
		const dojohideWalkingTrigger = this.add.image(760, 258.5, "dojohide_walking_trigger");
		dojohideWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 258.5, "dojohide_walking_trigger");

		// dojohideDojoextExit
		const dojohideDojoextExit = this.add.image(320, 374, "dojohide", "trigger/dojoext");
		dojohideDojoextExit.setOrigin(0, 0);
		dojohideDojoextExit.alpha = 0.001;
		this.triggers.push([dojohideDojoextExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOJO_COURTYARD, 260, 720);
		}]);

		// dojohideNinjaTrigger
		const dojohideNinjaTrigger = this.add.image(600, 359, "dojohide", "trigger/ninja");
		dojohideNinjaTrigger.setOrigin(0, 0);
		dojohideNinjaTrigger.alpha = 0.001;
		this.triggers.push([dojohideNinjaTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		}]);

		// dojohideFireExit
		const dojohideFireExit = this.add.image(258, 540, "dojohidedoor", "trigger/fireDoor");
		dojohideFireExit.setOrigin(0, 0);
		dojohideFireExit.alpha = 0.001;
		this.triggers.push([dojohideFireExit, () => {
			enterPath(this, dojohidePathfire, SCENE_CLOSEUP_FIRE_PATH_NOTE, "game_fire", SCENE_ROOM_FIRE_DOJO, 1280, 620);
		}]);

		// dojohideWaterExit
		const dojohideWaterExit = this.add.image(697, 510, "dojohidedoor", "trigger/waterDoor");
		dojohideWaterExit.setOrigin(0, 0);
		dojohideWaterExit.alpha = 0.001;
		this.triggers.push([dojohideWaterExit, () => {
			enterPath(this, dojohidePathwaterstate, SCENE_CLOSEUP_WATER_PATH_NOTE, "game_water", SCENE_ROOM_WATER_DOJO, 760, 700);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire2StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire2StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire2StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire2StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire2StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire2StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire2StonefireBtnOutIn",
			"phaserAnimationKey": "dojohideStonefire2StonefireBtnOutInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire2StonefireBtnOutIn",
			"frames": Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire2StonefireBtnOut",
			"phaserAnimationKey": "dojohideStonefire2StonefireBtnOutPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire2StonefireBtnOut",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire3StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire3StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire3StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire3StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire3StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire3StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire4StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire4StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire4StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire4StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire4StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire4StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire5StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire5StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire5StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire5StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire5StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire5StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire6StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire6StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire6StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire6StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire6StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire6StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire7StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire7StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire7StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire7StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire7StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire7StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire8StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire8StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire8StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire8StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire8StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire8StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire9StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire9StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire9StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire9StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire9StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire9StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire10StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire10StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire10StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire10StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire10StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire10StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire11StonefireBtnOverIn",
			"phaserAnimationKey": "dojohideStonefire11StonefireBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire11StonefireBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire11StonefireBtnOver",
			"phaserAnimationKey": "dojohideStonefire11StonefireBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire11StonefireBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire11StonefireBtnOutIn",
			"phaserAnimationKey": "dojohideStonefire11StonefireBtnOutInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire11StonefireBtnOutIn",
			"frames": Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefire11StonefireBtnOut",
			"phaserAnimationKey": "dojohideStonefire11StonefireBtnOutPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonefire11StonefireBtnOut",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonefireBtnUp427Animation",
			"phaserAnimationKey": "dojohideStonefireBtnUp427AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_427/DefineSprite_427_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater2StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater2StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater2StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater2StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater2StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater2StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater2StonewaterBtnOutIn",
			"phaserAnimationKey": "dojohideStonewater2StonewaterBtnOutInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater2StonewaterBtnOutIn",
			"frames": Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater2StonewaterBtnOut",
			"phaserAnimationKey": "dojohideStonewater2StonewaterBtnOutPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater2StonewaterBtnOut",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater3StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater3StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater3StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater3StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater3StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater3StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater4StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater4StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater4StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater4StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater4StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater4StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater5StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater5StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater5StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater5StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater5StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater5StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater6StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater6StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater6StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater6StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater6StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater6StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater7StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater7StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater7StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater7StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater7StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater7StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater8StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater8StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater8StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater8StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater8StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater8StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater9StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater9StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater9StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater9StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater9StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater9StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater10StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater10StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater10StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater10StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater10StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater10StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater11StonewaterBtnOverIn",
			"phaserAnimationKey": "dojohideStonewater11StonewaterBtnOverInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater11StonewaterBtnOverIn",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater11StonewaterBtnOver",
			"phaserAnimationKey": "dojohideStonewater11StonewaterBtnOverPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater11StonewaterBtnOver",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater11StonewaterBtnOutIn",
			"phaserAnimationKey": "dojohideStonewater11StonewaterBtnOutInPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater11StonewaterBtnOutIn",
			"frames": Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewater11StonewaterBtnOut",
			"phaserAnimationKey": "dojohideStonewater11StonewaterBtnOutPlay",
			"textureKey": "dojohide",
			"framePrefix": "dojohideStonewater11StonewaterBtnOut",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideStonewaterBtnUp462Animation",
			"phaserAnimationKey": "dojohideStonewaterBtnUp462AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_462/DefineSprite_462_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideGong01Animation",
			"phaserAnimationKey": "dojohideGong01AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_365/DefineSprite_365_",
			"frames": [...Array.from({ length: 39 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideGong02Animation",
			"phaserAnimationKey": "dojohideGong02AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_395/DefineSprite_395_",
			"frames": [...Array.from({ length: 39 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideGong03Animation",
			"phaserAnimationKey": "dojohideGong03AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_410/DefineSprite_410_",
			"frames": [...Array.from({ length: 39 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohideGong04Animation",
			"phaserAnimationKey": "dojohideGong04AnimationPlay",
			"textureKey": "dojohide",
			"framePrefix": "DefineSprite_380/DefineSprite_380_",
			"frames": [...Array.from({ length: 39 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		dojohideStonefireBtnUp412.visible = true;
		dojohideStonefireBtnUp427.visible = true;
		dojohideStonefireBtnUp427.play("dojohideStonefireBtnUp427AnimationPlay");
		dojohideStonefireBtnUp428.visible = true;
		dojohideStonewaterBtnUp449.visible = true;
		dojohideStonewaterBtnUp462.visible = true;
		dojohideStonewaterBtnUp462.play("dojohideStonewaterBtnUp462AnimationPlay");
		dojohideStonewaterBtnUp463.visible = true;
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohidePathfireRise",
			"phaserAnimationKey": "dojohidePathfireRisePlay",
			"textureKey": "dojohidepath",
			"framePrefix": "dojohidePathfire",
			"frames": [...Array.from({ length: 139 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojohidePathwaterRise",
			"phaserAnimationKey": "dojohidePathwaterRisePlay",
			"textureKey": "dojohidepath",
			"framePrefix": "dojohidePathwater",
			"frames": [...Array.from({ length: 139 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		dojohideDojoextBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGong01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGong04Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGong02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGong03Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideStonefireBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideStonewaterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideGameBtn3.setInteractive({ useHandCursor: true });
		dojohideGameBtn4.setInteractive({ useHandCursor: true });
		dojohideNinjaBtn.setInteractive({ useHandCursor: true });
		dojohideCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojohideStairsfireBtn.setInteractive({
			hitArea: new Phaser.Geom.Polygon([230, 0, 230, 156.7, 98, 314.1, 0, 314.1, 0, 54]),
			hitAreaCallback: Phaser.Geom.Polygon.Contains,
			useHandCursor: true
		});
		dojohideStairswaterBtn.setInteractive({ useHandCursor: true });
		dojohideNotefireBtn.setInteractive({ useHandCursor: true });
		dojohideNotewaterBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(dojohideGameBtn, "card_hint", 330.7, 770.5);
		addHint(dojohideGameBtn2, "card_hint", 1178.7, 772);
		addHint(dojohideGameBtn3, "card_hint", 449, 572.9);
		addHint(dojohideGameBtn4, "card_hint", 1071, 572.9);

		dojohideDojoextBtn.on("pointerover", () => {
			dojohideDojoextBtnUp.visible = false;
			dojohideDojoextBtnDownOver.visible = true;
		});

		dojohideDojoextBtn.on("pointerout", () => {
			dojohideDojoextBtnUp.visible = true;
			dojohideDojoextBtnDownOver.visible = false;
		});

		dojohideStonefireBtn.on("pointerover", () => {
			dojohideStonefireBtnUp412.visible = false;
			dojohideStonefireBtnUp427.visible = false;
			dojohideStonefireBtnUp427.stop();
			dojohideStonefireBtnUp428.visible = false;
			dojohideStonefireBtnOver.visible = true;
			dojohideStonefireBtnOver2.visible = true;
			dojohideStonefire2.chain();
			dojohideStonefire2.play("dojohideStonefire2StonefireBtnOverInPlay");
			dojohideStonefire2.chain({ key: "dojohideStonefire2StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire3.chain();
			dojohideStonefire3.play("dojohideStonefire3StonefireBtnOverInPlay");
			dojohideStonefire3.chain({ key: "dojohideStonefire3StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire4.chain();
			dojohideStonefire4.play("dojohideStonefire4StonefireBtnOverInPlay");
			dojohideStonefire4.chain({ key: "dojohideStonefire4StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire5.chain();
			dojohideStonefire5.play("dojohideStonefire5StonefireBtnOverInPlay");
			dojohideStonefire5.chain({ key: "dojohideStonefire5StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire6.chain();
			dojohideStonefire6.play("dojohideStonefire6StonefireBtnOverInPlay");
			dojohideStonefire6.chain({ key: "dojohideStonefire6StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire7.chain();
			dojohideStonefire7.play("dojohideStonefire7StonefireBtnOverInPlay");
			dojohideStonefire7.chain({ key: "dojohideStonefire7StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire8.chain();
			dojohideStonefire8.play("dojohideStonefire8StonefireBtnOverInPlay");
			dojohideStonefire8.chain({ key: "dojohideStonefire8StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire9.chain();
			dojohideStonefire9.play("dojohideStonefire9StonefireBtnOverInPlay");
			dojohideStonefire9.chain({ key: "dojohideStonefire9StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire10.chain();
			dojohideStonefire10.play("dojohideStonefire10StonefireBtnOverInPlay");
			dojohideStonefire10.chain({ key: "dojohideStonefire10StonefireBtnOverPlay", startFrame: 0 });
			dojohideStonefire11.chain();
			dojohideStonefire11.play("dojohideStonefire11StonefireBtnOverInPlay");
			dojohideStonefire11.chain({ key: "dojohideStonefire11StonefireBtnOverPlay", startFrame: 0 });
		});

		dojohideStonefireBtn.on("pointerout", () => {
			dojohideStonefireBtnUp412.visible = true;
			dojohideStonefireBtnUp427.visible = true;
			dojohideStonefireBtnUp427.play("dojohideStonefireBtnUp427AnimationPlay");
			dojohideStonefireBtnUp428.visible = true;
			dojohideStonefireBtnOver.visible = false;
			dojohideStonefireBtnOver2.visible = false;
			dojohideStonefire2.chain();
			dojohideStonefire2.play("dojohideStonefire2StonefireBtnOutInPlay");
			dojohideStonefire2.chain({ key: "dojohideStonefire2StonefireBtnOutPlay", startFrame: 0 });
			dojohideStonefire11.chain();
			dojohideStonefire11.play("dojohideStonefire11StonefireBtnOutInPlay");
			dojohideStonefire11.chain({ key: "dojohideStonefire11StonefireBtnOutPlay", startFrame: 0 });
		});

		dojohideStonewaterBtn.on("pointerover", () => {
			dojohideStonewaterBtnUp449.visible = false;
			dojohideStonewaterBtnUp462.visible = false;
			dojohideStonewaterBtnUp462.stop();
			dojohideStonewaterBtnUp463.visible = false;
			dojohideStonewaterBtnOver.visible = true;
			dojohideStonewaterBtnOver2.visible = true;
			dojohideStonewater2.chain();
			dojohideStonewater2.play("dojohideStonewater2StonewaterBtnOverInPlay");
			dojohideStonewater2.chain({ key: "dojohideStonewater2StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater3.chain();
			dojohideStonewater3.play("dojohideStonewater3StonewaterBtnOverInPlay");
			dojohideStonewater3.chain({ key: "dojohideStonewater3StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater4.chain();
			dojohideStonewater4.play("dojohideStonewater4StonewaterBtnOverInPlay");
			dojohideStonewater4.chain({ key: "dojohideStonewater4StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater5.chain();
			dojohideStonewater5.play("dojohideStonewater5StonewaterBtnOverInPlay");
			dojohideStonewater5.chain({ key: "dojohideStonewater5StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater6.chain();
			dojohideStonewater6.play("dojohideStonewater6StonewaterBtnOverInPlay");
			dojohideStonewater6.chain({ key: "dojohideStonewater6StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater7.chain();
			dojohideStonewater7.play("dojohideStonewater7StonewaterBtnOverInPlay");
			dojohideStonewater7.chain({ key: "dojohideStonewater7StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater8.chain();
			dojohideStonewater8.play("dojohideStonewater8StonewaterBtnOverInPlay");
			dojohideStonewater8.chain({ key: "dojohideStonewater8StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater9.chain();
			dojohideStonewater9.play("dojohideStonewater9StonewaterBtnOverInPlay");
			dojohideStonewater9.chain({ key: "dojohideStonewater9StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater10.chain();
			dojohideStonewater10.play("dojohideStonewater10StonewaterBtnOverInPlay");
			dojohideStonewater10.chain({ key: "dojohideStonewater10StonewaterBtnOverPlay", startFrame: 0 });
			dojohideStonewater11.chain();
			dojohideStonewater11.play("dojohideStonewater11StonewaterBtnOverInPlay");
			dojohideStonewater11.chain({ key: "dojohideStonewater11StonewaterBtnOverPlay", startFrame: 0 });
		});

		dojohideStonewaterBtn.on("pointerout", () => {
			dojohideStonewaterBtnUp449.visible = true;
			dojohideStonewaterBtnUp462.visible = true;
			dojohideStonewaterBtnUp462.play("dojohideStonewaterBtnUp462AnimationPlay");
			dojohideStonewaterBtnUp463.visible = true;
			dojohideStonewaterBtnOver.visible = false;
			dojohideStonewaterBtnOver2.visible = false;
			dojohideStonewater2.chain();
			dojohideStonewater2.play("dojohideStonewater2StonewaterBtnOutInPlay");
			dojohideStonewater2.chain({ key: "dojohideStonewater2StonewaterBtnOutPlay", startFrame: 0 });
			dojohideStonewater11.chain();
			dojohideStonewater11.play("dojohideStonewater11StonewaterBtnOutInPlay");
			dojohideStonewater11.chain({ key: "dojohideStonewater11StonewaterBtnOutPlay", startFrame: 0 });
		});











		dojohideCardsBtn.on("pointerover", () => {
			dojohideCardsBtnUp.visible = false;
			dojohideCardsBtnDownOver.visible = true;
		});

		dojohideCardsBtn.on("pointerout", () => {
			dojohideCardsBtnUp.visible = true;
			dojohideCardsBtnDownOver.visible = false;
		});

		dojohideCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		dojohideGong01Btn.on("pointerup", () => {
			dojohideGong01.play("dojohideGong01AnimationPlay");
			playSound(this, "dojohide_sound_364");
		});

		dojohideGong02Btn.on("pointerup", () => {
			dojohideGong02.play("dojohideGong02AnimationPlay");
			playSound(this, "dojohide_sound_394");
		});

		dojohideGong03Btn.on("pointerup", () => {
			dojohideGong03.play("dojohideGong03AnimationPlay");
			playSound(this, "dojohide_sound_409");
		});

		dojohideGong04Btn.on("pointerup", () => {
			dojohideGong04.play("dojohideGong04AnimationPlay");
			playSound(this, "dojohide_sound_379");
		});

		dojohideDojoextBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(380, 392);
		});

		dojohideNinjaBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		dojohideGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(460, 590);
		});

		dojohideGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1050, 590);
		});

		dojohideGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(350, 770);
		});

		dojohideGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1150, 770);
		});
		dojohideGameBtn.on("pointerover", () => {
			dojohideGameBtnStates.setFrame("dojohideGameBtnStates0002");
		});

		dojohideGameBtn.on("pointerout", () => {
			dojohideGameBtnStates.setFrame("dojohideGameBtnStates0001");
		});

		dojohideGameBtn2.on("pointerover", () => {
			dojohideGameBtn2States.setFrame("dojohideGameBtn2States0002");
		});

		dojohideGameBtn2.on("pointerout", () => {
			dojohideGameBtn2States.setFrame("dojohideGameBtn2States0001");
		});

		dojohideGameBtn3.on("pointerover", () => {
			dojohideGameBtn3States.setFrame("dojohideGameBtn3States0002");
		});

		dojohideGameBtn3.on("pointerout", () => {
			dojohideGameBtn3States.setFrame("dojohideGameBtn3States0001");
		});

		dojohideGameBtn4.on("pointerover", () => {
			dojohideGameBtn4States.setFrame("dojohideGameBtn4States0002");
		});

		dojohideGameBtn4.on("pointerout", () => {
			dojohideGameBtn4States.setFrame("dojohideGameBtn4States0001");
		});

		dojohideNinjaBtn.on("pointerover", () => {
			dojohideNinjaBtnStates.setFrame("dojohideNinjaBtnStates0002");
		});

		dojohideNinjaBtn.on("pointerout", () => {
			dojohideNinjaBtnStates.setFrame("dojohideNinjaBtnStates0001");
		});

		playPathSounds(this, dojohidePathfire);
		playPathSounds(this, dojohidePathwaterstate);

		dojohideStonefireBtn.on("pointerup", () => {
			risePath(dojohidePathfire, "dojohidePathfireRisePlay");
		});

		dojohideStonewaterBtn.on("pointerup", () => {
			risePath(dojohidePathwaterstate, "dojohidePathwaterRisePlay");
		});

		setupDoor(dojohidePathfire, dojohideFireDoor, "fire");
		setupDoor(dojohidePathwaterstate, dojohideWaterDoor, "water");
		setupPathStairs(dojohidePathfire, dojohideStairsfireBtn, "dojohidePathfireRisePlay");
		setupPathStairs(dojohidePathwaterstate, dojohideStairswaterBtn, "dojohidePathwaterRisePlay");
		setupPathNote(dojohidePathfire, dojohideNotefireBtn, "dojohidePathfireRisePlay");
		setupPathNote(dojohidePathwaterstate, dojohideNotewaterBtn, "dojohidePathwaterRisePlay");

		dojohideStairsfireBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(290, 630);
		});

		dojohideStairswaterBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(766, 564);
		});

		dojohideNotefireBtn.on("pointerup", () => {
			showPathNote(this, SCENE_CLOSEUP_FIRE_PATH_NOTE, "game_fire");
		});

		dojohideNotewaterBtn.on("pointerup", () => {
			showPathNote(this, SCENE_CLOSEUP_WATER_PATH_NOTE, "game_water");
		});
		// All interactive events end here

		if(!this.fire) {
			hidePath([
				dojohideStonefire,
				dojohideStonefire2,
				dojohideStonefire3,
				dojohideStonefire4,
				dojohideStonefire5,
				dojohideStonefire5Cover,
				dojohideStonefire6,
				dojohideStonefire7,
				dojohideStonefire8,
				dojohideStonefire9,
				dojohideStonefire10,
				dojohideStonefire11,
				dojohideStonefire11Cover,
				dojohideStonefireBtn,
				dojohideStonefireBtnUp,
				dojohideStonefireBtnOver,
				dojohideStonefireBtnDown,
				dojohideStonefireBtnUp412,
				dojohideStonefireBtnUp427,
				dojohideStonefireBtnUp428,
				dojohideStonefireBtnOver2,
				dojohideStonefireBtnDown2
			]);
		}

		if(!this.water) {
			hidePath([
				dojohideStonewater,
				dojohideStonewater2,
				dojohideStonewater3,
				dojohideStonewater4,
				dojohideStonewater5,
				dojohideStonewater6,
				dojohideStonewater7,
				dojohideStonewater8,
				dojohideStonewater9,
				dojohideStonewater10,
				dojohideStonewater11,
				dojohideStonewater11Cover,
				dojohideStonewaterBtn,
				dojohideStonewaterBtnUp,
				dojohideStonewaterBtnOver,
				dojohideStonewaterBtnDown,
				dojohideStonewaterBtnUp449,
				dojohideStonewaterBtnUp462,
				dojohideStonewaterBtnUp463,
				dojohideStonewaterBtnOver2,
				dojohideStonewaterBtnDown2
			]);
		}

		this.stones = {
			water: [
				dojohideWaterStone,
				dojohideWaterLight,
				dojohideGlowwater01,
				dojohideGlowwater02,
				dojohideGlowwater03,
				dojohideGlowwater04,
				dojohideGlowwater05,
				dojohideGlowwater06,
				dojohideGlowwater07,
				dojohideGlowwater08,
				dojohideGlowwater09,
				dojohideGlowwater10
			],
			fire: [
				dojohideFireStone,
				dojohideFireLight,
				dojohideGlowfire01,
				dojohideGlowfire02,
				dojohideGlowfire03,
				dojohideGlowfire04,
				dojohideGlowfire05,
				dojohideGlowfire06,
				dojohideGlowfire07,
				dojohideGlowfire08,
				dojohideGlowfire09,
				dojohideGlowfire10,
				dojohideGlowfire11,
				dojohideGlowfire12,
				dojohideGlowfire13,
				dojohideGlowfire14,
				dojohideGlowfire15,
				dojohideGlowfire16,
				dojohideGlowfire17
			]
		};
		setupStones(this);
		sendGetNinjaPacket(true);

		playMusic(this, "dojohide_music");

		super.createContent(780, 790);
	}

	onNinjaData(packet) {
		lightStones(this.stones, packet.gems);
	}
}
