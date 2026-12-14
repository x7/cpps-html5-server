import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_PET_SHOP, SCENE_GAME_PUFFLE_LAUNCH, SCENE_GAME_PUFFLE_SCAPE, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_PARK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { startPuffleBounce, stopPuffleBounce } from "./petshopHelper";
import { PET_SHOP_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"petshop_sfx_DoorMiddleClose.mp3",
	"petshop_sfx_DoorMiddleOpen.mp3",
	"petshop_sfx_DoorPetClose.mp3",
	"petshop_sfx_DoorPetOpen.mp3",
	"petshop_sfx_DoorRightClose.mp3",
	"petshop_sfx_DoorRightOpen.mp3",
	"petshop_sfx_cannonend.mp3",
	"petshop_sfx_puffle_bounce.mp3",
	"petshop_sound_311.mp3",
	"petshop_sound_313.mp3",
	"petshop_sound_315.mp3",
	"petshop_sound_411.mp3",
	"petshop_sound_481.mp3",
	"petshop_sound_482.mp3",
	"petshop_sound_487.mp3",
	"petshop_sound_511.mp3",
	"petshop_sound_681.mp3"
];

export class PetShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PET_SHOP);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "petshop",
			paths: ["assets/world/rooms/petshop/petshop.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "petshop-hit-triggers",
			paths: ["assets/world/rooms/petshop/petshop-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "petshoppuffles",
			paths: ["assets/world/rooms/petshop/petshoppuffles.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "pet_shop_walking_trigger0002",
			"paths": ["assets/world/rooms/petshop/pet_shop_walking_trigger0002.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/petshop/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PET_SHOP_ROOM_MUSIC,
			"paths": ["assets/world/rooms/petshop/pet_shop_room_music.mp3"]
		});
	}

	createContent() {
		// petshopBackground286
		const petshopBackground286 = this.add.image(326.2, 100, "petshop", "DefineSprite_286");
		petshopBackground286.setOrigin(0, 0);

		// petshopRollerscapeButton
		const petshopRollerscapeButton = this.add.image(916, 83.9, "petshop", "Shape_317");
		petshopRollerscapeButton.setOrigin(0, 0);
		petshopRollerscapeButton.alpha = 0.001;

		// petshopRollerscapeButtonDownOverUp
		const petshopRollerscapeButtonDownOverUp = this.add.image(872, 20, "petshop", "DefineSprite_289");
		petshopRollerscapeButtonDownOverUp.setOrigin(0, 0);

		// petshopRollerscapeButtonUp
		const petshopRollerscapeButtonUp = this.add.image(934.5, 145.8667, "petshop", "DefineSprite_299");
		petshopRollerscapeButtonUp.setOrigin(0, 0);

		// petshopRollerscapeButtonDownOver
		const petshopRollerscapeButtonDownOver = this.add.sprite(924.494, 48.9521, "petshop", "DefineSprite_316/DefineSprite_316_0001");
		petshopRollerscapeButtonDownOver.setOrigin(0, 0);
		petshopRollerscapeButtonDownOver.visible = false;

		// petshopRollerscapeButtonDownOverUp2
		const petshopRollerscapeButtonDownOverUp2 = this.add.image(962.7, 74.5, "petshop", "DefineSprite_302");
		petshopRollerscapeButtonDownOverUp2.setOrigin(0, 0);

		// petshopPuffleCannonButton
		const petshopPuffleCannonButton = this.add.image(1092.6, 105.6, "petshop", "Shape_413");
		petshopPuffleCannonButton.setOrigin(0, 0);
		petshopPuffleCannonButton.alpha = 0.001;

		// petshopPuffleCannonButtonDownOverUp
		const petshopPuffleCannonButtonDownOverUp = this.add.image(1123.5, 132.4, "petshop", "DefineSprite_321");
		petshopPuffleCannonButtonDownOverUp.setOrigin(0, 0);

		// petshopPuffleCannonButtonUp
		const petshopPuffleCannonButtonUp = this.add.image(1123.3, 133.5, "petshop", "DefineSprite_324");
		petshopPuffleCannonButtonUp.setOrigin(0, 0);

		// petshopPuffleCannonButtonDownOver
		const petshopPuffleCannonButtonDownOver = this.add.sprite(1117.6, 9.5, "petshop", "DefineSprite_354/DefineSprite_354_0001");
		petshopPuffleCannonButtonDownOver.setOrigin(0, 0);
		petshopPuffleCannonButtonDownOver.visible = false;

		// petshopPuffleCannonButtonDownOverUp2
		const petshopPuffleCannonButtonDownOverUp2 = this.add.image(1096, 69.5, "petshop", "DefineSprite_327");
		petshopPuffleCannonButtonDownOverUp2.setOrigin(0, 0);

		// petshopPuffleCannonButtonUp2
		const petshopPuffleCannonButtonUp2 = this.add.image(1157.1, 201, "petshop", "DefineSprite_342");
		petshopPuffleCannonButtonUp2.setOrigin(0, 0);

		// petshopPuffleCannonButtonDownOver2
		const petshopPuffleCannonButtonDownOver2 = this.add.sprite(1090.3483, 42.0133, "petshop", "DefineSprite_412/DefineSprite_412_0001");
		petshopPuffleCannonButtonDownOver2.setOrigin(0, 0);
		petshopPuffleCannonButtonDownOver2.visible = false;

		// petshopPuffleCannonButtonDownOverUp3
		const petshopPuffleCannonButtonDownOverUp3 = this.add.image(1112, 69.5, "petshop", "DefineSprite_345");
		petshopPuffleCannonButtonDownOverUp3.setOrigin(0, 0);

		// petshopPlazaButton
		const petshopPlazaButton = this.add.image(641.5003, 99.8218, "petshop", "Shape_417");
		petshopPlazaButton.setOrigin(0, 0);
		petshopPlazaButton.scaleX = 1.9672;
		petshopPlazaButton.scaleY = 1.6943;
		petshopPlazaButton.alpha = 0.001;

		// petshopPlazaButtonUp
		const petshopPlazaButtonUp = this.add.image(648.9, 105.7, "petshop", "Shape_415");
		petshopPlazaButtonUp.setOrigin(0, 0);

		// petshopPlazaButtonDownOver
		const petshopPlazaButtonDownOver = this.add.image(648.9, 106.6, "petshop", "Shape_416");
		petshopPlazaButtonDownOver.setOrigin(0, 0);
		petshopPlazaButtonDownOver.visible = false;

		// petshopBackground420
		const petshopBackground420 = this.add.image(-21.5, -21.5, "petshop", "DefineSprite_420");
		petshopBackground420.setOrigin(0, 0);

		// petshopDoorParkButton
		const petshopDoorParkButton = this.add.image(1387.8, 174, "petshop", "Shape_432");
		petshopDoorParkButton.setOrigin(0, 0);
		petshopDoorParkButton.alpha = 0.001;

		// petshopDoorParkButtonUp
		const petshopDoorParkButtonUp = this.add.image(1391.5, 174.9, "petshop", "DefineSprite_422");
		petshopDoorParkButtonUp.setOrigin(0, 0);

		// petshopDoorParkButtonDownOver
		const petshopDoorParkButtonDownOver = this.add.image(1392.2, 175.7, "petshop", "DefineSprite_425");
		petshopDoorParkButtonDownOver.setOrigin(0, 0);
		petshopDoorParkButtonDownOver.visible = false;

		// petshopDoorParkButtonDownOver2
		const petshopDoorParkButtonDownOver2 = this.add.image(1450, 419, "petshop", "DefineSprite_430");
		petshopDoorParkButtonDownOver2.setOrigin(0, 0);
		petshopDoorParkButtonDownOver2.visible = false;

		// petshopDoorParkButtonUp2
		const petshopDoorParkButtonUp2 = this.add.image(1419.7, 307.7, "petshop", "Shape_423");
		petshopDoorParkButtonUp2.setOrigin(0, 0);

		// petshopDoorParkButtonDownOver3
		const petshopDoorParkButtonDownOver3 = this.add.image(1424, 294, "petshop", "Shape_431");
		petshopDoorParkButtonDownOver3.setOrigin(0, 0);
		petshopDoorParkButtonDownOver3.visible = false;

		// petshopBackground453
		const petshopBackground453 = this.add.image(-20, -21.5, "petshop", "DefineSprite_453");
		petshopBackground453.setOrigin(0, 0);

		// petshopSignExit
		const petshopSignExit = this.add.sprite(1429, 126.8, "petshop", "DefineSprite_460/DefineSprite_460_0001");
		petshopSignExit.setOrigin(0, 0);

		// petshopGoldberrymachine
		const petshopGoldberrymachine = this.add.image(477.9, 17.9, "petshop", "petshop_goldberrymachine_idle_0001");
		petshopGoldberrymachine.setOrigin(0, 0);

		// petshopGoldberrymachine2
		const petshopGoldberrymachine2 = this.add.sprite(571.1, 30.1, "petshop", "petshop_goldberrymachine_2_idle_0001");
		petshopGoldberrymachine2.setOrigin(0, 0);

		// petshopGoldberrymachine3
		const petshopGoldberrymachine3 = this.add.sprite(579.3, 30.9, "petshop", "petshop_goldberrymachine_3_idle_0001");
		petshopGoldberrymachine3.setOrigin(0, 0);

		// petshopGoldberrymachine4
		const petshopGoldberrymachine4 = this.add.sprite(587.3, 32.9, "petshop", "petshop_goldberrymachine_4_idle_0001");
		petshopGoldberrymachine4.setOrigin(0, 0);

		// petshopGoldberrymachine5
		const petshopGoldberrymachine5 = this.add.sprite(594.9, 35.5, "petshop", "petshop_goldberrymachine_5_idle_0001");
		petshopGoldberrymachine5.setOrigin(0, 0);

		// petshopGoldberrymachine6
		const petshopGoldberrymachine6 = this.add.sprite(601.7, 39.3, "petshop", "petshop_goldberrymachine_6_idle_0001");
		petshopGoldberrymachine6.setOrigin(0, 0);

		// petshopGoldberrymachine7
		const petshopGoldberrymachine7 = this.add.sprite(608.3, 44.1, "petshop", "petshop_goldberrymachine_7_idle_0001");
		petshopGoldberrymachine7.setOrigin(0, 0);

		// petshopGoldberrymachine8
		const petshopGoldberrymachine8 = this.add.sprite(614.1, 49.9, "petshop", "petshop_goldberrymachine_8_idle_0001");
		petshopGoldberrymachine8.setOrigin(0, 0);

		// petshopGoldberrymachine9
		const petshopGoldberrymachine9 = this.add.sprite(618.9, 56.3, "petshop", "petshop_goldberrymachine_9_idle_0001");
		petshopGoldberrymachine9.setOrigin(0, 0);

		// petshopGoldberrymachine10
		const petshopGoldberrymachine10 = this.add.sprite(622.5, 63.5, "petshop", "petshop_goldberrymachine_10_idle_0001");
		petshopGoldberrymachine10.setOrigin(0, 0);

		// petshopGoldberrymachine11
		const petshopGoldberrymachine11 = this.add.sprite(625.3, 71.1, "petshop", "petshop_goldberrymachine_11_idle_0001");
		petshopGoldberrymachine11.setOrigin(0, 0);

		// petshopGoldberrymachine12
		const petshopGoldberrymachine12 = this.add.sprite(627.1, 79.1, "petshop", "petshop_goldberrymachine_12_idle_0001");
		petshopGoldberrymachine12.setOrigin(0, 0);

		// petshopGoldberrymachine13
		const petshopGoldberrymachine13 = this.add.sprite(627.7, 87.1, "petshop", "petshop_goldberrymachine_13_idle_0001");
		petshopGoldberrymachine13.setOrigin(0, 0);

		// petshopGoldberrymachine14
		const petshopGoldberrymachine14 = this.add.sprite(627.1, 95.1, "petshop", "petshop_goldberrymachine_14_idle_0001");
		petshopGoldberrymachine14.setOrigin(0, 0);

		// petshopGoldberrymachine15
		const petshopGoldberrymachine15 = this.add.sprite(625.3, 102.9, "petshop", "petshop_goldberrymachine_15_idle_0001");
		petshopGoldberrymachine15.setOrigin(0, 0);

		// petshopGoldberrymachine16
		const petshopGoldberrymachine16 = this.add.sprite(622.3, 110.5, "petshop", "petshop_goldberrymachine_16_idle_0001");
		petshopGoldberrymachine16.setOrigin(0, 0);

		// petshopGoldberrymachine17
		const petshopGoldberrymachine17 = this.add.sprite(618.3, 117.7, "petshop", "petshop_goldberrymachine_17_idle_0001");
		petshopGoldberrymachine17.setOrigin(0, 0);

		// petshopGoldberrymachine18
		const petshopGoldberrymachine18 = this.add.sprite(613.5, 124.1, "petshop", "petshop_goldberrymachine_18_idle_0001");
		petshopGoldberrymachine18.setOrigin(0, 0);

		// petshopGoldberrymachine19
		const petshopGoldberrymachine19 = this.add.sprite(607.7, 129.7, "petshop", "petshop_goldberrymachine_19_idle_0001");
		petshopGoldberrymachine19.setOrigin(0, 0);

		// petshopGoldberrymachine20
		const petshopGoldberrymachine20 = this.add.sprite(601.1, 134.3, "petshop", "petshop_goldberrymachine_20_idle_0001");
		petshopGoldberrymachine20.setOrigin(0, 0);

		// petshopGoldberrymachine21
		const petshopGoldberrymachine21 = this.add.sprite(594.1, 138.3, "petshop", "petshop_goldberrymachine_21_idle_0001");
		petshopGoldberrymachine21.setOrigin(0, 0);

		// petshopGoldberrymachine22
		const petshopGoldberrymachine22 = this.add.sprite(586.7, 141.5, "petshop", "petshop_goldberrymachine_22_idle_0001");
		petshopGoldberrymachine22.setOrigin(0, 0);

		// petshopGoldberrymachine23
		const petshopGoldberrymachine23 = this.add.sprite(578.9, 143.3, "petshop", "petshop_goldberrymachine_23_idle_0001");
		petshopGoldberrymachine23.setOrigin(0, 0);

		// petshopGoldberrymachine24
		const petshopGoldberrymachine24 = this.add.sprite(570.9, 144.1, "petshop", "petshop_goldberrymachine_24_idle_0001");
		petshopGoldberrymachine24.setOrigin(0, 0);

		// petshopGoldberrymachine25
		const petshopGoldberrymachine25 = this.add.sprite(562.9, 144.1, "petshop", "petshop_goldberrymachine_25_idle_0001");
		petshopGoldberrymachine25.setOrigin(0, 0);

		// petshopGoldberrymachine26
		const petshopGoldberrymachine26 = this.add.sprite(554.9, 142.5, "petshop", "petshop_goldberrymachine_26_idle_0001");
		petshopGoldberrymachine26.setOrigin(0, 0);

		// petshopGoldberrymachine27
		const petshopGoldberrymachine27 = this.add.sprite(547.3, 139.9, "petshop", "petshop_goldberrymachine_27_idle_0001");
		petshopGoldberrymachine27.setOrigin(0, 0);

		// petshopGoldberrymachine28
		const petshopGoldberrymachine28 = this.add.sprite(540.1, 136.1, "petshop", "petshop_goldberrymachine_28_idle_0001");
		petshopGoldberrymachine28.setOrigin(0, 0);

		// petshopGoldberrymachine29
		const petshopGoldberrymachine29 = this.add.sprite(533.5, 131.5, "petshop", "petshop_goldberrymachine_29_idle_0001");
		petshopGoldberrymachine29.setOrigin(0, 0);

		// petshopGoldberrymachine30
		const petshopGoldberrymachine30 = this.add.sprite(527.7, 125.7, "petshop", "petshop_goldberrymachine_30_idle_0001");
		petshopGoldberrymachine30.setOrigin(0, 0);

		// petshopGoldberrymachine31
		const petshopGoldberrymachine31 = this.add.sprite(522.9, 119.3, "petshop", "petshop_goldberrymachine_31_idle_0001");
		petshopGoldberrymachine31.setOrigin(0, 0);

		// petshopGoldberrymachine32
		const petshopGoldberrymachine32 = this.add.sprite(519.1, 112.1, "petshop", "petshop_goldberrymachine_32_idle_0001");
		petshopGoldberrymachine32.setOrigin(0, 0);

		// petshopGoldberrymachine33
		const petshopGoldberrymachine33 = this.add.sprite(516.1, 104.3, "petshop", "petshop_goldberrymachine_33_idle_0001");
		petshopGoldberrymachine33.setOrigin(0, 0);

		// petshopGoldberrymachine34
		const petshopGoldberrymachine34 = this.add.sprite(514.3, 96.3, "petshop", "petshop_goldberrymachine_34_idle_0001");
		petshopGoldberrymachine34.setOrigin(0, 0);

		// petshopGoldberrymachine35
		const petshopGoldberrymachine35 = this.add.sprite(513.7, 88.3, "petshop", "petshop_goldberrymachine_35_idle_0001");
		petshopGoldberrymachine35.setOrigin(0, 0);

		// petshopGoldberrymachine36
		const petshopGoldberrymachine36 = this.add.sprite(514.1, 80.5, "petshop", "petshop_goldberrymachine_36_idle_0001");
		petshopGoldberrymachine36.setOrigin(0, 0);

		// petshopGoldberrymachine37
		const petshopGoldberrymachine37 = this.add.sprite(515.7, 72.7, "petshop", "petshop_goldberrymachine_37_idle_0001");
		petshopGoldberrymachine37.setOrigin(0, 0);

		// petshopGoldberrymachine38
		const petshopGoldberrymachine38 = this.add.sprite(518.3, 64.9, "petshop", "petshop_goldberrymachine_38_idle_0001");
		petshopGoldberrymachine38.setOrigin(0, 0);

		// petshopGoldberrymachine39
		const petshopGoldberrymachine39 = this.add.sprite(522.3, 57.7, "petshop", "petshop_goldberrymachine_39_idle_0001");
		petshopGoldberrymachine39.setOrigin(0, 0);

		// petshopGoldberrymachine40
		const petshopGoldberrymachine40 = this.add.sprite(527.1, 51.1, "petshop", "petshop_goldberrymachine_40_idle_0001");
		petshopGoldberrymachine40.setOrigin(0, 0);

		// petshopGoldberrymachine41
		const petshopGoldberrymachine41 = this.add.sprite(532.7, 45.3, "petshop", "petshop_goldberrymachine_41_idle_0001");
		petshopGoldberrymachine41.setOrigin(0, 0);

		// petshopGoldberrymachine42
		const petshopGoldberrymachine42 = this.add.sprite(539.3, 40.3, "petshop", "petshop_goldberrymachine_42_idle_0001");
		petshopGoldberrymachine42.setOrigin(0, 0);

		// petshopGoldberrymachine43
		const petshopGoldberrymachine43 = this.add.sprite(546.5, 36.1, "petshop", "petshop_goldberrymachine_43_idle_0001");
		petshopGoldberrymachine43.setOrigin(0, 0);

		// petshopGoldberrymachine44
		const petshopGoldberrymachine44 = this.add.sprite(554.5, 32.9, "petshop", "petshop_goldberrymachine_44_idle_0001");
		petshopGoldberrymachine44.setOrigin(0, 0);

		// petshopGoldberrymachine45
		const petshopGoldberrymachine45 = this.add.sprite(562.7, 30.9, "petshop", "petshop_goldberrymachine_45_idle_0001");
		petshopGoldberrymachine45.setOrigin(0, 0);

		// petshopGoldberrymachine46
		const petshopGoldberrymachine46 = this.add.image(508.7, 38.2, "petshop", "petshop_goldberrymachine_46_idle_0001");
		petshopGoldberrymachine46.setOrigin(0, 0);

		// petshopGoldberrymachine47
		const petshopGoldberrymachine47 = this.add.sprite(518.1012, 32.6012, "petshop", "petshop_goldberrymachine_47_idle_0001");
		petshopGoldberrymachine47.setOrigin(0, 0);

		// petshopGoldberrymachine48
		const petshopGoldberrymachine48 = this.add.sprite(518.5012, 37.6012, "petshop", "petshop_goldberrymachine_48_idle_0001");
		petshopGoldberrymachine48.setOrigin(0, 0);

		// petshopGoldberrymachine49
		const petshopGoldberrymachine49 = this.add.sprite(555.0509, 37.3509, "petshop", "petshop_goldberrymachine_49_idle_0001");
		petshopGoldberrymachine49.setOrigin(0, 0);

		// petshopBackground490
		const petshopBackground490 = this.add.image(140.7, -21.5, "petshop", "DefineSprite_490");
		petshopBackground490.setOrigin(0, 0);

		// petshopBackground496
		const petshopBackground496 = this.add.image(407, 270.8, "petshop", "DefineSprite_496");
		petshopBackground496.setOrigin(0, 0);

		// petshopBackground503
		const petshopBackground503 = this.add.sprite(-161.5, 391, "petshop", "DefineSprite_503/DefineSprite_503_0001");
		petshopBackground503.setOrigin(0, 0);

		// petshopGoldBerryBtn
		const petshopGoldBerryBtn = this.add.image(440.9, 18, "petshop", "Shape_507");
		petshopGoldBerryBtn.setOrigin(0, 0);
		petshopGoldBerryBtn.alpha = 0.001;

		// petshopGoldBerryBtnUp
		const petshopGoldBerryBtnUp = this.add.image(407, -662.1, "petshop", "DefineSprite_506");
		petshopGoldBerryBtnUp.setOrigin(0, 0);

		// petshopGoldBerryBtnDownOver
		const petshopGoldBerryBtnDownOver = this.add.image(407, 17.9, "petshop", "DefineSprite_506");
		petshopGoldBerryBtnDownOver.setOrigin(0, 0);
		petshopGoldBerryBtnDownOver.visible = false;

		// petshopSpout
		const petshopSpout = this.add.sprite(411.8, 219, "petshop", "DefineSprite_513/DefineSprite_513_0001");
		petshopSpout.setOrigin(0, 0);

		// petshopHousePuffles
		const petshopHousePuffles = this.add.image(185.28, 179.4, "petshop", "petshop_house_puffles_idle_0001");
		petshopHousePuffles.setOrigin(0, 0);

		// petshopPuffleWhite
		const petshopPuffleWhite = this.add.sprite(351.5, 253.5, "petshoppuffles", "petshoppuffles/white/white0001");
		petshopPuffleWhite.setOrigin(0, 0);

		// petshopPuffleWhiteEyes
		const petshopPuffleWhiteEyes = this.add.sprite(356.5, 267.5, "petshoppuffles", "petshoppuffles/white_eyes/white_eyes0001");
		petshopPuffleWhiteEyes.setOrigin(0, 0);

		// petshopHouseWindow
		const petshopHouseWindow = this.add.image(393.5, 183.5, "petshoppuffles", "petshoppuffles/static_116/static_1160001");
		petshopHouseWindow.setOrigin(0, 0);

		// petshopPufflePurple
		const petshopPufflePurple = this.add.sprite(248.5, 203.5, "petshoppuffles", "petshoppuffles/purple/purple0001");
		petshopPufflePurple.setOrigin(0, 0);

		// petshopPufflePurpleEyes
		const petshopPufflePurpleEyes = this.add.sprite(267.5, 269.5, "petshoppuffles", "petshoppuffles/purple_eyes/purple_eyes0001");
		petshopPufflePurpleEyes.setOrigin(0, 0);

		// petshopPuffleYellow
		const petshopPuffleYellow = this.add.sprite(313.5, 262.0, "petshoppuffles", "petshoppuffles/yellow/yellow0001");
		petshopPuffleYellow.setOrigin(0, 0);

		// petshopPuffleYellowEyes
		const petshopPuffleYellowEyes = this.add.sprite(334.5, 328.0, "petshoppuffles", "petshoppuffles/yellow_eyes/yellow_eyes0001");
		petshopPuffleYellowEyes.setOrigin(0, 0);

		// petshopPuffleBrown
		const petshopPuffleBrown = this.add.sprite(257.5, 264.0, "petshoppuffles", "petshoppuffles/brown/brown0001");
		petshopPuffleBrown.setOrigin(0, 0);

		// petshopPuffleBrownEyes
		const petshopPuffleBrownEyes = this.add.sprite(278.5, 330.0, "petshoppuffles", "petshoppuffles/brown_eyes/brown_eyes0001");
		petshopPuffleBrownEyes.setOrigin(0, 0);

		// petshopPuffleGreen
		const petshopPuffleGreen = this.add.sprite(193.5, 276.5, "petshoppuffles", "petshoppuffles/green/green0001");
		petshopPuffleGreen.setOrigin(0, 0);

		// petshopPuffleGreenEyes
		const petshopPuffleGreenEyes = this.add.sprite(212.5, 342.5, "petshoppuffles", "petshoppuffles/green_eyes/green_eyes0001");
		petshopPuffleGreenEyes.setOrigin(0, 0);

		// petshopPuffleBluedog
		const petshopPuffleBluedog = this.add.sprite(235.0, 292.0, "petshoppuffles", "petshoppuffles/bluedog/bluedog0001");
		petshopPuffleBluedog.setOrigin(0, 0);

		// petshopPuffleBluedogEyes
		const petshopPuffleBluedogEyes = this.add.sprite(242.0, 357.0, "petshoppuffles", "petshoppuffles/bluedog_eyes/bluedog_eyes0001");
		petshopPuffleBluedogEyes.setOrigin(0, 0);

		// petshopPuffleBlue
		const petshopPuffleBlue = this.add.sprite(194.5, 332.5, "petshoppuffles", "petshoppuffles/blue/blue0001");
		petshopPuffleBlue.setOrigin(0, 0);

		// petshopPuffleBlueEyes
		const petshopPuffleBlueEyes = this.add.sprite(215.5, 398.5, "petshoppuffles", "petshoppuffles/blue_eyes/blue_eyes0001");
		petshopPuffleBlueEyes.setOrigin(0, 0);

		// petshopPuffleOrangecat
		const petshopPuffleOrangecat = this.add.sprite(298.5, 301.0, "petshoppuffles", "petshoppuffles/orangecat/orangecat0001");
		petshopPuffleOrangecat.setOrigin(0, 0);

		// petshopPuffleOrangecatEyes
		const petshopPuffleOrangecatEyes = this.add.sprite(303.5, 367.0, "petshoppuffles", "petshoppuffles/orangecat_eyes/orangecat_eyes0001");
		petshopPuffleOrangecatEyes.setOrigin(0, 0);

		// petshopPuffleRed
		const petshopPuffleRed = this.add.sprite(345.0, 297.5, "petshoppuffles", "petshoppuffles/red/red0001");
		petshopPuffleRed.setOrigin(0, 0);

		// petshopPuffleRedEyes
		const petshopPuffleRedEyes = this.add.sprite(364.0, 363.5, "petshoppuffles", "petshoppuffles/red_eyes/red_eyes0001");
		petshopPuffleRedEyes.setOrigin(0, 0);

		// petshopHouseLight
		const petshopHouseLight = this.add.sprite(-270.0, 189.5, "petshoppuffles", "petshoppuffles/houseLight/houseLight0001");
		petshopHouseLight.setOrigin(0, 0);

		// petshopBackground619
		const petshopBackground619 = this.add.image(-21.5, -21.5, "petshop", "DefineSprite_619");
		petshopBackground619.setOrigin(0, 0);

		// petshopBackground621
		const petshopBackground621 = this.add.image(174.7, 396.8, "petshop", "DefineSprite_621");
		petshopBackground621.setOrigin(0, 0);

		// petshopSignAdopt
		const petshopSignAdopt = this.add.sprite(225.6, 81.9, "petshop", "DefineSprite_629/DefineSprite_629_0001");
		petshopSignAdopt.setOrigin(0, 0);

		// petshopPuffleOrange
		const petshopPuffleOrange = this.add.sprite(302.5, 93.0, "petshoppuffles", "petshoppuffles/orange/orange0001");
		petshopPuffleOrange.setOrigin(0, 0);

		// petshopPufflePink
		const petshopPufflePink = this.add.sprite(219.5, 109.5, "petshoppuffles", "petshoppuffles/pink/pink0001");
		petshopPufflePink.setOrigin(0, 0);

		// petshopPufflePinkEyes
		const petshopPufflePinkEyes = this.add.sprite(247.5, 175.5, "petshoppuffles", "petshoppuffles/pink_eyes/pink_eyes0001");
		petshopPufflePinkEyes.setOrigin(0, 0);

		// petshopBlack
		const petshopBlack = this.add.image(386.4, 132.7, "petshop", "petshop_black_idle_0001");
		petshopBlack.setOrigin(0, 0);

		// petshopBlack2
		const petshopBlack2 = this.add.sprite(396.7, 153.5, "petshop", "petshop_black_2_idle_0001");
		petshopBlack2.setOrigin(0, 0);

		// petshopBackground650
		const petshopBackground650 = this.add.image(404, 503.5, "petshop", "DefineSprite_650");
		petshopBackground650.setOrigin(0, 0);

		// petshopRugPuffles
		const petshopRugPuffles = this.add.sprite(539.4, 570.1, "petshop", "DefineSprite_675/DefineSprite_675_0001");
		petshopRugPuffles.setOrigin(0, 0);

		// petshopFlyingBerry
		const petshopFlyingBerry = this.add.sprite(-49.8, 208.7, "petshop", "DefineSprite_682/DefineSprite_682_0001");
		petshopFlyingBerry.setOrigin(0, 0);

		// petshop685
		const petshop685 = this.add.image(1389.4095, 549.2152, "petshop", "DefineSprite_685");
		petshop685.setOrigin(0, 0);
		petshop685.scaleX = 1.0577;
		petshop685.scaleY = 1.019;
		petshop685.angle = -2.4275;
		petshop685.setDepth(287698);

		// petshop687
		const petshop687 = this.add.image(1479.6292, 505.2696, "petshop", "DefineSprite_687");
		petshop687.setOrigin(0, 0);
		petshop687.scaleX = 1.0827;
		petshop687.scaleY = 1.0316;
		petshop687.angle = 3.0221;
		petshop687.setDepth(255742);

		// petshop6872
		const petshop6872 = this.add.image(1369.8506, 577.7812, "petshop", "DefineSprite_687");
		petshop6872.setOrigin(0, 0);
		petshop6872.scaleX = 1.0815;
		petshop6872.scaleY = 1.0305;
		petshop6872.angle = -5.6745;
		petshop6872.setDepth(291688);

		// petshop689
		const petshop689 = this.add.image(1118.2, 384.2, "petshop", "DefineSprite_689");
		petshop689.setOrigin(0, 0);
		petshop689.setDepth(232606);

		// petshop693
		const petshop693 = this.add.image(1114, 456.7, "petshop", "DefineSprite_693");
		petshop693.setOrigin(0, 0);
		petshop693.setDepth(256606);

		// petshop692
		const petshop692 = this.add.image(1308.1099, 443.5459, "petshop", "DefineSprite_692");
		petshop692.setOrigin(0, 0);
		petshop692.scaleX = 1.0493;
		petshop692.scaleY = 1.0226;
		petshop692.angle = -2.0021;
		petshop692.setDepth(231657);

		// petshop6922
		const petshop6922 = this.add.image(1331.1, 438.2, "petshop", "DefineSprite_692");
		petshop6922.setOrigin(0, 0);
		petshop6922.scaleX = 1.05;
		petshop6922.scaleY = 1.0233;
		petshop6922.setDepth(229668);

		// petshop6923
		const petshop6923 = this.add.image(1352.9823, 431.9466, "petshop", "DefineSprite_692");
		petshop6923.setOrigin(0, 0);
		petshop6923.scaleX = 1.0498;
		petshop6923.scaleY = 1.0231;
		petshop6923.angle = 2.5086;
		petshop6923.setDepth(226679);

		// petshop6924
		const petshop6924 = this.add.image(1373.0403, 424.1684, "petshop", "DefineSprite_692");
		petshop6924.setOrigin(0, 0);
		petshop6924.scaleX = 1.0499;
		petshop6924.scaleY = 1.0232;
		petshop6924.angle = 1.2556;
		petshop6924.setDepth(222689);

		// petshop6925
		const petshop6925 = this.add.image(1409.8844, 523.7614, "petshop", "DefineSprite_692");
		petshop6925.setOrigin(0, 0);
		petshop6925.scaleX = 1.0491;
		petshop6925.scaleY = 1.0224;
		petshop6925.angle = 0.5128;
		petshop6925.setDepth(271708);

		// petshop6926
		const petshop6926 = this.add.image(1433.6982, 515.2275, "petshop", "DefineSprite_692");
		petshop6926.setOrigin(0, 0);
		petshop6926.scaleX = 1.0491;
		petshop6926.scaleY = 1.0224;
		petshop6926.angle = 0.8374;
		petshop6926.setDepth(267719);

		// petshop6927
		const petshop6927 = this.add.image(1458.1507, 506.5547, "petshop", "DefineSprite_692");
		petshop6927.setOrigin(0, 0);
		petshop6927.scaleX = 1.049;
		petshop6927.scaleY = 1.0223;
		petshop6927.angle = 1.5561;
		petshop6927.setDepth(263731);

		// petshop695
		const petshop695 = this.add.image(1349.1, 491.5, "petshop", "DefineSprite_695");
		petshop695.setOrigin(0, 0);
		petshop695.setDepth(307712);

		// petshop700
		const petshop700 = this.add.image(1218.5, 472.1, "petshop", "DefineSprite_700");
		petshop700.setOrigin(0, 0);
		petshop700.setDepth(341659);

		// petshop702
		const petshop702 = this.add.image(1245.5, 420.5, "petshop", "DefineSprite_702");
		petshop702.setOrigin(0, 0);
		petshop702.setDepth(262657);

		// petshop704
		const petshop704 = this.add.image(1181.5, 690.5, "petshop", "DefineSprite_704");
		petshop704.setOrigin(0, 0);
		petshop704.setDepth(451659);

		// petshopBook
		const petshopBook = this.add.image(195.8, 424, "petshop", "Shape_721");
		petshopBook.setOrigin(0, 0);
		petshopBook.alpha = 0.001;
		petshopBook.setDepth(273128);

		// petshopBookUp
		const petshopBookUp = this.add.image(166, 427.3, "petshop", "DefineSprite_712");
		petshopBookUp.setOrigin(0, 0);
		petshopBookUp.setDepth(273128);

		// petshopBookDownOver
		const petshopBookDownOver = this.add.sprite(157.8211, 427.0649, "petshop", "DefineSprite_720/DefineSprite_720_0001");
		petshopBookDownOver.setOrigin(0, 0);
		petshopBookDownOver.visible = false;
		petshopBookDownOver.setDepth(273128);

		// petshop725
		const petshop725 = this.add.image(941.8, 812.7, "petshop", "DefineSprite_725");
		petshop725.setOrigin(0, 0);
		petshop725.setDepth(417511);

		// petshop727
		const petshop727 = this.add.image(913, 740.4, "petshop", "DefineSprite_727");
		petshop727.setOrigin(0, 0);
		petshop727.setDepth(381488);

		// petshop729
		const petshop729 = this.add.image(427.7, 368.7, "petshop", "DefineSprite_729");
		petshop729.setOrigin(0, 0);
		petshop729.setDepth(213234);

		// petshop731
		const petshop731 = this.add.image(856, 367.7, "petshop", "DefineSprite_731");
		petshop731.setOrigin(0, 0);
		petshop731.setDepth(203449);

		// petshop733
		const petshop733 = this.add.image(890.8, 409.2, "petshop", "DefineSprite_733");
		petshop733.setOrigin(0, 0);
		petshop733.setDepth(218467);

		// petshopHotelBtn
		const petshopHotelBtn = this.add.image(-184, 198, "petshop", "Shape_738");
		petshopHotelBtn.setOrigin(0, 0);
		petshopHotelBtn.alpha = 0.001;
		petshopHotelBtn.setDepth(285096);

		// petshopHotelBtnUp
		const petshopHotelBtnUp = this.add.image(5.4, 374.4, "petshop", "DefineSprite_735");
		petshopHotelBtnUp.setOrigin(0, 0);
		petshopHotelBtnUp.setDepth(285096);

		// petshopHotelBtnDownOver
		const petshopHotelBtnDownOver = this.add.image(5.6, 358.6, "petshop", "DefineSprite_737");
		petshopHotelBtnDownOver.setOrigin(0, 0);
		petshopHotelBtnDownOver.visible = false;
		petshopHotelBtnDownOver.setDepth(285096);

		// petshopHotelEntrance743
		const petshopHotelEntrance743 = this.add.image(-196.7, 193.8, "petshop", "DefineSprite_743");
		petshopHotelEntrance743.setOrigin(0, 0);
		petshopHotelEntrance743.setDepth(285096);

		// petshop746
		const petshop746 = this.add.image(181, 482.6, "petshop", "DefineSprite_746");
		petshop746.setOrigin(0, 0);
		petshop746.setDepth(293121);

		// petshop748
		const petshop748 = this.add.image(180.1, 625.5, "petshop", "DefineSprite_748");
		petshop748.setOrigin(0, 0);
		petshop748.setDepth(328110);

		// petshop750
		const petshop750 = this.add.image(194.5, 768.7, "petshop", "DefineSprite_750");
		petshop750.setOrigin(0, 0);
		petshop750.setDepth(401159);

		// petshop752
		const petshop752 = this.add.image(472.3, 743.4, "petshop", "DefineSprite_752");
		petshop752.setOrigin(0, 0);
		petshop752.setDepth(395275);

		// petshop754
		const petshop754 = this.add.image(518.5, 753.4, "petshop", "DefineSprite_754");
		petshop754.setOrigin(0, 0);
		petshop754.setDepth(416286);

		// petshopForeground
		const petshopForeground = this.add.image(-136.6, -41.6, "petshop", "DefineSprite_760");
		petshopForeground.setOrigin(0, 0);
		petshopForeground.setDepth(900001);

		// petshopPuffleDirector
		const petshopPuffleDirector = this.add.image(-101, -1, "petshop", "petshop_puffle_director_idle_0001");
		petshopPuffleDirector.setOrigin(0, 0);

		// petshopAdoptButton
		const petshopAdoptButton = this.add.image(185.2, 66.8, "petshop", "Shape_763");
		petshopAdoptButton.setOrigin(0, 0);
		petshopAdoptButton.alpha = 0.001;

		// petshopClipBoardButton
		const petshopClipBoardButton = this.add.image(1365.8, 818.3, "petshop", "Shape_417");
		petshopClipBoardButton.setOrigin(0, 0);
		petshopClipBoardButton.alpha = 0.001;
		petshopClipBoardButton.setDepth(950000);

		// petshopClipBoardButtonUp
		const petshopClipBoardButtonUp = this.add.image(1372.5, 830.4, "petshop", "Shape_765");
		petshopClipBoardButtonUp.setOrigin(0, 0);
		petshopClipBoardButtonUp.setDepth(950000);

		// petshopClipBoardButtonDownOver
		const petshopClipBoardButtonDownOver = this.add.image(1367.4, 826.2, "petshop", "Shape_768");
		petshopClipBoardButtonDownOver.setOrigin(0, 0);
		petshopClipBoardButtonDownOver.visible = false;
		petshopClipBoardButtonDownOver.setDepth(950000);

		// petshopClipBoardButtonUp2
		const petshopClipBoardButtonUp2 = this.add.image(1375.9995, 834.0008, "petshop", "DefineSprite_767");
		petshopClipBoardButtonUp2.setOrigin(0, 0);
		petshopClipBoardButtonUp2.angle = -0.0009;
		petshopClipBoardButtonUp2.setDepth(950000);

		// petshopClipBoardButtonDownOver2
		const petshopClipBoardButtonDownOver2 = this.add.image(1369.5925, 832.425, "petshop", "DefineSprite_767");
		petshopClipBoardButtonDownOver2.setOrigin(0, 0);
		petshopClipBoardButtonDownOver2.scaleX = 1.1;
		petshopClipBoardButtonDownOver2.scaleY = 1.1;
		petshopClipBoardButtonDownOver2.angle = -2.0001;
		petshopClipBoardButtonDownOver2.visible = false;
		petshopClipBoardButtonDownOver2.setDepth(950000);

		// petshopCatalogueButton
		const petshopCatalogueButton = this.add.image(1329.1, 682, "petshop", "Shape_771");
		petshopCatalogueButton.setOrigin(0, 0);
		petshopCatalogueButton.alpha = 0.001;
		petshopCatalogueButton.setDepth(950000);

		// petshopCatalogueButtonDownOver
		const petshopCatalogueButtonDownOver = this.add.image(1329.1, 682, "petshop", "Shape_771");
		petshopCatalogueButtonDownOver.setOrigin(0, 0);
		petshopCatalogueButtonDownOver.visible = false;
		petshopCatalogueButtonDownOver.setDepth(950000);

		// petshopCatalogueButtonUp
		const petshopCatalogueButtonUp = this.add.image(1370, 682, "petshop", "Shape_770");
		petshopCatalogueButtonUp.setOrigin(0, 0);
		petshopCatalogueButtonUp.setDepth(950000);

		// petshopBlock
		const petshopBlock = this.add.sprite(0, 0, "petshop", "DefineSprite_790/DefineSprite_790_0001");
		petshopBlock.setOrigin(0, 0);
		petshopBlock.visible = false;

		// petshopPlazaTrigger
		const petshopPlazaTrigger = this.add.image(590, 260, "petshop", "DefineSprite_792");
		petshopPlazaTrigger.setOrigin(0, 0);
		petshopPlazaTrigger.visible = false;

		// petshopParkTrigger
		const petshopParkTrigger = this.add.image(1298, 456, "petshop", "DefineSprite_794");
		petshopParkTrigger.setOrigin(0, 0);
		petshopParkTrigger.visible = false;

		// petshopCannonTrigger
		const petshopCannonTrigger = this.add.image(1068, 372, "petshop", "DefineSprite_796");
		petshopCannonTrigger.setOrigin(0, 0);
		petshopCannonTrigger.visible = false;

		// petshopAdoptTrigger
		const petshopAdoptTrigger = this.add.image(351, 450, "petshop-hit-triggers", "petshopAdoptTrigger");
		petshopAdoptTrigger.visible = false;

		// petshopHotel
		const petshopHotel = this.add.image(-20, 599.4, "petshop", "DefineSprite_800");
		petshopHotel.setOrigin(0, 0);
		petshopHotel.visible = false;

		// petshopPufflescapeTrigger
		const petshopPufflescapeTrigger = this.add.image(900, 313.1, "petshop", "DefineSprite_802");
		petshopPufflescapeTrigger.setOrigin(0, 0);
		petshopPufflescapeTrigger.visible = false;

		// petshopGoldBerry
		const petshopGoldBerry = this.add.image(562, 418, "petshop", "DefineSprite_804");
		petshopGoldBerry.setOrigin(0, 0);
		petshopGoldBerry.visible = false;

		// petshopDefinesprite272Az01Puffles
		const petshopDefinesprite272Az01Puffles = this.add.image(-60, -88.1, "petshop", "DefineSprite_272_AZ_01_Puffles/DefineSprite_272_AZ_01_Puffles_0001");
		petshopDefinesprite272Az01Puffles.setOrigin(0, 0);

		// petshopDefinesprite239Az02Puffles
		const petshopDefinesprite239Az02Puffles = this.add.image(-90.7, -86.6, "petshop", "DefineSprite_239_AZ_02_Puffles/DefineSprite_239_AZ_02_Puffles_0001");
		petshopDefinesprite239Az02Puffles.setOrigin(0, 0);

		// petshopDefinesprite191Az03Puffles
		const petshopDefinesprite191Az03Puffles = this.add.image(-60, -60, "petshop", "DefineSprite_191_AZ_03_Puffles/DefineSprite_191_AZ_03_Puffles_0001");
		petshopDefinesprite191Az03Puffles.setOrigin(0, 0);
		petshopDefinesprite191Az03Puffles.setDepth(900001);

		// petshopDefinesprite125Az04Puffles
		const petshopDefinesprite125Az04Puffles = this.add.image(-60, -122.3, "petshop", "DefineSprite_125_AZ_04_Puffles/DefineSprite_125_AZ_04_Puffles_0001");
		petshopDefinesprite125Az04Puffles.setOrigin(0, 0);
		petshopDefinesprite125Az04Puffles.setDepth(900001);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_rollerscape_button_down_over_animation",
			"phaserAnimationKey": "petshop_rollerscape_button_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_316/DefineSprite_316_",
			"frames": Array.from({ length: 70 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_cannon_button_down_over_animation",
			"phaserAnimationKey": "petshop_puffle_cannon_button_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_354/DefineSprite_354_",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_cannon_button_down_over_2_animation",
			"phaserAnimationKey": "petshop_puffle_cannon_button_down_over_2_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_412/DefineSprite_412_",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_2_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_2_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_2_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_3_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_3_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_3_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_4_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_4_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_4_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_5_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_5_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_5_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_6_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_6_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_6_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_7_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_7_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_7_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_8_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_8_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_8_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_9_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_9_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_9_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_10_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_10_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_10_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_11_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_11_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_11_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_12_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_12_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_12_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_13_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_13_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_13_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_14_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_14_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_14_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_15_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_15_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_15_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_16_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_16_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_16_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_17_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_17_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_17_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_18_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_18_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_18_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_19_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_19_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_19_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_20_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_20_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_20_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_21_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_21_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_21_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_22_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_22_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_22_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_23_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_23_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_23_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_24_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_24_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_24_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_25_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_25_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_25_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_26_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_26_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_26_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_27_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_27_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_27_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_28_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_28_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_28_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_29_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_29_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_29_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_30_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_30_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_30_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_31_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_31_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_31_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_32_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_32_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_32_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_33_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_33_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_33_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_34_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_34_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_34_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_35_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_35_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_35_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_36_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_36_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_36_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_37_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_37_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_37_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_38_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_38_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_38_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_39_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_39_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_39_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_40_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_40_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_40_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_41_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_41_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_41_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_42_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_42_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_42_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_43_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_43_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_43_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_44_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_44_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_44_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_45_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_45_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_45_idle_",
			"frames": Array.from({ length: 44 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_47_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_47_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_47_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_48_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_48_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_48_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_goldberrymachine_49_idle",
			"phaserAnimationKey": "petshop_goldberrymachine_49_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_goldberrymachine_49_idle_",
			"frames": Array.from({ length: 350 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_black_2_idle",
			"phaserAnimationKey": "petshop_black_2_idle_play",
			"textureKey": "petshop",
			"framePrefix": "petshop_black_2_idle_",
			"frames": Array.from({ length: 67 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_book_down_over_animation",
			"phaserAnimationKey": "petshop_book_down_over_animation_play",
			"textureKey": "petshop",
			"framePrefix": "DefineSprite_720/DefineSprite_720_",
			"frames": Array.from({ length: 9 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		petshopGoldberrymachine2.play("petshop_goldberrymachine_2_idle_play");
		petshopGoldberrymachine3.play("petshop_goldberrymachine_3_idle_play");
		petshopGoldberrymachine4.play("petshop_goldberrymachine_4_idle_play");
		petshopGoldberrymachine5.play("petshop_goldberrymachine_5_idle_play");
		petshopGoldberrymachine6.play("petshop_goldberrymachine_6_idle_play");
		petshopGoldberrymachine7.play("petshop_goldberrymachine_7_idle_play");
		petshopGoldberrymachine8.play("petshop_goldberrymachine_8_idle_play");
		petshopGoldberrymachine9.play("petshop_goldberrymachine_9_idle_play");
		petshopGoldberrymachine10.play("petshop_goldberrymachine_10_idle_play");
		petshopGoldberrymachine11.play("petshop_goldberrymachine_11_idle_play");
		petshopGoldberrymachine12.play("petshop_goldberrymachine_12_idle_play");
		petshopGoldberrymachine13.play("petshop_goldberrymachine_13_idle_play");
		petshopGoldberrymachine14.play("petshop_goldberrymachine_14_idle_play");
		petshopGoldberrymachine15.play("petshop_goldberrymachine_15_idle_play");
		petshopGoldberrymachine16.play("petshop_goldberrymachine_16_idle_play");
		petshopGoldberrymachine17.play("petshop_goldberrymachine_17_idle_play");
		petshopGoldberrymachine18.play("petshop_goldberrymachine_18_idle_play");
		petshopGoldberrymachine19.play("petshop_goldberrymachine_19_idle_play");
		petshopGoldberrymachine20.play("petshop_goldberrymachine_20_idle_play");
		petshopGoldberrymachine21.play("petshop_goldberrymachine_21_idle_play");
		petshopGoldberrymachine22.play("petshop_goldberrymachine_22_idle_play");
		petshopGoldberrymachine23.play("petshop_goldberrymachine_23_idle_play");
		petshopGoldberrymachine24.play("petshop_goldberrymachine_24_idle_play");
		petshopGoldberrymachine25.play("petshop_goldberrymachine_25_idle_play");
		petshopGoldberrymachine26.play("petshop_goldberrymachine_26_idle_play");
		petshopGoldberrymachine27.play("petshop_goldberrymachine_27_idle_play");
		petshopGoldberrymachine28.play("petshop_goldberrymachine_28_idle_play");
		petshopGoldberrymachine29.play("petshop_goldberrymachine_29_idle_play");
		petshopGoldberrymachine30.play("petshop_goldberrymachine_30_idle_play");
		petshopGoldberrymachine31.play("petshop_goldberrymachine_31_idle_play");
		petshopGoldberrymachine32.play("petshop_goldberrymachine_32_idle_play");
		petshopGoldberrymachine33.play("petshop_goldberrymachine_33_idle_play");
		petshopGoldberrymachine34.play("petshop_goldberrymachine_34_idle_play");
		petshopGoldberrymachine35.play("petshop_goldberrymachine_35_idle_play");
		petshopGoldberrymachine36.play("petshop_goldberrymachine_36_idle_play");
		petshopGoldberrymachine37.play("petshop_goldberrymachine_37_idle_play");
		petshopGoldberrymachine38.play("petshop_goldberrymachine_38_idle_play");
		petshopGoldberrymachine39.play("petshop_goldberrymachine_39_idle_play");
		petshopGoldberrymachine40.play("petshop_goldberrymachine_40_idle_play");
		petshopGoldberrymachine41.play("petshop_goldberrymachine_41_idle_play");
		petshopGoldberrymachine42.play("petshop_goldberrymachine_42_idle_play");
		petshopGoldberrymachine43.play("petshop_goldberrymachine_43_idle_play");
		petshopGoldberrymachine44.play("petshop_goldberrymachine_44_idle_play");
		petshopGoldberrymachine45.play("petshop_goldberrymachine_45_idle_play");
		petshopGoldberrymachine47.play("petshop_goldberrymachine_47_idle_play");
		petshopGoldberrymachine48.play("petshop_goldberrymachine_48_idle_play");
		petshopGoldberrymachine49.play("petshop_goldberrymachine_49_idle_play");
		petshopBlack2.play("petshop_black_2_idle_play");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce",
			"phaserAnimationKey": "petshop_puffle_white_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_white_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 3 }, (_, i) => String(i + 59).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_bounce_end",
			"phaserAnimationKey": "petshop_puffle_white_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white/white",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 62).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_white_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_white_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/white_eyes/white_eyes",
			"frames": Array.from({ length: 55 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_bounce_end",
			"phaserAnimationKey": "petshop_puffle_purple_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple/purple",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_purple_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_purple_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/purple_eyes/purple_eyes",
			"frames": Array.from({ length: 61 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_bounce_end",
			"phaserAnimationKey": "petshop_puffle_yellow_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow/yellow",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_yellow_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_yellow_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/yellow_eyes/yellow_eyes",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_bounce_end",
			"phaserAnimationKey": "petshop_puffle_brown_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown/brown",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_brown_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_brown_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/brown_eyes/brown_eyes",
			"frames": Array.from({ length: 52 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce",
			"phaserAnimationKey": "petshop_puffle_green_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_green_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_bounce_end",
			"phaserAnimationKey": "petshop_puffle_green_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green/green",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_green_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_green_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/green_eyes/green_eyes",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_bounce_end",
			"phaserAnimationKey": "petshop_puffle_bluedog_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog/bluedog",
			"frames": Array.from({ length: 26 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_bluedog_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_bluedog_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/bluedog_eyes/bluedog_eyes",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_bounce_end",
			"phaserAnimationKey": "petshop_puffle_blue_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue/blue",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_blue_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_blue_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/blue_eyes/blue_eyes",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_bounce_end",
			"phaserAnimationKey": "petshop_puffle_orangecat_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat/orangecat",
			"frames": Array.from({ length: 26 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orangecat_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_orangecat_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orangecat_eyes/orangecat_eyes",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce",
			"phaserAnimationKey": "petshop_puffle_red_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_red_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_bounce_end",
			"phaserAnimationKey": "petshop_puffle_red_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red/red",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_red_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_red_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/red_eyes/red_eyes",
			"frames": Array.from({ length: 64 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_orange_bounce_end",
			"phaserAnimationKey": "petshop_puffle_orange_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/orange/orange",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce_loop",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_loop_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 13 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_bounce_end",
			"phaserAnimationKey": "petshop_puffle_pink_bounce_end_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink/pink",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 15).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petshop_puffle_pink_eyes_idle",
			"phaserAnimationKey": "petshop_puffle_pink_eyes_idle_play",
			"textureKey": "petshoppuffles",
			"framePrefix": "petshoppuffles/pink_eyes/pink_eyes",
			"frames": Array.from({ length: 62 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		petshopPuffleWhiteEyes.play("petshop_puffle_white_eyes_idle_play");
		petshopPufflePurpleEyes.play("petshop_puffle_purple_eyes_idle_play");
		petshopPuffleYellowEyes.play("petshop_puffle_yellow_eyes_idle_play");
		petshopPuffleBrownEyes.play("petshop_puffle_brown_eyes_idle_play");
		petshopPuffleGreenEyes.play("petshop_puffle_green_eyes_idle_play");
		petshopPuffleBluedogEyes.play("petshop_puffle_bluedog_eyes_idle_play");
		petshopPuffleBlueEyes.play("petshop_puffle_blue_eyes_idle_play");
		petshopPuffleOrangecatEyes.play("petshop_puffle_orangecat_eyes_idle_play");
		petshopPuffleRedEyes.play("petshop_puffle_red_eyes_idle_play");
		petshopPufflePinkEyes.play("petshop_puffle_pink_eyes_idle_play");
		// Creating animations ends here

		// petShopWalkingTrigger
		const petShopWalkingTrigger = this.physics.add.sprite(760, 480, "pet_shop_walking_trigger0002");
		petShopWalkingTrigger.alpha = 0.001;
		petShopWalkingTrigger.alphaTopLeft = 0.001;
		petShopWalkingTrigger.alphaTopRight = 0.001;
		petShopWalkingTrigger.alphaBottomLeft = 0.001;
		petShopWalkingTrigger.alphaBottomRight = 0.001;

		// petShopPlazaTrigger
		const petShopPlazaTrigger = this.add.image(770, 300, "petshop-hit-triggers", "petShopPlazaTrigger");
		petShopPlazaTrigger.visible = false;

		// petShopPuffleHotelTrigger
		const petShopPuffleHotelTrigger = this.add.image(110, 805, "petshop-hit-triggers", "petShopPuffleHotelTrigger");
		petShopPuffleHotelTrigger.visible = false;

		// petShopPuffleParkTriggerPng
		const petShopPuffleParkTriggerPng = this.add.image(1408, 516, "petshop-hit-triggers", "petShopPuffleParkTriggerPng");
		petShopPuffleParkTriggerPng.visible = false;

		this.collisionMap = this.createCollisionMap(this, 760, 480, "pet_shop_walking_trigger0002");

		this.houseLight = petshopHouseLight;
		this.puffles = {
			white: { sprite: petshopPuffleWhite, eyes: petshopPuffleWhiteEyes },
			purple: { sprite: petshopPufflePurple, eyes: petshopPufflePurpleEyes },
			yellow: { sprite: petshopPuffleYellow, eyes: petshopPuffleYellowEyes },
			brown: { sprite: petshopPuffleBrown, eyes: petshopPuffleBrownEyes },
			green: { sprite: petshopPuffleGreen, eyes: petshopPuffleGreenEyes },
			bluedog: { sprite: petshopPuffleBluedog, eyes: petshopPuffleBluedogEyes },
			blue: { sprite: petshopPuffleBlue, eyes: petshopPuffleBlueEyes },
			orangecat: { sprite: petshopPuffleOrangecat, eyes: petshopPuffleOrangecatEyes },
			red: { sprite: petshopPuffleRed, eyes: petshopPuffleRedEyes },
			orange: { sprite: petshopPuffleOrange, eyes: null },
			pink: { sprite: petshopPufflePink, eyes: petshopPufflePinkEyes }
		};

		// petshopCannonGameTrigger
		const petshopCannonGameTrigger = this.add.image(1232, 436, "petshop-hit-triggers", "petshopCannonGameTrigger");
		petshopCannonGameTrigger.visible = false;

		// petshopPufflescapeGameTrigger
		const petshopPufflescapeGameTrigger = this.add.image(1013, 380, "petshop-hit-triggers", "petshopPufflescapeGameTrigger");
		petshopPufflescapeGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([petShopWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([petShopPlazaTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 380, 560);
		}]);

		this.triggers.push([petShopPuffleHotelTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_LOBBY, 1260, 500);
		}]);

		this.triggers.push([petShopPuffleParkTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PUFFLE_PARK, 240, 390);
		}]);

		this.triggers.push([petshopAdoptTrigger, () => {
			onCatalogTrigger(this, SCENE_CATALOG_ADOPT);
		}]);
		this.triggers.push([petshopCannonGameTrigger, () => {
			onGamePromptTrigger(this, "petshop_cannon_game_trigger", "Would you like to play Puffle Launch?", SCENE_GAME_PUFFLE_LAUNCH);
		}]);

		this.triggers.push([petshopPufflescapeGameTrigger, () => {
			onGamePromptTrigger(this, "petshop_pufflescape_game_trigger", "Would you like to play Puffle Scape?", SCENE_GAME_PUFFLE_SCAPE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		petshopRollerscapeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopPuffleCannonButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopPlazaButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopDoorParkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopGoldBerryBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopBook.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopHotelBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopAdoptButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopClipBoardButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petshopCatalogueButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, petshopPuffleCannonButton, "cannon_hint", 1220, 104);
		addHint(this, petshopRollerscapeButton, "pufflescape_hint", 1002, 84);

		petshopAdoptButton.on("pointerover", () => {
			startPuffleBounce(this);
		});

		petshopAdoptButton.on("pointerout", () => {
			stopPuffleBounce(this);
		});

		petshopRollerscapeButton.on("pointerover", () => {
			petshopRollerscapeButtonUp.visible = false;
			petshopRollerscapeButtonDownOver.visible = true;
			petshopRollerscapeButtonDownOver.play("petshop_rollerscape_button_down_over_animation_play");
			this.audioManager.play("petshop_sound_311");
			this.audioManager.play("petshop_sound_313");
			this.audioManager.play("petshop_sound_315");
		});

		petshopRollerscapeButton.on("pointerout", () => {
			petshopRollerscapeButtonUp.visible = true;
			petshopRollerscapeButtonDownOver.visible = false;
			petshopRollerscapeButtonDownOver.stop();
		});

		petshopPuffleCannonButton.on("pointerover", () => {
			petshopPuffleCannonButtonUp.visible = false;
			petshopPuffleCannonButtonUp2.visible = false;
			petshopPuffleCannonButtonDownOver.visible = true;
			petshopPuffleCannonButtonDownOver.play("petshop_puffle_cannon_button_down_over_animation_play");
			petshopPuffleCannonButtonDownOver2.visible = true;
			petshopPuffleCannonButtonDownOver2.play("petshop_puffle_cannon_button_down_over_2_animation_play");
			this.audioManager.play("petshop_sound_411");
		});

		petshopPuffleCannonButton.on("pointerout", () => {
			petshopPuffleCannonButtonUp.visible = true;
			petshopPuffleCannonButtonUp2.visible = true;
			petshopPuffleCannonButtonDownOver.visible = false;
			petshopPuffleCannonButtonDownOver.stop();
			petshopPuffleCannonButtonDownOver2.visible = false;
			petshopPuffleCannonButtonDownOver2.stop();
			this.audioManager.play("petshop_sfx_cannonend");
		});

		petshopPlazaButton.on("pointerover", () => {
			petshopPlazaButtonUp.visible = false;
			petshopPlazaButtonDownOver.visible = true;
			this.audioManager.play("petshop_sfx_DoorMiddleOpen");
		});

		petshopPlazaButton.on("pointerout", () => {
			petshopPlazaButtonUp.visible = true;
			petshopPlazaButtonDownOver.visible = false;
			this.audioManager.play("petshop_sfx_DoorMiddleClose");
		});

		petshopDoorParkButton.on("pointerover", () => {
			petshopDoorParkButtonUp.visible = false;
			petshopDoorParkButtonUp2.visible = false;
			petshopDoorParkButtonDownOver.visible = true;
			petshopDoorParkButtonDownOver2.visible = true;
			petshopDoorParkButtonDownOver3.visible = true;
			this.audioManager.play("petshop_sfx_DoorRightOpen");
		});

		petshopDoorParkButton.on("pointerout", () => {
			petshopDoorParkButtonUp.visible = true;
			petshopDoorParkButtonUp2.visible = true;
			petshopDoorParkButtonDownOver.visible = false;
			petshopDoorParkButtonDownOver2.visible = false;
			petshopDoorParkButtonDownOver3.visible = false;
			this.audioManager.play("petshop_sfx_DoorRightClose");
		});

		petshopGoldBerryBtn.on("pointerover", () => {
			petshopGoldBerryBtnUp.visible = false;
			petshopGoldBerryBtnDownOver.visible = true;
			petshopSpout.setFrame("DefineSprite_513/DefineSprite_513_0011");
		});

		petshopGoldBerryBtn.on("pointerout", () => {
			petshopGoldBerryBtnUp.visible = true;
			petshopGoldBerryBtnDownOver.visible = false;
			petshopSpout.setFrame("DefineSprite_513/DefineSprite_513_0001");
		});

		petshopBook.on("pointerover", () => {
			petshopBookUp.visible = false;
			petshopBookDownOver.visible = true;
			petshopBookDownOver.play("petshop_book_down_over_animation_play");
		});

		petshopBook.on("pointerout", () => {
			petshopBookUp.visible = true;
			petshopBookDownOver.visible = false;
			petshopBookDownOver.stop();
		});

		petshopHotelBtn.on("pointerover", () => {
			petshopHotelBtnUp.visible = false;
			petshopHotelBtnDownOver.visible = true;
			this.audioManager.play("petshop_sfx_DoorPetOpen");
		});

		petshopHotelBtn.on("pointerout", () => {
			petshopHotelBtnUp.visible = true;
			petshopHotelBtnDownOver.visible = false;
			this.audioManager.play("petshop_sfx_DoorPetClose");
		});

		petshopClipBoardButton.on("pointerover", () => {
			petshopClipBoardButtonUp.visible = false;
			petshopClipBoardButtonUp2.visible = false;
			petshopClipBoardButtonDownOver.visible = true;
			petshopClipBoardButtonDownOver2.visible = true;
		});

		petshopClipBoardButton.on("pointerout", () => {
			petshopClipBoardButtonUp.visible = true;
			petshopClipBoardButtonUp2.visible = true;
			petshopClipBoardButtonDownOver.visible = false;
			petshopClipBoardButtonDownOver2.visible = false;
		});

		petshopCatalogueButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_PET_SHOP);
		});

		petshopCatalogueButton.on("pointerover", () => {
			petshopCatalogueButtonUp.visible = false;
			petshopCatalogueButtonDownOver.visible = true;
		});

		petshopCatalogueButton.on("pointerout", () => {
			petshopCatalogueButtonUp.visible = true;
			petshopCatalogueButtonDownOver.visible = false;
		});

		petshopBook.on("pointerdown", () => {
			// TODO: showPuffleManual()
		});

		petshopClipBoardButton.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_ADOPT);
		});
		petshopPlazaButton.on("pointerup", () => {
			walkToPoint(this, 760, 320);
		});

		petshopRollerscapeButton.on("pointerup", () => {
			walkToPoint(this, 1000, 300);
		});

		petshopPuffleCannonButton.on("pointerup", () => {
			walkToPoint(this, 1150, 420);
		});

		petshopDoorParkButton.on("pointerup", () => {
			walkToPoint(this, 1380, 510);
		});

		petshopAdoptButton.on("pointerup", () => {
			walkToPoint(this, 360, 480);
		});

		petshopHotelBtn.on("pointerup", () => {
			walkToPoint(this, 100, 700);
		});

		petshopGoldBerryBtn.on("pointerup", () => {
			walkToPoint(this, 578, 430);
		});
		// All interactive events end here

		this.audioManager.play(PET_SHOP_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
