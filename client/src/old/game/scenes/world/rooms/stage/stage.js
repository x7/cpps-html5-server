import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_CATALOG_COSTUME, SCENE_CLOSEUP_FAIRY_FABLES, SCENE_INTERFACE_SCRIPT, SCENE_ROOM_PLAZA, SCENE_ROOM_STAGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { playStageClip, playStagePuffle, pressStageSwitch, toggleStageFish } from './stageHelper.js';

export class StageScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_STAGE, "Stage");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stage",
			paths: ["assets/world/rooms/stage/stage.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stageprops",
			paths: ["assets/world/rooms/stage/stageprops.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "stage_walking_trigger",
			paths: ["assets/world/rooms/stage/stage_walking_trigger.png"]
		});
	}

	createContent() {
		// stageBackground
		const stageBackground = this.add.image(-11, 46.8802, "stage", "stageBackgroundIdle0001");
		stageBackground.setOrigin(0, 0);

		// stageBackground2
		const stageBackground2 = this.add.sprite(470.2363, 240.9266, "stage", "stageBackground2Idle0001");
		stageBackground2.setOrigin(0, 0);

		// stageBackground2Cover
		const stageBackground2Cover = this.add.image(469.2308, 290.4984, "stage", "stageBackground2CoverIdle0001");
		stageBackground2Cover.setOrigin(0, 0);

		// stageBackground3
		const stageBackground3 = this.add.sprite(937.7, 354.8, "stage", "stageBackground3Idle0001");
		stageBackground3.setOrigin(0, 0);

		// stageBackground3Cover
		const stageBackground3Cover = this.add.image(1001.9181, 345.8802, "stage", "stageBackground3CoverIdle0001");
		stageBackground3Cover.setOrigin(0, 0);

		// stageBackground4
		const stageBackground4 = this.add.sprite(782.4356, 575.9135, "stage", "stageBackground4Idle0001");
		stageBackground4.setOrigin(0, 0);

		// stageBackground4Cover
		const stageBackground4Cover = this.add.image(957.1663, 577.0868, "stage", "stageBackground4CoverIdle0001");
		stageBackground4Cover.setOrigin(0, 0);

		// stageBackground5
		const stageBackground5 = this.add.sprite(790.4881, 609.4417, "stage", "stageBackground5Idle0001");
		stageBackground5.setOrigin(0, 0);

		// stage104
		const stage104 = this.add.image(566.4, 538.2, "stage", "DefineSprite_104");
		stage104.setOrigin(0, 0);
		stage104.setDepth(283288);

		// stage106
		const stage106 = this.add.image(588.0476, 496.8107, "stage", "DefineSprite_106");
		stage106.setOrigin(0, 0);
		stage106.setDepth(267298);

		// stage108
		const stage108 = this.add.image(1156.8121, 463.3285, "stage", "DefineSprite_108");
		stage108.setOrigin(0, 0);
		stage108.scaleX = 1.0195;
		stage108.scaleY = 0.7414;
		stage108.setDepth(224578);

		// stage1082
		const stage1082 = this.add.image(1104.3121, 433.3285, "stage", "DefineSprite_108");
		stage1082.setOrigin(0, 0);
		stage1082.scaleX = 1.0195;
		stage1082.scaleY = 0.7414;
		stage1082.setDepth(209552);

		// stage1083
		const stage1083 = this.add.image(713.3121, 495.8285, "stage", "DefineSprite_108");
		stage1083.setOrigin(0, 0);
		stage1083.scaleX = 1.0195;
		stage1083.scaleY = 0.7414;
		stage1083.setDepth(240356);

		// stage111
		const stage111 = this.add.image(21.5, 190.1, "stage", "DefineSprite_111");
		stage111.setOrigin(0, 0);
		stage111.setDepth(122041);

		// stage1112
		const stage1112 = this.add.image(1492.5, 190.1, "stage", "DefineSprite_111");
		stage1112.setOrigin(0, 0);
		stage1112.scaleX = -1.0008;
		stage1112.setDepth(122715);

		// stagePufflehold2113
		const stagePufflehold2113 = this.add.image(1467.5, 83.9, "stage", "DefineSprite_113");
		stagePufflehold2113.setOrigin(0, 0);
		stagePufflehold2113.scaleX = -1.0043;
		stagePufflehold2113.scaleY = 1.0011;
		stagePufflehold2113.setDepth(142675);

		// stagePufflehold2115
		const stagePufflehold2115 = this.add.image(1393.6, 196.1, "stage", "DefineSprite_115");
		stagePufflehold2115.setOrigin(0, 0);
		stagePufflehold2115.scaleX = -1.0017;
		stagePufflehold2115.scaleY = 1.0102;
		stagePufflehold2115.setDepth(142675);

		// stagePufflehold2117
		const stagePufflehold2117 = this.add.image(1389, 273.3, "stage", "DefineSprite_117");
		stagePufflehold2117.setOrigin(0, 0);
		stagePufflehold2117.scaleX = -1.0092;
		stagePufflehold2117.scaleY = 1.0062;
		stagePufflehold2117.setDepth(142675);

		// stagePufflehold2119
		const stagePufflehold2119 = this.add.image(1422.7, 238.5, "stage", "DefineSprite_119");
		stagePufflehold2119.setOrigin(0, 0);
		stagePufflehold2119.scaleX = -1;
		stagePufflehold2119.scaleY = 1.0047;
		stagePufflehold2119.setDepth(142675);

		// stage131
		const stage131 = this.add.image(234.2, -10.3, "stage", "DefineSprite_131");
		stage131.setOrigin(0, 0);
		stage131.setDepth(248375);

		// stage143
		const stage143 = this.add.image(1124.9, -4.1, "stage", "DefineSprite_143");
		stage143.setOrigin(0, 0);
		stage143.setDepth(277605);

		// stage113
		const stage113 = this.add.image(40.9, 83.9, "stage", "DefineSprite_113");
		stage113.setOrigin(0, 0);
		stage113.setDepth(141067);

		// stage115
		const stage115 = this.add.image(114.1, 194.2, "stage", "DefineSprite_115");
		stage115.setOrigin(0, 0);
		stage115.setDepth(141067);

		// stage117
		const stage117 = this.add.image(119.5, 273.3, "stage", "DefineSprite_117");
		stage117.setOrigin(0, 0);
		stage117.setDepth(141067);

		// stage119
		const stage119 = this.add.image(86.7, 238.5, "stage", "DefineSprite_119");
		stage119.setOrigin(0, 0);
		stage119.setDepth(141067);

		// stageWalldoor
		const stageWalldoor = this.add.image(8.3, -4.1, "stage", "stageWalldoorIdle0001");
		stageWalldoor.setOrigin(0, 0);
		stageWalldoor.setDepth(278148);

		// stagePlazaBtn
		const stagePlazaBtn = this.add.image(72.8, 439.4, "stage", "Shape_150");
		stagePlazaBtn.setOrigin(0, 0);
		stagePlazaBtn.alpha = 0.001;
		stagePlazaBtn.setDepth(278148);

		// stagePlazaBtnUp
		const stagePlazaBtnUp = this.add.image(84, 451.5, "stage", "Shape_146");
		stagePlazaBtnUp.setOrigin(0, 0);
		stagePlazaBtnUp.setDepth(278148);

		// stagePlazaBtnDownOver
		const stagePlazaBtnDownOver = this.add.image(84, 453.5, "stage", "Shape_149");
		stagePlazaBtnDownOver.setOrigin(0, 0);
		stagePlazaBtnDownOver.visible = false;
		stagePlazaBtnDownOver.setDepth(278148);

		// stagePlazaBtnDownOverUp
		const stagePlazaBtnDownOverUp = this.add.image(82, 504.6, "stage", "DefineSprite_148");
		stagePlazaBtnDownOverUp.setOrigin(0, 0);
		stagePlazaBtnDownOverUp.setDepth(278148);

		// stagePlazaBtnDownOverUp2
		const stagePlazaBtnDownOverUp2 = this.add.image(109.5, 659.5, "stage", "DefineSprite_148");
		stagePlazaBtnDownOverUp2.setOrigin(0, 0);
		stagePlazaBtnDownOverUp2.setDepth(278148);

		// stage164
		const stage164 = this.add.image(144.9, 679.3, "stage", "DefineSprite_164");
		stage164.setOrigin(0, 0);
		stage164.setDepth(387072);

		// stage166
		const stage166 = this.add.image(230.5, 700.4, "stage", "DefineSprite_166");
		stage166.setOrigin(0, 0);
		stage166.setDepth(395115);

		// stage168
		const stage168 = this.add.image(326.9, 723, "stage", "DefineSprite_168");
		stage168.setOrigin(0, 0);
		stage168.setDepth(406163);

		// stage170
		const stage170 = this.add.image(430.1, 742, "stage", "DefineSprite_170");
		stage170.setOrigin(0, 0);
		stage170.setDepth(418215);

		// stage172
		const stage172 = this.add.image(534.5, 750.9, "stage", "DefineSprite_172");
		stage172.setOrigin(0, 0);
		stage172.setDepth(421267);

		// stage174
		const stage174 = this.add.image(95.2, 776, "stage", "DefineSprite_174");
		stage174.setOrigin(0, 0);
		stage174.setDepth(434047);

		// stage176
		const stage176 = this.add.image(180, 797.7, "stage", "DefineSprite_176");
		stage176.setOrigin(0, 0);
		stage176.setDepth(445090);

		// stage178
		const stage178 = this.add.image(286.1, 814.2, "stage", "DefineSprite_178");
		stage178.setOrigin(0, 0);
		stage178.setDepth(453143);

		// stage180
		const stage180 = this.add.image(402.1, 824.7, "stage", "DefineSprite_180");
		stage180.setOrigin(0, 0);
		stage180.setDepth(458201);

		// stage182
		const stage182 = this.add.image(506.5, 838.5, "stage", "DefineSprite_182");
		stage182.setOrigin(0, 0);
		stage182.setDepth(462253);

		// stage1642
		const stage1642 = this.add.image(1375.5, 680.2, "stage", "DefineSprite_164");
		stage1642.setOrigin(0, 0);
		stage1642.scaleX = -1.0033;
		stage1642.scaleY = 1.0071;
		stage1642.setDepth(387687);

		// stage1662
		const stage1662 = this.add.image(1289.9, 701.3, "stage", "DefineSprite_166");
		stage1662.setOrigin(0, 0);
		stage1662.scaleX = -1.0049;
		stage1662.scaleY = 1.0063;
		stage1662.setDepth(395644);

		// stage1682
		const stage1682 = this.add.image(1193.5, 723.9, "stage", "DefineSprite_168");
		stage1682.setOrigin(0, 0);
		stage1682.scaleX = -1.0074;
		stage1682.scaleY = 1.0084;
		stage1682.setDepth(406596);

		// stage1702
		const stage1702 = this.add.image(1090.3, 742.9, "stage", "DefineSprite_170");
		stage1702.setOrigin(0, 0);
		stage1702.scaleX = -1.0018;
		stage1702.scaleY = 1.0076;
		stage1702.setDepth(418545);

		// stage1722
		const stage1722 = this.add.image(985.9, 751.8, "stage", "DefineSprite_172");
		stage1722.setOrigin(0, 0);
		stage1722.scaleX = -1.0062;
		stage1722.scaleY = 1.0071;
		stage1722.setDepth(421492);

		// stage1742
		const stage1742 = this.add.image(1425.2, 776.9, "stage", "DefineSprite_174");
		stage1742.setOrigin(0, 0);
		stage1742.scaleX = -1.0033;
		stage1742.scaleY = 1.0054;
		stage1742.setDepth(434712);

		// stage1762
		const stage1762 = this.add.image(1340.4, 798.6, "stage", "DefineSprite_176");
		stage1762.setOrigin(0, 0);
		stage1762.scaleX = -1;
		stage1762.scaleY = 1.0073;
		stage1762.setDepth(446670);

		// stage1782
		const stage1782 = this.add.image(1234.3, 815.1, "stage", "DefineSprite_178");
		stage1782.setOrigin(0, 0);
		stage1782.scaleX = -1.0075;
		stage1782.scaleY = 1.0019;
		stage1782.setDepth(453617);

		// stage1802
		const stage1802 = this.add.image(1118.3, 825.6, "stage", "DefineSprite_180");
		stage1802.setOrigin(0, 0);
		stage1802.scaleX = -1.0018;
		stage1802.scaleY = 1.0038;
		stage1802.setDepth(459559);

		// stage1822
		const stage1822 = this.add.image(1013.9, 839.4, "stage", "DefineSprite_182");
		stage1822.setOrigin(0, 0);
		stage1822.scaleX = -1.0022;
		stage1822.scaleY = 1.0049;
		stage1822.setDepth(462506);

		// stage184
		const stage184 = this.add.image(1502.6, 282, "stage", "DefineSprite_184");
		stage184.setOrigin(0, 0);
		stage184.scaleX = -1.0014;
		stage184.scaleY = 1.0048;
		stage184.setDepth(357698);

		// stage187
		const stage187 = this.add.image(27.5, 262.5, "stage", "DefineSprite_187");
		stage187.setOrigin(0, 0);
		stage187.setDepth(154043);

		// stage189
		const stage189 = this.add.image(37.6, 328.2, "stage", "DefineSprite_189");
		stage189.setOrigin(0, 0);
		stage189.setDepth(172033);

		// stagePufflehold1184
		const stagePufflehold1184 = this.add.image(5.9, 282, "stage", "DefineSprite_184");
		stagePufflehold1184.setOrigin(0, 0);
		stagePufflehold1184.setDepth(357055);

		// stage192
		const stage192 = this.add.image(-6.8, -9.1, "stage", "DefineSprite_192");
		stage192.setOrigin(0, 0);
		stage192.setDepth(435046);

		// stage1872
		const stage1872 = this.add.image(1481.9, 262.5, "stage", "DefineSprite_187");
		stage1872.setOrigin(0, 0);
		stage1872.scaleX = -1.0017;
		stage1872.scaleY = 1.0076;
		stage1872.setDepth(154711);

		// stage1892
		const stage1892 = this.add.image(1471.8, 328.2, "stage", "DefineSprite_189");
		stage1892.setOrigin(0, 0);
		stage1892.scaleX = -1.01;
		stage1892.scaleY = 1.0038;
		stage1892.setDepth(172720);

		// stage1922
		const stage1922 = this.add.image(1521.9, -9.1, "stage", "DefineSprite_192");
		stage1922.setOrigin(0, 0);
		stage1922.scaleX = -1.0003;
		stage1922.scaleY = 1.0008;
		stage1922.setDepth(435710);

		// stageFishSwim
		const stageFishSwim = this.add.sprite(0, 0, "stageprops", "stageprops/fish0001");
		stageFishSwim.setOrigin(0, 0);
		stageFishSwim.visible = false;
		stageFishSwim.setDepth(277498);

		// stageFish193
		const stageFish193 = this.add.image(996.9, 571.6, "stage", "Shape_193");
		stageFish193.setOrigin(0, 0);
		stageFish193.setDepth(277498);

		// stageFish2Swim
		const stageFish2Swim = this.add.sprite(-229.6, -2.2, "stageprops", "stageprops/fish0001");
		stageFish2Swim.setOrigin(0, 0);
		stageFish2Swim.visible = false;
		stageFish2Swim.setDepth(276384);

		// stageFish2193
		const stageFish2193 = this.add.image(767.3, 569.4, "stage", "Shape_193");
		stageFish2193.setOrigin(0, 0);
		stageFish2193.setDepth(276384);

		// stage82
		const stage82 = this.add.image(822.0853, 444.2074, "stage", "DefineShape_82");
		stage82.setOrigin(0, 0);
		stage82.scaleX = -0.981;
		stage82.scaleY = 0.9882;
		stage82.setDepth(224406);

		// stage81
		const stage81 = this.add.image(801.6596, 445.47, "stage", "DefineShape_81");
		stage81.setOrigin(0, 0);
		stage81.scaleX = 1.0037;
		stage81.scaleY = 0.8903;
		stage81.angle = -23.4947;
		stage81.setDepth(222403);

		// stage83
		const stage83 = this.add.image(815.2932, 461.3028, "stage", "DefineShape_83");
		stage83.setOrigin(0, 0);
		stage83.scaleX = 0.9384;
		stage83.scaleY = 0.955;
		stage83.angle = 4.6246;
		stage83.setDepth(233410);

		// stage226
		const stage226 = this.add.image(930.0407, 437.9863, "stage", "DefineSprite_226");
		stage226.setOrigin(0, 0);
		stage226.setDepth(233515);

		// stage228
		const stage228 = this.add.image(961.2452, 469.4774, "stage", "DefineSprite_228");
		stage228.setOrigin(0, 0);
		stage228.setDepth(235480);

		// stage2262
		const stage2262 = this.add.image(932.0407, 479.469, "stage", "DefineSprite_226");
		stage2262.setOrigin(0, 0);
		stage2262.scaleX = 1.0002;
		stage2262.scaleY = 0.7565;
		stage2262.setDepth(250516);

		// stage22
		const stage22 = this.add.image(361.5123, 580.5931, "stage", "DefineShape_22");
		stage22.setOrigin(0, 0);
		stage22.scaleX = 2.575;
		stage22.scaleY = 2.5392;
		stage22.setDepth(306183);

		// stage225
		const stage225 = this.add.image(361.5123, 580.5931, "stage", "DefineShape_22");
		stage225.setOrigin(0, 0);
		stage225.scaleX = 2.575;
		stage225.scaleY = 2.5392;
		stage225.setDepth(306183);

		// stage21
		const stage21 = this.add.image(333.7, 610.7, "stage", "DefineShape_21");
		stage21.setOrigin(0, 0);
		stage21.scaleX = 1.4315;
		stage21.scaleY = 1.4059;
		stage21.setDepth(320167);

		// stage2110
		const stage2110 = this.add.image(413.2234, 637.467, "stage", "DefineShape_21");
		stage2110.setOrigin(0, 0);
		stage2110.scaleX = -1.5419;
		stage2110.scaleY = 1.2922;
		stage2110.setDepth(332205);

		// stage222
		const stage222 = this.add.image(349.5, 660.1, "stage", "DefineShape_22");
		stage222.setOrigin(0, 0);
		stage222.scaleX = 1.4677;
		stage222.scaleY = 1.4474;
		stage222.setDepth(339176);

		// stage212
		const stage212 = this.add.image(737.9625, 695.5, "stage", "DefineShape_21");
		stage212.setOrigin(0, 0);
		stage212.scaleX = 1.9123;
		stage212.scaleY = 1.4059;
		stage212.setDepth(363370);

		// stage2112
		const stage2112 = this.add.image(909.2628, 694.5, "stage", "DefineShape_21");
		stage2112.setOrigin(0, 0);
		stage2112.scaleX = -1.3982;
		stage2112.scaleY = 1.4059;
		stage2112.setDepth(362453);

		// stage213
		const stage213 = this.add.image(374.636, 671.1235, "stage", "DefineShape_21");
		stage213.setOrigin(0, 0);
		stage213.scaleX = 0.8625;
		stage213.scaleY = 0.8471;
		stage213.setDepth(344187);

		// stage223
		const stage223 = this.add.image(462.1, 697.3, "stage", "DefineShape_22");
		stage223.setOrigin(0, 0);
		stage223.scaleX = 1.4677;
		stage223.scaleY = 1.4474;
		stage223.setDepth(358232);

		// stage214
		const stage214 = this.add.image(494.636, 699.3235, "stage", "DefineShape_21");
		stage214.setOrigin(0, 0);
		stage214.scaleX = 0.8625;
		stage214.scaleY = 0.8471;
		stage214.setDepth(358247);

		// stage224
		const stage224 = this.add.image(517.5919, 704.9029, "stage", "DefineShape_22");
		stage224.setOrigin(0, 0);
		stage224.scaleX = 1.5225;
		stage224.scaleY = 1.5013;
		stage224.setDepth(362260);

		// stage215
		const stage215 = this.add.image(554.336, 712.9235, "stage", "DefineShape_21");
		stage215.setOrigin(0, 0);
		stage215.scaleX = 0.8625;
		stage215.scaleY = 0.8471;
		stage215.setDepth(365277);

		// stage216
		const stage216 = this.add.image(1025.8025, 586.6859, "stage", "DefineShape_21");
		stage216.setOrigin(0, 0);
		stage216.scaleX = 0.8924;
		stage216.scaleY = 0.8764;
		stage216.setDepth(302513);

		// stage2117
		const stage2117 = this.add.image(1025.8025, 586.6859, "stage", "DefineShape_21");
		stage2117.setOrigin(0, 0);
		stage2117.scaleX = 0.8924;
		stage2117.scaleY = 0.8764;
		stage2117.setDepth(302513);

		// stage217
		const stage217 = this.add.image(1049.5025, 592.3859, "stage", "DefineShape_21");
		stage217.setOrigin(0, 0);
		stage217.scaleX = 0.8924;
		stage217.scaleY = 0.8764;
		stage217.setDepth(305525);

		// stage218
		const stage218 = this.add.image(1067.5025, 615.814, "stage", "DefineShape_21");
		stage218.setOrigin(0, 0);
		stage218.scaleX = 0.8924;
		stage218.scaleY = 0.6124;
		stage218.setDepth(314534);

		// stage219
		const stage219 = this.add.image(1094.2025, 604.8716, "stage", "DefineShape_21");
		stage219.setOrigin(0, 0);
		stage219.scaleX = 0.8924;
		stage219.scaleY = 1.5916;
		stage219.setDepth(319547);

		// stage2111
		const stage2111 = this.add.image(1071.9, 654, "stage", "DefineShape_21");
		stage2111.setOrigin(0, 0);
		stage2111.scaleX = 1.4315;
		stage2111.scaleY = 1.4059;
		stage2111.setDepth(342536);

		// stage2113
		const stage2113 = this.add.image(975.3, 677.5, "stage", "DefineShape_21");
		stage2113.setOrigin(0, 0);
		stage2113.scaleX = 1.4315;
		stage2113.scaleY = 1.4059;
		stage2113.setDepth(354488);

		// stage2114
		const stage2114 = this.add.image(617.4, 720.5546, "stage", "DefineShape_21");
		stage2114.setOrigin(0, 0);
		stage2114.scaleX = 1.4315;
		stage2114.scaleY = 0.7765;
		stage2114.setDepth(368309);

		// stage2115
		const stage2115 = this.add.image(911.5943, 683.9, "stage", "DefineShape_21");
		stage2115.setOrigin(0, 0);
		stage2115.scaleX = 1.2576;
		stage2115.scaleY = 1.4059;
		stage2115.setDepth(357456);

		// stage2116
		const stage2116 = this.add.image(685.4, 699.7, "stage", "DefineShape_21");
		stage2116.setOrigin(0, 0);
		stage2116.scaleX = 1.4315;
		stage2116.scaleY = 1.4059;
		stage2116.setDepth(365343);

		// stage230
		const stage230 = this.add.image(823.4, 93.7, "stage", "DefineSprite_230");
		stage230.setOrigin(0, 0);
		stage230.setDepth(133435);

		// stage232
		const stage232 = this.add.image(706.5, 80.2, "stage", "DefineSprite_232");
		stage232.setOrigin(0, 0);
		stage232.setDepth(144391);

		// stage234
		const stage234 = this.add.image(757.8, 110.1, "stage", "DefineSprite_234");
		stage234.setOrigin(0, 0);
		stage234.setDepth(55378);

		// stage2342
		const stage2342 = this.add.image(644.7, 117.1, "stage", "DefineSprite_234");
		stage2342.setOrigin(0, 0);
		stage2342.setDepth(58322);

		// stage2343
		const stage2343 = this.add.image(689.8, 103, "stage", "DefineSprite_234");
		stage2343.setOrigin(0, 0);
		stage2343.setTint(0x989898);
		stage2343.setDepth(51344);

		// stage2344
		const stage2344 = this.add.image(651.1, 85.4, "stage", "DefineSprite_234");
		stage2344.setOrigin(0, 0);
		stage2344.setTint(0x989898);
		stage2344.setDepth(42325);

		// stage2345
		const stage2345 = this.add.image(722.6, 85.4, "stage", "DefineSprite_234");
		stage2345.setOrigin(0, 0);
		stage2345.setTint(0x989898);
		stage2345.setDepth(42361);

		// stage2346
		const stage2346 = this.add.image(787.9, 89.4, "stage", "DefineSprite_234");
		stage2346.setOrigin(0, 0);
		stage2346.setTint(0x989898);
		stage2346.setDepth(44393);

		// stage236
		const stage236 = this.add.image(801.8, 47.3, "stage", "DefineSprite_236");
		stage236.setOrigin(0, 0);
		stage236.setDepth(161426);

		// stage238
		const stage238 = this.add.image(533.8, 79.7, "stage", "DefineSprite_238");
		stage238.setOrigin(0, 0);
		stage238.setDepth(150343);

		// stage240
		const stage240 = this.add.image(701.5788, 506.0933, "stage", "DefineShape_240");
		stage240.setOrigin(0, 0);
		stage240.scaleX = 1.1164;
		stage240.scaleY = 1.0056;
		stage240.angle = 29.6384;
		stage240.setDepth(257352);

		// stage2402
		const stage2402 = this.add.image(673.2788, 492.8933, "stage", "DefineShape_240");
		stage2402.setOrigin(0, 0);
		stage2402.scaleX = 1.1164;
		stage2402.scaleY = 1.0056;
		stage2402.angle = 29.6384;
		stage2402.setDepth(251338);

		// stage2403
		const stage2403 = this.add.image(1188.4788, 439.1933, "stage", "DefineShape_240");
		stage2403.setOrigin(0, 0);
		stage2403.scaleX = 1.1164;
		stage2403.scaleY = 1.0056;
		stage2403.angle = 29.6384;
		stage2403.setDepth(224595);

		// stage2404
		const stage2404 = this.add.image(1140.7788, 453.9933, "stage", "DefineShape_240");
		stage2404.setOrigin(0, 0);
		stage2404.scaleX = 1.1164;
		stage2404.scaleY = 1.0056;
		stage2404.angle = 29.6384;
		stage2404.setDepth(231571);

		// stage2405
		const stage2405 = this.add.image(1016.3171, 315.7229, "stage", "DefineShape_240");
		stage2405.setOrigin(0, 0);
		stage2405.scaleX = 0.9174;
		stage2405.scaleY = 0.8264;
		stage2405.angle = 29.637;
		stage2405.setDepth(161509);

		// stage2406
		const stage2406 = this.add.image(977.1171, 327.9229, "stage", "DefineShape_240");
		stage2406.setOrigin(0, 0);
		stage2406.scaleX = 0.9174;
		stage2406.scaleY = 0.8264;
		stage2406.angle = 29.637;
		stage2406.setDepth(167489);

		// stage242
		const stage242 = this.add.image(296.4, 405.7, "stage", "DefineSprite_242");
		stage242.setOrigin(0, 0);
		stage242.setDepth(230167);

		// stage244
		const stage244 = this.add.image(251.4, 366.6, "stage", "DefineSprite_244");
		stage244.setOrigin(0, 0);
		stage244.setDepth(248161);

		// stage248
		const stage248 = this.add.image(337.3, 446.5, "stage", "DefineSprite_248");
		stage248.setOrigin(0, 0);
		stage248.setDepth(259306);

		// stage250
		const stage250 = this.add.image(394.2747, 555.0128, "stage", "DefineSprite_250");
		stage250.setOrigin(0, 0);
		stage250.scaleX = 0.9205;
		stage250.scaleY = 0.6756;
		stage250.angle = 6.0546;
		stage250.setDepth(314220);

		// stage2502
		const stage2502 = this.add.image(520.4131, 548.4, "stage", "DefineSprite_250");
		stage2502.setOrigin(0, 0);
		stage2502.scaleX = -0.5185;
		stage2502.scaleY = 0.6758;
		stage2502.setDepth(308244);

		// stage2503
		const stage2503 = this.add.image(694.2147, 572.0128, "stage", "DefineSprite_250");
		stage2503.setOrigin(0, 0);
		stage2503.scaleX = -1.0048;
		stage2503.scaleY = 0.6762;
		stage2503.angle = -5.5452;
		stage2503.setDepth(322321);

		// stage2504
		const stage2504 = this.add.image(547.9256, 589.4, "stage", "DefineSprite_250");
		stage2504.setOrigin(0, 0);
		stage2504.scaleX = 0.5665;
		stage2504.scaleY = 0.6758;
		stage2504.setDepth(328290);

		// stage2505
		const stage2505 = this.add.image(1047.6256, 567.7, "stage", "DefineSprite_250");
		stage2505.setOrigin(0, 0);
		stage2505.scaleX = 0.5665;
		stage2505.scaleY = 0.6758;
		stage2505.setDepth(317540);

		// stageBookblue
		const stageBookblue = this.add.sprite(0, 0, "stageprops", "stageprops/bookblue0001");
		stageBookblue.setOrigin(0, 0);
		stageBookblue.setDepth(140182);

		// stage269
		const stage269 = this.add.image(335.7, 247.5, "stage", "DefineSprite_269");
		stage269.setOrigin(0, 0);
		stage269.setDepth(145171);

		// stagePuffle
		const stagePuffle = this.add.image(330.0108, 189.808, "stage", "stagePuffleIdle0001");
		stagePuffle.setOrigin(0, 0);
		stagePuffle.scaleX = 0.3886;
		stagePuffle.scaleY = 0.3886;
		stagePuffle.setDepth(94175);

		// stagePuffle2
		const stagePuffle2 = this.add.sprite(335.3891, 196.6444, "stage", "stagePuffle2Idle0001");
		stagePuffle2.setOrigin(0, 0);
		stagePuffle2.scaleX = 0.3886;
		stagePuffle2.scaleY = 0.3886;
		stagePuffle2.setDepth(94175);

		// stagePuffle2Cover
		const stagePuffle2Cover = this.add.image(333.8696, 204.1399, "stage", "stagePuffle2CoverIdle0001");
		stagePuffle2Cover.setOrigin(0, 0);
		stagePuffle2Cover.scaleX = 0.3886;
		stagePuffle2Cover.scaleY = 0.3886;
		stagePuffle2Cover.setDepth(94175);

		// stagePuffleClip
		const stagePuffleClip = this.add.sprite(0, 0, "stageprops", "stageprops/puffle0001");
		stagePuffleClip.setOrigin(0, 0);
		stagePuffleClip.visible = false;
		stagePuffleClip.setDepth(94175);

		// stage304
		const stage304 = this.add.image(672.0602, 328.8345, "stage", "DefineSprite_304");
		stage304.setOrigin(0, 0);
		stage304.scaleX = 0.9064;
		stage304.scaleY = 1.4623;
		stage304.setDepth(225399);

		// stage306
		const stage306 = this.add.image(498.2452, 209.8963, "stage", "DefineSprite_306");
		stage306.setOrigin(0, 0);
		stage306.setDepth(152273);

		// stage308
		const stage308 = this.add.image(554.7262, 280.9325, "stage", "DefineSprite_308");
		stage308.setOrigin(0, 0);
		stage308.setDepth(173283);

		// stageBookgreen
		const stageBookgreen = this.add.sprite(0, 0, "stageprops", "stageprops/bookgreen0001");
		stageBookgreen.setOrigin(0, 0);
		stageBookgreen.setDepth(174164);

		// stageSun
		const stageSun = this.add.sprite(0, 0, "stageprops", "stageprops/sun0001");
		stageSun.setOrigin(0, 0);
		stageSun.setDepth(4447);

		// stageStereo
		const stageStereo = this.add.image(546.7227, 145.9536, "stage", "stageStereoIdle0001");
		stageStereo.setOrigin(0, 0);
		stageStereo.scaleX = 1.1547;
		stageStereo.scaleY = 1.1547;
		stageStereo.setDepth(73273);

		// stageStereoOn
		const stageStereoOn = this.add.sprite(0, 0, "stageprops", "stageprops/stereo0001");
		stageStereoOn.setOrigin(0, 0);
		stageStereoOn.visible = false;
		stageStereoOn.setDepth(73273);

		// stage361
		const stage361 = this.add.sprite(481.9397, 251.9415, "stage", "DefineSprite_361/DefineSprite_361_0001");
		stage361.setOrigin(0, 0);
		stage361.scaleX = 0.6278;
		stage361.angle = 13.8743;
		stage361.setDepth(191264);

		// stage352
		const stage352 = this.add.image(530.0929, 318.2398, "stage", "Shape_351");
		stage352.setOrigin(0, 0);
		stage352.scaleX = 0.2822;
		stage352.scaleY = 0.7112;
		stage352.angle = 13.8743;
		stage352.alpha = 0.001;
		stage352.setDepth(191264);

		// stageTreefall
		const stageTreefall = this.add.sprite(0, 0, "stageprops", "stageprops/treefall0001");
		stageTreefall.setOrigin(0, 0);
		stageTreefall.setDepth(273393);

		// stage376
		const stage376 = this.add.image(1021.1, 262.9097, "stage", "DefineSprite_376");
		stage376.setOrigin(0, 0);
		stage376.scaleX = 0.9697;
		stage376.scaleY = 1.2589;
		stage376.setDepth(152573);

		// stage378
		const stage378 = this.add.image(1103.4445, 47.8215, "stage", "DefineSprite_378");
		stage378.setOrigin(0, 0);
		stage378.scaleX = 0.9935;
		stage378.scaleY = 1.3008;
		stage378.setDepth(114588);

		// stage2407
		const stage2407 = this.add.image(1176.9788, 486.3933, "stage", "DefineShape_240");
		stage2407.setOrigin(0, 0);
		stage2407.scaleX = 1.1164;
		stage2407.scaleY = 1.0056;
		stage2407.angle = 29.6384;
		stage2407.setDepth(248590);

		// stageUnicorninside
		const stageUnicorninside = this.add.sprite(0, 0, "stageprops", "stageprops/unicorn0001");
		stageUnicorninside.setOrigin(0, 0);
		stageUnicorninside.setDepth(204538);

		// stage2506
		const stage2506 = this.add.image(1072.4147, 565.7128, "stage", "DefineSprite_250");
		stage2506.setOrigin(0, 0);
		stage2506.scaleX = -1.0048;
		stage2506.scaleY = 0.6762;
		stage2506.angle = -5.5452;
		stage2506.setDepth(319510);

		// stageTrunkMcStates
		const stageTrunkMcStates = this.add.sprite(0, 0, "stageprops", "stageprops/trunk0001");
		stageTrunkMcStates.setOrigin(0, 0);
		stageTrunkMcStates.setDepth(301635);

		// stageCostumeBtn
		const stageCostumeBtn = this.add.image(1262.3, 538.9, "stage", "Shape_410");
		stageCostumeBtn.setOrigin(0, 0);
		stageCostumeBtn.alpha = 0.001;
		stageCostumeBtn.setDepth(301635);

		// stageSwitchbox
		const stageSwitchbox = this.add.image(0, 0, "stageprops", "stageprops/switchbox0001");
		stageSwitchbox.setOrigin(0, 0);
		stageSwitchbox.setDepth(427379);

		// stageSwitch0
		const stageSwitch0 = this.add.sprite(0, 0, "stageprops", "stageprops/switch00001");
		stageSwitch0.setOrigin(0, 0);
		stageSwitch0.setDepth(427379);

		// stageSwitch1
		const stageSwitch1 = this.add.sprite(0, 0, "stageprops", "stageprops/switch10001");
		stageSwitch1.setOrigin(0, 0);
		stageSwitch1.setDepth(427379);

		// stageSwitch2
		const stageSwitch2 = this.add.sprite(0, 0, "stageprops", "stageprops/switch20001");
		stageSwitch2.setOrigin(0, 0);
		stageSwitch2.setDepth(427379);

		// stageSwitch3
		const stageSwitch3 = this.add.sprite(0, 0, "stageprops", "stageprops/switch30001");
		stageSwitch3.setOrigin(0, 0);
		stageSwitch3.setDepth(427379);

		// stageSwitch4
		const stageSwitch4 = this.add.sprite(0, 0, "stageprops", "stageprops/switch40001");
		stageSwitch4.setOrigin(0, 0);
		stageSwitch4.setDepth(427379);

		// stageSwitch5
		const stageSwitch5 = this.add.sprite(0, 0, "stageprops", "stageprops/switch50001");
		stageSwitch5.setOrigin(0, 0);
		stageSwitch5.setDepth(427379);

		// stageSwitch6
		const stageSwitch6 = this.add.sprite(0, 0, "stageprops", "stageprops/switch60001");
		stageSwitch6.setOrigin(0, 0);
		stageSwitch6.setDepth(427379);

		// stageSwitch7
		const stageSwitch7 = this.add.sprite(0, 0, "stageprops", "stageprops/switch70001");
		stageSwitch7.setOrigin(0, 0);
		stageSwitch7.setDepth(427379);

		// stageSwitchClip1438
		const stageSwitchClip1438 = this.add.image(708.0955, 787.446, "stage", "Shape_437");
		stageSwitchClip1438.setOrigin(0, 0);
		stageSwitchClip1438.scaleX = -0.1309;
		stageSwitchClip1438.scaleY = 0.1918;
		stageSwitchClip1438.angle = 11.6064;
		stageSwitchClip1438.alpha = 0.001;
		stageSwitchClip1438.setDepth(427379);

		// stageSwitchClip7441
		const stageSwitchClip7441 = this.add.image(839.383, 746.1254, "stage", "Shape_437");
		stageSwitchClip7441.setOrigin(0, 0);
		stageSwitchClip7441.scaleX = -0.2709;
		stageSwitchClip7441.scaleY = 0.2858;
		stageSwitchClip7441.angle = -31.8299;
		stageSwitchClip7441.alpha = 0.001;
		stageSwitchClip7441.setDepth(427379);

		// stageSwitchClip2448
		const stageSwitchClip2448 = this.add.image(710.3404, 773.8241, "stage", "Shape_437");
		stageSwitchClip2448.setOrigin(0, 0);
		stageSwitchClip2448.scaleX = -0.2013;
		stageSwitchClip2448.scaleY = 0.1097;
		stageSwitchClip2448.angle = -84.8035;
		stageSwitchClip2448.alpha = 0.001;
		stageSwitchClip2448.setDepth(427379);

		// stageSwitchClip3454
		const stageSwitchClip3454 = this.add.image(755.7699, 798.7279, "stage", "Shape_437");
		stageSwitchClip3454.setOrigin(0, 0);
		stageSwitchClip3454.scaleX = -0.206;
		stageSwitchClip3454.scaleY = 0.1238;
		stageSwitchClip3454.angle = 2.1932;
		stageSwitchClip3454.alpha = 0.001;
		stageSwitchClip3454.setDepth(427379);

		// stageSwitchClip4460
		const stageSwitchClip4460 = this.add.image(786.6699, 774.5936, "stage", "Shape_437");
		stageSwitchClip4460.setOrigin(0, 0);
		stageSwitchClip4460.scaleX = -0.2139;
		stageSwitchClip4460.scaleY = 0.1182;
		stageSwitchClip4460.angle = -12.0825;
		stageSwitchClip4460.alpha = 0.001;
		stageSwitchClip4460.setDepth(427379);

		// stageSwitchClip6469
		const stageSwitchClip6469 = this.add.image(822.5597, 780.1947, "stage", "Shape_437");
		stageSwitchClip6469.setOrigin(0, 0);
		stageSwitchClip6469.scaleX = -0.1117;
		stageSwitchClip6469.scaleY = 0.1961;
		stageSwitchClip6469.angle = -38.9849;
		stageSwitchClip6469.alpha = 0.001;
		stageSwitchClip6469.setDepth(427379);

		// stageSwitchClip5473
		const stageSwitchClip5473 = this.add.image(791.7353, 789.0547, "stage", "Shape_437");
		stageSwitchClip5473.setOrigin(0, 0);
		stageSwitchClip5473.scaleX = 0.128;
		stageSwitchClip5473.scaleY = 0.1831;
		stageSwitchClip5473.angle = -11.0694;
		stageSwitchClip5473.alpha = 0.001;
		stageSwitchClip5473.setDepth(427379);

		// stageSwitchClip0477
		const stageSwitchClip0477 = this.add.image(687.0191, 784.8777, "stage", "Shape_437");
		stageSwitchClip0477.setOrigin(0, 0);
		stageSwitchClip0477.scaleX = -0.14;
		stageSwitchClip0477.scaleY = 0.2139;
		stageSwitchClip0477.angle = 19.8654;
		stageSwitchClip0477.alpha = 0.001;
		stageSwitchClip0477.setDepth(427379);

		// stageStorybookBtn
		const stageStorybookBtn = this.add.image(1397.9, 689.5, "stage", "Shape_481");
		stageStorybookBtn.setOrigin(0, 0);
		stageStorybookBtn.alpha = 0.001;
		stageStorybookBtn.setDepth(FOREGROUND_DEPTH);

		// stageStorybookBtnUp
		const stageStorybookBtnUp = this.add.image(1401.1, 689.5, "stage", "Shape_480");
		stageStorybookBtnUp.setOrigin(0, 0);
		stageStorybookBtnUp.setDepth(FOREGROUND_DEPTH);

		// stageStorybookBtnDownOver
		const stageStorybookBtnDownOver = this.add.image(1397.9, 689.5, "stage", "Shape_481");
		stageStorybookBtnDownOver.setOrigin(0, 0);
		stageStorybookBtnDownOver.visible = false;
		stageStorybookBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// stageCostumeBtn2
		const stageCostumeBtn2 = this.add.zone(1426.65, 883.25, 152.9, 115.3);
		stageCostumeBtn2.setDepth(FOREGROUND_DEPTH);

		// stageCostumeBtn2Up
		const stageCostumeBtn2Up = this.add.image(1391.1, 825.6, "stage", "Shape_483");
		stageCostumeBtn2Up.setOrigin(0, 0);
		stageCostumeBtn2Up.setDepth(FOREGROUND_DEPTH);

		// stageCostumeBtn2DownOver
		const stageCostumeBtn2DownOver = this.add.image(1350.2, 825.6, "stage", "Shape_485");
		stageCostumeBtn2DownOver.setOrigin(0, 0);
		stageCostumeBtn2DownOver.visible = false;
		stageCostumeBtn2DownOver.setDepth(FOREGROUND_DEPTH);

		// stageCostumeBtn2Up2
		const stageCostumeBtn2Up2 = this.add.image(1409.7, 841.5, "stage", "Shape_484");
		stageCostumeBtn2Up2.setOrigin(0, 0);
		stageCostumeBtn2Up2.setDepth(FOREGROUND_DEPTH);

		// stageCostumeBtn2DownOver2
		const stageCostumeBtn2DownOver2 = this.add.image(1415.9, 837.6, "stage", "Shape_486");
		stageCostumeBtn2DownOver2.setOrigin(0, 0);
		stageCostumeBtn2DownOver2.visible = false;
		stageCostumeBtn2DownOver2.setDepth(FOREGROUND_DEPTH);

		// stageScriptBtn
		const stageScriptBtn = this.add.image(1397, 503.9, "stage", "Shape_500");
		stageScriptBtn.setOrigin(0, 0);
		stageScriptBtn.alpha = 0.001;
		stageScriptBtn.setDepth(FOREGROUND_DEPTH);

		// stageScriptBtnUp
		const stageScriptBtnUp = this.add.image(1401.1, 567.2, "stage", "Shape_498");
		stageScriptBtnUp.setOrigin(0, 0);
		stageScriptBtnUp.setDepth(FOREGROUND_DEPTH);

		// stageScriptBtnDownOver
		const stageScriptBtnDownOver = this.add.image(1397, 503.9, "stage", "Shape_500");
		stageScriptBtnDownOver.setOrigin(0, 0);
		stageScriptBtnDownOver.visible = false;
		stageScriptBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// stageScriptBtnUp2
		const stageScriptBtnUp2 = this.add.image(1420.5, 592.3, "stage", "Shape_499");
		stageScriptBtnUp2.setOrigin(0, 0);
		stageScriptBtnUp2.setDepth(FOREGROUND_DEPTH);

		// stageWalkingTrigger
		const stageWalkingTrigger = this.add.image(748, 455.8, "stage_walking_trigger");
		stageWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 748, 455.8, "stage_walking_trigger");

		// stagePlazaExit
		const stagePlazaExit = this.add.image(74.2, 590.1, "stage", "DefineSprite_511");
		stagePlazaExit.setOrigin(0, 0);
		stagePlazaExit.alpha = 0.001;
		this.triggers.push([stagePlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 840, 500);
		}]);

		// stageCostumeTrigger
		const stageCostumeTrigger = this.add.image(1238, 561.5, "stage", "DefineSprite_513");
		stageCostumeTrigger.setOrigin(0, 0);
		stageCostumeTrigger.alpha = 0.001;
		this.triggers.push([stageCostumeTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_COSTUME);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBackground2Idle",
			"phaserAnimationKey": "stageBackground2IdlePlay",
			"textureKey": "stage",
			"framePrefix": "stageBackground2Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBackground3Idle",
			"phaserAnimationKey": "stageBackground3IdlePlay",
			"textureKey": "stage",
			"framePrefix": "stageBackground3Idle",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBackground4Idle",
			"phaserAnimationKey": "stageBackground4IdlePlay",
			"textureKey": "stage",
			"framePrefix": "stageBackground4Idle",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBackground5Idle",
			"phaserAnimationKey": "stageBackground5IdlePlay",
			"textureKey": "stage",
			"framePrefix": "stageBackground5Idle",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stagePuffle2Idle",
			"phaserAnimationKey": "stagePuffle2IdlePlay",
			"textureKey": "stage",
			"framePrefix": "stagePuffle2Idle",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageTrunkOpen",
			"phaserAnimationKey": "stageTrunkOpenPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/trunk",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageTrunkClose",
			"phaserAnimationKey": "stageTrunkClosePlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/trunk",
			"frames": [...Array.from({ length: 15 }, (_, i) => String(i + 18).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSunRise",
			"phaserAnimationKey": "stageSunRisePlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/sun",
			"frames": Array.from({ length: 36 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSunSet",
			"phaserAnimationKey": "stageSunSetPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/sun",
			"frames": [...Array.from({ length: 13 }, (_, i) => String(i + 38).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageTreefallFall",
			"phaserAnimationKey": "stageTreefallFallPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/treefall",
			"frames": Array.from({ length: 22 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageTreefallReset",
			"phaserAnimationKey": "stageTreefallResetPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/treefall",
			"frames": ["0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBookgreenFall",
			"phaserAnimationKey": "stageBookgreenFallPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/bookgreen",
			"frames": Array.from({ length: 42 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBookgreenReset",
			"phaserAnimationKey": "stageBookgreenResetPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/bookgreen",
			"frames": ["0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBookblueOpen",
			"phaserAnimationKey": "stageBookblueOpenPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/bookblue",
			"frames": Array.from({ length: 88 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageBookblueReset",
			"phaserAnimationKey": "stageBookblueResetPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/bookblue",
			"frames": ["0090", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageUnicornFly",
			"phaserAnimationKey": "stageUnicornFlyPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/unicorn",
			"frames": [...Array.from({ length: 115 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stagePuffleJump",
			"phaserAnimationKey": "stagePuffleJumpPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/puffle",
			"frames": Array.from({ length: 94 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageStereoOn",
			"phaserAnimationKey": "stageStereoOnPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/stereo",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageFishSwim",
			"phaserAnimationKey": "stageFishSwimPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/fish",
			"frames": Array.from({ length: 155 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch0Press",
			"phaserAnimationKey": "stageSwitch0PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch0",
			"frames": [...Array.from({ length: 17 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch1Press",
			"phaserAnimationKey": "stageSwitch1PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch1",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch2Press",
			"phaserAnimationKey": "stageSwitch2PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch2",
			"frames": [...Array.from({ length: 75 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch3Press",
			"phaserAnimationKey": "stageSwitch3PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch3",
			"frames": [...Array.from({ length: 11 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch4Press",
			"phaserAnimationKey": "stageSwitch4PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch4",
			"frames": [...Array.from({ length: 38 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch5Press",
			"phaserAnimationKey": "stageSwitch5PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch5",
			"frames": [...Array.from({ length: 12 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch6Press",
			"phaserAnimationKey": "stageSwitch6PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch6",
			"frames": [...Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "stageSwitch7Press",
			"phaserAnimationKey": "stageSwitch7PressPlay",
			"textureKey": "stageprops",
			"framePrefix": "stageprops/switch7",
			"frames": [...Array.from({ length: 12 }, (_, i) => String(i + 2).padStart(4, "0")), "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		stageBackground2.play("stageBackground2IdlePlay");
		stageBackground3.play("stageBackground3IdlePlay");
		stageBackground4.play("stageBackground4IdlePlay");
		stageBackground5.play("stageBackground5IdlePlay");
		stagePuffle2.play("stagePuffle2IdlePlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		stagePlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stage352.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageCostumeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip1438.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip7441.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip2448.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip3454.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip4460.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip6469.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip5473.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageSwitchClip0477.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageStorybookBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stageCostumeBtn2.setInteractive({ useHandCursor: true });
		stageScriptBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		stagePlazaBtn.on("pointerover", () => {
			stagePlazaBtnUp.visible = false;
			stagePlazaBtnDownOver.visible = true;
		});

		stagePlazaBtn.on("pointerout", () => {
			stagePlazaBtnUp.visible = true;
			stagePlazaBtnDownOver.visible = false;
		});

		stageStorybookBtn.on("pointerover", () => {
			stageStorybookBtnUp.visible = false;
			stageStorybookBtnDownOver.visible = true;
		});

		stageStorybookBtn.on("pointerout", () => {
			stageStorybookBtnUp.visible = true;
			stageStorybookBtnDownOver.visible = false;
		});

		stageCostumeBtn2.on("pointerover", () => {
			stageCostumeBtn2Up.visible = false;
			stageCostumeBtn2Up2.visible = false;
			stageCostumeBtn2DownOver.visible = true;
			stageCostumeBtn2DownOver2.visible = true;
		});

		stageCostumeBtn2.on("pointerout", () => {
			stageCostumeBtn2Up.visible = true;
			stageCostumeBtn2Up2.visible = true;
			stageCostumeBtn2DownOver.visible = false;
			stageCostumeBtn2DownOver2.visible = false;
		});

		stageScriptBtn.on("pointerover", () => {
			stageScriptBtnUp.visible = false;
			stageScriptBtnUp2.visible = false;
			stageScriptBtnDownOver.visible = true;
		});

		stageScriptBtn.on("pointerout", () => {
			stageScriptBtnUp.visible = true;
			stageScriptBtnUp2.visible = true;
			stageScriptBtnDownOver.visible = false;
		});

		stagePlazaBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(160, 650);
		});

		stageCostumeBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1300, 660);
		});

		stageCostumeBtn2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COSTUME);
		});

		stageScriptBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_SCRIPT);
		});

		stageStorybookBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FAIRY_FABLES);
		});
		stageCostumeBtn.on("pointerover", () => {
			stageTrunkMcStates.play("stageTrunkOpenPlay");
		});
		stageCostumeBtn.on("pointerout", () => {
			stageTrunkMcStates.play("stageTrunkClosePlay");
		});
		const pressedSwitches = new Set();
		[
			stageSwitchClip0477, stageSwitchClip1438, stageSwitchClip2448, stageSwitchClip3454,
			stageSwitchClip4460, stageSwitchClip5473, stageSwitchClip6469, stageSwitchClip7441
		].forEach((switchClip, number) => {
			switchClip.on("pointerup", () => {
				pressStageSwitch(pressedSwitches, number);
			});
		});

		stageSwitchClip0477.on("pointerup", () => {
			stageSwitch0.play("stageSwitch0PressPlay");
			toggleStageFish([{ still: stageFish193, swim: stageFishSwim }, { still: stageFish2193, swim: stageFish2Swim }]);
		});
		stageSwitchClip1438.on("pointerup", () => {
			stageSwitch1.play("stageSwitch1PressPlay");
			stageStereo.visible = false;
			stageStereoOn.visible = true;
			stageStereoOn.play("stageStereoOnPlay", true);
		});
		stageSwitchClip2448.on("pointerup", () => {
			stageSwitch2.play("stageSwitch2PressPlay");
			playStageClip(stageSun, { "stageprops/sun0001": "stageSunRisePlay", "stageprops/sun0037": "stageSunSetPlay" });
		});
		stageSwitchClip3454.on("pointerup", () => {
			stageSwitch3.play("stageSwitch3PressPlay");
			playStageClip(stageTreefall, { "stageprops/treefall0001": "stageTreefallFallPlay", "stageprops/treefall0023": "stageTreefallResetPlay" });
		});
		stageSwitchClip4460.on("pointerup", () => {
			stageSwitch4.play("stageSwitch4PressPlay");
			playStageClip(stageUnicorninside, { "stageprops/unicorn0001": "stageUnicornFlyPlay" });
		});
		stageSwitchClip5473.on("pointerup", () => {
			stageSwitch5.play("stageSwitch5PressPlay");
			playStageClip(stageBookgreen, { "stageprops/bookgreen0001": "stageBookgreenFallPlay", "stageprops/bookgreen0043": "stageBookgreenResetPlay" });
		});
		stageSwitchClip6469.on("pointerup", () => {
			stageSwitch6.play("stageSwitch6PressPlay");
			playStageClip(stageBookblue, { "stageprops/bookblue0001": "stageBookblueOpenPlay", "stageprops/bookblue0089": "stageBookblueResetPlay" });
		});
		stageSwitchClip7441.on("pointerup", () => {
			stageSwitch7.play("stageSwitch7PressPlay");
			playStagePuffle(stagePuffleClip, [stagePuffle, stagePuffle2, stagePuffle2Cover]);
		});
		// All interactive events end here

		super.createContent(240, 660);
	}
}
