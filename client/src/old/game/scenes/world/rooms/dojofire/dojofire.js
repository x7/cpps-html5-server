import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_DOJO_HIDEOUT, SCENE_ROOM_FIRE_DOJO, SCENE_CLOSEUP_FIRE_INSTRUCTIONS, SCENE_CLOSEUP_FIRE_LEGEND, SCENE_INTERFACE_NINJA_PROGRESS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';
import { onFireWaddle, setupFireMats } from "./dojofireHelper.js";
import { FIRE_BOTTOM_LEFT_MAT, FIRE_BOTTOM_RIGHT_MAT, FIRE_TOP_LEFT_MAT, FIRE_TOP_RIGHT_MAT } from "../../../../../../shared/game/scenes/waddle/waddleIds.js";

export class FireDojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_FIRE_DOJO, "Fire Dojo");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojofire",
			paths: ["assets/world/rooms/dojofire/dojofire.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojofire_walking_trigger",
			paths: ["assets/world/rooms/dojofire/dojofire_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojofire_sound_152",
			paths: ["assets/world/rooms/dojofire/dojofire_sound_152.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojofire_sound_153",
			paths: ["assets/world/rooms/dojofire/dojofire_sound_153.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojofire_music",
			paths: ["assets/world/rooms/dojofire/dojofire_music.mp3"]
		});
	}

	createContent() {
		// dojofireDistant
		const dojofireDistant = this.add.image(-21.5, -20, "dojofire", "DefineSprite_18");
		dojofireDistant.setOrigin(0, 0);

		// dojofireBackground33
		const dojofireBackground33 = this.add.sprite(1291.4, 63.4, "dojofire", "DefineSprite_33/DefineSprite_33_0001");
		dojofireBackground33.setOrigin(0, 0);

		// dojofireBackground34
		const dojofireBackground34 = this.add.sprite(235.8, 67.4, "dojofire", "DefineSprite_34/DefineSprite_34_0001");
		dojofireBackground34.setOrigin(0, 0);
		dojofireBackground34.scaleX = -1.0015;
		dojofireBackground34.scaleY = 1.0013;

		// dojofireBackground37
		const dojofireBackground37 = this.add.sprite(198.5, 456.6, "dojofire", "dojofireBackground37Idle0001");
		dojofireBackground37.setOrigin(0, 0);
		dojofireBackground37.setScale(4);

		// dojofireBackground55
		const dojofireBackground55 = this.add.image(-20, 35.7, "dojofire", "DefineSprite_55");
		dojofireBackground55.setOrigin(0, 0);

		// dojofirePosterBtn
		const dojofirePosterBtn = this.add.image(278, 275.8, "dojofire", "Shape_58");
		dojofirePosterBtn.setOrigin(0, 0);
		dojofirePosterBtn.alpha = 0.001;

		// dojofirePosterBtnDownOver
		const dojofirePosterBtnDownOver = this.add.image(276.6, 276.6, "dojofire", "Shape_57");
		dojofirePosterBtnDownOver.setOrigin(0, 0);
		dojofirePosterBtnDownOver.visible = false;

		// dojofirePosterBtnDownOverUp
		const dojofirePosterBtnDownOverUp = this.add.image(279.6, 279.6, "dojofire", "Shape_56");
		dojofirePosterBtnDownOverUp.setOrigin(0, 0);

		// dojofirePoster0160
		const dojofirePoster0160 = this.add.image(289, 296, "dojofire", "Shape_60");
		dojofirePoster0160.setOrigin(0, 0);

		// dojofirePoster0161
		const dojofirePoster0161 = this.add.image(333.5, 309.2, "dojofire", "Shape_61");
		dojofirePoster0161.setOrigin(0, 0);

		// dojofirePosterBtn2
		const dojofirePosterBtn2 = this.add.image(1065.5, 280.9, "dojofire", "Shape_69");
		dojofirePosterBtn2.setOrigin(0, 0);
		dojofirePosterBtn2.alpha = 0.001;

		// dojofirePosterBtn2DownOver
		const dojofirePosterBtn2DownOver = this.add.image(1064.3, 282, "dojofire", "Shape_68");
		dojofirePosterBtn2DownOver.setOrigin(0, 0);
		dojofirePosterBtn2DownOver.visible = false;

		// dojofirePosterBtn2DownOverUp
		const dojofirePosterBtn2DownOverUp = this.add.image(1067.3, 285, "dojofire", "Shape_67");
		dojofirePosterBtn2DownOverUp.setOrigin(0, 0);

		// dojofirePoster0271
		const dojofirePoster0271 = this.add.image(1077.4, 300.9, "dojofire", "Shape_71");
		dojofirePoster0271.setOrigin(0, 0);

		// dojofirePoster0272
		const dojofirePoster0272 = this.add.image(1105.2, 313.7, "dojofire", "Shape_72");
		dojofirePoster0272.setOrigin(0, 0);

		// dojofireBackground78
		const dojofireBackground78 = this.add.image(1008, 236, "dojofire", "DefineSprite_78");
		dojofireBackground78.setOrigin(0, 0);

		// dojofireGameBtn
		const dojofireGameBtn = this.add.image(301.8, 465.5, "dojofire", "Shape_96");
		dojofireGameBtn.setOrigin(0, 0);
		dojofireGameBtn.alpha = 0.001;
		dojofireGameBtn.setDepth(217237);

		// dojofireGameBtnStates
		const dojofireGameBtnStates = this.add.sprite(300, 464, "dojofire", "dojofireGameBtnStates0001");
		dojofireGameBtnStates.setOrigin(0, 0);
		dojofireGameBtnStates.setDepth(217237);

		// dojofireGameBtn2
		const dojofireGameBtn2 = this.add.image(1214.9, 465.7, "dojofire", "Shape_96");
		dojofireGameBtn2.setOrigin(0, 0);
		dojofireGameBtn2.scaleX = -1;
		dojofireGameBtn2.alpha = 0.001;
		dojofireGameBtn2.setDepth(217520);

		// dojofireGameBtn2States
		const dojofireGameBtn2States = this.add.sprite(866, 464, "dojofire", "dojofireGameBtn2States0001");
		dojofireGameBtn2States.setOrigin(0, 0);
		dojofireGameBtn2States.setDepth(217520);

		// dojofireGameBtn3
		const dojofireGameBtn3 = this.add.image(281.2, 677.5, "dojofire", "Shape_106");
		dojofireGameBtn3.setOrigin(0, 0);
		dojofireGameBtn3.alpha = 0.001;
		dojofireGameBtn3.setDepth(325231);

		// dojofireGameBtn3States
		const dojofireGameBtn3States = this.add.sprite(279, 676, "dojofire", "dojofireGameBtn3States0001");
		dojofireGameBtn3States.setOrigin(0, 0);
		dojofireGameBtn3States.setDepth(325231);

		// dojofireGameBtn4
		const dojofireGameBtn4 = this.add.image(871.2, 677.5, "dojofire", "Shape_111");
		dojofireGameBtn4.setOrigin(0, 0);
		dojofireGameBtn4.alpha = 0.001;
		dojofireGameBtn4.setDepth(325526);

		// dojofireGameBtn4States
		const dojofireGameBtn4States = this.add.sprite(869, 676, "dojofire", "dojofireGameBtn4States0001");
		dojofireGameBtn4States.setOrigin(0, 0);
		dojofireGameBtn4States.setDepth(325526);

		// dojofire115
		const dojofire115 = this.add.image(580.2, 225.1, "dojofire", "DefineSprite_115");
		dojofire115.setOrigin(0, 0);
		dojofire115.setDepth(122307);

		// dojofire128
		const dojofire128 = this.add.image(596.8, 123.6, "dojofire", "DefineSprite_128");
		dojofire128.setOrigin(0, 0);
		dojofire128.visible = false;
		dojofire128.setDepth(122307);

		// dojofire128118
		const dojofire128118 = this.add.sprite(596.8, 231.9, "dojofire", "DefineSprite_118/DefineSprite_118_0001");
		dojofire128118.setOrigin(0, 0);
		dojofire128118.setTint(0xffa500);
		dojofire128118.setDepth(122307);

		// dojofire128124
		const dojofire128124 = this.add.sprite(598.5598, 123.6, "dojofire", "DefineSprite_124/DefineSprite_124_0001");
		dojofire128124.setOrigin(0, 0);
		dojofire128124.setTint(0xff5a33);
		dojofire128124.setDepth(122307);

		// dojofire128127
		const dojofire128127 = this.add.sprite(599.4875, 206.25, "dojofire", "DefineSprite_127/DefineSprite_127_0001");
		dojofire128127.setOrigin(0, 0);
		dojofire128127.setTint(0xffb200);
		dojofire128127.setDepth(122307);

		// dojofire130
		const dojofire130 = this.add.image(588.6, 236, "dojofire", "DefineSprite_130");
		dojofire130.setOrigin(0, 0);
		dojofire130.setDepth(122307);

		// dojofire136
		const dojofire136 = this.add.image(867.3, 176.4, "dojofire", "DefineSprite_136");
		dojofire136.setOrigin(0, 0);
		dojofire136.setDepth(121453);

		// dojofireSensei
		const dojofireSensei = this.add.sprite(636.2, 54, "dojofire", "DefineSprite_171/DefineSprite_171_0001");
		dojofireSensei.setOrigin(0, 0);
		dojofireSensei.visible = false;
		dojofireSensei.visible = false;
		dojofireSensei.setDepth(113378);

		// dojofireSenseiAnim
		const dojofireSenseiAnim = this.add.sprite(636, 58, "dojofire", "dojofireSenseiAnim0001");
		dojofireSenseiAnim.setOrigin(0, 0);
		dojofireSenseiAnim.setDepth(113378);

		// dojofireSensei140
		const dojofireSensei140 = this.add.image(636.2, 57.7, "dojofire", "DefineSprite_140");
		dojofireSensei140.setOrigin(0, 0);
		dojofireSensei140.visible = false;
		dojofireSensei140.setDepth(113378);

		// dojofireSensei146
		const dojofireSensei146 = this.add.image(690.0634, 64.6817, "dojofire", "DefineSprite_146");
		dojofireSensei146.setOrigin(0, 0);
		dojofireSensei146.visible = false;
		dojofireSensei146.setDepth(113378);

		// dojofireSensei151
		const dojofireSensei151 = this.add.image(732.6, 235.8, "dojofire", "DefineSprite_151");
		dojofireSensei151.setOrigin(0, 0);
		dojofireSensei151.visible = false;
		dojofireSensei151.visible = false;
		dojofireSensei151.setDepth(113378);

		// dojofireSensei155
		const dojofireSensei155 = this.add.image(726.9, 221.6, "dojofire", "DefineSprite_155");
		dojofireSensei155.setOrigin(0, 0);
		dojofireSensei155.visible = false;
		dojofireSensei155.visible = false;
		dojofireSensei155.setDepth(113378);

		// dojofireSensei157
		const dojofireSensei157 = this.add.image(715.6, 188.8, "dojofire", "DefineSprite_157");
		dojofireSensei157.setOrigin(0, 0);
		dojofireSensei157.visible = false;
		dojofireSensei157.visible = false;
		dojofireSensei157.setDepth(113378);

		// dojofireSensei162
		const dojofireSensei162 = this.add.image(716.0038, 174.8, "dojofire", "DefineSprite_162");
		dojofireSensei162.setOrigin(0, 0);
		dojofireSensei162.visible = false;
		dojofireSensei162.visible = false;
		dojofireSensei162.setDepth(113378);

		// dojofireSensei164
		const dojofireSensei164 = this.add.image(711.9, 167.4, "dojofire", "DefineSprite_164");
		dojofireSensei164.setOrigin(0, 0);
		dojofireSensei164.visible = false;
		dojofireSensei164.visible = false;
		dojofireSensei164.setDepth(113378);

		// dojofireSensei166
		const dojofireSensei166 = this.add.image(720.1, 160.6, "dojofire", "DefineSprite_166");
		dojofireSensei166.setOrigin(0, 0);
		dojofireSensei166.visible = false;
		dojofireSensei166.visible = false;
		dojofireSensei166.setDepth(113378);

		// dojofireSensei168
		const dojofireSensei168 = this.add.image(726.3, 162.6, "dojofire", "DefineSprite_168");
		dojofireSensei168.setOrigin(0, 0);
		dojofireSensei168.visible = false;
		dojofireSensei168.visible = false;
		dojofireSensei168.setDepth(113378);

		// dojofireSensei170
		const dojofireSensei170 = this.add.image(738.2, 164.1, "dojofire", "DefineSprite_170");
		dojofireSensei170.setOrigin(0, 0);
		dojofireSensei170.visible = false;
		dojofireSensei170.visible = false;
		dojofireSensei170.setDepth(113378);

		// dojofireSensei1512
		const dojofireSensei1512 = this.add.image(732.6, 235.8, "dojofire", "DefineSprite_151");
		dojofireSensei1512.setOrigin(0, 0);
		dojofireSensei1512.visible = false;
		dojofireSensei1512.visible = false;
		dojofireSensei1512.setDepth(113378);

		// dojofireSensei1552
		const dojofireSensei1552 = this.add.image(726.9, 221.6, "dojofire", "DefineSprite_155");
		dojofireSensei1552.setOrigin(0, 0);
		dojofireSensei1552.visible = false;
		dojofireSensei1552.visible = false;
		dojofireSensei1552.setDepth(113378);

		// dojofireSensei1572
		const dojofireSensei1572 = this.add.image(715.6, 188.8, "dojofire", "DefineSprite_157");
		dojofireSensei1572.setOrigin(0, 0);
		dojofireSensei1572.visible = false;
		dojofireSensei1572.visible = false;
		dojofireSensei1572.setDepth(113378);

		// dojofireSensei1642
		const dojofireSensei1642 = this.add.image(711.9, 167.4, "dojofire", "DefineSprite_164");
		dojofireSensei1642.setOrigin(0, 0);
		dojofireSensei1642.visible = false;
		dojofireSensei1642.visible = false;
		dojofireSensei1642.setDepth(113378);

		// dojofireSensei1662
		const dojofireSensei1662 = this.add.image(720.1, 160.6, "dojofire", "DefineSprite_166");
		dojofireSensei1662.setOrigin(0, 0);
		dojofireSensei1662.visible = false;
		dojofireSensei1662.visible = false;
		dojofireSensei1662.setDepth(113378);

		// dojofireSensei1682
		const dojofireSensei1682 = this.add.image(726.3, 162.6, "dojofire", "DefineSprite_168");
		dojofireSensei1682.setOrigin(0, 0);
		dojofireSensei1682.visible = false;
		dojofireSensei1682.visible = false;
		dojofireSensei1682.setDepth(113378);

		// dojofireSensei1702
		const dojofireSensei1702 = this.add.image(738.2, 164.1, "dojofire", "DefineSprite_170");
		dojofireSensei1702.setOrigin(0, 0);
		dojofireSensei1702.visible = false;
		dojofireSensei1702.visible = false;
		dojofireSensei1702.setDepth(113378);

		// dojofireSensei149
		const dojofireSensei149 = this.add.sprite(657.9, 54, "dojofire", "DefineSprite_149/DefineSprite_149_0001");
		dojofireSensei149.setOrigin(0, 0);
		dojofireSensei149.visible = false;
		dojofireSensei149.setDepth(113378);

		// dojofire187
		const dojofire187 = this.add.sprite(253.7, 435.9, "dojofire", "DefineSprite_187/DefineSprite_187_0001");
		dojofire187.setOrigin(0, 0);
		dojofire187.setDepth(266139);

		// dojofire188
		const dojofire188 = this.add.sprite(1264.7, 436.8, "dojofire", "DefineSprite_188/DefineSprite_188_0001");
		dojofire188.setOrigin(0, 0);
		dojofire188.scaleX = -1.0098;
		dojofire188.scaleY = 1.0065;
		dojofire188.setDepth(267619);

		// dojofire190
		const dojofire190 = this.add.image(467.7, 302.5, "dojofire", "DefineSprite_190");
		dojofire190.setOrigin(0, 0);
		dojofire190.setDepth(167370);

		// dojofire191
		const dojofire191 = this.add.sprite(538.6, 351.9, "dojofire", "DefineSprite_191/DefineSprite_191_0001");
		dojofire191.setOrigin(0, 0);
		dojofire191.setDepth(224282);

		// dojofire192
		const dojofire192 = this.add.sprite(981.3, 352.5, "dojofire", "DefineSprite_192/DefineSprite_192_0001");
		dojofire192.setOrigin(0, 0);
		dojofire192.scaleX = -1.0098;
		dojofire192.scaleY = 1.0065;
		dojofire192.setDepth(224477);

		// dojofire1872
		const dojofire1872 = this.add.sprite(1297, 653.9, "dojofire", "DefineSprite_187/DefineSprite_187_0001");
		dojofire1872.setOrigin(0, 0);
		dojofire1872.scaleX = -1.0098;
		dojofire1872.scaleY = 1.0065;
		dojofire1872.setDepth(375635);

		// dojofire1882
		const dojofire1882 = this.add.sprite(988.7, 754.8, "dojofire", "DefineSprite_188/DefineSprite_188_0001");
		dojofire1882.setOrigin(0, 0);
		dojofire1882.scaleX = -1.0098;
		dojofire1882.scaleY = 1.0065;
		dojofire1882.setDepth(426481);

		// dojofire1912
		const dojofire1912 = this.add.sprite(228.7, 657.9, "dojofire", "DefineSprite_191/DefineSprite_191_0001");
		dojofire1912.setOrigin(0, 0);
		dojofire1912.setDepth(377127);

		// dojofire1922
		const dojofire1922 = this.add.sprite(514, 750.5, "dojofire", "DefineSprite_192/DefineSprite_192_0001");
		dojofire1922.setOrigin(0, 0);
		dojofire1922.setDepth(423269);

		// dojofire195
		const dojofire195 = this.add.image(196.4, 540.5, "dojofire", "DefineSprite_195");
		dojofire195.setOrigin(0, 0);
		dojofire195.setDepth(271112);

		// dojofireForeground
		const dojofireForeground = this.add.image(-20, 483.5, "dojofire", "dojofireForegroundIdle0001");
		dojofireForeground.setOrigin(0, 0);
		dojofireForeground.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground2
		const dojofireForeground2 = this.add.sprite(914, 550, "dojofire", "dojofireForeground2Idle0001");
		dojofireForeground2.setOrigin(0, 0);
		dojofireForeground2.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground2Cover
		const dojofireForeground2Cover = this.add.image(1411.5, 799.2, "dojofire", "dojofireForeground2CoverIdle0001");
		dojofireForeground2Cover.setOrigin(0, 0);
		dojofireForeground2Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground3
		const dojofireForeground3 = this.add.sprite(872, 592, "dojofire", "dojofireForeground3Idle0001");
		dojofireForeground3.setOrigin(0, 0);
		dojofireForeground3.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground3Cover
		const dojofireForeground3Cover = this.add.image(1370, 821.2, "dojofire", "dojofireForeground3CoverIdle0001");
		dojofireForeground3Cover.setOrigin(0, 0);
		dojofireForeground3Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground4
		const dojofireForeground4 = this.add.sprite(828, 614, "dojofire", "dojofireForeground4Idle0001");
		dojofireForeground4.setOrigin(0, 0);
		dojofireForeground4.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground4Cover
		const dojofireForeground4Cover = this.add.image(1327, 838.7, "dojofire", "dojofireForeground4CoverIdle0001");
		dojofireForeground4Cover.setOrigin(0, 0);
		dojofireForeground4Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground5
		const dojofireForeground5 = this.add.sprite(784, 636, "dojofire", "dojofireForeground5Idle0001");
		dojofireForeground5.setOrigin(0, 0);
		dojofireForeground5.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground5Cover
		const dojofireForeground5Cover = this.add.image(1281, 864.2, "dojofire", "dojofireForeground5CoverIdle0001");
		dojofireForeground5Cover.setOrigin(0, 0);
		dojofireForeground5Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground6
		const dojofireForeground6 = this.add.sprite(740, 658, "dojofire", "dojofireForeground6Idle0001");
		dojofireForeground6.setOrigin(0, 0);
		dojofireForeground6.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground7
		const dojofireForeground7 = this.add.sprite(-393.5, 554.4, "dojofire", "dojofireForeground7Idle0001");
		dojofireForeground7.setOrigin(0, 0);
		dojofireForeground7.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground7Cover
		const dojofireForeground7Cover = this.add.image(93.2, 800.2, "dojofire", "dojofireForeground7CoverIdle0001");
		dojofireForeground7Cover.setOrigin(0, 0);
		dojofireForeground7Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground8
		const dojofireForeground8 = this.add.sprite(-348, 596.4, "dojofire", "dojofireForeground8Idle0001");
		dojofireForeground8.setOrigin(0, 0);
		dojofireForeground8.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground8Cover
		const dojofireForeground8Cover = this.add.image(135.7, 818.2, "dojofire", "dojofireForeground8CoverIdle0001");
		dojofireForeground8Cover.setOrigin(0, 0);
		dojofireForeground8Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground9
		const dojofireForeground9 = this.add.sprite(-304, 618.4, "dojofire", "dojofireForeground9Idle0001");
		dojofireForeground9.setOrigin(0, 0);
		dojofireForeground9.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground9Cover
		const dojofireForeground9Cover = this.add.image(177.2, 835.7, "dojofire", "dojofireForeground9CoverIdle0001");
		dojofireForeground9Cover.setOrigin(0, 0);
		dojofireForeground9Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground10
		const dojofireForeground10 = this.add.sprite(-260, 640.4, "dojofire", "dojofireForeground10Idle0001");
		dojofireForeground10.setOrigin(0, 0);
		dojofireForeground10.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground10Cover
		const dojofireForeground10Cover = this.add.image(-20, 770, "dojofire", "dojofireForeground10CoverIdle0001");
		dojofireForeground10Cover.setOrigin(0, 0);
		dojofireForeground10Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground11
		const dojofireForeground11 = this.add.sprite(-216, 662.4, "dojofire", "dojofireForeground11Idle0001");
		dojofireForeground11.setOrigin(0, 0);
		dojofireForeground11.setDepth(FOREGROUND_DEPTH);

		// dojofireForeground11Cover
		const dojofireForeground11Cover = this.add.image(-20, 756, "dojofire", "dojofireForeground11CoverIdle0001");
		dojofireForeground11Cover.setOrigin(0, 0);
		dojofireForeground11Cover.setDepth(FOREGROUND_DEPTH);

		// dojofireCardsBtn
		const dojofireCardsBtn = this.add.image(1342.4, 819.5, "dojofire", "Shape_263");
		dojofireCardsBtn.setOrigin(0, 0);
		dojofireCardsBtn.alpha = 0.001;
		dojofireCardsBtn.setDepth(FOREGROUND_DEPTH);

		// dojofireCardsBtnUp
		const dojofireCardsBtnUp = this.add.image(1350.9, 820.9, "dojofire", "DefineSprite_260");
		dojofireCardsBtnUp.setOrigin(0, 0);
		dojofireCardsBtnUp.setDepth(FOREGROUND_DEPTH);

		// dojofireCardsBtnDownOver
		const dojofireCardsBtnDownOver = this.add.image(1344.67, 818.45, "dojofire", "DefineSprite_262");
		dojofireCardsBtnDownOver.setOrigin(0, 0);
		dojofireCardsBtnDownOver.visible = false;
		dojofireCardsBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// dojofire283
		const dojofire283 = this.add.image(-207, -159.3, "dojofire", "dojofire283Idle0001");
		dojofire283.setOrigin(0, 0);

		// dojofire2832
		const dojofire2832 = this.add.sprite(-164.2, -111.1, "dojofire", "dojofire2832Idle0001");
		dojofire2832.setOrigin(0, 0);

		// dojofire2833
		const dojofire2833 = this.add.sprite(-104.2, -111.1, "dojofire", "dojofire2833Idle0001");
		dojofire2833.setOrigin(0, 0);

		// dojofire2834
		const dojofire2834 = this.add.sprite(-164.2, -63.1, "dojofire", "dojofire2834Idle0001");
		dojofire2834.setOrigin(0, 0);

		// dojofire2835
		const dojofire2835 = this.add.sprite(-108.2, -63.1, "dojofire", "dojofire2835Idle0001");
		dojofire2835.setOrigin(0, 0);

		// dojofire2836
		const dojofire2836 = this.add.sprite(-164.2, -18.1, "dojofire", "dojofire2836Idle0001");
		dojofire2836.setOrigin(0, 0);

		// dojofire2837
		const dojofire2837 = this.add.sprite(-108.2, -18.1, "dojofire", "dojofire2837Idle0001");
		dojofire2837.setOrigin(0, 0);

		// dojofire2838
		const dojofire2838 = this.add.sprite(-164.2, 23.9, "dojofire", "dojofire2836Idle0001");
		dojofire2838.setOrigin(0, 0);

		// dojofire2839
		const dojofire2839 = this.add.sprite(-108.2, 23.9, "dojofire", "dojofire2837Idle0001");
		dojofire2839.setOrigin(0, 0);

		// dojofireSenseiBtn
		const dojofireSenseiBtn = this.add.zone(657.9, 54.0, 200.0, 246.0);
		dojofireSenseiBtn.setOrigin(0, 0);

		// dojofireWalkingTrigger
		const dojofireWalkingTrigger = this.add.image(760, 480, "dojofire_walking_trigger");
		dojofireWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "dojofire_walking_trigger");

		// dojofireSenseiTrigger
		const dojofireSenseiTrigger = this.add.image(651.9, 238, "dojofire", "DefineSprite_225");
		dojofireSenseiTrigger.setOrigin(0, 0);
		dojofireSenseiTrigger.alpha = 0.001;
		this.triggers.push([dojofireSenseiTrigger, () => {
			onGameTrigger(this, "firesensei");
		}]);

		// dojofireDojohideExit
		const dojofireDojohideExit = this.add.image(1259.1, 526.6, "dojofire", "DefineSprite_227");
		dojofireDojohideExit.setOrigin(0, 0);
		dojofireDojohideExit.alpha = 0.001;
		this.triggers.push([dojofireDojohideExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOJO_HIDEOUT, 360, 700);
		}]);

		// dojofireWaddle300Trigger
		const dojofireWaddle300Trigger = this.add.image(305, 465, "dojofire", "DefineSprite_229");
		dojofireWaddle300Trigger.setOrigin(0, 0);
		dojofireWaddle300Trigger.alpha = 0.001;
		this.triggers.push([dojofireWaddle300Trigger, () => {
			onFireWaddle(this, FIRE_TOP_LEFT_MAT);
		}]);

		// dojofireWaddle301Trigger
		const dojofireWaddle301Trigger = this.add.image(852.4, 465.4, "dojofire", "DefineSprite_231");
		dojofireWaddle301Trigger.setOrigin(0, 0);
		dojofireWaddle301Trigger.alpha = 0.001;
		this.triggers.push([dojofireWaddle301Trigger, () => {
			onFireWaddle(this, FIRE_TOP_RIGHT_MAT);
		}]);

		// dojofireWaddle303Trigger
		const dojofireWaddle303Trigger = this.add.image(853, 671, "dojofire", "DefineSprite_233");
		dojofireWaddle303Trigger.setOrigin(0, 0);
		dojofireWaddle303Trigger.alpha = 0.001;
		this.triggers.push([dojofireWaddle303Trigger, () => {
			onFireWaddle(this, FIRE_BOTTOM_RIGHT_MAT);
		}]);

		// dojofireWaddle302Trigger
		const dojofireWaddle302Trigger = this.add.image(271.4, 663, "dojofire", "DefineSprite_235");
		dojofireWaddle302Trigger.setOrigin(0, 0);
		dojofireWaddle302Trigger.alpha = 0.001;
		this.triggers.push([dojofireWaddle302Trigger, () => {
			onFireWaddle(this, FIRE_BOTTOM_LEFT_MAT);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireBackground33Animation",
			"phaserAnimationKey": "dojofireBackground33AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_33/DefineSprite_33_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireBackground34Animation",
			"phaserAnimationKey": "dojofireBackground34AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_34/DefineSprite_34_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireBackground37Idle",
			"phaserAnimationKey": "dojofireBackground37IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireBackground37Idle",
			"frames": ["0001", "0001", "0001", "0004", "0004", "0006", "0006", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0023", "0025", "0025", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0027", "0025", "0025", "0023", "0023", "0048", "0021", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0012", "0060", "0061", "0062", "0009", "0009", "0065", "0065", "0006", "0006", "0006", "0006", "0006", "0006", "0006", "0074", "0065", "0065", "0077", "0077", "0079", "0080", "0081", "0082", "0083", "0057", "0085", "0086", "0087", "0088", "0089", "0018", "0091", "0051", "0093", "0050", "0050", "0021", "0021", "0021", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0099", "0021", "0021", "0021", "0050", "0050", "0093", "0051", "0091", "0018", "0089", "0088", "0087", "0086", "0085", "0057", "0083", "0082", "0081", "0080", "0079", "0077", "0077", "0065", "0065", "0074", "0006", "0006", "0006", "0006", "0006", "0006", "0006", "0074", "0065", "0065", "0147", "0147", "0149", "0011", "0151", "0152", "0153", "0154", "0015", "0156", "0088", "0158", "0052", "0019", "0093", "0050", "0021", "0021", "0165", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0023", "0184", "0184", "0021", "0021", "0050", "0093", "0190", "0018", "0017", "0054", "0055", "0195", "0196", "0197", "0198", "0199", "0079", "0009", "0065", "0074", "0074", "0205", "0205", "0004", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire128118Animation",
			"phaserAnimationKey": "dojofire128118AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_118/DefineSprite_118_",
			"frames": ["0001", "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0007", "0006", "0005", "0004", "0003", "0002", "0001", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0022", "0025", "0026", "0027", "0002", "0029", "0001"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire128124Animation",
			"phaserAnimationKey": "dojofire128124AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_124/DefineSprite_124_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire128127Animation",
			"phaserAnimationKey": "dojofire128127AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_127/DefineSprite_127_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireSensei149Animation",
			"phaserAnimationKey": "dojofireSensei149AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_149/DefineSprite_149_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire187Animation",
			"phaserAnimationKey": "dojofire187AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_187/DefineSprite_187_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire188Animation",
			"phaserAnimationKey": "dojofire188AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_188/DefineSprite_188_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire191Animation",
			"phaserAnimationKey": "dojofire191AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_191/DefineSprite_191_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire192Animation",
			"phaserAnimationKey": "dojofire192AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_192/DefineSprite_192_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire1872Animation",
			"phaserAnimationKey": "dojofire1872AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_187/DefineSprite_187_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire1882Animation",
			"phaserAnimationKey": "dojofire1882AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_188/DefineSprite_188_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire1912Animation",
			"phaserAnimationKey": "dojofire1912AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_191/DefineSprite_191_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire1922Animation",
			"phaserAnimationKey": "dojofire1922AnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_192/DefineSprite_192_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground2Idle",
			"phaserAnimationKey": "dojofireForeground2IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground2Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground3Idle",
			"phaserAnimationKey": "dojofireForeground3IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground3Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground4Idle",
			"phaserAnimationKey": "dojofireForeground4IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground4Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground5Idle",
			"phaserAnimationKey": "dojofireForeground5IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground5Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground6Idle",
			"phaserAnimationKey": "dojofireForeground6IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground6Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground7Idle",
			"phaserAnimationKey": "dojofireForeground7IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground7Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground8Idle",
			"phaserAnimationKey": "dojofireForeground8IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground8Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground9Idle",
			"phaserAnimationKey": "dojofireForeground9IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground9Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground10Idle",
			"phaserAnimationKey": "dojofireForeground10IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground10Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireForeground11Idle",
			"phaserAnimationKey": "dojofireForeground11IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireForeground11Idle",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2832Idle",
			"phaserAnimationKey": "dojofire2832IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2832Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2833Idle",
			"phaserAnimationKey": "dojofire2833IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2833Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2834Idle",
			"phaserAnimationKey": "dojofire2834IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2834Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2835Idle",
			"phaserAnimationKey": "dojofire2835IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2835Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2836Idle",
			"phaserAnimationKey": "dojofire2836IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2836Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2837Idle",
			"phaserAnimationKey": "dojofire2837IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2837Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2838Idle",
			"phaserAnimationKey": "dojofire2838IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2836Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofire2839Idle",
			"phaserAnimationKey": "dojofire2839IdlePlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofire2837Idle",
			"frames": ["0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030", "0030"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireSenseiAnimation",
			"phaserAnimationKey": "dojofireSenseiAnimationPlay",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_171/DefineSprite_171_",
			"frames": ["0007", "0008", "0009", "0010", "0010", "0012", "0012", "0014", "0014", "0016", "0016", "0018", "0018"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireSenseiAnimation2",
			"phaserAnimationKey": "dojofireSenseiAnimation2Play",
			"textureKey": "dojofire",
			"framePrefix": "DefineSprite_171/DefineSprite_171_",
			"frames": ["0018", "0037", "0038", "0039", "0040", "0040", "0042", "0042", "0044", "0044", "0046", "0046", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0002", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		dojofireBackground33.play("dojofireBackground33AnimationPlay");
		dojofireBackground34.play("dojofireBackground34AnimationPlay");
		dojofireBackground37.play("dojofireBackground37IdlePlay");
		dojofire128118.visible = true;
		dojofire128118.play("dojofire128118AnimationPlay");
		dojofire128124.visible = true;
		dojofire128124.play("dojofire128124AnimationPlay");
		dojofire128127.visible = true;
		dojofire128127.play("dojofire128127AnimationPlay");
		dojofireSensei151.visible = false;
		dojofireSensei155.visible = false;
		dojofireSensei157.visible = false;
		dojofireSensei162.visible = false;
		dojofireSensei164.visible = false;
		dojofireSensei166.visible = false;
		dojofireSensei168.visible = false;
		dojofireSensei170.visible = false;
		dojofireSensei1512.visible = false;
		dojofireSensei1552.visible = false;
		dojofireSensei1572.visible = false;
		dojofireSensei1642.visible = false;
		dojofireSensei1662.visible = false;
		dojofireSensei1682.visible = false;
		dojofireSensei1702.visible = false;
		dojofireSensei149.play("dojofireSensei149AnimationPlay");
		dojofire187.play("dojofire187AnimationPlay");
		dojofire188.play("dojofire188AnimationPlay");
		dojofire191.play("dojofire191AnimationPlay");
		dojofire192.play("dojofire192AnimationPlay");
		dojofire1872.play("dojofire1872AnimationPlay");
		dojofire1882.play("dojofire1882AnimationPlay");
		dojofire1912.play("dojofire1912AnimationPlay");
		dojofire1922.play("dojofire1922AnimationPlay");
		dojofireForeground2.play("dojofireForeground2IdlePlay");
		dojofireForeground3.play("dojofireForeground3IdlePlay");
		dojofireForeground4.play("dojofireForeground4IdlePlay");
		dojofireForeground5.play("dojofireForeground5IdlePlay");
		dojofireForeground6.play("dojofireForeground6IdlePlay");
		dojofireForeground7.play("dojofireForeground7IdlePlay");
		dojofireForeground8.play("dojofireForeground8IdlePlay");
		dojofireForeground9.play("dojofireForeground9IdlePlay");
		dojofireForeground10.play("dojofireForeground10IdlePlay");
		dojofireForeground11.play("dojofireForeground11IdlePlay");
		dojofire2832.play("dojofire2832IdlePlay");
		dojofire2833.play("dojofire2833IdlePlay");
		dojofire2834.play("dojofire2834IdlePlay");
		dojofire2835.play("dojofire2835IdlePlay");
		dojofire2836.play("dojofire2836IdlePlay");
		dojofire2837.play("dojofire2837IdlePlay");
		dojofire2838.play("dojofire2838IdlePlay");
		dojofire2839.play("dojofire2839IdlePlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireSenseiAnimIntro",
			"phaserAnimationKey": "dojofireSenseiAnimIntroPlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireSenseiAnim",
			"frames": ["0007", "0008", "0009", "0010", "0010", "0012", "0012", "0014", "0014", "0016", "0016", "0018", "0018"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojofireSenseiAnimOutro",
			"phaserAnimationKey": "dojofireSenseiAnimOutroPlay",
			"textureKey": "dojofire",
			"framePrefix": "dojofireSenseiAnim",
			"frames": ["0018", "0037", "0038", "0039", "0040", "0040", "0042", "0042", "0044", "0044", "0046", "0046", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		dojofirePosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofirePosterBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojofireSenseiBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(dojofireGameBtn, "fire_hint", 475.3, 469.2);
		addHint(dojofireGameBtn2, "fire_hint", 1041.4, 469.4);
		addHint(dojofireGameBtn3, "fire_hint", 463.7, 704.2);
		addHint(dojofireGameBtn4, "fire_hint", 1053.7, 704.2);

		dojofirePosterBtn.on("pointerover", () => {
			dojofirePosterBtnDownOver.visible = true;
		});

		dojofirePosterBtn.on("pointerout", () => {
			dojofirePosterBtnDownOver.visible = false;
		});

		dojofirePosterBtn2.on("pointerover", () => {
			dojofirePosterBtn2DownOver.visible = true;
		});

		dojofirePosterBtn2.on("pointerout", () => {
			dojofirePosterBtn2DownOver.visible = false;
		});









		dojofireCardsBtn.on("pointerover", () => {
			dojofireCardsBtnUp.visible = false;
			dojofireCardsBtnDownOver.visible = true;
		});

		dojofireCardsBtn.on("pointerout", () => {
			dojofireCardsBtnUp.visible = true;
			dojofireCardsBtnDownOver.visible = false;
		});

		dojofirePosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_LEGEND);
		});

		dojofirePosterBtn2.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_FIRE_INSTRUCTIONS);
		});

		dojofireCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		dojofireGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(470, 520);
		});

		dojofireGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1040, 520);
		});

		dojofireGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(460, 760);
		});

		dojofireGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1050, 760);
		});
		dojofireGameBtn.on("pointerover", () => {
			dojofireGameBtnStates.setFrame("dojofireGameBtnStates0002");
		});

		dojofireGameBtn.on("pointerout", () => {
			dojofireGameBtnStates.setFrame("dojofireGameBtnStates0001");
		});

		dojofireGameBtn2.on("pointerover", () => {
			dojofireGameBtn2States.setFrame("dojofireGameBtn2States0002");
		});

		dojofireGameBtn2.on("pointerout", () => {
			dojofireGameBtn2States.setFrame("dojofireGameBtn2States0001");
		});

		dojofireGameBtn3.on("pointerover", () => {
			dojofireGameBtn3States.setFrame("dojofireGameBtn3States0002");
		});

		dojofireGameBtn3.on("pointerout", () => {
			dojofireGameBtn3States.setFrame("dojofireGameBtn3States0001");
		});

		dojofireGameBtn4.on("pointerover", () => {
			dojofireGameBtn4States.setFrame("dojofireGameBtn4States0002");
		});

		dojofireGameBtn4.on("pointerout", () => {
			dojofireGameBtn4States.setFrame("dojofireGameBtn4States0001");
		});

		dojofireSenseiBtn.on("pointerover", () => {
			dojofireSenseiAnim.play("dojofireSenseiAnimIntroPlay");
			playSound(this, "dojofire_sound_152");
			playSound(this, "dojofire_sound_153");
		});

		dojofireSenseiBtn.on("pointerout", () => {
			dojofireSenseiAnim.play("dojofireSenseiAnimOutroPlay");
			playSound(this, "dojofire_sound_152");
			playSound(this, "dojofire_sound_153");
		});

		dojofireSenseiBtn.on("pointerdown", () => {
			dojofireSenseiAnim.stop();
			dojofireSenseiAnim.setFrame("dojofireSenseiAnim0018");
			this.roomMouseMovement.movePlayer(760, 320);
		});
		// All interactive events end here

		playMusic(this, "dojofire_music");

		setupFireMats(this);

		super.createContent(1280, 620);
	}
}
