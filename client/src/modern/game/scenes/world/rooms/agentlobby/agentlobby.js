import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CATALOG_EPF, SCENE_CLOSEUP_EPF_HANDBOOK, SCENE_GAME_SPY_DRILLS, SCENE_GAME_SYSTEM_DEFENDER, SCENE_INTERFACE_PSA_MISSIONS, SCENE_ROOM_AGENT_LOBBY, SCENE_ROOM_EVERYDAY_PHONING_FACILITY } from "../../../sceneNames";
import { onGamePromptTrigger, showGamePrompt } from "../../triggers/gameTrigger";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { walkToPoint, walkToTrigger } from "../../walkHelper";

const SPY_DRILLS_PROMPT = "Would you like to play\nSpy Drills?";
const SYSTEM_DEFENDER_PROMPT = "Would you like to play\nSystem Defender?";

const ROOM_SOUNDS = [
	"agentlobby_sfx_PSA.mp3",
	"agentlobby_sound_189.mp3",
	"agentlobby_sound_192.mp3",
	"agentlobby_sound_234.mp3",
	"agentlobby_sound_237.mp3",
	"agentlobby_sound_294.mp3",
	"agentlobby_sound_295.mp3"
];

export class AgentLobbyScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_AGENT_LOBBY);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "agentlobby",
			paths: ["assets/world/rooms/agentlobby/agentlobby.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "psamissions",
			paths: ["assets/interfaces/psamissions/psamissions.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "agentlobby-hit-triggers",
			paths: ["assets/world/rooms/agentlobby/agentlobby-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "agentlobby_walking_trigger",
			paths: ["assets/world/rooms/agentlobby/agentlobby_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/agentlobby/" + file]
			});
		}
	}

	createContent() {
		// agentlobbyBackground29
		const agentlobbyBackground29 = this.add.image(-137.5, -26, "agentlobby", "DefineSprite_29");
		agentlobbyBackground29.setOrigin(0, 0);

		// agentlobbyEpfBadge
		const agentlobbyEpfBadge = this.add.image(1075.7, 71.9, "agentlobby", "DefineSprite_37");
		agentlobbyEpfBadge.setOrigin(0, 0);

		// agentlobbyBackground98
		const agentlobbyBackground98 = this.add.image(1147.9, 107.1, "agentlobby", "agentlobby_background_98_idle_0001");
		agentlobbyBackground98.setOrigin(0, 0);

		// agentlobbyBackground982
		const agentlobbyBackground982 = this.add.sprite(1447.7472, -6.1528, "agentlobby", "agentlobby_background_98_2_idle_0001");
		agentlobbyBackground982.setOrigin(0, 0);

		// agentlobbyBackground983
		const agentlobbyBackground983 = this.add.sprite(1438.4594, -6.1406, "agentlobby", "agentlobby_background_98_3_idle_0001");
		agentlobbyBackground983.setOrigin(0, 0);

		// agentlobbyBackground984
		const agentlobbyBackground984 = this.add.sprite(1429.1713, -6.1287, "agentlobby", "agentlobby_background_98_4_idle_0001");
		agentlobbyBackground984.setOrigin(0, 0);

		// agentlobbyBackground985
		const agentlobbyBackground985 = this.add.sprite(1419.7831, -6.1169, "agentlobby", "agentlobby_background_98_5_idle_0001");
		agentlobbyBackground985.setOrigin(0, 0);

		// agentlobbyBackground986
		const agentlobbyBackground986 = this.add.sprite(1410.4949, -6.1051, "agentlobby", "agentlobby_background_98_6_idle_0001");
		agentlobbyBackground986.setOrigin(0, 0);

		// agentlobbyBackground987
		const agentlobbyBackground987 = this.add.sprite(1215.9482, -6.0518, "agentlobby", "agentlobby_background_98_7_idle_0001");
		agentlobbyBackground987.setOrigin(0, 0);

		// agentlobbyBackground988
		const agentlobbyBackground988 = this.add.sprite(1208.8, -6, "agentlobby", "agentlobby_background_98_8_idle_0001");
		agentlobbyBackground988.setOrigin(0, 0);

		// agentlobbyBackground989
		const agentlobbyBackground989 = this.add.sprite(1443.3581, -11.1419, "agentlobby", "agentlobby_background_98_9_idle_0001");
		agentlobbyBackground989.setOrigin(0, 0);

		// agentlobbyBackground9810
		const agentlobbyBackground9810 = this.add.sprite(1434.07, -11.13, "agentlobby", "agentlobby_background_98_10_idle_0001");
		agentlobbyBackground9810.setOrigin(0, 0);

		// agentlobbyBackground9811
		const agentlobbyBackground9811 = this.add.sprite(1424.1713, -11.1287, "agentlobby", "agentlobby_background_98_11_idle_0001");
		agentlobbyBackground9811.setOrigin(0, 0);

		// agentlobbyBackground9812
		const agentlobbyBackground9812 = this.add.sprite(1414.8843, -11.1157, "agentlobby", "agentlobby_background_98_12_idle_0001");
		agentlobbyBackground9812.setOrigin(0, 0);

		// agentlobbyBackground9813
		const agentlobbyBackground9813 = this.add.sprite(1212.3739, -11.0261, "agentlobby", "agentlobby_background_98_13_idle_0001");
		agentlobbyBackground9813.setOrigin(0, 0);

		// agentlobbyBackground9814
		const agentlobbyBackground9814 = this.add.sprite(1497.9, 8.8, "agentlobby", "agentlobby_background_98_14_idle_0001");
		agentlobbyBackground9814.setOrigin(0, 0);

		// agentlobbyBackground9815
		const agentlobbyBackground9815 = this.add.sprite(1169, 9.8, "agentlobby", "agentlobby_background_98_15_idle_0001");
		agentlobbyBackground9815.setOrigin(0, 0);

		// agentlobbyBackground9816
		const agentlobbyBackground9816 = this.add.sprite(1548.8, 389, "agentlobby", "agentlobby_background_98_16_idle_0001");
		agentlobbyBackground9816.setOrigin(0, 0);

		// agentlobbyBackground9817
		const agentlobbyBackground9817 = this.add.sprite(1077.3, 235.3, "agentlobby", "agentlobby_background_98_17_idle_0001");
		agentlobbyBackground9817.setOrigin(0, 0);

		// agentlobbyBackground9818
		const agentlobbyBackground9818 = this.add.sprite(1463.6, 312.5, "agentlobby", "agentlobby_background_98_18_idle_0001");
		agentlobbyBackground9818.setOrigin(0, 0);

		// agentlobbyBackground9819
		const agentlobbyBackground9819 = this.add.sprite(1203.5, 8.8, "agentlobby", "agentlobby_background_98_19_idle_0001");
		agentlobbyBackground9819.setOrigin(0, 0);

		// agentlobbyBackground9820
		const agentlobbyBackground9820 = this.add.sprite(1405, 14.1, "agentlobby", "agentlobby_background_98_20_idle_0001");
		agentlobbyBackground9820.setOrigin(0, 0);

		// agentlobbyBackground9821
		const agentlobbyBackground9821 = this.add.sprite(1147.79, 107.1, "agentlobby", "agentlobby_background_98_21_idle_0001");
		agentlobbyBackground9821.setOrigin(0, 0);

		// agentlobbyBackground9821Cover
		const agentlobbyBackground9821Cover = this.add.image(1147.9, 107.1, "agentlobby", "agentlobby_background_98_21_cover_idle_0001");
		agentlobbyBackground9821Cover.setOrigin(0, 0);

		// agentlobbyBackground9822
		const agentlobbyBackground9822 = this.add.sprite(1531.3, 315.3, "agentlobby", "agentlobby_background_98_22_idle_0001");
		agentlobbyBackground9822.setOrigin(0, 0);

		// agentlobbyBackground9823
		const agentlobbyBackground9823 = this.add.sprite(1454.7, 359.1, "agentlobby", "agentlobby_background_98_23_idle_0001");
		agentlobbyBackground9823.setOrigin(0, 0);

		// agentlobbyBackground9824
		const agentlobbyBackground9824 = this.add.sprite(1067, 306.3, "agentlobby", "agentlobby_background_98_24_idle_0001");
		agentlobbyBackground9824.setOrigin(0, 0);

		// agentlobbyBackground9825
		const agentlobbyBackground9825 = this.add.sprite(1402.2, 197, "agentlobby", "agentlobby_background_98_25_idle_0001");
		agentlobbyBackground9825.setOrigin(0, 0);

		// agentlobbyBackground9826
		const agentlobbyBackground9826 = this.add.sprite(1178, 199.3, "agentlobby", "agentlobby_background_98_26_idle_0001");
		agentlobbyBackground9826.setOrigin(0, 0);

		// agentlobbyTv
		const agentlobbyTv = this.add.image(552.8, 123, "agentlobby", "agentlobby_tv_idle_0001");
		agentlobbyTv.setOrigin(0, 0);

		// agentlobbyTv2
		const agentlobbyTv2 = this.add.image(856, 132, "agentlobby", "agentlobby_tv_2_idle_0001");
		agentlobbyTv2.setOrigin(0, 0);

		// agentlobbyTv2Cover
		const agentlobbyTv2Cover = this.add.image(851.8, 128, "agentlobby", "agentlobby_tv_2_cover_idle_0001");
		agentlobbyTv2Cover.setOrigin(0, 0);

		// agentlobbyTv3
		const agentlobbyTv3 = this.add.image(870, 132, "agentlobby", "agentlobby_tv_3_idle_0001");
		agentlobbyTv3.setOrigin(0, 0);

		// agentlobbyTv3Cover
		const agentlobbyTv3Cover = this.add.image(865.8, 128, "agentlobby", "agentlobby_tv_3_cover_idle_0001");
		agentlobbyTv3Cover.setOrigin(0, 0);

		// agentlobbyTv4
		const agentlobbyTv4 = this.add.image(884, 132, "agentlobby", "agentlobby_tv_4_idle_0001");
		agentlobbyTv4.setOrigin(0, 0);

		// agentlobbyTv4Cover
		const agentlobbyTv4Cover = this.add.image(879.8, 128, "agentlobby", "agentlobby_tv_4_cover_idle_0001");
		agentlobbyTv4Cover.setOrigin(0, 0);

		// agentlobbyTv5
		const agentlobbyTv5 = this.add.image(898, 132, "agentlobby", "agentlobby_tv_5_idle_0001");
		agentlobbyTv5.setOrigin(0, 0);

		// agentlobbyTv5Cover
		const agentlobbyTv5Cover = this.add.image(893.8, 128, "agentlobby", "agentlobby_tv_5_cover_idle_0001");
		agentlobbyTv5Cover.setOrigin(0, 0);

		// agentlobbyTv6
		const agentlobbyTv6 = this.add.image(912, 132, "agentlobby", "agentlobby_tv_6_idle_0001");
		agentlobbyTv6.setOrigin(0, 0);

		// agentlobbyTv6Cover
		const agentlobbyTv6Cover = this.add.image(907.8, 128, "agentlobby", "agentlobby_tv_6_cover_idle_0001");
		agentlobbyTv6Cover.setOrigin(0, 0);

		// agentlobbyTv7
		const agentlobbyTv7 = this.add.image(926, 132, "agentlobby", "agentlobby_tv_7_idle_0001");
		agentlobbyTv7.setOrigin(0, 0);

		// agentlobbyTv7Cover
		const agentlobbyTv7Cover = this.add.image(921.8, 128, "agentlobby", "agentlobby_tv_7_cover_idle_0001");
		agentlobbyTv7Cover.setOrigin(0, 0);

		// agentlobbyTv8
		const agentlobbyTv8 = this.add.image(940, 132, "agentlobby", "agentlobby_tv_8_idle_0001");
		agentlobbyTv8.setOrigin(0, 0);

		// agentlobbyTv8Cover
		const agentlobbyTv8Cover = this.add.image(935.8, 128, "agentlobby", "agentlobby_tv_8_cover_idle_0001");
		agentlobbyTv8Cover.setOrigin(0, 0);

		// agentlobbyTv9
		const agentlobbyTv9 = this.add.image(954, 132, "agentlobby", "agentlobby_tv_9_idle_0001");
		agentlobbyTv9.setOrigin(0, 0);

		// agentlobbyTv9Cover
		const agentlobbyTv9Cover = this.add.image(949.8, 128, "agentlobby", "agentlobby_tv_9_cover_idle_0001");
		agentlobbyTv9Cover.setOrigin(0, 0);

		// agentlobbyTv10
		const agentlobbyTv10 = this.add.image(654.5, 206.5, "agentlobby", "agentlobby_tv_10_idle_0001");
		agentlobbyTv10.setOrigin(0, 0);

		// agentlobbyTv10Cover
		const agentlobbyTv10Cover = this.add.image(649.8, 202, "agentlobby", "agentlobby_tv_10_cover_idle_0001");
		agentlobbyTv10Cover.setOrigin(0, 0);

		// agentlobbyTv11
		const agentlobbyTv11 = this.add.image(622.5, 200.5, "agentlobby", "agentlobby_tv_11_idle_0001");
		agentlobbyTv11.setOrigin(0, 0);

		// agentlobbyTv11Cover
		const agentlobbyTv11Cover = this.add.image(617.8, 196, "agentlobby", "agentlobby_tv_11_cover_idle_0001");
		agentlobbyTv11Cover.setOrigin(0, 0);

		// agentlobbyTv12
		const agentlobbyTv12 = this.add.image(590.5, 206.5, "agentlobby", "agentlobby_tv_12_idle_0001");
		agentlobbyTv12.setOrigin(0, 0);

		// agentlobbyTv12Cover
		const agentlobbyTv12Cover = this.add.image(585.8, 202, "agentlobby", "agentlobby_tv_12_cover_idle_0001");
		agentlobbyTv12Cover.setOrigin(0, 0);

		// agentlobbyTv13
		const agentlobbyTv13 = this.add.image(558.5, 200.5, "agentlobby", "agentlobby_tv_13_idle_0001");
		agentlobbyTv13.setOrigin(0, 0);

		// agentlobbyTv13Cover
		const agentlobbyTv13Cover = this.add.image(553.8, 196, "agentlobby", "agentlobby_tv_13_cover_idle_0001");
		agentlobbyTv13Cover.setOrigin(0, 0);

		// agentlobbyTv14
		const agentlobbyTv14 = this.add.image(654.5, 206.5, "agentlobby", "agentlobby_tv_14_idle_0001");
		agentlobbyTv14.setOrigin(0, 0);

		// agentlobbyTv14Cover
		const agentlobbyTv14Cover = this.add.image(649.8, 202, "agentlobby", "agentlobby_tv_14_cover_idle_0001");
		agentlobbyTv14Cover.setOrigin(0, 0);

		// agentlobbyTv15
		const agentlobbyTv15 = this.add.image(622.5, 200.5, "agentlobby", "agentlobby_tv_15_idle_0001");
		agentlobbyTv15.setOrigin(0, 0);

		// agentlobbyTv15Cover
		const agentlobbyTv15Cover = this.add.image(617.8, 196, "agentlobby", "agentlobby_tv_15_cover_idle_0001");
		agentlobbyTv15Cover.setOrigin(0, 0);

		// agentlobbyTv16
		const agentlobbyTv16 = this.add.image(590.5, 206.5, "agentlobby", "agentlobby_tv_16_idle_0001");
		agentlobbyTv16.setOrigin(0, 0);

		// agentlobbyTv16Cover
		const agentlobbyTv16Cover = this.add.image(585.8, 202, "agentlobby", "agentlobby_tv_16_cover_idle_0001");
		agentlobbyTv16Cover.setOrigin(0, 0);

		// agentlobbyTv17
		const agentlobbyTv17 = this.add.image(558.5, 200.5, "agentlobby", "agentlobby_tv_17_idle_0001");
		agentlobbyTv17.setOrigin(0, 0);

		// agentlobbyTv17Cover
		const agentlobbyTv17Cover = this.add.image(553.8, 196, "agentlobby", "agentlobby_tv_17_cover_idle_0001");
		agentlobbyTv17Cover.setOrigin(0, 0);

		// agentlobbyTv18
		const agentlobbyTv18 = this.add.image(594, 166, "agentlobby", "agentlobby_tv_18_idle_0001");
		agentlobbyTv18.setOrigin(0, 0);

		// agentlobbyTv18Cover
		const agentlobbyTv18Cover = this.add.image(589.8, 162, "agentlobby", "agentlobby_tv_18_cover_idle_0001");
		agentlobbyTv18Cover.setOrigin(0, 0);

		// agentlobbyTv19
		const agentlobbyTv19 = this.add.image(605, 168.5, "agentlobby", "agentlobby_tv_19_idle_0001");
		agentlobbyTv19.setOrigin(0, 0);

		// agentlobbyTv19Cover
		const agentlobbyTv19Cover = this.add.image(600.8, 164, "agentlobby", "agentlobby_tv_19_cover_idle_0001");
		agentlobbyTv19Cover.setOrigin(0, 0);

		// agentlobbyTv20
		const agentlobbyTv20 = this.add.image(612.6001, 167.5002, "agentlobby", "agentlobby_tv_20_idle_0001");
		agentlobbyTv20.setOrigin(0, 0);

		// agentlobbyTv20Cover
		const agentlobbyTv20Cover = this.add.image(607.8, 163, "agentlobby", "agentlobby_tv_20_cover_idle_0001");
		agentlobbyTv20Cover.setOrigin(0, 0);

		// agentlobbyTv21
		const agentlobbyTv21 = this.add.image(624, 166, "agentlobby", "agentlobby_tv_21_idle_0001");
		agentlobbyTv21.setOrigin(0, 0);

		// agentlobbyTv21Cover
		const agentlobbyTv21Cover = this.add.image(619.8, 162, "agentlobby", "agentlobby_tv_21_cover_idle_0001");
		agentlobbyTv21Cover.setOrigin(0, 0);

		// agentlobbyTv22
		const agentlobbyTv22 = this.add.image(635, 168.5, "agentlobby", "agentlobby_tv_22_idle_0001");
		agentlobbyTv22.setOrigin(0, 0);

		// agentlobbyTv22Cover
		const agentlobbyTv22Cover = this.add.image(630.8, 164, "agentlobby", "agentlobby_tv_22_cover_idle_0001");
		agentlobbyTv22Cover.setOrigin(0, 0);

		// agentlobbyTv23
		const agentlobbyTv23 = this.add.image(644, 166, "agentlobby", "agentlobby_tv_23_idle_0001");
		agentlobbyTv23.setOrigin(0, 0);

		// agentlobbyTv23Cover
		const agentlobbyTv23Cover = this.add.image(639.8, 162, "agentlobby", "agentlobby_tv_23_cover_idle_0001");
		agentlobbyTv23Cover.setOrigin(0, 0);

		// agentlobbyTv24
		const agentlobbyTv24 = this.add.image(654.6001, 167.5002, "agentlobby", "agentlobby_tv_24_idle_0001");
		agentlobbyTv24.setOrigin(0, 0);

		// agentlobbyTv24Cover
		const agentlobbyTv24Cover = this.add.image(649.8, 163, "agentlobby", "agentlobby_tv_24_cover_idle_0001");
		agentlobbyTv24Cover.setOrigin(0, 0);

		// agentlobbyTv25
		const agentlobbyTv25 = this.add.image(665, 168.5, "agentlobby", "agentlobby_tv_25_idle_0001");
		agentlobbyTv25.setOrigin(0, 0);

		// agentlobbyTv25Cover
		const agentlobbyTv25Cover = this.add.image(660.8, 164, "agentlobby", "agentlobby_tv_25_cover_idle_0001");
		agentlobbyTv25Cover.setOrigin(0, 0);

		// agentlobbyTv26
		const agentlobbyTv26 = this.add.image(674, 166, "agentlobby", "agentlobby_tv_26_idle_0001");
		agentlobbyTv26.setOrigin(0, 0);

		// agentlobbyTv26Cover
		const agentlobbyTv26Cover = this.add.image(669.8, 162, "agentlobby", "agentlobby_tv_26_cover_idle_0001");
		agentlobbyTv26Cover.setOrigin(0, 0);

		// agentlobbyTv27
		const agentlobbyTv27 = this.add.image(684.6001, 167.5002, "agentlobby", "agentlobby_tv_27_idle_0001");
		agentlobbyTv27.setOrigin(0, 0);

		// agentlobbyTv27Cover
		const agentlobbyTv27Cover = this.add.image(679.8, 163, "agentlobby", "agentlobby_tv_27_cover_idle_0001");
		agentlobbyTv27Cover.setOrigin(0, 0);

		// agentlobbyTv28
		const agentlobbyTv28 = this.add.sprite(592, 138, "agentlobby", "agentlobby_tv_28_idle_0001");
		agentlobbyTv28.setOrigin(0, 0);

		// agentlobbyTv28Cover
		const agentlobbyTv28Cover = this.add.image(587.8, 134, "agentlobby", "agentlobby_tv_28_cover_idle_0001");
		agentlobbyTv28Cover.setOrigin(0, 0);

		// agentlobbyTv29
		const agentlobbyTv29 = this.add.sprite(602, 138, "agentlobby", "agentlobby_tv_29_idle_0001");
		agentlobbyTv29.setOrigin(0, 0);

		// agentlobbyTv29Cover
		const agentlobbyTv29Cover = this.add.image(597.8, 134, "agentlobby", "agentlobby_tv_29_cover_idle_0001");
		agentlobbyTv29Cover.setOrigin(0, 0);

		// agentlobbyTv30
		const agentlobbyTv30 = this.add.sprite(612, 138, "agentlobby", "agentlobby_tv_30_idle_0001");
		agentlobbyTv30.setOrigin(0, 0);

		// agentlobbyTv30Cover
		const agentlobbyTv30Cover = this.add.image(607.8, 134, "agentlobby", "agentlobby_tv_30_cover_idle_0001");
		agentlobbyTv30Cover.setOrigin(0, 0);

		// agentlobbyTv31
		const agentlobbyTv31 = this.add.sprite(622, 138, "agentlobby", "agentlobby_tv_31_idle_0001");
		agentlobbyTv31.setOrigin(0, 0);

		// agentlobbyTv31Cover
		const agentlobbyTv31Cover = this.add.image(617.8, 134, "agentlobby", "agentlobby_tv_31_cover_idle_0001");
		agentlobbyTv31Cover.setOrigin(0, 0);

		// agentlobbyTv32
		const agentlobbyTv32 = this.add.sprite(632, 138, "agentlobby", "agentlobby_tv_32_idle_0001");
		agentlobbyTv32.setOrigin(0, 0);

		// agentlobbyTv32Cover
		const agentlobbyTv32Cover = this.add.image(627.8, 134, "agentlobby", "agentlobby_tv_32_cover_idle_0001");
		agentlobbyTv32Cover.setOrigin(0, 0);

		// agentlobbyTv33
		const agentlobbyTv33 = this.add.sprite(642, 138, "agentlobby", "agentlobby_tv_33_idle_0001");
		agentlobbyTv33.setOrigin(0, 0);

		// agentlobbyTv33Cover
		const agentlobbyTv33Cover = this.add.image(637.8, 134, "agentlobby", "agentlobby_tv_33_cover_idle_0001");
		agentlobbyTv33Cover.setOrigin(0, 0);

		// agentlobbyTv34
		const agentlobbyTv34 = this.add.sprite(652, 138, "agentlobby", "agentlobby_tv_34_idle_0001");
		agentlobbyTv34.setOrigin(0, 0);

		// agentlobbyTv34Cover
		const agentlobbyTv34Cover = this.add.image(647.8, 134, "agentlobby", "agentlobby_tv_34_cover_idle_0001");
		agentlobbyTv34Cover.setOrigin(0, 0);

		// agentlobbyTv35
		const agentlobbyTv35 = this.add.sprite(662, 138, "agentlobby", "agentlobby_tv_35_idle_0001");
		agentlobbyTv35.setOrigin(0, 0);

		// agentlobbyTv35Cover
		const agentlobbyTv35Cover = this.add.image(657.8, 134, "agentlobby", "agentlobby_tv_35_cover_idle_0001");
		agentlobbyTv35Cover.setOrigin(0, 0);

		// agentlobbyTv36
		const agentlobbyTv36 = this.add.sprite(672, 138, "agentlobby", "agentlobby_tv_36_idle_0001");
		agentlobbyTv36.setOrigin(0, 0);

		// agentlobbyTv36Cover
		const agentlobbyTv36Cover = this.add.image(667.8, 134, "agentlobby", "agentlobby_tv_36_cover_idle_0001");
		agentlobbyTv36Cover.setOrigin(0, 0);

		// agentlobbySysDef
		const agentlobbySysDef = this.add.image(218.5, 66, "agentlobby", "agentlobby_sys_def_idle_0001");
		agentlobbySysDef.setOrigin(0, 0);

		// agentlobbySysDef2
		const agentlobbySysDef2 = this.add.sprite(392.175, 73.875, "agentlobby", "agentlobby_sys_def_2_idle_0001");
		agentlobbySysDef2.setOrigin(0, 0);

		// agentlobbySysDef2Cover
		const agentlobbySysDef2Cover = this.add.image(387.5, 69, "agentlobby", "agentlobby_sys_def_2_cover_idle_0001");
		agentlobbySysDef2Cover.setOrigin(0, 0);

		// agentlobbySysDef3
		const agentlobbySysDef3 = this.add.sprite(345.3, 77, "agentlobby", "agentlobby_sys_def_3_idle_0001");
		agentlobbySysDef3.setOrigin(0, 0);

		// agentlobbySysDef3Cover
		const agentlobbySysDef3Cover = this.add.image(340.5, 77, "agentlobby", "agentlobby_sys_def_3_cover_idle_0001");
		agentlobbySysDef3Cover.setOrigin(0, 0);

		// agentlobbySysDef4
		const agentlobbySysDef4 = this.add.sprite(217.5, -335, "agentlobby", "agentlobby_sys_def_4_idle_0001");
		agentlobbySysDef4.setOrigin(0, 0);

		// agentlobbySysDefBtn
		const agentlobbySysDefBtn = this.add.image(218.5, 66, "agentlobby", "Shape_187");
		agentlobbySysDefBtn.setOrigin(0, 0);
		agentlobbySysDefBtn.alpha = 0.001;

		// agentlobbySpyDrills
		const agentlobbySpyDrills = this.add.image(-2, 70.6, "agentlobby", "agentlobby_spy_drills_idle_0001");
		agentlobbySpyDrills.setOrigin(0, 0);

		// agentlobbySpyDrills22
		const agentlobbySpyDrills22 = this.add.sprite(101.0307, 26.0822, "agentlobby", "agentlobby_spy_drills_2_2_idle_0001");
		agentlobbySpyDrills22.setOrigin(0, 0);

		// agentlobbySpyDrills22Cover
		const agentlobbySpyDrills22Cover = this.add.image(96, 70.6, "agentlobby", "agentlobby_spy_drills_2_2_cover_idle_0001");
		agentlobbySpyDrills22Cover.setOrigin(0, 0);

		// agentlobbySpyDrills3
		const agentlobbySpyDrills3 = this.add.sprite(126.4828, 64.366, "agentlobby", "agentlobby_spy_drills_3_idle_0001");
		agentlobbySpyDrills3.setOrigin(0, 0);

		// agentlobbySpyDrills3Cover
		const agentlobbySpyDrills3Cover = this.add.image(122, 70.6, "agentlobby", "agentlobby_spy_drills_3_cover_idle_0001");
		agentlobbySpyDrills3Cover.setOrigin(0, 0);

		// agentlobbySpyDrills4
		const agentlobbySpyDrills4 = this.add.sprite(-3, -330.4, "agentlobby", "agentlobby_spy_drills_4_idle_0001");
		agentlobbySpyDrills4.setOrigin(0, 0);

		// agentlobbySpyDrillsBtn
		const agentlobbySpyDrillsBtn = this.add.image(-2, 70.6, "agentlobby", "Shape_232");
		agentlobbySpyDrillsBtn.setOrigin(0, 0);
		agentlobbySpyDrillsBtn.alpha = 0.001;

		// agentlobbyBackground263
		const agentlobbyBackground263 = this.add.image(-136.6, -41.5, "agentlobby", "DefineSprite_263");
		agentlobbyBackground263.setOrigin(0, 0);

		// agentlobbyBackground286
		const agentlobbyBackground286 = this.add.image(-64, -1.8, "agentlobby", "agentlobby_background_286_idle_0001");
		agentlobbyBackground286.setOrigin(0, 0);

		// agentlobbyBackground2862
		const agentlobbyBackground2862 = this.add.sprite(202, 20, "agentlobby", "agentlobby_background_286_2_idle_0001");
		agentlobbyBackground2862.setOrigin(0, 0);

		// agentlobbyBackground2863
		const agentlobbyBackground2863 = this.add.image(157.5318, 11.6367, "agentlobby", "agentlobby_background_286_3_idle_0001");
		agentlobbyBackground2863.setOrigin(0, 0);

		// agentlobbyBackground2864
		const agentlobbyBackground2864 = this.add.image(142.8562, 15.0487, "agentlobby", "agentlobby_background_286_4_idle_0001");
		agentlobbyBackground2864.setOrigin(0, 0);

		// agentlobbyBackground2865
		const agentlobbyBackground2865 = this.add.image(129.9318, 22.2367, "agentlobby", "agentlobby_background_286_5_idle_0001");
		agentlobbyBackground2865.setOrigin(0, 0);

		// agentlobbyBackground2866
		const agentlobbyBackground2866 = this.add.sprite(85.5668, -0.2724, "agentlobby", "agentlobby_background_286_6_idle_0001");
		agentlobbyBackground2866.setOrigin(0, 0);

		// agentlobbyBackground2867
		const agentlobbyBackground2867 = this.add.image(102.4318, 32.7367, "agentlobby", "agentlobby_background_286_7_idle_0001");
		agentlobbyBackground2867.setOrigin(0, 0);

		// agentlobbyBackground2868
		const agentlobbyBackground2868 = this.add.image(86.4423, 33.3156, "agentlobby", "agentlobby_background_286_8_idle_0001");
		agentlobbyBackground2868.setOrigin(0, 0);

		// agentlobbyBackground2869
		const agentlobbyBackground2869 = this.add.sprite(-48.6181, 34.8287, "agentlobby", "agentlobby_background_286_9_idle_0001");
		agentlobbyBackground2869.setOrigin(0, 0);

		// agentlobbyBackground28610
		const agentlobbyBackground28610 = this.add.sprite(-29.7181, 30.1769, "agentlobby", "agentlobby_background_286_10_idle_0001");
		agentlobbyBackground28610.setOrigin(0, 0);

		// agentlobbyBackground28611
		const agentlobbyBackground28611 = this.add.sprite(-10.9181, 25.6276, "agentlobby", "agentlobby_background_286_11_idle_0001");
		agentlobbyBackground28611.setOrigin(0, 0);

		// agentlobbyBackground28612
		const agentlobbyBackground28612 = this.add.sprite(7.9819, 21.0769, "agentlobby", "agentlobby_background_286_12_idle_0001");
		agentlobbyBackground28612.setOrigin(0, 0);

		// agentlobbyBackground28613
		const agentlobbyBackground28613 = this.add.sprite(26.8819, 16.4253, "agentlobby", "agentlobby_background_286_13_idle_0001");
		agentlobbyBackground28613.setOrigin(0, 0);

		// agentlobbyBackground28614
		const agentlobbyBackground28614 = this.add.sprite(45.7819, 11.8725, "agentlobby", "agentlobby_background_286_14_idle_0001");
		agentlobbyBackground28614.setOrigin(0, 0);

		// agentlobbyExit
		const agentlobbyExit = this.add.sprite(1207, 107.7, "agentlobby", "DefineSprite_296/DefineSprite_296_0001");
		agentlobbyExit.setOrigin(0, 0);

		// agentlobbyAgentLobbyBtn
		const agentlobbyAgentLobbyBtn = this.add.image(1207, 112, "agentlobby", "Shape_292");
		agentlobbyAgentLobbyBtn.setOrigin(0, 0);
		agentlobbyAgentLobbyBtn.alpha = 0.001;

		// agentlobbyBackground345
		const agentlobbyBackground345 = this.add.image(-128.1, -41.5, "agentlobby", "DefineSprite_345");
		agentlobbyBackground345.setOrigin(0, 0);

		// agentlobby352
		const agentlobby352 = this.add.image(-9.5, 498, "agentlobby", "DefineSprite_352");
		agentlobby352.setOrigin(0, 0);
		agentlobby352.setDepth(270110);

		// agentlobby369
		const agentlobby369 = this.add.image(275.1, 98.2, "agentlobby", "DefineSprite_369");
		agentlobby369.setOrigin(0, 0);
		agentlobby369.setDepth(180170);

		// agentlobby378
		const agentlobby378 = this.add.image(951.6, 96.7, "agentlobby", "DefineSprite_378");
		agentlobby378.setOrigin(0, 0);
		agentlobby378.setDepth(180580);

		// agentlobby380
		const agentlobby380 = this.add.image(549.1, 278.1, "agentlobby", "DefineSprite_380");
		agentlobby380.setOrigin(0, 0);
		agentlobby380.setDepth(162301);

		// agentlobby382
		const agentlobby382 = this.add.image(519.8, 338.4, "agentlobby", "DefineSprite_382");
		agentlobby382.setOrigin(0, 0);
		agentlobby382.setDepth(198289);

		// agentlobby384
		const agentlobby384 = this.add.image(484.7, 410.8, "agentlobby", "DefineSprite_384");
		agentlobby384.setOrigin(0, 0);
		agentlobby384.setDepth(235275);

		// agentlobby3802
		const agentlobby3802 = this.add.image(971.7, 278.1, "agentlobby", "DefineSprite_380");
		agentlobby3802.setOrigin(0, 0);
		agentlobby3802.scaleX = -1;
		agentlobby3802.scaleY = 1.0016;
		agentlobby3802.setDepth(162459);

		// agentlobby3822
		const agentlobby3822 = this.add.image(1001, 338.4, "agentlobby", "DefineSprite_382");
		agentlobby3822.setOrigin(0, 0);
		agentlobby3822.scaleX = -1.0034;
		agentlobby3822.scaleY = 1.0014;
		agentlobby3822.setDepth(198471);

		// agentlobby3842
		const agentlobby3842 = this.add.image(1036.1, 410.8, "agentlobby", "DefineSprite_384");
		agentlobby3842.setOrigin(0, 0);
		agentlobby3842.scaleX = -1.003;
		agentlobby3842.scaleY = 1.0041;
		agentlobby3842.setDepth(235484);

		// agentlobby386
		const agentlobby386 = this.add.image(619.6, 308, "agentlobby", "DefineSprite_386");
		agentlobby386.setOrigin(0, 0);
		agentlobby386.setDepth(260380);

		// agentlobbyMissions
		const agentlobbyMissions = this.add.image(936.1, 332.7, "agentlobby", "agentlobby_missions_idle_0001");
		agentlobbyMissions.setOrigin(0, 0);
		agentlobbyMissions.setDepth(300700);

		// agentlobbyMissions2
		const agentlobbyMissions2 = this.add.sprite(1111.3, 332.7, "agentlobby", "agentlobby_missions_2_idle_0001");
		agentlobbyMissions2.setOrigin(0, 0);
		agentlobbyMissions2.setDepth(300700);

		// agentlobbyMissions2Cover
		const agentlobbyMissions2Cover = this.add.image(1483.6, 585.1, "agentlobby", "agentlobby_missions_2_cover_idle_0001");
		agentlobbyMissions2Cover.setOrigin(0, 0);
		agentlobbyMissions2Cover.setDepth(300700);

		// agentlobby433
		const agentlobby433 = this.add.image(-92.9, 395.3, "agentlobby", "DefineSprite_433");
		agentlobby433.setOrigin(0, 0);
		agentlobby433.setDepth(325380);

		// agentlobby349
		const agentlobby349 = this.add.image(28.6421, 629.0407, "agentlobby", "DefineSprite_349");
		agentlobby349.setOrigin(0, 0);
		agentlobby349.scaleX = -1.1235;
		agentlobby349.scaleY = 1.1318;
		agentlobby349.angle = -22.9835;
		agentlobby349.setDepth(325380);

		// agentlobby3492
		const agentlobby3492 = this.add.image(17.929, 640.13, "agentlobby", "DefineSprite_349");
		agentlobby3492.setOrigin(0, 0);
		agentlobby3492.scaleX = 1.1235;
		agentlobby3492.scaleY = 1.1318;
		agentlobby3492.angle = -22.9835;
		agentlobby3492.setDepth(325380);

		// agentlobby3493
		const agentlobby3493 = this.add.image(34.0421, 641.9407, "agentlobby", "DefineSprite_349");
		agentlobby3493.setOrigin(0, 0);
		agentlobby3493.scaleX = -1.1235;
		agentlobby3493.scaleY = 1.1318;
		agentlobby3493.angle = -22.9835;
		agentlobby3493.setDepth(325380);

		// agentlobby351
		const agentlobby351 = this.add.image(23.7967, 652.774, "agentlobby", "DefineSprite_351");
		agentlobby351.setOrigin(0, 0);
		agentlobby351.scaleX = 1.2269;
		agentlobby351.scaleY = 1.1235;
		agentlobby351.angle = -22.9835;
		agentlobby351.setDepth(325380);

		// agentlobby3494
		const agentlobby3494 = this.add.image(159.3186, 525.3739, "agentlobby", "DefineSprite_349");
		agentlobby3494.setOrigin(0, 0);
		agentlobby3494.scaleX = -1.1234;
		agentlobby3494.scaleY = 1.1317;
		agentlobby3494.angle = -21.9658;
		agentlobby3494.setDepth(325380);

		// agentlobby3495
		const agentlobby3495 = this.add.image(148.4316, 536.1826, "agentlobby", "DefineSprite_349");
		agentlobby3495.setOrigin(0, 0);
		agentlobby3495.scaleX = 1.1234;
		agentlobby3495.scaleY = 1.1317;
		agentlobby3495.angle = -21.9658;
		agentlobby3495.setDepth(325380);

		// agentlobby3496
		const agentlobby3496 = this.add.image(164.5186, 538.3739, "agentlobby", "DefineSprite_349");
		agentlobby3496.setOrigin(0, 0);
		agentlobby3496.scaleX = -1.1234;
		agentlobby3496.scaleY = 1.1317;
		agentlobby3496.angle = -21.9658;
		agentlobby3496.setDepth(325380);

		// agentlobby3497
		const agentlobby3497 = this.add.image(153.5316, 549.1826, "agentlobby", "DefineSprite_349");
		agentlobby3497.setOrigin(0, 0);
		agentlobby3497.scaleX = 1.1234;
		agentlobby3497.scaleY = 1.1317;
		agentlobby3497.angle = -21.9658;
		agentlobby3497.setDepth(325380);

		// agentlobby3498
		const agentlobby3498 = this.add.image(169.8186, 551.2739, "agentlobby", "DefineSprite_349");
		agentlobby3498.setOrigin(0, 0);
		agentlobby3498.scaleX = -1.1234;
		agentlobby3498.scaleY = 1.1317;
		agentlobby3498.angle = -21.9658;
		agentlobby3498.setDepth(325380);

		// agentlobby3499
		const agentlobby3499 = this.add.image(158.8316, 562.1826, "agentlobby", "DefineSprite_349");
		agentlobby3499.setOrigin(0, 0);
		agentlobby3499.scaleX = 1.1234;
		agentlobby3499.scaleY = 1.1317;
		agentlobby3499.angle = -21.9658;
		agentlobby3499.setDepth(325380);

		// agentlobby34910
		const agentlobby34910 = this.add.image(175.0186, 564.2739, "agentlobby", "DefineSprite_349");
		agentlobby34910.setOrigin(0, 0);
		agentlobby34910.scaleX = -1.1234;
		agentlobby34910.scaleY = 1.1317;
		agentlobby34910.angle = -21.9658;
		agentlobby34910.setDepth(325380);

		// agentlobby34911
		const agentlobby34911 = this.add.image(164.1316, 575.1826, "agentlobby", "DefineSprite_349");
		agentlobby34911.setOrigin(0, 0);
		agentlobby34911.scaleX = 1.1234;
		agentlobby34911.scaleY = 1.1317;
		agentlobby34911.angle = -21.9658;
		agentlobby34911.setDepth(325380);

		// agentlobby34912
		const agentlobby34912 = this.add.image(180.2186, 577.2739, "agentlobby", "DefineSprite_349");
		agentlobby34912.setOrigin(0, 0);
		agentlobby34912.scaleX = -1.1234;
		agentlobby34912.scaleY = 1.1317;
		agentlobby34912.angle = -21.9658;
		agentlobby34912.setDepth(325380);

		// agentlobby3512
		const agentlobby3512 = this.add.image(169.702, 587.9332, "agentlobby", "DefineSprite_351");
		agentlobby3512.setOrigin(0, 0);
		agentlobby3512.scaleX = 1.2268;
		agentlobby3512.scaleY = 1.1234;
		agentlobby3512.angle = -21.9658;
		agentlobby3512.setDepth(325380);

		// agentlobby437
		const agentlobby437 = this.add.image(130.2, 766.5, "agentlobby", "DefineSprite_437");
		agentlobby437.setOrigin(0, 0);
		agentlobby437.setDepth(412097);

		// agentlobby442
		const agentlobby442 = this.add.sprite(226.4, 711.8, "agentlobby", "DefineSprite_442/DefineSprite_442_0001");
		agentlobby442.setOrigin(0, 0);
		agentlobby442.scaleX = 1.0159;
		agentlobby442.scaleY = 0.9502;
		agentlobby442.angle = 31.5;
		agentlobby442.setDepth(390140);

		// agentlobby444
		const agentlobby444 = this.add.image(196.7, 697.5, "agentlobby", "DefineSprite_444");
		agentlobby444.setOrigin(0, 0);
		agentlobby444.setDepth(390140);

		// agentlobby447
		const agentlobby447 = this.add.image(149.9, 808.2, "agentlobby", "DefineSprite_447");
		agentlobby447.setOrigin(0, 0);
		agentlobby447.setDepth(430140);

		// agentlobby449
		const agentlobby449 = this.add.image(1069.3, 624.2, "agentlobby", "DefineSprite_449");
		agentlobby449.setOrigin(0, 0);
		agentlobby449.setDepth(365600);

		// agentlobby472
		const agentlobby472 = this.add.image(878.1, 532.5, "agentlobby", "DefineSprite_472");
		agentlobby472.setOrigin(0, 0);
		agentlobby472.setDepth(370525);

		// agentlobby476
		const agentlobby476 = this.add.image(1477.1, 598, "agentlobby", "DefineSprite_476");
		agentlobby476.setOrigin(0, 0);
		agentlobby476.setDepth(350750);

		// agentlobby478
		const agentlobby478 = this.add.image(1425.8, 705.1, "agentlobby", "DefineSprite_478");
		agentlobby478.setOrigin(0, 0);
		agentlobby478.setDepth(353726);

		// agentlobby480
		const agentlobby480 = this.add.image(1430.9, 725, "agentlobby", "DefineSprite_480");
		agentlobby480.setOrigin(0, 0);
		agentlobby480.setDepth(364729);

		// agentlobby496
		const agentlobby496 = this.add.image(1207.4, 758.8, "agentlobby", "DefineSprite_496");
		agentlobby496.setOrigin(0, 0);
		agentlobby496.setDepth(390700);

		// agentlobby498
		const agentlobby498 = this.add.image(28.6, 564.3, "agentlobby", "DefineSprite_498");
		agentlobby498.setOrigin(0, 0);
		agentlobby498.setDepth(353020);

		// agentlobby500
		const agentlobby500 = this.add.image(76.1, 535.3, "agentlobby", "DefineSprite_500");
		agentlobby500.setOrigin(0, 0);
		agentlobby500.setDepth(342043);

		// agentlobby502
		const agentlobby502 = this.add.image(125.2, 520.4, "agentlobby", "DefineSprite_502");
		agentlobby502.setOrigin(0, 0);
		agentlobby502.setDepth(332067);

		// agentlobby504
		const agentlobby504 = this.add.image(174.6, 504.8, "agentlobby", "DefineSprite_504");
		agentlobby504.setOrigin(0, 0);
		agentlobby504.setDepth(322090);

		// agentlobby506
		const agentlobby506 = this.add.image(224, 488.6, "agentlobby", "DefineSprite_506");
		agentlobby506.setOrigin(0, 0);
		agentlobby506.setDepth(312114);

		// agentlobby508
		const agentlobby508 = this.add.image(268.2, 509, "agentlobby", "DefineSprite_508");
		agentlobby508.setOrigin(0, 0);
		agentlobby508.setDepth(323136);

		// agentlobby510
		const agentlobby510 = this.add.image(312.4, 529.9, "agentlobby", "DefineSprite_510");
		agentlobby510.setOrigin(0, 0);
		agentlobby510.setDepth(334159);

		// agentlobby512
		const agentlobby512 = this.add.image(356.4, 550.7, "agentlobby", "DefineSprite_512");
		agentlobby512.setOrigin(0, 0);
		agentlobby512.setDepth(345182);

		// agentlobby514
		const agentlobby514 = this.add.image(400.5, 571.6, "agentlobby", "DefineSprite_514");
		agentlobby514.setOrigin(0, 0);
		agentlobby514.setDepth(356205);

		// agentlobby516
		const agentlobby516 = this.add.image(444.5, 598, "agentlobby", "DefineSprite_516");
		agentlobby516.setOrigin(0, 0);
		agentlobby516.setDepth(367228);

		// agentlobby518
		const agentlobby518 = this.add.image(-4, 468.8, "agentlobby", "DefineSprite_518");
		agentlobby518.setOrigin(0, 0);
		agentlobby518.setDepth(360005);

		// agentlobby522
		const agentlobby522 = this.add.image(227.1, 483.3, "agentlobby", "DefineSprite_522");
		agentlobby522.setOrigin(0, 0);
		agentlobby522.setDepth(380247);

		// agentlobbyForeground524
		const agentlobbyForeground524 = this.add.image(-121.5, 682.9, "agentlobby", "DefineSprite_524");
		agentlobbyForeground524.setOrigin(0, 0);
		agentlobbyForeground524.setDepth(900001);

		// agentlobbyBlock
		const agentlobbyBlock = this.add.image(0, 0, "agentlobby", "DefineSprite_527");
		agentlobbyBlock.setOrigin(0, 0);
		agentlobbyBlock.visible = false;

		// agentlobbySpyDrills2
		const agentlobbySpyDrills2 = this.add.image(168, 362, "agentlobby-hit-triggers", "agentlobbySpyDrills2");
		agentlobbySpyDrills2.visible = false;

		// agentlobbySystemDefender
		const agentlobbySystemDefender = this.add.image(363, 300, "agentlobby-hit-triggers", "agentlobbySystemDefender");
		agentlobbySystemDefender.visible = false;

		// agentlobbyAgentLobby
		const agentlobbyAgentLobby = this.add.image(1180, 288, "agentlobby", "DefineSprite_533");
		agentlobbyAgentLobby.setOrigin(0, 0);
		agentlobbyAgentLobby.visible = false;

		// agentlobbyMissionsTrigger
		const agentlobbyMissionsTrigger = this.add.image(1396, 655, "agentlobby-hit-triggers", "agentlobbyMissionsTrigger");
		agentlobbyMissionsTrigger.visible = false;

		// agentlobbySeatMeeting02Btn
		const agentlobbySeatMeeting02Btn = this.add.image(866, 312, "agentlobby", "Shape_537");
		agentlobbySeatMeeting02Btn.setOrigin(0, 0);
		agentlobbySeatMeeting02Btn.alpha = 0.001;

		// agentlobbySeatMeeting04Btn
		const agentlobbySeatMeeting04Btn = this.add.image(886, 384, "agentlobby", "Shape_537");
		agentlobbySeatMeeting04Btn.setOrigin(0, 0);
		agentlobbySeatMeeting04Btn.alpha = 0.001;

		// agentlobbySeatMeeting06Btn
		const agentlobbySeatMeeting06Btn = this.add.image(908, 458, "agentlobby", "Shape_537");
		agentlobbySeatMeeting06Btn.setOrigin(0, 0);
		agentlobbySeatMeeting06Btn.alpha = 0.001;

		// agentlobbySeatMeeting01Btn
		const agentlobbySeatMeeting01Btn = this.add.image(574, 312, "agentlobby", "Shape_537");
		agentlobbySeatMeeting01Btn.setOrigin(0, 0);
		agentlobbySeatMeeting01Btn.alpha = 0.001;

		// agentlobbySeatMeeting03Btn
		const agentlobbySeatMeeting03Btn = this.add.image(554, 384, "agentlobby", "Shape_537");
		agentlobbySeatMeeting03Btn.setOrigin(0, 0);
		agentlobbySeatMeeting03Btn.alpha = 0.001;

		// agentlobbySeatMeeting05Btn
		const agentlobbySeatMeeting05Btn = this.add.image(532, 458, "agentlobby", "Shape_537");
		agentlobbySeatMeeting05Btn.setOrigin(0, 0);
		agentlobbySeatMeeting05Btn.alpha = 0.001;

		// agentlobbySeatPrison02Btn
		const agentlobbySeatPrison02Btn = this.add.image(154, 542, "agentlobby", "Shape_537");
		agentlobbySeatPrison02Btn.setOrigin(0, 0);
		agentlobbySeatPrison02Btn.alpha = 0.001;

		// agentlobbySeatPrison01Btn
		const agentlobbySeatPrison01Btn = this.add.image(24, 596, "agentlobby", "Shape_537");
		agentlobbySeatPrison01Btn.setOrigin(0, 0);
		agentlobbySeatPrison01Btn.alpha = 0.001;

		// agentlobbySeatSecurity01Btn
		const agentlobbySeatSecurity01Btn = this.add.image(160, 820, "agentlobby", "Shape_537");
		agentlobbySeatSecurity01Btn.setOrigin(0, 0);
		agentlobbySeatSecurity01Btn.alpha = 0.001;

		// agentlobbyMissionsBtn
		const agentlobbyMissionsBtn = this.add.image(1290, 332.7, "agentlobby", "Shape_539");
		agentlobbyMissionsBtn.setOrigin(0, 0);
		agentlobbyMissionsBtn.alpha = 0.001;

		// agentlobbyEpfCatalogIcon
		const agentlobbyEpfCatalogIcon = this.add.image(1368.7, 713.7, "agentlobby", "Shape_555");
		agentlobbyEpfCatalogIcon.setOrigin(0, 0);
		agentlobbyEpfCatalogIcon.alpha = 0.001;
		agentlobbyEpfCatalogIcon.setDepth(950000);

		// agentlobbyEpfCatalogIconUp
		const agentlobbyEpfCatalogIconUp = this.add.image(1374.9, 719.7, "agentlobby", "Shape_542");
		agentlobbyEpfCatalogIconUp.setOrigin(0, 0);
		agentlobbyEpfCatalogIconUp.setDepth(950000);

		// agentlobbyEpfCatalogIconOver
		const agentlobbyEpfCatalogIconOver = this.add.image(1322.5328, 661.0225, "agentlobby", "DefineSprite_553");
		agentlobbyEpfCatalogIconOver.setOrigin(0, 0);
		agentlobbyEpfCatalogIconOver.visible = false;
		agentlobbyEpfCatalogIconOver.setDepth(950000);

		// agentlobbyEpfCatalogIconDown
		const agentlobbyEpfCatalogIconDown = this.add.image(1382.7, 727.3, "agentlobby", "Shape_554");
		agentlobbyEpfCatalogIconDown.setOrigin(0, 0);
		agentlobbyEpfCatalogIconDown.visible = false;
		agentlobbyEpfCatalogIconDown.setDepth(950000);

		// agentlobbyEpfHandbookIcon
		const agentlobbyEpfHandbookIcon = this.add.image(1358.2422, 816.0547, "agentlobby", "Shape_561");
		agentlobbyEpfHandbookIcon.setOrigin(0, 0);
		agentlobbyEpfHandbookIcon.scaleX = 1.0009;
		agentlobbyEpfHandbookIcon.scaleY = 0.999;
		agentlobbyEpfHandbookIcon.alpha = 0.001;
		agentlobbyEpfHandbookIcon.setDepth(950000);

		// agentlobbyEpfHandbookIconUp
		const agentlobbyEpfHandbookIconUp = this.add.image(1358.2422, 816.0547, "agentlobby", "Shape_557");
		agentlobbyEpfHandbookIconUp.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp.setDepth(950000);

		// agentlobbyEpfHandbookIconUp2
		const agentlobbyEpfHandbookIconUp2 = this.add.image(1362.2456, 836.0352, "agentlobby", "Shape_558");
		agentlobbyEpfHandbookIconUp2.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp2.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp2.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp2.setDepth(950000);

		// agentlobbyEpfHandbookIconUp3
		const agentlobbyEpfHandbookIconUp3 = this.add.image(1366.7494, 848.0234, "agentlobby", "Shape_558");
		agentlobbyEpfHandbookIconUp3.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp3.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp3.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp3.setDepth(950000);

		// agentlobbyEpfHandbookIconDownOver
		const agentlobbyEpfHandbookIconDownOver = this.add.image(1329.3175, 816.1546, "agentlobby", "Shape_560");
		agentlobbyEpfHandbookIconDownOver.setOrigin(0, 0);
		agentlobbyEpfHandbookIconDownOver.scaleX = 1.0009;
		agentlobbyEpfHandbookIconDownOver.scaleY = 0.999;
		agentlobbyEpfHandbookIconDownOver.visible = false;
		agentlobbyEpfHandbookIconDownOver.setDepth(950000);

		// agentlobbyEpfHandbookIconUp4
		const agentlobbyEpfHandbookIconUp4 = this.add.image(1371.2533, 860.0117, "agentlobby", "Shape_558");
		agentlobbyEpfHandbookIconUp4.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp4.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp4.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp4.setDepth(950000);

		// agentlobbyEpfHandbookIconUp5
		const agentlobbyEpfHandbookIconUp5 = this.add.image(1376.3576, 872, "agentlobby", "Shape_558");
		agentlobbyEpfHandbookIconUp5.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp5.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp5.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp5.setDepth(950000);

		// agentlobbyEpfHandbookIconUp6
		const agentlobbyEpfHandbookIconUp6 = this.add.image(1381.7622, 883.6886, "agentlobby", "Shape_558");
		agentlobbyEpfHandbookIconUp6.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp6.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp6.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp6.setDepth(950000);

		// agentlobbyEpfHandbookIconUp7
		const agentlobbyEpfHandbookIconUp7 = this.add.image(1400.5783, 835.3358, "agentlobby", "Shape_559");
		agentlobbyEpfHandbookIconUp7.setOrigin(0, 0);
		agentlobbyEpfHandbookIconUp7.scaleX = 1.0009;
		agentlobbyEpfHandbookIconUp7.scaleY = 0.999;
		agentlobbyEpfHandbookIconUp7.setDepth(950000);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_2_idle",
			"phaserAnimationKey": "agentlobby_background_98_2_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_2_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_3_idle",
			"phaserAnimationKey": "agentlobby_background_98_3_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_3_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_4_idle",
			"phaserAnimationKey": "agentlobby_background_98_4_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_4_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_5_idle",
			"phaserAnimationKey": "agentlobby_background_98_5_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_5_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_6_idle",
			"phaserAnimationKey": "agentlobby_background_98_6_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_6_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_7_idle",
			"phaserAnimationKey": "agentlobby_background_98_7_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_7_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_8_idle",
			"phaserAnimationKey": "agentlobby_background_98_8_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_8_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_9_idle",
			"phaserAnimationKey": "agentlobby_background_98_9_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_9_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_10_idle",
			"phaserAnimationKey": "agentlobby_background_98_10_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_10_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_11_idle",
			"phaserAnimationKey": "agentlobby_background_98_11_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_11_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_12_idle",
			"phaserAnimationKey": "agentlobby_background_98_12_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_12_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_13_idle",
			"phaserAnimationKey": "agentlobby_background_98_13_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_13_idle_",
			"frames": Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_14_idle",
			"phaserAnimationKey": "agentlobby_background_98_14_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_14_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_15_idle",
			"phaserAnimationKey": "agentlobby_background_98_15_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_15_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_16_idle",
			"phaserAnimationKey": "agentlobby_background_98_16_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_16_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_17_idle",
			"phaserAnimationKey": "agentlobby_background_98_17_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_17_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_18_idle",
			"phaserAnimationKey": "agentlobby_background_98_18_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_18_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_19_idle",
			"phaserAnimationKey": "agentlobby_background_98_19_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_19_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_20_idle",
			"phaserAnimationKey": "agentlobby_background_98_20_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_20_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_21_idle",
			"phaserAnimationKey": "agentlobby_background_98_21_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_21_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_22_idle",
			"phaserAnimationKey": "agentlobby_background_98_22_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_22_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_23_idle",
			"phaserAnimationKey": "agentlobby_background_98_23_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_23_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_24_idle",
			"phaserAnimationKey": "agentlobby_background_98_24_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_24_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_25_idle",
			"phaserAnimationKey": "agentlobby_background_98_25_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_25_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_98_26_idle",
			"phaserAnimationKey": "agentlobby_background_98_26_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_98_26_idle_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_28_idle",
			"phaserAnimationKey": "agentlobby_tv_28_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_28_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_29_idle",
			"phaserAnimationKey": "agentlobby_tv_29_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_29_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_30_idle",
			"phaserAnimationKey": "agentlobby_tv_30_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_30_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_31_idle",
			"phaserAnimationKey": "agentlobby_tv_31_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_31_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_32_idle",
			"phaserAnimationKey": "agentlobby_tv_32_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_32_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_33_idle",
			"phaserAnimationKey": "agentlobby_tv_33_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_33_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_34_idle",
			"phaserAnimationKey": "agentlobby_tv_34_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_34_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_35_idle",
			"phaserAnimationKey": "agentlobby_tv_35_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_35_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_tv_36_idle",
			"phaserAnimationKey": "agentlobby_tv_36_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_tv_36_idle_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_2_idle",
			"phaserAnimationKey": "agentlobby_sys_def_2_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_2_idle_",
			"frames": Array.from({ length: 320 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_3_idle",
			"phaserAnimationKey": "agentlobby_sys_def_3_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_3_idle_",
			"frames": Array.from({ length: 320 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_4_idle",
			"phaserAnimationKey": "agentlobby_sys_def_4_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_4_idle_",
			"frames": Array.from({ length: 320 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_4_sys_def_btn_over_in",
			"phaserAnimationKey": "agentlobby_sys_def_4_sys_def_btn_over_in_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_4_sys_def_btn_over_in_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_4_sys_def_btn_over",
			"phaserAnimationKey": "agentlobby_sys_def_4_sys_def_btn_over_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_4_sys_def_btn_over_",
			"frames": Array.from({ length: 320 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_sys_def_4_sys_def_btn_out",
			"phaserAnimationKey": "agentlobby_sys_def_4_sys_def_btn_out_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_sys_def_4_sys_def_btn_out_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_2_2_idle",
			"phaserAnimationKey": "agentlobby_spy_drills_2_2_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_2_2_idle_",
			"frames": Array.from({ length: 400 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_3_idle",
			"phaserAnimationKey": "agentlobby_spy_drills_3_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_3_idle_",
			"frames": Array.from({ length: 400 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_4_idle",
			"phaserAnimationKey": "agentlobby_spy_drills_4_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_4_idle_",
			"frames": Array.from({ length: 400 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_over_in",
			"phaserAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_over_in_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_4_spy_drills_btn_over_in_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_over",
			"phaserAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_over_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_4_spy_drills_btn_over_",
			"frames": Array.from({ length: 400 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_out",
			"phaserAnimationKey": "agentlobby_spy_drills_4_spy_drills_btn_out_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_spy_drills_4_spy_drills_btn_out_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_2_idle",
			"phaserAnimationKey": "agentlobby_background_286_2_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_2_idle_",
			"frames": Array.from({ length: 84 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_6_idle",
			"phaserAnimationKey": "agentlobby_background_286_6_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_6_idle_",
			"frames": Array.from({ length: 73 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_9_idle",
			"phaserAnimationKey": "agentlobby_background_286_9_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_9_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_10_idle",
			"phaserAnimationKey": "agentlobby_background_286_10_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_10_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_11_idle",
			"phaserAnimationKey": "agentlobby_background_286_11_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_11_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_12_idle",
			"phaserAnimationKey": "agentlobby_background_286_12_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_12_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_13_idle",
			"phaserAnimationKey": "agentlobby_background_286_13_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_13_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_background_286_14_idle",
			"phaserAnimationKey": "agentlobby_background_286_14_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_background_286_14_idle_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_missions_2_idle",
			"phaserAnimationKey": "agentlobby_missions_2_idle_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_missions_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_missions_2_missions_btn_over",
			"phaserAnimationKey": "agentlobby_missions_2_missions_btn_over_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_missions_2_missions_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_missions_2_missions_btn_out",
			"phaserAnimationKey": "agentlobby_missions_2_missions_btn_out_play",
			"textureKey": "agentlobby",
			"framePrefix": "agentlobby_missions_2_missions_btn_out_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_442_animation",
			"phaserAnimationKey": "agentlobby_442_animation_play",
			"textureKey": "agentlobby",
			"framePrefix": "DefineSprite_442/DefineSprite_442_",
			"frames": Array.from({ length: 121 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_exit_animation",
			"phaserAnimationKey": "agentlobby_exit_animation_play",
			"textureKey": "agentlobby",
			"framePrefix": "DefineSprite_296/DefineSprite_296_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "agentlobby_exit_animation_2",
			"phaserAnimationKey": "agentlobby_exit_animation_2_play",
			"textureKey": "agentlobby",
			"framePrefix": "DefineSprite_296/DefineSprite_296_",
			"frames": [...Array.from({ length: 10 }, (_, i) => String(i + 31).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		agentlobbyBackground982.play("agentlobby_background_98_2_idle_play");
		agentlobbyBackground983.play("agentlobby_background_98_3_idle_play");
		agentlobbyBackground984.play("agentlobby_background_98_4_idle_play");
		agentlobbyBackground985.play("agentlobby_background_98_5_idle_play");
		agentlobbyBackground986.play("agentlobby_background_98_6_idle_play");
		agentlobbyBackground987.play("agentlobby_background_98_7_idle_play");
		agentlobbyBackground988.play("agentlobby_background_98_8_idle_play");
		agentlobbyBackground989.play("agentlobby_background_98_9_idle_play");
		agentlobbyBackground9810.play("agentlobby_background_98_10_idle_play");
		agentlobbyBackground9811.play("agentlobby_background_98_11_idle_play");
		agentlobbyBackground9812.play("agentlobby_background_98_12_idle_play");
		agentlobbyBackground9813.play("agentlobby_background_98_13_idle_play");
		agentlobbyBackground9814.play("agentlobby_background_98_14_idle_play");
		agentlobbyBackground9815.play("agentlobby_background_98_15_idle_play");
		agentlobbyBackground9816.play("agentlobby_background_98_16_idle_play");
		agentlobbyBackground9817.play("agentlobby_background_98_17_idle_play");
		agentlobbyBackground9818.play("agentlobby_background_98_18_idle_play");
		agentlobbyBackground9819.play("agentlobby_background_98_19_idle_play");
		agentlobbyBackground9820.play("agentlobby_background_98_20_idle_play");
		agentlobbyBackground9821.play("agentlobby_background_98_21_idle_play");
		agentlobbyBackground9822.play("agentlobby_background_98_22_idle_play");
		agentlobbyBackground9823.play("agentlobby_background_98_23_idle_play");
		agentlobbyBackground9824.play("agentlobby_background_98_24_idle_play");
		agentlobbyBackground9825.play("agentlobby_background_98_25_idle_play");
		agentlobbyBackground9826.play("agentlobby_background_98_26_idle_play");
		this.tweens.add({ targets: agentlobbyTv2, x: [856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv3, x: [870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv4, x: [884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv5, x: [898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv6, x: [912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv7, x: [926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv8, x: [940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv9, x: [954, 841], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv10, x: [654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv11, x: [622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv12, x: [590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv13, x: [558.5, 686.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv14, x: [654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv15, x: [622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv16, x: [590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv17, x: [558.5, 686.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv18, x: [594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv19, x: [605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv20, x: [612.6, 611.6, 610.6, 609.6, 608.6, 607.6, 606.6, 605.6, 604.6, 603.6, 602.6, 601.6, 600.6, 599.6, 598.6, 597.6, 596.6, 595.6, 594.6, 593.6, 592.6, 591.6, 590.6, 589.6, 588.6, 587.6, 586.6, 585.6, 684.6, 683.6, 682.6, 681.6, 680.6, 679.6, 678.6, 677.6, 676.6, 675.6, 674.6, 673.6, 672.6, 671.6, 670.6, 669.6, 668.6, 667.6, 666.6, 665.6, 664.6, 663.6, 662.6, 661.6, 660.6, 659.6, 658.6, 657.6, 656.6, 655.6, 654.6, 653.6, 652.6, 651.6, 650.6, 649.6, 648.6, 647.6, 646.6, 645.6, 644.6, 643.6, 642.6, 641.6, 640.6, 639.6, 638.6, 637.6, 636.6, 635.6, 634.6, 633.6, 632.6, 631.6, 630.6, 629.6, 628.6, 627.6, 626.6, 625.6, 624.6, 623.6, 622.6, 621.6, 620.6, 619.6, 618.6, 617.6, 616.6, 615.6, 614.6, 613.6, 612.6], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv21, x: [624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv22, x: [635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv23, x: [644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv24, x: [654.6, 653.6, 652.6, 651.6, 650.6, 649.6, 648.6, 647.6, 646.6, 645.6, 644.6, 643.6, 642.6, 641.6, 640.6, 639.6, 638.6, 637.6, 636.6, 635.6, 634.6, 633.6, 632.6, 631.6, 630.6, 629.6, 628.6, 627.6, 626.6, 625.6, 624.6, 623.6, 622.6, 621.6, 620.6, 619.6, 618.6, 617.6, 616.6, 615.6, 614.6, 613.6, 612.6, 611.6, 610.6, 609.6, 608.6, 607.6, 606.6, 605.6, 604.6, 603.6, 602.6, 601.6, 600.6, 599.6, 598.6, 597.6, 596.6, 595.6, 594.6, 593.6, 592.6, 591.6, 590.6, 589.6, 588.6, 587.6, 586.6, 585.6, 684.6, 683.6, 682.6, 681.6, 680.6, 679.6, 678.6, 677.6, 676.6, 675.6, 674.6, 673.6, 672.6, 671.6, 670.6, 669.6, 668.6, 667.6, 666.6, 665.6, 664.6, 663.6, 662.6, 661.6, 660.6, 659.6, 658.6, 657.6, 656.6, 655.6, 654.6], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv25, x: [665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv26, x: [674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyTv27, x: [684.6, 584.6], duration: 4167, repeat: -1, interpolation: "linear" });
		agentlobbyTv28.play("agentlobby_tv_28_idle_play");
		agentlobbyTv29.play("agentlobby_tv_29_idle_play");
		agentlobbyTv30.play("agentlobby_tv_30_idle_play");
		agentlobbyTv31.play("agentlobby_tv_31_idle_play");
		agentlobbyTv32.play("agentlobby_tv_32_idle_play");
		agentlobbyTv33.play("agentlobby_tv_33_idle_play");
		agentlobbyTv34.play("agentlobby_tv_34_idle_play");
		agentlobbyTv35.play("agentlobby_tv_35_idle_play");
		agentlobbyTv36.play("agentlobby_tv_36_idle_play");
		agentlobbySysDef2.play("agentlobby_sys_def_2_idle_play");
		agentlobbySysDef3.play("agentlobby_sys_def_3_idle_play");
		agentlobbySysDef4.play("agentlobby_sys_def_4_idle_play");
		agentlobbySpyDrills22.play("agentlobby_spy_drills_2_2_idle_play");
		agentlobbySpyDrills3.play("agentlobby_spy_drills_3_idle_play");
		agentlobbySpyDrills4.play("agentlobby_spy_drills_4_idle_play");
		agentlobbyBackground2862.play("agentlobby_background_286_2_idle_play");
		this.tweens.add({ targets: agentlobbyBackground2863, x: [157.53, 158.65, 159.86, 160.97, 162.09, 163.3, 164.42, 165.54, 166.74, 167.86, 168.98, 170.18, 171.3, 88.67, 89.79, 90.99, 92.11, 93.23, 94.44, 95.56, 96.68, 97.88, 99, 100.12, 101.32, 102.44, 103.56, 104.77, 105.89, 107, 108.21, 109.33, 110.45, 111.65, 112.77, 113.89, 115.1, 116.22, 117.33, 118.54, 119.66, 120.78, 121.98, 123.1, 124.22, 125.43, 126.54, 127.66, 128.87, 129.99, 131.11, 132.31, 133.43, 134.55, 135.75, 136.87, 137.99, 139.2, 140.32, 141.44, 142.64, 143.76, 144.88, 146.08, 147.2, 148.32, 149.53, 150.65, 151.76, 152.97, 154.09, 155.21, 156.41, 157.53], y: [11.64, 11.21, 10.74, 10.32, 9.89, 9.42, 8.99, 8.56, 8.1, 7.67, 7.24, 6.78, 6.35, 38.07, 37.64, 37.18, 36.75, 36.32, 35.86, 35.43, 35, 34.53, 34.1, 33.68, 33.21, 32.78, 32.35, 31.89, 31.46, 31.03, 30.57, 30.14, 29.71, 29.25, 28.82, 28.39, 27.93, 27.5, 27.07, 26.6, 26.17, 25.75, 25.28, 24.85, 24.42, 23.96, 23.53, 23.1, 22.64, 22.21, 21.78, 21.32, 20.89, 20.46, 20, 19.57, 19.14, 18.67, 18.24, 17.82, 17.35, 16.92, 16.49, 16.03, 15.6, 15.17, 14.71, 14.28, 13.85, 13.39, 12.96, 12.53, 12.07, 11.64], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyBackground2864, x: [142.86, 143.98, 145.18, 146.3, 147.42, 148.62, 149.74, 150.86, 152.07, 153.19, 154.3, 155.51, 156.63, 157.75, 158.95, 160.07, 161.19, 162.4, 163.51, 164.63, 165.84, 166.96, 168.08, 169.28, 170.4, 87.77, 88.89, 90.09, 91.21, 92.33, 93.53, 94.65, 95.77, 96.98, 98.1, 99.22, 100.42, 101.54, 102.66, 103.86, 104.98, 106.1, 107.31, 108.43, 109.54, 110.75, 111.87, 112.99, 114.19, 115.31, 116.43, 117.64, 118.75, 119.87, 121.08, 122.2, 123.32, 124.52, 125.64, 126.76, 127.96, 129.08, 130.2, 131.41, 132.53, 133.65, 134.85, 135.97, 137.09, 138.29, 139.41, 140.53, 141.74, 142.86], y: [15.05, 14.62, 14.16, 13.73, 13.3, 12.83, 12.41, 11.98, 11.51, 11.08, 10.65, 10.19, 9.76, 9.33, 8.87, 8.44, 8.01, 7.55, 7.12, 6.69, 6.23, 5.8, 5.37, 4.91, 4.48, 36.2, 35.77, 35.3, 34.87, 34.44, 33.98, 33.55, 33.12, 32.66, 32.23, 31.8, 31.34, 30.91, 30.48, 30.02, 29.59, 29.16, 28.69, 28.27, 27.84, 27.37, 26.94, 26.51, 26.05, 25.62, 25.19, 24.73, 24.3, 23.87, 23.41, 22.98, 22.55, 22.09, 21.66, 21.23, 20.76, 20.34, 19.91, 19.44, 19.01, 18.58, 18.12, 17.69, 17.26, 16.8, 16.37, 15.94, 15.48, 15.05], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyBackground2865, x: [129.93, 131.05, 132.26, 133.37, 134.49, 135.7, 136.82, 137.94, 139.14, 140.26, 141.38, 142.58, 143.7, 144.82, 146.03, 147.15, 148.27, 149.47, 150.59, 151.71, 152.91, 154.03, 155.15, 156.36, 157.48, 158.6, 159.8, 160.92, 162.04, 163.24, 164.36, 165.48, 166.69, 167.81, 168.92, 170.13, 171.25, 88.62, 89.73, 90.94, 92.06, 93.18, 94.38, 95.5, 96.62, 97.83, 98.94, 100.06, 101.27, 102.39, 103.51, 104.71, 105.83, 106.95, 108.15, 109.27, 110.39, 111.6, 112.72, 113.84, 115.04, 116.16, 117.28, 118.48, 119.6, 120.72, 121.93, 123.05, 124.16, 125.37, 126.49, 127.61, 128.81, 129.93], y: [22.24, 21.81, 21.34, 20.92, 20.49, 20.02, 19.59, 19.16, 18.7, 18.27, 17.84, 17.38, 16.95, 16.52, 16.06, 15.63, 15.2, 14.74, 14.31, 13.88, 13.41, 12.99, 12.56, 12.09, 11.66, 11.23, 10.77, 10.34, 9.91, 9.45, 9.02, 8.59, 8.13, 7.7, 7.27, 6.81, 6.38, 38.1, 37.67, 37.2, 36.77, 36.35, 35.88, 35.45, 35.02, 34.56, 34.13, 33.7, 33.24, 32.81, 32.38, 31.92, 31.49, 31.06, 30.6, 30.17, 29.74, 29.27, 28.84, 28.42, 27.95, 27.52, 27.09, 26.63, 26.2, 25.77, 25.31, 24.88, 24.45, 23.99, 23.56, 23.13, 22.67, 22.24], duration: 3042, repeat: -1, interpolation: "linear" });
		agentlobbyBackground2866.play("agentlobby_background_286_6_idle_play");
		this.tweens.add({ targets: agentlobbyBackground2867, x: [102.43, 103.55, 104.76, 105.87, 106.99, 108.2, 109.32, 110.44, 111.64, 112.76, 113.88, 115.08, 116.2, 117.32, 118.53, 119.65, 120.77, 121.97, 123.09, 124.21, 125.41, 126.53, 127.65, 128.86, 129.98, 131.1, 132.3, 133.42, 134.54, 135.74, 136.86, 137.98, 139.19, 140.31, 141.42, 142.63, 143.75, 144.87, 146.07, 147.19, 148.31, 149.52, 150.63, 151.75, 152.96, 154.08, 155.2, 156.4, 157.52, 158.64, 159.84, 160.96, 162.08, 163.29, 164.41, 165.53, 166.73, 167.85, 168.97, 170.17, 171.29, 88.66, 89.78, 90.98, 92.1, 93.22, 94.43, 95.55, 96.66, 97.87, 98.99, 100.11, 101.31, 102.43], y: [32.74, 32.31, 31.84, 31.42, 30.99, 30.52, 30.09, 29.66, 29.2, 28.77, 28.34, 27.88, 27.45, 27.02, 26.56, 26.13, 25.7, 25.24, 24.81, 24.38, 23.91, 23.49, 23.06, 22.59, 22.16, 21.73, 21.27, 20.84, 20.41, 19.95, 19.52, 19.09, 18.63, 18.2, 17.77, 17.31, 16.88, 16.45, 15.98, 15.56, 15.13, 14.66, 14.23, 13.8, 13.34, 12.91, 12.48, 12.02, 11.59, 11.16, 10.7, 10.27, 9.84, 9.38, 8.95, 8.52, 8.05, 7.63, 7.2, 6.73, 6.3, 38.02, 37.59, 37.13, 36.7, 36.27, 35.81, 35.38, 34.95, 34.49, 34.06, 33.63, 33.17, 32.74], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobbyBackground2868, x: [86.44, 87.56, 88.77, 89.89, 91, 92.21, 93.33, 94.45, 95.65, 96.77, 97.89, 99.1, 100.21, 101.33, 102.54, 103.66, 104.78, 105.98, 107.1, 108.22, 109.42, 110.54, 111.66, 112.87, 113.99, 115.11, 116.31, 117.43, 118.55, 119.75, 120.87, 121.99, 123.2, 124.32, 125.43, 126.64, 127.76, 128.88, 130.08, 131.2, 132.32, 133.53, 134.65, 135.76, 136.97, 138.09, 139.21, 140.41, 141.53, 142.65, 143.86, 144.97, 146.09, 147.3, 148.42, 149.54, 150.74, 151.86, 152.98, 154.18, 155.3, 156.42, 157.63, 158.75, 159.87, 161.07, 162.19, 163.31, 164.51, 165.63, 166.75, 167.96, 169.08, 170.19], y: [33.32, 32.89, 32.42, 31.99, 31.56, 31.1, 30.67, 30.24, 29.78, 29.35, 28.92, 28.46, 28.03, 27.6, 27.14, 26.71, 26.28, 25.82, 25.39, 24.96, 24.49, 24.06, 23.63, 23.17, 22.74, 22.31, 21.85, 21.42, 20.99, 20.53, 20.1, 19.67, 19.21, 18.78, 18.35, 17.89, 17.46, 17.03, 16.56, 16.13, 15.7, 15.24, 14.81, 14.38, 13.92, 13.49, 13.06, 12.6, 12.17, 11.74, 11.28, 10.85, 10.42, 9.96, 9.53, 9.1, 8.63, 8.2, 7.77, 7.31, 6.88, 6.45, 5.99, 5.56, 5.13, 4.67, 4.24, 3.81, 3.35, 2.92, 2.49, 2.03, 1.6, 1.17], duration: 3042, repeat: -1, interpolation: "linear" });
		agentlobbyBackground2869.play("agentlobby_background_286_9_idle_play");
		agentlobbyBackground28610.play("agentlobby_background_286_10_idle_play");
		agentlobbyBackground28611.play("agentlobby_background_286_11_idle_play");
		agentlobbyBackground28612.play("agentlobby_background_286_12_idle_play");
		agentlobbyBackground28613.play("agentlobby_background_286_13_idle_play");
		agentlobbyBackground28614.play("agentlobby_background_286_14_idle_play");
		agentlobby442.play("agentlobby_442_animation_play");
		// Creating animations ends here

		// agentlobbyWalkingTrigger
		const agentlobbyWalkingTrigger = this.physics.add.sprite(760, 480, "agentlobby_walking_trigger");
		agentlobbyWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "agentlobby_walking_trigger");
		this.triggers.push([agentlobbyWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// agentlobbyAgentLobbyExit
		const agentlobbyAgentLobbyExit = this.add.image(1278, 305, "agentlobby-hit-triggers", "agentlobbyAgentLobbyExit");
		agentlobbyAgentLobbyExit.visible = false;
		this.triggers.push([agentlobbyAgentLobbyExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_EVERYDAY_PHONING_FACILITY, 980, 490);
		}]);

		this.triggers.push([agentlobbySpyDrills2, () => {
			onGamePromptTrigger(this, "agentlobby_spy_drills_game_trigger", SPY_DRILLS_PROMPT, SCENE_GAME_SPY_DRILLS);
		}]);

		this.triggers.push([agentlobbySystemDefender, () => {
			onGamePromptTrigger(this, "agentlobby_system_defender_game_trigger", SYSTEM_DEFENDER_PROMPT, SCENE_GAME_SYSTEM_DEFENDER);
		}]);

		this.triggers.push([agentlobbyMissionsTrigger, () => {
			if(isNewTriggerEntry(this, "agentlobby_missions")) {
				this.sceneManager.launch(SCENE_INTERFACE_PSA_MISSIONS);
			}
		}]);

		// Setting all interactives sprites starts here
		agentlobbySysDefBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbySpyDrillsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbyAgentLobbyBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbySeatMeeting02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatMeeting04Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatMeeting06Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatMeeting01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatMeeting03Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatMeeting05Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatPrison02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatPrison01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbySeatSecurity01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobbyMissionsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbyEpfCatalogIcon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobbyEpfHandbookIcon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, agentlobbySpyDrillsBtn, "spydrills_hint", 134, 140);
		addHint(this, agentlobbySysDefBtn, "systemdefend_hint", 352, 40);
		addHint(this, agentlobbyMissionsBtn, "missions_hint", 1320, 424);

		agentlobbyMissionsBtn.on("pointerover", () => {
			this.audioManager.play("agentlobby_sfx_PSA");
			agentlobbyMissions2.chain();
			agentlobbyMissions2.play("agentlobby_missions_2_missions_btn_over_play");
		});

		agentlobbyEpfCatalogIcon.on("pointerover", () => {
			agentlobbyEpfCatalogIconUp.visible = false;
			agentlobbyEpfCatalogIconOver.visible = true;
		});

		agentlobbyEpfCatalogIcon.on("pointerout", () => {
			agentlobbyEpfCatalogIconUp.visible = true;
			agentlobbyEpfCatalogIconOver.visible = false;
		});

		agentlobbyEpfHandbookIcon.on("pointerover", () => {
			agentlobbyEpfHandbookIconUp.visible = false;
			agentlobbyEpfHandbookIconUp2.visible = false;
			agentlobbyEpfHandbookIconUp3.visible = false;
			agentlobbyEpfHandbookIconUp4.visible = false;
			agentlobbyEpfHandbookIconUp5.visible = false;
			agentlobbyEpfHandbookIconUp6.visible = false;
			agentlobbyEpfHandbookIconUp7.visible = false;
			agentlobbyEpfHandbookIconDownOver.visible = true;
		});

		agentlobbyEpfHandbookIcon.on("pointerout", () => {
			agentlobbyEpfHandbookIconUp.visible = true;
			agentlobbyEpfHandbookIconUp2.visible = true;
			agentlobbyEpfHandbookIconUp3.visible = true;
			agentlobbyEpfHandbookIconUp4.visible = true;
			agentlobbyEpfHandbookIconUp5.visible = true;
			agentlobbyEpfHandbookIconUp6.visible = true;
			agentlobbyEpfHandbookIconUp7.visible = true;
			agentlobbyEpfHandbookIconDownOver.visible = false;
		});

		agentlobbySpyDrillsBtn.on("pointerover", () => {
			agentlobbySpyDrills4.chain();
			agentlobbySpyDrills4.play("agentlobby_spy_drills_4_spy_drills_btn_over_in_play");
			agentlobbySpyDrills4.chain({ key: "agentlobby_spy_drills_4_spy_drills_btn_over_play", startFrame: 0 });
		});

		agentlobbySpyDrillsBtn.on("pointerout", () => {
			agentlobbySpyDrills4.chain();
			agentlobbySpyDrills4.play("agentlobby_spy_drills_4_spy_drills_btn_out_play");
			agentlobbySpyDrills4.chain({ key: "agentlobby_spy_drills_4_idle_play", startFrame: 10 });
		});

		agentlobbySpyDrillsBtn.on("pointerup", () => {
			walkToTrigger(this, agentlobbySpyDrills2, 180, 360, () => showGamePrompt(this, SPY_DRILLS_PROMPT, SCENE_GAME_SPY_DRILLS));
		});

		agentlobbySysDefBtn.on("pointerover", () => {
			agentlobbySysDef4.chain();
			agentlobbySysDef4.play("agentlobby_sys_def_4_sys_def_btn_over_in_play");
			agentlobbySysDef4.chain({ key: "agentlobby_sys_def_4_sys_def_btn_over_play", startFrame: 0 });
		});

		agentlobbySysDefBtn.on("pointerout", () => {
			agentlobbySysDef4.chain();
			agentlobbySysDef4.play("agentlobby_sys_def_4_sys_def_btn_out_play");
			agentlobbySysDef4.chain({ key: "agentlobby_sys_def_4_idle_play", startFrame: 10 });
		});

		agentlobbySysDefBtn.on("pointerup", () => {
			walkToTrigger(this, agentlobbySystemDefender, 360, 300, () => showGamePrompt(this, SYSTEM_DEFENDER_PROMPT, SCENE_GAME_SYSTEM_DEFENDER));
		});

		agentlobbyMissionsBtn.on("pointerout", () => {
			agentlobbyMissions2.chain();
			agentlobbyMissions2.play("agentlobby_missions_2_missions_btn_out_play");
			agentlobbyMissions2.chain({ key: "agentlobby_missions_2_idle_play", startFrame: 0 });
		});

		agentlobbyEpfCatalogIcon.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_EPF);
		});

		agentlobbyEpfHandbookIcon.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_EPF_HANDBOOK);
		});

		agentlobbyAgentLobbyBtn.on("pointerover", () => {
			agentlobbyExit.play("agentlobby_exit_animation_play");
			this.audioManager.play("agentlobby_sound_294");
		});

		agentlobbyAgentLobbyBtn.on("pointerout", () => {
			agentlobbyExit.play("agentlobby_exit_animation_2_play");
			this.audioManager.play("agentlobby_sound_295");
		});

		agentlobbyAgentLobbyBtn.on("pointerup", () => {
			this.roomMouseMovementManager.movePlayer(1300, 300);
		});
		agentlobbySeatMeeting01Btn.on("pointerup", () => {
			walkToPoint(this, 614, 342);
		});

		agentlobbySeatMeeting02Btn.on("pointerup", () => {
			walkToPoint(this, 908, 342);
		});

		agentlobbySeatMeeting03Btn.on("pointerup", () => {
			walkToPoint(this, 592, 414);
		});

		agentlobbySeatMeeting04Btn.on("pointerup", () => {
			walkToPoint(this, 930, 414);
		});

		agentlobbySeatMeeting05Btn.on("pointerup", () => {
			walkToPoint(this, 570, 490);
		});

		agentlobbySeatMeeting06Btn.on("pointerup", () => {
			walkToPoint(this, 952, 490);
		});

		agentlobbySeatPrison01Btn.on("pointerup", () => {
			walkToPoint(this, 60, 632);
		});

		agentlobbySeatPrison02Btn.on("pointerup", () => {
			walkToPoint(this, 196, 572);
		});

		agentlobbySeatSecurity01Btn.on("pointerup", () => {
			walkToPoint(this, 196, 846);
		});

		agentlobbyMissionsBtn.on("pointerup", () => {
			walkToPoint(this, 1350, 640);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
