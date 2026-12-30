import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { LONG_STATION_TIME, PUFFLE_HOP_NORTH, PUFFLE_HOP_SOUTH, PUFFLE_SIT_SOUTHEAST, PUFFLE_SIT_SOUTHWEST, STATION_TIME, setupHotelStations } from "../../../../quests/hotelStationHelper";
import { preloadStatsBar } from "../../../../puffles/puffleStatsBar.js";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_SPA_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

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
		preloadStatsBar(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelspa",
			paths: ["assets/world/rooms/pufflehotelspa/pufflehotelspa.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelspa-hit-triggers",
			paths: ["assets/world/rooms/pufflehotelspa/pufflehotelspa-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelspa-stations",
			paths: ["assets/world/rooms/pufflehotelspa/pufflehotelspa-stations.json"]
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
		// pufflehotelspaBackground73
		const pufflehotelspaBackground73 = this.add.image(-107.2, -9.5, "pufflehotelspa", "DefineSprite_73");
		pufflehotelspaBackground73.setOrigin(0, 0);

		// pufflehotelspaElevatorDoor
		const pufflehotelspaElevatorDoor = this.add.sprite(-26.9, 141.7, "pufflehotelspa", "DefineSprite_79/DefineSprite_79_0001");
		pufflehotelspaElevatorDoor.setOrigin(0, 0);

		// pufflehotelspaElevatorBtn
		const pufflehotelspaElevatorBtn = this.add.image(-58.5, 128, "pufflehotelspa", "Shape_83");
		pufflehotelspaElevatorBtn.setOrigin(0, 0);
		pufflehotelspaElevatorBtn.alpha = 0.001;

		// pufflehotelspaElevatorBtnDownOverUp
		const pufflehotelspaElevatorBtnDownOverUp = this.add.image(-60.3, 126.6, "pufflehotelspa", "DefineSprite_82");
		pufflehotelspaElevatorBtnDownOverUp.setOrigin(0, 0);

		// pufflehotelspaBackground87
		const pufflehotelspaBackground87 = this.add.sprite(181.7333, 139.9925, "pufflehotelspa", "DefineSprite_87/DefineSprite_87_0001");
		pufflehotelspaBackground87.setOrigin(0, 0);
		pufflehotelspaBackground87.scaleX = 1.0079;
		pufflehotelspaBackground87.scaleY = 1.01;

		// pufflehotelspaBackground872
		const pufflehotelspaBackground872 = this.add.sprite(601.0667, 139.9925, "pufflehotelspa", "DefineSprite_87/DefineSprite_87_0001");
		pufflehotelspaBackground872.setOrigin(0, 0);
		pufflehotelspaBackground872.scaleX = 1.0079;
		pufflehotelspaBackground872.scaleY = -1.01;
		pufflehotelspaBackground872.angle = 180;

		// pufflehotelspaBackground95
		const pufflehotelspaBackground95 = this.add.image(-88.5, 34.8, "pufflehotelspa", "DefineSprite_95");
		pufflehotelspaBackground95.setOrigin(0, 0);

		// pufflehotelspaExercise01Btn
		const pufflehotelspaExercise01Btn = this.add.image(349.3, 340, "pufflehotelspa", "Shape_101");
		pufflehotelspaExercise01Btn.setOrigin(0, 0);
		pufflehotelspaExercise01Btn.alpha = 0.001;
		pufflehotelspaExercise01Btn.setDepth(175216);

		// pufflehotelspaExercise01BtnUp
		const pufflehotelspaExercise01BtnUp = this.add.image(346.601, -261.4146, "pufflehotelspa", "DefineSprite_99");
		pufflehotelspaExercise01BtnUp.setOrigin(0, 0);
		pufflehotelspaExercise01BtnUp.setDepth(175216);

		// pufflehotelspaExercise01BtnDownOver
		const pufflehotelspaExercise01BtnDownOver = this.add.image(346.601, 338.5854, "pufflehotelspa", "DefineSprite_99");
		pufflehotelspaExercise01BtnDownOver.setOrigin(0, 0);
		pufflehotelspaExercise01BtnDownOver.visible = false;
		pufflehotelspaExercise01BtnDownOver.setDepth(175216);

		// pufflehotelspaExercise01BtnUp2
		const pufflehotelspaExercise01BtnUp2 = this.add.image(350.7, 340.3, "pufflehotelspa", "DefineSprite_100");
		pufflehotelspaExercise01BtnUp2.setOrigin(0, 0);
		pufflehotelspaExercise01BtnUp2.setDepth(175216);

		// pufflehotelspaExercise01BtnDownOver2
		const pufflehotelspaExercise01BtnDownOver2 = this.add.image(350.7, -259.7, "pufflehotelspa", "DefineSprite_100");
		pufflehotelspaExercise01BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaExercise01BtnDownOver2.visible = false;
		pufflehotelspaExercise01BtnDownOver2.setDepth(175216);

		// pufflehotelspaExercise02Btn
		const pufflehotelspaExercise02Btn = this.add.image(192.8, 470, "pufflehotelspa", "Shape_108");
		pufflehotelspaExercise02Btn.setOrigin(0, 0);
		pufflehotelspaExercise02Btn.alpha = 0.001;
		pufflehotelspaExercise02Btn.setDepth(240140);

		// pufflehotelspaExercise02BtnUp
		const pufflehotelspaExercise02BtnUp = this.add.image(188.4011, -171.3745, "pufflehotelspa", "DefineSprite_106");
		pufflehotelspaExercise02BtnUp.setOrigin(0, 0);
		pufflehotelspaExercise02BtnUp.setDepth(240140);

		// pufflehotelspaExercise02BtnDownOver
		const pufflehotelspaExercise02BtnDownOver = this.add.image(188.4011, 468.6255, "pufflehotelspa", "DefineSprite_106");
		pufflehotelspaExercise02BtnDownOver.setOrigin(0, 0);
		pufflehotelspaExercise02BtnDownOver.visible = false;
		pufflehotelspaExercise02BtnDownOver.setDepth(240140);

		// pufflehotelspaExercise02BtnUp2
		const pufflehotelspaExercise02BtnUp2 = this.add.image(192.8, 470.5, "pufflehotelspa", "DefineSprite_107");
		pufflehotelspaExercise02BtnUp2.setOrigin(0, 0);
		pufflehotelspaExercise02BtnUp2.setDepth(240140);

		// pufflehotelspaExercise02BtnDownOver2
		const pufflehotelspaExercise02BtnDownOver2 = this.add.image(192.8, -169.5, "pufflehotelspa", "DefineSprite_107");
		pufflehotelspaExercise02BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaExercise02BtnDownOver2.visible = false;
		pufflehotelspaExercise02BtnDownOver2.setDepth(240140);

		// pufflehotelspaExercise03Btn
		const pufflehotelspaExercise03Btn = this.add.image(469.2, 469.5, "pufflehotelspa", "Shape_115");
		pufflehotelspaExercise03Btn.setOrigin(0, 0);
		pufflehotelspaExercise03Btn.alpha = 0.001;
		pufflehotelspaExercise03Btn.setDepth(239276);

		// pufflehotelspaExercise03BtnUp
		const pufflehotelspaExercise03BtnUp = this.add.image(466.261, -171.8745, "pufflehotelspa", "DefineSprite_113");
		pufflehotelspaExercise03BtnUp.setOrigin(0, 0);
		pufflehotelspaExercise03BtnUp.setDepth(239276);

		// pufflehotelspaExercise03BtnDownOver
		const pufflehotelspaExercise03BtnDownOver = this.add.image(466.261, 468.1255, "pufflehotelspa", "DefineSprite_113");
		pufflehotelspaExercise03BtnDownOver.setOrigin(0, 0);
		pufflehotelspaExercise03BtnDownOver.visible = false;
		pufflehotelspaExercise03BtnDownOver.setDepth(239276);

		// pufflehotelspaExercise03BtnUp2
		const pufflehotelspaExercise03BtnUp2 = this.add.image(470.4, 470, "pufflehotelspa", "DefineSprite_114");
		pufflehotelspaExercise03BtnUp2.setOrigin(0, 0);
		pufflehotelspaExercise03BtnUp2.setDepth(239276);

		// pufflehotelspaExercise03BtnDownOver2
		const pufflehotelspaExercise03BtnDownOver2 = this.add.image(470.4, -170, "pufflehotelspa", "DefineSprite_114");
		pufflehotelspaExercise03BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaExercise03BtnDownOver2.visible = false;
		pufflehotelspaExercise03BtnDownOver2.setDepth(239276);

		// pufflehotelspaExercise04Btn
		const pufflehotelspaExercise04Btn = this.add.image(291.1, 550, "pufflehotelspa", "Shape_122");
		pufflehotelspaExercise04Btn.setOrigin(0, 0);
		pufflehotelspaExercise04Btn.alpha = 0.001;
		pufflehotelspaExercise04Btn.setDepth(281191);

		// pufflehotelspaExercise04BtnUp
		const pufflehotelspaExercise04BtnUp = this.add.image(286.8161, -90.9495, "pufflehotelspa", "DefineSprite_120");
		pufflehotelspaExercise04BtnUp.setOrigin(0, 0);
		pufflehotelspaExercise04BtnUp.setDepth(281191);

		// pufflehotelspaExercise04BtnDownOver
		const pufflehotelspaExercise04BtnDownOver = this.add.image(286.8161, 549.0505, "pufflehotelspa", "DefineSprite_120");
		pufflehotelspaExercise04BtnDownOver.setOrigin(0, 0);
		pufflehotelspaExercise04BtnDownOver.visible = false;
		pufflehotelspaExercise04BtnDownOver.setDepth(281191);

		// pufflehotelspaExercise04BtnUp2
		const pufflehotelspaExercise04BtnUp2 = this.add.image(291.4, 551, "pufflehotelspa", "DefineSprite_121");
		pufflehotelspaExercise04BtnUp2.setOrigin(0, 0);
		pufflehotelspaExercise04BtnUp2.setDepth(281191);

		// pufflehotelspaExercise04BtnDownOver2
		const pufflehotelspaExercise04BtnDownOver2 = this.add.image(291.4, -89, "pufflehotelspa", "DefineSprite_121");
		pufflehotelspaExercise04BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaExercise04BtnDownOver2.visible = false;
		pufflehotelspaExercise04BtnDownOver2.setDepth(281191);

		// pufflehotelspaHairCut01Btn
		const pufflehotelspaHairCut01Btn = this.add.image(991.7, 294.9, "pufflehotelspa", "Shape_129");
		pufflehotelspaHairCut01Btn.setOrigin(0, 0);
		pufflehotelspaHairCut01Btn.alpha = 0.001;
		pufflehotelspaHairCut01Btn.setDepth(180539);

		// pufflehotelspaHairCut01BtnUp
		const pufflehotelspaHairCut01BtnUp = this.add.image(989.401, -168.1291, "pufflehotelspa", "DefineSprite_127");
		pufflehotelspaHairCut01BtnUp.setOrigin(0, 0);
		pufflehotelspaHairCut01BtnUp.setDepth(180539);

		// pufflehotelspaHairCut01BtnDownOver
		const pufflehotelspaHairCut01BtnDownOver = this.add.image(989.401, 291.8709, "pufflehotelspa", "DefineSprite_127");
		pufflehotelspaHairCut01BtnDownOver.setOrigin(0, 0);
		pufflehotelspaHairCut01BtnDownOver.visible = false;
		pufflehotelspaHairCut01BtnDownOver.setDepth(180539);

		// pufflehotelspaHairCut01BtnUp2
		const pufflehotelspaHairCut01BtnUp2 = this.add.image(993.7, 295.6, "pufflehotelspa", "DefineSprite_128");
		pufflehotelspaHairCut01BtnUp2.setOrigin(0, 0);
		pufflehotelspaHairCut01BtnUp2.setDepth(180539);

		// pufflehotelspaHairCut01BtnDownOver2
		const pufflehotelspaHairCut01BtnDownOver2 = this.add.image(993.7, -164.4, "pufflehotelspa", "DefineSprite_128");
		pufflehotelspaHairCut01BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaHairCut01BtnDownOver2.visible = false;
		pufflehotelspaHairCut01BtnDownOver2.setDepth(180539);

		// pufflehotelspaHairCut02Btn
		const pufflehotelspaHairCut02Btn = this.add.image(1177.2, 293.9, "pufflehotelspa", "Shape_136");
		pufflehotelspaHairCut02Btn.setOrigin(0, 0);
		pufflehotelspaHairCut02Btn.alpha = 0.001;
		pufflehotelspaHairCut02Btn.setDepth(179632);

		// pufflehotelspaHairCut02BtnUp
		const pufflehotelspaHairCut02BtnUp = this.add.image(1174.1661, -168.8491, "pufflehotelspa", "DefineSprite_134");
		pufflehotelspaHairCut02BtnUp.setOrigin(0, 0);
		pufflehotelspaHairCut02BtnUp.setDepth(179632);

		// pufflehotelspaHairCut02BtnDownOver
		const pufflehotelspaHairCut02BtnDownOver = this.add.image(1174.1661, 291.1509, "pufflehotelspa", "DefineSprite_134");
		pufflehotelspaHairCut02BtnDownOver.setOrigin(0, 0);
		pufflehotelspaHairCut02BtnDownOver.visible = false;
		pufflehotelspaHairCut02BtnDownOver.setDepth(179632);

		// pufflehotelspaHairCut02BtnUp2
		const pufflehotelspaHairCut02BtnUp2 = this.add.image(1178.5, 294.9, "pufflehotelspa", "DefineSprite_135");
		pufflehotelspaHairCut02BtnUp2.setOrigin(0, 0);
		pufflehotelspaHairCut02BtnUp2.setDepth(179632);

		// pufflehotelspaHairCut02BtnDownOver2
		const pufflehotelspaHairCut02BtnDownOver2 = this.add.image(1178.5, -165.1, "pufflehotelspa", "DefineSprite_135");
		pufflehotelspaHairCut02BtnDownOver2.setOrigin(0, 0);
		pufflehotelspaHairCut02BtnDownOver2.visible = false;
		pufflehotelspaHairCut02BtnDownOver2.setDepth(179632);

		// pufflehotelspaWeightEffect01
		const pufflehotelspaWeightEffect01 = this.add.sprite(538.3, 482.4, "pufflehotelspa", "pufflehotelspa_weight_effect01_idle_0001");
		pufflehotelspaWeightEffect01.setOrigin(0, 0);
		pufflehotelspaWeightEffect01.setDepth(250289);

		// pufflehotelspaWeightEffect02
		const pufflehotelspaWeightEffect02 = this.add.sprite(372.4, 562.3, "pufflehotelspa", "pufflehotelspa_weight_effect02_idle_0001");
		pufflehotelspaWeightEffect02.setOrigin(0, 0);
		pufflehotelspaWeightEffect02.setDepth(290206);

		// pufflehotelspa153
		const pufflehotelspa153 = this.add.image(1194.8, -53.5, "pufflehotelspa", "DefineSprite_153");
		pufflehotelspa153.setOrigin(0, 0);
		pufflehotelspa153.setDepth(290597);

		// pufflehotelspa154
		const pufflehotelspa154 = this.add.image(1301.4, 617.8, "pufflehotelspa", "DefineSprite_154");
		pufflehotelspa154.setOrigin(0, 0);
		pufflehotelspa154.scaleX = 1.0051;
		pufflehotelspa154.scaleY = -1.0071;
		pufflehotelspa154.angle = 180;
		pufflehotelspa154.setDepth(327617);

		// pufflehotelspa156
		const pufflehotelspa156 = this.add.image(-108.1, 608.9, "pufflehotelspa", "DefineSprite_156");
		pufflehotelspa156.setOrigin(0, 0);
		pufflehotelspa156.setDepth(333323);

		// pufflehotelspaTreadmill
		const pufflehotelspaTreadmill = this.add.sprite(370.5, 563.1, "pufflehotelspa", "DefineSprite_175/DefineSprite_175_0001");
		pufflehotelspaTreadmill.setOrigin(0, 0);
		pufflehotelspaTreadmill.setDepth(348250);

		// pufflehotelspaTreadArm
		const pufflehotelspaTreadArm = this.add.sprite(531.5, 633.6, "pufflehotelspa", "DefineSprite_180/DefineSprite_180_0001");
		pufflehotelspaTreadArm.setOrigin(0, 0);
		pufflehotelspaTreadArm.setDepth(348250);

		// pufflehotelspaTreadmillBtn
		const pufflehotelspaTreadmillBtn = this.add.image(378, 577.3, "pufflehotelspa", "Shape_181");
		pufflehotelspaTreadmillBtn.setOrigin(0, 0);
		pufflehotelspaTreadmillBtn.alpha = 0.001;
		pufflehotelspaTreadmillBtn.setDepth(348250);

		// pufflehotelspaTreadmill2
		const pufflehotelspaTreadmill2 = this.add.sprite(116.5, 563.1, "pufflehotelspa", "DefineSprite_175/DefineSprite_175_0001");
		pufflehotelspaTreadmill2.setOrigin(0, 0);
		pufflehotelspaTreadmill2.setDepth(348123);

		// pufflehotelspaTreadArm2
		const pufflehotelspaTreadArm2 = this.add.sprite(277.5, 633.6, "pufflehotelspa", "DefineSprite_180/DefineSprite_180_0001");
		pufflehotelspaTreadArm2.setOrigin(0, 0);
		pufflehotelspaTreadArm2.setDepth(348123);

		// pufflehotelspaTreadmillBtn2
		const pufflehotelspaTreadmillBtn2 = this.add.image(124, 577.3, "pufflehotelspa", "Shape_181");
		pufflehotelspaTreadmillBtn2.setOrigin(0, 0);
		pufflehotelspaTreadmillBtn2.alpha = 0.001;
		pufflehotelspaTreadmillBtn2.setDepth(348123);

		// pufflehotelspa185
		const pufflehotelspa185 = this.add.image(77.0908, 608.6827, "pufflehotelspa", "DefineSprite_185");
		pufflehotelspa185.setOrigin(0, 0);
		pufflehotelspa185.scaleX = 0.9461;
		pufflehotelspa185.scaleY = -1.0407;
		pufflehotelspa185.angle = 167.1199;
		pufflehotelspa185.setDepth(343026);

		// pufflehotelspa196
		const pufflehotelspa196 = this.add.image(1399.6, 469.7, "pufflehotelspa", "DefineSprite_196");
		pufflehotelspa196.setOrigin(0, 0);
		pufflehotelspa196.setDepth(338723);

		// pufflehotelspa198
		const pufflehotelspa198 = this.add.image(332.5, 343.4, "pufflehotelspa", "DefineSprite_198");
		pufflehotelspa198.setOrigin(0, 0);
		pufflehotelspa198.scaleY = -1.0138;
		pufflehotelspa198.angle = 180;
		pufflehotelspa198.setDepth(185152);

		// pufflehotelspa1852
		const pufflehotelspa1852 = this.add.image(624.911, 804.8301, "pufflehotelspa", "DefineSprite_185");
		pufflehotelspa1852.setOrigin(0, 0);
		pufflehotelspa1852.scaleX = 0.9404;
		pufflehotelspa1852.scaleY = 1.0417;
		pufflehotelspa1852.angle = 16.3105;
		pufflehotelspa1852.setDepth(441319);

		// pufflehotelspa200
		const pufflehotelspa200 = this.add.image(215.5, 319.7, "pufflehotelspa", "DefineSprite_200");
		pufflehotelspa200.setOrigin(0, 0);
		pufflehotelspa200.scaleX = 0.8313;
		pufflehotelspa200.scaleY = 0.8358;
		pufflehotelspa200.setDepth(188114);

		// pufflehotelspa202
		const pufflehotelspa202 = this.add.image(255.7, 336.8, "pufflehotelspa", "DefineSprite_202");
		pufflehotelspa202.setOrigin(0, 0);
		pufflehotelspa202.setDepth(196136);

		// pufflehotelspa54
		const pufflehotelspa54 = this.add.image(350.2828, 463.8471, "pufflehotelspa", "DefineSprite_54");
		pufflehotelspa54.setOrigin(0, 0);
		pufflehotelspa54.scaleX = 1.015;
		pufflehotelspa54.scaleY = 1.0123;
		pufflehotelspa54.angle = -3.0616;
		pufflehotelspa54.setDepth(250182);

		// pufflehotelspa2002
		const pufflehotelspa2002 = this.add.image(283.9154, 757.2726, "pufflehotelspa", "DefineSprite_200");
		pufflehotelspa2002.setOrigin(0, 0);
		pufflehotelspa2002.scaleX = 1.0045;
		pufflehotelspa2002.scaleY = 1.01;
		pufflehotelspa2002.setDepth(413150);

		// pufflehotelspa204
		const pufflehotelspa204 = this.add.image(753.9, 814.6, "pufflehotelspa", "DefineSprite_204");
		pufflehotelspa204.setOrigin(0, 0);
		pufflehotelspa204.setDepth(425409);

		// pufflehotelspa2042
		const pufflehotelspa2042 = this.add.image(787.3, 843.7, "pufflehotelspa", "DefineSprite_204");
		pufflehotelspa2042.setOrigin(0, 0);
		pufflehotelspa2042.setDepth(440426);

		// pufflehotelspa210
		const pufflehotelspa210 = this.add.image(-109.8, 509.2, "pufflehotelspa", "DefineSprite_210");
		pufflehotelspa210.setOrigin(0, 0);
		pufflehotelspa210.setTint(0xd6d6d6);
		pufflehotelspa210.setDepth(382010);

		// pufflehotelspaWashChair
		const pufflehotelspaWashChair = this.add.sprite(928.9141, 574.5856, "pufflehotelspa", "DefineSprite_216/DefineSprite_216_0001");
		pufflehotelspaWashChair.setOrigin(0, 0);
		pufflehotelspaWashChair.setDepth(355485);

		// pufflehotelspaWashChairBtn
		const pufflehotelspaWashChairBtn = this.add.image(938.1, 587.7, "pufflehotelspa", "Shape_217");
		pufflehotelspaWashChairBtn.setOrigin(0, 0);
		pufflehotelspaWashChairBtn.alpha = 0.001;
		pufflehotelspaWashChairBtn.setDepth(355485);

		// pufflehotelspaWashChair2
		const pufflehotelspaWashChair2 = this.add.sprite(1446.2122, 590.9276, "pufflehotelspa", "DefineSprite_225/DefineSprite_225_0001");
		pufflehotelspaWashChair2.setOrigin(0, 0);
		pufflehotelspaWashChair2.scaleX = 1.0014;
		pufflehotelspaWashChair2.scaleY = -1.0004;
		pufflehotelspaWashChair2.angle = 180;
		pufflehotelspaWashChair2.setDepth(341650);

		// pufflehotelspaChairarm
		const pufflehotelspaChairarm = this.add.sprite(1379.3, 692.2, "pufflehotelspa", "DefineSprite_230/DefineSprite_230_0001");
		pufflehotelspaChairarm.setOrigin(0, 0);
		pufflehotelspaChairarm.setDepth(341650);

		// pufflehotelspaWashChairBtn2
		const pufflehotelspaWashChairBtn2 = this.add.image(1240.2, 605, "pufflehotelspa", "Shape_231");
		pufflehotelspaWashChairBtn2.setOrigin(0, 0);
		pufflehotelspaWashChairBtn2.alpha = 0.001;
		pufflehotelspaWashChairBtn2.setDepth(341650);

		// pufflehotelspa235
		const pufflehotelspa235 = this.add.image(1334.3, 799.6, "pufflehotelspa", "DefineSprite_235");
		pufflehotelspa235.setOrigin(0, 0);
		pufflehotelspa235.setDepth(412705);

		// pufflehotelspa237
		const pufflehotelspa237 = this.add.image(849.7, 518.9, "pufflehotelspa", "DefineSprite_237");
		pufflehotelspa237.setOrigin(0, 0);
		pufflehotelspa237.setDepth(295446);

		// pufflehotelspa239
		const pufflehotelspa239 = this.add.image(848.1, 28.6, "pufflehotelspa", "DefineSprite_239");
		pufflehotelspa239.setOrigin(0, 0);
		pufflehotelspa239.setDepth(174425);

		// pufflehotelspa241
		const pufflehotelspa241 = this.add.image(648.7, 28.6, "pufflehotelspa", "DefineSprite_241");
		pufflehotelspa241.setOrigin(0, 0);
		pufflehotelspa241.setDepth(175342);

		// pufflehotelspa243
		const pufflehotelspa243 = this.add.image(678.6, 352.3, "pufflehotelspa", "DefineSprite_243");
		pufflehotelspa243.setOrigin(0, 0);
		pufflehotelspa243.setDepth(177383);

		// pufflehotelspaChairwash1
		const pufflehotelspaChairwash1 = this.add.image(1010.9689, 991.1489, "pufflehotelspa", "pufflehotelspa_chairwash_1_idle_0001");
		pufflehotelspaChairwash1.setOrigin(0, 0);
		pufflehotelspaChairwash1.scaleX = 0.9553;
		pufflehotelspaChairwash1.scaleY = 0.9553;
		pufflehotelspaChairwash1.setDepth(900001);

		// pufflehotelspaChairwash2
		const pufflehotelspaChairwash2 = this.add.image(1407.3311, 1004.1489, "pufflehotelspa", "pufflehotelspa_chairwash_2_idle_0001");
		pufflehotelspaChairwash2.setOrigin(0, 0);
		pufflehotelspaChairwash2.scaleX = 0.9553;
		pufflehotelspaChairwash2.scaleY = -0.9553;
		pufflehotelspaChairwash2.angle = 180;
		pufflehotelspaChairwash2.setDepth(900001);

		// pufflehotelspaForeground304
		const pufflehotelspaForeground304 = this.add.image(-1.8, 786.2, "pufflehotelspa", "DefineSprite_304");
		pufflehotelspaForeground304.setOrigin(0, 0);
		pufflehotelspaForeground304.setDepth(900001);

		// pufflehotelspaQuestButton
		const pufflehotelspaQuestButton = this.add.image(1366.8101, 801.02, "pufflehotelspa", "Shape_310");
		pufflehotelspaQuestButton.setOrigin(0, 0);
		pufflehotelspaQuestButton.scaleX = 0.9;
		pufflehotelspaQuestButton.scaleY = 0.9;
		pufflehotelspaQuestButton.alpha = 0.001;
		pufflehotelspaQuestButton.setDepth(950000);

		// pufflehotelspaQuestButtonUp
		const pufflehotelspaQuestButtonUp = this.add.image(1371.4, 813.1699, "pufflehotelspa", "Shape_306");
		pufflehotelspaQuestButtonUp.setOrigin(0, 0);
		pufflehotelspaQuestButtonUp.scaleX = 0.9;
		pufflehotelspaQuestButtonUp.scaleY = 0.9;
		pufflehotelspaQuestButtonUp.setDepth(950000);

		// pufflehotelspaQuestButtonDownOver
		const pufflehotelspaQuestButtonDownOver = this.add.image(1391.7057, 808.2818, "pufflehotelspa", "Shape_306");
		pufflehotelspaQuestButtonDownOver.setOrigin(0, 0);
		pufflehotelspaQuestButtonDownOver.scaleX = 0.9444;
		pufflehotelspaQuestButtonDownOver.scaleY = 0.9444;
		pufflehotelspaQuestButtonDownOver.angle = 10.5537;
		pufflehotelspaQuestButtonDownOver.visible = false;
		pufflehotelspaQuestButtonDownOver.setDepth(950000);

		// pufflehotelspaQuestButtonUp2
		const pufflehotelspaQuestButtonUp2 = this.add.image(1389.5799, 816.4999, "pufflehotelspa", "DefineSprite_309");
		pufflehotelspaQuestButtonUp2.setOrigin(0, 0);
		pufflehotelspaQuestButtonUp2.scaleX = 0.9;
		pufflehotelspaQuestButtonUp2.scaleY = 0.9;
		pufflehotelspaQuestButtonUp2.angle = -9.7195;
		pufflehotelspaQuestButtonUp2.setDepth(950000);

		// pufflehotelspaQuestButtonDownOver2
		const pufflehotelspaQuestButtonDownOver2 = this.add.image(1409.8298, 815.1499, "pufflehotelspa", "DefineSprite_309");
		pufflehotelspaQuestButtonDownOver2.setOrigin(0, 0);
		pufflehotelspaQuestButtonDownOver2.scaleX = 0.9444;
		pufflehotelspaQuestButtonDownOver2.scaleY = 0.9444;
		pufflehotelspaQuestButtonDownOver2.angle = 0.834;
		pufflehotelspaQuestButtonDownOver2.visible = false;
		pufflehotelspaQuestButtonDownOver2.setDepth(950000);

		// pufflehotelspaBlock
		const pufflehotelspaBlock = this.add.image(0, 0, "pufflehotelspa", "DefineSprite_314");
		pufflehotelspaBlock.setOrigin(0, 0);
		pufflehotelspaBlock.visible = false;

		// pufflehotelspaChair2
		const pufflehotelspaChair2 = this.add.image(1227.3, 672.5, "pufflehotelspa", "DefineSprite_316");
		pufflehotelspaChair2.setOrigin(0, 0);
		pufflehotelspaChair2.visible = false;

		// pufflehotelspaChair1
		const pufflehotelspaChair1 = this.add.image(928.9, 684, "pufflehotelspa", "DefineSprite_318");
		pufflehotelspaChair1.setOrigin(0, 0);
		pufflehotelspaChair1.visible = false;

		// pufflehotelspaTreadmillMc1
		const pufflehotelspaTreadmillMc1 = this.add.image(375.8, 696, "pufflehotelspa", "DefineSprite_320");
		pufflehotelspaTreadmillMc1.setOrigin(0, 0);
		pufflehotelspaTreadmillMc1.visible = false;

		// pufflehotelspaTreadmillMc2
		const pufflehotelspaTreadmillMc2 = this.add.image(125.3, 696, "pufflehotelspa", "DefineSprite_320");
		pufflehotelspaTreadmillMc2.setOrigin(0, 0);
		pufflehotelspaTreadmillMc2.visible = false;

		// pufflehotelspaElevator
		const pufflehotelspaElevator = this.add.image(-72, 335, "pufflehotelspa", "DefineSprite_322");
		pufflehotelspaElevator.setOrigin(0, 0);
		pufflehotelspaElevator.visible = false;

		// pufflehotelspaAerobicStation01
		const pufflehotelspaAerobicStation01 = this.add.image(380, 342, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaAerobicStation01.setOrigin(0, 0);
		pufflehotelspaAerobicStation01.visible = false;

		// pufflehotelspaAerobicStation02
		const pufflehotelspaAerobicStation02 = this.add.image(230, 470, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaAerobicStation02.setOrigin(0, 0);
		pufflehotelspaAerobicStation02.visible = false;

		// pufflehotelspaWeightStation01
		const pufflehotelspaWeightStation01 = this.add.image(490, 472, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaWeightStation01.setOrigin(0, 0);
		pufflehotelspaWeightStation01.visible = false;

		// pufflehotelspaWeightStation02
		const pufflehotelspaWeightStation02 = this.add.image(322, 552, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaWeightStation02.setOrigin(0, 0);
		pufflehotelspaWeightStation02.visible = false;

		// pufflehotelspaSalonChair01
		const pufflehotelspaSalonChair01 = this.add.image(1004, 364, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaSalonChair01.setOrigin(0, 0);
		pufflehotelspaSalonChair01.visible = false;

		// pufflehotelspaSalonChair02
		const pufflehotelspaSalonChair02 = this.add.image(1190, 364, "pufflehotelspa", "DefineSprite_324");
		pufflehotelspaSalonChair02.setOrigin(0, 0);
		pufflehotelspaSalonChair02.visible = false;

		// pufflehotelspaScissorsEffect01
		const pufflehotelspaScissorsEffect01 = this.add.image(1078.5, -218.8, "pufflehotelspa", "pufflehotelspa_scissors_effect01_idle_0001");
		pufflehotelspaScissorsEffect01.setOrigin(0, 0);
		pufflehotelspaScissorsEffect01.scaleX = 0.75;
		pufflehotelspaScissorsEffect01.scaleY = 0.75;
		pufflehotelspaScissorsEffect01.setDepth(228546);

		// pufflehotelspaScissorsEffect02
		const pufflehotelspaScissorsEffect02 = this.add.image(1274.5, -218.8, "pufflehotelspa", "pufflehotelspa_scissors_effect02_idle_0001");
		pufflehotelspaScissorsEffect02.setOrigin(0, 0);
		pufflehotelspaScissorsEffect02.scaleX = 0.75;
		pufflehotelspaScissorsEffect02.scaleY = 0.75;
		pufflehotelspaScissorsEffect02.setDepth(228644);

		// pufflehotelspaChairwash1Station
		const pufflehotelspaChairwash1Station = this.add.sprite(1091.5, 765.7, "pufflehotelspa-stations", "chairwash/0001");
		pufflehotelspaChairwash1Station.setDisplayOrigin(104, 191);
		pufflehotelspaChairwash1Station.scaleX = 0.9553;
		pufflehotelspaChairwash1Station.scaleY = 0.9553;
		pufflehotelspaChairwash1Station.visible = false;
		pufflehotelspaChairwash1Station.setDepth(900001);

		// pufflehotelspaChairwash2Station
		const pufflehotelspaChairwash2Station = this.add.sprite(1326.8, 778.7, "pufflehotelspa-stations", "chairwash/0001");
		pufflehotelspaChairwash2Station.setDisplayOrigin(104, 191);
		pufflehotelspaChairwash2Station.scaleX = 0.9553;
		pufflehotelspaChairwash2Station.scaleY = -0.9553;
		pufflehotelspaChairwash2Station.angle = 180;
		pufflehotelspaChairwash2Station.visible = false;
		pufflehotelspaChairwash2Station.setDepth(900001);

		// pufflehotelspaScissorsEffect01Station
		const pufflehotelspaScissorsEffect01Station = this.add.sprite(1093.5, 456.2, "pufflehotelspa-stations", "scissors/0001");
		pufflehotelspaScissorsEffect01Station.setDisplayOrigin(104, 191);
		pufflehotelspaScissorsEffect01Station.scaleX = 0.75;
		pufflehotelspaScissorsEffect01Station.scaleY = 0.75;
		pufflehotelspaScissorsEffect01Station.visible = false;
		pufflehotelspaScissorsEffect01Station.setDepth(228546);

		// pufflehotelspaScissorsEffect02Station
		const pufflehotelspaScissorsEffect02Station = this.add.sprite(1289.5, 456.2, "pufflehotelspa-stations", "scissors/0001");
		pufflehotelspaScissorsEffect02Station.setDisplayOrigin(104, 191);
		pufflehotelspaScissorsEffect02Station.scaleX = 0.75;
		pufflehotelspaScissorsEffect02Station.scaleY = 0.75;
		pufflehotelspaScissorsEffect02Station.visible = false;
		pufflehotelspaScissorsEffect02Station.setDepth(228644);

		// pufflehotelspaWeightEffect01Station
		const pufflehotelspaWeightEffect01Station = this.add.sprite(579.6, 501.2, "pufflehotelspa-stations", "weight01/0001");
		pufflehotelspaWeightEffect01Station.setDisplayOrigin(104, 191);
		pufflehotelspaWeightEffect01Station.visible = false;
		pufflehotelspaWeightEffect01Station.setDepth(250289);

		// pufflehotelspaWeightEffect02Station
		const pufflehotelspaWeightEffect02Station = this.add.sprite(413.6, 581.2, "pufflehotelspa-stations", "weight02/0001");
		pufflehotelspaWeightEffect02Station.setDisplayOrigin(104, 191);
		pufflehotelspaWeightEffect02Station.visible = false;
		pufflehotelspaWeightEffect02Station.setDepth(290206);

		// pufflehotelspaTreadmillStation
		const pufflehotelspaTreadmillStation = this.add.sprite(476.8, 701.7, "pufflehotelspa-stations", "treadmill/0001");
		pufflehotelspaTreadmillStation.setDisplayOrigin(104, 191);
		pufflehotelspaTreadmillStation.visible = false;
		pufflehotelspaTreadmillStation.setDepth(348250);

		// pufflehotelspaTreadmill2Station
		const pufflehotelspaTreadmill2Station = this.add.sprite(222.8, 701.7, "pufflehotelspa-stations", "treadmill/0001");
		pufflehotelspaTreadmill2Station.setDisplayOrigin(104, 191);
		pufflehotelspaTreadmill2Station.visible = false;
		pufflehotelspaTreadmill2Station.setDepth(348123);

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

		pufflehotelspaBackground87.play("pufflehotelspa_background_87_animation_play");
		pufflehotelspaBackground872.play("pufflehotelspa_background_87_2_animation_play");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_station_chairwash",
			"phaserAnimationKey": "pufflehotelspa_station_chairwash_play",
			"textureKey": "pufflehotelspa-stations",
			"framePrefix": "chairwash/",
			"frames": Array.from({ length: 170 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_station_scissors",
			"phaserAnimationKey": "pufflehotelspa_station_scissors_play",
			"textureKey": "pufflehotelspa-stations",
			"framePrefix": "scissors/",
			"frames": Array.from({ length: 155 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_station_weight01",
			"phaserAnimationKey": "pufflehotelspa_station_weight01_play",
			"textureKey": "pufflehotelspa-stations",
			"framePrefix": "weight01/",
			"frames": Array.from({ length: 45 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_station_weight02",
			"phaserAnimationKey": "pufflehotelspa_station_weight02_play",
			"textureKey": "pufflehotelspa-stations",
			"framePrefix": "weight02/",
			"frames": Array.from({ length: 45 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelspa_station_treadmill",
			"phaserAnimationKey": "pufflehotelspa_station_treadmill_play",
			"textureKey": "pufflehotelspa-stations",
			"framePrefix": "treadmill/",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		// Creating animations ends here

		// puffleHotelSpaWalkingTriggerPng
		const puffleHotelSpaWalkingTriggerPng = this.physics.add.sprite(760, 480, "puffle_hotel_spa_walking_trigger");
		puffleHotelSpaWalkingTriggerPng.alpha = 0.001;
		puffleHotelSpaWalkingTriggerPng.alphaTopLeft = 0.001;
		puffleHotelSpaWalkingTriggerPng.alphaTopRight = 0.001;
		puffleHotelSpaWalkingTriggerPng.alphaBottomLeft = 0.001;
		puffleHotelSpaWalkingTriggerPng.alphaBottomRight = 0.001;

		// pufflehotelspaElevatorTrigger
		const pufflehotelspaElevatorTrigger = this.add.image(52, 422, "pufflehotelspa-hit-triggers", "pufflehotelspaElevatorTrigger");
		pufflehotelspaElevatorTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "puffle_hotel_spa_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffleHotelSpaWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pufflehotelspaElevatorTrigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);

		setupHotelStations(this, [
			{ trigger: pufflehotelspaTreadmillMc1, task: 1, pose: PUFFLE_HOP_NORTH, duration: LONG_STATION_TIME, startSound: "pufflehotelspa_treadmillStart", loops: [{ sprite: pufflehotelspaTreadmillStation, idle: pufflehotelspaTreadmill, key: "pufflehotelspa_station_treadmill_play" }] },
			{ trigger: pufflehotelspaTreadmillMc2, task: 1, pose: PUFFLE_HOP_NORTH, duration: LONG_STATION_TIME, startSound: "pufflehotelspa_treadmillStart", loops: [{ sprite: pufflehotelspaTreadmill2Station, idle: pufflehotelspaTreadmill2, key: "pufflehotelspa_station_treadmill_play" }] },
			{ trigger: pufflehotelspaAerobicStation01, task: 1, pose: PUFFLE_HOP_SOUTH, duration: STATION_TIME },
			{ trigger: pufflehotelspaAerobicStation02, task: 1, pose: PUFFLE_HOP_SOUTH, duration: STATION_TIME },
			{ trigger: pufflehotelspaWeightStation01, task: 1, clip: "weightlifting", effect: { sprite: pufflehotelspaWeightEffect01Station, idle: pufflehotelspaWeightEffect01, key: "pufflehotelspa_station_weight01_play" } },
			{ trigger: pufflehotelspaWeightStation02, task: 1, clip: "weightlifting", effect: { sprite: pufflehotelspaWeightEffect02Station, idle: pufflehotelspaWeightEffect02, key: "pufflehotelspa_station_weight02_play" } },
			{ trigger: pufflehotelspaChair1, task: 2, pose: PUFFLE_SIT_SOUTHEAST, effect: { sprite: pufflehotelspaChairwash1Station, idle: pufflehotelspaChairwash1, key: "pufflehotelspa_station_chairwash_play" } },
			{ trigger: pufflehotelspaChair2, task: 2, pose: PUFFLE_SIT_SOUTHWEST, effect: { sprite: pufflehotelspaChairwash2Station, idle: pufflehotelspaChairwash2, key: "pufflehotelspa_station_chairwash_play" } },
			{ trigger: pufflehotelspaSalonChair01, task: 2, pose: PUFFLE_SIT_SOUTHWEST, effect: { sprite: pufflehotelspaScissorsEffect01Station, idle: pufflehotelspaScissorsEffect01, key: "pufflehotelspa_station_scissors_play" } },
			{ trigger: pufflehotelspaSalonChair02, task: 2, pose: PUFFLE_SIT_SOUTHEAST, effect: { sprite: pufflehotelspaScissorsEffect02Station, idle: pufflehotelspaScissorsEffect02, key: "pufflehotelspa_station_scissors_play" } }
		]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotelspaElevatorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaExercise01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaExercise02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaExercise03Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaExercise04Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaHairCut01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaHairCut02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaTreadmillBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaTreadmillBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaWashChairBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaWashChairBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelspaQuestButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotelspaExercise01Btn.on("pointerover", () => {
			pufflehotelspaExercise01BtnUp.visible = false;
			pufflehotelspaExercise01BtnUp2.visible = false;
			pufflehotelspaExercise01BtnDownOver.visible = true;
			pufflehotelspaExercise01BtnDownOver2.visible = true;
		});

		pufflehotelspaExercise01Btn.on("pointerout", () => {
			pufflehotelspaExercise01BtnUp.visible = true;
			pufflehotelspaExercise01BtnUp2.visible = true;
			pufflehotelspaExercise01BtnDownOver.visible = false;
			pufflehotelspaExercise01BtnDownOver2.visible = false;
		});

		pufflehotelspaExercise02Btn.on("pointerover", () => {
			pufflehotelspaExercise02BtnUp.visible = false;
			pufflehotelspaExercise02BtnUp2.visible = false;
			pufflehotelspaExercise02BtnDownOver.visible = true;
			pufflehotelspaExercise02BtnDownOver2.visible = true;
		});

		pufflehotelspaExercise02Btn.on("pointerout", () => {
			pufflehotelspaExercise02BtnUp.visible = true;
			pufflehotelspaExercise02BtnUp2.visible = true;
			pufflehotelspaExercise02BtnDownOver.visible = false;
			pufflehotelspaExercise02BtnDownOver2.visible = false;
		});

		pufflehotelspaExercise03Btn.on("pointerover", () => {
			pufflehotelspaExercise03BtnUp.visible = false;
			pufflehotelspaExercise03BtnUp2.visible = false;
			pufflehotelspaExercise03BtnDownOver.visible = true;
			pufflehotelspaExercise03BtnDownOver2.visible = true;
			pufflehotelspaWeightEffect01.play("pufflehotelspa_weight_effect01_exercise03_btn_over_play");
		});

		pufflehotelspaExercise03Btn.on("pointerout", () => {
			pufflehotelspaExercise03BtnUp.visible = true;
			pufflehotelspaExercise03BtnUp2.visible = true;
			pufflehotelspaExercise03BtnDownOver.visible = false;
			pufflehotelspaExercise03BtnDownOver2.visible = false;
			pufflehotelspaWeightEffect01.play({ key: "pufflehotelspa_weight_effect01_idle_play", startFrame: 0 });
		});

		pufflehotelspaExercise04Btn.on("pointerover", () => {
			pufflehotelspaExercise04BtnUp.visible = false;
			pufflehotelspaExercise04BtnUp2.visible = false;
			pufflehotelspaExercise04BtnDownOver.visible = true;
			pufflehotelspaExercise04BtnDownOver2.visible = true;
			pufflehotelspaWeightEffect02.play("pufflehotelspa_weight_effect02_exercise04_btn_over_play");
		});

		pufflehotelspaExercise04Btn.on("pointerout", () => {
			pufflehotelspaExercise04BtnUp.visible = true;
			pufflehotelspaExercise04BtnUp2.visible = true;
			pufflehotelspaExercise04BtnDownOver.visible = false;
			pufflehotelspaExercise04BtnDownOver2.visible = false;
			pufflehotelspaWeightEffect02.play({ key: "pufflehotelspa_weight_effect02_idle_play", startFrame: 0 });
		});

		pufflehotelspaHairCut01Btn.on("pointerover", () => {
			pufflehotelspaHairCut01BtnUp.visible = false;
			pufflehotelspaHairCut01BtnUp2.visible = false;
			pufflehotelspaHairCut01BtnDownOver.visible = true;
			pufflehotelspaHairCut01BtnDownOver2.visible = true;
		});

		pufflehotelspaHairCut01Btn.on("pointerout", () => {
			pufflehotelspaHairCut01BtnUp.visible = true;
			pufflehotelspaHairCut01BtnUp2.visible = true;
			pufflehotelspaHairCut01BtnDownOver.visible = false;
			pufflehotelspaHairCut01BtnDownOver2.visible = false;
		});

		pufflehotelspaHairCut02Btn.on("pointerover", () => {
			pufflehotelspaHairCut02BtnUp.visible = false;
			pufflehotelspaHairCut02BtnUp2.visible = false;
			pufflehotelspaHairCut02BtnDownOver.visible = true;
			pufflehotelspaHairCut02BtnDownOver2.visible = true;
		});

		pufflehotelspaHairCut02Btn.on("pointerout", () => {
			pufflehotelspaHairCut02BtnUp.visible = true;
			pufflehotelspaHairCut02BtnUp2.visible = true;
			pufflehotelspaHairCut02BtnDownOver.visible = false;
			pufflehotelspaHairCut02BtnDownOver2.visible = false;
		});

		pufflehotelspaQuestButton.on("pointerover", () => {
			pufflehotelspaQuestButtonUp.visible = false;
			pufflehotelspaQuestButtonUp2.visible = false;
			pufflehotelspaQuestButtonDownOver.visible = true;
			pufflehotelspaQuestButtonDownOver2.visible = true;
		});

		pufflehotelspaQuestButton.on("pointerout", () => {
			pufflehotelspaQuestButtonUp.visible = true;
			pufflehotelspaQuestButtonUp2.visible = true;
			pufflehotelspaQuestButtonDownOver.visible = false;
			pufflehotelspaQuestButtonDownOver2.visible = false;
		});

		pufflehotelspaElevatorBtn.on("pointerover", () => {
			pufflehotelspaElevatorDoor.play("pufflehotelspa_elevator_door_animation_play");
			this.audioManager.play("pufflehotelspa_sound_77");
		});

		pufflehotelspaElevatorBtn.on("pointerout", () => {
			pufflehotelspaElevatorDoor.play("pufflehotelspa_elevator_door_animation_2_play");
			this.audioManager.play("pufflehotelspa_sound_78");
		});

		pufflehotelspaQuestButton.on("pointerup", () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});
		pufflehotelspaElevatorBtn.on("pointerup", () => {
			walkToPoint(this, 100, 422);
		});

		pufflehotelspaExercise01Btn.on("pointerup", () => {
			walkToPoint(this, 410, 362);
		});

		pufflehotelspaExercise02Btn.on("pointerup", () => {
			walkToPoint(this, 260, 490);
		});

		pufflehotelspaExercise03Btn.on("pointerup", () => {
			walkToPoint(this, 520, 492);
		});

		pufflehotelspaExercise04Btn.on("pointerup", () => {
			walkToPoint(this, 352, 572);
		});

		pufflehotelspaHairCut01Btn.on("pointerup", () => {
			walkToPoint(this, 1034, 384);
		});

		pufflehotelspaHairCut02Btn.on("pointerup", () => {
			walkToPoint(this, 1232, 384);
		});

		pufflehotelspaTreadmillBtn.on("pointerup", () => {
			walkToPoint(this, 430, 728);
		});

		pufflehotelspaTreadmillBtn2.on("pointerup", () => {
			walkToPoint(this, 176, 728);
		});

		pufflehotelspaWashChairBtn.on("pointerup", () => {
			walkToPoint(this, 1014, 716);
		});

		pufflehotelspaWashChairBtn2.on("pointerup", () => {
			walkToPoint(this, 1304, 714);
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_SPA_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
