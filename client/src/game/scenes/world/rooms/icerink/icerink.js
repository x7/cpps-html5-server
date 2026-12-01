import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_SCHOOL, SCENE_ROOM_SNOW_FORTS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

export class IceRinkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_RINK);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "icerink",
			paths: ["assets/world/rooms/icerink/icerink-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "ice_hockey_walk_trigger",
			"paths": ["assets/world/rooms/icerink/ice_hockey_walk_trigger.png"]
		});
	}

	createContent() {
		// icerink_bounding_box
		const icerink_bounding_box = this.add.image(90, 234, "icerink", "DefineSprite_89");
		icerink_bounding_box.setOrigin(0, 0);

		// icerink_puck
		const icerink_puck = this.add.image(746, 523, "icerink", "DefineSprite_91");
		icerink_puck.setOrigin(0, 0);

		// icerink_p9
		const icerink_p9 = this.add.image(296, 396, "icerink", "DefineSprite_93");
		icerink_p9.setOrigin(0, 0);

		// icerink_p1
		const icerink_p1 = this.add.image(1288, 498, "icerink", "DefineSprite_93");
		icerink_p1.setOrigin(0, 0);

		// icerink_p8
		const icerink_p8 = this.add.image(192, 502, "icerink", "DefineSprite_93");
		icerink_p8.setOrigin(0, 0);

		// icerink_p7
		const icerink_p7 = this.add.image(178, 642, "icerink", "DefineSprite_93");
		icerink_p7.setOrigin(0, 0);

		// icerink_p6
		const icerink_p6 = this.add.image(278, 730, "icerink", "DefineSprite_93");
		icerink_p6.setOrigin(0, 0);

		// icerink_p5
		const icerink_p5 = this.add.image(420, 786, "icerink", "DefineSprite_93");
		icerink_p5.setOrigin(0, 0);

		// icerink_p4
		const icerink_p4 = this.add.image(1112, 782, "icerink", "DefineSprite_93");
		icerink_p4.setOrigin(0, 0);

		// icerink_p3
		const icerink_p3 = this.add.image(1238, 716, "icerink", "DefineSprite_93");
		icerink_p3.setOrigin(0, 0);

		// icerink_p2
		const icerink_p2 = this.add.image(1310, 628, "icerink", "DefineSprite_93");
		icerink_p2.setOrigin(0, 0);

		// icerink_p10
		const icerink_p10 = this.add.image(474, 356, "icerink", "DefineSprite_93");
		icerink_p10.setOrigin(0, 0);

		// icerink_p0
		const icerink_p0 = this.add.image(1200, 400, "icerink", "DefineSprite_93");
		icerink_p0.setOrigin(0, 0);

		// icerink_p11
		const icerink_p11 = this.add.image(1044, 357, "icerink", "DefineSprite_93");
		icerink_p11.setOrigin(0, 0);

		// icerink_net_block_left
		const icerink_net_block_left = this.add.image(173.1, 512.9724, "icerink", "DefineSprite_94");
		icerink_net_block_left.setOrigin(0, 0);
		icerink_net_block_left.scaleX = 1.0087;
		icerink_net_block_left.scaleY = 0.5298;

		// icerink_net_block_right
		const icerink_net_block_right = this.add.image(1245.1, 512.9724, "icerink", "DefineSprite_94");
		icerink_net_block_right.setOrigin(0, 0);
		icerink_net_block_right.scaleX = 1.0087;
		icerink_net_block_right.scaleY = 0.5298;

		// icerink_weather_effects
		const icerink_weather_effects = this.add.image(-1520, -160, "icerink", "DefineSprite_181");
		icerink_weather_effects.setOrigin(0, 0);

		// icerink_background_207
		const icerink_background_207 = this.add.image(-126.7, -52.6, "icerink", "DefineSprite_207");
		icerink_background_207.setOrigin(0, 0);

		// icerink_background_208
		const icerink_background_208 = this.add.image(1142.2, 111.6, "icerink", "Shape_208");
		icerink_background_208.setOrigin(0, 0);

		// icerink_background_214
		const icerink_background_214 = this.add.sprite(884.3, -168.9, "icerink", "DefineSprite_214/DefineSprite_214_0001");
		icerink_background_214.setOrigin(0, 0);

		// icerink_light_btn
		const icerink_light_btn = this.add.image(884.3, 16.6, "icerink", "Shape_212");
		icerink_light_btn.setOrigin(0, 0);
		icerink_light_btn.alpha = 0.001;

		// icerink_chair1_btn
		const icerink_chair1_btn = this.add.image(377.3, 121.3, "icerink", "Shape_215");
		icerink_chair1_btn.setOrigin(0, 0);
		icerink_chair1_btn.alpha = 0.001;

		// icerink_chair2_btn
		const icerink_chair2_btn = this.add.image(446.9, 115.7, "icerink", "Shape_215");
		icerink_chair2_btn.setOrigin(0, 0);
		icerink_chair2_btn.alpha = 0.001;

		// icerink_chair3_btn
		const icerink_chair3_btn = this.add.image(507.8, 109.5, "icerink", "Shape_215");
		icerink_chair3_btn.setOrigin(0, 0);
		icerink_chair3_btn.alpha = 0.001;

		// icerink_chair4_btn
		const icerink_chair4_btn = this.add.image(570.3, 104.9, "icerink", "Shape_215");
		icerink_chair4_btn.setOrigin(0, 0);
		icerink_chair4_btn.alpha = 0.001;

		// icerink_background_217
		const icerink_background_217 = this.add.image(1369.7, 108.4, "icerink", "Shape_217");
		icerink_background_217.setOrigin(0, 0);

		// icerink_fishdog
		const icerink_fishdog = this.add.sprite(84.8, 77.2, "icerink", "DefineSprite_231/DefineSprite_231_0001");
		icerink_fishdog.setOrigin(0, 0);

		// icerink_fishdog_btn
		const icerink_fishdog_btn = this.add.image(117.6, 205, "icerink", "Shape_223");
		icerink_fishdog_btn.setOrigin(0, 0);
		icerink_fishdog_btn.alpha = 0.001;

		// icerink_233
		const icerink_233 = this.add.image(846.7054, 175.5093, "icerink", "DefineSprite_233");
		icerink_233.setOrigin(0, 0);
		icerink_233.scaleX = 1.009;
		icerink_233.scaleY = 1.0133;
		icerink_233.angle = 5.212;

		// icerink_235
		const icerink_235 = this.add.image(-40.2, 217.4, "icerink", "DefineSprite_235");
		icerink_235.setOrigin(0, 0);

		// icerink_239
		const icerink_239 = this.add.image(-4.9, 197.3, "icerink", "DefineSprite_239");
		icerink_239.setOrigin(0, 0);

		// icerink_241
		const icerink_241 = this.add.image(-5.3699, 245.8, "icerink", "DefineSprite_241");
		icerink_241.setOrigin(0, 0);
		icerink_241.scaleX = 1.0188;
		icerink_241.scaleY = 1.012;

		// icerink_243
		const icerink_243 = this.add.image(-3.1155, 273.2, "icerink", "DefineSprite_243");
		icerink_243.setOrigin(0, 0);
		icerink_243.scaleX = 1.0011;
		icerink_243.scaleY = 1.0016;

		// icerink_245
		const icerink_245 = this.add.image(-0.7314, 300.7, "icerink", "DefineSprite_245");
		icerink_245.setOrigin(0, 0);
		icerink_245.scaleX = 1.0055;
		icerink_245.scaleY = 1.0006;

		// icerink_247
		const icerink_247 = this.add.image(3.1104, 328.5, "icerink", "DefineSprite_247");
		icerink_247.setOrigin(0, 0);
		icerink_247.scaleX = 1.0055;
		icerink_247.scaleY = 1.0037;
		icerink_247.setTint(0xf0f5fa);

		// icerink_249
		const icerink_249 = this.add.image(15.4, 356.9, "icerink", "DefineSprite_249");
		icerink_249.setOrigin(0, 0);

		// icerink_252
		const icerink_252 = this.add.image(76.0901, 449.8326, "icerink", "DefineSprite_252");
		icerink_252.setOrigin(0, 0);
		icerink_252.scaleX = 1.0172;
		icerink_252.scaleY = -1.0077;
		icerink_252.angle = 180;

		// icerink_235_2
		const icerink_235_2 = this.add.image(-197.5, 405.2, "icerink", "DefineSprite_235");
		icerink_235_2.setOrigin(0, 0);

		// icerink_239_2
		const icerink_239_2 = this.add.image(-162.2, 385.1, "icerink", "DefineSprite_239");
		icerink_239_2.setOrigin(0, 0);

		// icerink_snack
		const icerink_snack = this.add.image(871.3, -6.7, "icerink", "icerink_snack_idle_0001");
		icerink_snack.setOrigin(0, 0);

		// icerink_door_btn
		const icerink_door_btn = this.add.image(1193.4, 112.5, "icerink", "Shape_258");
		icerink_door_btn.setOrigin(0, 0);
		icerink_door_btn.alpha = 0.001;

		// icerink_door_btn_up
		const icerink_door_btn_up = this.add.image(1190.9, 117.3, "icerink", "Shape_256");
		icerink_door_btn_up.setOrigin(0, 0);

		// icerink_door_btn_down_over
		const icerink_door_btn_down_over = this.add.image(1192.3, 117.7, "icerink", "Shape_257");
		icerink_door_btn_down_over.setOrigin(0, 0);
		icerink_door_btn_down_over.visible = false;

		// icerink_door_btn_up_2
		const icerink_door_btn_up_2 = this.add.image(1195.2718, 229.5537, "icerink", "DefineSprite_187");
		icerink_door_btn_up_2.setOrigin(0, 0);
		icerink_door_btn_up_2.scaleX = 1.0265;
		icerink_door_btn_up_2.scaleY = 0.9992;
		icerink_door_btn_up_2.angle = 2.3497;

		// icerink_door_btn_down_over_2
		const icerink_door_btn_down_over_2 = this.add.image(1197.6718, 205.3537, "icerink", "DefineSprite_187");
		icerink_door_btn_down_over_2.setOrigin(0, 0);
		icerink_door_btn_down_over_2.scaleX = 1.0265;
		icerink_door_btn_down_over_2.scaleY = 0.9992;
		icerink_door_btn_down_over_2.angle = 2.3497;
		icerink_door_btn_down_over_2.visible = false;

		// icerink_door_btn_up_3
		const icerink_door_btn_up_3 = this.add.image(1202.4718, 222.3537, "icerink", "DefineSprite_187");
		icerink_door_btn_up_3.setOrigin(0, 0);
		icerink_door_btn_up_3.scaleX = 1.0265;
		icerink_door_btn_up_3.scaleY = 0.9992;
		icerink_door_btn_up_3.angle = 2.3497;

		// icerink_door_btn_down_over_3
		const icerink_door_btn_down_over_3 = this.add.image(1205.1718, 204.5537, "icerink", "DefineSprite_187");
		icerink_door_btn_down_over_3.setOrigin(0, 0);
		icerink_door_btn_down_over_3.scaleX = 1.0265;
		icerink_door_btn_down_over_3.scaleY = 0.9992;
		icerink_door_btn_down_over_3.angle = 2.3497;
		icerink_door_btn_down_over_3.visible = false;

		// icerink_door_btn_up_4
		const icerink_door_btn_up_4 = this.add.image(1209.5718, 215.2537, "icerink", "DefineSprite_187");
		icerink_door_btn_up_4.setOrigin(0, 0);
		icerink_door_btn_up_4.scaleX = 1.0265;
		icerink_door_btn_up_4.scaleY = 0.9992;
		icerink_door_btn_up_4.angle = 2.3497;

		// icerink_door_btn_down_over_4
		const icerink_door_btn_down_over_4 = this.add.image(1212.8718, 203.7537, "icerink", "DefineSprite_187");
		icerink_door_btn_down_over_4.setOrigin(0, 0);
		icerink_door_btn_down_over_4.scaleX = 1.0265;
		icerink_door_btn_down_over_4.scaleY = 0.9992;
		icerink_door_btn_down_over_4.angle = 2.3497;
		icerink_door_btn_down_over_4.visible = false;

		// icerink_door_btn_up_5
		const icerink_door_btn_up_5 = this.add.image(1216.1718, 208.6537, "icerink", "DefineSprite_187");
		icerink_door_btn_up_5.setOrigin(0, 0);
		icerink_door_btn_up_5.scaleX = 1.0265;
		icerink_door_btn_up_5.scaleY = 0.9992;
		icerink_door_btn_up_5.angle = 2.3497;

		// icerink_door_btn_down_over_5
		const icerink_door_btn_down_over_5 = this.add.image(1220.7718, 202.6537, "icerink", "DefineSprite_187");
		icerink_door_btn_down_over_5.setOrigin(0, 0);
		icerink_door_btn_down_over_5.scaleX = 1.0265;
		icerink_door_btn_down_over_5.scaleY = 0.9992;
		icerink_door_btn_down_over_5.angle = 2.3497;
		icerink_door_btn_down_over_5.visible = false;

		// icerink_door_btn_up_6
		const icerink_door_btn_up_6 = this.add.image(1222.7718, 202.1537, "icerink", "DefineSprite_187");
		icerink_door_btn_up_6.setOrigin(0, 0);
		icerink_door_btn_up_6.scaleX = 1.0265;
		icerink_door_btn_up_6.scaleY = 0.9992;
		icerink_door_btn_up_6.angle = 2.3497;

		// icerink_235_3
		const icerink_235_3 = this.add.image(1556.3, 217.4, "icerink", "DefineSprite_235");
		icerink_235_3.setOrigin(0, 0);
		icerink_235_3.scaleX = 1.0011;
		icerink_235_3.scaleY = -1.0011;
		icerink_235_3.angle = 180;
		icerink_235_3.setTint(0xfff2d9);

		// icerink_239_3
		const icerink_239_3 = this.add.image(1521, 197.3, "icerink", "DefineSprite_239");
		icerink_239_3.setOrigin(0, 0);
		icerink_239_3.scaleX = 1.0033;
		icerink_239_3.scaleY = -1;
		icerink_239_3.angle = 180;
		icerink_239_3.setTint(0xfff2d9);

		// icerink_241_2
		const icerink_241_2 = this.add.image(1521.4699, 245.8, "icerink", "DefineSprite_241");
		icerink_241_2.setOrigin(0, 0);
		icerink_241_2.scaleX = 1.0188;
		icerink_241_2.scaleY = -1.012;
		icerink_241_2.angle = 180;
		icerink_241_2.setTint(0xfff2d9);

		// icerink_243_2
		const icerink_243_2 = this.add.image(1519.2155, 273.2, "icerink", "DefineSprite_243");
		icerink_243_2.setOrigin(0, 0);
		icerink_243_2.scaleX = 1.0011;
		icerink_243_2.scaleY = -1.0016;
		icerink_243_2.angle = 180;
		icerink_243_2.setTint(0xfff2d9);

		// icerink_245_2
		const icerink_245_2 = this.add.image(1516.8314, 300.7, "icerink", "DefineSprite_245");
		icerink_245_2.setOrigin(0, 0);
		icerink_245_2.scaleX = 1.0055;
		icerink_245_2.scaleY = -1.0006;
		icerink_245_2.angle = 180;
		icerink_245_2.setTint(0xfff2d9);

		// icerink_247_2
		const icerink_247_2 = this.add.image(1512.9896, 328.5, "icerink", "DefineSprite_247");
		icerink_247_2.setOrigin(0, 0);
		icerink_247_2.scaleX = 1.0055;
		icerink_247_2.scaleY = -1.0037;
		icerink_247_2.angle = 180;
		icerink_247_2.setTint(0xf0e9d5);

		// icerink_249_2
		const icerink_249_2 = this.add.image(1500.7, 356.9, "icerink", "DefineSprite_249");
		icerink_249_2.setOrigin(0, 0);
		icerink_249_2.scaleX = 1.001;
		icerink_249_2.scaleY = -1.0005;
		icerink_249_2.angle = 180;
		icerink_249_2.setTint(0xfff2d9);

		// icerink_235_4
		const icerink_235_4 = this.add.image(1714.2, 405.2, "icerink", "DefineSprite_235");
		icerink_235_4.setOrigin(0, 0);
		icerink_235_4.scaleX = 1.0011;
		icerink_235_4.scaleY = -1.0011;
		icerink_235_4.angle = 180;
		icerink_235_4.setTint(0xfff2d9);

		// icerink_239_4
		const icerink_239_4 = this.add.image(1678.9, 385.1, "icerink", "DefineSprite_239");
		icerink_239_4.setOrigin(0, 0);
		icerink_239_4.scaleX = 1.0033;
		icerink_239_4.scaleY = -1;
		icerink_239_4.angle = 180;
		icerink_239_4.setTint(0xfff2d9);

		// icerink_boxseats
		const icerink_boxseats = this.add.sprite(310.3, 21, "icerink", "DefineSprite_312/DefineSprite_312_0001");
		icerink_boxseats.setOrigin(0, 0);

		// icerink_314
		const icerink_314 = this.add.image(9.6, 292.1, "icerink", "DefineSprite_314");
		icerink_314.setOrigin(0, 0);

		// icerink_316
		const icerink_316 = this.add.image(96, 354.6, "icerink", "DefineSprite_316");
		icerink_316.setOrigin(0, 0);
		icerink_316.scaleY = 1.0321;

		// icerink_252_2
		const icerink_252_2 = this.add.image(1407.9935, 272.6005, "icerink", "DefineSprite_252");
		icerink_252_2.setOrigin(0, 0);
		icerink_252_2.scaleX = 1.0169;
		icerink_252_2.scaleY = 1.0074;
		icerink_252_2.angle = -1.9919;

		// icerink_318
		const icerink_318 = this.add.image(1437.1, 415.7, "icerink", "DefineSprite_318");
		icerink_318.setOrigin(0, 0);

		// icerink_door_btn_2
		const icerink_door_btn_2 = this.add.image(701.0734, 255.6, "icerink", "Shape_324");
		icerink_door_btn_2.setOrigin(0, 0);
		icerink_door_btn_2.scaleX = 1.1059;
		icerink_door_btn_2.alpha = 0.001;

		// icerink_door_btn_2_down_over_up
		const icerink_door_btn_2_down_over_up = this.add.image(706.6029, 287.9, "icerink", "Shape_319");
		icerink_door_btn_2_down_over_up.setOrigin(0, 0);
		icerink_door_btn_2_down_over_up.scaleX = 1.1059;

		// icerink_door_btn_2_up
		const icerink_door_btn_2_up = this.add.image(712.9065, 281.3, "icerink", "DefineSprite_321");
		icerink_door_btn_2_up.setOrigin(0, 0);
		icerink_door_btn_2_up.scaleX = 1.1059;

		// icerink_door_btn_2_down_over
		const icerink_door_btn_2_down_over = this.add.image(712.9065, 287.3, "icerink", "Shape_323");
		icerink_door_btn_2_down_over.setOrigin(0, 0);
		icerink_door_btn_2_down_over.scaleX = 1.1059;
		icerink_door_btn_2_down_over.visible = false;

		// icerink_door_btn_2_down_over_2
		const icerink_door_btn_2_down_over_2 = this.add.image(710.9225, 288.6941, "icerink", "Shape_320");
		icerink_door_btn_2_down_over_2.setOrigin(0, 0);
		icerink_door_btn_2_down_over_2.scaleX = 0.8067;
		icerink_door_btn_2_down_over_2.scaleY = 0.9083;
		icerink_door_btn_2_down_over_2.angle = 24.7267;
		icerink_door_btn_2_down_over_2.visible = false;

		// icerink_door_btn_2_up_2
		const icerink_door_btn_2_up_2 = this.add.image(734.1397, 298.1, "icerink", "Shape_322");
		icerink_door_btn_2_up_2.setOrigin(0, 0);
		icerink_door_btn_2_up_2.scaleX = 1.1059;

		// icerink_door_btn_2_up_3
		const icerink_door_btn_2_up_3 = this.add.image(712.9065, 286.9, "icerink", "DefineSprite_321");
		icerink_door_btn_2_up_3.setOrigin(0, 0);
		icerink_door_btn_2_up_3.scaleX = 1.1059;

		// icerink_backwall_330
		const icerink_backwall_330 = this.add.image(126.8, 279.4, "icerink", "DefineSprite_330");
		icerink_backwall_330.setOrigin(0, 0);

		// icerink_335
		const icerink_335 = this.add.image(187.2, 440.1, "icerink", "DefineSprite_335");
		icerink_335.setOrigin(0, 0);

		// icerink_335_2
		const icerink_335_2 = this.add.image(1334.6, 438.5, "icerink", "DefineSprite_335");
		icerink_335_2.setOrigin(0, 0);
		icerink_335_2.scaleX = 1.0032;
		icerink_335_2.scaleY = -1.0014;
		icerink_335_2.angle = 180;

		// icerink_337
		const icerink_337 = this.add.image(187, 435.8, "icerink", "DefineSprite_337");
		icerink_337.setOrigin(0, 0);

		// icerink_337_2
		const icerink_337_2 = this.add.image(1335.4, 435.8, "icerink", "DefineSprite_337");
		icerink_337_2.setOrigin(0, 0);
		icerink_337_2.scaleX = 1.0071;
		icerink_337_2.scaleY = -1;
		icerink_337_2.angle = 180;

		// icerink_interface
		const icerink_interface = this.add.image(239, -81, "icerink", "DefineSprite_360");
		icerink_interface.setOrigin(0, 0);
		icerink_interface.visible = false;

		// icerink_interface_358
		const icerink_interface_358 = this.add.sprite(1329.1, 808, "icerink", "DefineSprite_358/DefineSprite_358_0001");
		icerink_interface_358.setOrigin(0, 0);

		// icerink_sports_btn
		const icerink_sports_btn = this.add.zone(1405.55, 865.65, 152.9, 115.3);

		// icerink_sports_btn_down_over
		const icerink_sports_btn_down_over = this.add.image(1329.1, 808, "icerink", "Shape_343");
		icerink_sports_btn_down_over.setOrigin(0, 0);
		icerink_sports_btn_down_over.visible = false;

		// icerink_sports_btn_down_over_2
		const icerink_sports_btn_down_over_2 = this.add.image(1394.8, 820, "icerink", "Shape_344");
		icerink_sports_btn_down_over_2.setOrigin(0, 0);
		icerink_sports_btn_down_over_2.visible = false;

		// icerink_interface_359
		const icerink_interface_359 = this.add.image(239, -81, "icerink", "Shape_359");
		icerink_interface_359.setOrigin(0, 0);

		// icerink_forts
		const icerink_forts = this.add.image(716, 140, "icerink", "DefineSprite_362");
		icerink_forts.setOrigin(0, 0);
		icerink_forts.scaleX = 0.6211;
		icerink_forts.scaleY = 0.6211;
		icerink_forts.visible = false;

		// icerink_shack
		const icerink_shack = this.add.image(1271.3, 174.0009, "icerink", "DefineSprite_362");
		icerink_shack.setOrigin(0, 0);
		icerink_shack.scaleX = 1.0316;
		icerink_shack.scaleY = 1.0722;
		icerink_shack.angle = -13.9356;
		icerink_shack.visible = false;

		// icerink_foreground
		const icerink_foreground = this.add.image(-193.2, 557.1, "icerink", "DefineSprite_369");
		icerink_foreground.setOrigin(0, 0);

		// icerink_block
		const icerink_block = this.add.image(0, 0, "icerink", "DefineSprite_371");
		icerink_block.setOrigin(0, 0);
		icerink_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "icerink_interface_358_animation",
			"phaserAnimationKey": "icerink_interface_358_animation_play",
			"textureKey": "icerink",
			"framePrefix": "DefineSprite_358/DefineSprite_358_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		icerink_interface_358.visible = true;
		icerink_interface_358.play("icerink_interface_358_animation_play");
		icerink_interface_359.visible = true;
		// Creating animations ends here

		// ice_hockey_walk_trigger
		const ice_hockey_walk_trigger = this.physics.add.sprite(750, 477, "ice_hockey_walk_trigger");
		ice_hockey_walk_trigger.scaleX = 1.0213096271784012;
		ice_hockey_walk_trigger.alpha = 0.001;
		ice_hockey_walk_trigger.alphaTopLeft = 0.001;
		ice_hockey_walk_trigger.alphaTopRight = 0.001;
		ice_hockey_walk_trigger.alphaBottomLeft = 0.001;
		ice_hockey_walk_trigger.alphaBottomRight = 0.001;
		ice_hockey_walk_trigger.body.setSize(1520, 960, false);

		// ice_hockey_snow_forts_trigger
		const ice_hockey_snow_forts_trigger = this.physics.add.sprite(762, 192, "icerink", "Trigger_ice_hockey_snow_forts_trigger");
		ice_hockey_snow_forts_trigger.alpha = 0.001;
		ice_hockey_snow_forts_trigger.alphaTopLeft = 0.001;
		ice_hockey_snow_forts_trigger.alphaTopRight = 0.001;
		ice_hockey_snow_forts_trigger.alphaBottomLeft = 0.001;
		ice_hockey_snow_forts_trigger.alphaBottomRight = 0.001;
		ice_hockey_snow_forts_trigger.body.setSize(100, 100, false);

		// ice_hockey_school_trigger
		const ice_hockey_school_trigger = this.physics.add.sprite(1335, 236, "icerink", "Trigger_ice_hockey_school_trigger");
		ice_hockey_school_trigger.scaleX = 0.41643727795312274;
		ice_hockey_school_trigger.scaleY = 0.4829631893223174;
		ice_hockey_school_trigger.alpha = 0.001;
		ice_hockey_school_trigger.alphaTopLeft = 0.001;
		ice_hockey_school_trigger.alphaTopRight = 0.001;
		ice_hockey_school_trigger.alphaBottomLeft = 0.001;
		ice_hockey_school_trigger.alphaBottomRight = 0.001;
		ice_hockey_school_trigger.body.setSize(233, 200, false);

		this.collisionMap = this.createCollisionMap(this, 750, 477, "ice_hockey_walk_trigger");

		// Setting triggers starts here
		this.triggers.push([ice_hockey_walk_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([ice_hockey_snow_forts_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SNOW_FORTS);
		}]);

		this.triggers.push([ice_hockey_school_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_SCHOOL);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		icerink_light_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		icerink_chair1_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_chair2_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_chair3_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_chair4_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_fishdog_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_door_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: false });
		icerink_sports_btn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		icerink_door_btn.on("pointerover", () => {
			icerink_door_btn_up.visible = false;
			icerink_door_btn_up_2.visible = false;
			icerink_door_btn_up_3.visible = false;
			icerink_door_btn_up_4.visible = false;
			icerink_door_btn_up_5.visible = false;
			icerink_door_btn_up_6.visible = false;
			icerink_door_btn_down_over.visible = true;
			icerink_door_btn_down_over_2.visible = true;
			icerink_door_btn_down_over_3.visible = true;
			icerink_door_btn_down_over_4.visible = true;
			icerink_door_btn_down_over_5.visible = true;
		});

		icerink_door_btn.on("pointerout", () => {
			icerink_door_btn_up.visible = true;
			icerink_door_btn_up_2.visible = true;
			icerink_door_btn_up_3.visible = true;
			icerink_door_btn_up_4.visible = true;
			icerink_door_btn_up_5.visible = true;
			icerink_door_btn_up_6.visible = true;
			icerink_door_btn_down_over.visible = false;
			icerink_door_btn_down_over_2.visible = false;
			icerink_door_btn_down_over_3.visible = false;
			icerink_door_btn_down_over_4.visible = false;
			icerink_door_btn_down_over_5.visible = false;
		});

		icerink_door_btn_2.on("pointerover", () => {
			icerink_door_btn_2_up.visible = false;
			icerink_door_btn_2_up_2.visible = false;
			icerink_door_btn_2_up_3.visible = false;
			icerink_door_btn_2_down_over.visible = true;
			icerink_door_btn_2_down_over_2.visible = true;
		});

		icerink_door_btn_2.on("pointerout", () => {
			icerink_door_btn_2_up.visible = true;
			icerink_door_btn_2_up_2.visible = true;
			icerink_door_btn_2_up_3.visible = true;
			icerink_door_btn_2_down_over.visible = false;
			icerink_door_btn_2_down_over_2.visible = false;
		});

		icerink_sports_btn.on("pointerover", () => {
			icerink_sports_btn_down_over.visible = true;
			icerink_sports_btn_down_over_2.visible = true;
		});

		icerink_sports_btn.on("pointerout", () => {
			icerink_sports_btn_down_over.visible = false;
			icerink_sports_btn_down_over_2.visible = false;
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
