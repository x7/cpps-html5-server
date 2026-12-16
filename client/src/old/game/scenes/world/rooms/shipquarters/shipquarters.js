import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_SHIP_HOLD, SCENE_ROOM_SHIP_QUARTERS, SCENE_CLOSEUP_TREASURE_HUNT_HELP, SCENE_CLOSEUP_CORKBOARD } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { preloadTables } from '../../../../../../shared/game/tables/roomTables.js';
import { onTableTrigger, setupTables } from '../../tables/tableHelper.js';
import { addHint } from '../../../hintHelper.js';

export class ShipQuartersScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SHIP_QUARTERS, "Captain's Quarters");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shipquarters",
			paths: ["assets/world/rooms/shipquarters/shipquarters.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shipquarters_walking_trigger",
			paths: ["assets/world/rooms/shipquarters/shipquarters_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shipquarters_music",
			paths: ["assets/world/rooms/shipquarters/shipquarters_music.mp3"]
		});

		preloadTables(this);
	}

	createContent() {
		// shipquartersBackground8
		const shipquartersBackground8 = this.add.image(-0.6, 509, "shipquarters", "Shape_8");
		shipquartersBackground8.setOrigin(0, 0);

		// shipquartersBackground9
		const shipquartersBackground9 = this.add.image(1330.7, 715.7, "shipquarters", "Shape_9");
		shipquartersBackground9.setOrigin(0, 0);

		// shipquartersBackground92
		const shipquartersBackground92 = this.add.image(1323.2, 719.2, "shipquarters", "Shape_9");
		shipquartersBackground92.setOrigin(0, 0);

		// shipquartersBackground93
		const shipquartersBackground93 = this.add.image(1315.2, 723.2, "shipquarters", "Shape_9");
		shipquartersBackground93.setOrigin(0, 0);

		// shipquartersBackground94
		const shipquartersBackground94 = this.add.image(1307.7, 727.7, "shipquarters", "Shape_9");
		shipquartersBackground94.setOrigin(0, 0);

		// shipquartersBackground95
		const shipquartersBackground95 = this.add.image(1301.7, 732.2, "shipquarters", "Shape_9");
		shipquartersBackground95.setOrigin(0, 0);

		// shipquartersBackground96
		const shipquartersBackground96 = this.add.image(1293.7, 737.7, "shipquarters", "Shape_9");
		shipquartersBackground96.setOrigin(0, 0);

		// shipquartersBackground97
		const shipquartersBackground97 = this.add.image(1285.2, 742.7, "shipquarters", "Shape_9");
		shipquartersBackground97.setOrigin(0, 0);

		// shipquartersBackground98
		const shipquartersBackground98 = this.add.image(1277.2, 747.2, "shipquarters", "Shape_9");
		shipquartersBackground98.setOrigin(0, 0);

		// shipquartersBackground99
		const shipquartersBackground99 = this.add.image(1270.7, 751.7, "shipquarters", "Shape_9");
		shipquartersBackground99.setOrigin(0, 0);

		// shipquartersBackground910
		const shipquartersBackground910 = this.add.image(1262.7, 754.7, "shipquarters", "Shape_9");
		shipquartersBackground910.setOrigin(0, 0);

		// shipquartersBackground911
		const shipquartersBackground911 = this.add.image(1254.7, 759.2, "shipquarters", "Shape_9");
		shipquartersBackground911.setOrigin(0, 0);

		// shipquartersBackground912
		const shipquartersBackground912 = this.add.image(1246.2, 763.2, "shipquarters", "Shape_9");
		shipquartersBackground912.setOrigin(0, 0);

		// shipquartersBackground913
		const shipquartersBackground913 = this.add.image(1238.2, 767.2, "shipquarters", "Shape_9");
		shipquartersBackground913.setOrigin(0, 0);

		// shipquartersBackground914
		const shipquartersBackground914 = this.add.image(1230.7, 771.2, "shipquarters", "Shape_9");
		shipquartersBackground914.setOrigin(0, 0);

		// shipquartersBackground915
		const shipquartersBackground915 = this.add.image(1222.7, 775.2, "shipquarters", "Shape_9");
		shipquartersBackground915.setOrigin(0, 0);

		// shipquartersBackground916
		const shipquartersBackground916 = this.add.image(1213.7, 779.2, "shipquarters", "Shape_9");
		shipquartersBackground916.setOrigin(0, 0);

		// shipquartersBackground917
		const shipquartersBackground917 = this.add.image(1206.2, 783.2, "shipquarters", "Shape_9");
		shipquartersBackground917.setOrigin(0, 0);

		// shipquartersBackground918
		const shipquartersBackground918 = this.add.image(1198.2, 786.7, "shipquarters", "Shape_9");
		shipquartersBackground918.setOrigin(0, 0);

		// shipquartersBackground919
		const shipquartersBackground919 = this.add.image(1190.2, 790.7, "shipquarters", "Shape_9");
		shipquartersBackground919.setOrigin(0, 0);

		// shipquartersBackground920
		const shipquartersBackground920 = this.add.image(1182.7, 794.7, "shipquarters", "Shape_9");
		shipquartersBackground920.setOrigin(0, 0);

		// shipquartersBackground921
		const shipquartersBackground921 = this.add.image(1174.7, 798.7, "shipquarters", "Shape_9");
		shipquartersBackground921.setOrigin(0, 0);

		// shipquartersBackground922
		const shipquartersBackground922 = this.add.image(1166.7, 803.2, "shipquarters", "Shape_9");
		shipquartersBackground922.setOrigin(0, 0);

		// shipquartersBackground923
		const shipquartersBackground923 = this.add.image(1159.7, 807.2, "shipquarters", "Shape_9");
		shipquartersBackground923.setOrigin(0, 0);

		// shipquartersBackground924
		const shipquartersBackground924 = this.add.image(1151.2, 811.2, "shipquarters", "Shape_9");
		shipquartersBackground924.setOrigin(0, 0);

		// shipquartersBackground925
		const shipquartersBackground925 = this.add.image(1143.2, 815.2, "shipquarters", "Shape_9");
		shipquartersBackground925.setOrigin(0, 0);

		// shipquartersBackground926
		const shipquartersBackground926 = this.add.image(1135.7, 819.2, "shipquarters", "Shape_9");
		shipquartersBackground926.setOrigin(0, 0);

		// shipquartersBackground927
		const shipquartersBackground927 = this.add.image(1127.7, 822.7, "shipquarters", "Shape_9");
		shipquartersBackground927.setOrigin(0, 0);

		// shipquartersBackground928
		const shipquartersBackground928 = this.add.image(1120.2, 827.2, "shipquarters", "Shape_9");
		shipquartersBackground928.setOrigin(0, 0);

		// shipquartersBackground929
		const shipquartersBackground929 = this.add.image(1111.7, 830.7, "shipquarters", "Shape_9");
		shipquartersBackground929.setOrigin(0, 0);

		// shipquartersBackground930
		const shipquartersBackground930 = this.add.image(1104.7, 835.2, "shipquarters", "Shape_9");
		shipquartersBackground930.setOrigin(0, 0);

		// shipquartersBackground931
		const shipquartersBackground931 = this.add.image(1096.2, 838.2, "shipquarters", "Shape_9");
		shipquartersBackground931.setOrigin(0, 0);

		// shipquartersBackground932
		const shipquartersBackground932 = this.add.image(1088.7, 841.7, "shipquarters", "Shape_9");
		shipquartersBackground932.setOrigin(0, 0);

		// shipquartersBackground933
		const shipquartersBackground933 = this.add.image(1082.7, 846.2, "shipquarters", "Shape_9");
		shipquartersBackground933.setOrigin(0, 0);

		// shipquartersBackground934
		const shipquartersBackground934 = this.add.image(1074.7, 850.2, "shipquarters", "Shape_9");
		shipquartersBackground934.setOrigin(0, 0);

		// shipquartersBackground935
		const shipquartersBackground935 = this.add.image(1068.2, 853.7, "shipquarters", "Shape_9");
		shipquartersBackground935.setOrigin(0, 0);

		// shipquartersBackground936
		const shipquartersBackground936 = this.add.image(1060.2, 858.2, "shipquarters", "Shape_9");
		shipquartersBackground936.setOrigin(0, 0);

		// shipquartersBackground937
		const shipquartersBackground937 = this.add.image(1052.7, 862.2, "shipquarters", "Shape_9");
		shipquartersBackground937.setOrigin(0, 0);

		// shipquartersBackground938
		const shipquartersBackground938 = this.add.image(1044.7, 866.7, "shipquarters", "Shape_9");
		shipquartersBackground938.setOrigin(0, 0);

		// shipquartersBackground939
		const shipquartersBackground939 = this.add.image(1036.7, 870.7, "shipquarters", "Shape_9");
		shipquartersBackground939.setOrigin(0, 0);

		// shipquartersBackground940
		const shipquartersBackground940 = this.add.image(1028.7, 874.7, "shipquarters", "Shape_9");
		shipquartersBackground940.setOrigin(0, 0);

		// shipquartersBackground941
		const shipquartersBackground941 = this.add.image(1020.7, 879.2, "shipquarters", "Shape_9");
		shipquartersBackground941.setOrigin(0, 0);

		// shipquartersBackground942
		const shipquartersBackground942 = this.add.image(1012.7, 883.7, "shipquarters", "Shape_9");
		shipquartersBackground942.setOrigin(0, 0);

		// shipquartersBackground943
		const shipquartersBackground943 = this.add.image(1005.7, 888.2, "shipquarters", "Shape_9");
		shipquartersBackground943.setOrigin(0, 0);

		// shipquartersBackground944
		const shipquartersBackground944 = this.add.image(998.7, 892.2, "shipquarters", "Shape_9");
		shipquartersBackground944.setOrigin(0, 0);

		// shipquartersBackground945
		const shipquartersBackground945 = this.add.image(990.7, 896.7, "shipquarters", "Shape_9");
		shipquartersBackground945.setOrigin(0, 0);

		// shipquartersBackground946
		const shipquartersBackground946 = this.add.image(982.7, 900.7, "shipquarters", "Shape_9");
		shipquartersBackground946.setOrigin(0, 0);

		// shipquartersBackground947
		const shipquartersBackground947 = this.add.image(974.7, 905.2, "shipquarters", "Shape_9");
		shipquartersBackground947.setOrigin(0, 0);

		// shipquartersBackground948
		const shipquartersBackground948 = this.add.image(967.2, 909.7, "shipquarters", "Shape_9");
		shipquartersBackground948.setOrigin(0, 0);

		// shipquartersBackground949
		const shipquartersBackground949 = this.add.image(959.2, 913.7, "shipquarters", "Shape_9");
		shipquartersBackground949.setOrigin(0, 0);

		// shipquartersBackground950
		const shipquartersBackground950 = this.add.image(951.2, 917.7, "shipquarters", "Shape_9");
		shipquartersBackground950.setOrigin(0, 0);

		// shipquartersBackground951
		const shipquartersBackground951 = this.add.image(943.7, 921.7, "shipquarters", "Shape_9");
		shipquartersBackground951.setOrigin(0, 0);

		// shipquartersBackground952
		const shipquartersBackground952 = this.add.image(936.7, 926.2, "shipquarters", "Shape_9");
		shipquartersBackground952.setOrigin(0, 0);

		// shipquartersBackground953
		const shipquartersBackground953 = this.add.image(929.2, 930.2, "shipquarters", "Shape_9");
		shipquartersBackground953.setOrigin(0, 0);

		// shipquartersBackground10
		const shipquartersBackground10 = this.add.image(896.2, 723.5, "shipquarters", "Shape_10");
		shipquartersBackground10.setOrigin(0, 0);

		// shipquartersBackground11
		const shipquartersBackground11 = this.add.image(677.5, 594.1, "shipquarters", "Shape_11");
		shipquartersBackground11.setOrigin(0, 0);

		// shipquartersBackground12
		const shipquartersBackground12 = this.add.image(930.6, 675.9, "shipquarters", "Shape_12");
		shipquartersBackground12.setOrigin(0, 0);

		// shipquartersBackground122
		const shipquartersBackground122 = this.add.image(923.6, 680.9, "shipquarters", "Shape_12");
		shipquartersBackground122.setOrigin(0, 0);

		// shipquartersBackground123
		const shipquartersBackground123 = this.add.image(913.1, 677.4, "shipquarters", "Shape_12");
		shipquartersBackground123.setOrigin(0, 0);

		// shipquartersBackground124
		const shipquartersBackground124 = this.add.image(905.1, 680.4, "shipquarters", "Shape_12");
		shipquartersBackground124.setOrigin(0, 0);

		// shipquartersBackground125
		const shipquartersBackground125 = this.add.image(900.6, 683.4, "shipquarters", "Shape_12");
		shipquartersBackground125.setOrigin(0, 0);

		// shipquartersBackground126
		const shipquartersBackground126 = this.add.image(895.6, 686.4, "shipquarters", "Shape_12");
		shipquartersBackground126.setOrigin(0, 0);

		// shipquartersBackground127
		const shipquartersBackground127 = this.add.image(953.1, 670.4, "shipquarters", "Shape_12");
		shipquartersBackground127.setOrigin(0, 0);

		// shipquartersBackground128
		const shipquartersBackground128 = this.add.image(1002.1, 658.4, "shipquarters", "Shape_12");
		shipquartersBackground128.setOrigin(0, 0);

		// shipquartersBackground13
		const shipquartersBackground13 = this.add.image(997.3, 668.6, "shipquarters", "Shape_13");
		shipquartersBackground13.setOrigin(0, 0);

		// shipquartersBackground132
		const shipquartersBackground132 = this.add.image(1015.3, 661.6, "shipquarters", "Shape_13");
		shipquartersBackground132.setOrigin(0, 0);

		// shipquartersBackground133
		const shipquartersBackground133 = this.add.image(984.8, 671.6, "shipquarters", "Shape_13");
		shipquartersBackground133.setOrigin(0, 0);

		// shipquartersBackground134
		const shipquartersBackground134 = this.add.image(961.8, 675.1, "shipquarters", "Shape_13");
		shipquartersBackground134.setOrigin(0, 0);

		// shipquartersBackground135
		const shipquartersBackground135 = this.add.image(914.3, 692.6, "shipquarters", "Shape_13");
		shipquartersBackground135.setOrigin(0, 0);

		// shipquartersBackground136
		const shipquartersBackground136 = this.add.image(906.8, 694.1, "shipquarters", "Shape_13");
		shipquartersBackground136.setOrigin(0, 0);

		// shipquartersBackground129
		const shipquartersBackground129 = this.add.image(901.6, 698.4, "shipquarters", "Shape_12");
		shipquartersBackground129.setOrigin(0, 0);

		// shipquartersBackground1210
		const shipquartersBackground1210 = this.add.image(941.6, 668.4, "shipquarters", "Shape_12");
		shipquartersBackground1210.setOrigin(0, 0);

		// shipquartersBackground1211
		const shipquartersBackground1211 = this.add.image(970.1, 672.9, "shipquarters", "Shape_12");
		shipquartersBackground1211.setOrigin(0, 0);

		// shipquartersBackground1212
		const shipquartersBackground1212 = this.add.image(957.6, 663.9, "shipquarters", "Shape_12");
		shipquartersBackground1212.setOrigin(0, 0);

		// shipquartersBackground1213
		const shipquartersBackground1213 = this.add.image(968.1, 660.4, "shipquarters", "Shape_12");
		shipquartersBackground1213.setOrigin(0, 0);

		// shipquartersBackground1214
		const shipquartersBackground1214 = this.add.image(971.6, 661.9, "shipquarters", "Shape_12");
		shipquartersBackground1214.setOrigin(0, 0);

		// shipquartersBackground1215
		const shipquartersBackground1215 = this.add.image(937.1, 673.4, "shipquarters", "Shape_12");
		shipquartersBackground1215.setOrigin(0, 0);

		// shipquartersBackground1216
		const shipquartersBackground1216 = this.add.image(940.1, 675.4, "shipquarters", "Shape_12");
		shipquartersBackground1216.setOrigin(0, 0);

		// shipquartersBackground1217
		const shipquartersBackground1217 = this.add.image(943.1, 677.4, "shipquarters", "Shape_12");
		shipquartersBackground1217.setOrigin(0, 0);

		// shipquartersBackground1218
		const shipquartersBackground1218 = this.add.image(946.6, 672.4, "shipquarters", "Shape_12");
		shipquartersBackground1218.setOrigin(0, 0);

		// shipquartersBackground1219
		const shipquartersBackground1219 = this.add.image(949.1, 674.4, "shipquarters", "Shape_12");
		shipquartersBackground1219.setOrigin(0, 0);

		// shipquartersBackground1220
		const shipquartersBackground1220 = this.add.image(952.6, 675.4, "shipquarters", "Shape_12");
		shipquartersBackground1220.setOrigin(0, 0);

		// shipquartersBackground1221
		const shipquartersBackground1221 = this.add.image(1024.8, 726.6, "shipquarters", "Shape_12");
		shipquartersBackground1221.setOrigin(0, 0);

		// shipquartersBackground1222
		const shipquartersBackground1222 = this.add.image(995.3, 744.1, "shipquarters", "Shape_12");
		shipquartersBackground1222.setOrigin(0, 0);

		// shipquartersBackground1223
		const shipquartersBackground1223 = this.add.image(988.3, 756.6, "shipquarters", "Shape_12");
		shipquartersBackground1223.setOrigin(0, 0);

		// shipquartersBackground1224
		const shipquartersBackground1224 = this.add.image(908.8, 795.6, "shipquarters", "Shape_12");
		shipquartersBackground1224.setOrigin(0, 0);

		// shipquartersBackground1225
		const shipquartersBackground1225 = this.add.image(923.3, 800.1, "shipquarters", "Shape_12");
		shipquartersBackground1225.setOrigin(0, 0);

		// shipquartersBackground1226
		const shipquartersBackground1226 = this.add.image(929.8, 801.6, "shipquarters", "Shape_12");
		shipquartersBackground1226.setOrigin(0, 0);

		// shipquartersBackground1227
		const shipquartersBackground1227 = this.add.image(936.8, 799.6, "shipquarters", "Shape_12");
		shipquartersBackground1227.setOrigin(0, 0);

		// shipquartersBackground1228
		const shipquartersBackground1228 = this.add.image(956.3, 781.6, "shipquarters", "Shape_12");
		shipquartersBackground1228.setOrigin(0, 0);

		// shipquartersBackground1229
		const shipquartersBackground1229 = this.add.image(963.8, 794.6, "shipquarters", "Shape_12");
		shipquartersBackground1229.setOrigin(0, 0);

		// shipquartersBackground1230
		const shipquartersBackground1230 = this.add.image(957.8, 794.6, "shipquarters", "Shape_12");
		shipquartersBackground1230.setOrigin(0, 0);

		// shipquartersBackground1231
		const shipquartersBackground1231 = this.add.image(933.3, 806.1, "shipquarters", "Shape_12");
		shipquartersBackground1231.setOrigin(0, 0);

		// shipquartersBackground1232
		const shipquartersBackground1232 = this.add.image(949.3, 802.6, "shipquarters", "Shape_12");
		shipquartersBackground1232.setOrigin(0, 0);

		// shipquartersBackground1233
		const shipquartersBackground1233 = this.add.image(971.3, 778.6, "shipquarters", "Shape_12");
		shipquartersBackground1233.setOrigin(0, 0);

		// shipquartersBackground1234
		const shipquartersBackground1234 = this.add.image(981.8, 781.6, "shipquarters", "Shape_12");
		shipquartersBackground1234.setOrigin(0, 0);

		// shipquartersBackground1235
		const shipquartersBackground1235 = this.add.image(987.3, 775.1, "shipquarters", "Shape_12");
		shipquartersBackground1235.setOrigin(0, 0);

		// shipquartersBackground1236
		const shipquartersBackground1236 = this.add.image(993.3, 785.1, "shipquarters", "Shape_12");
		shipquartersBackground1236.setOrigin(0, 0);

		// shipquartersBackground1237
		const shipquartersBackground1237 = this.add.image(1011.3, 777.1, "shipquarters", "Shape_12");
		shipquartersBackground1237.setOrigin(0, 0);

		// shipquartersBackground1238
		const shipquartersBackground1238 = this.add.image(1011.8, 754.1, "shipquarters", "Shape_12");
		shipquartersBackground1238.setOrigin(0, 0);

		// shipquartersBackground1239
		const shipquartersBackground1239 = this.add.image(1053.3, 735.1, "shipquarters", "Shape_12");
		shipquartersBackground1239.setOrigin(0, 0);

		// shipquartersBackground1240
		const shipquartersBackground1240 = this.add.image(1076.8, 740.1, "shipquarters", "Shape_12");
		shipquartersBackground1240.setOrigin(0, 0);

		// shipquartersBackground1241
		const shipquartersBackground1241 = this.add.image(1078.8, 733.1, "shipquarters", "Shape_12");
		shipquartersBackground1241.setOrigin(0, 0);

		// shipquartersBackground1242
		const shipquartersBackground1242 = this.add.image(965.3, 801.1, "shipquarters", "Shape_12");
		shipquartersBackground1242.setOrigin(0, 0);

		// shipquartersBackground1243
		const shipquartersBackground1243 = this.add.image(943.8, 787.1, "shipquarters", "Shape_12");
		shipquartersBackground1243.setOrigin(0, 0);

		// shipquartersBackground1244
		const shipquartersBackground1244 = this.add.image(891.8, 797.6, "shipquarters", "Shape_12");
		shipquartersBackground1244.setOrigin(0, 0);

		// shipquartersBackground1245
		const shipquartersBackground1245 = this.add.image(878.3, 804.1, "shipquarters", "Shape_12");
		shipquartersBackground1245.setOrigin(0, 0);

		// shipquartersBackground1246
		const shipquartersBackground1246 = this.add.image(846.3, 792.1, "shipquarters", "Shape_12");
		shipquartersBackground1246.setOrigin(0, 0);

		// shipquartersBackground137
		const shipquartersBackground137 = this.add.image(1028.8, 754.1, "shipquarters", "Shape_13");
		shipquartersBackground137.setOrigin(0, 0);

		// shipquartersBackground138
		const shipquartersBackground138 = this.add.image(1042.3, 732.1, "shipquarters", "Shape_13");
		shipquartersBackground138.setOrigin(0, 0);

		// shipquartersBackground139
		const shipquartersBackground139 = this.add.image(1050.3, 752.6, "shipquarters", "Shape_13");
		shipquartersBackground139.setOrigin(0, 0);

		// shipquartersBackground1310
		const shipquartersBackground1310 = this.add.image(1069.3, 733.6, "shipquarters", "Shape_13");
		shipquartersBackground1310.setOrigin(0, 0);

		// shipquartersBackground1311
		const shipquartersBackground1311 = this.add.image(1056.3, 721.6, "shipquarters", "Shape_13");
		shipquartersBackground1311.setOrigin(0, 0);

		// shipquartersBackground1312
		const shipquartersBackground1312 = this.add.image(1072.8, 708.1, "shipquarters", "Shape_13");
		shipquartersBackground1312.setOrigin(0, 0);

		// shipquartersBackground1313
		const shipquartersBackground1313 = this.add.image(1083.3, 691.1, "shipquarters", "Shape_13");
		shipquartersBackground1313.setOrigin(0, 0);

		// shipquartersBackground1314
		const shipquartersBackground1314 = this.add.image(995.8, 755.1, "shipquarters", "Shape_13");
		shipquartersBackground1314.setOrigin(0, 0);

		// shipquartersBackground1315
		const shipquartersBackground1315 = this.add.image(973.3, 761.6, "shipquarters", "Shape_13");
		shipquartersBackground1315.setOrigin(0, 0);

		// shipquartersBackground1316
		const shipquartersBackground1316 = this.add.image(1021.3, 777.1, "shipquarters", "Shape_13");
		shipquartersBackground1316.setOrigin(0, 0);

		// shipquartersBackground1317
		const shipquartersBackground1317 = this.add.image(996.8, 779.1, "shipquarters", "Shape_13");
		shipquartersBackground1317.setOrigin(0, 0);

		// shipquartersBackground1318
		const shipquartersBackground1318 = this.add.image(975.8, 789.6, "shipquarters", "Shape_13");
		shipquartersBackground1318.setOrigin(0, 0);

		// shipquartersBackground1319
		const shipquartersBackground1319 = this.add.image(972.8, 796.6, "shipquarters", "Shape_13");
		shipquartersBackground1319.setOrigin(0, 0);

		// shipquartersBackground1320
		const shipquartersBackground1320 = this.add.image(987.3, 791.6, "shipquarters", "Shape_13");
		shipquartersBackground1320.setOrigin(0, 0);

		// shipquartersBackground1321
		const shipquartersBackground1321 = this.add.image(939.8, 791.6, "shipquarters", "Shape_13");
		shipquartersBackground1321.setOrigin(0, 0);

		// shipquartersBackground1322
		const shipquartersBackground1322 = this.add.image(901.3, 791.1, "shipquarters", "Shape_13");
		shipquartersBackground1322.setOrigin(0, 0);

		// shipquartersBackground1323
		const shipquartersBackground1323 = this.add.image(880.8, 796.6, "shipquarters", "Shape_13");
		shipquartersBackground1323.setOrigin(0, 0);

		// shipquartersBackground1324
		const shipquartersBackground1324 = this.add.image(870.8, 808.6, "shipquarters", "Shape_13");
		shipquartersBackground1324.setOrigin(0, 0);

		// shipquartersBackground1325
		const shipquartersBackground1325 = this.add.image(820.3, 790.6, "shipquarters", "Shape_13");
		shipquartersBackground1325.setOrigin(0, 0);

		// shipquartersBackground1326
		const shipquartersBackground1326 = this.add.image(860.3, 792.1, "shipquarters", "Shape_13");
		shipquartersBackground1326.setOrigin(0, 0);

		// shipquartersBackground1327
		const shipquartersBackground1327 = this.add.image(860.8, 799.1, "shipquarters", "Shape_13");
		shipquartersBackground1327.setOrigin(0, 0);

		// shipquartersBackground1328
		const shipquartersBackground1328 = this.add.image(849.8, 799.1, "shipquarters", "Shape_13");
		shipquartersBackground1328.setOrigin(0, 0);

		// shipquartersBackground1247
		const shipquartersBackground1247 = this.add.image(1045.3, 764.1, "shipquarters", "Shape_12");
		shipquartersBackground1247.setOrigin(0, 0);

		// shipquartersBackground1248
		const shipquartersBackground1248 = this.add.image(1055.3, 759.6, "shipquarters", "Shape_12");
		shipquartersBackground1248.setOrigin(0, 0);

		// shipquartersBackground1249
		const shipquartersBackground1249 = this.add.image(961.3, 763.6, "shipquarters", "Shape_12");
		shipquartersBackground1249.setOrigin(0, 0);

		// shipquartersBackground1250
		const shipquartersBackground1250 = this.add.image(898.8, 798.6, "shipquarters", "Shape_12");
		shipquartersBackground1250.setOrigin(0, 0);

		// shipquartersBackground1251
		const shipquartersBackground1251 = this.add.image(901.3, 800.1, "shipquarters", "Shape_12");
		shipquartersBackground1251.setOrigin(0, 0);

		// shipquartersBackground1252
		const shipquartersBackground1252 = this.add.image(903.3, 801.6, "shipquarters", "Shape_12");
		shipquartersBackground1252.setOrigin(0, 0);

		// shipquartersBackground1253
		const shipquartersBackground1253 = this.add.image(1100.8, 668.1, "shipquarters", "Shape_12");
		shipquartersBackground1253.setOrigin(0, 0);

		// shipquartersBackground1254
		const shipquartersBackground1254 = this.add.image(1097.8, 682.6, "shipquarters", "Shape_12");
		shipquartersBackground1254.setOrigin(0, 0);

		// shipquartersBackground1255
		const shipquartersBackground1255 = this.add.image(1131.3, 692.1, "shipquarters", "Shape_12");
		shipquartersBackground1255.setOrigin(0, 0);

		// shipquartersBackground1256
		const shipquartersBackground1256 = this.add.image(1129.3, 719.1, "shipquarters", "Shape_12");
		shipquartersBackground1256.setOrigin(0, 0);

		// shipquartersBackground1257
		const shipquartersBackground1257 = this.add.image(1114.8, 717.1, "shipquarters", "Shape_12");
		shipquartersBackground1257.setOrigin(0, 0);

		// shipquartersBackground1258
		const shipquartersBackground1258 = this.add.image(1106.8, 716.1, "shipquarters", "Shape_12");
		shipquartersBackground1258.setOrigin(0, 0);

		// shipquartersBackground1259
		const shipquartersBackground1259 = this.add.image(1116.3, 745.1, "shipquarters", "Shape_12");
		shipquartersBackground1259.setOrigin(0, 0);

		// shipquartersBackground1260
		const shipquartersBackground1260 = this.add.image(1124.3, 757.1, "shipquarters", "Shape_12");
		shipquartersBackground1260.setOrigin(0, 0);

		// shipquartersBackground1261
		const shipquartersBackground1261 = this.add.image(1112.8, 761.6, "shipquarters", "Shape_12");
		shipquartersBackground1261.setOrigin(0, 0);

		// shipquartersBackground1262
		const shipquartersBackground1262 = this.add.image(1103.8, 720.1, "shipquarters", "Shape_12");
		shipquartersBackground1262.setOrigin(0, 0);

		// shipquartersBackground1263
		const shipquartersBackground1263 = this.add.image(1084.8, 793.6, "shipquarters", "Shape_12");
		shipquartersBackground1263.setOrigin(0, 0);

		// shipquartersBackground1264
		const shipquartersBackground1264 = this.add.image(1080.3, 797.1, "shipquarters", "Shape_12");
		shipquartersBackground1264.setOrigin(0, 0);

		// shipquartersBackground1265
		const shipquartersBackground1265 = this.add.image(1070.3, 804.1, "shipquarters", "Shape_12");
		shipquartersBackground1265.setOrigin(0, 0);

		// shipquartersBackground1266
		const shipquartersBackground1266 = this.add.image(1068.8, 798.1, "shipquarters", "Shape_12");
		shipquartersBackground1266.setOrigin(0, 0);

		// shipquartersBackground1267
		const shipquartersBackground1267 = this.add.image(1049.3, 781.1, "shipquarters", "Shape_12");
		shipquartersBackground1267.setOrigin(0, 0);

		// shipquartersBackground1268
		const shipquartersBackground1268 = this.add.image(1028.8, 785.1, "shipquarters", "Shape_12");
		shipquartersBackground1268.setOrigin(0, 0);

		// shipquartersBackground1269
		const shipquartersBackground1269 = this.add.image(1028.8, 793.6, "shipquarters", "Shape_12");
		shipquartersBackground1269.setOrigin(0, 0);

		// shipquartersBackground1270
		const shipquartersBackground1270 = this.add.image(1019.3, 792.1, "shipquarters", "Shape_12");
		shipquartersBackground1270.setOrigin(0, 0);

		// shipquartersBackground1271
		const shipquartersBackground1271 = this.add.image(1009.3, 794.1, "shipquarters", "Shape_12");
		shipquartersBackground1271.setOrigin(0, 0);

		// shipquartersBackground1272
		const shipquartersBackground1272 = this.add.image(1012.8, 821.1, "shipquarters", "Shape_12");
		shipquartersBackground1272.setOrigin(0, 0);

		// shipquartersBackground1273
		const shipquartersBackground1273 = this.add.image(1001.8, 822.1, "shipquarters", "Shape_12");
		shipquartersBackground1273.setOrigin(0, 0);

		// shipquartersBackground1274
		const shipquartersBackground1274 = this.add.image(996.8, 812.1, "shipquarters", "Shape_12");
		shipquartersBackground1274.setOrigin(0, 0);

		// shipquartersBackground1275
		const shipquartersBackground1275 = this.add.image(992.3, 823.6, "shipquarters", "Shape_12");
		shipquartersBackground1275.setOrigin(0, 0);

		// shipquartersBackground1276
		const shipquartersBackground1276 = this.add.image(956.3, 823.1, "shipquarters", "Shape_12");
		shipquartersBackground1276.setOrigin(0, 0);

		// shipquartersBackground1277
		const shipquartersBackground1277 = this.add.image(954.3, 832.6, "shipquarters", "Shape_12");
		shipquartersBackground1277.setOrigin(0, 0);

		// shipquartersBackground1278
		const shipquartersBackground1278 = this.add.image(936.3, 836.1, "shipquarters", "Shape_12");
		shipquartersBackground1278.setOrigin(0, 0);

		// shipquartersBackground1279
		const shipquartersBackground1279 = this.add.image(939.8, 825.6, "shipquarters", "Shape_12");
		shipquartersBackground1279.setOrigin(0, 0);

		// shipquartersBackground1280
		const shipquartersBackground1280 = this.add.image(927.3, 828.6, "shipquarters", "Shape_12");
		shipquartersBackground1280.setOrigin(0, 0);

		// shipquartersBackground1281
		const shipquartersBackground1281 = this.add.image(921.8, 836.1, "shipquarters", "Shape_12");
		shipquartersBackground1281.setOrigin(0, 0);

		// shipquartersBackground1282
		const shipquartersBackground1282 = this.add.image(912.3, 829.1, "shipquarters", "Shape_12");
		shipquartersBackground1282.setOrigin(0, 0);

		// shipquartersBackground1283
		const shipquartersBackground1283 = this.add.image(902.8, 828.6, "shipquarters", "Shape_12");
		shipquartersBackground1283.setOrigin(0, 0);

		// shipquartersBackground1284
		const shipquartersBackground1284 = this.add.image(846.3, 830.1, "shipquarters", "Shape_12");
		shipquartersBackground1284.setOrigin(0, 0);

		// shipquartersBackground1285
		const shipquartersBackground1285 = this.add.image(851.3, 822.6, "shipquarters", "Shape_12");
		shipquartersBackground1285.setOrigin(0, 0);

		// shipquartersBackground1286
		const shipquartersBackground1286 = this.add.image(822.8, 826.6, "shipquarters", "Shape_12");
		shipquartersBackground1286.setOrigin(0, 0);

		// shipquartersBackground1287
		const shipquartersBackground1287 = this.add.image(820.3, 816.6, "shipquarters", "Shape_12");
		shipquartersBackground1287.setOrigin(0, 0);

		// shipquartersBackground1288
		const shipquartersBackground1288 = this.add.image(803.3, 808.6, "shipquarters", "Shape_12");
		shipquartersBackground1288.setOrigin(0, 0);

		// shipquartersBackground1289
		const shipquartersBackground1289 = this.add.image(778.3, 806.1, "shipquarters", "Shape_12");
		shipquartersBackground1289.setOrigin(0, 0);

		// shipquartersBackground1329
		const shipquartersBackground1329 = this.add.image(1129.3, 726.1, "shipquarters", "Shape_13");
		shipquartersBackground1329.setOrigin(0, 0);

		// shipquartersBackground1330
		const shipquartersBackground1330 = this.add.image(1111.8, 696.1, "shipquarters", "Shape_13");
		shipquartersBackground1330.setOrigin(0, 0);

		// shipquartersBackground1331
		const shipquartersBackground1331 = this.add.image(1104.3, 685.1, "shipquarters", "Shape_13");
		shipquartersBackground1331.setOrigin(0, 0);

		// shipquartersBackground1332
		const shipquartersBackground1332 = this.add.image(1100.3, 692.1, "shipquarters", "Shape_13");
		shipquartersBackground1332.setOrigin(0, 0);

		// shipquartersBackground1333
		const shipquartersBackground1333 = this.add.image(1128.8, 668.1, "shipquarters", "Shape_13");
		shipquartersBackground1333.setOrigin(0, 0);

		// shipquartersBackground1334
		const shipquartersBackground1334 = this.add.image(1106.8, 706.1, "shipquarters", "Shape_13");
		shipquartersBackground1334.setOrigin(0, 0);

		// shipquartersBackground1335
		const shipquartersBackground1335 = this.add.image(1098.3, 733.6, "shipquarters", "Shape_13");
		shipquartersBackground1335.setOrigin(0, 0);

		// shipquartersBackground1336
		const shipquartersBackground1336 = this.add.image(1093.3, 745.1, "shipquarters", "Shape_13");
		shipquartersBackground1336.setOrigin(0, 0);

		// shipquartersBackground1337
		const shipquartersBackground1337 = this.add.image(1108.8, 751.6, "shipquarters", "Shape_13");
		shipquartersBackground1337.setOrigin(0, 0);

		// shipquartersBackground1338
		const shipquartersBackground1338 = this.add.image(1083.8, 752.1, "shipquarters", "Shape_13");
		shipquartersBackground1338.setOrigin(0, 0);

		// shipquartersBackground1339
		const shipquartersBackground1339 = this.add.image(1097.8, 770.6, "shipquarters", "Shape_13");
		shipquartersBackground1339.setOrigin(0, 0);

		// shipquartersBackground1340
		const shipquartersBackground1340 = this.add.image(1092.8, 783.1, "shipquarters", "Shape_13");
		shipquartersBackground1340.setOrigin(0, 0);

		// shipquartersBackground1341
		const shipquartersBackground1341 = this.add.image(1077.8, 789.6, "shipquarters", "Shape_13");
		shipquartersBackground1341.setOrigin(0, 0);

		// shipquartersBackground1342
		const shipquartersBackground1342 = this.add.image(1057.8, 777.6, "shipquarters", "Shape_13");
		shipquartersBackground1342.setOrigin(0, 0);

		// shipquartersBackground1343
		const shipquartersBackground1343 = this.add.image(1046.8, 795.6, "shipquarters", "Shape_13");
		shipquartersBackground1343.setOrigin(0, 0);

		// shipquartersBackground1344
		const shipquartersBackground1344 = this.add.image(1054.3, 803.1, "shipquarters", "Shape_13");
		shipquartersBackground1344.setOrigin(0, 0);

		// shipquartersBackground1345
		const shipquartersBackground1345 = this.add.image(1026.3, 814.6, "shipquarters", "Shape_13");
		shipquartersBackground1345.setOrigin(0, 0);

		// shipquartersBackground1346
		const shipquartersBackground1346 = this.add.image(977.3, 814.6, "shipquarters", "Shape_13");
		shipquartersBackground1346.setOrigin(0, 0);

		// shipquartersBackground1347
		const shipquartersBackground1347 = this.add.image(965.3, 827.1, "shipquarters", "Shape_13");
		shipquartersBackground1347.setOrigin(0, 0);

		// shipquartersBackground1348
		const shipquartersBackground1348 = this.add.image(883.3, 833.1, "shipquarters", "Shape_13");
		shipquartersBackground1348.setOrigin(0, 0);

		// shipquartersBackground1349
		const shipquartersBackground1349 = this.add.image(868.8, 828.1, "shipquarters", "Shape_13");
		shipquartersBackground1349.setOrigin(0, 0);

		// shipquartersBackground1350
		const shipquartersBackground1350 = this.add.image(840.8, 838.1, "shipquarters", "Shape_13");
		shipquartersBackground1350.setOrigin(0, 0);

		// shipquartersBackground1351
		const shipquartersBackground1351 = this.add.image(807.8, 826.1, "shipquarters", "Shape_13");
		shipquartersBackground1351.setOrigin(0, 0);

		// shipquartersBackground1290
		const shipquartersBackground1290 = this.add.image(856.3, 835.1, "shipquarters", "Shape_12");
		shipquartersBackground1290.setOrigin(0, 0);

		// shipquartersBackground1291
		const shipquartersBackground1291 = this.add.image(869.8, 841.6, "shipquarters", "Shape_12");
		shipquartersBackground1291.setOrigin(0, 0);

		// shipquartersBackground1292
		const shipquartersBackground1292 = this.add.image(872.8, 842.6, "shipquarters", "Shape_12");
		shipquartersBackground1292.setOrigin(0, 0);

		// shipquartersBackground1293
		const shipquartersBackground1293 = this.add.image(875.3, 844.1, "shipquarters", "Shape_12");
		shipquartersBackground1293.setOrigin(0, 0);

		// shipquartersBackground1294
		const shipquartersBackground1294 = this.add.image(878.3, 845.1, "shipquarters", "Shape_12");
		shipquartersBackground1294.setOrigin(0, 0);

		// shipquartersBackground1295
		const shipquartersBackground1295 = this.add.image(1054.3, 773.1, "shipquarters", "Shape_12");
		shipquartersBackground1295.setOrigin(0, 0);

		// shipquartersBackground1296
		const shipquartersBackground1296 = this.add.image(1057.8, 772.6, "shipquarters", "Shape_12");
		shipquartersBackground1296.setOrigin(0, 0);

		// shipquartersBackground1297
		const shipquartersBackground1297 = this.add.image(1061.3, 772.6, "shipquarters", "Shape_12");
		shipquartersBackground1297.setOrigin(0, 0);

		// shipquartersBackground1298
		const shipquartersBackground1298 = this.add.image(1064.8, 773.1, "shipquarters", "Shape_12");
		shipquartersBackground1298.setOrigin(0, 0);

		// shipquartersBackground1299
		const shipquartersBackground1299 = this.add.image(821.8, 686.6, "shipquarters", "Shape_12");
		shipquartersBackground1299.setOrigin(0, 0);

		// shipquartersBackground12100
		const shipquartersBackground12100 = this.add.image(816.8, 696.6, "shipquarters", "Shape_12");
		shipquartersBackground12100.setOrigin(0, 0);

		// shipquartersBackground12101
		const shipquartersBackground12101 = this.add.image(806.8, 691.6, "shipquarters", "Shape_12");
		shipquartersBackground12101.setOrigin(0, 0);

		// shipquartersBackground12102
		const shipquartersBackground12102 = this.add.image(791.8, 701.6, "shipquarters", "Shape_12");
		shipquartersBackground12102.setOrigin(0, 0);

		// shipquartersBackground12103
		const shipquartersBackground12103 = this.add.image(786.8, 721.6, "shipquarters", "Shape_12");
		shipquartersBackground12103.setOrigin(0, 0);

		// shipquartersBackground14
		const shipquartersBackground14 = this.add.image(258.4, 774.2624, "shipquarters", "Shape_14");
		shipquartersBackground14.setOrigin(0, 0);
		shipquartersBackground14.scaleX = 0.9993;
		shipquartersBackground14.scaleY = 0.9993;
		shipquartersBackground14.angle = 9.7744;

		// shipquartersBackground142_1
		const shipquartersBackground142_1 = this.add.image(262.9204, 777.1295, "shipquarters", "Shape_14");
		shipquartersBackground142_1.setOrigin(0, 0);
		shipquartersBackground142_1.scaleX = 0.9992;
		shipquartersBackground142_1.scaleY = 0.9992;
		shipquartersBackground142_1.angle = 6.0124;

		// shipquartersBackground143_1
		const shipquartersBackground143_1 = this.add.image(267.1352, 780.2073, "shipquarters", "Shape_14");
		shipquartersBackground143_1.setOrigin(0, 0);
		shipquartersBackground143_1.scaleX = 0.9991;
		shipquartersBackground143_1.scaleY = 0.9991;
		shipquartersBackground143_1.angle = -2.3433;

		// shipquartersBackground144_1
		const shipquartersBackground144_1 = this.add.image(274.7915, 781.9371, "shipquarters", "Shape_14");
		shipquartersBackground144_1.setOrigin(0, 0);
		shipquartersBackground144_1.scaleX = 0.999;
		shipquartersBackground144_1.scaleY = 0.999;
		shipquartersBackground144_1.angle = -1.0739;

		// shipquartersBackground145_1
		const shipquartersBackground145_1 = this.add.image(281.8525, 784.074, "shipquarters", "Shape_14");
		shipquartersBackground145_1.setOrigin(0, 0);
		shipquartersBackground145_1.scaleX = 0.9989;
		shipquartersBackground145_1.scaleY = 0.9989;
		shipquartersBackground145_1.angle = 0.1891;

		// shipquartersBackground146_1
		const shipquartersBackground146_1 = this.add.image(290.2812, 786.066, "shipquarters", "Shape_14");
		shipquartersBackground146_1.setOrigin(0, 0);
		shipquartersBackground146_1.scaleX = 0.9988;
		shipquartersBackground146_1.scaleY = 0.9988;
		shipquartersBackground146_1.angle = 2.2064;

		// shipquartersBackground147_1
		const shipquartersBackground147_1 = this.add.image(299.0325, 787.9808, "shipquarters", "Shape_14");
		shipquartersBackground147_1.setOrigin(0, 0);
		shipquartersBackground147_1.scaleX = 0.9986;
		shipquartersBackground147_1.scaleY = 0.9986;
		shipquartersBackground147_1.angle = 4.7101;

		// shipquartersBackground148
		const shipquartersBackground148 = this.add.image(307.0325, 790.7808, "shipquarters", "Shape_14");
		shipquartersBackground148.setOrigin(0, 0);
		shipquartersBackground148.scaleX = 0.9986;
		shipquartersBackground148.scaleY = 0.9986;
		shipquartersBackground148.angle = 4.7101;

		// shipquartersBackground149
		const shipquartersBackground149 = this.add.image(315.8891, 793.2099, "shipquarters", "Shape_14");
		shipquartersBackground149.setOrigin(0, 0);
		shipquartersBackground149.scaleX = 0.9985;
		shipquartersBackground149.scaleY = 0.9985;
		shipquartersBackground149.angle = 6.7162;

		// shipquartersBackground1410
		const shipquartersBackground1410 = this.add.image(325.0891, 796.4099, "shipquarters", "Shape_14");
		shipquartersBackground1410.setOrigin(0, 0);
		shipquartersBackground1410.scaleX = 0.9985;
		shipquartersBackground1410.scaleY = 0.9985;
		shipquartersBackground1410.angle = 6.7162;

		// shipquartersBackground1411
		const shipquartersBackground1411 = this.add.image(332.2891, 799.2099, "shipquarters", "Shape_14");
		shipquartersBackground1411.setOrigin(0, 0);
		shipquartersBackground1411.scaleX = 0.9985;
		shipquartersBackground1411.scaleY = 0.9985;
		shipquartersBackground1411.angle = 6.7162;

		// shipquartersBackground1412
		const shipquartersBackground1412 = this.add.image(340.0891, 801.2099, "shipquarters", "Shape_14");
		shipquartersBackground1412.setOrigin(0, 0);
		shipquartersBackground1412.scaleX = 0.9985;
		shipquartersBackground1412.scaleY = 0.9985;
		shipquartersBackground1412.angle = 6.7162;

		// shipquartersBackground1413
		const shipquartersBackground1413 = this.add.image(346.6891, 803.4099, "shipquarters", "Shape_14");
		shipquartersBackground1413.setOrigin(0, 0);
		shipquartersBackground1413.scaleX = 0.9985;
		shipquartersBackground1413.scaleY = 0.9985;
		shipquartersBackground1413.angle = 6.7162;

		// shipquartersBackground1414
		const shipquartersBackground1414 = this.add.image(355.2891, 806.2099, "shipquarters", "Shape_14");
		shipquartersBackground1414.setOrigin(0, 0);
		shipquartersBackground1414.scaleX = 0.9985;
		shipquartersBackground1414.scaleY = 0.9985;
		shipquartersBackground1414.angle = 6.7162;

		// shipquartersBackground1415
		const shipquartersBackground1415 = this.add.image(362.7942, 808.8499, "shipquarters", "Shape_14");
		shipquartersBackground1415.setOrigin(0, 0);
		shipquartersBackground1415.scaleX = 0.9984;
		shipquartersBackground1415.scaleY = 0.9984;
		shipquartersBackground1415.angle = 5.4197;

		// shipquartersBackground1416
		const shipquartersBackground1416 = this.add.image(368.8788, 811.3469, "shipquarters", "Shape_14");
		shipquartersBackground1416.setOrigin(0, 0);
		shipquartersBackground1416.scaleX = 0.9984;
		shipquartersBackground1416.scaleY = 0.9984;
		shipquartersBackground1416.angle = 4.9054;

		// shipquartersBackground1417
		const shipquartersBackground1417 = this.add.image(375.4788, 813.1469, "shipquarters", "Shape_14");
		shipquartersBackground1417.setOrigin(0, 0);
		shipquartersBackground1417.scaleX = 0.9984;
		shipquartersBackground1417.scaleY = 0.9984;
		shipquartersBackground1417.angle = 4.9054;

		// shipquartersBackground1418
		const shipquartersBackground1418 = this.add.image(382.8788, 815.9469, "shipquarters", "Shape_14");
		shipquartersBackground1418.setOrigin(0, 0);
		shipquartersBackground1418.scaleX = 0.9984;
		shipquartersBackground1418.scaleY = 0.9984;
		shipquartersBackground1418.angle = 4.9054;

		// shipquartersBackground1419
		const shipquartersBackground1419 = this.add.image(391.2788, 818.3469, "shipquarters", "Shape_14");
		shipquartersBackground1419.setOrigin(0, 0);
		shipquartersBackground1419.scaleX = 0.9984;
		shipquartersBackground1419.scaleY = 0.9984;
		shipquartersBackground1419.angle = 4.9054;

		// shipquartersBackground1420
		const shipquartersBackground1420 = this.add.image(399.0788, 820.1469, "shipquarters", "Shape_14");
		shipquartersBackground1420.setOrigin(0, 0);
		shipquartersBackground1420.scaleX = 0.9984;
		shipquartersBackground1420.scaleY = 0.9984;
		shipquartersBackground1420.angle = 4.9054;

		// shipquartersBackground1421
		const shipquartersBackground1421 = this.add.image(408.4721, 822.1668, "shipquarters", "Shape_14");
		shipquartersBackground1421.setOrigin(0, 0);
		shipquartersBackground1421.scaleX = 0.998;
		shipquartersBackground1421.scaleY = 0.998;
		shipquartersBackground1421.angle = 11.6721;

		// shipquartersBackground1422
		const shipquartersBackground1422 = this.add.image(417.6721, 825.1668, "shipquarters", "Shape_14");
		shipquartersBackground1422.setOrigin(0, 0);
		shipquartersBackground1422.scaleX = 0.998;
		shipquartersBackground1422.scaleY = 0.998;
		shipquartersBackground1422.angle = 11.6721;

		// shipquartersBackground1423
		const shipquartersBackground1423 = this.add.image(428.0721, 827.7668, "shipquarters", "Shape_14");
		shipquartersBackground1423.setOrigin(0, 0);
		shipquartersBackground1423.scaleX = 0.998;
		shipquartersBackground1423.scaleY = 0.998;
		shipquartersBackground1423.angle = 11.6721;

		// shipquartersBackground1424
		const shipquartersBackground1424 = this.add.image(438.8721, 830.9668, "shipquarters", "Shape_14");
		shipquartersBackground1424.setOrigin(0, 0);
		shipquartersBackground1424.scaleX = 0.998;
		shipquartersBackground1424.scaleY = 0.998;
		shipquartersBackground1424.angle = 11.6721;

		// shipquartersBackground1425
		const shipquartersBackground1425 = this.add.image(447.8721, 833.9668, "shipquarters", "Shape_14");
		shipquartersBackground1425.setOrigin(0, 0);
		shipquartersBackground1425.scaleX = 0.998;
		shipquartersBackground1425.scaleY = 0.998;
		shipquartersBackground1425.angle = 11.6721;

		// shipquartersBackground1426
		const shipquartersBackground1426 = this.add.image(456.2449, 837.2593, "shipquarters", "Shape_14");
		shipquartersBackground1426.setOrigin(0, 0);
		shipquartersBackground1426.scaleX = 0.9979;
		shipquartersBackground1426.scaleY = 0.9979;
		shipquartersBackground1426.angle = 9.9055;

		// shipquartersBackground1427
		const shipquartersBackground1427 = this.add.image(465.4449, 839.6593, "shipquarters", "Shape_14");
		shipquartersBackground1427.setOrigin(0, 0);
		shipquartersBackground1427.scaleX = 0.9979;
		shipquartersBackground1427.scaleY = 0.9979;
		shipquartersBackground1427.angle = 9.9055;

		// shipquartersBackground1428
		const shipquartersBackground1428 = this.add.image(475.4449, 842.6593, "shipquarters", "Shape_14");
		shipquartersBackground1428.setOrigin(0, 0);
		shipquartersBackground1428.scaleX = 0.9979;
		shipquartersBackground1428.scaleY = 0.9979;
		shipquartersBackground1428.angle = 9.9055;

		// shipquartersBackground1429
		const shipquartersBackground1429 = this.add.image(484.5874, 846.349, "shipquarters", "Shape_14");
		shipquartersBackground1429.setOrigin(0, 0);
		shipquartersBackground1429.scaleX = 0.9977;
		shipquartersBackground1429.scaleY = 0.9977;
		shipquartersBackground1429.angle = 7.108;

		// shipquartersBackground1430
		const shipquartersBackground1430 = this.add.image(490.6, 850.2, "shipquarters", "Shape_14");
		shipquartersBackground1430.setOrigin(0, 0);

		// shipquartersBackground1431
		const shipquartersBackground1431 = this.add.image(499.4278, 851.59, "shipquarters", "Shape_14");
		shipquartersBackground1431.setOrigin(0, 0);
		shipquartersBackground1431.scaleX = 0.9999;
		shipquartersBackground1431.scaleY = 0.9999;
		shipquartersBackground1431.angle = 2.0176;

		// shipquartersBackground1432
		const shipquartersBackground1432 = this.add.image(506.4278, 854.39, "shipquarters", "Shape_14");
		shipquartersBackground1432.setOrigin(0, 0);
		shipquartersBackground1432.scaleX = 0.9999;
		shipquartersBackground1432.scaleY = 0.9999;
		shipquartersBackground1432.angle = 2.0176;

		// shipquartersBackground1433
		const shipquartersBackground1433 = this.add.image(515.2278, 857.19, "shipquarters", "Shape_14");
		shipquartersBackground1433.setOrigin(0, 0);
		shipquartersBackground1433.scaleX = 0.9999;
		shipquartersBackground1433.scaleY = 0.9999;
		shipquartersBackground1433.angle = 2.0176;

		// shipquartersBackground1434
		const shipquartersBackground1434 = this.add.image(522.4278, 859.19, "shipquarters", "Shape_14");
		shipquartersBackground1434.setOrigin(0, 0);
		shipquartersBackground1434.scaleX = 0.9999;
		shipquartersBackground1434.scaleY = 0.9999;
		shipquartersBackground1434.angle = 2.0176;

		// shipquartersBackground1435
		const shipquartersBackground1435 = this.add.image(529.4278, 861.79, "shipquarters", "Shape_14");
		shipquartersBackground1435.setOrigin(0, 0);
		shipquartersBackground1435.scaleX = 0.9999;
		shipquartersBackground1435.scaleY = 0.9999;
		shipquartersBackground1435.angle = 2.0176;

		// shipquartersBackground1436
		const shipquartersBackground1436 = this.add.image(535.6278, 863.59, "shipquarters", "Shape_14");
		shipquartersBackground1436.setOrigin(0, 0);
		shipquartersBackground1436.scaleX = 0.9999;
		shipquartersBackground1436.scaleY = 0.9999;
		shipquartersBackground1436.angle = 2.0176;

		// shipquartersBackground1437
		const shipquartersBackground1437 = this.add.image(543.4278, 866.39, "shipquarters", "Shape_14");
		shipquartersBackground1437.setOrigin(0, 0);
		shipquartersBackground1437.scaleX = 0.9999;
		shipquartersBackground1437.scaleY = 0.9999;
		shipquartersBackground1437.angle = 2.0176;

		// shipquartersBackground1438
		const shipquartersBackground1438 = this.add.image(551.0278, 869.19, "shipquarters", "Shape_14");
		shipquartersBackground1438.setOrigin(0, 0);
		shipquartersBackground1438.scaleX = 0.9999;
		shipquartersBackground1438.scaleY = 0.9999;
		shipquartersBackground1438.angle = 2.0176;

		// shipquartersBackground1439
		const shipquartersBackground1439 = this.add.image(559.4278, 871.39, "shipquarters", "Shape_14");
		shipquartersBackground1439.setOrigin(0, 0);
		shipquartersBackground1439.scaleX = 0.9999;
		shipquartersBackground1439.scaleY = 0.9999;
		shipquartersBackground1439.angle = 2.0176;

		// shipquartersBackground1440
		const shipquartersBackground1440 = this.add.image(566.8278, 873.99, "shipquarters", "Shape_14");
		shipquartersBackground1440.setOrigin(0, 0);
		shipquartersBackground1440.scaleX = 0.9999;
		shipquartersBackground1440.scaleY = 0.9999;
		shipquartersBackground1440.angle = 2.0176;

		// shipquartersBackground1441
		const shipquartersBackground1441 = this.add.image(574.4981, 877.3095, "shipquarters", "Shape_14");
		shipquartersBackground1441.setOrigin(0, 0);
		shipquartersBackground1441.scaleX = 0.9997;
		shipquartersBackground1441.scaleY = 0.9997;
		shipquartersBackground1441.angle = -0.509;

		// shipquartersBackground1442
		const shipquartersBackground1442 = this.add.image(582.1551, 880.7226, "shipquarters", "Shape_14");
		shipquartersBackground1442.setOrigin(0, 0);
		shipquartersBackground1442.scaleX = 0.9995;
		shipquartersBackground1442.scaleY = 0.9995;
		shipquartersBackground1442.angle = -4.2611;

		// shipquartersBackground1443
		const shipquartersBackground1443 = this.add.image(590.0219, 883.3248, "shipquarters", "Shape_14");
		shipquartersBackground1443.setOrigin(0, 0);
		shipquartersBackground1443.scaleX = 0.9994;
		shipquartersBackground1443.scaleY = 0.9994;
		shipquartersBackground1443.angle = -6.0403;

		// shipquartersBackground1444
		const shipquartersBackground1444 = this.add.image(597.6219, 885.5248, "shipquarters", "Shape_14");
		shipquartersBackground1444.setOrigin(0, 0);
		shipquartersBackground1444.scaleX = 0.9994;
		shipquartersBackground1444.scaleY = 0.9994;
		shipquartersBackground1444.angle = -6.0403;

		// shipquartersBackground1445
		const shipquartersBackground1445 = this.add.image(604.6219, 888.1248, "shipquarters", "Shape_14");
		shipquartersBackground1445.setOrigin(0, 0);
		shipquartersBackground1445.scaleX = 0.9994;
		shipquartersBackground1445.scaleY = 0.9994;
		shipquartersBackground1445.angle = -6.0403;

		// shipquartersBackground1446
		const shipquartersBackground1446 = this.add.image(611.4219, 890.1248, "shipquarters", "Shape_14");
		shipquartersBackground1446.setOrigin(0, 0);
		shipquartersBackground1446.scaleX = 0.9994;
		shipquartersBackground1446.scaleY = 0.9994;
		shipquartersBackground1446.angle = -6.0403;

		// shipquartersBackground1447
		const shipquartersBackground1447 = this.add.image(617.8219, 892.3248, "shipquarters", "Shape_14");
		shipquartersBackground1447.setOrigin(0, 0);
		shipquartersBackground1447.scaleX = 0.9994;
		shipquartersBackground1447.scaleY = 0.9994;
		shipquartersBackground1447.angle = -6.0403;

		// shipquartersBackground15
		const shipquartersBackground15 = this.add.image(550.934, 598.5094, "shipquarters", "Shape_15");
		shipquartersBackground15.setOrigin(0, 0);
		shipquartersBackground15.scaleX = 0.9993;
		shipquartersBackground15.scaleY = 0.9993;
		shipquartersBackground15.angle = -166.6895;

		// shipquartersBackground152
		const shipquartersBackground152 = this.add.image(559.934, 600.6094, "shipquarters", "Shape_15");
		shipquartersBackground152.setOrigin(0, 0);
		shipquartersBackground152.scaleX = 0.9993;
		shipquartersBackground152.scaleY = 0.9993;
		shipquartersBackground152.angle = -166.6895;

		// shipquartersBackground153_1
		const shipquartersBackground153_1 = this.add.image(569.934, 601.9094, "shipquarters", "Shape_15");
		shipquartersBackground153_1.setOrigin(0, 0);
		shipquartersBackground153_1.scaleX = 0.9993;
		shipquartersBackground153_1.scaleY = 0.9993;
		shipquartersBackground153_1.angle = -166.6895;

		// shipquartersBackground154_9
		const shipquartersBackground154_9 = this.add.image(579.134, 602.9094, "shipquarters", "Shape_15");
		shipquartersBackground154_9.setOrigin(0, 0);
		shipquartersBackground154_9.scaleX = 0.9993;
		shipquartersBackground154_9.scaleY = 0.9993;
		shipquartersBackground154_9.angle = -166.6895;

		// shipquartersBackground155_1
		const shipquartersBackground155_1 = this.add.image(588.3996, 604.6417, "shipquarters", "Shape_15");
		shipquartersBackground155_1.setOrigin(0, 0);
		shipquartersBackground155_1.scaleX = 0.9991;
		shipquartersBackground155_1.scaleY = 0.9991;
		shipquartersBackground155_1.angle = -168.9883;

		// shipquartersBackground156_1
		const shipquartersBackground156_1 = this.add.image(596.8996, 607.1417, "shipquarters", "Shape_15");
		shipquartersBackground156_1.setOrigin(0, 0);
		shipquartersBackground156_1.scaleX = 0.9991;
		shipquartersBackground156_1.scaleY = 0.9991;
		shipquartersBackground156_1.angle = -168.9883;

		// shipquartersBackground157_1
		const shipquartersBackground157_1 = this.add.image(604.5083, 608.7267, "shipquarters", "Shape_15");
		shipquartersBackground157_1.setOrigin(0, 0);
		shipquartersBackground157_1.scaleX = 0.999;
		shipquartersBackground157_1.scaleY = 0.999;
		shipquartersBackground157_1.angle = -170.2702;

		// shipquartersBackground158_4
		const shipquartersBackground158_4 = this.add.image(613.3999, 609.5881, "shipquarters", "Shape_15");
		shipquartersBackground158_4.setOrigin(0, 0);
		shipquartersBackground158_4.scaleX = 0.999;
		shipquartersBackground158_4.scaleY = 0.999;
		shipquartersBackground158_4.angle = -171.0759;

		// shipquartersBackground159_1
		const shipquartersBackground159_1 = this.add.image(622.0999, 610.8881, "shipquarters", "Shape_15");
		shipquartersBackground159_1.setOrigin(0, 0);
		shipquartersBackground159_1.scaleX = 0.999;
		shipquartersBackground159_1.scaleY = 0.999;
		shipquartersBackground159_1.angle = -171.0759;

		// shipquartersBackground1510
		const shipquartersBackground1510 = this.add.image(630.0999, 612.9881, "shipquarters", "Shape_15");
		shipquartersBackground1510.setOrigin(0, 0);
		shipquartersBackground1510.scaleX = 0.999;
		shipquartersBackground1510.scaleY = 0.999;
		shipquartersBackground1510.angle = -171.0759;

		// shipquartersBackground1511
		const shipquartersBackground1511 = this.add.image(639.4999, 613.9881, "shipquarters", "Shape_15");
		shipquartersBackground1511.setOrigin(0, 0);
		shipquartersBackground1511.scaleX = 0.999;
		shipquartersBackground1511.scaleY = 0.999;
		shipquartersBackground1511.angle = -171.0759;

		// shipquartersBackground1512
		const shipquartersBackground1512 = this.add.image(648.9999, 615.2881, "shipquarters", "Shape_15");
		shipquartersBackground1512.setOrigin(0, 0);
		shipquartersBackground1512.scaleX = 0.999;
		shipquartersBackground1512.scaleY = 0.999;
		shipquartersBackground1512.angle = -171.0759;

		// shipquartersBackground1513
		const shipquartersBackground1513 = this.add.image(658.3999, 617.1881, "shipquarters", "Shape_15");
		shipquartersBackground1513.setOrigin(0, 0);
		shipquartersBackground1513.scaleX = 0.999;
		shipquartersBackground1513.scaleY = 0.999;
		shipquartersBackground1513.angle = -171.0759;

		// shipquartersBackground1514
		const shipquartersBackground1514 = this.add.image(668.5999, 618.2881, "shipquarters", "Shape_15");
		shipquartersBackground1514.setOrigin(0, 0);
		shipquartersBackground1514.scaleX = 0.999;
		shipquartersBackground1514.scaleY = 0.999;
		shipquartersBackground1514.angle = -171.0759;

		// shipquartersBackground1515
		const shipquartersBackground1515 = this.add.image(677.5999, 620.4881, "shipquarters", "Shape_15");
		shipquartersBackground1515.setOrigin(0, 0);
		shipquartersBackground1515.scaleX = 0.999;
		shipquartersBackground1515.scaleY = 0.999;
		shipquartersBackground1515.angle = -171.0759;

		// shipquartersBackground1516
		const shipquartersBackground1516 = this.add.image(687.507, 621.8807, "shipquarters", "Shape_15");
		shipquartersBackground1516.setOrigin(0, 0);
		shipquartersBackground1516.scaleX = 0.9989;
		shipquartersBackground1516.scaleY = 0.9989;
		shipquartersBackground1516.angle = -171.1104;

		// shipquartersBackground1517
		const shipquartersBackground1517 = this.add.image(698.507, 623.1807, "shipquarters", "Shape_15");
		shipquartersBackground1517.setOrigin(0, 0);
		shipquartersBackground1517.scaleX = 0.9989;
		shipquartersBackground1517.scaleY = 0.9989;
		shipquartersBackground1517.angle = -171.1104;

		// shipquartersBackground1518
		const shipquartersBackground1518 = this.add.image(708.707, 624.6807, "shipquarters", "Shape_15");
		shipquartersBackground1518.setOrigin(0, 0);
		shipquartersBackground1518.scaleX = 0.9989;
		shipquartersBackground1518.scaleY = 0.9989;
		shipquartersBackground1518.angle = -171.1104;

		// shipquartersBackground1519
		const shipquartersBackground1519 = this.add.image(718.507, 626.0807, "shipquarters", "Shape_15");
		shipquartersBackground1519.setOrigin(0, 0);
		shipquartersBackground1519.scaleX = 0.9989;
		shipquartersBackground1519.scaleY = 0.9989;
		shipquartersBackground1519.angle = -171.1104;

		// shipquartersBackground1520
		const shipquartersBackground1520 = this.add.image(728.507, 626.9807, "shipquarters", "Shape_15");
		shipquartersBackground1520.setOrigin(0, 0);
		shipquartersBackground1520.scaleX = 0.9989;
		shipquartersBackground1520.scaleY = 0.9989;
		shipquartersBackground1520.angle = -171.1104;

		// shipquartersBackground1521
		const shipquartersBackground1521 = this.add.image(737.407, 629.8807, "shipquarters", "Shape_15");
		shipquartersBackground1521.setOrigin(0, 0);
		shipquartersBackground1521.scaleX = 0.9989;
		shipquartersBackground1521.scaleY = 0.9989;
		shipquartersBackground1521.angle = -171.1104;

		// shipquartersBackground1522
		const shipquartersBackground1522 = this.add.image(747.307, 631.3807, "shipquarters", "Shape_15");
		shipquartersBackground1522.setOrigin(0, 0);
		shipquartersBackground1522.scaleX = 0.9989;
		shipquartersBackground1522.scaleY = 0.9989;
		shipquartersBackground1522.angle = -171.1104;

		// shipquartersBackground1523
		const shipquartersBackground1523 = this.add.image(759.207, 631.4807, "shipquarters", "Shape_15");
		shipquartersBackground1523.setOrigin(0, 0);
		shipquartersBackground1523.scaleX = 0.9989;
		shipquartersBackground1523.scaleY = 0.9989;
		shipquartersBackground1523.angle = -171.1104;

		// shipquartersBackground1524
		const shipquartersBackground1524 = this.add.image(770.407, 633.7807, "shipquarters", "Shape_15");
		shipquartersBackground1524.setOrigin(0, 0);
		shipquartersBackground1524.scaleX = 0.9989;
		shipquartersBackground1524.scaleY = 0.9989;
		shipquartersBackground1524.angle = -171.1104;

		// shipquartersBackground1525
		const shipquartersBackground1525 = this.add.image(782.107, 634.6807, "shipquarters", "Shape_15");
		shipquartersBackground1525.setOrigin(0, 0);
		shipquartersBackground1525.scaleX = 0.9989;
		shipquartersBackground1525.scaleY = 0.9989;
		shipquartersBackground1525.angle = -171.1104;

		// shipquartersBackground1526
		const shipquartersBackground1526 = this.add.image(791.807, 636.7807, "shipquarters", "Shape_15");
		shipquartersBackground1526.setOrigin(0, 0);
		shipquartersBackground1526.scaleX = 0.9989;
		shipquartersBackground1526.scaleY = 0.9989;
		shipquartersBackground1526.angle = -171.1104;

		// shipquartersBackground1527
		const shipquartersBackground1527 = this.add.image(803.007, 637.3807, "shipquarters", "Shape_15");
		shipquartersBackground1527.setOrigin(0, 0);
		shipquartersBackground1527.scaleX = 0.9989;
		shipquartersBackground1527.scaleY = 0.9989;
		shipquartersBackground1527.angle = -171.1104;

		// shipquartersBackground1528
		const shipquartersBackground1528 = this.add.image(813.507, 638.7807, "shipquarters", "Shape_15");
		shipquartersBackground1528.setOrigin(0, 0);
		shipquartersBackground1528.scaleX = 0.9989;
		shipquartersBackground1528.scaleY = 0.9989;
		shipquartersBackground1528.angle = -171.1104;

		// shipquartersBackground1529
		const shipquartersBackground1529 = this.add.image(824.207, 639.7807, "shipquarters", "Shape_15");
		shipquartersBackground1529.setOrigin(0, 0);
		shipquartersBackground1529.scaleX = 0.9989;
		shipquartersBackground1529.scaleY = 0.9989;
		shipquartersBackground1529.angle = -171.1104;

		// shipquartersBackground1530
		const shipquartersBackground1530 = this.add.image(832.007, 643.0807, "shipquarters", "Shape_15");
		shipquartersBackground1530.setOrigin(0, 0);
		shipquartersBackground1530.scaleX = 0.9989;
		shipquartersBackground1530.scaleY = 0.9989;
		shipquartersBackground1530.angle = -171.1104;

		// shipquartersBackground16
		const shipquartersBackground16 = this.add.image(264.3, 582.1, "shipquarters", "Shape_16");
		shipquartersBackground16.setOrigin(0, 0);

		// shipquartersBackground17
		const shipquartersBackground17 = this.add.image(616.8, 872.6, "shipquarters", "Shape_17");
		shipquartersBackground17.setOrigin(0, 0);

		// shipquartersBackground18
		const shipquartersBackground18 = this.add.image(294.3, 773.1, "shipquarters", "Shape_18");
		shipquartersBackground18.setOrigin(0, 0);

		// shipquartersBackground19
		const shipquartersBackground19 = this.add.image(800.4, 631.9, "shipquarters", "Shape_19");
		shipquartersBackground19.setOrigin(0, 0);

		// shipquartersBackground1352
		const shipquartersBackground1352 = this.add.image(539.2, 590.4, "shipquarters", "Shape_13");
		shipquartersBackground1352.setOrigin(0, 0);

		// shipquartersBackground20
		const shipquartersBackground20 = this.add.image(315.8, 598.5, "shipquarters", "Shape_20");
		shipquartersBackground20.setOrigin(0, 0);

		// shipquartersBackground21
		const shipquartersBackground21 = this.add.image(255.4, 619.8, "shipquarters", "Shape_21");
		shipquartersBackground21.setOrigin(0, 0);

		// shipquartersBackground212
		const shipquartersBackground212 = this.add.image(251.4, 625.3, "shipquarters", "Shape_21");
		shipquartersBackground212.setOrigin(0, 0);

		// shipquartersBackground213
		const shipquartersBackground213 = this.add.image(246.9, 631.3, "shipquarters", "Shape_21");
		shipquartersBackground213.setOrigin(0, 0);

		// shipquartersBackground214
		const shipquartersBackground214 = this.add.image(244.9, 636.8, "shipquarters", "Shape_21");
		shipquartersBackground214.setOrigin(0, 0);

		// shipquartersBackground215
		const shipquartersBackground215 = this.add.image(239.4, 643.8, "shipquarters", "Shape_21");
		shipquartersBackground215.setOrigin(0, 0);

		// shipquartersBackground216
		const shipquartersBackground216 = this.add.image(234.9, 649.8, "shipquarters", "Shape_21");
		shipquartersBackground216.setOrigin(0, 0);

		// shipquartersBackground217
		const shipquartersBackground217 = this.add.image(229.9, 655.8, "shipquarters", "Shape_21");
		shipquartersBackground217.setOrigin(0, 0);

		// shipquartersBackground218
		const shipquartersBackground218 = this.add.image(224.4, 662.8, "shipquarters", "Shape_21");
		shipquartersBackground218.setOrigin(0, 0);

		// shipquartersBackground219
		const shipquartersBackground219 = this.add.image(219.9, 668.3, "shipquarters", "Shape_21");
		shipquartersBackground219.setOrigin(0, 0);

		// shipquartersBackground2110
		const shipquartersBackground2110 = this.add.image(214.9, 674.3, "shipquarters", "Shape_21");
		shipquartersBackground2110.setOrigin(0, 0);

		// shipquartersBackground2111
		const shipquartersBackground2111 = this.add.image(210.4, 679.8, "shipquarters", "Shape_21");
		shipquartersBackground2111.setOrigin(0, 0);

		// shipquartersBackground2112
		const shipquartersBackground2112 = this.add.image(206.4, 685.3, "shipquarters", "Shape_21");
		shipquartersBackground2112.setOrigin(0, 0);

		// shipquartersBackground2113
		const shipquartersBackground2113 = this.add.image(201.4, 691.3, "shipquarters", "Shape_21");
		shipquartersBackground2113.setOrigin(0, 0);

		// shipquartersBackground2114
		const shipquartersBackground2114 = this.add.image(195.9, 698.3, "shipquarters", "Shape_21");
		shipquartersBackground2114.setOrigin(0, 0);

		// shipquartersBackground2115
		const shipquartersBackground2115 = this.add.image(190.9, 704.3, "shipquarters", "Shape_21");
		shipquartersBackground2115.setOrigin(0, 0);

		// shipquartersBackground2116
		const shipquartersBackground2116 = this.add.image(184.4, 712.3, "shipquarters", "Shape_21");
		shipquartersBackground2116.setOrigin(0, 0);

		// shipquartersBackground2117
		const shipquartersBackground2117 = this.add.image(179.4, 718.8, "shipquarters", "Shape_21");
		shipquartersBackground2117.setOrigin(0, 0);

		// shipquartersBackground2118
		const shipquartersBackground2118 = this.add.image(172.9, 727.3, "shipquarters", "Shape_21");
		shipquartersBackground2118.setOrigin(0, 0);

		// shipquartersBackground2119
		const shipquartersBackground2119 = this.add.image(166.9, 734.3, "shipquarters", "Shape_21");
		shipquartersBackground2119.setOrigin(0, 0);

		// shipquartersBackground2120
		const shipquartersBackground2120 = this.add.image(161.4, 741.3, "shipquarters", "Shape_21");
		shipquartersBackground2120.setOrigin(0, 0);

		// shipquartersBackground2121
		const shipquartersBackground2121 = this.add.image(154.9, 749.3, "shipquarters", "Shape_21");
		shipquartersBackground2121.setOrigin(0, 0);

		// shipquartersBackground2122
		const shipquartersBackground2122 = this.add.image(148.4, 757.3, "shipquarters", "Shape_21");
		shipquartersBackground2122.setOrigin(0, 0);

		// shipquartersBackground2123
		const shipquartersBackground2123 = this.add.image(140.9, 765.8, "shipquarters", "Shape_21");
		shipquartersBackground2123.setOrigin(0, 0);

		// shipquartersBackground2124
		const shipquartersBackground2124 = this.add.image(135.9, 772.8, "shipquarters", "Shape_21");
		shipquartersBackground2124.setOrigin(0, 0);

		// shipquartersBackground2125
		const shipquartersBackground2125 = this.add.image(128.9, 780.8, "shipquarters", "Shape_21");
		shipquartersBackground2125.setOrigin(0, 0);

		// shipquartersBackground2126
		const shipquartersBackground2126 = this.add.image(123.4, 787.8, "shipquarters", "Shape_21");
		shipquartersBackground2126.setOrigin(0, 0);

		// shipquartersBackground2127
		const shipquartersBackground2127 = this.add.image(118.9, 794.8, "shipquarters", "Shape_21");
		shipquartersBackground2127.setOrigin(0, 0);

		// shipquartersBackground2128
		const shipquartersBackground2128 = this.add.image(111.4, 802.8, "shipquarters", "Shape_21");
		shipquartersBackground2128.setOrigin(0, 0);

		// shipquartersBackground2129
		const shipquartersBackground2129 = this.add.image(105.9, 809.8, "shipquarters", "Shape_21");
		shipquartersBackground2129.setOrigin(0, 0);

		// shipquartersBackground2130
		const shipquartersBackground2130 = this.add.image(100.9, 815.8, "shipquarters", "Shape_21");
		shipquartersBackground2130.setOrigin(0, 0);

		// shipquartersBackground2131
		const shipquartersBackground2131 = this.add.image(95.9, 821.8, "shipquarters", "Shape_21");
		shipquartersBackground2131.setOrigin(0, 0);

		// shipquartersBackground2132
		const shipquartersBackground2132 = this.add.image(91.4, 827.3, "shipquarters", "Shape_21");
		shipquartersBackground2132.setOrigin(0, 0);

		// shipquartersBackground2133
		const shipquartersBackground2133 = this.add.image(86.4, 833.3, "shipquarters", "Shape_21");
		shipquartersBackground2133.setOrigin(0, 0);

		// shipquartersBackground2134
		const shipquartersBackground2134 = this.add.image(80.4, 841.3, "shipquarters", "Shape_21");
		shipquartersBackground2134.setOrigin(0, 0);

		// shipquartersBackground2135
		const shipquartersBackground2135 = this.add.image(75.4, 847.3, "shipquarters", "Shape_21");
		shipquartersBackground2135.setOrigin(0, 0);

		// shipquartersBackground2136
		const shipquartersBackground2136 = this.add.image(69.9, 854.3, "shipquarters", "Shape_21");
		shipquartersBackground2136.setOrigin(0, 0);

		// shipquartersBackground2137
		const shipquartersBackground2137 = this.add.image(64.4, 860.8, "shipquarters", "Shape_21");
		shipquartersBackground2137.setOrigin(0, 0);

		// shipquartersBackground2138
		const shipquartersBackground2138 = this.add.image(57.9, 868.8, "shipquarters", "Shape_21");
		shipquartersBackground2138.setOrigin(0, 0);

		// shipquartersBackground2139
		const shipquartersBackground2139 = this.add.image(52.4, 875.3, "shipquarters", "Shape_21");
		shipquartersBackground2139.setOrigin(0, 0);

		// shipquartersBackground2140
		const shipquartersBackground2140 = this.add.image(46.9, 882.3, "shipquarters", "Shape_21");
		shipquartersBackground2140.setOrigin(0, 0);

		// shipquartersBackground2141
		const shipquartersBackground2141 = this.add.image(40.4, 890.3, "shipquarters", "Shape_21");
		shipquartersBackground2141.setOrigin(0, 0);

		// shipquartersBackground2142
		const shipquartersBackground2142 = this.add.image(33.9, 898.8, "shipquarters", "Shape_21");
		shipquartersBackground2142.setOrigin(0, 0);

		// shipquartersBackground2143
		const shipquartersBackground2143 = this.add.image(26.9, 907.3, "shipquarters", "Shape_21");
		shipquartersBackground2143.setOrigin(0, 0);

		// shipquartersBackground2144
		const shipquartersBackground2144 = this.add.image(19.9, 915.8, "shipquarters", "Shape_21");
		shipquartersBackground2144.setOrigin(0, 0);

		// shipquartersBackground2145
		const shipquartersBackground2145 = this.add.image(12.9, 924.3, "shipquarters", "Shape_21");
		shipquartersBackground2145.setOrigin(0, 0);

		// shipquartersBackground2146
		const shipquartersBackground2146 = this.add.image(6.4, 932.8, "shipquarters", "Shape_21");
		shipquartersBackground2146.setOrigin(0, 0);

		// shipquartersBackground2147
		const shipquartersBackground2147 = this.add.image(-0.6, 941.3, "shipquarters", "Shape_21");
		shipquartersBackground2147.setOrigin(0, 0);

		// shipquartersBackground2148
		const shipquartersBackground2148 = this.add.image(-7.1, 949.8, "shipquarters", "Shape_21");
		shipquartersBackground2148.setOrigin(0, 0);

		// shipquartersBackground22
		const shipquartersBackground22 = this.add.image(-5, 641.1, "shipquarters", "Shape_22");
		shipquartersBackground22.setOrigin(0, 0);

		// shipquartersBackground23
		const shipquartersBackground23 = this.add.image(42, 309.1, "shipquarters", "Shape_23");
		shipquartersBackground23.setOrigin(0, 0);

		// shipquartersBackground24
		const shipquartersBackground24 = this.add.image(448.2, 403.6, "shipquarters", "Shape_24");
		shipquartersBackground24.setOrigin(0, 0);

		// shipquartersBackground242
		const shipquartersBackground242 = this.add.image(1045.7, 410.6, "shipquarters", "Shape_24");
		shipquartersBackground242.setOrigin(0, 0);

		// shipquartersBackground25
		const shipquartersBackground25 = this.add.image(1127.7, 345.5, "shipquarters", "Shape_25");
		shipquartersBackground25.setOrigin(0, 0);

		// shipquartersBackground252
		const shipquartersBackground252 = this.add.image(1113.3, 346.7, "shipquarters", "Shape_25");
		shipquartersBackground252.setOrigin(0, 0);

		// shipquartersBackground26
		const shipquartersBackground26 = this.add.image(1102.9, 351.1, "shipquarters", "Shape_26");
		shipquartersBackground26.setOrigin(0, 0);

		// shipquartersBackground262
		const shipquartersBackground262 = this.add.image(1091.7, 355, "shipquarters", "Shape_26");
		shipquartersBackground262.setOrigin(0, 0);

		// shipquartersBackground263
		const shipquartersBackground263 = this.add.image(1080.9, 359, "shipquarters", "Shape_26");
		shipquartersBackground263.setOrigin(0, 0);

		// shipquartersBackground264
		const shipquartersBackground264 = this.add.image(1070.1, 363, "shipquarters", "Shape_26");
		shipquartersBackground264.setOrigin(0, 0);

		// shipquartersBackground265
		const shipquartersBackground265 = this.add.image(1059.6, 367.4, "shipquarters", "Shape_26");
		shipquartersBackground265.setOrigin(0, 0);

		// shipquartersBackground253
		const shipquartersBackground253 = this.add.image(1429.6, 466.5, "shipquarters", "Shape_25");
		shipquartersBackground253.setOrigin(0, 0);
		shipquartersBackground253.angle = 180;

		// shipquartersBackground254
		const shipquartersBackground254 = this.add.image(1421.6, 470.1, "shipquarters", "Shape_25");
		shipquartersBackground254.setOrigin(0, 0);
		shipquartersBackground254.angle = 180;

		// shipquartersBackground266
		const shipquartersBackground266 = this.add.image(1412.8, 474.3, "shipquarters", "Shape_26");
		shipquartersBackground266.setOrigin(0, 0);
		shipquartersBackground266.angle = 180;

		// shipquartersBackground267
		const shipquartersBackground267 = this.add.image(1404, 478.3, "shipquarters", "Shape_26");
		shipquartersBackground267.setOrigin(0, 0);
		shipquartersBackground267.angle = 180;

		// shipquartersBackground268
		const shipquartersBackground268 = this.add.image(1395.2, 482.7, "shipquarters", "Shape_26");
		shipquartersBackground268.setOrigin(0, 0);
		shipquartersBackground268.angle = 180;

		// shipquartersBackground269
		const shipquartersBackground269 = this.add.image(1385.6, 487.5, "shipquarters", "Shape_26");
		shipquartersBackground269.setOrigin(0, 0);
		shipquartersBackground269.angle = 180;

		// shipquartersBackground2610
		const shipquartersBackground2610 = this.add.image(1374.8, 491.5, "shipquarters", "Shape_26");
		shipquartersBackground2610.setOrigin(0, 0);
		shipquartersBackground2610.angle = 180;

		// shipquartersBackground27
		const shipquartersBackground27 = this.add.image(1071.3, 332.5, "shipquarters", "Shape_27");
		shipquartersBackground27.setOrigin(0, 0);

		// shipquartersBackground1353
		const shipquartersBackground1353 = this.add.image(1349.8, 457.1, "shipquarters", "Shape_13");
		shipquartersBackground1353.setOrigin(0, 0);

		// shipquartersBackground1354
		const shipquartersBackground1354 = this.add.image(1122.8, 375.1, "shipquarters", "Shape_13");
		shipquartersBackground1354.setOrigin(0, 0);

		// shipquartersBackground1355
		const shipquartersBackground1355 = this.add.image(1137.8, 380.1, "shipquarters", "Shape_13");
		shipquartersBackground1355.setOrigin(0, 0);

		// shipquartersBackground1356
		const shipquartersBackground1356 = this.add.image(1154.3, 385.6, "shipquarters", "Shape_13");
		shipquartersBackground1356.setOrigin(0, 0);

		// shipquartersBackground1357
		const shipquartersBackground1357 = this.add.image(1170.8, 391.1, "shipquarters", "Shape_13");
		shipquartersBackground1357.setOrigin(0, 0);

		// shipquartersBackground1358
		const shipquartersBackground1358 = this.add.image(1186.8, 396.6, "shipquarters", "Shape_13");
		shipquartersBackground1358.setOrigin(0, 0);

		// shipquartersBackground1359
		const shipquartersBackground1359 = this.add.image(1203.3, 403.1, "shipquarters", "Shape_13");
		shipquartersBackground1359.setOrigin(0, 0);

		// shipquartersBackground1360
		const shipquartersBackground1360 = this.add.image(1219.8, 409.1, "shipquarters", "Shape_13");
		shipquartersBackground1360.setOrigin(0, 0);

		// shipquartersBackground1361
		const shipquartersBackground1361 = this.add.image(1236.8, 414.6, "shipquarters", "Shape_13");
		shipquartersBackground1361.setOrigin(0, 0);

		// shipquartersBackground1362
		const shipquartersBackground1362 = this.add.image(1253.3, 421.1, "shipquarters", "Shape_13");
		shipquartersBackground1362.setOrigin(0, 0);

		// shipquartersBackground1363
		const shipquartersBackground1363 = this.add.image(1270.3, 426.6, "shipquarters", "Shape_13");
		shipquartersBackground1363.setOrigin(0, 0);

		// shipquartersBackground1364
		const shipquartersBackground1364 = this.add.image(1287.8, 432.6, "shipquarters", "Shape_13");
		shipquartersBackground1364.setOrigin(0, 0);

		// shipquartersBackground1365
		const shipquartersBackground1365 = this.add.image(1314.3, 443.6, "shipquarters", "Shape_13");
		shipquartersBackground1365.setOrigin(0, 0);

		// shipquartersBackground1366
		const shipquartersBackground1366 = this.add.image(1330.3, 450.6, "shipquarters", "Shape_13");
		shipquartersBackground1366.setOrigin(0, 0);

		// shipquartersBackground1367
		const shipquartersBackground1367 = this.add.image(1368.8, 449.6, "shipquarters", "Shape_13");
		shipquartersBackground1367.setOrigin(0, 0);

		// shipquartersBackground1368
		const shipquartersBackground1368 = this.add.image(1387.3, 441.6, "shipquarters", "Shape_13");
		shipquartersBackground1368.setOrigin(0, 0);

		// shipquartersBackground1369
		const shipquartersBackground1369 = this.add.image(1404.3, 433.6, "shipquarters", "Shape_13");
		shipquartersBackground1369.setOrigin(0, 0);

		// shipquartersBackground12104
		const shipquartersBackground12104 = this.add.image(1137.8, 370.6, "shipquarters", "Shape_12");
		shipquartersBackground12104.setOrigin(0, 0);

		// shipquartersBackground12105
		const shipquartersBackground12105 = this.add.image(1153.3, 364.1, "shipquarters", "Shape_12");
		shipquartersBackground12105.setOrigin(0, 0);

		// shipquartersBackground12106
		const shipquartersBackground12106 = this.add.image(1168.8, 357.6, "shipquarters", "Shape_12");
		shipquartersBackground12106.setOrigin(0, 0);

		// shipquartersBackground12107
		const shipquartersBackground12107 = this.add.image(1138.3, 371.1, "shipquarters", "Shape_12");
		shipquartersBackground12107.setOrigin(0, 0);

		// shipquartersBackground12108
		const shipquartersBackground12108 = this.add.image(1153.3, 364.6, "shipquarters", "Shape_12");
		shipquartersBackground12108.setOrigin(0, 0);

		// shipquartersBackground28
		const shipquartersBackground28 = this.add.image(1405.4, 426.3, "shipquarters", "Shape_28");
		shipquartersBackground28.setOrigin(0, 0);

		// shipquartersBackground29
		const shipquartersBackground29 = this.add.image(122.8, 600.8, "shipquarters", "Shape_29");
		shipquartersBackground29.setOrigin(0, 0);

		// shipquartersBackground30
		const shipquartersBackground30 = this.add.image(269, -42.4, "shipquarters", "Shape_30");
		shipquartersBackground30.setOrigin(0, 0);

		// shipquartersBackground31
		const shipquartersBackground31 = this.add.image(-7.3, -7.9, "shipquarters", "Shape_31");
		shipquartersBackground31.setOrigin(0, 0);

		// shipquartersBackground32
		const shipquartersBackground32 = this.add.image(43.5, 198.2, "shipquarters", "Shape_32");
		shipquartersBackground32.setOrigin(0, 0);

		// shipquartersBackground41
		const shipquartersBackground41 = this.add.image(90.9001, 375.7871, "shipquarters", "DefineSprite_41");
		shipquartersBackground41.setOrigin(0, 0);

		// shipquartersBackground42
		const shipquartersBackground42 = this.add.image(191.5, 160.6, "shipquarters", "Shape_42");
		shipquartersBackground42.setOrigin(0, 0);

		// shipquartersShipholdBtn
		const shipquartersShipholdBtn = this.add.image(74, 188, "shipquarters", "Shape_45");
		shipquartersShipholdBtn.setOrigin(0, 0);
		shipquartersShipholdBtn.alpha = 0.001;

		// shipquartersShipholdBtnUp
		const shipquartersShipholdBtnUp = this.add.image(83.2, 198, "shipquarters", "Shape_43");
		shipquartersShipholdBtnUp.setOrigin(0, 0);

		// shipquartersShipholdBtnUp2
		const shipquartersShipholdBtnUp2 = this.add.image(174.8, 368.1, "shipquarters", "Shape_12");
		shipquartersShipholdBtnUp2.setOrigin(0, 0);

		// shipquartersShipholdBtnUp3
		const shipquartersShipholdBtnUp3 = this.add.image(174.8, 382.1, "shipquarters", "Shape_12");
		shipquartersShipholdBtnUp3.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver
		const shipquartersShipholdBtnDownOver = this.add.image(83.6, 209.9, "shipquarters", "Shape_44");
		shipquartersShipholdBtnDownOver.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver.visible = false;

		// shipquartersShipholdBtnUp4
		const shipquartersShipholdBtnUp4 = this.add.image(100.8, 408.1, "shipquarters", "Shape_13");
		shipquartersShipholdBtnUp4.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver2
		const shipquartersShipholdBtnDownOver2 = this.add.image(191.8, 395.6, "shipquarters", "Shape_13");
		shipquartersShipholdBtnDownOver2.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver2.visible = false;

		// shipquartersShipholdBtnUp5
		const shipquartersShipholdBtnUp5 = this.add.image(101.8, 427.6, "shipquarters", "Shape_13");
		shipquartersShipholdBtnUp5.setOrigin(0, 0);

		// shipquartersShipholdBtnDownOver3
		const shipquartersShipholdBtnDownOver3 = this.add.image(192.8, 414.6, "shipquarters", "Shape_13");
		shipquartersShipholdBtnDownOver3.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver3.visible = false;

		// shipquartersShipholdBtnDownOver4
		const shipquartersShipholdBtnDownOver4 = this.add.image(101.3, 414.6, "shipquarters", "Shape_13");
		shipquartersShipholdBtnDownOver4.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver4.visible = false;

		// shipquartersShipholdBtnDownOver5
		const shipquartersShipholdBtnDownOver5 = this.add.image(102.3, 435.1, "shipquarters", "Shape_13");
		shipquartersShipholdBtnDownOver5.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver5.visible = false;

		// shipquartersShipholdBtnDownOver6
		const shipquartersShipholdBtnDownOver6 = this.add.image(192.3, 338.8, "shipquarters", "Shape_19");
		shipquartersShipholdBtnDownOver6.setOrigin(0, 0);
		shipquartersShipholdBtnDownOver6.visible = false;

		// shipquartersBackground47
		const shipquartersBackground47 = this.add.image(1016, 132.2, "shipquarters", "Shape_47");
		shipquartersBackground47.setOrigin(0, 0);

		// shipquartersBackground48
		const shipquartersBackground48 = this.add.image(1109.1, 118.3, "shipquarters", "Shape_48");
		shipquartersBackground48.setOrigin(0, 0);
		shipquartersBackground48.scaleX = -1;

		// shipquartersBackground49
		const shipquartersBackground49 = this.add.image(503.6, -17.4, "shipquarters", "Shape_49");
		shipquartersBackground49.setOrigin(0, 0);

		// shipquartersBackground492
		const shipquartersBackground492 = this.add.image(1023, -17.4, "shipquarters", "Shape_49");
		shipquartersBackground492.setOrigin(0, 0);
		shipquartersBackground492.scaleX = -1;

		// shipquartersBackground50
		const shipquartersBackground50 = this.add.image(1200.1, -16.9, "shipquarters", "Shape_50");
		shipquartersBackground50.setOrigin(0, 0);

		// shipquartersBackground51
		const shipquartersBackground51 = this.add.image(164.6, -22, "shipquarters", "Shape_51");
		shipquartersBackground51.setOrigin(0, 0);

		// shipquartersBackground62
		const shipquartersBackground62 = this.add.image(930.6, 82.6, "shipquarters", "DefineSprite_62");
		shipquartersBackground62.setOrigin(0, 0);

		// shipquartersBackground84
		const shipquartersBackground84 = this.add.sprite(514.5, 99.4008, "shipquarters", "DefineSprite_84/DefineSprite_84_0001");
		shipquartersBackground84.setOrigin(0, 0);

		// shipquartersPhotoBtn
		const shipquartersPhotoBtn = this.add.image(526, 101.7, "shipquarters", "Shape_85");
		shipquartersPhotoBtn.setOrigin(0, 0);
		shipquartersPhotoBtn.alpha = 0.001;

		// shipquartersBackground108
		const shipquartersBackground108 = this.add.image(370, 79, "shipquarters", "DefineSprite_108");
		shipquartersBackground108.setOrigin(0, 0);

		// shipquartersPaperBtn
		const shipquartersPaperBtn = this.add.zone(441.55, 166.9, 143.1, 175.8);

		// shipquartersPaperBtnDownOver
		const shipquartersPaperBtnDownOver = this.add.image(370, 79, "shipquarters", "Shape_100");
		shipquartersPaperBtnDownOver.setOrigin(0, 0);
		shipquartersPaperBtnDownOver.visible = false;

		// shipquartersPaperBtnDownOverUp
		const shipquartersPaperBtnDownOverUp = this.add.image(373.3, 84.7, "shipquarters", "Shape_87");
		shipquartersPaperBtnDownOverUp.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp2
		const shipquartersPaperBtnDownOverUp2 = this.add.image(389.3172, 214.157, "shipquarters", "Shape_88");
		shipquartersPaperBtnDownOverUp2.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp2.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp2.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp2.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp3
		const shipquartersPaperBtnDownOverUp3 = this.add.image(404.636, 214.5528, "shipquarters", "Shape_89");
		shipquartersPaperBtnDownOverUp3.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp3.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp3.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp3.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp4
		const shipquartersPaperBtnDownOverUp4 = this.add.image(443.3, 217.2, "shipquarters", "Shape_88");
		shipquartersPaperBtnDownOverUp4.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp4.angle = 180;

		// shipquartersPaperBtnDownOverUp5
		const shipquartersPaperBtnDownOverUp5 = this.add.image(453.4, 212.5, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp5.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp6
		const shipquartersPaperBtnDownOverUp6 = this.add.image(422.8, 223.9, "shipquarters", "Shape_91");
		shipquartersPaperBtnDownOverUp6.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp7
		const shipquartersPaperBtnDownOverUp7 = this.add.image(450.4, 223.3, "shipquarters", "Shape_92");
		shipquartersPaperBtnDownOverUp7.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp7.scaleX = -1;

		// shipquartersPaperBtnDownOverUp8
		const shipquartersPaperBtnDownOverUp8 = this.add.image(418.5, 223.8, "shipquarters", "Shape_93");
		shipquartersPaperBtnDownOverUp8.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp9
		const shipquartersPaperBtnDownOverUp9 = this.add.image(408.9, 224.2, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp9.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp10
		const shipquartersPaperBtnDownOverUp10 = this.add.image(387.9, 224.2, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp10.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp11
		const shipquartersPaperBtnDownOverUp11 = this.add.image(460.2, 222.3, "shipquarters", "Shape_92");
		shipquartersPaperBtnDownOverUp11.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp12
		const shipquartersPaperBtnDownOverUp12 = this.add.image(480.7, 222.4, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp12.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp13
		const shipquartersPaperBtnDownOverUp13 = this.add.image(471.7, 212.7, "shipquarters", "Shape_88");
		shipquartersPaperBtnDownOverUp13.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp14
		const shipquartersPaperBtnDownOverUp14 = this.add.image(405.5, 236.7, "shipquarters", "Shape_88");
		shipquartersPaperBtnDownOverUp14.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp14.angle = 180;

		// shipquartersPaperBtnDownOverUp15
		const shipquartersPaperBtnDownOverUp15 = this.add.image(402.1, 233.5, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp15.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp16
		const shipquartersPaperBtnDownOverUp16 = this.add.image(421.5, 233.8, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp16.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp17
		const shipquartersPaperBtnDownOverUp17 = this.add.image(443.3172, 233.957, "shipquarters", "Shape_88");
		shipquartersPaperBtnDownOverUp17.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp17.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp17.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp17.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp18
		const shipquartersPaperBtnDownOverUp18 = this.add.image(458.636, 234.3528, "shipquarters", "Shape_89");
		shipquartersPaperBtnDownOverUp18.setOrigin(0, 0);
		shipquartersPaperBtnDownOverUp18.scaleX = 0.9995;
		shipquartersPaperBtnDownOverUp18.scaleY = 0.9995;
		shipquartersPaperBtnDownOverUp18.angle = -2.9893;

		// shipquartersPaperBtnDownOverUp19
		const shipquartersPaperBtnDownOverUp19 = this.add.image(479.8, 233.5, "shipquarters", "Shape_90");
		shipquartersPaperBtnDownOverUp19.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp20
		const shipquartersPaperBtnDownOverUp20 = this.add.image(393.4, 98.6, "shipquarters", "Text_95");
		shipquartersPaperBtnDownOverUp20.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp21
		const shipquartersPaperBtnDownOverUp21 = this.add.image(380.7, 91.9, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp21.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp22
		const shipquartersPaperBtnDownOverUp22 = this.add.image(490.5, 89.6, "shipquarters", "Shape_96");
		shipquartersPaperBtnDownOverUp22.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp23
		const shipquartersPaperBtnDownOverUp23 = this.add.image(377.2, 86.8, "shipquarters", "Shape_97");
		shipquartersPaperBtnDownOverUp23.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp24
		const shipquartersPaperBtnDownOverUp24 = this.add.image(372.7, 83.3, "shipquarters", "Shape_98");
		shipquartersPaperBtnDownOverUp24.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp25
		const shipquartersPaperBtnDownOverUp25 = this.add.image(375, 86.3, "shipquarters", "Shape_12");
		shipquartersPaperBtnDownOverUp25.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp26
		const shipquartersPaperBtnDownOverUp26 = this.add.image(494.5, 87.2, "shipquarters", "Shape_99");
		shipquartersPaperBtnDownOverUp26.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp27
		const shipquartersPaperBtnDownOverUp27 = this.add.image(498.7, 82.7, "shipquarters", "Shape_98");
		shipquartersPaperBtnDownOverUp27.setOrigin(0, 0);

		// shipquartersPaperBtnDownOverUp28
		const shipquartersPaperBtnDownOverUp28 = this.add.image(501, 85.7, "shipquarters", "Shape_12");
		shipquartersPaperBtnDownOverUp28.setOrigin(0, 0);

		// shipquartersBackground142
		const shipquartersBackground142 = this.add.image(591.8044, 64.3745, "shipquarters", "DefineSprite_142");
		shipquartersBackground142.setOrigin(0, 0);

		// shipquartersPinboardBtn
		const shipquartersPinboardBtn = this.add.image(595.6, 68.5, "shipquarters", "Shape_131");
		shipquartersPinboardBtn.setOrigin(0, 0);
		shipquartersPinboardBtn.alpha = 0.001;

		// shipquartersPinboardBtnUp
		const shipquartersPinboardBtnUp = this.add.image(598.6, 70.4, "shipquarters", "Shape_109");
		shipquartersPinboardBtnUp.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver
		const shipquartersPinboardBtnDownOver = this.add.image(591.8044, 70.3763, "shipquarters", "Shape_109");
		shipquartersPinboardBtnDownOver.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver.scaleX = 1.03;
		shipquartersPinboardBtnDownOver.scaleY = 1.03;
		shipquartersPinboardBtnDownOver.angle = -0.9999;
		shipquartersPinboardBtnDownOver.visible = false;

		// shipquartersPinboardBtnUp2
		const shipquartersPinboardBtnUp2 = this.add.image(640.3, 103.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp2.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver2
		const shipquartersPinboardBtnDownOver2 = this.add.image(635.3223, 103.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver2.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver2.scaleX = 1.03;
		shipquartersPinboardBtnDownOver2.scaleY = 1.03;
		shipquartersPinboardBtnDownOver2.angle = -0.9999;
		shipquartersPinboardBtnDownOver2.visible = false;

		// shipquartersPinboardBtnUp3
		const shipquartersPinboardBtnUp3 = this.add.image(628.8, 113.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp3.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver3
		const shipquartersPinboardBtnDownOver3 = this.add.image(623.7223, 114.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver3.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver3.scaleX = 1.03;
		shipquartersPinboardBtnDownOver3.scaleY = 1.03;
		shipquartersPinboardBtnDownOver3.angle = -0.9999;
		shipquartersPinboardBtnDownOver3.visible = false;

		// shipquartersPinboardBtnUp4
		const shipquartersPinboardBtnUp4 = this.add.image(638.3, 123.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp4.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver4
		const shipquartersPinboardBtnDownOver4 = this.add.image(633.6223, 124.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver4.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver4.scaleX = 1.03;
		shipquartersPinboardBtnDownOver4.scaleY = 1.03;
		shipquartersPinboardBtnDownOver4.angle = -0.9999;
		shipquartersPinboardBtnDownOver4.visible = false;

		// shipquartersPinboardBtnUp5
		const shipquartersPinboardBtnUp5 = this.add.image(633.3, 144.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp5.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver5
		const shipquartersPinboardBtnDownOver5 = this.add.image(628.8223, 146.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver5.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver5.scaleX = 1.03;
		shipquartersPinboardBtnDownOver5.scaleY = 1.03;
		shipquartersPinboardBtnDownOver5.angle = -0.9999;
		shipquartersPinboardBtnDownOver5.visible = false;

		// shipquartersPinboardBtnUp6
		const shipquartersPinboardBtnUp6 = this.add.image(627.3, 151.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp6.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver6
		const shipquartersPinboardBtnDownOver6 = this.add.image(622.7223, 153.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver6.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver6.scaleX = 1.03;
		shipquartersPinboardBtnDownOver6.scaleY = 1.03;
		shipquartersPinboardBtnDownOver6.angle = -0.9999;
		shipquartersPinboardBtnDownOver6.visible = false;

		// shipquartersPinboardBtnUp7
		const shipquartersPinboardBtnUp7 = this.add.image(633.8, 156.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp7.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver7
		const shipquartersPinboardBtnDownOver7 = this.add.image(629.5223, 158.6858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver7.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver7.scaleX = 1.03;
		shipquartersPinboardBtnDownOver7.scaleY = 1.03;
		shipquartersPinboardBtnDownOver7.angle = -0.9999;
		shipquartersPinboardBtnDownOver7.visible = false;

		// shipquartersPinboardBtnUp8
		const shipquartersPinboardBtnUp8 = this.add.image(628.3, 161.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp8.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver8
		const shipquartersPinboardBtnDownOver8 = this.add.image(624.0223, 163.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver8.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver8.scaleX = 1.03;
		shipquartersPinboardBtnDownOver8.scaleY = 1.03;
		shipquartersPinboardBtnDownOver8.angle = -0.9999;
		shipquartersPinboardBtnDownOver8.visible = false;

		// shipquartersPinboardBtnUp9
		const shipquartersPinboardBtnUp9 = this.add.image(649.8, 155.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp9.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver9
		const shipquartersPinboardBtnDownOver9 = this.add.image(646.0223, 157.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver9.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver9.scaleX = 1.03;
		shipquartersPinboardBtnDownOver9.scaleY = 1.03;
		shipquartersPinboardBtnDownOver9.angle = -0.9999;
		shipquartersPinboardBtnDownOver9.visible = false;

		// shipquartersPinboardBtnUp10
		const shipquartersPinboardBtnUp10 = this.add.image(688.3, 168.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp10.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver10
		const shipquartersPinboardBtnDownOver10 = this.add.image(686.0223, 169.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver10.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver10.scaleX = 1.03;
		shipquartersPinboardBtnDownOver10.scaleY = 1.03;
		shipquartersPinboardBtnDownOver10.angle = -0.9999;
		shipquartersPinboardBtnDownOver10.visible = false;

		// shipquartersPinboardBtnUp11
		const shipquartersPinboardBtnUp11 = this.add.image(699.3, 162.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp11.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver11
		const shipquartersPinboardBtnDownOver11 = this.add.image(697.1223, 163.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver11.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver11.scaleX = 1.03;
		shipquartersPinboardBtnDownOver11.scaleY = 1.03;
		shipquartersPinboardBtnDownOver11.angle = -0.9999;
		shipquartersPinboardBtnDownOver11.visible = false;

		// shipquartersPinboardBtnUp12
		const shipquartersPinboardBtnUp12 = this.add.image(636.8, 202.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp12.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver12
		const shipquartersPinboardBtnDownOver12 = this.add.image(633.5223, 205.8858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver12.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver12.scaleX = 1.03;
		shipquartersPinboardBtnDownOver12.scaleY = 1.03;
		shipquartersPinboardBtnDownOver12.angle = -0.9999;
		shipquartersPinboardBtnDownOver12.visible = false;

		// shipquartersPinboardBtnUp13
		const shipquartersPinboardBtnUp13 = this.add.image(649.3, 217.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp13.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver13
		const shipquartersPinboardBtnDownOver13 = this.add.image(646.6223, 220.6858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver13.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver13.scaleX = 1.03;
		shipquartersPinboardBtnDownOver13.scaleY = 1.03;
		shipquartersPinboardBtnDownOver13.angle = -0.9999;
		shipquartersPinboardBtnDownOver13.visible = false;

		// shipquartersPinboardBtnUp14
		const shipquartersPinboardBtnUp14 = this.add.image(632.3, 233.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp14.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver14
		const shipquartersPinboardBtnDownOver14 = this.add.image(629.4223, 237.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver14.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver14.scaleX = 1.03;
		shipquartersPinboardBtnDownOver14.scaleY = 1.03;
		shipquartersPinboardBtnDownOver14.angle = -0.9999;
		shipquartersPinboardBtnDownOver14.visible = false;

		// shipquartersPinboardBtnUp15
		const shipquartersPinboardBtnUp15 = this.add.image(726.3, 245.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp15.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver15
		const shipquartersPinboardBtnDownOver15 = this.add.image(726.4223, 248.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver15.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver15.scaleX = 1.03;
		shipquartersPinboardBtnDownOver15.scaleY = 1.03;
		shipquartersPinboardBtnDownOver15.angle = -0.9999;
		shipquartersPinboardBtnDownOver15.visible = false;

		// shipquartersPinboardBtnUp16
		const shipquartersPinboardBtnUp16 = this.add.image(734.8, 246.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp16.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver16
		const shipquartersPinboardBtnDownOver16 = this.add.image(735.3223, 249.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver16.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver16.scaleX = 1.03;
		shipquartersPinboardBtnDownOver16.scaleY = 1.03;
		shipquartersPinboardBtnDownOver16.angle = -0.9999;
		shipquartersPinboardBtnDownOver16.visible = false;

		// shipquartersPinboardBtnUp17
		const shipquartersPinboardBtnUp17 = this.add.image(733.3, 239.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp17.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver17
		const shipquartersPinboardBtnDownOver17 = this.add.image(733.5223, 242.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver17.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver17.scaleX = 1.03;
		shipquartersPinboardBtnDownOver17.scaleY = 1.03;
		shipquartersPinboardBtnDownOver17.angle = -0.9999;
		shipquartersPinboardBtnDownOver17.visible = false;

		// shipquartersPinboardBtnUp18
		const shipquartersPinboardBtnUp18 = this.add.image(742.3, 239.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp18.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver18
		const shipquartersPinboardBtnDownOver18 = this.add.image(742.8223, 241.5858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver18.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver18.scaleX = 1.03;
		shipquartersPinboardBtnDownOver18.scaleY = 1.03;
		shipquartersPinboardBtnDownOver18.angle = -0.9999;
		shipquartersPinboardBtnDownOver18.visible = false;

		// shipquartersPinboardBtnUp19
		const shipquartersPinboardBtnUp19 = this.add.image(744.3, 244.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp19.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver19
		const shipquartersPinboardBtnDownOver19 = this.add.image(744.9223, 246.7858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver19.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver19.scaleX = 1.03;
		shipquartersPinboardBtnDownOver19.scaleY = 1.03;
		shipquartersPinboardBtnDownOver19.angle = -0.9999;
		shipquartersPinboardBtnDownOver19.visible = false;

		// shipquartersPinboardBtnUp20
		const shipquartersPinboardBtnUp20 = this.add.image(756.3, 239.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp20.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver20
		const shipquartersPinboardBtnDownOver20 = this.add.image(757.2223, 241.8858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver20.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver20.scaleX = 1.03;
		shipquartersPinboardBtnDownOver20.scaleY = 1.03;
		shipquartersPinboardBtnDownOver20.angle = -0.9999;
		shipquartersPinboardBtnDownOver20.visible = false;

		// shipquartersPinboardBtnUp21
		const shipquartersPinboardBtnUp21 = this.add.image(766.8, 244.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp21.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver21
		const shipquartersPinboardBtnDownOver21 = this.add.image(768.1223, 246.8858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver21.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver21.scaleX = 1.03;
		shipquartersPinboardBtnDownOver21.scaleY = 1.03;
		shipquartersPinboardBtnDownOver21.angle = -0.9999;
		shipquartersPinboardBtnDownOver21.visible = false;

		// shipquartersPinboardBtnUp22
		const shipquartersPinboardBtnUp22 = this.add.image(773.8, 230.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp22.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver22
		const shipquartersPinboardBtnDownOver22 = this.add.image(775.1223, 232.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver22.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver22.scaleX = 1.03;
		shipquartersPinboardBtnDownOver22.scaleY = 1.03;
		shipquartersPinboardBtnDownOver22.angle = -0.9999;
		shipquartersPinboardBtnDownOver22.visible = false;

		// shipquartersPinboardBtnUp23
		const shipquartersPinboardBtnUp23 = this.add.image(795.8, 240.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp23.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver23
		const shipquartersPinboardBtnDownOver23 = this.add.image(798.0223, 242.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver23.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver23.scaleX = 1.03;
		shipquartersPinboardBtnDownOver23.scaleY = 1.03;
		shipquartersPinboardBtnDownOver23.angle = -0.9999;
		shipquartersPinboardBtnDownOver23.visible = false;

		// shipquartersPinboardBtnUp24
		const shipquartersPinboardBtnUp24 = this.add.image(843.3, 236.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp24.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver24
		const shipquartersPinboardBtnDownOver24 = this.add.image(846.8223, 237.1858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver24.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver24.scaleX = 1.03;
		shipquartersPinboardBtnDownOver24.scaleY = 1.03;
		shipquartersPinboardBtnDownOver24.angle = -0.9999;
		shipquartersPinboardBtnDownOver24.visible = false;

		// shipquartersPinboardBtnUp25
		const shipquartersPinboardBtnUp25 = this.add.image(893.3, 238.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp25.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver25
		const shipquartersPinboardBtnDownOver25 = this.add.image(898.3223, 238.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver25.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver25.scaleX = 1.03;
		shipquartersPinboardBtnDownOver25.scaleY = 1.03;
		shipquartersPinboardBtnDownOver25.angle = -0.9999;
		shipquartersPinboardBtnDownOver25.visible = false;

		// shipquartersPinboardBtnUp26
		const shipquartersPinboardBtnUp26 = this.add.image(900.3, 231.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp26.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver26
		const shipquartersPinboardBtnDownOver26 = this.add.image(905.4223, 230.5858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver26.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver26.scaleX = 1.03;
		shipquartersPinboardBtnDownOver26.scaleY = 1.03;
		shipquartersPinboardBtnDownOver26.angle = -0.9999;
		shipquartersPinboardBtnDownOver26.visible = false;

		// shipquartersPinboardBtnUp27
		const shipquartersPinboardBtnUp27 = this.add.image(883.3, 226.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp27.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver27
		const shipquartersPinboardBtnDownOver27 = this.add.image(887.8223, 226.1858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver27.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver27.scaleX = 1.03;
		shipquartersPinboardBtnDownOver27.scaleY = 1.03;
		shipquartersPinboardBtnDownOver27.angle = -0.9999;
		shipquartersPinboardBtnDownOver27.visible = false;

		// shipquartersPinboardBtnUp28
		const shipquartersPinboardBtnUp28 = this.add.image(895.3, 218.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp28.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver28
		const shipquartersPinboardBtnDownOver28 = this.add.image(900.0223, 217.7858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver28.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver28.scaleX = 1.03;
		shipquartersPinboardBtnDownOver28.scaleY = 1.03;
		shipquartersPinboardBtnDownOver28.angle = -0.9999;
		shipquartersPinboardBtnDownOver28.visible = false;

		// shipquartersPinboardBtnUp29
		const shipquartersPinboardBtnUp29 = this.add.image(898.3, 204.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp29.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver29
		const shipquartersPinboardBtnDownOver29 = this.add.image(902.8223, 203.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver29.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver29.scaleX = 1.03;
		shipquartersPinboardBtnDownOver29.scaleY = 1.03;
		shipquartersPinboardBtnDownOver29.angle = -0.9999;
		shipquartersPinboardBtnDownOver29.visible = false;

		// shipquartersPinboardBtnUp30
		const shipquartersPinboardBtnUp30 = this.add.image(885.3, 191.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp30.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver30
		const shipquartersPinboardBtnDownOver30 = this.add.image(889.2223, 190.1858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver30.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver30.scaleX = 1.03;
		shipquartersPinboardBtnDownOver30.scaleY = 1.03;
		shipquartersPinboardBtnDownOver30.angle = -0.9999;
		shipquartersPinboardBtnDownOver30.visible = false;

		// shipquartersPinboardBtnUp31
		const shipquartersPinboardBtnUp31 = this.add.image(885.8, 180.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp31.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver31
		const shipquartersPinboardBtnDownOver31 = this.add.image(889.6223, 178.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver31.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver31.scaleX = 1.03;
		shipquartersPinboardBtnDownOver31.scaleY = 1.03;
		shipquartersPinboardBtnDownOver31.angle = -0.9999;
		shipquartersPinboardBtnDownOver31.visible = false;

		// shipquartersPinboardBtnUp32
		const shipquartersPinboardBtnUp32 = this.add.image(893.3, 174.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp32.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver32
		const shipquartersPinboardBtnDownOver32 = this.add.image(897.2223, 171.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver32.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver32.scaleX = 1.03;
		shipquartersPinboardBtnDownOver32.scaleY = 1.03;
		shipquartersPinboardBtnDownOver32.angle = -0.9999;
		shipquartersPinboardBtnDownOver32.visible = false;

		// shipquartersPinboardBtnUp33
		const shipquartersPinboardBtnUp33 = this.add.image(887.8, 169.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp33.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver33
		const shipquartersPinboardBtnDownOver33 = this.add.image(891.4223, 166.8858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver33.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver33.scaleX = 1.03;
		shipquartersPinboardBtnDownOver33.scaleY = 1.03;
		shipquartersPinboardBtnDownOver33.angle = -0.9999;
		shipquartersPinboardBtnDownOver33.visible = false;

		// shipquartersPinboardBtnUp34
		const shipquartersPinboardBtnUp34 = this.add.image(901.8, 145.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp34.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver34
		const shipquartersPinboardBtnDownOver34 = this.add.image(905.3223, 142.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver34.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver34.scaleX = 1.03;
		shipquartersPinboardBtnDownOver34.scaleY = 1.03;
		shipquartersPinboardBtnDownOver34.angle = -0.9999;
		shipquartersPinboardBtnDownOver34.visible = false;

		// shipquartersPinboardBtnUp35
		const shipquartersPinboardBtnUp35 = this.add.image(899.8, 125.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp35.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver35
		const shipquartersPinboardBtnDownOver35 = this.add.image(903.0223, 121.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver35.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver35.scaleX = 1.03;
		shipquartersPinboardBtnDownOver35.scaleY = 1.03;
		shipquartersPinboardBtnDownOver35.angle = -0.9999;
		shipquartersPinboardBtnDownOver35.visible = false;

		// shipquartersPinboardBtnUp36
		const shipquartersPinboardBtnUp36 = this.add.image(897.8, 112.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp36.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver36
		const shipquartersPinboardBtnDownOver36 = this.add.image(900.6223, 107.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver36.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver36.scaleX = 1.03;
		shipquartersPinboardBtnDownOver36.scaleY = 1.03;
		shipquartersPinboardBtnDownOver36.angle = -0.9999;
		shipquartersPinboardBtnDownOver36.visible = false;

		// shipquartersPinboardBtnUp37
		const shipquartersPinboardBtnUp37 = this.add.image(900.8, 96.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp37.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver37
		const shipquartersPinboardBtnDownOver37 = this.add.image(903.5223, 92.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver37.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver37.scaleX = 1.03;
		shipquartersPinboardBtnDownOver37.scaleY = 1.03;
		shipquartersPinboardBtnDownOver37.angle = -0.9999;
		shipquartersPinboardBtnDownOver37.visible = false;

		// shipquartersPinboardBtnUp38
		const shipquartersPinboardBtnUp38 = this.add.image(866.8, 107.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp38.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver38
		const shipquartersPinboardBtnDownOver38 = this.add.image(868.7223, 103.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver38.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver38.scaleX = 1.03;
		shipquartersPinboardBtnDownOver38.scaleY = 1.03;
		shipquartersPinboardBtnDownOver38.angle = -0.9999;
		shipquartersPinboardBtnDownOver38.visible = false;

		// shipquartersPinboardBtnUp39
		const shipquartersPinboardBtnUp39 = this.add.image(721.8, 121.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp39.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver39
		const shipquartersPinboardBtnDownOver39 = this.add.image(719.6223, 120.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver39.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver39.scaleX = 1.03;
		shipquartersPinboardBtnDownOver39.scaleY = 1.03;
		shipquartersPinboardBtnDownOver39.angle = -0.9999;
		shipquartersPinboardBtnDownOver39.visible = false;

		// shipquartersPinboardBtnUp40
		const shipquartersPinboardBtnUp40 = this.add.image(872.3, 92.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp40.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver40
		const shipquartersPinboardBtnDownOver40 = this.add.image(874.1223, 88.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver40.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver40.scaleX = 1.03;
		shipquartersPinboardBtnDownOver40.scaleY = 1.03;
		shipquartersPinboardBtnDownOver40.angle = -0.9999;
		shipquartersPinboardBtnDownOver40.visible = false;

		// shipquartersPinboardBtnUp41
		const shipquartersPinboardBtnUp41 = this.add.image(770.8, 126.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp41.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver41
		const shipquartersPinboardBtnDownOver41 = this.add.image(770.1223, 125.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver41.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver41.scaleX = 1.03;
		shipquartersPinboardBtnDownOver41.scaleY = 1.03;
		shipquartersPinboardBtnDownOver41.angle = -0.9999;
		shipquartersPinboardBtnDownOver41.visible = false;

		// shipquartersPinboardBtnUp42
		const shipquartersPinboardBtnUp42 = this.add.image(784.8, 169.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp42.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver42
		const shipquartersPinboardBtnDownOver42 = this.add.image(785.3223, 169.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver42.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver42.scaleX = 1.03;
		shipquartersPinboardBtnDownOver42.scaleY = 1.03;
		shipquartersPinboardBtnDownOver42.angle = -0.9999;
		shipquartersPinboardBtnDownOver42.visible = false;

		// shipquartersPinboardBtnUp43
		const shipquartersPinboardBtnUp43 = this.add.image(737.8, 211.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp43.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver43
		const shipquartersPinboardBtnDownOver43 = this.add.image(737.6223, 213.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver43.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver43.scaleX = 1.03;
		shipquartersPinboardBtnDownOver43.scaleY = 1.03;
		shipquartersPinboardBtnDownOver43.angle = -0.9999;
		shipquartersPinboardBtnDownOver43.visible = false;

		// shipquartersPinboardBtnUp44
		const shipquartersPinboardBtnUp44 = this.add.image(631.8, 246.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp44.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver44
		const shipquartersPinboardBtnDownOver44 = this.add.image(629.2223, 251.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver44.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver44.scaleX = 1.03;
		shipquartersPinboardBtnDownOver44.scaleY = 1.03;
		shipquartersPinboardBtnDownOver44.angle = -0.9999;
		shipquartersPinboardBtnDownOver44.visible = false;

		// shipquartersPinboardBtnUp45
		const shipquartersPinboardBtnUp45 = this.add.image(640.3, 248.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp45.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver45
		const shipquartersPinboardBtnDownOver45 = this.add.image(637.9223, 252.7858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver45.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver45.scaleX = 1.03;
		shipquartersPinboardBtnDownOver45.scaleY = 1.03;
		shipquartersPinboardBtnDownOver45.angle = -0.9999;
		shipquartersPinboardBtnDownOver45.visible = false;

		// shipquartersPinboardBtnUp46
		const shipquartersPinboardBtnUp46 = this.add.image(643.3, 230.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp46.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver46
		const shipquartersPinboardBtnDownOver46 = this.add.image(640.7223, 234.6858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver46.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver46.scaleX = 1.03;
		shipquartersPinboardBtnDownOver46.scaleY = 1.03;
		shipquartersPinboardBtnDownOver46.angle = -0.9999;
		shipquartersPinboardBtnDownOver46.visible = false;

		// shipquartersPinboardBtnUp47
		const shipquartersPinboardBtnUp47 = this.add.image(637.8, 240.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp47.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver47
		const shipquartersPinboardBtnDownOver47 = this.add.image(635.3223, 245.0858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver47.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver47.scaleX = 1.03;
		shipquartersPinboardBtnDownOver47.scaleY = 1.03;
		shipquartersPinboardBtnDownOver47.angle = -0.9999;
		shipquartersPinboardBtnDownOver47.visible = false;

		// shipquartersPinboardBtnUp48
		const shipquartersPinboardBtnUp48 = this.add.image(649.8, 245.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp48.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver48
		const shipquartersPinboardBtnDownOver48 = this.add.image(647.6223, 249.9858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver48.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver48.scaleX = 1.03;
		shipquartersPinboardBtnDownOver48.scaleY = 1.03;
		shipquartersPinboardBtnDownOver48.angle = -0.9999;
		shipquartersPinboardBtnDownOver48.visible = false;

		// shipquartersPinboardBtnUp49
		const shipquartersPinboardBtnUp49 = this.add.image(661.8, 241.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp49.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver49
		const shipquartersPinboardBtnDownOver49 = this.add.image(660.0223, 245.1858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver49.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver49.scaleX = 1.03;
		shipquartersPinboardBtnDownOver49.scaleY = 1.03;
		shipquartersPinboardBtnDownOver49.angle = -0.9999;
		shipquartersPinboardBtnDownOver49.visible = false;

		// shipquartersPinboardBtnUp50
		const shipquartersPinboardBtnUp50 = this.add.image(674.3, 93.2, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp50.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver50
		const shipquartersPinboardBtnDownOver50 = this.add.image(670.1223, 92.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver50.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver50.scaleX = 1.03;
		shipquartersPinboardBtnDownOver50.scaleY = 1.03;
		shipquartersPinboardBtnDownOver50.angle = -0.9999;
		shipquartersPinboardBtnDownOver50.visible = false;

		// shipquartersPinboardBtnUp51
		const shipquartersPinboardBtnUp51 = this.add.image(689.8, 93.7, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp51.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver51
		const shipquartersPinboardBtnDownOver51 = this.add.image(686.1223, 92.7858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver51.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver51.scaleX = 1.03;
		shipquartersPinboardBtnDownOver51.scaleY = 1.03;
		shipquartersPinboardBtnDownOver51.angle = -0.9999;
		shipquartersPinboardBtnDownOver51.visible = false;

		// shipquartersPinboardBtnUp52
		const shipquartersPinboardBtnUp52 = this.add.image(792.3, 138.9, "shipquarters", "Shape_110");
		shipquartersPinboardBtnUp52.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver52
		const shipquartersPinboardBtnDownOver52 = this.add.image(792.6056, 137.4152, "shipquarters", "Shape_110");
		shipquartersPinboardBtnDownOver52.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver52.scaleX = 1.03;
		shipquartersPinboardBtnDownOver52.scaleY = 1.03;
		shipquartersPinboardBtnDownOver52.angle = -0.9999;
		shipquartersPinboardBtnDownOver52.visible = false;

		// shipquartersPinboardBtnUp53
		const shipquartersPinboardBtnUp53 = this.add.image(704, 96.2, "shipquarters", "Shape_111");
		shipquartersPinboardBtnUp53.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver53
		const shipquartersPinboardBtnDownOver53 = this.add.image(700.8283, 95.0822, "shipquarters", "Shape_111");
		shipquartersPinboardBtnDownOver53.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver53.scaleX = 1.03;
		shipquartersPinboardBtnDownOver53.scaleY = 1.03;
		shipquartersPinboardBtnDownOver53.angle = -0.9999;
		shipquartersPinboardBtnDownOver53.visible = false;

		// shipquartersPinboardBtnUp54
		const shipquartersPinboardBtnUp54 = this.add.image(704, 90.2, "shipquarters", "Shape_112");
		shipquartersPinboardBtnUp54.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver54
		const shipquartersPinboardBtnDownOver54 = this.add.image(700.7283, 88.8822, "shipquarters", "Shape_112");
		shipquartersPinboardBtnDownOver54.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver54.scaleX = 1.03;
		shipquartersPinboardBtnDownOver54.scaleY = 1.03;
		shipquartersPinboardBtnDownOver54.angle = -0.9999;
		shipquartersPinboardBtnDownOver54.visible = false;

		// shipquartersPinboardBtnUp55
		const shipquartersPinboardBtnUp55 = this.add.image(639.7269, 119.4448, "shipquarters", "Shape_113");
		shipquartersPinboardBtnUp55.setOrigin(0, 0);
		shipquartersPinboardBtnUp55.scaleX = 0.9997;
		shipquartersPinboardBtnUp55.scaleY = 0.9997;
		shipquartersPinboardBtnUp55.angle = -19.5619;

		// shipquartersPinboardBtnDownOver55
		const shipquartersPinboardBtnDownOver55 = this.add.image(635.1213, 120.1139, "shipquarters", "Shape_113");
		shipquartersPinboardBtnDownOver55.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver55.scaleX = 1.0297;
		shipquartersPinboardBtnDownOver55.scaleY = 1.0297;
		shipquartersPinboardBtnDownOver55.angle = -20.5616;
		shipquartersPinboardBtnDownOver55.visible = false;

		// shipquartersPinboardBtnUp56
		const shipquartersPinboardBtnUp56 = this.add.image(724.3809, 137.6911, "shipquarters", "Shape_113");
		shipquartersPinboardBtnUp56.setOrigin(0, 0);
		shipquartersPinboardBtnUp56.scaleX = 0.999;
		shipquartersPinboardBtnUp56.scaleY = 0.999;
		shipquartersPinboardBtnUp56.angle = 19.3322;

		// shipquartersPinboardBtnDownOver56
		const shipquartersPinboardBtnDownOver56 = this.add.image(722.6, 137.3883, "shipquarters", "Shape_113");
		shipquartersPinboardBtnDownOver56.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver56.scaleX = 1.0289;
		shipquartersPinboardBtnDownOver56.scaleY = 1.0289;
		shipquartersPinboardBtnDownOver56.angle = 18.3328;
		shipquartersPinboardBtnDownOver56.visible = false;

		// shipquartersPinboardBtnUp57
		const shipquartersPinboardBtnUp57 = this.add.image(653.1825, 201.8017, "shipquarters", "Shape_113");
		shipquartersPinboardBtnUp57.setOrigin(0, 0);
		shipquartersPinboardBtnUp57.scaleX = 0.9986;
		shipquartersPinboardBtnUp57.scaleY = 0.9986;
		shipquartersPinboardBtnUp57.angle = -20.5658;

		// shipquartersPinboardBtnDownOver57
		const shipquartersPinboardBtnDownOver57 = this.add.image(650.3798, 204.792, "shipquarters", "Shape_113");
		shipquartersPinboardBtnDownOver57.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver57.scaleX = 1.0286;
		shipquartersPinboardBtnDownOver57.scaleY = 1.0286;
		shipquartersPinboardBtnDownOver57.angle = -21.5654;
		shipquartersPinboardBtnDownOver57.visible = false;

		// shipquartersPinboardBtnUp58
		const shipquartersPinboardBtnUp58 = this.add.image(650.5793, 118.1067, "shipquarters", "Shape_114");
		shipquartersPinboardBtnUp58.setOrigin(0, 0);
		shipquartersPinboardBtnUp58.scaleX = 0.9997;
		shipquartersPinboardBtnUp58.scaleY = 0.9997;
		shipquartersPinboardBtnUp58.angle = -19.5619;

		// shipquartersPinboardBtnDownOver58
		const shipquartersPinboardBtnDownOver58 = this.add.image(646.1903, 118.5348, "shipquarters", "Shape_114");
		shipquartersPinboardBtnDownOver58.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver58.scaleX = 1.0297;
		shipquartersPinboardBtnDownOver58.scaleY = 1.0297;
		shipquartersPinboardBtnDownOver58.angle = -20.5616;
		shipquartersPinboardBtnDownOver58.visible = false;

		// shipquartersPinboardBtnUp59
		const shipquartersPinboardBtnUp59 = this.add.image(639.7269, 112.9448, "shipquarters", "Shape_115");
		shipquartersPinboardBtnUp59.setOrigin(0, 0);
		shipquartersPinboardBtnUp59.scaleX = 0.9997;
		shipquartersPinboardBtnUp59.scaleY = 0.9997;
		shipquartersPinboardBtnUp59.angle = -19.5619;

		// shipquartersPinboardBtnDownOver59
		const shipquartersPinboardBtnDownOver59 = this.add.image(634.9213, 113.4139, "shipquarters", "Shape_115");
		shipquartersPinboardBtnDownOver59.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver59.scaleX = 1.0297;
		shipquartersPinboardBtnDownOver59.scaleY = 1.0297;
		shipquartersPinboardBtnDownOver59.angle = -20.5616;
		shipquartersPinboardBtnDownOver59.visible = false;

		// shipquartersPinboardBtnUp60
		const shipquartersPinboardBtnUp60 = this.add.image(729.5823, 142.0145, "shipquarters", "Shape_116");
		shipquartersPinboardBtnUp60.setOrigin(0, 0);
		shipquartersPinboardBtnUp60.scaleX = 0.999;
		shipquartersPinboardBtnUp60.scaleY = 0.999;
		shipquartersPinboardBtnUp60.angle = 19.3322;

		// shipquartersPinboardBtnDownOver60
		const shipquartersPinboardBtnDownOver60 = this.add.image(727.9511, 141.7413, "shipquarters", "Shape_116");
		shipquartersPinboardBtnDownOver60.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver60.scaleX = 1.0289;
		shipquartersPinboardBtnDownOver60.scaleY = 1.0289;
		shipquartersPinboardBtnDownOver60.angle = 18.3328;
		shipquartersPinboardBtnDownOver60.visible = false;

		// shipquartersPinboardBtnUp61
		const shipquartersPinboardBtnUp61 = this.add.image(724.3809, 131.1911, "shipquarters", "Shape_115");
		shipquartersPinboardBtnUp61.setOrigin(0, 0);
		shipquartersPinboardBtnUp61.scaleX = 0.999;
		shipquartersPinboardBtnUp61.scaleY = 0.999;
		shipquartersPinboardBtnUp61.angle = 19.3322;

		// shipquartersPinboardBtnDownOver61
		const shipquartersPinboardBtnDownOver61 = this.add.image(722.4, 130.6883, "shipquarters", "Shape_115");
		shipquartersPinboardBtnDownOver61.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver61.scaleX = 1.0289;
		shipquartersPinboardBtnDownOver61.scaleY = 1.0289;
		shipquartersPinboardBtnDownOver61.angle = 18.3328;
		shipquartersPinboardBtnDownOver61.visible = false;

		// shipquartersPinboardBtnUp62
		const shipquartersPinboardBtnUp62 = this.add.image(664.1117, 200.2673, "shipquarters", "Shape_117");
		shipquartersPinboardBtnUp62.setOrigin(0, 0);
		shipquartersPinboardBtnUp62.scaleX = 0.9986;
		shipquartersPinboardBtnUp62.scaleY = 0.9986;
		shipquartersPinboardBtnUp62.angle = -20.5658;

		// shipquartersPinboardBtnDownOver62
		const shipquartersPinboardBtnDownOver62 = this.add.image(661.6243, 203.0093, "shipquarters", "Shape_117");
		shipquartersPinboardBtnDownOver62.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver62.scaleX = 1.0286;
		shipquartersPinboardBtnDownOver62.scaleY = 1.0286;
		shipquartersPinboardBtnDownOver62.angle = -21.5654;
		shipquartersPinboardBtnDownOver62.visible = false;

		// shipquartersPinboardBtnUp63
		const shipquartersPinboardBtnUp63 = this.add.image(653.1825, 195.3017, "shipquarters", "Shape_115");
		shipquartersPinboardBtnUp63.setOrigin(0, 0);
		shipquartersPinboardBtnUp63.scaleX = 0.9986;
		shipquartersPinboardBtnUp63.scaleY = 0.9986;
		shipquartersPinboardBtnUp63.angle = -20.5658;

		// shipquartersPinboardBtnDownOver63
		const shipquartersPinboardBtnDownOver63 = this.add.image(650.2798, 198.092, "shipquarters", "Shape_115");
		shipquartersPinboardBtnDownOver63.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver63.scaleX = 1.0286;
		shipquartersPinboardBtnDownOver63.scaleY = 1.0286;
		shipquartersPinboardBtnDownOver63.angle = -21.5654;
		shipquartersPinboardBtnDownOver63.visible = false;

		// shipquartersPinboardBtnUp64
		const shipquartersPinboardBtnUp64 = this.add.image(879, 102.7, "shipquarters", "Shape_118");
		shipquartersPinboardBtnUp64.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver64
		const shipquartersPinboardBtnDownOver64 = this.add.image(881.061, 98.6407, "shipquarters", "Shape_118");
		shipquartersPinboardBtnDownOver64.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver64.scaleX = 1.03;
		shipquartersPinboardBtnDownOver64.scaleY = 1.03;
		shipquartersPinboardBtnDownOver64.angle = -0.9999;
		shipquartersPinboardBtnDownOver64.visible = false;

		// shipquartersPinboardBtnUp65
		const shipquartersPinboardBtnUp65 = this.add.image(890.5, 112.2, "shipquarters", "Shape_118");
		shipquartersPinboardBtnUp65.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver65
		const shipquartersPinboardBtnDownOver65 = this.add.image(893.161, 108.2407, "shipquarters", "Shape_118");
		shipquartersPinboardBtnDownOver65.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver65.scaleX = 1.03;
		shipquartersPinboardBtnDownOver65.scaleY = 1.03;
		shipquartersPinboardBtnDownOver65.angle = -0.9999;
		shipquartersPinboardBtnDownOver65.visible = false;

		// shipquartersPinboardBtnUp66
		const shipquartersPinboardBtnUp66 = this.add.image(787.8, 132.4, "shipquarters", "DefineSprite_120");
		shipquartersPinboardBtnUp66.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver66
		const shipquartersPinboardBtnDownOver66 = this.add.image(787.7283, 130.7822, "shipquarters", "DefineSprite_120");
		shipquartersPinboardBtnDownOver66.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver66.scaleX = 1.03;
		shipquartersPinboardBtnDownOver66.scaleY = 1.03;
		shipquartersPinboardBtnDownOver66.angle = -0.9999;
		shipquartersPinboardBtnDownOver66.visible = false;

		// shipquartersPinboardBtnUp67
		const shipquartersPinboardBtnUp67 = this.add.image(804, 167.8, "shipquarters", "DefineSprite_122");
		shipquartersPinboardBtnUp67.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver67
		const shipquartersPinboardBtnDownOver67 = this.add.image(804.9522, 166.9881, "shipquarters", "DefineSprite_122");
		shipquartersPinboardBtnDownOver67.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver67.scaleX = 1.03;
		shipquartersPinboardBtnDownOver67.scaleY = 1.03;
		shipquartersPinboardBtnDownOver67.angle = -0.9999;
		shipquartersPinboardBtnDownOver67.visible = false;

		// shipquartersPinboardBtnUp68
		const shipquartersPinboardBtnUp68 = this.add.image(804.6, 158.8, "shipquarters", "DefineSprite_124");
		shipquartersPinboardBtnUp68.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver68
		const shipquartersPinboardBtnDownOver68 = this.add.image(805.4522, 157.6881, "shipquarters", "DefineSprite_124");
		shipquartersPinboardBtnDownOver68.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver68.scaleX = 1.03;
		shipquartersPinboardBtnDownOver68.scaleY = 1.03;
		shipquartersPinboardBtnDownOver68.angle = -0.9999;
		shipquartersPinboardBtnDownOver68.visible = false;

		// shipquartersPinboardBtnUp69
		const shipquartersPinboardBtnUp69 = this.add.image(804.7, 141.4, "shipquarters", "Shape_125");
		shipquartersPinboardBtnUp69.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver69
		const shipquartersPinboardBtnDownOver69 = this.add.image(805.2459, 139.771, "shipquarters", "Shape_125");
		shipquartersPinboardBtnDownOver69.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver69.scaleX = 1.03;
		shipquartersPinboardBtnDownOver69.scaleY = 1.03;
		shipquartersPinboardBtnDownOver69.angle = -0.9999;
		shipquartersPinboardBtnDownOver69.visible = false;

		// shipquartersPinboardBtnUp70
		const shipquartersPinboardBtnUp70 = this.add.image(862, 151.9, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp70.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver70
		const shipquartersPinboardBtnDownOver70 = this.add.image(864.4223, 149.5858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver70.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver70.scaleX = 1.03;
		shipquartersPinboardBtnDownOver70.scaleY = 1.03;
		shipquartersPinboardBtnDownOver70.angle = -0.9999;
		shipquartersPinboardBtnDownOver70.visible = false;

		// shipquartersPinboardBtnUp71
		const shipquartersPinboardBtnUp71 = this.add.image(710.9, 97.7, "shipquarters", "Shape_126");
		shipquartersPinboardBtnUp71.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver71
		const shipquartersPinboardBtnDownOver71 = this.add.image(707.9411, 96.4739, "shipquarters", "Shape_126");
		shipquartersPinboardBtnDownOver71.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver71.scaleX = 1.03;
		shipquartersPinboardBtnDownOver71.scaleY = 1.03;
		shipquartersPinboardBtnDownOver71.angle = -0.9999;
		shipquartersPinboardBtnDownOver71.visible = false;

		// shipquartersPinboardBtnUp72
		const shipquartersPinboardBtnUp72 = this.add.image(654.4, 100.9, "shipquarters", "Shape_97");
		shipquartersPinboardBtnUp72.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver72
		const shipquartersPinboardBtnDownOver72 = this.add.image(649.7522, 100.7881, "shipquarters", "Shape_97");
		shipquartersPinboardBtnDownOver72.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver72.scaleX = 1.03;
		shipquartersPinboardBtnDownOver72.scaleY = 1.03;
		shipquartersPinboardBtnDownOver72.angle = -0.9999;
		shipquartersPinboardBtnDownOver72.visible = false;

		// shipquartersPinboardBtnUp73
		const shipquartersPinboardBtnUp73 = this.add.image(744.3, 135, "shipquarters", "Shape_127");
		shipquartersPinboardBtnUp73.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver73
		const shipquartersPinboardBtnDownOver73 = this.add.image(743.0522, 134.2881, "shipquarters", "Shape_127");
		shipquartersPinboardBtnDownOver73.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver73.scaleX = 1.03;
		shipquartersPinboardBtnDownOver73.scaleY = 1.03;
		shipquartersPinboardBtnDownOver73.angle = -0.9999;
		shipquartersPinboardBtnDownOver73.visible = false;

		// shipquartersPinboardBtnUp74
		const shipquartersPinboardBtnUp74 = this.add.image(668.3, 182.1, "shipquarters", "Shape_128");
		shipquartersPinboardBtnUp74.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver74
		const shipquartersPinboardBtnDownOver74 = this.add.image(665.5522, 184.0881, "shipquarters", "Shape_128");
		shipquartersPinboardBtnDownOver74.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver74.scaleX = 1.03;
		shipquartersPinboardBtnDownOver74.scaleY = 1.03;
		shipquartersPinboardBtnDownOver74.angle = -0.9999;
		shipquartersPinboardBtnDownOver74.visible = false;

		// shipquartersPinboardBtnUp75
		const shipquartersPinboardBtnUp75 = this.add.image(829.3, 131.1, "shipquarters", "Shape_129");
		shipquartersPinboardBtnUp75.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver75
		const shipquartersPinboardBtnDownOver75 = this.add.image(830.4522, 128.6881, "shipquarters", "Shape_129");
		shipquartersPinboardBtnDownOver75.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver75.scaleX = 1.03;
		shipquartersPinboardBtnDownOver75.scaleY = 1.03;
		shipquartersPinboardBtnDownOver75.angle = -0.9999;
		shipquartersPinboardBtnDownOver75.visible = false;

		// shipquartersPinboardBtnUp76
		const shipquartersPinboardBtnUp76 = this.add.image(879.5, 96, "shipquarters", "Shape_130");
		shipquartersPinboardBtnUp76.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver76
		const shipquartersPinboardBtnDownOver76 = this.add.image(881.5522, 91.6881, "shipquarters", "Shape_130");
		shipquartersPinboardBtnDownOver76.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver76.scaleX = 1.03;
		shipquartersPinboardBtnDownOver76.scaleY = 1.03;
		shipquartersPinboardBtnDownOver76.angle = -0.9999;
		shipquartersPinboardBtnDownOver76.visible = false;

		// shipquartersPinboardBtnUp77
		const shipquartersPinboardBtnUp77 = this.add.image(890, 109.5, "shipquarters", "Shape_99");
		shipquartersPinboardBtnUp77.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver77
		const shipquartersPinboardBtnDownOver77 = this.add.image(892.5522, 105.3881, "shipquarters", "Shape_99");
		shipquartersPinboardBtnDownOver77.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver77.scaleX = 1.03;
		shipquartersPinboardBtnDownOver77.scaleY = 1.03;
		shipquartersPinboardBtnDownOver77.angle = -0.9999;
		shipquartersPinboardBtnDownOver77.visible = false;

		// shipquartersPinboardBtnUp78
		const shipquartersPinboardBtnUp78 = this.add.image(664.6, 178.4, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp78.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver78
		const shipquartersPinboardBtnDownOver78 = this.add.image(661.661, 180.3407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver78.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver78.scaleX = 1.03;
		shipquartersPinboardBtnDownOver78.scaleY = 1.03;
		shipquartersPinboardBtnDownOver78.angle = -0.9999;
		shipquartersPinboardBtnDownOver78.visible = false;

		// shipquartersPinboardBtnUp79
		const shipquartersPinboardBtnUp79 = this.add.image(666.9, 181.4, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp79.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver79
		const shipquartersPinboardBtnDownOver79 = this.add.image(664.1223, 183.3858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver79.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver79.scaleX = 1.03;
		shipquartersPinboardBtnDownOver79.scaleY = 1.03;
		shipquartersPinboardBtnDownOver79.angle = -0.9999;
		shipquartersPinboardBtnDownOver79.visible = false;

		// shipquartersPinboardBtnUp80
		const shipquartersPinboardBtnUp80 = this.add.image(649.9, 97.4, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp80.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver80
		const shipquartersPinboardBtnDownOver80 = this.add.image(645.161, 97.2407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver80.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver80.scaleX = 1.03;
		shipquartersPinboardBtnDownOver80.scaleY = 1.03;
		shipquartersPinboardBtnDownOver80.angle = -0.9999;
		shipquartersPinboardBtnDownOver80.visible = false;

		// shipquartersPinboardBtnUp81
		const shipquartersPinboardBtnUp81 = this.add.image(652.2, 100.4, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp81.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver81
		const shipquartersPinboardBtnDownOver81 = this.add.image(647.6223, 100.2858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver81.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver81.scaleX = 1.03;
		shipquartersPinboardBtnDownOver81.scaleY = 1.03;
		shipquartersPinboardBtnDownOver81.angle = -0.9999;
		shipquartersPinboardBtnDownOver81.visible = false;

		// shipquartersPinboardBtnUp82
		const shipquartersPinboardBtnUp82 = this.add.image(745.7, 131, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp82.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver82
		const shipquartersPinboardBtnDownOver82 = this.add.image(744.461, 130.1407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver82.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver82.scaleX = 1.03;
		shipquartersPinboardBtnDownOver82.scaleY = 1.03;
		shipquartersPinboardBtnDownOver82.angle = -0.9999;
		shipquartersPinboardBtnDownOver82.visible = false;

		// shipquartersPinboardBtnUp83
		const shipquartersPinboardBtnUp83 = this.add.image(748, 134, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp83.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver83
		const shipquartersPinboardBtnDownOver83 = this.add.image(746.9223, 133.1858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver83.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver83.scaleX = 1.03;
		shipquartersPinboardBtnDownOver83.scaleY = 1.03;
		shipquartersPinboardBtnDownOver83.angle = -0.9999;
		shipquartersPinboardBtnDownOver83.visible = false;

		// shipquartersPinboardBtnUp84
		const shipquartersPinboardBtnUp84 = this.add.image(825.3, 127.3, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp84.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver84
		const shipquartersPinboardBtnDownOver84 = this.add.image(826.261, 124.8407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver84.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver84.scaleX = 1.03;
		shipquartersPinboardBtnDownOver84.scaleY = 1.03;
		shipquartersPinboardBtnDownOver84.angle = -0.9999;
		shipquartersPinboardBtnDownOver84.visible = false;

		// shipquartersPinboardBtnUp85
		const shipquartersPinboardBtnUp85 = this.add.image(827.6, 130.3, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp85.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver85
		const shipquartersPinboardBtnDownOver85 = this.add.image(828.7223, 127.8858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver85.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver85.scaleX = 1.03;
		shipquartersPinboardBtnDownOver85.scaleY = 1.03;
		shipquartersPinboardBtnDownOver85.angle = -0.9999;
		shipquartersPinboardBtnDownOver85.visible = false;

		// shipquartersPinboardBtnUp86
		const shipquartersPinboardBtnUp86 = this.add.image(882.9, 91.9, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp86.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver86
		const shipquartersPinboardBtnDownOver86 = this.add.image(885.061, 87.4407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver86.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver86.scaleX = 1.03;
		shipquartersPinboardBtnDownOver86.scaleY = 1.03;
		shipquartersPinboardBtnDownOver86.angle = -0.9999;
		shipquartersPinboardBtnDownOver86.visible = false;

		// shipquartersPinboardBtnUp87
		const shipquartersPinboardBtnUp87 = this.add.image(885.2, 94.9, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp87.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver87
		const shipquartersPinboardBtnDownOver87 = this.add.image(887.5223, 90.4858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver87.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver87.scaleX = 1.03;
		shipquartersPinboardBtnDownOver87.scaleY = 1.03;
		shipquartersPinboardBtnDownOver87.angle = -0.9999;
		shipquartersPinboardBtnDownOver87.visible = false;

		// shipquartersPinboardBtnUp88
		const shipquartersPinboardBtnUp88 = this.add.image(894.2, 105, "shipquarters", "Shape_98");
		shipquartersPinboardBtnUp88.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver88
		const shipquartersPinboardBtnDownOver88 = this.add.image(896.861, 100.7407, "shipquarters", "Shape_98");
		shipquartersPinboardBtnDownOver88.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver88.scaleX = 1.03;
		shipquartersPinboardBtnDownOver88.scaleY = 1.03;
		shipquartersPinboardBtnDownOver88.angle = -0.9999;
		shipquartersPinboardBtnDownOver88.visible = false;

		// shipquartersPinboardBtnUp89
		const shipquartersPinboardBtnUp89 = this.add.image(896.5, 108, "shipquarters", "Shape_12");
		shipquartersPinboardBtnUp89.setOrigin(0, 0);

		// shipquartersPinboardBtnDownOver89
		const shipquartersPinboardBtnDownOver89 = this.add.image(899.3223, 103.7858, "shipquarters", "Shape_12");
		shipquartersPinboardBtnDownOver89.setOrigin(0, 0);
		shipquartersPinboardBtnDownOver89.scaleX = 1.03;
		shipquartersPinboardBtnDownOver89.scaleY = 1.03;
		shipquartersPinboardBtnDownOver89.angle = -0.9999;
		shipquartersPinboardBtnDownOver89.visible = false;

		// shipquartersBackground143
		const shipquartersBackground143 = this.add.image(1292.5, 130.9, "shipquarters", "Shape_143");
		shipquartersBackground143.setOrigin(0, 0);

		// shipquartersBackground144
		const shipquartersBackground144 = this.add.image(1322.5, 40.1, "shipquarters", "Shape_144");
		shipquartersBackground144.setOrigin(0, 0);

		// shipquartersBackground192_5
		const shipquartersBackground192_5 = this.add.image(1462.3, 45.1, "shipquarters", "Shape_19");
		shipquartersBackground192_5.setOrigin(0, 0);

		// shipquartersBackground193_1
		const shipquartersBackground193_1 = this.add.image(1327.3, 83.6, "shipquarters", "Shape_19");
		shipquartersBackground193_1.setOrigin(0, 0);

		// shipquartersBackground194
		const shipquartersBackground194 = this.add.image(1463.3, 277.6, "shipquarters", "Shape_19");
		shipquartersBackground194.setOrigin(0, 0);

		// shipquartersBackground1370
		const shipquartersBackground1370 = this.add.image(1449.8, 48.6, "shipquarters", "Shape_13");
		shipquartersBackground1370.setOrigin(0, 0);

		// shipquartersBackground1371
		const shipquartersBackground1371 = this.add.image(1324.8, 93.1, "shipquarters", "Shape_13");
		shipquartersBackground1371.setOrigin(0, 0);

		// shipquartersBackground1372
		const shipquartersBackground1372 = this.add.image(1455.8, 278.1, "shipquarters", "Shape_13");
		shipquartersBackground1372.setOrigin(0, 0);

		// shipquartersBackground1373
		const shipquartersBackground1373 = this.add.image(1465.3, 268.1, "shipquarters", "Shape_13");
		shipquartersBackground1373.setOrigin(0, 0);

		// shipquartersBackground1374
		const shipquartersBackground1374 = this.add.image(1468.3, 59.1, "shipquarters", "Shape_13");
		shipquartersBackground1374.setOrigin(0, 0);

		// shipquartersBackground145
		const shipquartersBackground145 = this.add.image(1434.5, 140.4, "shipquarters", "Shape_145");
		shipquartersBackground145.setOrigin(0, 0);

		// shipquartersBackground146
		const shipquartersBackground146 = this.add.image(289, 269.1, "shipquarters", "Shape_146");
		shipquartersBackground146.setOrigin(0, 0);

		// shipquartersBackground12109
		const shipquartersBackground12109 = this.add.image(302.8, 284.1, "shipquarters", "Shape_12");
		shipquartersBackground12109.setOrigin(0, 0);

		// shipquartersBackground12110
		const shipquartersBackground12110 = this.add.image(306.8, 289.6, "shipquarters", "Shape_12");
		shipquartersBackground12110.setOrigin(0, 0);

		// shipquartersBackground12111
		const shipquartersBackground12111 = this.add.image(310.3, 281.6, "shipquarters", "Shape_12");
		shipquartersBackground12111.setOrigin(0, 0);

		// shipquartersBackground12112
		const shipquartersBackground12112 = this.add.image(320.3, 281.6, "shipquarters", "Shape_12");
		shipquartersBackground12112.setOrigin(0, 0);

		// shipquartersBackground12113
		const shipquartersBackground12113 = this.add.image(315.3, 291.6, "shipquarters", "Shape_12");
		shipquartersBackground12113.setOrigin(0, 0);

		// shipquartersBackground12114
		const shipquartersBackground12114 = this.add.image(306.3, 297.1, "shipquarters", "Shape_12");
		shipquartersBackground12114.setOrigin(0, 0);

		// shipquartersBackground12115
		const shipquartersBackground12115 = this.add.image(506.8, 301.6, "shipquarters", "Shape_12");
		shipquartersBackground12115.setOrigin(0, 0);

		// shipquartersBackground12116
		const shipquartersBackground12116 = this.add.image(510.8, 306.6, "shipquarters", "Shape_12");
		shipquartersBackground12116.setOrigin(0, 0);

		// shipquartersBackground12117
		const shipquartersBackground12117 = this.add.image(504.8, 317.6, "shipquarters", "Shape_12");
		shipquartersBackground12117.setOrigin(0, 0);

		// shipquartersBackground147
		const shipquartersBackground147 = this.add.image(322.2, 257, "shipquarters", "Shape_147");
		shipquartersBackground147.setOrigin(0, 0);

		// shipquartersBackground422
		const shipquartersBackground422 = this.add.image(18.6129, 197.15, "shipquarters", "Shape_42");
		shipquartersBackground422.setOrigin(0, 0);
		shipquartersBackground422.scaleX = 1.25;
		shipquartersBackground422.scaleY = 1.2;
		shipquartersBackground422.angle = -3.0005;

		// shipquartersBackground153
		const shipquartersBackground153 = this.add.image(52.3, 57.3, "shipquarters", "DefineSprite_153");
		shipquartersBackground153.setOrigin(0, 0);

		// shipquartersBackground154
		const shipquartersBackground154 = this.add.image(1502.2436, 289.5612, "shipquarters", "Shape_154");
		shipquartersBackground154.setOrigin(0, 0);
		shipquartersBackground154.angle = -15;

		// shipquartersBackground1542
		const shipquartersBackground1542 = this.add.image(1331.4209, 233.1001, "shipquarters", "Shape_154");
		shipquartersBackground1542.setOrigin(0, 0);
		shipquartersBackground1542.scaleX = -0.9989;
		shipquartersBackground1542.scaleY = 0.9989;
		shipquartersBackground1542.angle = 21.3193;

		// shipquartersBackground1543
		const shipquartersBackground1543 = this.add.image(1160.081, 213.7372, "shipquarters", "Shape_154");
		shipquartersBackground1543.setOrigin(0, 0);
		shipquartersBackground1543.scaleX = 0.999;
		shipquartersBackground1543.scaleY = 0.999;
		shipquartersBackground1543.angle = -25.0009;

		// shipquartersBackground1544
		const shipquartersBackground1544 = this.add.image(946.3711, 255.2655, "shipquarters", "Shape_154");
		shipquartersBackground1544.setOrigin(0, 0);
		shipquartersBackground1544.scaleX = 0.9988;
		shipquartersBackground1544.scaleY = 0.9988;
		shipquartersBackground1544.angle = -22.2874;

		// shipquartersBackground155
		const shipquartersBackground155 = this.add.image(1010.5, 232.2, "shipquarters", "Shape_155");
		shipquartersBackground155.setOrigin(0, 0);

		// shipquartersBackground12118
		const shipquartersBackground12118 = this.add.image(1042.8, 235.9, "shipquarters", "Shape_12");
		shipquartersBackground12118.setOrigin(0, 0);

		// shipquartersBackground156
		const shipquartersBackground156 = this.add.image(1011.6, 254.8, "shipquarters", "Shape_156");
		shipquartersBackground156.setOrigin(0, 0);

		// shipquartersBackground157
		const shipquartersBackground157 = this.add.image(873.7, 208.2, "shipquarters", "Shape_157");
		shipquartersBackground157.setOrigin(0, 0);

		// shipquartersBackground158
		const shipquartersBackground158 = this.add.image(889.7722, 308.4349, "shipquarters", "Shape_158");
		shipquartersBackground158.setOrigin(0, 0);
		shipquartersBackground158.scaleX = 0.999;
		shipquartersBackground158.scaleY = 0.999;
		shipquartersBackground158.angle = -4.9999;

		// shipquartersBackground1375
		const shipquartersBackground1375 = this.add.image(892.5364, 310.2012, "shipquarters", "Shape_13");
		shipquartersBackground1375.setOrigin(0, 0);
		shipquartersBackground1375.scaleX = 0.999;
		shipquartersBackground1375.scaleY = 0.999;
		shipquartersBackground1375.angle = -4.9999;

		// shipquartersBackground1582
		const shipquartersBackground1582 = this.add.image(1251.7103, 259.469, "shipquarters", "Shape_158");
		shipquartersBackground1582.setOrigin(0, 0);
		shipquartersBackground1582.angle = 14.9994;

		// shipquartersBackground1376
		const shipquartersBackground1376 = this.add.image(1253.6926, 261.9988, "shipquarters", "Shape_13");
		shipquartersBackground1376.setOrigin(0, 0);
		shipquartersBackground1376.angle = 14.9994;

		// shipquartersBackground1583
		const shipquartersBackground1583 = this.add.image(1449.9381, 321.6302, "shipquarters", "Shape_158");
		shipquartersBackground1583.setOrigin(0, 0);
		shipquartersBackground1583.scaleX = 0.999;
		shipquartersBackground1583.scaleY = 0.999;
		shipquartersBackground1583.angle = -8.0011;

		// shipquartersBackground1377
		const shipquartersBackground1377 = this.add.image(1452.7455, 323.2274, "shipquarters", "Shape_13");
		shipquartersBackground1377.setOrigin(0, 0);
		shipquartersBackground1377.scaleX = 0.999;
		shipquartersBackground1377.scaleY = 0.999;
		shipquartersBackground1377.angle = -8.0011;

		// shipquartersBackground1545
		const shipquartersBackground1545 = this.add.image(1230.4174, 207.1925, "shipquarters", "Shape_154");
		shipquartersBackground1545.setOrigin(0, 0);
		shipquartersBackground1545.scaleX = 0.997;
		shipquartersBackground1545.scaleY = 0.997;
		shipquartersBackground1545.angle = 8.0006;

		// shipquartersBackground1546
		const shipquartersBackground1546 = this.add.image(1440.5, 283.5, "shipquarters", "Shape_154");
		shipquartersBackground1546.setOrigin(0, 0);

		// shipquartersBackground1547
		const shipquartersBackground1547 = this.add.image(1303.7528, 268.569, "shipquarters", "Shape_154");
		shipquartersBackground1547.setOrigin(0, 0);
		shipquartersBackground1547.scaleX = 0.999;
		shipquartersBackground1547.scaleY = 0.999;
		shipquartersBackground1547.angle = -15.0004;

		// shipquartersBackground159
		const shipquartersBackground159 = this.add.image(953.5, 208.6, "shipquarters", "Shape_159");
		shipquartersBackground159.setOrigin(0, 0);

		// shipquartersBackground166
		const shipquartersBackground166 = this.add.image(512.3, 179.1, "shipquarters", "DefineSprite_166");
		shipquartersBackground166.setOrigin(0, 0);

		// shipquartersBackground167
		const shipquartersBackground167 = this.add.image(594.9, 279.3, "shipquarters", "Shape_167");
		shipquartersBackground167.setOrigin(0, 0);

		// shipquartersBackground168
		const shipquartersBackground168 = this.add.image(687.8, 288.8, "shipquarters", "Shape_168");
		shipquartersBackground168.setOrigin(0, 0);

		// shipquartersBackground169
		const shipquartersBackground169 = this.add.image(734.9, 230.8, "shipquarters", "Shape_169");
		shipquartersBackground169.setOrigin(0, 0);

		// shipquartersBackground170
		const shipquartersBackground170 = this.add.image(749.3, 295.9, "shipquarters", "Shape_170");
		shipquartersBackground170.setOrigin(0, 0);

		// shipquartersBackground171
		const shipquartersBackground171 = this.add.image(905.1, 269.8, "shipquarters", "Shape_171");
		shipquartersBackground171.setOrigin(0, 0);

		// shipquartersBackground12119
		const shipquartersBackground12119 = this.add.image(929.8, 287.1, "shipquarters", "Shape_12");
		shipquartersBackground12119.setOrigin(0, 0);

		// shipquartersBackground12120
		const shipquartersBackground12120 = this.add.image(937.3, 285.1, "shipquarters", "Shape_12");
		shipquartersBackground12120.setOrigin(0, 0);

		// shipquartersBackground12121
		const shipquartersBackground12121 = this.add.image(954.3, 303.6, "shipquarters", "Shape_12");
		shipquartersBackground12121.setOrigin(0, 0);

		// shipquartersBackground12122
		const shipquartersBackground12122 = this.add.image(982.8, 304.6, "shipquarters", "Shape_12");
		shipquartersBackground12122.setOrigin(0, 0);

		// shipquartersBackground172
		const shipquartersBackground172 = this.add.image(1034.6, 263.6, "shipquarters", "Shape_172");
		shipquartersBackground172.setOrigin(0, 0);

		// shipquartersBackground173
		const shipquartersBackground173 = this.add.image(1068.3113, 288.3701, "shipquarters", "Shape_173");
		shipquartersBackground173.setOrigin(0, 0);
		shipquartersBackground173.scaleX = 0.75;
		shipquartersBackground173.scaleY = 0.75;
		shipquartersBackground173.angle = 23.4994;

		// shipquartersBackground174
		const shipquartersBackground174 = this.add.image(1097.1, 233, "shipquarters", "Shape_174");
		shipquartersBackground174.setOrigin(0, 0);

		// shipquartersBackground1732
		const shipquartersBackground1732 = this.add.image(1128.3, 276.3, "shipquarters", "Shape_173");
		shipquartersBackground1732.setOrigin(0, 0);

		// shipquartersBackground175
		const shipquartersBackground175 = this.add.image(1026.7, 301, "shipquarters", "Shape_175");
		shipquartersBackground175.setOrigin(0, 0);

		// shipquartersBackground1584
		const shipquartersBackground1584 = this.add.image(1094.8941, 316.6001, "shipquarters", "Shape_158");
		shipquartersBackground1584.setOrigin(0, 0);
		shipquartersBackground1584.scaleX = 0.999;
		shipquartersBackground1584.scaleY = 0.999;
		shipquartersBackground1584.angle = -9.9996;

		// shipquartersBackground1378
		const shipquartersBackground1378 = this.add.image(1097.7887, 318.114, "shipquarters", "Shape_13");
		shipquartersBackground1378.setOrigin(0, 0);
		shipquartersBackground1378.scaleX = 0.999;
		shipquartersBackground1378.scaleY = 0.999;
		shipquartersBackground1378.angle = -9.9996;

		// shipquartersBackground1548
		const shipquartersBackground1548 = this.add.image(1042.699, 292.0603, "shipquarters", "Shape_154");
		shipquartersBackground1548.setOrigin(0, 0);
		shipquartersBackground1548.scaleX = -0.9964;
		shipquartersBackground1548.scaleY = 0.9964;
		shipquartersBackground1548.angle = -9.5365;

		// shipquartersBackground1549
		const shipquartersBackground1549 = this.add.image(1151.5064, 309.3781, "shipquarters", "Shape_154");
		shipquartersBackground1549.setOrigin(0, 0);
		shipquartersBackground1549.scaleX = 0.999;
		shipquartersBackground1549.scaleY = 0.999;
		shipquartersBackground1549.angle = 18.5551;

		// shipquartersBackground282
		const shipquartersBackground282 = this.add.image(1064.4, 333.3, "shipquarters", "Shape_28");
		shipquartersBackground282.setOrigin(0, 0);

		// shipquartersBackground283
		const shipquartersBackground283 = this.add.image(1086.5352, 332.2404, "shipquarters", "Shape_28");
		shipquartersBackground283.setOrigin(0, 0);
		shipquartersBackground283.angle = -29.9999;

		// shipquartersBackground176
		const shipquartersBackground176 = this.add.image(1255.7, 226.3, "shipquarters", "Shape_176");
		shipquartersBackground176.setOrigin(0, 0);

		// shipquartersBackground1379
		const shipquartersBackground1379 = this.add.image(1269.6, 258.4, "shipquarters", "Shape_13");
		shipquartersBackground1379.setOrigin(0, 0);

		// shipquartersBackground177
		const shipquartersBackground177 = this.add.image(1284, 219.8, "shipquarters", "Shape_177");
		shipquartersBackground177.setOrigin(0, 0);

		// shipquartersBackground178
		const shipquartersBackground178 = this.add.image(1386.5, 271.5, "shipquarters", "Shape_178");
		shipquartersBackground178.setOrigin(0, 0);

		// shipquartersBackground1782
		const shipquartersBackground1782 = this.add.image(1359.9, 263.6, "shipquarters", "Shape_178");
		shipquartersBackground1782.setOrigin(0, 0);

		// shipquartersBackground1783
		const shipquartersBackground1783 = this.add.image(1349.9, 293.6, "shipquarters", "Shape_178");
		shipquartersBackground1783.setOrigin(0, 0);

		// shipquartersBackground1784
		const shipquartersBackground1784 = this.add.image(1376.4, 301.4, "shipquarters", "Shape_178");
		shipquartersBackground1784.setOrigin(0, 0);

		// shipquartersBackground179
		const shipquartersBackground179 = this.add.image(1182, 38.6, "shipquarters", "Shape_179");
		shipquartersBackground179.setOrigin(0, 0);

		// shipquartersBackground180
		const shipquartersBackground180 = this.add.image(1180.7, 14.6, "shipquarters", "Shape_180");
		shipquartersBackground180.setOrigin(0, 0);

		// shipquartersBackground1802
		const shipquartersBackground1802 = this.add.image(1180.7, 36.6, "shipquarters", "Shape_180");
		shipquartersBackground1802.setOrigin(0, 0);

		// shipquartersBackground181
		const shipquartersBackground181 = this.add.image(1185.2, 26, "shipquarters", "Shape_181");
		shipquartersBackground181.setOrigin(0, 0);

		// shipquartersBackground1803
		const shipquartersBackground1803 = this.add.image(1180.7, -7.4, "shipquarters", "Shape_180");
		shipquartersBackground1803.setOrigin(0, 0);

		// shipquartersBackground1812
		const shipquartersBackground1812 = this.add.image(1185.2, 4, "shipquarters", "Shape_181");
		shipquartersBackground1812.setOrigin(0, 0);

		// shipquartersBackground1813
		const shipquartersBackground1813 = this.add.image(1185.2, 46.2, "shipquarters", "Shape_181");
		shipquartersBackground1813.setOrigin(0, 0);

		// shipquartersBackground1814
		const shipquartersBackground1814 = this.add.image(1185.2, -18, "shipquarters", "Shape_181");
		shipquartersBackground1814.setOrigin(0, 0);

		// shipquartersBackground182
		const shipquartersBackground182 = this.add.image(1135.9, 56.6, "shipquarters", "Shape_182");
		shipquartersBackground182.setOrigin(0, 0);

		// shipquartersBackground183
		const shipquartersBackground183 = this.add.image(1154.2, 55.5, "shipquarters", "Shape_183");
		shipquartersBackground183.setOrigin(0, 0);

		// shipquartersBackground1832
		const shipquartersBackground1832 = this.add.image(1225.6, 55.5, "shipquarters", "Shape_183");
		shipquartersBackground1832.setOrigin(0, 0);
		shipquartersBackground1832.scaleX = -1;

		// shipquartersBackground184
		const shipquartersBackground184 = this.add.image(1189.5, 54.8, "shipquarters", "Shape_184");
		shipquartersBackground184.setOrigin(0, 0);

		// shipquartersBackground1842
		const shipquartersBackground1842 = this.add.image(1188.9, 54.8, "shipquarters", "Shape_184");
		shipquartersBackground1842.setOrigin(0, 0);
		shipquartersBackground1842.scaleX = -1;

		// shipquartersBackground185
		const shipquartersBackground185 = this.add.image(1198.3, 74.8, "shipquarters", "Shape_185");
		shipquartersBackground185.setOrigin(0, 0);

		// shipquartersBackground12123
		const shipquartersBackground12123 = this.add.image(1201, 77.4, "shipquarters", "Shape_12");
		shipquartersBackground12123.setOrigin(0, 0);

		// shipquartersBackground1852
		const shipquartersBackground1852 = this.add.image(1169.7, 75, "shipquarters", "Shape_185");
		shipquartersBackground1852.setOrigin(0, 0);

		// shipquartersBackground12124
		const shipquartersBackground12124 = this.add.image(1172.4, 77.6, "shipquarters", "Shape_12");
		shipquartersBackground12124.setOrigin(0, 0);

		// shipquartersBackground1853
		const shipquartersBackground1853 = this.add.image(1212.5, 78.7, "shipquarters", "Shape_185");
		shipquartersBackground1853.setOrigin(0, 0);

		// shipquartersBackground12125
		const shipquartersBackground12125 = this.add.image(1215.2, 81.3, "shipquarters", "Shape_12");
		shipquartersBackground12125.setOrigin(0, 0);

		// shipquartersBackground1854
		const shipquartersBackground1854 = this.add.image(1156.7, 78.7, "shipquarters", "Shape_185");
		shipquartersBackground1854.setOrigin(0, 0);

		// shipquartersBackground12126
		const shipquartersBackground12126 = this.add.image(1159.4, 81.3, "shipquarters", "Shape_12");
		shipquartersBackground12126.setOrigin(0, 0);

		// shipquartersBackground186
		const shipquartersBackground186 = this.add.image(1116.1, 99, "shipquarters", "Shape_186");
		shipquartersBackground186.setOrigin(0, 0);

		// shipquartersBackground187
		const shipquartersBackground187 = this.add.image(1241.5, 137.4, "shipquarters", "Shape_187");
		shipquartersBackground187.setOrigin(0, 0);

		// shipquartersBackground1872
		const shipquartersBackground1872 = this.add.image(1205.8978, 123.6061, "shipquarters", "Shape_187");
		shipquartersBackground1872.setOrigin(0, 0);
		shipquartersBackground1872.scaleX = 0.9998;
		shipquartersBackground1872.scaleY = 0.9998;
		shipquartersBackground1872.angle = 2.7607;

		// shipquartersBackground1873
		const shipquartersBackground1873 = this.add.image(1145.0145, 123.4189, "shipquarters", "Shape_187");
		shipquartersBackground1873.setOrigin(0, 0);
		shipquartersBackground1873.scaleX = 0.9989;
		shipquartersBackground1873.scaleY = 0.9989;
		shipquartersBackground1873.angle = -0.0341;

		// shipquartersBackground1874
		const shipquartersBackground1874 = this.add.image(1107.1137, 138.2955, "shipquarters", "Shape_187");
		shipquartersBackground1874.setOrigin(0, 0);
		shipquartersBackground1874.scaleX = 0.9998;
		shipquartersBackground1874.scaleY = 0.9998;
		shipquartersBackground1874.angle = -3.0321;

		// shipquartersBackground188
		const shipquartersBackground188 = this.add.image(1157.9, 171.1, "shipquarters", "Shape_188");
		shipquartersBackground188.setOrigin(0, 0);

		// shipquartersBackground12127
		const shipquartersBackground12127 = this.add.image(1164.6998, 181.8999, "shipquarters", "Shape_12");
		shipquartersBackground12127.setOrigin(0, 0);
		shipquartersBackground12127.angle = 89.993;

		// shipquartersBackground1882
		const shipquartersBackground1882 = this.add.image(1207.4, 171.6, "shipquarters", "Shape_188");
		shipquartersBackground1882.setOrigin(0, 0);

		// shipquartersBackground12128
		const shipquartersBackground12128 = this.add.image(1214.1998, 182.3999, "shipquarters", "Shape_12");
		shipquartersBackground12128.setOrigin(0, 0);
		shipquartersBackground12128.angle = 89.993;

		// shipquartersBackground189
		const shipquartersBackground189 = this.add.image(1135.9, 140.1, "shipquarters", "Shape_189");
		shipquartersBackground189.setOrigin(0, 0);

		// shipquartersBackground190
		const shipquartersBackground190 = this.add.image(1234.5, 148.1, "shipquarters", "Shape_190");
		shipquartersBackground190.setOrigin(0, 0);

		// shipquartersBackground191
		const shipquartersBackground191 = this.add.image(1203, 135.1, "shipquarters", "Shape_191");
		shipquartersBackground191.setOrigin(0, 0);

		// shipquartersBackground1902
		const shipquartersBackground1902 = this.add.image(1147.5, 148.1, "shipquarters", "Shape_190");
		shipquartersBackground1902.setOrigin(0, 0);
		shipquartersBackground1902.scaleX = -1;

		// shipquartersBackground1912
		const shipquartersBackground1912 = this.add.image(1179.5, 134.6, "shipquarters", "Shape_191");
		shipquartersBackground1912.setOrigin(0, 0);
		shipquartersBackground1912.scaleX = -1;

		// shipquartersBackground192
		const shipquartersBackground192 = this.add.image(1253.5, 159, "shipquarters", "Shape_192");
		shipquartersBackground192.setOrigin(0, 0);

		// shipquartersBackground12129
		const shipquartersBackground12129 = this.add.image(1255.9, 161.7, "shipquarters", "Shape_12");
		shipquartersBackground12129.setOrigin(0, 0);

		// shipquartersBackground1922
		const shipquartersBackground1922 = this.add.image(1217.5, 144.5, "shipquarters", "Shape_192");
		shipquartersBackground1922.setOrigin(0, 0);

		// shipquartersBackground12130
		const shipquartersBackground12130 = this.add.image(1219.9, 147.2, "shipquarters", "Shape_12");
		shipquartersBackground12130.setOrigin(0, 0);

		// shipquartersBackground1923
		const shipquartersBackground1923 = this.add.image(1153, 143.5, "shipquarters", "Shape_192");
		shipquartersBackground1923.setOrigin(0, 0);

		// shipquartersBackground12131
		const shipquartersBackground12131 = this.add.image(1155.4, 146.2, "shipquarters", "Shape_12");
		shipquartersBackground12131.setOrigin(0, 0);

		// shipquartersBackground1924
		const shipquartersBackground1924 = this.add.image(1116.5, 158, "shipquarters", "Shape_192");
		shipquartersBackground1924.setOrigin(0, 0);

		// shipquartersBackground12132
		const shipquartersBackground12132 = this.add.image(1118.9, 160.7, "shipquarters", "Shape_12");
		shipquartersBackground12132.setOrigin(0, 0);

		// shipquartersBackground1883
		const shipquartersBackground1883 = this.add.image(1252.9, 166.6, "shipquarters", "Shape_188");
		shipquartersBackground1883.setOrigin(0, 0);

		// shipquartersBackground12133
		const shipquartersBackground12133 = this.add.image(1259.6998, 177.3999, "shipquarters", "Shape_12");
		shipquartersBackground12133.setOrigin(0, 0);
		shipquartersBackground12133.angle = 89.993;

		// shipquartersBackground1884
		const shipquartersBackground1884 = this.add.image(1216.4, 152.1, "shipquarters", "Shape_188");
		shipquartersBackground1884.setOrigin(0, 0);

		// shipquartersBackground12134
		const shipquartersBackground12134 = this.add.image(1223.1998, 162.8999, "shipquarters", "Shape_12");
		shipquartersBackground12134.setOrigin(0, 0);
		shipquartersBackground12134.angle = 89.993;

		// shipquartersBackground1885
		const shipquartersBackground1885 = this.add.image(1152.4, 151.6, "shipquarters", "Shape_188");
		shipquartersBackground1885.setOrigin(0, 0);

		// shipquartersBackground12135
		const shipquartersBackground12135 = this.add.image(1159.1998, 162.3999, "shipquarters", "Shape_12");
		shipquartersBackground12135.setOrigin(0, 0);
		shipquartersBackground12135.angle = 89.993;

		// shipquartersBackground1886
		const shipquartersBackground1886 = this.add.image(1115.9, 165.6, "shipquarters", "Shape_188");
		shipquartersBackground1886.setOrigin(0, 0);

		// shipquartersBackground12136
		const shipquartersBackground12136 = this.add.image(1122.6998, 176.3999, "shipquarters", "Shape_12");
		shipquartersBackground12136.setOrigin(0, 0);
		shipquartersBackground12136.angle = 89.993;

		// shipquartersBackground193
		const shipquartersBackground193 = this.add.image(1182.9, 184.1, "shipquarters", "Shape_193");
		shipquartersBackground193.setOrigin(0, 0);

		// shipquartersBackground1925
		const shipquartersBackground1925 = this.add.image(1184, 187.1, "shipquarters", "Shape_192");
		shipquartersBackground1925.setOrigin(0, 0);

		// shipquartersBackground12137
		const shipquartersBackground12137 = this.add.image(1186.4, 189.8, "shipquarters", "Shape_12");
		shipquartersBackground12137.setOrigin(0, 0);

		// shipquartersBackground12138
		const shipquartersBackground12138 = this.add.image(1186.7, 203.5, "shipquarters", "Shape_12");
		shipquartersBackground12138.setOrigin(0, 0);

		// shipquartersBackground201
		const shipquartersBackground201 = this.add.sprite(1264.4, 91.9, "shipquarters", "DefineSprite_201/DefineSprite_201_0001");
		shipquartersBackground201.setOrigin(0, 0);
		shipquartersBackground201.scaleX = -1;

		// shipquartersBackground202
		const shipquartersBackground202 = this.add.sprite(1129.9, 98.9, "shipquarters", "DefineSprite_202/DefineSprite_202_0001");
		shipquartersBackground202.setOrigin(0, 0);
		shipquartersBackground202.scaleX = -1;

		// shipquartersBackground203
		const shipquartersBackground203 = this.add.image(1469.7, -43.4, "shipquarters", "Shape_203");
		shipquartersBackground203.setOrigin(0, 0);

		// shipquartersBackground12139
		const shipquartersBackground12139 = this.add.image(1517.8, 222.1, "shipquarters", "Shape_12");
		shipquartersBackground12139.setOrigin(0, 0);

		// shipquartersBackground12140
		const shipquartersBackground12140 = this.add.image(1524.3, 222.6, "shipquarters", "Shape_12");
		shipquartersBackground12140.setOrigin(0, 0);

		// shipquartersBackground12141
		const shipquartersBackground12141 = this.add.image(1521.8, 227.1, "shipquarters", "Shape_12");
		shipquartersBackground12141.setOrigin(0, 0);

		// shipquartersBackground204
		const shipquartersBackground204 = this.add.image(516, 435.1, "shipquarters", "Shape_204");
		shipquartersBackground204.setOrigin(0, 0);

		// shipquartersBackground12142
		const shipquartersBackground12142 = this.add.image(670.3, 523.5, "shipquarters", "Shape_12");
		shipquartersBackground12142.setOrigin(0, 0);

		// shipquartersBackground12143
		const shipquartersBackground12143 = this.add.image(670.8, 530, "shipquarters", "Shape_12");
		shipquartersBackground12143.setOrigin(0, 0);

		// shipquartersBackground12144
		const shipquartersBackground12144 = this.add.image(670.8, 540.5, "shipquarters", "Shape_12");
		shipquartersBackground12144.setOrigin(0, 0);

		// shipquartersBackground12145
		const shipquartersBackground12145 = this.add.image(671.3, 545.5, "shipquarters", "Shape_12");
		shipquartersBackground12145.setOrigin(0, 0);

		// shipquarters207
		const shipquarters207 = this.add.image(-3, 80.3, "shipquarters", "DefineSprite_207");
		shipquarters207.setOrigin(0, 0);
		shipquarters207.setDepth(241026);

		// shipquarters212
		const shipquarters212 = this.add.image(1169.9, 239.6, "shipquarters", "DefineSprite_212");
		shipquarters212.setOrigin(0, 0);
		shipquarters212.setDepth(200652);

		// shipquarters214
		const shipquarters214 = this.add.image(1408.9, 325.9, "shipquarters", "DefineSprite_214");
		shipquarters214.setOrigin(0, 0);
		shipquarters214.setDepth(222733);

		// shipquarters216
		const shipquarters216 = this.add.image(1408.7, 436.2, "shipquarters", "DefineSprite_216");
		shipquarters216.setOrigin(0, 0);
		shipquarters216.setDepth(268733);

		// shipquarters218
		const shipquarters218 = this.add.image(902.4, 297.8, "shipquarters", "DefineSprite_218");
		shipquarters218.setOrigin(0, 0);
		shipquarters218.setDepth(164485);

		// shipquarters221
		const shipquarters221 = this.add.image(536.1, 390.3, "shipquarters", "DefineSprite_221");
		shipquarters221.setOrigin(0, 0);
		shipquarters221.setDepth(199389);

		// shipquarters223
		const shipquarters223 = this.add.image(594.6, 424.8, "shipquarters", "DefineSprite_223");
		shipquarters223.setOrigin(0, 0);
		shipquarters223.setDepth(216388);

		// shipquarters225
		const shipquarters225 = this.add.image(677.5, 441.8, "shipquarters", "DefineSprite_225");
		shipquarters225.setOrigin(0, 0);
		shipquarters225.setDepth(225387);

		// shipquarters231
		const shipquarters231 = this.add.image(237.4, 371, "shipquarters", "DefineSprite_231");
		shipquarters231.setOrigin(0, 0);
		shipquarters231.setDepth(207224);

		// shipquarters242
		const shipquarters242 = this.add.image(-11.5, 442.1, "shipquarters", "DefineSprite_242");
		shipquarters242.setOrigin(0, 0);
		shipquarters242.setDepth(302081);

		// shipquarters249
		const shipquarters249 = this.add.image(824.1, 375.4, "shipquarters", "DefineSprite_249");
		shipquarters249.setOrigin(0, 0);
		shipquarters249.setDepth(213526);

		// shipquarters260
		const shipquarters260 = this.add.image(1156.4, 434.7, "shipquarters", "DefineSprite_260");
		shipquarters260.setOrigin(0, 0);
		shipquarters260.setDepth(308670);

		// shipquarters263
		const shipquarters263 = this.add.image(1390.2, 622.9, "shipquarters", "DefineSprite_263");
		shipquarters263.setOrigin(0, 0);
		shipquarters263.setDepth(344712);

		// shipquarters265
		const shipquarters265 = this.add.image(1406.5, 652.5, "shipquarters", "DefineSprite_265");
		shipquarters265.setOrigin(0, 0);
		shipquarters265.setDepth(359723);

		// shipquarters267
		const shipquarters267 = this.add.image(1432.8, 735.9, "shipquarters", "DefineSprite_267");
		shipquarters267.setOrigin(0, 0);
		shipquarters267.setDepth(378730);

		// shipquarters269
		const shipquarters269 = this.add.image(484.8, 371.2, "shipquarters", "DefineSprite_269");
		shipquarters269.setOrigin(0, 0);
		shipquarters269.setDepth(253383);

		// shipquarters271
		const shipquarters271 = this.add.image(196.3, 79.5, "shipquarters", "DefineSprite_271");
		shipquarters271.setOrigin(0, 0);
		shipquarters271.setDepth(179148);

		// shipquartersGameBtnUp
		const shipquartersGameBtnUp = this.add.image(403.4, 584.3, "shipquarters", "DefineSprite_273");
		shipquartersGameBtnUp.setOrigin(0, 0);
		shipquartersGameBtnUp.setDepth(179148);

		// shipquartersGameBtnDownOver
		const shipquartersGameBtnDownOver = this.add.image(396.71, 582.11, "shipquarters", "DefineSprite_273");
		shipquartersGameBtnDownOver.setOrigin(0, 0);
		shipquartersGameBtnDownOver.scaleX = 1.06;
		shipquartersGameBtnDownOver.scaleY = 1.06;
		shipquartersGameBtnDownOver.visible = false;
		shipquartersGameBtnDownOver.setDepth(179148);

		// shipquartersGameBtnDownOver2
		const shipquartersGameBtnDownOver2 = this.add.image(434.74, 589.54, "shipquarters", "DefineSprite_277");
		shipquartersGameBtnDownOver2.setOrigin(0, 0);
		shipquartersGameBtnDownOver2.scaleX = 1.06;
		shipquartersGameBtnDownOver2.scaleY = 1.06;
		shipquartersGameBtnDownOver2.visible = false;
		shipquartersGameBtnDownOver2.setDepth(179148);

		// shipquartersTable300
		const shipquartersTable300 = this.add.sprite(632.3055, 581.61, "shipquarters", "DefineSprite_281/DefineSprite_281_0001");
		shipquartersTable300.setOrigin(0, 0);
		shipquartersTable300.scaleX = -1.0025;
		shipquartersTable300.scaleY = 0.9729;
		shipquartersTable300.setDepth(300254);

		// shipquartersGameBtn
		const shipquartersGameBtn = this.add.image(407, 589, "shipquarters", "Shape_278");
		shipquartersGameBtn.setOrigin(0, 0);
		shipquartersGameBtn.alpha = 0.001;
		shipquartersGameBtn.setDepth(300254);

		// shipquartersGameBtn2Up
		const shipquartersGameBtn2Up = this.add.image(662.2, 621.6, "shipquarters", "DefineSprite_283");
		shipquartersGameBtn2Up.setOrigin(0, 0);
		shipquartersGameBtn2Up.setDepth(300254);

		// shipquartersGameBtn2DownOver
		const shipquartersGameBtn2DownOver = this.add.image(656.21, 616.11, "shipquarters", "DefineSprite_283");
		shipquartersGameBtn2DownOver.setOrigin(0, 0);
		shipquartersGameBtn2DownOver.scaleX = 1.06;
		shipquartersGameBtn2DownOver.scaleY = 1.06;
		shipquartersGameBtn2DownOver.visible = false;
		shipquartersGameBtn2DownOver.setDepth(300254);

		// shipquartersGameBtn2DownOver2
		const shipquartersGameBtn2DownOver2 = this.add.image(677.24, 622.54, "shipquarters", "DefineSprite_284");
		shipquartersGameBtn2DownOver2.setOrigin(0, 0);
		shipquartersGameBtn2DownOver2.scaleX = 1.06;
		shipquartersGameBtn2DownOver2.scaleY = 1.06;
		shipquartersGameBtn2DownOver2.visible = false;
		shipquartersGameBtn2DownOver2.setDepth(300254);

		// shipquartersTable301
		const shipquartersTable301 = this.add.sprite(866.4036, 616.11, "shipquarters", "DefineSprite_287/DefineSprite_287_0001");
		shipquartersTable301.setOrigin(0, 0);
		shipquartersTable301.scaleX = -1.0009;
		shipquartersTable301.scaleY = 0.8689;
		shipquartersTable301.setDepth(316378);

		// shipquartersGameBtn2
		const shipquartersGameBtn2 = this.add.image(663.1, 624.1, "shipquarters", "Shape_285");
		shipquartersGameBtn2.setOrigin(0, 0);
		shipquartersGameBtn2.alpha = 0.001;
		shipquartersGameBtn2.setDepth(316378);

		// shipquartersGameBtn3Up
		const shipquartersGameBtn3Up = this.add.image(896.2, 591.8, "shipquarters", "DefineSprite_291");
		shipquartersGameBtn3Up.setOrigin(0, 0);
		shipquartersGameBtn3Up.setDepth(316378);

		// shipquartersGameBtn3DownOver
		const shipquartersGameBtn3DownOver = this.add.image(890.11, 585.656, "shipquarters", "DefineSprite_291");
		shipquartersGameBtn3DownOver.setOrigin(0, 0);
		shipquartersGameBtn3DownOver.scaleX = 1.06;
		shipquartersGameBtn3DownOver.scaleY = 1.06;
		shipquartersGameBtn3DownOver.visible = false;
		shipquartersGameBtn3DownOver.setDepth(316378);

		// shipquartersGameBtn3DownOver2
		const shipquartersGameBtn3DownOver2 = this.add.image(920.34, 595.84, "shipquarters", "DefineSprite_292");
		shipquartersGameBtn3DownOver2.setOrigin(0, 0);
		shipquartersGameBtn3DownOver2.scaleX = 1.06;
		shipquartersGameBtn3DownOver2.scaleY = 1.06;
		shipquartersGameBtn3DownOver2.visible = false;
		shipquartersGameBtn3DownOver2.setDepth(316378);

		// shipquartersTable302
		const shipquartersTable302 = this.add.sprite(1106.4515, 585.656, "shipquarters", "DefineSprite_295/DefineSprite_295_0001");
		shipquartersTable302.setOrigin(0, 0);
		shipquartersTable302.scaleX = -1.0016;
		shipquartersTable302.scaleY = 0.954;
		shipquartersTable302.setDepth(310492);

		// shipquartersGameBtn3
		const shipquartersGameBtn3 = this.add.image(899.1, 604.1, "shipquarters", "Shape_293");
		shipquartersGameBtn3.setOrigin(0, 0);
		shipquartersGameBtn3.alpha = 0.001;
		shipquartersGameBtn3.setDepth(310492);

		// shipquartersGameBtn4Up
		const shipquartersGameBtn4Up = this.add.image(130.7, 700.8, "shipquarters", "DefineSprite_298");
		shipquartersGameBtn4Up.setOrigin(0, 0);
		shipquartersGameBtn4Up.setDepth(310492);

		// shipquartersGameBtn4DownOver
		const shipquartersGameBtn4DownOver = this.add.image(124.31, 694.01, "shipquarters", "DefineSprite_298");
		shipquartersGameBtn4DownOver.setOrigin(0, 0);
		shipquartersGameBtn4DownOver.scaleX = 1.06;
		shipquartersGameBtn4DownOver.scaleY = 1.06;
		shipquartersGameBtn4DownOver.visible = false;
		shipquartersGameBtn4DownOver.setDepth(310492);

		// shipquartersGameBtn4DownOver2
		const shipquartersGameBtn4DownOver2 = this.add.image(149.24, 707.34, "shipquarters", "DefineSprite_299");
		shipquartersGameBtn4DownOver2.setOrigin(0, 0);
		shipquartersGameBtn4DownOver2.scaleX = 1.06;
		shipquartersGameBtn4DownOver2.scaleY = 1.06;
		shipquartersGameBtn4DownOver2.visible = false;
		shipquartersGameBtn4DownOver2.setDepth(310492);

		// shipquartersTable303
		const shipquartersTable303 = this.add.sprite(351.8915, 694.01, "shipquarters", "DefineSprite_302/DefineSprite_302_0001");
		shipquartersTable303.setOrigin(0, 0);
		shipquartersTable303.scaleX = -0.9643;
		shipquartersTable303.scaleY = 1.0022;
		shipquartersTable303.setDepth(356116);

		// shipquartersGameBtn4
		const shipquartersGameBtn4 = this.add.image(132.6, 702.3, "shipquarters", "Shape_300");
		shipquartersGameBtn4.setOrigin(0, 0);
		shipquartersGameBtn4.alpha = 0.001;
		shipquartersGameBtn4.setDepth(356116);

		// shipquartersGameBtn5Up
		const shipquartersGameBtn5Up = this.add.image(368.2, 730.1, "shipquarters", "DefineSprite_306");
		shipquartersGameBtn5Up.setOrigin(0, 0);
		shipquartersGameBtn5Up.setDepth(356116);

		// shipquartersGameBtn5DownOver
		const shipquartersGameBtn5DownOver = this.add.image(361.21, 722.692, "shipquarters", "DefineSprite_306");
		shipquartersGameBtn5DownOver.setOrigin(0, 0);
		shipquartersGameBtn5DownOver.scaleX = 1.06;
		shipquartersGameBtn5DownOver.scaleY = 1.06;
		shipquartersGameBtn5DownOver.visible = false;
		shipquartersGameBtn5DownOver.setDepth(356116);

		// shipquartersGameBtn5DownOver2
		const shipquartersGameBtn5DownOver2 = this.add.image(381.74, 743.64, "shipquarters", "DefineSprite_307");
		shipquartersGameBtn5DownOver2.setOrigin(0, 0);
		shipquartersGameBtn5DownOver2.scaleX = 1.06;
		shipquartersGameBtn5DownOver2.scaleY = 1.06;
		shipquartersGameBtn5DownOver2.visible = false;
		shipquartersGameBtn5DownOver2.setDepth(356116);

		// shipquartersTable304
		const shipquartersTable304 = this.add.sprite(607.7654, 722.692, "shipquarters", "DefineSprite_310/DefineSprite_310_0001");
		shipquartersTable304.setOrigin(0, 0);
		shipquartersTable304.scaleX = -1.0023;
		shipquartersTable304.scaleY = 1.0012;
		shipquartersTable304.setDepth(372244);

		// shipquartersGameBtn5
		const shipquartersGameBtn5 = this.add.image(370.1, 733.4, "shipquarters", "Shape_308");
		shipquartersGameBtn5.setOrigin(0, 0);
		shipquartersGameBtn5.alpha = 0.001;
		shipquartersGameBtn5.setDepth(372244);

		// shipquartersGameBtn6Up
		const shipquartersGameBtn6Up = this.add.image(639.4, 767.9, "shipquarters", "DefineSprite_312");
		shipquartersGameBtn6Up.setOrigin(0, 0);
		shipquartersGameBtn6Up.setDepth(372244);

		// shipquartersGameBtn6DownOver
		const shipquartersGameBtn6DownOver = this.add.image(632.11, 761.61, "shipquarters", "DefineSprite_312");
		shipquartersGameBtn6DownOver.setOrigin(0, 0);
		shipquartersGameBtn6DownOver.scaleX = 1.06;
		shipquartersGameBtn6DownOver.scaleY = 1.06;
		shipquartersGameBtn6DownOver.visible = false;
		shipquartersGameBtn6DownOver.setDepth(372244);

		// shipquartersGameBtn6DownOver2
		const shipquartersGameBtn6DownOver2 = this.add.image(662.34, 767.74, "shipquarters", "DefineSprite_313");
		shipquartersGameBtn6DownOver2.setOrigin(0, 0);
		shipquartersGameBtn6DownOver2.scaleX = 1.06;
		shipquartersGameBtn6DownOver2.scaleY = 1.06;
		shipquartersGameBtn6DownOver2.visible = false;
		shipquartersGameBtn6DownOver2.setDepth(372244);

		// shipquartersTable305
		const shipquartersTable305 = this.add.sprite(891.5674, 761.61, "shipquarters", "DefineSprite_316/DefineSprite_316_0001");
		shipquartersTable305.setOrigin(0, 0);
		shipquartersTable305.scaleX = -1.0018;
		shipquartersTable305.scaleY = 0.8898;
		shipquartersTable305.setDepth(393380);

		// shipquartersGameBtn6
		const shipquartersGameBtn6 = this.add.image(640.3, 769.4, "shipquarters", "Shape_314");
		shipquartersGameBtn6.setOrigin(0, 0);
		shipquartersGameBtn6.alpha = 0.001;
		shipquartersGameBtn6.setDepth(393380);

		// shipquartersGameBtn7Up
		const shipquartersGameBtn7Up = this.add.image(938.9, 737.8, "shipquarters", "DefineSprite_318");
		shipquartersGameBtn7Up.setOrigin(0, 0);
		shipquartersGameBtn7Up.setDepth(393380);

		// shipquartersGameBtn7DownOver
		const shipquartersGameBtn7DownOver = this.add.image(932.01, 730.61, "shipquarters", "DefineSprite_318");
		shipquartersGameBtn7DownOver.setOrigin(0, 0);
		shipquartersGameBtn7DownOver.scaleX = 1.06;
		shipquartersGameBtn7DownOver.scaleY = 1.06;
		shipquartersGameBtn7DownOver.visible = false;
		shipquartersGameBtn7DownOver.setDepth(393380);

		// shipquartersGameBtn7Up2
		const shipquartersGameBtn7Up2 = this.add.image(1071.4, 786.6, "shipquarters", "Shape_319");
		shipquartersGameBtn7Up2.setOrigin(0, 0);
		shipquartersGameBtn7Up2.setDepth(393380);

		// shipquartersGameBtn7DownOver2
		const shipquartersGameBtn7DownOver2 = this.add.image(950.34, 747.44, "shipquarters", "DefineSprite_320");
		shipquartersGameBtn7DownOver2.setOrigin(0, 0);
		shipquartersGameBtn7DownOver2.scaleX = 1.06;
		shipquartersGameBtn7DownOver2.scaleY = 1.06;
		shipquartersGameBtn7DownOver2.visible = false;
		shipquartersGameBtn7DownOver2.setDepth(393380);

		// shipquartersTable306
		const shipquartersTable306 = this.add.sprite(1177.1831, 730.61, "shipquarters", "DefineSprite_323/DefineSprite_323_0001");
		shipquartersTable306.setOrigin(0, 0);
		shipquartersTable306.scaleX = -1.0007;
		shipquartersTable306.scaleY = 1.0063;
		shipquartersTable306.setDepth(377520);

		// shipquartersGameBtn7
		const shipquartersGameBtn7 = this.add.image(939.8, 738.3, "shipquarters", "Shape_321");
		shipquartersGameBtn7.setOrigin(0, 0);
		shipquartersGameBtn7.alpha = 0.001;
		shipquartersGameBtn7.setDepth(377520);

		// shipquartersGameBtn8Up
		const shipquartersGameBtn8Up = this.add.image(1156, 678.3, "shipquarters", "DefineSprite_325");
		shipquartersGameBtn8Up.setOrigin(0, 0);
		shipquartersGameBtn8Up.setDepth(377520);

		// shipquartersGameBtn8DownOver
		const shipquartersGameBtn8DownOver = this.add.image(1149.51, 672.11, "shipquarters", "DefineSprite_325");
		shipquartersGameBtn8DownOver.setOrigin(0, 0);
		shipquartersGameBtn8DownOver.scaleX = 1.06;
		shipquartersGameBtn8DownOver.scaleY = 1.06;
		shipquartersGameBtn8DownOver.visible = false;
		shipquartersGameBtn8DownOver.setDepth(377520);

		// shipquartersGameBtn8Up2
		const shipquartersGameBtn8Up2 = this.add.image(1297.4, 713.7, "shipquarters", "Shape_326");
		shipquartersGameBtn8Up2.setOrigin(0, 0);
		shipquartersGameBtn8Up2.setDepth(377520);

		// shipquartersGameBtn8DownOver2
		const shipquartersGameBtn8DownOver2 = this.add.image(1170.24, 683.44, "shipquarters", "DefineSprite_327");
		shipquartersGameBtn8DownOver2.setOrigin(0, 0);
		shipquartersGameBtn8DownOver2.scaleX = 1.06;
		shipquartersGameBtn8DownOver2.scaleY = 1.06;
		shipquartersGameBtn8DownOver2.visible = false;
		shipquartersGameBtn8DownOver2.setDepth(377520);

		// shipquartersTable307
		const shipquartersTable307 = this.add.sprite(1378.8935, 672.11, "shipquarters", "DefineSprite_330/DefineSprite_330_0001");
		shipquartersTable307.setOrigin(0, 0);
		shipquartersTable307.scaleX = -0.9956;
		shipquartersTable307.scaleY = 1.0087;
		shipquartersTable307.setDepth(345628);

		// shipquartersGameBtn8
		const shipquartersGameBtn8 = this.add.image(1158.9, 678.8, "shipquarters", "Shape_328");
		shipquartersGameBtn8.setOrigin(0, 0);
		shipquartersGameBtn8.alpha = 0.001;
		shipquartersGameBtn8.setDepth(345628);

		// shipquartersWalkingTrigger
		const shipquartersWalkingTrigger = this.add.image(760, 480, "shipquarters_walking_trigger");
		shipquartersWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "shipquarters_walking_trigger");

		// shipquartersShipholdExit
		const shipquartersShipholdExit = this.add.image(93.8, 389.2, "shipquarters", "DefineSprite_332");
		shipquartersShipholdExit.setOrigin(0, 0);
		shipquartersShipholdExit.alpha = 0.001;
		this.triggers.push([shipquartersShipholdExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SHIP_HOLD, 1184, 528);
		}]);

		// shipquartersTable300Trigger
		const shipquartersTable300Trigger = this.add.image(429.3, 579.01, "shipquarters", "DefineSprite_334");
		shipquartersTable300Trigger.setOrigin(0, 0);
		shipquartersTable300Trigger.scaleX = 1.1;
		shipquartersTable300Trigger.scaleY = 1.1;
		shipquartersTable300Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable300Trigger, () => {
			onTableTrigger(this, 300);
		}]);

		// shipquartersTable301Trigger
		const shipquartersTable301Trigger = this.add.image(671.3, 613.01, "shipquarters", "DefineSprite_334");
		shipquartersTable301Trigger.setOrigin(0, 0);
		shipquartersTable301Trigger.scaleX = 1.1;
		shipquartersTable301Trigger.scaleY = 1.1;
		shipquartersTable301Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable301Trigger, () => {
			onTableTrigger(this, 301);
		}]);

		// shipquartersTable302Trigger
		const shipquartersTable302Trigger = this.add.image(907.3, 597.01, "shipquarters", "DefineSprite_334");
		shipquartersTable302Trigger.setOrigin(0, 0);
		shipquartersTable302Trigger.scaleX = 1.1;
		shipquartersTable302Trigger.scaleY = 1.1;
		shipquartersTable302Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable302Trigger, () => {
			onTableTrigger(this, 302);
		}]);

		// shipquartersTable303Trigger
		const shipquartersTable303Trigger = this.add.image(149.4, 704.91, "shipquarters", "DefineSprite_334");
		shipquartersTable303Trigger.setOrigin(0, 0);
		shipquartersTable303Trigger.scaleX = 1.1;
		shipquartersTable303Trigger.scaleY = 1.1;
		shipquartersTable303Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable303Trigger, () => {
			onTableTrigger(this, 303);
		}]);

		// shipquartersTable304Trigger
		const shipquartersTable304Trigger = this.add.image(381.34, 742.81, "shipquarters", "DefineSprite_334");
		shipquartersTable304Trigger.setOrigin(0, 0);
		shipquartersTable304Trigger.scaleX = 1.2824;
		shipquartersTable304Trigger.scaleY = 1.2022;
		shipquartersTable304Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable304Trigger, () => {
			onTableTrigger(this, 304);
		}]);

		// shipquartersTable305Trigger
		const shipquartersTable305Trigger = this.add.image(657.4, 770.91, "shipquarters", "DefineSprite_334");
		shipquartersTable305Trigger.setOrigin(0, 0);
		shipquartersTable305Trigger.scaleX = 1.2952;
		shipquartersTable305Trigger.scaleY = 1.1;
		shipquartersTable305Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable305Trigger, () => {
			onTableTrigger(this, 305);
		}]);

		// shipquartersTable306Trigger
		const shipquartersTable306Trigger = this.add.image(957.23, 746.93, "shipquarters", "DefineSprite_334");
		shipquartersTable306Trigger.setOrigin(0, 0);
		shipquartersTable306Trigger.scaleX = 1.1972;
		shipquartersTable306Trigger.scaleY = 1.1404;
		shipquartersTable306Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable306Trigger, () => {
			onTableTrigger(this, 306);
		}]);

		// shipquartersTable307Trigger
		const shipquartersTable307Trigger = this.add.image(1171.3, 675.01, "shipquarters", "DefineSprite_334");
		shipquartersTable307Trigger.setOrigin(0, 0);
		shipquartersTable307Trigger.scaleX = 1.1;
		shipquartersTable307Trigger.scaleY = 1.1;
		shipquartersTable307Trigger.alpha = 0.001;
		this.triggers.push([shipquartersTable307Trigger, () => {
			onTableTrigger(this, 307);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground201Animation",
			"phaserAnimationKey": "shipquartersBackground201AnimationPlay",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_201/DefineSprite_201_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground202Animation",
			"phaserAnimationKey": "shipquartersBackground202AnimationPlay",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_202/DefineSprite_202_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation",
			"phaserAnimationKey": "shipquartersBackground84AnimationPlay",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation2",
			"phaserAnimationKey": "shipquartersBackground84Animation2Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 8).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation3",
			"phaserAnimationKey": "shipquartersBackground84Animation3Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 14).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation4",
			"phaserAnimationKey": "shipquartersBackground84Animation4Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 20).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation5",
			"phaserAnimationKey": "shipquartersBackground84Animation5Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 26).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation6",
			"phaserAnimationKey": "shipquartersBackground84Animation6Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 32).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation7",
			"phaserAnimationKey": "shipquartersBackground84Animation7Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 38).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation8",
			"phaserAnimationKey": "shipquartersBackground84Animation8Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 44).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation9",
			"phaserAnimationKey": "shipquartersBackground84Animation9Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 50).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "shipquartersBackground84Animation10",
			"phaserAnimationKey": "shipquartersBackground84Animation10Play",
			"textureKey": "shipquarters",
			"framePrefix": "DefineSprite_84/DefineSprite_84_",
			"frames": [...Array.from({ length: 6 }, (_, i) => String(i + 56).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		shipquartersBackground201.play("shipquartersBackground201AnimationPlay");
		shipquartersBackground202.play("shipquartersBackground202AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		shipquartersShipholdBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		shipquartersPhotoBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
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
		addHint(shipquartersGameBtn, "treasurehunt_hint", 525, 559);
		addHint(shipquartersGameBtn2, "treasurehunt_hint", 760.8, 591);
		addHint(shipquartersGameBtn3, "treasurehunt_hint", 978.8, 571);
		addHint(shipquartersGameBtn4, "treasurehunt_hint", 235.3, 687.2);
		addHint(shipquartersGameBtn5, "treasurehunt_hint", 500.8, 729.3);
		addHint(shipquartersGameBtn6, "treasurehunt_hint", 760, 750.4);
		addHint(shipquartersGameBtn7, "treasurehunt_hint", 1029.5, 729.2);
		addHint(shipquartersGameBtn8, "treasurehunt_hint", 1236.6, 661.7);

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
		});

		shipquartersPaperBtn.on("pointerover", () => {
			shipquartersPaperBtnDownOver.visible = true;
		});

		shipquartersPaperBtn.on("pointerout", () => {
			shipquartersPaperBtnDownOver.visible = false;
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
		});

		shipquartersGameBtn.on("pointerover", () => {
			shipquartersGameBtnUp.visible = false;
			shipquartersGameBtnDownOver.visible = true;
			shipquartersGameBtnDownOver2.visible = true;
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

		shipquartersGameBtn8.on("pointerout", () => {
			shipquartersGameBtn8Up.visible = true;
			shipquartersGameBtn8Up2.visible = true;
			shipquartersGameBtn8DownOver.visible = false;
			shipquartersGameBtn8DownOver2.visible = false;
		});

		shipquartersPhotoBtn.on("pointerover", () => {
			shipquartersBackground84.play("shipquartersBackground84AnimationPlay");
			shipquartersBackground84.play("shipquartersBackground84Animation2Play");
			shipquartersBackground84.play("shipquartersBackground84Animation3Play");
			shipquartersBackground84.play("shipquartersBackground84Animation4Play");
			shipquartersBackground84.play("shipquartersBackground84Animation5Play");
			shipquartersBackground84.play("shipquartersBackground84Animation6Play");
			shipquartersBackground84.play("shipquartersBackground84Animation7Play");
			shipquartersBackground84.play("shipquartersBackground84Animation8Play");
			shipquartersBackground84.play("shipquartersBackground84Animation9Play");
			shipquartersBackground84.play("shipquartersBackground84Animation10Play");
		});

		shipquartersShipholdBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(180, 420);
		});

		shipquartersPaperBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TREASURE_HUNT_HELP);
		});

		shipquartersPinboardBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_CORKBOARD);
		});

		shipquartersGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(508, 600);
		});

		shipquartersGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(758, 634);
		});

		shipquartersGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(986, 622);
		});

		shipquartersGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(232, 714);
		});

		shipquartersGameBtn5.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(490, 746);
		});

		shipquartersGameBtn6.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(760, 786);
		});

		shipquartersGameBtn7.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1040, 756);
		});

		shipquartersGameBtn8.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1258, 692);
		});
		// All interactive events end here

		setupTables(this, "old_shipquarters", { 300: shipquartersTable300, 301: shipquartersTable301, 302: shipquartersTable302, 303: shipquartersTable303, 304: shipquartersTable304, 305: shipquartersTable305, 306: shipquartersTable306, 307: shipquartersTable307 }, "treasurehunt");

		playMusic(this, "shipquarters_music");

		super.createContent(250, 450);
	}
}
