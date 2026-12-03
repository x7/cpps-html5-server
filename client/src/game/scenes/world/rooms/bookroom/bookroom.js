import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_BOOK_ROOM, SCENE_ROOM_COFFEE_SHOP } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "bookroom",
			paths: ["assets/world/rooms/bookroom/bookroom-pack.json"]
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
	}

	createContent() {
		// bookroom_background_25
		const bookroom_background_25 = this.add.image(244.2, 339.4, "bookroom", "Shape_25");
		bookroom_background_25.setOrigin(0, 0);

		// bookroom_background_31
		const bookroom_background_31 = this.add.image(-122.6, -11.2, "bookroom", "DefineSprite_31");
		bookroom_background_31.setOrigin(0, 0);

		// bookroom_background_44
		const bookroom_background_44 = this.add.image(901.7, 75.6, "bookroom", "DefineSprite_44");
		bookroom_background_44.setOrigin(0, 0);

		// bookroom_artframes_btn
		const bookroom_artframes_btn = this.add.image(468.5, 31.2, "bookroom", "Shape_57");
		bookroom_artframes_btn.setOrigin(0, 0);
		bookroom_artframes_btn.alpha = 0.001;

		// bookroom_artframes_btn_up
		const bookroom_artframes_btn_up = this.add.image(693.5, 103.4, "bookroom", "DefineSprite_46");
		bookroom_artframes_btn_up.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over
		const bookroom_artframes_btn_down_over = this.add.image(698.1682, 99.0207, "bookroom", "DefineSprite_46");
		bookroom_artframes_btn_down_over.setOrigin(0, 0);
		bookroom_artframes_btn_down_over.scaleX = 1.0699;
		bookroom_artframes_btn_down_over.scaleY = 1.0699;
		bookroom_artframes_btn_down_over.visible = false;

		// bookroom_artframes_btn_up_2
		const bookroom_artframes_btn_up_2 = this.add.image(586.7, 108.8, "bookroom", "DefineSprite_48");
		bookroom_artframes_btn_up_2.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over_2
		const bookroom_artframes_btn_down_over_2 = this.add.image(583.9762, 104.769, "bookroom", "DefineSprite_48");
		bookroom_artframes_btn_down_over_2.setOrigin(0, 0);
		bookroom_artframes_btn_down_over_2.scaleX = 1.0699;
		bookroom_artframes_btn_down_over_2.scaleY = 1.0699;
		bookroom_artframes_btn_down_over_2.visible = false;

		// bookroom_artframes_btn_up_3
		const bookroom_artframes_btn_up_3 = this.add.image(485.9, 196, "bookroom", "DefineSprite_50");
		bookroom_artframes_btn_up_3.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over_3
		const bookroom_artframes_btn_down_over_3 = this.add.image(476.0762, 198.069, "bookroom", "DefineSprite_50");
		bookroom_artframes_btn_down_over_3.setOrigin(0, 0);
		bookroom_artframes_btn_down_over_3.scaleX = 1.0699;
		bookroom_artframes_btn_down_over_3.scaleY = 1.0699;
		bookroom_artframes_btn_down_over_3.visible = false;

		// bookroom_artframes_btn_up_4
		const bookroom_artframes_btn_up_4 = this.add.image(514.3, 116.1, "bookroom", "DefineSprite_52");
		bookroom_artframes_btn_up_4.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over_4
		const bookroom_artframes_btn_down_over_4 = this.add.image(506.5212, 112.621, "bookroom", "DefineSprite_52");
		bookroom_artframes_btn_down_over_4.setOrigin(0, 0);
		bookroom_artframes_btn_down_over_4.scaleX = 1.0699;
		bookroom_artframes_btn_down_over_4.scaleY = 1.0699;
		bookroom_artframes_btn_down_over_4.visible = false;

		// bookroom_artframes_btn_up_5
		const bookroom_artframes_btn_up_5 = this.add.image(703.3, 174.6, "bookroom", "DefineSprite_54");
		bookroom_artframes_btn_up_5.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over_5
		const bookroom_artframes_btn_down_over_5 = this.add.image(708.6907, 175.2224, "bookroom", "DefineSprite_54");
		bookroom_artframes_btn_down_over_5.setOrigin(0, 0);
		bookroom_artframes_btn_down_over_5.scaleX = 1.0699;
		bookroom_artframes_btn_down_over_5.scaleY = 1.0699;
		bookroom_artframes_btn_down_over_5.visible = false;

		// bookroom_artframes_btn_up_6
		const bookroom_artframes_btn_up_6 = this.add.image(596.2, 203.1, "bookroom", "DefineSprite_56");
		bookroom_artframes_btn_up_6.setOrigin(0, 0);

		// bookroom_artframes_btn_down_over_6
		const bookroom_artframes_btn_down_over_6 = this.add.image(594.1328, 205.6332, "bookroom", "DefineSprite_56");
		bookroom_artframes_btn_down_over_6.setOrigin(0, 0);
		bookroom_artframes_btn_down_over_6.scaleX = 1.0699;
		bookroom_artframes_btn_down_over_6.scaleY = 1.0699;
		bookroom_artframes_btn_down_over_6.visible = false;

		// bookroom_background_68
		const bookroom_background_68 = this.add.image(573.7, 53, "bookroom", "DefineSprite_68");
		bookroom_background_68.setOrigin(0, 0);

		// bookroom_background_84
		const bookroom_background_84 = this.add.image(1390.9, 167, "bookroom", "DefineSprite_84");
		bookroom_background_84.setOrigin(0, 0);

		// bookroom_mancala_btn
		const bookroom_mancala_btn = this.add.image(1396.9, 177, "bookroom", "Shape_69");
		bookroom_mancala_btn.setOrigin(0, 0);
		bookroom_mancala_btn.alpha = 0.001;

		// bookroom_mancala_btn_down_over_up
		const bookroom_mancala_btn_down_over_up = this.add.image(1396.9, 177, "bookroom", "Shape_69");
		bookroom_mancala_btn_down_over_up.setOrigin(0, 0);

		// bookroom_mancala_btn_down_over
		const bookroom_mancala_btn_down_over = this.add.image(1390.9, 167, "bookroom", "Shape_72");
		bookroom_mancala_btn_down_over.setOrigin(0, 0);
		bookroom_mancala_btn_down_over.visible = false;

		// bookroom_mancala_btn_down_over_up_2
		const bookroom_mancala_btn_down_over_up_2 = this.add.image(1393.4, 170.5, "bookroom", "Shape_70");
		bookroom_mancala_btn_down_over_up_2.setOrigin(0, 0);

		// bookroom_mancala_btn_down_over_up_3
		const bookroom_mancala_btn_down_over_up_3 = this.add.image(1402.9, 205.5, "bookroom", "Shape_71");
		bookroom_mancala_btn_down_over_up_3.setOrigin(0, 0);

		// bookroom_door_btn
		const bookroom_door_btn = this.add.image(1205.701, 245.8, "bookroom", "Shape_87");
		bookroom_door_btn.setOrigin(0, 0);
		bookroom_door_btn.scaleX = 3.0099;
		bookroom_door_btn.scaleY = 5.28;
		bookroom_door_btn.alpha = 0.001;

		// bookroom_door_btn_down_over
		const bookroom_door_btn_down_over = this.add.image(1211.4199, 252.136, "bookroom", "Shape_86");
		bookroom_door_btn_down_over.setOrigin(0, 0);
		bookroom_door_btn_down_over.scaleX = 3.0099;
		bookroom_door_btn_down_over.scaleY = 5.28;
		bookroom_door_btn_down_over.visible = false;

		// bookroom_table101
		const bookroom_table101 = this.add.sprite(1301.8, 498.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroom_table101.setOrigin(0, 0);
		bookroom_table101.scaleX = -0.7194;
		bookroom_table101.scaleY = 0.7315;

		// bookroom_game_btn
		const bookroom_game_btn = this.add.image(1282.1, 498.6, "bookroom", "Shape_87");
		bookroom_game_btn.setOrigin(0, 0);
		bookroom_game_btn.scaleX = -2;
		bookroom_game_btn.scaleY = 2;
		bookroom_game_btn.alpha = 0.001;

		// bookroom_table100
		const bookroom_table100 = this.add.sprite(1178.8, 586.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroom_table100.setOrigin(0, 0);
		bookroom_table100.scaleX = -0.7194;
		bookroom_table100.scaleY = 0.7315;

		// bookroom_game_btn_2
		const bookroom_game_btn_2 = this.add.image(1159.1, 586.6, "bookroom", "Shape_87");
		bookroom_game_btn_2.setOrigin(0, 0);
		bookroom_game_btn_2.scaleX = -2;
		bookroom_game_btn_2.scaleY = 2;
		bookroom_game_btn_2.alpha = 0.001;

		// bookroom_table102
		const bookroom_table102 = this.add.sprite(1797, 552.2, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroom_table102.setOrigin(0, 0);
		bookroom_table102.scaleX = -0.7194;
		bookroom_table102.scaleY = 0.7315;

		// bookroom_game_btn_3
		const bookroom_game_btn_3 = this.add.image(1777.3, 552.2, "bookroom", "Shape_87");
		bookroom_game_btn_3.setOrigin(0, 0);
		bookroom_game_btn_3.scaleX = -2;
		bookroom_game_btn_3.scaleY = 2;
		bookroom_game_btn_3.alpha = 0.001;

		// bookroom_table104
		const bookroom_table104 = this.add.sprite(1230.7, 729.6, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroom_table104.setOrigin(0, 0);
		bookroom_table104.scaleX = -0.7194;
		bookroom_table104.scaleY = 0.7315;

		// bookroom_game_btn_4
		const bookroom_game_btn_4 = this.add.image(1211, 729.6, "bookroom", "Shape_87");
		bookroom_game_btn_4.setOrigin(0, 0);
		bookroom_game_btn_4.scaleX = -2;
		bookroom_game_btn_4.scaleY = 2;
		bookroom_game_btn_4.alpha = 0.001;

		// bookroom_table103
		const bookroom_table103 = this.add.sprite(1344.5, 616.7, "bookroom", "DefineSprite_97/DefineSprite_97_0001");
		bookroom_table103.setOrigin(0, 0);
		bookroom_table103.scaleX = -0.7194;
		bookroom_table103.scaleY = 0.7315;

		// bookroom_game_btn_5
		const bookroom_game_btn_5 = this.add.image(1324.8, 616.7, "bookroom", "Shape_87");
		bookroom_game_btn_5.setOrigin(0, 0);
		bookroom_game_btn_5.scaleX = -2;
		bookroom_game_btn_5.scaleY = 2;
		bookroom_game_btn_5.alpha = 0.001;

		// bookroom_99
		const bookroom_99 = this.add.image(738.1, 656.4, "bookroom", "DefineSprite_99");
		bookroom_99.setOrigin(0, 0);

		// bookroom_101
		const bookroom_101 = this.add.image(576.3, 243.7, "bookroom", "DefineSprite_101");
		bookroom_101.setOrigin(0, 0);

		// bookroom_108
		const bookroom_108 = this.add.image(508.6, 337, "bookroom", "DefineSprite_108");
		bookroom_108.setOrigin(0, 0);

		// bookroom_110
		const bookroom_110 = this.add.image(769.8, 235.6, "bookroom", "DefineSprite_110");
		bookroom_110.setOrigin(0, 0);

		// bookroom_112
		const bookroom_112 = this.add.image(747.9, 360, "bookroom", "DefineSprite_112");
		bookroom_112.setOrigin(0, 0);

		// bookroom_114
		const bookroom_114 = this.add.image(807.7, 545.1, "bookroom", "DefineSprite_114");
		bookroom_114.setOrigin(0, 0);

		// bookroom_120
		const bookroom_120 = this.add.image(1310.7, 387.5, "bookroom", "DefineSprite_120");
		bookroom_120.setOrigin(0, 0);

		// bookroom_124
		const bookroom_124 = this.add.image(1360.6, 635.6, "bookroom", "DefineSprite_124");
		bookroom_124.setOrigin(0, 0);

		// bookroom_126
		const bookroom_126 = this.add.image(1378.7, 504.3, "bookroom", "DefineSprite_126");
		bookroom_126.setOrigin(0, 0);

		// bookroom_128
		const bookroom_128 = this.add.image(1278.5, 699.7, "bookroom", "DefineSprite_128");
		bookroom_128.setOrigin(0, 0);

		// bookroom_130
		const bookroom_130 = this.add.image(833.7, 633.4, "bookroom", "DefineSprite_130");
		bookroom_130.setOrigin(0, 0);

		// bookroom_132
		const bookroom_132 = this.add.image(955.1, 650.9, "bookroom", "DefineSprite_132");
		bookroom_132.setOrigin(0, 0);

		// bookroom_144
		const bookroom_144 = this.add.image(846.2, 156.8, "bookroom", "DefineSprite_144");
		bookroom_144.setOrigin(0, 0);

		// bookroom_146
		const bookroom_146 = this.add.image(770.9, -10.3, "bookroom", "DefineSprite_146");
		bookroom_146.setOrigin(0, 0);

		// bookroom_148
		const bookroom_148 = this.add.image(1007.3, 333.9, "bookroom", "DefineSprite_148");
		bookroom_148.setOrigin(0, 0);

		// bookroom_153
		const bookroom_153 = this.add.image(1001, 387, "bookroom", "DefineSprite_153");
		bookroom_153.setOrigin(0, 0);

		// bookroom_155
		const bookroom_155 = this.add.image(8.4, 716.4, "bookroom", "DefineSprite_155");
		bookroom_155.setOrigin(0, 0);

		// bookroom_157
		const bookroom_157 = this.add.image(135.8, 867.4, "bookroom", "DefineSprite_157");
		bookroom_157.setOrigin(0, 0);

		// bookroom_159
		const bookroom_159 = this.add.image(832.6, 426.2, "bookroom", "DefineSprite_159");
		bookroom_159.setOrigin(0, 0);

		// bookroom_book1_btn
		const bookroom_book1_btn = this.add.image(318.5, 177.2, "bookroom", "Shape_168");
		bookroom_book1_btn.setOrigin(0, 0);
		bookroom_book1_btn.alpha = 0.001;

		// bookroom_book1_btn_down_over
		const bookroom_book1_btn_down_over = this.add.image(314.5, 173.2, "bookroom", "Shape_166");
		bookroom_book1_btn_down_over.setOrigin(0, 0);
		bookroom_book1_btn_down_over.visible = false;

		// bookroom_book1_btn_down_over_up
		const bookroom_book1_btn_down_over_up = this.add.image(317, 175.8, "bookroom", "DefineSprite_163");
		bookroom_book1_btn_down_over_up.setOrigin(0, 0);

		// bookroom_book1_btn_down_over_up_2
		const bookroom_book1_btn_down_over_up_2 = this.add.image(341, 241.1, "bookroom", "Shape_164");
		bookroom_book1_btn_down_over_up_2.setOrigin(0, 0);

		// bookroom_book1_btn_up
		const bookroom_book1_btn_up = this.add.image(358.9, 233.6, "bookroom", "Shape_165");
		bookroom_book1_btn_up.setOrigin(0, 0);

		// bookroom_book1_btn_down_over_2
		const bookroom_book1_btn_down_over_2 = this.add.image(336.4, 240.6, "bookroom", "Shape_167");
		bookroom_book1_btn_down_over_2.setOrigin(0, 0);
		bookroom_book1_btn_down_over_2.visible = false;

		// bookroom_179
		const bookroom_179 = this.add.image(254.3, 337, "bookroom", "DefineSprite_179");
		bookroom_179.setOrigin(0, 0);

		// bookroom_bulletin
		const bookroom_bulletin = this.add.image(174.6, 481.3, "bookroom", "DefineSprite_189");
		bookroom_bulletin.setOrigin(0, 0);

		// bookroom_191
		const bookroom_191 = this.add.image(566.3, 704.6, "bookroom", "DefineSprite_191");
		bookroom_191.setOrigin(0, 0);

		// bookroom_191_2
		const bookroom_191_2 = this.add.image(446.3, 704.6, "bookroom", "DefineSprite_191");
		bookroom_191_2.setOrigin(0, 0);

		// bookroom_news_paper_machine
		const bookroom_news_paper_machine = this.add.image(-5, 507, "bookroom", "bookroom_news_paper_machine_idle_0001");
		bookroom_news_paper_machine.setOrigin(0, 0);

		// bookroom_news_paper_machine_2
		const bookroom_news_paper_machine_2 = this.add.sprite(-113.5, 462.8574, "bookroom", "bookroom_news_paper_machine_2_idle_0001");
		bookroom_news_paper_machine_2.setOrigin(0, 0);

		// bookroom_news_paper_machine_2_cover
		const bookroom_news_paper_machine_2_cover = this.add.image(229.9, 721.9, "bookroom", "bookroom_news_paper_machine_2_cover_idle_0001");
		bookroom_news_paper_machine_2_cover.setOrigin(0, 0);

		// bookroom_news_paper_machine_3
		const bookroom_news_paper_machine_3 = this.add.sprite(306.2, 743.3, "bookroom", "bookroom_news_paper_machine_3_idle_0001");
		bookroom_news_paper_machine_3.setOrigin(0, 0);

		// bookroom_foreground
		const bookroom_foreground = this.add.image(-110.1, -13.8, "bookroom", "DefineSprite_218");
		bookroom_foreground.setOrigin(0, 0);

		// bookroom_block
		const bookroom_block = this.add.image(-100, 0, "bookroom", "DefineSprite_220");
		bookroom_block.setOrigin(0, 0);
		bookroom_block.visible = false;

		// bookroom_coffee
		const bookroom_coffee = this.add.image(1167.2024, 347.6, "bookroom", "DefineSprite_222");
		bookroom_coffee.setOrigin(0, 0);
		bookroom_coffee.scaleX = 1.6666;
		bookroom_coffee.scaleY = 0.9;
		bookroom_coffee.visible = false;

		// bookroom_table101_2
		const bookroom_table101_2 = this.add.image(1322.8, 500.1, "bookroom", "DefineSprite_224");
		bookroom_table101_2.setOrigin(0, 0);
		bookroom_table101_2.scaleX = -1;
		bookroom_table101_2.visible = false;

		// bookroom_table100_2
		const bookroom_table100_2 = this.add.image(1198.5, 585.3, "bookroom", "DefineSprite_224");
		bookroom_table100_2.setOrigin(0, 0);
		bookroom_table100_2.scaleX = -1;
		bookroom_table100_2.visible = false;

		// bookroom_table102_2
		const bookroom_table102_2 = this.add.image(1816.9, 553.3, "bookroom", "DefineSprite_224");
		bookroom_table102_2.setOrigin(0, 0);
		bookroom_table102_2.scaleX = -1;
		bookroom_table102_2.visible = false;

		// bookroom_table103_2
		const bookroom_table103_2 = this.add.image(1365.6, 618.9, "bookroom", "DefineSprite_224");
		bookroom_table103_2.setOrigin(0, 0);
		bookroom_table103_2.scaleX = -1;
		bookroom_table103_2.visible = false;

		// bookroom_table104_2
		const bookroom_table104_2 = this.add.image(1250.7, 733.3, "bookroom", "DefineSprite_224");
		bookroom_table104_2.setOrigin(0, 0);
		bookroom_table104_2.scaleX = -1;
		bookroom_table104_2.visible = false;

		// bookroom_chair_trigger1
		const bookroom_chair_trigger1 = this.add.image(573.9, 717.9, "bookroom", "DefineSprite_226");
		bookroom_chair_trigger1.setOrigin(0, 0);
		bookroom_chair_trigger1.visible = false;

		// bookroom_chair_trigger2
		const bookroom_chair_trigger2 = this.add.image(457.9, 719.9, "bookroom", "DefineSprite_228");
		bookroom_chair_trigger2.setOrigin(0, 0);
		bookroom_chair_trigger2.visible = false;

		// bookroom_book2_btn
		const bookroom_book2_btn = this.add.zone(1431.55, 869.9, 96.5, 135.2);

		// bookroom_book2_btn_up
		const bookroom_book2_btn_up = this.add.image(1386.5, 802.3, "bookroom", "Shape_230");
		bookroom_book2_btn_up.setOrigin(0, 0);

		// bookroom_book2_btn_down_over
		const bookroom_book2_btn_down_over = this.add.image(1383.3, 802.3, "bookroom", "Shape_232");
		bookroom_book2_btn_down_over.setOrigin(0, 0);
		bookroom_book2_btn_down_over.visible = false;

		// bookroom_book2_btn_up_2
		const bookroom_book2_btn_up_2 = this.add.image(1398, 830.3, "bookroom", "Shape_231");
		bookroom_book2_btn_up_2.setOrigin(0, 0);

		// bookroom_book2_btn_down_over_2
		const bookroom_book2_btn_down_over_2 = this.add.image(1393.9, 819.1, "bookroom", "Shape_233");
		bookroom_book2_btn_down_over_2.setOrigin(0, 0);
		bookroom_book2_btn_down_over_2.visible = false;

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

		bookroom_news_paper_machine_2.play("bookroom_news_paper_machine_2_idle_play");
		bookroom_news_paper_machine_3.play("bookroom_news_paper_machine_3_idle_play");
		this.audioManager.play("bookroom_sfx_printingPress");
		// Creating animations ends here

		// book_room_walk_trigger_png
		const book_room_walk_trigger_png = this.physics.add.sprite(738, 477, "bookroom_walk_trigger");
		book_room_walk_trigger_png.scaleY = 1.0688214550772455;
		book_room_walk_trigger_png.alpha = 0.001;
		book_room_walk_trigger_png.alphaTopLeft = 0.001;
		book_room_walk_trigger_png.alphaTopRight = 0.001;
		book_room_walk_trigger_png.alphaBottomLeft = 0.001;
		book_room_walk_trigger_png.alphaBottomRight = 0.001;
		book_room_walk_trigger_png.body.setSize(1720, 964, false);

		// book_room_exit_trigger_png
		const book_room_exit_trigger_png = this.physics.add.sprite(1224, 339, "bookroom", "Trigger_book_room_exit_trigger");
		book_room_exit_trigger_png.scaleX = 0.8730536356382065;
		book_room_exit_trigger_png.scaleY = 0.8670730488886225;
		book_room_exit_trigger_png.angle = 90;
		book_room_exit_trigger_png.alpha = 0.001;
		book_room_exit_trigger_png.alphaTopLeft = 0.001;
		book_room_exit_trigger_png.alphaTopRight = 0.001;
		book_room_exit_trigger_png.alphaBottomLeft = 0.001;
		book_room_exit_trigger_png.alphaBottomRight = 0.001;
		book_room_exit_trigger_png.body.setSize(200, 120, false);

		this.collisionMap = this.createCollisionMap(this, 738, 477, "bookroom_walk_trigger", null);

		// bookroom_table100_game_trigger
		const bookroom_table100_game_trigger = this.add.rectangle(1118.5, 645.3, 160, 120);
		bookroom_table100_game_trigger.alpha = 0.001;
		bookroom_table100_game_trigger.isFilled = true;
		this.physics.add.existing(bookroom_table100_game_trigger);

		// bookroom_table101_game_trigger
		const bookroom_table101_game_trigger = this.add.rectangle(1242.8, 560.1, 160, 120);
		bookroom_table101_game_trigger.alpha = 0.001;
		bookroom_table101_game_trigger.isFilled = true;
		this.physics.add.existing(bookroom_table101_game_trigger);

		// bookroom_table103_game_trigger
		const bookroom_table103_game_trigger = this.add.rectangle(1285.6, 678.9, 160, 120);
		bookroom_table103_game_trigger.alpha = 0.001;
		bookroom_table103_game_trigger.isFilled = true;
		this.physics.add.existing(bookroom_table103_game_trigger);

		// bookroom_table104_game_trigger
		const bookroom_table104_game_trigger = this.add.rectangle(1170.7, 793.3, 160, 120);
		bookroom_table104_game_trigger.alpha = 0.001;
		bookroom_table104_game_trigger.isFilled = true;
		this.physics.add.existing(bookroom_table104_game_trigger);

		// Setting triggers starts here
		this.triggers.push([book_room_walk_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([book_room_exit_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_COFFEE_SHOP);
		}]);
		this.triggers.push([bookroom_table100_game_trigger, () => {
			onGameTrigger(this, "bookroom_table100_game_trigger");
		}]);

		this.triggers.push([bookroom_table101_game_trigger, () => {
			onGameTrigger(this, "bookroom_table101_game_trigger");
		}]);

		this.triggers.push([bookroom_table103_game_trigger, () => {
			onGameTrigger(this, "bookroom_table103_game_trigger");
		}]);

		this.triggers.push([bookroom_table104_game_trigger, () => {
			onGameTrigger(this, "bookroom_table104_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		bookroom_artframes_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_mancala_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_game_btn_5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_book1_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		bookroom_book2_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, bookroom_game_btn, "mancala_hint", 1243.7, 513.4);
		addHint(this, bookroom_game_btn_2, "mancala_hint", 1120.7, 601.4);
		addHint(this, bookroom_game_btn_5, "mancala_hint", 1286.4, 631.5);
		addHint(this, bookroom_game_btn_4, "mancala_hint", 1172.6, 744.4);

		bookroom_artframes_btn.on("pointerover", () => {
			bookroom_artframes_btn_up.visible = false;
			bookroom_artframes_btn_up_2.visible = false;
			bookroom_artframes_btn_up_3.visible = false;
			bookroom_artframes_btn_up_4.visible = false;
			bookroom_artframes_btn_up_5.visible = false;
			bookroom_artframes_btn_up_6.visible = false;
			bookroom_artframes_btn_down_over.visible = true;
			bookroom_artframes_btn_down_over_2.visible = true;
			bookroom_artframes_btn_down_over_3.visible = true;
			bookroom_artframes_btn_down_over_4.visible = true;
			bookroom_artframes_btn_down_over_5.visible = true;
			bookroom_artframes_btn_down_over_6.visible = true;
		});

		bookroom_artframes_btn.on("pointerout", () => {
			bookroom_artframes_btn_up.visible = true;
			bookroom_artframes_btn_up_2.visible = true;
			bookroom_artframes_btn_up_3.visible = true;
			bookroom_artframes_btn_up_4.visible = true;
			bookroom_artframes_btn_up_5.visible = true;
			bookroom_artframes_btn_up_6.visible = true;
			bookroom_artframes_btn_down_over.visible = false;
			bookroom_artframes_btn_down_over_2.visible = false;
			bookroom_artframes_btn_down_over_3.visible = false;
			bookroom_artframes_btn_down_over_4.visible = false;
			bookroom_artframes_btn_down_over_5.visible = false;
			bookroom_artframes_btn_down_over_6.visible = false;
		});

		bookroom_mancala_btn.on("pointerover", () => {
			bookroom_mancala_btn_down_over.visible = true;
		});

		bookroom_mancala_btn.on("pointerout", () => {
			bookroom_mancala_btn_down_over.visible = false;
		});

		bookroom_door_btn.on("pointerover", () => {
			bookroom_door_btn_down_over.visible = true;
			this.audioManager.play("bookroom_sfx_LightOn");
		});

		bookroom_door_btn.on("pointerout", () => {
			bookroom_door_btn_down_over.visible = false;
			this.audioManager.play("bookroom_sfx_LightOff");
		});

		bookroom_book1_btn.on("pointerover", () => {
			bookroom_book1_btn_up.visible = false;
			bookroom_book1_btn_down_over.visible = true;
			bookroom_book1_btn_down_over_2.visible = true;
		});

		bookroom_book1_btn.on("pointerout", () => {
			bookroom_book1_btn_up.visible = true;
			bookroom_book1_btn_down_over.visible = false;
			bookroom_book1_btn_down_over_2.visible = false;
		});

		bookroom_book2_btn.on("pointerover", () => {
			bookroom_book2_btn_up.visible = false;
			bookroom_book2_btn_up_2.visible = false;
			bookroom_book2_btn_down_over.visible = true;
			bookroom_book2_btn_down_over_2.visible = true;
			this.audioManager.play("bookroom_sfx_BookOpen");
		});

		bookroom_book2_btn.on("pointerout", () => {
			bookroom_book2_btn_up.visible = true;
			bookroom_book2_btn_up_2.visible = true;
			bookroom_book2_btn_down_over.visible = false;
			bookroom_book2_btn_down_over_2.visible = false;
			this.audioManager.play("bookroom_sfx_BookClose");
		});

		bookroom_mancala_btn.on("pointerup", () => {
			// TODO: showContent("mancala_help")
		});

		bookroom_book1_btn.on("pointerup", () => {
			// TODO: showContent("library")
		});

		bookroom_book2_btn.on("pointerup", () => {
			// TODO: showContent("library")
		});

		bookroom_artframes_btn.on("pointerup", () => {
			// TODO: showContent("ugc_wall")
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
