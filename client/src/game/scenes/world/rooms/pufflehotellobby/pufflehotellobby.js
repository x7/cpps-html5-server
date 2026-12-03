import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_HOTEL_ELEVATOR, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_HOTEL_LOBBY } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onCatalogTrigger } from "../../triggers/catalogTrigger";
import { PUFFLE_HOTEL_LOBBY_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"pufflehotellobby_sfxPetDoorClose.mp3",
	"pufflehotellobby_sfxPetDoorOpen.mp3",
	"pufflehotellobby_sfxPlazaDoorClose.mp3",
	"pufflehotellobby_sfxPlazaDoorOpen.mp3",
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
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pufflehotellobby",
			paths: ["assets/world/rooms/pufflehotellobby/pufflehotellobby-pack.json"]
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
		// pufflehotellobby_background_26
		const pufflehotellobby_background_26 = this.add.image(-104, 66.8, "pufflehotellobby", "DefineSprite_26");
		pufflehotellobby_background_26.setOrigin(0, 0);

		// pufflehotellobby_plaza_btn
		const pufflehotellobby_plaza_btn = this.add.image(675.4, 58.4, "pufflehotellobby", "Shape_40");
		pufflehotellobby_plaza_btn.setOrigin(0, 0);
		pufflehotellobby_plaza_btn.alpha = 0.001;

		// pufflehotellobby_plaza_btn_up
		const pufflehotellobby_plaza_btn_up = this.add.image(777.5, 75.3, "pufflehotellobby", "DefineSprite_28");
		pufflehotellobby_plaza_btn_up.setOrigin(0, 0);

		// pufflehotellobby_plaza_btn_up_2
		const pufflehotellobby_plaza_btn_up_2 = this.add.image(697.8, 75.3, "pufflehotellobby", "DefineSprite_30");
		pufflehotellobby_plaza_btn_up_2.setOrigin(0, 0);

		// pufflehotellobby_plaza_btn_down_over
		const pufflehotellobby_plaza_btn_down_over = this.add.image(697.8, 72.1, "pufflehotellobby", "Shape_39");
		pufflehotellobby_plaza_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_plaza_btn_down_over.visible = false;

		// pufflehotellobby_plaza_btn_up_3
		const pufflehotellobby_plaza_btn_up_3 = this.add.image(726.9673, 172.9116, "pufflehotellobby", "DefineSprite_32");
		pufflehotellobby_plaza_btn_up_3.setOrigin(0, 0);
		pufflehotellobby_plaza_btn_up_3.scaleX = 0.9551;
		pufflehotellobby_plaza_btn_up_3.scaleY = 0.9917;

		// pufflehotellobby_plaza_btn_up_4
		const pufflehotellobby_plaza_btn_up_4 = this.add.image(777.0673, 172.6125, "pufflehotellobby", "DefineSprite_34");
		pufflehotellobby_plaza_btn_up_4.setOrigin(0, 0);
		pufflehotellobby_plaza_btn_up_4.scaleX = 0.9551;
		pufflehotellobby_plaza_btn_up_4.scaleY = 0.9917;

		// pufflehotellobby_plaza_btn_up_5
		const pufflehotellobby_plaza_btn_up_5 = this.add.image(776.9, 174.9, "pufflehotellobby", "DefineSprite_36");
		pufflehotellobby_plaza_btn_up_5.setOrigin(0, 0);

		// pufflehotellobby_plaza_btn_up_6
		const pufflehotellobby_plaza_btn_up_6 = this.add.image(724.5, 175.2, "pufflehotellobby", "DefineSprite_38");
		pufflehotellobby_plaza_btn_up_6.setOrigin(0, 0);

		// pufflehotellobby_background_98
		const pufflehotellobby_background_98 = this.add.image(-121.5, -63.2, "pufflehotellobby", "DefineSprite_98");
		pufflehotellobby_background_98.setOrigin(0, 0);

		// pufflehotellobby_101
		const pufflehotellobby_101 = this.add.image(940.7, -53.5, "pufflehotellobby", "DefineSprite_101");
		pufflehotellobby_101.setOrigin(0, 0);

		// pufflehotellobby_103
		const pufflehotellobby_103 = this.add.image(508.1, 72.5, "pufflehotellobby", "DefineSprite_103");
		pufflehotellobby_103.setOrigin(0, 0);

		// pufflehotellobby_107
		const pufflehotellobby_107 = this.add.image(1235.2, 121.7, "pufflehotellobby", "DefineSprite_107");
		pufflehotellobby_107.setOrigin(0, 0);

		// pufflehotellobby_109
		const pufflehotellobby_109 = this.add.image(931.3, 460.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109.setOrigin(0, 0);
		pufflehotellobby_109.scaleX = 1.0231;
		pufflehotellobby_109.scaleY = 0.8508;

		// pufflehotellobby_109_2
		const pufflehotellobby_109_2 = this.add.image(872.1, 447.1441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109_2.setOrigin(0, 0);
		pufflehotellobby_109_2.scaleX = 1.0231;
		pufflehotellobby_109_2.scaleY = 0.8508;

		// pufflehotellobby_109_3
		const pufflehotellobby_109_3 = this.add.image(990.6, 483.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109_3.setOrigin(0, 0);
		pufflehotellobby_109_3.scaleX = 1.0231;
		pufflehotellobby_109_3.scaleY = 0.8508;

		// pufflehotellobby_109_4
		const pufflehotellobby_109_4 = this.add.image(640.7, 460.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109_4.setOrigin(0, 0);
		pufflehotellobby_109_4.scaleX = 1.0231;
		pufflehotellobby_109_4.scaleY = -0.8508;
		pufflehotellobby_109_4.angle = 180;

		// pufflehotellobby_109_5
		const pufflehotellobby_109_5 = this.add.image(699.9, 447.1441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109_5.setOrigin(0, 0);
		pufflehotellobby_109_5.scaleX = 1.0231;
		pufflehotellobby_109_5.scaleY = -0.8508;
		pufflehotellobby_109_5.angle = 180;

		// pufflehotellobby_109_6
		const pufflehotellobby_109_6 = this.add.image(581.4, 483.7441, "pufflehotellobby", "DefineSprite_109");
		pufflehotellobby_109_6.setOrigin(0, 0);
		pufflehotellobby_109_6.scaleX = 1.0231;
		pufflehotellobby_109_6.scaleY = -0.8508;
		pufflehotellobby_109_6.angle = 180;

		// pufflehotellobby_117
		const pufflehotellobby_117 = this.add.image(512, 433.7, "pufflehotellobby", "DefineSprite_117");
		pufflehotellobby_117.setOrigin(0, 0);

		// pufflehotellobby_149_static
		const pufflehotellobby_149_static = this.add.image(682.3, 403.5, "pufflehotellobby", "DefineSprite_149/DefineSprite_149_static");
		pufflehotellobby_149_static.setOrigin(0, 0);

		// pufflehotellobby_149
		const pufflehotellobby_149 = this.add.sprite(682.3, 403.5, "pufflehotellobby", "DefineSprite_149/DefineSprite_149_0001");
		pufflehotellobby_149.setOrigin(0, 0);

		// pufflehotellobby_quest_board
		const pufflehotellobby_quest_board = this.add.sprite(629.2, 415.9, "pufflehotellobby", "DefineSprite_187/DefineSprite_187_0001");
		pufflehotellobby_quest_board.setOrigin(0, 0);

		// pufflehotellobby_quest_btn
		const pufflehotellobby_quest_btn = this.add.image(635.6, 415.9, "pufflehotellobby", "Shape_178");
		pufflehotellobby_quest_btn.setOrigin(0, 0);
		pufflehotellobby_quest_btn.alpha = 0.001;

		// pufflehotellobby_189
		const pufflehotellobby_189 = this.add.image(628.6, 280.3, "pufflehotellobby", "DefineSprite_189");
		pufflehotellobby_189.setOrigin(0, 0);

		// pufflehotellobby_191
		const pufflehotellobby_191 = this.add.image(626.3, 101.3, "pufflehotellobby", "DefineSprite_191");
		pufflehotellobby_191.setOrigin(0, 0);

		// pufflehotellobby_194
		const pufflehotellobby_194 = this.add.image(866, 280.3, "pufflehotellobby", "DefineSprite_194");
		pufflehotellobby_194.setOrigin(0, 0);

		// pufflehotellobby_196
		const pufflehotellobby_196 = this.add.image(863.3, 98.9, "pufflehotellobby", "DefineSprite_196");
		pufflehotellobby_196.setOrigin(0, 0);

		// pufflehotellobby_right_wall
		const pufflehotellobby_right_wall = this.add.image(962.6, -13.3, "pufflehotellobby", "pufflehotellobby_right_wall_idle_0001");
		pufflehotellobby_right_wall.setOrigin(0, 0);

		// pufflehotellobby_pet_pillar1_241
		const pufflehotellobby_pet_pillar1_241 = this.add.image(1342.5, 191.2, "pufflehotellobby", "DefineSprite_241");
		pufflehotellobby_pet_pillar1_241.setOrigin(0, 0);
		pufflehotellobby_pet_pillar1_241.setTint(0xebf0eb);

		// pufflehotellobby_pet_btn
		const pufflehotellobby_pet_btn = this.add.image(1403.7, 204.3, "pufflehotellobby", "Shape_246");
		pufflehotellobby_pet_btn.setOrigin(0, 0);
		pufflehotellobby_pet_btn.alpha = 0.001;

		// pufflehotellobby_pet_btn_down_over_up
		const pufflehotellobby_pet_btn_down_over_up = this.add.image(1413, 218.6, "pufflehotellobby", "DefineSprite_243");
		pufflehotellobby_pet_btn_down_over_up.setOrigin(0, 0);
		pufflehotellobby_pet_btn_down_over_up.setTint(0xebf0eb);

		// pufflehotellobby_pet_btn_up
		const pufflehotellobby_pet_btn_up = this.add.image(1410, 218.6, "pufflehotellobby", "Shape_244");
		pufflehotellobby_pet_btn_up.setOrigin(0, 0);
		pufflehotellobby_pet_btn_up.setTint(0xebf0eb);

		// pufflehotellobby_pet_btn_down_over
		const pufflehotellobby_pet_btn_down_over = this.add.image(1413.2, 219.6, "pufflehotellobby", "Shape_245");
		pufflehotellobby_pet_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_pet_btn_down_over.setTint(0xebf0eb);
		pufflehotellobby_pet_btn_down_over.visible = false;

		// pufflehotellobby_250
		const pufflehotellobby_250 = this.add.image(332.5008, 221.675, "pufflehotellobby", "DefineSprite_250");
		pufflehotellobby_250.setOrigin(0, 0);
		pufflehotellobby_250.scaleX = 1.0084;
		pufflehotellobby_250.scaleY = 0.9427;

		// pufflehotellobby_left_wall
		const pufflehotellobby_left_wall = this.add.image(-101.2, -16.6, "pufflehotellobby", "pufflehotellobby_left_wall_idle_0001");
		pufflehotellobby_left_wall.setOrigin(0, 0);

		// pufflehotellobby_elevator
		const pufflehotellobby_elevator = this.add.sprite(-113.7, 56, "pufflehotellobby", "DefineSprite_293/DefineSprite_293_0001");
		pufflehotellobby_elevator.setOrigin(0, 0);

		// pufflehotellobby_elevator_btn
		const pufflehotellobby_elevator_btn = this.add.image(-78.9, 166.7, "pufflehotellobby", "Shape_287");
		pufflehotellobby_elevator_btn.setOrigin(0, 0);
		pufflehotellobby_elevator_btn.alpha = 0.001;

		// pufflehotellobby_pet_shop_entrance
		const pufflehotellobby_pet_shop_entrance = this.add.sprite(1295.1, 4.6, "pufflehotellobby", "DefineSprite_308/DefineSprite_308_0001");
		pufflehotellobby_pet_shop_entrance.setOrigin(0, 0);

		// pufflehotellobby_321
		const pufflehotellobby_321 = this.add.image(280.3, 182.6, "pufflehotellobby", "DefineSprite_321");
		pufflehotellobby_321.setOrigin(0, 0);

		// pufflehotellobby_323
		const pufflehotellobby_323 = this.add.image(880.5, -20.2, "pufflehotellobby", "DefineSprite_323");
		pufflehotellobby_323.setOrigin(0, 0);

		// pufflehotellobby_325
		const pufflehotellobby_325 = this.add.image(909.4, 88.1, "pufflehotellobby", "DefineSprite_325");
		pufflehotellobby_325.setOrigin(0, 0);

		// pufflehotellobby_323_2
		const pufflehotellobby_323_2 = this.add.image(670.7, -20.2, "pufflehotellobby", "DefineSprite_323");
		pufflehotellobby_323_2.setOrigin(0, 0);
		pufflehotellobby_323_2.scaleX = 1.0022;
		pufflehotellobby_323_2.scaleY = -1.0005;
		pufflehotellobby_323_2.angle = 180;

		// pufflehotellobby_328
		const pufflehotellobby_328 = this.add.image(640, 88.1, "pufflehotellobby", "DefineSprite_328");
		pufflehotellobby_328.setOrigin(0, 0);
		pufflehotellobby_328.scaleX = 1.0119;
		pufflehotellobby_328.scaleY = -1.0008;
		pufflehotellobby_328.angle = 180;

		// pufflehotellobby_336
		const pufflehotellobby_336 = this.add.image(1402.5, 732.5, "pufflehotellobby", "DefineSprite_336");
		pufflehotellobby_336.setOrigin(0, 0);

		// pufflehotellobby_bed02_btn
		const pufflehotellobby_bed02_btn = this.add.image(1292.9, 631, "pufflehotellobby", "Shape_346");
		pufflehotellobby_bed02_btn.setOrigin(0, 0);
		pufflehotellobby_bed02_btn.alpha = 0.001;

		// pufflehotellobby_bed02_btn_up
		const pufflehotellobby_bed02_btn_up = this.add.image(1628.2702, 626.5308, "pufflehotellobby", "DefineSprite_344");
		pufflehotellobby_bed02_btn_up.setOrigin(0, 0);

		// pufflehotellobby_bed02_btn_down_over
		const pufflehotellobby_bed02_btn_down_over = this.add.image(1288.2702, 626.5308, "pufflehotellobby", "DefineSprite_344");
		pufflehotellobby_bed02_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_bed02_btn_down_over.visible = false;

		// pufflehotellobby_bed02_btn_up_2
		const pufflehotellobby_bed02_btn_up_2 = this.add.image(1292.7801, 629.7, "pufflehotellobby", "DefineSprite_345");
		pufflehotellobby_bed02_btn_up_2.setOrigin(0, 0);

		// pufflehotellobby_bed02_btn_down_over_2
		const pufflehotellobby_bed02_btn_down_over_2 = this.add.image(1632.7801, 629.7, "pufflehotellobby", "DefineSprite_345");
		pufflehotellobby_bed02_btn_down_over_2.setOrigin(0, 0);
		pufflehotellobby_bed02_btn_down_over_2.visible = false;

		// pufflehotellobby_bed01_btn
		const pufflehotellobby_bed01_btn = this.add.image(1142.5, 735.3, "pufflehotellobby", "Shape_353");
		pufflehotellobby_bed01_btn.setOrigin(0, 0);
		pufflehotellobby_bed01_btn.alpha = 0.001;

		// pufflehotellobby_bed01_btn_up
		const pufflehotellobby_bed01_btn_up = this.add.image(1636.4462, 732.7559, "pufflehotellobby", "DefineSprite_351");
		pufflehotellobby_bed01_btn_up.setOrigin(0, 0);

		// pufflehotellobby_bed01_btn_down_over
		const pufflehotellobby_bed01_btn_down_over = this.add.image(1136.4462, 732.7559, "pufflehotellobby", "DefineSprite_351");
		pufflehotellobby_bed01_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_bed01_btn_down_over.visible = false;

		// pufflehotellobby_bed01_btn_up_2
		const pufflehotellobby_bed01_btn_up_2 = this.add.image(1141.4, 736.4, "pufflehotellobby", "DefineSprite_352");
		pufflehotellobby_bed01_btn_up_2.setOrigin(0, 0);

		// pufflehotellobby_bed01_btn_down_over_2
		const pufflehotellobby_bed01_btn_down_over_2 = this.add.image(1641.4, 736.4, "pufflehotellobby", "DefineSprite_352");
		pufflehotellobby_bed01_btn_down_over_2.setOrigin(0, 0);
		pufflehotellobby_bed01_btn_down_over_2.visible = false;

		// pufflehotellobby_357
		const pufflehotellobby_357 = this.add.image(120.6, 504.5, "pufflehotellobby", "DefineSprite_357");
		pufflehotellobby_357.setOrigin(0, 0);

		// pufflehotellobby_359
		const pufflehotellobby_359 = this.add.image(130.3, 620.4, "pufflehotellobby", "DefineSprite_359");
		pufflehotellobby_359.setOrigin(0, 0);

		// pufflehotellobby_374
		const pufflehotellobby_374 = this.add.image(-121.5, 505.7, "pufflehotellobby", "DefineSprite_374");
		pufflehotellobby_374.setOrigin(0, 0);

		// pufflehotellobby_377
		const pufflehotellobby_377 = this.add.image(-43.2, 730, "pufflehotellobby", "DefineSprite_377");
		pufflehotellobby_377.setOrigin(0, 0);

		// pufflehotellobby_379
		const pufflehotellobby_379 = this.add.image(-16.1, 852, "pufflehotellobby", "DefineSprite_379");
		pufflehotellobby_379.setOrigin(0, 0);

		// pufflehotellobby_381
		const pufflehotellobby_381 = this.add.image(28.3, 898.8, "pufflehotellobby", "DefineSprite_381");
		pufflehotellobby_381.setOrigin(0, 0);

		// pufflehotellobby_383
		const pufflehotellobby_383 = this.add.image(563, 783.7, "pufflehotellobby", "DefineSprite_383");
		pufflehotellobby_383.setOrigin(0, 0);

		// pufflehotellobby_smoothie_chair01_385
		const pufflehotellobby_smoothie_chair01_385 = this.add.image(342.6, 594.7, "pufflehotellobby", "DefineSprite_385");
		pufflehotellobby_smoothie_chair01_385.setOrigin(0, 0);

		// pufflehotellobby_chair01_btn
		const pufflehotellobby_chair01_btn = this.add.image(246, 598.5, "pufflehotellobby", "Shape_390");
		pufflehotellobby_chair01_btn.setOrigin(0, 0);
		pufflehotellobby_chair01_btn.alpha = 0.001;

		// pufflehotellobby_chair01_btn_up
		const pufflehotellobby_chair01_btn_up = this.add.image(-262.4593, 596.6906, "pufflehotellobby", "DefineSprite_388");
		pufflehotellobby_chair01_btn_up.setOrigin(0, 0);

		// pufflehotellobby_chair01_btn_down_over
		const pufflehotellobby_chair01_btn_down_over = this.add.image(257.5407, 596.6906, "pufflehotellobby", "DefineSprite_388");
		pufflehotellobby_chair01_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_chair01_btn_down_over.visible = false;

		// pufflehotellobby_chair01_btn_up_2
		const pufflehotellobby_chair01_btn_up_2 = this.add.image(260.6, 599, "pufflehotellobby", "DefineSprite_389");
		pufflehotellobby_chair01_btn_up_2.setOrigin(0, 0);

		// pufflehotellobby_chair01_btn_down_over_2
		const pufflehotellobby_chair01_btn_down_over_2 = this.add.image(-259.4, 599, "pufflehotellobby", "DefineSprite_389");
		pufflehotellobby_chair01_btn_down_over_2.setOrigin(0, 0);
		pufflehotellobby_chair01_btn_down_over_2.visible = false;

		// pufflehotellobby_394
		const pufflehotellobby_394 = this.add.image(388, 640, "pufflehotellobby", "DefineSprite_394");
		pufflehotellobby_394.setOrigin(0, 0);

		// pufflehotellobby_table01
		const pufflehotellobby_table01 = this.add.sprite(-435.8639, 662.1241, "pufflehotellobby", "DefineSprite_428/DefineSprite_428_0001");
		pufflehotellobby_table01.setOrigin(0, 0);
		pufflehotellobby_table01.scaleY = 0.8522;

		// pufflehotellobby_chair02_btn
		const pufflehotellobby_chair02_btn = this.add.image(301, 709, "pufflehotellobby", "Shape_433");
		pufflehotellobby_chair02_btn.setOrigin(0, 0);
		pufflehotellobby_chair02_btn.alpha = 0.001;

		// pufflehotellobby_chair02_btn_up
		const pufflehotellobby_chair02_btn_up = this.add.image(-278.7142, 707.5806, "pufflehotellobby", "DefineSprite_431");
		pufflehotellobby_chair02_btn_up.setOrigin(0, 0);

		// pufflehotellobby_chair02_btn_down_over
		const pufflehotellobby_chair02_btn_down_over = this.add.image(321.2858, 707.5806, "pufflehotellobby", "DefineSprite_431");
		pufflehotellobby_chair02_btn_down_over.setOrigin(0, 0);
		pufflehotellobby_chair02_btn_down_over.visible = false;

		// pufflehotellobby_chair02_btn_up_2
		const pufflehotellobby_chair02_btn_up_2 = this.add.image(324.6, 710.1, "pufflehotellobby", "DefineSprite_432");
		pufflehotellobby_chair02_btn_up_2.setOrigin(0, 0);

		// pufflehotellobby_chair02_btn_down_over_2
		const pufflehotellobby_chair02_btn_down_over_2 = this.add.image(-275.4, 710.1, "pufflehotellobby", "DefineSprite_432");
		pufflehotellobby_chair02_btn_down_over_2.setOrigin(0, 0);
		pufflehotellobby_chair02_btn_down_over_2.visible = false;

		// pufflehotellobby_table02
		const pufflehotellobby_table02 = this.add.sprite(-461.2749, 777.0331, "pufflehotellobby", "DefineSprite_444/DefineSprite_444_0001");
		pufflehotellobby_table02.setOrigin(0, 0);
		pufflehotellobby_table02.scaleX = 1.0008;
		pufflehotellobby_table02.scaleY = 0.9634;

		// pufflehotellobby_446
		const pufflehotellobby_446 = this.add.image(393.7, 680, "pufflehotellobby", "DefineSprite_446");
		pufflehotellobby_446.setOrigin(0, 0);

		// pufflehotellobby_450
		const pufflehotellobby_450 = this.add.image(452.8, 651.8, "pufflehotellobby", "DefineSprite_450");
		pufflehotellobby_450.setOrigin(0, 0);

		// pufflehotellobby_452
		const pufflehotellobby_452 = this.add.image(503.3, 760, "pufflehotellobby", "DefineSprite_452");
		pufflehotellobby_452.setOrigin(0, 0);

		// pufflehotellobby_454
		const pufflehotellobby_454 = this.add.image(1154.9, 594.7, "pufflehotellobby", "DefineSprite_454");
		pufflehotellobby_454.setOrigin(0, 0);

		// pufflehotellobby_456
		const pufflehotellobby_456 = this.add.image(1096.5, 640, "pufflehotellobby", "DefineSprite_456");
		pufflehotellobby_456.setOrigin(0, 0);

		// pufflehotellobby_458
		const pufflehotellobby_458 = this.add.image(1037.3, 680, "pufflehotellobby", "DefineSprite_458");
		pufflehotellobby_458.setOrigin(0, 0);

		// pufflehotellobby_460
		const pufflehotellobby_460 = this.add.image(1013, 720, "pufflehotellobby", "DefineSprite_460");
		pufflehotellobby_460.setOrigin(0, 0);

		// pufflehotellobby_462
		const pufflehotellobby_462 = this.add.image(1011, 760, "pufflehotellobby", "DefineSprite_462");
		pufflehotellobby_462.setOrigin(0, 0);

		// pufflehotellobby_464
		const pufflehotellobby_464 = this.add.image(1459.4, 439.5, "pufflehotellobby", "DefineSprite_464");
		pufflehotellobby_464.setOrigin(0, 0);

		// pufflehotellobby_foreground_472
		const pufflehotellobby_foreground_472 = this.add.image(-107.3, -11.4, "pufflehotellobby", "DefineSprite_472");
		pufflehotellobby_foreground_472.setOrigin(0, 0);

		// pufflehotellobby_quest_button
		const pufflehotellobby_quest_button = this.add.image(1366.8101, 801.02, "pufflehotellobby", "Shape_478");
		pufflehotellobby_quest_button.setOrigin(0, 0);
		pufflehotellobby_quest_button.scaleX = 0.9;
		pufflehotellobby_quest_button.scaleY = 0.9;
		pufflehotellobby_quest_button.alpha = 0.001;

		// pufflehotellobby_quest_button_up
		const pufflehotellobby_quest_button_up = this.add.image(1371.4, 813.1699, "pufflehotellobby", "Shape_474");
		pufflehotellobby_quest_button_up.setOrigin(0, 0);
		pufflehotellobby_quest_button_up.scaleX = 0.9;
		pufflehotellobby_quest_button_up.scaleY = 0.9;

		// pufflehotellobby_quest_button_down_over
		const pufflehotellobby_quest_button_down_over = this.add.image(1391.7057, 808.2818, "pufflehotellobby", "Shape_474");
		pufflehotellobby_quest_button_down_over.setOrigin(0, 0);
		pufflehotellobby_quest_button_down_over.scaleX = 0.9444;
		pufflehotellobby_quest_button_down_over.scaleY = 0.9444;
		pufflehotellobby_quest_button_down_over.angle = 10.5537;
		pufflehotellobby_quest_button_down_over.visible = false;

		// pufflehotellobby_quest_button_up_2
		const pufflehotellobby_quest_button_up_2 = this.add.image(1389.5799, 816.4999, "pufflehotellobby", "DefineSprite_477");
		pufflehotellobby_quest_button_up_2.setOrigin(0, 0);
		pufflehotellobby_quest_button_up_2.scaleX = 0.9;
		pufflehotellobby_quest_button_up_2.scaleY = 0.9;
		pufflehotellobby_quest_button_up_2.angle = -9.7195;

		// pufflehotellobby_quest_button_down_over_2
		const pufflehotellobby_quest_button_down_over_2 = this.add.image(1409.8298, 815.1499, "pufflehotellobby", "DefineSprite_477");
		pufflehotellobby_quest_button_down_over_2.setOrigin(0, 0);
		pufflehotellobby_quest_button_down_over_2.scaleX = 0.9444;
		pufflehotellobby_quest_button_down_over_2.scaleY = 0.9444;
		pufflehotellobby_quest_button_down_over_2.angle = 0.834;
		pufflehotellobby_quest_button_down_over_2.visible = false;

		// pufflehotellobby_block
		const pufflehotellobby_block = this.add.image(-96, 0, "pufflehotellobby", "DefineSprite_482");
		pufflehotellobby_block.setOrigin(0, 0);
		pufflehotellobby_block.visible = false;

		// pufflehotellobby_plaza
		const pufflehotellobby_plaza = this.add.image(676, 279.9, "pufflehotellobby", "DefineSprite_484");
		pufflehotellobby_plaza.setOrigin(0, 0);
		pufflehotellobby_plaza.visible = false;

		// pufflehotellobby_elevator_2
		const pufflehotellobby_elevator_2 = this.add.image(-37.7, 475.4, "pufflehotellobby", "DefineSprite_486");
		pufflehotellobby_elevator_2.setOrigin(0, 0);
		pufflehotellobby_elevator_2.visible = false;

		// pufflehotellobby_pet
		const pufflehotellobby_pet = this.add.image(1361.4, 430.4, "pufflehotellobby", "DefineSprite_488");
		pufflehotellobby_pet.setOrigin(0, 0);
		pufflehotellobby_pet.visible = false;

		// pufflehotellobby_smoothie_chair01
		const pufflehotellobby_smoothie_chair01 = this.add.image(266, 638, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobby_smoothie_chair01.setOrigin(0, 0);
		pufflehotellobby_smoothie_chair01.visible = false;

		// pufflehotellobby_smoothie_chair02
		const pufflehotellobby_smoothie_chair02 = this.add.image(334, 754, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobby_smoothie_chair02.setOrigin(0, 0);
		pufflehotellobby_smoothie_chair02.visible = false;

		// pufflehotellobby_bed_station01
		const pufflehotellobby_bed_station01 = this.add.image(1186, 772, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobby_bed_station01.setOrigin(0, 0);
		pufflehotellobby_bed_station01.visible = false;

		// pufflehotellobby_bed_station02
		const pufflehotellobby_bed_station02 = this.add.image(1330, 658, "pufflehotellobby", "DefineSprite_490");
		pufflehotellobby_bed_station02.setOrigin(0, 0);
		pufflehotellobby_bed_station02.visible = false;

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

		pufflehotellobby_149.play("pufflehotellobby_149_animation_play");
		// Creating animations ends here

		// puffle_hotel_lobby_walking_trigger
		const puffle_hotel_lobby_walking_trigger = this.physics.add.sprite(801, 477, "puffle_hotel_lobby_walking_trigger");
		puffle_hotel_lobby_walking_trigger.alpha = 0.001;
		puffle_hotel_lobby_walking_trigger.alphaTopLeft = 0.001;
		puffle_hotel_lobby_walking_trigger.alphaTopRight = 0.001;
		puffle_hotel_lobby_walking_trigger.alphaBottomLeft = 0.001;
		puffle_hotel_lobby_walking_trigger.alphaBottomRight = 0.001;
		puffle_hotel_lobby_walking_trigger.body.setSize(1710, 960, false);

		// puffle_hotel_lobby_pet_shop_trigger
		const puffle_hotel_lobby_pet_shop_trigger = this.physics.add.sprite(1501, 422, "pufflehotellobby", "Trigger_puffle_hotel_lobby_pet_shop_trigger");
		puffle_hotel_lobby_pet_shop_trigger.alpha = 0.001;
		puffle_hotel_lobby_pet_shop_trigger.alphaTopLeft = 0.001;
		puffle_hotel_lobby_pet_shop_trigger.alphaTopRight = 0.001;
		puffle_hotel_lobby_pet_shop_trigger.alphaBottomLeft = 0.001;
		puffle_hotel_lobby_pet_shop_trigger.alphaBottomRight = 0.001;
		puffle_hotel_lobby_pet_shop_trigger.body.setSize(162, 73, false);

		// puffle_hotel_lobby_plaza_trigger_png
		const puffle_hotel_lobby_plaza_trigger_png = this.physics.add.sprite(806, 273, "pufflehotellobby", "Trigger_puffle_hotel_lobby_plaza_trigger");
		puffle_hotel_lobby_plaza_trigger_png.alpha = 0.001;
		puffle_hotel_lobby_plaza_trigger_png.alphaTopLeft = 0.001;
		puffle_hotel_lobby_plaza_trigger_png.alphaTopRight = 0.001;
		puffle_hotel_lobby_plaza_trigger_png.alphaBottomLeft = 0.001;
		puffle_hotel_lobby_plaza_trigger_png.alphaBottomRight = 0.001;
		puffle_hotel_lobby_plaza_trigger_png.body.setSize(200, 29, false);

		// pufflehotellobby_elevator_trigger
		const pufflehotellobby_elevator_trigger = this.add.rectangle(84, 523.5, 168, 97);
		pufflehotellobby_elevator_trigger.alpha = 0.001;
		pufflehotellobby_elevator_trigger.isFilled = true;
		this.physics.add.existing(pufflehotellobby_elevator_trigger);

		this.collisionMap = this.createCollisionMap(this, 801, 477, "puffle_hotel_lobby_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([puffle_hotel_lobby_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([puffle_hotel_lobby_pet_shop_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_PET_SHOP);
		}]);

		this.triggers.push([puffle_hotel_lobby_plaza_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_PLAZA);
		}]);

		this.triggers.push([pufflehotellobby_elevator_trigger, () => {
			onCatalogTrigger(this, SCENE_CLOSEUP_HOTEL_ELEVATOR);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		pufflehotellobby_plaza_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_quest_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_pet_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_elevator_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_bed02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_bed01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_chair01_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_chair02_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		pufflehotellobby_quest_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflehotellobby_plaza_btn.on("pointerover", () => {
			pufflehotellobby_plaza_btn_up.visible = false;
			pufflehotellobby_plaza_btn_up_2.visible = false;
			pufflehotellobby_plaza_btn_up_3.visible = false;
			pufflehotellobby_plaza_btn_up_4.visible = false;
			pufflehotellobby_plaza_btn_up_5.visible = false;
			pufflehotellobby_plaza_btn_up_6.visible = false;
			pufflehotellobby_plaza_btn_down_over.visible = true;
			// TODO: plazaDoorRollOver()
		});

		pufflehotellobby_plaza_btn.on("pointerout", () => {
			pufflehotellobby_plaza_btn_up.visible = true;
			pufflehotellobby_plaza_btn_up_2.visible = true;
			pufflehotellobby_plaza_btn_up_3.visible = true;
			pufflehotellobby_plaza_btn_up_4.visible = true;
			pufflehotellobby_plaza_btn_up_5.visible = true;
			pufflehotellobby_plaza_btn_up_6.visible = true;
			pufflehotellobby_plaza_btn_down_over.visible = false;
			// TODO: plazaDoorRollOut()
		});

		pufflehotellobby_pet_btn.on("pointerover", () => {
			pufflehotellobby_pet_btn_up.visible = false;
			pufflehotellobby_pet_btn_down_over.visible = true;
			// TODO: petDoorRollOver()
		});

		pufflehotellobby_pet_btn.on("pointerout", () => {
			pufflehotellobby_pet_btn_up.visible = true;
			pufflehotellobby_pet_btn_down_over.visible = false;
			// TODO: petDoorRollOut()
		});

		pufflehotellobby_bed02_btn.on("pointerover", () => {
			pufflehotellobby_bed02_btn_up.visible = false;
			pufflehotellobby_bed02_btn_up_2.visible = false;
			pufflehotellobby_bed02_btn_down_over.visible = true;
			pufflehotellobby_bed02_btn_down_over_2.visible = true;
		});

		pufflehotellobby_bed02_btn.on("pointerout", () => {
			pufflehotellobby_bed02_btn_up.visible = true;
			pufflehotellobby_bed02_btn_up_2.visible = true;
			pufflehotellobby_bed02_btn_down_over.visible = false;
			pufflehotellobby_bed02_btn_down_over_2.visible = false;
		});

		pufflehotellobby_bed01_btn.on("pointerover", () => {
			pufflehotellobby_bed01_btn_up.visible = false;
			pufflehotellobby_bed01_btn_up_2.visible = false;
			pufflehotellobby_bed01_btn_down_over.visible = true;
			pufflehotellobby_bed01_btn_down_over_2.visible = true;
		});

		pufflehotellobby_bed01_btn.on("pointerout", () => {
			pufflehotellobby_bed01_btn_up.visible = true;
			pufflehotellobby_bed01_btn_up_2.visible = true;
			pufflehotellobby_bed01_btn_down_over.visible = false;
			pufflehotellobby_bed01_btn_down_over_2.visible = false;
		});

		pufflehotellobby_chair01_btn.on("pointerover", () => {
			pufflehotellobby_chair01_btn_up.visible = false;
			pufflehotellobby_chair01_btn_up_2.visible = false;
			pufflehotellobby_chair01_btn_down_over.visible = true;
			pufflehotellobby_chair01_btn_down_over_2.visible = true;
		});

		pufflehotellobby_chair01_btn.on("pointerout", () => {
			pufflehotellobby_chair01_btn_up.visible = true;
			pufflehotellobby_chair01_btn_up_2.visible = true;
			pufflehotellobby_chair01_btn_down_over.visible = false;
			pufflehotellobby_chair01_btn_down_over_2.visible = false;
		});

		pufflehotellobby_chair02_btn.on("pointerover", () => {
			pufflehotellobby_chair02_btn_up.visible = false;
			pufflehotellobby_chair02_btn_up_2.visible = false;
			pufflehotellobby_chair02_btn_down_over.visible = true;
			pufflehotellobby_chair02_btn_down_over_2.visible = true;
		});

		pufflehotellobby_chair02_btn.on("pointerout", () => {
			pufflehotellobby_chair02_btn_up.visible = true;
			pufflehotellobby_chair02_btn_up_2.visible = true;
			pufflehotellobby_chair02_btn_down_over.visible = false;
			pufflehotellobby_chair02_btn_down_over_2.visible = false;
		});

		pufflehotellobby_quest_button.on("pointerover", () => {
			pufflehotellobby_quest_button_up.visible = false;
			pufflehotellobby_quest_button_up_2.visible = false;
			pufflehotellobby_quest_button_down_over.visible = true;
			pufflehotellobby_quest_button_down_over_2.visible = true;
		});

		pufflehotellobby_quest_button.on("pointerout", () => {
			pufflehotellobby_quest_button_up.visible = true;
			pufflehotellobby_quest_button_up_2.visible = true;
			pufflehotellobby_quest_button_down_over.visible = false;
			pufflehotellobby_quest_button_down_over_2.visible = false;
		});

		pufflehotellobby_quest_button.on("pointerup", () => {
			// TODO: showContentPopup()
		});

		pufflehotellobby_elevator_btn.on("pointerover", () => {
			pufflehotellobby_elevator.play("pufflehotellobby_elevator_animation_play");
			this.audioManager.play("pufflehotellobby_sound_291");
		});

		pufflehotellobby_elevator_btn.on("pointerout", () => {
			pufflehotellobby_elevator.play("pufflehotellobby_elevator_animation_2_play");
			this.audioManager.play("pufflehotellobby_sound_292");
		});

		pufflehotellobby_quest_btn.on("pointerover", () => {
			pufflehotellobby_quest_board.play("pufflehotellobby_quest_board_animation_play");
			this.audioManager.play("pufflehotellobby_sound_186");
		});

		pufflehotellobby_quest_btn.on("pointerout", () => {
			pufflehotellobby_quest_board.stop();
			pufflehotellobby_quest_board.setFrame("DefineSprite_187/DefineSprite_187_0001");
		});

		pufflehotellobby_quest_btn.on("pointerup", () => {
			// TODO: showContentPopup()
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_HOTEL_LOBBY_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
