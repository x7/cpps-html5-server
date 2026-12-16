import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_BOOK_ROOM, SCENE_CLOSEUP_MANCALA_HELP, SCENE_CLOSEUP_PENGUIN_ART, SCENE_INTERFACE_LIBRARY, SCENE_ROOM_COFFEE_SHOP } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { preloadTables } from "../../../../../../shared/game/tables/roomTables.js";
import { onTableClick, onTableTrigger, setupTables } from "../../tables/tableHelper";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"bookroom_sfx_BookClose.mp3",
	"bookroom_sfx_BookOpen.mp3",
	"bookroom_sfx_LightOff.mp3",
	"bookroom_sfx_LightOn.mp3",
	"bookroom_sfx_printingPress.mp3"
];

export class BookRoomScene extends RoomScene {
	constructor() {
		super(SCENE_BOOK_ROOM);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "bookroom",
			paths: ["assets/world/rooms/bookroom/bookroom.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "bookroom-hit-triggers",
			paths: ["assets/world/rooms/bookroom/bookroom-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "bookroom_walk_trigger",
			paths: ["assets/world/rooms/bookroom/book_room_walk_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/bookroom/" + file]
			});
		}

		preloadTables(this);
	}

	createContent() {
		// bookroomBackground25
		const bookroomBackground25 = this.add.image(244.2, 339.4, "bookroom", "Shape_25");
		bookroomBackground25.setOrigin(0, 0);

		// bookroomBackground31
		const bookroomBackground31 = this.add.image(-122.6, -11.2, "bookroom", "DefineSprite_31");
		bookroomBackground31.setOrigin(0, 0);

		// bookroomBackground44
		const bookroomBackground44 = this.add.image(901.7, 75.6, "bookroom", "DefineSprite_44");
		bookroomBackground44.setOrigin(0, 0);

		// bookroomArtframesBtn
		const bookroomArtframesBtn = this.add.image(468.5, 31.2, "bookroom", "Shape_57");
		bookroomArtframesBtn.setOrigin(0, 0);
		bookroomArtframesBtn.alpha = 0.001;

		// bookroomArtframesBtnUp
		const bookroomArtframesBtnUp = this.add.image(693.5, 103.4, "bookroom", "DefineSprite_46");
		bookroomArtframesBtnUp.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver
		const bookroomArtframesBtnDownOver = this.add.image(698.1682, 99.0207, "bookroom", "DefineSprite_46");
		bookroomArtframesBtnDownOver.setOrigin(0, 0);
		bookroomArtframesBtnDownOver.scaleX = 1.0699;
		bookroomArtframesBtnDownOver.scaleY = 1.0699;
		bookroomArtframesBtnDownOver.visible = false;

		// bookroomArtframesBtnUp2
		const bookroomArtframesBtnUp2 = this.add.image(586.7, 108.8, "bookroom", "DefineSprite_48");
		bookroomArtframesBtnUp2.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver2
		const bookroomArtframesBtnDownOver2 = this.add.image(583.9762, 104.769, "bookroom", "DefineSprite_48");
		bookroomArtframesBtnDownOver2.setOrigin(0, 0);
		bookroomArtframesBtnDownOver2.scaleX = 1.0699;
		bookroomArtframesBtnDownOver2.scaleY = 1.0699;
		bookroomArtframesBtnDownOver2.visible = false;

		// bookroomArtframesBtnUp3
		const bookroomArtframesBtnUp3 = this.add.image(485.9, 196, "bookroom", "DefineSprite_50");
		bookroomArtframesBtnUp3.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver3
		const bookroomArtframesBtnDownOver3 = this.add.image(476.0762, 198.069, "bookroom", "DefineSprite_50");
		bookroomArtframesBtnDownOver3.setOrigin(0, 0);
		bookroomArtframesBtnDownOver3.scaleX = 1.0699;
		bookroomArtframesBtnDownOver3.scaleY = 1.0699;
		bookroomArtframesBtnDownOver3.visible = false;

		// bookroomArtframesBtnUp4
		const bookroomArtframesBtnUp4 = this.add.image(514.3, 116.1, "bookroom", "DefineSprite_52");
		bookroomArtframesBtnUp4.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver4
		const bookroomArtframesBtnDownOver4 = this.add.image(506.5212, 112.621, "bookroom", "DefineSprite_52");
		bookroomArtframesBtnDownOver4.setOrigin(0, 0);
		bookroomArtframesBtnDownOver4.scaleX = 1.0699;
		bookroomArtframesBtnDownOver4.scaleY = 1.0699;
		bookroomArtframesBtnDownOver4.visible = false;

		// bookroomArtframesBtnUp5
		const bookroomArtframesBtnUp5 = this.add.image(703.3, 174.6, "bookroom", "DefineSprite_54");
		bookroomArtframesBtnUp5.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver5
		const bookroomArtframesBtnDownOver5 = this.add.image(708.6907, 175.2224, "bookroom", "DefineSprite_54");
		bookroomArtframesBtnDownOver5.setOrigin(0, 0);
		bookroomArtframesBtnDownOver5.scaleX = 1.0699;
		bookroomArtframesBtnDownOver5.scaleY = 1.0699;
		bookroomArtframesBtnDownOver5.visible = false;

		// bookroomArtframesBtnUp6
		const bookroomArtframesBtnUp6 = this.add.image(596.2, 203.1, "bookroom", "DefineSprite_56");
		bookroomArtframesBtnUp6.setOrigin(0, 0);

		// bookroomArtframesBtnDownOver6
		const bookroomArtframesBtnDownOver6 = this.add.image(594.1328, 205.6332, "bookroom", "DefineSprite_56");
		bookroomArtframesBtnDownOver6.setOrigin(0, 0);
		bookroomArtframesBtnDownOver6.scaleX = 1.0699;
		bookroomArtframesBtnDownOver6.scaleY = 1.0699;
		bookroomArtframesBtnDownOver6.visible = false;

		// bookroomBackground68
		const bookroomBackground68 = this.add.image(573.7, 53, "bookroom", "DefineSprite_68");
		bookroomBackground68.setOrigin(0, 0);

		// bookroomBackground84
		const bookroomBackground84 = this.add.image(1390.9, 167, "bookroom", "DefineSprite_84");
		bookroomBackground84.setOrigin(0, 0);

		// bookroomMancalaBtn
		const bookroomMancalaBtn = this.add.image(1396.9, 177, "bookroom", "Shape_69");
		bookroomMancalaBtn.setOrigin(0, 0);
		bookroomMancalaBtn.alpha = 0.001;

		// bookroomMancalaBtnDownOverUp
		const bookroomMancalaBtnDownOverUp = this.add.image(1396.9, 177, "bookroom", "Shape_69");
		bookroomMancalaBtnDownOverUp.setOrigin(0, 0);

		// bookroomMancalaBtnDownOver
		const bookroomMancalaBtnDownOver = this.add.image(1390.9, 167, "bookroom", "Shape_72");
		bookroomMancalaBtnDownOver.setOrigin(0, 0);
		bookroomMancalaBtnDownOver.visible = false;

		// bookroomMancalaBtnDownOverUp2
		const bookroomMancalaBtnDownOverUp2 = this.add.image(1393.4, 170.5, "bookroom", "Shape_70");
		bookroomMancalaBtnDownOverUp2.setOrigin(0, 0);

		// bookroomMancalaBtnDownOverUp3
		const bookroomMancalaBtnDownOverUp3 = this.add.image(1402.9, 205.5, "bookroom", "Shape_71");
		bookroomMancalaBtnDownOverUp3.setOrigin(0, 0);

		// bookroomDoorBtn
		const bookroomDoorBtn = this.add.image(1205.701, 245.8, "bookroom", "Shape_87");
		bookroomDoorBtn.setOrigin(0, 0);
		bookroomDoorBtn.scaleX = 3.0099;
		bookroomDoorBtn.scaleY = 5.28;
		bookroomDoorBtn.alpha = 0.001;

		// bookroomDoorBtnDownOver
		const bookroomDoorBtnDownOver = this.add.image(1211.4199, 252.136, "bookroom", "Shape_86");
		bookroomDoorBtnDownOver.setOrigin(0, 0);
		bookroomDoorBtnDownOver.scaleX = 3.0099;
		bookroomDoorBtnDownOver.scaleY = 5.28;
		bookroomDoorBtnDownOver.visible = false;

		// bookroomTable101
		const bookroomTable101 = this.add.sprite(1301.8, 498.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroomTable101.setOrigin(0, 0);
		bookroomTable101.scaleX = -0.7194;
		bookroomTable101.scaleY = 0.7315;
		bookroomTable101.setDepth(284621);

		// bookroomGameBtn
		const bookroomGameBtn = this.add.image(1282.1, 498.6, "bookroom", "Shape_87");
		bookroomGameBtn.setOrigin(0, 0);
		bookroomGameBtn.scaleX = -2;
		bookroomGameBtn.scaleY = 2;
		bookroomGameBtn.alpha = 0.001;

		// bookroomTable100
		const bookroomTable100 = this.add.sprite(1178.8, 586.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroomTable100.setOrigin(0, 0);
		bookroomTable100.scaleX = -0.7194;
		bookroomTable100.scaleY = 0.7315;
		bookroomTable100.setDepth(328560);

		// bookroomGameBtn2
		const bookroomGameBtn2 = this.add.image(1159.1, 586.6, "bookroom", "Shape_87");
		bookroomGameBtn2.setOrigin(0, 0);
		bookroomGameBtn2.scaleX = -2;
		bookroomGameBtn2.scaleY = 2;
		bookroomGameBtn2.alpha = 0.001;

		// bookroomTable102
		const bookroomTable102 = this.add.sprite(1797, 552.2, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroomTable102.setOrigin(0, 0);
		bookroomTable102.scaleX = -0.7194;
		bookroomTable102.scaleY = 0.7315;
		bookroomTable102.setDepth(311869);

		// bookroomGameBtn3
		const bookroomGameBtn3 = this.add.image(1777.3, 552.2, "bookroom", "Shape_87");
		bookroomGameBtn3.setOrigin(0, 0);
		bookroomGameBtn3.scaleX = -2;
		bookroomGameBtn3.scaleY = 2;
		bookroomGameBtn3.alpha = 0.001;

		// bookroomTable104
		const bookroomTable104 = this.add.sprite(1230.7, 729.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroomTable104.setOrigin(0, 0);
		bookroomTable104.scaleX = -0.7194;
		bookroomTable104.scaleY = 0.7315;
		bookroomTable104.setDepth(400586);

		// bookroomGameBtn4
		const bookroomGameBtn4 = this.add.image(1211, 729.6, "bookroom", "Shape_87");
		bookroomGameBtn4.setOrigin(0, 0);
		bookroomGameBtn4.scaleX = -2;
		bookroomGameBtn4.scaleY = 2;
		bookroomGameBtn4.alpha = 0.001;

		// bookroomTable103
		const bookroomTable103 = this.add.sprite(1344.5, 616.7, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroomTable103.setOrigin(0, 0);
		bookroomTable103.scaleX = -0.7194;
		bookroomTable103.scaleY = 0.7315;
		bookroomTable103.setDepth(343643);

		// bookroomGameBtn5
		const bookroomGameBtn5 = this.add.image(1324.8, 616.7, "bookroom", "Shape_87");
		bookroomGameBtn5.setOrigin(0, 0);
		bookroomGameBtn5.scaleX = -2;
		bookroomGameBtn5.scaleY = 2;
		bookroomGameBtn5.alpha = 0.001;

		// bookroom99
		const bookroom99 = this.add.image(738.1, 656.4, "bookroom", "DefineSprite_99");
		bookroom99.setOrigin(0, 0);
		bookroom99.setDepth(359372);

		// bookroom101
		const bookroom101 = this.add.image(576.3, 243.7, "bookroom", "DefineSprite_101");
		bookroom101.setOrigin(0, 0);
		bookroom101.setDepth(150325);

		// bookroom108
		const bookroom108 = this.add.image(508.6, 337, "bookroom", "DefineSprite_108");
		bookroom108.setOrigin(0, 0);
		bookroom108.setDepth(197311);

		// bookroom110
		const bookroom110 = this.add.image(769.8, 235.6, "bookroom", "DefineSprite_110");
		bookroom110.setOrigin(0, 0);
		bookroom110.setDepth(167398);

		// bookroom112
		const bookroom112 = this.add.image(747.9, 360, "bookroom", "DefineSprite_112");
		bookroom112.setOrigin(0, 0);
		bookroom112.setDepth(208398);

		// bookroom114
		const bookroom114 = this.add.image(807.7, 545.1, "bookroom", "DefineSprite_114");
		bookroom114.setOrigin(0, 0);
		bookroom114.setDepth(344444);

		// bookroom120
		const bookroom120 = this.add.image(1310.7, 387.5, "bookroom", "DefineSprite_120");
		bookroom120.setOrigin(0, 0);
		bookroom120.setDepth(218701);

		// bookroom124
		const bookroom124 = this.add.image(1360.6, 635.6, "bookroom", "DefineSprite_124");
		bookroom124.setOrigin(0, 0);
		bookroom124.setDepth(328710);

		// bookroom126
		const bookroom126 = this.add.image(1378.7, 504.3, "bookroom", "DefineSprite_126");
		bookroom126.setOrigin(0, 0);
		bookroom126.setDepth(298724);

		// bookroom128
		const bookroom128 = this.add.image(1278.5, 699.7, "bookroom", "DefineSprite_128");
		bookroom128.setOrigin(0, 0);
		bookroom128.setDepth(366691);

		// bookroom130
		const bookroom130 = this.add.image(833.7, 633.4, "bookroom", "DefineSprite_130");
		bookroom130.setOrigin(0, 0);
		bookroom130.setDepth(359446);

		// bookroom132
		const bookroom132 = this.add.image(955.1, 650.9, "bookroom", "DefineSprite_132");
		bookroom132.setOrigin(0, 0);
		bookroom132.setDepth(350501);

		// bookroom144
		const bookroom144 = this.add.image(846.2, 156.8, "bookroom", "DefineSprite_144");
		bookroom144.setOrigin(0, 0);
		bookroom144.setDepth(178503);

		// bookroom146
		const bookroom146 = this.add.image(770.9, -10.3, "bookroom", "DefineSprite_146");
		bookroom146.setOrigin(0, 0);
		bookroom146.setDepth(232419);

		// bookroom148
		const bookroom148 = this.add.image(1007.3, 333.9, "bookroom", "DefineSprite_148");
		bookroom148.setOrigin(0, 0);
		bookroom148.setDepth(204534);

		// bookroom153
		const bookroom153 = this.add.image(1001, 387, "bookroom", "DefineSprite_153");
		bookroom153.setOrigin(0, 0);
		bookroom153.setDepth(216545);

		// bookroom155
		const bookroom155 = this.add.image(8.4, 716.4, "bookroom", "DefineSprite_155");
		bookroom155.setOrigin(0, 0);
		bookroom155.setDepth(407048);

		// bookroom157
		const bookroom157 = this.add.image(135.8, 867.4, "bookroom", "DefineSprite_157");
		bookroom157.setOrigin(0, 0);
		bookroom157.setDepth(456094);

		// bookroom159
		const bookroom159 = this.add.image(832.6, 426.2, "bookroom", "DefineSprite_159");
		bookroom159.setOrigin(0, 0);
		bookroom159.setDepth(236441);

		// bookroomBook1Btn
		const bookroomBook1Btn = this.add.image(318.5, 177.2, "bookroom", "Shape_168");
		bookroomBook1Btn.setOrigin(0, 0);
		bookroomBook1Btn.alpha = 0.001;
		bookroomBook1Btn.setDepth(160212);

		// bookroomBook1BtnDownOver
		const bookroomBook1BtnDownOver = this.add.image(314.5, 173.2, "bookroom", "Shape_166");
		bookroomBook1BtnDownOver.setOrigin(0, 0);
		bookroomBook1BtnDownOver.visible = false;
		bookroomBook1BtnDownOver.setDepth(160212);

		// bookroomBook1BtnDownOverUp
		const bookroomBook1BtnDownOverUp = this.add.image(317, 175.8, "bookroom", "DefineSprite_163");
		bookroomBook1BtnDownOverUp.setOrigin(0, 0);
		bookroomBook1BtnDownOverUp.setDepth(160212);

		// bookroomBook1BtnDownOverUp2
		const bookroomBook1BtnDownOverUp2 = this.add.image(341, 241.1, "bookroom", "Shape_164");
		bookroomBook1BtnDownOverUp2.setOrigin(0, 0);
		bookroomBook1BtnDownOverUp2.setDepth(160212);

		// bookroomBook1BtnUp
		const bookroomBook1BtnUp = this.add.image(358.9, 233.6, "bookroom", "Shape_165");
		bookroomBook1BtnUp.setOrigin(0, 0);
		bookroomBook1BtnUp.setDepth(160212);

		// bookroomBook1BtnDownOver2
		const bookroomBook1BtnDownOver2 = this.add.image(336.4, 240.6, "bookroom", "Shape_167");
		bookroomBook1BtnDownOver2.setOrigin(0, 0);
		bookroomBook1BtnDownOver2.visible = false;
		bookroomBook1BtnDownOver2.setDepth(160212);

		// bookroom179
		const bookroom179 = this.add.image(254.3, 337, "bookroom", "DefineSprite_179");
		bookroom179.setOrigin(0, 0);
		bookroom179.setDepth(218160);

		// bookroomBulletin
		const bookroomBulletin = this.add.image(174.6, 481.3, "bookroom", "DefineSprite_189");
		bookroomBulletin.setOrigin(0, 0);
		bookroomBulletin.setDepth(337140);

		// bookroom191
		const bookroom191 = this.add.image(566.3, 704.6, "bookroom", "DefineSprite_191");
		bookroom191.setOrigin(0, 0);
		bookroom191.setDepth(356300);

		// bookroom1912
		const bookroom1912 = this.add.image(446.3, 704.6, "bookroom", "DefineSprite_191");
		bookroom1912.setOrigin(0, 0);
		bookroom1912.setDepth(356240);

		// bookroomNewsPaperMachine
		const bookroomNewsPaperMachine = this.add.image(-5, 507, "bookroom", "bookroom_news_paper_machine_idle_0001");
		bookroomNewsPaperMachine.setOrigin(0, 0);
		bookroomNewsPaperMachine.setDepth(416107);

		// bookroomNewsPaperMachine2
		const bookroomNewsPaperMachine2 = this.add.sprite(-113.5, 462.8574, "bookroom", "bookroom_news_paper_machine_2_idle_0001");
		bookroomNewsPaperMachine2.setOrigin(0, 0);
		bookroomNewsPaperMachine2.setDepth(416107);

		// bookroomNewsPaperMachine2Cover
		const bookroomNewsPaperMachine2Cover = this.add.image(229.9, 721.9, "bookroom", "bookroom_news_paper_machine_2_cover_idle_0001");
		bookroomNewsPaperMachine2Cover.setOrigin(0, 0);
		bookroomNewsPaperMachine2Cover.setDepth(416107);

		// bookroomNewsPaperMachine3
		const bookroomNewsPaperMachine3 = this.add.sprite(306.2, 743.3, "bookroom", "bookroom_news_paper_machine_3_idle_0001");
		bookroomNewsPaperMachine3.setOrigin(0, 0);
		bookroomNewsPaperMachine3.setDepth(416107);

		// bookroomForeground
		const bookroomForeground = this.add.image(-110.1, -13.8, "bookroom", "DefineSprite_218");
		bookroomForeground.setOrigin(0, 0);
		bookroomForeground.setDepth(900001);

		// bookroomBlock
		const bookroomBlock = this.add.image(-100, 0, "bookroom", "DefineSprite_220");
		bookroomBlock.setOrigin(0, 0);
		bookroomBlock.visible = false;

		// bookroomCoffee
		const bookroomCoffee = this.add.image(1167.2024, 347.6, "bookroom", "DefineSprite_222");
		bookroomCoffee.setOrigin(0, 0);
		bookroomCoffee.scaleX = 1.6666;
		bookroomCoffee.scaleY = 0.9;
		bookroomCoffee.visible = false;

		// bookroomTable1012
		const bookroomTable1012 = this.add.image(1322.8, 500.1, "bookroom", "DefineSprite_224");
		bookroomTable1012.setOrigin(0, 0);
		bookroomTable1012.scaleX = -1;
		bookroomTable1012.visible = false;
		bookroomTable1012.setDepth(284621);

		// bookroomTable1002
		const bookroomTable1002 = this.add.image(1198.5, 585.3, "bookroom", "DefineSprite_224");
		bookroomTable1002.setOrigin(0, 0);
		bookroomTable1002.scaleX = -1;
		bookroomTable1002.visible = false;
		bookroomTable1002.setDepth(328560);

		// bookroomTable1022
		const bookroomTable1022 = this.add.image(1816.9, 553.3, "bookroom", "DefineSprite_224");
		bookroomTable1022.setOrigin(0, 0);
		bookroomTable1022.scaleX = -1;
		bookroomTable1022.visible = false;
		bookroomTable1022.setDepth(311869);

		// bookroomTable1032
		const bookroomTable1032 = this.add.image(1365.6, 618.9, "bookroom", "DefineSprite_224");
		bookroomTable1032.setOrigin(0, 0);
		bookroomTable1032.scaleX = -1;
		bookroomTable1032.visible = false;
		bookroomTable1032.setDepth(343643);

		// bookroomTable1042
		const bookroomTable1042 = this.add.image(1250.7, 733.3, "bookroom", "DefineSprite_224");
		bookroomTable1042.setOrigin(0, 0);
		bookroomTable1042.scaleX = -1;
		bookroomTable1042.visible = false;
		bookroomTable1042.setDepth(400586);

		// bookroomChairTrigger1
		const bookroomChairTrigger1 = this.add.image(573.9, 717.9, "bookroom", "DefineSprite_226");
		bookroomChairTrigger1.setOrigin(0, 0);
		bookroomChairTrigger1.visible = false;

		// bookroomChairTrigger2
		const bookroomChairTrigger2 = this.add.image(457.9, 719.9, "bookroom", "DefineSprite_228");
		bookroomChairTrigger2.setOrigin(0, 0);
		bookroomChairTrigger2.visible = false;

		// bookroomBook2Btn
		const bookroomBook2Btn = this.add.zone(1431.55, 869.9, 96.5, 135.2);
		bookroomBook2Btn.setDepth(950000);

		// bookroomBook2BtnUp
		const bookroomBook2BtnUp = this.add.image(1386.5, 802.3, "bookroom", "Shape_230");
		bookroomBook2BtnUp.setOrigin(0, 0);
		bookroomBook2BtnUp.setDepth(950000);

		// bookroomBook2BtnDownOver
		const bookroomBook2BtnDownOver = this.add.image(1383.3, 802.3, "bookroom", "Shape_232");
		bookroomBook2BtnDownOver.setOrigin(0, 0);
		bookroomBook2BtnDownOver.visible = false;
		bookroomBook2BtnDownOver.setDepth(950000);

		// bookroomBook2BtnUp2
		const bookroomBook2BtnUp2 = this.add.image(1398, 830.3, "bookroom", "Shape_231");
		bookroomBook2BtnUp2.setOrigin(0, 0);
		bookroomBook2BtnUp2.setDepth(950000);

		// bookroomBook2BtnDownOver2
		const bookroomBook2BtnDownOver2 = this.add.image(1393.9, 819.1, "bookroom", "Shape_233");
		bookroomBook2BtnDownOver2.setOrigin(0, 0);
		bookroomBook2BtnDownOver2.visible = false;
		bookroomBook2BtnDownOver2.setDepth(950000);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bookroom_news_paper_machine_2_idle",
			"phaserAnimationKey": "bookroom_news_paper_machine_2_idle_play",
			"textureKey": "bookroom",
			"framePrefix": "bookroom_news_paper_machine_2_idle_",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "bookroom_news_paper_machine_3_idle",
			"phaserAnimationKey": "bookroom_news_paper_machine_3_idle_play",
			"textureKey": "bookroom",
			"framePrefix": "bookroom_news_paper_machine_3_idle_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		bookroomNewsPaperMachine2.play("bookroom_news_paper_machine_2_idle_play");
		bookroomNewsPaperMachine3.play("bookroom_news_paper_machine_3_idle_play");
		this.audioManager.play("bookroom_sfx_printingPress");
		// Creating animations ends here

		// bookRoomWalkTriggerPng
		const bookRoomWalkTriggerPng = this.physics.add.sprite(760, 480, "bookroom_walk_trigger");
		bookRoomWalkTriggerPng.alpha = 0.001;
		bookRoomWalkTriggerPng.alphaTopLeft = 0.001;
		bookRoomWalkTriggerPng.alphaTopRight = 0.001;
		bookRoomWalkTriggerPng.alphaBottomLeft = 0.001;
		bookRoomWalkTriggerPng.alphaBottomRight = 0.001;

		// bookRoomExitTriggerPng
		const bookRoomExitTriggerPng = this.add.image(1268, 408, "bookroom-hit-triggers", "bookRoomExitTriggerPng");
		bookRoomExitTriggerPng.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "bookroom_walk_trigger", null);

		// bookroomTable100GameTrigger
		const bookroomTable100GameTrigger = this.add.image(1118, 645, "bookroom-hit-triggers", "bookroomTable100GameTrigger");
		bookroomTable100GameTrigger.visible = false;

		// bookroomTable101GameTrigger
		const bookroomTable101GameTrigger = this.add.image(1243, 560, "bookroom-hit-triggers", "bookroomTable101GameTrigger");
		bookroomTable101GameTrigger.visible = false;

		// bookroomTable102GameTrigger
		const bookroomTable102GameTrigger = this.add.image(1737, 613, "bookroom-hit-triggers", "bookroomTable102GameTrigger");
		bookroomTable102GameTrigger.visible = false;

		// bookroomTable103GameTrigger
		const bookroomTable103GameTrigger = this.add.image(1285, 679, "bookroom-hit-triggers", "bookroomTable103GameTrigger");
		bookroomTable103GameTrigger.visible = false;

		// bookroomTable104GameTrigger
		const bookroomTable104GameTrigger = this.add.image(1170, 793, "bookroom-hit-triggers", "bookroomTable104GameTrigger");
		bookroomTable104GameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([bookRoomWalkTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([bookRoomExitTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_COFFEE_SHOP, 1270, 630);
		}]);
		this.triggers.push([bookroomTable100GameTrigger, () => {
			onTableTrigger(this, 100);
		}]);

		this.triggers.push([bookroomTable101GameTrigger, () => {
			onTableTrigger(this, 101);
		}]);

		this.triggers.push([bookroomTable103GameTrigger, () => {
			onTableTrigger(this, 103);
		}]);

		this.triggers.push([bookroomTable104GameTrigger, () => {
			onTableTrigger(this, 104);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		bookroomArtframesBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomMancalaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomGameBtn5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomBook1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroomBook2Btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, bookroomGameBtn, "mancala_hint", 1243.7, 513.4);
		addHint(this, bookroomGameBtn2, "mancala_hint", 1120.7, 601.4);
		addHint(this, bookroomGameBtn5, "mancala_hint", 1286.4, 631.5);
		addHint(this, bookroomGameBtn4, "mancala_hint", 1172.6, 744.4);

		bookroomArtframesBtn.on("pointerover", () => {
			bookroomArtframesBtnUp.visible = false;
			bookroomArtframesBtnUp2.visible = false;
			bookroomArtframesBtnUp3.visible = false;
			bookroomArtframesBtnUp4.visible = false;
			bookroomArtframesBtnUp5.visible = false;
			bookroomArtframesBtnUp6.visible = false;
			bookroomArtframesBtnDownOver.visible = true;
			bookroomArtframesBtnDownOver2.visible = true;
			bookroomArtframesBtnDownOver3.visible = true;
			bookroomArtframesBtnDownOver4.visible = true;
			bookroomArtframesBtnDownOver5.visible = true;
			bookroomArtframesBtnDownOver6.visible = true;
		});

		bookroomArtframesBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_PENGUIN_ART);
		});
		bookroomArtframesBtn.on("pointerout", () => {
			bookroomArtframesBtnUp.visible = true;
			bookroomArtframesBtnUp2.visible = true;
			bookroomArtframesBtnUp3.visible = true;
			bookroomArtframesBtnUp4.visible = true;
			bookroomArtframesBtnUp5.visible = true;
			bookroomArtframesBtnUp6.visible = true;
			bookroomArtframesBtnDownOver.visible = false;
			bookroomArtframesBtnDownOver2.visible = false;
			bookroomArtframesBtnDownOver3.visible = false;
			bookroomArtframesBtnDownOver4.visible = false;
			bookroomArtframesBtnDownOver5.visible = false;
			bookroomArtframesBtnDownOver6.visible = false;
		});

		bookroomMancalaBtn.on("pointerover", () => {
			bookroomMancalaBtnDownOver.visible = true;
		});

		bookroomMancalaBtn.on("pointerout", () => {
			bookroomMancalaBtnDownOver.visible = false;
		});

		bookroomDoorBtn.on("pointerover", () => {
			bookroomDoorBtnDownOver.visible = true;
			this.audioManager.play("bookroom_sfx_LightOn");
		});

		bookroomDoorBtn.on("pointerout", () => {
			bookroomDoorBtnDownOver.visible = false;
			this.audioManager.play("bookroom_sfx_LightOff");
		});

		bookroomBook1Btn.on("pointerover", () => {
			bookroomBook1BtnUp.visible = false;
			bookroomBook1BtnDownOver.visible = true;
			bookroomBook1BtnDownOver2.visible = true;
		});

		bookroomBook1Btn.on("pointerout", () => {
			bookroomBook1BtnUp.visible = true;
			bookroomBook1BtnDownOver.visible = false;
			bookroomBook1BtnDownOver2.visible = false;
		});

		bookroomBook2Btn.on("pointerover", () => {
			bookroomBook2BtnUp.visible = false;
			bookroomBook2BtnUp2.visible = false;
			bookroomBook2BtnDownOver.visible = true;
			bookroomBook2BtnDownOver2.visible = true;
			this.audioManager.play("bookroom_sfx_BookOpen");
		});

		bookroomBook2Btn.on("pointerout", () => {
			bookroomBook2BtnUp.visible = true;
			bookroomBook2BtnUp2.visible = true;
			bookroomBook2BtnDownOver.visible = false;
			bookroomBook2BtnDownOver2.visible = false;
			this.audioManager.play("bookroom_sfx_BookClose");
		});
		bookroomBook1Btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_LIBRARY);
		});
		bookroomBook2Btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_LIBRARY);
		});

		bookroomGameBtn.on("pointerup", () => {
			onTableClick(this, bookroomTable101GameTrigger);
		});

		bookroomGameBtn2.on("pointerup", () => {
			onTableClick(this, bookroomTable100GameTrigger);
		});

		bookroomGameBtn4.on("pointerup", () => {
			onTableClick(this, bookroomTable104GameTrigger);
		});

		bookroomGameBtn5.on("pointerup", () => {
			onTableClick(this, bookroomTable103GameTrigger);
		});

		bookroomMancalaBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_MANCALA_HELP);
		});

		bookroomArtframesBtn.on("pointerup", () => {
			// TODO: showContent("ugc_wall")
		});
		bookroomDoorBtn.on("pointerup", () => {
			walkToPoint(this, 1262, 412);
		});
		// All interactive events end here

		setupTables(this, "modern_book", { 100: bookroomTable100, 101: bookroomTable101, 103: bookroomTable103, 104: bookroomTable104 }, "mancala");

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
