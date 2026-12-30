import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { PUFFLE_SLEEP, PUFFLE_STAND, STATION_TIME, setupHotelStations } from "../../../../quests/hotelStationHelper";
import { preloadStatsBar } from "../../../../puffles/puffleStatsBar.js";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_LOBBY_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"pufflehotellobby_sfxPetDoorClose.mp3",
	"pufflehotellobby_sfxPetDoorOpen.mp3",
	"pufflehotellobby_sfxPlazaDoorClose.mp3",
	"pufflehotellobby_sfxPlazaDoorOpen.mp3",
	"pufflehotellobby_snoringLoopSFX.mp3",
	"pufflehotellobby_sound_186.mp3",
	"pufflehotellobby_sound_291.mp3",
	"pufflehotellobby_sound_292.mp3"
];

export class PuffleHotelLobby extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_HOTEL_LOBBY);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		preloadStatsBar(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotellobby",
			paths: ["assets/world/rooms/pufflehotellobby/pufflehotellobby.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotellobby-hit-triggers",
			paths: ["assets/world/rooms/pufflehotellobby/pufflehotellobby-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflehotellobby-stations",
			paths: ["assets/world/rooms/pufflehotellobby/pufflehotellobby-stations.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "puffle_hotel_lobby_walking_trigger",
			"paths": ["assets/world/rooms/pufflehotellobby/puffle_hotel_lobby_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflehotellobby/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_HOTEL_LOBBY_ROOM_MUSIC,
			"paths": [`assets/world/rooms/pufflehotellobby/${PUFFLE_HOTEL_LOBBY_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// pufflehotellobbyBackground26
		const pufflehotellobbyBackground26 = this.add.image(-104, 66.8, "pufflehotellobby", "DefineSprite_26");
		pufflehotellobbyBackground26.setOrigin(0, 0);

		// pufflehotellobbyPlazaBtn
		const pufflehotellobbyPlazaBtn = this.add.image(675.4, 58.4, "pufflehotellobby", "Shape_40");
		pufflehotellobbyPlazaBtn.setOrigin(0, 0);
		pufflehotellobbyPlazaBtn.alpha = 0.001;

		// pufflehotellobbyPlazaBtnUp
		const pufflehotellobbyPlazaBtnUp = this.add.image(777.5, 75.3, "pufflehotellobby", "DefineSprite_28");
		pufflehotellobbyPlazaBtnUp.setOrigin(0, 0);

		// pufflehotellobbyPlazaBtnUp2
		const pufflehotellobbyPlazaBtnUp2 = this.add.image(697.8, 75.3, "pufflehotellobby", "DefineSprite_30");
		pufflehotellobbyPlazaBtnUp2.setOrigin(0, 0);

		// pufflehotellobbyPlazaBtnDownOver
		const pufflehotellobbyPlazaBtnDownOver = this.add.image(697.8, 72.1, "pufflehotellobby", "Shape_39");
		pufflehotellobbyPlazaBtnDownOver.setOrigin(0, 0);
		pufflehotellobbyPlazaBtnDownOver.visible = false;

		// pufflehotellobbyPlazaBtnUp3
		const pufflehotellobbyPlazaBtnUp3 = this.add.image(726.9673, 172.9116, "pufflehotellobby", "DefineSprite_32");
		pufflehotellobbyPlazaBtnUp3.setOrigin(0, 0);
		pufflehotellobbyPlazaBtnUp3.scaleX = 0.9551;
		pufflehotellobbyPlazaBtnUp3.scaleY = 0.9917;

		// pufflehotellobbyPlazaBtnUp4
		const pufflehotellobbyPlazaBtnUp4 = this.add.image(777.0673, 172.6125, "pufflehotellobby", "DefineSprite_34");
		pufflehotellobbyPlazaBtnUp4.setOrigin(0, 0);
		pufflehotellobbyPlazaBtnUp4.scaleX = 0.9551;
		pufflehotellobbyPlazaBtnUp4.scaleY = 0.9917;

		// pufflehotellobbyPlazaBtnUp5
		const pufflehotellobbyPlazaBtnUp5 = this.add.image(776.9, 174.9, "pufflehotellobby", "DefineSprite_36");
		pufflehotellobbyPlazaBtnUp5.setOrigin(0, 0);

		// pufflehotellobbyPlazaBtnUp6
		const pufflehotellobbyPlazaBtnUp6 = this.add.image(724.5, 175.2, "pufflehotellobby", "DefineSprite_38");
		pufflehotellobbyPlazaBtnUp6.setOrigin(0, 0);

		// pufflehotellobbyBackground98
		const pufflehotellobbyBackground98 = this.add.image(-121.5, -63.2, "pufflehotellobby", "DefineSprite_98");
		pufflehotellobbyBackground98.setOrigin(0, 0);

		// pufflehotellobby101
		const pufflehotellobby101 = this.add.image(940.7, -53.5, "pufflehotellobby", "DefineSprite_101");
		pufflehotellobby101.setOrigin(0, 0);
		pufflehotellobby101.setDepth(143550);

		// pufflehotellobby103
		const pufflehotellobby103 = this.add.image(508.1, 72.5, "pufflehotellobby", "DefineSprite_103");
		pufflehotellobby103.setOrigin(0, 0);
		pufflehotellobby103.setDepth(172272);

		// pufflehotellobby107
		const pufflehotellobby107 = this.add.image(1235.2, 121.7, "pufflehotellobby", "DefineSprite_107");
		pufflehotellobby107.setOrigin(0, 0);
		pufflehotellobby107.setDepth(141618);

		// pufflehotellobby109
		const pufflehotellobby109 = this.add.image(931.3, 460.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby109.setOrigin(0, 0);
		pufflehotellobby109.scaleX = 1.0231;
		pufflehotellobby109.scaleY = 0.8508;
		pufflehotellobby109.setDepth(246475);

		// pufflehotellobby1092
		const pufflehotellobby1092 = this.add.image(872.1, 447.1441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby1092.setOrigin(0, 0);
		pufflehotellobby1092.scaleX = 1.0231;
		pufflehotellobby1092.scaleY = 0.8508;
		pufflehotellobby1092.setDepth(239445);

		// pufflehotellobby1093
		const pufflehotellobby1093 = this.add.image(990.6, 483.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby1093.setOrigin(0, 0);
		pufflehotellobby1093.scaleX = 1.0231;
		pufflehotellobby1093.scaleY = 0.8508;
		pufflehotellobby1093.setDepth(257505);

		// pufflehotellobby1094
		const pufflehotellobby1094 = this.add.image(640.7, 460.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby1094.setOrigin(0, 0);
		pufflehotellobby1094.scaleX = 1.0231;
		pufflehotellobby1094.scaleY = -0.8508;
		pufflehotellobby1094.angle = 180;
		pufflehotellobby1094.setDepth(246310);

		// pufflehotellobby1095
		const pufflehotellobby1095 = this.add.image(699.9, 447.1441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby1095.setOrigin(0, 0);
		pufflehotellobby1095.scaleX = 1.0231;
		pufflehotellobby1095.scaleY = -0.8508;
		pufflehotellobby1095.angle = 180;
		pufflehotellobby1095.setDepth(239340);

		// pufflehotellobby1096
		const pufflehotellobby1096 = this.add.image(581.4, 483.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby1096.setOrigin(0, 0);
		pufflehotellobby1096.scaleX = 1.0231;
		pufflehotellobby1096.scaleY = -0.8508;
		pufflehotellobby1096.angle = 180;
		pufflehotellobby1096.setDepth(257280);

		// pufflehotellobby117
		const pufflehotellobby117 = this.add.image(512, 433.7, "pufflehotellobby", "DefineSprite_117");
		pufflehotellobby117.setOrigin(0, 0);
		pufflehotellobby117.setDepth(281256);

		// pufflehotellobby149Static
		const pufflehotellobby149Static = this.add.image(682.3, 403.5, "pufflehotellobby", "DefineSprite_149/DefineSprite_149_static");
		pufflehotellobby149Static.setOrigin(0, 0);
		pufflehotellobby149Static.setDepth(312391);

		// pufflehotellobby149
		const pufflehotellobby149 = this.add.sprite(682.3, 403.5, "pufflehotellobby", "DefineSprite_149/DefineSprite_149_0001");
		pufflehotellobby149.setOrigin(0, 0);
		pufflehotellobby149.setDepth(312391);

		// pufflehotellobbyQuestBoard
		const pufflehotellobbyQuestBoard = this.add.sprite(629.2, 415.9, "pufflehotellobby", "DefineSprite_187/DefineSprite_187_0001");
		pufflehotellobbyQuestBoard.setOrigin(0, 0);
		pufflehotellobbyQuestBoard.setDepth(360391);

		// pufflehotellobbyQuestBtn
		const pufflehotellobbyQuestBtn = this.add.image(635.6, 415.9, "pufflehotellobby", "Shape_178");
		pufflehotellobbyQuestBtn.setOrigin(0, 0);
		pufflehotellobbyQuestBtn.alpha = 0.001;

		// pufflehotellobby189
		const pufflehotellobby189 = this.add.image(628.6, 280.3, "pufflehotellobby", "DefineSprite_189");
		pufflehotellobby189.setOrigin(0, 0);

		// pufflehotellobby191
		const pufflehotellobby191 = this.add.image(626.3, 101.3, "pufflehotellobby", "DefineSprite_191");
		pufflehotellobby191.setOrigin(0, 0);
		pufflehotellobby191.setDepth(161323);

		// pufflehotellobby194
		const pufflehotellobby194 = this.add.image(866, 280.3, "pufflehotellobby", "DefineSprite_194");
		pufflehotellobby194.setOrigin(0, 0);
		pufflehotellobby194.setDepth(165452);

		// pufflehotellobby196
		const pufflehotellobby196 = this.add.image(863.3, 98.9, "pufflehotellobby", "DefineSprite_196");
		pufflehotellobby196.setOrigin(0, 0);
		pufflehotellobby196.setDepth(165452);

		// pufflehotellobbyRightWall
		const pufflehotellobbyRightWall = this.add.image(962.6, -13.3, "pufflehotellobby", "pufflehotellobby_right_wall_idle_0001");
		pufflehotellobbyRightWall.setOrigin(0, 0);
		pufflehotellobbyRightWall.setDepth(173582);

		// pufflehotellobbyPetPillar1241
		const pufflehotellobbyPetPillar1241 = this.add.image(1342.5, 191.2, "pufflehotellobby", "DefineSprite_241");
		pufflehotellobbyPetPillar1241.setOrigin(0, 0);
		pufflehotellobbyPetPillar1241.setTint(0xebf0eb);
		pufflehotellobbyPetPillar1241.setDepth(196682);

		// pufflehotellobbyPetBtn
		const pufflehotellobbyPetBtn = this.add.image(1403.7, 204.3, "pufflehotellobby", "Shape_246");
		pufflehotellobbyPetBtn.setOrigin(0, 0);
		pufflehotellobbyPetBtn.alpha = 0.001;
		pufflehotellobbyPetBtn.setDepth(196682);

		// pufflehotellobbyPetBtnDownOverUp
		const pufflehotellobbyPetBtnDownOverUp = this.add.image(1413, 218.6, "pufflehotellobby", "DefineSprite_243");
		pufflehotellobbyPetBtnDownOverUp.setOrigin(0, 0);
		pufflehotellobbyPetBtnDownOverUp.setTint(0xebf0eb);
		pufflehotellobbyPetBtnDownOverUp.setDepth(196682);

		// pufflehotellobbyPetBtnUp
		const pufflehotellobbyPetBtnUp = this.add.image(1410, 218.6, "pufflehotellobby", "Shape_244");
		pufflehotellobbyPetBtnUp.setOrigin(0, 0);
		pufflehotellobbyPetBtnUp.setTint(0xebf0eb);
		pufflehotellobbyPetBtnUp.setDepth(196682);

		// pufflehotellobbyPetBtnDownOver
		const pufflehotellobbyPetBtnDownOver = this.add.image(1413.2, 219.6, "pufflehotellobby", "Shape_245");
		pufflehotellobbyPetBtnDownOver.setOrigin(0, 0);
		pufflehotellobbyPetBtnDownOver.setTint(0xebf0eb);
		pufflehotellobbyPetBtnDownOver.visible = false;
		pufflehotellobbyPetBtnDownOver.setDepth(196682);

		// pufflehotellobby250
		const pufflehotellobby250 = this.add.image(332.5008, 221.675, "pufflehotellobby", "DefineSprite_250");
		pufflehotellobby250.setOrigin(0, 0);
		pufflehotellobby250.scaleX = 1.0084;
		pufflehotellobby250.scaleY = 0.9427;
		pufflehotellobby250.setDepth(148190);

		// pufflehotellobbyLeftWall
		const pufflehotellobbyLeftWall = this.add.image(-101.2, -16.6, "pufflehotellobby", "pufflehotellobby_left_wall_idle_0001");
		pufflehotellobbyLeftWall.setOrigin(0, 0);
		pufflehotellobbyLeftWall.setDepth(202100);

		// pufflehotellobbyElevator
		const pufflehotellobbyElevator = this.add.sprite(-113.7, 56, "pufflehotellobby", "DefineSprite_293/DefineSprite_293_0001");
		pufflehotellobbyElevator.setOrigin(0, 0);
		pufflehotellobbyElevator.setDepth(220083);

		// pufflehotellobbyElevatorBtn
		const pufflehotellobbyElevatorBtn = this.add.image(-78.9, 166.7, "pufflehotellobby", "Shape_287");
		pufflehotellobbyElevatorBtn.setOrigin(0, 0);
		pufflehotellobbyElevatorBtn.alpha = 0.001;
		pufflehotellobbyElevatorBtn.setDepth(220083);

		// pufflehotellobbyPetShopEntrance
		const pufflehotellobbyPetShopEntrance = this.add.sprite(1295.1, 4.6, "pufflehotellobby", "DefineSprite_308/DefineSprite_308_0001");
		pufflehotellobbyPetShopEntrance.setOrigin(0, 0);
		pufflehotellobbyPetShopEntrance.setDepth(243743);

		// pufflehotellobby321
		const pufflehotellobby321 = this.add.image(280.3, 182.6, "pufflehotellobby", "DefineSprite_321");
		pufflehotellobby321.setOrigin(0, 0);
		pufflehotellobby321.setDepth(182260);

		// pufflehotellobby323
		const pufflehotellobby323 = this.add.image(880.5, -20.2, "pufflehotellobby", "DefineSprite_323");
		pufflehotellobby323.setOrigin(0, 0);
		pufflehotellobby323.setDepth(180461);

		// pufflehotellobby325
		const pufflehotellobby325 = this.add.image(909.4, 88.1, "pufflehotellobby", "DefineSprite_325");
		pufflehotellobby325.setOrigin(0, 0);
		pufflehotellobby325.setDepth(180461);

		// pufflehotellobby3232
		const pufflehotellobby3232 = this.add.image(670.7, -20.2, "pufflehotellobby", "DefineSprite_323");
		pufflehotellobby3232.setOrigin(0, 0);
		pufflehotellobby3232.scaleX = 1.0022;
		pufflehotellobby3232.scaleY = -1.0005;
		pufflehotellobby3232.angle = 180;
		pufflehotellobby3232.setDepth(180319);

		// pufflehotellobby328
		const pufflehotellobby328 = this.add.image(640, 88.1, "pufflehotellobby", "DefineSprite_328");
		pufflehotellobby328.setOrigin(0, 0);
		pufflehotellobby328.scaleX = 1.0119;
		pufflehotellobby328.scaleY = -1.0008;
		pufflehotellobby328.angle = 180;
		pufflehotellobby328.setDepth(180319);

		// pufflehotellobby336
		const pufflehotellobby336 = this.add.image(1402.5, 732.5, "pufflehotellobby", "DefineSprite_336");
		pufflehotellobby336.setOrigin(0, 0);
		pufflehotellobby336.setDepth(433753);

		// pufflehotellobbyBed02Btn
		const pufflehotellobbyBed02Btn = this.add.image(1292.9, 631, "pufflehotellobby", "Shape_346");
		pufflehotellobbyBed02Btn.setOrigin(0, 0);
		pufflehotellobbyBed02Btn.alpha = 0.001;
		pufflehotellobbyBed02Btn.setDepth(326691);

		// pufflehotellobbyBed02BtnUp
		const pufflehotellobbyBed02BtnUp = this.add.image(1628.2702, 626.5308, "pufflehotellobby", "DefineSprite_344");
		pufflehotellobbyBed02BtnUp.setOrigin(0, 0);
		pufflehotellobbyBed02BtnUp.setDepth(326691);

		// pufflehotellobbyBed02BtnDownOver
		const pufflehotellobbyBed02BtnDownOver = this.add.image(1288.2702, 626.5308, "pufflehotellobby", "DefineSprite_344");
		pufflehotellobbyBed02BtnDownOver.setOrigin(0, 0);
		pufflehotellobbyBed02BtnDownOver.visible = false;
		pufflehotellobbyBed02BtnDownOver.setDepth(326691);

		// pufflehotellobbyBed02BtnUp2
		const pufflehotellobbyBed02BtnUp2 = this.add.image(1292.7801, 629.7, "pufflehotellobby", "DefineSprite_345");
		pufflehotellobbyBed02BtnUp2.setOrigin(0, 0);
		pufflehotellobbyBed02BtnUp2.setDepth(326691);

		// pufflehotellobbyBed02BtnDownOver2
		const pufflehotellobbyBed02BtnDownOver2 = this.add.image(1632.7801, 629.7, "pufflehotellobby", "DefineSprite_345");
		pufflehotellobbyBed02BtnDownOver2.setOrigin(0, 0);
		pufflehotellobbyBed02BtnDownOver2.visible = false;
		pufflehotellobbyBed02BtnDownOver2.setDepth(326691);

		// pufflehotellobbyBed01Btn
		const pufflehotellobbyBed01Btn = this.add.image(1142.5, 735.3, "pufflehotellobby", "Shape_353");
		pufflehotellobbyBed01Btn.setOrigin(0, 0);
		pufflehotellobbyBed01Btn.alpha = 0.001;
		pufflehotellobbyBed01Btn.setDepth(382620);

		// pufflehotellobbyBed01BtnUp
		const pufflehotellobbyBed01BtnUp = this.add.image(1636.4462, 732.7559, "pufflehotellobby", "DefineSprite_351");
		pufflehotellobbyBed01BtnUp.setOrigin(0, 0);
		pufflehotellobbyBed01BtnUp.setDepth(382620);

		// pufflehotellobbyBed01BtnDownOver
		const pufflehotellobbyBed01BtnDownOver = this.add.image(1136.4462, 732.7559, "pufflehotellobby", "DefineSprite_351");
		pufflehotellobbyBed01BtnDownOver.setOrigin(0, 0);
		pufflehotellobbyBed01BtnDownOver.visible = false;
		pufflehotellobbyBed01BtnDownOver.setDepth(382620);

		// pufflehotellobbyBed01BtnUp2
		const pufflehotellobbyBed01BtnUp2 = this.add.image(1141.4, 736.4, "pufflehotellobby", "DefineSprite_352");
		pufflehotellobbyBed01BtnUp2.setOrigin(0, 0);
		pufflehotellobbyBed01BtnUp2.setDepth(382620);

		// pufflehotellobbyBed01BtnDownOver2
		const pufflehotellobbyBed01BtnDownOver2 = this.add.image(1641.4, 736.4, "pufflehotellobby", "DefineSprite_352");
		pufflehotellobbyBed01BtnDownOver2.setOrigin(0, 0);
		pufflehotellobbyBed01BtnDownOver2.visible = false;
		pufflehotellobbyBed01BtnDownOver2.setDepth(382620);

		// pufflehotellobby357
		const pufflehotellobby357 = this.add.image(120.6, 504.5, "pufflehotellobby", "DefineSprite_357");
		pufflehotellobby357.setOrigin(0, 0);
		pufflehotellobby357.setDepth(287093);

		// pufflehotellobby359
		const pufflehotellobby359 = this.add.image(130.3, 620.4, "pufflehotellobby", "DefineSprite_359");
		pufflehotellobby359.setOrigin(0, 0);
		pufflehotellobby359.setDepth(322080);

		// pufflehotellobby374
		const pufflehotellobby374 = this.add.image(-121.5, 505.7, "pufflehotellobby", "DefineSprite_374");
		pufflehotellobby374.setOrigin(0, 0);
		pufflehotellobby374.setDepth(349018);

		// pufflehotellobby377
		const pufflehotellobby377 = this.add.image(-43.2, 730, "pufflehotellobby", "DefineSprite_377");
		pufflehotellobby377.setOrigin(0, 0);
		pufflehotellobby377.setDepth(415029);

		// pufflehotellobby379
		const pufflehotellobby379 = this.add.image(-16.1, 852, "pufflehotellobby", "DefineSprite_379");
		pufflehotellobby379.setOrigin(0, 0);
		pufflehotellobby379.setDepth(439016);

		// pufflehotellobby381
		const pufflehotellobby381 = this.add.image(28.3, 898.8, "pufflehotellobby", "DefineSprite_381");
		pufflehotellobby381.setOrigin(0, 0);
		pufflehotellobby381.setDepth(456024);

		// pufflehotellobby383
		const pufflehotellobby383 = this.add.image(563, 783.7, "pufflehotellobby", "DefineSprite_383");
		pufflehotellobby383.setOrigin(0, 0);
		pufflehotellobby383.setDepth(409393);

		// pufflehotellobbySmoothieChair01385
		const pufflehotellobbySmoothieChair01385 = this.add.image(342.6, 594.7, "pufflehotellobby", "DefineSprite_385");
		pufflehotellobbySmoothieChair01385.setOrigin(0, 0);
		pufflehotellobbySmoothieChair01385.setDepth(320160);

		// pufflehotellobbyChair01Btn
		const pufflehotellobbyChair01Btn = this.add.image(246, 598.5, "pufflehotellobby", "Shape_390");
		pufflehotellobbyChair01Btn.setOrigin(0, 0);
		pufflehotellobbyChair01Btn.alpha = 0.001;

		// pufflehotellobbyChair01BtnUp
		const pufflehotellobbyChair01BtnUp = this.add.image(-262.4593, 596.6906, "pufflehotellobby", "DefineSprite_388");
		pufflehotellobbyChair01BtnUp.setOrigin(0, 0);
		pufflehotellobbyChair01BtnUp.setDepth(320160);

		// pufflehotellobbyChair01BtnDownOver
		const pufflehotellobbyChair01BtnDownOver = this.add.image(257.5407, 596.6906, "pufflehotellobby", "DefineSprite_388");
		pufflehotellobbyChair01BtnDownOver.setOrigin(0, 0);
		pufflehotellobbyChair01BtnDownOver.visible = false;
		pufflehotellobbyChair01BtnDownOver.setDepth(320160);

		// pufflehotellobbyChair01BtnUp2
		const pufflehotellobbyChair01BtnUp2 = this.add.image(260.6, 599, "pufflehotellobby", "DefineSprite_389");
		pufflehotellobbyChair01BtnUp2.setOrigin(0, 0);
		pufflehotellobbyChair01BtnUp2.setDepth(320160);

		// pufflehotellobbyChair01BtnDownOver2
		const pufflehotellobbyChair01BtnDownOver2 = this.add.image(-259.4, 599, "pufflehotellobby", "DefineSprite_389");
		pufflehotellobbyChair01BtnDownOver2.setOrigin(0, 0);
		pufflehotellobbyChair01BtnDownOver2.visible = false;
		pufflehotellobbyChair01BtnDownOver2.setDepth(320160);

		// pufflehotellobby394
		const pufflehotellobby394 = this.add.image(388, 640, "pufflehotellobby", "DefineSprite_394");
		pufflehotellobby394.setOrigin(0, 0);
		pufflehotellobby394.setDepth(338215);

		// pufflehotellobbyTable01
		const pufflehotellobbyTable01 = this.add.sprite(-435.8639, 662.1241, "pufflehotellobby", "DefineSprite_428/DefineSprite_428_0001");
		pufflehotellobbyTable01.setOrigin(0, 0);
		pufflehotellobbyTable01.scaleY = 0.8522;
		pufflehotellobbyTable01.setDepth(371162);

		// pufflehotellobbyChair02Btn
		const pufflehotellobbyChair02Btn = this.add.image(301, 709, "pufflehotellobby", "Shape_433");
		pufflehotellobbyChair02Btn.setOrigin(0, 0);
		pufflehotellobbyChair02Btn.alpha = 0.001;

		// pufflehotellobbyChair02BtnUp
		const pufflehotellobbyChair02BtnUp = this.add.image(-278.7142, 707.5806, "pufflehotellobby", "DefineSprite_431");
		pufflehotellobbyChair02BtnUp.setOrigin(0, 0);
		pufflehotellobbyChair02BtnUp.setDepth(378195);

		// pufflehotellobbyChair02BtnDownOver
		const pufflehotellobbyChair02BtnDownOver = this.add.image(321.2858, 707.5806, "pufflehotellobby", "DefineSprite_431");
		pufflehotellobbyChair02BtnDownOver.setOrigin(0, 0);
		pufflehotellobbyChair02BtnDownOver.visible = false;
		pufflehotellobbyChair02BtnDownOver.setDepth(378195);

		// pufflehotellobbyChair02BtnUp2
		const pufflehotellobbyChair02BtnUp2 = this.add.image(324.6, 710.1, "pufflehotellobby", "DefineSprite_432");
		pufflehotellobbyChair02BtnUp2.setOrigin(0, 0);
		pufflehotellobbyChair02BtnUp2.setDepth(378195);

		// pufflehotellobbyChair02BtnDownOver2
		const pufflehotellobbyChair02BtnDownOver2 = this.add.image(-275.4, 710.1, "pufflehotellobby", "DefineSprite_432");
		pufflehotellobbyChair02BtnDownOver2.setOrigin(0, 0);
		pufflehotellobbyChair02BtnDownOver2.visible = false;
		pufflehotellobbyChair02BtnDownOver2.setDepth(378195);

		// pufflehotellobbyTable02
		const pufflehotellobbyTable02 = this.add.sprite(-461.2749, 777.0331, "pufflehotellobby", "DefineSprite_444/DefineSprite_444_0001");
		pufflehotellobbyTable02.setOrigin(0, 0);
		pufflehotellobbyTable02.scaleX = 1.0008;
		pufflehotellobbyTable02.scaleY = 0.9634;
		pufflehotellobbyTable02.setDepth(439197);

		// pufflehotellobby446
		const pufflehotellobby446 = this.add.image(393.7, 680, "pufflehotellobby", "DefineSprite_446");
		pufflehotellobby446.setOrigin(0, 0);
		pufflehotellobby446.setDepth(355232);

		// pufflehotellobby450
		const pufflehotellobby450 = this.add.image(452.8, 651.8, "pufflehotellobby", "DefineSprite_450");
		pufflehotellobby450.setOrigin(0, 0);
		pufflehotellobby450.setDepth(375252);

		// pufflehotellobby452
		const pufflehotellobby452 = this.add.image(503.3, 760, "pufflehotellobby", "DefineSprite_452");
		pufflehotellobby452.setOrigin(0, 0);
		pufflehotellobby452.setDepth(395265);

		// pufflehotellobby454
		const pufflehotellobby454 = this.add.image(1154.9, 594.7, "pufflehotellobby", "DefineSprite_454");
		pufflehotellobby454.setOrigin(0, 0);
		pufflehotellobby454.setDepth(319597);

		// pufflehotellobby456
		const pufflehotellobby456 = this.add.image(1096.5, 640, "pufflehotellobby", "DefineSprite_456");
		pufflehotellobby456.setOrigin(0, 0);
		pufflehotellobby456.setDepth(338578);

		// pufflehotellobby458
		const pufflehotellobby458 = this.add.image(1037.3, 680, "pufflehotellobby", "DefineSprite_458");
		pufflehotellobby458.setOrigin(0, 0);
		pufflehotellobby458.setDepth(355554);

		// pufflehotellobby460
		const pufflehotellobby460 = this.add.image(1013, 720, "pufflehotellobby", "DefineSprite_460");
		pufflehotellobby460.setOrigin(0, 0);
		pufflehotellobby460.setDepth(375533);

		// pufflehotellobby462
		const pufflehotellobby462 = this.add.image(1011, 760, "pufflehotellobby", "DefineSprite_462");
		pufflehotellobby462.setOrigin(0, 0);
		pufflehotellobby462.setDepth(395519);

		// pufflehotellobby464
		const pufflehotellobby464 = this.add.image(1459.4, 439.5, "pufflehotellobby", "DefineSprite_464");
		pufflehotellobby464.setOrigin(0, 0);
		pufflehotellobby464.setDepth(263756);

		// pufflehotellobbyForeground472
		const pufflehotellobbyForeground472 = this.add.image(-107.3, -11.4, "pufflehotellobby", "DefineSprite_472");
		pufflehotellobbyForeground472.setOrigin(0, 0);
		pufflehotellobbyForeground472.setDepth(900001);

		// pufflehotellobbyQuestButton
		const pufflehotellobbyQuestButton = this.add.image(1366.8101, 801.02, "pufflehotellobby", "Shape_478");
		pufflehotellobbyQuestButton.setOrigin(0, 0);
		pufflehotellobbyQuestButton.scaleX = 0.9;
		pufflehotellobbyQuestButton.scaleY = 0.9;
		pufflehotellobbyQuestButton.alpha = 0.001;
		pufflehotellobbyQuestButton.setDepth(950000);

		// pufflehotellobbyQuestButtonUp
		const pufflehotellobbyQuestButtonUp = this.add.image(1371.4, 813.1699, "pufflehotellobby", "Shape_474");
		pufflehotellobbyQuestButtonUp.setOrigin(0, 0);
		pufflehotellobbyQuestButtonUp.scaleX = 0.9;
		pufflehotellobbyQuestButtonUp.scaleY = 0.9;
		pufflehotellobbyQuestButtonUp.setDepth(950000);

		// pufflehotellobbyQuestButtonDownOver
		const pufflehotellobbyQuestButtonDownOver = this.add.image(1391.7057, 808.2818, "pufflehotellobby", "Shape_474");
		pufflehotellobbyQuestButtonDownOver.setOrigin(0, 0);
		pufflehotellobbyQuestButtonDownOver.scaleX = 0.9444;
		pufflehotellobbyQuestButtonDownOver.scaleY = 0.9444;
		pufflehotellobbyQuestButtonDownOver.angle = 10.5537;
		pufflehotellobbyQuestButtonDownOver.visible = false;
		pufflehotellobbyQuestButtonDownOver.setDepth(950000);

		// pufflehotellobbyQuestButtonUp2
		const pufflehotellobbyQuestButtonUp2 = this.add.image(1389.5799, 816.4999, "pufflehotellobby", "DefineSprite_477");
		pufflehotellobbyQuestButtonUp2.setOrigin(0, 0);
		pufflehotellobbyQuestButtonUp2.scaleX = 0.9;
		pufflehotellobbyQuestButtonUp2.scaleY = 0.9;
		pufflehotellobbyQuestButtonUp2.angle = -9.7195;
		pufflehotellobbyQuestButtonUp2.setDepth(950000);

		// pufflehotellobbyQuestButtonDownOver2
		const pufflehotellobbyQuestButtonDownOver2 = this.add.image(1409.8298, 815.1499, "pufflehotellobby", "DefineSprite_477");
		pufflehotellobbyQuestButtonDownOver2.setOrigin(0, 0);
		pufflehotellobbyQuestButtonDownOver2.scaleX = 0.9444;
		pufflehotellobbyQuestButtonDownOver2.scaleY = 0.9444;
		pufflehotellobbyQuestButtonDownOver2.angle = 0.834;
		pufflehotellobbyQuestButtonDownOver2.visible = false;
		pufflehotellobbyQuestButtonDownOver2.setDepth(950000);

		// pufflehotellobbyBlock
		const pufflehotellobbyBlock = this.add.image(-96, 0, "pufflehotellobby", "DefineSprite_482");
		pufflehotellobbyBlock.setOrigin(0, 0);
		pufflehotellobbyBlock.visible = false;

		// pufflehotellobbyPlaza
		const pufflehotellobbyPlaza = this.add.image(676, 279.9, "pufflehotellobby", "DefineSprite_484");
		pufflehotellobbyPlaza.setOrigin(0, 0);
		pufflehotellobbyPlaza.visible = false;

		// pufflehotellobbyElevator2
		const pufflehotellobbyElevator2 = this.add.image(-37.7, 475.4, "pufflehotellobby", "DefineSprite_486");
		pufflehotellobbyElevator2.setOrigin(0, 0);
		pufflehotellobbyElevator2.visible = false;
		pufflehotellobbyElevator2.setDepth(220083);

		// pufflehotellobbyPet
		const pufflehotellobbyPet = this.add.image(1361.4, 430.4, "pufflehotellobby", "DefineSprite_488");
		pufflehotellobbyPet.setOrigin(0, 0);
		pufflehotellobbyPet.visible = false;
		pufflehotellobbyPet.setDepth(196682);

		// pufflehotellobbySmoothieChair01
		const pufflehotellobbySmoothieChair01 = this.add.image(266, 638, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobbySmoothieChair01.setOrigin(0, 0);
		pufflehotellobbySmoothieChair01.visible = false;
		pufflehotellobbySmoothieChair01.setDepth(320160);

		// pufflehotellobbySmoothieChair02
		const pufflehotellobbySmoothieChair02 = this.add.image(334, 754, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobbySmoothieChair02.setOrigin(0, 0);
		pufflehotellobbySmoothieChair02.visible = false;
		pufflehotellobbySmoothieChair02.setDepth(378195);

		// pufflehotellobbyBedStation01
		const pufflehotellobbyBedStation01 = this.add.image(1186, 772, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobbyBedStation01.setOrigin(0, 0);
		pufflehotellobbyBedStation01.visible = false;
		pufflehotellobbyBedStation01.setDepth(382620);

		// pufflehotellobbyBedStation02
		const pufflehotellobbyBedStation02 = this.add.image(1330, 658, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobbyBedStation02.setOrigin(0, 0);
		pufflehotellobbyBedStation02.visible = false;
		pufflehotellobbyBedStation02.setDepth(326691);

		// pufflehotellobbyTable01Station
		const pufflehotellobbyTable01Station = this.add.sprite(304.3, 640.1, "pufflehotellobby-stations", "smoothie/0001");
		pufflehotellobbyTable01Station.setDisplayOrigin(38, 16);
		pufflehotellobbyTable01Station.visible = false;
		pufflehotellobbyTable01Station.setDepth(371163);

		// pufflehotellobbyTable02Station
		const pufflehotellobbyTable02Station = this.add.sprite(373, 771.1, "pufflehotellobby-stations", "smoothie/0001");
		pufflehotellobbyTable02Station.setDisplayOrigin(38, 16);
		pufflehotellobbyTable02Station.visible = false;
		pufflehotellobbyTable02Station.setDepth(439198);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotellobby_149_animation",
			"phaserAnimationKey": "pufflehotellobby_149_animation_play",
			"textureKey": "pufflehotellobby",
			"framePrefix": "DefineSprite_149/DefineSprite_149_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotellobby_elevator_animation",
			"phaserAnimationKey": "pufflehotellobby_elevator_animation_play",
			"textureKey": "pufflehotellobby",
			"framePrefix": "DefineSprite_293/DefineSprite_293_",
			"frames": Array.from({ length: 16 }, (_, i) => String(i + 10).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotellobby_elevator_animation_2",
			"phaserAnimationKey": "pufflehotellobby_elevator_animation_2_play",
			"textureKey": "pufflehotellobby",
			"framePrefix": "DefineSprite_293/DefineSprite_293_",
			"frames": [...Array.from({ length: 13 }, (_, i) => String(i + 30).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotellobby_quest_board_animation",
			"phaserAnimationKey": "pufflehotellobby_quest_board_animation_play",
			"textureKey": "pufflehotellobby",
			"framePrefix": "DefineSprite_187/DefineSprite_187_",
			"frames": Array.from({ length: 21 }, (_, i) => String(i + 10).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		pufflehotellobby149.play("pufflehotellobby_149_animation_play");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflehotellobby_station_smoothie",
			"phaserAnimationKey": "pufflehotellobby_station_smoothie_play",
			"textureKey": "pufflehotellobby-stations",
			"framePrefix": "smoothie/",
			"frames": Array.from({ length: 59 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// puffleHotelLobbyWalkingTrigger
		const puffleHotelLobbyWalkingTrigger = this.physics.add.sprite(760, 480, "puffle_hotel_lobby_walking_trigger");
		puffleHotelLobbyWalkingTrigger.alpha = 0.001;
		puffleHotelLobbyWalkingTrigger.alphaTopLeft = 0.001;
		puffleHotelLobbyWalkingTrigger.alphaTopRight = 0.001;
		puffleHotelLobbyWalkingTrigger.alphaBottomLeft = 0.001;
		puffleHotelLobbyWalkingTrigger.alphaBottomRight = 0.001;

		// puffleHotelLobbyPetShopTrigger
		const puffleHotelLobbyPetShopTrigger = this.add.image(1443, 467, "pufflehotellobby-hit-triggers", "puffleHotelLobbyPetShopTrigger");
		puffleHotelLobbyPetShopTrigger.visible = false;

		// puffleHotelLobbyPlazaTriggerPng
		const puffleHotelLobbyPlazaTriggerPng = this.add.image(777, 294, "pufflehotellobby-hit-triggers", "puffleHotelLobbyPlazaTriggerPng");
		puffleHotelLobbyPlazaTriggerPng.visible = false;

		// pufflehotellobbyElevatorTrigger
		const pufflehotellobbyElevatorTrigger = this.add.image(65, 524, "pufflehotellobby-hit-triggers", "pufflehotellobbyElevatorTrigger");
		pufflehotellobbyElevatorTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "puffle_hotel_lobby_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffleHotelLobbyWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([puffleHotelLobbyPetShopTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP, 210, 720);
		}]);

		this.triggers.push([puffleHotelLobbyPlazaTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA, 570, 520);
		}]);

		this.triggers.push([pufflehotellobbyElevatorTrigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);

		setupHotelStations(this, [
			{ trigger: pufflehotellobbySmoothieChair01, task: 3, pose: PUFFLE_STAND, effect: { sprite: pufflehotellobbyTable01Station, idle: null, key: "pufflehotellobby_station_smoothie_play" } },
			{ trigger: pufflehotellobbySmoothieChair02, task: 3, pose: PUFFLE_STAND, effect: { sprite: pufflehotellobbyTable02Station, idle: null, key: "pufflehotellobby_station_smoothie_play" } },
			{ trigger: pufflehotellobbyBedStation01, task: 4, pose: PUFFLE_SLEEP, duration: STATION_TIME, sound: "pufflehotellobby_snoringLoopSFX" },
			{ trigger: pufflehotellobbyBedStation02, task: 4, pose: PUFFLE_SLEEP, duration: STATION_TIME, sound: "pufflehotellobby_snoringLoopSFX" }
		]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotellobbyPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyQuestBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyPetBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyElevatorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyBed02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyBed01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyChair01Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyChair02Btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobbyQuestButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotellobbyPlazaBtn.on("pointerover", () => {
			pufflehotellobbyPlazaBtnUp.visible = false;
			pufflehotellobbyPlazaBtnUp2.visible = false;
			pufflehotellobbyPlazaBtnUp3.visible = false;
			pufflehotellobbyPlazaBtnUp4.visible = false;
			pufflehotellobbyPlazaBtnUp5.visible = false;
			pufflehotellobbyPlazaBtnUp6.visible = false;
			pufflehotellobbyPlazaBtnDownOver.visible = true;
			this.audioManager.play("pufflehotellobby_sfxPlazaDoorOpen");
		});

		pufflehotellobbyPlazaBtn.on("pointerout", () => {
			pufflehotellobbyPlazaBtnUp.visible = true;
			pufflehotellobbyPlazaBtnUp2.visible = true;
			pufflehotellobbyPlazaBtnUp3.visible = true;
			pufflehotellobbyPlazaBtnUp4.visible = true;
			pufflehotellobbyPlazaBtnUp5.visible = true;
			pufflehotellobbyPlazaBtnUp6.visible = true;
			pufflehotellobbyPlazaBtnDownOver.visible = false;
			this.audioManager.play("pufflehotellobby_sfxPlazaDoorClose");
		});

		pufflehotellobbyPetBtn.on("pointerover", () => {
			pufflehotellobbyPetBtnUp.visible = false;
			pufflehotellobbyPetBtnDownOver.visible = true;
			this.audioManager.play("pufflehotellobby_sfxPetDoorOpen");
		});

		pufflehotellobbyPetBtn.on("pointerout", () => {
			pufflehotellobbyPetBtnUp.visible = true;
			pufflehotellobbyPetBtnDownOver.visible = false;
			this.audioManager.play("pufflehotellobby_sfxPetDoorClose");
		});

		pufflehotellobbyBed02Btn.on("pointerover", () => {
			pufflehotellobbyBed02BtnUp.visible = false;
			pufflehotellobbyBed02BtnUp2.visible = false;
			pufflehotellobbyBed02BtnDownOver.visible = true;
			pufflehotellobbyBed02BtnDownOver2.visible = true;
		});

		pufflehotellobbyBed02Btn.on("pointerout", () => {
			pufflehotellobbyBed02BtnUp.visible = true;
			pufflehotellobbyBed02BtnUp2.visible = true;
			pufflehotellobbyBed02BtnDownOver.visible = false;
			pufflehotellobbyBed02BtnDownOver2.visible = false;
		});

		pufflehotellobbyBed01Btn.on("pointerover", () => {
			pufflehotellobbyBed01BtnUp.visible = false;
			pufflehotellobbyBed01BtnUp2.visible = false;
			pufflehotellobbyBed01BtnDownOver.visible = true;
			pufflehotellobbyBed01BtnDownOver2.visible = true;
		});

		pufflehotellobbyBed01Btn.on("pointerout", () => {
			pufflehotellobbyBed01BtnUp.visible = true;
			pufflehotellobbyBed01BtnUp2.visible = true;
			pufflehotellobbyBed01BtnDownOver.visible = false;
			pufflehotellobbyBed01BtnDownOver2.visible = false;
		});

		pufflehotellobbyChair01Btn.on("pointerover", () => {
			pufflehotellobbyChair01BtnUp.visible = false;
			pufflehotellobbyChair01BtnUp2.visible = false;
			pufflehotellobbyChair01BtnDownOver.visible = true;
			pufflehotellobbyChair01BtnDownOver2.visible = true;
		});

		pufflehotellobbyChair01Btn.on("pointerout", () => {
			pufflehotellobbyChair01BtnUp.visible = true;
			pufflehotellobbyChair01BtnUp2.visible = true;
			pufflehotellobbyChair01BtnDownOver.visible = false;
			pufflehotellobbyChair01BtnDownOver2.visible = false;
		});

		pufflehotellobbyChair02Btn.on("pointerover", () => {
			pufflehotellobbyChair02BtnUp.visible = false;
			pufflehotellobbyChair02BtnUp2.visible = false;
			pufflehotellobbyChair02BtnDownOver.visible = true;
			pufflehotellobbyChair02BtnDownOver2.visible = true;
		});

		pufflehotellobbyChair02Btn.on("pointerout", () => {
			pufflehotellobbyChair02BtnUp.visible = true;
			pufflehotellobbyChair02BtnUp2.visible = true;
			pufflehotellobbyChair02BtnDownOver.visible = false;
			pufflehotellobbyChair02BtnDownOver2.visible = false;
		});

		pufflehotellobbyQuestButton.on("pointerover", () => {
			pufflehotellobbyQuestButtonUp.visible = false;
			pufflehotellobbyQuestButtonUp2.visible = false;
			pufflehotellobbyQuestButtonDownOver.visible = true;
			pufflehotellobbyQuestButtonDownOver2.visible = true;
		});

		pufflehotellobbyQuestButton.on("pointerout", () => {
			pufflehotellobbyQuestButtonUp.visible = true;
			pufflehotellobbyQuestButtonUp2.visible = true;
			pufflehotellobbyQuestButtonDownOver.visible = false;
			pufflehotellobbyQuestButtonDownOver2.visible = false;
		});

		pufflehotellobbyQuestButton.on("pointerup", () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});

		pufflehotellobbyElevatorBtn.on("pointerover", () => {
			pufflehotellobbyElevator.play("pufflehotellobby_elevator_animation_play");
			this.audioManager.play("pufflehotellobby_sound_291");
		});

		pufflehotellobbyElevatorBtn.on("pointerout", () => {
			pufflehotellobbyElevator.play("pufflehotellobby_elevator_animation_2_play");
			this.audioManager.play("pufflehotellobby_sound_292");
		});

		pufflehotellobbyQuestBtn.on("pointerover", () => {
			pufflehotellobbyQuestBoard.play("pufflehotellobby_quest_board_animation_play");
			this.audioManager.play("pufflehotellobby_sound_186");
		});

		pufflehotellobbyQuestBtn.on("pointerout", () => {
			pufflehotellobbyQuestBoard.stop();
			pufflehotellobbyQuestBoard.setFrame("DefineSprite_187/DefineSprite_187_0001");
		});

		pufflehotellobbyQuestBtn.on("pointerup", () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
		});
		pufflehotellobbyPlazaBtn.on("pointerup", () => {
			walkToPoint(this, 780, 300);
		});

		pufflehotellobbyElevatorBtn.on("pointerup", () => {
			walkToPoint(this, 90, 510);
		});

		pufflehotellobbyPetBtn.on("pointerup", () => {
			walkToPoint(this, 1430, 460);
		});

		pufflehotellobbyChair01Btn.on("pointerup", () => {
			walkToPoint(this, 296, 658);
		});

		pufflehotellobbyChair02Btn.on("pointerup", () => {
			walkToPoint(this, 366, 774);
		});

		pufflehotellobbyBed01Btn.on("pointerup", () => {
			walkToPoint(this, 1216, 792);
		});

		pufflehotellobbyBed02Btn.on("pointerup", () => {
			walkToPoint(this, 1360, 678);
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_LOBBY_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
