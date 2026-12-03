import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_SPA_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"pufflehotelspa_sound_141.mp3",
	"pufflehotelspa_sound_142.mp3",
	"pufflehotelspa_sound_159.mp3",
	"pufflehotelspa_sound_257.mp3",
	"pufflehotelspa_sound_258.mp3",
	"pufflehotelspa_sound_278.mp3",
	"pufflehotelspa_sound_279.mp3",
	"pufflehotelspa_sound_298.mp3",
	"pufflehotelspa_sound_329.mp3",
	"pufflehotelspa_sound_334.mp3",
	"pufflehotelspa_sound_335.mp3",
	"pufflehotelspa_sound_336.mp3",
	"pufflehotelspa_sound_337.mp3",
	"pufflehotelspa_sound_77.mp3",
	"pufflehotelspa_sound_78.mp3",
	"pufflehotelspa_treadmillStart.mp3"
];

export class PuffleHotelSpa extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_HOTEL_SPA);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pufflehotelspa",
			paths: ["assets/world/rooms/pufflehotelspa/pufflehotelspa-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_hotel_spa_walking_trigger",
			"paths": ["assets/world/rooms/pufflehotelspa/puffle_hotel_spa_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflehotelspa/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_HOTEL_SPA_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pufflehotelspa/${PUFFLE_HOTEL_SPA_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pufflehotelspa_background_73
		const pufflehotelspa_background_73 = this.add.image(-107.2, -9.5, "pufflehotelspa", "DefineSprite_73");
		pufflehotelspa_background_73.setOrigin(0, 0);

		// pufflehotelspa_elevator_door
		const pufflehotelspa_elevator_door = this.add.sprite(-26.9, 141.7, "pufflehotelspa", "DefineSprite_79/DefineSprite_79_0001");
		pufflehotelspa_elevator_door.setOrigin(0, 0);

		// pufflehotelspa_elevator_btn
		const pufflehotelspa_elevator_btn = this.add.image(-58.5, 128, "pufflehotelspa", "Shape_83");
		pufflehotelspa_elevator_btn.setOrigin(0, 0);
		pufflehotelspa_elevator_btn.alpha = 0.001;

		// pufflehotelspa_elevator_btn_down_over_up
		const pufflehotelspa_elevator_btn_down_over_up = this.add.image(-60.3, 126.6, "pufflehotelspa", "DefineSprite_82");
		pufflehotelspa_elevator_btn_down_over_up.setOrigin(0, 0);

		// pufflehotelspa_background_87
		const pufflehotelspa_background_87 = this.add.sprite(181.7333, 139.9925, "pufflehotelspa", "DefineSprite_87/DefineSprite_87_0001");
		pufflehotelspa_background_87.setOrigin(0, 0);
		pufflehotelspa_background_87.scaleX = 1.0079;
		pufflehotelspa_background_87.scaleY = 1.01;

		// pufflehotelspa_background_87_2
		const pufflehotelspa_background_87_2 = this.add.sprite(601.0667, 139.9925, "pufflehotelspa", "DefineSprite_87/DefineSprite_87_0001");
		pufflehotelspa_background_87_2.setOrigin(0, 0);
		pufflehotelspa_background_87_2.scaleX = 1.0079;
		pufflehotelspa_background_87_2.scaleY = -1.01;
		pufflehotelspa_background_87_2.angle = 180;

		// pufflehotelspa_background_95
		const pufflehotelspa_background_95 = this.add.image(-88.5, 34.8, "pufflehotelspa", "DefineSprite_95");
		pufflehotelspa_background_95.setOrigin(0, 0);

		// pufflehotelspa_exercise01_btn
		const pufflehotelspa_exercise01_btn = this.add.image(349.3, 340, "pufflehotelspa", "Shape_101");
		pufflehotelspa_exercise01_btn.setOrigin(0, 0);
		pufflehotelspa_exercise01_btn.alpha = 0.001;

		// pufflehotelspa_exercise01_btn_up
		const pufflehotelspa_exercise01_btn_up = this.add.image(346.601, -261.4146, "pufflehotelspa", "DefineSprite_99");
		pufflehotelspa_exercise01_btn_up.setOrigin(0, 0);

		// pufflehotelspa_exercise01_btn_down_over
		const pufflehotelspa_exercise01_btn_down_over = this.add.image(346.601, 338.5854, "pufflehotelspa", "DefineSprite_99");
		pufflehotelspa_exercise01_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_exercise01_btn_down_over.visible = false;

		// pufflehotelspa_exercise01_btn_up_2
		const pufflehotelspa_exercise01_btn_up_2 = this.add.image(350.7, 340.3, "pufflehotelspa", "DefineSprite_100");
		pufflehotelspa_exercise01_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_exercise01_btn_down_over_2
		const pufflehotelspa_exercise01_btn_down_over_2 = this.add.image(350.7, -259.7, "pufflehotelspa", "DefineSprite_100");
		pufflehotelspa_exercise01_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_exercise01_btn_down_over_2.visible = false;

		// pufflehotelspa_exercise02_btn
		const pufflehotelspa_exercise02_btn = this.add.image(192.8, 470, "pufflehotelspa", "Shape_108");
		pufflehotelspa_exercise02_btn.setOrigin(0, 0);
		pufflehotelspa_exercise02_btn.alpha = 0.001;

		// pufflehotelspa_exercise02_btn_up
		const pufflehotelspa_exercise02_btn_up = this.add.image(188.4011, -171.3745, "pufflehotelspa", "DefineSprite_106");
		pufflehotelspa_exercise02_btn_up.setOrigin(0, 0);

		// pufflehotelspa_exercise02_btn_down_over
		const pufflehotelspa_exercise02_btn_down_over = this.add.image(188.4011, 468.6255, "pufflehotelspa", "DefineSprite_106");
		pufflehotelspa_exercise02_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_exercise02_btn_down_over.visible = false;

		// pufflehotelspa_exercise02_btn_up_2
		const pufflehotelspa_exercise02_btn_up_2 = this.add.image(192.8, 470.5, "pufflehotelspa", "DefineSprite_107");
		pufflehotelspa_exercise02_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_exercise02_btn_down_over_2
		const pufflehotelspa_exercise02_btn_down_over_2 = this.add.image(192.8, -169.5, "pufflehotelspa", "DefineSprite_107");
		pufflehotelspa_exercise02_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_exercise02_btn_down_over_2.visible = false;

		// pufflehotelspa_exercise03_btn
		const pufflehotelspa_exercise03_btn = this.add.image(469.2, 469.5, "pufflehotelspa", "Shape_115");
		pufflehotelspa_exercise03_btn.setOrigin(0, 0);
		pufflehotelspa_exercise03_btn.alpha = 0.001;

		// pufflehotelspa_exercise03_btn_up
		const pufflehotelspa_exercise03_btn_up = this.add.image(466.261, -171.8745, "pufflehotelspa", "DefineSprite_113");
		pufflehotelspa_exercise03_btn_up.setOrigin(0, 0);

		// pufflehotelspa_exercise03_btn_down_over
		const pufflehotelspa_exercise03_btn_down_over = this.add.image(466.261, 468.1255, "pufflehotelspa", "DefineSprite_113");
		pufflehotelspa_exercise03_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_exercise03_btn_down_over.visible = false;

		// pufflehotelspa_exercise03_btn_up_2
		const pufflehotelspa_exercise03_btn_up_2 = this.add.image(470.4, 470, "pufflehotelspa", "DefineSprite_114");
		pufflehotelspa_exercise03_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_exercise03_btn_down_over_2
		const pufflehotelspa_exercise03_btn_down_over_2 = this.add.image(470.4, -170, "pufflehotelspa", "DefineSprite_114");
		pufflehotelspa_exercise03_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_exercise03_btn_down_over_2.visible = false;

		// pufflehotelspa_exercise04_btn
		const pufflehotelspa_exercise04_btn = this.add.image(291.1, 550, "pufflehotelspa", "Shape_122");
		pufflehotelspa_exercise04_btn.setOrigin(0, 0);
		pufflehotelspa_exercise04_btn.alpha = 0.001;

		// pufflehotelspa_exercise04_btn_up
		const pufflehotelspa_exercise04_btn_up = this.add.image(286.8161, -90.9495, "pufflehotelspa", "DefineSprite_120");
		pufflehotelspa_exercise04_btn_up.setOrigin(0, 0);

		// pufflehotelspa_exercise04_btn_down_over
		const pufflehotelspa_exercise04_btn_down_over = this.add.image(286.8161, 549.0505, "pufflehotelspa", "DefineSprite_120");
		pufflehotelspa_exercise04_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_exercise04_btn_down_over.visible = false;

		// pufflehotelspa_exercise04_btn_up_2
		const pufflehotelspa_exercise04_btn_up_2 = this.add.image(291.4, 551, "pufflehotelspa", "DefineSprite_121");
		pufflehotelspa_exercise04_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_exercise04_btn_down_over_2
		const pufflehotelspa_exercise04_btn_down_over_2 = this.add.image(291.4, -89, "pufflehotelspa", "DefineSprite_121");
		pufflehotelspa_exercise04_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_exercise04_btn_down_over_2.visible = false;

		// pufflehotelspa_hair_cut01_btn
		const pufflehotelspa_hair_cut01_btn = this.add.image(991.7, 294.9, "pufflehotelspa", "Shape_129");
		pufflehotelspa_hair_cut01_btn.setOrigin(0, 0);
		pufflehotelspa_hair_cut01_btn.alpha = 0.001;

		// pufflehotelspa_hair_cut01_btn_up
		const pufflehotelspa_hair_cut01_btn_up = this.add.image(989.401, -168.1291, "pufflehotelspa", "DefineSprite_127");
		pufflehotelspa_hair_cut01_btn_up.setOrigin(0, 0);

		// pufflehotelspa_hair_cut01_btn_down_over
		const pufflehotelspa_hair_cut01_btn_down_over = this.add.image(989.401, 291.8709, "pufflehotelspa", "DefineSprite_127");
		pufflehotelspa_hair_cut01_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_hair_cut01_btn_down_over.visible = false;

		// pufflehotelspa_hair_cut01_btn_up_2
		const pufflehotelspa_hair_cut01_btn_up_2 = this.add.image(993.7, 295.6, "pufflehotelspa", "DefineSprite_128");
		pufflehotelspa_hair_cut01_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_hair_cut01_btn_down_over_2
		const pufflehotelspa_hair_cut01_btn_down_over_2 = this.add.image(993.7, -164.4, "pufflehotelspa", "DefineSprite_128");
		pufflehotelspa_hair_cut01_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_hair_cut01_btn_down_over_2.visible = false;

		// pufflehotelspa_hair_cut02_btn
		const pufflehotelspa_hair_cut02_btn = this.add.image(1177.2, 293.9, "pufflehotelspa", "Shape_136");
		pufflehotelspa_hair_cut02_btn.setOrigin(0, 0);
		pufflehotelspa_hair_cut02_btn.alpha = 0.001;

		// pufflehotelspa_hair_cut02_btn_up
		const pufflehotelspa_hair_cut02_btn_up = this.add.image(1174.1661, -168.8491, "pufflehotelspa", "DefineSprite_134");
		pufflehotelspa_hair_cut02_btn_up.setOrigin(0, 0);

		// pufflehotelspa_hair_cut02_btn_down_over
		const pufflehotelspa_hair_cut02_btn_down_over = this.add.image(1174.1661, 291.1509, "pufflehotelspa", "DefineSprite_134");
		pufflehotelspa_hair_cut02_btn_down_over.setOrigin(0, 0);
		pufflehotelspa_hair_cut02_btn_down_over.visible = false;

		// pufflehotelspa_hair_cut02_btn_up_2
		const pufflehotelspa_hair_cut02_btn_up_2 = this.add.image(1178.5, 294.9, "pufflehotelspa", "DefineSprite_135");
		pufflehotelspa_hair_cut02_btn_up_2.setOrigin(0, 0);

		// pufflehotelspa_hair_cut02_btn_down_over_2
		const pufflehotelspa_hair_cut02_btn_down_over_2 = this.add.image(1178.5, -165.1, "pufflehotelspa", "DefineSprite_135");
		pufflehotelspa_hair_cut02_btn_down_over_2.setOrigin(0, 0);
		pufflehotelspa_hair_cut02_btn_down_over_2.visible = false;

		// pufflehotelspa_weight_effect01
		const pufflehotelspa_weight_effect01 = this.add.sprite(538.3, 482.4, "pufflehotelspa", "pufflehotelspa_weight_effect01_idle_0001");
		pufflehotelspa_weight_effect01.setOrigin(0, 0);

		// pufflehotelspa_weight_effect02
		const pufflehotelspa_weight_effect02 = this.add.sprite(372.4, 562.3, "pufflehotelspa", "pufflehotelspa_weight_effect02_idle_0001");
		pufflehotelspa_weight_effect02.setOrigin(0, 0);

		// pufflehotelspa_153
		const pufflehotelspa_153 = this.add.image(1194.8, -53.5, "pufflehotelspa", "DefineSprite_153");
		pufflehotelspa_153.setOrigin(0, 0);

		// pufflehotelspa_154
		const pufflehotelspa_154 = this.add.image(1301.4, 617.8, "pufflehotelspa", "DefineSprite_154");
		pufflehotelspa_154.setOrigin(0, 0);
		pufflehotelspa_154.scaleX = 1.0051;
		pufflehotelspa_154.scaleY = -1.0071;
		pufflehotelspa_154.angle = 180;

		// pufflehotelspa_156
		const pufflehotelspa_156 = this.add.image(-108.1, 608.9, "pufflehotelspa", "DefineSprite_156");
		pufflehotelspa_156.setOrigin(0, 0);

		// pufflehotelspa_treadmill
		const pufflehotelspa_treadmill = this.add.sprite(370.5, 563.1, "pufflehotelspa", "DefineSprite_175/DefineSprite_175_0001");
		pufflehotelspa_treadmill.setOrigin(0, 0);

		// pufflehotelspa_tread_arm
		const pufflehotelspa_tread_arm = this.add.sprite(531.5, 633.6, "pufflehotelspa", "DefineSprite_180/DefineSprite_180_0001");
		pufflehotelspa_tread_arm.setOrigin(0, 0);

		// pufflehotelspa_treadmill_btn
		const pufflehotelspa_treadmill_btn = this.add.image(378, 577.3, "pufflehotelspa", "Shape_181");
		pufflehotelspa_treadmill_btn.setOrigin(0, 0);
		pufflehotelspa_treadmill_btn.alpha = 0.001;

		// pufflehotelspa_treadmill_2
		const pufflehotelspa_treadmill_2 = this.add.sprite(116.5, 563.1, "pufflehotelspa", "DefineSprite_175/DefineSprite_175_0001");
		pufflehotelspa_treadmill_2.setOrigin(0, 0);

		// pufflehotelspa_tread_arm_2
		const pufflehotelspa_tread_arm_2 = this.add.sprite(277.5, 633.6, "pufflehotelspa", "DefineSprite_180/DefineSprite_180_0001");
		pufflehotelspa_tread_arm_2.setOrigin(0, 0);

		// pufflehotelspa_treadmill_btn_2
		const pufflehotelspa_treadmill_btn_2 = this.add.image(124, 577.3, "pufflehotelspa", "Shape_181");
		pufflehotelspa_treadmill_btn_2.setOrigin(0, 0);
		pufflehotelspa_treadmill_btn_2.alpha = 0.001;

		// pufflehotelspa_185
		const pufflehotelspa_185 = this.add.image(77.0908, 608.6827, "pufflehotelspa", "DefineSprite_185");
		pufflehotelspa_185.setOrigin(0, 0);
		pufflehotelspa_185.scaleX = 0.9461;
		pufflehotelspa_185.scaleY = -1.0407;
		pufflehotelspa_185.angle = 167.1199;

		// pufflehotelspa_196
		const pufflehotelspa_196 = this.add.image(1399.6, 469.7, "pufflehotelspa", "DefineSprite_196");
		pufflehotelspa_196.setOrigin(0, 0);

		// pufflehotelspa_198
		const pufflehotelspa_198 = this.add.image(332.5, 343.4, "pufflehotelspa", "DefineSprite_198");
		pufflehotelspa_198.setOrigin(0, 0);
		pufflehotelspa_198.scaleY = -1.0138;
		pufflehotelspa_198.angle = 180;

		// pufflehotelspa_185_2
		const pufflehotelspa_185_2 = this.add.image(624.911, 804.8301, "pufflehotelspa", "DefineSprite_185");
		pufflehotelspa_185_2.setOrigin(0, 0);
		pufflehotelspa_185_2.scaleX = 0.9404;
		pufflehotelspa_185_2.scaleY = 1.0417;
		pufflehotelspa_185_2.angle = 16.3105;

		// pufflehotelspa_200
		const pufflehotelspa_200 = this.add.image(215.5, 319.7, "pufflehotelspa", "DefineSprite_200");
		pufflehotelspa_200.setOrigin(0, 0);
		pufflehotelspa_200.scaleX = 0.8313;
		pufflehotelspa_200.scaleY = 0.8358;

		// pufflehotelspa_202
		const pufflehotelspa_202 = this.add.image(255.7, 336.8, "pufflehotelspa", "DefineSprite_202");
		pufflehotelspa_202.setOrigin(0, 0);

		// pufflehotelspa_54
		const pufflehotelspa_54 = this.add.image(350.2828, 463.8471, "pufflehotelspa", "DefineSprite_54");
		pufflehotelspa_54.setOrigin(0, 0);
		pufflehotelspa_54.scaleX = 1.015;
		pufflehotelspa_54.scaleY = 1.0123;
		pufflehotelspa_54.angle = -3.0616;

		// pufflehotelspa_200_2
		const pufflehotelspa_200_2 = this.add.image(283.9154, 757.2726, "pufflehotelspa", "DefineSprite_200");
		pufflehotelspa_200_2.setOrigin(0, 0);
		pufflehotelspa_200_2.scaleX = 1.0045;
		pufflehotelspa_200_2.scaleY = 1.01;

		// pufflehotelspa_204
		const pufflehotelspa_204 = this.add.image(753.9, 814.6, "pufflehotelspa", "DefineSprite_204");
		pufflehotelspa_204.setOrigin(0, 0);

		// pufflehotelspa_204_2
		const pufflehotelspa_204_2 = this.add.image(787.3, 843.7, "pufflehotelspa", "DefineSprite_204");
		pufflehotelspa_204_2.setOrigin(0, 0);

		// pufflehotelspa_210
		const pufflehotelspa_210 = this.add.image(-109.8, 509.2, "pufflehotelspa", "DefineSprite_210");
		pufflehotelspa_210.setOrigin(0, 0);
		pufflehotelspa_210.setTint(0xd6d6d6);

		// pufflehotelspa_wash_chair
		const pufflehotelspa_wash_chair = this.add.sprite(928.9141, 574.5856, "pufflehotelspa", "DefineSprite_216/DefineSprite_216_0001");
		pufflehotelspa_wash_chair.setOrigin(0, 0);

		// pufflehotelspa_wash_chair_btn
		const pufflehotelspa_wash_chair_btn = this.add.image(938.1, 587.7, "pufflehotelspa", "Shape_217");
		pufflehotelspa_wash_chair_btn.setOrigin(0, 0);
		pufflehotelspa_wash_chair_btn.alpha = 0.001;

		// pufflehotelspa_wash_chair_2
		const pufflehotelspa_wash_chair_2 = this.add.sprite(1446.2122, 590.9276, "pufflehotelspa", "DefineSprite_225/DefineSprite_225_0001");
		pufflehotelspa_wash_chair_2.setOrigin(0, 0);
		pufflehotelspa_wash_chair_2.scaleX = 1.0014;
		pufflehotelspa_wash_chair_2.scaleY = -1.0004;
		pufflehotelspa_wash_chair_2.angle = 180;

		// pufflehotelspa_chairarm
		const pufflehotelspa_chairarm = this.add.sprite(1379.3, 692.2, "pufflehotelspa", "DefineSprite_230/DefineSprite_230_0001");
		pufflehotelspa_chairarm.setOrigin(0, 0);

		// pufflehotelspa_wash_chair_btn_2
		const pufflehotelspa_wash_chair_btn_2 = this.add.image(1240.2, 605, "pufflehotelspa", "Shape_231");
		pufflehotelspa_wash_chair_btn_2.setOrigin(0, 0);
		pufflehotelspa_wash_chair_btn_2.alpha = 0.001;

		// pufflehotelspa_235
		const pufflehotelspa_235 = this.add.image(1334.3, 799.6, "pufflehotelspa", "DefineSprite_235");
		pufflehotelspa_235.setOrigin(0, 0);

		// pufflehotelspa_237
		const pufflehotelspa_237 = this.add.image(849.7, 518.9, "pufflehotelspa", "DefineSprite_237");
		pufflehotelspa_237.setOrigin(0, 0);

		// pufflehotelspa_239
		const pufflehotelspa_239 = this.add.image(848.1, 28.6, "pufflehotelspa", "DefineSprite_239");
		pufflehotelspa_239.setOrigin(0, 0);

		// pufflehotelspa_241
		const pufflehotelspa_241 = this.add.image(648.7, 28.6, "pufflehotelspa", "DefineSprite_241");
		pufflehotelspa_241.setOrigin(0, 0);

		// pufflehotelspa_243
		const pufflehotelspa_243 = this.add.image(678.6, 352.3, "pufflehotelspa", "DefineSprite_243");
		pufflehotelspa_243.setOrigin(0, 0);

		// pufflehotelspa_chairwash_1
		const pufflehotelspa_chairwash_1 = this.add.image(1010.9689, 991.1489, "pufflehotelspa", "pufflehotelspa_chairwash_1_idle_0001");
		pufflehotelspa_chairwash_1.setOrigin(0, 0);
		pufflehotelspa_chairwash_1.scaleX = 0.9553;
		pufflehotelspa_chairwash_1.scaleY = 0.9553;

		// pufflehotelspa_chairwash_2
		const pufflehotelspa_chairwash_2 = this.add.image(1407.3311, 1004.1489, "pufflehotelspa", "pufflehotelspa_chairwash_2_idle_0001");
		pufflehotelspa_chairwash_2.setOrigin(0, 0);
		pufflehotelspa_chairwash_2.scaleX = 0.9553;
		pufflehotelspa_chairwash_2.scaleY = -0.9553;
		pufflehotelspa_chairwash_2.angle = 180;

		// pufflehotelspa_foreground_304
		const pufflehotelspa_foreground_304 = this.add.image(-1.8, 786.2, "pufflehotelspa", "DefineSprite_304");
		pufflehotelspa_foreground_304.setOrigin(0, 0);

		// pufflehotelspa_quest_button
		const pufflehotelspa_quest_button = this.add.image(1366.8101, 801.02, "pufflehotelspa", "Shape_310");
		pufflehotelspa_quest_button.setOrigin(0, 0);
		pufflehotelspa_quest_button.scaleX = 0.9;
		pufflehotelspa_quest_button.scaleY = 0.9;
		pufflehotelspa_quest_button.alpha = 0.001;

		// pufflehotelspa_quest_button_up
		const pufflehotelspa_quest_button_up = this.add.image(1371.4, 813.1699, "pufflehotelspa", "Shape_306");
		pufflehotelspa_quest_button_up.setOrigin(0, 0);
		pufflehotelspa_quest_button_up.scaleX = 0.9;
		pufflehotelspa_quest_button_up.scaleY = 0.9;

		// pufflehotelspa_quest_button_down_over
		const pufflehotelspa_quest_button_down_over = this.add.image(1391.7057, 808.2818, "pufflehotelspa", "Shape_306");
		pufflehotelspa_quest_button_down_over.setOrigin(0, 0);
		pufflehotelspa_quest_button_down_over.scaleX = 0.9444;
		pufflehotelspa_quest_button_down_over.scaleY = 0.9444;
		pufflehotelspa_quest_button_down_over.angle = 10.5537;
		pufflehotelspa_quest_button_down_over.visible = false;

		// pufflehotelspa_quest_button_up_2
		const pufflehotelspa_quest_button_up_2 = this.add.image(1389.5799, 816.4999, "pufflehotelspa", "DefineSprite_309");
		pufflehotelspa_quest_button_up_2.setOrigin(0, 0);
		pufflehotelspa_quest_button_up_2.scaleX = 0.9;
		pufflehotelspa_quest_button_up_2.scaleY = 0.9;
		pufflehotelspa_quest_button_up_2.angle = -9.7195;

		// pufflehotelspa_quest_button_down_over_2
		const pufflehotelspa_quest_button_down_over_2 = this.add.image(1409.8298, 815.1499, "pufflehotelspa", "DefineSprite_309");
		pufflehotelspa_quest_button_down_over_2.setOrigin(0, 0);
		pufflehotelspa_quest_button_down_over_2.scaleX = 0.9444;
		pufflehotelspa_quest_button_down_over_2.scaleY = 0.9444;
		pufflehotelspa_quest_button_down_over_2.angle = 0.834;
		pufflehotelspa_quest_button_down_over_2.visible = false;

		// pufflehotelspa_block
		const pufflehotelspa_block = this.add.image(0, 0, "pufflehotelspa", "DefineSprite_314");
		pufflehotelspa_block.setOrigin(0, 0);
		pufflehotelspa_block.visible = false;

		// pufflehotelspa_chair2
		const pufflehotelspa_chair2 = this.add.image(1227.3, 672.5, "pufflehotelspa", "DefineSprite_316");
		pufflehotelspa_chair2.setOrigin(0, 0);
		pufflehotelspa_chair2.visible = false;

		// pufflehotelspa_chair1
		const pufflehotelspa_chair1 = this.add.image(928.9, 684, "pufflehotelspa", "DefineSprite_318");
		pufflehotelspa_chair1.setOrigin(0, 0);
		pufflehotelspa_chair1.visible = false;

		// pufflehotelspa_treadmill_mc1
		const pufflehotelspa_treadmill_mc1 = this.add.image(375.8, 696, "pufflehotelspa", "DefineSprite_320");
		pufflehotelspa_treadmill_mc1.setOrigin(0, 0);
		pufflehotelspa_treadmill_mc1.visible = false;

		// pufflehotelspa_treadmill_mc2
		const pufflehotelspa_treadmill_mc2 = this.add.image(125.3, 696, "pufflehotelspa", "DefineSprite_320");
		pufflehotelspa_treadmill_mc2.setOrigin(0, 0);
		pufflehotelspa_treadmill_mc2.visible = false;

		// pufflehotelspa_elevator
		const pufflehotelspa_elevator = this.add.image(-72, 335, "pufflehotelspa", "DefineSprite_322");
		pufflehotelspa_elevator.setOrigin(0, 0);
		pufflehotelspa_elevator.visible = false;

		// pufflehotelspa_aerobic_station01
		const pufflehotelspa_aerobic_station01 = this.add.image(380, 342, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_aerobic_station01.setOrigin(0, 0);
		pufflehotelspa_aerobic_station01.visible = false;

		// pufflehotelspa_aerobic_station02
		const pufflehotelspa_aerobic_station02 = this.add.image(230, 470, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_aerobic_station02.setOrigin(0, 0);
		pufflehotelspa_aerobic_station02.visible = false;

		// pufflehotelspa_weight_station01
		const pufflehotelspa_weight_station01 = this.add.image(490, 472, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_weight_station01.setOrigin(0, 0);
		pufflehotelspa_weight_station01.visible = false;

		// pufflehotelspa_weight_station02
		const pufflehotelspa_weight_station02 = this.add.image(322, 552, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_weight_station02.setOrigin(0, 0);
		pufflehotelspa_weight_station02.visible = false;

		// pufflehotelspa_salon_chair01
		const pufflehotelspa_salon_chair01 = this.add.image(1004, 364, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_salon_chair01.setOrigin(0, 0);
		pufflehotelspa_salon_chair01.visible = false;

		// pufflehotelspa_salon_chair02
		const pufflehotelspa_salon_chair02 = this.add.image(1190, 364, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspa_salon_chair02.setOrigin(0, 0);
		pufflehotelspa_salon_chair02.visible = false;

		// pufflehotelspa_scissors_effect01
		const pufflehotelspa_scissors_effect01 = this.add.image(1078.5, -218.8, "pufflehotelspa", "pufflehotelspa_scissors_effect01_idle_0001");
		pufflehotelspa_scissors_effect01.setOrigin(0, 0);
		pufflehotelspa_scissors_effect01.scaleX = 0.75;
		pufflehotelspa_scissors_effect01.scaleY = 0.75;

		// pufflehotelspa_scissors_effect02
		const pufflehotelspa_scissors_effect02 = this.add.image(1274.5, -218.8, "pufflehotelspa", "pufflehotelspa_scissors_effect02_idle_0001");
		pufflehotelspa_scissors_effect02.setOrigin(0, 0);
		pufflehotelspa_scissors_effect02.scaleX = 0.75;
		pufflehotelspa_scissors_effect02.scaleY = 0.75;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_background_87_animation",
			"phaserAnimationKey": "pufflehotelspa_background_87_animation_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "DefineSprite_87/DefineSprite_87_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_background_87_2_animation",
			"phaserAnimationKey": "pufflehotelspa_background_87_2_animation_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "DefineSprite_87/DefineSprite_87_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_weight_effect01_idle",
			"phaserAnimationKey": "pufflehotelspa_weight_effect01_idle_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "pufflehotelspa_weight_effect01_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_weight_effect01_exercise03_btn_over",
			"phaserAnimationKey": "pufflehotelspa_weight_effect01_exercise03_btn_over_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "pufflehotelspa_weight_effect01_exercise03_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_weight_effect02_idle",
			"phaserAnimationKey": "pufflehotelspa_weight_effect02_idle_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "pufflehotelspa_weight_effect02_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_weight_effect02_exercise04_btn_over",
			"phaserAnimationKey": "pufflehotelspa_weight_effect02_exercise04_btn_over_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "pufflehotelspa_weight_effect02_exercise04_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_elevator_door_animation",
			"phaserAnimationKey": "pufflehotelspa_elevator_door_animation_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "DefineSprite_79/DefineSprite_79_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_elevator_door_animation_2",
			"phaserAnimationKey": "pufflehotelspa_elevator_door_animation_2_play",
			"textureKey": "pufflehotelspa",
			"framePrefix": "DefineSprite_79/DefineSprite_79_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 12).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		pufflehotelspa_background_87.play("pufflehotelspa_background_87_animation_play");
		pufflehotelspa_background_87_2.play("pufflehotelspa_background_87_2_animation_play");
		// Creating animations ends here

		// puffle_hotel_spa_walking_trigger_png
		const puffle_hotel_spa_walking_trigger_png = this.physics.add.sprite(757, 471, "puffle_hotel_spa_walking_trigger");
		puffle_hotel_spa_walking_trigger_png.alpha = 0.001;
		puffle_hotel_spa_walking_trigger_png.alphaTopLeft = 0.001;
		puffle_hotel_spa_walking_trigger_png.alphaTopRight = 0.001;
		puffle_hotel_spa_walking_trigger_png.alphaBottomLeft = 0.001;
		puffle_hotel_spa_walking_trigger_png.alphaBottomRight = 0.001;
		puffle_hotel_spa_walking_trigger_png.body.setSize(1520, 960, false);

		// pufflehotelspa_elevator_trigger
		const pufflehotelspa_elevator_trigger = this.add.rectangle(87.5, 422, 175, 174);
		pufflehotelspa_elevator_trigger.alpha = 0.001;
		pufflehotelspa_elevator_trigger.isFilled = true;
		this.physics.add.existing(pufflehotelspa_elevator_trigger);

		this.collisionMap = this.createCollisionMap(this, 757, 471, "puffle_hotel_spa_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffle_hotel_spa_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pufflehotelspa_elevator_trigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotelspa_elevator_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_exercise01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_exercise02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_exercise03_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_exercise04_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_hair_cut01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_hair_cut02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_treadmill_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_treadmill_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_wash_chair_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_wash_chair_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspa_quest_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotelspa_exercise01_btn.on("pointerover", () => {
			pufflehotelspa_exercise01_btn_up.visible = false;
			pufflehotelspa_exercise01_btn_up_2.visible = false;
			pufflehotelspa_exercise01_btn_down_over.visible = true;
			pufflehotelspa_exercise01_btn_down_over_2.visible = true;
		});

		pufflehotelspa_exercise01_btn.on("pointerout", () => {
			pufflehotelspa_exercise01_btn_up.visible = true;
			pufflehotelspa_exercise01_btn_up_2.visible = true;
			pufflehotelspa_exercise01_btn_down_over.visible = false;
			pufflehotelspa_exercise01_btn_down_over_2.visible = false;
		});

		pufflehotelspa_exercise02_btn.on("pointerover", () => {
			pufflehotelspa_exercise02_btn_up.visible = false;
			pufflehotelspa_exercise02_btn_up_2.visible = false;
			pufflehotelspa_exercise02_btn_down_over.visible = true;
			pufflehotelspa_exercise02_btn_down_over_2.visible = true;
		});

		pufflehotelspa_exercise02_btn.on("pointerout", () => {
			pufflehotelspa_exercise02_btn_up.visible = true;
			pufflehotelspa_exercise02_btn_up_2.visible = true;
			pufflehotelspa_exercise02_btn_down_over.visible = false;
			pufflehotelspa_exercise02_btn_down_over_2.visible = false;
		});

		pufflehotelspa_exercise03_btn.on("pointerover", () => {
			pufflehotelspa_exercise03_btn_up.visible = false;
			pufflehotelspa_exercise03_btn_up_2.visible = false;
			pufflehotelspa_exercise03_btn_down_over.visible = true;
			pufflehotelspa_exercise03_btn_down_over_2.visible = true;
			pufflehotelspa_weight_effect01.play("pufflehotelspa_weight_effect01_exercise03_btn_over_play");
		});

		pufflehotelspa_exercise03_btn.on("pointerout", () => {
			pufflehotelspa_exercise03_btn_up.visible = true;
			pufflehotelspa_exercise03_btn_up_2.visible = true;
			pufflehotelspa_exercise03_btn_down_over.visible = false;
			pufflehotelspa_exercise03_btn_down_over_2.visible = false;
			pufflehotelspa_weight_effect01.play({ key: "pufflehotelspa_weight_effect01_idle_play", startFrame: 0 });
		});

		pufflehotelspa_exercise04_btn.on("pointerover", () => {
			pufflehotelspa_exercise04_btn_up.visible = false;
			pufflehotelspa_exercise04_btn_up_2.visible = false;
			pufflehotelspa_exercise04_btn_down_over.visible = true;
			pufflehotelspa_exercise04_btn_down_over_2.visible = true;
			pufflehotelspa_weight_effect02.play("pufflehotelspa_weight_effect02_exercise04_btn_over_play");
		});

		pufflehotelspa_exercise04_btn.on("pointerout", () => {
			pufflehotelspa_exercise04_btn_up.visible = true;
			pufflehotelspa_exercise04_btn_up_2.visible = true;
			pufflehotelspa_exercise04_btn_down_over.visible = false;
			pufflehotelspa_exercise04_btn_down_over_2.visible = false;
			pufflehotelspa_weight_effect02.play({ key: "pufflehotelspa_weight_effect02_idle_play", startFrame: 0 });
		});

		pufflehotelspa_hair_cut01_btn.on("pointerover", () => {
			pufflehotelspa_hair_cut01_btn_up.visible = false;
			pufflehotelspa_hair_cut01_btn_up_2.visible = false;
			pufflehotelspa_hair_cut01_btn_down_over.visible = true;
			pufflehotelspa_hair_cut01_btn_down_over_2.visible = true;
		});

		pufflehotelspa_hair_cut01_btn.on("pointerout", () => {
			pufflehotelspa_hair_cut01_btn_up.visible = true;
			pufflehotelspa_hair_cut01_btn_up_2.visible = true;
			pufflehotelspa_hair_cut01_btn_down_over.visible = false;
			pufflehotelspa_hair_cut01_btn_down_over_2.visible = false;
		});

		pufflehotelspa_hair_cut02_btn.on("pointerover", () => {
			pufflehotelspa_hair_cut02_btn_up.visible = false;
			pufflehotelspa_hair_cut02_btn_up_2.visible = false;
			pufflehotelspa_hair_cut02_btn_down_over.visible = true;
			pufflehotelspa_hair_cut02_btn_down_over_2.visible = true;
		});

		pufflehotelspa_hair_cut02_btn.on("pointerout", () => {
			pufflehotelspa_hair_cut02_btn_up.visible = true;
			pufflehotelspa_hair_cut02_btn_up_2.visible = true;
			pufflehotelspa_hair_cut02_btn_down_over.visible = false;
			pufflehotelspa_hair_cut02_btn_down_over_2.visible = false;
		});

		pufflehotelspa_quest_button.on("pointerover", () => {
			pufflehotelspa_quest_button_up.visible = false;
			pufflehotelspa_quest_button_up_2.visible = false;
			pufflehotelspa_quest_button_down_over.visible = true;
			pufflehotelspa_quest_button_down_over_2.visible = true;
		});

		pufflehotelspa_quest_button.on("pointerout", () => {
			pufflehotelspa_quest_button_up.visible = true;
			pufflehotelspa_quest_button_up_2.visible = true;
			pufflehotelspa_quest_button_down_over.visible = false;
			pufflehotelspa_quest_button_down_over_2.visible = false;
		});

		pufflehotelspa_elevator_btn.on("pointerover", () => {
			pufflehotelspa_elevator_door.play("pufflehotelspa_elevator_door_animation_play");
			this.audioManager.play("pufflehotelspa_sound_77");
		});

		pufflehotelspa_elevator_btn.on("pointerout", () => {
			pufflehotelspa_elevator_door.play("pufflehotelspa_elevator_door_animation_2_play");
			this.audioManager.play("pufflehotelspa_sound_78");
		});

		pufflehotelspa_quest_button.on("pointerup", () => {
			// TODO: showContent()
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_SPA_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
