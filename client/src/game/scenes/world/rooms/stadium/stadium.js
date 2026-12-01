import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_SCHOOL, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_STADIUM } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"stadium_sfx_Banner_Down.mp3",
	"stadium_sfx_Banner_Up.mp3",
	"stadium_sfx_DoorClose.mp3",
	"stadium_sfx_DoorOpen.mp3",
	"stadium_sfx_GameEnd.mp3",
	"stadium_sfx_GameStart.mp3",
	"stadium_sfx_bounce_1.mp3",
	"stadium_sfx_bounce_2.mp3",
	"stadium_sfx_kick_1.mp3",
	"stadium_sfx_kick_2.mp3",
	"stadium_sfx_post_1.mp3",
	"stadium_sfx_post_2.mp3",
	"stadium_sfx_score_1.mp3",
	"stadium_sfx_score_2.mp3",
	"stadium_sfx_score_3.mp3",
	"stadium_sfx_stadium_chant_blue.mp3",
	"stadium_sfx_stadium_chant_green.mp3",
	"stadium_sfx_stadium_chant_red.mp3",
	"stadium_sfx_stadium_chant_yellow.mp3"
];

export class StadiumScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_STADIUM);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "stadium",
			paths: ["assets/world/rooms/stadium/stadium-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "stadium_walking_trigger",
			paths: ["assets/world/rooms/stadium/stadium_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/stadium/" + file]
			});
		}
	}

	createContent() {
		// stadium_bounding_box
		const stadium_bounding_box = this.add.image(90, 234, "stadium", "DefineSprite_53");
		stadium_bounding_box.setOrigin(0, 0);

		// stadium_puck
		const stadium_puck = this.add.image(745.2, 511.7, "stadium", "DefineSprite_56");
		stadium_puck.setOrigin(0, 0);

		// stadium_p9
		const stadium_p9 = this.add.image(296, 396, "stadium", "DefineSprite_58");
		stadium_p9.setOrigin(0, 0);

		// stadium_p1
		const stadium_p1 = this.add.image(1242, 482, "stadium", "DefineSprite_58");
		stadium_p1.setOrigin(0, 0);

		// stadium_p8
		const stadium_p8 = this.add.image(254, 486, "stadium", "DefineSprite_58");
		stadium_p8.setOrigin(0, 0);

		// stadium_p7
		const stadium_p7 = this.add.image(138, 662, "stadium", "DefineSprite_58");
		stadium_p7.setOrigin(0, 0);

		// stadium_p6
		const stadium_p6 = this.add.image(198, 770, "stadium", "DefineSprite_58");
		stadium_p6.setOrigin(0, 0);

		// stadium_p5
		const stadium_p5 = this.add.image(420, 806, "stadium", "DefineSprite_58");
		stadium_p5.setOrigin(0, 0);

		// stadium_p4
		const stadium_p4 = this.add.image(1112, 802, "stadium", "DefineSprite_58");
		stadium_p4.setOrigin(0, 0);

		// stadium_p3
		const stadium_p3 = this.add.image(1378, 776, "stadium", "DefineSprite_58");
		stadium_p3.setOrigin(0, 0);

		// stadium_p2
		const stadium_p2 = this.add.image(1350, 668, "stadium", "DefineSprite_58");
		stadium_p2.setOrigin(0, 0);

		// stadium_p10
		const stadium_p10 = this.add.image(474, 356, "stadium", "DefineSprite_58");
		stadium_p10.setOrigin(0, 0);

		// stadium_p0
		const stadium_p0 = this.add.image(1200, 400, "stadium", "DefineSprite_58");
		stadium_p0.setOrigin(0, 0);

		// stadium_p11
		const stadium_p11 = this.add.image(1044, 357, "stadium", "DefineSprite_58");
		stadium_p11.setOrigin(0, 0);

		// stadium_net_block_left
		const stadium_net_block_left = this.add.image(139.1013, 449.0279, "stadium", "DefineSprite_59");
		stadium_net_block_left.setOrigin(0, 0);
		stadium_net_block_left.scaleX = 1.0062;
		stadium_net_block_left.scaleY = 0.7431;

		// stadium_net_block_right
		const stadium_net_block_right = this.add.image(1217.1235, 458.9892, "stadium", "DefineSprite_59");
		stadium_net_block_right.setOrigin(0, 0);
		stadium_net_block_right.scaleX = 1.006;
		stadium_net_block_right.scaleY = 0.7434;

		// stadium_background
		const stadium_background = this.add.image(-172.9, -26.1, "stadium", "stadium_background_idle_0001");
		stadium_background.setOrigin(0, 0);

		// stadium_soccer_igloos_wall_103
		const stadium_soccer_igloos_wall_103 = this.add.image(1322, 186.9, "stadium", "DefineSprite_103");
		stadium_soccer_igloos_wall_103.setOrigin(0, 0);

		// stadium_igloo_exit_btn
		const stadium_igloo_exit_btn = this.add.image(1349.1, 116.3, "stadium", "Shape_107");
		stadium_igloo_exit_btn.setOrigin(0, 0);
		stadium_igloo_exit_btn.alpha = 0.001;

		// stadium_igloo_exit_btn_up
		const stadium_igloo_exit_btn_up = this.add.image(1674.7, 211, "stadium", "DefineSprite_106");
		stadium_igloo_exit_btn_up.setOrigin(0, 0);

		// stadium_igloo_exit_btn_down_over
		const stadium_igloo_exit_btn_down_over = this.add.image(1354.7, 211, "stadium", "DefineSprite_106");
		stadium_igloo_exit_btn_down_over.setOrigin(0, 0);
		stadium_igloo_exit_btn_down_over.visible = false;

		// stadium_bitmap_art
		const stadium_bitmap_art = this.add.image(1182.6, -4.1, "stadium", "DefineSprite_125");
		stadium_bitmap_art.setOrigin(0, 0);

		// stadium_stands_exit_128
		const stadium_stands_exit_128 = this.add.image(657.4, 159.6, "stadium", "DefineSprite_128");
		stadium_stands_exit_128.setOrigin(0, 0);

		// stadium_forts_door_btn
		const stadium_forts_door_btn = this.add.image(699.2, 197.6, "stadium", "Shape_137");
		stadium_forts_door_btn.setOrigin(0, 0);
		stadium_forts_door_btn.alpha = 0.001;

		// stadium_forts_door_btn_up
		const stadium_forts_door_btn_up = this.add.image(706.3, 180.3, "stadium", "Shape_129");
		stadium_forts_door_btn_up.setOrigin(0, 0);

		// stadium_forts_door_btn_down_over
		const stadium_forts_door_btn_down_over = this.add.image(708, 181.5, "stadium", "Shape_136");
		stadium_forts_door_btn_down_over.setOrigin(0, 0);
		stadium_forts_door_btn_down_over.visible = false;

		// stadium_forts_door_btn_up_2
		const stadium_forts_door_btn_up_2 = this.add.image(747.1, 230.7, "stadium", "DefineSprite_131");
		stadium_forts_door_btn_up_2.setOrigin(0, 0);

		// stadium_forts_door_btn_down_over_2
		const stadium_forts_door_btn_down_over_2 = this.add.image(736.7594, 217.949, "stadium", "DefineSprite_131");
		stadium_forts_door_btn_down_over_2.setOrigin(0, 0);
		stadium_forts_door_btn_down_over_2.scaleX = 0.9992;
		stadium_forts_door_btn_down_over_2.scaleY = 0.9992;
		stadium_forts_door_btn_down_over_2.angle = -15.2748;
		stadium_forts_door_btn_down_over_2.visible = false;

		// stadium_forts_door_btn_up_3
		const stadium_forts_door_btn_up_3 = this.add.image(788.8, 230.6, "stadium", "DefineSprite_133");
		stadium_forts_door_btn_up_3.setOrigin(0, 0);

		// stadium_forts_door_btn_down_over_3
		const stadium_forts_door_btn_down_over_3 = this.add.image(795.6957, 213.3282, "stadium", "DefineSprite_133");
		stadium_forts_door_btn_down_over_3.setOrigin(0, 0);
		stadium_forts_door_btn_down_over_3.scaleX = 0.9996;
		stadium_forts_door_btn_down_over_3.scaleY = 0.9996;
		stadium_forts_door_btn_down_over_3.angle = 7.0393;
		stadium_forts_door_btn_down_over_3.visible = false;

		// stadium_forts_door_btn_down_over_up
		const stadium_forts_door_btn_down_over_up = this.add.image(835.4, 236.3, "stadium", "DefineSprite_135");
		stadium_forts_door_btn_down_over_up.setOrigin(0, 0);

		// stadium_forts_door_btn_down_over_up_2
		const stadium_forts_door_btn_down_over_up_2 = this.add.image(717.6, 236, "stadium", "DefineSprite_135");
		stadium_forts_door_btn_down_over_up_2.setOrigin(0, 0);
		stadium_forts_door_btn_down_over_up_2.scaleX = -1;

		// stadium_play_sign
		const stadium_play_sign = this.add.image(690.9, 169.8, "stadium", "DefineSprite_158");
		stadium_play_sign.setOrigin(0, 0);

		// stadium_art
		const stadium_art = this.add.image(-83.7, 156, "stadium", "DefineSprite_179");
		stadium_art.setOrigin(0, 0);

		// stadium_team1_bench
		const stadium_team1_bench = this.add.sprite(313.4, 273.2, "stadium", "DefineSprite_195/DefineSprite_195_0001");
		stadium_team1_bench.setOrigin(0, 0);

		// stadium_team2_bench
		const stadium_team2_bench = this.add.sprite(894.7, 272.6, "stadium", "DefineSprite_205/DefineSprite_205_0001");
		stadium_team2_bench.setOrigin(0, 0);

		// stadium_arena_wall_210
		const stadium_arena_wall_210 = this.add.image(649.6, 280.6, "stadium", "DefineSprite_210");
		stadium_arena_wall_210.setOrigin(0, 0);

		// stadium_team1_goal_back
		const stadium_team1_goal_back = this.add.sprite(140.2, 385.8, "stadium", "DefineSprite_218/DefineSprite_218_0001");
		stadium_team1_goal_back.setOrigin(0, 0);

		// stadium_team2_goal_back
		const stadium_team2_goal_back = this.add.sprite(1373.7874, 385.7869, "stadium", "DefineSprite_221/DefineSprite_221_0001");
		stadium_team2_goal_back.setOrigin(0, 0);
		stadium_team2_goal_back.scaleX = -1.0006;
		stadium_team2_goal_back.scaleY = 1.0008;

		// stadium_team1_goal_front
		const stadium_team1_goal_front = this.add.sprite(134.7, 385.9, "stadium", "DefineSprite_228/DefineSprite_228_0001");
		stadium_team1_goal_front.setOrigin(0, 0);

		// stadium_team2_goal_front
		const stadium_team2_goal_front = this.add.sprite(1596.5, 338.4, "stadium", "DefineSprite_241/DefineSprite_241_0001");
		stadium_team2_goal_front.setOrigin(0, 0);
		stadium_team2_goal_front.scaleX = -1.0003;
		stadium_team2_goal_front.scaleY = 1.0004;

		// stadium_243
		const stadium_243 = this.add.image(1438.2, 356.3, "stadium", "DefineSprite_243");
		stadium_243.setOrigin(0, 0);

		// stadium_245
		const stadium_245 = this.add.image(1401.9, 370.2, "stadium", "DefineSprite_245");
		stadium_245.setOrigin(0, 0);

		// stadium_247
		const stadium_247 = this.add.image(1456.5, 428.6, "stadium", "DefineSprite_247");
		stadium_247.setOrigin(0, 0);

		// stadium_249
		const stadium_249 = this.add.image(343.1901, 149.0326, "stadium", "DefineSprite_249");
		stadium_249.setOrigin(0, 0);
		stadium_249.scaleX = -1.0172;
		stadium_249.scaleY = 1.0077;

		// stadium_251
		const stadium_251 = this.add.image(503.1, 191.8, "stadium", "DefineSprite_251");
		stadium_251.setOrigin(0, 0);

		// stadium_249_2
		const stadium_249_2 = this.add.image(1076.7935, 104.6005, "stadium", "DefineSprite_249");
		stadium_249_2.setOrigin(0, 0);
		stadium_249_2.scaleX = 1.0169;
		stadium_249_2.scaleY = 1.0074;
		stadium_249_2.angle = -1.9919;

		// stadium_257
		const stadium_257 = this.add.image(1187.6, 176.8, "stadium", "DefineSprite_257");
		stadium_257.setOrigin(0, 0);

		// stadium_261
		const stadium_261 = this.add.image(937.8, 195.1, "stadium", "DefineSprite_261");
		stadium_261.setOrigin(0, 0);

		// stadium_261_2
		const stadium_261_2 = this.add.image(641.4, 131.9, "stadium", "DefineSprite_261");
		stadium_261_2.setOrigin(0, 0);

		// stadium_foreground_277
		const stadium_foreground_277 = this.add.image(-4, 496, "stadium", "DefineSprite_277");
		stadium_foreground_277.setOrigin(0, 0);

		// stadium_score_board
		const stadium_score_board = this.add.image(-344.7, 46.6, "stadium", "stadium_score_board_idle_0001");
		stadium_score_board.setOrigin(0, 0);

		// stadium_confetti
		const stadium_confetti = this.add.image(-25.8, -43.4, "stadium", "stadium_confetti_idle_0001");
		stadium_confetti.setOrigin(0, 0);

		// stadium_code_art_team1
		const stadium_code_art_team1 = this.add.sprite(39.3, -93, "stadium", "DefineSprite_739/DefineSprite_739_0001");
		stadium_code_art_team1.setOrigin(0, 0);

		// stadium_code_art_team2
		const stadium_code_art_team2 = this.add.sprite(117.3, -93, "stadium", "DefineSprite_741/DefineSprite_741_0001");
		stadium_code_art_team2.setOrigin(0, 0);

		// stadium_block
		const stadium_block = this.add.image(0, 0, "stadium", "DefineSprite_743");
		stadium_block.setOrigin(0, 0);
		stadium_block.visible = false;

		// stadium_forts
		const stadium_forts = this.add.image(695.6, 235.9, "stadium", "DefineSprite_745");
		stadium_forts.setOrigin(0, 0);
		stadium_forts.visible = false;

		// stadium_igloos
		const stadium_igloos = this.add.image(1364.3, 271.8, "stadium", "DefineSprite_747");
		stadium_igloos.setOrigin(0, 0);
		stadium_igloos.visible = false;

		// stadium_team1_banner_spot
		const stadium_team1_banner_spot = this.add.image(269.3, 120.1, "stadium", "DefineSprite_749");
		stadium_team1_banner_spot.setOrigin(0, 0);
		stadium_team1_banner_spot.visible = false;

		// stadium_team2_banner_spot
		const stadium_team2_banner_spot = this.add.image(779.8, 120.5, "stadium", "DefineSprite_751");
		stadium_team2_banner_spot.setOrigin(0, 0);
		stadium_team2_banner_spot.visible = false;

		// stadium_interface
		const stadium_interface = this.add.image(239, -81, "stadium", "DefineSprite_774");
		stadium_interface.setOrigin(0, 0);

		// stadium_sports_btn
		const stadium_sports_btn = this.add.zone(1405.55, 865.65, 152.9, 115.3);

		// stadium_sports_btn_up
		const stadium_sports_btn_up = this.add.image(1370, 808, "stadium", "Shape_753");
		stadium_sports_btn_up.setOrigin(0, 0);

		// stadium_sports_btn_down_over
		const stadium_sports_btn_down_over = this.add.image(1329.1, 808, "stadium", "Shape_757");
		stadium_sports_btn_down_over.setOrigin(0, 0);
		stadium_sports_btn_down_over.visible = false;

		// stadium_sports_btn_up_2
		const stadium_sports_btn_up_2 = this.add.image(1400, 849.4, "stadium", "Shape_754");
		stadium_sports_btn_up_2.setOrigin(0, 0);

		// stadium_sports_btn_down_over_2
		const stadium_sports_btn_down_over_2 = this.add.image(1394.8, 820, "stadium", "Shape_758");
		stadium_sports_btn_down_over_2.setOrigin(0, 0);
		stadium_sports_btn_down_over_2.visible = false;

		// stadium_sports_btn_up_3
		const stadium_sports_btn_up_3 = this.add.image(1385.0509, 815.7823, "stadium", "Text_756");
		stadium_sports_btn_up_3.setOrigin(0, 0);


		// stadium_walking_trigger
		const stadium_walking_trigger = this.physics.add.sprite(760, 480, "stadium_walking_trigger");
		stadium_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "stadium_walking_trigger");
		this.triggers.push([stadium_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// stadium_forts_exit
		const stadium_forts_exit = this.physics.add.sprite(695.6, 235.9, "stadium", "DefineSprite_745");
		stadium_forts_exit.setOrigin(0, 0);
		stadium_forts_exit.alpha = 0.001;
		this.triggers.push([stadium_forts_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS);
		}]);

		// TODO: sports_mc doesn't go anywhere yet
		// TODO: shack_mc doesn't go anywhere yet
		// stadium_igloos_exit
		const stadium_igloos_exit = this.physics.add.sprite(1364.3, 271.8, "stadium", "DefineSprite_747");
		stadium_igloos_exit.setOrigin(0, 0);
		stadium_igloos_exit.alpha = 0.001;
		this.triggers.push([stadium_igloos_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);

		// Setting all interactives sprites starts here
		stadium_igloo_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadium_forts_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadium_sports_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		stadium_igloo_exit_btn.on("pointerover", () => {
			stadium_igloo_exit_btn_up.visible = false;
			stadium_igloo_exit_btn_down_over.visible = true;
		});

		stadium_igloo_exit_btn.on("pointerout", () => {
			stadium_igloo_exit_btn_up.visible = true;
			stadium_igloo_exit_btn_down_over.visible = false;
		});

		stadium_forts_door_btn.on("pointerover", () => {
			stadium_forts_door_btn_up.visible = false;
			stadium_forts_door_btn_up_2.visible = false;
			stadium_forts_door_btn_up_3.visible = false;
			stadium_forts_door_btn_down_over.visible = true;
			stadium_forts_door_btn_down_over_2.visible = true;
			stadium_forts_door_btn_down_over_3.visible = true;
			this.audioManager.play("stadium_sfx_DoorOpen");
		});

		stadium_forts_door_btn.on("pointerout", () => {
			stadium_forts_door_btn_up.visible = true;
			stadium_forts_door_btn_up_2.visible = true;
			stadium_forts_door_btn_up_3.visible = true;
			stadium_forts_door_btn_down_over.visible = false;
			stadium_forts_door_btn_down_over_2.visible = false;
			stadium_forts_door_btn_down_over_3.visible = false;
			this.audioManager.play("stadium_sfx_DoorClose");
		});

		stadium_sports_btn.on("pointerover", () => {
			stadium_sports_btn_up.visible = false;
			stadium_sports_btn_up_2.visible = false;
			stadium_sports_btn_up_3.visible = false;
			stadium_sports_btn_down_over.visible = true;
			stadium_sports_btn_down_over_2.visible = true;
		});

		stadium_sports_btn.on("pointerout", () => {
			stadium_sports_btn_up.visible = true;
			stadium_sports_btn_up_2.visible = true;
			stadium_sports_btn_up_3.visible = true;
			stadium_sports_btn_down_over.visible = false;
			stadium_sports_btn_down_over_2.visible = false;
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
