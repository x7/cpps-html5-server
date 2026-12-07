import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';

export class LoungeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LOUNGE, "Lounge");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lounge",
			paths: ["assets/world/rooms/lounge/lounge.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "lounge_walking_trigger",
			paths: ["assets/world/rooms/lounge/lounge_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "lounge_music",
			paths: ["assets/world/rooms/lounge/lounge_music.mp3"]
		});
	}

	createContent() {
		// loungeBackground
		const loungeBackground = this.add.image(-18.7, -281.68, "lounge", "loungeBackgroundIdle0001");
		loungeBackground.setOrigin(0, 0);

		// loungeBackground2
		const loungeBackground2 = this.add.image(590.431, 977.7934, "lounge", "loungeBackground2Idle0001");
		loungeBackground2.setOrigin(0, 0);

		// loungeBackground3
		const loungeBackground3 = this.add.image(590.431, 968.1934, "lounge", "loungeBackground3Idle0001");
		loungeBackground3.setOrigin(0, 0);

		// loungeBackground4
		const loungeBackground4 = this.add.image(590.431, 719.4934, "lounge", "loungeBackground4Idle0001");
		loungeBackground4.setOrigin(0, 0);

		// loungeBackground4Cover
		const loungeBackground4Cover = this.add.image(673.6, 710.5, "lounge", "loungeBackground4CoverIdle0001");
		loungeBackground4Cover.setOrigin(0, 0);

		// loungeBackground5
		const loungeBackground5 = this.add.sprite(639.2959, 759.1982, "lounge", "loungeBackground5Idle0001");
		loungeBackground5.setOrigin(0, 0);

		// loungeBackground6
		const loungeBackground6 = this.add.sprite(719.3959, 743.6982, "lounge", "loungeBackground6Idle0001");
		loungeBackground6.setOrigin(0, 0);

		// loungeBackground6Cover
		const loungeBackground6Cover = this.add.image(687.4944, 712.2943, "lounge", "loungeBackground6CoverIdle0001");
		loungeBackground6Cover.setOrigin(0, 0);

		// loungeBackground7
		const loungeBackground7 = this.add.sprite(681.2959, 802.0982, "lounge", "loungeBackground7Idle0001");
		loungeBackground7.setOrigin(0, 0);

		// loungeBackground8
		const loungeBackground8 = this.add.sprite(761.8959, 770.1982, "lounge", "loungeBackground8Idle0001");
		loungeBackground8.setOrigin(0, 0);

		// loungeBackground8Cover
		const loungeBackground8Cover = this.add.image(582.2, 711.2, "lounge", "loungeBackground8CoverIdle0001");
		loungeBackground8Cover.setOrigin(0, 0);

		// loungeBackground9
		const loungeBackground9 = this.add.sprite(792.0959, 817.8982, "lounge", "loungeBackground9Idle0001");
		loungeBackground9.setOrigin(0, 0);

		// loungeBackground9Cover
		const loungeBackground9Cover = this.add.image(582.1, 820, "lounge", "loungeBackground9CoverIdle0001");
		loungeBackground9Cover.setOrigin(0, 0);

		// loungeBackground10
		const loungeBackground10 = this.add.sprite(807.2959, 749.4982, "lounge", "loungeBackground10Idle0001");
		loungeBackground10.setOrigin(0, 0);

		// loungeBackground10Cover
		const loungeBackground10Cover = this.add.image(582.3, 711.2, "lounge", "loungeBackground10CoverIdle0001");
		loungeBackground10Cover.setOrigin(0, 0);

		// loungeBackground11
		const loungeBackground11 = this.add.sprite(687.4449, 264.6956, "lounge", "loungeBackground11Idle0001");
		loungeBackground11.setOrigin(0, 0);

		// loungeBackground11Cover
		const loungeBackground11Cover = this.add.image(678.8, 256.3, "lounge", "loungeBackground11CoverIdle0001");
		loungeBackground11Cover.setOrigin(0, 0);

		// loungeBackground12
		const loungeBackground12 = this.add.sprite(586.8, 117.7, "lounge", "loungeBackground12Idle0001");
		loungeBackground12.setOrigin(0, 0);

		// loungeBackground12Cover
		const loungeBackground12Cover = this.add.image(589.3, 119.9, "lounge", "loungeBackground12CoverIdle0001");
		loungeBackground12Cover.setOrigin(0, 0);

		// loungeBackground13
		const loungeBackground13 = this.add.sprite(598.5, 117.7, "lounge", "loungeBackground13Idle0001");
		loungeBackground13.setOrigin(0, 0);

		// loungeBackground13Cover
		const loungeBackground13Cover = this.add.image(601, 119.9, "lounge", "loungeBackground13CoverIdle0001");
		loungeBackground13Cover.setOrigin(0, 0);

		// loungeBackground14
		const loungeBackground14 = this.add.sprite(610.3, 117.7, "lounge", "loungeBackground14Idle0001");
		loungeBackground14.setOrigin(0, 0);

		// loungeBackground14Cover
		const loungeBackground14Cover = this.add.image(612.8, 119.9, "lounge", "loungeBackground14CoverIdle0001");
		loungeBackground14Cover.setOrigin(0, 0);

		// loungeBackground15
		const loungeBackground15 = this.add.sprite(913.9, 117.7, "lounge", "loungeBackground15Idle0001");
		loungeBackground15.setOrigin(0, 0);

		// loungeBackground15Cover
		const loungeBackground15Cover = this.add.image(916.4, 119.9, "lounge", "loungeBackground15CoverIdle0001");
		loungeBackground15Cover.setOrigin(0, 0);

		// loungeBackground16
		const loungeBackground16 = this.add.sprite(925.6, 117.7, "lounge", "loungeBackground16Idle0001");
		loungeBackground16.setOrigin(0, 0);

		// loungeBackground16Cover
		const loungeBackground16Cover = this.add.image(928.1, 119.9, "lounge", "loungeBackground16CoverIdle0001");
		loungeBackground16Cover.setOrigin(0, 0);

		// loungeBackground17
		const loungeBackground17 = this.add.sprite(937.4, 117.7, "lounge", "loungeBackground17Idle0001");
		loungeBackground17.setOrigin(0, 0);

		// loungeBackground17Cover
		const loungeBackground17Cover = this.add.image(939.9, 119.9, "lounge", "loungeBackground17CoverIdle0001");
		loungeBackground17Cover.setOrigin(0, 0);

		// loungeBackground18
		const loungeBackground18 = this.add.sprite(1210.731, 87.631, "lounge", "loungeBackground18Idle0001");
		loungeBackground18.setOrigin(0, 0);

		// loungeBackground19
		const loungeBackground19 = this.add.sprite(1196.8838, 32.5755, "lounge", "loungeBackground19Idle0001");
		loungeBackground19.setOrigin(0, 0);

		// loungeBackground20
		const loungeBackground20 = this.add.sprite(293.931, 87.631, "lounge", "loungeBackground20Idle0001");
		loungeBackground20.setOrigin(0, 0);

		// loungeBackground21
		const loungeBackground21 = this.add.sprite(286.0838, 32.5755, "lounge", "loungeBackground21Idle0001");
		loungeBackground21.setOrigin(0, 0);

		// loungeBackground21Cover
		const loungeBackground21Cover = this.add.image(277.7, 24.5678, "lounge", "loungeBackground21CoverIdle0001");
		loungeBackground21Cover.setOrigin(0, 0);

		// loungeBackground145
		const loungeBackground145 = this.add.image(519, 394.4, "lounge", "Shape_144");
		loungeBackground145.setOrigin(0, 0);
		loungeBackground145.alpha = 0.001;

		// loungeBackground145DownOverUp
		const loungeBackground145DownOverUp = this.add.image(519, 394.4, "lounge", "Shape_144");
		loungeBackground145DownOverUp.setOrigin(0, 0);

		// loungeBackground1452
		const loungeBackground1452 = this.add.image(1015.9, 394.4, "lounge", "Shape_144");
		loungeBackground1452.setOrigin(0, 0);
		loungeBackground1452.scaleX = -1;
		loungeBackground1452.alpha = 0.001;

		// loungeBackground1452DownOverUp
		const loungeBackground1452DownOverUp = this.add.image(1015.9, 394.4, "lounge", "Shape_144");
		loungeBackground1452DownOverUp.setOrigin(0, 0);
		loungeBackground1452DownOverUp.scaleX = -1;

		// loungeChair1324
		const loungeChair1324 = this.add.image(105.8631, 699.2163, "lounge", "Shape_324");
		loungeChair1324.setOrigin(0, 0);
		loungeChair1324.scaleX = 1.1215;
		loungeChair1324.scaleY = 1.1215;
		loungeChair1324.setDepth(376077);

		// loungeChairButton
		const loungeChairButton = this.add.image(122.1249, 738.2447, "lounge", "Shape_325");
		loungeChairButton.setOrigin(0, 0);
		loungeChairButton.scaleX = 1.1215;
		loungeChairButton.scaleY = 1.1215;
		loungeChairButton.alpha = 0.001;
		loungeChairButton.setDepth(376077);

		// loungeChair3328
		const loungeChair3328 = this.add.image(292.5, 644.8, "lounge", "Shape_328");
		loungeChair3328.setOrigin(0, 0);
		loungeChair3328.setDepth(351171);

		// loungeChairButton2
		const loungeChairButton2 = this.add.image(290.9, 691.3, "lounge", "Shape_329");
		loungeChairButton2.setOrigin(0, 0);
		loungeChairButton2.alpha = 0.001;
		loungeChairButton2.setDepth(351171);

		// loungeChair4332
		const loungeChair4332 = this.add.image(366.7, 817.6, "lounge", "Shape_332");
		loungeChair4332.setOrigin(0, 0);
		loungeChair4332.setDepth(415206);

		// loungeChairButton3
		const loungeChairButton3 = this.add.image(362.8, 816.4, "lounge", "Shape_333");
		loungeChairButton3.setOrigin(0, 0);
		loungeChairButton3.alpha = 0.001;
		loungeChairButton3.setDepth(415206);

		// loungeChair2336
		const loungeChair2336 = this.add.image(237.2, 845.2, "lounge", "Shape_336");
		loungeChair2336.setOrigin(0, 0);
		loungeChair2336.scaleX = -1;
		loungeChair2336.setDepth(430098);

		// loungeChairButton4
		const loungeChairButton4 = this.add.image(235.9, 846.5, "lounge", "Shape_337");
		loungeChairButton4.setOrigin(0, 0);
		loungeChairButton4.scaleX = -1;
		loungeChairButton4.alpha = 0.001;
		loungeChairButton4.setDepth(430098);

		// lounge358
		const lounge358 = this.add.image(168.4, 699.8, "lounge", "DefineSprite_358");
		lounge358.setOrigin(0, 0);
		lounge358.setDepth(428136);

		// lounge360
		const lounge360 = this.add.image(209.3, 836.6, "lounge", "DefineSprite_360");
		lounge360.setOrigin(0, 0);
		lounge360.scaleX = -1.0096;
		lounge360.scaleY = 1.0019;
		lounge360.setDepth(454086);

		// lounge362
		const lounge362 = this.add.image(412.5, 787.7, "lounge", "DefineSprite_362");
		lounge362.setOrigin(0, 0);
		lounge362.setDepth(447215);

		// lounge368
		const lounge368 = this.add.image(255.6, 153.9, "lounge", "DefineSprite_368");
		lounge368.setOrigin(0, 0);
		lounge368.setDepth(191180);

		// loungeScreenButton
		const loungeScreenButton = this.add.zone(220.95, 390.8, 130.1, 79.4);
		loungeScreenButton.setDepth(204118);

		// loungeScreenButtonUp
		const loungeScreenButtonUp = this.add.sprite(195.5, 349.9, "lounge", "DefineSprite_371/DefineSprite_371_0001");
		loungeScreenButtonUp.setOrigin(0, 0);
		loungeScreenButtonUp.setDepth(204118);

		// loungeScreenButtonDownOver
		const loungeScreenButtonDownOver = this.add.image(195.5, 349.9, "lounge", "Shape_373");
		loungeScreenButtonDownOver.setOrigin(0, 0);
		loungeScreenButtonDownOver.visible = false;
		loungeScreenButtonDownOver.setDepth(204118);

		// loungeScreenButtonDownOver2
		const loungeScreenButtonDownOver2 = this.add.image(155.9, 353.7, "lounge", "Shape_374");
		loungeScreenButtonDownOver2.setOrigin(0, 0);
		loungeScreenButtonDownOver2.visible = false;
		loungeScreenButtonDownOver2.setDepth(204118);

		// loungeScreenButtonUp2
		const loungeScreenButtonUp2 = this.add.image(155.9, 353.7, "lounge", "Shape_372");
		loungeScreenButtonUp2.setOrigin(0, 0);
		loungeScreenButtonUp2.setDepth(204118);

		// loungeMachine
		const loungeMachine = this.add.image(119.7, 246.1, "lounge", "DefineSprite_381");
		loungeMachine.setOrigin(0, 0);
		loungeMachine.setDepth(204118);

		// loungeBitsBoltsMachine383
		const loungeBitsBoltsMachine383 = this.add.image(142.7738, 296.6379, "lounge", "DefineSprite_383");
		loungeBitsBoltsMachine383.setOrigin(0, 0);
		loungeBitsBoltsMachine383.scaleX = 1.2676;
		loungeBitsBoltsMachine383.scaleY = 1.0786;
		loungeBitsBoltsMachine383.angle = 22.7324;
		loungeBitsBoltsMachine383.setTint(0xd0d0d0);
		loungeBitsBoltsMachine383.setDepth(204118);

		// loungeBitsBoltsMachine3832
		const loungeBitsBoltsMachine3832 = this.add.image(255.5076, 323.0134, "lounge", "DefineSprite_383");
		loungeBitsBoltsMachine3832.setOrigin(0, 0);
		loungeBitsBoltsMachine3832.scaleX = 1.0745;
		loungeBitsBoltsMachine3832.scaleY = 0.717;
		loungeBitsBoltsMachine3832.angle = -21.447;
		loungeBitsBoltsMachine3832.setDepth(204118);

		// loungeVendingMachine
		const loungeVendingMachine = this.add.image(7, 381.4, "lounge", "DefineSprite_659");
		loungeVendingMachine.setOrigin(0, 0);
		loungeVendingMachine.setDepth(304029);

		// lounge423
		const lounge423 = this.add.image(64.8153, 613.683, "lounge", "DefineSprite_423");
		lounge423.setOrigin(0, 0);
		lounge423.scaleX = -1.0002;
		lounge423.scaleY = 1.0026;
		lounge423.setTint(0xd0d0d0);
		lounge423.setDepth(336013);

		// lounge429
		const lounge429 = this.add.image(285, 471.5, "lounge", "DefineSprite_429");
		lounge429.setOrigin(0, 0);
		lounge429.setDepth(237157);

		// loungeScreenButton2
		const loungeScreenButton2 = this.add.zone(1201.75, 266.75, 115.9, 83.1);
		loungeScreenButton2.setDepth(153589);

		// loungeScreenButton2States
		const loungeScreenButton2States = this.add.sprite(1144, 225, "lounge", "loungeScreenButton2States0001");
		loungeScreenButton2States.setOrigin(0, 0);
		loungeScreenButton2States.setDepth(153589);

		// loungeThinIceMachine440
		const loungeThinIceMachine440 = this.add.image(1063.8, 140.4, "lounge", "DefineSprite_440");
		loungeThinIceMachine440.setOrigin(0, 0);
		loungeThinIceMachine440.setDepth(153589);

		// loungeThinIceMachine441
		const loungeThinIceMachine441 = this.add.image(1110.4, 186.3, "lounge", "Shape_441");
		loungeThinIceMachine441.setOrigin(0, 0);
		loungeThinIceMachine441.setDepth(153589);

		// loungeScreenButton3
		const loungeScreenButton3 = this.add.zone(1277.75, 371.7, 146.7, 81.2);
		loungeScreenButton3.setDepth(193633);

		// loungeScreenButton3Up
		const loungeScreenButton3Up = this.add.sprite(1194.9, 318.6, "lounge", "DefineSprite_451/DefineSprite_451_0001");
		loungeScreenButton3Up.setOrigin(0, 0);
		loungeScreenButton3Up.setDepth(193633);

		// loungeScreenButton3DownOver
		const loungeScreenButton3DownOver = this.add.image(1194.9, 318.6, "lounge", "DefineSprite_450");
		loungeScreenButton3DownOver.setOrigin(0, 0);
		loungeScreenButton3DownOver.visible = false;
		loungeScreenButton3DownOver.setDepth(193633);

		// loungeScreenButton3Up2
		const loungeScreenButton3Up2 = this.add.image(1341, 367.9, "lounge", "Shape_452");
		loungeScreenButton3Up2.setOrigin(0, 0);
		loungeScreenButton3Up2.setDepth(193633);

		// loungeScreenButton3DownOver2
		const loungeScreenButton3DownOver2 = this.add.image(1341, 367.9, "lounge", "Shape_453");
		loungeScreenButton3DownOver2.setOrigin(0, 0);
		loungeScreenButton3DownOver2.visible = false;
		loungeScreenButton3DownOver2.setDepth(193633);

		// loungeAstroMachine457
		const loungeAstroMachine457 = this.add.image(1159.4, 272.6, "lounge", "DefineSprite_457");
		loungeAstroMachine457.setOrigin(0, 0);
		loungeAstroMachine457.setDepth(193633);

		// loungeAstroMachine458
		const loungeAstroMachine458 = this.add.image(1205.8, 297.5044, "lounge", "Shape_458");
		loungeAstroMachine458.setOrigin(0, 0);
		loungeAstroMachine458.scaleX = 1.0003;
		loungeAstroMachine458.scaleY = 0.9997;
		loungeAstroMachine458.angle = -1.3155;
		loungeAstroMachine458.setDepth(193633);

		// lounge465
		const lounge465 = this.add.image(1159.7, 445.6, "lounge", "DefineSprite_465");
		lounge465.setOrigin(0, 0);
		lounge465.setDepth(227594);

		// lounge472
		const lounge472 = this.add.image(1286.8, 533.3, "lounge", "DefineSprite_472");
		lounge472.setOrigin(0, 0);
		lounge472.setDepth(314701);

		// lounge474
		const lounge474 = this.add.image(1073, 362.2, "lounge", "DefineSprite_474");
		lounge474.setOrigin(0, 0);
		lounge474.setDepth(185551);

		// loungeChair5332
		const loungeChair5332 = this.add.image(1159.4, 820.9, "lounge", "Shape_332");
		loungeChair5332.setOrigin(0, 0);
		loungeChair5332.scaleX = -1;
		loungeChair5332.setDepth(417556);

		// loungeChairButton5
		const loungeChairButton5 = this.add.image(1163.3, 819.7, "lounge", "Shape_333");
		loungeChairButton5.setOrigin(0, 0);
		loungeChairButton5.scaleX = -1;
		loungeChairButton5.alpha = 0.001;
		loungeChairButton5.setDepth(417556);

		// lounge3622
		const lounge3622 = this.add.image(1113.6, 791, "lounge", "DefineSprite_362");
		lounge3622.setOrigin(0, 0);
		lounge3622.scaleX = -1.0022;
		lounge3622.scaleY = 1.0016;
		lounge3622.setDepth(448547);

		// loungeChair8324
		const loungeChair8324 = this.add.image(1411.3369, 706.9163, "lounge", "Shape_324");
		loungeChair8324.setOrigin(0, 0);
		loungeChair8324.scaleX = -1.1215;
		loungeChair8324.scaleY = 1.1215;
		loungeChair8324.setDepth(380681);

		// loungeChairButton6
		const loungeChairButton6 = this.add.image(1395.0751, 745.9447, "lounge", "Shape_325");
		loungeChairButton6.setOrigin(0, 0);
		loungeChairButton6.scaleX = -1.1215;
		loungeChairButton6.scaleY = 1.1215;
		loungeChairButton6.alpha = 0.001;
		loungeChairButton6.setDepth(380681);

		// loungeChair6328
		const loungeChair6328 = this.add.image(1230.3, 654.7, "lounge", "Shape_328");
		loungeChair6328.setOrigin(0, 0);
		loungeChair6328.scaleX = -1;
		loungeChair6328.setDepth(356589);

		// loungeChairButton7
		const loungeChairButton7 = this.add.image(1231.9, 701.2, "lounge", "Shape_329");
		loungeChairButton7.setOrigin(0, 0);
		loungeChairButton7.scaleX = -1;
		loungeChairButton7.alpha = 0.001;
		loungeChairButton7.setDepth(356589);

		// lounge480
		const lounge480 = this.add.image(1355, 712.6, "lounge", "DefineSprite_480");
		lounge480.setOrigin(0, 0);
		lounge480.scaleX = -1.0019;
		lounge480.scaleY = 1.0051;
		lounge480.setDepth(427625);

		// loungeChair7336
		const loungeChair7336 = this.add.image(1286.2, 837.9, "lounge", "Shape_336");
		loungeChair7336.setOrigin(0, 0);
		loungeChair7336.setDepth(426662);

		// loungeChairButton8
		const loungeChairButton8 = this.add.image(1287.5, 839.2, "lounge", "Shape_337");
		loungeChairButton8.setOrigin(0, 0);
		loungeChairButton8.alpha = 0.001;
		loungeChairButton8.setDepth(426662);

		// lounge3602
		const lounge3602 = this.add.image(1314.1, 829.3, "lounge", "DefineSprite_360");
		lounge3602.setOrigin(0, 0);
		lounge3602.setDepth(451675);

		// lounge482
		const lounge482 = this.add.image(737.4, 450.8, "lounge", "DefineSprite_482");
		lounge482.setOrigin(0, 0);
		lounge482.setDepth(233246);

		// lounge4822
		const lounge4822 = this.add.image(685.0178, 450.8, "lounge", "DefineSprite_482");
		lounge4822.setOrigin(0, 0);
		lounge4822.scaleY = 1.0139;
		lounge4822.setDepth(233246);

		// lounge4823
		const lounge4823 = this.add.image(635.2861, 450.8, "lounge", "DefineSprite_482");
		lounge4823.setOrigin(0, 0);
		lounge4823.scaleY = 1.0139;
		lounge4823.setDepth(233246);

		// lounge4824
		const lounge4824 = this.add.image(587.5292, 450.8, "lounge", "DefineSprite_482");
		lounge4824.setOrigin(0, 0);
		lounge4824.scaleY = 1.0139;
		lounge4824.setDepth(233246);

		// lounge4825
		const lounge4825 = this.add.image(799.3, 450.8, "lounge", "DefineSprite_482");
		lounge4825.setOrigin(0, 0);
		lounge4825.scaleX = -1;
		lounge4825.scaleY = 1.0139;
		lounge4825.setDepth(233246);

		// lounge4826
		const lounge4826 = this.add.image(851.9822, 450.8, "lounge", "DefineSprite_482");
		lounge4826.setOrigin(0, 0);
		lounge4826.scaleX = -1;
		lounge4826.scaleY = 1.0139;
		lounge4826.setDepth(233246);

		// lounge4827
		const lounge4827 = this.add.image(901.7139, 450.8, "lounge", "DefineSprite_482");
		lounge4827.setOrigin(0, 0);
		lounge4827.scaleX = -1;
		lounge4827.scaleY = 1.0139;
		lounge4827.setDepth(233246);

		// lounge4828
		const lounge4828 = this.add.image(949.4708, 450.8, "lounge", "DefineSprite_482");
		lounge4828.setOrigin(0, 0);
		lounge4828.scaleX = -1;
		lounge4828.scaleY = 1.0139;
		lounge4828.setDepth(233246);

		// lounge484
		const lounge484 = this.add.image(909.9, 365.7, "lounge", "DefineSprite_484");
		lounge484.setOrigin(0, 0);
		lounge484.scaleX = -1.0333;
		lounge484.scaleY = 1.0085;
		lounge484.setDepth(233246);

		// lounge4842
		const lounge4842 = this.add.image(926.2, 390.3, "lounge", "DefineSprite_484");
		lounge4842.setOrigin(0, 0);
		lounge4842.scaleX = -1.0333;
		lounge4842.scaleY = 1.0085;
		lounge4842.setDepth(233246);

		// lounge4843
		const lounge4843 = this.add.image(625.7, 365.7, "lounge", "DefineSprite_484");
		lounge4843.setOrigin(0, 0);
		lounge4843.scaleX = 1.0333;
		lounge4843.scaleY = 1.0085;
		lounge4843.setDepth(233246);

		// lounge4844
		const lounge4844 = this.add.image(609.4, 390.3, "lounge", "DefineSprite_484");
		lounge4844.setOrigin(0, 0);
		lounge4844.scaleX = 1.0333;
		lounge4844.scaleY = 1.0085;
		lounge4844.setDepth(233246);

		// lounge486
		const lounge486 = this.add.image(575.5, 361.4, "lounge", "DefineSprite_486");
		lounge486.setOrigin(0, 0);
		lounge486.setDepth(233246);

		// lounge4862
		const lounge4862 = this.add.image(961.4, 361.4, "lounge", "DefineSprite_486");
		lounge4862.setOrigin(0, 0);
		lounge4862.scaleX = -1.0036;
		lounge4862.scaleY = 1.0052;
		lounge4862.setDepth(233246);

		// loungeForeground494
		const loungeForeground494 = this.add.image(325.8, -64.6, "lounge", "DefineSprite_494");
		loungeForeground494.setOrigin(0, 0);
		loungeForeground494.setDepth(FOREGROUND_DEPTH);

		// loungeForeground495
		const loungeForeground495 = this.add.image(1203.9, -69.1, "lounge", "DefineSprite_495");
		loungeForeground495.setOrigin(0, 0);
		loungeForeground495.scaleX = -1.0019;
		loungeForeground495.scaleY = 1.0034;
		loungeForeground495.setDepth(FOREGROUND_DEPTH);

		// loungeScreen
		const loungeScreen = this.add.image(605.4, -21.4, "lounge", "loungeScreenIdle0001");
		loungeScreen.setOrigin(0, 0);
		loungeScreen.setDepth(FOREGROUND_DEPTH);

		// loungeSnowballBlock
		const loungeSnowballBlock = this.add.image(539.6, 149, "lounge", "DefineSprite_646");
		loungeSnowballBlock.setOrigin(0, 0);

		// loungeWalkingTrigger
		const loungeWalkingTrigger = this.add.image(758.7, 403, "lounge_walking_trigger");
		loungeWalkingTrigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 758.7, 403, "lounge_walking_trigger");

		// oldlounge_danceTrigger_exit
		const oldlounge_danceTrigger_exit = this.add.image(1293.7, 605.1, "lounge", "DefineSprite_635");
		oldlounge_danceTrigger_exit.setOrigin(0, 0);
		oldlounge_danceTrigger_exit.alpha = 0.001;
		this.triggers.push([oldlounge_danceTrigger_exit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DANCE_CLUB, 1200, 792);
		}]);

		// oldlounge_bitsTrigger_trigger
		const oldlounge_bitsTrigger_trigger = this.add.image(216.4, 421.6, "lounge", "DefineSprite_637");
		oldlounge_bitsTrigger_trigger.setOrigin(0, 0);
		oldlounge_bitsTrigger_trigger.alpha = 0.001;
		this.triggers.push([oldlounge_bitsTrigger_trigger, () => {
			onGameTrigger(this, "bitsandbolts");
		}]);

		// oldlounge_astroTrigger_trigger
		const oldlounge_astroTrigger_trigger = this.add.image(1153.7, 388, "lounge", "DefineSprite_639");
		oldlounge_astroTrigger_trigger.setOrigin(0, 0);
		oldlounge_astroTrigger_trigger.alpha = 0.001;
		this.triggers.push([oldlounge_astroTrigger_trigger, () => {
			onGameTrigger(this, "astro");
		}]);

		// oldlounge_thinIceTrigger_trigger
		const oldlounge_thinIceTrigger_trigger = this.add.image(1060, 318.5, "lounge", "DefineSprite_641");
		oldlounge_thinIceTrigger_trigger.setOrigin(0, 0);
		oldlounge_thinIceTrigger_trigger.alpha = 0.001;
		this.triggers.push([oldlounge_thinIceTrigger_trigger, () => {
			onGameTrigger(this, "thinice");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground5Idle",
			"phaserAnimationKey": "loungeBackground5IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground5Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground6Idle",
			"phaserAnimationKey": "loungeBackground6IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground6Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground7Idle",
			"phaserAnimationKey": "loungeBackground7IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground7Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground8Idle",
			"phaserAnimationKey": "loungeBackground8IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground8Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground9Idle",
			"phaserAnimationKey": "loungeBackground9IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground9Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground10Idle",
			"phaserAnimationKey": "loungeBackground10IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground10Idle",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground11Idle",
			"phaserAnimationKey": "loungeBackground11IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground11Idle",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground12Idle",
			"phaserAnimationKey": "loungeBackground12IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground12Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground13Idle",
			"phaserAnimationKey": "loungeBackground13IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground13Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground14Idle",
			"phaserAnimationKey": "loungeBackground14IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground14Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground15Idle",
			"phaserAnimationKey": "loungeBackground15IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground15Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground16Idle",
			"phaserAnimationKey": "loungeBackground16IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground16Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground17Idle",
			"phaserAnimationKey": "loungeBackground17IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground17Idle",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground18Idle",
			"phaserAnimationKey": "loungeBackground18IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground18Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground19Idle",
			"phaserAnimationKey": "loungeBackground19IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground19Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground20Idle",
			"phaserAnimationKey": "loungeBackground20IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground20Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeBackground21Idle",
			"phaserAnimationKey": "loungeBackground21IdlePlay",
			"textureKey": "lounge",
			"framePrefix": "loungeBackground21Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeScreenButtonUpAnimation",
			"phaserAnimationKey": "loungeScreenButtonUpAnimationPlay",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_371/DefineSprite_371_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeScreenButton2UpAnimation",
			"phaserAnimationKey": "loungeScreenButton2UpAnimationPlay",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_432/DefineSprite_432_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeScreenButton3UpAnimation",
			"phaserAnimationKey": "loungeScreenButton3UpAnimationPlay",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_451/DefineSprite_451_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		this.tweens.add({ targets: loungeBackground2, y: [977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 977.79, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 719.43, 977.79], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		this.tweens.add({ targets: loungeBackground3, y: [968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 968.19, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 719.44, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 976.56, 968.19], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		this.tweens.add({ targets: loungeBackground4, y: [719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 719.49, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 967, 719.49], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		loungeBackground5.play("loungeBackground5IdlePlay");
		loungeBackground6.play("loungeBackground6IdlePlay");
		loungeBackground7.play("loungeBackground7IdlePlay");
		loungeBackground8.play("loungeBackground8IdlePlay");
		loungeBackground9.play("loungeBackground9IdlePlay");
		loungeBackground10.play("loungeBackground10IdlePlay");
		loungeBackground11.play("loungeBackground11IdlePlay");
		loungeBackground12.play("loungeBackground12IdlePlay");
		loungeBackground13.play("loungeBackground13IdlePlay");
		loungeBackground14.play("loungeBackground14IdlePlay");
		loungeBackground15.play("loungeBackground15IdlePlay");
		loungeBackground16.play("loungeBackground16IdlePlay");
		loungeBackground17.play("loungeBackground17IdlePlay");
		loungeBackground18.play("loungeBackground18IdlePlay");
		loungeBackground19.play("loungeBackground19IdlePlay");
		loungeBackground20.play("loungeBackground20IdlePlay");
		loungeBackground21.play("loungeBackground21IdlePlay");
		loungeScreenButtonUp.play("loungeScreenButtonUpAnimationPlay");
		loungeScreenButton3Up.play("loungeScreenButton3UpAnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		loungeBackground145.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeBackground1452.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeChairButton.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton2.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton3.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton4.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeScreenButton.setInteractive({ useHandCursor: true });
		loungeScreenButton2.setInteractive({ useHandCursor: true });
		loungeScreenButton3.setInteractive({ useHandCursor: true });
		loungeChairButton5.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton6.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton7.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton8.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeThinIceMachine440.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeAstroMachine457.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeBitsBoltsMachine383.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		loungeScreenButton.on("pointerover", () => {
			loungeScreenButtonUp.visible = false;
			loungeScreenButtonUp2.visible = false;
			loungeScreenButtonDownOver.visible = true;
			loungeScreenButtonDownOver2.visible = true;
		});

		loungeScreenButton.on("pointerout", () => {
			loungeScreenButtonUp.visible = true;
			loungeScreenButtonUp2.visible = true;
			loungeScreenButtonDownOver.visible = false;
			loungeScreenButtonDownOver2.visible = false;
		});



		loungeScreenButton3.on("pointerover", () => {
			loungeScreenButton3Up.visible = false;
			loungeScreenButton3Up2.visible = false;
			loungeScreenButton3DownOver.visible = true;
			loungeScreenButton3DownOver2.visible = true;
		});

		loungeScreenButton3.on("pointerout", () => {
			loungeScreenButton3Up.visible = true;
			loungeScreenButton3Up2.visible = true;
			loungeScreenButton3DownOver.visible = false;
			loungeScreenButton3DownOver2.visible = false;
		});

		loungeThinIceMachine440.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1100, 380);
		});

		loungeAstroMachine457.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1190, 460);
		});

		loungeBitsBoltsMachine383.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(320, 490);
		});

		loungeChairButton.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(160, 760);
		});

		loungeChairButton4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(200, 880);
		});

		loungeChairButton2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(330, 720);
		});

		loungeChairButton3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(400, 840);
		});

		loungeChairButton5.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1120, 840);
		});

		loungeChairButton7.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1190, 720);
		});

		loungeChairButton8.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1320, 880);
		});

		loungeChairButton6.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1350, 760);
		});
		loungeScreenButton2.on("pointerover", () => {
			loungeScreenButton2States.setFrame("loungeScreenButton2States0002");
		});

		loungeScreenButton2.on("pointerout", () => {
			loungeScreenButton2States.setFrame("loungeScreenButton2States0001");
		});
		// All interactive events end here

		this.playMusic("lounge_music");

		super.createContent(1180, 620);
	}
}
