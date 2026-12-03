import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CLOSEUP_CORKBOARD, SCENE_CLOSEUP_TREASURE_HUNT_HELP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"shipquarters_sfx_DoorClose.mp3",
	"shipquarters_sfx_DoorOpen.mp3"
];

export class ShipQuartersScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_QUARTERS);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "shipquarters",
			paths: ["assets/world/rooms/shipquarters/shipquarters-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shipquarters_walking_trigger",
			paths: ["assets/world/rooms/shipquarters/shipquarters_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/shipquarters/" + file]
			});
		}
	}

	createContent() {
		// shipquarters_block
		const shipquarters_block = this.add.image(0, 0, "shipquarters", "DefineSprite_9");
		shipquarters_block.setOrigin(0, 0);
		shipquarters_block.visible = false;

		// shipquarters_background_10
		const shipquarters_background_10 = this.add.image(-0.6, 509, "shipquarters", "Shape_10");
		shipquarters_background_10.setOrigin(0, 0);

		// shipquarters_background_11
		const shipquarters_background_11 = this.add.image(1330.7, 715.7, "shipquarters", "Shape_11");
		shipquarters_background_11.setOrigin(0, 0);

		// shipquarters_background_11_2
		const shipquarters_background_11_2 = this.add.image(1323.2, 719.2, "shipquarters", "Shape_11");
		shipquarters_background_11_2.setOrigin(0, 0);

		// shipquarters_background_11_3
		const shipquarters_background_11_3 = this.add.image(1315.2, 723.2, "shipquarters", "Shape_11");
		shipquarters_background_11_3.setOrigin(0, 0);

		// shipquarters_background_11_4
		const shipquarters_background_11_4 = this.add.image(1307.7, 727.7, "shipquarters", "Shape_11");
		shipquarters_background_11_4.setOrigin(0, 0);

		// shipquarters_background_11_5
		const shipquarters_background_11_5 = this.add.image(1301.7, 732.2, "shipquarters", "Shape_11");
		shipquarters_background_11_5.setOrigin(0, 0);

		// shipquarters_background_11_6
		const shipquarters_background_11_6 = this.add.image(1293.7, 737.7, "shipquarters", "Shape_11");
		shipquarters_background_11_6.setOrigin(0, 0);

		// shipquarters_background_11_7
		const shipquarters_background_11_7 = this.add.image(1285.2, 742.7, "shipquarters", "Shape_11");
		shipquarters_background_11_7.setOrigin(0, 0);

		// shipquarters_background_11_8
		const shipquarters_background_11_8 = this.add.image(1277.2, 747.2, "shipquarters", "Shape_11");
		shipquarters_background_11_8.setOrigin(0, 0);

		// shipquarters_background_11_9
		const shipquarters_background_11_9 = this.add.image(1270.7, 751.7, "shipquarters", "Shape_11");
		shipquarters_background_11_9.setOrigin(0, 0);

		// shipquarters_background_11_10
		const shipquarters_background_11_10 = this.add.image(1262.7, 754.7, "shipquarters", "Shape_11");
		shipquarters_background_11_10.setOrigin(0, 0);

		// shipquarters_background_11_11
		const shipquarters_background_11_11 = this.add.image(1254.7, 759.2, "shipquarters", "Shape_11");
		shipquarters_background_11_11.setOrigin(0, 0);

		// shipquarters_background_11_12
		const shipquarters_background_11_12 = this.add.image(1246.2, 763.2, "shipquarters", "Shape_11");
		shipquarters_background_11_12.setOrigin(0, 0);

		// shipquarters_background_11_13
		const shipquarters_background_11_13 = this.add.image(1238.2, 767.2, "shipquarters", "Shape_11");
		shipquarters_background_11_13.setOrigin(0, 0);

		// shipquarters_background_11_14
		const shipquarters_background_11_14 = this.add.image(1230.7, 771.2, "shipquarters", "Shape_11");
		shipquarters_background_11_14.setOrigin(0, 0);

		// shipquarters_background_11_15
		const shipquarters_background_11_15 = this.add.image(1222.7, 775.2, "shipquarters", "Shape_11");
		shipquarters_background_11_15.setOrigin(0, 0);

		// shipquarters_background_11_16
		const shipquarters_background_11_16 = this.add.image(1213.7, 779.2, "shipquarters", "Shape_11");
		shipquarters_background_11_16.setOrigin(0, 0);

		// shipquarters_background_11_17
		const shipquarters_background_11_17 = this.add.image(1206.2, 783.2, "shipquarters", "Shape_11");
		shipquarters_background_11_17.setOrigin(0, 0);

		// shipquarters_background_11_18
		const shipquarters_background_11_18 = this.add.image(1198.2, 786.7, "shipquarters", "Shape_11");
		shipquarters_background_11_18.setOrigin(0, 0);

		// shipquarters_background_11_19
		const shipquarters_background_11_19 = this.add.image(1190.2, 790.7, "shipquarters", "Shape_11");
		shipquarters_background_11_19.setOrigin(0, 0);

		// shipquarters_background_11_20
		const shipquarters_background_11_20 = this.add.image(1182.7, 794.7, "shipquarters", "Shape_11");
		shipquarters_background_11_20.setOrigin(0, 0);

		// shipquarters_background_11_21
		const shipquarters_background_11_21 = this.add.image(1174.7, 798.7, "shipquarters", "Shape_11");
		shipquarters_background_11_21.setOrigin(0, 0);

		// shipquarters_background_11_22
		const shipquarters_background_11_22 = this.add.image(1166.7, 803.2, "shipquarters", "Shape_11");
		shipquarters_background_11_22.setOrigin(0, 0);

		// shipquarters_background_11_23
		const shipquarters_background_11_23 = this.add.image(1159.7, 807.2, "shipquarters", "Shape_11");
		shipquarters_background_11_23.setOrigin(0, 0);

		// shipquarters_background_11_24
		const shipquarters_background_11_24 = this.add.image(1151.2, 811.2, "shipquarters", "Shape_11");
		shipquarters_background_11_24.setOrigin(0, 0);

		// shipquarters_background_11_25
		const shipquarters_background_11_25 = this.add.image(1143.2, 815.2, "shipquarters", "Shape_11");
		shipquarters_background_11_25.setOrigin(0, 0);

		// shipquarters_background_11_26
		const shipquarters_background_11_26 = this.add.image(1135.7, 819.2, "shipquarters", "Shape_11");
		shipquarters_background_11_26.setOrigin(0, 0);

		// shipquarters_background_11_27
		const shipquarters_background_11_27 = this.add.image(1127.7, 822.7, "shipquarters", "Shape_11");
		shipquarters_background_11_27.setOrigin(0, 0);

		// shipquarters_background_11_28
		const shipquarters_background_11_28 = this.add.image(1120.2, 827.2, "shipquarters", "Shape_11");
		shipquarters_background_11_28.setOrigin(0, 0);

		// shipquarters_background_11_29
		const shipquarters_background_11_29 = this.add.image(1111.7, 830.7, "shipquarters", "Shape_11");
		shipquarters_background_11_29.setOrigin(0, 0);

		// shipquarters_background_11_30
		const shipquarters_background_11_30 = this.add.image(1104.7, 835.2, "shipquarters", "Shape_11");
		shipquarters_background_11_30.setOrigin(0, 0);

		// shipquarters_background_11_31
		const shipquarters_background_11_31 = this.add.image(1096.2, 838.2, "shipquarters", "Shape_11");
		shipquarters_background_11_31.setOrigin(0, 0);

		// shipquarters_background_11_32
		const shipquarters_background_11_32 = this.add.image(1088.7, 841.7, "shipquarters", "Shape_11");
		shipquarters_background_11_32.setOrigin(0, 0);

		// shipquarters_background_11_33
		const shipquarters_background_11_33 = this.add.image(1082.7, 846.2, "shipquarters", "Shape_11");
		shipquarters_background_11_33.setOrigin(0, 0);

		// shipquarters_background_11_34
		const shipquarters_background_11_34 = this.add.image(1074.7, 850.2, "shipquarters", "Shape_11");
		shipquarters_background_11_34.setOrigin(0, 0);

		// shipquarters_background_11_35
		const shipquarters_background_11_35 = this.add.image(1068.2, 853.7, "shipquarters", "Shape_11");
		shipquarters_background_11_35.setOrigin(0, 0);

		// shipquarters_background_11_36
		const shipquarters_background_11_36 = this.add.image(1060.2, 858.2, "shipquarters", "Shape_11");
		shipquarters_background_11_36.setOrigin(0, 0);

		// shipquarters_background_11_37
		const shipquarters_background_11_37 = this.add.image(1052.7, 862.2, "shipquarters", "Shape_11");
		shipquarters_background_11_37.setOrigin(0, 0);

		// shipquarters_background_11_38
		const shipquarters_background_11_38 = this.add.image(1044.7, 866.7, "shipquarters", "Shape_11");
		shipquarters_background_11_38.setOrigin(0, 0);

		// shipquarters_background_11_39
		const shipquarters_background_11_39 = this.add.image(1036.7, 870.7, "shipquarters", "Shape_11");
		shipquarters_background_11_39.setOrigin(0, 0);

		// shipquarters_background_11_40
		const shipquarters_background_11_40 = this.add.image(1028.7, 874.7, "shipquarters", "Shape_11");
		shipquarters_background_11_40.setOrigin(0, 0);

		// shipquarters_background_11_41
		const shipquarters_background_11_41 = this.add.image(1020.7, 879.2, "shipquarters", "Shape_11");
		shipquarters_background_11_41.setOrigin(0, 0);

		// shipquarters_background_11_42
		const shipquarters_background_11_42 = this.add.image(1012.7, 883.7, "shipquarters", "Shape_11");
		shipquarters_background_11_42.setOrigin(0, 0);

		// shipquarters_background_11_43
		const shipquarters_background_11_43 = this.add.image(1005.7, 888.2, "shipquarters", "Shape_11");
		shipquarters_background_11_43.setOrigin(0, 0);

		// shipquarters_background_11_44
		const shipquarters_background_11_44 = this.add.image(998.7, 892.2, "shipquarters", "Shape_11");
		shipquarters_background_11_44.setOrigin(0, 0);

		// shipquarters_background_11_45
		const shipquarters_background_11_45 = this.add.image(990.7, 896.7, "shipquarters", "Shape_11");
		shipquarters_background_11_45.setOrigin(0, 0);

		// shipquarters_background_11_46
		const shipquarters_background_11_46 = this.add.image(982.7, 900.7, "shipquarters", "Shape_11");
		shipquarters_background_11_46.setOrigin(0, 0);

		// shipquarters_background_11_47
		const shipquarters_background_11_47 = this.add.image(974.7, 905.2, "shipquarters", "Shape_11");
		shipquarters_background_11_47.setOrigin(0, 0);

		// shipquarters_background_11_48
		const shipquarters_background_11_48 = this.add.image(967.2, 909.7, "shipquarters", "Shape_11");
		shipquarters_background_11_48.setOrigin(0, 0);

		// shipquarters_background_11_49
		const shipquarters_background_11_49 = this.add.image(959.2, 913.7, "shipquarters", "Shape_11");
		shipquarters_background_11_49.setOrigin(0, 0);

		// shipquarters_background_11_50
		const shipquarters_background_11_50 = this.add.image(951.2, 917.7, "shipquarters", "Shape_11");
		shipquarters_background_11_50.setOrigin(0, 0);

		// shipquarters_background_11_51
		const shipquarters_background_11_51 = this.add.image(943.7, 921.7, "shipquarters", "Shape_11");
		shipquarters_background_11_51.setOrigin(0, 0);

		// shipquarters_background_11_52
		const shipquarters_background_11_52 = this.add.image(936.7, 926.2, "shipquarters", "Shape_11");
		shipquarters_background_11_52.setOrigin(0, 0);

		// shipquarters_background_11_53
		const shipquarters_background_11_53 = this.add.image(929.2, 930.2, "shipquarters", "Shape_11");
		shipquarters_background_11_53.setOrigin(0, 0);

		// shipquarters_background_12
		const shipquarters_background_12 = this.add.image(896.2, 723.5, "shipquarters", "Shape_12");
		shipquarters_background_12.setOrigin(0, 0);

		// shipquarters_background_13
		const shipquarters_background_13 = this.add.image(677.5, 594.1, "shipquarters", "Shape_13");
		shipquarters_background_13.setOrigin(0, 0);

		// shipquarters_background_14
		const shipquarters_background_14 = this.add.image(930.6, 675.9, "shipquarters", "Shape_14");
		shipquarters_background_14.setOrigin(0, 0);

		// shipquarters_background_14_2
		const shipquarters_background_14_2 = this.add.image(923.6, 680.9, "shipquarters", "Shape_14");
		shipquarters_background_14_2.setOrigin(0, 0);

		// shipquarters_background_14_3
		const shipquarters_background_14_3 = this.add.image(913.1, 677.4, "shipquarters", "Shape_14");
		shipquarters_background_14_3.setOrigin(0, 0);

		// shipquarters_background_14_4
		const shipquarters_background_14_4 = this.add.image(905.1, 680.4, "shipquarters", "Shape_14");
		shipquarters_background_14_4.setOrigin(0, 0);

		// shipquarters_background_14_5
		const shipquarters_background_14_5 = this.add.image(900.6, 683.4, "shipquarters", "Shape_14");
		shipquarters_background_14_5.setOrigin(0, 0);

		// shipquarters_background_14_6
		const shipquarters_background_14_6 = this.add.image(895.6, 686.4, "shipquarters", "Shape_14");
		shipquarters_background_14_6.setOrigin(0, 0);

		// shipquarters_background_14_7
		const shipquarters_background_14_7 = this.add.image(953.1, 670.4, "shipquarters", "Shape_14");
		shipquarters_background_14_7.setOrigin(0, 0);

		// shipquarters_background_14_8
		const shipquarters_background_14_8 = this.add.image(1002.1, 658.4, "shipquarters", "Shape_14");
		shipquarters_background_14_8.setOrigin(0, 0);

		// shipquarters_background_15
		const shipquarters_background_15 = this.add.image(997.3, 668.6, "shipquarters", "Shape_15");
		shipquarters_background_15.setOrigin(0, 0);

		// shipquarters_background_15_2
		const shipquarters_background_15_2 = this.add.image(1015.3, 661.6, "shipquarters", "Shape_15");
		shipquarters_background_15_2.setOrigin(0, 0);

		// shipquarters_background_15_3
		const shipquarters_background_15_3 = this.add.image(984.8, 671.6, "shipquarters", "Shape_15");
		shipquarters_background_15_3.setOrigin(0, 0);

		// shipquarters_background_15_4
		const shipquarters_background_15_4 = this.add.image(961.8, 675.1, "shipquarters", "Shape_15");
		shipquarters_background_15_4.setOrigin(0, 0);

		// shipquarters_background_15_5
		const shipquarters_background_15_5 = this.add.image(914.3, 692.6, "shipquarters", "Shape_15");
		shipquarters_background_15_5.setOrigin(0, 0);

		// shipquarters_background_15_6
		const shipquarters_background_15_6 = this.add.image(906.8, 694.1, "shipquarters", "Shape_15");
		shipquarters_background_15_6.setOrigin(0, 0);

		// shipquarters_background_14_9
		const shipquarters_background_14_9 = this.add.image(901.6, 698.4, "shipquarters", "Shape_14");
		shipquarters_background_14_9.setOrigin(0, 0);

		// shipquarters_background_14_10
		const shipquarters_background_14_10 = this.add.image(941.6, 668.4, "shipquarters", "Shape_14");
		shipquarters_background_14_10.setOrigin(0, 0);

		// shipquarters_background_14_11
		const shipquarters_background_14_11 = this.add.image(970.1, 672.9, "shipquarters", "Shape_14");
		shipquarters_background_14_11.setOrigin(0, 0);

		// shipquarters_background_14_12
		const shipquarters_background_14_12 = this.add.image(957.6, 663.9, "shipquarters", "Shape_14");
		shipquarters_background_14_12.setOrigin(0, 0);

		// shipquarters_background_14_13
		const shipquarters_background_14_13 = this.add.image(968.1, 660.4, "shipquarters", "Shape_14");
		shipquarters_background_14_13.setOrigin(0, 0);

		// shipquarters_background_14_14
		const shipquarters_background_14_14 = this.add.image(971.6, 661.9, "shipquarters", "Shape_14");
		shipquarters_background_14_14.setOrigin(0, 0);

		// shipquarters_background_14_15
		const shipquarters_background_14_15 = this.add.image(937.1, 673.4, "shipquarters", "Shape_14");
		shipquarters_background_14_15.setOrigin(0, 0);

		// shipquarters_background_14_16
		const shipquarters_background_14_16 = this.add.image(940.1, 675.4, "shipquarters", "Shape_14");
		shipquarters_background_14_16.setOrigin(0, 0);

		// shipquarters_background_14_17
		const shipquarters_background_14_17 = this.add.image(943.1, 677.4, "shipquarters", "Shape_14");
		shipquarters_background_14_17.setOrigin(0, 0);

		// shipquarters_background_14_18
		const shipquarters_background_14_18 = this.add.image(946.6, 672.4, "shipquarters", "Shape_14");
		shipquarters_background_14_18.setOrigin(0, 0);

		// shipquarters_background_14_19
		const shipquarters_background_14_19 = this.add.image(949.1, 674.4, "shipquarters", "Shape_14");
		shipquarters_background_14_19.setOrigin(0, 0);

		// shipquarters_background_14_20
		const shipquarters_background_14_20 = this.add.image(952.6, 675.4, "shipquarters", "Shape_14");
		shipquarters_background_14_20.setOrigin(0, 0);

		// shipquarters_background_14_21
		const shipquarters_background_14_21 = this.add.image(1024.8, 726.6, "shipquarters", "Shape_14");
		shipquarters_background_14_21.setOrigin(0, 0);

		// shipquarters_background_14_22
		const shipquarters_background_14_22 = this.add.image(995.3, 744.1, "shipquarters", "Shape_14");
		shipquarters_background_14_22.setOrigin(0, 0);

		// shipquarters_background_14_23
		const shipquarters_background_14_23 = this.add.image(988.3, 756.6, "shipquarters", "Shape_14");
		shipquarters_background_14_23.setOrigin(0, 0);

		// shipquarters_background_14_24
		const shipquarters_background_14_24 = this.add.image(908.8, 795.6, "shipquarters", "Shape_14");
		shipquarters_background_14_24.setOrigin(0, 0);

		// shipquarters_background_14_25
		const shipquarters_background_14_25 = this.add.image(923.3, 800.1, "shipquarters", "Shape_14");
		shipquarters_background_14_25.setOrigin(0, 0);

		// shipquarters_background_14_26
		const shipquarters_background_14_26 = this.add.image(929.8, 801.6, "shipquarters", "Shape_14");
		shipquarters_background_14_26.setOrigin(0, 0);

		// shipquarters_background_14_27
		const shipquarters_background_14_27 = this.add.image(936.8, 799.6, "shipquarters", "Shape_14");
		shipquarters_background_14_27.setOrigin(0, 0);

		// shipquarters_background_14_28
		const shipquarters_background_14_28 = this.add.image(956.3, 781.6, "shipquarters", "Shape_14");
		shipquarters_background_14_28.setOrigin(0, 0);

		// shipquarters_background_14_29
		const shipquarters_background_14_29 = this.add.image(963.8, 794.6, "shipquarters", "Shape_14");
		shipquarters_background_14_29.setOrigin(0, 0);

		// shipquarters_background_14_30
		const shipquarters_background_14_30 = this.add.image(957.8, 794.6, "shipquarters", "Shape_14");
		shipquarters_background_14_30.setOrigin(0, 0);

		// shipquarters_background_14_31
		const shipquarters_background_14_31 = this.add.image(933.3, 806.1, "shipquarters", "Shape_14");
		shipquarters_background_14_31.setOrigin(0, 0);

		// shipquarters_background_14_32
		const shipquarters_background_14_32 = this.add.image(949.3, 802.6, "shipquarters", "Shape_14");
		shipquarters_background_14_32.setOrigin(0, 0);

		// shipquarters_background_14_33
		const shipquarters_background_14_33 = this.add.image(971.3, 778.6, "shipquarters", "Shape_14");
		shipquarters_background_14_33.setOrigin(0, 0);

		// shipquarters_background_14_34
		const shipquarters_background_14_34 = this.add.image(981.8, 781.6, "shipquarters", "Shape_14");
		shipquarters_background_14_34.setOrigin(0, 0);

		// shipquarters_background_14_35
		const shipquarters_background_14_35 = this.add.image(987.3, 775.1, "shipquarters", "Shape_14");
		shipquarters_background_14_35.setOrigin(0, 0);

		// shipquarters_background_14_36
		const shipquarters_background_14_36 = this.add.image(993.3, 785.1, "shipquarters", "Shape_14");
		shipquarters_background_14_36.setOrigin(0, 0);

		// shipquarters_background_14_37
		const shipquarters_background_14_37 = this.add.image(1011.3, 777.1, "shipquarters", "Shape_14");
		shipquarters_background_14_37.setOrigin(0, 0);

		// shipquarters_background_14_38
		const shipquarters_background_14_38 = this.add.image(1011.8, 754.1, "shipquarters", "Shape_14");
		shipquarters_background_14_38.setOrigin(0, 0);

		// shipquarters_background_14_39
		const shipquarters_background_14_39 = this.add.image(1053.3, 735.1, "shipquarters", "Shape_14");
		shipquarters_background_14_39.setOrigin(0, 0);

		// shipquarters_background_14_40
		const shipquarters_background_14_40 = this.add.image(1076.8, 740.1, "shipquarters", "Shape_14");
		shipquarters_background_14_40.setOrigin(0, 0);

		// shipquarters_background_14_41
		const shipquarters_background_14_41 = this.add.image(1078.8, 733.1, "shipquarters", "Shape_14");
		shipquarters_background_14_41.setOrigin(0, 0);

		// shipquarters_background_14_42
		const shipquarters_background_14_42 = this.add.image(965.3, 801.1, "shipquarters", "Shape_14");
		shipquarters_background_14_42.setOrigin(0, 0);

		// shipquarters_background_14_43
		const shipquarters_background_14_43 = this.add.image(943.8, 787.1, "shipquarters", "Shape_14");
		shipquarters_background_14_43.setOrigin(0, 0);

		// shipquarters_background_14_44
		const shipquarters_background_14_44 = this.add.image(891.8, 797.6, "shipquarters", "Shape_14");
		shipquarters_background_14_44.setOrigin(0, 0);

		// shipquarters_background_14_45
		const shipquarters_background_14_45 = this.add.image(878.3, 804.1, "shipquarters", "Shape_14");
		shipquarters_background_14_45.setOrigin(0, 0);

		// shipquarters_background_14_46
		const shipquarters_background_14_46 = this.add.image(846.3, 792.1, "shipquarters", "Shape_14");
		shipquarters_background_14_46.setOrigin(0, 0);

		// shipquarters_background_15_7
		const shipquarters_background_15_7 = this.add.image(1028.8, 754.1, "shipquarters", "Shape_15");
		shipquarters_background_15_7.setOrigin(0, 0);

		// shipquarters_background_15_8
		const shipquarters_background_15_8 = this.add.image(1042.3, 732.1, "shipquarters", "Shape_15");
		shipquarters_background_15_8.setOrigin(0, 0);

		// shipquarters_background_15_9
		const shipquarters_background_15_9 = this.add.image(1050.3, 752.6, "shipquarters", "Shape_15");
		shipquarters_background_15_9.setOrigin(0, 0);

		// shipquarters_background_15_10
		const shipquarters_background_15_10 = this.add.image(1069.3, 733.6, "shipquarters", "Shape_15");
		shipquarters_background_15_10.setOrigin(0, 0);

		// shipquarters_background_15_11
		const shipquarters_background_15_11 = this.add.image(1056.3, 721.6, "shipquarters", "Shape_15");
		shipquarters_background_15_11.setOrigin(0, 0);

		// shipquarters_background_15_12
		const shipquarters_background_15_12 = this.add.image(1072.8, 708.1, "shipquarters", "Shape_15");
		shipquarters_background_15_12.setOrigin(0, 0);

		// shipquarters_background_15_13
		const shipquarters_background_15_13 = this.add.image(1083.3, 691.1, "shipquarters", "Shape_15");
		shipquarters_background_15_13.setOrigin(0, 0);

		// shipquarters_background_15_14
		const shipquarters_background_15_14 = this.add.image(995.8, 755.1, "shipquarters", "Shape_15");
		shipquarters_background_15_14.setOrigin(0, 0);

		// shipquarters_background_15_15
		const shipquarters_background_15_15 = this.add.image(973.3, 761.6, "shipquarters", "Shape_15");
		shipquarters_background_15_15.setOrigin(0, 0);

		// shipquarters_background_15_16
		const shipquarters_background_15_16 = this.add.image(1021.3, 777.1, "shipquarters", "Shape_15");
		shipquarters_background_15_16.setOrigin(0, 0);

		// shipquarters_background_15_17
		const shipquarters_background_15_17 = this.add.image(996.8, 779.1, "shipquarters", "Shape_15");
		shipquarters_background_15_17.setOrigin(0, 0);

		// shipquarters_background_15_18
		const shipquarters_background_15_18 = this.add.image(975.8, 789.6, "shipquarters", "Shape_15");
		shipquarters_background_15_18.setOrigin(0, 0);

		// shipquarters_background_15_19
		const shipquarters_background_15_19 = this.add.image(972.8, 796.6, "shipquarters", "Shape_15");
		shipquarters_background_15_19.setOrigin(0, 0);

		// shipquarters_background_15_20
		const shipquarters_background_15_20 = this.add.image(987.3, 791.6, "shipquarters", "Shape_15");
		shipquarters_background_15_20.setOrigin(0, 0);

		// shipquarters_background_15_21
		const shipquarters_background_15_21 = this.add.image(939.8, 791.6, "shipquarters", "Shape_15");
		shipquarters_background_15_21.setOrigin(0, 0);

		// shipquarters_background_15_22
		const shipquarters_background_15_22 = this.add.image(901.3, 791.1, "shipquarters", "Shape_15");
		shipquarters_background_15_22.setOrigin(0, 0);

		// shipquarters_background_15_23
		const shipquarters_background_15_23 = this.add.image(880.8, 796.6, "shipquarters", "Shape_15");
		shipquarters_background_15_23.setOrigin(0, 0);

		// shipquarters_background_15_24
		const shipquarters_background_15_24 = this.add.image(870.8, 808.6, "shipquarters", "Shape_15");
		shipquarters_background_15_24.setOrigin(0, 0);

		// shipquarters_background_15_25
		const shipquarters_background_15_25 = this.add.image(820.3, 790.6, "shipquarters", "Shape_15");
		shipquarters_background_15_25.setOrigin(0, 0);

		// shipquarters_background_15_26
		const shipquarters_background_15_26 = this.add.image(860.3, 792.1, "shipquarters", "Shape_15");
		shipquarters_background_15_26.setOrigin(0, 0);

		// shipquarters_background_15_27
		const shipquarters_background_15_27 = this.add.image(860.8, 799.1, "shipquarters", "Shape_15");
		shipquarters_background_15_27.setOrigin(0, 0);

		// shipquarters_background_15_28
		const shipquarters_background_15_28 = this.add.image(849.8, 799.1, "shipquarters", "Shape_15");
		shipquarters_background_15_28.setOrigin(0, 0);

		// shipquarters_background_14_47
		const shipquarters_background_14_47 = this.add.image(1045.3, 764.1, "shipquarters", "Shape_14");
		shipquarters_background_14_47.setOrigin(0, 0);

		// shipquarters_background_14_48
		const shipquarters_background_14_48 = this.add.image(1055.3, 759.6, "shipquarters", "Shape_14");
		shipquarters_background_14_48.setOrigin(0, 0);

		// shipquarters_background_14_49
		const shipquarters_background_14_49 = this.add.image(961.3, 763.6, "shipquarters", "Shape_14");
		shipquarters_background_14_49.setOrigin(0, 0);

		// shipquarters_background_14_50
		const shipquarters_background_14_50 = this.add.image(898.8, 798.6, "shipquarters", "Shape_14");
		shipquarters_background_14_50.setOrigin(0, 0);

		// shipquarters_background_14_51
		const shipquarters_background_14_51 = this.add.image(901.3, 800.1, "shipquarters", "Shape_14");
		shipquarters_background_14_51.setOrigin(0, 0);

		// shipquarters_background_14_52
		const shipquarters_background_14_52 = this.add.image(903.3, 801.6, "shipquarters", "Shape_14");
		shipquarters_background_14_52.setOrigin(0, 0);

		// shipquarters_background_14_53
		const shipquarters_background_14_53 = this.add.image(1100.8, 668.1, "shipquarters", "Shape_14");
		shipquarters_background_14_53.setOrigin(0, 0);

		// shipquarters_background_14_54
		const shipquarters_background_14_54 = this.add.image(1097.8, 682.6, "shipquarters", "Shape_14");
		shipquarters_background_14_54.setOrigin(0, 0);

		// shipquarters_background_14_55
		const shipquarters_background_14_55 = this.add.image(1131.3, 692.1, "shipquarters", "Shape_14");
		shipquarters_background_14_55.setOrigin(0, 0);

		// shipquarters_background_14_56
		const shipquarters_background_14_56 = this.add.image(1129.3, 719.1, "shipquarters", "Shape_14");
		shipquarters_background_14_56.setOrigin(0, 0);

		// shipquarters_background_14_57
		const shipquarters_background_14_57 = this.add.image(1114.8, 717.1, "shipquarters", "Shape_14");
		shipquarters_background_14_57.setOrigin(0, 0);

		// shipquarters_background_14_58
		const shipquarters_background_14_58 = this.add.image(1106.8, 716.1, "shipquarters", "Shape_14");
		shipquarters_background_14_58.setOrigin(0, 0);

		// shipquarters_background_14_59
		const shipquarters_background_14_59 = this.add.image(1116.3, 745.1, "shipquarters", "Shape_14");
		shipquarters_background_14_59.setOrigin(0, 0);

		// shipquarters_background_14_60
		const shipquarters_background_14_60 = this.add.image(1124.3, 757.1, "shipquarters", "Shape_14");
		shipquarters_background_14_60.setOrigin(0, 0);

		// shipquarters_background_14_61
		const shipquarters_background_14_61 = this.add.image(1112.8, 761.6, "shipquarters", "Shape_14");
		shipquarters_background_14_61.setOrigin(0, 0);

		// shipquarters_background_14_62
		const shipquarters_background_14_62 = this.add.image(1103.8, 720.1, "shipquarters", "Shape_14");
		shipquarters_background_14_62.setOrigin(0, 0);

		// shipquarters_background_14_63
		const shipquarters_background_14_63 = this.add.image(1084.8, 793.6, "shipquarters", "Shape_14");
		shipquarters_background_14_63.setOrigin(0, 0);

		// shipquarters_background_14_64
		const shipquarters_background_14_64 = this.add.image(1080.3, 797.1, "shipquarters", "Shape_14");
		shipquarters_background_14_64.setOrigin(0, 0);

		// shipquarters_background_14_65
		const shipquarters_background_14_65 = this.add.image(1070.3, 804.1, "shipquarters", "Shape_14");
		shipquarters_background_14_65.setOrigin(0, 0);

		// shipquarters_background_14_66
		const shipquarters_background_14_66 = this.add.image(1068.8, 798.1, "shipquarters", "Shape_14");
		shipquarters_background_14_66.setOrigin(0, 0);

		// shipquarters_background_14_67
		const shipquarters_background_14_67 = this.add.image(1049.3, 781.1, "shipquarters", "Shape_14");
		shipquarters_background_14_67.setOrigin(0, 0);

		// shipquarters_background_14_68
		const shipquarters_background_14_68 = this.add.image(1028.8, 785.1, "shipquarters", "Shape_14");
		shipquarters_background_14_68.setOrigin(0, 0);

		// shipquarters_background_14_69
		const shipquarters_background_14_69 = this.add.image(1028.8, 793.6, "shipquarters", "Shape_14");
		shipquarters_background_14_69.setOrigin(0, 0);

		// shipquarters_background_14_70
		const shipquarters_background_14_70 = this.add.image(1019.3, 792.1, "shipquarters", "Shape_14");
		shipquarters_background_14_70.setOrigin(0, 0);

		// shipquarters_background_14_71
		const shipquarters_background_14_71 = this.add.image(1009.3, 794.1, "shipquarters", "Shape_14");
		shipquarters_background_14_71.setOrigin(0, 0);

		// shipquarters_background_14_72
		const shipquarters_background_14_72 = this.add.image(1012.8, 821.1, "shipquarters", "Shape_14");
		shipquarters_background_14_72.setOrigin(0, 0);

		// shipquarters_background_14_73
		const shipquarters_background_14_73 = this.add.image(1001.8, 822.1, "shipquarters", "Shape_14");
		shipquarters_background_14_73.setOrigin(0, 0);

		// shipquarters_background_14_74
		const shipquarters_background_14_74 = this.add.image(996.8, 812.1, "shipquarters", "Shape_14");
		shipquarters_background_14_74.setOrigin(0, 0);

		// shipquarters_background_14_75
		const shipquarters_background_14_75 = this.add.image(992.3, 823.6, "shipquarters", "Shape_14");
		shipquarters_background_14_75.setOrigin(0, 0);

		// shipquarters_background_14_76
		const shipquarters_background_14_76 = this.add.image(956.3, 823.1, "shipquarters", "Shape_14");
		shipquarters_background_14_76.setOrigin(0, 0);

		// shipquarters_background_14_77
		const shipquarters_background_14_77 = this.add.image(954.3, 832.6, "shipquarters", "Shape_14");
		shipquarters_background_14_77.setOrigin(0, 0);

		// shipquarters_background_14_78
		const shipquarters_background_14_78 = this.add.image(936.3, 836.1, "shipquarters", "Shape_14");
		shipquarters_background_14_78.setOrigin(0, 0);

		// shipquarters_background_14_79
		const shipquarters_background_14_79 = this.add.image(939.8, 825.6, "shipquarters", "Shape_14");
		shipquarters_background_14_79.setOrigin(0, 0);

		// shipquarters_background_14_80
		const shipquarters_background_14_80 = this.add.image(927.3, 828.6, "shipquarters", "Shape_14");
		shipquarters_background_14_80.setOrigin(0, 0);

		// shipquarters_background_14_81
		const shipquarters_background_14_81 = this.add.image(921.8, 836.1, "shipquarters", "Shape_14");
		shipquarters_background_14_81.setOrigin(0, 0);

		// shipquarters_background_14_82
		const shipquarters_background_14_82 = this.add.image(912.3, 829.1, "shipquarters", "Shape_14");
		shipquarters_background_14_82.setOrigin(0, 0);

		// shipquarters_background_14_83
		const shipquarters_background_14_83 = this.add.image(902.8, 828.6, "shipquarters", "Shape_14");
		shipquarters_background_14_83.setOrigin(0, 0);

		// shipquarters_background_14_84
		const shipquarters_background_14_84 = this.add.image(846.3, 830.1, "shipquarters", "Shape_14");
		shipquarters_background_14_84.setOrigin(0, 0);

		// shipquarters_background_14_85
		const shipquarters_background_14_85 = this.add.image(851.3, 822.6, "shipquarters", "Shape_14");
		shipquarters_background_14_85.setOrigin(0, 0);

		// shipquarters_background_14_86
		const shipquarters_background_14_86 = this.add.image(822.8, 826.6, "shipquarters", "Shape_14");
		shipquarters_background_14_86.setOrigin(0, 0);

		// shipquarters_background_14_87
		const shipquarters_background_14_87 = this.add.image(820.3, 816.6, "shipquarters", "Shape_14");
		shipquarters_background_14_87.setOrigin(0, 0);

		// shipquarters_background_14_88
		const shipquarters_background_14_88 = this.add.image(803.3, 808.6, "shipquarters", "Shape_14");
		shipquarters_background_14_88.setOrigin(0, 0);

		// shipquarters_background_14_89
		const shipquarters_background_14_89 = this.add.image(778.3, 806.1, "shipquarters", "Shape_14");
		shipquarters_background_14_89.setOrigin(0, 0);

		// shipquarters_background_15_29
		const shipquarters_background_15_29 = this.add.image(1129.3, 726.1, "shipquarters", "Shape_15");
		shipquarters_background_15_29.setOrigin(0, 0);

		// shipquarters_background_15_30
		const shipquarters_background_15_30 = this.add.image(1111.8, 696.1, "shipquarters", "Shape_15");
		shipquarters_background_15_30.setOrigin(0, 0);

		// shipquarters_background_15_31
		const shipquarters_background_15_31 = this.add.image(1104.3, 685.1, "shipquarters", "Shape_15");
		shipquarters_background_15_31.setOrigin(0, 0);

		// shipquarters_background_15_32
		const shipquarters_background_15_32 = this.add.image(1100.3, 692.1, "shipquarters", "Shape_15");
		shipquarters_background_15_32.setOrigin(0, 0);

		// shipquarters_background_15_33
		const shipquarters_background_15_33 = this.add.image(1128.8, 668.1, "shipquarters", "Shape_15");
		shipquarters_background_15_33.setOrigin(0, 0);

		// shipquarters_background_15_34
		const shipquarters_background_15_34 = this.add.image(1106.8, 706.1, "shipquarters", "Shape_15");
		shipquarters_background_15_34.setOrigin(0, 0);

		// shipquarters_background_15_35
		const shipquarters_background_15_35 = this.add.image(1098.3, 733.6, "shipquarters", "Shape_15");
		shipquarters_background_15_35.setOrigin(0, 0);

		// shipquarters_background_15_36
		const shipquarters_background_15_36 = this.add.image(1093.3, 745.1, "shipquarters", "Shape_15");
		shipquarters_background_15_36.setOrigin(0, 0);

		// shipquarters_background_15_37
		const shipquarters_background_15_37 = this.add.image(1108.8, 751.6, "shipquarters", "Shape_15");
		shipquarters_background_15_37.setOrigin(0, 0);

		// shipquarters_background_15_38
		const shipquarters_background_15_38 = this.add.image(1083.8, 752.1, "shipquarters", "Shape_15");
		shipquarters_background_15_38.setOrigin(0, 0);

		// shipquarters_background_15_39
		const shipquarters_background_15_39 = this.add.image(1097.8, 770.6, "shipquarters", "Shape_15");
		shipquarters_background_15_39.setOrigin(0, 0);

		// shipquarters_background_15_40
		const shipquarters_background_15_40 = this.add.image(1092.8, 783.1, "shipquarters", "Shape_15");
		shipquarters_background_15_40.setOrigin(0, 0);

		// shipquarters_background_15_41
		const shipquarters_background_15_41 = this.add.image(1077.8, 789.6, "shipquarters", "Shape_15");
		shipquarters_background_15_41.setOrigin(0, 0);

		// shipquarters_background_15_42
		const shipquarters_background_15_42 = this.add.image(1057.8, 777.6, "shipquarters", "Shape_15");
		shipquarters_background_15_42.setOrigin(0, 0);

		// shipquarters_background_15_43
		const shipquarters_background_15_43 = this.add.image(1046.8, 795.6, "shipquarters", "Shape_15");
		shipquarters_background_15_43.setOrigin(0, 0);

		// shipquarters_background_15_44
		const shipquarters_background_15_44 = this.add.image(1054.3, 803.1, "shipquarters", "Shape_15");
		shipquarters_background_15_44.setOrigin(0, 0);

		// shipquarters_background_15_45
		const shipquarters_background_15_45 = this.add.image(1026.3, 814.6, "shipquarters", "Shape_15");
		shipquarters_background_15_45.setOrigin(0, 0);

		// shipquarters_background_15_46
		const shipquarters_background_15_46 = this.add.image(977.3, 814.6, "shipquarters", "Shape_15");
		shipquarters_background_15_46.setOrigin(0, 0);

		// shipquarters_background_15_47
		const shipquarters_background_15_47 = this.add.image(965.3, 827.1, "shipquarters", "Shape_15");
		shipquarters_background_15_47.setOrigin(0, 0);

		// shipquarters_background_15_48
		const shipquarters_background_15_48 = this.add.image(883.3, 833.1, "shipquarters", "Shape_15");
		shipquarters_background_15_48.setOrigin(0, 0);

		// shipquarters_background_15_49
		const shipquarters_background_15_49 = this.add.image(868.8, 828.1, "shipquarters", "Shape_15");
		shipquarters_background_15_49.setOrigin(0, 0);

		// shipquarters_background_15_50
		const shipquarters_background_15_50 = this.add.image(840.8, 838.1, "shipquarters", "Shape_15");
		shipquarters_background_15_50.setOrigin(0, 0);

		// shipquarters_background_15_51
		const shipquarters_background_15_51 = this.add.image(807.8, 826.1, "shipquarters", "Shape_15");
		shipquarters_background_15_51.setOrigin(0, 0);

		// shipquarters_background_14_90
		const shipquarters_background_14_90 = this.add.image(856.3, 835.1, "shipquarters", "Shape_14");
		shipquarters_background_14_90.setOrigin(0, 0);

		// shipquarters_background_14_91
		const shipquarters_background_14_91 = this.add.image(869.8, 841.6, "shipquarters", "Shape_14");
		shipquarters_background_14_91.setOrigin(0, 0);

		// shipquarters_background_14_92
		const shipquarters_background_14_92 = this.add.image(872.8, 842.6, "shipquarters", "Shape_14");
		shipquarters_background_14_92.setOrigin(0, 0);

		// shipquarters_background_14_93
		const shipquarters_background_14_93 = this.add.image(875.3, 844.1, "shipquarters", "Shape_14");
		shipquarters_background_14_93.setOrigin(0, 0);

		// shipquarters_background_14_94
		const shipquarters_background_14_94 = this.add.image(878.3, 845.1, "shipquarters", "Shape_14");
		shipquarters_background_14_94.setOrigin(0, 0);

		// shipquarters_background_14_95
		const shipquarters_background_14_95 = this.add.image(1054.3, 773.1, "shipquarters", "Shape_14");
		shipquarters_background_14_95.setOrigin(0, 0);

		// shipquarters_background_14_96
		const shipquarters_background_14_96 = this.add.image(1057.8, 772.6, "shipquarters", "Shape_14");
		shipquarters_background_14_96.setOrigin(0, 0);

		// shipquarters_background_14_97
		const shipquarters_background_14_97 = this.add.image(1061.3, 772.6, "shipquarters", "Shape_14");
		shipquarters_background_14_97.setOrigin(0, 0);

		// shipquarters_background_14_98
		const shipquarters_background_14_98 = this.add.image(1064.8, 773.1, "shipquarters", "Shape_14");
		shipquarters_background_14_98.setOrigin(0, 0);

		// shipquarters_background_14_99
		const shipquarters_background_14_99 = this.add.image(821.8, 686.6, "shipquarters", "Shape_14");
		shipquarters_background_14_99.setOrigin(0, 0);

		// shipquarters_background_14_100
		const shipquarters_background_14_100 = this.add.image(816.8, 696.6, "shipquarters", "Shape_14");
		shipquarters_background_14_100.setOrigin(0, 0);

		// shipquarters_background_14_101
		const shipquarters_background_14_101 = this.add.image(806.8, 691.6, "shipquarters", "Shape_14");
		shipquarters_background_14_101.setOrigin(0, 0);

		// shipquarters_background_14_102
		const shipquarters_background_14_102 = this.add.image(791.8, 701.6, "shipquarters", "Shape_14");
		shipquarters_background_14_102.setOrigin(0, 0);

		// shipquarters_background_14_103
		const shipquarters_background_14_103 = this.add.image(786.8, 721.6, "shipquarters", "Shape_14");
		shipquarters_background_14_103.setOrigin(0, 0);

		// shipquarters_background_16
		const shipquarters_background_16 = this.add.image(258.4, 774.2624, "shipquarters", "Shape_16");
		shipquarters_background_16.setOrigin(0, 0);
		shipquarters_background_16.scaleX = 0.9993;
		shipquarters_background_16.scaleY = 0.9993;
		shipquarters_background_16.angle = 9.7744;

		// shipquarters_background_16_2
		const shipquarters_background_16_2 = this.add.image(262.9204, 777.1295, "shipquarters", "Shape_16");
		shipquarters_background_16_2.setOrigin(0, 0);
		shipquarters_background_16_2.scaleX = 0.9992;
		shipquarters_background_16_2.scaleY = 0.9992;
		shipquarters_background_16_2.angle = 6.0124;

		// shipquarters_background_16_3
		const shipquarters_background_16_3 = this.add.image(267.1352, 780.2073, "shipquarters", "Shape_16");
		shipquarters_background_16_3.setOrigin(0, 0);
		shipquarters_background_16_3.scaleX = 0.9991;
		shipquarters_background_16_3.scaleY = 0.9991;
		shipquarters_background_16_3.angle = -2.3433;

		// shipquarters_background_16_4
		const shipquarters_background_16_4 = this.add.image(274.7917, 781.9373, "shipquarters", "Shape_16");
		shipquarters_background_16_4.setOrigin(0, 0);
		shipquarters_background_16_4.scaleX = 0.999;
		shipquarters_background_16_4.scaleY = 0.999;
		shipquarters_background_16_4.angle = -1.0739;

		// shipquarters_background_16_5
		const shipquarters_background_16_5 = this.add.image(281.8525, 784.074, "shipquarters", "Shape_16");
		shipquarters_background_16_5.setOrigin(0, 0);
		shipquarters_background_16_5.scaleX = 0.9989;
		shipquarters_background_16_5.scaleY = 0.9989;
		shipquarters_background_16_5.angle = 0.1891;

		// shipquarters_background_16_6
		const shipquarters_background_16_6 = this.add.image(290.2812, 786.066, "shipquarters", "Shape_16");
		shipquarters_background_16_6.setOrigin(0, 0);
		shipquarters_background_16_6.scaleX = 0.9988;
		shipquarters_background_16_6.scaleY = 0.9988;
		shipquarters_background_16_6.angle = 2.2064;

		// shipquarters_background_16_7
		const shipquarters_background_16_7 = this.add.image(299.0325, 787.9808, "shipquarters", "Shape_16");
		shipquarters_background_16_7.setOrigin(0, 0);
		shipquarters_background_16_7.scaleX = 0.9986;
		shipquarters_background_16_7.scaleY = 0.9986;
		shipquarters_background_16_7.angle = 4.7101;

		// shipquarters_background_16_8
		const shipquarters_background_16_8 = this.add.image(307.0325, 790.7808, "shipquarters", "Shape_16");
		shipquarters_background_16_8.setOrigin(0, 0);
		shipquarters_background_16_8.scaleX = 0.9986;
		shipquarters_background_16_8.scaleY = 0.9986;
		shipquarters_background_16_8.angle = 4.7101;

		// shipquarters_background_16_9
		const shipquarters_background_16_9 = this.add.image(315.889, 793.2101, "shipquarters", "Shape_16");
		shipquarters_background_16_9.setOrigin(0, 0);
		shipquarters_background_16_9.scaleX = 0.9985;
		shipquarters_background_16_9.scaleY = 0.9985;
		shipquarters_background_16_9.angle = 6.7154;

		// shipquarters_background_16_10
		const shipquarters_background_16_10 = this.add.image(325.089, 796.4101, "shipquarters", "Shape_16");
		shipquarters_background_16_10.setOrigin(0, 0);
		shipquarters_background_16_10.scaleX = 0.9985;
		shipquarters_background_16_10.scaleY = 0.9985;
		shipquarters_background_16_10.angle = 6.7154;

		// shipquarters_background_16_11
		const shipquarters_background_16_11 = this.add.image(332.289, 799.2101, "shipquarters", "Shape_16");
		shipquarters_background_16_11.setOrigin(0, 0);
		shipquarters_background_16_11.scaleX = 0.9985;
		shipquarters_background_16_11.scaleY = 0.9985;
		shipquarters_background_16_11.angle = 6.7154;

		// shipquarters_background_16_12
		const shipquarters_background_16_12 = this.add.image(340.089, 801.2101, "shipquarters", "Shape_16");
		shipquarters_background_16_12.setOrigin(0, 0);
		shipquarters_background_16_12.scaleX = 0.9985;
		shipquarters_background_16_12.scaleY = 0.9985;
		shipquarters_background_16_12.angle = 6.7154;

		// shipquarters_background_16_13
		const shipquarters_background_16_13 = this.add.image(346.689, 803.4101, "shipquarters", "Shape_16");
		shipquarters_background_16_13.setOrigin(0, 0);
		shipquarters_background_16_13.scaleX = 0.9985;
		shipquarters_background_16_13.scaleY = 0.9985;
		shipquarters_background_16_13.angle = 6.7154;

		// shipquarters_background_16_14
		const shipquarters_background_16_14 = this.add.image(355.289, 806.2101, "shipquarters", "Shape_16");
		shipquarters_background_16_14.setOrigin(0, 0);
		shipquarters_background_16_14.scaleX = 0.9985;
		shipquarters_background_16_14.scaleY = 0.9985;
		shipquarters_background_16_14.angle = 6.7154;

		// shipquarters_background_16_15
		const shipquarters_background_16_15 = this.add.image(362.7942, 808.8499, "shipquarters", "Shape_16");
		shipquarters_background_16_15.setOrigin(0, 0);
		shipquarters_background_16_15.scaleX = 0.9984;
		shipquarters_background_16_15.scaleY = 0.9984;
		shipquarters_background_16_15.angle = 5.4197;

		// shipquarters_background_16_16
		const shipquarters_background_16_16 = this.add.image(368.8788, 811.3469, "shipquarters", "Shape_16");
		shipquarters_background_16_16.setOrigin(0, 0);
		shipquarters_background_16_16.scaleX = 0.9984;
		shipquarters_background_16_16.scaleY = 0.9984;
		shipquarters_background_16_16.angle = 4.9054;

		// shipquarters_background_16_17
		const shipquarters_background_16_17 = this.add.image(375.4788, 813.1469, "shipquarters", "Shape_16");
		shipquarters_background_16_17.setOrigin(0, 0);
		shipquarters_background_16_17.scaleX = 0.9984;
		shipquarters_background_16_17.scaleY = 0.9984;
		shipquarters_background_16_17.angle = 4.9054;

		// shipquarters_background_16_18
		const shipquarters_background_16_18 = this.add.image(382.8788, 815.9469, "shipquarters", "Shape_16");
		shipquarters_background_16_18.setOrigin(0, 0);
		shipquarters_background_16_18.scaleX = 0.9984;
		shipquarters_background_16_18.scaleY = 0.9984;
		shipquarters_background_16_18.angle = 4.9054;

		// shipquarters_background_16_19
		const shipquarters_background_16_19 = this.add.image(391.2788, 818.3469, "shipquarters", "Shape_16");
		shipquarters_background_16_19.setOrigin(0, 0);
		shipquarters_background_16_19.scaleX = 0.9984;
		shipquarters_background_16_19.scaleY = 0.9984;
		shipquarters_background_16_19.angle = 4.9054;

		// shipquarters_background_16_20
		const shipquarters_background_16_20 = this.add.image(399.0788, 820.1469, "shipquarters", "Shape_16");
		shipquarters_background_16_20.setOrigin(0, 0);
		shipquarters_background_16_20.scaleX = 0.9984;
		shipquarters_background_16_20.scaleY = 0.9984;
		shipquarters_background_16_20.angle = 4.9054;

		// shipquarters_background_16_21
		const shipquarters_background_16_21 = this.add.image(408.4721, 822.1668, "shipquarters", "Shape_16");
		shipquarters_background_16_21.setOrigin(0, 0);
		shipquarters_background_16_21.scaleX = 0.998;
		shipquarters_background_16_21.scaleY = 0.998;
		shipquarters_background_16_21.angle = 11.6721;

		// shipquarters_background_16_22
		const shipquarters_background_16_22 = this.add.image(417.6721, 825.1668, "shipquarters", "Shape_16");
		shipquarters_background_16_22.setOrigin(0, 0);
		shipquarters_background_16_22.scaleX = 0.998;
		shipquarters_background_16_22.scaleY = 0.998;
		shipquarters_background_16_22.angle = 11.6721;

		// shipquarters_background_16_23
		const shipquarters_background_16_23 = this.add.image(428.0721, 827.7668, "shipquarters", "Shape_16");
		shipquarters_background_16_23.setOrigin(0, 0);
		shipquarters_background_16_23.scaleX = 0.998;
		shipquarters_background_16_23.scaleY = 0.998;
		shipquarters_background_16_23.angle = 11.6721;

		// shipquarters_background_16_24
		const shipquarters_background_16_24 = this.add.image(438.8721, 830.9668, "shipquarters", "Shape_16");
		shipquarters_background_16_24.setOrigin(0, 0);
		shipquarters_background_16_24.scaleX = 0.998;
		shipquarters_background_16_24.scaleY = 0.998;
		shipquarters_background_16_24.angle = 11.6721;

		// shipquarters_background_16_25
		const shipquarters_background_16_25 = this.add.image(447.8721, 833.9668, "shipquarters", "Shape_16");
		shipquarters_background_16_25.setOrigin(0, 0);
		shipquarters_background_16_25.scaleX = 0.998;
		shipquarters_background_16_25.scaleY = 0.998;
		shipquarters_background_16_25.angle = 11.6721;

		// shipquarters_background_16_26
		const shipquarters_background_16_26 = this.add.image(456.2449, 837.2593, "shipquarters", "Shape_16");
		shipquarters_background_16_26.setOrigin(0, 0);
		shipquarters_background_16_26.scaleX = 0.9979;
		shipquarters_background_16_26.scaleY = 0.9979;
		shipquarters_background_16_26.angle = 9.9055;

		// shipquarters_background_16_27
		const shipquarters_background_16_27 = this.add.image(465.4449, 839.6593, "shipquarters", "Shape_16");
		shipquarters_background_16_27.setOrigin(0, 0);
		shipquarters_background_16_27.scaleX = 0.9979;
		shipquarters_background_16_27.scaleY = 0.9979;
		shipquarters_background_16_27.angle = 9.9055;

		// shipquarters_background_16_28
		const shipquarters_background_16_28 = this.add.image(475.4449, 842.6593, "shipquarters", "Shape_16");
		shipquarters_background_16_28.setOrigin(0, 0);
		shipquarters_background_16_28.scaleX = 0.9979;
		shipquarters_background_16_28.scaleY = 0.9979;
		shipquarters_background_16_28.angle = 9.9055;

		// shipquarters_background_16_29
		const shipquarters_background_16_29 = this.add.image(484.5876, 846.3492, "shipquarters", "Shape_16");
		shipquarters_background_16_29.setOrigin(0, 0);
		shipquarters_background_16_29.scaleX = 0.9977;
		shipquarters_background_16_29.scaleY = 0.9977;
		shipquarters_background_16_29.angle = 7.1081;

		// shipquarters_background_16_30
		const shipquarters_background_16_30 = this.add.image(490.6, 850.2, "shipquarters", "Shape_16");
		shipquarters_background_16_30.setOrigin(0, 0);

		// shipquarters_background_16_31
		const shipquarters_background_16_31 = this.add.image(499.4278, 851.59, "shipquarters", "Shape_16");
		shipquarters_background_16_31.setOrigin(0, 0);
		shipquarters_background_16_31.scaleX = 0.9999;
		shipquarters_background_16_31.scaleY = 0.9999;
		shipquarters_background_16_31.angle = 2.0176;

		// shipquarters_background_16_32
		const shipquarters_background_16_32 = this.add.image(506.4278, 854.39, "shipquarters", "Shape_16");
		shipquarters_background_16_32.setOrigin(0, 0);
		shipquarters_background_16_32.scaleX = 0.9999;
		shipquarters_background_16_32.scaleY = 0.9999;
		shipquarters_background_16_32.angle = 2.0176;

		// shipquarters_background_16_33
		const shipquarters_background_16_33 = this.add.image(515.2278, 857.19, "shipquarters", "Shape_16");
		shipquarters_background_16_33.setOrigin(0, 0);
		shipquarters_background_16_33.scaleX = 0.9999;
		shipquarters_background_16_33.scaleY = 0.9999;
		shipquarters_background_16_33.angle = 2.0176;

		// shipquarters_background_16_34
		const shipquarters_background_16_34 = this.add.image(522.4278, 859.19, "shipquarters", "Shape_16");
		shipquarters_background_16_34.setOrigin(0, 0);
		shipquarters_background_16_34.scaleX = 0.9999;
		shipquarters_background_16_34.scaleY = 0.9999;
		shipquarters_background_16_34.angle = 2.0176;

		// shipquarters_background_16_35
		const shipquarters_background_16_35 = this.add.image(529.4278, 861.79, "shipquarters", "Shape_16");
		shipquarters_background_16_35.setOrigin(0, 0);
		shipquarters_background_16_35.scaleX = 0.9999;
		shipquarters_background_16_35.scaleY = 0.9999;
		shipquarters_background_16_35.angle = 2.0176;

		// shipquarters_background_16_36
		const shipquarters_background_16_36 = this.add.image(535.6278, 863.59, "shipquarters", "Shape_16");
		shipquarters_background_16_36.setOrigin(0, 0);
		shipquarters_background_16_36.scaleX = 0.9999;
		shipquarters_background_16_36.scaleY = 0.9999;
		shipquarters_background_16_36.angle = 2.0176;

		// shipquarters_background_16_37
		const shipquarters_background_16_37 = this.add.image(543.4278, 866.39, "shipquarters", "Shape_16");
		shipquarters_background_16_37.setOrigin(0, 0);
		shipquarters_background_16_37.scaleX = 0.9999;
		shipquarters_background_16_37.scaleY = 0.9999;
		shipquarters_background_16_37.angle = 2.0176;

		// shipquarters_background_16_38
		const shipquarters_background_16_38 = this.add.image(551.0278, 869.19, "shipquarters", "Shape_16");
		shipquarters_background_16_38.setOrigin(0, 0);
		shipquarters_background_16_38.scaleX = 0.9999;
		shipquarters_background_16_38.scaleY = 0.9999;
		shipquarters_background_16_38.angle = 2.0176;

		// shipquarters_background_16_39
		const shipquarters_background_16_39 = this.add.image(559.4278, 871.39, "shipquarters", "Shape_16");
		shipquarters_background_16_39.setOrigin(0, 0);
		shipquarters_background_16_39.scaleX = 0.9999;
		shipquarters_background_16_39.scaleY = 0.9999;
		shipquarters_background_16_39.angle = 2.0176;

		// shipquarters_background_16_40
		const shipquarters_background_16_40 = this.add.image(566.8278, 873.99, "shipquarters", "Shape_16");
		shipquarters_background_16_40.setOrigin(0, 0);
		shipquarters_background_16_40.scaleX = 0.9999;
		shipquarters_background_16_40.scaleY = 0.9999;
		shipquarters_background_16_40.angle = 2.0176;

		// shipquarters_background_16_41
		const shipquarters_background_16_41 = this.add.image(574.4981, 877.3095, "shipquarters", "Shape_16");
		shipquarters_background_16_41.setOrigin(0, 0);
		shipquarters_background_16_41.scaleX = 0.9997;
		shipquarters_background_16_41.scaleY = 0.9997;
		shipquarters_background_16_41.angle = -0.509;

		// shipquarters_background_16_42
		const shipquarters_background_16_42 = this.add.image(582.1551, 880.7226, "shipquarters", "Shape_16");
		shipquarters_background_16_42.setOrigin(0, 0);
		shipquarters_background_16_42.scaleX = 0.9995;
		shipquarters_background_16_42.scaleY = 0.9995;
		shipquarters_background_16_42.angle = -4.2611;

		// shipquarters_background_16_43
		const shipquarters_background_16_43 = this.add.image(590.0219, 883.3248, "shipquarters", "Shape_16");
		shipquarters_background_16_43.setOrigin(0, 0);
		shipquarters_background_16_43.scaleX = 0.9994;
		shipquarters_background_16_43.scaleY = 0.9994;
		shipquarters_background_16_43.angle = -6.0403;

		// shipquarters_background_16_44
		const shipquarters_background_16_44 = this.add.image(597.6219, 885.5248, "shipquarters", "Shape_16");
		shipquarters_background_16_44.setOrigin(0, 0);
		shipquarters_background_16_44.scaleX = 0.9994;
		shipquarters_background_16_44.scaleY = 0.9994;
		shipquarters_background_16_44.angle = -6.0403;

		// shipquarters_background_16_45
		const shipquarters_background_16_45 = this.add.image(604.6219, 888.1248, "shipquarters", "Shape_16");
		shipquarters_background_16_45.setOrigin(0, 0);
		shipquarters_background_16_45.scaleX = 0.9994;
		shipquarters_background_16_45.scaleY = 0.9994;
		shipquarters_background_16_45.angle = -6.0403;

		// shipquarters_background_16_46
		const shipquarters_background_16_46 = this.add.image(611.4219, 890.1248, "shipquarters", "Shape_16");
		shipquarters_background_16_46.setOrigin(0, 0);
		shipquarters_background_16_46.scaleX = 0.9994;
		shipquarters_background_16_46.scaleY = 0.9994;
		shipquarters_background_16_46.angle = -6.0403;

		// shipquarters_background_16_47
		const shipquarters_background_16_47 = this.add.image(617.8219, 892.3248, "shipquarters", "Shape_16");
		shipquarters_background_16_47.setOrigin(0, 0);
		shipquarters_background_16_47.scaleX = 0.9994;
		shipquarters_background_16_47.scaleY = 0.9994;
		shipquarters_background_16_47.angle = -6.0403;

		// shipquarters_background_17
		const shipquarters_background_17 = this.add.image(550.9342, 598.5092, "shipquarters", "Shape_17");
		shipquarters_background_17.setOrigin(0, 0);
		shipquarters_background_17.scaleX = 0.9993;
		shipquarters_background_17.scaleY = 0.9993;
		shipquarters_background_17.angle = -166.6903;

		// shipquarters_background_17_2
		const shipquarters_background_17_2 = this.add.image(559.9342, 600.6092, "shipquarters", "Shape_17");
		shipquarters_background_17_2.setOrigin(0, 0);
		shipquarters_background_17_2.scaleX = 0.9993;
		shipquarters_background_17_2.scaleY = 0.9993;
		shipquarters_background_17_2.angle = -166.6903;

		// shipquarters_background_17_3
		const shipquarters_background_17_3 = this.add.image(569.9342, 601.9092, "shipquarters", "Shape_17");
		shipquarters_background_17_3.setOrigin(0, 0);
		shipquarters_background_17_3.scaleX = 0.9993;
		shipquarters_background_17_3.scaleY = 0.9993;
		shipquarters_background_17_3.angle = -166.6903;

		// shipquarters_background_17_4
		const shipquarters_background_17_4 = this.add.image(579.1342, 602.9092, "shipquarters", "Shape_17");
		shipquarters_background_17_4.setOrigin(0, 0);
		shipquarters_background_17_4.scaleX = 0.9993;
		shipquarters_background_17_4.scaleY = 0.9993;
		shipquarters_background_17_4.angle = -166.6903;

		// shipquarters_background_17_5
		const shipquarters_background_17_5 = this.add.image(588.3995, 604.6415, "shipquarters", "Shape_17");
		shipquarters_background_17_5.setOrigin(0, 0);
		shipquarters_background_17_5.scaleX = 0.9991;
		shipquarters_background_17_5.scaleY = 0.9991;
		shipquarters_background_17_5.angle = -168.9882;

		// shipquarters_background_17_6
		const shipquarters_background_17_6 = this.add.image(596.8995, 607.1415, "shipquarters", "Shape_17");
		shipquarters_background_17_6.setOrigin(0, 0);
		shipquarters_background_17_6.scaleX = 0.9991;
		shipquarters_background_17_6.scaleY = 0.9991;
		shipquarters_background_17_6.angle = -168.9882;

		// shipquarters_background_17_7
		const shipquarters_background_17_7 = this.add.image(604.5085, 608.7265, "shipquarters", "Shape_17");
		shipquarters_background_17_7.setOrigin(0, 0);
		shipquarters_background_17_7.scaleX = 0.999;
		shipquarters_background_17_7.scaleY = 0.999;
		shipquarters_background_17_7.angle = -170.2711;

		// shipquarters_background_17_8
		const shipquarters_background_17_8 = this.add.image(613.3997, 609.588, "shipquarters", "Shape_17");
		shipquarters_background_17_8.setOrigin(0, 0);
		shipquarters_background_17_8.scaleX = 0.999;
		shipquarters_background_17_8.scaleY = 0.999;
		shipquarters_background_17_8.angle = -171.0758;

		// shipquarters_background_17_9
		const shipquarters_background_17_9 = this.add.image(622.0997, 610.888, "shipquarters", "Shape_17");
		shipquarters_background_17_9.setOrigin(0, 0);
		shipquarters_background_17_9.scaleX = 0.999;
		shipquarters_background_17_9.scaleY = 0.999;
		shipquarters_background_17_9.angle = -171.0758;

		// shipquarters_background_17_10
		const shipquarters_background_17_10 = this.add.image(630.0997, 612.988, "shipquarters", "Shape_17");
		shipquarters_background_17_10.setOrigin(0, 0);
		shipquarters_background_17_10.scaleX = 0.999;
		shipquarters_background_17_10.scaleY = 0.999;
		shipquarters_background_17_10.angle = -171.0758;

		// shipquarters_background_17_11
		const shipquarters_background_17_11 = this.add.image(639.4997, 613.988, "shipquarters", "Shape_17");
		shipquarters_background_17_11.setOrigin(0, 0);
		shipquarters_background_17_11.scaleX = 0.999;
		shipquarters_background_17_11.scaleY = 0.999;
		shipquarters_background_17_11.angle = -171.0758;

		// shipquarters_background_17_12
		const shipquarters_background_17_12 = this.add.image(648.9997, 615.288, "shipquarters", "Shape_17");
		shipquarters_background_17_12.setOrigin(0, 0);
		shipquarters_background_17_12.scaleX = 0.999;
		shipquarters_background_17_12.scaleY = 0.999;
		shipquarters_background_17_12.angle = -171.0758;

		// shipquarters_background_17_13
		const shipquarters_background_17_13 = this.add.image(658.3997, 617.188, "shipquarters", "Shape_17");
		shipquarters_background_17_13.setOrigin(0, 0);
		shipquarters_background_17_13.scaleX = 0.999;
		shipquarters_background_17_13.scaleY = 0.999;
		shipquarters_background_17_13.angle = -171.0758;

		// shipquarters_background_17_14
		const shipquarters_background_17_14 = this.add.image(668.5997, 618.288, "shipquarters", "Shape_17");
		shipquarters_background_17_14.setOrigin(0, 0);
		shipquarters_background_17_14.scaleX = 0.999;
		shipquarters_background_17_14.scaleY = 0.999;
		shipquarters_background_17_14.angle = -171.0758;

		// shipquarters_background_17_15
		const shipquarters_background_17_15 = this.add.image(677.5997, 620.488, "shipquarters", "Shape_17");
		shipquarters_background_17_15.setOrigin(0, 0);
		shipquarters_background_17_15.scaleX = 0.999;
		shipquarters_background_17_15.scaleY = 0.999;
		shipquarters_background_17_15.angle = -171.0758;

		// shipquarters_background_17_16
		const shipquarters_background_17_16 = this.add.image(687.507, 621.8807, "shipquarters", "Shape_17");
		shipquarters_background_17_16.setOrigin(0, 0);
		shipquarters_background_17_16.scaleX = 0.9989;
		shipquarters_background_17_16.scaleY = 0.9989;
		shipquarters_background_17_16.angle = -171.1104;

		// shipquarters_background_17_17
		const shipquarters_background_17_17 = this.add.image(698.507, 623.1807, "shipquarters", "Shape_17");
		shipquarters_background_17_17.setOrigin(0, 0);
		shipquarters_background_17_17.scaleX = 0.9989;
		shipquarters_background_17_17.scaleY = 0.9989;
		shipquarters_background_17_17.angle = -171.1104;

		// shipquarters_background_17_18
		const shipquarters_background_17_18 = this.add.image(708.707, 624.6807, "shipquarters", "Shape_17");
		shipquarters_background_17_18.setOrigin(0, 0);
		shipquarters_background_17_18.scaleX = 0.9989;
		shipquarters_background_17_18.scaleY = 0.9989;
		shipquarters_background_17_18.angle = -171.1104;

		// shipquarters_background_17_19
		const shipquarters_background_17_19 = this.add.image(718.507, 626.0807, "shipquarters", "Shape_17");
		shipquarters_background_17_19.setOrigin(0, 0);
		shipquarters_background_17_19.scaleX = 0.9989;
		shipquarters_background_17_19.scaleY = 0.9989;
		shipquarters_background_17_19.angle = -171.1104;

		// shipquarters_background_17_20
		const shipquarters_background_17_20 = this.add.image(728.507, 626.9807, "shipquarters", "Shape_17");
		shipquarters_background_17_20.setOrigin(0, 0);
		shipquarters_background_17_20.scaleX = 0.9989;
		shipquarters_background_17_20.scaleY = 0.9989;
		shipquarters_background_17_20.angle = -171.1104;

		// shipquarters_background_17_21
		const shipquarters_background_17_21 = this.add.image(737.407, 629.8807, "shipquarters", "Shape_17");
		shipquarters_background_17_21.setOrigin(0, 0);
		shipquarters_background_17_21.scaleX = 0.9989;
		shipquarters_background_17_21.scaleY = 0.9989;
		shipquarters_background_17_21.angle = -171.1104;

		// shipquarters_background_17_22
		const shipquarters_background_17_22 = this.add.image(747.307, 631.3807, "shipquarters", "Shape_17");
		shipquarters_background_17_22.setOrigin(0, 0);
		shipquarters_background_17_22.scaleX = 0.9989;
		shipquarters_background_17_22.scaleY = 0.9989;
		shipquarters_background_17_22.angle = -171.1104;

		// shipquarters_background_17_23
		const shipquarters_background_17_23 = this.add.image(759.207, 631.4807, "shipquarters", "Shape_17");
		shipquarters_background_17_23.setOrigin(0, 0);
		shipquarters_background_17_23.scaleX = 0.9989;
		shipquarters_background_17_23.scaleY = 0.9989;
		shipquarters_background_17_23.angle = -171.1104;

		// shipquarters_background_17_24
		const shipquarters_background_17_24 = this.add.image(770.407, 633.7807, "shipquarters", "Shape_17");
		shipquarters_background_17_24.setOrigin(0, 0);
		shipquarters_background_17_24.scaleX = 0.9989;
		shipquarters_background_17_24.scaleY = 0.9989;
		shipquarters_background_17_24.angle = -171.1104;

		// shipquarters_background_17_25
		const shipquarters_background_17_25 = this.add.image(782.107, 634.6807, "shipquarters", "Shape_17");
		shipquarters_background_17_25.setOrigin(0, 0);
		shipquarters_background_17_25.scaleX = 0.9989;
		shipquarters_background_17_25.scaleY = 0.9989;
		shipquarters_background_17_25.angle = -171.1104;

		// shipquarters_background_17_26
		const shipquarters_background_17_26 = this.add.image(791.807, 636.7807, "shipquarters", "Shape_17");
		shipquarters_background_17_26.setOrigin(0, 0);
		shipquarters_background_17_26.scaleX = 0.9989;
		shipquarters_background_17_26.scaleY = 0.9989;
		shipquarters_background_17_26.angle = -171.1104;

		// shipquarters_background_17_27
		const shipquarters_background_17_27 = this.add.image(803.007, 637.3807, "shipquarters", "Shape_17");
		shipquarters_background_17_27.setOrigin(0, 0);
		shipquarters_background_17_27.scaleX = 0.9989;
		shipquarters_background_17_27.scaleY = 0.9989;
		shipquarters_background_17_27.angle = -171.1104;

		// shipquarters_background_17_28
		const shipquarters_background_17_28 = this.add.image(813.507, 638.7807, "shipquarters", "Shape_17");
		shipquarters_background_17_28.setOrigin(0, 0);
		shipquarters_background_17_28.scaleX = 0.9989;
		shipquarters_background_17_28.scaleY = 0.9989;
		shipquarters_background_17_28.angle = -171.1104;

		// shipquarters_background_17_29
		const shipquarters_background_17_29 = this.add.image(824.207, 639.7807, "shipquarters", "Shape_17");
		shipquarters_background_17_29.setOrigin(0, 0);
		shipquarters_background_17_29.scaleX = 0.9989;
		shipquarters_background_17_29.scaleY = 0.9989;
		shipquarters_background_17_29.angle = -171.1104;

		// shipquarters_background_17_30
		const shipquarters_background_17_30 = this.add.image(832.007, 643.0807, "shipquarters", "Shape_17");
		shipquarters_background_17_30.setOrigin(0, 0);
		shipquarters_background_17_30.scaleX = 0.9989;
		shipquarters_background_17_30.scaleY = 0.9989;
		shipquarters_background_17_30.angle = -171.1104;

		// shipquarters_background_18
		const shipquarters_background_18 = this.add.image(264.3, 582.1, "shipquarters", "Shape_18");
		shipquarters_background_18.setOrigin(0, 0);

		// shipquarters_background_19
		const shipquarters_background_19 = this.add.image(616.8, 872.6, "shipquarters", "Shape_19");
		shipquarters_background_19.setOrigin(0, 0);

		// shipquarters_background_20
		const shipquarters_background_20 = this.add.image(294.3, 773.1, "shipquarters", "Shape_20");
		shipquarters_background_20.setOrigin(0, 0);

		// shipquarters_background_21
		const shipquarters_background_21 = this.add.image(800.4, 631.9, "shipquarters", "Shape_21");
		shipquarters_background_21.setOrigin(0, 0);

		// shipquarters_background_15_52
		const shipquarters_background_15_52 = this.add.image(539.2, 590.4, "shipquarters", "Shape_15");
		shipquarters_background_15_52.setOrigin(0, 0);

		// shipquarters_background_22
		const shipquarters_background_22 = this.add.image(315.8, 598.5, "shipquarters", "Shape_22");
		shipquarters_background_22.setOrigin(0, 0);

		// shipquarters_background_23
		const shipquarters_background_23 = this.add.image(255.4, 619.8, "shipquarters", "Shape_23");
		shipquarters_background_23.setOrigin(0, 0);

		// shipquarters_background_23_2
		const shipquarters_background_23_2 = this.add.image(251.4, 625.3, "shipquarters", "Shape_23");
		shipquarters_background_23_2.setOrigin(0, 0);

		// shipquarters_background_23_3
		const shipquarters_background_23_3 = this.add.image(246.9, 631.3, "shipquarters", "Shape_23");
		shipquarters_background_23_3.setOrigin(0, 0);

		// shipquarters_background_23_4
		const shipquarters_background_23_4 = this.add.image(244.9, 636.8, "shipquarters", "Shape_23");
		shipquarters_background_23_4.setOrigin(0, 0);

		// shipquarters_background_23_5
		const shipquarters_background_23_5 = this.add.image(239.4, 643.8, "shipquarters", "Shape_23");
		shipquarters_background_23_5.setOrigin(0, 0);

		// shipquarters_background_23_6
		const shipquarters_background_23_6 = this.add.image(234.9, 649.8, "shipquarters", "Shape_23");
		shipquarters_background_23_6.setOrigin(0, 0);

		// shipquarters_background_23_7
		const shipquarters_background_23_7 = this.add.image(229.9, 655.8, "shipquarters", "Shape_23");
		shipquarters_background_23_7.setOrigin(0, 0);

		// shipquarters_background_23_8
		const shipquarters_background_23_8 = this.add.image(224.4, 662.8, "shipquarters", "Shape_23");
		shipquarters_background_23_8.setOrigin(0, 0);

		// shipquarters_background_23_9
		const shipquarters_background_23_9 = this.add.image(219.9, 668.3, "shipquarters", "Shape_23");
		shipquarters_background_23_9.setOrigin(0, 0);

		// shipquarters_background_23_10
		const shipquarters_background_23_10 = this.add.image(214.9, 674.3, "shipquarters", "Shape_23");
		shipquarters_background_23_10.setOrigin(0, 0);

		// shipquarters_background_23_11
		const shipquarters_background_23_11 = this.add.image(210.4, 679.8, "shipquarters", "Shape_23");
		shipquarters_background_23_11.setOrigin(0, 0);

		// shipquarters_background_23_12
		const shipquarters_background_23_12 = this.add.image(206.4, 685.3, "shipquarters", "Shape_23");
		shipquarters_background_23_12.setOrigin(0, 0);

		// shipquarters_background_23_13
		const shipquarters_background_23_13 = this.add.image(201.4, 691.3, "shipquarters", "Shape_23");
		shipquarters_background_23_13.setOrigin(0, 0);

		// shipquarters_background_23_14
		const shipquarters_background_23_14 = this.add.image(195.9, 698.3, "shipquarters", "Shape_23");
		shipquarters_background_23_14.setOrigin(0, 0);

		// shipquarters_background_23_15
		const shipquarters_background_23_15 = this.add.image(190.9, 704.3, "shipquarters", "Shape_23");
		shipquarters_background_23_15.setOrigin(0, 0);

		// shipquarters_background_23_16
		const shipquarters_background_23_16 = this.add.image(184.4, 712.3, "shipquarters", "Shape_23");
		shipquarters_background_23_16.setOrigin(0, 0);

		// shipquarters_background_23_17
		const shipquarters_background_23_17 = this.add.image(179.4, 718.8, "shipquarters", "Shape_23");
		shipquarters_background_23_17.setOrigin(0, 0);

		// shipquarters_background_23_18
		const shipquarters_background_23_18 = this.add.image(172.9, 727.3, "shipquarters", "Shape_23");
		shipquarters_background_23_18.setOrigin(0, 0);

		// shipquarters_background_23_19
		const shipquarters_background_23_19 = this.add.image(166.9, 734.3, "shipquarters", "Shape_23");
		shipquarters_background_23_19.setOrigin(0, 0);

		// shipquarters_background_23_20
		const shipquarters_background_23_20 = this.add.image(161.4, 741.3, "shipquarters", "Shape_23");
		shipquarters_background_23_20.setOrigin(0, 0);

		// shipquarters_background_23_21
		const shipquarters_background_23_21 = this.add.image(154.9, 749.3, "shipquarters", "Shape_23");
		shipquarters_background_23_21.setOrigin(0, 0);

		// shipquarters_background_23_22
		const shipquarters_background_23_22 = this.add.image(148.4, 757.3, "shipquarters", "Shape_23");
		shipquarters_background_23_22.setOrigin(0, 0);

		// shipquarters_background_23_23
		const shipquarters_background_23_23 = this.add.image(140.9, 765.8, "shipquarters", "Shape_23");
		shipquarters_background_23_23.setOrigin(0, 0);

		// shipquarters_background_23_24
		const shipquarters_background_23_24 = this.add.image(135.9, 772.8, "shipquarters", "Shape_23");
		shipquarters_background_23_24.setOrigin(0, 0);

		// shipquarters_background_23_25
		const shipquarters_background_23_25 = this.add.image(128.9, 780.8, "shipquarters", "Shape_23");
		shipquarters_background_23_25.setOrigin(0, 0);

		// shipquarters_background_23_26
		const shipquarters_background_23_26 = this.add.image(123.4, 787.8, "shipquarters", "Shape_23");
		shipquarters_background_23_26.setOrigin(0, 0);

		// shipquarters_background_23_27
		const shipquarters_background_23_27 = this.add.image(118.9, 794.8, "shipquarters", "Shape_23");
		shipquarters_background_23_27.setOrigin(0, 0);

		// shipquarters_background_23_28
		const shipquarters_background_23_28 = this.add.image(111.4, 802.8, "shipquarters", "Shape_23");
		shipquarters_background_23_28.setOrigin(0, 0);

		// shipquarters_background_23_29
		const shipquarters_background_23_29 = this.add.image(105.9, 809.8, "shipquarters", "Shape_23");
		shipquarters_background_23_29.setOrigin(0, 0);

		// shipquarters_background_23_30
		const shipquarters_background_23_30 = this.add.image(100.9, 815.8, "shipquarters", "Shape_23");
		shipquarters_background_23_30.setOrigin(0, 0);

		// shipquarters_background_23_31
		const shipquarters_background_23_31 = this.add.image(95.9, 821.8, "shipquarters", "Shape_23");
		shipquarters_background_23_31.setOrigin(0, 0);

		// shipquarters_background_23_32
		const shipquarters_background_23_32 = this.add.image(91.4, 827.3, "shipquarters", "Shape_23");
		shipquarters_background_23_32.setOrigin(0, 0);

		// shipquarters_background_23_33
		const shipquarters_background_23_33 = this.add.image(86.4, 833.3, "shipquarters", "Shape_23");
		shipquarters_background_23_33.setOrigin(0, 0);

		// shipquarters_background_23_34
		const shipquarters_background_23_34 = this.add.image(80.4, 841.3, "shipquarters", "Shape_23");
		shipquarters_background_23_34.setOrigin(0, 0);

		// shipquarters_background_23_35
		const shipquarters_background_23_35 = this.add.image(75.4, 847.3, "shipquarters", "Shape_23");
		shipquarters_background_23_35.setOrigin(0, 0);

		// shipquarters_background_23_36
		const shipquarters_background_23_36 = this.add.image(69.9, 854.3, "shipquarters", "Shape_23");
		shipquarters_background_23_36.setOrigin(0, 0);

		// shipquarters_background_23_37
		const shipquarters_background_23_37 = this.add.image(64.4, 860.8, "shipquarters", "Shape_23");
		shipquarters_background_23_37.setOrigin(0, 0);

		// shipquarters_background_23_38
		const shipquarters_background_23_38 = this.add.image(57.9, 868.8, "shipquarters", "Shape_23");
		shipquarters_background_23_38.setOrigin(0, 0);

		// shipquarters_background_23_39
		const shipquarters_background_23_39 = this.add.image(52.4, 875.3, "shipquarters", "Shape_23");
		shipquarters_background_23_39.setOrigin(0, 0);

		// shipquarters_background_23_40
		const shipquarters_background_23_40 = this.add.image(46.9, 882.3, "shipquarters", "Shape_23");
		shipquarters_background_23_40.setOrigin(0, 0);

		// shipquarters_background_23_41
		const shipquarters_background_23_41 = this.add.image(40.4, 890.3, "shipquarters", "Shape_23");
		shipquarters_background_23_41.setOrigin(0, 0);

		// shipquarters_background_23_42
		const shipquarters_background_23_42 = this.add.image(33.9, 898.8, "shipquarters", "Shape_23");
		shipquarters_background_23_42.setOrigin(0, 0);

		// shipquarters_background_23_43
		const shipquarters_background_23_43 = this.add.image(26.9, 907.3, "shipquarters", "Shape_23");
		shipquarters_background_23_43.setOrigin(0, 0);

		// shipquarters_background_23_44
		const shipquarters_background_23_44 = this.add.image(19.9, 915.8, "shipquarters", "Shape_23");
		shipquarters_background_23_44.setOrigin(0, 0);

		// shipquarters_background_23_45
		const shipquarters_background_23_45 = this.add.image(12.9, 924.3, "shipquarters", "Shape_23");
		shipquarters_background_23_45.setOrigin(0, 0);

		// shipquarters_background_23_46
		const shipquarters_background_23_46 = this.add.image(6.4, 932.8, "shipquarters", "Shape_23");
		shipquarters_background_23_46.setOrigin(0, 0);

		// shipquarters_background_23_47
		const shipquarters_background_23_47 = this.add.image(-0.6, 941.3, "shipquarters", "Shape_23");
		shipquarters_background_23_47.setOrigin(0, 0);

		// shipquarters_background_23_48
		const shipquarters_background_23_48 = this.add.image(-7.1, 949.8, "shipquarters", "Shape_23");
		shipquarters_background_23_48.setOrigin(0, 0);

		// shipquarters_background_24
		const shipquarters_background_24 = this.add.image(-5, 641.1, "shipquarters", "Shape_24");
		shipquarters_background_24.setOrigin(0, 0);

		// shipquarters_background_25
		const shipquarters_background_25 = this.add.image(42, 309.1, "shipquarters", "Shape_25");
		shipquarters_background_25.setOrigin(0, 0);

		// shipquarters_background_26
		const shipquarters_background_26 = this.add.image(448.2, 403.6, "shipquarters", "Shape_26");
		shipquarters_background_26.setOrigin(0, 0);

		// shipquarters_background_26_2
		const shipquarters_background_26_2 = this.add.image(1045.7, 410.6, "shipquarters", "Shape_26");
		shipquarters_background_26_2.setOrigin(0, 0);

		// shipquarters_background_27
		const shipquarters_background_27 = this.add.image(1127.7, 345.5, "shipquarters", "Shape_27");
		shipquarters_background_27.setOrigin(0, 0);

		// shipquarters_background_27_2
		const shipquarters_background_27_2 = this.add.image(1113.3, 346.7, "shipquarters", "Shape_27");
		shipquarters_background_27_2.setOrigin(0, 0);

		// shipquarters_background_28
		const shipquarters_background_28 = this.add.image(1102.9, 351.1, "shipquarters", "Shape_28");
		shipquarters_background_28.setOrigin(0, 0);

		// shipquarters_background_28_2
		const shipquarters_background_28_2 = this.add.image(1091.7, 355, "shipquarters", "Shape_28");
		shipquarters_background_28_2.setOrigin(0, 0);

		// shipquarters_background_28_3
		const shipquarters_background_28_3 = this.add.image(1080.9, 359, "shipquarters", "Shape_28");
		shipquarters_background_28_3.setOrigin(0, 0);

		// shipquarters_background_28_4
		const shipquarters_background_28_4 = this.add.image(1070.1, 363, "shipquarters", "Shape_28");
		shipquarters_background_28_4.setOrigin(0, 0);

		// shipquarters_background_28_5
		const shipquarters_background_28_5 = this.add.image(1059.6, 367.4, "shipquarters", "Shape_28");
		shipquarters_background_28_5.setOrigin(0, 0);

		// shipquarters_background_27_3
		const shipquarters_background_27_3 = this.add.image(1429.6, 466.5, "shipquarters", "Shape_27");
		shipquarters_background_27_3.setOrigin(0, 0);
		shipquarters_background_27_3.angle = 180;

		// shipquarters_background_27_4
		const shipquarters_background_27_4 = this.add.image(1421.6, 470.1, "shipquarters", "Shape_27");
		shipquarters_background_27_4.setOrigin(0, 0);
		shipquarters_background_27_4.angle = 180;

		// shipquarters_background_28_6
		const shipquarters_background_28_6 = this.add.image(1412.8, 474.3, "shipquarters", "Shape_28");
		shipquarters_background_28_6.setOrigin(0, 0);
		shipquarters_background_28_6.angle = 180;

		// shipquarters_background_28_7
		const shipquarters_background_28_7 = this.add.image(1404, 478.3, "shipquarters", "Shape_28");
		shipquarters_background_28_7.setOrigin(0, 0);
		shipquarters_background_28_7.angle = 180;

		// shipquarters_background_28_8
		const shipquarters_background_28_8 = this.add.image(1395.2, 482.7, "shipquarters", "Shape_28");
		shipquarters_background_28_8.setOrigin(0, 0);
		shipquarters_background_28_8.angle = 180;

		// shipquarters_background_28_9
		const shipquarters_background_28_9 = this.add.image(1385.6, 487.5, "shipquarters", "Shape_28");
		shipquarters_background_28_9.setOrigin(0, 0);
		shipquarters_background_28_9.angle = 180;

		// shipquarters_background_28_10
		const shipquarters_background_28_10 = this.add.image(1374.8, 491.5, "shipquarters", "Shape_28");
		shipquarters_background_28_10.setOrigin(0, 0);
		shipquarters_background_28_10.angle = 180;

		// shipquarters_background_29
		const shipquarters_background_29 = this.add.image(1071.3, 332.5, "shipquarters", "Shape_29");
		shipquarters_background_29.setOrigin(0, 0);

		// shipquarters_background_15_53
		const shipquarters_background_15_53 = this.add.image(1349.8, 457.1, "shipquarters", "Shape_15");
		shipquarters_background_15_53.setOrigin(0, 0);

		// shipquarters_background_15_54
		const shipquarters_background_15_54 = this.add.image(1122.8, 375.1, "shipquarters", "Shape_15");
		shipquarters_background_15_54.setOrigin(0, 0);

		// shipquarters_background_15_55
		const shipquarters_background_15_55 = this.add.image(1137.8, 380.1, "shipquarters", "Shape_15");
		shipquarters_background_15_55.setOrigin(0, 0);

		// shipquarters_background_15_56
		const shipquarters_background_15_56 = this.add.image(1154.3, 385.6, "shipquarters", "Shape_15");
		shipquarters_background_15_56.setOrigin(0, 0);

		// shipquarters_background_15_57
		const shipquarters_background_15_57 = this.add.image(1170.8, 391.1, "shipquarters", "Shape_15");
		shipquarters_background_15_57.setOrigin(0, 0);

		// shipquarters_background_15_58
		const shipquarters_background_15_58 = this.add.image(1186.8, 396.6, "shipquarters", "Shape_15");
		shipquarters_background_15_58.setOrigin(0, 0);

		// shipquarters_background_15_59
		const shipquarters_background_15_59 = this.add.image(1203.3, 403.1, "shipquarters", "Shape_15");
		shipquarters_background_15_59.setOrigin(0, 0);

		// shipquarters_background_15_60
		const shipquarters_background_15_60 = this.add.image(1219.8, 409.1, "shipquarters", "Shape_15");
		shipquarters_background_15_60.setOrigin(0, 0);

		// shipquarters_background_15_61
		const shipquarters_background_15_61 = this.add.image(1236.8, 414.6, "shipquarters", "Shape_15");
		shipquarters_background_15_61.setOrigin(0, 0);

		// shipquarters_background_15_62
		const shipquarters_background_15_62 = this.add.image(1253.3, 421.1, "shipquarters", "Shape_15");
		shipquarters_background_15_62.setOrigin(0, 0);

		// shipquarters_background_15_63
		const shipquarters_background_15_63 = this.add.image(1270.3, 426.6, "shipquarters", "Shape_15");
		shipquarters_background_15_63.setOrigin(0, 0);

		// shipquarters_background_15_64
		const shipquarters_background_15_64 = this.add.image(1287.8, 432.6, "shipquarters", "Shape_15");
		shipquarters_background_15_64.setOrigin(0, 0);

		// shipquarters_background_15_65
		const shipquarters_background_15_65 = this.add.image(1314.3, 443.6, "shipquarters", "Shape_15");
		shipquarters_background_15_65.setOrigin(0, 0);

		// shipquarters_background_15_66
		const shipquarters_background_15_66 = this.add.image(1330.3, 450.6, "shipquarters", "Shape_15");
		shipquarters_background_15_66.setOrigin(0, 0);

		// shipquarters_background_15_67
		const shipquarters_background_15_67 = this.add.image(1368.8, 449.6, "shipquarters", "Shape_15");
		shipquarters_background_15_67.setOrigin(0, 0);

		// shipquarters_background_15_68
		const shipquarters_background_15_68 = this.add.image(1387.3, 441.6, "shipquarters", "Shape_15");
		shipquarters_background_15_68.setOrigin(0, 0);

		// shipquarters_background_15_69
		const shipquarters_background_15_69 = this.add.image(1404.3, 433.6, "shipquarters", "Shape_15");
		shipquarters_background_15_69.setOrigin(0, 0);

		// shipquarters_background_14_104
		const shipquarters_background_14_104 = this.add.image(1137.8, 370.6, "shipquarters", "Shape_14");
		shipquarters_background_14_104.setOrigin(0, 0);

		// shipquarters_background_14_105
		const shipquarters_background_14_105 = this.add.image(1153.3, 364.1, "shipquarters", "Shape_14");
		shipquarters_background_14_105.setOrigin(0, 0);

		// shipquarters_background_14_106
		const shipquarters_background_14_106 = this.add.image(1168.8, 357.6, "shipquarters", "Shape_14");
		shipquarters_background_14_106.setOrigin(0, 0);

		// shipquarters_background_14_107
		const shipquarters_background_14_107 = this.add.image(1138.3, 371.1, "shipquarters", "Shape_14");
		shipquarters_background_14_107.setOrigin(0, 0);

		// shipquarters_background_14_108
		const shipquarters_background_14_108 = this.add.image(1153.3, 364.6, "shipquarters", "Shape_14");
		shipquarters_background_14_108.setOrigin(0, 0);

		// shipquarters_background_30
		const shipquarters_background_30 = this.add.image(1405.4, 426.3, "shipquarters", "Shape_30");
		shipquarters_background_30.setOrigin(0, 0);

		// shipquarters_background_31
		const shipquarters_background_31 = this.add.image(122.8, 600.8, "shipquarters", "Shape_31");
		shipquarters_background_31.setOrigin(0, 0);

		// shipquarters_background_32
		const shipquarters_background_32 = this.add.image(269, -42.4, "shipquarters", "Shape_32");
		shipquarters_background_32.setOrigin(0, 0);

		// shipquarters_background_33
		const shipquarters_background_33 = this.add.image(-7.3, -7.9, "shipquarters", "Shape_33");
		shipquarters_background_33.setOrigin(0, 0);

		// shipquarters_background_34
		const shipquarters_background_34 = this.add.image(43.5, 198.2, "shipquarters", "Shape_34");
		shipquarters_background_34.setOrigin(0, 0);

		// shipquarters_background_45
		const shipquarters_background_45 = this.add.image(90.9001, 375.7871, "shipquarters", "DefineSprite_45");
		shipquarters_background_45.setOrigin(0, 0);

		// shipquarters_background_46
		const shipquarters_background_46 = this.add.image(191.5, 160.6, "shipquarters", "Shape_46");
		shipquarters_background_46.setOrigin(0, 0);

		// shipquarters_shiphold_btn
		const shipquarters_shiphold_btn = this.add.image(74, 188, "shipquarters", "Shape_49");
		shipquarters_shiphold_btn.setOrigin(0, 0);
		shipquarters_shiphold_btn.alpha = 0.001;

		// shipquarters_shiphold_btn_up
		const shipquarters_shiphold_btn_up = this.add.image(83.2, 198, "shipquarters", "Shape_47");
		shipquarters_shiphold_btn_up.setOrigin(0, 0);

		// shipquarters_shiphold_btn_up_2
		const shipquarters_shiphold_btn_up_2 = this.add.image(174.8, 368.1, "shipquarters", "Shape_14");
		shipquarters_shiphold_btn_up_2.setOrigin(0, 0);

		// shipquarters_shiphold_btn_up_3
		const shipquarters_shiphold_btn_up_3 = this.add.image(174.8, 382.1, "shipquarters", "Shape_14");
		shipquarters_shiphold_btn_up_3.setOrigin(0, 0);

		// shipquarters_shiphold_btn_down_over
		const shipquarters_shiphold_btn_down_over = this.add.image(83.6, 209.9, "shipquarters", "Shape_48");
		shipquarters_shiphold_btn_down_over.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over.visible = false;

		// shipquarters_shiphold_btn_up_4
		const shipquarters_shiphold_btn_up_4 = this.add.image(100.8, 408.1, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_up_4.setOrigin(0, 0);

		// shipquarters_shiphold_btn_down_over_2
		const shipquarters_shiphold_btn_down_over_2 = this.add.image(191.8, 395.6, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_down_over_2.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over_2.visible = false;

		// shipquarters_shiphold_btn_up_5
		const shipquarters_shiphold_btn_up_5 = this.add.image(101.8, 427.6, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_up_5.setOrigin(0, 0);

		// shipquarters_shiphold_btn_down_over_3
		const shipquarters_shiphold_btn_down_over_3 = this.add.image(192.8, 414.6, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_down_over_3.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over_3.visible = false;

		// shipquarters_shiphold_btn_down_over_4
		const shipquarters_shiphold_btn_down_over_4 = this.add.image(101.3, 414.6, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_down_over_4.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over_4.visible = false;

		// shipquarters_shiphold_btn_down_over_5
		const shipquarters_shiphold_btn_down_over_5 = this.add.image(102.3, 435.1, "shipquarters", "Shape_15");
		shipquarters_shiphold_btn_down_over_5.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over_5.visible = false;

		// shipquarters_shiphold_btn_down_over_6
		const shipquarters_shiphold_btn_down_over_6 = this.add.image(192.3, 338.8, "shipquarters", "Shape_21");
		shipquarters_shiphold_btn_down_over_6.setOrigin(0, 0);
		shipquarters_shiphold_btn_down_over_6.visible = false;

		// shipquarters_background_51
		const shipquarters_background_51 = this.add.image(1016, 132.2, "shipquarters", "Shape_51");
		shipquarters_background_51.setOrigin(0, 0);

		// shipquarters_background_52
		const shipquarters_background_52 = this.add.image(1109.1, 118.3, "shipquarters", "Shape_52");
		shipquarters_background_52.setOrigin(0, 0);
		shipquarters_background_52.scaleX = -1;

		// shipquarters_background_53
		const shipquarters_background_53 = this.add.image(503.6, -17.4, "shipquarters", "Shape_53");
		shipquarters_background_53.setOrigin(0, 0);

		// shipquarters_background_53_2
		const shipquarters_background_53_2 = this.add.image(1023, -17.4, "shipquarters", "Shape_53");
		shipquarters_background_53_2.setOrigin(0, 0);
		shipquarters_background_53_2.scaleX = -1;

		// shipquarters_background_54
		const shipquarters_background_54 = this.add.image(1200.1, -16.9, "shipquarters", "Shape_54");
		shipquarters_background_54.setOrigin(0, 0);

		// shipquarters_background_55
		const shipquarters_background_55 = this.add.image(164.6, -22, "shipquarters", "Shape_55");
		shipquarters_background_55.setOrigin(0, 0);

		// shipquarters_background_68
		const shipquarters_background_68 = this.add.image(930.6, 82.6, "shipquarters", "DefineSprite_68");
		shipquarters_background_68.setOrigin(0, 0);

		// shipquarters_background_90
		const shipquarters_background_90 = this.add.sprite(514.5, 99.4008, "shipquarters", "DefineSprite_90/DefineSprite_90_0001");
		shipquarters_background_90.setOrigin(0, 0);

		// shipquarters_photo_btn
		const shipquarters_photo_btn = this.add.image(526, 101.7, "shipquarters", "Shape_91");
		shipquarters_photo_btn.setOrigin(0, 0);
		shipquarters_photo_btn.alpha = 0.001;

		// shipquarters_background_120
		const shipquarters_background_120 = this.add.image(370, 79, "shipquarters", "DefineSprite_120");
		shipquarters_background_120.setOrigin(0, 0);

		// shipquarters_paper_btn
		const shipquarters_paper_btn = this.add.zone(441.55, 166.9, 143.1, 175.8);

		// shipquarters_paper_btn_down_over
		const shipquarters_paper_btn_down_over = this.add.image(370, 79, "shipquarters", "Shape_106");
		shipquarters_paper_btn_down_over.setOrigin(0, 0);
		shipquarters_paper_btn_down_over.visible = false;

		// shipquarters_paper_btn_down_over_up
		const shipquarters_paper_btn_down_over_up = this.add.image(373.3, 84.7, "shipquarters", "Shape_93");
		shipquarters_paper_btn_down_over_up.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_2
		const shipquarters_paper_btn_down_over_up_2 = this.add.image(389.3172, 214.157, "shipquarters", "Shape_94");
		shipquarters_paper_btn_down_over_up_2.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_2.scaleX = 0.9995;
		shipquarters_paper_btn_down_over_up_2.scaleY = 0.9995;
		shipquarters_paper_btn_down_over_up_2.angle = -2.9893;

		// shipquarters_paper_btn_down_over_up_3
		const shipquarters_paper_btn_down_over_up_3 = this.add.image(404.636, 214.5528, "shipquarters", "Shape_95");
		shipquarters_paper_btn_down_over_up_3.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_3.scaleX = 0.9995;
		shipquarters_paper_btn_down_over_up_3.scaleY = 0.9995;
		shipquarters_paper_btn_down_over_up_3.angle = -2.9893;

		// shipquarters_paper_btn_down_over_up_4
		const shipquarters_paper_btn_down_over_up_4 = this.add.image(443.3, 217.2, "shipquarters", "Shape_94");
		shipquarters_paper_btn_down_over_up_4.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_4.angle = 180;

		// shipquarters_paper_btn_down_over_up_5
		const shipquarters_paper_btn_down_over_up_5 = this.add.image(453.4, 212.5, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_5.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_6
		const shipquarters_paper_btn_down_over_up_6 = this.add.image(422.8, 223.9, "shipquarters", "Shape_97");
		shipquarters_paper_btn_down_over_up_6.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_7
		const shipquarters_paper_btn_down_over_up_7 = this.add.image(450.4, 223.3, "shipquarters", "Shape_98");
		shipquarters_paper_btn_down_over_up_7.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_7.scaleX = -1;

		// shipquarters_paper_btn_down_over_up_8
		const shipquarters_paper_btn_down_over_up_8 = this.add.image(418.5, 223.8, "shipquarters", "Shape_99");
		shipquarters_paper_btn_down_over_up_8.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_9
		const shipquarters_paper_btn_down_over_up_9 = this.add.image(408.9, 224.2, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_9.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_10
		const shipquarters_paper_btn_down_over_up_10 = this.add.image(387.9, 224.2, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_10.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_11
		const shipquarters_paper_btn_down_over_up_11 = this.add.image(460.2, 222.3, "shipquarters", "Shape_98");
		shipquarters_paper_btn_down_over_up_11.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_12
		const shipquarters_paper_btn_down_over_up_12 = this.add.image(480.7, 222.4, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_12.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_13
		const shipquarters_paper_btn_down_over_up_13 = this.add.image(471.7, 212.7, "shipquarters", "Shape_94");
		shipquarters_paper_btn_down_over_up_13.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_14
		const shipquarters_paper_btn_down_over_up_14 = this.add.image(405.5, 236.7, "shipquarters", "Shape_94");
		shipquarters_paper_btn_down_over_up_14.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_14.angle = 180;

		// shipquarters_paper_btn_down_over_up_15
		const shipquarters_paper_btn_down_over_up_15 = this.add.image(402.1, 233.5, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_15.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_16
		const shipquarters_paper_btn_down_over_up_16 = this.add.image(421.5, 233.8, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_16.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_17
		const shipquarters_paper_btn_down_over_up_17 = this.add.image(443.3172, 233.957, "shipquarters", "Shape_94");
		shipquarters_paper_btn_down_over_up_17.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_17.scaleX = 0.9995;
		shipquarters_paper_btn_down_over_up_17.scaleY = 0.9995;
		shipquarters_paper_btn_down_over_up_17.angle = -2.9893;

		// shipquarters_paper_btn_down_over_up_18
		const shipquarters_paper_btn_down_over_up_18 = this.add.image(458.636, 234.3528, "shipquarters", "Shape_95");
		shipquarters_paper_btn_down_over_up_18.setOrigin(0, 0);
		shipquarters_paper_btn_down_over_up_18.scaleX = 0.9995;
		shipquarters_paper_btn_down_over_up_18.scaleY = 0.9995;
		shipquarters_paper_btn_down_over_up_18.angle = -2.9893;

		// shipquarters_paper_btn_down_over_up_19
		const shipquarters_paper_btn_down_over_up_19 = this.add.image(479.8, 233.5, "shipquarters", "Shape_96");
		shipquarters_paper_btn_down_over_up_19.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_20
		const shipquarters_paper_btn_down_over_up_20 = this.add.image(393.4, 99.1, "shipquarters", "Text_101");
		shipquarters_paper_btn_down_over_up_20.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_21
		const shipquarters_paper_btn_down_over_up_21 = this.add.image(380.7, 91.9, "shipquarters", "Shape_102");
		shipquarters_paper_btn_down_over_up_21.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_22
		const shipquarters_paper_btn_down_over_up_22 = this.add.image(490.5, 89.6, "shipquarters", "Shape_102");
		shipquarters_paper_btn_down_over_up_22.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_23
		const shipquarters_paper_btn_down_over_up_23 = this.add.image(377.2, 86.8, "shipquarters", "Shape_103");
		shipquarters_paper_btn_down_over_up_23.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_24
		const shipquarters_paper_btn_down_over_up_24 = this.add.image(372.7, 83.3, "shipquarters", "Shape_104");
		shipquarters_paper_btn_down_over_up_24.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_25
		const shipquarters_paper_btn_down_over_up_25 = this.add.image(375, 86.3, "shipquarters", "Shape_14");
		shipquarters_paper_btn_down_over_up_25.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_26
		const shipquarters_paper_btn_down_over_up_26 = this.add.image(494.5, 87.2, "shipquarters", "Shape_105");
		shipquarters_paper_btn_down_over_up_26.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_27
		const shipquarters_paper_btn_down_over_up_27 = this.add.image(498.7, 82.7, "shipquarters", "Shape_104");
		shipquarters_paper_btn_down_over_up_27.setOrigin(0, 0);

		// shipquarters_paper_btn_down_over_up_28
		const shipquarters_paper_btn_down_over_up_28 = this.add.image(501, 85.7, "shipquarters", "Shape_14");
		shipquarters_paper_btn_down_over_up_28.setOrigin(0, 0);

		// shipquarters_background_172
		const shipquarters_background_172 = this.add.image(591.8044, 64.3745, "shipquarters", "DefineSprite_172");
		shipquarters_background_172.setOrigin(0, 0);

		// shipquarters_pinboard_btn
		const shipquarters_pinboard_btn = this.add.image(595.6, 68.5, "shipquarters", "Shape_156");
		shipquarters_pinboard_btn.setOrigin(0, 0);
		shipquarters_pinboard_btn.alpha = 0.001;

		// shipquarters_pinboard_btn_up
		const shipquarters_pinboard_btn_up = this.add.image(598.6, 70.4, "shipquarters", "Shape_121");
		shipquarters_pinboard_btn_up.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over
		const shipquarters_pinboard_btn_down_over = this.add.image(591.8044, 70.3763, "shipquarters", "Shape_121");
		shipquarters_pinboard_btn_down_over.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over.angle = -0.9999;
		shipquarters_pinboard_btn_down_over.visible = false;

		// shipquarters_pinboard_btn_up_2
		const shipquarters_pinboard_btn_up_2 = this.add.image(640.3, 103.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_2.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_2
		const shipquarters_pinboard_btn_down_over_2 = this.add.image(635.3223, 103.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_2.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_2.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_2.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_2.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_2.visible = false;

		// shipquarters_pinboard_btn_up_3
		const shipquarters_pinboard_btn_up_3 = this.add.image(628.8, 113.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_3.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_3
		const shipquarters_pinboard_btn_down_over_3 = this.add.image(623.7223, 114.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_3.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_3.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_3.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_3.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_3.visible = false;

		// shipquarters_pinboard_btn_up_4
		const shipquarters_pinboard_btn_up_4 = this.add.image(638.3, 123.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_4.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_4
		const shipquarters_pinboard_btn_down_over_4 = this.add.image(633.6223, 124.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_4.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_4.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_4.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_4.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_4.visible = false;

		// shipquarters_pinboard_btn_up_5
		const shipquarters_pinboard_btn_up_5 = this.add.image(633.3, 144.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_5.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_5
		const shipquarters_pinboard_btn_down_over_5 = this.add.image(628.8223, 146.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_5.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_5.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_5.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_5.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_5.visible = false;

		// shipquarters_pinboard_btn_up_6
		const shipquarters_pinboard_btn_up_6 = this.add.image(627.3, 151.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_6.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_6
		const shipquarters_pinboard_btn_down_over_6 = this.add.image(622.7223, 153.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_6.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_6.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_6.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_6.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_6.visible = false;

		// shipquarters_pinboard_btn_up_7
		const shipquarters_pinboard_btn_up_7 = this.add.image(633.8, 156.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_7.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_7
		const shipquarters_pinboard_btn_down_over_7 = this.add.image(629.5223, 158.6858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_7.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_7.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_7.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_7.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_7.visible = false;

		// shipquarters_pinboard_btn_up_8
		const shipquarters_pinboard_btn_up_8 = this.add.image(628.3, 161.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_8.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_8
		const shipquarters_pinboard_btn_down_over_8 = this.add.image(624.0223, 163.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_8.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_8.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_8.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_8.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_8.visible = false;

		// shipquarters_pinboard_btn_up_9
		const shipquarters_pinboard_btn_up_9 = this.add.image(649.8, 155.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_9.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_9
		const shipquarters_pinboard_btn_down_over_9 = this.add.image(646.0223, 157.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_9.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_9.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_9.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_9.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_9.visible = false;

		// shipquarters_pinboard_btn_up_10
		const shipquarters_pinboard_btn_up_10 = this.add.image(688.3, 168.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_10.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_10
		const shipquarters_pinboard_btn_down_over_10 = this.add.image(686.0223, 169.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_10.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_10.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_10.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_10.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_10.visible = false;

		// shipquarters_pinboard_btn_up_11
		const shipquarters_pinboard_btn_up_11 = this.add.image(699.3, 162.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_11.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_11
		const shipquarters_pinboard_btn_down_over_11 = this.add.image(697.1223, 163.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_11.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_11.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_11.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_11.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_11.visible = false;

		// shipquarters_pinboard_btn_up_12
		const shipquarters_pinboard_btn_up_12 = this.add.image(636.8, 202.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_12.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_12
		const shipquarters_pinboard_btn_down_over_12 = this.add.image(633.5223, 205.8858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_12.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_12.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_12.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_12.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_12.visible = false;

		// shipquarters_pinboard_btn_up_13
		const shipquarters_pinboard_btn_up_13 = this.add.image(649.3, 217.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_13.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_13
		const shipquarters_pinboard_btn_down_over_13 = this.add.image(646.6223, 220.6858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_13.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_13.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_13.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_13.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_13.visible = false;

		// shipquarters_pinboard_btn_up_14
		const shipquarters_pinboard_btn_up_14 = this.add.image(632.3, 233.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_14.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_14
		const shipquarters_pinboard_btn_down_over_14 = this.add.image(629.4223, 237.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_14.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_14.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_14.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_14.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_14.visible = false;

		// shipquarters_pinboard_btn_up_15
		const shipquarters_pinboard_btn_up_15 = this.add.image(726.3, 245.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_15.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_15
		const shipquarters_pinboard_btn_down_over_15 = this.add.image(726.4223, 248.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_15.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_15.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_15.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_15.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_15.visible = false;

		// shipquarters_pinboard_btn_up_16
		const shipquarters_pinboard_btn_up_16 = this.add.image(734.8, 246.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_16.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_16
		const shipquarters_pinboard_btn_down_over_16 = this.add.image(735.3223, 249.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_16.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_16.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_16.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_16.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_16.visible = false;

		// shipquarters_pinboard_btn_up_17
		const shipquarters_pinboard_btn_up_17 = this.add.image(733.3, 239.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_17.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_17
		const shipquarters_pinboard_btn_down_over_17 = this.add.image(733.5223, 242.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_17.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_17.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_17.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_17.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_17.visible = false;

		// shipquarters_pinboard_btn_up_18
		const shipquarters_pinboard_btn_up_18 = this.add.image(742.3, 239.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_18.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_18
		const shipquarters_pinboard_btn_down_over_18 = this.add.image(742.8223, 241.5858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_18.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_18.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_18.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_18.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_18.visible = false;

		// shipquarters_pinboard_btn_up_19
		const shipquarters_pinboard_btn_up_19 = this.add.image(744.3, 244.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_19.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_19
		const shipquarters_pinboard_btn_down_over_19 = this.add.image(744.9223, 246.7858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_19.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_19.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_19.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_19.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_19.visible = false;

		// shipquarters_pinboard_btn_up_20
		const shipquarters_pinboard_btn_up_20 = this.add.image(756.3, 239.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_20.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_20
		const shipquarters_pinboard_btn_down_over_20 = this.add.image(757.2223, 241.8858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_20.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_20.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_20.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_20.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_20.visible = false;

		// shipquarters_pinboard_btn_up_21
		const shipquarters_pinboard_btn_up_21 = this.add.image(766.8, 244.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_21.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_21
		const shipquarters_pinboard_btn_down_over_21 = this.add.image(768.1223, 246.8858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_21.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_21.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_21.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_21.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_21.visible = false;

		// shipquarters_pinboard_btn_up_22
		const shipquarters_pinboard_btn_up_22 = this.add.image(773.8, 230.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_22.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_22
		const shipquarters_pinboard_btn_down_over_22 = this.add.image(775.1223, 232.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_22.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_22.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_22.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_22.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_22.visible = false;

		// shipquarters_pinboard_btn_up_23
		const shipquarters_pinboard_btn_up_23 = this.add.image(795.8, 240.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_23.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_23
		const shipquarters_pinboard_btn_down_over_23 = this.add.image(798.0223, 242.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_23.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_23.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_23.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_23.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_23.visible = false;

		// shipquarters_pinboard_btn_up_24
		const shipquarters_pinboard_btn_up_24 = this.add.image(843.3, 236.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_24.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_24
		const shipquarters_pinboard_btn_down_over_24 = this.add.image(846.8223, 237.1858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_24.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_24.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_24.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_24.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_24.visible = false;

		// shipquarters_pinboard_btn_up_25
		const shipquarters_pinboard_btn_up_25 = this.add.image(893.3, 238.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_25.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_25
		const shipquarters_pinboard_btn_down_over_25 = this.add.image(898.3223, 238.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_25.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_25.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_25.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_25.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_25.visible = false;

		// shipquarters_pinboard_btn_up_26
		const shipquarters_pinboard_btn_up_26 = this.add.image(900.3, 231.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_26.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_26
		const shipquarters_pinboard_btn_down_over_26 = this.add.image(905.4223, 230.5858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_26.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_26.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_26.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_26.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_26.visible = false;

		// shipquarters_pinboard_btn_up_27
		const shipquarters_pinboard_btn_up_27 = this.add.image(883.3, 226.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_27.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_27
		const shipquarters_pinboard_btn_down_over_27 = this.add.image(887.8223, 226.1858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_27.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_27.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_27.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_27.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_27.visible = false;

		// shipquarters_pinboard_btn_up_28
		const shipquarters_pinboard_btn_up_28 = this.add.image(895.3, 218.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_28.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_28
		const shipquarters_pinboard_btn_down_over_28 = this.add.image(900.0223, 217.7858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_28.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_28.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_28.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_28.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_28.visible = false;

		// shipquarters_pinboard_btn_up_29
		const shipquarters_pinboard_btn_up_29 = this.add.image(898.3, 204.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_29.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_29
		const shipquarters_pinboard_btn_down_over_29 = this.add.image(902.8223, 203.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_29.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_29.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_29.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_29.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_29.visible = false;

		// shipquarters_pinboard_btn_up_30
		const shipquarters_pinboard_btn_up_30 = this.add.image(885.3, 191.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_30.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_30
		const shipquarters_pinboard_btn_down_over_30 = this.add.image(889.2223, 190.1858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_30.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_30.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_30.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_30.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_30.visible = false;

		// shipquarters_pinboard_btn_up_31
		const shipquarters_pinboard_btn_up_31 = this.add.image(885.8, 180.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_31.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_31
		const shipquarters_pinboard_btn_down_over_31 = this.add.image(889.6223, 178.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_31.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_31.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_31.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_31.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_31.visible = false;

		// shipquarters_pinboard_btn_up_32
		const shipquarters_pinboard_btn_up_32 = this.add.image(893.3, 174.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_32.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_32
		const shipquarters_pinboard_btn_down_over_32 = this.add.image(897.2223, 171.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_32.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_32.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_32.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_32.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_32.visible = false;

		// shipquarters_pinboard_btn_up_33
		const shipquarters_pinboard_btn_up_33 = this.add.image(887.8, 169.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_33.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_33
		const shipquarters_pinboard_btn_down_over_33 = this.add.image(891.4223, 166.8858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_33.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_33.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_33.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_33.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_33.visible = false;

		// shipquarters_pinboard_btn_up_34
		const shipquarters_pinboard_btn_up_34 = this.add.image(901.8, 145.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_34.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_34
		const shipquarters_pinboard_btn_down_over_34 = this.add.image(905.3223, 142.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_34.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_34.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_34.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_34.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_34.visible = false;

		// shipquarters_pinboard_btn_up_35
		const shipquarters_pinboard_btn_up_35 = this.add.image(899.8, 125.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_35.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_35
		const shipquarters_pinboard_btn_down_over_35 = this.add.image(903.0223, 121.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_35.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_35.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_35.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_35.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_35.visible = false;

		// shipquarters_pinboard_btn_up_36
		const shipquarters_pinboard_btn_up_36 = this.add.image(897.8, 112.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_36.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_36
		const shipquarters_pinboard_btn_down_over_36 = this.add.image(900.6223, 107.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_36.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_36.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_36.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_36.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_36.visible = false;

		// shipquarters_pinboard_btn_up_37
		const shipquarters_pinboard_btn_up_37 = this.add.image(900.8, 96.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_37.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_37
		const shipquarters_pinboard_btn_down_over_37 = this.add.image(903.5223, 92.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_37.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_37.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_37.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_37.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_37.visible = false;

		// shipquarters_pinboard_btn_up_38
		const shipquarters_pinboard_btn_up_38 = this.add.image(866.8, 107.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_38.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_38
		const shipquarters_pinboard_btn_down_over_38 = this.add.image(868.7223, 103.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_38.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_38.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_38.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_38.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_38.visible = false;

		// shipquarters_pinboard_btn_up_39
		const shipquarters_pinboard_btn_up_39 = this.add.image(721.8, 121.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_39.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_39
		const shipquarters_pinboard_btn_down_over_39 = this.add.image(719.6223, 120.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_39.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_39.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_39.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_39.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_39.visible = false;

		// shipquarters_pinboard_btn_up_40
		const shipquarters_pinboard_btn_up_40 = this.add.image(872.3, 92.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_40.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_40
		const shipquarters_pinboard_btn_down_over_40 = this.add.image(874.1223, 88.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_40.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_40.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_40.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_40.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_40.visible = false;

		// shipquarters_pinboard_btn_up_41
		const shipquarters_pinboard_btn_up_41 = this.add.image(770.8, 126.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_41.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_41
		const shipquarters_pinboard_btn_down_over_41 = this.add.image(770.1223, 125.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_41.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_41.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_41.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_41.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_41.visible = false;

		// shipquarters_pinboard_btn_up_42
		const shipquarters_pinboard_btn_up_42 = this.add.image(784.8, 169.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_42.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_42
		const shipquarters_pinboard_btn_down_over_42 = this.add.image(785.3223, 169.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_42.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_42.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_42.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_42.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_42.visible = false;

		// shipquarters_pinboard_btn_up_43
		const shipquarters_pinboard_btn_up_43 = this.add.image(737.8, 211.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_43.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_43
		const shipquarters_pinboard_btn_down_over_43 = this.add.image(737.6223, 213.3858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_43.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_43.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_43.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_43.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_43.visible = false;

		// shipquarters_pinboard_btn_up_44
		const shipquarters_pinboard_btn_up_44 = this.add.image(631.8, 246.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_44.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_44
		const shipquarters_pinboard_btn_down_over_44 = this.add.image(629.2223, 251.2858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_44.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_44.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_44.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_44.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_44.visible = false;

		// shipquarters_pinboard_btn_up_45
		const shipquarters_pinboard_btn_up_45 = this.add.image(640.3, 248.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_45.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_45
		const shipquarters_pinboard_btn_down_over_45 = this.add.image(637.9223, 252.7858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_45.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_45.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_45.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_45.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_45.visible = false;

		// shipquarters_pinboard_btn_up_46
		const shipquarters_pinboard_btn_up_46 = this.add.image(643.3, 230.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_46.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_46
		const shipquarters_pinboard_btn_down_over_46 = this.add.image(640.7223, 234.6858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_46.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_46.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_46.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_46.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_46.visible = false;

		// shipquarters_pinboard_btn_up_47
		const shipquarters_pinboard_btn_up_47 = this.add.image(637.8, 240.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_47.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_47
		const shipquarters_pinboard_btn_down_over_47 = this.add.image(635.3223, 245.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_47.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_47.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_47.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_47.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_47.visible = false;

		// shipquarters_pinboard_btn_up_48
		const shipquarters_pinboard_btn_up_48 = this.add.image(649.8, 245.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_48.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_48
		const shipquarters_pinboard_btn_down_over_48 = this.add.image(647.6223, 249.9858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_48.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_48.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_48.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_48.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_48.visible = false;

		// shipquarters_pinboard_btn_up_49
		const shipquarters_pinboard_btn_up_49 = this.add.image(661.8, 241.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_49.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_49
		const shipquarters_pinboard_btn_down_over_49 = this.add.image(660.0223, 245.1858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_49.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_49.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_49.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_49.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_49.visible = false;

		// shipquarters_pinboard_btn_up_50
		const shipquarters_pinboard_btn_up_50 = this.add.image(674.3, 93.2, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_50.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_50
		const shipquarters_pinboard_btn_down_over_50 = this.add.image(670.1223, 92.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_50.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_50.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_50.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_50.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_50.visible = false;

		// shipquarters_pinboard_btn_up_51
		const shipquarters_pinboard_btn_up_51 = this.add.image(689.8, 93.7, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_51.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_51
		const shipquarters_pinboard_btn_down_over_51 = this.add.image(686.1223, 92.7858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_51.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_51.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_51.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_51.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_51.visible = false;

		// shipquarters_pinboard_btn_up_52
		const shipquarters_pinboard_btn_up_52 = this.add.image(792.3, 138.9, "shipquarters", "Shape_122");
		shipquarters_pinboard_btn_up_52.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_52
		const shipquarters_pinboard_btn_down_over_52 = this.add.image(792.6056, 137.4152, "shipquarters", "Shape_122");
		shipquarters_pinboard_btn_down_over_52.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_52.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_52.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_52.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_52.visible = false;

		// shipquarters_pinboard_btn_up_53
		const shipquarters_pinboard_btn_up_53 = this.add.image(704, 96.2, "shipquarters", "Shape_123");
		shipquarters_pinboard_btn_up_53.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_53
		const shipquarters_pinboard_btn_down_over_53 = this.add.image(700.8283, 95.0822, "shipquarters", "Shape_123");
		shipquarters_pinboard_btn_down_over_53.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_53.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_53.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_53.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_53.visible = false;

		// shipquarters_pinboard_btn_up_54
		const shipquarters_pinboard_btn_up_54 = this.add.image(704, 90.2, "shipquarters", "Shape_124");
		shipquarters_pinboard_btn_up_54.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_54
		const shipquarters_pinboard_btn_down_over_54 = this.add.image(700.7283, 88.8822, "shipquarters", "Shape_124");
		shipquarters_pinboard_btn_down_over_54.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_54.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_54.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_54.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_54.visible = false;

		// shipquarters_pinboard_btn_up_55
		const shipquarters_pinboard_btn_up_55 = this.add.image(715.8192, 122.1918, "shipquarters", "Shape_125");
		shipquarters_pinboard_btn_up_55.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_55.scaleX = -0.9989;
		shipquarters_pinboard_btn_up_55.scaleY = 0.9989;
		shipquarters_pinboard_btn_up_55.angle = -19.3317;

		// shipquarters_pinboard_btn_down_over_55
		const shipquarters_pinboard_btn_down_over_55 = this.add.image(713.4569, 121.5968, "shipquarters", "Shape_125");
		shipquarters_pinboard_btn_down_over_55.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_55.scaleX = -1.0289;
		shipquarters_pinboard_btn_down_over_55.scaleY = 1.0289;
		shipquarters_pinboard_btn_down_over_55.angle = -20.331;
		shipquarters_pinboard_btn_down_over_55.visible = false;

		// shipquarters_pinboard_btn_up_56
		const shipquarters_pinboard_btn_up_56 = this.add.image(655.3058, 138.1211, "shipquarters", "DefineSprite_130");
		shipquarters_pinboard_btn_up_56.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_56.scaleX = 0.1351;
		shipquarters_pinboard_btn_up_56.scaleY = 0.1459;
		shipquarters_pinboard_btn_up_56.angle = 20.7681;

		// shipquarters_pinboard_btn_down_over_56
		const shipquarters_pinboard_btn_down_over_56 = this.add.image(651.4435, 139.0937, "shipquarters", "DefineSprite_130");
		shipquarters_pinboard_btn_down_over_56.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_56.scaleX = 0.1392;
		shipquarters_pinboard_btn_down_over_56.scaleY = 0.1502;
		shipquarters_pinboard_btn_down_over_56.angle = 19.77;
		shipquarters_pinboard_btn_down_over_56.visible = false;

		// shipquarters_pinboard_btn_up_57
		const shipquarters_pinboard_btn_up_57 = this.add.image(715.8192, 115.6918, "shipquarters", "Shape_131");
		shipquarters_pinboard_btn_up_57.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_57.scaleX = -0.9989;
		shipquarters_pinboard_btn_up_57.scaleY = 0.9989;
		shipquarters_pinboard_btn_up_57.angle = -19.3317;

		// shipquarters_pinboard_btn_down_over_57
		const shipquarters_pinboard_btn_down_over_57 = this.add.image(713.3569, 114.8968, "shipquarters", "Shape_131");
		shipquarters_pinboard_btn_down_over_57.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_57.scaleX = -1.0289;
		shipquarters_pinboard_btn_down_over_57.scaleY = 1.0289;
		shipquarters_pinboard_btn_down_over_57.angle = -20.331;
		shipquarters_pinboard_btn_down_over_57.visible = false;

		// shipquarters_pinboard_btn_up_58
		const shipquarters_pinboard_btn_up_58 = this.add.image(879, 102.7, "shipquarters", "Shape_132");
		shipquarters_pinboard_btn_up_58.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_58
		const shipquarters_pinboard_btn_down_over_58 = this.add.image(881.061, 98.6407, "shipquarters", "Shape_132");
		shipquarters_pinboard_btn_down_over_58.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_58.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_58.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_58.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_58.visible = false;

		// shipquarters_pinboard_btn_up_59
		const shipquarters_pinboard_btn_up_59 = this.add.image(890.5, 112.2, "shipquarters", "Shape_132");
		shipquarters_pinboard_btn_up_59.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_59
		const shipquarters_pinboard_btn_down_over_59 = this.add.image(893.161, 108.2407, "shipquarters", "Shape_132");
		shipquarters_pinboard_btn_down_over_59.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_59.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_59.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_59.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_59.visible = false;

		// shipquarters_pinboard_btn_up_60
		const shipquarters_pinboard_btn_up_60 = this.add.image(771.1, 132.4, "shipquarters", "DefineSprite_134");
		shipquarters_pinboard_btn_up_60.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_60
		const shipquarters_pinboard_btn_down_over_60 = this.add.image(770.5301, 131.0824, "shipquarters", "DefineSprite_134");
		shipquarters_pinboard_btn_down_over_60.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_60.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_60.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_60.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_60.visible = false;

		// shipquarters_pinboard_btn_up_61
		const shipquarters_pinboard_btn_up_61 = this.add.image(798, 167.8, "shipquarters", "DefineSprite_136");
		shipquarters_pinboard_btn_up_61.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_61
		const shipquarters_pinboard_btn_down_over_61 = this.add.image(798.8522, 167.0881, "shipquarters", "DefineSprite_136");
		shipquarters_pinboard_btn_down_over_61.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_61.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_61.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_61.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_61.visible = false;

		// shipquarters_pinboard_btn_up_62
		const shipquarters_pinboard_btn_up_62 = this.add.image(797.6, 158.8, "shipquarters", "DefineSprite_138");
		shipquarters_pinboard_btn_up_62.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_62
		const shipquarters_pinboard_btn_down_over_62 = this.add.image(798.2522, 157.7881, "shipquarters", "DefineSprite_138");
		shipquarters_pinboard_btn_down_over_62.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_62.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_62.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_62.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_62.visible = false;

		// shipquarters_pinboard_btn_up_63
		const shipquarters_pinboard_btn_up_63 = this.add.image(796.7, 138.9, "shipquarters", "Shape_139");
		shipquarters_pinboard_btn_up_63.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_63
		const shipquarters_pinboard_btn_down_over_63 = this.add.image(796.9623, 137.3402, "shipquarters", "Shape_139");
		shipquarters_pinboard_btn_down_over_63.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_63.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_63.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_63.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_63.visible = false;

		// shipquarters_pinboard_btn_up_64
		const shipquarters_pinboard_btn_up_64 = this.add.image(854, 149.4, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_64.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_64
		const shipquarters_pinboard_btn_down_over_64 = this.add.image(856.2223, 147.0858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_64.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_64.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_64.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_64.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_64.visible = false;

		// shipquarters_pinboard_btn_up_65
		const shipquarters_pinboard_btn_up_65 = this.add.image(710.9, 97.7, "shipquarters", "Shape_140");
		shipquarters_pinboard_btn_up_65.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_65
		const shipquarters_pinboard_btn_down_over_65 = this.add.image(707.9411, 96.4739, "shipquarters", "Shape_140");
		shipquarters_pinboard_btn_down_over_65.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_65.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_65.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_65.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_65.visible = false;

		// shipquarters_pinboard_btn_up_66
		const shipquarters_pinboard_btn_up_66 = this.add.image(658, 98.9, "shipquarters", "Shape_103");
		shipquarters_pinboard_btn_up_66.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_66.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_66
		const shipquarters_pinboard_btn_down_over_66 = this.add.image(653.5119, 98.7522, "shipquarters", "Shape_103");
		shipquarters_pinboard_btn_down_over_66.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_66.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_66.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_66.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_66.visible = false;

		// shipquarters_pinboard_btn_up_67
		const shipquarters_pinboard_btn_up_67 = this.add.image(638.3, 102.1, "shipquarters", "Shape_141");
		shipquarters_pinboard_btn_up_67.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_67
		const shipquarters_pinboard_btn_down_over_67 = this.add.image(633.2522, 102.3881, "shipquarters", "Shape_141");
		shipquarters_pinboard_btn_down_over_67.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_67.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_67.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_67.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_67.visible = false;

		// shipquarters_pinboard_btn_up_68
		const shipquarters_pinboard_btn_up_68 = this.add.image(851.3, 131.1, "shipquarters", "Shape_142");
		shipquarters_pinboard_btn_up_68.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_68.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_68
		const shipquarters_pinboard_btn_down_over_68 = this.add.image(853.1119, 128.3522, "shipquarters", "Shape_142");
		shipquarters_pinboard_btn_down_over_68.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_68.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_68.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_68.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_68.visible = false;

		// shipquarters_pinboard_btn_up_69
		const shipquarters_pinboard_btn_up_69 = this.add.image(879.5, 96, "shipquarters", "Shape_143");
		shipquarters_pinboard_btn_up_69.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_69
		const shipquarters_pinboard_btn_down_over_69 = this.add.image(881.5522, 91.6881, "shipquarters", "Shape_143");
		shipquarters_pinboard_btn_down_over_69.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_69.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_69.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_69.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_69.visible = false;

		// shipquarters_pinboard_btn_up_70
		const shipquarters_pinboard_btn_up_70 = this.add.image(890, 109.5, "shipquarters", "Shape_105");
		shipquarters_pinboard_btn_up_70.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_70
		const shipquarters_pinboard_btn_down_over_70 = this.add.image(892.5522, 105.3881, "shipquarters", "Shape_105");
		shipquarters_pinboard_btn_down_over_70.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_70.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_70.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_70.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_70.visible = false;

		// shipquarters_pinboard_btn_up_71
		const shipquarters_pinboard_btn_up_71 = this.add.image(738, 173.9, "shipquarters", "Shape_103");
		shipquarters_pinboard_btn_up_71.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_71.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_71
		const shipquarters_pinboard_btn_down_over_71 = this.add.image(737.2119, 174.4522, "shipquarters", "Shape_103");
		shipquarters_pinboard_btn_down_over_71.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_71.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_71.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_71.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_71.visible = false;

		// shipquarters_pinboard_btn_up_72
		const shipquarters_pinboard_btn_up_72 = this.add.image(813.5, 132.1, "shipquarters", "Shape_141");
		shipquarters_pinboard_btn_up_72.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_72.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_72
		const shipquarters_pinboard_btn_down_over_72 = this.add.image(814.2119, 130.0522, "shipquarters", "Shape_141");
		shipquarters_pinboard_btn_down_over_72.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_72.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_72.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_72.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_72.visible = false;

		// shipquarters_pinboard_btn_up_73
		const shipquarters_pinboard_btn_up_73 = this.add.image(634.6, 98.4, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_73.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_73
		const shipquarters_pinboard_btn_down_over_73 = this.add.image(629.361, 98.6407, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_73.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_73.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_73.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_73.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_73.visible = false;

		// shipquarters_pinboard_btn_up_74
		const shipquarters_pinboard_btn_up_74 = this.add.image(636.9, 101.4, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_74.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_74
		const shipquarters_pinboard_btn_down_over_74 = this.add.image(631.8223, 101.6858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_74.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_74.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_74.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_74.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_74.visible = false;

		// shipquarters_pinboard_btn_up_75
		const shipquarters_pinboard_btn_up_75 = this.add.image(662.5, 95.4, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_75.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_75.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_75
		const shipquarters_pinboard_btn_down_over_75 = this.add.image(658.0593, 94.961, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_75.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_75.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_75.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_75.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_75.visible = false;

		// shipquarters_pinboard_btn_up_76
		const shipquarters_pinboard_btn_up_76 = this.add.image(660.2, 98.4, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_76.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_76.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_76
		const shipquarters_pinboard_btn_down_over_76 = this.add.image(655.7238, 98.1247, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_76.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_76.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_76.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_76.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_76.visible = false;

		// shipquarters_pinboard_btn_up_77
		const shipquarters_pinboard_btn_up_77 = this.add.image(855.3, 127.3, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_77.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_77.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_77
		const shipquarters_pinboard_btn_down_over_77 = this.add.image(857.1593, 124.361, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_77.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_77.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_77.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_77.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_77.visible = false;

		// shipquarters_pinboard_btn_up_78
		const shipquarters_pinboard_btn_up_78 = this.add.image(853, 130.3, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_78.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_78.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_78
		const shipquarters_pinboard_btn_down_over_78 = this.add.image(854.8238, 127.5247, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_78.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_78.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_78.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_78.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_78.visible = false;

		// shipquarters_pinboard_btn_up_79
		const shipquarters_pinboard_btn_up_79 = this.add.image(882.9, 91.9, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_79.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_79
		const shipquarters_pinboard_btn_down_over_79 = this.add.image(885.061, 87.4407, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_79.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_79.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_79.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_79.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_79.visible = false;

		// shipquarters_pinboard_btn_up_80
		const shipquarters_pinboard_btn_up_80 = this.add.image(885.2, 94.9, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_80.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_80
		const shipquarters_pinboard_btn_down_over_80 = this.add.image(887.5223, 90.4858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_80.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_80.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_80.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_80.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_80.visible = false;

		// shipquarters_pinboard_btn_up_81
		const shipquarters_pinboard_btn_up_81 = this.add.image(894.2, 105, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_81.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_81
		const shipquarters_pinboard_btn_down_over_81 = this.add.image(896.861, 100.7407, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_81.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_81.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_81.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_81.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_81.visible = false;

		// shipquarters_pinboard_btn_up_82
		const shipquarters_pinboard_btn_up_82 = this.add.image(896.5, 108, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_82.setOrigin(0, 0);

		// shipquarters_pinboard_btn_down_over_82
		const shipquarters_pinboard_btn_down_over_82 = this.add.image(899.3223, 103.7858, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_82.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_82.scaleX = 1.03;
		shipquarters_pinboard_btn_down_over_82.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_82.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_82.visible = false;

		// shipquarters_pinboard_btn_up_83
		const shipquarters_pinboard_btn_up_83 = this.add.image(742.5, 170.4, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_83.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_83.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_83
		const shipquarters_pinboard_btn_down_over_83 = this.add.image(741.8593, 170.761, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_83.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_83.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_83.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_83.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_83.visible = false;

		// shipquarters_pinboard_btn_up_84
		const shipquarters_pinboard_btn_up_84 = this.add.image(740.2, 173.4, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_84.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_84.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_84
		const shipquarters_pinboard_btn_down_over_84 = this.add.image(739.5238, 173.9247, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_84.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_84.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_84.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_84.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_84.visible = false;

		// shipquarters_pinboard_btn_up_85
		const shipquarters_pinboard_btn_up_85 = this.add.image(817.2, 128.4, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_85.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_85.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_85
		const shipquarters_pinboard_btn_down_over_85 = this.add.image(817.9593, 126.261, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_85.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_85.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_85.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_85.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_85.visible = false;

		// shipquarters_pinboard_btn_up_86
		const shipquarters_pinboard_btn_up_86 = this.add.image(814.9, 131.4, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_86.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_86.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_86
		const shipquarters_pinboard_btn_down_over_86 = this.add.image(815.6238, 129.4247, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_86.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_86.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_86.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_86.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_86.visible = false;

		// shipquarters_pinboard_btn_up_87
		const shipquarters_pinboard_btn_up_87 = this.add.image(625.87, 137.098, "shipquarters", "DefineSprite_147");
		shipquarters_pinboard_btn_up_87.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_87.scaleX = 0.22;
		shipquarters_pinboard_btn_up_87.scaleY = 0.22;

		// shipquarters_pinboard_btn_down_over_87
		const shipquarters_pinboard_btn_down_over_87 = this.add.image(621.0638, 138.6098, "shipquarters", "DefineSprite_147");
		shipquarters_pinboard_btn_down_over_87.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_87.scaleX = 0.2266;
		shipquarters_pinboard_btn_down_over_87.scaleY = 0.2266;
		shipquarters_pinboard_btn_down_over_87.angle = -0.9995;
		shipquarters_pinboard_btn_down_over_87.visible = false;

		// shipquarters_pinboard_btn_up_88
		const shipquarters_pinboard_btn_up_88 = this.add.image(640.7102, 95.9805, "shipquarters", "DefineSprite_150");
		shipquarters_pinboard_btn_up_88.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_88.scaleX = 0.2199;
		shipquarters_pinboard_btn_up_88.scaleY = 0.2199;
		shipquarters_pinboard_btn_up_88.angle = -4.0301;

		// shipquarters_pinboard_btn_down_over_88
		const shipquarters_pinboard_btn_down_over_88 = this.add.image(635.588, 95.9767, "shipquarters", "DefineSprite_150");
		shipquarters_pinboard_btn_down_over_88.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_88.scaleX = 0.2265;
		shipquarters_pinboard_btn_down_over_88.scaleY = 0.2265;
		shipquarters_pinboard_btn_down_over_88.angle = -5.0274;
		shipquarters_pinboard_btn_down_over_88.visible = false;

		// shipquarters_pinboard_btn_up_89
		const shipquarters_pinboard_btn_up_89 = this.add.image(720.6217, 228.8191, "shipquarters", "DefineSprite_152");
		shipquarters_pinboard_btn_up_89.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_89.scaleX = 0.1977;
		shipquarters_pinboard_btn_up_89.scaleY = 0.2094;
		shipquarters_pinboard_btn_up_89.angle = 14.9984;

		// shipquarters_pinboard_btn_down_over_89
		const shipquarters_pinboard_btn_down_over_89 = this.add.image(720.3209, 231.3163, "shipquarters", "DefineSprite_152");
		shipquarters_pinboard_btn_down_over_89.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_89.scaleX = 0.2036;
		shipquarters_pinboard_btn_down_over_89.scaleY = 0.2157;
		shipquarters_pinboard_btn_down_over_89.angle = 13.9988;
		shipquarters_pinboard_btn_down_over_89.visible = false;

		// shipquarters_pinboard_btn_up_90
		const shipquarters_pinboard_btn_up_90 = this.add.image(866.4912, 120.6029, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_90.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_90.scaleX = 0.22;
		shipquarters_pinboard_btn_up_90.scaleY = 0.22;

		// shipquarters_pinboard_btn_down_over_90
		const shipquarters_pinboard_btn_down_over_90 = this.add.image(868.5298, 117.2405, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_90.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_90.scaleX = 0.2266;
		shipquarters_pinboard_btn_down_over_90.scaleY = 0.2266;
		shipquarters_pinboard_btn_down_over_90.angle = -0.9995;
		shipquarters_pinboard_btn_down_over_90.visible = false;

		// shipquarters_pinboard_btn_up_91
		const shipquarters_pinboard_btn_up_91 = this.add.image(811.1388, 190.1694, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_91.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_91.scaleX = 0.1733;
		shipquarters_pinboard_btn_up_91.scaleY = 0.1733;
		shipquarters_pinboard_btn_up_91.angle = 16.7505;

		// shipquarters_pinboard_btn_down_over_91
		const shipquarters_pinboard_btn_down_over_91 = this.add.image(812.8635, 189.8505, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_91.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_91.scaleX = 0.1785;
		shipquarters_pinboard_btn_down_over_91.scaleY = 0.1785;
		shipquarters_pinboard_btn_down_over_91.angle = 15.749;
		shipquarters_pinboard_btn_down_over_91.visible = false;

		// shipquarters_pinboard_btn_up_92
		const shipquarters_pinboard_btn_up_92 = this.add.image(854.209, 181.3165, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_92.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_92.scaleX = 0.1936;
		shipquarters_pinboard_btn_up_92.scaleY = 0.1936;
		shipquarters_pinboard_btn_up_92.angle = 12.472;

		// shipquarters_pinboard_btn_down_over_92
		const shipquarters_pinboard_btn_down_over_92 = this.add.image(856.9741, 179.9992, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_92.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_92.scaleX = 0.1994;
		shipquarters_pinboard_btn_down_over_92.scaleY = 0.1994;
		shipquarters_pinboard_btn_down_over_92.angle = 11.4716;
		shipquarters_pinboard_btn_down_over_92.visible = false;

		// shipquarters_pinboard_btn_up_93
		const shipquarters_pinboard_btn_up_93 = this.add.image(777.5517, 200.6225, "shipquarters", "DefineSprite_152");
		shipquarters_pinboard_btn_up_93.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_93.scaleX = 0.22;
		shipquarters_pinboard_btn_up_93.scaleY = 0.233;
		shipquarters_pinboard_btn_up_93.angle = 33.7231;

		// shipquarters_pinboard_btn_down_over_93
		const shipquarters_pinboard_btn_down_over_93 = this.add.image(778.4519, 201.3192, "shipquarters", "DefineSprite_152");
		shipquarters_pinboard_btn_down_over_93.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_93.scaleX = 0.2266;
		shipquarters_pinboard_btn_down_over_93.scaleY = 0.24;
		shipquarters_pinboard_btn_down_over_93.angle = 32.7215;
		shipquarters_pinboard_btn_down_over_93.visible = false;

		// shipquarters_pinboard_btn_up_94
		const shipquarters_pinboard_btn_up_94 = this.add.image(697.4, 120.5, "shipquarters", "Shape_155");
		shipquarters_pinboard_btn_up_94.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_94.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_94
		const shipquarters_pinboard_btn_down_over_94 = this.add.image(694.4119, 120.1522, "shipquarters", "Shape_155");
		shipquarters_pinboard_btn_down_over_94.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_94.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_94.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_94.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_94.visible = false;

		// shipquarters_pinboard_btn_up_95
		const shipquarters_pinboard_btn_up_95 = this.add.image(696, 116.5, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_up_95.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_95.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_95
		const shipquarters_pinboard_btn_down_over_95 = this.add.image(692.9593, 116.061, "shipquarters", "Shape_104");
		shipquarters_pinboard_btn_down_over_95.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_95.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_95.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_95.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_95.visible = false;

		// shipquarters_pinboard_btn_up_96
		const shipquarters_pinboard_btn_up_96 = this.add.image(693.7, 119.5, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_up_96.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_96.scaleX = -1;

		// shipquarters_pinboard_btn_down_over_96
		const shipquarters_pinboard_btn_down_over_96 = this.add.image(690.6238, 119.2247, "shipquarters", "Shape_14");
		shipquarters_pinboard_btn_down_over_96.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_96.scaleX = -1.03;
		shipquarters_pinboard_btn_down_over_96.scaleY = 1.03;
		shipquarters_pinboard_btn_down_over_96.angle = -0.9999;
		shipquarters_pinboard_btn_down_over_96.visible = false;

		// shipquarters_pinboard_btn_up_97
		const shipquarters_pinboard_btn_up_97 = this.add.image(625.07, 134.698, "shipquarters", "DefineSprite_147");
		shipquarters_pinboard_btn_up_97.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_97.scaleX = 0.22;
		shipquarters_pinboard_btn_up_97.scaleY = 0.22;

		// shipquarters_pinboard_btn_down_over_97
		const shipquarters_pinboard_btn_down_over_97 = this.add.image(620.1638, 136.1098, "shipquarters", "DefineSprite_147");
		shipquarters_pinboard_btn_down_over_97.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_97.scaleX = 0.2266;
		shipquarters_pinboard_btn_down_over_97.scaleY = 0.2266;
		shipquarters_pinboard_btn_down_over_97.angle = -0.9995;
		shipquarters_pinboard_btn_down_over_97.visible = false;

		// shipquarters_pinboard_btn_up_98
		const shipquarters_pinboard_btn_up_98 = this.add.image(639.9102, 93.5805, "shipquarters", "DefineSprite_150");
		shipquarters_pinboard_btn_up_98.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_98.scaleX = 0.2199;
		shipquarters_pinboard_btn_up_98.scaleY = 0.2199;
		shipquarters_pinboard_btn_up_98.angle = -4.0301;

		// shipquarters_pinboard_btn_down_over_98
		const shipquarters_pinboard_btn_down_over_98 = this.add.image(634.788, 93.4767, "shipquarters", "DefineSprite_150");
		shipquarters_pinboard_btn_down_over_98.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_98.scaleX = 0.2265;
		shipquarters_pinboard_btn_down_over_98.scaleY = 0.2265;
		shipquarters_pinboard_btn_down_over_98.angle = -5.0274;
		shipquarters_pinboard_btn_down_over_98.visible = false;

		// shipquarters_pinboard_btn_up_99
		const shipquarters_pinboard_btn_up_99 = this.add.image(865.6912, 118.2029, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_99.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_99.scaleX = 0.22;
		shipquarters_pinboard_btn_up_99.scaleY = 0.22;

		// shipquarters_pinboard_btn_down_over_99
		const shipquarters_pinboard_btn_down_over_99 = this.add.image(867.7298, 114.8405, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_99.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_99.scaleX = 0.2266;
		shipquarters_pinboard_btn_down_over_99.scaleY = 0.2266;
		shipquarters_pinboard_btn_down_over_99.angle = -0.9995;
		shipquarters_pinboard_btn_down_over_99.visible = false;

		// shipquarters_pinboard_btn_up_100
		const shipquarters_pinboard_btn_up_100 = this.add.image(810.3388, 187.7694, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_100.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_100.scaleX = 0.1733;
		shipquarters_pinboard_btn_up_100.scaleY = 0.1733;
		shipquarters_pinboard_btn_up_100.angle = 16.7505;

		// shipquarters_pinboard_btn_down_over_100
		const shipquarters_pinboard_btn_down_over_100 = this.add.image(811.9635, 187.3505, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_100.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_100.scaleX = 0.1785;
		shipquarters_pinboard_btn_down_over_100.scaleY = 0.1785;
		shipquarters_pinboard_btn_down_over_100.angle = 15.749;
		shipquarters_pinboard_btn_down_over_100.visible = false;

		// shipquarters_pinboard_btn_up_101
		const shipquarters_pinboard_btn_up_101 = this.add.image(853.409, 178.9165, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_up_101.setOrigin(0, 0);
		shipquarters_pinboard_btn_up_101.scaleX = 0.1936;
		shipquarters_pinboard_btn_up_101.scaleY = 0.1936;
		shipquarters_pinboard_btn_up_101.angle = 12.472;

		// shipquarters_pinboard_btn_down_over_101
		const shipquarters_pinboard_btn_down_over_101 = this.add.image(856.1741, 177.5992, "shipquarters", "DefineSprite_154");
		shipquarters_pinboard_btn_down_over_101.setOrigin(0, 0);
		shipquarters_pinboard_btn_down_over_101.scaleX = 0.1994;
		shipquarters_pinboard_btn_down_over_101.scaleY = 0.1994;
		shipquarters_pinboard_btn_down_over_101.angle = 11.4716;
		shipquarters_pinboard_btn_down_over_101.visible = false;

		// shipquarters_background_173
		const shipquarters_background_173 = this.add.image(1292.5, 130.9, "shipquarters", "Shape_173");
		shipquarters_background_173.setOrigin(0, 0);

		// shipquarters_background_174
		const shipquarters_background_174 = this.add.image(1322.5, 40.1, "shipquarters", "Shape_174");
		shipquarters_background_174.setOrigin(0, 0);

		// shipquarters_background_21_2
		const shipquarters_background_21_2 = this.add.image(1462.3, 45.1, "shipquarters", "Shape_21");
		shipquarters_background_21_2.setOrigin(0, 0);

		// shipquarters_background_21_3
		const shipquarters_background_21_3 = this.add.image(1327.3, 83.6, "shipquarters", "Shape_21");
		shipquarters_background_21_3.setOrigin(0, 0);

		// shipquarters_background_21_4
		const shipquarters_background_21_4 = this.add.image(1463.3, 277.6, "shipquarters", "Shape_21");
		shipquarters_background_21_4.setOrigin(0, 0);

		// shipquarters_background_15_70
		const shipquarters_background_15_70 = this.add.image(1449.8, 48.6, "shipquarters", "Shape_15");
		shipquarters_background_15_70.setOrigin(0, 0);

		// shipquarters_background_15_71
		const shipquarters_background_15_71 = this.add.image(1324.8, 93.1, "shipquarters", "Shape_15");
		shipquarters_background_15_71.setOrigin(0, 0);

		// shipquarters_background_15_72
		const shipquarters_background_15_72 = this.add.image(1455.8, 278.1, "shipquarters", "Shape_15");
		shipquarters_background_15_72.setOrigin(0, 0);

		// shipquarters_background_15_73
		const shipquarters_background_15_73 = this.add.image(1465.3, 268.1, "shipquarters", "Shape_15");
		shipquarters_background_15_73.setOrigin(0, 0);

		// shipquarters_background_15_74
		const shipquarters_background_15_74 = this.add.image(1468.3, 59.1, "shipquarters", "Shape_15");
		shipquarters_background_15_74.setOrigin(0, 0);

		// shipquarters_background_175
		const shipquarters_background_175 = this.add.image(1434.5, 140.4, "shipquarters", "Shape_175");
		shipquarters_background_175.setOrigin(0, 0);

		// shipquarters_background_176
		const shipquarters_background_176 = this.add.image(289, 269.1, "shipquarters", "Shape_176");
		shipquarters_background_176.setOrigin(0, 0);

		// shipquarters_background_14_109
		const shipquarters_background_14_109 = this.add.image(302.8, 284.1, "shipquarters", "Shape_14");
		shipquarters_background_14_109.setOrigin(0, 0);

		// shipquarters_background_14_110
		const shipquarters_background_14_110 = this.add.image(306.8, 289.6, "shipquarters", "Shape_14");
		shipquarters_background_14_110.setOrigin(0, 0);

		// shipquarters_background_14_111
		const shipquarters_background_14_111 = this.add.image(310.3, 281.6, "shipquarters", "Shape_14");
		shipquarters_background_14_111.setOrigin(0, 0);

		// shipquarters_background_14_112
		const shipquarters_background_14_112 = this.add.image(320.3, 281.6, "shipquarters", "Shape_14");
		shipquarters_background_14_112.setOrigin(0, 0);

		// shipquarters_background_14_113
		const shipquarters_background_14_113 = this.add.image(315.3, 291.6, "shipquarters", "Shape_14");
		shipquarters_background_14_113.setOrigin(0, 0);

		// shipquarters_background_14_114
		const shipquarters_background_14_114 = this.add.image(306.3, 297.1, "shipquarters", "Shape_14");
		shipquarters_background_14_114.setOrigin(0, 0);

		// shipquarters_background_14_115
		const shipquarters_background_14_115 = this.add.image(506.8, 301.6, "shipquarters", "Shape_14");
		shipquarters_background_14_115.setOrigin(0, 0);

		// shipquarters_background_14_116
		const shipquarters_background_14_116 = this.add.image(510.8, 306.6, "shipquarters", "Shape_14");
		shipquarters_background_14_116.setOrigin(0, 0);

		// shipquarters_background_14_117
		const shipquarters_background_14_117 = this.add.image(504.8, 317.6, "shipquarters", "Shape_14");
		shipquarters_background_14_117.setOrigin(0, 0);

		// shipquarters_background_177
		const shipquarters_background_177 = this.add.image(322.2, 257, "shipquarters", "Shape_177");
		shipquarters_background_177.setOrigin(0, 0);

		// shipquarters_background_46_2
		const shipquarters_background_46_2 = this.add.image(18.6129, 197.15, "shipquarters", "Shape_46");
		shipquarters_background_46_2.setOrigin(0, 0);
		shipquarters_background_46_2.scaleX = 1.25;
		shipquarters_background_46_2.scaleY = 1.2;
		shipquarters_background_46_2.angle = -3.0005;

		// shipquarters_background_185
		const shipquarters_background_185 = this.add.image(52.3, 57.3, "shipquarters", "DefineSprite_185");
		shipquarters_background_185.setOrigin(0, 0);

		// shipquarters_background_186
		const shipquarters_background_186 = this.add.image(1502.2436, 289.5612, "shipquarters", "Shape_186");
		shipquarters_background_186.setOrigin(0, 0);
		shipquarters_background_186.angle = -15;

		// shipquarters_background_186_2
		const shipquarters_background_186_2 = this.add.image(1331.4209, 233.1001, "shipquarters", "Shape_186");
		shipquarters_background_186_2.setOrigin(0, 0);
		shipquarters_background_186_2.scaleX = -0.9989;
		shipquarters_background_186_2.scaleY = 0.9989;
		shipquarters_background_186_2.angle = 21.3193;

		// shipquarters_background_186_3
		const shipquarters_background_186_3 = this.add.image(1160.0811, 213.7371, "shipquarters", "Shape_186");
		shipquarters_background_186_3.setOrigin(0, 0);
		shipquarters_background_186_3.scaleX = 0.999;
		shipquarters_background_186_3.scaleY = 0.999;
		shipquarters_background_186_3.angle = -25.0001;

		// shipquarters_background_186_4
		const shipquarters_background_186_4 = this.add.image(946.3711, 255.2655, "shipquarters", "Shape_186");
		shipquarters_background_186_4.setOrigin(0, 0);
		shipquarters_background_186_4.scaleX = 0.9988;
		shipquarters_background_186_4.scaleY = 0.9988;
		shipquarters_background_186_4.angle = -22.2874;

		// shipquarters_background_187
		const shipquarters_background_187 = this.add.image(1010.5, 232.2, "shipquarters", "Shape_187");
		shipquarters_background_187.setOrigin(0, 0);

		// shipquarters_background_14_118
		const shipquarters_background_14_118 = this.add.image(1042.8, 235.9, "shipquarters", "Shape_14");
		shipquarters_background_14_118.setOrigin(0, 0);

		// shipquarters_background_188
		const shipquarters_background_188 = this.add.image(1011.6, 254.8, "shipquarters", "Shape_188");
		shipquarters_background_188.setOrigin(0, 0);

		// shipquarters_background_189
		const shipquarters_background_189 = this.add.image(873.7, 208.2, "shipquarters", "Shape_189");
		shipquarters_background_189.setOrigin(0, 0);

		// shipquarters_background_190
		const shipquarters_background_190 = this.add.image(889.7723, 308.435, "shipquarters", "Shape_190");
		shipquarters_background_190.setOrigin(0, 0);
		shipquarters_background_190.scaleX = 0.999;
		shipquarters_background_190.scaleY = 0.999;
		shipquarters_background_190.angle = -5;

		// shipquarters_background_15_75
		const shipquarters_background_15_75 = this.add.image(892.5365, 310.2012, "shipquarters", "Shape_15");
		shipquarters_background_15_75.setOrigin(0, 0);
		shipquarters_background_15_75.scaleX = 0.999;
		shipquarters_background_15_75.scaleY = 0.999;
		shipquarters_background_15_75.angle = -5;

		// shipquarters_background_190_2
		const shipquarters_background_190_2 = this.add.image(1251.7102, 259.4691, "shipquarters", "Shape_190");
		shipquarters_background_190_2.setOrigin(0, 0);
		shipquarters_background_190_2.angle = 14.9985;

		// shipquarters_background_15_76
		const shipquarters_background_15_76 = this.add.image(1253.6926, 261.9988, "shipquarters", "Shape_15");
		shipquarters_background_15_76.setOrigin(0, 0);
		shipquarters_background_15_76.angle = 14.9985;

		// shipquarters_background_190_3
		const shipquarters_background_190_3 = this.add.image(1449.9383, 321.6302, "shipquarters", "Shape_190");
		shipquarters_background_190_3.setOrigin(0, 0);
		shipquarters_background_190_3.scaleX = 0.999;
		shipquarters_background_190_3.scaleY = 0.999;
		shipquarters_background_190_3.angle = -8.0004;

		// shipquarters_background_15_77
		const shipquarters_background_15_77 = this.add.image(1452.7456, 323.2274, "shipquarters", "Shape_15");
		shipquarters_background_15_77.setOrigin(0, 0);
		shipquarters_background_15_77.scaleX = 0.999;
		shipquarters_background_15_77.scaleY = 0.999;
		shipquarters_background_15_77.angle = -8.0004;

		// shipquarters_background_186_5
		const shipquarters_background_186_5 = this.add.image(1230.4174, 207.1925, "shipquarters", "Shape_186");
		shipquarters_background_186_5.setOrigin(0, 0);
		shipquarters_background_186_5.scaleX = 0.997;
		shipquarters_background_186_5.scaleY = 0.997;
		shipquarters_background_186_5.angle = 8.0006;

		// shipquarters_background_186_6
		const shipquarters_background_186_6 = this.add.image(1440.5, 283.5, "shipquarters", "Shape_186");
		shipquarters_background_186_6.setOrigin(0, 0);

		// shipquarters_background_186_7
		const shipquarters_background_186_7 = this.add.image(1303.7529, 268.5689, "shipquarters", "Shape_186");
		shipquarters_background_186_7.setOrigin(0, 0);
		shipquarters_background_186_7.scaleX = 0.999;
		shipquarters_background_186_7.scaleY = 0.999;
		shipquarters_background_186_7.angle = -14.9995;

		// shipquarters_background_191
		const shipquarters_background_191 = this.add.image(953.5, 208.6, "shipquarters", "Shape_191");
		shipquarters_background_191.setOrigin(0, 0);

		// shipquarters_background_200
		const shipquarters_background_200 = this.add.image(512.3, 179.1, "shipquarters", "DefineSprite_200");
		shipquarters_background_200.setOrigin(0, 0);

		// shipquarters_background_201
		const shipquarters_background_201 = this.add.image(594.9, 279.3, "shipquarters", "Shape_201");
		shipquarters_background_201.setOrigin(0, 0);

		// shipquarters_background_202
		const shipquarters_background_202 = this.add.image(687.8, 288.8, "shipquarters", "Shape_202");
		shipquarters_background_202.setOrigin(0, 0);

		// shipquarters_background_203
		const shipquarters_background_203 = this.add.image(734.9, 230.8, "shipquarters", "Shape_203");
		shipquarters_background_203.setOrigin(0, 0);

		// shipquarters_background_204
		const shipquarters_background_204 = this.add.image(749.3, 295.9, "shipquarters", "Shape_204");
		shipquarters_background_204.setOrigin(0, 0);

		// shipquarters_background_205
		const shipquarters_background_205 = this.add.image(905.1, 269.8, "shipquarters", "Shape_205");
		shipquarters_background_205.setOrigin(0, 0);

		// shipquarters_background_14_119
		const shipquarters_background_14_119 = this.add.image(929.8, 287.1, "shipquarters", "Shape_14");
		shipquarters_background_14_119.setOrigin(0, 0);

		// shipquarters_background_14_120
		const shipquarters_background_14_120 = this.add.image(937.3, 285.1, "shipquarters", "Shape_14");
		shipquarters_background_14_120.setOrigin(0, 0);

		// shipquarters_background_14_121
		const shipquarters_background_14_121 = this.add.image(954.3, 303.6, "shipquarters", "Shape_14");
		shipquarters_background_14_121.setOrigin(0, 0);

		// shipquarters_background_14_122
		const shipquarters_background_14_122 = this.add.image(982.8, 304.6, "shipquarters", "Shape_14");
		shipquarters_background_14_122.setOrigin(0, 0);

		// shipquarters_background_206
		const shipquarters_background_206 = this.add.image(1034.6, 263.6, "shipquarters", "Shape_206");
		shipquarters_background_206.setOrigin(0, 0);

		// shipquarters_background_207
		const shipquarters_background_207 = this.add.image(1068.3113, 288.3701, "shipquarters", "Shape_207");
		shipquarters_background_207.setOrigin(0, 0);
		shipquarters_background_207.scaleX = 0.75;
		shipquarters_background_207.scaleY = 0.75;
		shipquarters_background_207.angle = 23.4994;

		// shipquarters_background_208
		const shipquarters_background_208 = this.add.image(1097.1, 233, "shipquarters", "Shape_208");
		shipquarters_background_208.setOrigin(0, 0);

		// shipquarters_background_207_2
		const shipquarters_background_207_2 = this.add.image(1128.3, 276.3, "shipquarters", "Shape_207");
		shipquarters_background_207_2.setOrigin(0, 0);

		// shipquarters_background_209
		const shipquarters_background_209 = this.add.image(1026.7, 301, "shipquarters", "Shape_209");
		shipquarters_background_209.setOrigin(0, 0);

		// shipquarters_background_190_4
		const shipquarters_background_190_4 = this.add.image(1094.8941, 316.6001, "shipquarters", "Shape_190");
		shipquarters_background_190_4.setOrigin(0, 0);
		shipquarters_background_190_4.scaleX = 0.999;
		shipquarters_background_190_4.scaleY = 0.999;
		shipquarters_background_190_4.angle = -9.9996;

		// shipquarters_background_15_78
		const shipquarters_background_15_78 = this.add.image(1097.7887, 318.114, "shipquarters", "Shape_15");
		shipquarters_background_15_78.setOrigin(0, 0);
		shipquarters_background_15_78.scaleX = 0.999;
		shipquarters_background_15_78.scaleY = 0.999;
		shipquarters_background_15_78.angle = -9.9996;

		// shipquarters_background_186_8
		const shipquarters_background_186_8 = this.add.image(1042.699, 292.0603, "shipquarters", "Shape_186");
		shipquarters_background_186_8.setOrigin(0, 0);
		shipquarters_background_186_8.scaleX = -0.9964;
		shipquarters_background_186_8.scaleY = 0.9964;
		shipquarters_background_186_8.angle = -9.5365;

		// shipquarters_background_186_9
		const shipquarters_background_186_9 = this.add.image(1151.5064, 309.3781, "shipquarters", "Shape_186");
		shipquarters_background_186_9.setOrigin(0, 0);
		shipquarters_background_186_9.scaleX = 0.999;
		shipquarters_background_186_9.scaleY = 0.999;
		shipquarters_background_186_9.angle = 18.5551;

		// shipquarters_background_30_2
		const shipquarters_background_30_2 = this.add.image(1064.4, 333.3, "shipquarters", "Shape_30");
		shipquarters_background_30_2.setOrigin(0, 0);

		// shipquarters_background_30_3
		const shipquarters_background_30_3 = this.add.image(1086.5352, 332.2404, "shipquarters", "Shape_30");
		shipquarters_background_30_3.setOrigin(0, 0);
		shipquarters_background_30_3.angle = -29.9999;

		// shipquarters_background_210
		const shipquarters_background_210 = this.add.image(1255.7, 226.3, "shipquarters", "Shape_210");
		shipquarters_background_210.setOrigin(0, 0);

		// shipquarters_background_15_79
		const shipquarters_background_15_79 = this.add.image(1269.6, 258.4, "shipquarters", "Shape_15");
		shipquarters_background_15_79.setOrigin(0, 0);

		// shipquarters_background_211
		const shipquarters_background_211 = this.add.image(1284, 219.8, "shipquarters", "Shape_211");
		shipquarters_background_211.setOrigin(0, 0);

		// shipquarters_background_212
		const shipquarters_background_212 = this.add.image(1386.5, 271.5, "shipquarters", "Shape_212");
		shipquarters_background_212.setOrigin(0, 0);

		// shipquarters_background_212_2
		const shipquarters_background_212_2 = this.add.image(1359.9, 263.6, "shipquarters", "Shape_212");
		shipquarters_background_212_2.setOrigin(0, 0);

		// shipquarters_background_212_3
		const shipquarters_background_212_3 = this.add.image(1349.9, 293.6, "shipquarters", "Shape_212");
		shipquarters_background_212_3.setOrigin(0, 0);

		// shipquarters_background_212_4
		const shipquarters_background_212_4 = this.add.image(1376.4, 301.4, "shipquarters", "Shape_212");
		shipquarters_background_212_4.setOrigin(0, 0);

		// shipquarters_background_213
		const shipquarters_background_213 = this.add.image(1182, 38.6, "shipquarters", "Shape_213");
		shipquarters_background_213.setOrigin(0, 0);

		// shipquarters_background_214
		const shipquarters_background_214 = this.add.image(1180.7, 14.6, "shipquarters", "Shape_214");
		shipquarters_background_214.setOrigin(0, 0);

		// shipquarters_background_214_2
		const shipquarters_background_214_2 = this.add.image(1180.7, 36.6, "shipquarters", "Shape_214");
		shipquarters_background_214_2.setOrigin(0, 0);

		// shipquarters_background_215
		const shipquarters_background_215 = this.add.image(1185.2, 26, "shipquarters", "Shape_215");
		shipquarters_background_215.setOrigin(0, 0);

		// shipquarters_background_214_3
		const shipquarters_background_214_3 = this.add.image(1180.7, -7.4, "shipquarters", "Shape_214");
		shipquarters_background_214_3.setOrigin(0, 0);

		// shipquarters_background_215_2
		const shipquarters_background_215_2 = this.add.image(1185.2, 4, "shipquarters", "Shape_215");
		shipquarters_background_215_2.setOrigin(0, 0);

		// shipquarters_background_215_3
		const shipquarters_background_215_3 = this.add.image(1185.2, 46.2, "shipquarters", "Shape_215");
		shipquarters_background_215_3.setOrigin(0, 0);

		// shipquarters_background_215_4
		const shipquarters_background_215_4 = this.add.image(1185.2, -18, "shipquarters", "Shape_215");
		shipquarters_background_215_4.setOrigin(0, 0);

		// shipquarters_background_216
		const shipquarters_background_216 = this.add.image(1135.9, 56.6, "shipquarters", "Shape_216");
		shipquarters_background_216.setOrigin(0, 0);

		// shipquarters_background_217
		const shipquarters_background_217 = this.add.image(1154.2, 55.5, "shipquarters", "Shape_217");
		shipquarters_background_217.setOrigin(0, 0);

		// shipquarters_background_217_2
		const shipquarters_background_217_2 = this.add.image(1225.6, 55.5, "shipquarters", "Shape_217");
		shipquarters_background_217_2.setOrigin(0, 0);
		shipquarters_background_217_2.scaleX = -1;

		// shipquarters_background_218
		const shipquarters_background_218 = this.add.image(1189.5, 54.8, "shipquarters", "Shape_218");
		shipquarters_background_218.setOrigin(0, 0);

		// shipquarters_background_218_2
		const shipquarters_background_218_2 = this.add.image(1188.9, 54.8, "shipquarters", "Shape_218");
		shipquarters_background_218_2.setOrigin(0, 0);
		shipquarters_background_218_2.scaleX = -1;

		// shipquarters_background_219
		const shipquarters_background_219 = this.add.image(1198.3, 74.8, "shipquarters", "Shape_219");
		shipquarters_background_219.setOrigin(0, 0);

		// shipquarters_background_14_123
		const shipquarters_background_14_123 = this.add.image(1201, 77.4, "shipquarters", "Shape_14");
		shipquarters_background_14_123.setOrigin(0, 0);

		// shipquarters_background_219_2
		const shipquarters_background_219_2 = this.add.image(1169.7, 75, "shipquarters", "Shape_219");
		shipquarters_background_219_2.setOrigin(0, 0);

		// shipquarters_background_14_124
		const shipquarters_background_14_124 = this.add.image(1172.4, 77.6, "shipquarters", "Shape_14");
		shipquarters_background_14_124.setOrigin(0, 0);

		// shipquarters_background_219_3
		const shipquarters_background_219_3 = this.add.image(1212.5, 78.7, "shipquarters", "Shape_219");
		shipquarters_background_219_3.setOrigin(0, 0);

		// shipquarters_background_14_125
		const shipquarters_background_14_125 = this.add.image(1215.2, 81.3, "shipquarters", "Shape_14");
		shipquarters_background_14_125.setOrigin(0, 0);

		// shipquarters_background_219_4
		const shipquarters_background_219_4 = this.add.image(1156.7, 78.7, "shipquarters", "Shape_219");
		shipquarters_background_219_4.setOrigin(0, 0);

		// shipquarters_background_14_126
		const shipquarters_background_14_126 = this.add.image(1159.4, 81.3, "shipquarters", "Shape_14");
		shipquarters_background_14_126.setOrigin(0, 0);

		// shipquarters_background_220
		const shipquarters_background_220 = this.add.image(1116.1, 99, "shipquarters", "Shape_220");
		shipquarters_background_220.setOrigin(0, 0);

		// shipquarters_background_221
		const shipquarters_background_221 = this.add.image(1241.5, 137.4, "shipquarters", "Shape_221");
		shipquarters_background_221.setOrigin(0, 0);

		// shipquarters_background_221_2
		const shipquarters_background_221_2 = this.add.image(1205.898, 123.6063, "shipquarters", "Shape_221");
		shipquarters_background_221_2.setOrigin(0, 0);
		shipquarters_background_221_2.scaleX = 0.9998;
		shipquarters_background_221_2.scaleY = 0.9998;
		shipquarters_background_221_2.angle = 2.7607;

		// shipquarters_background_221_3
		const shipquarters_background_221_3 = this.add.image(1145.0147, 123.419, "shipquarters", "Shape_221");
		shipquarters_background_221_3.setOrigin(0, 0);
		shipquarters_background_221_3.scaleX = 0.9988;
		shipquarters_background_221_3.scaleY = 0.9988;
		shipquarters_background_221_3.angle = -0.0341;

		// shipquarters_background_221_4
		const shipquarters_background_221_4 = this.add.image(1107.114, 138.2956, "shipquarters", "Shape_221");
		shipquarters_background_221_4.setOrigin(0, 0);
		shipquarters_background_221_4.scaleX = 0.9998;
		shipquarters_background_221_4.scaleY = 0.9998;
		shipquarters_background_221_4.angle = -3.0322;

		// shipquarters_background_222
		const shipquarters_background_222 = this.add.image(1157.9, 171.1, "shipquarters", "Shape_222");
		shipquarters_background_222.setOrigin(0, 0);

		// shipquarters_background_14_127
		const shipquarters_background_14_127 = this.add.image(1164.6998, 181.8999, "shipquarters", "Shape_14");
		shipquarters_background_14_127.setOrigin(0, 0);
		shipquarters_background_14_127.angle = 89.993;

		// shipquarters_background_222_2
		const shipquarters_background_222_2 = this.add.image(1207.4, 171.6, "shipquarters", "Shape_222");
		shipquarters_background_222_2.setOrigin(0, 0);

		// shipquarters_background_14_128
		const shipquarters_background_14_128 = this.add.image(1214.1998, 182.3999, "shipquarters", "Shape_14");
		shipquarters_background_14_128.setOrigin(0, 0);
		shipquarters_background_14_128.angle = 89.993;

		// shipquarters_background_223
		const shipquarters_background_223 = this.add.image(1135.9, 140.1, "shipquarters", "Shape_223");
		shipquarters_background_223.setOrigin(0, 0);

		// shipquarters_background_224
		const shipquarters_background_224 = this.add.image(1234.5, 148.1, "shipquarters", "Shape_224");
		shipquarters_background_224.setOrigin(0, 0);

		// shipquarters_background_225
		const shipquarters_background_225 = this.add.image(1203, 135.1, "shipquarters", "Shape_225");
		shipquarters_background_225.setOrigin(0, 0);

		// shipquarters_background_224_2
		const shipquarters_background_224_2 = this.add.image(1147.5, 148.1, "shipquarters", "Shape_224");
		shipquarters_background_224_2.setOrigin(0, 0);
		shipquarters_background_224_2.scaleX = -1;

		// shipquarters_background_225_2
		const shipquarters_background_225_2 = this.add.image(1179.5, 134.6, "shipquarters", "Shape_225");
		shipquarters_background_225_2.setOrigin(0, 0);
		shipquarters_background_225_2.scaleX = -1;

		// shipquarters_background_226
		const shipquarters_background_226 = this.add.image(1253.5, 159, "shipquarters", "Shape_226");
		shipquarters_background_226.setOrigin(0, 0);

		// shipquarters_background_14_129
		const shipquarters_background_14_129 = this.add.image(1255.9, 161.7, "shipquarters", "Shape_14");
		shipquarters_background_14_129.setOrigin(0, 0);

		// shipquarters_background_226_2
		const shipquarters_background_226_2 = this.add.image(1217.5, 144.5, "shipquarters", "Shape_226");
		shipquarters_background_226_2.setOrigin(0, 0);

		// shipquarters_background_14_130
		const shipquarters_background_14_130 = this.add.image(1219.9, 147.2, "shipquarters", "Shape_14");
		shipquarters_background_14_130.setOrigin(0, 0);

		// shipquarters_background_226_3
		const shipquarters_background_226_3 = this.add.image(1153, 143.5, "shipquarters", "Shape_226");
		shipquarters_background_226_3.setOrigin(0, 0);

		// shipquarters_background_14_131
		const shipquarters_background_14_131 = this.add.image(1155.4, 146.2, "shipquarters", "Shape_14");
		shipquarters_background_14_131.setOrigin(0, 0);

		// shipquarters_background_226_4
		const shipquarters_background_226_4 = this.add.image(1116.5, 158, "shipquarters", "Shape_226");
		shipquarters_background_226_4.setOrigin(0, 0);

		// shipquarters_background_14_132
		const shipquarters_background_14_132 = this.add.image(1118.9, 160.7, "shipquarters", "Shape_14");
		shipquarters_background_14_132.setOrigin(0, 0);

		// shipquarters_background_222_3
		const shipquarters_background_222_3 = this.add.image(1252.9, 166.6, "shipquarters", "Shape_222");
		shipquarters_background_222_3.setOrigin(0, 0);

		// shipquarters_background_14_133
		const shipquarters_background_14_133 = this.add.image(1259.6998, 177.3999, "shipquarters", "Shape_14");
		shipquarters_background_14_133.setOrigin(0, 0);
		shipquarters_background_14_133.angle = 89.993;

		// shipquarters_background_222_4
		const shipquarters_background_222_4 = this.add.image(1216.4, 152.1, "shipquarters", "Shape_222");
		shipquarters_background_222_4.setOrigin(0, 0);

		// shipquarters_background_14_134
		const shipquarters_background_14_134 = this.add.image(1223.1998, 162.8999, "shipquarters", "Shape_14");
		shipquarters_background_14_134.setOrigin(0, 0);
		shipquarters_background_14_134.angle = 89.993;

		// shipquarters_background_222_5
		const shipquarters_background_222_5 = this.add.image(1152.4, 151.6, "shipquarters", "Shape_222");
		shipquarters_background_222_5.setOrigin(0, 0);

		// shipquarters_background_14_135
		const shipquarters_background_14_135 = this.add.image(1159.1998, 162.3999, "shipquarters", "Shape_14");
		shipquarters_background_14_135.setOrigin(0, 0);
		shipquarters_background_14_135.angle = 89.993;

		// shipquarters_background_222_6
		const shipquarters_background_222_6 = this.add.image(1115.9, 165.6, "shipquarters", "Shape_222");
		shipquarters_background_222_6.setOrigin(0, 0);

		// shipquarters_background_14_136
		const shipquarters_background_14_136 = this.add.image(1122.6998, 176.3999, "shipquarters", "Shape_14");
		shipquarters_background_14_136.setOrigin(0, 0);
		shipquarters_background_14_136.angle = 89.993;

		// shipquarters_background_227
		const shipquarters_background_227 = this.add.image(1182.9, 184.1, "shipquarters", "Shape_227");
		shipquarters_background_227.setOrigin(0, 0);

		// shipquarters_background_226_5
		const shipquarters_background_226_5 = this.add.image(1184, 187.1, "shipquarters", "Shape_226");
		shipquarters_background_226_5.setOrigin(0, 0);

		// shipquarters_background_14_137
		const shipquarters_background_14_137 = this.add.image(1186.4, 189.8, "shipquarters", "Shape_14");
		shipquarters_background_14_137.setOrigin(0, 0);

		// shipquarters_background_14_138
		const shipquarters_background_14_138 = this.add.image(1186.7, 203.5, "shipquarters", "Shape_14");
		shipquarters_background_14_138.setOrigin(0, 0);

		// shipquarters_background_235
		const shipquarters_background_235 = this.add.sprite(1264.4, 91.9, "shipquarters", "DefineSprite_235/DefineSprite_235_0001");
		shipquarters_background_235.setOrigin(0, 0);
		shipquarters_background_235.scaleX = -1;

		// shipquarters_background_236
		const shipquarters_background_236 = this.add.sprite(1129.9, 98.9, "shipquarters", "DefineSprite_236/DefineSprite_236_0001");
		shipquarters_background_236.setOrigin(0, 0);
		shipquarters_background_236.scaleX = -1;

		// shipquarters_background_237
		const shipquarters_background_237 = this.add.image(1469.7, -43.4, "shipquarters", "Shape_237");
		shipquarters_background_237.setOrigin(0, 0);

		// shipquarters_background_14_139
		const shipquarters_background_14_139 = this.add.image(1517.8, 222.1, "shipquarters", "Shape_14");
		shipquarters_background_14_139.setOrigin(0, 0);

		// shipquarters_background_14_140
		const shipquarters_background_14_140 = this.add.image(1524.3, 222.6, "shipquarters", "Shape_14");
		shipquarters_background_14_140.setOrigin(0, 0);

		// shipquarters_background_14_141
		const shipquarters_background_14_141 = this.add.image(1521.8, 227.1, "shipquarters", "Shape_14");
		shipquarters_background_14_141.setOrigin(0, 0);

		// shipquarters_background_238
		const shipquarters_background_238 = this.add.image(516, 435.1, "shipquarters", "Shape_238");
		shipquarters_background_238.setOrigin(0, 0);

		// shipquarters_background_14_142
		const shipquarters_background_14_142 = this.add.image(670.3, 523.5, "shipquarters", "Shape_14");
		shipquarters_background_14_142.setOrigin(0, 0);

		// shipquarters_background_14_143
		const shipquarters_background_14_143 = this.add.image(670.8, 530, "shipquarters", "Shape_14");
		shipquarters_background_14_143.setOrigin(0, 0);

		// shipquarters_background_14_144
		const shipquarters_background_14_144 = this.add.image(670.8, 540.5, "shipquarters", "Shape_14");
		shipquarters_background_14_144.setOrigin(0, 0);

		// shipquarters_background_14_145
		const shipquarters_background_14_145 = this.add.image(671.3, 545.5, "shipquarters", "Shape_14");
		shipquarters_background_14_145.setOrigin(0, 0);

		// shipquarters_241
		const shipquarters_241 = this.add.image(-3, 80.3, "shipquarters", "DefineSprite_241");
		shipquarters_241.setOrigin(0, 0);

		// shipquarters_246
		const shipquarters_246 = this.add.image(1169.9, 239.6, "shipquarters", "DefineSprite_246");
		shipquarters_246.setOrigin(0, 0);

		// shipquarters_248
		const shipquarters_248 = this.add.image(1408.9, 325.9, "shipquarters", "DefineSprite_248");
		shipquarters_248.setOrigin(0, 0);

		// shipquarters_250
		const shipquarters_250 = this.add.image(1408.7, 436.2, "shipquarters", "DefineSprite_250");
		shipquarters_250.setOrigin(0, 0);

		// shipquarters_252
		const shipquarters_252 = this.add.image(902.4, 297.8, "shipquarters", "DefineSprite_252");
		shipquarters_252.setOrigin(0, 0);

		// shipquarters_255
		const shipquarters_255 = this.add.image(536.1, 390.3, "shipquarters", "DefineSprite_255");
		shipquarters_255.setOrigin(0, 0);

		// shipquarters_257
		const shipquarters_257 = this.add.image(594.6, 424.8, "shipquarters", "DefineSprite_257");
		shipquarters_257.setOrigin(0, 0);

		// shipquarters_259
		const shipquarters_259 = this.add.image(677.5, 441.8, "shipquarters", "DefineSprite_259");
		shipquarters_259.setOrigin(0, 0);

		// shipquarters_265
		const shipquarters_265 = this.add.image(237.4, 371, "shipquarters", "DefineSprite_265");
		shipquarters_265.setOrigin(0, 0);

		// shipquarters_276
		const shipquarters_276 = this.add.image(-11.5, 442.1, "shipquarters", "DefineSprite_276");
		shipquarters_276.setOrigin(0, 0);

		// shipquarters_283
		const shipquarters_283 = this.add.image(824.1, 375.4, "shipquarters", "DefineSprite_283");
		shipquarters_283.setOrigin(0, 0);

		// shipquarters_294
		const shipquarters_294 = this.add.image(1156.4, 434.7, "shipquarters", "DefineSprite_294");
		shipquarters_294.setOrigin(0, 0);

		// shipquarters_297
		const shipquarters_297 = this.add.image(1390.2, 622.9, "shipquarters", "DefineSprite_297");
		shipquarters_297.setOrigin(0, 0);

		// shipquarters_299
		const shipquarters_299 = this.add.image(1406.5, 652.5, "shipquarters", "DefineSprite_299");
		shipquarters_299.setOrigin(0, 0);

		// shipquarters_301
		const shipquarters_301 = this.add.image(1432.8, 735.9, "shipquarters", "DefineSprite_301");
		shipquarters_301.setOrigin(0, 0);

		// shipquarters_303
		const shipquarters_303 = this.add.image(484.8, 371.2, "shipquarters", "DefineSprite_303");
		shipquarters_303.setOrigin(0, 0);

		// shipquarters_305
		const shipquarters_305 = this.add.image(196.3, 79.5, "shipquarters", "DefineSprite_305");
		shipquarters_305.setOrigin(0, 0);

		// shipquarters_game_btn_up
		const shipquarters_game_btn_up = this.add.image(403.4, 584.3, "shipquarters", "DefineSprite_307");
		shipquarters_game_btn_up.setOrigin(0, 0);

		// shipquarters_game_btn_down_over
		const shipquarters_game_btn_down_over = this.add.image(396.71, 582.11, "shipquarters", "DefineSprite_307");
		shipquarters_game_btn_down_over.setOrigin(0, 0);
		shipquarters_game_btn_down_over.scaleX = 1.06;
		shipquarters_game_btn_down_over.scaleY = 1.06;
		shipquarters_game_btn_down_over.visible = false;

		// shipquarters_game_btn_down_over_2
		const shipquarters_game_btn_down_over_2 = this.add.image(434.74, 589.54, "shipquarters", "DefineSprite_311");
		shipquarters_game_btn_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_down_over_2.visible = false;

		// shipquarters_table300
		const shipquarters_table300 = this.add.sprite(632.3055, 581.61, "shipquarters", "DefineSprite_315/DefineSprite_315_0001");
		shipquarters_table300.setOrigin(0, 0);
		shipquarters_table300.scaleX = -1.0025;
		shipquarters_table300.scaleY = 0.9729;

		// shipquarters_game_btn
		const shipquarters_game_btn = this.add.image(407, 589, "shipquarters", "Shape_312");
		shipquarters_game_btn.setOrigin(0, 0);
		shipquarters_game_btn.alpha = 0.001;

		// shipquarters_game_btn_2_up
		const shipquarters_game_btn_2_up = this.add.image(662.2, 621.6, "shipquarters", "DefineSprite_317");
		shipquarters_game_btn_2_up.setOrigin(0, 0);

		// shipquarters_game_btn_2_down_over
		const shipquarters_game_btn_2_down_over = this.add.image(656.21, 616.11, "shipquarters", "DefineSprite_317");
		shipquarters_game_btn_2_down_over.setOrigin(0, 0);
		shipquarters_game_btn_2_down_over.scaleX = 1.06;
		shipquarters_game_btn_2_down_over.scaleY = 1.06;
		shipquarters_game_btn_2_down_over.visible = false;

		// shipquarters_game_btn_2_down_over_2
		const shipquarters_game_btn_2_down_over_2 = this.add.image(677.24, 622.54, "shipquarters", "DefineSprite_318");
		shipquarters_game_btn_2_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_2_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_2_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_2_down_over_2.visible = false;

		// shipquarters_table301
		const shipquarters_table301 = this.add.sprite(866.4036, 616.11, "shipquarters", "DefineSprite_321/DefineSprite_321_0001");
		shipquarters_table301.setOrigin(0, 0);
		shipquarters_table301.scaleX = -1.0009;
		shipquarters_table301.scaleY = 0.8689;

		// shipquarters_game_btn_2
		const shipquarters_game_btn_2 = this.add.image(663.1, 624.1, "shipquarters", "Shape_319");
		shipquarters_game_btn_2.setOrigin(0, 0);
		shipquarters_game_btn_2.alpha = 0.001;

		// shipquarters_game_btn_3_up
		const shipquarters_game_btn_3_up = this.add.image(896.2, 591.8, "shipquarters", "DefineSprite_325");
		shipquarters_game_btn_3_up.setOrigin(0, 0);

		// shipquarters_game_btn_3_down_over
		const shipquarters_game_btn_3_down_over = this.add.image(890.11, 585.656, "shipquarters", "DefineSprite_325");
		shipquarters_game_btn_3_down_over.setOrigin(0, 0);
		shipquarters_game_btn_3_down_over.scaleX = 1.06;
		shipquarters_game_btn_3_down_over.scaleY = 1.06;
		shipquarters_game_btn_3_down_over.visible = false;

		// shipquarters_game_btn_3_down_over_2
		const shipquarters_game_btn_3_down_over_2 = this.add.image(920.34, 595.84, "shipquarters", "DefineSprite_326");
		shipquarters_game_btn_3_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_3_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_3_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_3_down_over_2.visible = false;

		// shipquarters_table302
		const shipquarters_table302 = this.add.sprite(1106.4515, 585.656, "shipquarters", "DefineSprite_329/DefineSprite_329_0001");
		shipquarters_table302.setOrigin(0, 0);
		shipquarters_table302.scaleX = -1.0016;
		shipquarters_table302.scaleY = 0.954;

		// shipquarters_game_btn_3
		const shipquarters_game_btn_3 = this.add.image(899.1, 604.1, "shipquarters", "Shape_327");
		shipquarters_game_btn_3.setOrigin(0, 0);
		shipquarters_game_btn_3.alpha = 0.001;

		// shipquarters_game_btn_4_up
		const shipquarters_game_btn_4_up = this.add.image(130.7, 700.8, "shipquarters", "DefineSprite_332");
		shipquarters_game_btn_4_up.setOrigin(0, 0);

		// shipquarters_game_btn_4_down_over
		const shipquarters_game_btn_4_down_over = this.add.image(124.31, 694.01, "shipquarters", "DefineSprite_332");
		shipquarters_game_btn_4_down_over.setOrigin(0, 0);
		shipquarters_game_btn_4_down_over.scaleX = 1.06;
		shipquarters_game_btn_4_down_over.scaleY = 1.06;
		shipquarters_game_btn_4_down_over.visible = false;

		// shipquarters_game_btn_4_down_over_2
		const shipquarters_game_btn_4_down_over_2 = this.add.image(149.24, 707.34, "shipquarters", "DefineSprite_333");
		shipquarters_game_btn_4_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_4_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_4_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_4_down_over_2.visible = false;

		// shipquarters_table303
		const shipquarters_table303 = this.add.sprite(351.8915, 694.01, "shipquarters", "DefineSprite_336/DefineSprite_336_0001");
		shipquarters_table303.setOrigin(0, 0);
		shipquarters_table303.scaleX = -0.9643;
		shipquarters_table303.scaleY = 1.0022;

		// shipquarters_game_btn_4
		const shipquarters_game_btn_4 = this.add.image(132.6, 702.3, "shipquarters", "Shape_334");
		shipquarters_game_btn_4.setOrigin(0, 0);
		shipquarters_game_btn_4.alpha = 0.001;

		// shipquarters_game_btn_5_up
		const shipquarters_game_btn_5_up = this.add.image(368.2, 730.1, "shipquarters", "DefineSprite_340");
		shipquarters_game_btn_5_up.setOrigin(0, 0);

		// shipquarters_game_btn_5_down_over
		const shipquarters_game_btn_5_down_over = this.add.image(361.21, 722.692, "shipquarters", "DefineSprite_340");
		shipquarters_game_btn_5_down_over.setOrigin(0, 0);
		shipquarters_game_btn_5_down_over.scaleX = 1.06;
		shipquarters_game_btn_5_down_over.scaleY = 1.06;
		shipquarters_game_btn_5_down_over.visible = false;

		// shipquarters_game_btn_5_down_over_2
		const shipquarters_game_btn_5_down_over_2 = this.add.image(381.74, 743.64, "shipquarters", "DefineSprite_341");
		shipquarters_game_btn_5_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_5_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_5_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_5_down_over_2.visible = false;

		// shipquarters_table304
		const shipquarters_table304 = this.add.sprite(607.7654, 722.692, "shipquarters", "DefineSprite_344/DefineSprite_344_0001");
		shipquarters_table304.setOrigin(0, 0);
		shipquarters_table304.scaleX = -1.0023;
		shipquarters_table304.scaleY = 1.0012;

		// shipquarters_game_btn_5
		const shipquarters_game_btn_5 = this.add.image(370.1, 733.4, "shipquarters", "Shape_342");
		shipquarters_game_btn_5.setOrigin(0, 0);
		shipquarters_game_btn_5.alpha = 0.001;

		// shipquarters_game_btn_6_up
		const shipquarters_game_btn_6_up = this.add.image(639.4, 767.9, "shipquarters", "DefineSprite_346");
		shipquarters_game_btn_6_up.setOrigin(0, 0);

		// shipquarters_game_btn_6_down_over
		const shipquarters_game_btn_6_down_over = this.add.image(632.11, 761.61, "shipquarters", "DefineSprite_346");
		shipquarters_game_btn_6_down_over.setOrigin(0, 0);
		shipquarters_game_btn_6_down_over.scaleX = 1.06;
		shipquarters_game_btn_6_down_over.scaleY = 1.06;
		shipquarters_game_btn_6_down_over.visible = false;

		// shipquarters_game_btn_6_down_over_2
		const shipquarters_game_btn_6_down_over_2 = this.add.image(662.34, 767.74, "shipquarters", "DefineSprite_347");
		shipquarters_game_btn_6_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_6_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_6_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_6_down_over_2.visible = false;

		// shipquarters_table305
		const shipquarters_table305 = this.add.sprite(891.5674, 761.61, "shipquarters", "DefineSprite_350/DefineSprite_350_0001");
		shipquarters_table305.setOrigin(0, 0);
		shipquarters_table305.scaleX = -1.0018;
		shipquarters_table305.scaleY = 0.8898;

		// shipquarters_game_btn_6
		const shipquarters_game_btn_6 = this.add.image(640.3, 769.4, "shipquarters", "Shape_348");
		shipquarters_game_btn_6.setOrigin(0, 0);
		shipquarters_game_btn_6.alpha = 0.001;

		// shipquarters_game_btn_7_up
		const shipquarters_game_btn_7_up = this.add.image(938.9, 737.8, "shipquarters", "DefineSprite_352");
		shipquarters_game_btn_7_up.setOrigin(0, 0);

		// shipquarters_game_btn_7_down_over
		const shipquarters_game_btn_7_down_over = this.add.image(932.01, 730.61, "shipquarters", "DefineSprite_352");
		shipquarters_game_btn_7_down_over.setOrigin(0, 0);
		shipquarters_game_btn_7_down_over.scaleX = 1.06;
		shipquarters_game_btn_7_down_over.scaleY = 1.06;
		shipquarters_game_btn_7_down_over.visible = false;

		// shipquarters_game_btn_7_up_2
		const shipquarters_game_btn_7_up_2 = this.add.image(1071.4, 786.6, "shipquarters", "Shape_353");
		shipquarters_game_btn_7_up_2.setOrigin(0, 0);

		// shipquarters_game_btn_7_down_over_2
		const shipquarters_game_btn_7_down_over_2 = this.add.image(950.34, 747.44, "shipquarters", "DefineSprite_354");
		shipquarters_game_btn_7_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_7_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_7_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_7_down_over_2.visible = false;

		// shipquarters_table306
		const shipquarters_table306 = this.add.sprite(1177.1831, 730.61, "shipquarters", "DefineSprite_357/DefineSprite_357_0001");
		shipquarters_table306.setOrigin(0, 0);
		shipquarters_table306.scaleX = -1.0007;
		shipquarters_table306.scaleY = 1.0063;

		// shipquarters_game_btn_7
		const shipquarters_game_btn_7 = this.add.image(939.8, 738.3, "shipquarters", "Shape_355");
		shipquarters_game_btn_7.setOrigin(0, 0);
		shipquarters_game_btn_7.alpha = 0.001;

		// shipquarters_game_btn_8_up
		const shipquarters_game_btn_8_up = this.add.image(1156, 678.3, "shipquarters", "DefineSprite_359");
		shipquarters_game_btn_8_up.setOrigin(0, 0);

		// shipquarters_game_btn_8_down_over
		const shipquarters_game_btn_8_down_over = this.add.image(1149.51, 672.11, "shipquarters", "DefineSprite_359");
		shipquarters_game_btn_8_down_over.setOrigin(0, 0);
		shipquarters_game_btn_8_down_over.scaleX = 1.06;
		shipquarters_game_btn_8_down_over.scaleY = 1.06;
		shipquarters_game_btn_8_down_over.visible = false;

		// shipquarters_game_btn_8_up_2
		const shipquarters_game_btn_8_up_2 = this.add.image(1297.4, 713.7, "shipquarters", "Shape_360");
		shipquarters_game_btn_8_up_2.setOrigin(0, 0);

		// shipquarters_game_btn_8_down_over_2
		const shipquarters_game_btn_8_down_over_2 = this.add.image(1170.24, 683.44, "shipquarters", "DefineSprite_361");
		shipquarters_game_btn_8_down_over_2.setOrigin(0, 0);
		shipquarters_game_btn_8_down_over_2.scaleX = 1.06;
		shipquarters_game_btn_8_down_over_2.scaleY = 1.06;
		shipquarters_game_btn_8_down_over_2.visible = false;

		// shipquarters_table307
		const shipquarters_table307 = this.add.sprite(1378.8935, 672.11, "shipquarters", "DefineSprite_364/DefineSprite_364_0001");
		shipquarters_table307.setOrigin(0, 0);
		shipquarters_table307.scaleX = -0.9956;
		shipquarters_table307.scaleY = 1.0087;

		// shipquarters_game_btn_8
		const shipquarters_game_btn_8 = this.add.image(1158.9, 678.8, "shipquarters", "Shape_362");
		shipquarters_game_btn_8.setOrigin(0, 0);
		shipquarters_game_btn_8.alpha = 0.001;

		// shipquarters_shiphold
		const shipquarters_shiphold = this.add.image(93.8, 389.2, "shipquarters", "DefineSprite_366");
		shipquarters_shiphold.setOrigin(0, 0);
		shipquarters_shiphold.visible = false;

		// shipquarters_table300_2
		const shipquarters_table300_2 = this.add.image(429.302, 579.0112, "shipquarters", "DefineSprite_368");
		shipquarters_table300_2.setOrigin(0, 0);
		shipquarters_table300_2.visible = false;

		// shipquarters_table301_2
		const shipquarters_table301_2 = this.add.image(671.302, 613.0112, "shipquarters", "DefineSprite_368");
		shipquarters_table301_2.setOrigin(0, 0);
		shipquarters_table301_2.visible = false;

		// shipquarters_table302_2
		const shipquarters_table302_2 = this.add.image(907.302, 597.0112, "shipquarters", "DefineSprite_368");
		shipquarters_table302_2.setOrigin(0, 0);
		shipquarters_table302_2.visible = false;

		// shipquarters_table303_2
		const shipquarters_table303_2 = this.add.image(149.402, 704.9112, "shipquarters", "DefineSprite_368");
		shipquarters_table303_2.setOrigin(0, 0);
		shipquarters_table303_2.visible = false;

		// shipquarters_table304_2
		const shipquarters_table304_2 = this.add.image(381.3424, 742.8105, "shipquarters", "DefineSprite_368");
		shipquarters_table304_2.setOrigin(0, 0);
		shipquarters_table304_2.scaleX = 1.1684;
		shipquarters_table304_2.scaleY = 1.1;
		shipquarters_table304_2.visible = false;

		// shipquarters_table305_2
		const shipquarters_table305_2 = this.add.image(657.3964, 770.9112, "shipquarters", "DefineSprite_368");
		shipquarters_table305_2.setOrigin(0, 0);
		shipquarters_table305_2.scaleX = 1.18;
		shipquarters_table305_2.scaleY = 1.0064;
		shipquarters_table305_2.visible = false;

		// shipquarters_table306_2
		const shipquarters_table306_2 = this.add.image(957.2267, 746.9324, "shipquarters", "DefineSprite_368");
		shipquarters_table306_2.setOrigin(0, 0);
		shipquarters_table306_2.scaleX = 1.0908;
		shipquarters_table306_2.scaleY = 1.0435;
		shipquarters_table306_2.visible = false;

		// shipquarters_table307_2
		const shipquarters_table307_2 = this.add.image(1171.302, 675.0112, "shipquarters", "DefineSprite_368");
		shipquarters_table307_2.setOrigin(0, 0);
		shipquarters_table307_2.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_235_animation",
			"phaserAnimationKey": "shipquarters_background_235_animation_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_235/DefineSprite_235_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_236_animation",
			"phaserAnimationKey": "shipquarters_background_236_animation_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_236/DefineSprite_236_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation",
			"phaserAnimationKey": "shipquarters_background_90_animation_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_2",
			"phaserAnimationKey": "shipquarters_background_90_animation_2_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 8).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_3",
			"phaserAnimationKey": "shipquarters_background_90_animation_3_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 14).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_4",
			"phaserAnimationKey": "shipquarters_background_90_animation_4_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 20).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_5",
			"phaserAnimationKey": "shipquarters_background_90_animation_5_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 26).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_6",
			"phaserAnimationKey": "shipquarters_background_90_animation_6_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 32).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_7",
			"phaserAnimationKey": "shipquarters_background_90_animation_7_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 38).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_8",
			"phaserAnimationKey": "shipquarters_background_90_animation_8_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 44).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_9",
			"phaserAnimationKey": "shipquarters_background_90_animation_9_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 50).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquarters_background_90_animation_10",
			"phaserAnimationKey": "shipquarters_background_90_animation_10_play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_90/DefineSprite_90_",
			"frames": [...Array.from({ length: 6 }, (_, i) => String(i + 56).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		shipquarters_background_235.play("shipquarters_background_235_animation_play");
		shipquarters_background_236.play("shipquarters_background_236_animation_play");
		// Creating animations ends here

		// shipquarters_walking_trigger
		const shipquarters_walking_trigger = this.physics.add.sprite(760, 480, "shipquarters_walking_trigger");
		shipquarters_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "shipquarters_walking_trigger");
		// shipquarters_table300_game_trigger
		const shipquarters_table300_game_trigger = this.add.rectangle(519.5, 632.9, 180.4, 107.7);
		shipquarters_table300_game_trigger.alpha = 0.001;
		shipquarters_table300_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table300_game_trigger);

		// shipquarters_table301_game_trigger
		const shipquarters_table301_game_trigger = this.add.rectangle(761.5, 666.9, 180.4, 107.7);
		shipquarters_table301_game_trigger.alpha = 0.001;
		shipquarters_table301_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table301_game_trigger);

		// shipquarters_table302_game_trigger
		const shipquarters_table302_game_trigger = this.add.rectangle(997.5, 650.9, 180.4, 107.7);
		shipquarters_table302_game_trigger.alpha = 0.001;
		shipquarters_table302_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table302_game_trigger);

		// shipquarters_table303_game_trigger
		const shipquarters_table303_game_trigger = this.add.rectangle(239.6, 758.8, 180.4, 107.7);
		shipquarters_table303_game_trigger.alpha = 0.001;
		shipquarters_table303_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table303_game_trigger);

		// shipquarters_table304_game_trigger
		const shipquarters_table304_game_trigger = this.add.rectangle(486.5, 801.7, 210.3, 117.7);
		shipquarters_table304_game_trigger.alpha = 0.001;
		shipquarters_table304_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table304_game_trigger);

		// shipquarters_table305_game_trigger
		const shipquarters_table305_game_trigger = this.add.rectangle(763.6, 824.8, 212.4, 107.7);
		shipquarters_table305_game_trigger.alpha = 0.001;
		shipquarters_table305_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table305_game_trigger);

		// shipquarters_table306_game_trigger
		const shipquarters_table306_game_trigger = this.add.rectangle(1055.4, 802.8, 196.3, 111.6);
		shipquarters_table306_game_trigger.alpha = 0.001;
		shipquarters_table306_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table306_game_trigger);

		// shipquarters_table307_game_trigger
		const shipquarters_table307_game_trigger = this.add.rectangle(1261.5, 728.9, 180.4, 107.7);
		shipquarters_table307_game_trigger.alpha = 0.001;
		shipquarters_table307_game_trigger.isFilled = true;
		this.physics.add.existing(shipquarters_table307_game_trigger);

		this.triggers.push([shipquarters_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// shipquarters_shiphold_exit
		const shipquarters_shiphold_exit = this.physics.add.sprite(93.8, 389.2, "shipquarters", "DefineSprite_366");
		shipquarters_shiphold_exit.setOrigin(0, 0);
		shipquarters_shiphold_exit.alpha = 0.001;
		this.triggers.push([shipquarters_shiphold_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_HOLD);
		}]);

		this.triggers.push([shipquarters_table300_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table300_game_trigger");
		}]);

		this.triggers.push([shipquarters_table301_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table301_game_trigger");
		}]);

		this.triggers.push([shipquarters_table302_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table302_game_trigger");
		}]);

		this.triggers.push([shipquarters_table303_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table303_game_trigger");
		}]);

		this.triggers.push([shipquarters_table304_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table304_game_trigger");
		}]);

		this.triggers.push([shipquarters_table305_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table305_game_trigger");
		}]);

		this.triggers.push([shipquarters_table306_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table306_game_trigger");
		}]);

		this.triggers.push([shipquarters_table307_game_trigger, () => {
			onGameTrigger(this, "shipquarters_table307_game_trigger");
		}]);

		// Setting all interactives sprites starts here
		shipquarters_shiphold_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_photo_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_paper_btn.setInteractive({ useHandCursor: true });
		shipquarters_pinboard_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_6.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_7.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquarters_game_btn_8.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, shipquarters_game_btn, "treasurehunt_hint", 492.8, 559.0);
		addHint(this, shipquarters_game_btn_2, "treasurehunt_hint", 754.6, 591.0);
		addHint(this, shipquarters_game_btn_3, "treasurehunt_hint", 992.6, 571.0);
		addHint(this, shipquarters_game_btn_4, "treasurehunt_hint", 229.1, 687.2);
		addHint(this, shipquarters_game_btn_5, "treasurehunt_hint", 478.6, 729.3);
		addHint(this, shipquarters_game_btn_6, "treasurehunt_hint", 761.8, 750.4);
		addHint(this, shipquarters_game_btn_7, "treasurehunt_hint", 1051.3, 729.2);
		addHint(this, shipquarters_game_btn_8, "treasurehunt_hint", 1278.4, 661.7);

		shipquarters_shiphold_btn.on("pointerover", () => {
			shipquarters_shiphold_btn_up.visible = false;
			shipquarters_shiphold_btn_up_2.visible = false;
			shipquarters_shiphold_btn_up_3.visible = false;
			shipquarters_shiphold_btn_up_4.visible = false;
			shipquarters_shiphold_btn_up_5.visible = false;
			shipquarters_shiphold_btn_down_over.visible = true;
			shipquarters_shiphold_btn_down_over_2.visible = true;
			shipquarters_shiphold_btn_down_over_3.visible = true;
			shipquarters_shiphold_btn_down_over_4.visible = true;
			shipquarters_shiphold_btn_down_over_5.visible = true;
			shipquarters_shiphold_btn_down_over_6.visible = true;
			this.audioManager.play("shipquarters_sfx_DoorOpen");
		});

		shipquarters_shiphold_btn.on("pointerout", () => {
			shipquarters_shiphold_btn_up.visible = true;
			shipquarters_shiphold_btn_up_2.visible = true;
			shipquarters_shiphold_btn_up_3.visible = true;
			shipquarters_shiphold_btn_up_4.visible = true;
			shipquarters_shiphold_btn_up_5.visible = true;
			shipquarters_shiphold_btn_down_over.visible = false;
			shipquarters_shiphold_btn_down_over_2.visible = false;
			shipquarters_shiphold_btn_down_over_3.visible = false;
			shipquarters_shiphold_btn_down_over_4.visible = false;
			shipquarters_shiphold_btn_down_over_5.visible = false;
			shipquarters_shiphold_btn_down_over_6.visible = false;
			this.audioManager.play("shipquarters_sfx_DoorClose");
		});

		shipquarters_paper_btn.on("pointerover", () => {
			shipquarters_paper_btn_down_over.visible = true;
		});

		shipquarters_paper_btn.on("pointerout", () => {
			shipquarters_paper_btn_down_over.visible = false;
		});

		shipquarters_paper_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});

		shipquarters_pinboard_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CORKBOARD);
		});

		shipquarters_pinboard_btn.on("pointerover", () => {
			shipquarters_pinboard_btn_up.visible = false;
			shipquarters_pinboard_btn_up_2.visible = false;
			shipquarters_pinboard_btn_up_3.visible = false;
			shipquarters_pinboard_btn_up_4.visible = false;
			shipquarters_pinboard_btn_up_5.visible = false;
			shipquarters_pinboard_btn_up_6.visible = false;
			shipquarters_pinboard_btn_up_7.visible = false;
			shipquarters_pinboard_btn_up_8.visible = false;
			shipquarters_pinboard_btn_up_9.visible = false;
			shipquarters_pinboard_btn_up_10.visible = false;
			shipquarters_pinboard_btn_up_11.visible = false;
			shipquarters_pinboard_btn_up_12.visible = false;
			shipquarters_pinboard_btn_up_13.visible = false;
			shipquarters_pinboard_btn_up_14.visible = false;
			shipquarters_pinboard_btn_up_15.visible = false;
			shipquarters_pinboard_btn_up_16.visible = false;
			shipquarters_pinboard_btn_up_17.visible = false;
			shipquarters_pinboard_btn_up_18.visible = false;
			shipquarters_pinboard_btn_up_19.visible = false;
			shipquarters_pinboard_btn_up_20.visible = false;
			shipquarters_pinboard_btn_up_21.visible = false;
			shipquarters_pinboard_btn_up_22.visible = false;
			shipquarters_pinboard_btn_up_23.visible = false;
			shipquarters_pinboard_btn_up_24.visible = false;
			shipquarters_pinboard_btn_up_25.visible = false;
			shipquarters_pinboard_btn_up_26.visible = false;
			shipquarters_pinboard_btn_up_27.visible = false;
			shipquarters_pinboard_btn_up_28.visible = false;
			shipquarters_pinboard_btn_up_29.visible = false;
			shipquarters_pinboard_btn_up_30.visible = false;
			shipquarters_pinboard_btn_up_31.visible = false;
			shipquarters_pinboard_btn_up_32.visible = false;
			shipquarters_pinboard_btn_up_33.visible = false;
			shipquarters_pinboard_btn_up_34.visible = false;
			shipquarters_pinboard_btn_up_35.visible = false;
			shipquarters_pinboard_btn_up_36.visible = false;
			shipquarters_pinboard_btn_up_37.visible = false;
			shipquarters_pinboard_btn_up_38.visible = false;
			shipquarters_pinboard_btn_up_39.visible = false;
			shipquarters_pinboard_btn_up_40.visible = false;
			shipquarters_pinboard_btn_up_41.visible = false;
			shipquarters_pinboard_btn_up_42.visible = false;
			shipquarters_pinboard_btn_up_43.visible = false;
			shipquarters_pinboard_btn_up_44.visible = false;
			shipquarters_pinboard_btn_up_45.visible = false;
			shipquarters_pinboard_btn_up_46.visible = false;
			shipquarters_pinboard_btn_up_47.visible = false;
			shipquarters_pinboard_btn_up_48.visible = false;
			shipquarters_pinboard_btn_up_49.visible = false;
			shipquarters_pinboard_btn_up_50.visible = false;
			shipquarters_pinboard_btn_up_51.visible = false;
			shipquarters_pinboard_btn_up_52.visible = false;
			shipquarters_pinboard_btn_up_53.visible = false;
			shipquarters_pinboard_btn_up_54.visible = false;
			shipquarters_pinboard_btn_up_55.visible = false;
			shipquarters_pinboard_btn_up_56.visible = false;
			shipquarters_pinboard_btn_up_57.visible = false;
			shipquarters_pinboard_btn_up_58.visible = false;
			shipquarters_pinboard_btn_up_59.visible = false;
			shipquarters_pinboard_btn_up_60.visible = false;
			shipquarters_pinboard_btn_up_61.visible = false;
			shipquarters_pinboard_btn_up_62.visible = false;
			shipquarters_pinboard_btn_up_63.visible = false;
			shipquarters_pinboard_btn_up_64.visible = false;
			shipquarters_pinboard_btn_up_65.visible = false;
			shipquarters_pinboard_btn_up_66.visible = false;
			shipquarters_pinboard_btn_up_67.visible = false;
			shipquarters_pinboard_btn_up_68.visible = false;
			shipquarters_pinboard_btn_up_69.visible = false;
			shipquarters_pinboard_btn_up_70.visible = false;
			shipquarters_pinboard_btn_up_71.visible = false;
			shipquarters_pinboard_btn_up_72.visible = false;
			shipquarters_pinboard_btn_up_73.visible = false;
			shipquarters_pinboard_btn_up_74.visible = false;
			shipquarters_pinboard_btn_up_75.visible = false;
			shipquarters_pinboard_btn_up_76.visible = false;
			shipquarters_pinboard_btn_up_77.visible = false;
			shipquarters_pinboard_btn_up_78.visible = false;
			shipquarters_pinboard_btn_up_79.visible = false;
			shipquarters_pinboard_btn_up_80.visible = false;
			shipquarters_pinboard_btn_up_81.visible = false;
			shipquarters_pinboard_btn_up_82.visible = false;
			shipquarters_pinboard_btn_up_83.visible = false;
			shipquarters_pinboard_btn_up_84.visible = false;
			shipquarters_pinboard_btn_up_85.visible = false;
			shipquarters_pinboard_btn_up_86.visible = false;
			shipquarters_pinboard_btn_up_87.visible = false;
			shipquarters_pinboard_btn_up_88.visible = false;
			shipquarters_pinboard_btn_up_89.visible = false;
			shipquarters_pinboard_btn_up_90.visible = false;
			shipquarters_pinboard_btn_up_91.visible = false;
			shipquarters_pinboard_btn_up_92.visible = false;
			shipquarters_pinboard_btn_up_93.visible = false;
			shipquarters_pinboard_btn_up_94.visible = false;
			shipquarters_pinboard_btn_up_95.visible = false;
			shipquarters_pinboard_btn_up_96.visible = false;
			shipquarters_pinboard_btn_up_97.visible = false;
			shipquarters_pinboard_btn_up_98.visible = false;
			shipquarters_pinboard_btn_up_99.visible = false;
			shipquarters_pinboard_btn_up_100.visible = false;
			shipquarters_pinboard_btn_up_101.visible = false;
			shipquarters_pinboard_btn_down_over.visible = true;
			shipquarters_pinboard_btn_down_over_2.visible = true;
			shipquarters_pinboard_btn_down_over_3.visible = true;
			shipquarters_pinboard_btn_down_over_4.visible = true;
			shipquarters_pinboard_btn_down_over_5.visible = true;
			shipquarters_pinboard_btn_down_over_6.visible = true;
			shipquarters_pinboard_btn_down_over_7.visible = true;
			shipquarters_pinboard_btn_down_over_8.visible = true;
			shipquarters_pinboard_btn_down_over_9.visible = true;
			shipquarters_pinboard_btn_down_over_10.visible = true;
			shipquarters_pinboard_btn_down_over_11.visible = true;
			shipquarters_pinboard_btn_down_over_12.visible = true;
			shipquarters_pinboard_btn_down_over_13.visible = true;
			shipquarters_pinboard_btn_down_over_14.visible = true;
			shipquarters_pinboard_btn_down_over_15.visible = true;
			shipquarters_pinboard_btn_down_over_16.visible = true;
			shipquarters_pinboard_btn_down_over_17.visible = true;
			shipquarters_pinboard_btn_down_over_18.visible = true;
			shipquarters_pinboard_btn_down_over_19.visible = true;
			shipquarters_pinboard_btn_down_over_20.visible = true;
			shipquarters_pinboard_btn_down_over_21.visible = true;
			shipquarters_pinboard_btn_down_over_22.visible = true;
			shipquarters_pinboard_btn_down_over_23.visible = true;
			shipquarters_pinboard_btn_down_over_24.visible = true;
			shipquarters_pinboard_btn_down_over_25.visible = true;
			shipquarters_pinboard_btn_down_over_26.visible = true;
			shipquarters_pinboard_btn_down_over_27.visible = true;
			shipquarters_pinboard_btn_down_over_28.visible = true;
			shipquarters_pinboard_btn_down_over_29.visible = true;
			shipquarters_pinboard_btn_down_over_30.visible = true;
			shipquarters_pinboard_btn_down_over_31.visible = true;
			shipquarters_pinboard_btn_down_over_32.visible = true;
			shipquarters_pinboard_btn_down_over_33.visible = true;
			shipquarters_pinboard_btn_down_over_34.visible = true;
			shipquarters_pinboard_btn_down_over_35.visible = true;
			shipquarters_pinboard_btn_down_over_36.visible = true;
			shipquarters_pinboard_btn_down_over_37.visible = true;
			shipquarters_pinboard_btn_down_over_38.visible = true;
			shipquarters_pinboard_btn_down_over_39.visible = true;
			shipquarters_pinboard_btn_down_over_40.visible = true;
			shipquarters_pinboard_btn_down_over_41.visible = true;
			shipquarters_pinboard_btn_down_over_42.visible = true;
			shipquarters_pinboard_btn_down_over_43.visible = true;
			shipquarters_pinboard_btn_down_over_44.visible = true;
			shipquarters_pinboard_btn_down_over_45.visible = true;
			shipquarters_pinboard_btn_down_over_46.visible = true;
			shipquarters_pinboard_btn_down_over_47.visible = true;
			shipquarters_pinboard_btn_down_over_48.visible = true;
			shipquarters_pinboard_btn_down_over_49.visible = true;
			shipquarters_pinboard_btn_down_over_50.visible = true;
			shipquarters_pinboard_btn_down_over_51.visible = true;
			shipquarters_pinboard_btn_down_over_52.visible = true;
			shipquarters_pinboard_btn_down_over_53.visible = true;
			shipquarters_pinboard_btn_down_over_54.visible = true;
			shipquarters_pinboard_btn_down_over_55.visible = true;
			shipquarters_pinboard_btn_down_over_56.visible = true;
			shipquarters_pinboard_btn_down_over_57.visible = true;
			shipquarters_pinboard_btn_down_over_58.visible = true;
			shipquarters_pinboard_btn_down_over_59.visible = true;
			shipquarters_pinboard_btn_down_over_60.visible = true;
			shipquarters_pinboard_btn_down_over_61.visible = true;
			shipquarters_pinboard_btn_down_over_62.visible = true;
			shipquarters_pinboard_btn_down_over_63.visible = true;
			shipquarters_pinboard_btn_down_over_64.visible = true;
			shipquarters_pinboard_btn_down_over_65.visible = true;
			shipquarters_pinboard_btn_down_over_66.visible = true;
			shipquarters_pinboard_btn_down_over_67.visible = true;
			shipquarters_pinboard_btn_down_over_68.visible = true;
			shipquarters_pinboard_btn_down_over_69.visible = true;
			shipquarters_pinboard_btn_down_over_70.visible = true;
			shipquarters_pinboard_btn_down_over_71.visible = true;
			shipquarters_pinboard_btn_down_over_72.visible = true;
			shipquarters_pinboard_btn_down_over_73.visible = true;
			shipquarters_pinboard_btn_down_over_74.visible = true;
			shipquarters_pinboard_btn_down_over_75.visible = true;
			shipquarters_pinboard_btn_down_over_76.visible = true;
			shipquarters_pinboard_btn_down_over_77.visible = true;
			shipquarters_pinboard_btn_down_over_78.visible = true;
			shipquarters_pinboard_btn_down_over_79.visible = true;
			shipquarters_pinboard_btn_down_over_80.visible = true;
			shipquarters_pinboard_btn_down_over_81.visible = true;
			shipquarters_pinboard_btn_down_over_82.visible = true;
			shipquarters_pinboard_btn_down_over_83.visible = true;
			shipquarters_pinboard_btn_down_over_84.visible = true;
			shipquarters_pinboard_btn_down_over_85.visible = true;
			shipquarters_pinboard_btn_down_over_86.visible = true;
			shipquarters_pinboard_btn_down_over_87.visible = true;
			shipquarters_pinboard_btn_down_over_88.visible = true;
			shipquarters_pinboard_btn_down_over_89.visible = true;
			shipquarters_pinboard_btn_down_over_90.visible = true;
			shipquarters_pinboard_btn_down_over_91.visible = true;
			shipquarters_pinboard_btn_down_over_92.visible = true;
			shipquarters_pinboard_btn_down_over_93.visible = true;
			shipquarters_pinboard_btn_down_over_94.visible = true;
			shipquarters_pinboard_btn_down_over_95.visible = true;
			shipquarters_pinboard_btn_down_over_96.visible = true;
			shipquarters_pinboard_btn_down_over_97.visible = true;
			shipquarters_pinboard_btn_down_over_98.visible = true;
			shipquarters_pinboard_btn_down_over_99.visible = true;
			shipquarters_pinboard_btn_down_over_100.visible = true;
			shipquarters_pinboard_btn_down_over_101.visible = true;
		});

		shipquarters_pinboard_btn.on("pointerout", () => {
			shipquarters_pinboard_btn_up.visible = true;
			shipquarters_pinboard_btn_up_2.visible = true;
			shipquarters_pinboard_btn_up_3.visible = true;
			shipquarters_pinboard_btn_up_4.visible = true;
			shipquarters_pinboard_btn_up_5.visible = true;
			shipquarters_pinboard_btn_up_6.visible = true;
			shipquarters_pinboard_btn_up_7.visible = true;
			shipquarters_pinboard_btn_up_8.visible = true;
			shipquarters_pinboard_btn_up_9.visible = true;
			shipquarters_pinboard_btn_up_10.visible = true;
			shipquarters_pinboard_btn_up_11.visible = true;
			shipquarters_pinboard_btn_up_12.visible = true;
			shipquarters_pinboard_btn_up_13.visible = true;
			shipquarters_pinboard_btn_up_14.visible = true;
			shipquarters_pinboard_btn_up_15.visible = true;
			shipquarters_pinboard_btn_up_16.visible = true;
			shipquarters_pinboard_btn_up_17.visible = true;
			shipquarters_pinboard_btn_up_18.visible = true;
			shipquarters_pinboard_btn_up_19.visible = true;
			shipquarters_pinboard_btn_up_20.visible = true;
			shipquarters_pinboard_btn_up_21.visible = true;
			shipquarters_pinboard_btn_up_22.visible = true;
			shipquarters_pinboard_btn_up_23.visible = true;
			shipquarters_pinboard_btn_up_24.visible = true;
			shipquarters_pinboard_btn_up_25.visible = true;
			shipquarters_pinboard_btn_up_26.visible = true;
			shipquarters_pinboard_btn_up_27.visible = true;
			shipquarters_pinboard_btn_up_28.visible = true;
			shipquarters_pinboard_btn_up_29.visible = true;
			shipquarters_pinboard_btn_up_30.visible = true;
			shipquarters_pinboard_btn_up_31.visible = true;
			shipquarters_pinboard_btn_up_32.visible = true;
			shipquarters_pinboard_btn_up_33.visible = true;
			shipquarters_pinboard_btn_up_34.visible = true;
			shipquarters_pinboard_btn_up_35.visible = true;
			shipquarters_pinboard_btn_up_36.visible = true;
			shipquarters_pinboard_btn_up_37.visible = true;
			shipquarters_pinboard_btn_up_38.visible = true;
			shipquarters_pinboard_btn_up_39.visible = true;
			shipquarters_pinboard_btn_up_40.visible = true;
			shipquarters_pinboard_btn_up_41.visible = true;
			shipquarters_pinboard_btn_up_42.visible = true;
			shipquarters_pinboard_btn_up_43.visible = true;
			shipquarters_pinboard_btn_up_44.visible = true;
			shipquarters_pinboard_btn_up_45.visible = true;
			shipquarters_pinboard_btn_up_46.visible = true;
			shipquarters_pinboard_btn_up_47.visible = true;
			shipquarters_pinboard_btn_up_48.visible = true;
			shipquarters_pinboard_btn_up_49.visible = true;
			shipquarters_pinboard_btn_up_50.visible = true;
			shipquarters_pinboard_btn_up_51.visible = true;
			shipquarters_pinboard_btn_up_52.visible = true;
			shipquarters_pinboard_btn_up_53.visible = true;
			shipquarters_pinboard_btn_up_54.visible = true;
			shipquarters_pinboard_btn_up_55.visible = true;
			shipquarters_pinboard_btn_up_56.visible = true;
			shipquarters_pinboard_btn_up_57.visible = true;
			shipquarters_pinboard_btn_up_58.visible = true;
			shipquarters_pinboard_btn_up_59.visible = true;
			shipquarters_pinboard_btn_up_60.visible = true;
			shipquarters_pinboard_btn_up_61.visible = true;
			shipquarters_pinboard_btn_up_62.visible = true;
			shipquarters_pinboard_btn_up_63.visible = true;
			shipquarters_pinboard_btn_up_64.visible = true;
			shipquarters_pinboard_btn_up_65.visible = true;
			shipquarters_pinboard_btn_up_66.visible = true;
			shipquarters_pinboard_btn_up_67.visible = true;
			shipquarters_pinboard_btn_up_68.visible = true;
			shipquarters_pinboard_btn_up_69.visible = true;
			shipquarters_pinboard_btn_up_70.visible = true;
			shipquarters_pinboard_btn_up_71.visible = true;
			shipquarters_pinboard_btn_up_72.visible = true;
			shipquarters_pinboard_btn_up_73.visible = true;
			shipquarters_pinboard_btn_up_74.visible = true;
			shipquarters_pinboard_btn_up_75.visible = true;
			shipquarters_pinboard_btn_up_76.visible = true;
			shipquarters_pinboard_btn_up_77.visible = true;
			shipquarters_pinboard_btn_up_78.visible = true;
			shipquarters_pinboard_btn_up_79.visible = true;
			shipquarters_pinboard_btn_up_80.visible = true;
			shipquarters_pinboard_btn_up_81.visible = true;
			shipquarters_pinboard_btn_up_82.visible = true;
			shipquarters_pinboard_btn_up_83.visible = true;
			shipquarters_pinboard_btn_up_84.visible = true;
			shipquarters_pinboard_btn_up_85.visible = true;
			shipquarters_pinboard_btn_up_86.visible = true;
			shipquarters_pinboard_btn_up_87.visible = true;
			shipquarters_pinboard_btn_up_88.visible = true;
			shipquarters_pinboard_btn_up_89.visible = true;
			shipquarters_pinboard_btn_up_90.visible = true;
			shipquarters_pinboard_btn_up_91.visible = true;
			shipquarters_pinboard_btn_up_92.visible = true;
			shipquarters_pinboard_btn_up_93.visible = true;
			shipquarters_pinboard_btn_up_94.visible = true;
			shipquarters_pinboard_btn_up_95.visible = true;
			shipquarters_pinboard_btn_up_96.visible = true;
			shipquarters_pinboard_btn_up_97.visible = true;
			shipquarters_pinboard_btn_up_98.visible = true;
			shipquarters_pinboard_btn_up_99.visible = true;
			shipquarters_pinboard_btn_up_100.visible = true;
			shipquarters_pinboard_btn_up_101.visible = true;
			shipquarters_pinboard_btn_down_over.visible = false;
			shipquarters_pinboard_btn_down_over_2.visible = false;
			shipquarters_pinboard_btn_down_over_3.visible = false;
			shipquarters_pinboard_btn_down_over_4.visible = false;
			shipquarters_pinboard_btn_down_over_5.visible = false;
			shipquarters_pinboard_btn_down_over_6.visible = false;
			shipquarters_pinboard_btn_down_over_7.visible = false;
			shipquarters_pinboard_btn_down_over_8.visible = false;
			shipquarters_pinboard_btn_down_over_9.visible = false;
			shipquarters_pinboard_btn_down_over_10.visible = false;
			shipquarters_pinboard_btn_down_over_11.visible = false;
			shipquarters_pinboard_btn_down_over_12.visible = false;
			shipquarters_pinboard_btn_down_over_13.visible = false;
			shipquarters_pinboard_btn_down_over_14.visible = false;
			shipquarters_pinboard_btn_down_over_15.visible = false;
			shipquarters_pinboard_btn_down_over_16.visible = false;
			shipquarters_pinboard_btn_down_over_17.visible = false;
			shipquarters_pinboard_btn_down_over_18.visible = false;
			shipquarters_pinboard_btn_down_over_19.visible = false;
			shipquarters_pinboard_btn_down_over_20.visible = false;
			shipquarters_pinboard_btn_down_over_21.visible = false;
			shipquarters_pinboard_btn_down_over_22.visible = false;
			shipquarters_pinboard_btn_down_over_23.visible = false;
			shipquarters_pinboard_btn_down_over_24.visible = false;
			shipquarters_pinboard_btn_down_over_25.visible = false;
			shipquarters_pinboard_btn_down_over_26.visible = false;
			shipquarters_pinboard_btn_down_over_27.visible = false;
			shipquarters_pinboard_btn_down_over_28.visible = false;
			shipquarters_pinboard_btn_down_over_29.visible = false;
			shipquarters_pinboard_btn_down_over_30.visible = false;
			shipquarters_pinboard_btn_down_over_31.visible = false;
			shipquarters_pinboard_btn_down_over_32.visible = false;
			shipquarters_pinboard_btn_down_over_33.visible = false;
			shipquarters_pinboard_btn_down_over_34.visible = false;
			shipquarters_pinboard_btn_down_over_35.visible = false;
			shipquarters_pinboard_btn_down_over_36.visible = false;
			shipquarters_pinboard_btn_down_over_37.visible = false;
			shipquarters_pinboard_btn_down_over_38.visible = false;
			shipquarters_pinboard_btn_down_over_39.visible = false;
			shipquarters_pinboard_btn_down_over_40.visible = false;
			shipquarters_pinboard_btn_down_over_41.visible = false;
			shipquarters_pinboard_btn_down_over_42.visible = false;
			shipquarters_pinboard_btn_down_over_43.visible = false;
			shipquarters_pinboard_btn_down_over_44.visible = false;
			shipquarters_pinboard_btn_down_over_45.visible = false;
			shipquarters_pinboard_btn_down_over_46.visible = false;
			shipquarters_pinboard_btn_down_over_47.visible = false;
			shipquarters_pinboard_btn_down_over_48.visible = false;
			shipquarters_pinboard_btn_down_over_49.visible = false;
			shipquarters_pinboard_btn_down_over_50.visible = false;
			shipquarters_pinboard_btn_down_over_51.visible = false;
			shipquarters_pinboard_btn_down_over_52.visible = false;
			shipquarters_pinboard_btn_down_over_53.visible = false;
			shipquarters_pinboard_btn_down_over_54.visible = false;
			shipquarters_pinboard_btn_down_over_55.visible = false;
			shipquarters_pinboard_btn_down_over_56.visible = false;
			shipquarters_pinboard_btn_down_over_57.visible = false;
			shipquarters_pinboard_btn_down_over_58.visible = false;
			shipquarters_pinboard_btn_down_over_59.visible = false;
			shipquarters_pinboard_btn_down_over_60.visible = false;
			shipquarters_pinboard_btn_down_over_61.visible = false;
			shipquarters_pinboard_btn_down_over_62.visible = false;
			shipquarters_pinboard_btn_down_over_63.visible = false;
			shipquarters_pinboard_btn_down_over_64.visible = false;
			shipquarters_pinboard_btn_down_over_65.visible = false;
			shipquarters_pinboard_btn_down_over_66.visible = false;
			shipquarters_pinboard_btn_down_over_67.visible = false;
			shipquarters_pinboard_btn_down_over_68.visible = false;
			shipquarters_pinboard_btn_down_over_69.visible = false;
			shipquarters_pinboard_btn_down_over_70.visible = false;
			shipquarters_pinboard_btn_down_over_71.visible = false;
			shipquarters_pinboard_btn_down_over_72.visible = false;
			shipquarters_pinboard_btn_down_over_73.visible = false;
			shipquarters_pinboard_btn_down_over_74.visible = false;
			shipquarters_pinboard_btn_down_over_75.visible = false;
			shipquarters_pinboard_btn_down_over_76.visible = false;
			shipquarters_pinboard_btn_down_over_77.visible = false;
			shipquarters_pinboard_btn_down_over_78.visible = false;
			shipquarters_pinboard_btn_down_over_79.visible = false;
			shipquarters_pinboard_btn_down_over_80.visible = false;
			shipquarters_pinboard_btn_down_over_81.visible = false;
			shipquarters_pinboard_btn_down_over_82.visible = false;
			shipquarters_pinboard_btn_down_over_83.visible = false;
			shipquarters_pinboard_btn_down_over_84.visible = false;
			shipquarters_pinboard_btn_down_over_85.visible = false;
			shipquarters_pinboard_btn_down_over_86.visible = false;
			shipquarters_pinboard_btn_down_over_87.visible = false;
			shipquarters_pinboard_btn_down_over_88.visible = false;
			shipquarters_pinboard_btn_down_over_89.visible = false;
			shipquarters_pinboard_btn_down_over_90.visible = false;
			shipquarters_pinboard_btn_down_over_91.visible = false;
			shipquarters_pinboard_btn_down_over_92.visible = false;
			shipquarters_pinboard_btn_down_over_93.visible = false;
			shipquarters_pinboard_btn_down_over_94.visible = false;
			shipquarters_pinboard_btn_down_over_95.visible = false;
			shipquarters_pinboard_btn_down_over_96.visible = false;
			shipquarters_pinboard_btn_down_over_97.visible = false;
			shipquarters_pinboard_btn_down_over_98.visible = false;
			shipquarters_pinboard_btn_down_over_99.visible = false;
			shipquarters_pinboard_btn_down_over_100.visible = false;
			shipquarters_pinboard_btn_down_over_101.visible = false;
		});

		shipquarters_game_btn.on("pointerover", () => {
			shipquarters_game_btn_up.visible = false;
			shipquarters_game_btn_down_over.visible = true;
			shipquarters_game_btn_down_over_2.visible = true;
		});

		shipquarters_game_btn.on("pointerout", () => {
			shipquarters_game_btn_up.visible = true;
			shipquarters_game_btn_down_over.visible = false;
			shipquarters_game_btn_down_over_2.visible = false;
		});

		shipquarters_game_btn_2.on("pointerover", () => {
			shipquarters_game_btn_2_up.visible = false;
			shipquarters_game_btn_2_down_over.visible = true;
			shipquarters_game_btn_2_down_over_2.visible = true;
		});

		shipquarters_game_btn_2.on("pointerout", () => {
			shipquarters_game_btn_2_up.visible = true;
			shipquarters_game_btn_2_down_over.visible = false;
			shipquarters_game_btn_2_down_over_2.visible = false;
		});

		shipquarters_game_btn_3.on("pointerover", () => {
			shipquarters_game_btn_3_up.visible = false;
			shipquarters_game_btn_3_down_over.visible = true;
			shipquarters_game_btn_3_down_over_2.visible = true;
		});

		shipquarters_game_btn_3.on("pointerout", () => {
			shipquarters_game_btn_3_up.visible = true;
			shipquarters_game_btn_3_down_over.visible = false;
			shipquarters_game_btn_3_down_over_2.visible = false;
		});

		shipquarters_game_btn_4.on("pointerover", () => {
			shipquarters_game_btn_4_up.visible = false;
			shipquarters_game_btn_4_down_over.visible = true;
			shipquarters_game_btn_4_down_over_2.visible = true;
		});

		shipquarters_game_btn_4.on("pointerout", () => {
			shipquarters_game_btn_4_up.visible = true;
			shipquarters_game_btn_4_down_over.visible = false;
			shipquarters_game_btn_4_down_over_2.visible = false;
		});

		shipquarters_game_btn_5.on("pointerover", () => {
			shipquarters_game_btn_5_up.visible = false;
			shipquarters_game_btn_5_down_over.visible = true;
			shipquarters_game_btn_5_down_over_2.visible = true;
		});

		shipquarters_game_btn_5.on("pointerout", () => {
			shipquarters_game_btn_5_up.visible = true;
			shipquarters_game_btn_5_down_over.visible = false;
			shipquarters_game_btn_5_down_over_2.visible = false;
		});

		shipquarters_game_btn_6.on("pointerover", () => {
			shipquarters_game_btn_6_up.visible = false;
			shipquarters_game_btn_6_down_over.visible = true;
			shipquarters_game_btn_6_down_over_2.visible = true;
		});

		shipquarters_game_btn_6.on("pointerout", () => {
			shipquarters_game_btn_6_up.visible = true;
			shipquarters_game_btn_6_down_over.visible = false;
			shipquarters_game_btn_6_down_over_2.visible = false;
		});

		shipquarters_game_btn_7.on("pointerover", () => {
			shipquarters_game_btn_7_up.visible = false;
			shipquarters_game_btn_7_up_2.visible = false;
			shipquarters_game_btn_7_down_over.visible = true;
			shipquarters_game_btn_7_down_over_2.visible = true;
		});

		shipquarters_game_btn_7.on("pointerout", () => {
			shipquarters_game_btn_7_up.visible = true;
			shipquarters_game_btn_7_up_2.visible = true;
			shipquarters_game_btn_7_down_over.visible = false;
			shipquarters_game_btn_7_down_over_2.visible = false;
		});

		shipquarters_game_btn_8.on("pointerover", () => {
			shipquarters_game_btn_8_up.visible = false;
			shipquarters_game_btn_8_up_2.visible = false;
			shipquarters_game_btn_8_down_over.visible = true;
			shipquarters_game_btn_8_down_over_2.visible = true;
		});

		shipquarters_game_btn_8.on("pointerout", () => {
			shipquarters_game_btn_8_up.visible = true;
			shipquarters_game_btn_8_up_2.visible = true;
			shipquarters_game_btn_8_down_over.visible = false;
			shipquarters_game_btn_8_down_over_2.visible = false;
		});

		shipquarters_photo_btn.on("pointerover", () => {
			shipquarters_background_90.play("shipquarters_background_90_animation_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_2_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_3_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_4_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_5_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_6_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_7_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_8_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_9_play");
			shipquarters_background_90.play("shipquarters_background_90_animation_10_play");
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
