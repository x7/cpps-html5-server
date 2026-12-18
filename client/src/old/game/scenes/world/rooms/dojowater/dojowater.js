import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_DOJO_HIDEOUT, SCENE_ROOM_WATER_DOJO, SCENE_CLOSEUP_WATER_INSTRUCTIONS, SCENE_CLOSEUP_WATER_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';
import { onWaterWaddle, setupWaterMats } from "./dojowaterHelper.js";
import { WATER_BOTTOM_LEFT_MAT, WATER_BOTTOM_RIGHT_MAT, WATER_TOP_LEFT_MAT, WATER_TOP_RIGHT_MAT } from "../../../../../../shared/game/scenes/waddle/waddleIds.js";

export class WaterDojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_WATER_DOJO, "Water Dojo");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojowater",
			paths: ["assets/world/rooms/dojowater/dojowater.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojowater_walking_trigger",
			paths: ["assets/world/rooms/dojowater/dojowater_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojowater_sound_154",
			paths: ["assets/world/rooms/dojowater/dojowater_sound_154.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojowater_sound_155",
			paths: ["assets/world/rooms/dojowater/dojowater_sound_155.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojowater_music",
			paths: ["assets/world/rooms/dojowater/dojowater_music.mp3"]
		});
	}

	createContent() {
		// dojowaterBackground78
		const dojowaterBackground78 = this.add.image(-20.2, -20, "dojowater", "dojowaterBackground78Idle0001");
		dojowaterBackground78.setOrigin(0, 0);

		// dojowaterBackground782
		const dojowaterBackground782 = this.add.sprite(1281.2, 620, "dojowater", "dojowaterBackground782Idle0001");
		dojowaterBackground782.setOrigin(0, 0);
		dojowaterBackground782.setScale(4);

		// dojowaterBackground783
		const dojowaterBackground783 = this.add.image(-11.5, 622.5, "dojowater", "dojowaterBackground783Idle0001");
		dojowaterBackground783.setOrigin(0, 0);

		// dojowaterBackground784
		const dojowaterBackground784 = this.add.sprite(1291.2, -20, "dojowater", "dojowaterBackground784Idle0001");
		dojowaterBackground784.setOrigin(0, 0);
		dojowaterBackground784.setScale(3);

		// dojowaterBackground785
		const dojowaterBackground785 = this.add.sprite(-28.8, -20, "dojowater", "dojowaterBackground785Idle0001");
		dojowaterBackground785.setOrigin(0, 0);
		dojowaterBackground785.setScale(4);

		// dojowaterBackground785Cover
		const dojowaterBackground785Cover = this.add.image(-20.2, -20, "dojowater", "dojowaterBackground785CoverIdle0001");
		dojowaterBackground785Cover.setOrigin(0, 0);

		// dojowaterBackground786
		const dojowaterBackground786 = this.add.image(1386.9, 778.7, "dojowater", "dojowaterBackground786Idle0001");
		dojowaterBackground786.setOrigin(0, 0);

		// dojowaterBackground787
		const dojowaterBackground787 = this.add.image(20, 805.5, "dojowater", "dojowaterBackground787Idle0001");
		dojowaterBackground787.setOrigin(0, 0);

		// dojowaterBackground788
		const dojowaterBackground788 = this.add.sprite(244, -20, "dojowater", "dojowaterBackground788Idle0001");
		dojowaterBackground788.setOrigin(0, 0);
		dojowaterBackground788.setScale(4);

		// dojowaterBackground789
		const dojowaterBackground789 = this.add.sprite(1372.7, 404.9, "dojowater", "dojowaterBackground789Idle0001");
		dojowaterBackground789.setOrigin(0, 0);
		dojowaterBackground789.setScale(2);

		// dojowaterBackground7810
		const dojowaterBackground7810 = this.add.sprite(-37.3, 429, "dojowater", "dojowaterBackground7810Idle0001");
		dojowaterBackground7810.setOrigin(0, 0);
		dojowaterBackground7810.setScale(2);

		// dojowaterBackground7811
		const dojowaterBackground7811 = this.add.image(1360.5, -13.7, "dojowater", "dojowaterBackground7811Idle0001");
		dojowaterBackground7811.setOrigin(0, 0);

		// dojowaterBackground7812
		const dojowaterBackground7812 = this.add.image(1260.8, -13.7, "dojowater", "dojowaterBackground7812Idle0001");
		dojowaterBackground7812.setOrigin(0, 0);

		// dojowaterBackground7813
		const dojowaterBackground7813 = this.add.image(250.5, -13.7, "dojowater", "dojowaterBackground7813Idle0001");
		dojowaterBackground7813.setOrigin(0, 0);

		// dojowaterBackground7814
		const dojowaterBackground7814 = this.add.image(11.4, -13.7, "dojowater", "dojowaterBackground7814Idle0001");
		dojowaterBackground7814.setOrigin(0, 0);

		// dojowaterBackground7815
		const dojowaterBackground7815 = this.add.sprite(1317.654, -20, "dojowater", "dojowaterBackground7815Idle0001");
		dojowaterBackground7815.setOrigin(0, 0);

		// dojowaterBackground7816
		const dojowaterBackground7816 = this.add.sprite(-42.1766, -20, "dojowater", "dojowaterBackground7816Idle0001");
		dojowaterBackground7816.setOrigin(0, 0);

		// dojowaterBackground80
		const dojowaterBackground80 = this.add.image(63.8, -20, "dojowater", "DefineSprite_80");
		dojowaterBackground80.setOrigin(0, 0);

		// dojowaterBackground86
		const dojowaterBackground86 = this.add.sprite(408.5, -20, "dojowater", "dojowaterBackground86Idle0001");
		dojowaterBackground86.setOrigin(0, 0);
		dojowaterBackground86.setScale(3);

		// dojowaterBackground88
		const dojowaterBackground88 = this.add.image(440, 80.1, "dojowater", "DefineSprite_88");
		dojowaterBackground88.setOrigin(0, 0);

		// dojowaterBackground95
		const dojowaterBackground95 = this.add.sprite(520, -469.3, "dojowater", "DefineSprite_95/DefineSprite_95_0001");
		dojowaterBackground95.setOrigin(0, 0);

		// dojowaterBackground104
		const dojowaterBackground104 = this.add.image(171.4, -20, "dojowater", "DefineSprite_104");
		dojowaterBackground104.setOrigin(0, 0);

		// dojowaterBackground111
		const dojowaterBackground111 = this.add.sprite(178.4, -463.7, "dojowater", "DefineSprite_111/DefineSprite_111_0001");
		dojowaterBackground111.setOrigin(0, 0);

		// dojowaterBackground124
		const dojowaterBackground124 = this.add.image(580.2, 123.6, "dojowater", "dojowaterBackground124Idle0001");
		dojowaterBackground124.setOrigin(0, 0);

		// dojowaterBackground1242
		const dojowaterBackground1242 = this.add.sprite(596.8, 231.9, "dojowater", "dojowaterBackground1242Idle0001");
		dojowaterBackground1242.setOrigin(0, 0);

		// dojowaterBackground1242Cover
		const dojowaterBackground1242Cover = this.add.image(598.8, 223.6, "dojowater", "dojowaterBackground1242CoverIdle0001");
		dojowaterBackground1242Cover.setOrigin(0, 0);

		// dojowaterBackground1243
		const dojowaterBackground1243 = this.add.sprite(599.4875, 207.75, "dojowater", "dojowaterBackground1243Idle0001");
		dojowaterBackground1243.setOrigin(0, 0);

		// dojowaterBackground1243Cover
		const dojowaterBackground1243Cover = this.add.image(588.5, 236, "dojowater", "dojowaterBackground1243CoverIdle0001");
		dojowaterBackground1243Cover.setOrigin(0, 0);

		// dojowaterSensei
		const dojowaterSensei = this.add.sprite(636.2, 54, "dojowater", "DefineSprite_170/DefineSprite_170_0001");
		dojowaterSensei.setOrigin(0, 0);
		dojowaterSensei.visible = false;

		// dojowaterSenseiAnim
		const dojowaterSenseiAnim = this.add.sprite(636, 58, "dojowater", "dojowaterSenseiAnim0001");
		dojowaterSenseiAnim.setOrigin(0, 0);

		// dojowaterBackground181
		const dojowaterBackground181 = this.add.image(300.6, 12, "dojowater", "DefineSprite_181");
		dojowaterBackground181.setOrigin(0, 0);

		// dojowaterBackground247
		const dojowaterBackground247 = this.add.sprite(363.1635, 89.9603, "dojowater", "dojowaterBackground247Idle0001");
		dojowaterBackground247.setOrigin(0, 0);
		dojowaterBackground247.scaleX = 0.8;
		dojowaterBackground247.scaleY = 0.8;

		// dojowaterBackground2473
		const dojowaterBackground2473 = this.add.sprite(363.8006, 89.1903, "dojowater", "dojowaterBackground2473Idle0001");
		dojowaterBackground2473.setOrigin(0, 0);
		dojowaterBackground2473.scaleX = 0.8;
		dojowaterBackground2473.scaleY = 0.8;

		// dojowaterBackground249
		const dojowaterBackground249 = this.add.image(291.2, 50.5, "dojowater", "DefineSprite_249");
		dojowaterBackground249.setOrigin(0, 0);

		// dojowater252
		const dojowater252 = this.add.image(577.8, 396.7, "dojowater", "DefineSprite_252");
		dojowater252.setOrigin(0, 0);
		dojowater252.setDepth(212190);

		// dojowater254
		const dojowater254 = this.add.image(617.5, 397, "dojowater", "DefineSprite_254");
		dojowater254.setOrigin(0, 0);
		dojowater254.setDepth(212190);

		// dojowater257
		const dojowater257 = this.add.image(563.9, 400, "dojowater", "Merged_257");
		dojowater257.setOrigin(0, 0);
		dojowater257.setDepth(212570);

		// dojowater265
		const dojowater265 = this.add.image(895.8, 414, "dojowater", "DefineSprite_265");
		dojowater265.setOrigin(0, 0);
		dojowater265.setDepth(222570);

		// dojowaterWaterA03268
		const dojowaterWaterA03268 = this.add.image(563.8, 434, "dojowater", "DefineSprite_268");
		dojowaterWaterA03268.setOrigin(0, 0);
		dojowaterWaterA03268.setDepth(232190);

		// dojowaterWaterA03272
		const dojowaterWaterA03272 = this.add.image(52.5, 232.2, "dojowater", "DefineSprite_272");
		dojowaterWaterA03272.setOrigin(0, 0);
		dojowaterWaterA03272.setDepth(232190);

		// dojowaterPosterBtn
		const dojowaterPosterBtn = this.add.image(132.3, 294.8, "dojowater", "Shape_274");
		dojowaterPosterBtn.setOrigin(0, 0);
		dojowaterPosterBtn.alpha = 0.001;
		dojowaterPosterBtn.setDepth(232190);

		// dojowaterPosterBtnDownOver
		const dojowaterPosterBtnDownOver = this.add.image(133.9, 297.9, "dojowater", "Shape_273");
		dojowaterPosterBtnDownOver.setOrigin(0, 0);
		dojowaterPosterBtnDownOver.visible = false;
		dojowaterPosterBtnDownOver.setDepth(232190);

		// dojowaterPosterLegend277
		const dojowaterPosterLegend277 = this.add.image(136.9, 300.9, "dojowater", "DefineSprite_277");
		dojowaterPosterLegend277.setOrigin(0, 0);
		dojowaterPosterLegend277.setDepth(232190);

		// dojowaterPosterLegend279
		const dojowaterPosterLegend279 = this.add.image(182.2, 329.3, "dojowater", "DefineSprite_279");
		dojowaterPosterLegend279.setOrigin(0, 0);
		dojowaterPosterLegend279.setDepth(232190);

		// dojowater289
		const dojowater289 = this.add.image(222.9, 434, "dojowater", "Merged_289");
		dojowater289.setOrigin(0, 0);
		dojowater289.setDepth(232570);

		// dojowater299
		const dojowater299 = this.add.sprite(426, -91, "dojowater", "DefineSprite_299/DefineSprite_299_0001");
		dojowater299.setOrigin(0, 0);
		dojowater299.setDepth(242190);

		// dojowaterWaterA04302
		const dojowaterWaterA04302 = this.add.image(760, 454, "dojowater", "DefineSprite_302");
		dojowaterWaterA04302.setOrigin(0, 0);
		dojowaterWaterA04302.setDepth(242570);

		// dojowaterWaterA04309
		const dojowaterWaterA04309 = this.add.sprite(1038.4, -90.5, "dojowater", "DefineSprite_309/DefineSprite_309_0001");
		dojowaterWaterA04309.setOrigin(0, 0);
		dojowaterWaterA04309.setDepth(242570);

		// dojowaterWaterA04315
		const dojowaterWaterA04315 = this.add.image(1108.2, 269.2, "dojowater", "DefineSprite_315");
		dojowaterWaterA04315.setOrigin(0, 0);
		dojowaterWaterA04315.setDepth(242570);

		// dojowaterPosterBtn2
		const dojowaterPosterBtn2 = this.add.image(1242, 294.4, "dojowater", "Shape_317");
		dojowaterPosterBtn2.setOrigin(0, 0);
		dojowaterPosterBtn2.alpha = 0.001;
		dojowaterPosterBtn2.setDepth(242570);

		// dojowaterPosterBtn2DownOver
		const dojowaterPosterBtn2DownOver = this.add.image(1242.4, 297.5, "dojowater", "Shape_316");
		dojowaterPosterBtn2DownOver.setOrigin(0, 0);
		dojowaterPosterBtn2DownOver.visible = false;
		dojowaterPosterBtn2DownOver.setDepth(242570);

		// dojowaterPosterInstructions320
		const dojowaterPosterInstructions320 = this.add.image(1245.4, 300.5, "dojowater", "DefineSprite_320");
		dojowaterPosterInstructions320.setOrigin(0, 0);
		dojowaterPosterInstructions320.setDepth(242570);

		// dojowaterPosterInstructions322
		const dojowaterPosterInstructions322 = this.add.image(1277.8, 324.2, "dojowater", "DefineSprite_322");
		dojowaterPosterInstructions322.setOrigin(0, 0);
		dojowaterPosterInstructions322.setDepth(242570);

		// dojowaterWaterA05331
		const dojowaterWaterA05331 = this.add.image(174.8, 474, "dojowater", "DefineSprite_331");
		dojowaterWaterA05331.setOrigin(0, 0);
		dojowaterWaterA05331.setDepth(252190);

		// dojowaterWaterA05338
		const dojowaterWaterA05338 = this.add.sprite(393.2, -71, "dojowater", "DefineSprite_338/DefineSprite_338_0001");
		dojowaterWaterA05338.setOrigin(0, 0);
		dojowaterWaterA05338.setDepth(252190);

		// dojowaterWaterA05342
		const dojowaterWaterA05342 = this.add.image(269.1, 445, "dojowater", "DefineSprite_342");
		dojowaterWaterA05342.setOrigin(0, 0);
		dojowaterWaterA05342.setDepth(252190);

		// dojowaterGameBtn
		const dojowaterGameBtn = this.add.image(194.9, 496, "dojowater", "Shape_361");
		dojowaterGameBtn.setOrigin(0, 0);
		dojowaterGameBtn.alpha = 0.001;
		dojowaterGameBtn.setDepth(252190);

		// dojowaterGameBtnStates
		const dojowaterGameBtnStates = this.add.sprite(181, 494, "dojowater", "dojowaterGameBtnStates0001");
		dojowaterGameBtnStates.setOrigin(0, 0);
		dojowaterGameBtnStates.setDepth(252190);

		// dojowaterWaterB05366
		const dojowaterWaterB05366 = this.add.image(760, 474, "dojowater", "DefineSprite_366");
		dojowaterWaterB05366.setOrigin(0, 0);
		dojowaterWaterB05366.setDepth(252570);

		// dojowaterWaterB05368
		const dojowaterWaterB05368 = this.add.image(1090.1, 459.1, "dojowater", "DefineSprite_368");
		dojowaterWaterB05368.setOrigin(0, 0);
		dojowaterWaterB05368.setDepth(252570);

		// dojowaterGameBtn2
		const dojowaterGameBtn2 = this.add.image(1035.1, 496, "dojowater", "Shape_372");
		dojowaterGameBtn2.setOrigin(0, 0);
		dojowaterGameBtn2.alpha = 0.001;
		dojowaterGameBtn2.setDepth(252570);

		// dojowaterGameBtn2States
		const dojowaterGameBtn2States = this.add.sprite(1022, 494, "dojowater", "dojowaterGameBtn2States0001");
		dojowaterGameBtn2States.setOrigin(0, 0);
		dojowaterGameBtn2States.setDepth(252570);

		// dojowaterWaterA06
		const dojowaterWaterA06 = this.add.sprite(130.4, 494, "dojowater", "DefineSprite_380/DefineSprite_380_0001");
		dojowaterWaterA06.setOrigin(0, 0);
		dojowaterWaterA06.setDepth(262190);

		// dojowaterWaterB06
		const dojowaterWaterB06 = this.add.sprite(760, 494, "dojowater", "DefineSprite_385/DefineSprite_385_0001");
		dojowaterWaterB06.setOrigin(0, 0);
		dojowaterWaterB06.setDepth(262570);

		// dojowaterWaterA07
		const dojowaterWaterA07 = this.add.sprite(128, 514, "dojowater", "DefineSprite_390/DefineSprite_390_0001");
		dojowaterWaterA07.setOrigin(0, 0);
		dojowaterWaterA07.setDepth(272190);

		// dojowaterWaterB07
		const dojowaterWaterB07 = this.add.sprite(760, 514, "dojowater", "DefineSprite_395/DefineSprite_395_0001");
		dojowaterWaterB07.setOrigin(0, 0);
		dojowaterWaterB07.setDepth(272570);

		// dojowaterWaterA08
		const dojowaterWaterA08 = this.add.sprite(128, 534, "dojowater", "DefineSprite_407/DefineSprite_407_0001");
		dojowaterWaterA08.setOrigin(0, 0);
		dojowaterWaterA08.setDepth(282190);

		// dojowaterGameBtn3
		const dojowaterGameBtn3 = this.add.image(385.4, 555.7, "dojowater", "Shape_404");
		dojowaterGameBtn3.setOrigin(0, 0);
		dojowaterGameBtn3.alpha = 0.001;
		dojowaterGameBtn3.setDepth(282190);

		// dojowaterGameBtn3States
		const dojowaterGameBtn3States = this.add.sprite(373, 554, "dojowater", "dojowaterGameBtn3States0001");
		dojowaterGameBtn3States.setOrigin(0, 0);
		dojowaterGameBtn3States.setDepth(282190);

		// dojowaterWaterB08
		const dojowaterWaterB08 = this.add.sprite(760, 534, "dojowater", "DefineSprite_417/DefineSprite_417_0001");
		dojowaterWaterB08.setOrigin(0, 0);
		dojowaterWaterB08.setDepth(282570);

		// dojowaterGameBtn4
		const dojowaterGameBtn4 = this.add.image(886.3, 555.7, "dojowater", "Shape_414");
		dojowaterGameBtn4.setOrigin(0, 0);
		dojowaterGameBtn4.alpha = 0.001;
		dojowaterGameBtn4.setDepth(282570);

		// dojowaterGameBtn4States
		const dojowaterGameBtn4States = this.add.sprite(876, 554, "dojowater", "dojowaterGameBtn4States0001");
		dojowaterGameBtn4States.setOrigin(0, 0);
		dojowaterGameBtn4States.setDepth(282570);

		// dojowaterWaterA09
		const dojowaterWaterA09 = this.add.sprite(128, 554, "dojowater", "DefineSprite_424/DefineSprite_424_0001");
		dojowaterWaterA09.setOrigin(0, 0);
		dojowaterWaterA09.setDepth(292190);

		// dojowaterWaterB09
		const dojowaterWaterB09 = this.add.sprite(760, 554, "dojowater", "DefineSprite_431/DefineSprite_431_0001");
		dojowaterWaterB09.setOrigin(0, 0);
		dojowaterWaterB09.setDepth(292570);

		// dojowaterWaterA10
		const dojowaterWaterA10 = this.add.sprite(128, 574, "dojowater", "DefineSprite_438/DefineSprite_438_0001");
		dojowaterWaterA10.setOrigin(0, 0);
		dojowaterWaterA10.setDepth(302190);

		// dojowaterWaterB10
		const dojowaterWaterB10 = this.add.sprite(760, 574, "dojowater", "DefineSprite_445/DefineSprite_445_0001");
		dojowaterWaterB10.setOrigin(0, 0);
		dojowaterWaterB10.setDepth(302570);

		// dojowaterWaterA11
		const dojowaterWaterA11 = this.add.sprite(128, 594, "dojowater", "DefineSprite_452/DefineSprite_452_0001");
		dojowaterWaterA11.setOrigin(0, 0);
		dojowaterWaterA11.setDepth(312190);

		// dojowaterWaterB11
		const dojowaterWaterB11 = this.add.sprite(760, 594, "dojowater", "DefineSprite_459/DefineSprite_459_0001");
		dojowaterWaterB11.setOrigin(0, 0);
		dojowaterWaterB11.setDepth(312570);

		// dojowaterWaterA12
		const dojowaterWaterA12 = this.add.sprite(128, 614, "dojowater", "DefineSprite_466/DefineSprite_466_0001");
		dojowaterWaterA12.setOrigin(0, 0);
		dojowaterWaterA12.setDepth(322190);

		// dojowaterWaterB12
		const dojowaterWaterB12 = this.add.sprite(760, 614, "dojowater", "DefineSprite_473/DefineSprite_473_0001");
		dojowaterWaterB12.setOrigin(0, 0);
		dojowaterWaterB12.setDepth(322570);

		// dojowaterWaterA13
		const dojowaterWaterA13 = this.add.sprite(168, 634, "dojowater", "DefineSprite_478/DefineSprite_478_0001");
		dojowaterWaterA13.setOrigin(0, 0);
		dojowaterWaterA13.setDepth(332190);

		// dojowaterWaterB13
		const dojowaterWaterB13 = this.add.sprite(760, 634, "dojowater", "DefineSprite_483/DefineSprite_483_0001");
		dojowaterWaterB13.setOrigin(0, 0);
		dojowaterWaterB13.setDepth(332570);

		// dojowaterWaterA14
		const dojowaterWaterA14 = this.add.sprite(208, 654, "dojowater", "DefineSprite_488/DefineSprite_488_0001");
		dojowaterWaterA14.setOrigin(0, 0);
		dojowaterWaterA14.setDepth(342190);

		// dojowaterWaterB14
		const dojowaterWaterB14 = this.add.sprite(760, 654, "dojowater", "DefineSprite_493/DefineSprite_493_0001");
		dojowaterWaterB14.setOrigin(0, 0);
		dojowaterWaterB14.setDepth(342570);

		// dojowaterWaterA15
		const dojowaterWaterA15 = this.add.sprite(248, 674, "dojowater", "DefineSprite_498/DefineSprite_498_0001");
		dojowaterWaterA15.setOrigin(0, 0);
		dojowaterWaterA15.setDepth(352190);

		// dojowaterWaterB15
		const dojowaterWaterB15 = this.add.sprite(760, 674, "dojowater", "DefineSprite_503/DefineSprite_503_0001");
		dojowaterWaterB15.setOrigin(0, 0);
		dojowaterWaterB15.setDepth(352570);

		// dojowaterWaterA16
		const dojowaterWaterA16 = this.add.sprite(288, 694, "dojowater", "DefineSprite_508/DefineSprite_508_0001");
		dojowaterWaterA16.setOrigin(0, 0);
		dojowaterWaterA16.setDepth(362190);

		// dojowaterWaterB16
		const dojowaterWaterB16 = this.add.sprite(760, 694, "dojowater", "DefineSprite_513/DefineSprite_513_0001");
		dojowaterWaterB16.setOrigin(0, 0);
		dojowaterWaterB16.setDepth(362570);

		// dojowaterWaterB17
		const dojowaterWaterB17 = this.add.sprite(760, 714, "dojowater", "DefineSprite_518/DefineSprite_518_0001");
		dojowaterWaterB17.setOrigin(0, 0);
		dojowaterWaterB17.setDepth(370380);

		// dojowaterWaterA17
		const dojowaterWaterA17 = this.add.sprite(328, 714, "dojowater", "DefineSprite_523/DefineSprite_523_0001");
		dojowaterWaterA17.setOrigin(0, 0);
		dojowaterWaterA17.setDepth(370380);

		// dojowaterFront533
		const dojowaterFront533 = this.add.image(66.2, 393.8, "dojowater", "DefineSprite_533");
		dojowaterFront533.setOrigin(0, 0);
		dojowaterFront533.setDepth(370380);

		// dojowaterFront543
		const dojowaterFront543 = this.add.sprite(222.2, 700.3, "dojowater", "DefineSprite_543/DefineSprite_543_0001");
		dojowaterFront543.setOrigin(0, 0);
		dojowaterFront543.setDepth(370380);

		// dojowaterFront557
		const dojowaterFront557 = this.add.image(264.4, 561.7, "dojowater", "DefineSprite_557");
		dojowaterFront557.setOrigin(0, 0);
		dojowaterFront557.setDepth(370380);

		// dojowaterAniChainFront
		const dojowaterAniChainFront = this.add.image(1363.6, 668.3, "dojowater", "dojowaterAniChainFrontIdle0001");
		dojowaterAniChainFront.setOrigin(0, 0);
		dojowaterAniChainFront.scaleX = -1;
		dojowaterAniChainFront.setDepth(370380);

		// dojowaterAniChainFront2
		const dojowaterAniChainFront2 = this.add.sprite(1586.2993, 476.2, "dojowater", "dojowaterAniChainFront2Idle0001");
		dojowaterAniChainFront2.setOrigin(0, 0);
		dojowaterAniChainFront2.scaleX = -1;
		dojowaterAniChainFront2.setDepth(370380);

		// dojowaterFront564
		const dojowaterFront564 = this.add.image(160.4173, 668.52, "dojowater", "dojowaterFront564Idle0001");
		dojowaterFront564.setOrigin(0, 0);
		dojowaterFront564.scaleX = 1.0004;
		dojowaterFront564.scaleY = 1.0004;
		dojowaterFront564.setDepth(370380);

		// dojowaterFront5642
		const dojowaterFront5642 = this.add.sprite(-62.3636, 476.3496, "dojowater", "dojowaterAniChainFront2Idle0001");
		dojowaterFront5642.setOrigin(0, 0);
		dojowaterFront5642.scaleX = 1.0004;
		dojowaterFront5642.scaleY = 1.0004;
		dojowaterFront5642.setDepth(370380);

		// dojowaterDojohideBtn
		const dojowaterDojohideBtn = this.add.image(426.7, 740, "dojowater", "Shape_565");
		dojowaterDojohideBtn.setOrigin(0, 0);
		dojowaterDojohideBtn.alpha = 0.001;
		dojowaterDojohideBtn.setDepth(370380);

		// dojowaterForeground576
		const dojowaterForeground576 = this.add.sprite(278.9, -20, "dojowater", "dojowaterForeground576Idle0001");
		dojowaterForeground576.setOrigin(0, 0);
		dojowaterForeground576.setScale(4);
		dojowaterForeground576.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtn
		const dojowaterCardsBtn = this.add.image(1343.9, 815.3, "dojowater", "Shape_586");
		dojowaterCardsBtn.setOrigin(0, 0);
		dojowaterCardsBtn.alpha = 0.001;
		dojowaterCardsBtn.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnUp
		const dojowaterCardsBtnUp = this.add.image(1351.5, 821, "dojowater", "Shape_578");
		dojowaterCardsBtnUp.setOrigin(0, 0);
		dojowaterCardsBtnUp.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnDownOver
		const dojowaterCardsBtnDownOver = this.add.image(1345.2, 818.6, "dojowater", "Shape_585");
		dojowaterCardsBtnDownOver.setOrigin(0, 0);
		dojowaterCardsBtnDownOver.visible = false;
		dojowaterCardsBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnUp2
		const dojowaterCardsBtnUp2 = this.add.image(1358.5, 833.8, "dojowater", "DefineSprite_580");
		dojowaterCardsBtnUp2.setOrigin(0, 0);
		dojowaterCardsBtnUp2.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnDownOver2
		const dojowaterCardsBtnDownOver2 = this.add.image(1352.1868, 831.7356, "dojowater", "DefineSprite_580");
		dojowaterCardsBtnDownOver2.setOrigin(0, 0);
		dojowaterCardsBtnDownOver2.scaleX = 1.05;
		dojowaterCardsBtnDownOver2.scaleY = 1.05;
		dojowaterCardsBtnDownOver2.angle = 0.0008;
		dojowaterCardsBtnDownOver2.visible = false;
		dojowaterCardsBtnDownOver2.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnUp3
		const dojowaterCardsBtnUp3 = this.add.image(1394, 828, "dojowater", "DefineSprite_582");
		dojowaterCardsBtnUp3.setOrigin(0, 0);
		dojowaterCardsBtnUp3.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnDownOver3
		const dojowaterCardsBtnDownOver3 = this.add.image(1392.6403, 825.5904, "dojowater", "DefineSprite_582");
		dojowaterCardsBtnDownOver3.setOrigin(0, 0);
		dojowaterCardsBtnDownOver3.scaleX = 1.05;
		dojowaterCardsBtnDownOver3.scaleY = 1.05;
		dojowaterCardsBtnDownOver3.visible = false;
		dojowaterCardsBtnDownOver3.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnUp4
		const dojowaterCardsBtnUp4 = this.add.image(1410.4, 835.9, "dojowater", "DefineSprite_584");
		dojowaterCardsBtnUp4.setOrigin(0, 0);
		dojowaterCardsBtnUp4.setDepth(FOREGROUND_DEPTH);

		// dojowaterCardsBtnDownOver4
		const dojowaterCardsBtnDownOver4 = this.add.image(1413.031, 833.8812, "dojowater", "DefineSprite_584");
		dojowaterCardsBtnDownOver4.setOrigin(0, 0);
		dojowaterCardsBtnDownOver4.scaleX = 1.05;
		dojowaterCardsBtnDownOver4.scaleY = 1.05;
		dojowaterCardsBtnDownOver4.visible = false;
		dojowaterCardsBtnDownOver4.setDepth(FOREGROUND_DEPTH);

		// dojowaterSound
		const dojowaterSound = this.add.image(-200, -75.8, "dojowater", "DefineSprite_620");
		dojowaterSound.setOrigin(0, 0);
		dojowaterSound.visible = false;
		dojowaterSound.visible = false;

		// dojowaterSenseiBtn
		const dojowaterSenseiBtn = this.add.zone(657.9, 54.0, 200.0, 246.0);
		dojowaterSenseiBtn.setOrigin(0, 0);

		// dojowaterWalkingTrigger
		const dojowaterWalkingTrigger = this.add.image(760, 480, "dojowater_walking_trigger");
		dojowaterWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "dojowater_walking_trigger");

		// dojowaterWaddle400Trigger
		const dojowaterWaddle400Trigger = this.add.image(195.2, 492.4, "dojowater", "DefineSprite_592");
		dojowaterWaddle400Trigger.setOrigin(0, 0);
		dojowaterWaddle400Trigger.alpha = 0.001;
		this.triggers.push([dojowaterWaddle400Trigger, () => {
			onWaterWaddle(this, WATER_TOP_LEFT_MAT);
		}]);

		// dojowaterWaddle401Trigger
		const dojowaterWaddle401Trigger = this.add.image(383.9, 552.6, "dojowater", "DefineSprite_594");
		dojowaterWaddle401Trigger.setOrigin(0, 0);
		dojowaterWaddle401Trigger.alpha = 0.001;
		this.triggers.push([dojowaterWaddle401Trigger, () => {
			onWaterWaddle(this, WATER_BOTTOM_LEFT_MAT);
		}]);

		// dojowaterWaddle403Trigger
		const dojowaterWaddle403Trigger = this.add.image(1328.7, 492.4, "dojowater", "DefineSprite_592");
		dojowaterWaddle403Trigger.setOrigin(0, 0);
		dojowaterWaddle403Trigger.scaleX = -1.0027;
		dojowaterWaddle403Trigger.alpha = 0.001;
		this.triggers.push([dojowaterWaddle403Trigger, () => {
			onWaterWaddle(this, WATER_TOP_RIGHT_MAT);
		}]);

		// dojowaterWaddle402Trigger
		const dojowaterWaddle402Trigger = this.add.image(1140.2, 552.6, "dojowater", "DefineSprite_594");
		dojowaterWaddle402Trigger.setOrigin(0, 0);
		dojowaterWaddle402Trigger.scaleX = -1;
		dojowaterWaddle402Trigger.scaleY = 1.0048;
		dojowaterWaddle402Trigger.alpha = 0.001;
		this.triggers.push([dojowaterWaddle402Trigger, () => {
			onWaterWaddle(this, WATER_BOTTOM_RIGHT_MAT);
		}]);

		// dojowaterDojohideExit
		const dojowaterDojohideExit = this.add.image(560, 740, "dojowater", "DefineSprite_596");
		dojowaterDojohideExit.setOrigin(0, 0);
		dojowaterDojohideExit.alpha = 0.001;
		this.triggers.push([dojowaterDojohideExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOJO_HIDEOUT, 760, 650);
		}]);

		// dojowaterSenseiTrigger
		const dojowaterSenseiTrigger = this.add.image(620, 250, "dojowater", "DefineSprite_597");
		dojowaterSenseiTrigger.setOrigin(0, 0);
		dojowaterSenseiTrigger.alpha = 0.001;
		this.triggers.push([dojowaterSenseiTrigger, () => {
			onGameTrigger(this, "watersensei");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground782Idle",
			"phaserAnimationKey": "dojowaterBackground782IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground782Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0005", "0009", "0009", "0009", "0009", "0013", "0013", "0013", "0016", "0016", "0016", "0019", "0019", "0019", "0022", "0022", "0022", "0025", "0025", "0025", "0028", "0028", "0028", "0031", "0031", "0031", "0034", "0034", "0034", "0037", "0037", "0037", "0040", "0040", "0040", "0043", "0043", "0043", "0046", "0046", "0046", "0049", "0049", "0049", "0052", "0052", "0052", "0055", "0055", "0055", "0058", "0058", "0058", "0061", "0061", "0061", "0064", "0064", "0064", "0067", "0067", "0067", "0070", "0070", "0070", "0073", "0073", "0073", "0076", "0076", "0076", "0079", "0079", "0079", "0082", "0082", "0082", "0085", "0085", "0085", "0088", "0088", "0088", "0091", "0091", "0091", "0094", "0094", "0094", "0097", "0097", "0097", "0100", "0100", "0100", "0103", "0103", "0103", "0103", "0107", "0107", "0107", "0110", "0110", "0110", "0113", "0113", "0113", "0116", "0116", "0116", "0119", "0119", "0116", "0116", "0116", "0116", "0119", "0119", "0113", "0113", "0113", "0110", "0110", "0110", "0107", "0107", "0107", "0103", "0103", "0103", "0103", "0140", "0100", "0100", "0100", "0144", "0097", "0097", "0097", "0094", "0094", "0094", "0091", "0091", "0091", "0088", "0088", "0088", "0085", "0085", "0085", "0082", "0082", "0082", "0079", "0079", "0079", "0076", "0076", "0076", "0073", "0073", "0073", "0070", "0070", "0070", "0067", "0067", "0067", "0064", "0064", "0064", "0061", "0061", "0061", "0058", "0058", "0058", "0055", "0055", "0055", "0052", "0052", "0052", "0049", "0049", "0049", "0046", "0046", "0046", "0043", "0043", "0043", "0040", "0040", "0040", "0037", "0037", "0037", "0034", "0034", "0034", "0031", "0031", "0031", "0028", "0028", "0028", "0025", "0025", "0025", "0022", "0022", "0022", "0019", "0019", "0019", "0016", "0016", "0016", "0013", "0013", "0013", "0009", "0009", "0009", "0005", "0001", "0001", "0001", "0005", "0005"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground784Idle",
			"phaserAnimationKey": "dojowaterBackground784IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground784Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0005", "0009", "0009", "0009", "0009", "0013", "0013", "0013", "0016", "0016", "0016", "0019", "0019", "0019", "0022", "0022", "0022", "0025", "0025", "0025", "0028", "0028", "0028", "0031", "0031", "0031", "0034", "0034", "0034", "0037", "0037", "0037", "0040", "0040", "0040", "0043", "0043", "0043", "0046", "0046", "0046", "0049", "0049", "0049", "0052", "0052", "0052", "0055", "0055", "0055", "0058", "0058", "0058", "0061", "0061", "0061", "0064", "0064", "0064", "0067", "0067", "0067", "0070", "0070", "0070", "0073", "0073", "0073", "0076", "0076", "0076", "0079", "0079", "0079", "0082", "0082", "0082", "0085", "0085", "0085", "0088", "0088", "0088", "0091", "0091", "0091", "0094", "0094", "0094", "0097", "0097", "0097", "0100", "0100", "0100", "0103", "0103", "0103", "0103", "0107", "0107", "0107", "0110", "0110", "0110", "0113", "0113", "0113", "0116", "0116", "0116", "0119", "0119", "0116", "0116", "0116", "0116", "0119", "0119", "0113", "0113", "0113", "0110", "0110", "0110", "0107", "0107", "0107", "0103", "0103", "0103", "0103", "0140", "0100", "0100", "0100", "0144", "0097", "0097", "0097", "0094", "0094", "0094", "0091", "0091", "0091", "0088", "0088", "0088", "0085", "0085", "0085", "0082", "0082", "0082", "0079", "0079", "0079", "0076", "0076", "0076", "0073", "0073", "0073", "0070", "0070", "0070", "0067", "0067", "0067", "0064", "0064", "0064", "0061", "0061", "0061", "0058", "0058", "0058", "0055", "0055", "0055", "0052", "0052", "0052", "0049", "0049", "0049", "0046", "0046", "0046", "0043", "0043", "0043", "0040", "0040", "0040", "0037", "0037", "0037", "0034", "0034", "0034", "0031", "0031", "0031", "0028", "0028", "0028", "0025", "0025", "0025", "0022", "0022", "0022", "0019", "0019", "0019", "0016", "0016", "0016", "0013", "0013", "0013", "0009", "0009", "0009", "0005", "0001", "0001", "0001", "0005", "0005"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground785Idle",
			"phaserAnimationKey": "dojowaterBackground785IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground785Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0005", "0009", "0009", "0009", "0009", "0013", "0013", "0013", "0016", "0016", "0016", "0019", "0019", "0019", "0022", "0022", "0022", "0025", "0025", "0025", "0028", "0028", "0028", "0031", "0031", "0031", "0034", "0034", "0034", "0037", "0037", "0037", "0040", "0040", "0040", "0043", "0043", "0043", "0046", "0046", "0046", "0049", "0049", "0049", "0052", "0052", "0052", "0055", "0055", "0055", "0058", "0058", "0058", "0061", "0061", "0061", "0064", "0064", "0064", "0067", "0067", "0067", "0070", "0070", "0070", "0073", "0073", "0073", "0076", "0076", "0076", "0079", "0079", "0079", "0082", "0082", "0082", "0085", "0085", "0085", "0088", "0088", "0088", "0091", "0091", "0091", "0094", "0094", "0094", "0097", "0097", "0097", "0100", "0100", "0100", "0103", "0103", "0103", "0103", "0107", "0107", "0107", "0110", "0110", "0110", "0113", "0113", "0113", "0116", "0116", "0116", "0119", "0119", "0116", "0116", "0116", "0116", "0119", "0119", "0113", "0113", "0113", "0110", "0110", "0110", "0107", "0107", "0107", "0103", "0103", "0103", "0103", "0140", "0100", "0100", "0100", "0144", "0097", "0097", "0097", "0094", "0094", "0094", "0091", "0091", "0091", "0088", "0088", "0088", "0085", "0085", "0085", "0082", "0082", "0082", "0079", "0079", "0079", "0076", "0076", "0076", "0073", "0073", "0073", "0070", "0070", "0070", "0067", "0067", "0067", "0064", "0064", "0064", "0061", "0061", "0061", "0058", "0058", "0058", "0055", "0055", "0055", "0052", "0052", "0052", "0049", "0049", "0049", "0046", "0046", "0046", "0043", "0043", "0043", "0040", "0040", "0040", "0037", "0037", "0037", "0034", "0034", "0034", "0031", "0031", "0031", "0028", "0028", "0028", "0025", "0025", "0025", "0022", "0022", "0022", "0019", "0019", "0019", "0016", "0016", "0016", "0013", "0013", "0013", "0009", "0009", "0009", "0005", "0001", "0001", "0001", "0005", "0005"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground788Idle",
			"phaserAnimationKey": "dojowaterBackground788IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground788Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0005", "0009", "0009", "0009", "0012", "0012", "0012", "0015", "0015", "0015", "0018", "0018", "0018", "0021", "0021", "0021", "0024", "0024", "0024", "0027", "0027", "0027", "0030", "0030", "0030", "0033", "0033", "0033", "0036", "0036", "0036", "0039", "0039", "0039", "0042", "0042", "0042", "0045", "0045", "0045", "0048", "0048", "0048", "0051", "0051", "0051", "0054", "0054", "0054", "0057", "0057", "0057", "0060", "0060", "0060", "0063", "0063", "0063", "0066", "0066", "0066", "0069", "0069", "0069", "0072", "0072", "0072", "0075", "0075", "0075", "0078", "0078", "0078", "0081", "0081", "0081", "0084", "0084", "0084", "0087", "0087", "0087", "0090", "0090", "0090", "0093", "0093", "0093", "0096", "0096", "0096", "0099", "0099", "0099", "0102", "0102", "0102", "0105", "0105", "0105", "0108", "0108", "0108", "0111", "0111", "0111", "0114", "0114", "0114", "0117", "0117", "0117", "0117", "0121", "0121", "0117", "0117", "0117", "0114", "0114", "0114", "0111", "0111", "0111", "0132", "0108", "0108", "0108", "0105", "0105", "0105", "0139", "0139", "0139", "0099", "0099", "0099", "0096", "0096", "0096", "0093", "0093", "0093", "0090", "0090", "0090", "0154", "0154", "0154", "0084", "0084", "0084", "0081", "0081", "0081", "0078", "0078", "0078", "0075", "0075", "0075", "0072", "0072", "0072", "0069", "0069", "0069", "0066", "0066", "0066", "0063", "0063", "0063", "0060", "0060", "0060", "0057", "0057", "0057", "0054", "0054", "0054", "0051", "0051", "0051", "0048", "0048", "0048", "0045", "0045", "0045", "0042", "0042", "0042", "0039", "0039", "0039", "0036", "0036", "0036", "0208", "0208", "0210", "0030", "0030", "0030", "0027", "0027", "0027", "0024", "0024", "0024", "0220", "0220", "0220", "0018", "0018", "0018", "0015", "0015", "0015", "0012", "0012", "0012", "0009", "0009", "0005", "0005", "0005", "0001", "0001", "0005", "0005"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground789Idle",
			"phaserAnimationKey": "dojowaterBackground789IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground789Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0008", "0008", "0008", "0011", "0011", "0011", "0014", "0014", "0016", "0016", "0016", "0019", "0019", "0021", "0022", "0022", "0022", "0025", "0025", "0027", "0027", "0029", "0029", "0031", "0031", "0033", "0034", "0035", "0035", "0037", "0037", "0039", "0040", "0040", "0042", "0043", "0043", "0045", "0045", "0047", "0047", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0067", "0069", "0069", "0071", "0072", "0073", "0073", "0075", "0075", "0077", "0077", "0079", "0080", "0080", "0082", "0083", "0084", "0085", "0085", "0087", "0088", "0088", "0090", "0091", "0091", "0093", "0094", "0094", "0096", "0096", "0098", "0098", "0100", "0100", "0102", "0102", "0104", "0104", "0106", "0106", "0106", "0109", "0109", "0109", "0112", "0112", "0112", "0115", "0115", "0115", "0118", "0118", "0118", "0121", "0121", "0118", "0118", "0118", "0118", "0115", "0115", "0115", "0112", "0112", "0112", "0109", "0109", "0109", "0106", "0106", "0138", "0102", "0102", "0102", "0100", "0100", "0144", "0144", "0146", "0146", "0094", "0149", "0149", "0151", "0152", "0152", "0088", "0155", "0156", "0085", "0158", "0159", "0082", "0161", "0161", "0079", "0164", "0165", "0075", "0075", "0168", "0073", "0170", "0171", "0172", "0173", "0174", "0067", "0176", "0177", "0064", "0179", "0180", "0061", "0182", "0183", "0058", "0185", "0186", "0055", "0188", "0189", "0052", "0191", "0192", "0049", "0194", "0194", "0045", "0045", "0198", "0043", "0200", "0201", "0040", "0203", "0203", "0037", "0206", "0206", "0034", "0209", "0209", "0031", "0212", "0212", "0027", "0027", "0216", "0025", "0025", "0219", "0022", "0221", "0221", "0019", "0019", "0019", "0016", "0016", "0228", "0011", "0011", "0011", "0008", "0008", "0008", "0005", "0005", "0005", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground7810Idle",
			"phaserAnimationKey": "dojowaterBackground7810IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground7810Idle",
			"frames": ["0001", "0001", "0001", "0001", "0005", "0005", "0005", "0008", "0008", "0008", "0011", "0011", "0013", "0013", "0013", "0016", "0016", "0016", "0019", "0019", "0021", "0022", "0022", "0022", "0025", "0026", "0027", "0027", "0029", "0030", "0031", "0031", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0085", "0087", "0088", "0088", "0090", "0091", "0091", "0093", "0094", "0095", "0095", "0097", "0097", "0099", "0099", "0101", "0101", "0103", "0103", "0105", "0105", "0107", "0107", "0107", "0110", "0110", "0110", "0113", "0113", "0115", "0115", "0115", "0118", "0118", "0118", "0121", "0121", "0118", "0118", "0118", "0118", "0115", "0128", "0128", "0110", "0110", "0110", "0107", "0107", "0107", "0105", "0105", "0138", "0103", "0103", "0141", "0099", "0099", "0144", "0145", "0145", "0147", "0094", "0149", "0149", "0151", "0152", "0153", "0088", "0155", "0156", "0085", "0158", "0159", "0082", "0161", "0162", "0079", "0164", "0165", "0076", "0167", "0168", "0073", "0170", "0171", "0172", "0173", "0174", "0067", "0176", "0177", "0064", "0179", "0180", "0061", "0182", "0183", "0058", "0185", "0186", "0055", "0188", "0189", "0052", "0191", "0192", "0049", "0194", "0195", "0046", "0197", "0198", "0043", "0200", "0201", "0040", "0203", "0204", "0037", "0206", "0207", "0034", "0209", "0210", "0031", "0212", "0213", "0027", "0027", "0216", "0025", "0218", "0218", "0022", "0221", "0222", "0019", "0019", "0019", "0016", "0016", "0228", "0013", "0230", "0230", "0008", "0008", "0008", "0005", "0005", "0005", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground7815Idle",
			"phaserAnimationKey": "dojowaterBackground7815IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground7815Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0004", "0007", "0008", "0008", "0010", "0010", "0012", "0013", "0013", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0101", "0102", "0103", "0104", "0105", "0106", "0107", "0108", "0109", "0110", "0111", "0112", "0113", "0114", "0115", "0115", "0117", "0117", "0119", "0119", "0121", "0121", "0121", "0124", "0124", "0126", "0126", "0128", "0129", "0130", "0130", "0132", "0133", "0134", "0135", "0136", "0137", "0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145", "0146", "0147", "0148", "0149", "0150", "0151", "0152", "0153", "0154", "0155", "0156", "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164", "0165", "0166", "0167", "0168", "0169", "0170", "0171", "0172", "0173", "0174", "0175", "0176", "0177", "0178", "0179", "0180", "0061", "0182", "0183", "0184", "0185", "0186", "0187", "0188", "0189", "0190", "0191", "0192", "0193", "0194", "0195", "0196", "0197", "0198", "0199", "0200", "0201", "0202", "0203", "0204", "0205", "0206", "0207", "0208", "0209", "0210", "0211", "0212", "0213", "0214", "0215", "0216", "0217", "0218", "0219", "0220", "0221", "0222", "0223", "0224", "0225", "0226", "0227", "0228", "0228", "0230", "0231", "0231", "0233", "0233", "0235", "0235", "0235", "0238", "0238", "0238"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground7816Idle",
			"phaserAnimationKey": "dojowaterBackground7816IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground7816Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0006", "0006", "0008", "0009", "0010", "0010", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0101", "0102", "0103", "0104", "0105", "0106", "0107", "0108", "0108", "0110", "0111", "0111", "0113", "0113", "0115", "0115", "0115", "0118", "0118", "0118", "0121", "0121", "0121", "0124", "0124", "0124", "0127", "0128", "0128", "0130", "0130", "0132", "0133", "0133", "0135", "0136", "0137", "0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145", "0146", "0147", "0148", "0149", "0150", "0151", "0152", "0153", "0154", "0155", "0156", "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164", "0165", "0166", "0167", "0168", "0169", "0170", "0171", "0172", "0173", "0174", "0175", "0176", "0177", "0178", "0179", "0180", "0061", "0182", "0183", "0184", "0185", "0186", "0187", "0188", "0189", "0190", "0191", "0192", "0193", "0194", "0195", "0196", "0197", "0198", "0199", "0200", "0201", "0202", "0203", "0204", "0205", "0206", "0207", "0208", "0209", "0210", "0211", "0212", "0213", "0214", "0215", "0216", "0217", "0218", "0219", "0220", "0221", "0222", "0223", "0224", "0225", "0226", "0227", "0228", "0229", "0230", "0231", "0232", "0233", "0234", "0235", "0235", "0237", "0237", "0239", "0239"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground86Idle",
			"phaserAnimationKey": "dojowaterBackground86IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground86Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0004", "0007", "0007", "0007", "0010", "0010", "0010", "0013", "0013", "0015", "0015", "0017", "0017", "0019", "0019", "0021", "0021", "0023", "0023", "0025", "0026", "0026", "0028", "0028", "0030", "0031", "0032", "0032", "0034", "0035", "0036", "0037", "0037", "0039", "0039", "0041", "0041", "0043", "0043", "0045", "0045", "0047", "0048", "0048", "0048", "0051", "0051", "0053", "0053", "0053", "0056", "0057", "0057", "0059", "0059", "0059", "0062", "0062", "0064", "0065", "0065", "0065", "0068", "0068", "0070", "0070", "0072", "0072", "0072", "0075", "0076", "0077", "0077", "0079", "0079", "0081", "0082", "0083", "0083", "0083", "0086", "0087", "0087", "0089", "0089", "0091", "0092", "0092", "0094", "0095", "0096", "0096", "0098", "0098", "0100", "0101", "0102", "0102", "0104", "0104", "0106", "0107", "0107", "0109", "0110", "0110", "0110", "0113", "0113", "0113", "0116", "0116", "0116", "0119", "0119", "0119", "0119", "0123", "0116", "0116", "0116", "0113", "0113", "0113", "0110", "0131", "0131", "0109", "0109", "0109", "0106", "0106", "0138", "0102", "0102", "0141", "0100", "0100", "0100", "0096", "0096", "0147", "0094", "0094", "0150", "0091", "0152", "0152", "0087", "0087", "0156", "0083", "0083", "0083", "0082", "0161", "0162", "0079", "0079", "0165", "0076", "0167", "0167", "0072", "0072", "0171", "0070", "0070", "0070", "0065", "0065", "0065", "0064", "0064", "0064", "0059", "0059", "0059", "0057", "0057", "0057", "0053", "0053", "0053", "0051", "0051", "0051", "0048", "0048", "0195", "0045", "0045", "0045", "0043", "0200", "0200", "0039", "0039", "0039", "0037", "0206", "0207", "0034", "0034", "0210", "0031", "0212", "0212", "0028", "0028", "0216", "0025", "0218", "0218", "0021", "0021", "0222", "0019", "0224", "0224", "0015", "0015", "0015", "0013", "0230", "0230", "0010", "0010", "0010", "0007", "0007", "0007", "0004", "0004", "0004"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground95Animation",
			"phaserAnimationKey": "dojowaterBackground95AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_95/DefineSprite_95_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground111Animation",
			"phaserAnimationKey": "dojowaterBackground111AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_111/DefineSprite_111_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground1242Idle",
			"phaserAnimationKey": "dojowaterBackground1242IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground1242Idle",
			"frames": ["0001", "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0007", "0006", "0005", "0004", "0003", "0002", "0001", "0016", "0017", "0018", "0019", "0020", "0021", "0004", "0023", "0004", "0025", "0003", "0027", "0002", "0029", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground1243Idle",
			"phaserAnimationKey": "dojowaterBackground1243IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground1243Idle",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground247Idle",
			"phaserAnimationKey": "dojowaterBackground247IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground247Idle",
			"frames": ["0001", "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0034", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0101", "0102", "0103", "0104", "0105", "0106", "0107", "0108", "0109", "0110", "0111", "0112", "0113", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0147", "0148", "0149", "0150", "0151", "0152", "0153", "0154", "0155", "0156", "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164", "0165", "0166", "0167", "0168", "0169", "0170", "0171", "0172", "0173", "0174", "0175", "0176", "0177", "0178", "0179", "0180", "0181", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0297", "0298", "0299", "0300", "0301", "0302", "0303", "0304", "0305", "0306", "0307", "0308", "0309", "0309", "0311", "0312", "0313", "0314", "0315", "0316", "0317", "0318", "0319", "0320", "0321", "0322", "0323", "0324", "0325", "0326", "0327", "0328", "0329", "0330", "0331", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0373", "0374", "0375", "0376", "0377", "0378", "0379", "0380", "0381", "0382", "0383", "0384", "0385", "0386", "0387", "0388", "0389", "0390", "0391", "0392", "0393", "0394", "0395", "0396", "0397", "0398", "0399", "0400", "0401", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0458", "0459", "0460", "0461", "0462", "0463", "0464", "0465", "0466", "0467", "0468", "0469", "0470", "0471", "0472", "0473", "0474", "0475", "0476", "0477", "0478", "0479", "0480", "0481", "0482", "0483", "0484", "0485", "0486", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0624", "0625", "0626", "0627", "0628", "0629", "0630", "0630", "0632", "0632", "0634", "0634", "0636", "0637", "0638", "0639", "0640", "0641", "0642", "0643", "0644", "0645", "0646", "0647", "0648", "0649", "0650", "0651", "0652", "0653", "0654", "0655", "0656", "0657", "0658", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0715", "0716", "0717", "0718", "0719", "0720", "0721", "0722", "0723", "0724", "0725", "0726", "0727", "0728", "0729", "0730", "0731", "0732", "0733", "0734", "0735", "0736", "0737", "0738", "0739", "0740", "0741", "0742", "0743", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0786", "0787", "0788", "0789", "0790", "0791", "0792", "0793", "0794", "0795", "0796", "0797", "0798", "0799", "0800", "0801", "0802", "0803", "0804", "0805", "0806", "0807", "0808", "0809", "0810", "0811", "0812", "0813", "0814", "0815", "0816", "0817", "0818", "0819", "0820", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889", "0890", "0891", "0892", "0893", "0894", "0895", "0896", "0897", "0898", "0899", "0900", "0901", "0902", "0903", "0904", "0905", "0906", "0907", "0908", "0909", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "0035", "1030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterBackground2473Idle",
			"phaserAnimationKey": "dojowaterBackground2473IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterBackground2473Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0113", "0114", "0115", "0116", "0117", "0118", "0119", "0120", "0121", "0122", "0123", "0124", "0125", "0126", "0127", "0128", "0129", "0130", "0131", "0132", "0133", "0134", "0135", "0136", "0137", "0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145", "0146", "0147", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0181", "0182", "0183", "0184", "0185", "0186", "0187", "0188", "0189", "0190", "0191", "0192", "0193", "0194", "0195", "0196", "0197", "0198", "0199", "0200", "0201", "0202", "0203", "0204", "0205", "0206", "0207", "0208", "0209", "0210", "0211", "0212", "0213", "0214", "0215", "0216", "0217", "0218", "0219", "0220", "0221", "0222", "0223", "0224", "0225", "0226", "0227", "0228", "0229", "0230", "0231", "0232", "0233", "0234", "0235", "0236", "0237", "0238", "0239", "0240", "0241", "0242", "0243", "0244", "0245", "0246", "0247", "0248", "0249", "0250", "0251", "0252", "0253", "0254", "0255", "0256", "0257", "0258", "0259", "0260", "0261", "0262", "0263", "0264", "0265", "0266", "0267", "0268", "0269", "0270", "0271", "0272", "0273", "0274", "0275", "0276", "0277", "0278", "0279", "0280", "0281", "0282", "0283", "0284", "0285", "0286", "0287", "0288", "0289", "0290", "0291", "0292", "0293", "0294", "0295", "0296", "0297", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0331", "0332", "0333", "0334", "0335", "0336", "0337", "0338", "0339", "0340", "0341", "0342", "0343", "0344", "0345", "0346", "0347", "0348", "0349", "0350", "0351", "0352", "0353", "0354", "0355", "0356", "0357", "0358", "0359", "0360", "0361", "0362", "0363", "0364", "0365", "0366", "0367", "0368", "0369", "0370", "0371", "0372", "0373", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0401", "0402", "0403", "0404", "0405", "0406", "0407", "0408", "0409", "0410", "0411", "0412", "0413", "0414", "0415", "0416", "0417", "0418", "0419", "0420", "0421", "0422", "0423", "0424", "0425", "0426", "0427", "0428", "0429", "0430", "0431", "0432", "0433", "0434", "0435", "0436", "0437", "0438", "0439", "0440", "0441", "0442", "0443", "0444", "0445", "0446", "0447", "0448", "0449", "0450", "0451", "0452", "0453", "0454", "0455", "0456", "0457", "0458", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0486", "0487", "0488", "0489", "0490", "0491", "0492", "0493", "0494", "0495", "0496", "0497", "0498", "0499", "0500", "0501", "0502", "0503", "0504", "0505", "0506", "0507", "0508", "0509", "0510", "0511", "0512", "0513", "0514", "0515", "0516", "0517", "0518", "0519", "0520", "0521", "0522", "0523", "0524", "0525", "0526", "0527", "0528", "0529", "0530", "0531", "0532", "0533", "0534", "0535", "0536", "0537", "0538", "0539", "0540", "0541", "0542", "0543", "0544", "0545", "0546", "0547", "0548", "0549", "0550", "0551", "0552", "0553", "0554", "0555", "0556", "0557", "0558", "0559", "0560", "0561", "0562", "0563", "0564", "0565", "0566", "0567", "0568", "0569", "0570", "0571", "0572", "0573", "0574", "0575", "0576", "0577", "0578", "0579", "0580", "0581", "0582", "0583", "0584", "0585", "0586", "0587", "0588", "0589", "0590", "0591", "0592", "0593", "0594", "0595", "0596", "0597", "0598", "0599", "0600", "0601", "0602", "0603", "0604", "0605", "0606", "0607", "0608", "0609", "0610", "0611", "0612", "0613", "0614", "0615", "0616", "0617", "0618", "0619", "0620", "0621", "0622", "0623", "0624", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0658", "0659", "0660", "0661", "0662", "0663", "0664", "0665", "0666", "0667", "0668", "0669", "0670", "0671", "0672", "0673", "0674", "0675", "0676", "0677", "0678", "0679", "0680", "0681", "0682", "0683", "0684", "0685", "0686", "0687", "0688", "0689", "0690", "0691", "0692", "0693", "0694", "0695", "0696", "0697", "0698", "0699", "0700", "0701", "0702", "0703", "0704", "0705", "0706", "0707", "0708", "0709", "0710", "0711", "0712", "0713", "0714", "0715", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0743", "0744", "0745", "0746", "0747", "0748", "0749", "0750", "0751", "0752", "0753", "0754", "0755", "0756", "0757", "0758", "0759", "0760", "0761", "0762", "0763", "0764", "0765", "0766", "0767", "0768", "0769", "0770", "0771", "0772", "0773", "0774", "0775", "0776", "0777", "0778", "0779", "0780", "0781", "0782", "0783", "0784", "0785", "0786", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0820", "0821", "0822", "0823", "0824", "0825", "0826", "0827", "0828", "0829", "0830", "0831", "0832", "0833", "0834", "0835", "0836", "0837", "0838", "0839", "0840", "0841", "0842", "0843", "0844", "0845", "0846", "0847", "0848", "0849", "0850", "0851", "0852", "0853", "0854", "0855", "0856", "0857", "0858", "0859", "0860", "0861", "0862", "0863", "0864", "0865", "0866", "0867", "0868", "0869", "0870", "0871", "0872", "0873", "0874", "0875", "0876", "0877", "0878", "0879", "0880", "0881", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0909", "0910", "0911", "0912", "0913", "0914", "0915", "0916", "0917", "0918", "0919", "0920", "0921", "0922", "0923", "0924", "0925", "0926", "0927", "0928", "0929", "0930", "0931", "0932", "0933", "0934", "0935", "0936", "0937", "0938", "0939", "0940", "0941", "0942", "0943", "0944", "0945", "0946", "0947", "0948", "0949", "0950", "0951", "0952", "0953", "0954", "0955", "0956", "0957", "0958", "0959", "0960", "0961", "0962", "0963", "0964", "0965", "0966", "0967", "0968", "0969", "0970", "0971", "0972", "0973", "0974", "0975", "0976", "0977", "0978", "0979", "0980", "0981", "0982", "0983", "0984", "0985", "0986", "0987", "0988", "0989", "0990", "0991", "0992", "0993", "0994", "0995", "0996", "0997", "0998", "0999", "1000", "1001", "1002", "1003", "1004", "1005", "1006", "1007", "1008", "1009", "1010", "1011", "1012", "1013", "1014", "1015", "1016", "1017", "1018", "1019", "1020", "1021", "1022", "1023", "1024", "1025", "1026", "1027", "1028", "1029", "1030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowater299Animation",
			"phaserAnimationKey": "dojowater299AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_299/DefineSprite_299_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterWaterA04309Animation",
			"phaserAnimationKey": "dojowaterWaterA04309AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_309/DefineSprite_309_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterWaterA05338Animation",
			"phaserAnimationKey": "dojowaterWaterA05338AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_338/DefineSprite_338_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterFront543Animation",
			"phaserAnimationKey": "dojowaterFront543AnimationPlay",
			"textureKey": "dojowater",
			"framePrefix": "DefineSprite_543/DefineSprite_543_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterAniChainFront2Idle",
			"phaserAnimationKey": "dojowaterAniChainFront2IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterAniChainFront2Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0004", "0007", "0007", "0007", "0010", "0010", "0010", "0013", "0013", "0015", "0015", "0017", "0017", "0019", "0019", "0021", "0021", "0023", "0023", "0025", "0026", "0027", "0027", "0029", "0030", "0031", "0031", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0100", "0102", "0103", "0104", "0105", "0105", "0107", "0108", "0109", "0109", "0111", "0111", "0113", "0113", "0115", "0115", "0115", "0118", "0118", "0118", "0121", "0121", "0121", "0124", "0124", "0124", "0127", "0127", "0127", "0130", "0131", "0131", "0131", "0134", "0134", "0136", "0105", "0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145", "0146", "0147", "0148", "0149", "0150", "0151", "0152", "0153", "0154", "0155", "0156", "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164", "0165", "0166", "0167", "0168", "0169", "0170", "0171", "0172", "0173", "0174", "0175", "0176", "0177", "0064", "0179", "0180", "0061", "0182", "0183", "0184", "0185", "0186", "0187", "0188", "0189", "0190", "0191", "0192", "0193", "0194", "0195", "0196", "0197", "0198", "0199", "0200", "0201", "0202", "0203", "0204", "0205", "0206", "0207", "0208", "0209", "0210", "0210", "0212", "0213", "0214", "0215", "0216", "0216", "0218", "0219", "0219", "0221", "0222", "0222", "0224", "0224", "0226", "0226", "0228", "0228", "0230", "0230", "0232", "0232", "0232", "0235", "0235", "0235", "0238", "0238", "0238"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterFront5642Idle",
			"phaserAnimationKey": "dojowaterFront5642IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterAniChainFront2Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0004", "0007", "0007", "0007", "0010", "0010", "0010", "0013", "0013", "0015", "0015", "0017", "0017", "0019", "0019", "0021", "0021", "0023", "0023", "0025", "0026", "0027", "0027", "0029", "0030", "0031", "0031", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0100", "0102", "0103", "0104", "0105", "0105", "0107", "0108", "0109", "0109", "0111", "0111", "0113", "0113", "0115", "0115", "0115", "0118", "0118", "0118", "0121", "0121", "0121", "0124", "0124", "0124", "0127", "0127", "0127", "0130", "0131", "0131", "0131", "0134", "0134", "0136", "0105", "0138", "0139", "0140", "0141", "0142", "0143", "0144", "0145", "0146", "0147", "0148", "0149", "0150", "0151", "0152", "0153", "0154", "0155", "0156", "0157", "0158", "0159", "0160", "0161", "0162", "0163", "0164", "0165", "0166", "0167", "0168", "0169", "0170", "0171", "0172", "0173", "0174", "0175", "0176", "0177", "0064", "0179", "0180", "0061", "0182", "0183", "0184", "0185", "0186", "0187", "0188", "0189", "0190", "0191", "0192", "0193", "0194", "0195", "0196", "0197", "0198", "0199", "0200", "0201", "0202", "0203", "0204", "0205", "0206", "0207", "0208", "0209", "0210", "0210", "0212", "0213", "0214", "0215", "0216", "0216", "0218", "0219", "0219", "0221", "0222", "0222", "0224", "0224", "0226", "0226", "0228", "0228", "0230", "0230", "0232", "0232", "0232", "0235", "0235", "0235", "0238", "0238", "0238"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterForeground576Idle",
			"phaserAnimationKey": "dojowaterForeground576IdlePlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterForeground576Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0006", "0006", "0006", "0009", "0009", "0009", "0012", "0012", "0012", "0015", "0015", "0015", "0018", "0018", "0018", "0021", "0021", "0023", "0023", "0023", "0026", "0026", "0028", "0029", "0029", "0031", "0031", "0033", "0033", "0035", "0036", "0036", "0038", "0039", "0040", "0040", "0042", "0043", "0044", "0045", "0045", "0047", "0048", "0048", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0061", "0063", "0063", "0065", "0066", "0066", "0068", "0069", "0070", "0070", "0072", "0072", "0074", "0074", "0076", "0076", "0078", "0078", "0078", "0081", "0081", "0083", "0083", "0085", "0085", "0087", "0087", "0087", "0090", "0090", "0092", "0092", "0092", "0095", "0095", "0095", "0098", "0098", "0098", "0101", "0101", "0101", "0104", "0104", "0104", "0107", "0107", "0107", "0110", "0110", "0110", "0113", "0113", "0113", "0116", "0116", "0116", "0119", "0119", "0119", "0119", "0119", "0116", "0116", "0116", "0113", "0113", "0113", "0110", "0110", "0110", "0107", "0107", "0107", "0104", "0104", "0104", "0101", "0101", "0101", "0098", "0098", "0098", "0095", "0095", "0095", "0092", "0092", "0092", "0090", "0090", "0087", "0087", "0087", "0085", "0085", "0083", "0083", "0081", "0081", "0078", "0078", "0078", "0076", "0076", "0074", "0074", "0072", "0072", "0070", "0070", "0069", "0068", "0066", "0066", "0065", "0063", "0063", "0063", "0061", "0060", "0059", "0058", "0057", "0056", "0055", "0054", "0053", "0052", "0051", "0050", "0048", "0048", "0047", "0045", "0045", "0044", "0043", "0042", "0040", "0040", "0039", "0038", "0036", "0036", "0035", "0033", "0033", "0031", "0031", "0029", "0029", "0028", "0026", "0026", "0023", "0023", "0023", "0021", "0021", "0018", "0018", "0018", "0015", "0015", "0015", "0012", "0012", "0012", "0009", "0009", "0009", "0006", "0006", "0006", "0001", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		dojowaterBackground782.play("dojowaterBackground782IdlePlay");
		this.tweens.add({ targets: dojowaterBackground783, x: [-11.5, -11.5, -11.5, -11.5, -11.5, -11.5, -11.6, -11.6, -11.6, -11.7, -11.7, -11.7, -11.8, -11.8, -11.9, -12, -12, -12.1, -12.2, -12.2, -12.3, -12.4, -12.5, -12.6, -12.7, -12.8, -12.9, -13, -13.2, -13.3, -13.4, -13.6, -13.7, -13.9, -14, -14.2, -14.3, -14.5, -14.7, -14.9, -15.1, -15.3, -15.5, -15.7, -15.9, -16.1, -16.3, -16.6, -16.8, -17, -17.3, -17.5, -17.8, -18, -18.3, -18.6, -18.8, -19.1, -19.4, -19.7, -20, -20.3, -20.6, -20.9, -21.2, -21.5, -21.8, -22, -22.3, -22.6, -22.8, -23.1, -23.3, -23.6, -23.8, -24, -24.3, -24.5, -24.7, -24.9, -25.1, -25.3, -25.5, -25.7, -25.9, -26, -26.2, -26.4, -26.5, -26.7, -26.8, -26.9, -27.1, -27.2, -27.3, -27.4, -27.6, -27.7, -27.8, -27.9, -28, -28, -28.1, -28.2, -28.3, -28.3, -28.4, -28.5, -28.5, -28.6, -28.6, -28.6, -28.7, -28.7, -28.7, -28.8, -28.8, -28.8, -28.8, -28.8, -28.8, -28.8, -28.8, -28.8, -28.8, -28.7, -28.7, -28.7, -28.7, -28.6, -28.6, -28.6, -28.5, -28.5, -28.4, -28.3, -28.3, -28.2, -28.1, -28, -27.9, -27.9, -27.8, -27.7, -27.6, -27.4, -27.3, -27.2, -27.1, -26.9, -26.8, -26.7, -26.5, -26.4, -26.2, -26, -25.9, -25.7, -25.5, -25.3, -25.1, -24.9, -24.7, -24.5, -24.3, -24, -23.8, -23.6, -23.3, -23.1, -22.8, -22.6, -22.3, -22, -21.8, -21.5, -21.2, -20.9, -20.6, -20.3, -20, -19.7, -19.4, -19.1, -18.8, -18.6, -18.3, -18, -17.8, -17.5, -17.3, -17, -16.8, -16.5, -16.3, -16.1, -15.9, -15.7, -15.5, -15.3, -15.1, -14.9, -14.7, -14.5, -14.3, -14.2, -14, -13.9, -13.7, -13.6, -13.4, -13.3, -13.2, -13, -12.9, -12.8, -12.7, -12.6, -12.5, -12.4, -12.3, -12.2, -12.2, -12.1, -12, -12, -11.9, -11.8, -11.8, -11.7, -11.7, -11.7, -11.6, -11.6, -11.6, -11.5, -11.5, -11.5, -11.5, -11.5, -11.5], y: [622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.4, 622.4, 622.4, 622.4, 622.3, 622.3, 622.3, 622.2, 622.2, 622.2, 622.1, 622.1, 622, 622, 621.9, 621.9, 621.8, 621.8, 621.7, 621.6, 621.6, 621.5, 621.5, 621.4, 621.3, 621.3, 621.2, 621.2, 621.1, 621, 621, 620.9, 620.8, 620.8, 620.7, 620.7, 620.6, 620.5, 620.5, 620.4, 620.4, 620.3, 620.3, 620.3, 620.2, 620.2, 620.1, 620.1, 620.1, 620.1, 620, 620, 620, 620, 620, 620, 620, 620, 620, 620, 620.1, 620.1, 620.1, 620.1, 620.2, 620.2, 620.3, 620.3, 620.3, 620.4, 620.4, 620.5, 620.6, 620.6, 620.7, 620.7, 620.8, 620.9, 620.9, 621, 621, 621.1, 621.2, 621.2, 621.3, 621.4, 621.4, 621.5, 621.6, 621.6, 621.7, 621.7, 621.8, 621.9, 621.9, 622, 622, 622.1, 622.1, 622.1, 622.2, 622.2, 622.3, 622.3, 622.3, 622.4, 622.4, 622.4, 622.4, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5, 622.4, 622.4, 622.4, 622.4, 622.3, 622.3, 622.3, 622.2, 622.2, 622.1, 622.1, 622.1, 622, 622, 621.9, 621.8, 621.8, 621.7, 621.7, 621.6, 621.6, 621.5, 621.4, 621.4, 621.3, 621.2, 621.2, 621.1, 621, 621, 620.9, 620.9, 620.8, 620.7, 620.7, 620.6, 620.6, 620.5, 620.4, 620.4, 620.3, 620.3, 620.3, 620.2, 620.2, 620.1, 620.1, 620.1, 620.1, 620, 620, 620, 620, 620, 620, 620, 620, 620, 620, 620.1, 620.1, 620.1, 620.1, 620.2, 620.2, 620.3, 620.3, 620.3, 620.4, 620.4, 620.5, 620.5, 620.6, 620.7, 620.7, 620.8, 620.8, 620.9, 621, 621, 621.1, 621.2, 621.2, 621.3, 621.3, 621.4, 621.5, 621.5, 621.6, 621.6, 621.7, 621.8, 621.8, 621.9, 621.9, 622, 622, 622.1, 622.1, 622.2, 622.2, 622.2, 622.3, 622.3, 622.3, 622.4, 622.4, 622.4, 622.4, 622.5, 622.5, 622.5, 622.5, 622.5, 622.5], duration: 10000, repeat: -1, interpolation: "linear" });
		dojowaterBackground784.play("dojowaterBackground784IdlePlay");
		dojowaterBackground785.play("dojowaterBackground785IdlePlay");
		this.tweens.add({ targets: dojowaterBackground786, x: [1386.9, 1386.9, 1386.9, 1386.9, 1386.9, 1386.9, 1386.8, 1386.8, 1386.8, 1386.7, 1386.7, 1386.7, 1386.6, 1386.6, 1386.5, 1386.4, 1386.4, 1386.3, 1386.2, 1386.2, 1386.1, 1386, 1385.9, 1385.8, 1385.7, 1385.6, 1385.5, 1385.4, 1385.2, 1385.1, 1385, 1384.8, 1384.7, 1384.5, 1384.4, 1384.2, 1384.1, 1383.9, 1383.7, 1383.5, 1383.3, 1383.1, 1382.9, 1382.7, 1382.5, 1382.3, 1382.1, 1381.8, 1381.6, 1381.4, 1381.1, 1380.9, 1380.6, 1380.4, 1380.1, 1379.8, 1379.6, 1379.3, 1379, 1378.7, 1378.4, 1378.1, 1377.8, 1377.5, 1377.2, 1376.9, 1376.6, 1376.4, 1376.1, 1375.8, 1375.6, 1375.3, 1375.1, 1374.8, 1374.6, 1374.4, 1374.1, 1373.9, 1373.7, 1373.5, 1373.3, 1373.1, 1372.9, 1372.7, 1372.5, 1372.4, 1372.2, 1372, 1371.9, 1371.7, 1371.6, 1371.5, 1371.3, 1371.2, 1371.1, 1371, 1370.8, 1370.7, 1370.6, 1370.5, 1370.4, 1370.4, 1370.3, 1370.2, 1370.1, 1370.1, 1370, 1369.9, 1369.9, 1369.8, 1369.8, 1369.8, 1369.7, 1369.7, 1369.7, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.6, 1369.7, 1369.7, 1369.7, 1369.7, 1369.8, 1369.8, 1369.8, 1369.9, 1369.9, 1370, 1370.1, 1370.1, 1370.2, 1370.3, 1370.4, 1370.5, 1370.5, 1370.6, 1370.7, 1370.8, 1371, 1371.1, 1371.2, 1371.3, 1371.5, 1371.6, 1371.7, 1371.9, 1372, 1372.2, 1372.4, 1372.5, 1372.7, 1372.9, 1373.1, 1373.3, 1373.5, 1373.7, 1373.9, 1374.1, 1374.4, 1374.6, 1374.8, 1375.1, 1375.3, 1375.6, 1375.8, 1376.1, 1376.4, 1376.6, 1376.9, 1377.2, 1377.5, 1377.8, 1378.1, 1378.4, 1378.7, 1379, 1379.3, 1379.6, 1379.8, 1380.1, 1380.4, 1380.6, 1380.9, 1381.1, 1381.4, 1381.6, 1381.9, 1382.1, 1382.3, 1382.5, 1382.7, 1382.9, 1383.1, 1383.3, 1383.5, 1383.7, 1383.9, 1384.1, 1384.2, 1384.4, 1384.5, 1384.7, 1384.8, 1385, 1385.1, 1385.2, 1385.4, 1385.5, 1385.6, 1385.7, 1385.8, 1385.9, 1386, 1386.1, 1386.2, 1386.2, 1386.3, 1386.4, 1386.4, 1386.5, 1386.6, 1386.6, 1386.7, 1386.7, 1386.7, 1386.8, 1386.8, 1386.8, 1386.9, 1386.9, 1386.9, 1386.9, 1386.9, 1386.9], y: [778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.6, 778.6, 778.6, 778.6, 778.5, 778.5, 778.5, 778.4, 778.4, 778.4, 778.3, 778.3, 778.2, 778.2, 778.1, 778.1, 778, 778, 777.9, 777.8, 777.8, 777.7, 777.7, 777.6, 777.5, 777.5, 777.4, 777.4, 777.3, 777.2, 777.2, 777.1, 777, 777, 776.9, 776.9, 776.8, 776.7, 776.7, 776.6, 776.6, 776.5, 776.5, 776.5, 776.4, 776.4, 776.3, 776.3, 776.3, 776.3, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.3, 776.3, 776.3, 776.3, 776.4, 776.4, 776.5, 776.5, 776.5, 776.6, 776.6, 776.7, 776.8, 776.8, 776.9, 776.9, 777, 777.1, 777.1, 777.2, 777.2, 777.3, 777.4, 777.4, 777.5, 777.6, 777.6, 777.7, 777.8, 777.8, 777.9, 777.9, 778, 778.1, 778.1, 778.2, 778.2, 778.3, 778.3, 778.3, 778.4, 778.4, 778.5, 778.5, 778.5, 778.6, 778.6, 778.6, 778.6, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7, 778.6, 778.6, 778.6, 778.6, 778.5, 778.5, 778.5, 778.4, 778.4, 778.3, 778.3, 778.3, 778.2, 778.2, 778.1, 778, 778, 777.9, 777.9, 777.8, 777.8, 777.7, 777.6, 777.6, 777.5, 777.4, 777.4, 777.3, 777.2, 777.2, 777.1, 777.1, 777, 776.9, 776.9, 776.8, 776.8, 776.7, 776.6, 776.6, 776.5, 776.5, 776.5, 776.4, 776.4, 776.3, 776.3, 776.3, 776.3, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.2, 776.3, 776.3, 776.3, 776.3, 776.4, 776.4, 776.5, 776.5, 776.5, 776.6, 776.6, 776.7, 776.7, 776.8, 776.9, 776.9, 777, 777, 777.1, 777.2, 777.2, 777.3, 777.4, 777.4, 777.5, 777.5, 777.6, 777.7, 777.7, 777.8, 777.8, 777.9, 778, 778, 778.1, 778.1, 778.2, 778.2, 778.3, 778.3, 778.4, 778.4, 778.4, 778.5, 778.5, 778.5, 778.6, 778.6, 778.6, 778.6, 778.7, 778.7, 778.7, 778.7, 778.7, 778.7], duration: 10000, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: dojowaterBackground787, x: [20, 20, 20, 20, 20, 20, 19.9, 19.9, 19.9, 19.8, 19.8, 19.8, 19.7, 19.7, 19.6, 19.5, 19.5, 19.4, 19.3, 19.3, 19.2, 19.1, 19, 18.9, 18.8, 18.7, 18.6, 18.5, 18.3, 18.2, 18.1, 17.9, 17.8, 17.6, 17.5, 17.3, 17.2, 17, 16.8, 16.6, 16.4, 16.2, 16, 15.8, 15.6, 15.4, 15.2, 14.9, 14.7, 14.5, 14.2, 14, 13.7, 13.5, 13.2, 12.9, 12.7, 12.4, 12.1, 11.8, 11.5, 11.2, 10.9, 10.6, 10.3, 10, 9.7, 9.5, 9.2, 8.9, 8.7, 8.4, 8.2, 7.9, 7.7, 7.5, 7.2, 7, 6.8, 6.6, 6.4, 6.2, 6, 5.8, 5.6, 5.5, 5.3, 5.1, 5, 4.8, 4.7, 4.6, 4.4, 4.3, 4.2, 4.1, 3.9, 3.8, 3.7, 3.6, 3.5, 3.5, 3.4, 3.3, 3.2, 3.2, 3.1, 3, 3, 2.9, 2.9, 2.9, 2.8, 2.8, 2.8, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.8, 2.8, 2.8, 2.8, 2.9, 2.9, 2.9, 3, 3, 3.1, 3.2, 3.2, 3.3, 3.4, 3.5, 3.6, 3.6, 3.7, 3.8, 3.9, 4.1, 4.2, 4.3, 4.4, 4.6, 4.7, 4.8, 5, 5.1, 5.3, 5.5, 5.6, 5.8, 6, 6.2, 6.4, 6.6, 6.8, 7, 7.2, 7.5, 7.7, 7.9, 8.2, 8.4, 8.7, 8.9, 9.2, 9.5, 9.7, 10, 10.3, 10.6, 10.9, 11.2, 11.5, 11.8, 12.1, 12.4, 12.7, 12.9, 13.2, 13.5, 13.7, 14, 14.2, 14.5, 14.7, 15, 15.2, 15.4, 15.6, 15.8, 16, 16.2, 16.4, 16.6, 16.8, 17, 17.2, 17.3, 17.5, 17.6, 17.8, 17.9, 18.1, 18.2, 18.3, 18.5, 18.6, 18.7, 18.8, 18.9, 19, 19.1, 19.2, 19.3, 19.3, 19.4, 19.5, 19.5, 19.6, 19.7, 19.7, 19.8, 19.8, 19.8, 19.9, 19.9, 19.9, 20, 20, 20, 20, 20, 20], y: [805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.4, 805.4, 805.4, 805.4, 805.3, 805.3, 805.3, 805.2, 805.2, 805.2, 805.1, 805.1, 805, 805, 804.9, 804.9, 804.8, 804.8, 804.7, 804.6, 804.6, 804.5, 804.5, 804.4, 804.3, 804.3, 804.2, 804.2, 804.1, 804, 804, 803.9, 803.8, 803.8, 803.7, 803.7, 803.6, 803.5, 803.5, 803.4, 803.4, 803.3, 803.3, 803.3, 803.2, 803.2, 803.1, 803.1, 803.1, 803.1, 803, 803, 803, 803, 803, 803, 803, 803, 803, 803, 803.1, 803.1, 803.1, 803.1, 803.2, 803.2, 803.3, 803.3, 803.3, 803.4, 803.4, 803.5, 803.6, 803.6, 803.7, 803.7, 803.8, 803.9, 803.9, 804, 804, 804.1, 804.2, 804.2, 804.3, 804.4, 804.4, 804.5, 804.6, 804.6, 804.7, 804.7, 804.8, 804.9, 804.9, 805, 805, 805.1, 805.1, 805.1, 805.2, 805.2, 805.3, 805.3, 805.3, 805.4, 805.4, 805.4, 805.4, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5, 805.4, 805.4, 805.4, 805.4, 805.3, 805.3, 805.3, 805.2, 805.2, 805.1, 805.1, 805.1, 805, 805, 804.9, 804.8, 804.8, 804.7, 804.7, 804.6, 804.6, 804.5, 804.4, 804.4, 804.3, 804.2, 804.2, 804.1, 804, 804, 803.9, 803.9, 803.8, 803.7, 803.7, 803.6, 803.6, 803.5, 803.4, 803.4, 803.3, 803.3, 803.3, 803.2, 803.2, 803.1, 803.1, 803.1, 803.1, 803, 803, 803, 803, 803, 803, 803, 803, 803, 803, 803.1, 803.1, 803.1, 803.1, 803.2, 803.2, 803.3, 803.3, 803.3, 803.4, 803.4, 803.5, 803.5, 803.6, 803.7, 803.7, 803.8, 803.8, 803.9, 804, 804, 804.1, 804.2, 804.2, 804.3, 804.3, 804.4, 804.5, 804.5, 804.6, 804.6, 804.7, 804.8, 804.8, 804.9, 804.9, 805, 805, 805.1, 805.1, 805.2, 805.2, 805.2, 805.3, 805.3, 805.3, 805.4, 805.4, 805.4, 805.4, 805.5, 805.5, 805.5, 805.5, 805.5, 805.5], duration: 10000, repeat: -1, interpolation: "linear" });
		dojowaterBackground788.play("dojowaterBackground788IdlePlay");
		dojowaterBackground789.play("dojowaterBackground789IdlePlay");
		dojowaterBackground7810.play("dojowaterBackground7810IdlePlay");
		this.tweens.add({ targets: dojowaterBackground7811, x: [1360.5, 1360.5, 1360.5, 1360.5, 1360.4, 1360.4, 1360.3, 1360.3, 1360.2, 1360.1, 1360, 1359.9, 1359.8, 1359.7, 1359.5, 1359.4, 1359.2, 1359, 1358.9, 1358.7, 1358.5, 1358.2, 1358, 1357.8, 1357.5, 1357.2, 1357, 1356.7, 1356.3, 1356, 1355.7, 1355.3, 1355, 1354.6, 1354.2, 1353.8, 1353.4, 1352.9, 1352.5, 1352, 1351.5, 1351.1, 1350.5, 1350, 1349.5, 1348.9, 1348.4, 1347.8, 1347.2, 1346.6, 1346, 1345.4, 1344.7, 1344.1, 1343.4, 1342.7, 1342, 1341.3, 1340.6, 1339.8, 1339.1, 1338.3, 1337.6, 1336.8, 1336.1, 1335.4, 1334.7, 1334, 1333.4, 1332.7, 1332.1, 1331.4, 1330.8, 1330.2, 1329.6, 1329, 1328.5, 1327.9, 1327.4, 1326.9, 1326.4, 1325.9, 1325.4, 1325, 1324.5, 1324.1, 1323.7, 1323.3, 1322.9, 1322.5, 1322.1, 1321.8, 1321.5, 1321.1, 1320.8, 1320.5, 1320.3, 1320, 1319.8, 1319.5, 1319.3, 1319.1, 1318.9, 1318.7, 1318.5, 1318.3, 1318.2, 1318.1, 1317.9, 1317.8, 1317.7, 1317.6, 1317.5, 1317.4, 1317.4, 1317.3, 1317.3, 1317.2, 1317.2, 1317.2, 1317.2, 1317.2, 1317.2, 1317.2, 1317.3, 1317.3, 1317.4, 1317.4, 1317.5, 1317.6, 1317.7, 1317.8, 1317.9, 1318.1, 1318.2, 1318.3, 1318.5, 1318.7, 1318.9, 1319.1, 1319.3, 1319.5, 1319.8, 1320, 1320.3, 1320.5, 1320.8, 1321.1, 1321.4, 1321.8, 1322.1, 1322.5, 1322.9, 1323.2, 1323.6, 1324.1, 1324.5, 1324.9, 1325.4, 1325.9, 1326.4, 1326.9, 1327.4, 1327.9, 1328.5, 1329, 1329.6, 1330.2, 1330.8, 1331.4, 1332.1, 1332.7, 1333.4, 1334, 1334.7, 1335.4, 1336.1, 1336.8, 1337.6, 1338.3, 1339.1, 1339.9, 1340.6, 1341.3, 1342, 1342.7, 1343.4, 1344.1, 1344.7, 1345.4, 1346, 1346.6, 1347.2, 1347.8, 1348.4, 1348.9, 1349.5, 1350, 1350.5, 1351, 1351.5, 1352, 1352.5, 1352.9, 1353.4, 1353.8, 1354.2, 1354.6, 1355, 1355.3, 1355.7, 1356, 1356.4, 1356.7, 1357, 1357.2, 1357.5, 1357.8, 1358, 1358.2, 1358.5, 1358.7, 1358.9, 1359, 1359.2, 1359.4, 1359.5, 1359.7, 1359.8, 1359.9, 1360, 1360.1, 1360.2, 1360.3, 1360.3, 1360.4, 1360.4, 1360.5, 1360.5, 1360.5, 1360.5], y: [-13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.8, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -14.9, -15.1, -15.2, -15.3, -15.5, -15.6, -15.8, -15.9, -16.1, -16.2, -16.4, -16.5, -16.7, -16.9, -17, -17.2, -17.3, -17.5, -17.7, -17.8, -18, -18.1, -18.3, -18.4, -18.6, -18.7, -18.8, -18.9, -19.1, -19.2, -19.3, -19.4, -19.5, -19.6, -19.7, -19.7, -19.8, -19.9, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.8, -19.8, -19.7, -19.6, -19.6, -19.5, -19.4, -19.3, -19.1, -19, -18.9, -18.8, -18.6, -18.5, -18.3, -18.2, -18, -17.9, -17.7, -17.6, -17.4, -17.2, -17.1, -16.9, -16.7, -16.6, -16.4, -16.3, -16.1, -16, -15.8, -15.7, -15.5, -15.4, -15.2, -15.1, -15, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.9, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.9, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -15, -15.1, -15.2, -15.4, -15.5, -15.7, -15.8, -16, -16.1, -16.3, -16.4, -16.6, -16.7, -16.9, -17.1, -17.2, -17.4, -17.6, -17.7, -17.9, -18, -18.2, -18.3, -18.5, -18.6, -18.8, -18.9, -19, -19.1, -19.3, -19.4, -19.5, -19.6, -19.6, -19.7, -19.8, -19.8, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.9, -19.8, -19.7, -19.7, -19.6, -19.5, -19.4, -19.3, -19.2, -19.1, -18.9, -18.8, -18.7, -18.6, -18.4, -18.3, -18.1, -18, -17.8, -17.7, -17.5, -17.3, -17.2, -17, -16.9, -16.7, -16.5, -16.4, -16.2, -16.1, -15.9, -15.8, -15.6, -15.5, -15.3, -15.2, -15.1, -14.9, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.8, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7], duration: 10000, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: dojowaterBackground7812, x: [1260.8, 1260.8, 1260.8, 1260.8, 1260.7, 1260.7, 1260.6, 1260.6, 1260.5, 1260.4, 1260.3, 1260.2, 1260.1, 1260, 1259.8, 1259.7, 1259.5, 1259.3, 1259.2, 1259, 1258.8, 1258.5, 1258.3, 1258.1, 1257.8, 1257.5, 1257.3, 1257, 1256.6, 1256.3, 1256, 1255.6, 1255.3, 1254.9, 1254.5, 1254.1, 1253.7, 1253.2, 1252.8, 1252.3, 1251.8, 1251.4, 1250.8, 1250.3, 1249.8, 1249.2, 1248.7, 1248.1, 1247.5, 1246.9, 1246.3, 1245.7, 1245, 1244.4, 1243.7, 1243, 1242.3, 1241.6, 1240.9, 1240.1, 1239.4, 1238.6, 1237.9, 1237.1, 1236.4, 1235.7, 1235, 1234.3, 1233.7, 1233, 1232.4, 1231.7, 1231.1, 1230.5, 1229.9, 1229.3, 1228.8, 1228.2, 1227.7, 1227.2, 1226.7, 1226.2, 1225.7, 1225.3, 1224.8, 1224.4, 1224, 1223.6, 1223.2, 1222.8, 1222.4, 1222.1, 1221.8, 1221.4, 1221.1, 1220.8, 1220.6, 1220.3, 1220.1, 1219.8, 1219.6, 1219.4, 1219.2, 1219, 1218.8, 1218.6, 1218.5, 1218.4, 1218.2, 1218.1, 1218, 1217.9, 1217.8, 1217.7, 1217.7, 1217.6, 1217.6, 1217.5, 1217.5, 1217.5, 1217.5, 1217.5, 1217.5, 1217.5, 1217.6, 1217.6, 1217.7, 1217.7, 1217.8, 1217.9, 1218, 1218.1, 1218.2, 1218.4, 1218.5, 1218.6, 1218.8, 1219, 1219.2, 1219.4, 1219.6, 1219.8, 1220.1, 1220.3, 1220.6, 1220.8, 1221.1, 1221.4, 1221.7, 1222.1, 1222.4, 1222.8, 1223.2, 1223.5, 1223.9, 1224.4, 1224.8, 1225.2, 1225.7, 1226.2, 1226.7, 1227.2, 1227.7, 1228.2, 1228.8, 1229.3, 1229.9, 1230.5, 1231.1, 1231.7, 1232.4, 1233, 1233.7, 1234.3, 1235, 1235.7, 1236.4, 1237.1, 1237.9, 1238.6, 1239.4, 1240.2, 1240.9, 1241.6, 1242.3, 1243, 1243.7, 1244.4, 1245, 1245.7, 1246.3, 1246.9, 1247.5, 1248.1, 1248.7, 1249.2, 1249.8, 1250.3, 1250.8, 1251.3, 1251.8, 1252.3, 1252.8, 1253.2, 1253.7, 1254.1, 1254.5, 1254.9, 1255.3, 1255.6, 1256, 1256.3, 1256.7, 1257, 1257.3, 1257.5, 1257.8, 1258.1, 1258.3, 1258.5, 1258.8, 1259, 1259.2, 1259.3, 1259.5, 1259.7, 1259.8, 1260, 1260.1, 1260.2, 1260.3, 1260.4, 1260.5, 1260.6, 1260.6, 1260.7, 1260.7, 1260.8, 1260.8, 1260.8, 1260.8], y: [-13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.8, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -14.9, -15.1, -15.2, -15.3, -15.5, -15.6, -15.8, -15.9, -16.1, -16.2, -16.4, -16.5, -16.7, -16.9, -17, -17.2, -17.3, -17.5, -17.7, -17.8, -18, -18.1, -18.3, -18.4, -18.6, -18.7, -18.8, -18.9, -19.1, -19.2, -19.3, -19.4, -19.5, -19.6, -19.7, -19.7, -19.8, -19.9, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.8, -19.8, -19.7, -19.6, -19.6, -19.5, -19.4, -19.3, -19.1, -19, -18.9, -18.8, -18.6, -18.5, -18.3, -18.2, -18, -17.9, -17.7, -17.6, -17.4, -17.2, -17.1, -16.9, -16.7, -16.6, -16.4, -16.3, -16.1, -16, -15.8, -15.7, -15.5, -15.4, -15.2, -15.1, -15, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.9, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.9, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -15, -15.1, -15.2, -15.4, -15.5, -15.7, -15.8, -16, -16.1, -16.3, -16.4, -16.6, -16.7, -16.9, -17.1, -17.2, -17.4, -17.6, -17.7, -17.9, -18, -18.2, -18.3, -18.5, -18.6, -18.8, -18.9, -19, -19.1, -19.3, -19.4, -19.5, -19.6, -19.6, -19.7, -19.8, -19.8, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.9, -19.8, -19.7, -19.7, -19.6, -19.5, -19.4, -19.3, -19.2, -19.1, -18.9, -18.8, -18.7, -18.6, -18.4, -18.3, -18.1, -18, -17.8, -17.7, -17.5, -17.3, -17.2, -17, -16.9, -16.7, -16.5, -16.4, -16.2, -16.1, -15.9, -15.8, -15.6, -15.5, -15.3, -15.2, -15.1, -14.9, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.8, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7], duration: 10000, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: dojowaterBackground7813, x: [250.5, 250.5, 250.5, 250.5, 250.4, 250.4, 250.3, 250.3, 250.2, 250.1, 250, 249.9, 249.8, 249.7, 249.5, 249.4, 249.2, 249, 248.9, 248.7, 248.5, 248.2, 248, 247.8, 247.5, 247.2, 247, 246.7, 246.3, 246, 245.7, 245.3, 245, 244.6, 244.2, 243.8, 243.4, 242.9, 242.5, 242, 241.5, 241.1, 240.5, 240, 239.5, 238.9, 238.4, 237.8, 237.2, 236.6, 236, 235.4, 234.7, 234.1, 233.4, 232.7, 232, 231.3, 230.6, 229.8, 229.1, 228.3, 227.6, 226.8, 226.1, 225.4, 224.7, 224, 223.4, 222.7, 222.1, 221.4, 220.8, 220.2, 219.6, 219, 218.5, 217.9, 217.4, 216.9, 216.4, 215.9, 215.4, 215, 214.5, 214.1, 213.7, 213.3, 212.9, 212.5, 212.1, 211.8, 211.5, 211.1, 210.8, 210.5, 210.3, 210, 209.8, 209.5, 209.3, 209.1, 208.9, 208.7, 208.5, 208.3, 208.2, 208.1, 207.9, 207.8, 207.7, 207.6, 207.5, 207.4, 207.4, 207.3, 207.3, 207.2, 207.2, 207.2, 207.2, 207.2, 207.2, 207.2, 207.3, 207.3, 207.4, 207.4, 207.5, 207.6, 207.7, 207.8, 207.9, 208.1, 208.2, 208.3, 208.5, 208.7, 208.9, 209.1, 209.3, 209.5, 209.8, 210, 210.3, 210.5, 210.8, 211.1, 211.4, 211.8, 212.1, 212.5, 212.9, 213.2, 213.6, 214.1, 214.5, 214.9, 215.4, 215.9, 216.4, 216.9, 217.4, 217.9, 218.5, 219, 219.6, 220.2, 220.8, 221.4, 222.1, 222.7, 223.4, 224, 224.7, 225.4, 226.1, 226.8, 227.6, 228.3, 229.1, 229.9, 230.6, 231.3, 232, 232.7, 233.4, 234.1, 234.7, 235.4, 236, 236.6, 237.2, 237.8, 238.4, 238.9, 239.5, 240, 240.5, 241, 241.5, 242, 242.5, 242.9, 243.4, 243.8, 244.2, 244.6, 245, 245.3, 245.7, 246, 246.4, 246.7, 247, 247.2, 247.5, 247.8, 248, 248.2, 248.5, 248.7, 248.9, 249, 249.2, 249.4, 249.5, 249.7, 249.8, 249.9, 250, 250.1, 250.2, 250.3, 250.3, 250.4, 250.4, 250.5, 250.5, 250.5, 250.5], y: [-13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.8, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -14.9, -15.1, -15.2, -15.3, -15.5, -15.6, -15.8, -15.9, -16.1, -16.2, -16.4, -16.5, -16.7, -16.9, -17, -17.2, -17.3, -17.5, -17.7, -17.8, -18, -18.1, -18.3, -18.4, -18.6, -18.7, -18.8, -18.9, -19.1, -19.2, -19.3, -19.4, -19.5, -19.6, -19.7, -19.7, -19.8, -19.9, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.8, -19.8, -19.7, -19.6, -19.6, -19.5, -19.4, -19.3, -19.1, -19, -18.9, -18.8, -18.6, -18.5, -18.3, -18.2, -18, -17.9, -17.7, -17.6, -17.4, -17.2, -17.1, -16.9, -16.7, -16.6, -16.4, -16.3, -16.1, -16, -15.8, -15.7, -15.5, -15.4, -15.2, -15.1, -15, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.9, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.9, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -15, -15.1, -15.2, -15.4, -15.5, -15.7, -15.8, -16, -16.1, -16.3, -16.4, -16.6, -16.7, -16.9, -17.1, -17.2, -17.4, -17.6, -17.7, -17.9, -18, -18.2, -18.3, -18.5, -18.6, -18.8, -18.9, -19, -19.1, -19.3, -19.4, -19.5, -19.6, -19.6, -19.7, -19.8, -19.8, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.9, -19.8, -19.7, -19.7, -19.6, -19.5, -19.4, -19.3, -19.2, -19.1, -18.9, -18.8, -18.7, -18.6, -18.4, -18.3, -18.1, -18, -17.8, -17.7, -17.5, -17.3, -17.2, -17, -16.9, -16.7, -16.5, -16.4, -16.2, -16.1, -15.9, -15.8, -15.6, -15.5, -15.3, -15.2, -15.1, -14.9, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.8, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7], duration: 10000, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: dojowaterBackground7814, x: [11.4, 11.4, 11.4, 11.4, 11.3, 11.3, 11.2, 11.2, 11.1, 11, 10.9, 10.8, 10.7, 10.6, 10.4, 10.3, 10.1, 9.9, 9.8, 9.6, 9.4, 9.1, 8.9, 8.7, 8.4, 8.1, 7.9, 7.6, 7.2, 6.9, 6.6, 6.2, 5.9, 5.5, 5.1, 4.7, 4.3, 3.8, 3.4, 2.9, 2.4, 2, 1.4, 0.9, 0.4, -0.2, -0.7, -1.3, -1.9, -2.5, -3.1, -3.7, -4.4, -5, -5.7, -6.4, -7.1, -7.8, -8.5, -9.3, -10, -10.8, -11.5, -12.3, -13, -13.7, -14.4, -15.1, -15.7, -16.4, -17, -17.7, -18.3, -18.9, -19.5, -20.1, -20.6, -21.2, -21.7, -22.2, -22.7, -23.2, -23.7, -24.1, -24.6, -25, -25.4, -25.8, -26.2, -26.6, -27, -27.3, -27.6, -28, -28.3, -28.6, -28.8, -29.1, -29.3, -29.6, -29.8, -30, -30.2, -30.4, -30.6, -30.8, -30.9, -31, -31.2, -31.3, -31.4, -31.5, -31.6, -31.7, -31.7, -31.8, -31.8, -31.9, -31.9, -31.9, -31.9, -31.9, -31.9, -31.9, -31.8, -31.8, -31.7, -31.7, -31.6, -31.5, -31.4, -31.3, -31.2, -31, -30.9, -30.8, -30.6, -30.4, -30.2, -30, -29.8, -29.6, -29.3, -29.1, -28.8, -28.6, -28.3, -28, -27.7, -27.3, -27, -26.6, -26.2, -25.9, -25.5, -25, -24.6, -24.2, -23.7, -23.2, -22.7, -22.2, -21.7, -21.2, -20.6, -20.1, -19.5, -18.9, -18.3, -17.7, -17, -16.4, -15.7, -15.1, -14.4, -13.7, -13, -12.3, -11.5, -10.8, -10, -9.2, -8.5, -7.8, -7.1, -6.4, -5.7, -5, -4.4, -3.7, -3.1, -2.5, -1.9, -1.3, -0.7, -0.2, 0.4, 0.9, 1.4, 1.9, 2.4, 2.9, 3.4, 3.8, 4.3, 4.7, 5.1, 5.5, 5.9, 6.2, 6.6, 6.9, 7.3, 7.6, 7.9, 8.1, 8.4, 8.7, 8.9, 9.1, 9.4, 9.6, 9.8, 9.9, 10.1, 10.3, 10.4, 10.6, 10.7, 10.8, 10.9, 11, 11.1, 11.2, 11.2, 11.3, 11.3, 11.4, 11.4, 11.4, 11.4], y: [-13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.8, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -14.9, -15.1, -15.2, -15.3, -15.5, -15.6, -15.8, -15.9, -16.1, -16.2, -16.4, -16.5, -16.7, -16.9, -17, -17.2, -17.3, -17.5, -17.7, -17.8, -18, -18.1, -18.3, -18.4, -18.6, -18.7, -18.8, -18.9, -19.1, -19.2, -19.3, -19.4, -19.5, -19.6, -19.7, -19.7, -19.8, -19.9, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.8, -19.8, -19.7, -19.6, -19.6, -19.5, -19.4, -19.3, -19.1, -19, -18.9, -18.8, -18.6, -18.5, -18.3, -18.2, -18, -17.9, -17.7, -17.6, -17.4, -17.2, -17.1, -16.9, -16.7, -16.6, -16.4, -16.3, -16.1, -16, -15.8, -15.7, -15.5, -15.4, -15.2, -15.1, -15, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.9, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.7, -13.8, -13.8, -13.9, -13.9, -14, -14, -14.1, -14.2, -14.3, -14.4, -14.5, -14.6, -14.7, -14.8, -15, -15.1, -15.2, -15.4, -15.5, -15.7, -15.8, -16, -16.1, -16.3, -16.4, -16.6, -16.7, -16.9, -17.1, -17.2, -17.4, -17.6, -17.7, -17.9, -18, -18.2, -18.3, -18.5, -18.6, -18.8, -18.9, -19, -19.1, -19.3, -19.4, -19.5, -19.6, -19.6, -19.7, -19.8, -19.8, -19.9, -19.9, -20, -20, -20, -20, -20, -20, -19.9, -19.9, -19.9, -19.8, -19.7, -19.7, -19.6, -19.5, -19.4, -19.3, -19.2, -19.1, -18.9, -18.8, -18.7, -18.6, -18.4, -18.3, -18.1, -18, -17.8, -17.7, -17.5, -17.3, -17.2, -17, -16.9, -16.7, -16.5, -16.4, -16.2, -16.1, -15.9, -15.8, -15.6, -15.5, -15.3, -15.2, -15.1, -14.9, -14.8, -14.7, -14.6, -14.5, -14.4, -14.3, -14.2, -14.1, -14, -14, -13.9, -13.8, -13.8, -13.8, -13.7, -13.7, -13.7, -13.7], duration: 10000, repeat: -1, interpolation: "linear" });
		dojowaterBackground7815.play("dojowaterBackground7815IdlePlay");
		dojowaterBackground7816.play("dojowaterBackground7816IdlePlay");
		dojowaterBackground86.play("dojowaterBackground86IdlePlay");
		dojowaterBackground95.play("dojowaterBackground95AnimationPlay");
		dojowaterBackground111.play("dojowaterBackground111AnimationPlay");
		dojowaterBackground1242.play("dojowaterBackground1242IdlePlay");
		dojowaterBackground1243.play("dojowaterBackground1243IdlePlay");
		dojowaterBackground247.play("dojowaterBackground247IdlePlay");
		dojowaterBackground2473.play("dojowaterBackground2473IdlePlay");
		dojowater299.play("dojowater299AnimationPlay");
		dojowaterWaterA04309.play("dojowaterWaterA04309AnimationPlay");
		dojowaterWaterA05338.play("dojowaterWaterA05338AnimationPlay");
		dojowaterFront543.play("dojowaterFront543AnimationPlay");
		dojowaterAniChainFront2.play("dojowaterAniChainFront2IdlePlay");
		dojowaterFront5642.play("dojowaterFront5642IdlePlay");
		dojowaterForeground576.play("dojowaterForeground576IdlePlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterSenseiAnimIntro",
			"phaserAnimationKey": "dojowaterSenseiAnimIntroPlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterSenseiAnim",
			"frames": ["0007", "0008", "0009", "0010", "0010", "0012", "0012", "0014", "0014", "0016", "0016", "0018", "0018"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojowaterSenseiAnimOutro",
			"phaserAnimationKey": "dojowaterSenseiAnimOutroPlay",
			"textureKey": "dojowater",
			"framePrefix": "dojowaterSenseiAnim",
			"frames": ["0018", "0037", "0038", "0039", "0040", "0040", "0042", "0042", "0044", "0044", "0046", "0046", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		dojowaterPosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterPosterBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterDojohideBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		dojowaterCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojowaterSenseiBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(dojowaterGameBtn, "water_hint", 349.9, 483.1);
		addHint(dojowaterGameBtn2, "water_hint", 1170.1, 483.1);
		addHint(dojowaterGameBtn3, "water_hint", 529.6, 543.6);
		addHint(dojowaterGameBtn4, "water_hint", 992.4, 543.6);

		dojowaterPosterBtn.on("pointerover", () => {
			dojowaterPosterBtnDownOver.visible = true;
		});

		dojowaterPosterBtn.on("pointerout", () => {
			dojowaterPosterBtnDownOver.visible = false;
		});

		dojowaterPosterBtn2.on("pointerover", () => {
			dojowaterPosterBtn2DownOver.visible = true;
		});

		dojowaterPosterBtn2.on("pointerout", () => {
			dojowaterPosterBtn2DownOver.visible = false;
		});









		dojowaterCardsBtn.on("pointerover", () => {
			dojowaterCardsBtnUp.visible = false;
			dojowaterCardsBtnUp2.visible = false;
			dojowaterCardsBtnUp3.visible = false;
			dojowaterCardsBtnUp4.visible = false;
			dojowaterCardsBtnDownOver.visible = true;
			dojowaterCardsBtnDownOver2.visible = true;
			dojowaterCardsBtnDownOver3.visible = true;
			dojowaterCardsBtnDownOver4.visible = true;
		});

		dojowaterCardsBtn.on("pointerout", () => {
			dojowaterCardsBtnUp.visible = true;
			dojowaterCardsBtnUp2.visible = true;
			dojowaterCardsBtnUp3.visible = true;
			dojowaterCardsBtnUp4.visible = true;
			dojowaterCardsBtnDownOver.visible = false;
			dojowaterCardsBtnDownOver2.visible = false;
			dojowaterCardsBtnDownOver3.visible = false;
			dojowaterCardsBtnDownOver4.visible = false;
		});

		dojowaterPosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_LEGEND);
		});

		dojowaterPosterBtn2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_WATER_INSTRUCTIONS);
		});

		dojowaterCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		dojowaterDojohideBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(760, 770);
		});

		dojowaterGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(340, 550);
		});

		dojowaterGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(530, 630);
		});

		dojowaterGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1000, 630);
		});

		dojowaterGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1180, 550);
		});
		dojowaterGameBtn.on("pointerover", () => {
			dojowaterGameBtnStates.setFrame("dojowaterGameBtnStates0002");
		});

		dojowaterGameBtn.on("pointerout", () => {
			dojowaterGameBtnStates.setFrame("dojowaterGameBtnStates0001");
		});

		dojowaterGameBtn2.on("pointerover", () => {
			dojowaterGameBtn2States.setFrame("dojowaterGameBtn2States0002");
		});

		dojowaterGameBtn2.on("pointerout", () => {
			dojowaterGameBtn2States.setFrame("dojowaterGameBtn2States0001");
		});

		dojowaterGameBtn3.on("pointerover", () => {
			dojowaterGameBtn3States.setFrame("dojowaterGameBtn3States0002");
		});

		dojowaterGameBtn3.on("pointerout", () => {
			dojowaterGameBtn3States.setFrame("dojowaterGameBtn3States0001");
		});

		dojowaterGameBtn4.on("pointerover", () => {
			dojowaterGameBtn4States.setFrame("dojowaterGameBtn4States0002");
		});

		dojowaterGameBtn4.on("pointerout", () => {
			dojowaterGameBtn4States.setFrame("dojowaterGameBtn4States0001");
		});

		dojowaterSenseiBtn.on("pointerover", () => {
			dojowaterSenseiAnim.play("dojowaterSenseiAnimIntroPlay");
			playSound(this, "dojowater_sound_154");
			playSound(this, "dojowater_sound_155");
		});

		dojowaterSenseiBtn.on("pointerout", () => {
			dojowaterSenseiAnim.play("dojowaterSenseiAnimOutroPlay");
			playSound(this, "dojowater_sound_154");
			playSound(this, "dojowater_sound_155");
		});

		dojowaterSenseiBtn.on("pointerdown", () => {
			dojowaterSenseiAnim.stop();
			dojowaterSenseiAnim.setFrame("dojowaterSenseiAnim0018");
			this.roomMouseMovement.movePlayer(760, 320);
		});
		// All interactive events end here

		playMusic(this, "dojowater_music");

		setupWaterMats(this);

		super.createContent(760, 700);
	}
}
