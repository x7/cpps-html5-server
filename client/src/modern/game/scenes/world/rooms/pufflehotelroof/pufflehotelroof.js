import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { LONG_STATION_TIME, PUFFLE_DANCE, PUFFLE_SLEEP, PUFFLE_STAND, STATION_TIME, setupHotelStations } from "../../../../quests/hotelStationHelper";
import { onRainbowCannonTrigger, trackCannonStatus } from "../../../../quests/rainbowCannonHelper.js";
import { preloadStatsBar } from "../../../../puffles/puffleStatsBar.js";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_ROOM_PUFFLE_HOTEL_ROOF } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_ROOF_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"pufflehotelroof_clickPlateSFX.mp3",
	"pufflehotelroof_snoringLoopSFX.mp3",
	"pufflehotelroof_sound_344.mp3",
	"pufflehotelroof_sound_359.mp3",
	"pufflehotelroof_sound_360.mp3",
	"pufflehotelroof_sound_363.mp3",
	"pufflehotelroof_sound_375.mp3",
	"pufflehotelroof_sound_376.mp3",
	"pufflehotelroof_sound_401.mp3",
	"pufflehotelroof_sound_452.mp3",
	"pufflehotelroof_sound_469.mp3",
	"pufflehotelroof_sound_489.mp3",
	"pufflehotelroof_sound_504.mp3",
	"pufflehotelroof_sound_505.mp3"
];

const PLATE_FRAME_COUNT = 5;

function orderFood(scene, plate) {
	const [name, current] = plate.frame.name.split("/");
	const next = Number(current) % PLATE_FRAME_COUNT + 1;

	scene.audioManager.play("pufflehotelroof_clickPlateSFX");
	plate.setFrame(`${name}/${String(next).padStart(4, "0")}`);
}

export class PuffleHotelRoof extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_HOTEL_ROOF);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		preloadStatsBar(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelroof",
			paths: ["assets/world/rooms/pufflehotelroof/pufflehotelroof.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelroof-hit-triggers",
			paths: ["assets/world/rooms/pufflehotelroof/pufflehotelroof-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelroof-stations",
			paths: ["assets/world/rooms/pufflehotelroof/pufflehotelroof-stations.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotelroof-plates",
			paths: ["assets/world/rooms/pufflehotelroof/pufflehotelroof-plates.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_hotel_roof_walking_trigger",
			"paths": ["assets/world/rooms/pufflehotelroof/puffle_hotel_roof_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflehotelroof/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_HOTEL_ROOF_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pufflehotelroof/${PUFFLE_HOTEL_ROOF_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pufflehotelroofWeatherEffects
		const pufflehotelroofWeatherEffects = this.add.image(-1654, -200, "pufflehotelroof", "DefineSprite_215");
		pufflehotelroofWeatherEffects.setOrigin(0, 0);

		// pufflehotelroofCacheBitmap01
		const pufflehotelroofCacheBitmap01 = this.add.image(-136.2, -42, "pufflehotelroof", "DefineSprite_282");
		pufflehotelroofCacheBitmap01.setOrigin(0, 0);

		// pufflehotelroofCannonStatus
		const pufflehotelroofCannonStatus = this.add.sprite(1262.4, 452.5, "pufflehotelroof", "DefineSprite_289/DefineSprite_289_0001");
		pufflehotelroofCannonStatus.setOrigin(0, 0);
		pufflehotelroofCannonStatus.setDepth(255711);

		// pufflehotelroofCannonStatusStation
		const pufflehotelroofCannonStatusStation = this.add.sprite(1425.2, 533.2, "pufflehotelroof-stations", "cannonstatus/0001");
		pufflehotelroofCannonStatusStation.setDisplayOrigin(435, 618);
		pufflehotelroofCannonStatusStation.visible = false;
		pufflehotelroofCannonStatusStation.setDepth(255711);

		// pufflehotelroofSleepChair02Btn
		const pufflehotelroofSleepChair02Btn = this.add.image(995.4, 186.8, "pufflehotelroof", "Shape_295");
		pufflehotelroofSleepChair02Btn.setOrigin(0, 0);
		pufflehotelroofSleepChair02Btn.alpha = 0.001;

		// pufflehotelroofSleepChair02BtnUp
		const pufflehotelroofSleepChair02BtnUp = this.add.image(993.6, 185, "pufflehotelroof", "DefineSprite_294");
		pufflehotelroofSleepChair02BtnUp.setOrigin(0, 0);

		// pufflehotelroofSleepChair02BtnDownOver
		const pufflehotelroofSleepChair02BtnDownOver = this.add.image(988.8862, 176.5511, "pufflehotelroof", "DefineSprite_294");
		pufflehotelroofSleepChair02BtnDownOver.setOrigin(0, 0);
		pufflehotelroofSleepChair02BtnDownOver.scaleX = 1.05;
		pufflehotelroofSleepChair02BtnDownOver.scaleY = 1.05;
		pufflehotelroofSleepChair02BtnDownOver.visible = false;

		// pufflehotelroofBackground301
		const pufflehotelroofBackground301 = this.add.image(945.9, 266.6, "pufflehotelroof", "DefineSprite_301");
		pufflehotelroofBackground301.setOrigin(0, 0);

		// pufflehotelroofBackground303
		const pufflehotelroofBackground303 = this.add.image(706.7, 267.1, "pufflehotelroof", "DefineSprite_303");
		pufflehotelroofBackground303.setOrigin(0, 0);

		// pufflehotelroofSleepChair01Btn
		const pufflehotelroofSleepChair01Btn = this.add.image(765.7, 186.8, "pufflehotelroof", "Shape_309");
		pufflehotelroofSleepChair01Btn.setOrigin(0, 0);
		pufflehotelroofSleepChair01Btn.alpha = 0.001;

		// pufflehotelroofSleepChair01BtnUp
		const pufflehotelroofSleepChair01BtnUp = this.add.image(763.9, 185, "pufflehotelroof", "DefineSprite_308");
		pufflehotelroofSleepChair01BtnUp.setOrigin(0, 0);

		// pufflehotelroofSleepChair01BtnDownOver
		const pufflehotelroofSleepChair01BtnDownOver = this.add.image(758.9062, 176.5511, "pufflehotelroof", "DefineSprite_308");
		pufflehotelroofSleepChair01BtnDownOver.setOrigin(0, 0);
		pufflehotelroofSleepChair01BtnDownOver.scaleX = 1.05;
		pufflehotelroofSleepChair01BtnDownOver.scaleY = 1.05;
		pufflehotelroofSleepChair01BtnDownOver.visible = false;

		// pufflehotelroofBackground313
		const pufflehotelroofBackground313 = this.add.image(630.2, 302.4, "pufflehotelroof", "DefineSprite_313");
		pufflehotelroofBackground313.setOrigin(0, 0);

		// pufflehotelroofDjSpeakerBackState
		const pufflehotelroofDjSpeakerBackState = this.add.sprite(1142.4, 527.5, "pufflehotelroof", "DefineSprite_322/DefineSprite_322_0001");
		pufflehotelroofDjSpeakerBackState.setOrigin(0, 0);
		pufflehotelroofDjSpeakerBackState.setDepth(306617);

		// pufflehotelroofDjCenterState
		const pufflehotelroofDjCenterState = this.add.sprite(1150.7, 628.3, "pufflehotelroof", "DefineSprite_346/DefineSprite_346_0001");
		pufflehotelroofDjCenterState.setOrigin(0, 0);
		pufflehotelroofDjCenterState.setDepth(349632);

		// pufflehotelroofDjSpeakerFrontState
		const pufflehotelroofDjSpeakerFrontState = this.add.sprite(1315.2, 708.1, "pufflehotelroof", "DefineSprite_354/DefineSprite_354_0001");
		pufflehotelroofDjSpeakerFrontState.setOrigin(0, 0);
		pufflehotelroofDjSpeakerFrontState.setDepth(413688);

		// pufflehotelroofDivingBoardState
		const pufflehotelroofDivingBoardState = this.add.sprite(678.5, 402.4, "pufflehotelroof", "DefineSprite_365/DefineSprite_365_0001");
		pufflehotelroofDivingBoardState.setOrigin(0, 0);
		pufflehotelroofDivingBoardState.setDepth(211381);

		// pufflehotelroofInterior
		const pufflehotelroofInterior = this.add.sprite(-11.6, 295.1, "pufflehotelroof", "DefineSprite_370/DefineSprite_370_0001");
		pufflehotelroofInterior.setOrigin(0, 0);
		pufflehotelroofInterior.setDepth(99016);

		// pufflehotelroofDoor
		const pufflehotelroofDoor = this.add.sprite(-5.3, 285.7, "pufflehotelroof", "DefineSprite_377/DefineSprite_377_0001");
		pufflehotelroofDoor.setOrigin(0, 0);
		pufflehotelroofDoor.setDepth(99016);

		// pufflehotelroofElevator379
		const pufflehotelroofElevator379 = this.add.image(-47.7, 268, "pufflehotelroof", "DefineSprite_379");
		pufflehotelroofElevator379.setOrigin(0, 0);
		pufflehotelroofElevator379.setDepth(99016);

		// pufflehotelroofElevator381
		const pufflehotelroofElevator381 = this.add.image(-77.7, 182.6, "pufflehotelroof", "DefineSprite_381");
		pufflehotelroofElevator381.setOrigin(0, 0);
		pufflehotelroofElevator381.setDepth(99016);

		// pufflehotelroofElevatorBtn
		const pufflehotelroofElevatorBtn = this.add.image(-75.6219, 180.6449, "pufflehotelroof", "Shape_382");
		pufflehotelroofElevatorBtn.setOrigin(0, 0);
		pufflehotelroofElevatorBtn.scaleX = 1.0104;
		pufflehotelroofElevatorBtn.scaleY = 1.0104;
		pufflehotelroofElevatorBtn.alpha = 0.001;
		pufflehotelroofElevatorBtn.setDepth(99016);

		// pufflehotelroof388
		const pufflehotelroof388 = this.add.image(1172.8, 317.8, "pufflehotelroof", "DefineSprite_388");
		pufflehotelroof388.setOrigin(0, 0);
		pufflehotelroof388.setDepth(191612);

		// pufflehotelroofCannonAnimation
		const pufflehotelroofCannonAnimation = this.add.image(1333.6, 353.693, "pufflehotelroof", "pufflehotelroof_cannon_animation_idle_0001");
		pufflehotelroofCannonAnimation.setOrigin(0, 0);
		pufflehotelroofCannonAnimation.setDepth(255711);

		// pufflehotelroofCannonBtn
		const pufflehotelroofCannonBtn = this.add.image(1325.1, 341.3, "pufflehotelroof", "Shape_473");
		pufflehotelroofCannonBtn.setOrigin(0, 0);
		pufflehotelroofCannonBtn.alpha = 0.001;
		pufflehotelroofCannonBtn.setDepth(255711);

		// pufflehotelroof480
		const pufflehotelroof480 = this.add.image(1442.5, 410.2, "pufflehotelroof", "DefineSprite_480");
		pufflehotelroof480.setOrigin(0, 0);
		pufflehotelroof480.setDepth(318768);

		// pufflehotelroofFeedChair01Btn
		const pufflehotelroofFeedChair01Btn = this.add.image(172.2, 289.3, "pufflehotelroof", "Shape_483");
		pufflehotelroofFeedChair01Btn.setOrigin(0, 0);
		pufflehotelroofFeedChair01Btn.alpha = 0.001;
		pufflehotelroofFeedChair01Btn.setDepth(174133);

		// pufflehotelroofFeedChair01BtnUp
		const pufflehotelroofFeedChair01BtnUp = this.add.image(170.5, 286, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroofFeedChair01BtnUp.setOrigin(0, 0);
		pufflehotelroofFeedChair01BtnUp.setDepth(174133);

		// pufflehotelroofFeedChair01BtnDownOver
		const pufflehotelroofFeedChair01BtnDownOver = this.add.image(165.7262, 281.7257, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroofFeedChair01BtnDownOver.setOrigin(0, 0);
		pufflehotelroofFeedChair01BtnDownOver.scaleX = 1.05;
		pufflehotelroofFeedChair01BtnDownOver.scaleY = 1.05;
		pufflehotelroofFeedChair01BtnDownOver.visible = false;
		pufflehotelroofFeedChair01BtnDownOver.setDepth(174133);

		// pufflehotelroofFeedChair02Btn
		const pufflehotelroofFeedChair02Btn = this.add.image(343, 289.1, "pufflehotelroof", "Shape_483");
		pufflehotelroofFeedChair02Btn.setOrigin(0, 0);
		pufflehotelroofFeedChair02Btn.alpha = 0.001;
		pufflehotelroofFeedChair02Btn.setDepth(178218);

		// pufflehotelroofFeedChair02BtnUp
		const pufflehotelroofFeedChair02BtnUp = this.add.image(341.3, 285.8, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroofFeedChair02BtnUp.setOrigin(0, 0);
		pufflehotelroofFeedChair02BtnUp.setDepth(178218);

		// pufflehotelroofFeedChair02BtnDownOver
		const pufflehotelroofFeedChair02BtnDownOver = this.add.image(336.5262, 281.5257, "pufflehotelroof", "DefineSprite_482");
		pufflehotelroofFeedChair02BtnDownOver.setOrigin(0, 0);
		pufflehotelroofFeedChair02BtnDownOver.scaleX = 1.05;
		pufflehotelroofFeedChair02BtnDownOver.scaleY = 1.05;
		pufflehotelroofFeedChair02BtnDownOver.visible = false;
		pufflehotelroofFeedChair02BtnDownOver.setDepth(178218);

		// pufflehotelroofFoodBowl02
		const pufflehotelroofFoodBowl02 = this.add.image(38.2, -213.7, "pufflehotelroof", "pufflehotelroof_food_bowl02_idle_0001");
		pufflehotelroofFoodBowl02.setOrigin(0, 0);
		pufflehotelroofFoodBowl02.setDepth(200235);

		// pufflehotelroofFoodBowl01
		const pufflehotelroofFoodBowl01 = this.add.image(-134.8, -212.9, "pufflehotelroof", "pufflehotelroof_food_bowl01_idle_0001");
		pufflehotelroofFoodBowl01.setOrigin(0, 0);
		pufflehotelroofFoodBowl01.setDepth(201148);

		// pufflehotelroof508
		const pufflehotelroof508 = this.add.image(-27.8, 564.8, "pufflehotelroof", "DefineSprite_508");
		pufflehotelroof508.setOrigin(0, 0);
		pufflehotelroof508.setDepth(301102);

		// pufflehotelroof512
		const pufflehotelroof512 = this.add.image(218.5, 723.5, "pufflehotelroof", "DefineSprite_512");
		pufflehotelroof512.setOrigin(0, 0);
		pufflehotelroof512.setDepth(378136);

		// pufflehotelroof514
		const pufflehotelroof514 = this.add.image(173, 694.3, "pufflehotelroof", "DefineSprite_514");
		pufflehotelroof514.setOrigin(0, 0);
		pufflehotelroof514.setDepth(383385);

		// pufflehotelroofTable01515
		const pufflehotelroofTable01515 = this.add.image(426.7, 724.1, "pufflehotelroof", "Shape_515");
		pufflehotelroofTable01515.setOrigin(0, 0);
		pufflehotelroofTable01515.setDepth(384268);

		// pufflehotelroofTable01517
		const pufflehotelroofTable01517 = this.add.image(531.4, 710.5, "pufflehotelroof", "DefineSprite_517");
		pufflehotelroofTable01517.setOrigin(0, 0);
		pufflehotelroofTable01517.setDepth(384268);

		// pufflehotelroofTable01539
		const pufflehotelroofTable01539 = this.add.sprite(434.5661, 739.1979, "pufflehotelroof-plates", "plate01/0001");
		pufflehotelroofTable01539.setOrigin(0, 0);
		pufflehotelroofTable01539.setDepth(384268);

		// pufflehotelroofTable01542
		const pufflehotelroofTable01542 = this.add.sprite(549.4891, 747.6979, "pufflehotelroof-plates", "plate02/0001");
		pufflehotelroofTable01542.setOrigin(0, 0);
		pufflehotelroofTable01542.setDepth(384268);

		// pufflehotelroofPlate01Btn
		const pufflehotelroofPlate01Btn = this.add.image(438.7, 760.9, "pufflehotelroof", "Shape_543");
		pufflehotelroofPlate01Btn.setOrigin(0, 0);
		pufflehotelroofPlate01Btn.alpha = 0.001;
		pufflehotelroofPlate01Btn.setDepth(384268);

		// pufflehotelroofPlate02Btn
		const pufflehotelroofPlate02Btn = this.add.image(550.5, 768.7, "pufflehotelroof", "Shape_543");
		pufflehotelroofPlate02Btn.setOrigin(0, 0);
		pufflehotelroofPlate02Btn.alpha = 0.001;
		pufflehotelroofPlate02Btn.setDepth(384268);

		// pufflehotelroofTable01546
		const pufflehotelroofTable01546 = this.add.image(419.6, 600.8, "pufflehotelroof", "DefineSprite_546");
		pufflehotelroofTable01546.setOrigin(0, 0);
		pufflehotelroofTable01546.setDepth(384268);

		// pufflehotelroofTable02515
		const pufflehotelroofTable02515 = this.add.image(889.9, 724, "pufflehotelroof", "Shape_515");
		pufflehotelroofTable02515.setOrigin(0, 0);
		pufflehotelroofTable02515.setDepth(384500);

		// pufflehotelroofTable02549
		const pufflehotelroofTable02549 = this.add.image(926.7, 705.8, "pufflehotelroof", "DefineSprite_549");
		pufflehotelroofTable02549.setOrigin(0, 0);
		pufflehotelroofTable02549.setDepth(384500);

		// pufflehotelroofTable02542
		const pufflehotelroofTable02542 = this.add.sprite(1011.0891, 733.9979, "pufflehotelroof-plates", "plate02/0001");
		pufflehotelroofTable02542.setOrigin(0, 0);
		pufflehotelroofTable02542.setDepth(384500);

		// pufflehotelroofTable02539
		const pufflehotelroofTable02539 = this.add.sprite(896.4661, 758.6979, "pufflehotelroof-plates", "plate01/0001");
		pufflehotelroofTable02539.setOrigin(0, 0);
		pufflehotelroofTable02539.setDepth(384500);

		// pufflehotelroofPlate01Btn2
		const pufflehotelroofPlate01Btn2 = this.add.image(901.5, 780.4, "pufflehotelroof", "Shape_543");
		pufflehotelroofPlate01Btn2.setOrigin(0, 0);
		pufflehotelroofPlate01Btn2.alpha = 0.001;
		pufflehotelroofPlate01Btn2.setDepth(384500);

		// pufflehotelroofPlate02Btn2
		const pufflehotelroofPlate02Btn2 = this.add.image(1012, 754.4, "pufflehotelroof", "Shape_543");
		pufflehotelroofPlate02Btn2.setOrigin(0, 0);
		pufflehotelroofPlate02Btn2.alpha = 0.001;
		pufflehotelroofPlate02Btn2.setDepth(384500);

		// pufflehotelroofTable02546
		const pufflehotelroofTable02546 = this.add.image(882.9, 600.8, "pufflehotelroof", "DefineSprite_546");
		pufflehotelroofTable02546.setOrigin(0, 0);
		pufflehotelroofTable02546.setDepth(384500);

		// pufflehotelroof552
		const pufflehotelroof552 = this.add.image(484.1, 771.3, "pufflehotelroof", "DefineSprite_552");
		pufflehotelroof552.setOrigin(0, 0);
		pufflehotelroof552.setDepth(409256);

		// pufflehotelroof554
		const pufflehotelroof554 = this.add.image(747, 521.9, "pufflehotelroof", "DefineSprite_554");
		pufflehotelroof554.setOrigin(0, 0);
		pufflehotelroof554.setDepth(275394);

		// pufflehotelroof556
		const pufflehotelroof556 = this.add.image(787.2, 535.5, "pufflehotelroof", "DefineSprite_556");
		pufflehotelroof556.setOrigin(0, 0);
		pufflehotelroof556.setDepth(285406);

		// pufflehotelroof558
		const pufflehotelroof558 = this.add.image(557.5, 496.5, "pufflehotelroof", "DefineSprite_558");
		pufflehotelroof558.setOrigin(0, 0);
		pufflehotelroof558.setDepth(272309);

		// pufflehotelroof560
		const pufflehotelroof560 = this.add.image(-136, 664.4, "pufflehotelroof", "DefineSprite_560");
		pufflehotelroof560.setOrigin(0, 0);

		// pufflehotelroof562
		const pufflehotelroof562 = this.add.image(991.7, 777.9, "pufflehotelroof", "DefineSprite_562");
		pufflehotelroof562.setOrigin(0, 0);
		pufflehotelroof562.setDepth(410510);

		// pufflehotelroof564
		const pufflehotelroof564 = this.add.image(144.2, 387.1, "pufflehotelroof", "DefineSprite_564");
		pufflehotelroof564.setOrigin(0, 0);
		pufflehotelroof564.setDepth(200201);

		// pufflehotelroofWaitingSeat565
		const pufflehotelroofWaitingSeat565 = this.add.image(129.1, 467.3, "pufflehotelroof", "Shape_565");
		pufflehotelroofWaitingSeat565.setOrigin(0, 0);
		pufflehotelroofWaitingSeat565.setDepth(234146);

		// pufflehotelroofWaitingSeat01Btn
		const pufflehotelroofWaitingSeat01Btn = this.add.image(133.7, 470.1, "pufflehotelroof", "Shape_566");
		pufflehotelroofWaitingSeat01Btn.setOrigin(0, 0);
		pufflehotelroofWaitingSeat01Btn.alpha = 0.001;
		pufflehotelroofWaitingSeat01Btn.setDepth(234146);

		// pufflehotelroofWaitingSeat02Btn
		const pufflehotelroofWaitingSeat02Btn = this.add.image(203.8, 470.4, "pufflehotelroof", "Shape_568");
		pufflehotelroofWaitingSeat02Btn.setOrigin(0, 0);
		pufflehotelroofWaitingSeat02Btn.alpha = 0.001;
		pufflehotelroofWaitingSeat02Btn.setDepth(234146);

		// pufflehotelroofWaitingSeat03Btn
		const pufflehotelroofWaitingSeat03Btn = this.add.image(280.7, 470.9, "pufflehotelroof", "Shape_570");
		pufflehotelroofWaitingSeat03Btn.setOrigin(0, 0);
		pufflehotelroofWaitingSeat03Btn.alpha = 0.001;
		pufflehotelroofWaitingSeat03Btn.setDepth(234146);

		// pufflehotelroofWaitingSeat04Btn
		const pufflehotelroofWaitingSeat04Btn = this.add.image(361.1, 471.9, "pufflehotelroof", "Shape_572");
		pufflehotelroofWaitingSeat04Btn.setOrigin(0, 0);
		pufflehotelroofWaitingSeat04Btn.alpha = 0.001;
		pufflehotelroofWaitingSeat04Btn.setDepth(234146);

		// pufflehotelroof576
		const pufflehotelroof576 = this.add.image(144.4, 387.9, "pufflehotelroof", "DefineSprite_576");
		pufflehotelroof576.setOrigin(0, 0);
		pufflehotelroof576.setDepth(205201);

		// pufflehotelroofDivingBoardBtn
		const pufflehotelroofDivingBoardBtn = this.add.image(600, 404.7, "pufflehotelroof", "Shape_577");
		pufflehotelroofDivingBoardBtn.setOrigin(0, 0);
		pufflehotelroofDivingBoardBtn.alpha = 0.001;

		// pufflehotelroofDjBtn
		const pufflehotelroofDjBtn = this.add.image(1152.4, 535.5, "pufflehotelroof", "Shape_579");
		pufflehotelroofDjBtn.setOrigin(0, 0);
		pufflehotelroofDjBtn.alpha = 0.001;

		// pufflehotelroof582
		const pufflehotelroof582 = this.add.image(966.9, 392.4, "pufflehotelroof", "DefineSprite_582");
		pufflehotelroof582.setOrigin(0, 0);
		pufflehotelroof582.scaleX = 1.0092;
		pufflehotelroof582.scaleY = 1.0857;
		pufflehotelroof582.setDepth(200505);

		// pufflehotelroof584
		const pufflehotelroof584 = this.add.image(893.9, 400, "pufflehotelroof", "DefineSprite_584");
		pufflehotelroof584.setOrigin(0, 0);
		pufflehotelroof584.setDepth(205490);

		// pufflehotelroof586
		const pufflehotelroof586 = this.add.image(903.2, 410, "pufflehotelroof", "DefineSprite_586");
		pufflehotelroof586.setOrigin(0, 0);
		pufflehotelroof586.setDepth(210504);

		// pufflehotelroof588
		const pufflehotelroof588 = this.add.image(811.8, 420, "pufflehotelroof", "DefineSprite_588");
		pufflehotelroof588.setOrigin(0, 0);
		pufflehotelroof588.setDepth(215483);

		// pufflehotelroof590
		const pufflehotelroof590 = this.add.image(807.1, 430, "pufflehotelroof", "DefineSprite_590");
		pufflehotelroof590.setOrigin(0, 0);
		pufflehotelroof590.setDepth(220483);

		// pufflehotelroof592
		const pufflehotelroof592 = this.add.image(824.4, 440, "pufflehotelroof", "DefineSprite_592");
		pufflehotelroof592.setOrigin(0, 0);
		pufflehotelroof592.setDepth(225488);

		// pufflehotelroof594
		const pufflehotelroof594 = this.add.image(841.8, 450, "pufflehotelroof", "DefineSprite_594");
		pufflehotelroof594.setOrigin(0, 0);
		pufflehotelroof594.setDepth(230493);

		// pufflehotelroof596
		const pufflehotelroof596 = this.add.image(841.9, 460, "pufflehotelroof", "DefineSprite_596");
		pufflehotelroof596.setOrigin(0, 0);
		pufflehotelroof596.setDepth(235490);

		// pufflehotelroof598
		const pufflehotelroof598 = this.add.image(729.5, 470, "pufflehotelroof", "DefineSprite_598");
		pufflehotelroof598.setOrigin(0, 0);
		pufflehotelroof598.setDepth(240469);

		// pufflehotelroof600
		const pufflehotelroof600 = this.add.image(720.9, 480, "pufflehotelroof", "DefineSprite_600");
		pufflehotelroof600.setOrigin(0, 0);
		pufflehotelroof600.setDepth(245471);

		// pufflehotelroof602
		const pufflehotelroof602 = this.add.image(701.6, 490, "pufflehotelroof", "DefineSprite_602");
		pufflehotelroof602.setOrigin(0, 0);
		pufflehotelroof602.setDepth(250468);

		// pufflehotelroof604
		const pufflehotelroof604 = this.add.image(701.5, 500, "pufflehotelroof", "DefineSprite_604");
		pufflehotelroof604.setOrigin(0, 0);
		pufflehotelroof604.setDepth(255469);

		// pufflehotelroof606
		const pufflehotelroof606 = this.add.image(702, 510, "pufflehotelroof", "DefineSprite_606");
		pufflehotelroof606.setOrigin(0, 0);
		pufflehotelroof606.setDepth(260469);

		// pufflehotelroof608
		const pufflehotelroof608 = this.add.image(705, 520, "pufflehotelroof", "DefineSprite_608");
		pufflehotelroof608.setOrigin(0, 0);
		pufflehotelroof608.setDepth(265463);

		// pufflehotelroof610
		const pufflehotelroof610 = this.add.image(712.7, 530, "pufflehotelroof", "DefineSprite_610");
		pufflehotelroof610.setOrigin(0, 0);
		pufflehotelroof610.setDepth(270465);

		// pufflehotelroof612
		const pufflehotelroof612 = this.add.image(724, 540, "pufflehotelroof", "DefineSprite_612");
		pufflehotelroof612.setOrigin(0, 0);
		pufflehotelroof612.setDepth(275468);

		// pufflehotelroof614
		const pufflehotelroof614 = this.add.image(742.5, 550, "pufflehotelroof", "DefineSprite_614");
		pufflehotelroof614.setOrigin(0, 0);
		pufflehotelroof614.setDepth(280453);

		// pufflehotelroof616
		const pufflehotelroof616 = this.add.image(835.9, 560, "pufflehotelroof", "DefineSprite_616");
		pufflehotelroof616.setOrigin(0, 0);
		pufflehotelroof616.setDepth(285457);

		// pufflehotelroof618
		const pufflehotelroof618 = this.add.image(836.8, 570, "pufflehotelroof", "DefineSprite_618");
		pufflehotelroof618.setOrigin(0, 0);
		pufflehotelroof618.scaleX = 1.0017;
		pufflehotelroof618.scaleY = 1.0333;
		pufflehotelroof618.setDepth(289448);

		// pufflehotelroofForeground622
		const pufflehotelroofForeground622 = this.add.image(-173.6, 730.4, "pufflehotelroof", "DefineSprite_622");
		pufflehotelroofForeground622.setOrigin(0, 0);
		pufflehotelroofForeground622.setDepth(900001);

		// pufflehotelroofQuestButton
		const pufflehotelroofQuestButton = this.add.image(1366.8101, 801.02, "pufflehotelroof", "Shape_628");
		pufflehotelroofQuestButton.setOrigin(0, 0);
		pufflehotelroofQuestButton.scaleX = 0.9;
		pufflehotelroofQuestButton.scaleY = 0.9;
		pufflehotelroofQuestButton.alpha = 0.001;
		pufflehotelroofQuestButton.setDepth(950000);

		// pufflehotelroofQuestButtonUp
		const pufflehotelroofQuestButtonUp = this.add.image(1371.4, 813.1699, "pufflehotelroof", "Shape_624");
		pufflehotelroofQuestButtonUp.setOrigin(0, 0);
		pufflehotelroofQuestButtonUp.scaleX = 0.9;
		pufflehotelroofQuestButtonUp.scaleY = 0.9;
		pufflehotelroofQuestButtonUp.setDepth(950000);

		// pufflehotelroofQuestButtonDownOver
		const pufflehotelroofQuestButtonDownOver = this.add.image(1391.7057, 808.2818, "pufflehotelroof", "Shape_624");
		pufflehotelroofQuestButtonDownOver.setOrigin(0, 0);
		pufflehotelroofQuestButtonDownOver.scaleX = 0.9444;
		pufflehotelroofQuestButtonDownOver.scaleY = 0.9444;
		pufflehotelroofQuestButtonDownOver.angle = 10.5537;
		pufflehotelroofQuestButtonDownOver.visible = false;
		pufflehotelroofQuestButtonDownOver.setDepth(950000);

		// pufflehotelroofQuestButtonUp2
		const pufflehotelroofQuestButtonUp2 = this.add.image(1389.5799, 816.4999, "pufflehotelroof", "DefineSprite_627");
		pufflehotelroofQuestButtonUp2.setOrigin(0, 0);
		pufflehotelroofQuestButtonUp2.scaleX = 0.9;
		pufflehotelroofQuestButtonUp2.scaleY = 0.9;
		pufflehotelroofQuestButtonUp2.angle = -9.7195;
		pufflehotelroofQuestButtonUp2.setDepth(950000);

		// pufflehotelroofQuestButtonDownOver2
		const pufflehotelroofQuestButtonDownOver2 = this.add.image(1409.8298, 815.1499, "pufflehotelroof", "DefineSprite_627");
		pufflehotelroofQuestButtonDownOver2.setOrigin(0, 0);
		pufflehotelroofQuestButtonDownOver2.scaleX = 0.9444;
		pufflehotelroofQuestButtonDownOver2.scaleY = 0.9444;
		pufflehotelroofQuestButtonDownOver2.angle = 0.834;
		pufflehotelroofQuestButtonDownOver2.visible = false;
		pufflehotelroofQuestButtonDownOver2.setDepth(950000);

		// pufflehotelroofBlock
		const pufflehotelroofBlock = this.add.image(-40, -40, "pufflehotelroof", "DefineSprite_632");
		pufflehotelroofBlock.setOrigin(0, 0);
		pufflehotelroofBlock.visible = false;

		// pufflehotelroofCannon
		const pufflehotelroofCannon = this.add.image(1344.6866, 483.2001, "pufflehotelroof", "DefineSprite_634");
		pufflehotelroofCannon.setOrigin(0, 0);
		pufflehotelroofCannon.scaleX = 0.3934;
		pufflehotelroofCannon.scaleY = 1.008;
		pufflehotelroofCannon.visible = false;
		pufflehotelroofCannon.setDepth(255711);

		// pufflehotelroofFeed01
		const pufflehotelroofFeed01 = this.add.image(171.5, 361.9, "pufflehotelroof", "DefineSprite_636");
		pufflehotelroofFeed01.setOrigin(0, 0);
		pufflehotelroofFeed01.visible = false;
		pufflehotelroofFeed01.setDepth(174133);

		// pufflehotelroofElevator
		const pufflehotelroofElevator = this.add.image(-134, 519.7, "pufflehotelroof", "DefineSprite_638");
		pufflehotelroofElevator.setOrigin(0, 0);
		pufflehotelroofElevator.visible = false;
		pufflehotelroofElevator.setDepth(99016);

		// pufflehotelroofSleep01
		const pufflehotelroofSleep01 = this.add.image(786.9, 295, "pufflehotelroof", "DefineSprite_640");
		pufflehotelroofSleep01.setOrigin(0, 0);
		pufflehotelroofSleep01.visible = false;

		// pufflehotelroofFeed02
		const pufflehotelroofFeed02 = this.add.image(342.3, 362.8, "pufflehotelroof", "DefineSprite_636");
		pufflehotelroofFeed02.setOrigin(0, 0);
		pufflehotelroofFeed02.visible = false;

		// pufflehotelroofSleep02
		const pufflehotelroofSleep02 = this.add.image(1036, 296, "pufflehotelroof", "DefineSprite_642");
		pufflehotelroofSleep02.setOrigin(0, 0);
		pufflehotelroofSleep02.visible = false;

		// pufflehotelroofDivingBoard
		const pufflehotelroofDivingBoard = this.add.image(648, 412, "pufflehotelroof", "DefineSprite_644");
		pufflehotelroofDivingBoard.setOrigin(0, 0);
		pufflehotelroofDivingBoard.visible = false;

		// pufflehotelroofDj
		const pufflehotelroofDj = this.add.image(1286, 672, "pufflehotelroof", "DefineSprite_644");
		pufflehotelroofDj.setOrigin(0, 0);
		pufflehotelroofDj.visible = false;

		// pufflehotelroofPoolArea
		const pufflehotelroofPoolArea = this.add.image(699.3, 390.1, "pufflehotelroof", "DefineSprite_647");
		pufflehotelroofPoolArea.setOrigin(0, 0);
		pufflehotelroofPoolArea.visible = false;
		pufflehotelroofPoolArea.setDepth(242469);

		// pufflehotelroofFoodBowl01Station
		const pufflehotelroofFoodBowl01Station = this.add.sprite(297.7, 402.5, "pufflehotelroof-stations", "foodbowl/0001");
		pufflehotelroofFoodBowl01Station.setDisplayOrigin(435, 618);
		pufflehotelroofFoodBowl01Station.visible = false;
		pufflehotelroofFoodBowl01Station.setDepth(201148);

		// pufflehotelroofFoodBowl02Station
		const pufflehotelroofFoodBowl02Station = this.add.sprite(470.7, 401.7, "pufflehotelroof-stations", "foodbowl/0001");
		pufflehotelroofFoodBowl02Station.setDisplayOrigin(435, 618);
		pufflehotelroofFoodBowl02Station.visible = false;
		pufflehotelroofFoodBowl02Station.setDepth(200235);

		// pufflehotelroofDivingBoardStateStation
		const pufflehotelroofDivingBoardStateStation = this.add.sprite(754.9, 422.6, "pufflehotelroof-stations", "divingboard/0001");
		pufflehotelroofDivingBoardStateStation.setDisplayOrigin(435, 618);
		pufflehotelroofDivingBoardStateStation.visible = false;
		pufflehotelroofDivingBoardStateStation.setDepth(211381);

		// pufflehotelroofDjCenterStateStation
		const pufflehotelroofDjCenterStateStation = this.add.sprite(1225.3, 657.7, "pufflehotelroof-stations", "djcenter/0001");
		pufflehotelroofDjCenterStateStation.setDisplayOrigin(435, 618);
		pufflehotelroofDjCenterStateStation.visible = false;
		pufflehotelroofDjCenterStateStation.setDepth(349632);

		// pufflehotelroofDjSpeakerFrontStateStation
		const pufflehotelroofDjSpeakerFrontStateStation = this.add.sprite(1376.7, 826.9, "pufflehotelroof-stations", "djfront/0001");
		pufflehotelroofDjSpeakerFrontStateStation.setDisplayOrigin(435, 618);
		pufflehotelroofDjSpeakerFrontStateStation.visible = false;
		pufflehotelroofDjSpeakerFrontStateStation.setDepth(413688);

		// pufflehotelroofDjSpeakerBackStateStation
		const pufflehotelroofDjSpeakerBackStateStation = this.add.sprite(1234.8, 612.2, "pufflehotelroof-stations", "djback/0001");
		pufflehotelroofDjSpeakerBackStateStation.setDisplayOrigin(435, 618);
		pufflehotelroofDjSpeakerBackStateStation.visible = false;
		pufflehotelroofDjSpeakerBackStateStation.setDepth(306617);

		// pufflehotelroofCannonAnimationStation
		const pufflehotelroofCannonAnimationStation = this.add.sprite(1237.9, 203, "pufflehotelroof-stations", "cannon/0001");
		pufflehotelroofCannonAnimationStation.setDisplayOrigin(435, 618);
		pufflehotelroofCannonAnimationStation.visible = false;
		pufflehotelroofCannonAnimationStation.setDepth(255711);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_door_animation",
			"phaserAnimationKey": "pufflehotelroof_door_animation_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_377/DefineSprite_377_",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_interior_animation",
			"phaserAnimationKey": "pufflehotelroof_interior_animation_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_370/DefineSprite_370_",
			"frames": Array.from({ length: 19 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_door_animation_2",
			"phaserAnimationKey": "pufflehotelroof_door_animation_2_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_377/DefineSprite_377_",
			"frames": [...Array.from({ length: 10 }, (_, i) => String(i + 11).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_interior_animation_2",
			"phaserAnimationKey": "pufflehotelroof_interior_animation_2_play",
			"textureKey": "pufflehotelroof",
			"framePrefix": "DefineSprite_370/DefineSprite_370_",
			"frames": [...Array.from({ length: 18 }, (_, i) => String(i + 21).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_foodbowl",
			"phaserAnimationKey": "pufflehotelroof_station_foodbowl_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "foodbowl/",
			"frames": Array.from({ length: 169 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_divingboard",
			"phaserAnimationKey": "pufflehotelroof_station_divingboard_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "divingboard/",
			"frames": Array.from({ length: 69 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_djcenter",
			"phaserAnimationKey": "pufflehotelroof_station_djcenter_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "djcenter/",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_djfront",
			"phaserAnimationKey": "pufflehotelroof_station_djfront_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "djfront/",
			"frames": Array.from({ length: 25 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_djback",
			"phaserAnimationKey": "pufflehotelroof_station_djback_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "djback/",
			"frames": Array.from({ length: 25 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotelroof_station_cannon",
			"phaserAnimationKey": "pufflehotelroof_station_cannon_play",
			"textureKey": "pufflehotelroof-stations",
			"framePrefix": "cannon/",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// puffleHotelRoofWalkingTriggerPng
		const puffleHotelRoofWalkingTriggerPng = this.physics.add.sprite(760, 480, "puffle_hotel_roof_walking_trigger");
		puffleHotelRoofWalkingTriggerPng.alpha = 0.001;
		puffleHotelRoofWalkingTriggerPng.alphaTopLeft = 0.001;
		puffleHotelRoofWalkingTriggerPng.alphaTopRight = 0.001;
		puffleHotelRoofWalkingTriggerPng.alphaBottomLeft = 0.001;
		puffleHotelRoofWalkingTriggerPng.alphaBottomRight = 0.001;

		// pufflehotelroofElevatorTrigger
		const pufflehotelroofElevatorTrigger = this.add.image(19, 567, "pufflehotelroof-hit-triggers", "pufflehotelroofElevatorTrigger");
		pufflehotelroofElevatorTrigger.visible = false;

		// pufflehotelroofCannonTrigger
		const pufflehotelroofCannonTrigger = this.add.image(1428, 521, "pufflehotelroof-hit-triggers", "pufflehotelroofCannonTrigger");
		pufflehotelroofCannonTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "puffle_hotel_roof_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffleHotelRoofWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([pufflehotelroofElevatorTrigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);

		this.triggers.push([pufflehotelroofCannonTrigger, () => {
			onRainbowCannonTrigger(this, { sprite: pufflehotelroofCannonAnimationStation, idle: pufflehotelroofCannonAnimation, key: "pufflehotelroof_station_cannon_play" });
		}]);

		setupHotelStations(this, [
			{ trigger: pufflehotelroofFeed01, task: 3, pose: PUFFLE_STAND, effect: { sprite: pufflehotelroofFoodBowl01Station, idle: pufflehotelroofFoodBowl01, key: "pufflehotelroof_station_foodbowl_play" } },
			{ trigger: pufflehotelroofFeed02, task: 3, pose: PUFFLE_STAND, effect: { sprite: pufflehotelroofFoodBowl02Station, idle: pufflehotelroofFoodBowl02, key: "pufflehotelroof_station_foodbowl_play" } },
			{ trigger: pufflehotelroofSleep01, task: 4, pose: PUFFLE_SLEEP, duration: LONG_STATION_TIME, sound: "pufflehotelroof_snoringLoopSFX" },
			{ trigger: pufflehotelroofSleep02, task: 4, pose: PUFFLE_SLEEP, duration: LONG_STATION_TIME, sound: "pufflehotelroof_snoringLoopSFX" },
			{ trigger: pufflehotelroofDivingBoard, task: 1, clip: "dive", effect: { sprite: pufflehotelroofDivingBoardStateStation, idle: pufflehotelroofDivingBoardState, key: "pufflehotelroof_station_divingboard_play" } },
			{ trigger: pufflehotelroofDj, task: 1, pose: PUFFLE_DANCE, duration: STATION_TIME, loops: [
				{ sprite: pufflehotelroofDjCenterStateStation, idle: pufflehotelroofDjCenterState, key: "pufflehotelroof_station_djcenter_play" },
				{ sprite: pufflehotelroofDjSpeakerFrontStateStation, idle: pufflehotelroofDjSpeakerFrontState, key: "pufflehotelroof_station_djfront_play" },
				{ sprite: pufflehotelroofDjSpeakerBackStateStation, idle: pufflehotelroofDjSpeakerBackState, key: "pufflehotelroof_station_djback_play" }
			] },
			{ trigger: pufflehotelroofPoolArea, task: 2, clip: "splash", completeOnClip: true, once: true }
		]);

		trackCannonStatus(this, { sprite: pufflehotelroofCannonStatusStation, idle: pufflehotelroofCannonStatus });
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotelroofSleepChair02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofSleepChair01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofElevatorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofCannonBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofFeedChair01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofFeedChair02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofPlate01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofPlate02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofPlate01Btn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofPlate02Btn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofWaitingSeat01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroofWaitingSeat02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroofWaitingSeat03Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroofWaitingSeat04Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		pufflehotelroofDivingBoardBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofDjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotelroofQuestButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotelroofSleepChair02Btn.on("pointerover", () => {
			pufflehotelroofSleepChair02BtnUp.visible = false;
			pufflehotelroofSleepChair02BtnDownOver.visible = true;
		});

		pufflehotelroofSleepChair02Btn.on("pointerout", () => {
			pufflehotelroofSleepChair02BtnUp.visible = true;
			pufflehotelroofSleepChair02BtnDownOver.visible = false;
		});

		pufflehotelroofSleepChair01Btn.on("pointerover", () => {
			pufflehotelroofSleepChair01BtnUp.visible = false;
			pufflehotelroofSleepChair01BtnDownOver.visible = true;
		});

		pufflehotelroofSleepChair01Btn.on("pointerout", () => {
			pufflehotelroofSleepChair01BtnUp.visible = true;
			pufflehotelroofSleepChair01BtnDownOver.visible = false;
		});

		pufflehotelroofFeedChair01Btn.on("pointerover", () => {
			pufflehotelroofFeedChair01BtnUp.visible = false;
			pufflehotelroofFeedChair01BtnDownOver.visible = true;
		});

		pufflehotelroofFeedChair01Btn.on("pointerout", () => {
			pufflehotelroofFeedChair01BtnUp.visible = true;
			pufflehotelroofFeedChair01BtnDownOver.visible = false;
		});

		pufflehotelroofFeedChair02Btn.on("pointerover", () => {
			pufflehotelroofFeedChair02BtnUp.visible = false;
			pufflehotelroofFeedChair02BtnDownOver.visible = true;
		});

		pufflehotelroofFeedChair02Btn.on("pointerout", () => {
			pufflehotelroofFeedChair02BtnUp.visible = true;
			pufflehotelroofFeedChair02BtnDownOver.visible = false;
		});

		pufflehotelroofQuestButton.on("pointerover", () => {
			pufflehotelroofQuestButtonUp.visible = false;
			pufflehotelroofQuestButtonUp2.visible = false;
			pufflehotelroofQuestButtonDownOver.visible = true;
			pufflehotelroofQuestButtonDownOver2.visible = true;
		});

		pufflehotelroofQuestButton.on("pointerout", () => {
			pufflehotelroofQuestButtonUp.visible = true;
			pufflehotelroofQuestButtonUp2.visible = true;
			pufflehotelroofQuestButtonDownOver.visible = false;
			pufflehotelroofQuestButtonDownOver2.visible = false;
		});

		pufflehotelroofDivingBoardBtn.on("pointerover", () => {
			pufflehotelroofDivingBoardState.setFrame("DefineSprite_365/DefineSprite_365_0011");
		});

		pufflehotelroofDivingBoardBtn.on("pointerout", () => {
			pufflehotelroofDivingBoardState.setFrame("DefineSprite_365/DefineSprite_365_0001");
		});

		pufflehotelroofDjBtn.on("pointerover", () => {
			pufflehotelroofDjSpeakerBackState.setFrame("DefineSprite_322/DefineSprite_322_0011");
			pufflehotelroofDjCenterState.setFrame("DefineSprite_346/DefineSprite_346_0011");
			pufflehotelroofDjSpeakerFrontState.setFrame("DefineSprite_354/DefineSprite_354_0011");
		});

		pufflehotelroofDjBtn.on("pointerout", () => {
			pufflehotelroofDjSpeakerBackState.setFrame("DefineSprite_322/DefineSprite_322_0001");
			pufflehotelroofDjCenterState.setFrame("DefineSprite_346/DefineSprite_346_0001");
			pufflehotelroofDjSpeakerFrontState.setFrame("DefineSprite_354/DefineSprite_354_0001");
		});

		pufflehotelroofPlate01Btn.on("pointerdown", () => {
			orderFood(this, pufflehotelroofTable01539);
		});

		pufflehotelroofPlate02Btn.on("pointerdown", () => {
			orderFood(this, pufflehotelroofTable01542);
		});

		pufflehotelroofPlate01Btn2.on("pointerdown", () => {
			orderFood(this, pufflehotelroofTable02539);
		});

		pufflehotelroofPlate02Btn2.on("pointerdown", () => {
			orderFood(this, pufflehotelroofTable02542);
		});

		pufflehotelroofElevatorBtn.on("pointerover", () => {
			pufflehotelroofDoor.play("pufflehotelroof_door_animation_play");
			this.audioManager.play("pufflehotelroof_sound_375");
			pufflehotelroofInterior.play("pufflehotelroof_interior_animation_play");
		});

		pufflehotelroofElevatorBtn.on("pointerout", () => {
			pufflehotelroofDoor.play("pufflehotelroof_door_animation_2_play");
			this.audioManager.play("pufflehotelroof_sound_376");
			pufflehotelroofInterior.play("pufflehotelroof_interior_animation_2_play");
		});

		pufflehotelroofQuestButton.on("pointerup", () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});
		pufflehotelroofFeedChair01Btn.on("pointerup", () => {
			walkToPoint(this, 226, 370);
		});

		pufflehotelroofFeedChair02Btn.on("pointerup", () => {
			walkToPoint(this, 402, 370);
		});

		pufflehotelroofElevatorBtn.on("pointerup", () => {
			walkToPoint(this, 66, 550);
		});

		pufflehotelroofSleepChair01Btn.on("pointerup", () => {
			walkToPoint(this, 834, 306);
		});

		pufflehotelroofSleepChair02Btn.on("pointerup", () => {
			walkToPoint(this, 1068, 306);
		});

		pufflehotelroofWaitingSeat01Btn.on("pointerup", () => {
			walkToPoint(this, 182, 490);
		});

		pufflehotelroofWaitingSeat02Btn.on("pointerup", () => {
			walkToPoint(this, 260, 490);
		});

		pufflehotelroofWaitingSeat03Btn.on("pointerup", () => {
			walkToPoint(this, 330, 490);
		});

		pufflehotelroofWaitingSeat04Btn.on("pointerup", () => {
			walkToPoint(this, 410, 490);
		});

		pufflehotelroofCannonBtn.on("pointerup", () => {
			walkToPoint(this, 1410, 510);
		});

		pufflehotelroofDivingBoardBtn.on("pointerup", () => {
			walkToPoint(this, 680, 432);
		});

		pufflehotelroofDjBtn.on("pointerup", () => {
			walkToPoint(this, 1318, 692);
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_ROOF_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
