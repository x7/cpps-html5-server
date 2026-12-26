import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_NINJA, SCENE_CLOSEUP_DOJO_INSTRUCTIONS, SCENE_CLOSEUP_NINJA_BELTS, SCENE_GAME_SENSEI, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_FIRE_DOJO, SCENE_ROOM_SNOW_DOJO, SCENE_ROOM_WATER_DOJO } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { DOJO_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { sendGetNinjaPacket } from "../../../../../network/packets/world/waddlePacket";
import { walkToPoint } from "../../walkHelper";
import { createStoneGlows, joinMemberDojo, onCardWaddle, setupMats } from "./dojoHelper.js";
import { lightStones } from "../../../../../../shared/game/scenes/ninjaStones.js";
import { BOTTOM_LEFT_MAT, BOTTOM_RIGHT_MAT, TOP_LEFT_MAT, TOP_RIGHT_MAT } from "../../../../../../shared/game/scenes/waddle/waddleIds.js";

const ROOM_SOUNDS = [
	"dojo_sfx_DoorFireClose.mp3",
	"dojo_sfx_DoorFireOpen.mp3",
	"dojo_sfx_DoorSnowClose.mp3",
	"dojo_sfx_DoorSnowOpen.mp3",
	"dojo_sfx_DoorWaterClose.mp3",
	"dojo_sfx_DoorWaterOpen.mp3",
	"dojo_sound_178.mp3",
	"dojo_sound_238.mp3"
];

export class DojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOJO);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojo",
			paths: ["assets/world/rooms/dojo/dojo.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojo-hit-triggers",
			paths: ["assets/world/rooms/dojo/dojo-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojostones",
			paths: ["assets/world/rooms/dojo/dojostones.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojoglow",
			paths: ["assets/world/rooms/dojo/dojoglow.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojo_walking_trigger",
			paths: ["assets/world/rooms/dojo/dojo_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/dojo/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DOJO_ROOM_MUSIC,
			"paths": ["assets/world/rooms/dojo/dojo_music.mp3"]
		});
	}

	createContent() {
		// dojoCached01
		const dojoCached01 = this.add.sprite(-136, -42, "dojo", "dojo_cached01_idle_0001");
		dojoCached01.setOrigin(0, 0);

		// dojoWaterStone
		const dojoWaterStone = this.add.image(10, 10, "dojostones", "dojo/waterStone");
		dojoWaterStone.setOrigin(0, 0);
		dojoWaterStone.visible = false;

		// dojoFireStone
		const dojoFireStone = this.add.image(10, 10, "dojostones", "dojo/fireStone");
		dojoFireStone.setOrigin(0, 0);
		dojoFireStone.visible = false;

		// dojoSnowStone
		const dojoSnowStone = this.add.sprite(10, 10, "dojostones", "dojo/snowStone0001");
		dojoSnowStone.setOrigin(0, 0);
		dojoSnowStone.visible = false;

		// dojoNinjaShadows2
		const dojoNinjaShadows2 = this.add.sprite(753.9, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojoNinjaShadows2.setOrigin(0, 0);
		dojoNinjaShadows2.scaleX = 1.0006;
		dojoNinjaShadows2.scaleY = -1.002;
		dojoNinjaShadows2.angle = 180;

		// dojoNinjaShadows8
		const dojoNinjaShadows8 = this.add.sprite(1109.8, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojoNinjaShadows8.setOrigin(0, 0);
		dojoNinjaShadows8.scaleX = 1.0011;
		dojoNinjaShadows8.scaleY = -1.003;
		dojoNinjaShadows8.angle = 180;

		// dojoNinjaShadows7
		const dojoNinjaShadows7 = this.add.sprite(762, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojoNinjaShadows7.setOrigin(0, 0);

		// dojoNinjaShadows5
		const dojoNinjaShadows5 = this.add.sprite(758.6, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojoNinjaShadows5.setOrigin(0, 0);

		// dojoNinjaShadows6
		const dojoNinjaShadows6 = this.add.sprite(1106.4, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojoNinjaShadows6.setOrigin(0, 0);
		dojoNinjaShadows6.scaleX = 1.0006;
		dojoNinjaShadows6.scaleY = -1.002;
		dojoNinjaShadows6.angle = 180;

		// dojoNinjaShadows4
		const dojoNinjaShadows4 = this.add.sprite(755, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojoNinjaShadows4.setOrigin(0, 0);
		dojoNinjaShadows4.scaleX = 1.0011;
		dojoNinjaShadows4.scaleY = -1.003;
		dojoNinjaShadows4.angle = 180;

		// dojoNinjaShadows3
		const dojoNinjaShadows3 = this.add.sprite(408.8, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojoNinjaShadows3.setOrigin(0, 0);

		// dojoNinjaShadows1
		const dojoNinjaShadows1 = this.add.sprite(402.6, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojoNinjaShadows1.setOrigin(0, 0);

		// dojoWaterDojoBtn
		const dojoWaterDojoBtn = this.add.image(614, 117.3, "dojo", "Shape_293");
		dojoWaterDojoBtn.setOrigin(0, 0);
		dojoWaterDojoBtn.alpha = 0.001;

		// dojoWaterDojoBtnDownOver
		const dojoWaterDojoBtnDownOver = this.add.image(674.5, 141, "dojo", "Shape_292");
		dojoWaterDojoBtnDownOver.setOrigin(0, 0);
		dojoWaterDojoBtnDownOver.visible = false;

		// dojoWaterDojoBtnUp
		const dojoWaterDojoBtnUp = this.add.image(666.7, 141, "dojo", "Shape_291");
		dojoWaterDojoBtnUp.setOrigin(0, 0);

		// dojoSnowDojoBtn
		const dojoSnowDojoBtn = this.add.image(1209.2, 139.2, "dojo", "Shape_299");
		dojoSnowDojoBtn.setOrigin(0, 0);
		dojoSnowDojoBtn.alpha = 0.001;

		// dojoSnowDojoBtnUp
		const dojoSnowDojoBtnUp = this.add.image(1273.3, 157, "dojo", "Shape_295");
		dojoSnowDojoBtnUp.setOrigin(0, 0);

		// dojoSnowDojoBtnDownOver
		const dojoSnowDojoBtnDownOver = this.add.image(1272.6, 157, "dojo", "Shape_296");
		dojoSnowDojoBtnDownOver.setOrigin(0, 0);
		dojoSnowDojoBtnDownOver.visible = false;

		// dojoSnowDojoBtnDownOver2
		const dojoSnowDojoBtnDownOver2 = this.add.image(1463.3, 152, "dojo", "DefineSprite_298");
		dojoSnowDojoBtnDownOver2.setOrigin(0, 0);
		dojoSnowDojoBtnDownOver2.scaleY = -1;
		dojoSnowDojoBtnDownOver2.angle = 180;
		dojoSnowDojoBtnDownOver2.visible = false;

		// dojoFireDojoBtn
		const dojoFireDojoBtn = this.add.image(81.9, 141.2, "dojo", "Shape_305");
		dojoFireDojoBtn.setOrigin(0, 0);
		dojoFireDojoBtn.alpha = 0.001;

		// dojoFireDojoBtnUp
		const dojoFireDojoBtnUp = this.add.image(97.3, 157, "dojo", "Shape_301");
		dojoFireDojoBtnUp.setOrigin(0, 0);

		// dojoFireDojoBtnDownOver
		const dojoFireDojoBtnDownOver = this.add.image(96.6, 157, "dojo", "Shape_302");
		dojoFireDojoBtnDownOver.setOrigin(0, 0);
		dojoFireDojoBtnDownOver.visible = false;

		// dojoFireDojoBtnDownOver2
		const dojoFireDojoBtnDownOver2 = this.add.image(95.7, 152, "dojo", "DefineSprite_304");
		dojoFireDojoBtnDownOver2.setOrigin(0, 0);
		dojoFireDojoBtnDownOver2.visible = false;

		// dojoExitBtn
		const dojoExitBtn = this.add.image(386.3, 819.2, "dojo", "Shape_309");
		dojoExitBtn.setOrigin(0, 0);
		dojoExitBtn.alpha = 0.001;

		// dojoExitBtnDownOver
		const dojoExitBtnDownOver = this.add.image(374.5, 763.3, "dojo", "DefineSprite_308");
		dojoExitBtnDownOver.setOrigin(0, 0);
		dojoExitBtnDownOver.visible = false;

		// dojoCached2
		const dojoCached2 = this.add.image(-136, -42, "dojo", "DefineSprite_337");
		dojoCached2.setOrigin(0, 0);

		// dojoGameBtn
		const dojoGameBtn = this.add.image(1198.3, 718.8, "dojo", "Shape_354");
		dojoGameBtn.setOrigin(0, 0);
		dojoGameBtn.scaleY = -1;
		dojoGameBtn.angle = 180;
		dojoGameBtn.alpha = 0.001;

		// dojoGameBtnUp
		const dojoGameBtnUp = this.add.image(1198.3, 718.9, "dojo", "DefineSprite_339");
		dojoGameBtnUp.setOrigin(0, 0);
		dojoGameBtnUp.scaleY = -1;
		dojoGameBtnUp.angle = 180;

		// dojoGameBtnDownOver
		const dojoGameBtnDownOver = this.add.image(1203.3138, 717.1204, "dojo", "DefineSprite_339");
		dojoGameBtnDownOver.setOrigin(0, 0);
		dojoGameBtnDownOver.scaleX = 1.05;
		dojoGameBtnDownOver.scaleY = -1.05;
		dojoGameBtnDownOver.angle = 180;
		dojoGameBtnDownOver.visible = false;

		// dojoGameBtnDownOver2
		const dojoGameBtnDownOver2 = this.add.image(1081.9112, 739.1569, "dojo", "DefineSprite_343");
		dojoGameBtnDownOver2.setOrigin(0, 0);
		dojoGameBtnDownOver2.scaleX = 0.8615;
		dojoGameBtnDownOver2.scaleY = -0.8305;
		dojoGameBtnDownOver2.angle = -128.8272;
		dojoGameBtnDownOver2.visible = false;

		// dojoGameBtnDownOver3
		const dojoGameBtnDownOver3 = this.add.image(1085.2247, 747.4504, "dojo", "DefineSprite_345");
		dojoGameBtnDownOver3.setOrigin(0, 0);
		dojoGameBtnDownOver3.scaleX = 0.8543;
		dojoGameBtnDownOver3.scaleY = -0.8759;
		dojoGameBtnDownOver3.angle = -140.2611;
		dojoGameBtnDownOver3.visible = false;

		// dojoGameBtnDownOver4
		const dojoGameBtnDownOver4 = this.add.image(1076.2386, 752.1379, "dojo", "DefineSprite_347");
		dojoGameBtnDownOver4.setOrigin(0, 0);
		dojoGameBtnDownOver4.scaleX = 0.9324;
		dojoGameBtnDownOver4.scaleY = -0.7622;
		dojoGameBtnDownOver4.angle = -176.2505;
		dojoGameBtnDownOver4.visible = false;

		// dojoGameBtnDownOver5
		const dojoGameBtnDownOver5 = this.add.image(1095.4627, 725.7518, "dojo", "DefineSprite_349");
		dojoGameBtnDownOver5.setOrigin(0, 0);
		dojoGameBtnDownOver5.scaleX = 0.8224;
		dojoGameBtnDownOver5.scaleY = -0.8091;
		dojoGameBtnDownOver5.angle = 55.6542;
		dojoGameBtnDownOver5.visible = false;

		// dojoGameBtnDownOver6
		const dojoGameBtnDownOver6 = this.add.image(1107.0739, 748.8106, "dojo", "DefineSprite_351");
		dojoGameBtnDownOver6.setOrigin(0, 0);
		dojoGameBtnDownOver6.scaleX = 0.8657;
		dojoGameBtnDownOver6.scaleY = -0.8049;
		dojoGameBtnDownOver6.angle = 43.283;
		dojoGameBtnDownOver6.visible = false;

		// dojoGameBtnDownOver7
		const dojoGameBtnDownOver7 = this.add.image(1125.9194, 765.1996, "dojo", "DefineSprite_353");
		dojoGameBtnDownOver7.setOrigin(0, 0);
		dojoGameBtnDownOver7.scaleX = 0.9299;
		dojoGameBtnDownOver7.scaleY = -0.7807;
		dojoGameBtnDownOver7.angle = 29.1264;
		dojoGameBtnDownOver7.visible = false;

		// dojoGameBtn2
		const dojoGameBtn2 = this.add.image(317.8, 718.8, "dojo", "Shape_354");
		dojoGameBtn2.setOrigin(0, 0);
		dojoGameBtn2.alpha = 0.001;

		// dojoGameBtn2Up
		const dojoGameBtn2Up = this.add.image(317.8, 718.9, "dojo", "DefineSprite_339");
		dojoGameBtn2Up.setOrigin(0, 0);

		// dojoGameBtn2DownOver
		const dojoGameBtn2DownOver = this.add.image(312.7862, 717.1204, "dojo", "DefineSprite_339");
		dojoGameBtn2DownOver.setOrigin(0, 0);
		dojoGameBtn2DownOver.scaleX = 1.05;
		dojoGameBtn2DownOver.scaleY = 1.05;
		dojoGameBtn2DownOver.visible = false;

		// dojoGameBtn2DownOver2
		const dojoGameBtn2DownOver2 = this.add.image(434.1888, 739.1569, "dojo", "DefineSprite_343");
		dojoGameBtn2DownOver2.setOrigin(0, 0);
		dojoGameBtn2DownOver2.scaleX = 0.8615;
		dojoGameBtn2DownOver2.scaleY = 0.8305;
		dojoGameBtn2DownOver2.angle = -51.1728;
		dojoGameBtn2DownOver2.visible = false;

		// dojoGameBtn2DownOver3
		const dojoGameBtn2DownOver3 = this.add.image(430.8753, 747.4504, "dojo", "DefineSprite_345");
		dojoGameBtn2DownOver3.setOrigin(0, 0);
		dojoGameBtn2DownOver3.scaleX = 0.8543;
		dojoGameBtn2DownOver3.scaleY = 0.8759;
		dojoGameBtn2DownOver3.angle = -39.7389;
		dojoGameBtn2DownOver3.visible = false;

		// dojoGameBtn2DownOver4
		const dojoGameBtn2DownOver4 = this.add.image(439.8614, 752.1379, "dojo", "DefineSprite_347");
		dojoGameBtn2DownOver4.setOrigin(0, 0);
		dojoGameBtn2DownOver4.scaleX = 0.9324;
		dojoGameBtn2DownOver4.scaleY = 0.7622;
		dojoGameBtn2DownOver4.angle = -3.7495;
		dojoGameBtn2DownOver4.visible = false;

		// dojoGameBtn2DownOver5
		const dojoGameBtn2DownOver5 = this.add.image(420.6373, 725.7518, "dojo", "DefineSprite_349");
		dojoGameBtn2DownOver5.setOrigin(0, 0);
		dojoGameBtn2DownOver5.scaleX = 0.8224;
		dojoGameBtn2DownOver5.scaleY = 0.8091;
		dojoGameBtn2DownOver5.angle = 124.3458;
		dojoGameBtn2DownOver5.visible = false;

		// dojoGameBtn2DownOver6
		const dojoGameBtn2DownOver6 = this.add.image(409.0261, 748.8106, "dojo", "DefineSprite_351");
		dojoGameBtn2DownOver6.setOrigin(0, 0);
		dojoGameBtn2DownOver6.scaleX = 0.8657;
		dojoGameBtn2DownOver6.scaleY = 0.8049;
		dojoGameBtn2DownOver6.angle = 136.717;
		dojoGameBtn2DownOver6.visible = false;

		// dojoGameBtn2DownOver7
		const dojoGameBtn2DownOver7 = this.add.image(390.1806, 765.1996, "dojo", "DefineSprite_353");
		dojoGameBtn2DownOver7.setOrigin(0, 0);
		dojoGameBtn2DownOver7.scaleX = 0.9299;
		dojoGameBtn2DownOver7.scaleY = 0.7807;
		dojoGameBtn2DownOver7.angle = 150.8736;
		dojoGameBtn2DownOver7.visible = false;

		// dojoGameBtn3
		const dojoGameBtn3 = this.add.image(1158.9, 632.4, "dojo", "Shape_361");
		dojoGameBtn3.setOrigin(0, 0);
		dojoGameBtn3.scaleY = -1;
		dojoGameBtn3.angle = 180;
		dojoGameBtn3.alpha = 0.001;

		// dojoGameBtn3Up
		const dojoGameBtn3Up = this.add.image(1158.9, 632.4, "dojo", "DefineSprite_360");
		dojoGameBtn3Up.setOrigin(0, 0);
		dojoGameBtn3Up.scaleY = -1;
		dojoGameBtn3Up.angle = 180;

		// dojoGameBtn3DownOver
		const dojoGameBtn3DownOver = this.add.image(1163.6188, 630.7154, "dojo", "DefineSprite_360");
		dojoGameBtn3DownOver.setOrigin(0, 0);
		dojoGameBtn3DownOver.scaleX = 1.05;
		dojoGameBtn3DownOver.scaleY = -1.05;
		dojoGameBtn3DownOver.angle = 180;
		dojoGameBtn3DownOver.visible = false;

		// dojoGameBtn3DownOver2
		const dojoGameBtn3DownOver2 = this.add.image(1048.4112, 650.7569, "dojo", "DefineSprite_343");
		dojoGameBtn3DownOver2.setOrigin(0, 0);
		dojoGameBtn3DownOver2.scaleX = 0.8615;
		dojoGameBtn3DownOver2.scaleY = -0.8305;
		dojoGameBtn3DownOver2.angle = -128.8272;
		dojoGameBtn3DownOver2.visible = false;

		// dojoGameBtn3DownOver3
		const dojoGameBtn3DownOver3 = this.add.image(1051.7247, 659.0504, "dojo", "DefineSprite_345");
		dojoGameBtn3DownOver3.setOrigin(0, 0);
		dojoGameBtn3DownOver3.scaleX = 0.8543;
		dojoGameBtn3DownOver3.scaleY = -0.8759;
		dojoGameBtn3DownOver3.angle = -140.2611;
		dojoGameBtn3DownOver3.visible = false;

		// dojoGameBtn3DownOver4
		const dojoGameBtn3DownOver4 = this.add.image(1042.7386, 663.7379, "dojo", "DefineSprite_347");
		dojoGameBtn3DownOver4.setOrigin(0, 0);
		dojoGameBtn3DownOver4.scaleX = 0.9324;
		dojoGameBtn3DownOver4.scaleY = -0.7622;
		dojoGameBtn3DownOver4.angle = -176.2505;
		dojoGameBtn3DownOver4.visible = false;

		// dojoGameBtn3DownOver5
		const dojoGameBtn3DownOver5 = this.add.image(1061.9627, 637.3518, "dojo", "DefineSprite_349");
		dojoGameBtn3DownOver5.setOrigin(0, 0);
		dojoGameBtn3DownOver5.scaleX = 0.8224;
		dojoGameBtn3DownOver5.scaleY = -0.8091;
		dojoGameBtn3DownOver5.angle = 55.6542;
		dojoGameBtn3DownOver5.visible = false;

		// dojoGameBtn3DownOver6
		const dojoGameBtn3DownOver6 = this.add.image(1073.5739, 660.4106, "dojo", "DefineSprite_351");
		dojoGameBtn3DownOver6.setOrigin(0, 0);
		dojoGameBtn3DownOver6.scaleX = 0.8657;
		dojoGameBtn3DownOver6.scaleY = -0.8049;
		dojoGameBtn3DownOver6.angle = 43.283;
		dojoGameBtn3DownOver6.visible = false;

		// dojoGameBtn3DownOver7
		const dojoGameBtn3DownOver7 = this.add.image(1092.4194, 676.7996, "dojo", "DefineSprite_353");
		dojoGameBtn3DownOver7.setOrigin(0, 0);
		dojoGameBtn3DownOver7.scaleX = 0.9299;
		dojoGameBtn3DownOver7.scaleY = -0.7807;
		dojoGameBtn3DownOver7.angle = 29.1264;
		dojoGameBtn3DownOver7.visible = false;

		// dojoGameBtn4
		const dojoGameBtn4 = this.add.image(357.2, 632.4, "dojo", "Shape_361");
		dojoGameBtn4.setOrigin(0, 0);
		dojoGameBtn4.alpha = 0.001;

		// dojoGameBtn4Up
		const dojoGameBtn4Up = this.add.image(357.2, 632.4, "dojo", "DefineSprite_360");
		dojoGameBtn4Up.setOrigin(0, 0);

		// dojoGameBtn4DownOver
		const dojoGameBtn4DownOver = this.add.image(352.4812, 630.7154, "dojo", "DefineSprite_360");
		dojoGameBtn4DownOver.setOrigin(0, 0);
		dojoGameBtn4DownOver.scaleX = 1.05;
		dojoGameBtn4DownOver.scaleY = 1.05;
		dojoGameBtn4DownOver.visible = false;

		// dojoGameBtn4DownOver2
		const dojoGameBtn4DownOver2 = this.add.image(467.6888, 650.7569, "dojo", "DefineSprite_343");
		dojoGameBtn4DownOver2.setOrigin(0, 0);
		dojoGameBtn4DownOver2.scaleX = 0.8615;
		dojoGameBtn4DownOver2.scaleY = 0.8305;
		dojoGameBtn4DownOver2.angle = -51.1728;
		dojoGameBtn4DownOver2.visible = false;

		// dojoGameBtn4DownOver3
		const dojoGameBtn4DownOver3 = this.add.image(464.3753, 659.0504, "dojo", "DefineSprite_345");
		dojoGameBtn4DownOver3.setOrigin(0, 0);
		dojoGameBtn4DownOver3.scaleX = 0.8543;
		dojoGameBtn4DownOver3.scaleY = 0.8759;
		dojoGameBtn4DownOver3.angle = -39.7389;
		dojoGameBtn4DownOver3.visible = false;

		// dojoGameBtn4DownOver4
		const dojoGameBtn4DownOver4 = this.add.image(473.3614, 663.7379, "dojo", "DefineSprite_347");
		dojoGameBtn4DownOver4.setOrigin(0, 0);
		dojoGameBtn4DownOver4.scaleX = 0.9324;
		dojoGameBtn4DownOver4.scaleY = 0.7622;
		dojoGameBtn4DownOver4.angle = -3.7495;
		dojoGameBtn4DownOver4.visible = false;

		// dojoGameBtn4DownOver5
		const dojoGameBtn4DownOver5 = this.add.image(454.1373, 637.3518, "dojo", "DefineSprite_349");
		dojoGameBtn4DownOver5.setOrigin(0, 0);
		dojoGameBtn4DownOver5.scaleX = 0.8224;
		dojoGameBtn4DownOver5.scaleY = 0.8091;
		dojoGameBtn4DownOver5.angle = 124.3458;
		dojoGameBtn4DownOver5.visible = false;

		// dojoGameBtn4DownOver6
		const dojoGameBtn4DownOver6 = this.add.image(442.5261, 660.4106, "dojo", "DefineSprite_351");
		dojoGameBtn4DownOver6.setOrigin(0, 0);
		dojoGameBtn4DownOver6.scaleX = 0.8657;
		dojoGameBtn4DownOver6.scaleY = 0.8049;
		dojoGameBtn4DownOver6.angle = 136.717;
		dojoGameBtn4DownOver6.visible = false;

		// dojoGameBtn4DownOver7
		const dojoGameBtn4DownOver7 = this.add.image(423.6806, 676.7996, "dojo", "DefineSprite_353");
		dojoGameBtn4DownOver7.setOrigin(0, 0);
		dojoGameBtn4DownOver7.scaleX = 0.9299;
		dojoGameBtn4DownOver7.scaleY = 0.7807;
		dojoGameBtn4DownOver7.angle = 150.8736;
		dojoGameBtn4DownOver7.visible = false;

		// dojoPillarLeft371
		const dojoPillarLeft371 = this.add.image(381.7, 109.3, "dojo", "DefineSprite_371");
		dojoPillarLeft371.setOrigin(0, 0);
		dojoPillarLeft371.setDepth(198227);

		// dojoPosterBtn
		const dojoPosterBtn = this.add.image(431.6, 197.2, "dojo", "Shape_376");
		dojoPosterBtn.setOrigin(0, 0);
		dojoPosterBtn.alpha = 0.001;
		dojoPosterBtn.setDepth(198227);

		// dojoPosterBtnDownOver
		const dojoPosterBtnDownOver = this.add.image(428.4, 193.7, "dojo", "Shape_375");
		dojoPosterBtnDownOver.setOrigin(0, 0);
		dojoPosterBtnDownOver.visible = false;
		dojoPosterBtnDownOver.setDepth(198227);

		// dojoPosterBtnDownOverUp
		const dojoPosterBtnDownOverUp = this.add.image(430.8, 196.1, "dojo", "Shape_372");
		dojoPosterBtnDownOverUp.setOrigin(0, 0);
		dojoPosterBtnDownOverUp.setDepth(198227);

		// dojoPosterBtnDownOverUp2
		const dojoPosterBtnDownOverUp2 = this.add.image(434.2, 199.3, "dojo", "DefineSprite_374");
		dojoPosterBtnDownOverUp2.setOrigin(0, 0);
		dojoPosterBtnDownOverUp2.setDepth(198227);

		// dojoPillarRight386
		const dojoPillarRight386 = this.add.image(1018.3, 109.3, "dojo", "DefineSprite_386");
		dojoPillarRight386.setOrigin(0, 0);
		dojoPillarRight386.setDepth(197531);

		// dojoInstructionsBtn
		const dojoInstructionsBtn = this.add.image(1087.4, 197.2, "dojo", "Shape_376");
		dojoInstructionsBtn.setOrigin(0, 0);
		dojoInstructionsBtn.scaleY = -1;
		dojoInstructionsBtn.angle = 180;
		dojoInstructionsBtn.alpha = 0.001;
		dojoInstructionsBtn.setDepth(197531);

		// dojoInstructionsBtnDownOver
		const dojoInstructionsBtnDownOver = this.add.image(1090.6, 193.7, "dojo", "Shape_375");
		dojoInstructionsBtnDownOver.setOrigin(0, 0);
		dojoInstructionsBtnDownOver.scaleY = -1;
		dojoInstructionsBtnDownOver.angle = 180;
		dojoInstructionsBtnDownOver.visible = false;
		dojoInstructionsBtnDownOver.setDepth(197531);

		// dojoInstructionsBtnDownOverUp
		const dojoInstructionsBtnDownOverUp = this.add.image(1088.2, 196.1, "dojo", "Shape_387");
		dojoInstructionsBtnDownOverUp.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp.scaleY = -1;
		dojoInstructionsBtnDownOverUp.angle = 180;
		dojoInstructionsBtnDownOverUp.setDepth(197531);

		// dojoInstructionsBtnDownOverUp2
		const dojoInstructionsBtnDownOverUp2 = this.add.image(1037.3442, 209.0882, "dojo", "DefineSprite_389");
		dojoInstructionsBtnDownOverUp2.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp2.scaleX = 0.611;
		dojoInstructionsBtnDownOverUp2.scaleY = 0.7441;
		dojoInstructionsBtnDownOverUp2.angle = 6.4601;
		dojoInstructionsBtnDownOverUp2.setDepth(197531);

		// dojoInstructionsBtnDownOverUp3
		const dojoInstructionsBtnDownOverUp3 = this.add.image(1035.5403, 246.2286, "dojo", "DefineSprite_389");
		dojoInstructionsBtnDownOverUp3.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp3.scaleX = 0.6215;
		dojoInstructionsBtnDownOverUp3.scaleY = 0.7315;
		dojoInstructionsBtnDownOverUp3.angle = 12.3512;
		dojoInstructionsBtnDownOverUp3.setDepth(197531);

		// dojoInstructionsBtnDownOverUp4
		const dojoInstructionsBtnDownOverUp4 = this.add.image(1078.4, 210.9, "dojo", "Shape_390");
		dojoInstructionsBtnDownOverUp4.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp4.scaleY = -1;
		dojoInstructionsBtnDownOverUp4.angle = 180;
		dojoInstructionsBtnDownOverUp4.setDepth(197531);

		// dojo395
		const dojo395 = this.add.image(571.3, 531.8, "dojo", "DefineSprite_395");
		dojo395.setOrigin(0, 0);
		dojo395.setDepth(278306);

		// dojo462
		const dojo462 = this.add.sprite(589.7, 423.9, "dojo", "DefineSprite_462/DefineSprite_462_0001");
		dojo462.setOrigin(0, 0);
		dojo462.setDepth(278306);

		// dojo464
		const dojo464 = this.add.image(581.8, 546.6, "dojo", "DefineSprite_464");
		dojo464.setOrigin(0, 0);
		dojo464.setDepth(278306);

		// dojo467
		const dojo467 = this.add.image(871.9, 460.4, "dojo", "DefineSprite_467");
		dojo467.setOrigin(0, 0);
		dojo467.setDepth(278460);

		// dojoSenseiBtnDownOver
		const dojoSenseiBtnDownOver = this.add.image(633.9, 377.4, "dojo", "Shape_468");
		dojoSenseiBtnDownOver.setOrigin(0, 0);
		dojoSenseiBtnDownOver.visible = false;
		dojoSenseiBtnDownOver.setDepth(274380);

		// dojoSensei
		const dojoSensei = this.add.sprite(633.9, 377.4, "dojo", "DefineSprite_499/DefineSprite_499_0001");
		dojoSensei.setOrigin(0, 0);
		dojoSensei.setDepth(274380);

		// dojoSenseiBtn
		const dojoSenseiBtn = this.add.image(634.5, 379.3, "dojo", "Shape_469");
		dojoSenseiBtn.setOrigin(0, 0);
		dojoSenseiBtn.alpha = 0.001;
		dojoSenseiBtn.setDepth(274380);

		// dojo501
		const dojo501 = this.add.image(53.7, -41.5, "dojo", "DefineSprite_501");
		dojo501.setOrigin(0, 0);
		dojo501.setDepth(478412);

		// dojoForeground503
		const dojoForeground503 = this.add.image(-135.2, -43.2, "dojo", "DefineSprite_503");
		dojoForeground503.setOrigin(0, 0);
		dojoForeground503.setDepth(900001);

		// dojoForeground5032
		const dojoForeground5032 = this.add.image(1655.2, -43.2, "dojo", "DefineSprite_503");
		dojoForeground5032.setOrigin(0, 0);
		dojoForeground5032.scaleX = 1.0014;
		dojoForeground5032.scaleY = -1.0005;
		dojoForeground5032.angle = 180;
		dojoForeground5032.setDepth(900001);

		// dojo506
		const dojo506 = this.add.image(3.8, -209.9, "dojo", "DefineSprite_506");
		dojo506.setOrigin(0, 0);

		// dojoCardIconBtn
		const dojoCardIconBtn = this.add.image(1342.4, 819.5, "dojo", "Shape_534");
		dojoCardIconBtn.setOrigin(0, 0);
		dojoCardIconBtn.alpha = 0.001;
		dojoCardIconBtn.setDepth(950000);

		// dojoCardIconBtnUp
		const dojoCardIconBtnUp = this.add.image(1350.9, 820.9, "dojo", "DefineSprite_531");
		dojoCardIconBtnUp.setOrigin(0, 0);
		dojoCardIconBtnUp.scaleX = 0.7;
		dojoCardIconBtnUp.scaleY = 0.7;
		dojoCardIconBtnUp.setDepth(950000);

		// dojoCardIconBtnDownOver
		const dojoCardIconBtnDownOver = this.add.image(1344.67, 818.45, "dojo", "DefineSprite_533");
		dojoCardIconBtnDownOver.setOrigin(0, 0);
		dojoCardIconBtnDownOver.scaleX = 0.7;
		dojoCardIconBtnDownOver.scaleY = 0.7;
		dojoCardIconBtnDownOver.visible = false;
		dojoCardIconBtnDownOver.setDepth(950000);

		// dojoNinjaBtn
		const dojoNinjaBtn = this.add.image(1329.1, 688.2, "dojo", "Shape_542");
		dojoNinjaBtn.setOrigin(0, 0);
		dojoNinjaBtn.alpha = 0.001;
		dojoNinjaBtn.setDepth(950000);

		// dojoNinjaBtnUp
		const dojoNinjaBtnUp = this.add.image(1370, 688, "dojo", "DefineSprite_537");
		dojoNinjaBtnUp.setOrigin(0, 0);
		dojoNinjaBtnUp.setDepth(950000);

		// dojoNinjaBtnDownOver
		const dojoNinjaBtnDownOver = this.add.image(1329.1, 688, "dojo", "DefineSprite_541");
		dojoNinjaBtnDownOver.setOrigin(0, 0);
		dojoNinjaBtnDownOver.visible = false;
		dojoNinjaBtnDownOver.setDepth(950000);

		// dojoNinjaBtnUp2
		const dojoNinjaBtnUp2 = this.add.image(1389.5672, 696.2742, "dojo", "Text_539");
		dojoNinjaBtnUp2.setOrigin(0, 0);
		dojoNinjaBtnUp2.setDepth(950000);

		// dojoWaterDojoTrigger
		const dojoWaterDojoTrigger = this.add.image(591.1, 309.9, "dojo", "DefineSprite_557");
		dojoWaterDojoTrigger.setOrigin(0, 0);
		dojoWaterDojoTrigger.visible = false;

		// dojoExitTrigger
		const dojoExitTrigger = this.add.image(405.6, 817.5, "dojo", "DefineSprite_559");
		dojoExitTrigger.setOrigin(0, 0);
		dojoExitTrigger.visible = false;

		// dojoFireDojoTrigger
		const dojoFireDojoTrigger = this.add.image(93.4, 393.4, "dojo", "DefineSprite_561");
		dojoFireDojoTrigger.setOrigin(0, 0);
		dojoFireDojoTrigger.visible = false;

		// dojoSnowDojoTrigger
		const dojoSnowDojoTrigger = this.add.image(1161.3, 396.5, "dojo", "DefineSprite_563");
		dojoSnowDojoTrigger.setOrigin(0, 0);
		dojoSnowDojoTrigger.visible = false;

		// dojoWaddle2002
		const dojoWaddle2002 = this.add.image(356.3, 632.6, "dojo", "DefineSprite_565");
		dojoWaddle2002.setOrigin(0, 0);
		dojoWaddle2002.visible = false;

		// dojoWaddle2012
		const dojoWaddle2012 = this.add.image(969, 631.3, "dojo", "DefineSprite_567");
		dojoWaddle2012.setOrigin(0, 0);
		dojoWaddle2012.visible = false;

		// dojoWaddle2022
		const dojoWaddle2022 = this.add.image(316.8, 718.1, "dojo", "DefineSprite_569");
		dojoWaddle2022.setOrigin(0, 0);
		dojoWaddle2022.visible = false;

		// dojoWaddle2032
		const dojoWaddle2032 = this.add.image(996.8, 718.4, "dojo", "DefineSprite_571");
		dojoWaddle2032.setOrigin(0, 0);
		dojoWaddle2032.visible = false;

		// dojoSenseiTrigger
		const dojoSenseiTrigger = this.add.image(544, 507.2, "dojo", "DefineSprite_573");
		dojoSenseiTrigger.setOrigin(0, 0);
		dojoSenseiTrigger.visible = false;

		// dojoBlock
		const dojoBlock = this.add.image(-40, -40, "dojo", "DefineSprite_576");
		dojoBlock.setOrigin(0, 0);
		dojoBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo_cached01_idle",
			"phaserAnimationKey": "dojo_cached01_idle_play",
			"textureKey": "dojo",
			"framePrefix": "dojo_cached01_idle_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo_462_animation",
			"phaserAnimationKey": "dojo_462_animation_play",
			"textureKey": "dojo",
			"framePrefix": "DefineSprite_462/DefineSprite_462_",
			"frames": Array.from({ length: 1200 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo_snowStone",
			"phaserAnimationKey": "dojo_snowStone_play",
			"textureKey": "dojostones",
			"framePrefix": "dojo/snowStone",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		dojoCached01.play("dojo_cached01_idle_play");
		dojoSnowStone.play("dojo_snowStone_play");
		dojo462.play("dojo_462_animation_play");
		// Creating animations ends here

		// dojoWalkingTrigger
		const dojoWalkingTrigger = this.physics.add.sprite(760, 480, "dojo_walking_trigger");
		dojoWalkingTrigger.alpha = 0.001;
		dojoWalkingTrigger.alphaTopLeft = 0.001;
		dojoWalkingTrigger.alphaTopRight = 0.001;
		dojoWalkingTrigger.alphaBottomLeft = 0.001;
		dojoWalkingTrigger.alphaBottomRight = 0.001;

		// dojoFireDojoTriggerOld
		const dojoFireDojoTriggerOld = this.add.image(224, 515, "dojo-hit-triggers", "dojoFireDojoTriggerOld");
		dojoFireDojoTriggerOld.visible = false;

		// dojoWaterDojoTriggerOld
		const dojoWaterDojoTriggerOld = this.add.image(759, 361, "dojo-hit-triggers", "dojoWaterDojoTriggerOld");
		dojoWaterDojoTriggerOld.visible = false;

		// dojoSnowDojoTriggerOld
		const dojoSnowDojoTriggerOld = this.add.image(1293, 516, "dojo-hit-triggers", "dojoSnowDojoTriggerOld");
		dojoSnowDojoTriggerOld.visible = false;

		// dojoDojoCourtyardTrigger
		const dojoDojoCourtyardTrigger = this.add.image(762, 895, "dojo-hit-triggers", "dojoDojoCourtyardTrigger");
		dojoDojoCourtyardTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "dojo_walking_trigger");

		// dojoWaddle200GameTrigger
		const dojoWaddle200GameTrigger = this.add.image(452, 666, "dojo-hit-triggers", "dojoWaddle200GameTrigger");
		dojoWaddle200GameTrigger.visible = false;

		// dojoWaddle201GameTrigger
		const dojoWaddle201GameTrigger = this.add.image(1065, 666, "dojo-hit-triggers", "dojoWaddle201GameTrigger");
		dojoWaddle201GameTrigger.visible = false;

		// dojoWaddle202GameTrigger
		const dojoWaddle202GameTrigger = this.add.image(419, 755, "dojo-hit-triggers", "dojoWaddle202GameTrigger");
		dojoWaddle202GameTrigger.visible = false;

		// dojoWaddle203GameTrigger
		const dojoWaddle203GameTrigger = this.add.image(1098, 755, "dojo-hit-triggers", "dojoWaddle203GameTrigger");
		dojoWaddle203GameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([dojoWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([dojoFireDojoTriggerOld, () => {
			joinMemberDojo(this, SCENE_ROOM_FIRE_DOJO, 1300, 636, "game_fire");
		}]);

		this.triggers.push([dojoWaterDojoTriggerOld, () => {
			joinMemberDojo(this, SCENE_ROOM_WATER_DOJO, 760, 660, "game_water");
		}]);

		this.triggers.push([dojoSnowDojoTriggerOld, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_DOJO, 540, 660);
		}]);

		this.triggers.push([dojoDojoCourtyardTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO_COURTYARD, 778, 700);
		}]);
		this.triggers.push([dojoWaddle200GameTrigger, () => {
			onCardWaddle(this, TOP_LEFT_MAT);
		}]);

		this.triggers.push([dojoSenseiTrigger, () => {
			onGamePromptTrigger(this, "dojo_sensei_trigger", "Would you like to talk\nto the Sensei?", SCENE_GAME_SENSEI);
		}]);

		this.triggers.push([dojoWaddle201GameTrigger, () => {
			onCardWaddle(this, TOP_RIGHT_MAT);
		}]);

		this.triggers.push([dojoWaddle202GameTrigger, () => {
			onCardWaddle(this, BOTTOM_LEFT_MAT);
		}]);

		this.triggers.push([dojoWaddle203GameTrigger, () => {
			onCardWaddle(this, BOTTOM_RIGHT_MAT);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		dojoWaterDojoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoSnowDojoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoFireDojoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoExitBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoPosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoInstructionsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoSenseiBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoCardIconBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoNinjaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, dojoGameBtn4, "w.app.hint.cj", 451.6, 610.1);
		addHint(this, dojoGameBtn3, "w.app.hint.cj", 1064.5, 610.1);
		addHint(this, dojoGameBtn2, "w.app.hint.cj", 418.1, 698.5);
		addHint(this, dojoGameBtn, "w.app.hint.cj", 1096.0, 698.5);

		dojoWaterDojoBtn.on("pointerover", () => {
			dojoWaterDojoBtnUp.visible = false;
			dojoWaterDojoBtnDownOver.visible = true;
			this.audioManager.play("dojo_sfx_DoorWaterOpen");
		});

		dojoWaterDojoBtn.on("pointerout", () => {
			dojoWaterDojoBtnUp.visible = true;
			dojoWaterDojoBtnDownOver.visible = false;
			this.audioManager.play("dojo_sfx_DoorWaterClose");
		});

		dojoSnowDojoBtn.on("pointerover", () => {
			dojoSnowDojoBtnUp.visible = false;
			dojoSnowDojoBtnDownOver.visible = true;
			dojoSnowDojoBtnDownOver2.visible = true;
			this.audioManager.play("dojo_sfx_DoorSnowOpen");
		});

		dojoSnowDojoBtn.on("pointerout", () => {
			dojoSnowDojoBtnUp.visible = true;
			dojoSnowDojoBtnDownOver.visible = false;
			dojoSnowDojoBtnDownOver2.visible = false;
			this.audioManager.play("dojo_sfx_DoorSnowClose");
		});

		dojoFireDojoBtn.on("pointerover", () => {
			dojoFireDojoBtnUp.visible = false;
			dojoFireDojoBtnDownOver.visible = true;
			dojoFireDojoBtnDownOver2.visible = true;
			this.audioManager.play("dojo_sfx_DoorFireOpen");
		});

		dojoFireDojoBtn.on("pointerout", () => {
			dojoFireDojoBtnUp.visible = true;
			dojoFireDojoBtnDownOver.visible = false;
			dojoFireDojoBtnDownOver2.visible = false;
			this.audioManager.play("dojo_sfx_DoorFireClose");
		});

		dojoExitBtn.on("pointerover", () => {
			dojoExitBtnDownOver.visible = true;
		});

		dojoExitBtn.on("pointerout", () => {
			dojoExitBtnDownOver.visible = false;
		});

		dojoGameBtn.on("pointerover", () => {
			dojoGameBtnUp.visible = false;
			dojoGameBtnDownOver.visible = true;
			dojoGameBtnDownOver2.visible = true;
			dojoGameBtnDownOver3.visible = true;
			dojoGameBtnDownOver4.visible = true;
			dojoGameBtnDownOver5.visible = true;
			dojoGameBtnDownOver6.visible = true;
			dojoGameBtnDownOver7.visible = true;
		});

		dojoGameBtn.on("pointerout", () => {
			dojoGameBtnUp.visible = true;
			dojoGameBtnDownOver.visible = false;
			dojoGameBtnDownOver2.visible = false;
			dojoGameBtnDownOver3.visible = false;
			dojoGameBtnDownOver4.visible = false;
			dojoGameBtnDownOver5.visible = false;
			dojoGameBtnDownOver6.visible = false;
			dojoGameBtnDownOver7.visible = false;
		});

		dojoGameBtn2.on("pointerover", () => {
			dojoGameBtn2Up.visible = false;
			dojoGameBtn2DownOver.visible = true;
			dojoGameBtn2DownOver2.visible = true;
			dojoGameBtn2DownOver3.visible = true;
			dojoGameBtn2DownOver4.visible = true;
			dojoGameBtn2DownOver5.visible = true;
			dojoGameBtn2DownOver6.visible = true;
			dojoGameBtn2DownOver7.visible = true;
		});

		dojoGameBtn2.on("pointerout", () => {
			dojoGameBtn2Up.visible = true;
			dojoGameBtn2DownOver.visible = false;
			dojoGameBtn2DownOver2.visible = false;
			dojoGameBtn2DownOver3.visible = false;
			dojoGameBtn2DownOver4.visible = false;
			dojoGameBtn2DownOver5.visible = false;
			dojoGameBtn2DownOver6.visible = false;
			dojoGameBtn2DownOver7.visible = false;
		});

		dojoGameBtn3.on("pointerover", () => {
			dojoGameBtn3Up.visible = false;
			dojoGameBtn3DownOver.visible = true;
			dojoGameBtn3DownOver2.visible = true;
			dojoGameBtn3DownOver3.visible = true;
			dojoGameBtn3DownOver4.visible = true;
			dojoGameBtn3DownOver5.visible = true;
			dojoGameBtn3DownOver6.visible = true;
			dojoGameBtn3DownOver7.visible = true;
		});

		dojoGameBtn3.on("pointerout", () => {
			dojoGameBtn3Up.visible = true;
			dojoGameBtn3DownOver.visible = false;
			dojoGameBtn3DownOver2.visible = false;
			dojoGameBtn3DownOver3.visible = false;
			dojoGameBtn3DownOver4.visible = false;
			dojoGameBtn3DownOver5.visible = false;
			dojoGameBtn3DownOver6.visible = false;
			dojoGameBtn3DownOver7.visible = false;
		});

		dojoGameBtn4.on("pointerover", () => {
			dojoGameBtn4Up.visible = false;
			dojoGameBtn4DownOver.visible = true;
			dojoGameBtn4DownOver2.visible = true;
			dojoGameBtn4DownOver3.visible = true;
			dojoGameBtn4DownOver4.visible = true;
			dojoGameBtn4DownOver5.visible = true;
			dojoGameBtn4DownOver6.visible = true;
			dojoGameBtn4DownOver7.visible = true;
		});

		dojoGameBtn4.on("pointerout", () => {
			dojoGameBtn4Up.visible = true;
			dojoGameBtn4DownOver.visible = false;
			dojoGameBtn4DownOver2.visible = false;
			dojoGameBtn4DownOver3.visible = false;
			dojoGameBtn4DownOver4.visible = false;
			dojoGameBtn4DownOver5.visible = false;
			dojoGameBtn4DownOver6.visible = false;
			dojoGameBtn4DownOver7.visible = false;
		});

		dojoPosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_NINJA_BELTS);
		});

		dojoInstructionsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});

		dojoPosterBtn.on("pointerover", () => {
			dojoPosterBtnDownOver.visible = true;
		});

		dojoPosterBtn.on("pointerout", () => {
			dojoPosterBtnDownOver.visible = false;
		});

		dojoInstructionsBtn.on("pointerover", () => {
			dojoInstructionsBtnDownOver.visible = true;
		});

		dojoInstructionsBtn.on("pointerout", () => {
			dojoInstructionsBtnDownOver.visible = false;
		});

		dojoSenseiBtn.on("pointerover", () => {
			dojoSenseiBtnDownOver.visible = true;
		});

		dojoSenseiBtn.on("pointerout", () => {
			dojoSenseiBtnDownOver.visible = false;
		});

		dojoCardIconBtn.on("pointerover", () => {
			dojoCardIconBtnUp.visible = false;
			dojoCardIconBtnDownOver.visible = true;
		});

		dojoCardIconBtn.on("pointerout", () => {
			dojoCardIconBtnUp.visible = true;
			dojoCardIconBtnDownOver.visible = false;
		});

		dojoNinjaBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		dojoNinjaBtn.on("pointerover", () => {
			dojoNinjaBtnUp.visible = false;
			dojoNinjaBtnUp2.visible = false;
			dojoNinjaBtnDownOver.visible = true;
		});

		dojoNinjaBtn.on("pointerout", () => {
			dojoNinjaBtnUp.visible = true;
			dojoNinjaBtnUp2.visible = true;
			dojoNinjaBtnDownOver.visible = false;
		});
		dojoCardIconBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		dojoWaterDojoBtn.on("pointerup", () => {
			walkToPoint(this, 760, 324);
		});

		dojoSenseiBtn.on("pointerup", () => {
			walkToPoint(this, 760, 620);
		});

		dojoFireDojoBtn.on("pointerup", () => {
			walkToPoint(this, 188, 470);
		});

		dojoSnowDojoBtn.on("pointerup", () => {
			walkToPoint(this, 1330, 462);
		});

		dojoExitBtn.on("pointerup", () => {
			walkToPoint(this, 760, 930);
		});

		dojoGameBtn.on("pointerup", () => {
			walkToPoint(this, 1100, 748);
		});

		dojoGameBtn2.on("pointerup", () => {
			walkToPoint(this, 416, 748);
		});

		dojoGameBtn3.on("pointerup", () => {
			walkToPoint(this, 1064, 660);
		});

		dojoGameBtn4.on("pointerup", () => {
			walkToPoint(this, 448, 660);
		});
		// All interactive events end here

		setupMats(this, {
			[TOP_LEFT_MAT]: dojoWaddle200GameTrigger,
			[TOP_RIGHT_MAT]: dojoWaddle201GameTrigger,
			[BOTTOM_LEFT_MAT]: dojoWaddle202GameTrigger,
			[BOTTOM_RIGHT_MAT]: dojoWaddle203GameTrigger
		});
		this.stones = {
			fire: [dojoFireStone, ...createStoneGlows(this, "fire")],
			water: [dojoWaterStone, ...createStoneGlows(this, "water")],
			snow: [dojoSnowStone]
		};
		this.hasDeck = false;
		sendGetNinjaPacket(true);

		this.audioManager.play(DOJO_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}

	onNinjaData(packet) {
		this.hasDeck = packet.hasDeck;
		lightStones(this.stones, packet.gems);
	}
}
