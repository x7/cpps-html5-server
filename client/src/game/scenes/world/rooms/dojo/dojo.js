import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_NINJA, SCENE_CLOSEUP_DOJO_INSTRUCTIONS, SCENE_CLOSEUP_NINJA_BELTS, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_FIRE_DOJO, SCENE_ROOM_SNOW_DOJO, SCENE_ROOM_WATER_DOJO } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DOJO_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "dojo",
			paths: ["assets/world/rooms/dojo/dojo-pack.json"]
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
		// dojo_cached01
		const dojo_cached01 = this.add.sprite(-136, -42, "dojo", "dojo_cached01_idle_0001");
		dojo_cached01.setOrigin(0, 0);

		// dojo_ninja_shadows2
		const dojo_ninja_shadows2 = this.add.sprite(753.9, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojo_ninja_shadows2.setOrigin(0, 0);
		dojo_ninja_shadows2.scaleX = 1.0006;
		dojo_ninja_shadows2.scaleY = -1.002;
		dojo_ninja_shadows2.angle = 180;

		// dojo_ninja_shadows8
		const dojo_ninja_shadows8 = this.add.sprite(1109.8, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojo_ninja_shadows8.setOrigin(0, 0);
		dojo_ninja_shadows8.scaleX = 1.0011;
		dojo_ninja_shadows8.scaleY = -1.003;
		dojo_ninja_shadows8.angle = 180;

		// dojo_ninja_shadows7
		const dojo_ninja_shadows7 = this.add.sprite(762, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojo_ninja_shadows7.setOrigin(0, 0);

		// dojo_ninja_shadows5
		const dojo_ninja_shadows5 = this.add.sprite(758.6, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojo_ninja_shadows5.setOrigin(0, 0);

		// dojo_ninja_shadows6
		const dojo_ninja_shadows6 = this.add.sprite(1106.4, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojo_ninja_shadows6.setOrigin(0, 0);
		dojo_ninja_shadows6.scaleX = 1.0006;
		dojo_ninja_shadows6.scaleY = -1.002;
		dojo_ninja_shadows6.angle = 180;

		// dojo_ninja_shadows4
		const dojo_ninja_shadows4 = this.add.sprite(755, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojo_ninja_shadows4.setOrigin(0, 0);
		dojo_ninja_shadows4.scaleX = 1.0011;
		dojo_ninja_shadows4.scaleY = -1.003;
		dojo_ninja_shadows4.angle = 180;

		// dojo_ninja_shadows3
		const dojo_ninja_shadows3 = this.add.sprite(408.8, -199.8, "dojo", "DefineSprite_234/DefineSprite_234_0001");
		dojo_ninja_shadows3.setOrigin(0, 0);

		// dojo_ninja_shadows1
		const dojo_ninja_shadows1 = this.add.sprite(402.6, -199.8, "dojo", "DefineSprite_290/DefineSprite_290_0001");
		dojo_ninja_shadows1.setOrigin(0, 0);

		// dojo_water_dojo_btn
		const dojo_water_dojo_btn = this.add.image(614, 117.3, "dojo", "Shape_293");
		dojo_water_dojo_btn.setOrigin(0, 0);
		dojo_water_dojo_btn.alpha = 0.001;

		// dojo_water_dojo_btn_down_over
		const dojo_water_dojo_btn_down_over = this.add.image(674.5, 141, "dojo", "Shape_292");
		dojo_water_dojo_btn_down_over.setOrigin(0, 0);
		dojo_water_dojo_btn_down_over.visible = false;

		// dojo_water_dojo_btn_up
		const dojo_water_dojo_btn_up = this.add.image(666.7, 141, "dojo", "Shape_291");
		dojo_water_dojo_btn_up.setOrigin(0, 0);

		// dojo_snow_dojo_btn
		const dojo_snow_dojo_btn = this.add.image(1209.2, 139.2, "dojo", "Shape_299");
		dojo_snow_dojo_btn.setOrigin(0, 0);
		dojo_snow_dojo_btn.alpha = 0.001;

		// dojo_snow_dojo_btn_up
		const dojo_snow_dojo_btn_up = this.add.image(1273.3, 157, "dojo", "Shape_295");
		dojo_snow_dojo_btn_up.setOrigin(0, 0);

		// dojo_snow_dojo_btn_down_over
		const dojo_snow_dojo_btn_down_over = this.add.image(1272.6, 157, "dojo", "Shape_296");
		dojo_snow_dojo_btn_down_over.setOrigin(0, 0);
		dojo_snow_dojo_btn_down_over.visible = false;

		// dojo_snow_dojo_btn_down_over_2
		const dojo_snow_dojo_btn_down_over_2 = this.add.image(1463.3, 152, "dojo", "DefineSprite_298");
		dojo_snow_dojo_btn_down_over_2.setOrigin(0, 0);
		dojo_snow_dojo_btn_down_over_2.scaleY = -1;
		dojo_snow_dojo_btn_down_over_2.angle = 180;
		dojo_snow_dojo_btn_down_over_2.visible = false;

		// dojo_fire_dojo_btn
		const dojo_fire_dojo_btn = this.add.image(81.9, 141.2, "dojo", "Shape_305");
		dojo_fire_dojo_btn.setOrigin(0, 0);
		dojo_fire_dojo_btn.alpha = 0.001;

		// dojo_fire_dojo_btn_up
		const dojo_fire_dojo_btn_up = this.add.image(97.3, 157, "dojo", "Shape_301");
		dojo_fire_dojo_btn_up.setOrigin(0, 0);

		// dojo_fire_dojo_btn_down_over
		const dojo_fire_dojo_btn_down_over = this.add.image(96.6, 157, "dojo", "Shape_302");
		dojo_fire_dojo_btn_down_over.setOrigin(0, 0);
		dojo_fire_dojo_btn_down_over.visible = false;

		// dojo_fire_dojo_btn_down_over_2
		const dojo_fire_dojo_btn_down_over_2 = this.add.image(95.7, 152, "dojo", "DefineSprite_304");
		dojo_fire_dojo_btn_down_over_2.setOrigin(0, 0);
		dojo_fire_dojo_btn_down_over_2.visible = false;

		// dojo_exit_btn
		const dojo_exit_btn = this.add.image(386.3, 819.2, "dojo", "Shape_309");
		dojo_exit_btn.setOrigin(0, 0);
		dojo_exit_btn.alpha = 0.001;

		// dojo_exit_btn_down_over
		const dojo_exit_btn_down_over = this.add.image(374.5, 763.3, "dojo", "DefineSprite_308");
		dojo_exit_btn_down_over.setOrigin(0, 0);
		dojo_exit_btn_down_over.visible = false;

		// dojo_cached2
		const dojo_cached2 = this.add.image(-136, -42, "dojo", "DefineSprite_337");
		dojo_cached2.setOrigin(0, 0);

		// dojo_game_btn
		const dojo_game_btn = this.add.image(1198.3, 718.8, "dojo", "Shape_354");
		dojo_game_btn.setOrigin(0, 0);
		dojo_game_btn.scaleY = -1;
		dojo_game_btn.angle = 180;
		dojo_game_btn.alpha = 0.001;

		// dojo_game_btn_up
		const dojo_game_btn_up = this.add.image(1198.3, 718.9, "dojo", "DefineSprite_339");
		dojo_game_btn_up.setOrigin(0, 0);
		dojo_game_btn_up.scaleY = -1;
		dojo_game_btn_up.angle = 180;

		// dojo_game_btn_down_over
		const dojo_game_btn_down_over = this.add.image(1203.3138, 717.1204, "dojo", "DefineSprite_339");
		dojo_game_btn_down_over.setOrigin(0, 0);
		dojo_game_btn_down_over.scaleX = 1.05;
		dojo_game_btn_down_over.scaleY = -1.05;
		dojo_game_btn_down_over.angle = 180;
		dojo_game_btn_down_over.visible = false;

		// dojo_game_btn_down_over_2
		const dojo_game_btn_down_over_2 = this.add.image(1081.9112, 739.1569, "dojo", "DefineSprite_343");
		dojo_game_btn_down_over_2.setOrigin(0, 0);
		dojo_game_btn_down_over_2.scaleX = 0.8615;
		dojo_game_btn_down_over_2.scaleY = -0.8305;
		dojo_game_btn_down_over_2.angle = -128.8272;
		dojo_game_btn_down_over_2.visible = false;

		// dojo_game_btn_down_over_3
		const dojo_game_btn_down_over_3 = this.add.image(1085.2247, 747.4504, "dojo", "DefineSprite_345");
		dojo_game_btn_down_over_3.setOrigin(0, 0);
		dojo_game_btn_down_over_3.scaleX = 0.8543;
		dojo_game_btn_down_over_3.scaleY = -0.8759;
		dojo_game_btn_down_over_3.angle = -140.2611;
		dojo_game_btn_down_over_3.visible = false;

		// dojo_game_btn_down_over_4
		const dojo_game_btn_down_over_4 = this.add.image(1076.2386, 752.1379, "dojo", "DefineSprite_347");
		dojo_game_btn_down_over_4.setOrigin(0, 0);
		dojo_game_btn_down_over_4.scaleX = 0.9324;
		dojo_game_btn_down_over_4.scaleY = -0.7622;
		dojo_game_btn_down_over_4.angle = -176.2505;
		dojo_game_btn_down_over_4.visible = false;

		// dojo_game_btn_down_over_5
		const dojo_game_btn_down_over_5 = this.add.image(1095.4627, 725.7518, "dojo", "DefineSprite_349");
		dojo_game_btn_down_over_5.setOrigin(0, 0);
		dojo_game_btn_down_over_5.scaleX = 0.8224;
		dojo_game_btn_down_over_5.scaleY = -0.8091;
		dojo_game_btn_down_over_5.angle = 55.6542;
		dojo_game_btn_down_over_5.visible = false;

		// dojo_game_btn_down_over_6
		const dojo_game_btn_down_over_6 = this.add.image(1107.0739, 748.8106, "dojo", "DefineSprite_351");
		dojo_game_btn_down_over_6.setOrigin(0, 0);
		dojo_game_btn_down_over_6.scaleX = 0.8657;
		dojo_game_btn_down_over_6.scaleY = -0.8049;
		dojo_game_btn_down_over_6.angle = 43.283;
		dojo_game_btn_down_over_6.visible = false;

		// dojo_game_btn_down_over_7
		const dojo_game_btn_down_over_7 = this.add.image(1125.9194, 765.1996, "dojo", "DefineSprite_353");
		dojo_game_btn_down_over_7.setOrigin(0, 0);
		dojo_game_btn_down_over_7.scaleX = 0.9299;
		dojo_game_btn_down_over_7.scaleY = -0.7807;
		dojo_game_btn_down_over_7.angle = 29.1264;
		dojo_game_btn_down_over_7.visible = false;

		// dojo_game_btn_2
		const dojo_game_btn_2 = this.add.image(317.8, 718.8, "dojo", "Shape_354");
		dojo_game_btn_2.setOrigin(0, 0);
		dojo_game_btn_2.alpha = 0.001;

		// dojo_game_btn_2_up
		const dojo_game_btn_2_up = this.add.image(317.8, 718.9, "dojo", "DefineSprite_339");
		dojo_game_btn_2_up.setOrigin(0, 0);

		// dojo_game_btn_2_down_over
		const dojo_game_btn_2_down_over = this.add.image(312.7862, 717.1204, "dojo", "DefineSprite_339");
		dojo_game_btn_2_down_over.setOrigin(0, 0);
		dojo_game_btn_2_down_over.scaleX = 1.05;
		dojo_game_btn_2_down_over.scaleY = 1.05;
		dojo_game_btn_2_down_over.visible = false;

		// dojo_game_btn_2_down_over_2
		const dojo_game_btn_2_down_over_2 = this.add.image(434.1888, 739.1569, "dojo", "DefineSprite_343");
		dojo_game_btn_2_down_over_2.setOrigin(0, 0);
		dojo_game_btn_2_down_over_2.scaleX = 0.8615;
		dojo_game_btn_2_down_over_2.scaleY = 0.8305;
		dojo_game_btn_2_down_over_2.angle = -51.1728;
		dojo_game_btn_2_down_over_2.visible = false;

		// dojo_game_btn_2_down_over_3
		const dojo_game_btn_2_down_over_3 = this.add.image(430.8753, 747.4504, "dojo", "DefineSprite_345");
		dojo_game_btn_2_down_over_3.setOrigin(0, 0);
		dojo_game_btn_2_down_over_3.scaleX = 0.8543;
		dojo_game_btn_2_down_over_3.scaleY = 0.8759;
		dojo_game_btn_2_down_over_3.angle = -39.7389;
		dojo_game_btn_2_down_over_3.visible = false;

		// dojo_game_btn_2_down_over_4
		const dojo_game_btn_2_down_over_4 = this.add.image(439.8614, 752.1379, "dojo", "DefineSprite_347");
		dojo_game_btn_2_down_over_4.setOrigin(0, 0);
		dojo_game_btn_2_down_over_4.scaleX = 0.9324;
		dojo_game_btn_2_down_over_4.scaleY = 0.7622;
		dojo_game_btn_2_down_over_4.angle = -3.7495;
		dojo_game_btn_2_down_over_4.visible = false;

		// dojo_game_btn_2_down_over_5
		const dojo_game_btn_2_down_over_5 = this.add.image(420.6373, 725.7518, "dojo", "DefineSprite_349");
		dojo_game_btn_2_down_over_5.setOrigin(0, 0);
		dojo_game_btn_2_down_over_5.scaleX = 0.8224;
		dojo_game_btn_2_down_over_5.scaleY = 0.8091;
		dojo_game_btn_2_down_over_5.angle = 124.3458;
		dojo_game_btn_2_down_over_5.visible = false;

		// dojo_game_btn_2_down_over_6
		const dojo_game_btn_2_down_over_6 = this.add.image(409.0261, 748.8106, "dojo", "DefineSprite_351");
		dojo_game_btn_2_down_over_6.setOrigin(0, 0);
		dojo_game_btn_2_down_over_6.scaleX = 0.8657;
		dojo_game_btn_2_down_over_6.scaleY = 0.8049;
		dojo_game_btn_2_down_over_6.angle = 136.717;
		dojo_game_btn_2_down_over_6.visible = false;

		// dojo_game_btn_2_down_over_7
		const dojo_game_btn_2_down_over_7 = this.add.image(390.1806, 765.1996, "dojo", "DefineSprite_353");
		dojo_game_btn_2_down_over_7.setOrigin(0, 0);
		dojo_game_btn_2_down_over_7.scaleX = 0.9299;
		dojo_game_btn_2_down_over_7.scaleY = 0.7807;
		dojo_game_btn_2_down_over_7.angle = 150.8736;
		dojo_game_btn_2_down_over_7.visible = false;

		// dojo_game_btn_3
		const dojo_game_btn_3 = this.add.image(1158.9, 632.4, "dojo", "Shape_361");
		dojo_game_btn_3.setOrigin(0, 0);
		dojo_game_btn_3.scaleY = -1;
		dojo_game_btn_3.angle = 180;
		dojo_game_btn_3.alpha = 0.001;

		// dojo_game_btn_3_up
		const dojo_game_btn_3_up = this.add.image(1158.9, 632.4, "dojo", "DefineSprite_360");
		dojo_game_btn_3_up.setOrigin(0, 0);
		dojo_game_btn_3_up.scaleY = -1;
		dojo_game_btn_3_up.angle = 180;

		// dojo_game_btn_3_down_over
		const dojo_game_btn_3_down_over = this.add.image(1163.6188, 630.7154, "dojo", "DefineSprite_360");
		dojo_game_btn_3_down_over.setOrigin(0, 0);
		dojo_game_btn_3_down_over.scaleX = 1.05;
		dojo_game_btn_3_down_over.scaleY = -1.05;
		dojo_game_btn_3_down_over.angle = 180;
		dojo_game_btn_3_down_over.visible = false;

		// dojo_game_btn_3_down_over_2
		const dojo_game_btn_3_down_over_2 = this.add.image(1048.4112, 650.7569, "dojo", "DefineSprite_343");
		dojo_game_btn_3_down_over_2.setOrigin(0, 0);
		dojo_game_btn_3_down_over_2.scaleX = 0.8615;
		dojo_game_btn_3_down_over_2.scaleY = -0.8305;
		dojo_game_btn_3_down_over_2.angle = -128.8272;
		dojo_game_btn_3_down_over_2.visible = false;

		// dojo_game_btn_3_down_over_3
		const dojo_game_btn_3_down_over_3 = this.add.image(1051.7247, 659.0504, "dojo", "DefineSprite_345");
		dojo_game_btn_3_down_over_3.setOrigin(0, 0);
		dojo_game_btn_3_down_over_3.scaleX = 0.8543;
		dojo_game_btn_3_down_over_3.scaleY = -0.8759;
		dojo_game_btn_3_down_over_3.angle = -140.2611;
		dojo_game_btn_3_down_over_3.visible = false;

		// dojo_game_btn_3_down_over_4
		const dojo_game_btn_3_down_over_4 = this.add.image(1042.7386, 663.7379, "dojo", "DefineSprite_347");
		dojo_game_btn_3_down_over_4.setOrigin(0, 0);
		dojo_game_btn_3_down_over_4.scaleX = 0.9324;
		dojo_game_btn_3_down_over_4.scaleY = -0.7622;
		dojo_game_btn_3_down_over_4.angle = -176.2505;
		dojo_game_btn_3_down_over_4.visible = false;

		// dojo_game_btn_3_down_over_5
		const dojo_game_btn_3_down_over_5 = this.add.image(1061.9627, 637.3518, "dojo", "DefineSprite_349");
		dojo_game_btn_3_down_over_5.setOrigin(0, 0);
		dojo_game_btn_3_down_over_5.scaleX = 0.8224;
		dojo_game_btn_3_down_over_5.scaleY = -0.8091;
		dojo_game_btn_3_down_over_5.angle = 55.6542;
		dojo_game_btn_3_down_over_5.visible = false;

		// dojo_game_btn_3_down_over_6
		const dojo_game_btn_3_down_over_6 = this.add.image(1073.5739, 660.4106, "dojo", "DefineSprite_351");
		dojo_game_btn_3_down_over_6.setOrigin(0, 0);
		dojo_game_btn_3_down_over_6.scaleX = 0.8657;
		dojo_game_btn_3_down_over_6.scaleY = -0.8049;
		dojo_game_btn_3_down_over_6.angle = 43.283;
		dojo_game_btn_3_down_over_6.visible = false;

		// dojo_game_btn_3_down_over_7
		const dojo_game_btn_3_down_over_7 = this.add.image(1092.4194, 676.7996, "dojo", "DefineSprite_353");
		dojo_game_btn_3_down_over_7.setOrigin(0, 0);
		dojo_game_btn_3_down_over_7.scaleX = 0.9299;
		dojo_game_btn_3_down_over_7.scaleY = -0.7807;
		dojo_game_btn_3_down_over_7.angle = 29.1264;
		dojo_game_btn_3_down_over_7.visible = false;

		// dojo_game_btn_4
		const dojo_game_btn_4 = this.add.image(357.2, 632.4, "dojo", "Shape_361");
		dojo_game_btn_4.setOrigin(0, 0);
		dojo_game_btn_4.alpha = 0.001;

		// dojo_game_btn_4_up
		const dojo_game_btn_4_up = this.add.image(357.2, 632.4, "dojo", "DefineSprite_360");
		dojo_game_btn_4_up.setOrigin(0, 0);

		// dojo_game_btn_4_down_over
		const dojo_game_btn_4_down_over = this.add.image(352.4812, 630.7154, "dojo", "DefineSprite_360");
		dojo_game_btn_4_down_over.setOrigin(0, 0);
		dojo_game_btn_4_down_over.scaleX = 1.05;
		dojo_game_btn_4_down_over.scaleY = 1.05;
		dojo_game_btn_4_down_over.visible = false;

		// dojo_game_btn_4_down_over_2
		const dojo_game_btn_4_down_over_2 = this.add.image(467.6888, 650.7569, "dojo", "DefineSprite_343");
		dojo_game_btn_4_down_over_2.setOrigin(0, 0);
		dojo_game_btn_4_down_over_2.scaleX = 0.8615;
		dojo_game_btn_4_down_over_2.scaleY = 0.8305;
		dojo_game_btn_4_down_over_2.angle = -51.1728;
		dojo_game_btn_4_down_over_2.visible = false;

		// dojo_game_btn_4_down_over_3
		const dojo_game_btn_4_down_over_3 = this.add.image(464.3753, 659.0504, "dojo", "DefineSprite_345");
		dojo_game_btn_4_down_over_3.setOrigin(0, 0);
		dojo_game_btn_4_down_over_3.scaleX = 0.8543;
		dojo_game_btn_4_down_over_3.scaleY = 0.8759;
		dojo_game_btn_4_down_over_3.angle = -39.7389;
		dojo_game_btn_4_down_over_3.visible = false;

		// dojo_game_btn_4_down_over_4
		const dojo_game_btn_4_down_over_4 = this.add.image(473.3614, 663.7379, "dojo", "DefineSprite_347");
		dojo_game_btn_4_down_over_4.setOrigin(0, 0);
		dojo_game_btn_4_down_over_4.scaleX = 0.9324;
		dojo_game_btn_4_down_over_4.scaleY = 0.7622;
		dojo_game_btn_4_down_over_4.angle = -3.7495;
		dojo_game_btn_4_down_over_4.visible = false;

		// dojo_game_btn_4_down_over_5
		const dojo_game_btn_4_down_over_5 = this.add.image(454.1373, 637.3518, "dojo", "DefineSprite_349");
		dojo_game_btn_4_down_over_5.setOrigin(0, 0);
		dojo_game_btn_4_down_over_5.scaleX = 0.8224;
		dojo_game_btn_4_down_over_5.scaleY = 0.8091;
		dojo_game_btn_4_down_over_5.angle = 124.3458;
		dojo_game_btn_4_down_over_5.visible = false;

		// dojo_game_btn_4_down_over_6
		const dojo_game_btn_4_down_over_6 = this.add.image(442.5261, 660.4106, "dojo", "DefineSprite_351");
		dojo_game_btn_4_down_over_6.setOrigin(0, 0);
		dojo_game_btn_4_down_over_6.scaleX = 0.8657;
		dojo_game_btn_4_down_over_6.scaleY = 0.8049;
		dojo_game_btn_4_down_over_6.angle = 136.717;
		dojo_game_btn_4_down_over_6.visible = false;

		// dojo_game_btn_4_down_over_7
		const dojo_game_btn_4_down_over_7 = this.add.image(423.6806, 676.7996, "dojo", "DefineSprite_353");
		dojo_game_btn_4_down_over_7.setOrigin(0, 0);
		dojo_game_btn_4_down_over_7.scaleX = 0.9299;
		dojo_game_btn_4_down_over_7.scaleY = 0.7807;
		dojo_game_btn_4_down_over_7.angle = 150.8736;
		dojo_game_btn_4_down_over_7.visible = false;

		// dojo_pillar_left_371
		const dojo_pillar_left_371 = this.add.image(381.7, 109.3, "dojo", "DefineSprite_371");
		dojo_pillar_left_371.setOrigin(0, 0);

		// dojo_poster_btn
		const dojo_poster_btn = this.add.image(431.6, 197.2, "dojo", "Shape_376");
		dojo_poster_btn.setOrigin(0, 0);
		dojo_poster_btn.alpha = 0.001;

		// dojo_poster_btn_down_over
		const dojo_poster_btn_down_over = this.add.image(428.4, 193.7, "dojo", "Shape_375");
		dojo_poster_btn_down_over.setOrigin(0, 0);
		dojo_poster_btn_down_over.visible = false;

		// dojo_poster_btn_down_over_up
		const dojo_poster_btn_down_over_up = this.add.image(430.8, 196.1, "dojo", "Shape_372");
		dojo_poster_btn_down_over_up.setOrigin(0, 0);

		// dojo_poster_btn_down_over_up_2
		const dojo_poster_btn_down_over_up_2 = this.add.image(434.2, 199.3, "dojo", "DefineSprite_374");
		dojo_poster_btn_down_over_up_2.setOrigin(0, 0);

		// dojo_pillar_right_386
		const dojo_pillar_right_386 = this.add.image(1018.3, 109.3, "dojo", "DefineSprite_386");
		dojo_pillar_right_386.setOrigin(0, 0);

		// dojo_instructions_btn
		const dojo_instructions_btn = this.add.image(1087.4, 197.2, "dojo", "Shape_376");
		dojo_instructions_btn.setOrigin(0, 0);
		dojo_instructions_btn.scaleY = -1;
		dojo_instructions_btn.angle = 180;
		dojo_instructions_btn.alpha = 0.001;

		// dojo_instructions_btn_down_over
		const dojo_instructions_btn_down_over = this.add.image(1090.6, 193.7, "dojo", "Shape_375");
		dojo_instructions_btn_down_over.setOrigin(0, 0);
		dojo_instructions_btn_down_over.scaleY = -1;
		dojo_instructions_btn_down_over.angle = 180;
		dojo_instructions_btn_down_over.visible = false;

		// dojo_instructions_btn_down_over_up
		const dojo_instructions_btn_down_over_up = this.add.image(1088.2, 196.1, "dojo", "Shape_387");
		dojo_instructions_btn_down_over_up.setOrigin(0, 0);
		dojo_instructions_btn_down_over_up.scaleY = -1;
		dojo_instructions_btn_down_over_up.angle = 180;

		// dojo_instructions_btn_down_over_up_2
		const dojo_instructions_btn_down_over_up_2 = this.add.image(1037.3442, 209.0882, "dojo", "DefineSprite_389");
		dojo_instructions_btn_down_over_up_2.setOrigin(0, 0);
		dojo_instructions_btn_down_over_up_2.scaleX = 0.611;
		dojo_instructions_btn_down_over_up_2.scaleY = 0.7441;
		dojo_instructions_btn_down_over_up_2.angle = 6.4601;

		// dojo_instructions_btn_down_over_up_3
		const dojo_instructions_btn_down_over_up_3 = this.add.image(1035.5403, 246.2286, "dojo", "DefineSprite_389");
		dojo_instructions_btn_down_over_up_3.setOrigin(0, 0);
		dojo_instructions_btn_down_over_up_3.scaleX = 0.6215;
		dojo_instructions_btn_down_over_up_3.scaleY = 0.7315;
		dojo_instructions_btn_down_over_up_3.angle = 12.3512;

		// dojo_instructions_btn_down_over_up_4
		const dojo_instructions_btn_down_over_up_4 = this.add.image(1078.4, 210.9, "dojo", "Shape_390");
		dojo_instructions_btn_down_over_up_4.setOrigin(0, 0);
		dojo_instructions_btn_down_over_up_4.scaleY = -1;
		dojo_instructions_btn_down_over_up_4.angle = 180;

		// dojo_395
		const dojo_395 = this.add.image(571.3, 531.8, "dojo", "DefineSprite_395");
		dojo_395.setOrigin(0, 0);

		// dojo_462
		const dojo_462 = this.add.sprite(589.7, 423.9, "dojo", "DefineSprite_462/DefineSprite_462_0001");
		dojo_462.setOrigin(0, 0);

		// dojo_464
		const dojo_464 = this.add.image(581.8, 546.6, "dojo", "DefineSprite_464");
		dojo_464.setOrigin(0, 0);

		// dojo_467
		const dojo_467 = this.add.image(871.9, 460.4, "dojo", "DefineSprite_467");
		dojo_467.setOrigin(0, 0);

		// dojo_sensei_btn_down_over
		const dojo_sensei_btn_down_over = this.add.image(633.9, 377.4, "dojo", "Shape_468");
		dojo_sensei_btn_down_over.setOrigin(0, 0);
		dojo_sensei_btn_down_over.visible = false;

		// dojo_sensei
		const dojo_sensei = this.add.sprite(633.9, 377.4, "dojo", "DefineSprite_499/DefineSprite_499_0001");
		dojo_sensei.setOrigin(0, 0);

		// dojo_sensei_btn
		const dojo_sensei_btn = this.add.image(634.5, 379.3, "dojo", "Shape_469");
		dojo_sensei_btn.setOrigin(0, 0);
		dojo_sensei_btn.alpha = 0.001;

		// dojo_501
		const dojo_501 = this.add.image(53.7, -41.5, "dojo", "DefineSprite_501");
		dojo_501.setOrigin(0, 0);

		// dojo_foreground_503
		const dojo_foreground_503 = this.add.image(-135.2, -43.2, "dojo", "DefineSprite_503");
		dojo_foreground_503.setOrigin(0, 0);

		// dojo_foreground_503_2
		const dojo_foreground_503_2 = this.add.image(1655.2, -43.2, "dojo", "DefineSprite_503");
		dojo_foreground_503_2.setOrigin(0, 0);
		dojo_foreground_503_2.scaleX = 1.0014;
		dojo_foreground_503_2.scaleY = -1.0005;
		dojo_foreground_503_2.angle = 180;

		// dojo_506
		const dojo_506 = this.add.image(3.8, -209.9, "dojo", "DefineSprite_506");
		dojo_506.setOrigin(0, 0);

		// dojo_card_icon_btn
		const dojo_card_icon_btn = this.add.image(1342.4, 819.5, "dojo", "Shape_534");
		dojo_card_icon_btn.setOrigin(0, 0);
		dojo_card_icon_btn.alpha = 0.001;

		// dojo_card_icon_btn_up
		const dojo_card_icon_btn_up = this.add.image(1350.9, 820.9, "dojo", "DefineSprite_531");
		dojo_card_icon_btn_up.setOrigin(0, 0);
		dojo_card_icon_btn_up.scaleX = 0.7;
		dojo_card_icon_btn_up.scaleY = 0.7;

		// dojo_card_icon_btn_down_over
		const dojo_card_icon_btn_down_over = this.add.image(1344.67, 818.45, "dojo", "DefineSprite_533");
		dojo_card_icon_btn_down_over.setOrigin(0, 0);
		dojo_card_icon_btn_down_over.scaleX = 0.7;
		dojo_card_icon_btn_down_over.scaleY = 0.7;
		dojo_card_icon_btn_down_over.visible = false;

		// dojo_ninja_btn
		const dojo_ninja_btn = this.add.image(1329.1, 688.2, "dojo", "Shape_542");
		dojo_ninja_btn.setOrigin(0, 0);
		dojo_ninja_btn.alpha = 0.001;

		// dojo_ninja_btn_up
		const dojo_ninja_btn_up = this.add.image(1370, 688, "dojo", "DefineSprite_537");
		dojo_ninja_btn_up.setOrigin(0, 0);

		// dojo_ninja_btn_down_over
		const dojo_ninja_btn_down_over = this.add.image(1329.1, 688, "dojo", "DefineSprite_541");
		dojo_ninja_btn_down_over.setOrigin(0, 0);
		dojo_ninja_btn_down_over.visible = false;

		// dojo_ninja_btn_up_2
		const dojo_ninja_btn_up_2 = this.add.image(1389.5672, 696.2742, "dojo", "Text_539");
		dojo_ninja_btn_up_2.setOrigin(0, 0);

		// dojo_water_dojo_trigger
		const dojo_water_dojo_trigger = this.add.image(591.1, 309.9, "dojo", "DefineSprite_557");
		dojo_water_dojo_trigger.setOrigin(0, 0);
		dojo_water_dojo_trigger.visible = false;

		// dojo_exit_trigger
		const dojo_exit_trigger = this.add.image(405.6, 817.5, "dojo", "DefineSprite_559");
		dojo_exit_trigger.setOrigin(0, 0);
		dojo_exit_trigger.visible = false;

		// dojo_fire_dojo_trigger
		const dojo_fire_dojo_trigger = this.add.image(93.4, 393.4, "dojo", "DefineSprite_561");
		dojo_fire_dojo_trigger.setOrigin(0, 0);
		dojo_fire_dojo_trigger.visible = false;

		// dojo_snow_dojo_trigger
		const dojo_snow_dojo_trigger = this.add.image(1161.3, 396.5, "dojo", "DefineSprite_563");
		dojo_snow_dojo_trigger.setOrigin(0, 0);
		dojo_snow_dojo_trigger.visible = false;

		// dojo_waddle200_2
		const dojo_waddle200_2 = this.add.image(356.3, 632.6, "dojo", "DefineSprite_565");
		dojo_waddle200_2.setOrigin(0, 0);
		dojo_waddle200_2.visible = false;

		// dojo_waddle201_2
		const dojo_waddle201_2 = this.add.image(969, 631.3, "dojo", "DefineSprite_567");
		dojo_waddle201_2.setOrigin(0, 0);
		dojo_waddle201_2.visible = false;

		// dojo_waddle202_2
		const dojo_waddle202_2 = this.add.image(316.8, 718.1, "dojo", "DefineSprite_569");
		dojo_waddle202_2.setOrigin(0, 0);
		dojo_waddle202_2.visible = false;

		// dojo_waddle203_2
		const dojo_waddle203_2 = this.add.image(996.8, 718.4, "dojo", "DefineSprite_571");
		dojo_waddle203_2.setOrigin(0, 0);
		dojo_waddle203_2.visible = false;

		// dojo_sensei_trigger
		const dojo_sensei_trigger = this.add.image(544, 507.2, "dojo", "DefineSprite_573");
		dojo_sensei_trigger.setOrigin(0, 0);
		dojo_sensei_trigger.visible = false;

		// dojo_block
		const dojo_block = this.add.image(-40, -40, "dojo", "DefineSprite_576");
		dojo_block.setOrigin(0, 0);
		dojo_block.visible = false;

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

		dojo_cached01.play("dojo_cached01_idle_play");
		dojo_462.play("dojo_462_animation_play");
		// Creating animations ends here

		// dojo_walking_trigger
		const dojo_walking_trigger = this.physics.add.sprite(772, 480, "dojo_walking_trigger");
		dojo_walking_trigger.alpha = 0.001;
		dojo_walking_trigger.alphaTopLeft = 0.001;
		dojo_walking_trigger.alphaTopRight = 0.001;
		dojo_walking_trigger.alphaBottomLeft = 0.001;
		dojo_walking_trigger.alphaBottomRight = 0.001;
		dojo_walking_trigger.body.setSize(1600, 1040, false);

		// dojo_fire_dojo_trigger_old
		const dojo_fire_dojo_trigger_old = this.add.ellipse(212, 416, 128, 128);
		dojo_fire_dojo_trigger_old.scaleX = 1.1275964037063009;
		dojo_fire_dojo_trigger_old.scaleY = 1.260378195379042;
		dojo_fire_dojo_trigger_old.alpha = 0.001;
		dojo_fire_dojo_trigger_old.isFilled = true;
		this.physics.add.existing(dojo_fire_dojo_trigger_old);

		// dojo_water_dojo_trigger_old
		const dojo_water_dojo_trigger_old = this.add.rectangle(765, 304, 128, 128);
		dojo_water_dojo_trigger_old.scaleX = 1.2440996405849758;
		dojo_water_dojo_trigger_old.scaleY = 0.5882977475764765;
		dojo_water_dojo_trigger_old.alpha = 0.001;
		dojo_water_dojo_trigger_old.isFilled = true;
		this.physics.add.existing(dojo_water_dojo_trigger_old);

		// dojo_snow_dojo_trigger_old
		const dojo_snow_dojo_trigger_old = this.add.rectangle(1288, 456, 128, 128);
		dojo_snow_dojo_trigger_old.scaleX = 0.706525035978595;
		dojo_snow_dojo_trigger_old.scaleY = 1.3548260611700154;
		dojo_snow_dojo_trigger_old.alpha = 0.001;
		dojo_snow_dojo_trigger_old.isFilled = true;
		this.physics.add.existing(dojo_snow_dojo_trigger_old);

		// dojo_dojo_courtyard_trigger
		const dojo_dojo_courtyard_trigger = this.add.rectangle(758, 879, 128, 128);
		dojo_dojo_courtyard_trigger.scaleX = 4.388247161287299;
		dojo_dojo_courtyard_trigger.scaleY = 0.8510641324561674;
		dojo_dojo_courtyard_trigger.alpha = 0.001;
		dojo_dojo_courtyard_trigger.isFilled = true;
		this.physics.add.existing(dojo_dojo_courtyard_trigger);

		this.collisionMap = this.createCollisionMap(this, 772, 480, "dojo_walking_trigger");

		// dojo_waddle200_game_trigger
		const dojo_waddle200_game_trigger = this.add.rectangle(451.9, 666.2, 191.2, 67.3);
		dojo_waddle200_game_trigger.alpha = 0.001;
		dojo_waddle200_game_trigger.isFilled = true;
		this.physics.add.existing(dojo_waddle200_game_trigger);

		// dojo_waddle201_game_trigger
		const dojo_waddle201_game_trigger = this.add.rectangle(1064.5, 665.4, 191.1, 68.2);
		dojo_waddle201_game_trigger.alpha = 0.001;
		dojo_waddle201_game_trigger.isFilled = true;
		this.physics.add.existing(dojo_waddle201_game_trigger);

		// dojo_waddle202_game_trigger
		const dojo_waddle202_game_trigger = this.add.rectangle(418.8, 754.2, 203.9, 72.3);
		dojo_waddle202_game_trigger.alpha = 0.001;
		dojo_waddle202_game_trigger.isFilled = true;
		this.physics.add.existing(dojo_waddle202_game_trigger);

		// dojo_waddle203_game_trigger
		const dojo_waddle203_game_trigger = this.add.rectangle(1097.9, 754.2, 202.2, 71.7);
		dojo_waddle203_game_trigger.alpha = 0.001;
		dojo_waddle203_game_trigger.isFilled = true;
		this.physics.add.existing(dojo_waddle203_game_trigger);

		// Setting triggers starts here
		this.triggers.push([dojo_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([dojo_fire_dojo_trigger_old, () => {
			onJoinRoomTrigger(SCENE_ROOM_FIRE_DOJO);
		}]);

		this.triggers.push([dojo_water_dojo_trigger_old, () => {
			onJoinRoomTrigger(SCENE_ROOM_WATER_DOJO);
		}]);

		this.triggers.push([dojo_snow_dojo_trigger_old, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_DOJO);
		}]);

		this.triggers.push([dojo_dojo_courtyard_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DOJO_COURTYARD);
		}]);
		this.triggers.push([dojo_waddle200_game_trigger, () => {
			onGameTrigger(this, "dojo_waddle200_game_trigger");
		}]);

		this.triggers.push([dojo_waddle201_game_trigger, () => {
			onGameTrigger(this, "dojo_waddle201_game_trigger");
		}]);

		this.triggers.push([dojo_waddle202_game_trigger, () => {
			onGameTrigger(this, "dojo_waddle202_game_trigger");
		}]);

		this.triggers.push([dojo_waddle203_game_trigger, () => {
			onGameTrigger(this, "dojo_waddle203_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		dojo_water_dojo_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_snow_dojo_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_fire_dojo_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_exit_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_poster_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_instructions_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_sensei_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_card_icon_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojo_ninja_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, dojo_game_btn_4, "w.app.hint.cj", 451.6, 610.1);
		addHint(this, dojo_game_btn_3, "w.app.hint.cj", 1064.5, 610.1);
		addHint(this, dojo_game_btn_2, "w.app.hint.cj", 418.1, 698.5);
		addHint(this, dojo_game_btn, "w.app.hint.cj", 1096.0, 698.5);

		dojo_water_dojo_btn.on("pointerover", () => {
			dojo_water_dojo_btn_up.visible = false;
			dojo_water_dojo_btn_down_over.visible = true;
			this.audioManager.play("dojo_sfx_DoorWaterOpen");
		});

		dojo_water_dojo_btn.on("pointerout", () => {
			dojo_water_dojo_btn_up.visible = true;
			dojo_water_dojo_btn_down_over.visible = false;
			this.audioManager.play("dojo_sfx_DoorWaterClose");
		});

		dojo_snow_dojo_btn.on("pointerover", () => {
			dojo_snow_dojo_btn_up.visible = false;
			dojo_snow_dojo_btn_down_over.visible = true;
			dojo_snow_dojo_btn_down_over_2.visible = true;
			this.audioManager.play("dojo_sfx_DoorSnowOpen");
		});

		dojo_snow_dojo_btn.on("pointerout", () => {
			dojo_snow_dojo_btn_up.visible = true;
			dojo_snow_dojo_btn_down_over.visible = false;
			dojo_snow_dojo_btn_down_over_2.visible = false;
			this.audioManager.play("dojo_sfx_DoorSnowClose");
		});

		dojo_fire_dojo_btn.on("pointerover", () => {
			dojo_fire_dojo_btn_up.visible = false;
			dojo_fire_dojo_btn_down_over.visible = true;
			dojo_fire_dojo_btn_down_over_2.visible = true;
			this.audioManager.play("dojo_sfx_DoorFireOpen");
		});

		dojo_fire_dojo_btn.on("pointerout", () => {
			dojo_fire_dojo_btn_up.visible = true;
			dojo_fire_dojo_btn_down_over.visible = false;
			dojo_fire_dojo_btn_down_over_2.visible = false;
			this.audioManager.play("dojo_sfx_DoorFireClose");
		});

		dojo_exit_btn.on("pointerover", () => {
			dojo_exit_btn_down_over.visible = true;
		});

		dojo_exit_btn.on("pointerout", () => {
			dojo_exit_btn_down_over.visible = false;
		});

		dojo_game_btn.on("pointerover", () => {
			dojo_game_btn_up.visible = false;
			dojo_game_btn_down_over.visible = true;
			dojo_game_btn_down_over_2.visible = true;
			dojo_game_btn_down_over_3.visible = true;
			dojo_game_btn_down_over_4.visible = true;
			dojo_game_btn_down_over_5.visible = true;
			dojo_game_btn_down_over_6.visible = true;
			dojo_game_btn_down_over_7.visible = true;
		});

		dojo_game_btn.on("pointerout", () => {
			dojo_game_btn_up.visible = true;
			dojo_game_btn_down_over.visible = false;
			dojo_game_btn_down_over_2.visible = false;
			dojo_game_btn_down_over_3.visible = false;
			dojo_game_btn_down_over_4.visible = false;
			dojo_game_btn_down_over_5.visible = false;
			dojo_game_btn_down_over_6.visible = false;
			dojo_game_btn_down_over_7.visible = false;
		});

		dojo_game_btn_2.on("pointerover", () => {
			dojo_game_btn_2_up.visible = false;
			dojo_game_btn_2_down_over.visible = true;
			dojo_game_btn_2_down_over_2.visible = true;
			dojo_game_btn_2_down_over_3.visible = true;
			dojo_game_btn_2_down_over_4.visible = true;
			dojo_game_btn_2_down_over_5.visible = true;
			dojo_game_btn_2_down_over_6.visible = true;
			dojo_game_btn_2_down_over_7.visible = true;
		});

		dojo_game_btn_2.on("pointerout", () => {
			dojo_game_btn_2_up.visible = true;
			dojo_game_btn_2_down_over.visible = false;
			dojo_game_btn_2_down_over_2.visible = false;
			dojo_game_btn_2_down_over_3.visible = false;
			dojo_game_btn_2_down_over_4.visible = false;
			dojo_game_btn_2_down_over_5.visible = false;
			dojo_game_btn_2_down_over_6.visible = false;
			dojo_game_btn_2_down_over_7.visible = false;
		});

		dojo_game_btn_3.on("pointerover", () => {
			dojo_game_btn_3_up.visible = false;
			dojo_game_btn_3_down_over.visible = true;
			dojo_game_btn_3_down_over_2.visible = true;
			dojo_game_btn_3_down_over_3.visible = true;
			dojo_game_btn_3_down_over_4.visible = true;
			dojo_game_btn_3_down_over_5.visible = true;
			dojo_game_btn_3_down_over_6.visible = true;
			dojo_game_btn_3_down_over_7.visible = true;
		});

		dojo_game_btn_3.on("pointerout", () => {
			dojo_game_btn_3_up.visible = true;
			dojo_game_btn_3_down_over.visible = false;
			dojo_game_btn_3_down_over_2.visible = false;
			dojo_game_btn_3_down_over_3.visible = false;
			dojo_game_btn_3_down_over_4.visible = false;
			dojo_game_btn_3_down_over_5.visible = false;
			dojo_game_btn_3_down_over_6.visible = false;
			dojo_game_btn_3_down_over_7.visible = false;
		});

		dojo_game_btn_4.on("pointerover", () => {
			dojo_game_btn_4_up.visible = false;
			dojo_game_btn_4_down_over.visible = true;
			dojo_game_btn_4_down_over_2.visible = true;
			dojo_game_btn_4_down_over_3.visible = true;
			dojo_game_btn_4_down_over_4.visible = true;
			dojo_game_btn_4_down_over_5.visible = true;
			dojo_game_btn_4_down_over_6.visible = true;
			dojo_game_btn_4_down_over_7.visible = true;
		});

		dojo_game_btn_4.on("pointerout", () => {
			dojo_game_btn_4_up.visible = true;
			dojo_game_btn_4_down_over.visible = false;
			dojo_game_btn_4_down_over_2.visible = false;
			dojo_game_btn_4_down_over_3.visible = false;
			dojo_game_btn_4_down_over_4.visible = false;
			dojo_game_btn_4_down_over_5.visible = false;
			dojo_game_btn_4_down_over_6.visible = false;
			dojo_game_btn_4_down_over_7.visible = false;
		});

		dojo_poster_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_NINJA_BELTS);
		});

		dojo_instructions_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});

		dojo_poster_btn.on("pointerover", () => {
			dojo_poster_btn_down_over.visible = true;
		});

		dojo_poster_btn.on("pointerout", () => {
			dojo_poster_btn_down_over.visible = false;
		});

		dojo_instructions_btn.on("pointerover", () => {
			dojo_instructions_btn_down_over.visible = true;
		});

		dojo_instructions_btn.on("pointerout", () => {
			dojo_instructions_btn_down_over.visible = false;
		});

		dojo_sensei_btn.on("pointerover", () => {
			dojo_sensei_btn_down_over.visible = true;
		});

		dojo_sensei_btn.on("pointerout", () => {
			dojo_sensei_btn_down_over.visible = false;
		});

		dojo_card_icon_btn.on("pointerover", () => {
			dojo_card_icon_btn_up.visible = false;
			dojo_card_icon_btn_down_over.visible = true;
		});

		dojo_card_icon_btn.on("pointerout", () => {
			dojo_card_icon_btn_up.visible = true;
			dojo_card_icon_btn_down_over.visible = false;
		});

		dojo_ninja_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_NINJA);
		});

		dojo_ninja_btn.on("pointerover", () => {
			dojo_ninja_btn_up.visible = false;
			dojo_ninja_btn_up_2.visible = false;
			dojo_ninja_btn_down_over.visible = true;
		});

		dojo_ninja_btn.on("pointerout", () => {
			dojo_ninja_btn_up.visible = true;
			dojo_ninja_btn_up_2.visible = true;
			dojo_ninja_btn_down_over.visible = false;
		});
		dojo_card_icon_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});
		// All interactive events end here

		this.audioManager.play(DOJO_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
