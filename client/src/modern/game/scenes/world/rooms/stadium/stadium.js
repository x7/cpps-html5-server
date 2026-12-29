import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_SKATE_PARK, SCENE_ROOM_SCHOOL, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_STADIUM } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";
import { BallGame } from "../../../../../../shared/game/hockey/ballGame.js";
import { sendGetPuckPacket, sendPuckMovePacket } from "../../../../../network/packets/world/puckPacket.js";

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

const BALL_SOUNDS = { kick: 2, bounce: 2, post: 2, score: 3 };

export class StadiumScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_STADIUM);
	}

	init(data) {
		super.init(data);
		this.ballGame = null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "stadium",
			paths: ["assets/world/rooms/stadium/stadium.json"]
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
		// stadiumBoundingBox
		const stadiumBoundingBox = this.add.image(90, 234, "stadium", "DefineSprite_53");
		stadiumBoundingBox.setOrigin(0, 0);
		stadiumBoundingBox.visible = false;

		// stadiumPuck
		const stadiumPuck = this.add.image(745.2, 511.7, "stadium", "DefineSprite_56");
		stadiumPuck.setOrigin(0, 0);
		stadiumPuck.setDepth(270382);

		// stadiumP9
		const stadiumP9 = this.add.image(296, 396, "stadium", "DefineSprite_58");
		stadiumP9.setOrigin(0, 0);
		stadiumP9.visible = false;

		// stadiumP1
		const stadiumP1 = this.add.image(1242, 482, "stadium", "DefineSprite_58");
		stadiumP1.setOrigin(0, 0);
		stadiumP1.visible = false;

		// stadiumP8
		const stadiumP8 = this.add.image(254, 486, "stadium", "DefineSprite_58");
		stadiumP8.setOrigin(0, 0);
		stadiumP8.visible = false;

		// stadiumP7
		const stadiumP7 = this.add.image(138, 662, "stadium", "DefineSprite_58");
		stadiumP7.setOrigin(0, 0);
		stadiumP7.visible = false;

		// stadiumP6
		const stadiumP6 = this.add.image(198, 770, "stadium", "DefineSprite_58");
		stadiumP6.setOrigin(0, 0);
		stadiumP6.visible = false;

		// stadiumP5
		const stadiumP5 = this.add.image(420, 806, "stadium", "DefineSprite_58");
		stadiumP5.setOrigin(0, 0);
		stadiumP5.visible = false;

		// stadiumP4
		const stadiumP4 = this.add.image(1112, 802, "stadium", "DefineSprite_58");
		stadiumP4.setOrigin(0, 0);
		stadiumP4.visible = false;

		// stadiumP3
		const stadiumP3 = this.add.image(1378, 776, "stadium", "DefineSprite_58");
		stadiumP3.setOrigin(0, 0);
		stadiumP3.visible = false;

		// stadiumP2
		const stadiumP2 = this.add.image(1350, 668, "stadium", "DefineSprite_58");
		stadiumP2.setOrigin(0, 0);
		stadiumP2.visible = false;

		// stadiumP10
		const stadiumP10 = this.add.image(474, 356, "stadium", "DefineSprite_58");
		stadiumP10.setOrigin(0, 0);
		stadiumP10.visible = false;

		// stadiumP0
		const stadiumP0 = this.add.image(1200, 400, "stadium", "DefineSprite_58");
		stadiumP0.setOrigin(0, 0);
		stadiumP0.visible = false;

		// stadiumP11
		const stadiumP11 = this.add.image(1044, 357, "stadium", "DefineSprite_58");
		stadiumP11.setOrigin(0, 0);
		stadiumP11.visible = false;

		// stadiumNetBlockLeft
		const stadiumNetBlockLeft = this.add.image(139.1013, 449.0279, "stadium", "DefineSprite_59");
		stadiumNetBlockLeft.setOrigin(0, 0);
		stadiumNetBlockLeft.visible = false;
		stadiumNetBlockLeft.scaleX = 1.0062;
		stadiumNetBlockLeft.scaleY = 0.7431;

		// stadiumNetBlockRight
		const stadiumNetBlockRight = this.add.image(1217.1235, 458.9892, "stadium", "DefineSprite_59");
		stadiumNetBlockRight.setOrigin(0, 0);
		stadiumNetBlockRight.visible = false;
		stadiumNetBlockRight.scaleX = 1.006;
		stadiumNetBlockRight.scaleY = 0.7434;

		// stadiumBackground
		const stadiumBackground = this.add.image(-172.9, -26.1, "stadium", "stadium_background_idle_0001");
		stadiumBackground.setOrigin(0, 0);

		// stadiumSoccerIgloosWall103
		const stadiumSoccerIgloosWall103 = this.add.image(1322, 186.9, "stadium", "DefineSprite_103");
		stadiumSoccerIgloosWall103.setOrigin(0, 0);

		// stadiumIglooExitBtn
		const stadiumIglooExitBtn = this.add.image(1349.1, 116.3, "stadium", "Shape_107");
		stadiumIglooExitBtn.setOrigin(0, 0);
		stadiumIglooExitBtn.alpha = 0.001;

		// stadiumIglooExitBtnUp
		const stadiumIglooExitBtnUp = this.add.image(1674.7, 211, "stadium", "DefineSprite_106");
		stadiumIglooExitBtnUp.setOrigin(0, 0);

		// stadiumIglooExitBtnDownOver
		const stadiumIglooExitBtnDownOver = this.add.image(1354.7, 211, "stadium", "DefineSprite_106");
		stadiumIglooExitBtnDownOver.setOrigin(0, 0);
		stadiumIglooExitBtnDownOver.visible = false;

		// stadiumBitmapArt
		const stadiumBitmapArt = this.add.image(1182.6, -4.1, "stadium", "DefineSprite_125");
		stadiumBitmapArt.setOrigin(0, 0);

		// stadiumStandsExit128
		const stadiumStandsExit128 = this.add.image(657.4, 159.6, "stadium", "DefineSprite_128");
		stadiumStandsExit128.setOrigin(0, 0);

		// stadiumFortsDoorBtn
		const stadiumFortsDoorBtn = this.add.image(699.2, 197.6, "stadium", "Shape_137");
		stadiumFortsDoorBtn.setOrigin(0, 0);
		stadiumFortsDoorBtn.alpha = 0.001;

		// stadiumFortsDoorBtnUp
		const stadiumFortsDoorBtnUp = this.add.image(706.3, 180.3, "stadium", "Shape_129");
		stadiumFortsDoorBtnUp.setOrigin(0, 0);

		// stadiumFortsDoorBtnDownOver
		const stadiumFortsDoorBtnDownOver = this.add.image(708, 181.5, "stadium", "Shape_136");
		stadiumFortsDoorBtnDownOver.setOrigin(0, 0);
		stadiumFortsDoorBtnDownOver.visible = false;

		// stadiumFortsDoorBtnUp2
		const stadiumFortsDoorBtnUp2 = this.add.image(747.1, 230.7, "stadium", "DefineSprite_131");
		stadiumFortsDoorBtnUp2.setOrigin(0, 0);

		// stadiumFortsDoorBtnDownOver2
		const stadiumFortsDoorBtnDownOver2 = this.add.image(736.7594, 217.949, "stadium", "DefineSprite_131");
		stadiumFortsDoorBtnDownOver2.setOrigin(0, 0);
		stadiumFortsDoorBtnDownOver2.scaleX = 0.9992;
		stadiumFortsDoorBtnDownOver2.scaleY = 0.9992;
		stadiumFortsDoorBtnDownOver2.angle = -15.2748;
		stadiumFortsDoorBtnDownOver2.visible = false;

		// stadiumFortsDoorBtnUp3
		const stadiumFortsDoorBtnUp3 = this.add.image(788.8, 230.6, "stadium", "DefineSprite_133");
		stadiumFortsDoorBtnUp3.setOrigin(0, 0);

		// stadiumFortsDoorBtnDownOver3
		const stadiumFortsDoorBtnDownOver3 = this.add.image(795.6957, 213.3282, "stadium", "DefineSprite_133");
		stadiumFortsDoorBtnDownOver3.setOrigin(0, 0);
		stadiumFortsDoorBtnDownOver3.scaleX = 0.9996;
		stadiumFortsDoorBtnDownOver3.scaleY = 0.9996;
		stadiumFortsDoorBtnDownOver3.angle = 7.0393;
		stadiumFortsDoorBtnDownOver3.visible = false;

		// stadiumFortsDoorBtnDownOverUp
		const stadiumFortsDoorBtnDownOverUp = this.add.image(835.4, 236.3, "stadium", "DefineSprite_135");
		stadiumFortsDoorBtnDownOverUp.setOrigin(0, 0);

		// stadiumFortsDoorBtnDownOverUp2
		const stadiumFortsDoorBtnDownOverUp2 = this.add.image(717.6, 236, "stadium", "DefineSprite_135");
		stadiumFortsDoorBtnDownOverUp2.setOrigin(0, 0);
		stadiumFortsDoorBtnDownOverUp2.scaleX = -1;

		// stadiumPlaySign
		const stadiumPlaySign = this.add.image(690.9, 169.8, "stadium", "DefineSprite_158");
		stadiumPlaySign.setOrigin(0, 0);

		// stadiumArt
		const stadiumArt = this.add.image(-83.7, 156, "stadium", "DefineSprite_179");
		stadiumArt.setOrigin(0, 0);

		// stadiumTeam1Bench
		const stadiumTeam1Bench = this.add.sprite(313.4, 273.2, "stadium", "DefineSprite_195/DefineSprite_195_0001");
		stadiumTeam1Bench.setOrigin(0, 0);

		// stadiumTeam2Bench
		const stadiumTeam2Bench = this.add.sprite(894.7, 272.6, "stadium", "DefineSprite_205/DefineSprite_205_0001");
		stadiumTeam2Bench.setOrigin(0, 0);

		// stadiumArenaWall210
		const stadiumArenaWall210 = this.add.image(649.6, 280.6, "stadium", "DefineSprite_210");
		stadiumArenaWall210.setOrigin(0, 0);

		// stadiumTeam1GoalBack
		const stadiumTeam1GoalBack = this.add.sprite(140.2, 385.8, "stadium", "DefineSprite_218/DefineSprite_218_0001");
		stadiumTeam1GoalBack.setOrigin(0, 0);

		// stadiumTeam2GoalBack
		const stadiumTeam2GoalBack = this.add.sprite(1373.7874, 385.7869, "stadium", "DefineSprite_221/DefineSprite_221_0001");
		stadiumTeam2GoalBack.setOrigin(0, 0);
		stadiumTeam2GoalBack.scaleX = -1.0006;
		stadiumTeam2GoalBack.scaleY = 1.0008;

		// stadiumTeam1GoalFront
		const stadiumTeam1GoalFront = this.add.sprite(134.7, 385.9, "stadium", "DefineSprite_228/DefineSprite_228_0001");
		stadiumTeam1GoalFront.setOrigin(0, 0);

		// stadiumTeam2GoalFront
		const stadiumTeam2GoalFront = this.add.sprite(1596.5, 338.4, "stadium", "DefineSprite_241/DefineSprite_241_0001");
		stadiumTeam2GoalFront.setOrigin(0, 0);
		stadiumTeam2GoalFront.scaleX = -1.0003;
		stadiumTeam2GoalFront.scaleY = 1.0004;

		// stadium243
		const stadium243 = this.add.image(1438.2, 356.3, "stadium", "DefineSprite_243");
		stadium243.setOrigin(0, 0);

		// stadium245
		const stadium245 = this.add.image(1401.9, 370.2, "stadium", "DefineSprite_245");
		stadium245.setOrigin(0, 0);

		// stadium247
		const stadium247 = this.add.image(1456.5, 428.6, "stadium", "DefineSprite_247");
		stadium247.setOrigin(0, 0);

		// stadium249
		const stadium249 = this.add.image(343.1901, 149.0326, "stadium", "DefineSprite_249");
		stadium249.setOrigin(0, 0);
		stadium249.scaleX = -1.0172;
		stadium249.scaleY = 1.0077;

		// stadium251
		const stadium251 = this.add.image(503.1, 191.8, "stadium", "DefineSprite_251");
		stadium251.setOrigin(0, 0);

		// stadium2492
		const stadium2492 = this.add.image(1076.7935, 104.6005, "stadium", "DefineSprite_249");
		stadium2492.setOrigin(0, 0);
		stadium2492.scaleX = 1.0169;
		stadium2492.scaleY = 1.0074;
		stadium2492.angle = -1.9919;

		// stadium257
		const stadium257 = this.add.image(1187.6, 176.8, "stadium", "DefineSprite_257");
		stadium257.setOrigin(0, 0);

		// stadium261
		const stadium261 = this.add.image(937.8, 195.1, "stadium", "DefineSprite_261");
		stadium261.setOrigin(0, 0);

		// stadium2612
		const stadium2612 = this.add.image(641.4, 131.9, "stadium", "DefineSprite_261");
		stadium2612.setOrigin(0, 0);

		// stadiumForeground277
		const stadiumForeground277 = this.add.image(-4, 496, "stadium", "DefineSprite_277");
		stadiumForeground277.setOrigin(0, 0);

		// stadiumScoreBoard
		const stadiumScoreBoard = this.add.image(-344.7, 46.6, "stadium", "stadium_score_board_idle_0001");
		stadiumScoreBoard.setOrigin(0, 0);

		// stadiumConfetti
		const stadiumConfetti = this.add.image(-25.8, -43.4, "stadium", "stadium_confetti_idle_0001");
		stadiumConfetti.setOrigin(0, 0);

		// stadiumCodeArtTeam1
		const stadiumCodeArtTeam1 = this.add.sprite(39.3, -93, "stadium", "DefineSprite_739/DefineSprite_739_0001");
		stadiumCodeArtTeam1.setOrigin(0, 0);

		// stadiumCodeArtTeam2
		const stadiumCodeArtTeam2 = this.add.sprite(117.3, -93, "stadium", "DefineSprite_741/DefineSprite_741_0001");
		stadiumCodeArtTeam2.setOrigin(0, 0);

		// stadiumBlock
		const stadiumBlock = this.add.image(0, 0, "stadium", "DefineSprite_743");
		stadiumBlock.setOrigin(0, 0);
		stadiumBlock.visible = false;

		// stadiumForts
		const stadiumForts = this.add.image(695.6, 235.9, "stadium", "DefineSprite_745");
		stadiumForts.setOrigin(0, 0);
		stadiumForts.visible = false;

		// stadiumIgloos
		const stadiumIgloos = this.add.image(1364.3, 271.8, "stadium", "DefineSprite_747");
		stadiumIgloos.setOrigin(0, 0);
		stadiumIgloos.visible = false;

		// stadiumTeam1BannerSpot
		const stadiumTeam1BannerSpot = this.add.image(269.3, 120.1, "stadium", "DefineSprite_749");
		stadiumTeam1BannerSpot.setOrigin(0, 0);
		stadiumTeam1BannerSpot.visible = false;

		// stadiumTeam2BannerSpot
		const stadiumTeam2BannerSpot = this.add.image(779.8, 120.5, "stadium", "DefineSprite_751");
		stadiumTeam2BannerSpot.setOrigin(0, 0);
		stadiumTeam2BannerSpot.visible = false;

		// stadiumInterface
		const stadiumInterface = this.add.image(239, -81, "stadium", "DefineSprite_774");
		stadiumInterface.setOrigin(0, 0);

		// stadiumSportsBtn
		const stadiumSportsBtn = this.add.zone(1405.55, 865.65, 152.9, 115.3);
		stadiumSportsBtn.setDepth(950000);

		// stadiumSportsBtnUp
		const stadiumSportsBtnUp = this.add.image(1370, 808, "stadium", "Shape_753");
		stadiumSportsBtnUp.setOrigin(0, 0);
		stadiumSportsBtnUp.setDepth(950000);

		// stadiumSportsBtnDownOver
		const stadiumSportsBtnDownOver = this.add.image(1329.1, 808, "stadium", "Shape_757");
		stadiumSportsBtnDownOver.setOrigin(0, 0);
		stadiumSportsBtnDownOver.visible = false;
		stadiumSportsBtnDownOver.setDepth(950000);

		// stadiumSportsBtnUp2
		const stadiumSportsBtnUp2 = this.add.image(1400, 849.4, "stadium", "Shape_754");
		stadiumSportsBtnUp2.setOrigin(0, 0);
		stadiumSportsBtnUp2.setDepth(950000);

		// stadiumSportsBtnDownOver2
		const stadiumSportsBtnDownOver2 = this.add.image(1394.8, 820, "stadium", "Shape_758");
		stadiumSportsBtnDownOver2.setOrigin(0, 0);
		stadiumSportsBtnDownOver2.visible = false;
		stadiumSportsBtnDownOver2.setDepth(950000);

		// stadiumSportsBtnUp3
		const stadiumSportsBtnUp3 = this.add.image(1385.0509, 815.7823, "stadium", "Text_756");
		stadiumSportsBtnUp3.setOrigin(0, 0);
		stadiumSportsBtnUp3.setDepth(950000);


		// stadiumWalkingTrigger
		const stadiumWalkingTrigger = this.physics.add.sprite(760, 480, "stadium_walking_trigger");
		stadiumWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "stadium_walking_trigger");
		this.triggers.push([stadiumWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// stadiumFortsExit
		const stadiumFortsExit = this.physics.add.sprite(695.6, 235.9, "stadium", "DefineSprite_745");
		stadiumFortsExit.setOrigin(0, 0);
		stadiumFortsExit.alpha = 0.001;
		this.triggers.push([stadiumFortsExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS, 560, 400);
		}]);

		// stadiumIgloosExit
		const stadiumIgloosExit = this.physics.add.sprite(1364.3, 271.8, "stadium", "DefineSprite_747");
		stadiumIgloosExit.setOrigin(0, 0);
		stadiumIgloosExit.alpha = 0.001;
		this.triggers.push([stadiumIgloosExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);

		// Setting all interactives sprites starts here
		stadiumIglooExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadiumFortsDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		stadiumSportsBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		stadiumIglooExitBtn.on("pointerover", () => {
			stadiumIglooExitBtnUp.visible = false;
			stadiumIglooExitBtnDownOver.visible = true;
		});

		stadiumIglooExitBtn.on("pointerout", () => {
			stadiumIglooExitBtnUp.visible = true;
			stadiumIglooExitBtnDownOver.visible = false;
		});

		stadiumFortsDoorBtn.on("pointerover", () => {
			stadiumFortsDoorBtnUp.visible = false;
			stadiumFortsDoorBtnUp2.visible = false;
			stadiumFortsDoorBtnUp3.visible = false;
			stadiumFortsDoorBtnDownOver.visible = true;
			stadiumFortsDoorBtnDownOver2.visible = true;
			stadiumFortsDoorBtnDownOver3.visible = true;
			this.audioManager.play("stadium_sfx_DoorOpen");
		});

		stadiumFortsDoorBtn.on("pointerout", () => {
			stadiumFortsDoorBtnUp.visible = true;
			stadiumFortsDoorBtnUp2.visible = true;
			stadiumFortsDoorBtnUp3.visible = true;
			stadiumFortsDoorBtnDownOver.visible = false;
			stadiumFortsDoorBtnDownOver2.visible = false;
			stadiumFortsDoorBtnDownOver3.visible = false;
			this.audioManager.play("stadium_sfx_DoorClose");
		});

		stadiumSportsBtn.on("pointerover", () => {
			stadiumSportsBtnUp.visible = false;
			stadiumSportsBtnUp2.visible = false;
			stadiumSportsBtnUp3.visible = false;
			stadiumSportsBtnDownOver.visible = true;
			stadiumSportsBtnDownOver2.visible = true;
		});

		stadiumSportsBtn.on("pointerout", () => {
			stadiumSportsBtnUp.visible = true;
			stadiumSportsBtnUp2.visible = true;
			stadiumSportsBtnUp3.visible = true;
			stadiumSportsBtnDownOver.visible = false;
			stadiumSportsBtnDownOver2.visible = false;
		});

		stadiumSportsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_SKATE_PARK);
		});

		stadiumFortsDoorBtn.on("pointerup", () => {
			walkToPoint(this, 780, 260);
		});

		stadiumIglooExitBtn.on("pointerup", () => {
			walkToPoint(this, 1432, 320);
		});
		// All interactive events end here

		super.createContent(this);

		this.ballGame = new BallGame(this, {
			puck: stadiumPuck,
			corners: [stadiumP0, stadiumP1, stadiumP2, stadiumP3, stadiumP4, stadiumP5, stadiumP6, stadiumP7, stadiumP8, stadiumP9, stadiumP10, stadiumP11],
			leftNet: stadiumNetBlockLeft,
			rightNet: stadiumNetBlockRight,
			boundingBox: stadiumBoundingBox
		}, sendPuckMovePacket, (sound) => this.playBallSound(sound));
		sendGetPuckPacket();
	}

	update(time, delta) {
		super.update();
		this.ballGame?.update(delta);
	}

	playBallSound(sound) {
		const version = Math.floor(Math.random() * BALL_SOUNDS[sound]) + 1;
		this.audioManager.play(`stadium_sfx_${sound}_${version}`);
	}
}
