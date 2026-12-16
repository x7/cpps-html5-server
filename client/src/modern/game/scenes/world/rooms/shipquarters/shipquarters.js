import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CLOSEUP_CORKBOARD, SCENE_CLOSEUP_TREASURE_HUNT_HELP, SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { preloadTables } from "../../../../../../shared/game/tables/roomTables.js";
import { onTableClick, onTableTrigger, setupTables } from "../../tables/tableHelper";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipquarters",
			paths: ["assets/world/rooms/shipquarters/shipquarters.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipquarters-hit-triggers",
			paths: ["assets/world/rooms/shipquarters/shipquarters-hit-triggers.json"]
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

		preloadTables(this);
	}

	createContent() {
		// shipquartersBlock
		const shipquartersBlock = this.add.image(0, 0, "shipquarters", "DefineSprite_9");
		shipquartersBlock.setOrigin(0, 0);
		shipquartersBlock.visible = false;

		// shipquartersBackground10
		const shipquartersBackground10 = this.add.image(-0.6, 509, "shipquarters", "Shape_10");
		shipquartersBackground10.setOrigin(0, 0);

		// shipquartersBackground11
		const shipquartersBackground11 = this.add.image(1330.7, 715.7, "shipquarters", "Shape_11");
		shipquartersBackground11.setOrigin(0, 0);

		// shipquartersBackground11Part2
		const shipquartersBackground11Part2 = this.add.image(1323.2, 719.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part2.setOrigin(0, 0);

		// shipquartersBackground11Part3
		const shipquartersBackground11Part3 = this.add.image(1315.2, 723.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part3.setOrigin(0, 0);

		// shipquartersBackground11Part4
		const shipquartersBackground11Part4 = this.add.image(1307.7, 727.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part4.setOrigin(0, 0);

		// shipquartersBackground11Part5
		const shipquartersBackground11Part5 = this.add.image(1301.7, 732.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part5.setOrigin(0, 0);

		// shipquartersBackground11Part6
		const shipquartersBackground11Part6 = this.add.image(1293.7, 737.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part6.setOrigin(0, 0);

		// shipquartersBackground11Part7
		const shipquartersBackground11Part7 = this.add.image(1285.2, 742.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part7.setOrigin(0, 0);

		// shipquartersBackground11Part8
		const shipquartersBackground11Part8 = this.add.image(1277.2, 747.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part8.setOrigin(0, 0);

		// shipquartersBackground11Part9
		const shipquartersBackground11Part9 = this.add.image(1270.7, 751.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part9.setOrigin(0, 0);

		// shipquartersBackground11Part10
		const shipquartersBackground11Part10 = this.add.image(1262.7, 754.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part10.setOrigin(0, 0);

		// shipquartersBackground11Part11
		const shipquartersBackground11Part11 = this.add.image(1254.7, 759.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part11.setOrigin(0, 0);

		// shipquartersBackground11Part12
		const shipquartersBackground11Part12 = this.add.image(1246.2, 763.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part12.setOrigin(0, 0);

		// shipquartersBackground11Part13
		const shipquartersBackground11Part13 = this.add.image(1238.2, 767.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part13.setOrigin(0, 0);

		// shipquartersBackground11Part14
		const shipquartersBackground11Part14 = this.add.image(1230.7, 771.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part14.setOrigin(0, 0);

		// shipquartersBackground11Part15
		const shipquartersBackground11Part15 = this.add.image(1222.7, 775.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part15.setOrigin(0, 0);

		// shipquartersBackground11Part16
		const shipquartersBackground11Part16 = this.add.image(1213.7, 779.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part16.setOrigin(0, 0);

		// shipquartersBackground11Part17
		const shipquartersBackground11Part17 = this.add.image(1206.2, 783.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part17.setOrigin(0, 0);

		// shipquartersBackground11Part18
		const shipquartersBackground11Part18 = this.add.image(1198.2, 786.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part18.setOrigin(0, 0);

		// shipquartersBackground11Part19
		const shipquartersBackground11Part19 = this.add.image(1190.2, 790.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part19.setOrigin(0, 0);

		// shipquartersBackground11Part20
		const shipquartersBackground11Part20 = this.add.image(1182.7, 794.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part20.setOrigin(0, 0);

		// shipquartersBackground11Part21
		const shipquartersBackground11Part21 = this.add.image(1174.7, 798.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part21.setOrigin(0, 0);

		// shipquartersBackground11Part22
		const shipquartersBackground11Part22 = this.add.image(1166.7, 803.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part22.setOrigin(0, 0);

		// shipquartersBackground11Part23
		const shipquartersBackground11Part23 = this.add.image(1159.7, 807.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part23.setOrigin(0, 0);

		// shipquartersBackground11Part24
		const shipquartersBackground11Part24 = this.add.image(1151.2, 811.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part24.setOrigin(0, 0);

		// shipquartersBackground11Part25
		const shipquartersBackground11Part25 = this.add.image(1143.2, 815.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part25.setOrigin(0, 0);

		// shipquartersBackground11Part26
		const shipquartersBackground11Part26 = this.add.image(1135.7, 819.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part26.setOrigin(0, 0);

		// shipquartersBackground11Part27
		const shipquartersBackground11Part27 = this.add.image(1127.7, 822.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part27.setOrigin(0, 0);

		// shipquartersBackground11Part28
		const shipquartersBackground11Part28 = this.add.image(1120.2, 827.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part28.setOrigin(0, 0);

		// shipquartersBackground11Part29
		const shipquartersBackground11Part29 = this.add.image(1111.7, 830.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part29.setOrigin(0, 0);

		// shipquartersBackground11Part30
		const shipquartersBackground11Part30 = this.add.image(1104.7, 835.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part30.setOrigin(0, 0);

		// shipquartersBackground11Part31
		const shipquartersBackground11Part31 = this.add.image(1096.2, 838.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part31.setOrigin(0, 0);

		// shipquartersBackground11Part32
		const shipquartersBackground11Part32 = this.add.image(1088.7, 841.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part32.setOrigin(0, 0);

		// shipquartersBackground11Part33
		const shipquartersBackground11Part33 = this.add.image(1082.7, 846.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part33.setOrigin(0, 0);

		// shipquartersBackground11Part34
		const shipquartersBackground11Part34 = this.add.image(1074.7, 850.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part34.setOrigin(0, 0);

		// shipquartersBackground11Part35
		const shipquartersBackground11Part35 = this.add.image(1068.2, 853.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part35.setOrigin(0, 0);

		// shipquartersBackground11Part36
		const shipquartersBackground11Part36 = this.add.image(1060.2, 858.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part36.setOrigin(0, 0);

		// shipquartersBackground11Part37
		const shipquartersBackground11Part37 = this.add.image(1052.7, 862.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part37.setOrigin(0, 0);

		// shipquartersBackground11Part38
		const shipquartersBackground11Part38 = this.add.image(1044.7, 866.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part38.setOrigin(0, 0);

		// shipquartersBackground11Part39
		const shipquartersBackground11Part39 = this.add.image(1036.7, 870.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part39.setOrigin(0, 0);

		// shipquartersBackground11Part40
		const shipquartersBackground11Part40 = this.add.image(1028.7, 874.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part40.setOrigin(0, 0);

		// shipquartersBackground11Part41
		const shipquartersBackground11Part41 = this.add.image(1020.7, 879.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part41.setOrigin(0, 0);

		// shipquartersBackground11Part42
		const shipquartersBackground11Part42 = this.add.image(1012.7, 883.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part42.setOrigin(0, 0);

		// shipquartersBackground11Part43
		const shipquartersBackground11Part43 = this.add.image(1005.7, 888.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part43.setOrigin(0, 0);

		// shipquartersBackground11Part44
		const shipquartersBackground11Part44 = this.add.image(998.7, 892.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part44.setOrigin(0, 0);

		// shipquartersBackground11Part45
		const shipquartersBackground11Part45 = this.add.image(990.7, 896.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part45.setOrigin(0, 0);

		// shipquartersBackground11Part46
		const shipquartersBackground11Part46 = this.add.image(982.7, 900.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part46.setOrigin(0, 0);

		// shipquartersBackground11Part47
		const shipquartersBackground11Part47 = this.add.image(974.7, 905.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part47.setOrigin(0, 0);

		// shipquartersBackground11Part48
		const shipquartersBackground11Part48 = this.add.image(967.2, 909.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part48.setOrigin(0, 0);

		// shipquartersBackground11Part49
		const shipquartersBackground11Part49 = this.add.image(959.2, 913.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part49.setOrigin(0, 0);

		// shipquartersBackground11Part50
		const shipquartersBackground11Part50 = this.add.image(951.2, 917.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part50.setOrigin(0, 0);

		// shipquartersBackground11Part51
		const shipquartersBackground11Part51 = this.add.image(943.7, 921.7, "shipquarters", "Shape_11");
		shipquartersBackground11Part51.setOrigin(0, 0);

		// shipquartersBackground11Part52
		const shipquartersBackground11Part52 = this.add.image(936.7, 926.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part52.setOrigin(0, 0);

		// shipquartersBackground11Part53
		const shipquartersBackground11Part53 = this.add.image(929.2, 930.2, "shipquarters", "Shape_11");
		shipquartersBackground11Part53.setOrigin(0, 0);

		// shipquartersBackground12
		const shipquartersBackground12 = this.add.image(896.2, 723.5, "shipquarters", "Shape_12");
		shipquartersBackground12.setOrigin(0, 0);

		// shipquartersBackground13
		const shipquartersBackground13 = this.add.image(677.5, 594.1, "shipquarters", "Shape_13");
		shipquartersBackground13.setOrigin(0, 0);

		// shipquartersBackground14
		const shipquartersBackground14 = this.add.image(930.6, 675.9, "shipquarters", "Shape_14");
		shipquartersBackground14.setOrigin(0, 0);

		// shipquartersBackground14Part2
		const shipquartersBackground14Part2 = this.add.image(923.6, 680.9, "shipquarters", "Shape_14");
		shipquartersBackground14Part2.setOrigin(0, 0);

		// shipquartersBackground14Part3
		const shipquartersBackground14Part3 = this.add.image(913.1, 677.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part3.setOrigin(0, 0);

		// shipquartersBackground14Part4
		const shipquartersBackground14Part4 = this.add.image(905.1, 680.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part4.setOrigin(0, 0);

		// shipquartersBackground14Part5
		const shipquartersBackground14Part5 = this.add.image(900.6, 683.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part5.setOrigin(0, 0);

		// shipquartersBackground14Part6
		const shipquartersBackground14Part6 = this.add.image(895.6, 686.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part6.setOrigin(0, 0);

		// shipquartersBackground14Part7
		const shipquartersBackground14Part7 = this.add.image(953.1, 670.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part7.setOrigin(0, 0);

		// shipquartersBackground14Part8
		const shipquartersBackground14Part8 = this.add.image(1002.1, 658.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part8.setOrigin(0, 0);

		// shipquartersBackground15
		const shipquartersBackground15 = this.add.image(997.3, 668.6, "shipquarters", "Shape_15");
		shipquartersBackground15.setOrigin(0, 0);

		// shipquartersBackground15Part2
		const shipquartersBackground15Part2 = this.add.image(1015.3, 661.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part2.setOrigin(0, 0);

		// shipquartersBackground15Part3
		const shipquartersBackground15Part3 = this.add.image(984.8, 671.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part3.setOrigin(0, 0);

		// shipquartersBackground15Part4
		const shipquartersBackground15Part4 = this.add.image(961.8, 675.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part4.setOrigin(0, 0);

		// shipquartersBackground15Part5
		const shipquartersBackground15Part5 = this.add.image(914.3, 692.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part5.setOrigin(0, 0);

		// shipquartersBackground15Part6
		const shipquartersBackground15Part6 = this.add.image(906.8, 694.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part6.setOrigin(0, 0);

		// shipquartersBackground14Part9
		const shipquartersBackground14Part9 = this.add.image(901.6, 698.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part9.setOrigin(0, 0);

		// shipquartersBackground14Part10
		const shipquartersBackground14Part10 = this.add.image(941.6, 668.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part10.setOrigin(0, 0);

		// shipquartersBackground14Part11
		const shipquartersBackground14Part11 = this.add.image(970.1, 672.9, "shipquarters", "Shape_14");
		shipquartersBackground14Part11.setOrigin(0, 0);

		// shipquartersBackground14Part12
		const shipquartersBackground14Part12 = this.add.image(957.6, 663.9, "shipquarters", "Shape_14");
		shipquartersBackground14Part12.setOrigin(0, 0);

		// shipquartersBackground14Part13
		const shipquartersBackground14Part13 = this.add.image(968.1, 660.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part13.setOrigin(0, 0);

		// shipquartersBackground14Part14
		const shipquartersBackground14Part14 = this.add.image(971.6, 661.9, "shipquarters", "Shape_14");
		shipquartersBackground14Part14.setOrigin(0, 0);

		// shipquartersBackground14Part15
		const shipquartersBackground14Part15 = this.add.image(937.1, 673.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part15.setOrigin(0, 0);

		// shipquartersBackground14Part16
		const shipquartersBackground14Part16 = this.add.image(940.1, 675.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part16.setOrigin(0, 0);

		// shipquartersBackground14Part17
		const shipquartersBackground14Part17 = this.add.image(943.1, 677.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part17.setOrigin(0, 0);

		// shipquartersBackground14Part18
		const shipquartersBackground14Part18 = this.add.image(946.6, 672.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part18.setOrigin(0, 0);

		// shipquartersBackground14Part19
		const shipquartersBackground14Part19 = this.add.image(949.1, 674.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part19.setOrigin(0, 0);

		// shipquartersBackground14Part20
		const shipquartersBackground14Part20 = this.add.image(952.6, 675.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part20.setOrigin(0, 0);

		// shipquartersBackground14Part21
		const shipquartersBackground14Part21 = this.add.image(1024.8, 726.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part21.setOrigin(0, 0);

		// shipquartersBackground14Part22
		const shipquartersBackground14Part22 = this.add.image(995.3, 744.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part22.setOrigin(0, 0);

		// shipquartersBackground14Part23
		const shipquartersBackground14Part23 = this.add.image(988.3, 756.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part23.setOrigin(0, 0);

		// shipquartersBackground14Part24
		const shipquartersBackground14Part24 = this.add.image(908.8, 795.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part24.setOrigin(0, 0);

		// shipquartersBackground14Part25
		const shipquartersBackground14Part25 = this.add.image(923.3, 800.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part25.setOrigin(0, 0);

		// shipquartersBackground14Part26
		const shipquartersBackground14Part26 = this.add.image(929.8, 801.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part26.setOrigin(0, 0);

		// shipquartersBackground14Part27
		const shipquartersBackground14Part27 = this.add.image(936.8, 799.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part27.setOrigin(0, 0);

		// shipquartersBackground14Part28
		const shipquartersBackground14Part28 = this.add.image(956.3, 781.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part28.setOrigin(0, 0);

		// shipquartersBackground14Part29
		const shipquartersBackground14Part29 = this.add.image(963.8, 794.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part29.setOrigin(0, 0);

		// shipquartersBackground14Part30
		const shipquartersBackground14Part30 = this.add.image(957.8, 794.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part30.setOrigin(0, 0);

		// shipquartersBackground14Part31
		const shipquartersBackground14Part31 = this.add.image(933.3, 806.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part31.setOrigin(0, 0);

		// shipquartersBackground14Part32
		const shipquartersBackground14Part32 = this.add.image(949.3, 802.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part32.setOrigin(0, 0);

		// shipquartersBackground14Part33
		const shipquartersBackground14Part33 = this.add.image(971.3, 778.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part33.setOrigin(0, 0);

		// shipquartersBackground14Part34
		const shipquartersBackground14Part34 = this.add.image(981.8, 781.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part34.setOrigin(0, 0);

		// shipquartersBackground14Part35
		const shipquartersBackground14Part35 = this.add.image(987.3, 775.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part35.setOrigin(0, 0);

		// shipquartersBackground14Part36
		const shipquartersBackground14Part36 = this.add.image(993.3, 785.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part36.setOrigin(0, 0);

		// shipquartersBackground14Part37
		const shipquartersBackground14Part37 = this.add.image(1011.3, 777.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part37.setOrigin(0, 0);

		// shipquartersBackground14Part38
		const shipquartersBackground14Part38 = this.add.image(1011.8, 754.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part38.setOrigin(0, 0);

		// shipquartersBackground14Part39
		const shipquartersBackground14Part39 = this.add.image(1053.3, 735.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part39.setOrigin(0, 0);

		// shipquartersBackground14Part40
		const shipquartersBackground14Part40 = this.add.image(1076.8, 740.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part40.setOrigin(0, 0);

		// shipquartersBackground14Part41
		const shipquartersBackground14Part41 = this.add.image(1078.8, 733.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part41.setOrigin(0, 0);

		// shipquartersBackground14Part42
		const shipquartersBackground14Part42 = this.add.image(965.3, 801.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part42.setOrigin(0, 0);

		// shipquartersBackground14Part43
		const shipquartersBackground14Part43 = this.add.image(943.8, 787.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part43.setOrigin(0, 0);

		// shipquartersBackground14Part44
		const shipquartersBackground14Part44 = this.add.image(891.8, 797.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part44.setOrigin(0, 0);

		// shipquartersBackground14Part45
		const shipquartersBackground14Part45 = this.add.image(878.3, 804.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part45.setOrigin(0, 0);

		// shipquartersBackground14Part46
		const shipquartersBackground14Part46 = this.add.image(846.3, 792.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part46.setOrigin(0, 0);

		// shipquartersBackground15Part7
		const shipquartersBackground15Part7 = this.add.image(1028.8, 754.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part7.setOrigin(0, 0);

		// shipquartersBackground15Part8
		const shipquartersBackground15Part8 = this.add.image(1042.3, 732.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part8.setOrigin(0, 0);

		// shipquartersBackground15Part9
		const shipquartersBackground15Part9 = this.add.image(1050.3, 752.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part9.setOrigin(0, 0);

		// shipquartersBackground15Part10
		const shipquartersBackground15Part10 = this.add.image(1069.3, 733.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part10.setOrigin(0, 0);

		// shipquartersBackground15Part11
		const shipquartersBackground15Part11 = this.add.image(1056.3, 721.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part11.setOrigin(0, 0);

		// shipquartersBackground15Part12
		const shipquartersBackground15Part12 = this.add.image(1072.8, 708.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part12.setOrigin(0, 0);

		// shipquartersBackground15Part13
		const shipquartersBackground15Part13 = this.add.image(1083.3, 691.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part13.setOrigin(0, 0);

		// shipquartersBackground15Part14
		const shipquartersBackground15Part14 = this.add.image(995.8, 755.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part14.setOrigin(0, 0);

		// shipquartersBackground15Part15
		const shipquartersBackground15Part15 = this.add.image(973.3, 761.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part15.setOrigin(0, 0);

		// shipquartersBackground15Part16
		const shipquartersBackground15Part16 = this.add.image(1021.3, 777.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part16.setOrigin(0, 0);

		// shipquartersBackground15Part17
		const shipquartersBackground15Part17 = this.add.image(996.8, 779.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part17.setOrigin(0, 0);

		// shipquartersBackground15Part18
		const shipquartersBackground15Part18 = this.add.image(975.8, 789.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part18.setOrigin(0, 0);

		// shipquartersBackground15Part19
		const shipquartersBackground15Part19 = this.add.image(972.8, 796.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part19.setOrigin(0, 0);

		// shipquartersBackground15Part20
		const shipquartersBackground15Part20 = this.add.image(987.3, 791.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part20.setOrigin(0, 0);

		// shipquartersBackground15Part21
		const shipquartersBackground15Part21 = this.add.image(939.8, 791.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part21.setOrigin(0, 0);

		// shipquartersBackground15Part22
		const shipquartersBackground15Part22 = this.add.image(901.3, 791.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part22.setOrigin(0, 0);

		// shipquartersBackground15Part23
		const shipquartersBackground15Part23 = this.add.image(880.8, 796.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part23.setOrigin(0, 0);

		// shipquartersBackground15Part24
		const shipquartersBackground15Part24 = this.add.image(870.8, 808.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part24.setOrigin(0, 0);

		// shipquartersBackground15Part25
		const shipquartersBackground15Part25 = this.add.image(820.3, 790.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part25.setOrigin(0, 0);

		// shipquartersBackground15Part26
		const shipquartersBackground15Part26 = this.add.image(860.3, 792.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part26.setOrigin(0, 0);

		// shipquartersBackground15Part27
		const shipquartersBackground15Part27 = this.add.image(860.8, 799.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part27.setOrigin(0, 0);

		// shipquartersBackground15Part28
		const shipquartersBackground15Part28 = this.add.image(849.8, 799.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part28.setOrigin(0, 0);

		// shipquartersBackground14Part47
		const shipquartersBackground14Part47 = this.add.image(1045.3, 764.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part47.setOrigin(0, 0);

		// shipquartersBackground14Part48
		const shipquartersBackground14Part48 = this.add.image(1055.3, 759.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part48.setOrigin(0, 0);

		// shipquartersBackground14Part49
		const shipquartersBackground14Part49 = this.add.image(961.3, 763.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part49.setOrigin(0, 0);

		// shipquartersBackground14Part50
		const shipquartersBackground14Part50 = this.add.image(898.8, 798.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part50.setOrigin(0, 0);

		// shipquartersBackground14Part51
		const shipquartersBackground14Part51 = this.add.image(901.3, 800.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part51.setOrigin(0, 0);

		// shipquartersBackground14Part52
		const shipquartersBackground14Part52 = this.add.image(903.3, 801.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part52.setOrigin(0, 0);

		// shipquartersBackground14Part53
		const shipquartersBackground14Part53 = this.add.image(1100.8, 668.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part53.setOrigin(0, 0);

		// shipquartersBackground14Part54
		const shipquartersBackground14Part54 = this.add.image(1097.8, 682.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part54.setOrigin(0, 0);

		// shipquartersBackground14Part55
		const shipquartersBackground14Part55 = this.add.image(1131.3, 692.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part55.setOrigin(0, 0);

		// shipquartersBackground14Part56
		const shipquartersBackground14Part56 = this.add.image(1129.3, 719.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part56.setOrigin(0, 0);

		// shipquartersBackground14Part57
		const shipquartersBackground14Part57 = this.add.image(1114.8, 717.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part57.setOrigin(0, 0);

		// shipquartersBackground14Part58
		const shipquartersBackground14Part58 = this.add.image(1106.8, 716.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part58.setOrigin(0, 0);

		// shipquartersBackground14Part59
		const shipquartersBackground14Part59 = this.add.image(1116.3, 745.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part59.setOrigin(0, 0);

		// shipquartersBackground14Part60
		const shipquartersBackground14Part60 = this.add.image(1124.3, 757.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part60.setOrigin(0, 0);

		// shipquartersBackground14Part61
		const shipquartersBackground14Part61 = this.add.image(1112.8, 761.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part61.setOrigin(0, 0);

		// shipquartersBackground14Part62
		const shipquartersBackground14Part62 = this.add.image(1103.8, 720.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part62.setOrigin(0, 0);

		// shipquartersBackground14Part63
		const shipquartersBackground14Part63 = this.add.image(1084.8, 793.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part63.setOrigin(0, 0);

		// shipquartersBackground14Part64
		const shipquartersBackground14Part64 = this.add.image(1080.3, 797.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part64.setOrigin(0, 0);

		// shipquartersBackground14Part65
		const shipquartersBackground14Part65 = this.add.image(1070.3, 804.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part65.setOrigin(0, 0);

		// shipquartersBackground14Part66
		const shipquartersBackground14Part66 = this.add.image(1068.8, 798.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part66.setOrigin(0, 0);

		// shipquartersBackground14Part67
		const shipquartersBackground14Part67 = this.add.image(1049.3, 781.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part67.setOrigin(0, 0);

		// shipquartersBackground14Part68
		const shipquartersBackground14Part68 = this.add.image(1028.8, 785.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part68.setOrigin(0, 0);

		// shipquartersBackground14Part69
		const shipquartersBackground14Part69 = this.add.image(1028.8, 793.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part69.setOrigin(0, 0);

		// shipquartersBackground14Part70
		const shipquartersBackground14Part70 = this.add.image(1019.3, 792.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part70.setOrigin(0, 0);

		// shipquartersBackground14Part71
		const shipquartersBackground14Part71 = this.add.image(1009.3, 794.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part71.setOrigin(0, 0);

		// shipquartersBackground14Part72
		const shipquartersBackground14Part72 = this.add.image(1012.8, 821.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part72.setOrigin(0, 0);

		// shipquartersBackground14Part73
		const shipquartersBackground14Part73 = this.add.image(1001.8, 822.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part73.setOrigin(0, 0);

		// shipquartersBackground14Part74
		const shipquartersBackground14Part74 = this.add.image(996.8, 812.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part74.setOrigin(0, 0);

		// shipquartersBackground14Part75
		const shipquartersBackground14Part75 = this.add.image(992.3, 823.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part75.setOrigin(0, 0);

		// shipquartersBackground14Part76
		const shipquartersBackground14Part76 = this.add.image(956.3, 823.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part76.setOrigin(0, 0);

		// shipquartersBackground14Part77
		const shipquartersBackground14Part77 = this.add.image(954.3, 832.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part77.setOrigin(0, 0);

		// shipquartersBackground14Part78
		const shipquartersBackground14Part78 = this.add.image(936.3, 836.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part78.setOrigin(0, 0);

		// shipquartersBackground14Part79
		const shipquartersBackground14Part79 = this.add.image(939.8, 825.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part79.setOrigin(0, 0);

		// shipquartersBackground14Part80
		const shipquartersBackground14Part80 = this.add.image(927.3, 828.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part80.setOrigin(0, 0);

		// shipquartersBackground14Part81
		const shipquartersBackground14Part81 = this.add.image(921.8, 836.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part81.setOrigin(0, 0);

		// shipquartersBackground14Part82
		const shipquartersBackground14Part82 = this.add.image(912.3, 829.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part82.setOrigin(0, 0);

		// shipquartersBackground14Part83
		const shipquartersBackground14Part83 = this.add.image(902.8, 828.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part83.setOrigin(0, 0);

		// shipquartersBackground14Part84
		const shipquartersBackground14Part84 = this.add.image(846.3, 830.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part84.setOrigin(0, 0);

		// shipquartersBackground14Part85
		const shipquartersBackground14Part85 = this.add.image(851.3, 822.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part85.setOrigin(0, 0);

		// shipquartersBackground14Part86
		const shipquartersBackground14Part86 = this.add.image(822.8, 826.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part86.setOrigin(0, 0);

		// shipquartersBackground14Part87
		const shipquartersBackground14Part87 = this.add.image(820.3, 816.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part87.setOrigin(0, 0);

		// shipquartersBackground14Part88
		const shipquartersBackground14Part88 = this.add.image(803.3, 808.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part88.setOrigin(0, 0);

		// shipquartersBackground14Part89
		const shipquartersBackground14Part89 = this.add.image(778.3, 806.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part89.setOrigin(0, 0);

		// shipquartersBackground15Part29
		const shipquartersBackground15Part29 = this.add.image(1129.3, 726.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part29.setOrigin(0, 0);

		// shipquartersBackground15Part30
		const shipquartersBackground15Part30 = this.add.image(1111.8, 696.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part30.setOrigin(0, 0);

		// shipquartersBackground15Part31
		const shipquartersBackground15Part31 = this.add.image(1104.3, 685.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part31.setOrigin(0, 0);

		// shipquartersBackground15Part32
		const shipquartersBackground15Part32 = this.add.image(1100.3, 692.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part32.setOrigin(0, 0);

		// shipquartersBackground15Part33
		const shipquartersBackground15Part33 = this.add.image(1128.8, 668.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part33.setOrigin(0, 0);

		// shipquartersBackground15Part34
		const shipquartersBackground15Part34 = this.add.image(1106.8, 706.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part34.setOrigin(0, 0);

		// shipquartersBackground15Part35
		const shipquartersBackground15Part35 = this.add.image(1098.3, 733.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part35.setOrigin(0, 0);

		// shipquartersBackground15Part36
		const shipquartersBackground15Part36 = this.add.image(1093.3, 745.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part36.setOrigin(0, 0);

		// shipquartersBackground15Part37
		const shipquartersBackground15Part37 = this.add.image(1108.8, 751.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part37.setOrigin(0, 0);

		// shipquartersBackground15Part38
		const shipquartersBackground15Part38 = this.add.image(1083.8, 752.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part38.setOrigin(0, 0);

		// shipquartersBackground15Part39
		const shipquartersBackground15Part39 = this.add.image(1097.8, 770.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part39.setOrigin(0, 0);

		// shipquartersBackground15Part40
		const shipquartersBackground15Part40 = this.add.image(1092.8, 783.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part40.setOrigin(0, 0);

		// shipquartersBackground15Part41
		const shipquartersBackground15Part41 = this.add.image(1077.8, 789.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part41.setOrigin(0, 0);

		// shipquartersBackground15Part42
		const shipquartersBackground15Part42 = this.add.image(1057.8, 777.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part42.setOrigin(0, 0);

		// shipquartersBackground15Part43
		const shipquartersBackground15Part43 = this.add.image(1046.8, 795.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part43.setOrigin(0, 0);

		// shipquartersBackground15Part44
		const shipquartersBackground15Part44 = this.add.image(1054.3, 803.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part44.setOrigin(0, 0);

		// shipquartersBackground15Part45
		const shipquartersBackground15Part45 = this.add.image(1026.3, 814.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part45.setOrigin(0, 0);

		// shipquartersBackground15Part46
		const shipquartersBackground15Part46 = this.add.image(977.3, 814.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part46.setOrigin(0, 0);

		// shipquartersBackground15Part47
		const shipquartersBackground15Part47 = this.add.image(965.3, 827.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part47.setOrigin(0, 0);

		// shipquartersBackground15Part48
		const shipquartersBackground15Part48 = this.add.image(883.3, 833.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part48.setOrigin(0, 0);

		// shipquartersBackground15Part49
		const shipquartersBackground15Part49 = this.add.image(868.8, 828.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part49.setOrigin(0, 0);

		// shipquartersBackground15Part50
		const shipquartersBackground15Part50 = this.add.image(840.8, 838.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part50.setOrigin(0, 0);

		// shipquartersBackground15Part51
		const shipquartersBackground15Part51 = this.add.image(807.8, 826.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part51.setOrigin(0, 0);

		// shipquartersBackground14Part90
		const shipquartersBackground14Part90 = this.add.image(856.3, 835.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part90.setOrigin(0, 0);

		// shipquartersBackground14Part91
		const shipquartersBackground14Part91 = this.add.image(869.8, 841.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part91.setOrigin(0, 0);

		// shipquartersBackground14Part92
		const shipquartersBackground14Part92 = this.add.image(872.8, 842.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part92.setOrigin(0, 0);

		// shipquartersBackground14Part93
		const shipquartersBackground14Part93 = this.add.image(875.3, 844.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part93.setOrigin(0, 0);

		// shipquartersBackground14Part94
		const shipquartersBackground14Part94 = this.add.image(878.3, 845.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part94.setOrigin(0, 0);

		// shipquartersBackground14Part95
		const shipquartersBackground14Part95 = this.add.image(1054.3, 773.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part95.setOrigin(0, 0);

		// shipquartersBackground14Part96
		const shipquartersBackground14Part96 = this.add.image(1057.8, 772.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part96.setOrigin(0, 0);

		// shipquartersBackground14Part97
		const shipquartersBackground14Part97 = this.add.image(1061.3, 772.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part97.setOrigin(0, 0);

		// shipquartersBackground14Part98
		const shipquartersBackground14Part98 = this.add.image(1064.8, 773.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part98.setOrigin(0, 0);

		// shipquartersBackground14Part99
		const shipquartersBackground14Part99 = this.add.image(821.8, 686.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part99.setOrigin(0, 0);

		// shipquartersBackground14Part100
		const shipquartersBackground14Part100 = this.add.image(816.8, 696.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part100.setOrigin(0, 0);

		// shipquartersBackground14Part101
		const shipquartersBackground14Part101 = this.add.image(806.8, 691.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part101.setOrigin(0, 0);

		// shipquartersBackground14Part102
		const shipquartersBackground14Part102 = this.add.image(791.8, 701.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part102.setOrigin(0, 0);

		// shipquartersBackground14Part103
		const shipquartersBackground14Part103 = this.add.image(786.8, 721.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part103.setOrigin(0, 0);

		// shipquartersBackground16
		const shipquartersBackground16 = this.add.image(258.4, 774.2624, "shipquarters", "Shape_16");
		shipquartersBackground16.setOrigin(0, 0);
		shipquartersBackground16.scaleX = 0.9993;
		shipquartersBackground16.scaleY = 0.9993;
		shipquartersBackground16.angle = 9.7744;

		// shipquartersBackground16Part2
		const shipquartersBackground16Part2 = this.add.image(262.9204, 777.1295, "shipquarters", "Shape_16");
		shipquartersBackground16Part2.setOrigin(0, 0);
		shipquartersBackground16Part2.scaleX = 0.9992;
		shipquartersBackground16Part2.scaleY = 0.9992;
		shipquartersBackground16Part2.angle = 6.0124;

		// shipquartersBackground16Part3
		const shipquartersBackground16Part3 = this.add.image(267.1352, 780.2073, "shipquarters", "Shape_16");
		shipquartersBackground16Part3.setOrigin(0, 0);
		shipquartersBackground16Part3.scaleX = 0.9991;
		shipquartersBackground16Part3.scaleY = 0.9991;
		shipquartersBackground16Part3.angle = -2.3433;

		// shipquartersBackground16Part4
		const shipquartersBackground16Part4 = this.add.image(274.7917, 781.9373, "shipquarters", "Shape_16");
		shipquartersBackground16Part4.setOrigin(0, 0);
		shipquartersBackground16Part4.scaleX = 0.999;
		shipquartersBackground16Part4.scaleY = 0.999;
		shipquartersBackground16Part4.angle = -1.0739;

		// shipquartersBackground16Part5
		const shipquartersBackground16Part5 = this.add.image(281.8525, 784.074, "shipquarters", "Shape_16");
		shipquartersBackground16Part5.setOrigin(0, 0);
		shipquartersBackground16Part5.scaleX = 0.9989;
		shipquartersBackground16Part5.scaleY = 0.9989;
		shipquartersBackground16Part5.angle = 0.1891;

		// shipquartersBackground16Part6
		const shipquartersBackground16Part6 = this.add.image(290.2812, 786.066, "shipquarters", "Shape_16");
		shipquartersBackground16Part6.setOrigin(0, 0);
		shipquartersBackground16Part6.scaleX = 0.9988;
		shipquartersBackground16Part6.scaleY = 0.9988;
		shipquartersBackground16Part6.angle = 2.2064;

		// shipquartersBackground16Part7
		const shipquartersBackground16Part7 = this.add.image(299.0325, 787.9808, "shipquarters", "Shape_16");
		shipquartersBackground16Part7.setOrigin(0, 0);
		shipquartersBackground16Part7.scaleX = 0.9986;
		shipquartersBackground16Part7.scaleY = 0.9986;
		shipquartersBackground16Part7.angle = 4.7101;

		// shipquartersBackground16Part8
		const shipquartersBackground16Part8 = this.add.image(307.0325, 790.7808, "shipquarters", "Shape_16");
		shipquartersBackground16Part8.setOrigin(0, 0);
		shipquartersBackground16Part8.scaleX = 0.9986;
		shipquartersBackground16Part8.scaleY = 0.9986;
		shipquartersBackground16Part8.angle = 4.7101;

		// shipquartersBackground16Part9
		const shipquartersBackground16Part9 = this.add.image(315.889, 793.2101, "shipquarters", "Shape_16");
		shipquartersBackground16Part9.setOrigin(0, 0);
		shipquartersBackground16Part9.scaleX = 0.9985;
		shipquartersBackground16Part9.scaleY = 0.9985;
		shipquartersBackground16Part9.angle = 6.7154;

		// shipquartersBackground16Part10
		const shipquartersBackground16Part10 = this.add.image(325.089, 796.4101, "shipquarters", "Shape_16");
		shipquartersBackground16Part10.setOrigin(0, 0);
		shipquartersBackground16Part10.scaleX = 0.9985;
		shipquartersBackground16Part10.scaleY = 0.9985;
		shipquartersBackground16Part10.angle = 6.7154;

		// shipquartersBackground16Part11
		const shipquartersBackground16Part11 = this.add.image(332.289, 799.2101, "shipquarters", "Shape_16");
		shipquartersBackground16Part11.setOrigin(0, 0);
		shipquartersBackground16Part11.scaleX = 0.9985;
		shipquartersBackground16Part11.scaleY = 0.9985;
		shipquartersBackground16Part11.angle = 6.7154;

		// shipquartersBackground16Part12
		const shipquartersBackground16Part12 = this.add.image(340.089, 801.2101, "shipquarters", "Shape_16");
		shipquartersBackground16Part12.setOrigin(0, 0);
		shipquartersBackground16Part12.scaleX = 0.9985;
		shipquartersBackground16Part12.scaleY = 0.9985;
		shipquartersBackground16Part12.angle = 6.7154;

		// shipquartersBackground16Part13
		const shipquartersBackground16Part13 = this.add.image(346.689, 803.4101, "shipquarters", "Shape_16");
		shipquartersBackground16Part13.setOrigin(0, 0);
		shipquartersBackground16Part13.scaleX = 0.9985;
		shipquartersBackground16Part13.scaleY = 0.9985;
		shipquartersBackground16Part13.angle = 6.7154;

		// shipquartersBackground16Part14
		const shipquartersBackground16Part14 = this.add.image(355.289, 806.2101, "shipquarters", "Shape_16");
		shipquartersBackground16Part14.setOrigin(0, 0);
		shipquartersBackground16Part14.scaleX = 0.9985;
		shipquartersBackground16Part14.scaleY = 0.9985;
		shipquartersBackground16Part14.angle = 6.7154;

		// shipquartersBackground16Part15
		const shipquartersBackground16Part15 = this.add.image(362.7942, 808.8499, "shipquarters", "Shape_16");
		shipquartersBackground16Part15.setOrigin(0, 0);
		shipquartersBackground16Part15.scaleX = 0.9984;
		shipquartersBackground16Part15.scaleY = 0.9984;
		shipquartersBackground16Part15.angle = 5.4197;

		// shipquartersBackground16Part16
		const shipquartersBackground16Part16 = this.add.image(368.8788, 811.3469, "shipquarters", "Shape_16");
		shipquartersBackground16Part16.setOrigin(0, 0);
		shipquartersBackground16Part16.scaleX = 0.9984;
		shipquartersBackground16Part16.scaleY = 0.9984;
		shipquartersBackground16Part16.angle = 4.9054;

		// shipquartersBackground16Part17
		const shipquartersBackground16Part17 = this.add.image(375.4788, 813.1469, "shipquarters", "Shape_16");
		shipquartersBackground16Part17.setOrigin(0, 0);
		shipquartersBackground16Part17.scaleX = 0.9984;
		shipquartersBackground16Part17.scaleY = 0.9984;
		shipquartersBackground16Part17.angle = 4.9054;

		// shipquartersBackground16Part18
		const shipquartersBackground16Part18 = this.add.image(382.8788, 815.9469, "shipquarters", "Shape_16");
		shipquartersBackground16Part18.setOrigin(0, 0);
		shipquartersBackground16Part18.scaleX = 0.9984;
		shipquartersBackground16Part18.scaleY = 0.9984;
		shipquartersBackground16Part18.angle = 4.9054;

		// shipquartersBackground16Part19
		const shipquartersBackground16Part19 = this.add.image(391.2788, 818.3469, "shipquarters", "Shape_16");
		shipquartersBackground16Part19.setOrigin(0, 0);
		shipquartersBackground16Part19.scaleX = 0.9984;
		shipquartersBackground16Part19.scaleY = 0.9984;
		shipquartersBackground16Part19.angle = 4.9054;

		// shipquartersBackground16Part20
		const shipquartersBackground16Part20 = this.add.image(399.0788, 820.1469, "shipquarters", "Shape_16");
		shipquartersBackground16Part20.setOrigin(0, 0);
		shipquartersBackground16Part20.scaleX = 0.9984;
		shipquartersBackground16Part20.scaleY = 0.9984;
		shipquartersBackground16Part20.angle = 4.9054;

		// shipquartersBackground16Part21
		const shipquartersBackground16Part21 = this.add.image(408.4721, 822.1668, "shipquarters", "Shape_16");
		shipquartersBackground16Part21.setOrigin(0, 0);
		shipquartersBackground16Part21.scaleX = 0.998;
		shipquartersBackground16Part21.scaleY = 0.998;
		shipquartersBackground16Part21.angle = 11.6721;

		// shipquartersBackground16Part22
		const shipquartersBackground16Part22 = this.add.image(417.6721, 825.1668, "shipquarters", "Shape_16");
		shipquartersBackground16Part22.setOrigin(0, 0);
		shipquartersBackground16Part22.scaleX = 0.998;
		shipquartersBackground16Part22.scaleY = 0.998;
		shipquartersBackground16Part22.angle = 11.6721;

		// shipquartersBackground16Part23
		const shipquartersBackground16Part23 = this.add.image(428.0721, 827.7668, "shipquarters", "Shape_16");
		shipquartersBackground16Part23.setOrigin(0, 0);
		shipquartersBackground16Part23.scaleX = 0.998;
		shipquartersBackground16Part23.scaleY = 0.998;
		shipquartersBackground16Part23.angle = 11.6721;

		// shipquartersBackground16Part24
		const shipquartersBackground16Part24 = this.add.image(438.8721, 830.9668, "shipquarters", "Shape_16");
		shipquartersBackground16Part24.setOrigin(0, 0);
		shipquartersBackground16Part24.scaleX = 0.998;
		shipquartersBackground16Part24.scaleY = 0.998;
		shipquartersBackground16Part24.angle = 11.6721;

		// shipquartersBackground16Part25
		const shipquartersBackground16Part25 = this.add.image(447.8721, 833.9668, "shipquarters", "Shape_16");
		shipquartersBackground16Part25.setOrigin(0, 0);
		shipquartersBackground16Part25.scaleX = 0.998;
		shipquartersBackground16Part25.scaleY = 0.998;
		shipquartersBackground16Part25.angle = 11.6721;

		// shipquartersBackground16Part26
		const shipquartersBackground16Part26 = this.add.image(456.2449, 837.2593, "shipquarters", "Shape_16");
		shipquartersBackground16Part26.setOrigin(0, 0);
		shipquartersBackground16Part26.scaleX = 0.9979;
		shipquartersBackground16Part26.scaleY = 0.9979;
		shipquartersBackground16Part26.angle = 9.9055;

		// shipquartersBackground16Part27
		const shipquartersBackground16Part27 = this.add.image(465.4449, 839.6593, "shipquarters", "Shape_16");
		shipquartersBackground16Part27.setOrigin(0, 0);
		shipquartersBackground16Part27.scaleX = 0.9979;
		shipquartersBackground16Part27.scaleY = 0.9979;
		shipquartersBackground16Part27.angle = 9.9055;

		// shipquartersBackground16Part28
		const shipquartersBackground16Part28 = this.add.image(475.4449, 842.6593, "shipquarters", "Shape_16");
		shipquartersBackground16Part28.setOrigin(0, 0);
		shipquartersBackground16Part28.scaleX = 0.9979;
		shipquartersBackground16Part28.scaleY = 0.9979;
		shipquartersBackground16Part28.angle = 9.9055;

		// shipquartersBackground16Part29
		const shipquartersBackground16Part29 = this.add.image(484.5876, 846.3492, "shipquarters", "Shape_16");
		shipquartersBackground16Part29.setOrigin(0, 0);
		shipquartersBackground16Part29.scaleX = 0.9977;
		shipquartersBackground16Part29.scaleY = 0.9977;
		shipquartersBackground16Part29.angle = 7.1081;

		// shipquartersBackground16Part30
		const shipquartersBackground16Part30 = this.add.image(490.6, 850.2, "shipquarters", "Shape_16");
		shipquartersBackground16Part30.setOrigin(0, 0);

		// shipquartersBackground16Part31
		const shipquartersBackground16Part31 = this.add.image(499.4278, 851.59, "shipquarters", "Shape_16");
		shipquartersBackground16Part31.setOrigin(0, 0);
		shipquartersBackground16Part31.scaleX = 0.9999;
		shipquartersBackground16Part31.scaleY = 0.9999;
		shipquartersBackground16Part31.angle = 2.0176;

		// shipquartersBackground16Part32
		const shipquartersBackground16Part32 = this.add.image(506.4278, 854.39, "shipquarters", "Shape_16");
		shipquartersBackground16Part32.setOrigin(0, 0);
		shipquartersBackground16Part32.scaleX = 0.9999;
		shipquartersBackground16Part32.scaleY = 0.9999;
		shipquartersBackground16Part32.angle = 2.0176;

		// shipquartersBackground16Part33
		const shipquartersBackground16Part33 = this.add.image(515.2278, 857.19, "shipquarters", "Shape_16");
		shipquartersBackground16Part33.setOrigin(0, 0);
		shipquartersBackground16Part33.scaleX = 0.9999;
		shipquartersBackground16Part33.scaleY = 0.9999;
		shipquartersBackground16Part33.angle = 2.0176;

		// shipquartersBackground16Part34
		const shipquartersBackground16Part34 = this.add.image(522.4278, 859.19, "shipquarters", "Shape_16");
		shipquartersBackground16Part34.setOrigin(0, 0);
		shipquartersBackground16Part34.scaleX = 0.9999;
		shipquartersBackground16Part34.scaleY = 0.9999;
		shipquartersBackground16Part34.angle = 2.0176;

		// shipquartersBackground16Part35
		const shipquartersBackground16Part35 = this.add.image(529.4278, 861.79, "shipquarters", "Shape_16");
		shipquartersBackground16Part35.setOrigin(0, 0);
		shipquartersBackground16Part35.scaleX = 0.9999;
		shipquartersBackground16Part35.scaleY = 0.9999;
		shipquartersBackground16Part35.angle = 2.0176;

		// shipquartersBackground16Part36
		const shipquartersBackground16Part36 = this.add.image(535.6278, 863.59, "shipquarters", "Shape_16");
		shipquartersBackground16Part36.setOrigin(0, 0);
		shipquartersBackground16Part36.scaleX = 0.9999;
		shipquartersBackground16Part36.scaleY = 0.9999;
		shipquartersBackground16Part36.angle = 2.0176;

		// shipquartersBackground16Part37
		const shipquartersBackground16Part37 = this.add.image(543.4278, 866.39, "shipquarters", "Shape_16");
		shipquartersBackground16Part37.setOrigin(0, 0);
		shipquartersBackground16Part37.scaleX = 0.9999;
		shipquartersBackground16Part37.scaleY = 0.9999;
		shipquartersBackground16Part37.angle = 2.0176;

		// shipquartersBackground16Part38
		const shipquartersBackground16Part38 = this.add.image(551.0278, 869.19, "shipquarters", "Shape_16");
		shipquartersBackground16Part38.setOrigin(0, 0);
		shipquartersBackground16Part38.scaleX = 0.9999;
		shipquartersBackground16Part38.scaleY = 0.9999;
		shipquartersBackground16Part38.angle = 2.0176;

		// shipquartersBackground16Part39
		const shipquartersBackground16Part39 = this.add.image(559.4278, 871.39, "shipquarters", "Shape_16");
		shipquartersBackground16Part39.setOrigin(0, 0);
		shipquartersBackground16Part39.scaleX = 0.9999;
		shipquartersBackground16Part39.scaleY = 0.9999;
		shipquartersBackground16Part39.angle = 2.0176;

		// shipquartersBackground16Part40
		const shipquartersBackground16Part40 = this.add.image(566.8278, 873.99, "shipquarters", "Shape_16");
		shipquartersBackground16Part40.setOrigin(0, 0);
		shipquartersBackground16Part40.scaleX = 0.9999;
		shipquartersBackground16Part40.scaleY = 0.9999;
		shipquartersBackground16Part40.angle = 2.0176;

		// shipquartersBackground16Part41
		const shipquartersBackground16Part41 = this.add.image(574.4981, 877.3095, "shipquarters", "Shape_16");
		shipquartersBackground16Part41.setOrigin(0, 0);
		shipquartersBackground16Part41.scaleX = 0.9997;
		shipquartersBackground16Part41.scaleY = 0.9997;
		shipquartersBackground16Part41.angle = -0.509;

		// shipquartersBackground16Part42
		const shipquartersBackground16Part42 = this.add.image(582.1551, 880.7226, "shipquarters", "Shape_16");
		shipquartersBackground16Part42.setOrigin(0, 0);
		shipquartersBackground16Part42.scaleX = 0.9995;
		shipquartersBackground16Part42.scaleY = 0.9995;
		shipquartersBackground16Part42.angle = -4.2611;

		// shipquartersBackground16Part43
		const shipquartersBackground16Part43 = this.add.image(590.0219, 883.3248, "shipquarters", "Shape_16");
		shipquartersBackground16Part43.setOrigin(0, 0);
		shipquartersBackground16Part43.scaleX = 0.9994;
		shipquartersBackground16Part43.scaleY = 0.9994;
		shipquartersBackground16Part43.angle = -6.0403;

		// shipquartersBackground16Part44
		const shipquartersBackground16Part44 = this.add.image(597.6219, 885.5248, "shipquarters", "Shape_16");
		shipquartersBackground16Part44.setOrigin(0, 0);
		shipquartersBackground16Part44.scaleX = 0.9994;
		shipquartersBackground16Part44.scaleY = 0.9994;
		shipquartersBackground16Part44.angle = -6.0403;

		// shipquartersBackground16Part45
		const shipquartersBackground16Part45 = this.add.image(604.6219, 888.1248, "shipquarters", "Shape_16");
		shipquartersBackground16Part45.setOrigin(0, 0);
		shipquartersBackground16Part45.scaleX = 0.9994;
		shipquartersBackground16Part45.scaleY = 0.9994;
		shipquartersBackground16Part45.angle = -6.0403;

		// shipquartersBackground16Part46
		const shipquartersBackground16Part46 = this.add.image(611.4219, 890.1248, "shipquarters", "Shape_16");
		shipquartersBackground16Part46.setOrigin(0, 0);
		shipquartersBackground16Part46.scaleX = 0.9994;
		shipquartersBackground16Part46.scaleY = 0.9994;
		shipquartersBackground16Part46.angle = -6.0403;

		// shipquartersBackground16Part47
		const shipquartersBackground16Part47 = this.add.image(617.8219, 892.3248, "shipquarters", "Shape_16");
		shipquartersBackground16Part47.setOrigin(0, 0);
		shipquartersBackground16Part47.scaleX = 0.9994;
		shipquartersBackground16Part47.scaleY = 0.9994;
		shipquartersBackground16Part47.angle = -6.0403;

		// shipquartersBackground17
		const shipquartersBackground17 = this.add.image(550.9342, 598.5092, "shipquarters", "Shape_17");
		shipquartersBackground17.setOrigin(0, 0);
		shipquartersBackground17.scaleX = 0.9993;
		shipquartersBackground17.scaleY = 0.9993;
		shipquartersBackground17.angle = -166.6903;

		// shipquartersBackground17Part2
		const shipquartersBackground17Part2 = this.add.image(559.9342, 600.6092, "shipquarters", "Shape_17");
		shipquartersBackground17Part2.setOrigin(0, 0);
		shipquartersBackground17Part2.scaleX = 0.9993;
		shipquartersBackground17Part2.scaleY = 0.9993;
		shipquartersBackground17Part2.angle = -166.6903;

		// shipquartersBackground17Part3
		const shipquartersBackground17Part3 = this.add.image(569.9342, 601.9092, "shipquarters", "Shape_17");
		shipquartersBackground17Part3.setOrigin(0, 0);
		shipquartersBackground17Part3.scaleX = 0.9993;
		shipquartersBackground17Part3.scaleY = 0.9993;
		shipquartersBackground17Part3.angle = -166.6903;

		// shipquartersBackground17Part4
		const shipquartersBackground17Part4 = this.add.image(579.1342, 602.9092, "shipquarters", "Shape_17");
		shipquartersBackground17Part4.setOrigin(0, 0);
		shipquartersBackground17Part4.scaleX = 0.9993;
		shipquartersBackground17Part4.scaleY = 0.9993;
		shipquartersBackground17Part4.angle = -166.6903;

		// shipquartersBackground17Part5
		const shipquartersBackground17Part5 = this.add.image(588.3995, 604.6415, "shipquarters", "Shape_17");
		shipquartersBackground17Part5.setOrigin(0, 0);
		shipquartersBackground17Part5.scaleX = 0.9991;
		shipquartersBackground17Part5.scaleY = 0.9991;
		shipquartersBackground17Part5.angle = -168.9882;

		// shipquartersBackground17Part6
		const shipquartersBackground17Part6 = this.add.image(596.8995, 607.1415, "shipquarters", "Shape_17");
		shipquartersBackground17Part6.setOrigin(0, 0);
		shipquartersBackground17Part6.scaleX = 0.9991;
		shipquartersBackground17Part6.scaleY = 0.9991;
		shipquartersBackground17Part6.angle = -168.9882;

		// shipquartersBackground17Part7
		const shipquartersBackground17Part7 = this.add.image(604.5085, 608.7265, "shipquarters", "Shape_17");
		shipquartersBackground17Part7.setOrigin(0, 0);
		shipquartersBackground17Part7.scaleX = 0.999;
		shipquartersBackground17Part7.scaleY = 0.999;
		shipquartersBackground17Part7.angle = -170.2711;

		// shipquartersBackground17Part8
		const shipquartersBackground17Part8 = this.add.image(613.3997, 609.588, "shipquarters", "Shape_17");
		shipquartersBackground17Part8.setOrigin(0, 0);
		shipquartersBackground17Part8.scaleX = 0.999;
		shipquartersBackground17Part8.scaleY = 0.999;
		shipquartersBackground17Part8.angle = -171.0758;

		// shipquartersBackground17Part9
		const shipquartersBackground17Part9 = this.add.image(622.0997, 610.888, "shipquarters", "Shape_17");
		shipquartersBackground17Part9.setOrigin(0, 0);
		shipquartersBackground17Part9.scaleX = 0.999;
		shipquartersBackground17Part9.scaleY = 0.999;
		shipquartersBackground17Part9.angle = -171.0758;

		// shipquartersBackground17Part10
		const shipquartersBackground17Part10 = this.add.image(630.0997, 612.988, "shipquarters", "Shape_17");
		shipquartersBackground17Part10.setOrigin(0, 0);
		shipquartersBackground17Part10.scaleX = 0.999;
		shipquartersBackground17Part10.scaleY = 0.999;
		shipquartersBackground17Part10.angle = -171.0758;

		// shipquartersBackground17Part11
		const shipquartersBackground17Part11 = this.add.image(639.4997, 613.988, "shipquarters", "Shape_17");
		shipquartersBackground17Part11.setOrigin(0, 0);
		shipquartersBackground17Part11.scaleX = 0.999;
		shipquartersBackground17Part11.scaleY = 0.999;
		shipquartersBackground17Part11.angle = -171.0758;

		// shipquartersBackground17Part12
		const shipquartersBackground17Part12 = this.add.image(648.9997, 615.288, "shipquarters", "Shape_17");
		shipquartersBackground17Part12.setOrigin(0, 0);
		shipquartersBackground17Part12.scaleX = 0.999;
		shipquartersBackground17Part12.scaleY = 0.999;
		shipquartersBackground17Part12.angle = -171.0758;

		// shipquartersBackground17Part13
		const shipquartersBackground17Part13 = this.add.image(658.3997, 617.188, "shipquarters", "Shape_17");
		shipquartersBackground17Part13.setOrigin(0, 0);
		shipquartersBackground17Part13.scaleX = 0.999;
		shipquartersBackground17Part13.scaleY = 0.999;
		shipquartersBackground17Part13.angle = -171.0758;

		// shipquartersBackground17Part14
		const shipquartersBackground17Part14 = this.add.image(668.5997, 618.288, "shipquarters", "Shape_17");
		shipquartersBackground17Part14.setOrigin(0, 0);
		shipquartersBackground17Part14.scaleX = 0.999;
		shipquartersBackground17Part14.scaleY = 0.999;
		shipquartersBackground17Part14.angle = -171.0758;

		// shipquartersBackground17Part15
		const shipquartersBackground17Part15 = this.add.image(677.5997, 620.488, "shipquarters", "Shape_17");
		shipquartersBackground17Part15.setOrigin(0, 0);
		shipquartersBackground17Part15.scaleX = 0.999;
		shipquartersBackground17Part15.scaleY = 0.999;
		shipquartersBackground17Part15.angle = -171.0758;

		// shipquartersBackground17Part16
		const shipquartersBackground17Part16 = this.add.image(687.507, 621.8807, "shipquarters", "Shape_17");
		shipquartersBackground17Part16.setOrigin(0, 0);
		shipquartersBackground17Part16.scaleX = 0.9989;
		shipquartersBackground17Part16.scaleY = 0.9989;
		shipquartersBackground17Part16.angle = -171.1104;

		// shipquartersBackground17Part17
		const shipquartersBackground17Part17 = this.add.image(698.507, 623.1807, "shipquarters", "Shape_17");
		shipquartersBackground17Part17.setOrigin(0, 0);
		shipquartersBackground17Part17.scaleX = 0.9989;
		shipquartersBackground17Part17.scaleY = 0.9989;
		shipquartersBackground17Part17.angle = -171.1104;

		// shipquartersBackground17Part18
		const shipquartersBackground17Part18 = this.add.image(708.707, 624.6807, "shipquarters", "Shape_17");
		shipquartersBackground17Part18.setOrigin(0, 0);
		shipquartersBackground17Part18.scaleX = 0.9989;
		shipquartersBackground17Part18.scaleY = 0.9989;
		shipquartersBackground17Part18.angle = -171.1104;

		// shipquartersBackground17Part19
		const shipquartersBackground17Part19 = this.add.image(718.507, 626.0807, "shipquarters", "Shape_17");
		shipquartersBackground17Part19.setOrigin(0, 0);
		shipquartersBackground17Part19.scaleX = 0.9989;
		shipquartersBackground17Part19.scaleY = 0.9989;
		shipquartersBackground17Part19.angle = -171.1104;

		// shipquartersBackground17Part20
		const shipquartersBackground17Part20 = this.add.image(728.507, 626.9807, "shipquarters", "Shape_17");
		shipquartersBackground17Part20.setOrigin(0, 0);
		shipquartersBackground17Part20.scaleX = 0.9989;
		shipquartersBackground17Part20.scaleY = 0.9989;
		shipquartersBackground17Part20.angle = -171.1104;

		// shipquartersBackground17Part21
		const shipquartersBackground17Part21 = this.add.image(737.407, 629.8807, "shipquarters", "Shape_17");
		shipquartersBackground17Part21.setOrigin(0, 0);
		shipquartersBackground17Part21.scaleX = 0.9989;
		shipquartersBackground17Part21.scaleY = 0.9989;
		shipquartersBackground17Part21.angle = -171.1104;

		// shipquartersBackground17Part22
		const shipquartersBackground17Part22 = this.add.image(747.307, 631.3807, "shipquarters", "Shape_17");
		shipquartersBackground17Part22.setOrigin(0, 0);
		shipquartersBackground17Part22.scaleX = 0.9989;
		shipquartersBackground17Part22.scaleY = 0.9989;
		shipquartersBackground17Part22.angle = -171.1104;

		// shipquartersBackground17Part23
		const shipquartersBackground17Part23 = this.add.image(759.207, 631.4807, "shipquarters", "Shape_17");
		shipquartersBackground17Part23.setOrigin(0, 0);
		shipquartersBackground17Part23.scaleX = 0.9989;
		shipquartersBackground17Part23.scaleY = 0.9989;
		shipquartersBackground17Part23.angle = -171.1104;

		// shipquartersBackground17Part24
		const shipquartersBackground17Part24 = this.add.image(770.407, 633.7807, "shipquarters", "Shape_17");
		shipquartersBackground17Part24.setOrigin(0, 0);
		shipquartersBackground17Part24.scaleX = 0.9989;
		shipquartersBackground17Part24.scaleY = 0.9989;
		shipquartersBackground17Part24.angle = -171.1104;

		// shipquartersBackground17Part25
		const shipquartersBackground17Part25 = this.add.image(782.107, 634.6807, "shipquarters", "Shape_17");
		shipquartersBackground17Part25.setOrigin(0, 0);
		shipquartersBackground17Part25.scaleX = 0.9989;
		shipquartersBackground17Part25.scaleY = 0.9989;
		shipquartersBackground17Part25.angle = -171.1104;

		// shipquartersBackground17Part26
		const shipquartersBackground17Part26 = this.add.image(791.807, 636.7807, "shipquarters", "Shape_17");
		shipquartersBackground17Part26.setOrigin(0, 0);
		shipquartersBackground17Part26.scaleX = 0.9989;
		shipquartersBackground17Part26.scaleY = 0.9989;
		shipquartersBackground17Part26.angle = -171.1104;

		// shipquartersBackground17Part27
		const shipquartersBackground17Part27 = this.add.image(803.007, 637.3807, "shipquarters", "Shape_17");
		shipquartersBackground17Part27.setOrigin(0, 0);
		shipquartersBackground17Part27.scaleX = 0.9989;
		shipquartersBackground17Part27.scaleY = 0.9989;
		shipquartersBackground17Part27.angle = -171.1104;

		// shipquartersBackground17Part28
		const shipquartersBackground17Part28 = this.add.image(813.507, 638.7807, "shipquarters", "Shape_17");
		shipquartersBackground17Part28.setOrigin(0, 0);
		shipquartersBackground17Part28.scaleX = 0.9989;
		shipquartersBackground17Part28.scaleY = 0.9989;
		shipquartersBackground17Part28.angle = -171.1104;

		// shipquartersBackground17Part29
		const shipquartersBackground17Part29 = this.add.image(824.207, 639.7807, "shipquarters", "Shape_17");
		shipquartersBackground17Part29.setOrigin(0, 0);
		shipquartersBackground17Part29.scaleX = 0.9989;
		shipquartersBackground17Part29.scaleY = 0.9989;
		shipquartersBackground17Part29.angle = -171.1104;

		// shipquartersBackground17Part30
		const shipquartersBackground17Part30 = this.add.image(832.007, 643.0807, "shipquarters", "Shape_17");
		shipquartersBackground17Part30.setOrigin(0, 0);
		shipquartersBackground17Part30.scaleX = 0.9989;
		shipquartersBackground17Part30.scaleY = 0.9989;
		shipquartersBackground17Part30.angle = -171.1104;

		// shipquartersBackground18
		const shipquartersBackground18 = this.add.image(264.3, 582.1, "shipquarters", "Shape_18");
		shipquartersBackground18.setOrigin(0, 0);

		// shipquartersBackground19
		const shipquartersBackground19 = this.add.image(616.8, 872.6, "shipquarters", "Shape_19");
		shipquartersBackground19.setOrigin(0, 0);

		// shipquartersBackground20
		const shipquartersBackground20 = this.add.image(294.3, 773.1, "shipquarters", "Shape_20");
		shipquartersBackground20.setOrigin(0, 0);

		// shipquartersBackground21
		const shipquartersBackground21 = this.add.image(800.4, 631.9, "shipquarters", "Shape_21");
		shipquartersBackground21.setOrigin(0, 0);

		// shipquartersBackground15Part52
		const shipquartersBackground15Part52 = this.add.image(539.2, 590.4, "shipquarters", "Shape_15");
		shipquartersBackground15Part52.setOrigin(0, 0);

		// shipquartersBackground22
		const shipquartersBackground22 = this.add.image(315.8, 598.5, "shipquarters", "Shape_22");
		shipquartersBackground22.setOrigin(0, 0);

		// shipquartersBackground23
		const shipquartersBackground23 = this.add.image(255.4, 619.8, "shipquarters", "Shape_23");
		shipquartersBackground23.setOrigin(0, 0);

		// shipquartersBackground23Part2
		const shipquartersBackground23Part2 = this.add.image(251.4, 625.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part2.setOrigin(0, 0);

		// shipquartersBackground23Part3
		const shipquartersBackground23Part3 = this.add.image(246.9, 631.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part3.setOrigin(0, 0);

		// shipquartersBackground23Part4
		const shipquartersBackground23Part4 = this.add.image(244.9, 636.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part4.setOrigin(0, 0);

		// shipquartersBackground23Part5
		const shipquartersBackground23Part5 = this.add.image(239.4, 643.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part5.setOrigin(0, 0);

		// shipquartersBackground23Part6
		const shipquartersBackground23Part6 = this.add.image(234.9, 649.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part6.setOrigin(0, 0);

		// shipquartersBackground23Part7
		const shipquartersBackground23Part7 = this.add.image(229.9, 655.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part7.setOrigin(0, 0);

		// shipquartersBackground23Part8
		const shipquartersBackground23Part8 = this.add.image(224.4, 662.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part8.setOrigin(0, 0);

		// shipquartersBackground23Part9
		const shipquartersBackground23Part9 = this.add.image(219.9, 668.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part9.setOrigin(0, 0);

		// shipquartersBackground23Part10
		const shipquartersBackground23Part10 = this.add.image(214.9, 674.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part10.setOrigin(0, 0);

		// shipquartersBackground23Part11
		const shipquartersBackground23Part11 = this.add.image(210.4, 679.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part11.setOrigin(0, 0);

		// shipquartersBackground23Part12
		const shipquartersBackground23Part12 = this.add.image(206.4, 685.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part12.setOrigin(0, 0);

		// shipquartersBackground23Part13
		const shipquartersBackground23Part13 = this.add.image(201.4, 691.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part13.setOrigin(0, 0);

		// shipquartersBackground23Part14
		const shipquartersBackground23Part14 = this.add.image(195.9, 698.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part14.setOrigin(0, 0);

		// shipquartersBackground23Part15
		const shipquartersBackground23Part15 = this.add.image(190.9, 704.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part15.setOrigin(0, 0);

		// shipquartersBackground23Part16
		const shipquartersBackground23Part16 = this.add.image(184.4, 712.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part16.setOrigin(0, 0);

		// shipquartersBackground23Part17
		const shipquartersBackground23Part17 = this.add.image(179.4, 718.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part17.setOrigin(0, 0);

		// shipquartersBackground23Part18
		const shipquartersBackground23Part18 = this.add.image(172.9, 727.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part18.setOrigin(0, 0);

		// shipquartersBackground23Part19
		const shipquartersBackground23Part19 = this.add.image(166.9, 734.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part19.setOrigin(0, 0);

		// shipquartersBackground23Part20
		const shipquartersBackground23Part20 = this.add.image(161.4, 741.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part20.setOrigin(0, 0);

		// shipquartersBackground23Part21
		const shipquartersBackground23Part21 = this.add.image(154.9, 749.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part21.setOrigin(0, 0);

		// shipquartersBackground23Part22
		const shipquartersBackground23Part22 = this.add.image(148.4, 757.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part22.setOrigin(0, 0);

		// shipquartersBackground23Part23
		const shipquartersBackground23Part23 = this.add.image(140.9, 765.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part23.setOrigin(0, 0);

		// shipquartersBackground23Part24
		const shipquartersBackground23Part24 = this.add.image(135.9, 772.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part24.setOrigin(0, 0);

		// shipquartersBackground23Part25
		const shipquartersBackground23Part25 = this.add.image(128.9, 780.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part25.setOrigin(0, 0);

		// shipquartersBackground23Part26
		const shipquartersBackground23Part26 = this.add.image(123.4, 787.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part26.setOrigin(0, 0);

		// shipquartersBackground23Part27
		const shipquartersBackground23Part27 = this.add.image(118.9, 794.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part27.setOrigin(0, 0);

		// shipquartersBackground23Part28
		const shipquartersBackground23Part28 = this.add.image(111.4, 802.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part28.setOrigin(0, 0);

		// shipquartersBackground23Part29
		const shipquartersBackground23Part29 = this.add.image(105.9, 809.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part29.setOrigin(0, 0);

		// shipquartersBackground23Part30
		const shipquartersBackground23Part30 = this.add.image(100.9, 815.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part30.setOrigin(0, 0);

		// shipquartersBackground23Part31
		const shipquartersBackground23Part31 = this.add.image(95.9, 821.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part31.setOrigin(0, 0);

		// shipquartersBackground23Part32
		const shipquartersBackground23Part32 = this.add.image(91.4, 827.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part32.setOrigin(0, 0);

		// shipquartersBackground23Part33
		const shipquartersBackground23Part33 = this.add.image(86.4, 833.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part33.setOrigin(0, 0);

		// shipquartersBackground23Part34
		const shipquartersBackground23Part34 = this.add.image(80.4, 841.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part34.setOrigin(0, 0);

		// shipquartersBackground23Part35
		const shipquartersBackground23Part35 = this.add.image(75.4, 847.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part35.setOrigin(0, 0);

		// shipquartersBackground23Part36
		const shipquartersBackground23Part36 = this.add.image(69.9, 854.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part36.setOrigin(0, 0);

		// shipquartersBackground23Part37
		const shipquartersBackground23Part37 = this.add.image(64.4, 860.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part37.setOrigin(0, 0);

		// shipquartersBackground23Part38
		const shipquartersBackground23Part38 = this.add.image(57.9, 868.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part38.setOrigin(0, 0);

		// shipquartersBackground23Part39
		const shipquartersBackground23Part39 = this.add.image(52.4, 875.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part39.setOrigin(0, 0);

		// shipquartersBackground23Part40
		const shipquartersBackground23Part40 = this.add.image(46.9, 882.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part40.setOrigin(0, 0);

		// shipquartersBackground23Part41
		const shipquartersBackground23Part41 = this.add.image(40.4, 890.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part41.setOrigin(0, 0);

		// shipquartersBackground23Part42
		const shipquartersBackground23Part42 = this.add.image(33.9, 898.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part42.setOrigin(0, 0);

		// shipquartersBackground23Part43
		const shipquartersBackground23Part43 = this.add.image(26.9, 907.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part43.setOrigin(0, 0);

		// shipquartersBackground23Part44
		const shipquartersBackground23Part44 = this.add.image(19.9, 915.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part44.setOrigin(0, 0);

		// shipquartersBackground23Part45
		const shipquartersBackground23Part45 = this.add.image(12.9, 924.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part45.setOrigin(0, 0);

		// shipquartersBackground23Part46
		const shipquartersBackground23Part46 = this.add.image(6.4, 932.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part46.setOrigin(0, 0);

		// shipquartersBackground23Part47
		const shipquartersBackground23Part47 = this.add.image(-0.6, 941.3, "shipquarters", "Shape_23");
		shipquartersBackground23Part47.setOrigin(0, 0);

		// shipquartersBackground23Part48
		const shipquartersBackground23Part48 = this.add.image(-7.1, 949.8, "shipquarters", "Shape_23");
		shipquartersBackground23Part48.setOrigin(0, 0);

		// shipquartersBackground24
		const shipquartersBackground24 = this.add.image(-5, 641.1, "shipquarters", "Shape_24");
		shipquartersBackground24.setOrigin(0, 0);

		// shipquartersBackground25
		const shipquartersBackground25 = this.add.image(42, 309.1, "shipquarters", "Shape_25");
		shipquartersBackground25.setOrigin(0, 0);

		// shipquartersBackground26
		const shipquartersBackground26 = this.add.image(448.2, 403.6, "shipquarters", "Shape_26");
		shipquartersBackground26.setOrigin(0, 0);

		// shipquartersBackground26Part2
		const shipquartersBackground26Part2 = this.add.image(1045.7, 410.6, "shipquarters", "Shape_26");
		shipquartersBackground26Part2.setOrigin(0, 0);

		// shipquartersBackground27
		const shipquartersBackground27 = this.add.image(1127.7, 345.5, "shipquarters", "Shape_27");
		shipquartersBackground27.setOrigin(0, 0);

		// shipquartersBackground27Part2
		const shipquartersBackground27Part2 = this.add.image(1113.3, 346.7, "shipquarters", "Shape_27");
		shipquartersBackground27Part2.setOrigin(0, 0);

		// shipquartersBackground28
		const shipquartersBackground28 = this.add.image(1102.9, 351.1, "shipquarters", "Shape_28");
		shipquartersBackground28.setOrigin(0, 0);

		// shipquartersBackground28Part2
		const shipquartersBackground28Part2 = this.add.image(1091.7, 355, "shipquarters", "Shape_28");
		shipquartersBackground28Part2.setOrigin(0, 0);

		// shipquartersBackground28Part3
		const shipquartersBackground28Part3 = this.add.image(1080.9, 359, "shipquarters", "Shape_28");
		shipquartersBackground28Part3.setOrigin(0, 0);

		// shipquartersBackground28Part4
		const shipquartersBackground28Part4 = this.add.image(1070.1, 363, "shipquarters", "Shape_28");
		shipquartersBackground28Part4.setOrigin(0, 0);

		// shipquartersBackground28Part5
		const shipquartersBackground28Part5 = this.add.image(1059.6, 367.4, "shipquarters", "Shape_28");
		shipquartersBackground28Part5.setOrigin(0, 0);

		// shipquartersBackground27Part3
		const shipquartersBackground27Part3 = this.add.image(1429.6, 466.5, "shipquarters", "Shape_27");
		shipquartersBackground27Part3.setOrigin(0, 0);
		shipquartersBackground27Part3.angle = 180;

		// shipquartersBackground27Part4
		const shipquartersBackground27Part4 = this.add.image(1421.6, 470.1, "shipquarters", "Shape_27");
		shipquartersBackground27Part4.setOrigin(0, 0);
		shipquartersBackground27Part4.angle = 180;

		// shipquartersBackground28Part6
		const shipquartersBackground28Part6 = this.add.image(1412.8, 474.3, "shipquarters", "Shape_28");
		shipquartersBackground28Part6.setOrigin(0, 0);
		shipquartersBackground28Part6.angle = 180;

		// shipquartersBackground28Part7
		const shipquartersBackground28Part7 = this.add.image(1404, 478.3, "shipquarters", "Shape_28");
		shipquartersBackground28Part7.setOrigin(0, 0);
		shipquartersBackground28Part7.angle = 180;

		// shipquartersBackground28Part8
		const shipquartersBackground28Part8 = this.add.image(1395.2, 482.7, "shipquarters", "Shape_28");
		shipquartersBackground28Part8.setOrigin(0, 0);
		shipquartersBackground28Part8.angle = 180;

		// shipquartersBackground28Part9
		const shipquartersBackground28Part9 = this.add.image(1385.6, 487.5, "shipquarters", "Shape_28");
		shipquartersBackground28Part9.setOrigin(0, 0);
		shipquartersBackground28Part9.angle = 180;

		// shipquartersBackground28Part10
		const shipquartersBackground28Part10 = this.add.image(1374.8, 491.5, "shipquarters", "Shape_28");
		shipquartersBackground28Part10.setOrigin(0, 0);
		shipquartersBackground28Part10.angle = 180;

		// shipquartersBackground29
		const shipquartersBackground29 = this.add.image(1071.3, 332.5, "shipquarters", "Shape_29");
		shipquartersBackground29.setOrigin(0, 0);

		// shipquartersBackground15Part53
		const shipquartersBackground15Part53 = this.add.image(1349.8, 457.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part53.setOrigin(0, 0);

		// shipquartersBackground15Part54
		const shipquartersBackground15Part54 = this.add.image(1122.8, 375.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part54.setOrigin(0, 0);

		// shipquartersBackground15Part55
		const shipquartersBackground15Part55 = this.add.image(1137.8, 380.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part55.setOrigin(0, 0);

		// shipquartersBackground15Part56
		const shipquartersBackground15Part56 = this.add.image(1154.3, 385.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part56.setOrigin(0, 0);

		// shipquartersBackground15Part57
		const shipquartersBackground15Part57 = this.add.image(1170.8, 391.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part57.setOrigin(0, 0);

		// shipquartersBackground15Part58
		const shipquartersBackground15Part58 = this.add.image(1186.8, 396.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part58.setOrigin(0, 0);

		// shipquartersBackground15Part59
		const shipquartersBackground15Part59 = this.add.image(1203.3, 403.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part59.setOrigin(0, 0);

		// shipquartersBackground15Part60
		const shipquartersBackground15Part60 = this.add.image(1219.8, 409.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part60.setOrigin(0, 0);

		// shipquartersBackground15Part61
		const shipquartersBackground15Part61 = this.add.image(1236.8, 414.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part61.setOrigin(0, 0);

		// shipquartersBackground15Part62
		const shipquartersBackground15Part62 = this.add.image(1253.3, 421.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part62.setOrigin(0, 0);

		// shipquartersBackground15Part63
		const shipquartersBackground15Part63 = this.add.image(1270.3, 426.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part63.setOrigin(0, 0);

		// shipquartersBackground15Part64
		const shipquartersBackground15Part64 = this.add.image(1287.8, 432.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part64.setOrigin(0, 0);

		// shipquartersBackground15Part65
		const shipquartersBackground15Part65 = this.add.image(1314.3, 443.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part65.setOrigin(0, 0);

		// shipquartersBackground15Part66
		const shipquartersBackground15Part66 = this.add.image(1330.3, 450.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part66.setOrigin(0, 0);

		// shipquartersBackground15Part67
		const shipquartersBackground15Part67 = this.add.image(1368.8, 449.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part67.setOrigin(0, 0);

		// shipquartersBackground15Part68
		const shipquartersBackground15Part68 = this.add.image(1387.3, 441.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part68.setOrigin(0, 0);

		// shipquartersBackground15Part69
		const shipquartersBackground15Part69 = this.add.image(1404.3, 433.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part69.setOrigin(0, 0);

		// shipquartersBackground14Part104
		const shipquartersBackground14Part104 = this.add.image(1137.8, 370.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part104.setOrigin(0, 0);

		// shipquartersBackground14Part105
		const shipquartersBackground14Part105 = this.add.image(1153.3, 364.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part105.setOrigin(0, 0);

		// shipquartersBackground14Part106
		const shipquartersBackground14Part106 = this.add.image(1168.8, 357.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part106.setOrigin(0, 0);

		// shipquartersBackground14Part107
		const shipquartersBackground14Part107 = this.add.image(1138.3, 371.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part107.setOrigin(0, 0);

		// shipquartersBackground14Part108
		const shipquartersBackground14Part108 = this.add.image(1153.3, 364.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part108.setOrigin(0, 0);

		// shipquartersBackground30
		const shipquartersBackground30 = this.add.image(1405.4, 426.3, "shipquarters", "Shape_30");
		shipquartersBackground30.setOrigin(0, 0);

		// shipquartersBackground31
		const shipquartersBackground31 = this.add.image(122.8, 600.8, "shipquarters", "Shape_31");
		shipquartersBackground31.setOrigin(0, 0);

		// shipquartersBackground32
		const shipquartersBackground32 = this.add.image(269, -42.4, "shipquarters", "Shape_32");
		shipquartersBackground32.setOrigin(0, 0);

		// shipquartersBackground33
		const shipquartersBackground33 = this.add.image(-7.3, -7.9, "shipquarters", "Shape_33");
		shipquartersBackground33.setOrigin(0, 0);

		// shipquartersBackground34
		const shipquartersBackground34 = this.add.image(43.5, 198.2, "shipquarters", "Shape_34");
		shipquartersBackground34.setOrigin(0, 0);

		// shipquartersBackground45
		const shipquartersBackground45 = this.add.image(90.9001, 375.7871, "shipquarters", "DefineSprite_45");
		shipquartersBackground45.setOrigin(0, 0);

		// shipquartersBackground46
		const shipquartersBackground46 = this.add.image(191.5, 160.6, "shipquarters", "Shape_46");
		shipquartersBackground46.setOrigin(0, 0);

		// shipquartersShipholdBtn
		const shipquartersShipholdBtn = this.add.image(74, 188, "shipquarters", "Shape_49");
		shipquartersShipholdBtn.setOrigin(0, 0);
		shipquartersShipholdBtn.alpha = 0.001;

		// shipquartersShipholdBtnUp
		const shipquartersShipholdBtnUp = this.add.image(83.2, 198, "shipquarters", "Shape_47");
		shipquartersShipholdBtnUp.setOrigin(0, 0);

		// shipquartersShipholdBtnUp2
		const shipquartersShipholdBtnUp2 = this.add.image(174.8, 368.1, "shipquarters", "Shape_14");
		shipquartersShipholdBtnUp2.setOrigin(0, 0);

		// shipquartersShipholdBtnUp3
		const shipquartersShipholdBtnUp3 = this.add.image(174.8, 382.1, "shipquarters", "Shape_14");
		shipquartersShipholdBtnUp3.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver
		const shipquartersShipholdBtnDownOver = this.add.image(83.6, 209.9, "shipquarters", "Shape_48");
		shipquartersShipholdBtnDownOver.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver.visible = false;

		// shipquartersShipholdBtnUp4
		const shipquartersShipholdBtnUp4 = this.add.image(100.8, 408.1, "shipquarters", "Shape_15");
		shipquartersShipholdBtnUp4.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver2
		const shipquartersShipholdBtnDownOver2 = this.add.image(191.8, 395.6, "shipquarters", "Shape_15");
		shipquartersShipholdBtnDownOver2.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver2.visible = false;

		// shipquartersShipholdBtnUp5
		const shipquartersShipholdBtnUp5 = this.add.image(101.8, 427.6, "shipquarters", "Shape_15");
		shipquartersShipholdBtnUp5.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver3
		const shipquartersShipholdBtnDownOver3 = this.add.image(192.8, 414.6, "shipquarters", "Shape_15");
		shipquartersShipholdBtnDownOver3.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver3.visible = false;

		// shipquartersShipholdBtnDownOver4
		const shipquartersShipholdBtnDownOver4 = this.add.image(101.3, 414.6, "shipquarters", "Shape_15");
		shipquartersShipholdBtnDownOver4.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver4.visible = false;

		// shipquartersShipholdBtnDownOver5
		const shipquartersShipholdBtnDownOver5 = this.add.image(102.3, 435.1, "shipquarters", "Shape_15");
		shipquartersShipholdBtnDownOver5.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver5.visible = false;

		// shipquartersShipholdBtnDownOver6
		const shipquartersShipholdBtnDownOver6 = this.add.image(192.3, 338.8, "shipquarters", "Shape_21");
		shipquartersShipholdBtnDownOver6.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver6.visible = false;

		// shipquartersBackground51
		const shipquartersBackground51 = this.add.image(1016, 132.2, "shipquarters", "Shape_51");
		shipquartersBackground51.setOrigin(0, 0);

		// shipquartersBackground52
		const shipquartersBackground52 = this.add.image(1109.1, 118.3, "shipquarters", "Shape_52");
		shipquartersBackground52.setOrigin(0, 0);
		shipquartersBackground52.scaleX = -1;

		// shipquartersBackground53
		const shipquartersBackground53 = this.add.image(503.6, -17.4, "shipquarters", "Shape_53");
		shipquartersBackground53.setOrigin(0, 0);

		// shipquartersBackground53Part2
		const shipquartersBackground53Part2 = this.add.image(1023, -17.4, "shipquarters", "Shape_53");
		shipquartersBackground53Part2.setOrigin(0, 0);
		shipquartersBackground53Part2.scaleX = -1;

		// shipquartersBackground54
		const shipquartersBackground54 = this.add.image(1200.1, -16.9, "shipquarters", "Shape_54");
		shipquartersBackground54.setOrigin(0, 0);

		// shipquartersBackground55
		const shipquartersBackground55 = this.add.image(164.6, -22, "shipquarters", "Shape_55");
		shipquartersBackground55.setOrigin(0, 0);

		// shipquartersBackground68
		const shipquartersBackground68 = this.add.image(930.6, 82.6, "shipquarters", "DefineSprite_68");
		shipquartersBackground68.setOrigin(0, 0);

		// shipquartersBackground90
		const shipquartersBackground90 = this.add.sprite(514.5, 99.4008, "shipquarters", "DefineSprite_90/DefineSprite_90_0001");
		shipquartersBackground90.setOrigin(0, 0);

		// shipquartersPhotoBtn
		const shipquartersPhotoBtn = this.add.image(526, 101.7, "shipquarters", "Shape_91");
		shipquartersPhotoBtn.setOrigin(0, 0);
		shipquartersPhotoBtn.alpha = 0.001;

		// shipquartersBackground120
		const shipquartersBackground120 = this.add.image(370, 79, "shipquarters", "DefineSprite_120");
		shipquartersBackground120.setOrigin(0, 0);

		// shipquartersPaperBtn
		const shipquartersPaperBtn = this.add.zone(441.55, 166.9, 143.1, 175.8);

		// shipquartersPaperBtnDownOver
		const shipquartersPaperBtnDownOver = this.add.image(370, 79, "shipquarters", "Shape_106");
		shipquartersPaperBtnDownOver.setOrigin(0, 0);
		shipquartersPaperBtnDownOver.visible = false;

		// shipquartersPaperBtnDownOverUp
		const shipquartersPaperBtnDownOverUp = this.add.image(373.3, 84.7, "shipquarters", "Shape_93");
		shipquartersPaperBtnDownOverUp.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp2
		const shipquartersPaperBtnDownOverUp2 = this.add.image(389.3172, 214.157, "shipquarters", "Shape_94");
		shipquartersPaperBtnDownOverUp2.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp2.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp2.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp2.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp3
		const shipquartersPaperBtnDownOverUp3 = this.add.image(404.636, 214.5528, "shipquarters", "Shape_95");
		shipquartersPaperBtnDownOverUp3.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp3.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp3.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp3.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp4
		const shipquartersPaperBtnDownOverUp4 = this.add.image(443.3, 217.2, "shipquarters", "Shape_94");
		shipquartersPaperBtnDownOverUp4.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp4.angle = 180;

		// shipquartersPaperBtnDownOverUp5
		const shipquartersPaperBtnDownOverUp5 = this.add.image(453.4, 212.5, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp5.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp6
		const shipquartersPaperBtnDownOverUp6 = this.add.image(422.8, 223.9, "shipquarters", "Shape_97");
		shipquartersPaperBtnDownOverUp6.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp7
		const shipquartersPaperBtnDownOverUp7 = this.add.image(450.4, 223.3, "shipquarters", "Shape_98");
		shipquartersPaperBtnDownOverUp7.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp7.scaleX = -1;

		// shipquartersPaperBtnDownOverUp8
		const shipquartersPaperBtnDownOverUp8 = this.add.image(418.5, 223.8, "shipquarters", "Shape_99");
		shipquartersPaperBtnDownOverUp8.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp9
		const shipquartersPaperBtnDownOverUp9 = this.add.image(408.9, 224.2, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp9.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp10
		const shipquartersPaperBtnDownOverUp10 = this.add.image(387.9, 224.2, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp10.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp11
		const shipquartersPaperBtnDownOverUp11 = this.add.image(460.2, 222.3, "shipquarters", "Shape_98");
		shipquartersPaperBtnDownOverUp11.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp12
		const shipquartersPaperBtnDownOverUp12 = this.add.image(480.7, 222.4, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp12.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp13
		const shipquartersPaperBtnDownOverUp13 = this.add.image(471.7, 212.7, "shipquarters", "Shape_94");
		shipquartersPaperBtnDownOverUp13.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp14
		const shipquartersPaperBtnDownOverUp14 = this.add.image(405.5, 236.7, "shipquarters", "Shape_94");
		shipquartersPaperBtnDownOverUp14.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp14.angle = 180;

		// shipquartersPaperBtnDownOverUp15
		const shipquartersPaperBtnDownOverUp15 = this.add.image(402.1, 233.5, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp15.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp16
		const shipquartersPaperBtnDownOverUp16 = this.add.image(421.5, 233.8, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp16.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp17
		const shipquartersPaperBtnDownOverUp17 = this.add.image(443.3172, 233.957, "shipquarters", "Shape_94");
		shipquartersPaperBtnDownOverUp17.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp17.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp17.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp17.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp18
		const shipquartersPaperBtnDownOverUp18 = this.add.image(458.636, 234.3528, "shipquarters", "Shape_95");
		shipquartersPaperBtnDownOverUp18.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp18.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp18.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp18.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp19
		const shipquartersPaperBtnDownOverUp19 = this.add.image(479.8, 233.5, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp19.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp20
		const shipquartersPaperBtnDownOverUp20 = this.add.image(393.4, 99.1, "shipquarters", "Text_101");
		shipquartersPaperBtnDownOverUp20.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp21
		const shipquartersPaperBtnDownOverUp21 = this.add.image(380.7, 91.9, "shipquarters", "Shape_102");
		shipquartersPaperBtnDownOverUp21.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp22
		const shipquartersPaperBtnDownOverUp22 = this.add.image(490.5, 89.6, "shipquarters", "Shape_102");
		shipquartersPaperBtnDownOverUp22.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp23
		const shipquartersPaperBtnDownOverUp23 = this.add.image(377.2, 86.8, "shipquarters", "Shape_103");
		shipquartersPaperBtnDownOverUp23.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp24
		const shipquartersPaperBtnDownOverUp24 = this.add.image(372.7, 83.3, "shipquarters", "Shape_104");
		shipquartersPaperBtnDownOverUp24.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp25
		const shipquartersPaperBtnDownOverUp25 = this.add.image(375, 86.3, "shipquarters", "Shape_14");
		shipquartersPaperBtnDownOverUp25.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp26
		const shipquartersPaperBtnDownOverUp26 = this.add.image(494.5, 87.2, "shipquarters", "Shape_105");
		shipquartersPaperBtnDownOverUp26.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp27
		const shipquartersPaperBtnDownOverUp27 = this.add.image(498.7, 82.7, "shipquarters", "Shape_104");
		shipquartersPaperBtnDownOverUp27.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp28
		const shipquartersPaperBtnDownOverUp28 = this.add.image(501, 85.7, "shipquarters", "Shape_14");
		shipquartersPaperBtnDownOverUp28.setOrigin(0, 0);

		// shipquartersBackground172
		const shipquartersBackground172 = this.add.image(591.8044, 64.3745, "shipquarters", "DefineSprite_172");
		shipquartersBackground172.setOrigin(0, 0);

		// shipquartersPinboardBtn
		const shipquartersPinboardBtn = this.add.image(595.6, 68.5, "shipquarters", "Shape_156");
		shipquartersPinboardBtn.setOrigin(0, 0);
		shipquartersPinboardBtn.alpha = 0.001;

		// shipquartersPinboardBtnUp
		const shipquartersPinboardBtnUp = this.add.image(598.6, 70.4, "shipquarters", "Shape_121");
		shipquartersPinboardBtnUp.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver
		const shipquartersPinboardBtnDownOver = this.add.image(591.8044, 70.3763, "shipquarters", "Shape_121");
		shipquartersPinboardBtnDownOver.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver.scaleX = 1.03;
		shipquartersPinboardBtnDownOver.scaleY = 1.03;
		shipquartersPinboardBtnDownOver.angle = -0.9999;
		shipquartersPinboardBtnDownOver.visible = false;

		// shipquartersPinboardBtnUp2
		const shipquartersPinboardBtnUp2 = this.add.image(640.3, 103.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp2.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver2
		const shipquartersPinboardBtnDownOver2 = this.add.image(635.3223, 103.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver2.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver2.scaleX = 1.03;
		shipquartersPinboardBtnDownOver2.scaleY = 1.03;
		shipquartersPinboardBtnDownOver2.angle = -0.9999;
		shipquartersPinboardBtnDownOver2.visible = false;

		// shipquartersPinboardBtnUp3
		const shipquartersPinboardBtnUp3 = this.add.image(628.8, 113.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp3.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver3
		const shipquartersPinboardBtnDownOver3 = this.add.image(623.7223, 114.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver3.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver3.scaleX = 1.03;
		shipquartersPinboardBtnDownOver3.scaleY = 1.03;
		shipquartersPinboardBtnDownOver3.angle = -0.9999;
		shipquartersPinboardBtnDownOver3.visible = false;

		// shipquartersPinboardBtnUp4
		const shipquartersPinboardBtnUp4 = this.add.image(638.3, 123.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp4.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver4
		const shipquartersPinboardBtnDownOver4 = this.add.image(633.6223, 124.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver4.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver4.scaleX = 1.03;
		shipquartersPinboardBtnDownOver4.scaleY = 1.03;
		shipquartersPinboardBtnDownOver4.angle = -0.9999;
		shipquartersPinboardBtnDownOver4.visible = false;

		// shipquartersPinboardBtnUp5
		const shipquartersPinboardBtnUp5 = this.add.image(633.3, 144.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp5.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver5
		const shipquartersPinboardBtnDownOver5 = this.add.image(628.8223, 146.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver5.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver5.scaleX = 1.03;
		shipquartersPinboardBtnDownOver5.scaleY = 1.03;
		shipquartersPinboardBtnDownOver5.angle = -0.9999;
		shipquartersPinboardBtnDownOver5.visible = false;

		// shipquartersPinboardBtnUp6
		const shipquartersPinboardBtnUp6 = this.add.image(627.3, 151.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp6.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver6
		const shipquartersPinboardBtnDownOver6 = this.add.image(622.7223, 153.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver6.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver6.scaleX = 1.03;
		shipquartersPinboardBtnDownOver6.scaleY = 1.03;
		shipquartersPinboardBtnDownOver6.angle = -0.9999;
		shipquartersPinboardBtnDownOver6.visible = false;

		// shipquartersPinboardBtnUp7
		const shipquartersPinboardBtnUp7 = this.add.image(633.8, 156.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp7.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver7
		const shipquartersPinboardBtnDownOver7 = this.add.image(629.5223, 158.6858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver7.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver7.scaleX = 1.03;
		shipquartersPinboardBtnDownOver7.scaleY = 1.03;
		shipquartersPinboardBtnDownOver7.angle = -0.9999;
		shipquartersPinboardBtnDownOver7.visible = false;

		// shipquartersPinboardBtnUp8
		const shipquartersPinboardBtnUp8 = this.add.image(628.3, 161.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp8.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver8
		const shipquartersPinboardBtnDownOver8 = this.add.image(624.0223, 163.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver8.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver8.scaleX = 1.03;
		shipquartersPinboardBtnDownOver8.scaleY = 1.03;
		shipquartersPinboardBtnDownOver8.angle = -0.9999;
		shipquartersPinboardBtnDownOver8.visible = false;

		// shipquartersPinboardBtnUp9
		const shipquartersPinboardBtnUp9 = this.add.image(649.8, 155.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp9.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver9
		const shipquartersPinboardBtnDownOver9 = this.add.image(646.0223, 157.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver9.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver9.scaleX = 1.03;
		shipquartersPinboardBtnDownOver9.scaleY = 1.03;
		shipquartersPinboardBtnDownOver9.angle = -0.9999;
		shipquartersPinboardBtnDownOver9.visible = false;

		// shipquartersPinboardBtnUp10
		const shipquartersPinboardBtnUp10 = this.add.image(688.3, 168.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp10.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver10
		const shipquartersPinboardBtnDownOver10 = this.add.image(686.0223, 169.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver10.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver10.scaleX = 1.03;
		shipquartersPinboardBtnDownOver10.scaleY = 1.03;
		shipquartersPinboardBtnDownOver10.angle = -0.9999;
		shipquartersPinboardBtnDownOver10.visible = false;

		// shipquartersPinboardBtnUp11
		const shipquartersPinboardBtnUp11 = this.add.image(699.3, 162.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp11.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver11
		const shipquartersPinboardBtnDownOver11 = this.add.image(697.1223, 163.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver11.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver11.scaleX = 1.03;
		shipquartersPinboardBtnDownOver11.scaleY = 1.03;
		shipquartersPinboardBtnDownOver11.angle = -0.9999;
		shipquartersPinboardBtnDownOver11.visible = false;

		// shipquartersPinboardBtnUp12
		const shipquartersPinboardBtnUp12 = this.add.image(636.8, 202.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp12.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver12
		const shipquartersPinboardBtnDownOver12 = this.add.image(633.5223, 205.8858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver12.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver12.scaleX = 1.03;
		shipquartersPinboardBtnDownOver12.scaleY = 1.03;
		shipquartersPinboardBtnDownOver12.angle = -0.9999;
		shipquartersPinboardBtnDownOver12.visible = false;

		// shipquartersPinboardBtnUp13
		const shipquartersPinboardBtnUp13 = this.add.image(649.3, 217.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp13.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver13
		const shipquartersPinboardBtnDownOver13 = this.add.image(646.6223, 220.6858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver13.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver13.scaleX = 1.03;
		shipquartersPinboardBtnDownOver13.scaleY = 1.03;
		shipquartersPinboardBtnDownOver13.angle = -0.9999;
		shipquartersPinboardBtnDownOver13.visible = false;

		// shipquartersPinboardBtnUp14
		const shipquartersPinboardBtnUp14 = this.add.image(632.3, 233.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp14.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver14
		const shipquartersPinboardBtnDownOver14 = this.add.image(629.4223, 237.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver14.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver14.scaleX = 1.03;
		shipquartersPinboardBtnDownOver14.scaleY = 1.03;
		shipquartersPinboardBtnDownOver14.angle = -0.9999;
		shipquartersPinboardBtnDownOver14.visible = false;

		// shipquartersPinboardBtnUp15
		const shipquartersPinboardBtnUp15 = this.add.image(726.3, 245.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp15.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver15
		const shipquartersPinboardBtnDownOver15 = this.add.image(726.4223, 248.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver15.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver15.scaleX = 1.03;
		shipquartersPinboardBtnDownOver15.scaleY = 1.03;
		shipquartersPinboardBtnDownOver15.angle = -0.9999;
		shipquartersPinboardBtnDownOver15.visible = false;

		// shipquartersPinboardBtnUp16
		const shipquartersPinboardBtnUp16 = this.add.image(734.8, 246.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp16.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver16
		const shipquartersPinboardBtnDownOver16 = this.add.image(735.3223, 249.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver16.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver16.scaleX = 1.03;
		shipquartersPinboardBtnDownOver16.scaleY = 1.03;
		shipquartersPinboardBtnDownOver16.angle = -0.9999;
		shipquartersPinboardBtnDownOver16.visible = false;

		// shipquartersPinboardBtnUp17
		const shipquartersPinboardBtnUp17 = this.add.image(733.3, 239.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp17.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver17
		const shipquartersPinboardBtnDownOver17 = this.add.image(733.5223, 242.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver17.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver17.scaleX = 1.03;
		shipquartersPinboardBtnDownOver17.scaleY = 1.03;
		shipquartersPinboardBtnDownOver17.angle = -0.9999;
		shipquartersPinboardBtnDownOver17.visible = false;

		// shipquartersPinboardBtnUp18
		const shipquartersPinboardBtnUp18 = this.add.image(742.3, 239.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp18.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver18
		const shipquartersPinboardBtnDownOver18 = this.add.image(742.8223, 241.5858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver18.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver18.scaleX = 1.03;
		shipquartersPinboardBtnDownOver18.scaleY = 1.03;
		shipquartersPinboardBtnDownOver18.angle = -0.9999;
		shipquartersPinboardBtnDownOver18.visible = false;

		// shipquartersPinboardBtnUp19
		const shipquartersPinboardBtnUp19 = this.add.image(744.3, 244.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp19.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver19
		const shipquartersPinboardBtnDownOver19 = this.add.image(744.9223, 246.7858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver19.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver19.scaleX = 1.03;
		shipquartersPinboardBtnDownOver19.scaleY = 1.03;
		shipquartersPinboardBtnDownOver19.angle = -0.9999;
		shipquartersPinboardBtnDownOver19.visible = false;

		// shipquartersPinboardBtnUp20
		const shipquartersPinboardBtnUp20 = this.add.image(756.3, 239.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp20.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver20
		const shipquartersPinboardBtnDownOver20 = this.add.image(757.2223, 241.8858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver20.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver20.scaleX = 1.03;
		shipquartersPinboardBtnDownOver20.scaleY = 1.03;
		shipquartersPinboardBtnDownOver20.angle = -0.9999;
		shipquartersPinboardBtnDownOver20.visible = false;

		// shipquartersPinboardBtnUp21
		const shipquartersPinboardBtnUp21 = this.add.image(766.8, 244.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp21.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver21
		const shipquartersPinboardBtnDownOver21 = this.add.image(768.1223, 246.8858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver21.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver21.scaleX = 1.03;
		shipquartersPinboardBtnDownOver21.scaleY = 1.03;
		shipquartersPinboardBtnDownOver21.angle = -0.9999;
		shipquartersPinboardBtnDownOver21.visible = false;

		// shipquartersPinboardBtnUp22
		const shipquartersPinboardBtnUp22 = this.add.image(773.8, 230.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp22.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver22
		const shipquartersPinboardBtnDownOver22 = this.add.image(775.1223, 232.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver22.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver22.scaleX = 1.03;
		shipquartersPinboardBtnDownOver22.scaleY = 1.03;
		shipquartersPinboardBtnDownOver22.angle = -0.9999;
		shipquartersPinboardBtnDownOver22.visible = false;

		// shipquartersPinboardBtnUp23
		const shipquartersPinboardBtnUp23 = this.add.image(795.8, 240.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp23.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver23
		const shipquartersPinboardBtnDownOver23 = this.add.image(798.0223, 242.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver23.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver23.scaleX = 1.03;
		shipquartersPinboardBtnDownOver23.scaleY = 1.03;
		shipquartersPinboardBtnDownOver23.angle = -0.9999;
		shipquartersPinboardBtnDownOver23.visible = false;

		// shipquartersPinboardBtnUp24
		const shipquartersPinboardBtnUp24 = this.add.image(843.3, 236.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp24.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver24
		const shipquartersPinboardBtnDownOver24 = this.add.image(846.8223, 237.1858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver24.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver24.scaleX = 1.03;
		shipquartersPinboardBtnDownOver24.scaleY = 1.03;
		shipquartersPinboardBtnDownOver24.angle = -0.9999;
		shipquartersPinboardBtnDownOver24.visible = false;

		// shipquartersPinboardBtnUp25
		const shipquartersPinboardBtnUp25 = this.add.image(893.3, 238.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp25.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver25
		const shipquartersPinboardBtnDownOver25 = this.add.image(898.3223, 238.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver25.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver25.scaleX = 1.03;
		shipquartersPinboardBtnDownOver25.scaleY = 1.03;
		shipquartersPinboardBtnDownOver25.angle = -0.9999;
		shipquartersPinboardBtnDownOver25.visible = false;

		// shipquartersPinboardBtnUp26
		const shipquartersPinboardBtnUp26 = this.add.image(900.3, 231.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp26.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver26
		const shipquartersPinboardBtnDownOver26 = this.add.image(905.4223, 230.5858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver26.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver26.scaleX = 1.03;
		shipquartersPinboardBtnDownOver26.scaleY = 1.03;
		shipquartersPinboardBtnDownOver26.angle = -0.9999;
		shipquartersPinboardBtnDownOver26.visible = false;

		// shipquartersPinboardBtnUp27
		const shipquartersPinboardBtnUp27 = this.add.image(883.3, 226.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp27.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver27
		const shipquartersPinboardBtnDownOver27 = this.add.image(887.8223, 226.1858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver27.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver27.scaleX = 1.03;
		shipquartersPinboardBtnDownOver27.scaleY = 1.03;
		shipquartersPinboardBtnDownOver27.angle = -0.9999;
		shipquartersPinboardBtnDownOver27.visible = false;

		// shipquartersPinboardBtnUp28
		const shipquartersPinboardBtnUp28 = this.add.image(895.3, 218.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp28.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver28
		const shipquartersPinboardBtnDownOver28 = this.add.image(900.0223, 217.7858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver28.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver28.scaleX = 1.03;
		shipquartersPinboardBtnDownOver28.scaleY = 1.03;
		shipquartersPinboardBtnDownOver28.angle = -0.9999;
		shipquartersPinboardBtnDownOver28.visible = false;

		// shipquartersPinboardBtnUp29
		const shipquartersPinboardBtnUp29 = this.add.image(898.3, 204.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp29.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver29
		const shipquartersPinboardBtnDownOver29 = this.add.image(902.8223, 203.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver29.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver29.scaleX = 1.03;
		shipquartersPinboardBtnDownOver29.scaleY = 1.03;
		shipquartersPinboardBtnDownOver29.angle = -0.9999;
		shipquartersPinboardBtnDownOver29.visible = false;

		// shipquartersPinboardBtnUp30
		const shipquartersPinboardBtnUp30 = this.add.image(885.3, 191.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp30.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver30
		const shipquartersPinboardBtnDownOver30 = this.add.image(889.2223, 190.1858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver30.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver30.scaleX = 1.03;
		shipquartersPinboardBtnDownOver30.scaleY = 1.03;
		shipquartersPinboardBtnDownOver30.angle = -0.9999;
		shipquartersPinboardBtnDownOver30.visible = false;

		// shipquartersPinboardBtnUp31
		const shipquartersPinboardBtnUp31 = this.add.image(885.8, 180.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp31.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver31
		const shipquartersPinboardBtnDownOver31 = this.add.image(889.6223, 178.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver31.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver31.scaleX = 1.03;
		shipquartersPinboardBtnDownOver31.scaleY = 1.03;
		shipquartersPinboardBtnDownOver31.angle = -0.9999;
		shipquartersPinboardBtnDownOver31.visible = false;

		// shipquartersPinboardBtnUp32
		const shipquartersPinboardBtnUp32 = this.add.image(893.3, 174.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp32.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver32
		const shipquartersPinboardBtnDownOver32 = this.add.image(897.2223, 171.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver32.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver32.scaleX = 1.03;
		shipquartersPinboardBtnDownOver32.scaleY = 1.03;
		shipquartersPinboardBtnDownOver32.angle = -0.9999;
		shipquartersPinboardBtnDownOver32.visible = false;

		// shipquartersPinboardBtnUp33
		const shipquartersPinboardBtnUp33 = this.add.image(887.8, 169.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp33.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver33
		const shipquartersPinboardBtnDownOver33 = this.add.image(891.4223, 166.8858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver33.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver33.scaleX = 1.03;
		shipquartersPinboardBtnDownOver33.scaleY = 1.03;
		shipquartersPinboardBtnDownOver33.angle = -0.9999;
		shipquartersPinboardBtnDownOver33.visible = false;

		// shipquartersPinboardBtnUp34
		const shipquartersPinboardBtnUp34 = this.add.image(901.8, 145.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp34.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver34
		const shipquartersPinboardBtnDownOver34 = this.add.image(905.3223, 142.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver34.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver34.scaleX = 1.03;
		shipquartersPinboardBtnDownOver34.scaleY = 1.03;
		shipquartersPinboardBtnDownOver34.angle = -0.9999;
		shipquartersPinboardBtnDownOver34.visible = false;

		// shipquartersPinboardBtnUp35
		const shipquartersPinboardBtnUp35 = this.add.image(899.8, 125.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp35.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver35
		const shipquartersPinboardBtnDownOver35 = this.add.image(903.0223, 121.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver35.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver35.scaleX = 1.03;
		shipquartersPinboardBtnDownOver35.scaleY = 1.03;
		shipquartersPinboardBtnDownOver35.angle = -0.9999;
		shipquartersPinboardBtnDownOver35.visible = false;

		// shipquartersPinboardBtnUp36
		const shipquartersPinboardBtnUp36 = this.add.image(897.8, 112.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp36.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver36
		const shipquartersPinboardBtnDownOver36 = this.add.image(900.6223, 107.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver36.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver36.scaleX = 1.03;
		shipquartersPinboardBtnDownOver36.scaleY = 1.03;
		shipquartersPinboardBtnDownOver36.angle = -0.9999;
		shipquartersPinboardBtnDownOver36.visible = false;

		// shipquartersPinboardBtnUp37
		const shipquartersPinboardBtnUp37 = this.add.image(900.8, 96.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp37.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver37
		const shipquartersPinboardBtnDownOver37 = this.add.image(903.5223, 92.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver37.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver37.scaleX = 1.03;
		shipquartersPinboardBtnDownOver37.scaleY = 1.03;
		shipquartersPinboardBtnDownOver37.angle = -0.9999;
		shipquartersPinboardBtnDownOver37.visible = false;

		// shipquartersPinboardBtnUp38
		const shipquartersPinboardBtnUp38 = this.add.image(866.8, 107.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp38.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver38
		const shipquartersPinboardBtnDownOver38 = this.add.image(868.7223, 103.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver38.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver38.scaleX = 1.03;
		shipquartersPinboardBtnDownOver38.scaleY = 1.03;
		shipquartersPinboardBtnDownOver38.angle = -0.9999;
		shipquartersPinboardBtnDownOver38.visible = false;

		// shipquartersPinboardBtnUp39
		const shipquartersPinboardBtnUp39 = this.add.image(721.8, 121.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp39.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver39
		const shipquartersPinboardBtnDownOver39 = this.add.image(719.6223, 120.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver39.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver39.scaleX = 1.03;
		shipquartersPinboardBtnDownOver39.scaleY = 1.03;
		shipquartersPinboardBtnDownOver39.angle = -0.9999;
		shipquartersPinboardBtnDownOver39.visible = false;

		// shipquartersPinboardBtnUp40
		const shipquartersPinboardBtnUp40 = this.add.image(872.3, 92.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp40.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver40
		const shipquartersPinboardBtnDownOver40 = this.add.image(874.1223, 88.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver40.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver40.scaleX = 1.03;
		shipquartersPinboardBtnDownOver40.scaleY = 1.03;
		shipquartersPinboardBtnDownOver40.angle = -0.9999;
		shipquartersPinboardBtnDownOver40.visible = false;

		// shipquartersPinboardBtnUp41
		const shipquartersPinboardBtnUp41 = this.add.image(770.8, 126.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp41.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver41
		const shipquartersPinboardBtnDownOver41 = this.add.image(770.1223, 125.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver41.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver41.scaleX = 1.03;
		shipquartersPinboardBtnDownOver41.scaleY = 1.03;
		shipquartersPinboardBtnDownOver41.angle = -0.9999;
		shipquartersPinboardBtnDownOver41.visible = false;

		// shipquartersPinboardBtnUp42
		const shipquartersPinboardBtnUp42 = this.add.image(784.8, 169.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp42.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver42
		const shipquartersPinboardBtnDownOver42 = this.add.image(785.3223, 169.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver42.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver42.scaleX = 1.03;
		shipquartersPinboardBtnDownOver42.scaleY = 1.03;
		shipquartersPinboardBtnDownOver42.angle = -0.9999;
		shipquartersPinboardBtnDownOver42.visible = false;

		// shipquartersPinboardBtnUp43
		const shipquartersPinboardBtnUp43 = this.add.image(737.8, 211.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp43.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver43
		const shipquartersPinboardBtnDownOver43 = this.add.image(737.6223, 213.3858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver43.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver43.scaleX = 1.03;
		shipquartersPinboardBtnDownOver43.scaleY = 1.03;
		shipquartersPinboardBtnDownOver43.angle = -0.9999;
		shipquartersPinboardBtnDownOver43.visible = false;

		// shipquartersPinboardBtnUp44
		const shipquartersPinboardBtnUp44 = this.add.image(631.8, 246.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp44.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver44
		const shipquartersPinboardBtnDownOver44 = this.add.image(629.2223, 251.2858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver44.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver44.scaleX = 1.03;
		shipquartersPinboardBtnDownOver44.scaleY = 1.03;
		shipquartersPinboardBtnDownOver44.angle = -0.9999;
		shipquartersPinboardBtnDownOver44.visible = false;

		// shipquartersPinboardBtnUp45
		const shipquartersPinboardBtnUp45 = this.add.image(640.3, 248.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp45.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver45
		const shipquartersPinboardBtnDownOver45 = this.add.image(637.9223, 252.7858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver45.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver45.scaleX = 1.03;
		shipquartersPinboardBtnDownOver45.scaleY = 1.03;
		shipquartersPinboardBtnDownOver45.angle = -0.9999;
		shipquartersPinboardBtnDownOver45.visible = false;

		// shipquartersPinboardBtnUp46
		const shipquartersPinboardBtnUp46 = this.add.image(643.3, 230.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp46.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver46
		const shipquartersPinboardBtnDownOver46 = this.add.image(640.7223, 234.6858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver46.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver46.scaleX = 1.03;
		shipquartersPinboardBtnDownOver46.scaleY = 1.03;
		shipquartersPinboardBtnDownOver46.angle = -0.9999;
		shipquartersPinboardBtnDownOver46.visible = false;

		// shipquartersPinboardBtnUp47
		const shipquartersPinboardBtnUp47 = this.add.image(637.8, 240.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp47.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver47
		const shipquartersPinboardBtnDownOver47 = this.add.image(635.3223, 245.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver47.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver47.scaleX = 1.03;
		shipquartersPinboardBtnDownOver47.scaleY = 1.03;
		shipquartersPinboardBtnDownOver47.angle = -0.9999;
		shipquartersPinboardBtnDownOver47.visible = false;

		// shipquartersPinboardBtnUp48
		const shipquartersPinboardBtnUp48 = this.add.image(649.8, 245.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp48.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver48
		const shipquartersPinboardBtnDownOver48 = this.add.image(647.6223, 249.9858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver48.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver48.scaleX = 1.03;
		shipquartersPinboardBtnDownOver48.scaleY = 1.03;
		shipquartersPinboardBtnDownOver48.angle = -0.9999;
		shipquartersPinboardBtnDownOver48.visible = false;

		// shipquartersPinboardBtnUp49
		const shipquartersPinboardBtnUp49 = this.add.image(661.8, 241.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp49.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver49
		const shipquartersPinboardBtnDownOver49 = this.add.image(660.0223, 245.1858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver49.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver49.scaleX = 1.03;
		shipquartersPinboardBtnDownOver49.scaleY = 1.03;
		shipquartersPinboardBtnDownOver49.angle = -0.9999;
		shipquartersPinboardBtnDownOver49.visible = false;

		// shipquartersPinboardBtnUp50
		const shipquartersPinboardBtnUp50 = this.add.image(674.3, 93.2, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp50.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver50
		const shipquartersPinboardBtnDownOver50 = this.add.image(670.1223, 92.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver50.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver50.scaleX = 1.03;
		shipquartersPinboardBtnDownOver50.scaleY = 1.03;
		shipquartersPinboardBtnDownOver50.angle = -0.9999;
		shipquartersPinboardBtnDownOver50.visible = false;

		// shipquartersPinboardBtnUp51
		const shipquartersPinboardBtnUp51 = this.add.image(689.8, 93.7, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp51.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver51
		const shipquartersPinboardBtnDownOver51 = this.add.image(686.1223, 92.7858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver51.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver51.scaleX = 1.03;
		shipquartersPinboardBtnDownOver51.scaleY = 1.03;
		shipquartersPinboardBtnDownOver51.angle = -0.9999;
		shipquartersPinboardBtnDownOver51.visible = false;

		// shipquartersPinboardBtnUp52
		const shipquartersPinboardBtnUp52 = this.add.image(792.3, 138.9, "shipquarters", "Shape_122");
		shipquartersPinboardBtnUp52.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver52
		const shipquartersPinboardBtnDownOver52 = this.add.image(792.6056, 137.4152, "shipquarters", "Shape_122");
		shipquartersPinboardBtnDownOver52.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver52.scaleX = 1.03;
		shipquartersPinboardBtnDownOver52.scaleY = 1.03;
		shipquartersPinboardBtnDownOver52.angle = -0.9999;
		shipquartersPinboardBtnDownOver52.visible = false;

		// shipquartersPinboardBtnUp53
		const shipquartersPinboardBtnUp53 = this.add.image(704, 96.2, "shipquarters", "Shape_123");
		shipquartersPinboardBtnUp53.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver53
		const shipquartersPinboardBtnDownOver53 = this.add.image(700.8283, 95.0822, "shipquarters", "Shape_123");
		shipquartersPinboardBtnDownOver53.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver53.scaleX = 1.03;
		shipquartersPinboardBtnDownOver53.scaleY = 1.03;
		shipquartersPinboardBtnDownOver53.angle = -0.9999;
		shipquartersPinboardBtnDownOver53.visible = false;

		// shipquartersPinboardBtnUp54
		const shipquartersPinboardBtnUp54 = this.add.image(704, 90.2, "shipquarters", "Shape_124");
		shipquartersPinboardBtnUp54.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver54
		const shipquartersPinboardBtnDownOver54 = this.add.image(700.7283, 88.8822, "shipquarters", "Shape_124");
		shipquartersPinboardBtnDownOver54.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver54.scaleX = 1.03;
		shipquartersPinboardBtnDownOver54.scaleY = 1.03;
		shipquartersPinboardBtnDownOver54.angle = -0.9999;
		shipquartersPinboardBtnDownOver54.visible = false;

		// shipquartersPinboardBtnUp55
		const shipquartersPinboardBtnUp55 = this.add.image(715.8192, 122.1918, "shipquarters", "Shape_125");
		shipquartersPinboardBtnUp55.setOrigin(0, 0);
		shipquartersPinboardBtnUp55.scaleX = -0.9989;
		shipquartersPinboardBtnUp55.scaleY = 0.9989;
		shipquartersPinboardBtnUp55.angle = -19.3317;

		// shipquartersPinboardBtnDownOver55
		const shipquartersPinboardBtnDownOver55 = this.add.image(713.4569, 121.5968, "shipquarters", "Shape_125");
		shipquartersPinboardBtnDownOver55.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver55.scaleX = -1.0289;
		shipquartersPinboardBtnDownOver55.scaleY = 1.0289;
		shipquartersPinboardBtnDownOver55.angle = -20.331;
		shipquartersPinboardBtnDownOver55.visible = false;

		// shipquartersPinboardBtnUp56
		const shipquartersPinboardBtnUp56 = this.add.image(655.3058, 138.1211, "shipquarters", "DefineSprite_130");
		shipquartersPinboardBtnUp56.setOrigin(0, 0);
		shipquartersPinboardBtnUp56.scaleX = 0.1351;
		shipquartersPinboardBtnUp56.scaleY = 0.1459;
		shipquartersPinboardBtnUp56.angle = 20.7681;

		// shipquartersPinboardBtnDownOver56
		const shipquartersPinboardBtnDownOver56 = this.add.image(651.4435, 139.0937, "shipquarters", "DefineSprite_130");
		shipquartersPinboardBtnDownOver56.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver56.scaleX = 0.1392;
		shipquartersPinboardBtnDownOver56.scaleY = 0.1502;
		shipquartersPinboardBtnDownOver56.angle = 19.77;
		shipquartersPinboardBtnDownOver56.visible = false;

		// shipquartersPinboardBtnUp57
		const shipquartersPinboardBtnUp57 = this.add.image(715.8192, 115.6918, "shipquarters", "Shape_131");
		shipquartersPinboardBtnUp57.setOrigin(0, 0);
		shipquartersPinboardBtnUp57.scaleX = -0.9989;
		shipquartersPinboardBtnUp57.scaleY = 0.9989;
		shipquartersPinboardBtnUp57.angle = -19.3317;

		// shipquartersPinboardBtnDownOver57
		const shipquartersPinboardBtnDownOver57 = this.add.image(713.3569, 114.8968, "shipquarters", "Shape_131");
		shipquartersPinboardBtnDownOver57.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver57.scaleX = -1.0289;
		shipquartersPinboardBtnDownOver57.scaleY = 1.0289;
		shipquartersPinboardBtnDownOver57.angle = -20.331;
		shipquartersPinboardBtnDownOver57.visible = false;

		// shipquartersPinboardBtnUp58
		const shipquartersPinboardBtnUp58 = this.add.image(879, 102.7, "shipquarters", "Shape_132");
		shipquartersPinboardBtnUp58.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver58
		const shipquartersPinboardBtnDownOver58 = this.add.image(881.061, 98.6407, "shipquarters", "Shape_132");
		shipquartersPinboardBtnDownOver58.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver58.scaleX = 1.03;
		shipquartersPinboardBtnDownOver58.scaleY = 1.03;
		shipquartersPinboardBtnDownOver58.angle = -0.9999;
		shipquartersPinboardBtnDownOver58.visible = false;

		// shipquartersPinboardBtnUp59
		const shipquartersPinboardBtnUp59 = this.add.image(890.5, 112.2, "shipquarters", "Shape_132");
		shipquartersPinboardBtnUp59.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver59
		const shipquartersPinboardBtnDownOver59 = this.add.image(893.161, 108.2407, "shipquarters", "Shape_132");
		shipquartersPinboardBtnDownOver59.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver59.scaleX = 1.03;
		shipquartersPinboardBtnDownOver59.scaleY = 1.03;
		shipquartersPinboardBtnDownOver59.angle = -0.9999;
		shipquartersPinboardBtnDownOver59.visible = false;

		// shipquartersPinboardBtnUp60
		const shipquartersPinboardBtnUp60 = this.add.image(771.1, 132.4, "shipquarters", "DefineSprite_134");
		shipquartersPinboardBtnUp60.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver60
		const shipquartersPinboardBtnDownOver60 = this.add.image(770.5301, 131.0824, "shipquarters", "DefineSprite_134");
		shipquartersPinboardBtnDownOver60.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver60.scaleX = 1.03;
		shipquartersPinboardBtnDownOver60.scaleY = 1.03;
		shipquartersPinboardBtnDownOver60.angle = -0.9999;
		shipquartersPinboardBtnDownOver60.visible = false;

		// shipquartersPinboardBtnUp61
		const shipquartersPinboardBtnUp61 = this.add.image(798, 167.8, "shipquarters", "DefineSprite_136");
		shipquartersPinboardBtnUp61.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver61
		const shipquartersPinboardBtnDownOver61 = this.add.image(798.8522, 167.0881, "shipquarters", "DefineSprite_136");
		shipquartersPinboardBtnDownOver61.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver61.scaleX = 1.03;
		shipquartersPinboardBtnDownOver61.scaleY = 1.03;
		shipquartersPinboardBtnDownOver61.angle = -0.9999;
		shipquartersPinboardBtnDownOver61.visible = false;

		// shipquartersPinboardBtnUp62
		const shipquartersPinboardBtnUp62 = this.add.image(797.6, 158.8, "shipquarters", "DefineSprite_138");
		shipquartersPinboardBtnUp62.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver62
		const shipquartersPinboardBtnDownOver62 = this.add.image(798.2522, 157.7881, "shipquarters", "DefineSprite_138");
		shipquartersPinboardBtnDownOver62.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver62.scaleX = 1.03;
		shipquartersPinboardBtnDownOver62.scaleY = 1.03;
		shipquartersPinboardBtnDownOver62.angle = -0.9999;
		shipquartersPinboardBtnDownOver62.visible = false;

		// shipquartersPinboardBtnUp63
		const shipquartersPinboardBtnUp63 = this.add.image(796.7, 138.9, "shipquarters", "Shape_139");
		shipquartersPinboardBtnUp63.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver63
		const shipquartersPinboardBtnDownOver63 = this.add.image(796.9623, 137.3402, "shipquarters", "Shape_139");
		shipquartersPinboardBtnDownOver63.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver63.scaleX = 1.03;
		shipquartersPinboardBtnDownOver63.scaleY = 1.03;
		shipquartersPinboardBtnDownOver63.angle = -0.9999;
		shipquartersPinboardBtnDownOver63.visible = false;

		// shipquartersPinboardBtnUp64
		const shipquartersPinboardBtnUp64 = this.add.image(854, 149.4, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp64.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver64
		const shipquartersPinboardBtnDownOver64 = this.add.image(856.2223, 147.0858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver64.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver64.scaleX = 1.03;
		shipquartersPinboardBtnDownOver64.scaleY = 1.03;
		shipquartersPinboardBtnDownOver64.angle = -0.9999;
		shipquartersPinboardBtnDownOver64.visible = false;

		// shipquartersPinboardBtnUp65
		const shipquartersPinboardBtnUp65 = this.add.image(710.9, 97.7, "shipquarters", "Shape_140");
		shipquartersPinboardBtnUp65.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver65
		const shipquartersPinboardBtnDownOver65 = this.add.image(707.9411, 96.4739, "shipquarters", "Shape_140");
		shipquartersPinboardBtnDownOver65.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver65.scaleX = 1.03;
		shipquartersPinboardBtnDownOver65.scaleY = 1.03;
		shipquartersPinboardBtnDownOver65.angle = -0.9999;
		shipquartersPinboardBtnDownOver65.visible = false;

		// shipquartersPinboardBtnUp66
		const shipquartersPinboardBtnUp66 = this.add.image(658, 98.9, "shipquarters", "Shape_103");
		shipquartersPinboardBtnUp66.setOrigin(0, 0);
		shipquartersPinboardBtnUp66.scaleX = -1;

		// shipquartersPinboardBtnDownOver66
		const shipquartersPinboardBtnDownOver66 = this.add.image(653.5119, 98.7522, "shipquarters", "Shape_103");
		shipquartersPinboardBtnDownOver66.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver66.scaleX = -1.03;
		shipquartersPinboardBtnDownOver66.scaleY = 1.03;
		shipquartersPinboardBtnDownOver66.angle = -0.9999;
		shipquartersPinboardBtnDownOver66.visible = false;

		// shipquartersPinboardBtnUp67
		const shipquartersPinboardBtnUp67 = this.add.image(638.3, 102.1, "shipquarters", "Shape_141");
		shipquartersPinboardBtnUp67.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver67
		const shipquartersPinboardBtnDownOver67 = this.add.image(633.2522, 102.3881, "shipquarters", "Shape_141");
		shipquartersPinboardBtnDownOver67.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver67.scaleX = 1.03;
		shipquartersPinboardBtnDownOver67.scaleY = 1.03;
		shipquartersPinboardBtnDownOver67.angle = -0.9999;
		shipquartersPinboardBtnDownOver67.visible = false;

		// shipquartersPinboardBtnUp68
		const shipquartersPinboardBtnUp68 = this.add.image(851.3, 131.1, "shipquarters", "Shape_142");
		shipquartersPinboardBtnUp68.setOrigin(0, 0);
		shipquartersPinboardBtnUp68.scaleX = -1;

		// shipquartersPinboardBtnDownOver68
		const shipquartersPinboardBtnDownOver68 = this.add.image(853.1119, 128.3522, "shipquarters", "Shape_142");
		shipquartersPinboardBtnDownOver68.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver68.scaleX = -1.03;
		shipquartersPinboardBtnDownOver68.scaleY = 1.03;
		shipquartersPinboardBtnDownOver68.angle = -0.9999;
		shipquartersPinboardBtnDownOver68.visible = false;

		// shipquartersPinboardBtnUp69
		const shipquartersPinboardBtnUp69 = this.add.image(879.5, 96, "shipquarters", "Shape_143");
		shipquartersPinboardBtnUp69.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver69
		const shipquartersPinboardBtnDownOver69 = this.add.image(881.5522, 91.6881, "shipquarters", "Shape_143");
		shipquartersPinboardBtnDownOver69.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver69.scaleX = 1.03;
		shipquartersPinboardBtnDownOver69.scaleY = 1.03;
		shipquartersPinboardBtnDownOver69.angle = -0.9999;
		shipquartersPinboardBtnDownOver69.visible = false;

		// shipquartersPinboardBtnUp70
		const shipquartersPinboardBtnUp70 = this.add.image(890, 109.5, "shipquarters", "Shape_105");
		shipquartersPinboardBtnUp70.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver70
		const shipquartersPinboardBtnDownOver70 = this.add.image(892.5522, 105.3881, "shipquarters", "Shape_105");
		shipquartersPinboardBtnDownOver70.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver70.scaleX = 1.03;
		shipquartersPinboardBtnDownOver70.scaleY = 1.03;
		shipquartersPinboardBtnDownOver70.angle = -0.9999;
		shipquartersPinboardBtnDownOver70.visible = false;

		// shipquartersPinboardBtnUp71
		const shipquartersPinboardBtnUp71 = this.add.image(738, 173.9, "shipquarters", "Shape_103");
		shipquartersPinboardBtnUp71.setOrigin(0, 0);
		shipquartersPinboardBtnUp71.scaleX = -1;

		// shipquartersPinboardBtnDownOver71
		const shipquartersPinboardBtnDownOver71 = this.add.image(737.2119, 174.4522, "shipquarters", "Shape_103");
		shipquartersPinboardBtnDownOver71.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver71.scaleX = -1.03;
		shipquartersPinboardBtnDownOver71.scaleY = 1.03;
		shipquartersPinboardBtnDownOver71.angle = -0.9999;
		shipquartersPinboardBtnDownOver71.visible = false;

		// shipquartersPinboardBtnUp72
		const shipquartersPinboardBtnUp72 = this.add.image(813.5, 132.1, "shipquarters", "Shape_141");
		shipquartersPinboardBtnUp72.setOrigin(0, 0);
		shipquartersPinboardBtnUp72.scaleX = -1;

		// shipquartersPinboardBtnDownOver72
		const shipquartersPinboardBtnDownOver72 = this.add.image(814.2119, 130.0522, "shipquarters", "Shape_141");
		shipquartersPinboardBtnDownOver72.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver72.scaleX = -1.03;
		shipquartersPinboardBtnDownOver72.scaleY = 1.03;
		shipquartersPinboardBtnDownOver72.angle = -0.9999;
		shipquartersPinboardBtnDownOver72.visible = false;

		// shipquartersPinboardBtnUp73
		const shipquartersPinboardBtnUp73 = this.add.image(634.6, 98.4, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp73.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver73
		const shipquartersPinboardBtnDownOver73 = this.add.image(629.361, 98.6407, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver73.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver73.scaleX = 1.03;
		shipquartersPinboardBtnDownOver73.scaleY = 1.03;
		shipquartersPinboardBtnDownOver73.angle = -0.9999;
		shipquartersPinboardBtnDownOver73.visible = false;

		// shipquartersPinboardBtnUp74
		const shipquartersPinboardBtnUp74 = this.add.image(636.9, 101.4, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp74.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver74
		const shipquartersPinboardBtnDownOver74 = this.add.image(631.8223, 101.6858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver74.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver74.scaleX = 1.03;
		shipquartersPinboardBtnDownOver74.scaleY = 1.03;
		shipquartersPinboardBtnDownOver74.angle = -0.9999;
		shipquartersPinboardBtnDownOver74.visible = false;

		// shipquartersPinboardBtnUp75
		const shipquartersPinboardBtnUp75 = this.add.image(662.5, 95.4, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp75.setOrigin(0, 0);
		shipquartersPinboardBtnUp75.scaleX = -1;

		// shipquartersPinboardBtnDownOver75
		const shipquartersPinboardBtnDownOver75 = this.add.image(658.0593, 94.961, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver75.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver75.scaleX = -1.03;
		shipquartersPinboardBtnDownOver75.scaleY = 1.03;
		shipquartersPinboardBtnDownOver75.angle = -0.9999;
		shipquartersPinboardBtnDownOver75.visible = false;

		// shipquartersPinboardBtnUp76
		const shipquartersPinboardBtnUp76 = this.add.image(660.2, 98.4, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp76.setOrigin(0, 0);
		shipquartersPinboardBtnUp76.scaleX = -1;

		// shipquartersPinboardBtnDownOver76
		const shipquartersPinboardBtnDownOver76 = this.add.image(655.7238, 98.1247, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver76.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver76.scaleX = -1.03;
		shipquartersPinboardBtnDownOver76.scaleY = 1.03;
		shipquartersPinboardBtnDownOver76.angle = -0.9999;
		shipquartersPinboardBtnDownOver76.visible = false;

		// shipquartersPinboardBtnUp77
		const shipquartersPinboardBtnUp77 = this.add.image(855.3, 127.3, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp77.setOrigin(0, 0);
		shipquartersPinboardBtnUp77.scaleX = -1;

		// shipquartersPinboardBtnDownOver77
		const shipquartersPinboardBtnDownOver77 = this.add.image(857.1593, 124.361, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver77.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver77.scaleX = -1.03;
		shipquartersPinboardBtnDownOver77.scaleY = 1.03;
		shipquartersPinboardBtnDownOver77.angle = -0.9999;
		shipquartersPinboardBtnDownOver77.visible = false;

		// shipquartersPinboardBtnUp78
		const shipquartersPinboardBtnUp78 = this.add.image(853, 130.3, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp78.setOrigin(0, 0);
		shipquartersPinboardBtnUp78.scaleX = -1;

		// shipquartersPinboardBtnDownOver78
		const shipquartersPinboardBtnDownOver78 = this.add.image(854.8238, 127.5247, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver78.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver78.scaleX = -1.03;
		shipquartersPinboardBtnDownOver78.scaleY = 1.03;
		shipquartersPinboardBtnDownOver78.angle = -0.9999;
		shipquartersPinboardBtnDownOver78.visible = false;

		// shipquartersPinboardBtnUp79
		const shipquartersPinboardBtnUp79 = this.add.image(882.9, 91.9, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp79.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver79
		const shipquartersPinboardBtnDownOver79 = this.add.image(885.061, 87.4407, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver79.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver79.scaleX = 1.03;
		shipquartersPinboardBtnDownOver79.scaleY = 1.03;
		shipquartersPinboardBtnDownOver79.angle = -0.9999;
		shipquartersPinboardBtnDownOver79.visible = false;

		// shipquartersPinboardBtnUp80
		const shipquartersPinboardBtnUp80 = this.add.image(885.2, 94.9, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp80.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver80
		const shipquartersPinboardBtnDownOver80 = this.add.image(887.5223, 90.4858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver80.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver80.scaleX = 1.03;
		shipquartersPinboardBtnDownOver80.scaleY = 1.03;
		shipquartersPinboardBtnDownOver80.angle = -0.9999;
		shipquartersPinboardBtnDownOver80.visible = false;

		// shipquartersPinboardBtnUp81
		const shipquartersPinboardBtnUp81 = this.add.image(894.2, 105, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp81.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver81
		const shipquartersPinboardBtnDownOver81 = this.add.image(896.861, 100.7407, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver81.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver81.scaleX = 1.03;
		shipquartersPinboardBtnDownOver81.scaleY = 1.03;
		shipquartersPinboardBtnDownOver81.angle = -0.9999;
		shipquartersPinboardBtnDownOver81.visible = false;

		// shipquartersPinboardBtnUp82
		const shipquartersPinboardBtnUp82 = this.add.image(896.5, 108, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp82.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver82
		const shipquartersPinboardBtnDownOver82 = this.add.image(899.3223, 103.7858, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver82.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver82.scaleX = 1.03;
		shipquartersPinboardBtnDownOver82.scaleY = 1.03;
		shipquartersPinboardBtnDownOver82.angle = -0.9999;
		shipquartersPinboardBtnDownOver82.visible = false;

		// shipquartersPinboardBtnUp83
		const shipquartersPinboardBtnUp83 = this.add.image(742.5, 170.4, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp83.setOrigin(0, 0);
		shipquartersPinboardBtnUp83.scaleX = -1;

		// shipquartersPinboardBtnDownOver83
		const shipquartersPinboardBtnDownOver83 = this.add.image(741.8593, 170.761, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver83.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver83.scaleX = -1.03;
		shipquartersPinboardBtnDownOver83.scaleY = 1.03;
		shipquartersPinboardBtnDownOver83.angle = -0.9999;
		shipquartersPinboardBtnDownOver83.visible = false;

		// shipquartersPinboardBtnUp84
		const shipquartersPinboardBtnUp84 = this.add.image(740.2, 173.4, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp84.setOrigin(0, 0);
		shipquartersPinboardBtnUp84.scaleX = -1;

		// shipquartersPinboardBtnDownOver84
		const shipquartersPinboardBtnDownOver84 = this.add.image(739.5238, 173.9247, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver84.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver84.scaleX = -1.03;
		shipquartersPinboardBtnDownOver84.scaleY = 1.03;
		shipquartersPinboardBtnDownOver84.angle = -0.9999;
		shipquartersPinboardBtnDownOver84.visible = false;

		// shipquartersPinboardBtnUp85
		const shipquartersPinboardBtnUp85 = this.add.image(817.2, 128.4, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp85.setOrigin(0, 0);
		shipquartersPinboardBtnUp85.scaleX = -1;

		// shipquartersPinboardBtnDownOver85
		const shipquartersPinboardBtnDownOver85 = this.add.image(817.9593, 126.261, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver85.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver85.scaleX = -1.03;
		shipquartersPinboardBtnDownOver85.scaleY = 1.03;
		shipquartersPinboardBtnDownOver85.angle = -0.9999;
		shipquartersPinboardBtnDownOver85.visible = false;

		// shipquartersPinboardBtnUp86
		const shipquartersPinboardBtnUp86 = this.add.image(814.9, 131.4, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp86.setOrigin(0, 0);
		shipquartersPinboardBtnUp86.scaleX = -1;

		// shipquartersPinboardBtnDownOver86
		const shipquartersPinboardBtnDownOver86 = this.add.image(815.6238, 129.4247, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver86.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver86.scaleX = -1.03;
		shipquartersPinboardBtnDownOver86.scaleY = 1.03;
		shipquartersPinboardBtnDownOver86.angle = -0.9999;
		shipquartersPinboardBtnDownOver86.visible = false;

		// shipquartersPinboardBtnUp87
		const shipquartersPinboardBtnUp87 = this.add.image(625.87, 137.098, "shipquarters", "DefineSprite_147");
		shipquartersPinboardBtnUp87.setOrigin(0, 0);
		shipquartersPinboardBtnUp87.scaleX = 0.22;
		shipquartersPinboardBtnUp87.scaleY = 0.22;

		// shipquartersPinboardBtnDownOver87
		const shipquartersPinboardBtnDownOver87 = this.add.image(621.0638, 138.6098, "shipquarters", "DefineSprite_147");
		shipquartersPinboardBtnDownOver87.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver87.scaleX = 0.2266;
		shipquartersPinboardBtnDownOver87.scaleY = 0.2266;
		shipquartersPinboardBtnDownOver87.angle = -0.9995;
		shipquartersPinboardBtnDownOver87.visible = false;

		// shipquartersPinboardBtnUp88
		const shipquartersPinboardBtnUp88 = this.add.image(640.7102, 95.9805, "shipquarters", "DefineSprite_150");
		shipquartersPinboardBtnUp88.setOrigin(0, 0);
		shipquartersPinboardBtnUp88.scaleX = 0.2199;
		shipquartersPinboardBtnUp88.scaleY = 0.2199;
		shipquartersPinboardBtnUp88.angle = -4.0301;

		// shipquartersPinboardBtnDownOver88
		const shipquartersPinboardBtnDownOver88 = this.add.image(635.588, 95.9767, "shipquarters", "DefineSprite_150");
		shipquartersPinboardBtnDownOver88.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver88.scaleX = 0.2265;
		shipquartersPinboardBtnDownOver88.scaleY = 0.2265;
		shipquartersPinboardBtnDownOver88.angle = -5.0274;
		shipquartersPinboardBtnDownOver88.visible = false;

		// shipquartersPinboardBtnUp89
		const shipquartersPinboardBtnUp89 = this.add.image(720.6217, 228.8191, "shipquarters", "DefineSprite_152");
		shipquartersPinboardBtnUp89.setOrigin(0, 0);
		shipquartersPinboardBtnUp89.scaleX = 0.1977;
		shipquartersPinboardBtnUp89.scaleY = 0.2094;
		shipquartersPinboardBtnUp89.angle = 14.9984;

		// shipquartersPinboardBtnDownOver89
		const shipquartersPinboardBtnDownOver89 = this.add.image(720.3209, 231.3163, "shipquarters", "DefineSprite_152");
		shipquartersPinboardBtnDownOver89.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver89.scaleX = 0.2036;
		shipquartersPinboardBtnDownOver89.scaleY = 0.2157;
		shipquartersPinboardBtnDownOver89.angle = 13.9988;
		shipquartersPinboardBtnDownOver89.visible = false;

		// shipquartersPinboardBtnUp90
		const shipquartersPinboardBtnUp90 = this.add.image(866.4912, 120.6029, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp90.setOrigin(0, 0);
		shipquartersPinboardBtnUp90.scaleX = 0.22;
		shipquartersPinboardBtnUp90.scaleY = 0.22;

		// shipquartersPinboardBtnDownOver90
		const shipquartersPinboardBtnDownOver90 = this.add.image(868.5298, 117.2405, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver90.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver90.scaleX = 0.2266;
		shipquartersPinboardBtnDownOver90.scaleY = 0.2266;
		shipquartersPinboardBtnDownOver90.angle = -0.9995;
		shipquartersPinboardBtnDownOver90.visible = false;

		// shipquartersPinboardBtnUp91
		const shipquartersPinboardBtnUp91 = this.add.image(811.1388, 190.1694, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp91.setOrigin(0, 0);
		shipquartersPinboardBtnUp91.scaleX = 0.1733;
		shipquartersPinboardBtnUp91.scaleY = 0.1733;
		shipquartersPinboardBtnUp91.angle = 16.7505;

		// shipquartersPinboardBtnDownOver91
		const shipquartersPinboardBtnDownOver91 = this.add.image(812.8635, 189.8505, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver91.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver91.scaleX = 0.1785;
		shipquartersPinboardBtnDownOver91.scaleY = 0.1785;
		shipquartersPinboardBtnDownOver91.angle = 15.749;
		shipquartersPinboardBtnDownOver91.visible = false;

		// shipquartersPinboardBtnUp92
		const shipquartersPinboardBtnUp92 = this.add.image(854.209, 181.3165, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp92.setOrigin(0, 0);
		shipquartersPinboardBtnUp92.scaleX = 0.1936;
		shipquartersPinboardBtnUp92.scaleY = 0.1936;
		shipquartersPinboardBtnUp92.angle = 12.472;

		// shipquartersPinboardBtnDownOver92
		const shipquartersPinboardBtnDownOver92 = this.add.image(856.9741, 179.9992, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver92.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver92.scaleX = 0.1994;
		shipquartersPinboardBtnDownOver92.scaleY = 0.1994;
		shipquartersPinboardBtnDownOver92.angle = 11.4716;
		shipquartersPinboardBtnDownOver92.visible = false;

		// shipquartersPinboardBtnUp93
		const shipquartersPinboardBtnUp93 = this.add.image(777.5517, 200.6225, "shipquarters", "DefineSprite_152");
		shipquartersPinboardBtnUp93.setOrigin(0, 0);
		shipquartersPinboardBtnUp93.scaleX = 0.22;
		shipquartersPinboardBtnUp93.scaleY = 0.233;
		shipquartersPinboardBtnUp93.angle = 33.7231;

		// shipquartersPinboardBtnDownOver93
		const shipquartersPinboardBtnDownOver93 = this.add.image(778.4519, 201.3192, "shipquarters", "DefineSprite_152");
		shipquartersPinboardBtnDownOver93.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver93.scaleX = 0.2266;
		shipquartersPinboardBtnDownOver93.scaleY = 0.24;
		shipquartersPinboardBtnDownOver93.angle = 32.7215;
		shipquartersPinboardBtnDownOver93.visible = false;

		// shipquartersPinboardBtnUp94
		const shipquartersPinboardBtnUp94 = this.add.image(697.4, 120.5, "shipquarters", "Shape_155");
		shipquartersPinboardBtnUp94.setOrigin(0, 0);
		shipquartersPinboardBtnUp94.scaleX = -1;

		// shipquartersPinboardBtnDownOver94
		const shipquartersPinboardBtnDownOver94 = this.add.image(694.4119, 120.1522, "shipquarters", "Shape_155");
		shipquartersPinboardBtnDownOver94.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver94.scaleX = -1.03;
		shipquartersPinboardBtnDownOver94.scaleY = 1.03;
		shipquartersPinboardBtnDownOver94.angle = -0.9999;
		shipquartersPinboardBtnDownOver94.visible = false;

		// shipquartersPinboardBtnUp95
		const shipquartersPinboardBtnUp95 = this.add.image(696, 116.5, "shipquarters", "Shape_104");
		shipquartersPinboardBtnUp95.setOrigin(0, 0);
		shipquartersPinboardBtnUp95.scaleX = -1;

		// shipquartersPinboardBtnDownOver95
		const shipquartersPinboardBtnDownOver95 = this.add.image(692.9593, 116.061, "shipquarters", "Shape_104");
		shipquartersPinboardBtnDownOver95.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver95.scaleX = -1.03;
		shipquartersPinboardBtnDownOver95.scaleY = 1.03;
		shipquartersPinboardBtnDownOver95.angle = -0.9999;
		shipquartersPinboardBtnDownOver95.visible = false;

		// shipquartersPinboardBtnUp96
		const shipquartersPinboardBtnUp96 = this.add.image(693.7, 119.5, "shipquarters", "Shape_14");
		shipquartersPinboardBtnUp96.setOrigin(0, 0);
		shipquartersPinboardBtnUp96.scaleX = -1;

		// shipquartersPinboardBtnDownOver96
		const shipquartersPinboardBtnDownOver96 = this.add.image(690.6238, 119.2247, "shipquarters", "Shape_14");
		shipquartersPinboardBtnDownOver96.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver96.scaleX = -1.03;
		shipquartersPinboardBtnDownOver96.scaleY = 1.03;
		shipquartersPinboardBtnDownOver96.angle = -0.9999;
		shipquartersPinboardBtnDownOver96.visible = false;

		// shipquartersPinboardBtnUp97
		const shipquartersPinboardBtnUp97 = this.add.image(625.07, 134.698, "shipquarters", "DefineSprite_147");
		shipquartersPinboardBtnUp97.setOrigin(0, 0);
		shipquartersPinboardBtnUp97.scaleX = 0.22;
		shipquartersPinboardBtnUp97.scaleY = 0.22;

		// shipquartersPinboardBtnDownOver97
		const shipquartersPinboardBtnDownOver97 = this.add.image(620.1638, 136.1098, "shipquarters", "DefineSprite_147");
		shipquartersPinboardBtnDownOver97.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver97.scaleX = 0.2266;
		shipquartersPinboardBtnDownOver97.scaleY = 0.2266;
		shipquartersPinboardBtnDownOver97.angle = -0.9995;
		shipquartersPinboardBtnDownOver97.visible = false;

		// shipquartersPinboardBtnUp98
		const shipquartersPinboardBtnUp98 = this.add.image(639.9102, 93.5805, "shipquarters", "DefineSprite_150");
		shipquartersPinboardBtnUp98.setOrigin(0, 0);
		shipquartersPinboardBtnUp98.scaleX = 0.2199;
		shipquartersPinboardBtnUp98.scaleY = 0.2199;
		shipquartersPinboardBtnUp98.angle = -4.0301;

		// shipquartersPinboardBtnDownOver98
		const shipquartersPinboardBtnDownOver98 = this.add.image(634.788, 93.4767, "shipquarters", "DefineSprite_150");
		shipquartersPinboardBtnDownOver98.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver98.scaleX = 0.2265;
		shipquartersPinboardBtnDownOver98.scaleY = 0.2265;
		shipquartersPinboardBtnDownOver98.angle = -5.0274;
		shipquartersPinboardBtnDownOver98.visible = false;

		// shipquartersPinboardBtnUp99
		const shipquartersPinboardBtnUp99 = this.add.image(865.6912, 118.2029, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp99.setOrigin(0, 0);
		shipquartersPinboardBtnUp99.scaleX = 0.22;
		shipquartersPinboardBtnUp99.scaleY = 0.22;

		// shipquartersPinboardBtnDownOver99
		const shipquartersPinboardBtnDownOver99 = this.add.image(867.7298, 114.8405, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver99.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver99.scaleX = 0.2266;
		shipquartersPinboardBtnDownOver99.scaleY = 0.2266;
		shipquartersPinboardBtnDownOver99.angle = -0.9995;
		shipquartersPinboardBtnDownOver99.visible = false;

		// shipquartersPinboardBtnUp100
		const shipquartersPinboardBtnUp100 = this.add.image(810.3388, 187.7694, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp100.setOrigin(0, 0);
		shipquartersPinboardBtnUp100.scaleX = 0.1733;
		shipquartersPinboardBtnUp100.scaleY = 0.1733;
		shipquartersPinboardBtnUp100.angle = 16.7505;

		// shipquartersPinboardBtnDownOver100
		const shipquartersPinboardBtnDownOver100 = this.add.image(811.9635, 187.3505, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver100.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver100.scaleX = 0.1785;
		shipquartersPinboardBtnDownOver100.scaleY = 0.1785;
		shipquartersPinboardBtnDownOver100.angle = 15.749;
		shipquartersPinboardBtnDownOver100.visible = false;

		// shipquartersPinboardBtnUp101
		const shipquartersPinboardBtnUp101 = this.add.image(853.409, 178.9165, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnUp101.setOrigin(0, 0);
		shipquartersPinboardBtnUp101.scaleX = 0.1936;
		shipquartersPinboardBtnUp101.scaleY = 0.1936;
		shipquartersPinboardBtnUp101.angle = 12.472;

		// shipquartersPinboardBtnDownOver101
		const shipquartersPinboardBtnDownOver101 = this.add.image(856.1741, 177.5992, "shipquarters", "DefineSprite_154");
		shipquartersPinboardBtnDownOver101.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver101.scaleX = 0.1994;
		shipquartersPinboardBtnDownOver101.scaleY = 0.1994;
		shipquartersPinboardBtnDownOver101.angle = 11.4716;
		shipquartersPinboardBtnDownOver101.visible = false;

		// shipquartersBackground173
		const shipquartersBackground173 = this.add.image(1292.5, 130.9, "shipquarters", "Shape_173");
		shipquartersBackground173.setOrigin(0, 0);

		// shipquartersBackground174
		const shipquartersBackground174 = this.add.image(1322.5, 40.1, "shipquarters", "Shape_174");
		shipquartersBackground174.setOrigin(0, 0);

		// shipquartersBackground21Part2
		const shipquartersBackground21Part2 = this.add.image(1462.3, 45.1, "shipquarters", "Shape_21");
		shipquartersBackground21Part2.setOrigin(0, 0);

		// shipquartersBackground21Part3
		const shipquartersBackground21Part3 = this.add.image(1327.3, 83.6, "shipquarters", "Shape_21");
		shipquartersBackground21Part3.setOrigin(0, 0);

		// shipquartersBackground21Part4
		const shipquartersBackground21Part4 = this.add.image(1463.3, 277.6, "shipquarters", "Shape_21");
		shipquartersBackground21Part4.setOrigin(0, 0);

		// shipquartersBackground15Part70
		const shipquartersBackground15Part70 = this.add.image(1449.8, 48.6, "shipquarters", "Shape_15");
		shipquartersBackground15Part70.setOrigin(0, 0);

		// shipquartersBackground15Part71
		const shipquartersBackground15Part71 = this.add.image(1324.8, 93.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part71.setOrigin(0, 0);

		// shipquartersBackground15Part72
		const shipquartersBackground15Part72 = this.add.image(1455.8, 278.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part72.setOrigin(0, 0);

		// shipquartersBackground15Part73
		const shipquartersBackground15Part73 = this.add.image(1465.3, 268.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part73.setOrigin(0, 0);

		// shipquartersBackground15Part74
		const shipquartersBackground15Part74 = this.add.image(1468.3, 59.1, "shipquarters", "Shape_15");
		shipquartersBackground15Part74.setOrigin(0, 0);

		// shipquartersBackground175
		const shipquartersBackground175 = this.add.image(1434.5, 140.4, "shipquarters", "Shape_175");
		shipquartersBackground175.setOrigin(0, 0);

		// shipquartersBackground176
		const shipquartersBackground176 = this.add.image(289, 269.1, "shipquarters", "Shape_176");
		shipquartersBackground176.setOrigin(0, 0);

		// shipquartersBackground14Part109
		const shipquartersBackground14Part109 = this.add.image(302.8, 284.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part109.setOrigin(0, 0);

		// shipquartersBackground14Part110
		const shipquartersBackground14Part110 = this.add.image(306.8, 289.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part110.setOrigin(0, 0);

		// shipquartersBackground14Part111
		const shipquartersBackground14Part111 = this.add.image(310.3, 281.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part111.setOrigin(0, 0);

		// shipquartersBackground14Part112
		const shipquartersBackground14Part112 = this.add.image(320.3, 281.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part112.setOrigin(0, 0);

		// shipquartersBackground14Part113
		const shipquartersBackground14Part113 = this.add.image(315.3, 291.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part113.setOrigin(0, 0);

		// shipquartersBackground14Part114
		const shipquartersBackground14Part114 = this.add.image(306.3, 297.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part114.setOrigin(0, 0);

		// shipquartersBackground14Part115
		const shipquartersBackground14Part115 = this.add.image(506.8, 301.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part115.setOrigin(0, 0);

		// shipquartersBackground14Part116
		const shipquartersBackground14Part116 = this.add.image(510.8, 306.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part116.setOrigin(0, 0);

		// shipquartersBackground14Part117
		const shipquartersBackground14Part117 = this.add.image(504.8, 317.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part117.setOrigin(0, 0);

		// shipquartersBackground177
		const shipquartersBackground177 = this.add.image(322.2, 257, "shipquarters", "Shape_177");
		shipquartersBackground177.setOrigin(0, 0);

		// shipquartersBackground46Part2
		const shipquartersBackground46Part2 = this.add.image(18.6129, 197.15, "shipquarters", "Shape_46");
		shipquartersBackground46Part2.setOrigin(0, 0);
		shipquartersBackground46Part2.scaleX = 1.25;
		shipquartersBackground46Part2.scaleY = 1.2;
		shipquartersBackground46Part2.angle = -3.0005;

		// shipquartersBackground185
		const shipquartersBackground185 = this.add.image(52.3, 57.3, "shipquarters", "DefineSprite_185");
		shipquartersBackground185.setOrigin(0, 0);

		// shipquartersBackground186
		const shipquartersBackground186 = this.add.image(1502.2436, 289.5612, "shipquarters", "Shape_186");
		shipquartersBackground186.setOrigin(0, 0);
		shipquartersBackground186.angle = -15;

		// shipquartersBackground186Part2
		const shipquartersBackground186Part2 = this.add.image(1331.4209, 233.1001, "shipquarters", "Shape_186");
		shipquartersBackground186Part2.setOrigin(0, 0);
		shipquartersBackground186Part2.scaleX = -0.9989;
		shipquartersBackground186Part2.scaleY = 0.9989;
		shipquartersBackground186Part2.angle = 21.3193;

		// shipquartersBackground186Part3
		const shipquartersBackground186Part3 = this.add.image(1160.0811, 213.7371, "shipquarters", "Shape_186");
		shipquartersBackground186Part3.setOrigin(0, 0);
		shipquartersBackground186Part3.scaleX = 0.999;
		shipquartersBackground186Part3.scaleY = 0.999;
		shipquartersBackground186Part3.angle = -25.0001;

		// shipquartersBackground186Part4
		const shipquartersBackground186Part4 = this.add.image(946.3711, 255.2655, "shipquarters", "Shape_186");
		shipquartersBackground186Part4.setOrigin(0, 0);
		shipquartersBackground186Part4.scaleX = 0.9988;
		shipquartersBackground186Part4.scaleY = 0.9988;
		shipquartersBackground186Part4.angle = -22.2874;

		// shipquartersBackground187
		const shipquartersBackground187 = this.add.image(1010.5, 232.2, "shipquarters", "Shape_187");
		shipquartersBackground187.setOrigin(0, 0);

		// shipquartersBackground14Part118
		const shipquartersBackground14Part118 = this.add.image(1042.8, 235.9, "shipquarters", "Shape_14");
		shipquartersBackground14Part118.setOrigin(0, 0);

		// shipquartersBackground188
		const shipquartersBackground188 = this.add.image(1011.6, 254.8, "shipquarters", "Shape_188");
		shipquartersBackground188.setOrigin(0, 0);

		// shipquartersBackground189
		const shipquartersBackground189 = this.add.image(873.7, 208.2, "shipquarters", "Shape_189");
		shipquartersBackground189.setOrigin(0, 0);

		// shipquartersBackground190
		const shipquartersBackground190 = this.add.image(889.7723, 308.435, "shipquarters", "Shape_190");
		shipquartersBackground190.setOrigin(0, 0);
		shipquartersBackground190.scaleX = 0.999;
		shipquartersBackground190.scaleY = 0.999;
		shipquartersBackground190.angle = -5;

		// shipquartersBackground15Part75
		const shipquartersBackground15Part75 = this.add.image(892.5365, 310.2012, "shipquarters", "Shape_15");
		shipquartersBackground15Part75.setOrigin(0, 0);
		shipquartersBackground15Part75.scaleX = 0.999;
		shipquartersBackground15Part75.scaleY = 0.999;
		shipquartersBackground15Part75.angle = -5;

		// shipquartersBackground190Part2
		const shipquartersBackground190Part2 = this.add.image(1251.7102, 259.4691, "shipquarters", "Shape_190");
		shipquartersBackground190Part2.setOrigin(0, 0);
		shipquartersBackground190Part2.angle = 14.9985;

		// shipquartersBackground15Part76
		const shipquartersBackground15Part76 = this.add.image(1253.6926, 261.9988, "shipquarters", "Shape_15");
		shipquartersBackground15Part76.setOrigin(0, 0);
		shipquartersBackground15Part76.angle = 14.9985;

		// shipquartersBackground190Part3
		const shipquartersBackground190Part3 = this.add.image(1449.9383, 321.6302, "shipquarters", "Shape_190");
		shipquartersBackground190Part3.setOrigin(0, 0);
		shipquartersBackground190Part3.scaleX = 0.999;
		shipquartersBackground190Part3.scaleY = 0.999;
		shipquartersBackground190Part3.angle = -8.0004;

		// shipquartersBackground15Part77
		const shipquartersBackground15Part77 = this.add.image(1452.7456, 323.2274, "shipquarters", "Shape_15");
		shipquartersBackground15Part77.setOrigin(0, 0);
		shipquartersBackground15Part77.scaleX = 0.999;
		shipquartersBackground15Part77.scaleY = 0.999;
		shipquartersBackground15Part77.angle = -8.0004;

		// shipquartersBackground186Part5
		const shipquartersBackground186Part5 = this.add.image(1230.4174, 207.1925, "shipquarters", "Shape_186");
		shipquartersBackground186Part5.setOrigin(0, 0);
		shipquartersBackground186Part5.scaleX = 0.997;
		shipquartersBackground186Part5.scaleY = 0.997;
		shipquartersBackground186Part5.angle = 8.0006;

		// shipquartersBackground186Part6
		const shipquartersBackground186Part6 = this.add.image(1440.5, 283.5, "shipquarters", "Shape_186");
		shipquartersBackground186Part6.setOrigin(0, 0);

		// shipquartersBackground186Part7
		const shipquartersBackground186Part7 = this.add.image(1303.7529, 268.5689, "shipquarters", "Shape_186");
		shipquartersBackground186Part7.setOrigin(0, 0);
		shipquartersBackground186Part7.scaleX = 0.999;
		shipquartersBackground186Part7.scaleY = 0.999;
		shipquartersBackground186Part7.angle = -14.9995;

		// shipquartersBackground191
		const shipquartersBackground191 = this.add.image(953.5, 208.6, "shipquarters", "Shape_191");
		shipquartersBackground191.setOrigin(0, 0);

		// shipquartersBackground200
		const shipquartersBackground200 = this.add.image(512.3, 179.1, "shipquarters", "DefineSprite_200");
		shipquartersBackground200.setOrigin(0, 0);

		// shipquartersBackground201
		const shipquartersBackground201 = this.add.image(594.9, 279.3, "shipquarters", "Shape_201");
		shipquartersBackground201.setOrigin(0, 0);

		// shipquartersBackground202
		const shipquartersBackground202 = this.add.image(687.8, 288.8, "shipquarters", "Shape_202");
		shipquartersBackground202.setOrigin(0, 0);

		// shipquartersBackground203
		const shipquartersBackground203 = this.add.image(734.9, 230.8, "shipquarters", "Shape_203");
		shipquartersBackground203.setOrigin(0, 0);

		// shipquartersBackground204
		const shipquartersBackground204 = this.add.image(749.3, 295.9, "shipquarters", "Shape_204");
		shipquartersBackground204.setOrigin(0, 0);

		// shipquartersBackground205
		const shipquartersBackground205 = this.add.image(905.1, 269.8, "shipquarters", "Shape_205");
		shipquartersBackground205.setOrigin(0, 0);

		// shipquartersBackground14Part119
		const shipquartersBackground14Part119 = this.add.image(929.8, 287.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part119.setOrigin(0, 0);

		// shipquartersBackground14Part120
		const shipquartersBackground14Part120 = this.add.image(937.3, 285.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part120.setOrigin(0, 0);

		// shipquartersBackground14Part121
		const shipquartersBackground14Part121 = this.add.image(954.3, 303.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part121.setOrigin(0, 0);

		// shipquartersBackground14Part122
		const shipquartersBackground14Part122 = this.add.image(982.8, 304.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part122.setOrigin(0, 0);

		// shipquartersBackground206
		const shipquartersBackground206 = this.add.image(1034.6, 263.6, "shipquarters", "Shape_206");
		shipquartersBackground206.setOrigin(0, 0);

		// shipquartersBackground207
		const shipquartersBackground207 = this.add.image(1068.3113, 288.3701, "shipquarters", "Shape_207");
		shipquartersBackground207.setOrigin(0, 0);
		shipquartersBackground207.scaleX = 0.75;
		shipquartersBackground207.scaleY = 0.75;
		shipquartersBackground207.angle = 23.4994;

		// shipquartersBackground208
		const shipquartersBackground208 = this.add.image(1097.1, 233, "shipquarters", "Shape_208");
		shipquartersBackground208.setOrigin(0, 0);

		// shipquartersBackground207Part2
		const shipquartersBackground207Part2 = this.add.image(1128.3, 276.3, "shipquarters", "Shape_207");
		shipquartersBackground207Part2.setOrigin(0, 0);

		// shipquartersBackground209
		const shipquartersBackground209 = this.add.image(1026.7, 301, "shipquarters", "Shape_209");
		shipquartersBackground209.setOrigin(0, 0);

		// shipquartersBackground190Part4
		const shipquartersBackground190Part4 = this.add.image(1094.8941, 316.6001, "shipquarters", "Shape_190");
		shipquartersBackground190Part4.setOrigin(0, 0);
		shipquartersBackground190Part4.scaleX = 0.999;
		shipquartersBackground190Part4.scaleY = 0.999;
		shipquartersBackground190Part4.angle = -9.9996;

		// shipquartersBackground15Part78
		const shipquartersBackground15Part78 = this.add.image(1097.7887, 318.114, "shipquarters", "Shape_15");
		shipquartersBackground15Part78.setOrigin(0, 0);
		shipquartersBackground15Part78.scaleX = 0.999;
		shipquartersBackground15Part78.scaleY = 0.999;
		shipquartersBackground15Part78.angle = -9.9996;

		// shipquartersBackground186Part8
		const shipquartersBackground186Part8 = this.add.image(1042.699, 292.0603, "shipquarters", "Shape_186");
		shipquartersBackground186Part8.setOrigin(0, 0);
		shipquartersBackground186Part8.scaleX = -0.9964;
		shipquartersBackground186Part8.scaleY = 0.9964;
		shipquartersBackground186Part8.angle = -9.5365;

		// shipquartersBackground186Part9
		const shipquartersBackground186Part9 = this.add.image(1151.5064, 309.3781, "shipquarters", "Shape_186");
		shipquartersBackground186Part9.setOrigin(0, 0);
		shipquartersBackground186Part9.scaleX = 0.999;
		shipquartersBackground186Part9.scaleY = 0.999;
		shipquartersBackground186Part9.angle = 18.5551;

		// shipquartersBackground30Part2
		const shipquartersBackground30Part2 = this.add.image(1064.4, 333.3, "shipquarters", "Shape_30");
		shipquartersBackground30Part2.setOrigin(0, 0);

		// shipquartersBackground30Part3
		const shipquartersBackground30Part3 = this.add.image(1086.5352, 332.2404, "shipquarters", "Shape_30");
		shipquartersBackground30Part3.setOrigin(0, 0);
		shipquartersBackground30Part3.angle = -29.9999;

		// shipquartersBackground210
		const shipquartersBackground210 = this.add.image(1255.7, 226.3, "shipquarters", "Shape_210");
		shipquartersBackground210.setOrigin(0, 0);

		// shipquartersBackground15Part79
		const shipquartersBackground15Part79 = this.add.image(1269.6, 258.4, "shipquarters", "Shape_15");
		shipquartersBackground15Part79.setOrigin(0, 0);

		// shipquartersBackground211
		const shipquartersBackground211 = this.add.image(1284, 219.8, "shipquarters", "Shape_211");
		shipquartersBackground211.setOrigin(0, 0);

		// shipquartersBackground212
		const shipquartersBackground212 = this.add.image(1386.5, 271.5, "shipquarters", "Shape_212");
		shipquartersBackground212.setOrigin(0, 0);

		// shipquartersBackground212Part2
		const shipquartersBackground212Part2 = this.add.image(1359.9, 263.6, "shipquarters", "Shape_212");
		shipquartersBackground212Part2.setOrigin(0, 0);

		// shipquartersBackground212Part3
		const shipquartersBackground212Part3 = this.add.image(1349.9, 293.6, "shipquarters", "Shape_212");
		shipquartersBackground212Part3.setOrigin(0, 0);

		// shipquartersBackground212Part4
		const shipquartersBackground212Part4 = this.add.image(1376.4, 301.4, "shipquarters", "Shape_212");
		shipquartersBackground212Part4.setOrigin(0, 0);

		// shipquartersBackground213
		const shipquartersBackground213 = this.add.image(1182, 38.6, "shipquarters", "Shape_213");
		shipquartersBackground213.setOrigin(0, 0);

		// shipquartersBackground214
		const shipquartersBackground214 = this.add.image(1180.7, 14.6, "shipquarters", "Shape_214");
		shipquartersBackground214.setOrigin(0, 0);

		// shipquartersBackground214Part2
		const shipquartersBackground214Part2 = this.add.image(1180.7, 36.6, "shipquarters", "Shape_214");
		shipquartersBackground214Part2.setOrigin(0, 0);

		// shipquartersBackground215
		const shipquartersBackground215 = this.add.image(1185.2, 26, "shipquarters", "Shape_215");
		shipquartersBackground215.setOrigin(0, 0);

		// shipquartersBackground214Part3
		const shipquartersBackground214Part3 = this.add.image(1180.7, -7.4, "shipquarters", "Shape_214");
		shipquartersBackground214Part3.setOrigin(0, 0);

		// shipquartersBackground215Part2
		const shipquartersBackground215Part2 = this.add.image(1185.2, 4, "shipquarters", "Shape_215");
		shipquartersBackground215Part2.setOrigin(0, 0);

		// shipquartersBackground215Part3
		const shipquartersBackground215Part3 = this.add.image(1185.2, 46.2, "shipquarters", "Shape_215");
		shipquartersBackground215Part3.setOrigin(0, 0);

		// shipquartersBackground215Part4
		const shipquartersBackground215Part4 = this.add.image(1185.2, -18, "shipquarters", "Shape_215");
		shipquartersBackground215Part4.setOrigin(0, 0);

		// shipquartersBackground216
		const shipquartersBackground216 = this.add.image(1135.9, 56.6, "shipquarters", "Shape_216");
		shipquartersBackground216.setOrigin(0, 0);

		// shipquartersBackground217
		const shipquartersBackground217 = this.add.image(1154.2, 55.5, "shipquarters", "Shape_217");
		shipquartersBackground217.setOrigin(0, 0);

		// shipquartersBackground217Part2
		const shipquartersBackground217Part2 = this.add.image(1225.6, 55.5, "shipquarters", "Shape_217");
		shipquartersBackground217Part2.setOrigin(0, 0);
		shipquartersBackground217Part2.scaleX = -1;

		// shipquartersBackground218
		const shipquartersBackground218 = this.add.image(1189.5, 54.8, "shipquarters", "Shape_218");
		shipquartersBackground218.setOrigin(0, 0);

		// shipquartersBackground218Part2
		const shipquartersBackground218Part2 = this.add.image(1188.9, 54.8, "shipquarters", "Shape_218");
		shipquartersBackground218Part2.setOrigin(0, 0);
		shipquartersBackground218Part2.scaleX = -1;

		// shipquartersBackground219
		const shipquartersBackground219 = this.add.image(1198.3, 74.8, "shipquarters", "Shape_219");
		shipquartersBackground219.setOrigin(0, 0);

		// shipquartersBackground14Part123
		const shipquartersBackground14Part123 = this.add.image(1201, 77.4, "shipquarters", "Shape_14");
		shipquartersBackground14Part123.setOrigin(0, 0);

		// shipquartersBackground219Part2
		const shipquartersBackground219Part2 = this.add.image(1169.7, 75, "shipquarters", "Shape_219");
		shipquartersBackground219Part2.setOrigin(0, 0);

		// shipquartersBackground14Part124
		const shipquartersBackground14Part124 = this.add.image(1172.4, 77.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part124.setOrigin(0, 0);

		// shipquartersBackground219Part3
		const shipquartersBackground219Part3 = this.add.image(1212.5, 78.7, "shipquarters", "Shape_219");
		shipquartersBackground219Part3.setOrigin(0, 0);

		// shipquartersBackground14Part125
		const shipquartersBackground14Part125 = this.add.image(1215.2, 81.3, "shipquarters", "Shape_14");
		shipquartersBackground14Part125.setOrigin(0, 0);

		// shipquartersBackground219Part4
		const shipquartersBackground219Part4 = this.add.image(1156.7, 78.7, "shipquarters", "Shape_219");
		shipquartersBackground219Part4.setOrigin(0, 0);

		// shipquartersBackground14Part126
		const shipquartersBackground14Part126 = this.add.image(1159.4, 81.3, "shipquarters", "Shape_14");
		shipquartersBackground14Part126.setOrigin(0, 0);

		// shipquartersBackground220
		const shipquartersBackground220 = this.add.image(1116.1, 99, "shipquarters", "Shape_220");
		shipquartersBackground220.setOrigin(0, 0);

		// shipquartersBackground221
		const shipquartersBackground221 = this.add.image(1241.5, 137.4, "shipquarters", "Shape_221");
		shipquartersBackground221.setOrigin(0, 0);

		// shipquartersBackground221Part2
		const shipquartersBackground221Part2 = this.add.image(1205.898, 123.6063, "shipquarters", "Shape_221");
		shipquartersBackground221Part2.setOrigin(0, 0);
		shipquartersBackground221Part2.scaleX = 0.9998;
		shipquartersBackground221Part2.scaleY = 0.9998;
		shipquartersBackground221Part2.angle = 2.7607;

		// shipquartersBackground221Part3
		const shipquartersBackground221Part3 = this.add.image(1145.0147, 123.419, "shipquarters", "Shape_221");
		shipquartersBackground221Part3.setOrigin(0, 0);
		shipquartersBackground221Part3.scaleX = 0.9988;
		shipquartersBackground221Part3.scaleY = 0.9988;
		shipquartersBackground221Part3.angle = -0.0341;

		// shipquartersBackground221Part4
		const shipquartersBackground221Part4 = this.add.image(1107.114, 138.2956, "shipquarters", "Shape_221");
		shipquartersBackground221Part4.setOrigin(0, 0);
		shipquartersBackground221Part4.scaleX = 0.9998;
		shipquartersBackground221Part4.scaleY = 0.9998;
		shipquartersBackground221Part4.angle = -3.0322;

		// shipquartersBackground222
		const shipquartersBackground222 = this.add.image(1157.9, 171.1, "shipquarters", "Shape_222");
		shipquartersBackground222.setOrigin(0, 0);

		// shipquartersBackground14Part127
		const shipquartersBackground14Part127 = this.add.image(1164.6998, 181.8999, "shipquarters", "Shape_14");
		shipquartersBackground14Part127.setOrigin(0, 0);
		shipquartersBackground14Part127.angle = 89.993;

		// shipquartersBackground222Part2
		const shipquartersBackground222Part2 = this.add.image(1207.4, 171.6, "shipquarters", "Shape_222");
		shipquartersBackground222Part2.setOrigin(0, 0);

		// shipquartersBackground14Part128
		const shipquartersBackground14Part128 = this.add.image(1214.1998, 182.3999, "shipquarters", "Shape_14");
		shipquartersBackground14Part128.setOrigin(0, 0);
		shipquartersBackground14Part128.angle = 89.993;

		// shipquartersBackground223
		const shipquartersBackground223 = this.add.image(1135.9, 140.1, "shipquarters", "Shape_223");
		shipquartersBackground223.setOrigin(0, 0);

		// shipquartersBackground224
		const shipquartersBackground224 = this.add.image(1234.5, 148.1, "shipquarters", "Shape_224");
		shipquartersBackground224.setOrigin(0, 0);

		// shipquartersBackground225
		const shipquartersBackground225 = this.add.image(1203, 135.1, "shipquarters", "Shape_225");
		shipquartersBackground225.setOrigin(0, 0);

		// shipquartersBackground224Part2
		const shipquartersBackground224Part2 = this.add.image(1147.5, 148.1, "shipquarters", "Shape_224");
		shipquartersBackground224Part2.setOrigin(0, 0);
		shipquartersBackground224Part2.scaleX = -1;

		// shipquartersBackground225Part2
		const shipquartersBackground225Part2 = this.add.image(1179.5, 134.6, "shipquarters", "Shape_225");
		shipquartersBackground225Part2.setOrigin(0, 0);
		shipquartersBackground225Part2.scaleX = -1;

		// shipquartersBackground226
		const shipquartersBackground226 = this.add.image(1253.5, 159, "shipquarters", "Shape_226");
		shipquartersBackground226.setOrigin(0, 0);

		// shipquartersBackground14Part129
		const shipquartersBackground14Part129 = this.add.image(1255.9, 161.7, "shipquarters", "Shape_14");
		shipquartersBackground14Part129.setOrigin(0, 0);

		// shipquartersBackground226Part2
		const shipquartersBackground226Part2 = this.add.image(1217.5, 144.5, "shipquarters", "Shape_226");
		shipquartersBackground226Part2.setOrigin(0, 0);

		// shipquartersBackground14Part130
		const shipquartersBackground14Part130 = this.add.image(1219.9, 147.2, "shipquarters", "Shape_14");
		shipquartersBackground14Part130.setOrigin(0, 0);

		// shipquartersBackground226Part3
		const shipquartersBackground226Part3 = this.add.image(1153, 143.5, "shipquarters", "Shape_226");
		shipquartersBackground226Part3.setOrigin(0, 0);

		// shipquartersBackground14Part131
		const shipquartersBackground14Part131 = this.add.image(1155.4, 146.2, "shipquarters", "Shape_14");
		shipquartersBackground14Part131.setOrigin(0, 0);

		// shipquartersBackground226Part4
		const shipquartersBackground226Part4 = this.add.image(1116.5, 158, "shipquarters", "Shape_226");
		shipquartersBackground226Part4.setOrigin(0, 0);

		// shipquartersBackground14Part132
		const shipquartersBackground14Part132 = this.add.image(1118.9, 160.7, "shipquarters", "Shape_14");
		shipquartersBackground14Part132.setOrigin(0, 0);

		// shipquartersBackground222Part3
		const shipquartersBackground222Part3 = this.add.image(1252.9, 166.6, "shipquarters", "Shape_222");
		shipquartersBackground222Part3.setOrigin(0, 0);

		// shipquartersBackground14Part133
		const shipquartersBackground14Part133 = this.add.image(1259.6998, 177.3999, "shipquarters", "Shape_14");
		shipquartersBackground14Part133.setOrigin(0, 0);
		shipquartersBackground14Part133.angle = 89.993;

		// shipquartersBackground222Part4
		const shipquartersBackground222Part4 = this.add.image(1216.4, 152.1, "shipquarters", "Shape_222");
		shipquartersBackground222Part4.setOrigin(0, 0);

		// shipquartersBackground14Part134
		const shipquartersBackground14Part134 = this.add.image(1223.1998, 162.8999, "shipquarters", "Shape_14");
		shipquartersBackground14Part134.setOrigin(0, 0);
		shipquartersBackground14Part134.angle = 89.993;

		// shipquartersBackground222Part5
		const shipquartersBackground222Part5 = this.add.image(1152.4, 151.6, "shipquarters", "Shape_222");
		shipquartersBackground222Part5.setOrigin(0, 0);

		// shipquartersBackground14Part135
		const shipquartersBackground14Part135 = this.add.image(1159.1998, 162.3999, "shipquarters", "Shape_14");
		shipquartersBackground14Part135.setOrigin(0, 0);
		shipquartersBackground14Part135.angle = 89.993;

		// shipquartersBackground222Part6
		const shipquartersBackground222Part6 = this.add.image(1115.9, 165.6, "shipquarters", "Shape_222");
		shipquartersBackground222Part6.setOrigin(0, 0);

		// shipquartersBackground14Part136
		const shipquartersBackground14Part136 = this.add.image(1122.6998, 176.3999, "shipquarters", "Shape_14");
		shipquartersBackground14Part136.setOrigin(0, 0);
		shipquartersBackground14Part136.angle = 89.993;

		// shipquartersBackground227
		const shipquartersBackground227 = this.add.image(1182.9, 184.1, "shipquarters", "Shape_227");
		shipquartersBackground227.setOrigin(0, 0);

		// shipquartersBackground226Part5
		const shipquartersBackground226Part5 = this.add.image(1184, 187.1, "shipquarters", "Shape_226");
		shipquartersBackground226Part5.setOrigin(0, 0);

		// shipquartersBackground14Part137
		const shipquartersBackground14Part137 = this.add.image(1186.4, 189.8, "shipquarters", "Shape_14");
		shipquartersBackground14Part137.setOrigin(0, 0);

		// shipquartersBackground14Part138
		const shipquartersBackground14Part138 = this.add.image(1186.7, 203.5, "shipquarters", "Shape_14");
		shipquartersBackground14Part138.setOrigin(0, 0);

		// shipquartersBackground235
		const shipquartersBackground235 = this.add.sprite(1264.4, 91.9, "shipquarters", "DefineSprite_235/DefineSprite_235_0001");
		shipquartersBackground235.setOrigin(0, 0);
		shipquartersBackground235.scaleX = -1;

		// shipquartersBackground236
		const shipquartersBackground236 = this.add.sprite(1129.9, 98.9, "shipquarters", "DefineSprite_236/DefineSprite_236_0001");
		shipquartersBackground236.setOrigin(0, 0);
		shipquartersBackground236.scaleX = -1;

		// shipquartersBackground237
		const shipquartersBackground237 = this.add.image(1469.7, -43.4, "shipquarters", "Shape_237");
		shipquartersBackground237.setOrigin(0, 0);

		// shipquartersBackground14Part139
		const shipquartersBackground14Part139 = this.add.image(1517.8, 222.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part139.setOrigin(0, 0);

		// shipquartersBackground14Part140
		const shipquartersBackground14Part140 = this.add.image(1524.3, 222.6, "shipquarters", "Shape_14");
		shipquartersBackground14Part140.setOrigin(0, 0);

		// shipquartersBackground14Part141
		const shipquartersBackground14Part141 = this.add.image(1521.8, 227.1, "shipquarters", "Shape_14");
		shipquartersBackground14Part141.setOrigin(0, 0);

		// shipquartersBackground238
		const shipquartersBackground238 = this.add.image(516, 435.1, "shipquarters", "Shape_238");
		shipquartersBackground238.setOrigin(0, 0);

		// shipquartersBackground14Part142
		const shipquartersBackground14Part142 = this.add.image(670.3, 523.5, "shipquarters", "Shape_14");
		shipquartersBackground14Part142.setOrigin(0, 0);

		// shipquartersBackground14Part143
		const shipquartersBackground14Part143 = this.add.image(670.8, 530, "shipquarters", "Shape_14");
		shipquartersBackground14Part143.setOrigin(0, 0);

		// shipquartersBackground14Part144
		const shipquartersBackground14Part144 = this.add.image(670.8, 540.5, "shipquarters", "Shape_14");
		shipquartersBackground14Part144.setOrigin(0, 0);

		// shipquartersBackground14Part145
		const shipquartersBackground14Part145 = this.add.image(671.3, 545.5, "shipquarters", "Shape_14");
		shipquartersBackground14Part145.setOrigin(0, 0);

		// shipquarters241
		const shipquarters241 = this.add.image(-3, 80.3, "shipquarters", "DefineSprite_241");
		shipquarters241.setOrigin(0, 0);
		shipquarters241.setDepth(241026);

		// shipquarters246
		const shipquarters246 = this.add.image(1169.9, 239.6, "shipquarters", "DefineSprite_246");
		shipquarters246.setOrigin(0, 0);
		shipquarters246.setDepth(200652);

		// shipquarters248
		const shipquarters248 = this.add.image(1408.9, 325.9, "shipquarters", "DefineSprite_248");
		shipquarters248.setOrigin(0, 0);
		shipquarters248.setDepth(222733);

		// shipquarters250
		const shipquarters250 = this.add.image(1408.7, 436.2, "shipquarters", "DefineSprite_250");
		shipquarters250.setOrigin(0, 0);
		shipquarters250.setDepth(268733);

		// shipquarters252
		const shipquarters252 = this.add.image(902.4, 297.8, "shipquarters", "DefineSprite_252");
		shipquarters252.setOrigin(0, 0);
		shipquarters252.setDepth(164485);

		// shipquarters255
		const shipquarters255 = this.add.image(536.1, 390.3, "shipquarters", "DefineSprite_255");
		shipquarters255.setOrigin(0, 0);
		shipquarters255.setDepth(199389);

		// shipquarters257
		const shipquarters257 = this.add.image(594.6, 424.8, "shipquarters", "DefineSprite_257");
		shipquarters257.setOrigin(0, 0);
		shipquarters257.setDepth(216388);

		// shipquarters259
		const shipquarters259 = this.add.image(677.5, 441.8, "shipquarters", "DefineSprite_259");
		shipquarters259.setOrigin(0, 0);
		shipquarters259.setDepth(225387);

		// shipquarters265
		const shipquarters265 = this.add.image(237.4, 371, "shipquarters", "DefineSprite_265");
		shipquarters265.setOrigin(0, 0);
		shipquarters265.setDepth(207224);

		// shipquarters276
		const shipquarters276 = this.add.image(-11.5, 442.1, "shipquarters", "DefineSprite_276");
		shipquarters276.setOrigin(0, 0);
		shipquarters276.setDepth(302081);

		// shipquarters283
		const shipquarters283 = this.add.image(824.1, 375.4, "shipquarters", "DefineSprite_283");
		shipquarters283.setOrigin(0, 0);
		shipquarters283.setDepth(213526);

		// shipquarters294
		const shipquarters294 = this.add.image(1156.4, 434.7, "shipquarters", "DefineSprite_294");
		shipquarters294.setOrigin(0, 0);
		shipquarters294.setDepth(308670);

		// shipquarters297
		const shipquarters297 = this.add.image(1390.2, 622.9, "shipquarters", "DefineSprite_297");
		shipquarters297.setOrigin(0, 0);
		shipquarters297.setDepth(344712);

		// shipquarters299
		const shipquarters299 = this.add.image(1406.5, 652.5, "shipquarters", "DefineSprite_299");
		shipquarters299.setOrigin(0, 0);
		shipquarters299.setDepth(359723);

		// shipquarters301
		const shipquarters301 = this.add.image(1432.8, 735.9, "shipquarters", "DefineSprite_301");
		shipquarters301.setOrigin(0, 0);
		shipquarters301.setDepth(378730);

		// shipquarters303
		const shipquarters303 = this.add.image(484.8, 371.2, "shipquarters", "DefineSprite_303");
		shipquarters303.setOrigin(0, 0);
		shipquarters303.setDepth(253383);

		// shipquarters305
		const shipquarters305 = this.add.image(196.3, 79.5, "shipquarters", "DefineSprite_305");
		shipquarters305.setOrigin(0, 0);
		shipquarters305.setDepth(179148);

		// shipquartersGameBtnUp
		const shipquartersGameBtnUp = this.add.image(403.4, 584.3, "shipquarters", "DefineSprite_307");
		shipquartersGameBtnUp.setOrigin(0, 0);
		shipquartersGameBtnUp.setDepth(300254);

		// shipquartersGameBtnDownOver
		const shipquartersGameBtnDownOver = this.add.image(396.71, 582.11, "shipquarters", "DefineSprite_307");
		shipquartersGameBtnDownOver.setOrigin(0, 0);
		shipquartersGameBtnDownOver.scaleX = 1.06;
		shipquartersGameBtnDownOver.scaleY = 1.06;
		shipquartersGameBtnDownOver.visible = false;
		shipquartersGameBtnDownOver.setDepth(300254);

		// shipquartersGameBtnDownOver2
		const shipquartersGameBtnDownOver2 = this.add.image(434.74, 589.54, "shipquarters", "DefineSprite_311");
		shipquartersGameBtnDownOver2.setOrigin(0, 0);
		shipquartersGameBtnDownOver2.scaleX = 1.06;
		shipquartersGameBtnDownOver2.scaleY = 1.06;
		shipquartersGameBtnDownOver2.visible = false;
		shipquartersGameBtnDownOver2.setDepth(300254);

		// shipquartersTable300
		const shipquartersTable300 = this.add.sprite(632.3055, 581.61, "shipquarters", "DefineSprite_315/DefineSprite_315_0001");
		shipquartersTable300.setOrigin(0, 0);
		shipquartersTable300.scaleX = -1.0025;
		shipquartersTable300.scaleY = 0.9729;
		shipquartersTable300.setDepth(300254);

		// shipquartersGameBtn
		const shipquartersGameBtn = this.add.image(407, 589, "shipquarters", "Shape_312");
		shipquartersGameBtn.setOrigin(0, 0);
		shipquartersGameBtn.alpha = 0.001;
		shipquartersGameBtn.setDepth(300254);

		// shipquartersGameBtn2Up
		const shipquartersGameBtn2Up = this.add.image(662.2, 621.6, "shipquarters", "DefineSprite_317");
		shipquartersGameBtn2Up.setOrigin(0, 0);
		shipquartersGameBtn2Up.setDepth(316378);

		// shipquartersGameBtn2DownOver
		const shipquartersGameBtn2DownOver = this.add.image(656.21, 616.11, "shipquarters", "DefineSprite_317");
		shipquartersGameBtn2DownOver.setOrigin(0, 0);
		shipquartersGameBtn2DownOver.scaleX = 1.06;
		shipquartersGameBtn2DownOver.scaleY = 1.06;
		shipquartersGameBtn2DownOver.visible = false;
		shipquartersGameBtn2DownOver.setDepth(316378);

		// shipquartersGameBtn2DownOver2
		const shipquartersGameBtn2DownOver2 = this.add.image(677.24, 622.54, "shipquarters", "DefineSprite_318");
		shipquartersGameBtn2DownOver2.setOrigin(0, 0);
		shipquartersGameBtn2DownOver2.scaleX = 1.06;
		shipquartersGameBtn2DownOver2.scaleY = 1.06;
		shipquartersGameBtn2DownOver2.visible = false;
		shipquartersGameBtn2DownOver2.setDepth(316378);

		// shipquartersTable301
		const shipquartersTable301 = this.add.sprite(866.4036, 616.11, "shipquarters", "DefineSprite_321/DefineSprite_321_0001");
		shipquartersTable301.setOrigin(0, 0);
		shipquartersTable301.scaleX = -1.0009;
		shipquartersTable301.scaleY = 0.8689;
		shipquartersTable301.setDepth(316378);

		// shipquartersGameBtn2
		const shipquartersGameBtn2 = this.add.image(663.1, 624.1, "shipquarters", "Shape_319");
		shipquartersGameBtn2.setOrigin(0, 0);
		shipquartersGameBtn2.alpha = 0.001;
		shipquartersGameBtn2.setDepth(316378);

		// shipquartersGameBtn3Up
		const shipquartersGameBtn3Up = this.add.image(896.2, 591.8, "shipquarters", "DefineSprite_325");
		shipquartersGameBtn3Up.setOrigin(0, 0);
		shipquartersGameBtn3Up.setDepth(310492);

		// shipquartersGameBtn3DownOver
		const shipquartersGameBtn3DownOver = this.add.image(890.11, 585.656, "shipquarters", "DefineSprite_325");
		shipquartersGameBtn3DownOver.setOrigin(0, 0);
		shipquartersGameBtn3DownOver.scaleX = 1.06;
		shipquartersGameBtn3DownOver.scaleY = 1.06;
		shipquartersGameBtn3DownOver.visible = false;
		shipquartersGameBtn3DownOver.setDepth(310492);

		// shipquartersGameBtn3DownOver2
		const shipquartersGameBtn3DownOver2 = this.add.image(920.34, 595.84, "shipquarters", "DefineSprite_326");
		shipquartersGameBtn3DownOver2.setOrigin(0, 0);
		shipquartersGameBtn3DownOver2.scaleX = 1.06;
		shipquartersGameBtn3DownOver2.scaleY = 1.06;
		shipquartersGameBtn3DownOver2.visible = false;
		shipquartersGameBtn3DownOver2.setDepth(310492);

		// shipquartersTable302
		const shipquartersTable302 = this.add.sprite(1106.4515, 585.656, "shipquarters", "DefineSprite_329/DefineSprite_329_0001");
		shipquartersTable302.setOrigin(0, 0);
		shipquartersTable302.scaleX = -1.0016;
		shipquartersTable302.scaleY = 0.954;
		shipquartersTable302.setDepth(310492);

		// shipquartersGameBtn3
		const shipquartersGameBtn3 = this.add.image(899.1, 604.1, "shipquarters", "Shape_327");
		shipquartersGameBtn3.setOrigin(0, 0);
		shipquartersGameBtn3.alpha = 0.001;
		shipquartersGameBtn3.setDepth(310492);

		// shipquartersGameBtn4Up
		const shipquartersGameBtn4Up = this.add.image(130.7, 700.8, "shipquarters", "DefineSprite_332");
		shipquartersGameBtn4Up.setOrigin(0, 0);
		shipquartersGameBtn4Up.setDepth(356116);

		// shipquartersGameBtn4DownOver
		const shipquartersGameBtn4DownOver = this.add.image(124.31, 694.01, "shipquarters", "DefineSprite_332");
		shipquartersGameBtn4DownOver.setOrigin(0, 0);
		shipquartersGameBtn4DownOver.scaleX = 1.06;
		shipquartersGameBtn4DownOver.scaleY = 1.06;
		shipquartersGameBtn4DownOver.visible = false;
		shipquartersGameBtn4DownOver.setDepth(356116);

		// shipquartersGameBtn4DownOver2
		const shipquartersGameBtn4DownOver2 = this.add.image(149.24, 707.34, "shipquarters", "DefineSprite_333");
		shipquartersGameBtn4DownOver2.setOrigin(0, 0);
		shipquartersGameBtn4DownOver2.scaleX = 1.06;
		shipquartersGameBtn4DownOver2.scaleY = 1.06;
		shipquartersGameBtn4DownOver2.visible = false;
		shipquartersGameBtn4DownOver2.setDepth(356116);

		// shipquartersTable303
		const shipquartersTable303 = this.add.sprite(351.8915, 694.01, "shipquarters", "DefineSprite_336/DefineSprite_336_0001");
		shipquartersTable303.setOrigin(0, 0);
		shipquartersTable303.scaleX = -0.9643;
		shipquartersTable303.scaleY = 1.0022;
		shipquartersTable303.setDepth(356116);

		// shipquartersGameBtn4
		const shipquartersGameBtn4 = this.add.image(132.6, 702.3, "shipquarters", "Shape_334");
		shipquartersGameBtn4.setOrigin(0, 0);
		shipquartersGameBtn4.alpha = 0.001;
		shipquartersGameBtn4.setDepth(356116);

		// shipquartersGameBtn5Up
		const shipquartersGameBtn5Up = this.add.image(368.2, 730.1, "shipquarters", "DefineSprite_340");
		shipquartersGameBtn5Up.setOrigin(0, 0);
		shipquartersGameBtn5Up.setDepth(372244);

		// shipquartersGameBtn5DownOver
		const shipquartersGameBtn5DownOver = this.add.image(361.21, 722.692, "shipquarters", "DefineSprite_340");
		shipquartersGameBtn5DownOver.setOrigin(0, 0);
		shipquartersGameBtn5DownOver.scaleX = 1.06;
		shipquartersGameBtn5DownOver.scaleY = 1.06;
		shipquartersGameBtn5DownOver.visible = false;
		shipquartersGameBtn5DownOver.setDepth(372244);

		// shipquartersGameBtn5DownOver2
		const shipquartersGameBtn5DownOver2 = this.add.image(381.74, 743.64, "shipquarters", "DefineSprite_341");
		shipquartersGameBtn5DownOver2.setOrigin(0, 0);
		shipquartersGameBtn5DownOver2.scaleX = 1.06;
		shipquartersGameBtn5DownOver2.scaleY = 1.06;
		shipquartersGameBtn5DownOver2.visible = false;
		shipquartersGameBtn5DownOver2.setDepth(372244);

		// shipquartersTable304
		const shipquartersTable304 = this.add.sprite(607.7654, 722.692, "shipquarters", "DefineSprite_344/DefineSprite_344_0001");
		shipquartersTable304.setOrigin(0, 0);
		shipquartersTable304.scaleX = -1.0023;
		shipquartersTable304.scaleY = 1.0012;
		shipquartersTable304.setDepth(372244);

		// shipquartersGameBtn5
		const shipquartersGameBtn5 = this.add.image(370.1, 733.4, "shipquarters", "Shape_342");
		shipquartersGameBtn5.setOrigin(0, 0);
		shipquartersGameBtn5.alpha = 0.001;
		shipquartersGameBtn5.setDepth(372244);

		// shipquartersGameBtn6Up
		const shipquartersGameBtn6Up = this.add.image(639.4, 767.9, "shipquarters", "DefineSprite_346");
		shipquartersGameBtn6Up.setOrigin(0, 0);
		shipquartersGameBtn6Up.setDepth(393380);

		// shipquartersGameBtn6DownOver
		const shipquartersGameBtn6DownOver = this.add.image(632.11, 761.61, "shipquarters", "DefineSprite_346");
		shipquartersGameBtn6DownOver.setOrigin(0, 0);
		shipquartersGameBtn6DownOver.scaleX = 1.06;
		shipquartersGameBtn6DownOver.scaleY = 1.06;
		shipquartersGameBtn6DownOver.visible = false;
		shipquartersGameBtn6DownOver.setDepth(393380);

		// shipquartersGameBtn6DownOver2
		const shipquartersGameBtn6DownOver2 = this.add.image(662.34, 767.74, "shipquarters", "DefineSprite_347");
		shipquartersGameBtn6DownOver2.setOrigin(0, 0);
		shipquartersGameBtn6DownOver2.scaleX = 1.06;
		shipquartersGameBtn6DownOver2.scaleY = 1.06;
		shipquartersGameBtn6DownOver2.visible = false;
		shipquartersGameBtn6DownOver2.setDepth(393380);

		// shipquartersTable305
		const shipquartersTable305 = this.add.sprite(891.5674, 761.61, "shipquarters", "DefineSprite_350/DefineSprite_350_0001");
		shipquartersTable305.setOrigin(0, 0);
		shipquartersTable305.scaleX = -1.0018;
		shipquartersTable305.scaleY = 0.8898;
		shipquartersTable305.setDepth(393380);

		// shipquartersGameBtn6
		const shipquartersGameBtn6 = this.add.image(640.3, 769.4, "shipquarters", "Shape_348");
		shipquartersGameBtn6.setOrigin(0, 0);
		shipquartersGameBtn6.alpha = 0.001;
		shipquartersGameBtn6.setDepth(393380);

		// shipquartersGameBtn7Up
		const shipquartersGameBtn7Up = this.add.image(938.9, 737.8, "shipquarters", "DefineSprite_352");
		shipquartersGameBtn7Up.setOrigin(0, 0);
		shipquartersGameBtn7Up.setDepth(377520);

		// shipquartersGameBtn7DownOver
		const shipquartersGameBtn7DownOver = this.add.image(932.01, 730.61, "shipquarters", "DefineSprite_352");
		shipquartersGameBtn7DownOver.setOrigin(0, 0);
		shipquartersGameBtn7DownOver.scaleX = 1.06;
		shipquartersGameBtn7DownOver.scaleY = 1.06;
		shipquartersGameBtn7DownOver.visible = false;
		shipquartersGameBtn7DownOver.setDepth(377520);

		// shipquartersGameBtn7Up2
		const shipquartersGameBtn7Up2 = this.add.image(1071.4, 786.6, "shipquarters", "Shape_353");
		shipquartersGameBtn7Up2.setOrigin(0, 0);
		shipquartersGameBtn7Up2.setDepth(377520);

		// shipquartersGameBtn7DownOver2
		const shipquartersGameBtn7DownOver2 = this.add.image(950.34, 747.44, "shipquarters", "DefineSprite_354");
		shipquartersGameBtn7DownOver2.setOrigin(0, 0);
		shipquartersGameBtn7DownOver2.scaleX = 1.06;
		shipquartersGameBtn7DownOver2.scaleY = 1.06;
		shipquartersGameBtn7DownOver2.visible = false;
		shipquartersGameBtn7DownOver2.setDepth(377520);

		// shipquartersTable306
		const shipquartersTable306 = this.add.sprite(1177.1831, 730.61, "shipquarters", "DefineSprite_357/DefineSprite_357_0001");
		shipquartersTable306.setOrigin(0, 0);
		shipquartersTable306.scaleX = -1.0007;
		shipquartersTable306.scaleY = 1.0063;
		shipquartersTable306.setDepth(377520);

		// shipquartersGameBtn7
		const shipquartersGameBtn7 = this.add.image(939.8, 738.3, "shipquarters", "Shape_355");
		shipquartersGameBtn7.setOrigin(0, 0);
		shipquartersGameBtn7.alpha = 0.001;
		shipquartersGameBtn7.setDepth(377520);

		// shipquartersGameBtn8Up
		const shipquartersGameBtn8Up = this.add.image(1156, 678.3, "shipquarters", "DefineSprite_359");
		shipquartersGameBtn8Up.setOrigin(0, 0);
		shipquartersGameBtn8Up.setDepth(345628);

		// shipquartersGameBtn8DownOver
		const shipquartersGameBtn8DownOver = this.add.image(1149.51, 672.11, "shipquarters", "DefineSprite_359");
		shipquartersGameBtn8DownOver.setOrigin(0, 0);
		shipquartersGameBtn8DownOver.scaleX = 1.06;
		shipquartersGameBtn8DownOver.scaleY = 1.06;
		shipquartersGameBtn8DownOver.visible = false;
		shipquartersGameBtn8DownOver.setDepth(345628);

		// shipquartersGameBtn8Up2
		const shipquartersGameBtn8Up2 = this.add.image(1297.4, 713.7, "shipquarters", "Shape_360");
		shipquartersGameBtn8Up2.setOrigin(0, 0);
		shipquartersGameBtn8Up2.setDepth(345628);

		// shipquartersGameBtn8DownOver2
		const shipquartersGameBtn8DownOver2 = this.add.image(1170.24, 683.44, "shipquarters", "DefineSprite_361");
		shipquartersGameBtn8DownOver2.setOrigin(0, 0);
		shipquartersGameBtn8DownOver2.scaleX = 1.06;
		shipquartersGameBtn8DownOver2.scaleY = 1.06;
		shipquartersGameBtn8DownOver2.visible = false;
		shipquartersGameBtn8DownOver2.setDepth(345628);

		// shipquartersTable307
		const shipquartersTable307 = this.add.sprite(1378.8935, 672.11, "shipquarters", "DefineSprite_364/DefineSprite_364_0001");
		shipquartersTable307.setOrigin(0, 0);
		shipquartersTable307.scaleX = -0.9956;
		shipquartersTable307.scaleY = 1.0087;
		shipquartersTable307.setDepth(345628);

		// shipquartersGameBtn8
		const shipquartersGameBtn8 = this.add.image(1158.9, 678.8, "shipquarters", "Shape_362");
		shipquartersGameBtn8.setOrigin(0, 0);
		shipquartersGameBtn8.alpha = 0.001;
		shipquartersGameBtn8.setDepth(345628);

		// shipquartersShiphold
		const shipquartersShiphold = this.add.image(93.8, 389.2, "shipquarters", "DefineSprite_366");
		shipquartersShiphold.setOrigin(0, 0);
		shipquartersShiphold.visible = false;

		// shipquartersTable300Part2
		const shipquartersTable300Part2 = this.add.image(429.302, 579.0112, "shipquarters", "DefineSprite_368");
		shipquartersTable300Part2.setOrigin(0, 0);
		shipquartersTable300Part2.visible = false;
		shipquartersTable300Part2.setDepth(300254);

		// shipquartersTable301Part2
		const shipquartersTable301Part2 = this.add.image(671.302, 613.0112, "shipquarters", "DefineSprite_368");
		shipquartersTable301Part2.setOrigin(0, 0);
		shipquartersTable301Part2.visible = false;
		shipquartersTable301Part2.setDepth(316378);

		// shipquartersTable302Part2
		const shipquartersTable302Part2 = this.add.image(907.302, 597.0112, "shipquarters", "DefineSprite_368");
		shipquartersTable302Part2.setOrigin(0, 0);
		shipquartersTable302Part2.visible = false;
		shipquartersTable302Part2.setDepth(310492);

		// shipquartersTable303Part2
		const shipquartersTable303Part2 = this.add.image(149.402, 704.9112, "shipquarters", "DefineSprite_368");
		shipquartersTable303Part2.setOrigin(0, 0);
		shipquartersTable303Part2.visible = false;
		shipquartersTable303Part2.setDepth(356116);

		// shipquartersTable304Part2
		const shipquartersTable304Part2 = this.add.image(381.3424, 742.8105, "shipquarters", "DefineSprite_368");
		shipquartersTable304Part2.setOrigin(0, 0);
		shipquartersTable304Part2.scaleX = 1.1684;
		shipquartersTable304Part2.scaleY = 1.1;
		shipquartersTable304Part2.visible = false;
		shipquartersTable304Part2.setDepth(372244);

		// shipquartersTable305Part2
		const shipquartersTable305Part2 = this.add.image(657.3964, 770.9112, "shipquarters", "DefineSprite_368");
		shipquartersTable305Part2.setOrigin(0, 0);
		shipquartersTable305Part2.scaleX = 1.18;
		shipquartersTable305Part2.scaleY = 1.0064;
		shipquartersTable305Part2.visible = false;
		shipquartersTable305Part2.setDepth(393380);

		// shipquartersTable306Part2
		const shipquartersTable306Part2 = this.add.image(957.2267, 746.9324, "shipquarters", "DefineSprite_368");
		shipquartersTable306Part2.setOrigin(0, 0);
		shipquartersTable306Part2.scaleX = 1.0908;
		shipquartersTable306Part2.scaleY = 1.0435;
		shipquartersTable306Part2.visible = false;
		shipquartersTable306Part2.setDepth(377520);

		// shipquartersTable307Part2
		const shipquartersTable307Part2 = this.add.image(1171.302, 675.0112, "shipquarters", "DefineSprite_368");
		shipquartersTable307Part2.setOrigin(0, 0);
		shipquartersTable307Part2.visible = false;
		shipquartersTable307Part2.setDepth(345628);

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

		shipquartersBackground235.play("shipquarters_background_235_animation_play");
		shipquartersBackground236.play("shipquarters_background_236_animation_play");
		// Creating animations ends here

		// shipquartersWalkingTrigger
		const shipquartersWalkingTrigger = this.physics.add.sprite(760, 480, "shipquarters_walking_trigger");
		shipquartersWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "shipquarters_walking_trigger");
		// shipquartersTable300GameTrigger
		const shipquartersTable300GameTrigger = this.add.image(520, 633, "shipquarters-hit-triggers", "shipquartersTable300GameTrigger");
		shipquartersTable300GameTrigger.visible = false;

		// shipquartersTable301GameTrigger
		const shipquartersTable301GameTrigger = this.add.image(762, 667, "shipquarters-hit-triggers", "shipquartersTable301GameTrigger");
		shipquartersTable301GameTrigger.visible = false;

		// shipquartersTable302GameTrigger
		const shipquartersTable302GameTrigger = this.add.image(998, 651, "shipquarters-hit-triggers", "shipquartersTable302GameTrigger");
		shipquartersTable302GameTrigger.visible = false;

		// shipquartersTable303GameTrigger
		const shipquartersTable303GameTrigger = this.add.image(240, 759, "shipquarters-hit-triggers", "shipquartersTable303GameTrigger");
		shipquartersTable303GameTrigger.visible = false;

		// shipquartersTable304GameTrigger
		const shipquartersTable304GameTrigger = this.add.image(487, 802, "shipquarters-hit-triggers", "shipquartersTable304GameTrigger");
		shipquartersTable304GameTrigger.visible = false;

		// shipquartersTable305GameTrigger
		const shipquartersTable305GameTrigger = this.add.image(764, 825, "shipquarters-hit-triggers", "shipquartersTable305GameTrigger");
		shipquartersTable305GameTrigger.visible = false;

		// shipquartersTable306GameTrigger
		const shipquartersTable306GameTrigger = this.add.image(1056, 803, "shipquarters-hit-triggers", "shipquartersTable306GameTrigger");
		shipquartersTable306GameTrigger.visible = false;

		// shipquartersTable307GameTrigger
		const shipquartersTable307GameTrigger = this.add.image(1262, 729, "shipquarters-hit-triggers", "shipquartersTable307GameTrigger");
		shipquartersTable307GameTrigger.visible = false;

		this.triggers.push([shipquartersWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// shipquartersShipholdExit
		const shipquartersShipholdExit = this.add.image(180, 426, "shipquarters-hit-triggers", "shipquartersShipholdExit");
		shipquartersShipholdExit.visible = false;
		this.triggers.push([shipquartersShipholdExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SHIP_HOLD, 1184, 528);
		}]);

		this.triggers.push([shipquartersTable300GameTrigger, () => {
			onTableTrigger(this, 300);
		}]);

		this.triggers.push([shipquartersTable301GameTrigger, () => {
			onTableTrigger(this, 301);
		}]);

		this.triggers.push([shipquartersTable302GameTrigger, () => {
			onTableTrigger(this, 302);
		}]);

		this.triggers.push([shipquartersTable303GameTrigger, () => {
			onTableTrigger(this, 303);
		}]);

		this.triggers.push([shipquartersTable304GameTrigger, () => {
			onTableTrigger(this, 304);
		}]);

		this.triggers.push([shipquartersTable305GameTrigger, () => {
			onTableTrigger(this, 305);
		}]);

		this.triggers.push([shipquartersTable306GameTrigger, () => {
			onTableTrigger(this, 306);
		}]);

		this.triggers.push([shipquartersTable307GameTrigger, () => {
			onTableTrigger(this, 307);
		}]);

		// Setting all interactives sprites starts here
		shipquartersShipholdBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersPhotoBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersPaperBtn.setInteractive({ useHandCursor: true });
		shipquartersPinboardBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn6.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn7.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersGameBtn8.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, shipquartersGameBtn, "treasurehunt_hint", 492.8, 559.0);
		addHint(this, shipquartersGameBtn2, "treasurehunt_hint", 754.6, 591.0);
		addHint(this, shipquartersGameBtn3, "treasurehunt_hint", 992.6, 571.0);
		addHint(this, shipquartersGameBtn4, "treasurehunt_hint", 229.1, 687.2);
		addHint(this, shipquartersGameBtn5, "treasurehunt_hint", 478.6, 729.3);
		addHint(this, shipquartersGameBtn6, "treasurehunt_hint", 761.8, 750.4);
		addHint(this, shipquartersGameBtn7, "treasurehunt_hint", 1051.3, 729.2);
		addHint(this, shipquartersGameBtn8, "treasurehunt_hint", 1278.4, 661.7);

		shipquartersShipholdBtn.on("pointerover", () => {
			shipquartersShipholdBtnUp.visible = false;
			shipquartersShipholdBtnUp2.visible = false;
			shipquartersShipholdBtnUp3.visible = false;
			shipquartersShipholdBtnUp4.visible = false;
			shipquartersShipholdBtnUp5.visible = false;
			shipquartersShipholdBtnDownOver.visible = true;
			shipquartersShipholdBtnDownOver2.visible = true;
			shipquartersShipholdBtnDownOver3.visible = true;
			shipquartersShipholdBtnDownOver4.visible = true;
			shipquartersShipholdBtnDownOver5.visible = true;
			shipquartersShipholdBtnDownOver6.visible = true;
			this.audioManager.play("shipquarters_sfx_DoorOpen");
		});

		shipquartersShipholdBtn.on("pointerout", () => {
			shipquartersShipholdBtnUp.visible = true;
			shipquartersShipholdBtnUp2.visible = true;
			shipquartersShipholdBtnUp3.visible = true;
			shipquartersShipholdBtnUp4.visible = true;
			shipquartersShipholdBtnUp5.visible = true;
			shipquartersShipholdBtnDownOver.visible = false;
			shipquartersShipholdBtnDownOver2.visible = false;
			shipquartersShipholdBtnDownOver3.visible = false;
			shipquartersShipholdBtnDownOver4.visible = false;
			shipquartersShipholdBtnDownOver5.visible = false;
			shipquartersShipholdBtnDownOver6.visible = false;
			this.audioManager.play("shipquarters_sfx_DoorClose");
		});

		shipquartersPaperBtn.on("pointerover", () => {
			shipquartersPaperBtnDownOver.visible = true;
		});

		shipquartersPaperBtn.on("pointerout", () => {
			shipquartersPaperBtnDownOver.visible = false;
		});

		shipquartersPaperBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});

		shipquartersPinboardBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CORKBOARD);
		});

		shipquartersPinboardBtn.on("pointerover", () => {
			shipquartersPinboardBtnUp.visible = false;
			shipquartersPinboardBtnUp2.visible = false;
			shipquartersPinboardBtnUp3.visible = false;
			shipquartersPinboardBtnUp4.visible = false;
			shipquartersPinboardBtnUp5.visible = false;
			shipquartersPinboardBtnUp6.visible = false;
			shipquartersPinboardBtnUp7.visible = false;
			shipquartersPinboardBtnUp8.visible = false;
			shipquartersPinboardBtnUp9.visible = false;
			shipquartersPinboardBtnUp10.visible = false;
			shipquartersPinboardBtnUp11.visible = false;
			shipquartersPinboardBtnUp12.visible = false;
			shipquartersPinboardBtnUp13.visible = false;
			shipquartersPinboardBtnUp14.visible = false;
			shipquartersPinboardBtnUp15.visible = false;
			shipquartersPinboardBtnUp16.visible = false;
			shipquartersPinboardBtnUp17.visible = false;
			shipquartersPinboardBtnUp18.visible = false;
			shipquartersPinboardBtnUp19.visible = false;
			shipquartersPinboardBtnUp20.visible = false;
			shipquartersPinboardBtnUp21.visible = false;
			shipquartersPinboardBtnUp22.visible = false;
			shipquartersPinboardBtnUp23.visible = false;
			shipquartersPinboardBtnUp24.visible = false;
			shipquartersPinboardBtnUp25.visible = false;
			shipquartersPinboardBtnUp26.visible = false;
			shipquartersPinboardBtnUp27.visible = false;
			shipquartersPinboardBtnUp28.visible = false;
			shipquartersPinboardBtnUp29.visible = false;
			shipquartersPinboardBtnUp30.visible = false;
			shipquartersPinboardBtnUp31.visible = false;
			shipquartersPinboardBtnUp32.visible = false;
			shipquartersPinboardBtnUp33.visible = false;
			shipquartersPinboardBtnUp34.visible = false;
			shipquartersPinboardBtnUp35.visible = false;
			shipquartersPinboardBtnUp36.visible = false;
			shipquartersPinboardBtnUp37.visible = false;
			shipquartersPinboardBtnUp38.visible = false;
			shipquartersPinboardBtnUp39.visible = false;
			shipquartersPinboardBtnUp40.visible = false;
			shipquartersPinboardBtnUp41.visible = false;
			shipquartersPinboardBtnUp42.visible = false;
			shipquartersPinboardBtnUp43.visible = false;
			shipquartersPinboardBtnUp44.visible = false;
			shipquartersPinboardBtnUp45.visible = false;
			shipquartersPinboardBtnUp46.visible = false;
			shipquartersPinboardBtnUp47.visible = false;
			shipquartersPinboardBtnUp48.visible = false;
			shipquartersPinboardBtnUp49.visible = false;
			shipquartersPinboardBtnUp50.visible = false;
			shipquartersPinboardBtnUp51.visible = false;
			shipquartersPinboardBtnUp52.visible = false;
			shipquartersPinboardBtnUp53.visible = false;
			shipquartersPinboardBtnUp54.visible = false;
			shipquartersPinboardBtnUp55.visible = false;
			shipquartersPinboardBtnUp56.visible = false;
			shipquartersPinboardBtnUp57.visible = false;
			shipquartersPinboardBtnUp58.visible = false;
			shipquartersPinboardBtnUp59.visible = false;
			shipquartersPinboardBtnUp60.visible = false;
			shipquartersPinboardBtnUp61.visible = false;
			shipquartersPinboardBtnUp62.visible = false;
			shipquartersPinboardBtnUp63.visible = false;
			shipquartersPinboardBtnUp64.visible = false;
			shipquartersPinboardBtnUp65.visible = false;
			shipquartersPinboardBtnUp66.visible = false;
			shipquartersPinboardBtnUp67.visible = false;
			shipquartersPinboardBtnUp68.visible = false;
			shipquartersPinboardBtnUp69.visible = false;
			shipquartersPinboardBtnUp70.visible = false;
			shipquartersPinboardBtnUp71.visible = false;
			shipquartersPinboardBtnUp72.visible = false;
			shipquartersPinboardBtnUp73.visible = false;
			shipquartersPinboardBtnUp74.visible = false;
			shipquartersPinboardBtnUp75.visible = false;
			shipquartersPinboardBtnUp76.visible = false;
			shipquartersPinboardBtnUp77.visible = false;
			shipquartersPinboardBtnUp78.visible = false;
			shipquartersPinboardBtnUp79.visible = false;
			shipquartersPinboardBtnUp80.visible = false;
			shipquartersPinboardBtnUp81.visible = false;
			shipquartersPinboardBtnUp82.visible = false;
			shipquartersPinboardBtnUp83.visible = false;
			shipquartersPinboardBtnUp84.visible = false;
			shipquartersPinboardBtnUp85.visible = false;
			shipquartersPinboardBtnUp86.visible = false;
			shipquartersPinboardBtnUp87.visible = false;
			shipquartersPinboardBtnUp88.visible = false;
			shipquartersPinboardBtnUp89.visible = false;
			shipquartersPinboardBtnUp90.visible = false;
			shipquartersPinboardBtnUp91.visible = false;
			shipquartersPinboardBtnUp92.visible = false;
			shipquartersPinboardBtnUp93.visible = false;
			shipquartersPinboardBtnUp94.visible = false;
			shipquartersPinboardBtnUp95.visible = false;
			shipquartersPinboardBtnUp96.visible = false;
			shipquartersPinboardBtnUp97.visible = false;
			shipquartersPinboardBtnUp98.visible = false;
			shipquartersPinboardBtnUp99.visible = false;
			shipquartersPinboardBtnUp100.visible = false;
			shipquartersPinboardBtnUp101.visible = false;
			shipquartersPinboardBtnDownOver.visible = true;
			shipquartersPinboardBtnDownOver2.visible = true;
			shipquartersPinboardBtnDownOver3.visible = true;
			shipquartersPinboardBtnDownOver4.visible = true;
			shipquartersPinboardBtnDownOver5.visible = true;
			shipquartersPinboardBtnDownOver6.visible = true;
			shipquartersPinboardBtnDownOver7.visible = true;
			shipquartersPinboardBtnDownOver8.visible = true;
			shipquartersPinboardBtnDownOver9.visible = true;
			shipquartersPinboardBtnDownOver10.visible = true;
			shipquartersPinboardBtnDownOver11.visible = true;
			shipquartersPinboardBtnDownOver12.visible = true;
			shipquartersPinboardBtnDownOver13.visible = true;
			shipquartersPinboardBtnDownOver14.visible = true;
			shipquartersPinboardBtnDownOver15.visible = true;
			shipquartersPinboardBtnDownOver16.visible = true;
			shipquartersPinboardBtnDownOver17.visible = true;
			shipquartersPinboardBtnDownOver18.visible = true;
			shipquartersPinboardBtnDownOver19.visible = true;
			shipquartersPinboardBtnDownOver20.visible = true;
			shipquartersPinboardBtnDownOver21.visible = true;
			shipquartersPinboardBtnDownOver22.visible = true;
			shipquartersPinboardBtnDownOver23.visible = true;
			shipquartersPinboardBtnDownOver24.visible = true;
			shipquartersPinboardBtnDownOver25.visible = true;
			shipquartersPinboardBtnDownOver26.visible = true;
			shipquartersPinboardBtnDownOver27.visible = true;
			shipquartersPinboardBtnDownOver28.visible = true;
			shipquartersPinboardBtnDownOver29.visible = true;
			shipquartersPinboardBtnDownOver30.visible = true;
			shipquartersPinboardBtnDownOver31.visible = true;
			shipquartersPinboardBtnDownOver32.visible = true;
			shipquartersPinboardBtnDownOver33.visible = true;
			shipquartersPinboardBtnDownOver34.visible = true;
			shipquartersPinboardBtnDownOver35.visible = true;
			shipquartersPinboardBtnDownOver36.visible = true;
			shipquartersPinboardBtnDownOver37.visible = true;
			shipquartersPinboardBtnDownOver38.visible = true;
			shipquartersPinboardBtnDownOver39.visible = true;
			shipquartersPinboardBtnDownOver40.visible = true;
			shipquartersPinboardBtnDownOver41.visible = true;
			shipquartersPinboardBtnDownOver42.visible = true;
			shipquartersPinboardBtnDownOver43.visible = true;
			shipquartersPinboardBtnDownOver44.visible = true;
			shipquartersPinboardBtnDownOver45.visible = true;
			shipquartersPinboardBtnDownOver46.visible = true;
			shipquartersPinboardBtnDownOver47.visible = true;
			shipquartersPinboardBtnDownOver48.visible = true;
			shipquartersPinboardBtnDownOver49.visible = true;
			shipquartersPinboardBtnDownOver50.visible = true;
			shipquartersPinboardBtnDownOver51.visible = true;
			shipquartersPinboardBtnDownOver52.visible = true;
			shipquartersPinboardBtnDownOver53.visible = true;
			shipquartersPinboardBtnDownOver54.visible = true;
			shipquartersPinboardBtnDownOver55.visible = true;
			shipquartersPinboardBtnDownOver56.visible = true;
			shipquartersPinboardBtnDownOver57.visible = true;
			shipquartersPinboardBtnDownOver58.visible = true;
			shipquartersPinboardBtnDownOver59.visible = true;
			shipquartersPinboardBtnDownOver60.visible = true;
			shipquartersPinboardBtnDownOver61.visible = true;
			shipquartersPinboardBtnDownOver62.visible = true;
			shipquartersPinboardBtnDownOver63.visible = true;
			shipquartersPinboardBtnDownOver64.visible = true;
			shipquartersPinboardBtnDownOver65.visible = true;
			shipquartersPinboardBtnDownOver66.visible = true;
			shipquartersPinboardBtnDownOver67.visible = true;
			shipquartersPinboardBtnDownOver68.visible = true;
			shipquartersPinboardBtnDownOver69.visible = true;
			shipquartersPinboardBtnDownOver70.visible = true;
			shipquartersPinboardBtnDownOver71.visible = true;
			shipquartersPinboardBtnDownOver72.visible = true;
			shipquartersPinboardBtnDownOver73.visible = true;
			shipquartersPinboardBtnDownOver74.visible = true;
			shipquartersPinboardBtnDownOver75.visible = true;
			shipquartersPinboardBtnDownOver76.visible = true;
			shipquartersPinboardBtnDownOver77.visible = true;
			shipquartersPinboardBtnDownOver78.visible = true;
			shipquartersPinboardBtnDownOver79.visible = true;
			shipquartersPinboardBtnDownOver80.visible = true;
			shipquartersPinboardBtnDownOver81.visible = true;
			shipquartersPinboardBtnDownOver82.visible = true;
			shipquartersPinboardBtnDownOver83.visible = true;
			shipquartersPinboardBtnDownOver84.visible = true;
			shipquartersPinboardBtnDownOver85.visible = true;
			shipquartersPinboardBtnDownOver86.visible = true;
			shipquartersPinboardBtnDownOver87.visible = true;
			shipquartersPinboardBtnDownOver88.visible = true;
			shipquartersPinboardBtnDownOver89.visible = true;
			shipquartersPinboardBtnDownOver90.visible = true;
			shipquartersPinboardBtnDownOver91.visible = true;
			shipquartersPinboardBtnDownOver92.visible = true;
			shipquartersPinboardBtnDownOver93.visible = true;
			shipquartersPinboardBtnDownOver94.visible = true;
			shipquartersPinboardBtnDownOver95.visible = true;
			shipquartersPinboardBtnDownOver96.visible = true;
			shipquartersPinboardBtnDownOver97.visible = true;
			shipquartersPinboardBtnDownOver98.visible = true;
			shipquartersPinboardBtnDownOver99.visible = true;
			shipquartersPinboardBtnDownOver100.visible = true;
			shipquartersPinboardBtnDownOver101.visible = true;
		});

		shipquartersPinboardBtn.on("pointerout", () => {
			shipquartersPinboardBtnUp.visible = true;
			shipquartersPinboardBtnUp2.visible = true;
			shipquartersPinboardBtnUp3.visible = true;
			shipquartersPinboardBtnUp4.visible = true;
			shipquartersPinboardBtnUp5.visible = true;
			shipquartersPinboardBtnUp6.visible = true;
			shipquartersPinboardBtnUp7.visible = true;
			shipquartersPinboardBtnUp8.visible = true;
			shipquartersPinboardBtnUp9.visible = true;
			shipquartersPinboardBtnUp10.visible = true;
			shipquartersPinboardBtnUp11.visible = true;
			shipquartersPinboardBtnUp12.visible = true;
			shipquartersPinboardBtnUp13.visible = true;
			shipquartersPinboardBtnUp14.visible = true;
			shipquartersPinboardBtnUp15.visible = true;
			shipquartersPinboardBtnUp16.visible = true;
			shipquartersPinboardBtnUp17.visible = true;
			shipquartersPinboardBtnUp18.visible = true;
			shipquartersPinboardBtnUp19.visible = true;
			shipquartersPinboardBtnUp20.visible = true;
			shipquartersPinboardBtnUp21.visible = true;
			shipquartersPinboardBtnUp22.visible = true;
			shipquartersPinboardBtnUp23.visible = true;
			shipquartersPinboardBtnUp24.visible = true;
			shipquartersPinboardBtnUp25.visible = true;
			shipquartersPinboardBtnUp26.visible = true;
			shipquartersPinboardBtnUp27.visible = true;
			shipquartersPinboardBtnUp28.visible = true;
			shipquartersPinboardBtnUp29.visible = true;
			shipquartersPinboardBtnUp30.visible = true;
			shipquartersPinboardBtnUp31.visible = true;
			shipquartersPinboardBtnUp32.visible = true;
			shipquartersPinboardBtnUp33.visible = true;
			shipquartersPinboardBtnUp34.visible = true;
			shipquartersPinboardBtnUp35.visible = true;
			shipquartersPinboardBtnUp36.visible = true;
			shipquartersPinboardBtnUp37.visible = true;
			shipquartersPinboardBtnUp38.visible = true;
			shipquartersPinboardBtnUp39.visible = true;
			shipquartersPinboardBtnUp40.visible = true;
			shipquartersPinboardBtnUp41.visible = true;
			shipquartersPinboardBtnUp42.visible = true;
			shipquartersPinboardBtnUp43.visible = true;
			shipquartersPinboardBtnUp44.visible = true;
			shipquartersPinboardBtnUp45.visible = true;
			shipquartersPinboardBtnUp46.visible = true;
			shipquartersPinboardBtnUp47.visible = true;
			shipquartersPinboardBtnUp48.visible = true;
			shipquartersPinboardBtnUp49.visible = true;
			shipquartersPinboardBtnUp50.visible = true;
			shipquartersPinboardBtnUp51.visible = true;
			shipquartersPinboardBtnUp52.visible = true;
			shipquartersPinboardBtnUp53.visible = true;
			shipquartersPinboardBtnUp54.visible = true;
			shipquartersPinboardBtnUp55.visible = true;
			shipquartersPinboardBtnUp56.visible = true;
			shipquartersPinboardBtnUp57.visible = true;
			shipquartersPinboardBtnUp58.visible = true;
			shipquartersPinboardBtnUp59.visible = true;
			shipquartersPinboardBtnUp60.visible = true;
			shipquartersPinboardBtnUp61.visible = true;
			shipquartersPinboardBtnUp62.visible = true;
			shipquartersPinboardBtnUp63.visible = true;
			shipquartersPinboardBtnUp64.visible = true;
			shipquartersPinboardBtnUp65.visible = true;
			shipquartersPinboardBtnUp66.visible = true;
			shipquartersPinboardBtnUp67.visible = true;
			shipquartersPinboardBtnUp68.visible = true;
			shipquartersPinboardBtnUp69.visible = true;
			shipquartersPinboardBtnUp70.visible = true;
			shipquartersPinboardBtnUp71.visible = true;
			shipquartersPinboardBtnUp72.visible = true;
			shipquartersPinboardBtnUp73.visible = true;
			shipquartersPinboardBtnUp74.visible = true;
			shipquartersPinboardBtnUp75.visible = true;
			shipquartersPinboardBtnUp76.visible = true;
			shipquartersPinboardBtnUp77.visible = true;
			shipquartersPinboardBtnUp78.visible = true;
			shipquartersPinboardBtnUp79.visible = true;
			shipquartersPinboardBtnUp80.visible = true;
			shipquartersPinboardBtnUp81.visible = true;
			shipquartersPinboardBtnUp82.visible = true;
			shipquartersPinboardBtnUp83.visible = true;
			shipquartersPinboardBtnUp84.visible = true;
			shipquartersPinboardBtnUp85.visible = true;
			shipquartersPinboardBtnUp86.visible = true;
			shipquartersPinboardBtnUp87.visible = true;
			shipquartersPinboardBtnUp88.visible = true;
			shipquartersPinboardBtnUp89.visible = true;
			shipquartersPinboardBtnUp90.visible = true;
			shipquartersPinboardBtnUp91.visible = true;
			shipquartersPinboardBtnUp92.visible = true;
			shipquartersPinboardBtnUp93.visible = true;
			shipquartersPinboardBtnUp94.visible = true;
			shipquartersPinboardBtnUp95.visible = true;
			shipquartersPinboardBtnUp96.visible = true;
			shipquartersPinboardBtnUp97.visible = true;
			shipquartersPinboardBtnUp98.visible = true;
			shipquartersPinboardBtnUp99.visible = true;
			shipquartersPinboardBtnUp100.visible = true;
			shipquartersPinboardBtnUp101.visible = true;
			shipquartersPinboardBtnDownOver.visible = false;
			shipquartersPinboardBtnDownOver2.visible = false;
			shipquartersPinboardBtnDownOver3.visible = false;
			shipquartersPinboardBtnDownOver4.visible = false;
			shipquartersPinboardBtnDownOver5.visible = false;
			shipquartersPinboardBtnDownOver6.visible = false;
			shipquartersPinboardBtnDownOver7.visible = false;
			shipquartersPinboardBtnDownOver8.visible = false;
			shipquartersPinboardBtnDownOver9.visible = false;
			shipquartersPinboardBtnDownOver10.visible = false;
			shipquartersPinboardBtnDownOver11.visible = false;
			shipquartersPinboardBtnDownOver12.visible = false;
			shipquartersPinboardBtnDownOver13.visible = false;
			shipquartersPinboardBtnDownOver14.visible = false;
			shipquartersPinboardBtnDownOver15.visible = false;
			shipquartersPinboardBtnDownOver16.visible = false;
			shipquartersPinboardBtnDownOver17.visible = false;
			shipquartersPinboardBtnDownOver18.visible = false;
			shipquartersPinboardBtnDownOver19.visible = false;
			shipquartersPinboardBtnDownOver20.visible = false;
			shipquartersPinboardBtnDownOver21.visible = false;
			shipquartersPinboardBtnDownOver22.visible = false;
			shipquartersPinboardBtnDownOver23.visible = false;
			shipquartersPinboardBtnDownOver24.visible = false;
			shipquartersPinboardBtnDownOver25.visible = false;
			shipquartersPinboardBtnDownOver26.visible = false;
			shipquartersPinboardBtnDownOver27.visible = false;
			shipquartersPinboardBtnDownOver28.visible = false;
			shipquartersPinboardBtnDownOver29.visible = false;
			shipquartersPinboardBtnDownOver30.visible = false;
			shipquartersPinboardBtnDownOver31.visible = false;
			shipquartersPinboardBtnDownOver32.visible = false;
			shipquartersPinboardBtnDownOver33.visible = false;
			shipquartersPinboardBtnDownOver34.visible = false;
			shipquartersPinboardBtnDownOver35.visible = false;
			shipquartersPinboardBtnDownOver36.visible = false;
			shipquartersPinboardBtnDownOver37.visible = false;
			shipquartersPinboardBtnDownOver38.visible = false;
			shipquartersPinboardBtnDownOver39.visible = false;
			shipquartersPinboardBtnDownOver40.visible = false;
			shipquartersPinboardBtnDownOver41.visible = false;
			shipquartersPinboardBtnDownOver42.visible = false;
			shipquartersPinboardBtnDownOver43.visible = false;
			shipquartersPinboardBtnDownOver44.visible = false;
			shipquartersPinboardBtnDownOver45.visible = false;
			shipquartersPinboardBtnDownOver46.visible = false;
			shipquartersPinboardBtnDownOver47.visible = false;
			shipquartersPinboardBtnDownOver48.visible = false;
			shipquartersPinboardBtnDownOver49.visible = false;
			shipquartersPinboardBtnDownOver50.visible = false;
			shipquartersPinboardBtnDownOver51.visible = false;
			shipquartersPinboardBtnDownOver52.visible = false;
			shipquartersPinboardBtnDownOver53.visible = false;
			shipquartersPinboardBtnDownOver54.visible = false;
			shipquartersPinboardBtnDownOver55.visible = false;
			shipquartersPinboardBtnDownOver56.visible = false;
			shipquartersPinboardBtnDownOver57.visible = false;
			shipquartersPinboardBtnDownOver58.visible = false;
			shipquartersPinboardBtnDownOver59.visible = false;
			shipquartersPinboardBtnDownOver60.visible = false;
			shipquartersPinboardBtnDownOver61.visible = false;
			shipquartersPinboardBtnDownOver62.visible = false;
			shipquartersPinboardBtnDownOver63.visible = false;
			shipquartersPinboardBtnDownOver64.visible = false;
			shipquartersPinboardBtnDownOver65.visible = false;
			shipquartersPinboardBtnDownOver66.visible = false;
			shipquartersPinboardBtnDownOver67.visible = false;
			shipquartersPinboardBtnDownOver68.visible = false;
			shipquartersPinboardBtnDownOver69.visible = false;
			shipquartersPinboardBtnDownOver70.visible = false;
			shipquartersPinboardBtnDownOver71.visible = false;
			shipquartersPinboardBtnDownOver72.visible = false;
			shipquartersPinboardBtnDownOver73.visible = false;
			shipquartersPinboardBtnDownOver74.visible = false;
			shipquartersPinboardBtnDownOver75.visible = false;
			shipquartersPinboardBtnDownOver76.visible = false;
			shipquartersPinboardBtnDownOver77.visible = false;
			shipquartersPinboardBtnDownOver78.visible = false;
			shipquartersPinboardBtnDownOver79.visible = false;
			shipquartersPinboardBtnDownOver80.visible = false;
			shipquartersPinboardBtnDownOver81.visible = false;
			shipquartersPinboardBtnDownOver82.visible = false;
			shipquartersPinboardBtnDownOver83.visible = false;
			shipquartersPinboardBtnDownOver84.visible = false;
			shipquartersPinboardBtnDownOver85.visible = false;
			shipquartersPinboardBtnDownOver86.visible = false;
			shipquartersPinboardBtnDownOver87.visible = false;
			shipquartersPinboardBtnDownOver88.visible = false;
			shipquartersPinboardBtnDownOver89.visible = false;
			shipquartersPinboardBtnDownOver90.visible = false;
			shipquartersPinboardBtnDownOver91.visible = false;
			shipquartersPinboardBtnDownOver92.visible = false;
			shipquartersPinboardBtnDownOver93.visible = false;
			shipquartersPinboardBtnDownOver94.visible = false;
			shipquartersPinboardBtnDownOver95.visible = false;
			shipquartersPinboardBtnDownOver96.visible = false;
			shipquartersPinboardBtnDownOver97.visible = false;
			shipquartersPinboardBtnDownOver98.visible = false;
			shipquartersPinboardBtnDownOver99.visible = false;
			shipquartersPinboardBtnDownOver100.visible = false;
			shipquartersPinboardBtnDownOver101.visible = false;
		});

		shipquartersGameBtn.on("pointerover", () => {
			shipquartersGameBtnUp.visible = false;
			shipquartersGameBtnDownOver.visible = true;
			shipquartersGameBtnDownOver2.visible = true;
		});

		shipquartersGameBtn.on("pointerup", () => {
			onTableClick(this, shipquartersTable300GameTrigger);
		});

		shipquartersGameBtn.on("pointerout", () => {
			shipquartersGameBtnUp.visible = true;
			shipquartersGameBtnDownOver.visible = false;
			shipquartersGameBtnDownOver2.visible = false;
		});

		shipquartersGameBtn2.on("pointerover", () => {
			shipquartersGameBtn2Up.visible = false;
			shipquartersGameBtn2DownOver.visible = true;
			shipquartersGameBtn2DownOver2.visible = true;
		});

		shipquartersGameBtn2.on("pointerup", () => {
			onTableClick(this, shipquartersTable301GameTrigger);
		});

		shipquartersGameBtn2.on("pointerout", () => {
			shipquartersGameBtn2Up.visible = true;
			shipquartersGameBtn2DownOver.visible = false;
			shipquartersGameBtn2DownOver2.visible = false;
		});

		shipquartersGameBtn3.on("pointerover", () => {
			shipquartersGameBtn3Up.visible = false;
			shipquartersGameBtn3DownOver.visible = true;
			shipquartersGameBtn3DownOver2.visible = true;
		});

		shipquartersGameBtn3.on("pointerup", () => {
			onTableClick(this, shipquartersTable302GameTrigger);
		});

		shipquartersGameBtn3.on("pointerout", () => {
			shipquartersGameBtn3Up.visible = true;
			shipquartersGameBtn3DownOver.visible = false;
			shipquartersGameBtn3DownOver2.visible = false;
		});

		shipquartersGameBtn4.on("pointerover", () => {
			shipquartersGameBtn4Up.visible = false;
			shipquartersGameBtn4DownOver.visible = true;
			shipquartersGameBtn4DownOver2.visible = true;
		});

		shipquartersGameBtn4.on("pointerup", () => {
			onTableClick(this, shipquartersTable303GameTrigger);
		});

		shipquartersGameBtn4.on("pointerout", () => {
			shipquartersGameBtn4Up.visible = true;
			shipquartersGameBtn4DownOver.visible = false;
			shipquartersGameBtn4DownOver2.visible = false;
		});

		shipquartersGameBtn5.on("pointerover", () => {
			shipquartersGameBtn5Up.visible = false;
			shipquartersGameBtn5DownOver.visible = true;
			shipquartersGameBtn5DownOver2.visible = true;
		});

		shipquartersGameBtn5.on("pointerup", () => {
			onTableClick(this, shipquartersTable304GameTrigger);
		});

		shipquartersGameBtn5.on("pointerout", () => {
			shipquartersGameBtn5Up.visible = true;
			shipquartersGameBtn5DownOver.visible = false;
			shipquartersGameBtn5DownOver2.visible = false;
		});

		shipquartersGameBtn6.on("pointerover", () => {
			shipquartersGameBtn6Up.visible = false;
			shipquartersGameBtn6DownOver.visible = true;
			shipquartersGameBtn6DownOver2.visible = true;
		});

		shipquartersGameBtn6.on("pointerup", () => {
			onTableClick(this, shipquartersTable305GameTrigger);
		});

		shipquartersGameBtn6.on("pointerout", () => {
			shipquartersGameBtn6Up.visible = true;
			shipquartersGameBtn6DownOver.visible = false;
			shipquartersGameBtn6DownOver2.visible = false;
		});

		shipquartersGameBtn7.on("pointerover", () => {
			shipquartersGameBtn7Up.visible = false;
			shipquartersGameBtn7Up2.visible = false;
			shipquartersGameBtn7DownOver.visible = true;
			shipquartersGameBtn7DownOver2.visible = true;
		});

		shipquartersGameBtn7.on("pointerup", () => {
			onTableClick(this, shipquartersTable306GameTrigger);
		});

		shipquartersGameBtn7.on("pointerout", () => {
			shipquartersGameBtn7Up.visible = true;
			shipquartersGameBtn7Up2.visible = true;
			shipquartersGameBtn7DownOver.visible = false;
			shipquartersGameBtn7DownOver2.visible = false;
		});

		shipquartersGameBtn8.on("pointerover", () => {
			shipquartersGameBtn8Up.visible = false;
			shipquartersGameBtn8Up2.visible = false;
			shipquartersGameBtn8DownOver.visible = true;
			shipquartersGameBtn8DownOver2.visible = true;
		});

		shipquartersGameBtn8.on("pointerup", () => {
			onTableClick(this, shipquartersTable307GameTrigger);
		});

		shipquartersGameBtn8.on("pointerout", () => {
			shipquartersGameBtn8Up.visible = true;
			shipquartersGameBtn8Up2.visible = true;
			shipquartersGameBtn8DownOver.visible = false;
			shipquartersGameBtn8DownOver2.visible = false;
		});

		shipquartersPhotoBtn.on("pointerover", () => {
			shipquartersBackground90.play("shipquarters_background_90_animation_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_2_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_3_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_4_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_5_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_6_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_7_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_8_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_9_play");
			shipquartersBackground90.play("shipquarters_background_90_animation_10_play");
		});
		shipquartersShipholdBtn.on("pointerup", () => {
			walkToPoint(this, 180, 420);
		});
		// All interactive events end here

		setupTables(this, "modern_shipquarters", { 300: shipquartersTable300, 301: shipquartersTable301, 302: shipquartersTable302, 303: shipquartersTable303, 304: shipquartersTable304, 305: shipquartersTable305, 306: shipquartersTable306, 307: shipquartersTable307 }, "treasurehunt");

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
