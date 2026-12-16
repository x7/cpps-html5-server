import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BOOK_ROOM, SCENE_ROOM_COFFEE_SHOP, SCENE_CLOSEUP_MANCALA_HELP, SCENE_CLOSEUP_PENGUIN_ART, SCENE_INTERFACE_LIBRARY } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { preloadTables } from '../../../../../../shared/game/tables/roomTables.js';
import { onTableClick, setupTables } from '../../tables/tableHelper.js';
import { addHint } from '../../../hintHelper.js';

export class BookRoomScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BOOK_ROOM, "Book Room");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "book",
			paths: ["assets/world/rooms/book/book.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "book_walking_trigger",
			paths: ["assets/world/rooms/book/book_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "book_music",
			paths: ["assets/world/rooms/book/book_music.mp3"]
		});

		preloadTables(this);
	}

	createContent() {
		// bookBackground9
		const bookBackground9 = this.add.image(-5.4, -3.6, "book", "DefineSprite_9");
		bookBackground9.setOrigin(0, 0);

		// bookBackground11
		const bookBackground11 = this.add.image(900.4, 215.6, "book", "DefineSprite_11");
		bookBackground11.setOrigin(0, 0);

		// bookBackground12
		const bookBackground12 = this.add.image(893.7, 36.7, "book", "Shape_12");
		bookBackground12.setOrigin(0, 0);

		// bookBackground14
		const bookBackground14 = this.add.image(914.3, 286.6, "book", "DefineSprite_14");
		bookBackground14.setOrigin(0, 0);

		// bookBackground15
		const bookBackground15 = this.add.image(504.5, 148.3, "book", "Shape_15");
		bookBackground15.setOrigin(0, 0);

		// bookBackground19
		const bookBackground19 = this.add.image(562.4, 123.5, "book", "DefineSprite_19");
		bookBackground19.setOrigin(0, 0);

		// bookBackground21
		const bookBackground21 = this.add.image(471.8, 255, "book", "DefineSprite_21");
		bookBackground21.setOrigin(0, 0);

		// bookBackground34
		const bookBackground34 = this.add.image(80.3, 68.4, "book", "DefineSprite_34");
		bookBackground34.setOrigin(0, 0);

		// bookBook1Btn
		const bookBook1Btn = this.add.image(104.9, 164.9, "book", "Shape_38");
		bookBook1Btn.setOrigin(0, 0);
		bookBook1Btn.alpha = 0.001;

		// bookBook1BtnDownOverUp
		const bookBook1BtnDownOverUp = this.add.image(148.9, 230.4, "book", "Shape_35");
		bookBook1BtnDownOverUp.setOrigin(0, 0);

		// bookBook1BtnUp
		const bookBook1BtnUp = this.add.image(178.7, 215.6, "book", "Shape_36");
		bookBook1BtnUp.setOrigin(0, 0);

		// bookBook1BtnDownOver
		const bookBook1BtnDownOver = this.add.image(133.8, 229.6, "book", "Shape_37");
		bookBook1BtnDownOver.setOrigin(0, 0);
		bookBook1BtnDownOver.visible = false;

		// bookBackground41
		const bookBackground41 = this.add.image(5.2, 341.1, "book", "DefineSprite_41");
		bookBackground41.setOrigin(0, 0);

		// bookBackground43
		const bookBackground43 = this.add.image(375.5, 469.9, "book", "DefineSprite_43");
		bookBackground43.setOrigin(0, 0);

		// bookBackground50
		const bookBackground50 = this.add.image(1197.9, 32.3, "book", "DefineSprite_50");
		bookBackground50.setOrigin(0, 0);

		// bookBackground52
		const bookBackground52 = this.add.image(1389.8, 37.6, "book", "DefineSprite_52");
		bookBackground52.setOrigin(0, 0);

		// bookBackground522
		const bookBackground522 = this.add.image(1100.4444, 43.8813, "book", "DefineSprite_52");
		bookBackground522.setOrigin(0, 0);
		bookBackground522.scaleX = 0.7634;
		bookBackground522.scaleY = 0.7634;
		bookBackground522.angle = -8.0282;

		// bookFrameBtn
		const bookFrameBtn = this.add.image(1094.9967, 139.5228, "book", "Shape_70");
		bookFrameBtn.setOrigin(0, 0);
		bookFrameBtn.scaleX = 0.9998;
		bookFrameBtn.scaleY = 0.9998;
		bookFrameBtn.angle = -1.8173;
		bookFrameBtn.alpha = 0.001;

		// bookFrameBtnUp
		const bookFrameBtnUp = this.add.image(1099.8616, 144.6702, "book", "Shape_53");
		bookFrameBtnUp.setOrigin(0, 0);
		bookFrameBtnUp.scaleX = 0.9998;
		bookFrameBtnUp.scaleY = 0.9998;
		bookFrameBtnUp.angle = -1.8173;

		// bookFrameBtnDownOver
		const bookFrameBtnDownOver = this.add.image(1091.6434, 141.0296, "book", "Shape_69");
		bookFrameBtnDownOver.setOrigin(0, 0);
		bookFrameBtnDownOver.scaleX = 0.9998;
		bookFrameBtnDownOver.scaleY = 0.9998;
		bookFrameBtnDownOver.angle = -1.8173;
		bookFrameBtnDownOver.visible = false;

		// bookFrameBtnUp2
		const bookFrameBtnUp2 = this.add.image(1367.6977, 165.7508, "book", "DefineSprite_60");
		bookFrameBtnUp2.setOrigin(0, 0);
		bookFrameBtnUp2.scaleX = 0.9997;
		bookFrameBtnUp2.scaleY = 0.9997;
		bookFrameBtnUp2.angle = 0.4777;

		// bookFrameBtnDownOver2
		const bookFrameBtnDownOver2 = this.add.image(1367.6946, 162.7788, "book", "DefineSprite_60");
		bookFrameBtnDownOver2.setOrigin(0, 0);
		bookFrameBtnDownOver2.scaleX = 1.03;
		bookFrameBtnDownOver2.scaleY = 1.03;
		bookFrameBtnDownOver2.angle = 0.478;
		bookFrameBtnDownOver2.visible = false;

		// bookFrameBtnUp3
		const bookFrameBtnUp3 = this.add.image(1144.2978, 136.6041, "book", "DefineSprite_62");
		bookFrameBtnUp3.setOrigin(0, 0);
		bookFrameBtnUp3.scaleX = 0.9997;
		bookFrameBtnUp3.scaleY = 0.9997;
		bookFrameBtnUp3.angle = 0.4777;

		// bookFrameBtnDownOver3
		const bookFrameBtnDownOver3 = this.add.image(1137.4958, 132.7775, "book", "DefineSprite_62");
		bookFrameBtnDownOver3.setOrigin(0, 0);
		bookFrameBtnDownOver3.scaleX = 1.03;
		bookFrameBtnDownOver3.scaleY = 1.03;
		bookFrameBtnDownOver3.angle = 0.478;
		bookFrameBtnDownOver3.visible = false;

		// bookFrameBtnUp4
		const bookFrameBtnUp4 = this.add.image(1098.0677, 217.6099, "book", "DefineSprite_64");
		bookFrameBtnUp4.setOrigin(0, 0);
		bookFrameBtnUp4.scaleX = 0.9997;
		bookFrameBtnUp4.scaleY = 0.9997;
		bookFrameBtnUp4.angle = 0.4777;

		// bookFrameBtnDownOver4
		const bookFrameBtnDownOver4 = this.add.image(1089.7986, 216.203, "book", "DefineSprite_64");
		bookFrameBtnDownOver4.setOrigin(0, 0);
		bookFrameBtnDownOver4.scaleX = 1.03;
		bookFrameBtnDownOver4.scaleY = 1.03;
		bookFrameBtnDownOver4.angle = 0.478;
		bookFrameBtnDownOver4.visible = false;

		// bookFrameBtnUp5
		const bookFrameBtnUp5 = this.add.image(1226.828, 287.2323, "book", "DefineSprite_66");
		bookFrameBtnUp5.setOrigin(0, 0);
		bookFrameBtnUp5.scaleX = 0.9997;
		bookFrameBtnUp5.scaleY = 0.9997;
		bookFrameBtnUp5.angle = 0.4777;

		// bookFrameBtnDownOver5
		const bookFrameBtnDownOver5 = this.add.image(1222.541, 287.9075, "book", "DefineSprite_66");
		bookFrameBtnDownOver5.setOrigin(0, 0);
		bookFrameBtnDownOver5.scaleX = 1.03;
		bookFrameBtnDownOver5.scaleY = 1.03;
		bookFrameBtnDownOver5.angle = 0.478;
		bookFrameBtnDownOver5.visible = false;

		// bookFrameBtnUp6
		const bookFrameBtnUp6 = this.add.image(1379.4324, 279.3204, "book", "DefineSprite_68");
		bookFrameBtnUp6.setOrigin(0, 0);
		bookFrameBtnUp6.scaleX = 0.9997;
		bookFrameBtnUp6.scaleY = 0.9997;
		bookFrameBtnUp6.angle = 0.4777;

		// bookFrameBtnDownOver6
		const bookFrameBtnDownOver6 = this.add.image(1379.726, 279.7568, "book", "DefineSprite_68");
		bookFrameBtnDownOver6.setOrigin(0, 0);
		bookFrameBtnDownOver6.scaleX = 1.03;
		bookFrameBtnDownOver6.scaleY = 1.03;
		bookFrameBtnDownOver6.angle = 0.478;
		bookFrameBtnDownOver6.visible = false;

		// bookBackground73
		const bookBackground73 = this.add.image(1009.8, -3.9, "book", "DefineSprite_73");
		bookBackground73.setOrigin(0, 0);

		// bookBackground75
		const bookBackground75 = this.add.image(1004.1, -6.2, "book", "DefineSprite_75");
		bookBackground75.setOrigin(0, 0);

		// bookBackground76
		const bookBackground76 = this.add.image(1046.5, -9.5, "book", "Shape_76");
		bookBackground76.setOrigin(0, 0);

		// bookBackground94
		const bookBackground94 = this.add.image(718.9, 96.2, "book", "DefineSprite_94");
		bookBackground94.setOrigin(0, 0);

		// bookMancalaBtn
		const bookMancalaBtn = this.add.zone(789.9, 183.85, 151.6, 180.9);

		// bookMancalaBtnDownOverUp
		const bookMancalaBtnDownOverUp = this.add.image(728.6, 110.7, "book", "Shape_77");
		bookMancalaBtnDownOverUp.setOrigin(0, 0);

		// bookMancalaBtnDownOver
		const bookMancalaBtnDownOver = this.add.image(718.9, 96.2, "book", "Shape_81");
		bookMancalaBtnDownOver.setOrigin(0, 0);
		bookMancalaBtnDownOver.visible = false;

		// bookMancalaBtnDownOverUp2
		const bookMancalaBtnDownOverUp2 = this.add.image(721.9, 99.6, "book", "Shape_78");
		bookMancalaBtnDownOverUp2.setOrigin(0, 0);

		// bookMancalaBtnDownOverUp3
		const bookMancalaBtnDownOverUp3 = this.add.image(733.2, 112.3, "book", "Text_80");
		bookMancalaBtnDownOverUp3.setOrigin(0, 0);

		// book103
		const book103 = this.add.image(72.8, 520.3, "book", "DefineSprite_103");
		book103.setOrigin(0, 0);
		book103.setDepth(250036);

		// book105
		const book105 = this.add.image(60.1, 562.8, "book", "DefineSprite_105");
		book105.setOrigin(0, 0);
		book105.setDepth(323030);

		// book107
		const book107 = this.add.image(67.8, 769.6, "book", "DefineSprite_107");
		book107.setOrigin(0, 0);
		book107.setDepth(376007);

		// book109
		const book109 = this.add.image(15, 717.3, "book", "DefineSprite_109");
		book109.setOrigin(0, 0);
		book109.setDepth(376007);

		// book111
		const book111 = this.add.image(40.2, 674.7, "book", "DefineSprite_111");
		book111.setOrigin(0, 0);
		book111.setDepth(376007);

		// book113
		const book113 = this.add.image(64.4, 693.6, "book", "DefineSprite_113");
		book113.setOrigin(0, 0);
		book113.setDepth(376007);

		// book115
		const book115 = this.add.image(47, 595.1, "book", "DefineSprite_115");
		book115.setOrigin(0, 0);
		book115.setDepth(376007);

		// book117
		const book117 = this.add.image(173.5, 663.2, "book", "DefineSprite_117");
		book117.setOrigin(0, 0);
		book117.setDepth(376007);

		// bookTable1012
		const bookTable1012 = this.add.sprite(1000.8, 378.6, "book", "DefineSprite_128/DefineSprite_128_0001");
		bookTable1012.setOrigin(0, 0);
		bookTable1012.visible = false;
		bookTable1012.scaleX = -0.7169;
		bookTable1012.scaleY = 0.7247;
		bookTable1012.setDepth(224471);

		// bookTable101States
		const bookTable101States = this.add.sprite(886, 394, "book", "bookTable101States0001");
		bookTable101States.setOrigin(0, 0);
		bookTable101States.setDepth(224471);

		// bookGameBtn
		const bookGameBtn = this.add.image(981, 378.6, "book", "Shape_120");
		bookGameBtn.setOrigin(0, 0);
		bookGameBtn.scaleX = -2;
		bookGameBtn.scaleY = 2;
		bookGameBtn.alpha = 0.001;
		bookGameBtn.setDepth(224471);

		// bookTable1002
		const bookTable1002 = this.add.sprite(700.8, 378.6, "book", "DefineSprite_128/DefineSprite_128_0001");
		bookTable1002.setOrigin(0, 0);
		bookTable1002.visible = false;
		bookTable1002.scaleX = -0.7169;
		bookTable1002.scaleY = 0.7247;
		bookTable1002.setDepth(224321);

		// bookTable100States
		const bookTable100States = this.add.sprite(586, 394, "book", "bookTable100States0001");
		bookTable100States.setOrigin(0, 0);
		bookTable100States.setDepth(224321);

		// bookGameBtn2
		const bookGameBtn2 = this.add.image(681, 378.6, "book", "Shape_120");
		bookGameBtn2.setOrigin(0, 0);
		bookGameBtn2.scaleX = -2;
		bookGameBtn2.scaleY = 2;
		bookGameBtn2.alpha = 0.001;
		bookGameBtn2.setDepth(224321);

		// bookTable1022
		const bookTable1022 = this.add.sprite(480.8, 578.6, "book", "DefineSprite_128/DefineSprite_128_0001");
		bookTable1022.setOrigin(0, 0);
		bookTable1022.visible = false;
		bookTable1022.scaleX = -0.7169;
		bookTable1022.scaleY = 0.7247;
		bookTable1022.setDepth(324211);

		// bookTable102States
		const bookTable102States = this.add.sprite(366, 594, "book", "bookTable102States0001");
		bookTable102States.setOrigin(0, 0);
		bookTable102States.setDepth(324211);

		// bookGameBtn3
		const bookGameBtn3 = this.add.image(461, 578.6, "book", "Shape_120");
		bookGameBtn3.setOrigin(0, 0);
		bookGameBtn3.scaleX = -2;
		bookGameBtn3.scaleY = 2;
		bookGameBtn3.alpha = 0.001;
		bookGameBtn3.setDepth(324211);

		// bookTable1042
		const bookTable1042 = this.add.sprite(1260.8, 678.6, "book", "DefineSprite_128/DefineSprite_128_0001");
		bookTable1042.setOrigin(0, 0);
		bookTable1042.visible = false;
		bookTable1042.scaleX = -0.7169;
		bookTable1042.scaleY = 0.7247;
		bookTable1042.setDepth(374601);

		// bookTable104States
		const bookTable104States = this.add.sprite(1146, 694, "book", "bookTable104States0001");
		bookTable104States.setOrigin(0, 0);
		bookTable104States.setDepth(374601);

		// bookGameBtn4
		const bookGameBtn4 = this.add.image(1241, 678.6, "book", "Shape_120");
		bookGameBtn4.setOrigin(0, 0);
		bookGameBtn4.scaleX = -2;
		bookGameBtn4.scaleY = 2;
		bookGameBtn4.alpha = 0.001;
		bookGameBtn4.setDepth(374601);

		// bookTable1032
		const bookTable1032 = this.add.sprite(853.5, 613.7, "book", "DefineSprite_128/DefineSprite_128_0001");
		bookTable1032.setOrigin(0, 0);
		bookTable1032.visible = false;
		bookTable1032.scaleX = -0.7169;
		bookTable1032.scaleY = 0.7247;
		bookTable1032.setDepth(342397);

		// bookTable103States
		const bookTable103States = this.add.sprite(738, 629, "book", "bookTable103States0001");
		bookTable103States.setOrigin(0, 0);
		bookTable103States.setDepth(342397);

		// bookGameBtn5
		const bookGameBtn5 = this.add.image(833.7, 613.7, "book", "Shape_120");
		bookGameBtn5.setOrigin(0, 0);
		bookGameBtn5.scaleX = -2;
		bookGameBtn5.scaleY = 2;
		bookGameBtn5.alpha = 0.001;
		bookGameBtn5.setDepth(342397);

		// bookBook2Btn
		const bookBook2Btn = this.add.zone(1431.55, 870.6832, 96.5, 135.3217);
		bookBook2Btn.setDepth(FOREGROUND_DEPTH);

		// bookBook2BtnUp
		const bookBook2BtnUp = this.add.image(1386.5, 803.0223, "book", "Shape_129");
		bookBook2BtnUp.setOrigin(0, 0);
		bookBook2BtnUp.scaleY = 1.0009;
		bookBook2BtnUp.setDepth(FOREGROUND_DEPTH);

		// bookBook2BtnDownOver
		const bookBook2BtnDownOver = this.add.image(1383.3, 803.0223, "book", "Shape_131");
		bookBook2BtnDownOver.setOrigin(0, 0);
		bookBook2BtnDownOver.scaleY = 1.0009;
		bookBook2BtnDownOver.visible = false;
		bookBook2BtnDownOver.setDepth(FOREGROUND_DEPTH);

		// bookBook2BtnUp2
		const bookBook2BtnUp2 = this.add.image(1398, 831.0475, "book", "Shape_130");
		bookBook2BtnUp2.setOrigin(0, 0);
		bookBook2BtnUp2.scaleY = 1.0009;
		bookBook2BtnUp2.setDepth(FOREGROUND_DEPTH);

		// bookBook2BtnDownOver2
		const bookBook2BtnDownOver2 = this.add.image(1393.9, 819.8374, "book", "Shape_132");
		bookBook2BtnDownOver2.setOrigin(0, 0);
		bookBook2BtnDownOver2.scaleY = 1.0009;
		bookBook2BtnDownOver2.visible = false;
		bookBook2BtnDownOver2.setDepth(FOREGROUND_DEPTH);

		// bookWalkingTrigger
		const bookWalkingTrigger = this.add.image(760, 416, "book_walking_trigger");
		bookWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 416, "book_walking_trigger");

		// bookCoffeeExit
		const bookCoffeeExit = this.add.image(1178.2024, 414.8, "book", "DefineSprite_97");
		bookCoffeeExit.setOrigin(0, 0);
		bookCoffeeExit.scaleX = 1.6666;
		bookCoffeeExit.scaleY = 0.9;
		bookCoffeeExit.alpha = 0.001;
		this.triggers.push([bookCoffeeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_COFFEE_SHOP, 1120, 800);
		}]);

		// Setting all interactives sprites starts here
		bookBook1Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookFrameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookMancalaBtn.setInteractive({ useHandCursor: true });
		bookGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookGameBtn5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookBook2Btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(bookGameBtn, "mancala_hint", 941, 362.6);
		addHint(bookGameBtn2, "mancala_hint", 641, 362.6);
		addHint(bookGameBtn3, "mancala_hint", 421, 562.6);
		addHint(bookGameBtn4, "mancala_hint", 1201, 662.6);
		addHint(bookGameBtn5, "mancala_hint", 793.7, 597.7);

		bookBook1Btn.on("pointerover", () => {
			bookBook1BtnUp.visible = false;
			bookBook1BtnDownOver.visible = true;
		});

		bookBook1Btn.on("pointerout", () => {
			bookBook1BtnUp.visible = true;
			bookBook1BtnDownOver.visible = false;
		});

		bookFrameBtn.on("pointerover", () => {
			bookFrameBtnUp.visible = false;
			bookFrameBtnUp2.visible = false;
			bookFrameBtnUp3.visible = false;
			bookFrameBtnUp4.visible = false;
			bookFrameBtnUp5.visible = false;
			bookFrameBtnUp6.visible = false;
			bookFrameBtnDownOver.visible = true;
			bookFrameBtnDownOver2.visible = true;
			bookFrameBtnDownOver3.visible = true;
			bookFrameBtnDownOver4.visible = true;
			bookFrameBtnDownOver5.visible = true;
			bookFrameBtnDownOver6.visible = true;
		});

		bookFrameBtn.on("pointerout", () => {
			bookFrameBtnUp.visible = true;
			bookFrameBtnUp2.visible = true;
			bookFrameBtnUp3.visible = true;
			bookFrameBtnUp4.visible = true;
			bookFrameBtnUp5.visible = true;
			bookFrameBtnUp6.visible = true;
			bookFrameBtnDownOver.visible = false;
			bookFrameBtnDownOver2.visible = false;
			bookFrameBtnDownOver3.visible = false;
			bookFrameBtnDownOver4.visible = false;
			bookFrameBtnDownOver5.visible = false;
			bookFrameBtnDownOver6.visible = false;
		});

		bookMancalaBtn.on("pointerover", () => {
			bookMancalaBtnDownOver.visible = true;
		});

		bookMancalaBtn.on("pointerout", () => {
			bookMancalaBtnDownOver.visible = false;
		});

		bookBook2Btn.on("pointerover", () => {
			bookBook2BtnUp.visible = false;
			bookBook2BtnUp2.visible = false;
			bookBook2BtnDownOver.visible = true;
			bookBook2BtnDownOver2.visible = true;
		});

		bookBook2Btn.on("pointerout", () => {
			bookBook2BtnUp.visible = true;
			bookBook2BtnUp2.visible = true;
			bookBook2BtnDownOver.visible = false;
			bookBook2BtnDownOver2.visible = false;
		});

		bookMancalaBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_MANCALA_HELP);
		});

		bookBook1Btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_LIBRARY);
		});

		bookBook2Btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_LIBRARY);
		});

		bookFrameBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_PENGUIN_ART);
		});
		bookGameBtn.on("pointerup", () => {
			onTableClick(this, 101);
		});

		bookGameBtn2.on("pointerup", () => {
			onTableClick(this, 100);
		});

		bookGameBtn3.on("pointerup", () => {
			onTableClick(this, 102);
		});

		bookGameBtn4.on("pointerup", () => {
			onTableClick(this, 104);
		});

		bookGameBtn5.on("pointerup", () => {
			onTableClick(this, 103);
		});

		bookGameBtn2.on("pointerover", () => {
			bookTable100States.setFrame("bookTable100States0002");
		});

		bookGameBtn2.on("pointerout", () => {
			bookTable100States.setFrame("bookTable100States0001");
		});

		bookGameBtn.on("pointerover", () => {
			bookTable101States.setFrame("bookTable101States0002");
		});

		bookGameBtn.on("pointerout", () => {
			bookTable101States.setFrame("bookTable101States0001");
		});

		bookGameBtn3.on("pointerover", () => {
			bookTable102States.setFrame("bookTable102States0002");
		});

		bookGameBtn3.on("pointerout", () => {
			bookTable102States.setFrame("bookTable102States0001");
		});

		bookGameBtn5.on("pointerover", () => {
			bookTable103States.setFrame("bookTable103States0002");
		});

		bookGameBtn5.on("pointerout", () => {
			bookTable103States.setFrame("bookTable103States0001");
		});

		bookGameBtn4.on("pointerover", () => {
			bookTable104States.setFrame("bookTable104States0002");
		});

		bookGameBtn4.on("pointerout", () => {
			bookTable104States.setFrame("bookTable104States0001");
		});
		// All interactive events end here

		setupTables(this, "old_book", { 100: bookTable100States, 101: bookTable101States, 102: bookTable102States, 103: bookTable103States, 104: bookTable104States }, "mancala");

		playMusic(this, "book_music");

		super.createContent(1260, 560);
	}
}
