import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CLOSEUP_NINJA_HIDEOUT, SCENE_INTERFACE_MAP, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_DOJO_HIDEOUT } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { closeSlab, hasNinjaMask, openSlab, setupSlabNote } from './dojoextHelper.js';

export class DojoCourtyardScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOJO_COURTYARD, "Dojo Courtyard");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojoext",
			paths: ["assets/world/rooms/dojoext/dojoext.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojoextnote",
			paths: ["assets/world/rooms/dojoext/dojoextnote.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojoext_walking_trigger",
			paths: ["assets/world/rooms/dojoext/dojoext_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojoext_music",
			paths: ["assets/world/rooms/dojoext/dojoext_music.mp3"]
		});
	}

	createContent() {
		// dojoextBackground7
		const dojoextBackground7 = this.add.image(-10, -10, "dojoext", "DefineSprite_7");
		dojoextBackground7.setOrigin(0, 0);

		// dojoextBackground9
		const dojoextBackground9 = this.add.image(-11.5, 53.5, "dojoext", "DefineSprite_9");
		dojoextBackground9.setOrigin(0, 0);

		// dojoextBackground11
		const dojoextBackground11 = this.add.image(-12, 289.2, "dojoext", "DefineSprite_11");
		dojoextBackground11.setOrigin(0, 0);

		// dojoextBackground13
		const dojoextBackground13 = this.add.image(-11.5, 339.7, "dojoext", "DefineSprite_13");
		dojoextBackground13.setOrigin(0, 0);

		// dojoextBackground15
		const dojoextBackground15 = this.add.image(157, 228.3, "dojoext", "DefineSprite_15");
		dojoextBackground15.setOrigin(0, 0);

		// dojoextBackground44
		const dojoextBackground44 = this.add.sprite(161.5, 253.4, "dojoext", "DefineSprite_44/DefineSprite_44_0001");
		dojoextBackground44.setOrigin(0, 0);

		// dojoextBackground46
		const dojoextBackground46 = this.add.image(-11.5, 410.7, "dojoext", "DefineSprite_46");
		dojoextBackground46.setOrigin(0, 0);

		// dojoextBackground48
		const dojoextBackground48 = this.add.image(243.5, 106.7, "dojoext", "DefineSprite_48");
		dojoextBackground48.setOrigin(0, 0);

		// dojoextBackground50
		const dojoextBackground50 = this.add.image(428.3, 217, "dojoext", "DefineSprite_50");
		dojoextBackground50.setOrigin(0, 0);

		// dojoextBackground52
		const dojoextBackground52 = this.add.image(996.9, 61.7, "dojoext", "DefineSprite_52");
		dojoextBackground52.setOrigin(0, 0);

		// dojoextBackground54
		const dojoextBackground54 = this.add.image(1282.2, 68.5, "dojoext", "DefineSprite_54");
		dojoextBackground54.setOrigin(0, 0);

		// dojoextBackground56
		const dojoextBackground56 = this.add.image(956.4, 121.2, "dojoext", "DefineSprite_56");
		dojoextBackground56.setOrigin(0, 0);

		// dojoextBackground58
		const dojoextBackground58 = this.add.image(1053, 207, "dojoext", "DefineSprite_58");
		dojoextBackground58.setOrigin(0, 0);

		// dojoextBackground60
		const dojoextBackground60 = this.add.image(1099.4, 259.2, "dojoext", "DefineSprite_60");
		dojoextBackground60.setOrigin(0, 0);

		// dojoextBackground62
		const dojoextBackground62 = this.add.image(1073.9, 210.7, "dojoext", "DefineSprite_62");
		dojoextBackground62.setOrigin(0, 0);

		// dojoextBackground64
		const dojoextBackground64 = this.add.image(1184.4, 325.4, "dojoext", "DefineSprite_64");
		dojoextBackground64.setOrigin(0, 0);

		// dojoextBackground66
		const dojoextBackground66 = this.add.image(1073.5, 338.4, "dojoext", "DefineSprite_66");
		dojoextBackground66.setOrigin(0, 0);

		// dojoextBackground68
		const dojoextBackground68 = this.add.image(-10, -10, "dojoext", "DefineSprite_68");
		dojoextBackground68.setOrigin(0, 0);

		// dojoextBackground70
		const dojoextBackground70 = this.add.image(1067.5, 425.2, "dojoext", "DefineSprite_70");
		dojoextBackground70.setOrigin(0, 0);

		// dojoextBackground72
		const dojoextBackground72 = this.add.image(351, 417, "dojoext", "DefineSprite_72");
		dojoextBackground72.setOrigin(0, 0);

		// dojoextBackground74
		const dojoextBackground74 = this.add.image(-10, 680.3, "dojoext", "DefineSprite_74");
		dojoextBackground74.setOrigin(0, 0);

		// dojoextBackground75
		const dojoextBackground75 = this.add.image(175.7, 688.9, "dojoext", "Shape_75");
		dojoextBackground75.setOrigin(0, 0);

		// dojoextBackground77
		const dojoextBackground77 = this.add.image(-7.9, 623.1, "dojoext", "DefineSprite_77");
		dojoextBackground77.setOrigin(0, 0);

		// dojoextBackground79
		const dojoextBackground79 = this.add.image(-14.4508, 530.5, "dojoext", "DefineSprite_79");
		dojoextBackground79.setOrigin(0, 0);
		dojoextBackground79.scaleX = 1.0008;

		// dojoextBackground81
		const dojoextBackground81 = this.add.image(76.5, 445.6, "dojoext", "DefineSprite_81");
		dojoextBackground81.setOrigin(0, 0);

		// dojoextBackground82
		const dojoextBackground82 = this.add.image(374.7, 567.6, "dojoext", "Shape_82");
		dojoextBackground82.setOrigin(0, 0);

		// dojoextBackground84
		const dojoextBackground84 = this.add.image(237.7, 564, "dojoext", "DefineSprite_84");
		dojoextBackground84.setOrigin(0, 0);

		// dojoextBackground86
		const dojoextBackground86 = this.add.image(61.2, 595.2, "dojoext", "DefineSprite_86");
		dojoextBackground86.setOrigin(0, 0);

		// dojoextBackground88
		const dojoextBackground88 = this.add.image(433.5, 578.2, "dojoext", "DefineSprite_88");
		dojoextBackground88.setOrigin(0, 0);

		// dojoextBackground90
		const dojoextBackground90 = this.add.image(-11.5, 642.4, "dojoext", "DefineSprite_90");
		dojoextBackground90.setOrigin(0, 0);

		// dojoextBackground92
		const dojoextBackground92 = this.add.image(132.3, 578.1, "dojoext", "DefineSprite_92");
		dojoextBackground92.setOrigin(0, 0);

		// dojoextBackground112
		const dojoextBackground112 = this.add.sprite(222, 549.5, "dojoext", "DefineSprite_112/DefineSprite_112_0001");
		dojoextBackground112.setOrigin(0, 0);

		// dojoextBackground114
		const dojoextBackground114 = this.add.image(308, 638.4, "dojoext", "DefineSprite_114");
		dojoextBackground114.setOrigin(0, 0);

		// dojoextBackground116
		const dojoextBackground116 = this.add.image(47.5, 707, "dojoext", "DefineSprite_116");
		dojoextBackground116.setOrigin(0, 0);

		// dojoextBackground118
		const dojoextBackground118 = this.add.image(65.1, 692.2, "dojoext", "DefineSprite_118");
		dojoextBackground118.setOrigin(0, 0);

		// dojoextBackground120
		const dojoextBackground120 = this.add.image(164, 669.7, "dojoext", "DefineSprite_120");
		dojoextBackground120.setOrigin(0, 0);

		// dojoextBackground122
		const dojoextBackground122 = this.add.image(373.2, 664.6, "dojoext", "DefineSprite_122");
		dojoextBackground122.setOrigin(0, 0);

		// dojoextBackground124
		const dojoextBackground124 = this.add.image(-10, 612.5, "dojoext", "DefineSprite_124");
		dojoextBackground124.setOrigin(0, 0);

		// dojoextBackground126
		const dojoextBackground126 = this.add.image(311.2, 573.2, "dojoext", "DefineSprite_126");
		dojoextBackground126.setOrigin(0, 0);

		// dojoextBackground128
		const dojoextBackground128 = this.add.image(84.8, 611.9, "dojoext", "DefineSprite_128");
		dojoextBackground128.setOrigin(0, 0);

		// dojoextBackground130
		const dojoextBackground130 = this.add.image(1067.7, 275, "dojoext", "DefineSprite_130");
		dojoextBackground130.setOrigin(0, 0);

		// dojoextBackground134
		const dojoextBackground134 = this.add.image(1072.4, 446.9, "dojoext", "DefineSprite_134");
		dojoextBackground134.setOrigin(0, 0);

		// dojoextBackground136
		const dojoextBackground136 = this.add.image(295.4, 612.1, "dojoext", "DefineSprite_136");
		dojoextBackground136.setOrigin(0, 0);

		// dojoextBackground138
		const dojoextBackground138 = this.add.image(481.5, 412.5, "dojoext", "DefineSprite_138");
		dojoextBackground138.setOrigin(0, 0);

		// dojoextBackground140
		const dojoextBackground140 = this.add.image(682.6, 414, "dojoext", "DefineSprite_140");
		dojoextBackground140.setOrigin(0, 0);

		// dojoextBackground141
		const dojoextBackground141 = this.add.image(461.8, 502.1, "dojoext", "Shape_141");
		dojoextBackground141.setOrigin(0, 0);

		// dojoextBackground143
		const dojoextBackground143 = this.add.image(496.8, 436, "dojoext", "DefineSprite_143");
		dojoextBackground143.setOrigin(0, 0);

		// dojoextBackground145
		const dojoextBackground145 = this.add.image(945.9, 430.9, "dojoext", "DefineSprite_145");
		dojoextBackground145.setOrigin(0, 0);

		// dojoextBackground149
		const dojoextBackground149 = this.add.image(606, 426, "dojoext", "DefineSprite_149");
		dojoextBackground149.setOrigin(0, 0);

		// dojoextBackground151
		const dojoextBackground151 = this.add.image(879, 426, "dojoext", "DefineSprite_151");
		dojoextBackground151.setOrigin(0, 0);

		// dojoextBackground198
		const dojoextBackground198 = this.add.sprite(445.9, 527.5, "dojoext", "DefineSprite_198/DefineSprite_198_0001");
		dojoextBackground198.setOrigin(0, 0);

		// dojoextBackground200
		const dojoextBackground200 = this.add.image(679.2, 582, "dojoext", "DefineSprite_200");
		dojoextBackground200.setOrigin(0, 0);

		// dojoextDojoBtn
		const dojoextDojoBtn = this.add.image(682.5, 418, "dojoext", "Shape_205");
		dojoextDojoBtn.setOrigin(0, 0);
		dojoextDojoBtn.alpha = 0.001;

		// dojoextDojoBtnUp
		const dojoextDojoBtnUp = this.add.image(695.9, 426, "dojoext", "Shape_201");
		dojoextDojoBtnUp.setOrigin(0, 0);

		// dojoextDojoBtnDownOver
		const dojoextDojoBtnDownOver = this.add.image(695.9, 442.7, "dojoext", "DefineSprite_204");
		dojoextDojoBtnDownOver.setOrigin(0, 0);
		dojoextDojoBtnDownOver.visible = false;

		// dojoextDojoBtnDownOver2
		const dojoextDojoBtnDownOver2 = this.add.image(859.7, 442.7, "dojoext", "DefineSprite_204");
		dojoextDojoBtnDownOver2.setOrigin(0, 0);
		dojoextDojoBtnDownOver2.scaleX = -1;
		dojoextDojoBtnDownOver2.visible = false;

		// dojoextDojoBtnDownOverUp
		const dojoextDojoBtnDownOverUp = this.add.image(698.5, 481.5, "dojoext", "Shape_202");
		dojoextDojoBtnDownOverUp.setOrigin(0, 0);

		// dojoextBackground208
		const dojoextBackground208 = this.add.image(689.7, 426.1, "dojoext", "DefineSprite_208");
		dojoextBackground208.setOrigin(0, 0);

		// dojoextBackground210
		const dojoextBackground210 = this.add.image(408.5, 396, "dojoext", "DefineSprite_210");
		dojoextBackground210.setOrigin(0, 0);

		// dojoextBackground212
		const dojoextBackground212 = this.add.image(428.3, 383.5, "dojoext", "DefineSprite_212");
		dojoextBackground212.setOrigin(0, 0);

		// dojoextBackground214
		const dojoextBackground214 = this.add.image(481, 328, "dojoext", "DefineSprite_214");
		dojoextBackground214.setOrigin(0, 0);

		// dojoextBackground216
		const dojoextBackground216 = this.add.image(400.2, 357.1, "dojoext", "DefineSprite_216");
		dojoextBackground216.setOrigin(0, 0);

		// dojoextBackground2162
		const dojoextBackground2162 = this.add.image(1151.4, 357.6, "dojoext", "DefineSprite_216");
		dojoextBackground2162.setOrigin(0, 0);
		dojoextBackground2162.scaleX = -1;

		// dojoextBackground218
		const dojoextBackground218 = this.add.image(408.5, 310, "dojoext", "DefineSprite_218");
		dojoextBackground218.setOrigin(0, 0);

		// dojoextBackground220
		const dojoextBackground220 = this.add.image(417, 205.2, "dojoext", "DefineSprite_220");
		dojoextBackground220.setOrigin(0, 0);

		// dojoextBackground222
		const dojoextBackground222 = this.add.image(400.6, 187, "dojoext", "DefineSprite_222");
		dojoextBackground222.setOrigin(0, 0);

		// dojoextBackground2222
		const dojoextBackground2222 = this.add.image(1151, 187, "dojoext", "DefineSprite_222");
		dojoextBackground2222.setOrigin(0, 0);
		dojoextBackground2222.scaleX = -1;

		// dojoextBackground224
		const dojoextBackground224 = this.add.image(590, 97.5, "dojoext", "DefineSprite_224");
		dojoextBackground224.setOrigin(0, 0);

		// dojoextBackground226
		const dojoextBackground226 = this.add.image(569.7, 80.5, "dojoext", "DefineSprite_226");
		dojoextBackground226.setOrigin(0, 0);

		// dojoextBackground228
		const dojoextBackground228 = this.add.image(624, 10.5, "dojoext", "DefineSprite_228");
		dojoextBackground228.setOrigin(0, 0);

		// dojoextBackground2282
		const dojoextBackground2282 = this.add.image(916.5, 10.5, "dojoext", "DefineSprite_228");
		dojoextBackground2282.setOrigin(0, 0);
		dojoextBackground2282.scaleX = -1;

		// dojoextBackground230
		const dojoextBackground230 = this.add.image(628.8, -10, "dojoext", "DefineSprite_230");
		dojoextBackground230.setOrigin(0, 0);

		// dojoextBackground232
		const dojoextBackground232 = this.add.image(567.4, 93.1, "dojoext", "DefineSprite_232");
		dojoextBackground232.setOrigin(0, 0);

		// dojoextBackground2322
		const dojoextBackground2322 = this.add.image(982, 93.1, "dojoext", "DefineSprite_232");
		dojoextBackground2322.setOrigin(0, 0);
		dojoextBackground2322.scaleX = -1;

		// dojoextBackground234
		const dojoextBackground234 = this.add.image(565.5, 93.6, "dojoext", "DefineSprite_234");
		dojoextBackground234.setOrigin(0, 0);

		// dojoextBackground236
		const dojoextBackground236 = this.add.image(753.8, 117.1, "dojoext", "DefineSprite_236");
		dojoextBackground236.setOrigin(0, 0);

		// dojoextBackground238
		const dojoextBackground238 = this.add.image(630, 166.7, "dojoext", "DefineSprite_238");
		dojoextBackground238.setOrigin(0, 0);

		// dojoextBackground240
		const dojoextBackground240 = this.add.image(754.725, 212.425, "dojoext", "DefineSprite_240");
		dojoextBackground240.setOrigin(0, 0);
		dojoextBackground240.scaleX = 1.25;
		dojoextBackground240.scaleY = 1.25;

		// dojoextBackground242
		const dojoextBackground242 = this.add.image(606.9, 160.5, "dojoext", "DefineSprite_242");
		dojoextBackground242.setOrigin(0, 0);

		// dojoextBackground244
		const dojoextBackground244 = this.add.image(605.8, 251.9, "dojoext", "DefineSprite_244");
		dojoextBackground244.setOrigin(0, 0);

		// dojoextBackground246
		const dojoextBackground246 = this.add.image(604, 152, "dojoext", "DefineSprite_246");
		dojoextBackground246.setOrigin(0, 0);

		// dojoextBackground2462
		const dojoextBackground2462 = this.add.image(946, 152, "dojoext", "DefineSprite_246");
		dojoextBackground2462.setOrigin(0, 0);
		dojoextBackground2462.scaleX = -1;

		// dojoextBackground248
		const dojoextBackground248 = this.add.image(1103.2, 347.8, "dojoext", "DefineSprite_248");
		dojoextBackground248.setOrigin(0, 0);

		// dojoextBackground250
		const dojoextBackground250 = this.add.image(1244.5, 450.8, "dojoext", "DefineSprite_250");
		dojoextBackground250.setOrigin(0, 0);

		// dojoextBackground252
		const dojoextBackground252 = this.add.image(1140.4, 158.6, "dojoext", "DefineSprite_252");
		dojoextBackground252.setOrigin(0, 0);

		// dojoextBackground254
		const dojoextBackground254 = this.add.image(993.1, 125.1, "dojoext", "DefineSprite_254");
		dojoextBackground254.setOrigin(0, 0);

		// dojoextBackground2542
		const dojoextBackground2542 = this.add.image(559, 125.1, "dojoext", "DefineSprite_254");
		dojoextBackground2542.setOrigin(0, 0);
		dojoextBackground2542.scaleX = -1;

		// dojoextBackground256
		const dojoextBackground256 = this.add.image(908.3, 29.3, "dojoext", "DefineSprite_256");
		dojoextBackground256.setOrigin(0, 0);

		// dojoextBackground2562
		const dojoextBackground2562 = this.add.image(636.7, 29.3, "dojoext", "DefineSprite_256");
		dojoextBackground2562.setOrigin(0, 0);
		dojoextBackground2562.scaleX = -1;

		// dojoextBackground258
		const dojoextBackground258 = this.add.image(395.5, 313, "dojoext", "DefineSprite_258");
		dojoextBackground258.setOrigin(0, 0);

		// dojoextBackground2582
		const dojoextBackground2582 = this.add.image(1127, 313, "dojoext", "DefineSprite_258");
		dojoextBackground2582.setOrigin(0, 0);

		// dojoextBackground2583
		const dojoextBackground2583 = this.add.image(621.5, 27.5, "dojoext", "DefineSprite_258");
		dojoextBackground2583.setOrigin(0, 0);

		// dojoextBackground2584
		const dojoextBackground2584 = this.add.image(891, 27.5, "dojoext", "DefineSprite_258");
		dojoextBackground2584.setOrigin(0, 0);

		// dojoextBackground2585
		const dojoextBackground2585 = this.add.image(559, 112.5, "dojoext", "DefineSprite_258");
		dojoextBackground2585.setOrigin(0, 0);

		// dojoextBackground2586
		const dojoextBackground2586 = this.add.image(958.5, 112.5, "dojoext", "DefineSprite_258");
		dojoextBackground2586.setOrigin(0, 0);

		// dojoextBackground2587
		const dojoextBackground2587 = this.add.image(595.5, 238, "dojoext", "DefineSprite_258");
		dojoextBackground2587.setOrigin(0, 0);

		// dojoextBackground2588
		const dojoextBackground2588 = this.add.image(923.5, 238, "dojoext", "DefineSprite_258");
		dojoextBackground2588.setOrigin(0, 0);

		// dojoextBackground2589
		const dojoextBackground2589 = this.add.image(395.5, 409, "dojoext", "DefineSprite_258");
		dojoextBackground2589.setOrigin(0, 0);

		// dojoextBackground25810
		const dojoextBackground25810 = this.add.image(1127, 409.5, "dojoext", "DefineSprite_258");
		dojoextBackground25810.setOrigin(0, 0);

		// dojoext261
		const dojoext261 = this.add.image(1186.8, 536, "dojoext", "DefineSprite_261");
		dojoext261.setOrigin(0, 0);
		dojoext261.setDepth(454677);

		// dojoext263
		const dojoext263 = this.add.image(-10, 733.6, "dojoext", "DefineSprite_263");
		dojoext263.setOrigin(0, 0);
		dojoext263.setDepth(454097);

		// dojoext265
		const dojoext265 = this.add.image(356.5, 687.7, "dojoext", "DefineSprite_265");
		dojoext265.setOrigin(0, 0);
		dojoext265.setDepth(407393);

		// dojoextSlabBtn
		const dojoextSlabBtn = this.add.zone(222.0, 560.0, 117.0, 128.0);
		dojoextSlabBtn.setOrigin(0, 0);

		// dojoextSlabCover
		const dojoextSlabCover = this.add.sprite(225, 559, "dojoext", "dojoextSlabCover0001");
		dojoextSlabCover.setOrigin(0, 0);

		// dojoextSlab
		const dojoextSlab = this.add.sprite(225, 559, "dojoext", "dojoextSlab0001");
		dojoextSlab.setOrigin(0, 0);

		// dojoextSlabNote
		const dojoextSlabNote = this.add.image(0, 0, "dojoextnote", "dojoext/note0012");
		dojoextSlabNote.setOrigin(0, 0);
		dojoextSlabNote.visible = false;

		// dojoextNoteBtn
		const dojoextNoteBtn = this.add.zone(255, 587.1, 63.1, 45.9);
		dojoextNoteBtn.setOrigin(0, 0);

		// dojoextSlabFront
		const dojoextSlabFront = this.add.sprite(225, 559, "dojoext", "dojoextSlabFront0001");
		dojoextSlabFront.setOrigin(0, 0);

		// dojoextWalkingTrigger
		const dojoextWalkingTrigger = this.add.image(760, 480, "dojoext_walking_trigger");
		dojoextWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "dojoext_walking_trigger");

		// dojoextDojoninjaExit
		const dojoextDojoninjaExit = this.add.image(194.2, 656, "dojoext", "DefineSprite_267");
		dojoextDojoninjaExit.setOrigin(0, 0);
		dojoextDojoninjaExit.alpha = 0.001;
		this.triggers.push([dojoextDojoninjaExit, () => {
			if(!hasNinjaMask()) {
				return;
			}

			onJoinRoomTrigger(this, SCENE_ROOM_DOJO_HIDEOUT, 380, 420);
		}]);

		// dojoextDojoExit
		const dojoextDojoExit = this.add.image(654.5, 562, "dojoext", "DefineSprite_269");
		dojoextDojoExit.setOrigin(0, 0);
		dojoextDojoExit.alpha = 0.001;
		this.triggers.push([dojoextDojoExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOJO, 400, 660);
		}]);

		// dojoextMapTrigger
		const dojoextMapTrigger = this.add.image(518, 822, "dojoext", "DefineSprite_270");
		dojoextMapTrigger.setOrigin(0, 0);
		dojoextMapTrigger.alpha = 0.001;
		this.triggers.push([dojoextMapTrigger, () => {
			this.sceneManager.launch(SCENE_INTERFACE_MAP);
		}]);

		// dojoextCardsBtn
		const dojoextCardsBtn = this.add.image(1340, 817, "dojoext", "cardIconHit");
		dojoextCardsBtn.setOrigin(0, 0);
		dojoextCardsBtn.alpha = 0.001;
		dojoextCardsBtn.setDepth(FOREGROUND_DEPTH);

		// dojoextCardsBtnUp
		const dojoextCardsBtnUp = this.add.image(1348, 818, "dojoext", "cardIconUp");
		dojoextCardsBtnUp.setOrigin(0, 0);
		dojoextCardsBtnUp.setDepth(FOREGROUND_DEPTH);

		// dojoextCardsBtnOver
		const dojoextCardsBtnOver = this.add.image(1342, 816, "dojoext", "cardIconOver");
		dojoextCardsBtnOver.setOrigin(0, 0);
		dojoextCardsBtnOver.visible = false;
		dojoextCardsBtnOver.setDepth(FOREGROUND_DEPTH);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoextBackground44Animation",
			"phaserAnimationKey": "dojoextBackground44AnimationPlay",
			"textureKey": "dojoext",
			"framePrefix": "DefineSprite_44/DefineSprite_44_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		dojoextBackground44.play("dojoextBackground44AnimationPlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoextSlabOpen",
			"phaserAnimationKey": "dojoextSlabOpenPlay",
			"textureKey": "dojoext",
			"framePrefix": "dojoextSlab",
			"frames": ["0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoextSlabClose",
			"phaserAnimationKey": "dojoextSlabClosePlay",
			"textureKey": "dojoext",
			"framePrefix": "dojoextSlab",
			"frames": ["0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095", "0096", "0097", "0098", "0099", "0100", "0101", "0102", "0103", "0104", "0105", "0106", "0107", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoextSlabDoor",
			"phaserAnimationKey": "dojoextSlabDoorPlay",
			"textureKey": "dojoext",
			"framePrefix": "dojoextSlab",
			"frames": ["Over"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		dojoextDojoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoextSlabBtn.setInteractive({ useHandCursor: false });
		dojoextNoteBtn.setInteractive({ useHandCursor: true });
		dojoextCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dojoextCardsBtn.on("pointerover", () => {
			dojoextCardsBtnUp.visible = false;
			dojoextCardsBtnOver.visible = true;
		});

		dojoextCardsBtn.on("pointerout", () => {
			dojoextCardsBtnUp.visible = true;
			dojoextCardsBtnOver.visible = false;
		});

		dojoextCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		dojoextDojoBtn.on("pointerover", () => {
			dojoextDojoBtnUp.visible = false;
			dojoextDojoBtnDownOver.visible = true;
			dojoextDojoBtnDownOver2.visible = true;
		});

		dojoextDojoBtn.on("pointerout", () => {
			dojoextDojoBtnUp.visible = true;
			dojoextDojoBtnDownOver.visible = false;
			dojoextDojoBtnDownOver2.visible = false;
		});

		dojoextDojoBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(780, 600);
		});

		dojoextSlabBtn.on("pointerover", () => {
			openSlab(dojoextSlab);
		});

		dojoextSlabBtn.on("pointerout", () => {
			closeSlab(dojoextSlab);
		});

		dojoextSlabBtn.on("pointerup", () => {
			if(dojoextSlab.frame.name !== "dojoextSlabOver") {
				return;
			}

			this.roomMouseMovement.movePlayer(280, 680);
		});

		setupSlabNote(dojoextSlab, dojoextSlabNote, dojoextNoteBtn);

		dojoextNoteBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_NINJA_HIDEOUT);
		});
		// All interactive events end here

		playMusic(this, "dojoext_music");

		super.createContent(780, 790);
	}
}
