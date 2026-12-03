import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_AGENT_LOBBY, SCENE_ROOM_EVERYDAY_PHONING_FACILITY } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "agentlobby",
			paths: ["assets/world/rooms/agentlobby/agentlobby-pack.json"]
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
		// agentlobby_background_29
		const agentlobby_background_29 = this.add.image(-137.5, -26, "agentlobby", "DefineSprite_29");
		agentlobby_background_29.setOrigin(0, 0);

		// agentlobby_epf_badge
		const agentlobby_epf_badge = this.add.image(1075.7, 71.9, "agentlobby", "DefineSprite_37");
		agentlobby_epf_badge.setOrigin(0, 0);

		// agentlobby_background_98
		const agentlobby_background_98 = this.add.image(1147.9, 107.1, "agentlobby", "agentlobby_background_98_idle_0001");
		agentlobby_background_98.setOrigin(0, 0);

		// agentlobby_background_98_2
		const agentlobby_background_98_2 = this.add.sprite(1447.7472, -6.1528, "agentlobby", "agentlobby_background_98_2_idle_0001");
		agentlobby_background_98_2.setOrigin(0, 0);

		// agentlobby_background_98_3
		const agentlobby_background_98_3 = this.add.sprite(1438.4594, -6.1406, "agentlobby", "agentlobby_background_98_3_idle_0001");
		agentlobby_background_98_3.setOrigin(0, 0);

		// agentlobby_background_98_4
		const agentlobby_background_98_4 = this.add.sprite(1429.1713, -6.1287, "agentlobby", "agentlobby_background_98_4_idle_0001");
		agentlobby_background_98_4.setOrigin(0, 0);

		// agentlobby_background_98_5
		const agentlobby_background_98_5 = this.add.sprite(1419.7831, -6.1169, "agentlobby", "agentlobby_background_98_5_idle_0001");
		agentlobby_background_98_5.setOrigin(0, 0);

		// agentlobby_background_98_6
		const agentlobby_background_98_6 = this.add.sprite(1410.4949, -6.1051, "agentlobby", "agentlobby_background_98_6_idle_0001");
		agentlobby_background_98_6.setOrigin(0, 0);

		// agentlobby_background_98_7
		const agentlobby_background_98_7 = this.add.sprite(1215.9482, -6.0518, "agentlobby", "agentlobby_background_98_7_idle_0001");
		agentlobby_background_98_7.setOrigin(0, 0);

		// agentlobby_background_98_8
		const agentlobby_background_98_8 = this.add.sprite(1208.8, -6, "agentlobby", "agentlobby_background_98_8_idle_0001");
		agentlobby_background_98_8.setOrigin(0, 0);

		// agentlobby_background_98_9
		const agentlobby_background_98_9 = this.add.sprite(1443.3581, -11.1419, "agentlobby", "agentlobby_background_98_9_idle_0001");
		agentlobby_background_98_9.setOrigin(0, 0);

		// agentlobby_background_98_10
		const agentlobby_background_98_10 = this.add.sprite(1434.07, -11.13, "agentlobby", "agentlobby_background_98_10_idle_0001");
		agentlobby_background_98_10.setOrigin(0, 0);

		// agentlobby_background_98_11
		const agentlobby_background_98_11 = this.add.sprite(1424.1713, -11.1287, "agentlobby", "agentlobby_background_98_11_idle_0001");
		agentlobby_background_98_11.setOrigin(0, 0);

		// agentlobby_background_98_12
		const agentlobby_background_98_12 = this.add.sprite(1414.8843, -11.1157, "agentlobby", "agentlobby_background_98_12_idle_0001");
		agentlobby_background_98_12.setOrigin(0, 0);

		// agentlobby_background_98_13
		const agentlobby_background_98_13 = this.add.sprite(1212.3739, -11.0261, "agentlobby", "agentlobby_background_98_13_idle_0001");
		agentlobby_background_98_13.setOrigin(0, 0);

		// agentlobby_background_98_14
		const agentlobby_background_98_14 = this.add.sprite(1497.9, 8.8, "agentlobby", "agentlobby_background_98_14_idle_0001");
		agentlobby_background_98_14.setOrigin(0, 0);

		// agentlobby_background_98_15
		const agentlobby_background_98_15 = this.add.sprite(1169, 9.8, "agentlobby", "agentlobby_background_98_15_idle_0001");
		agentlobby_background_98_15.setOrigin(0, 0);

		// agentlobby_background_98_16
		const agentlobby_background_98_16 = this.add.sprite(1548.8, 389, "agentlobby", "agentlobby_background_98_16_idle_0001");
		agentlobby_background_98_16.setOrigin(0, 0);

		// agentlobby_background_98_17
		const agentlobby_background_98_17 = this.add.sprite(1077.3, 235.3, "agentlobby", "agentlobby_background_98_17_idle_0001");
		agentlobby_background_98_17.setOrigin(0, 0);

		// agentlobby_background_98_18
		const agentlobby_background_98_18 = this.add.sprite(1463.6, 312.5, "agentlobby", "agentlobby_background_98_18_idle_0001");
		agentlobby_background_98_18.setOrigin(0, 0);

		// agentlobby_background_98_19
		const agentlobby_background_98_19 = this.add.sprite(1203.5, 8.8, "agentlobby", "agentlobby_background_98_19_idle_0001");
		agentlobby_background_98_19.setOrigin(0, 0);

		// agentlobby_background_98_20
		const agentlobby_background_98_20 = this.add.sprite(1405, 14.1, "agentlobby", "agentlobby_background_98_20_idle_0001");
		agentlobby_background_98_20.setOrigin(0, 0);

		// agentlobby_background_98_21
		const agentlobby_background_98_21 = this.add.sprite(1147.79, 107.1, "agentlobby", "agentlobby_background_98_21_idle_0001");
		agentlobby_background_98_21.setOrigin(0, 0);

		// agentlobby_background_98_21_cover
		const agentlobby_background_98_21_cover = this.add.image(1147.9, 107.1, "agentlobby", "agentlobby_background_98_21_cover_idle_0001");
		agentlobby_background_98_21_cover.setOrigin(0, 0);

		// agentlobby_background_98_22
		const agentlobby_background_98_22 = this.add.sprite(1531.3, 315.3, "agentlobby", "agentlobby_background_98_22_idle_0001");
		agentlobby_background_98_22.setOrigin(0, 0);

		// agentlobby_background_98_23
		const agentlobby_background_98_23 = this.add.sprite(1454.7, 359.1, "agentlobby", "agentlobby_background_98_23_idle_0001");
		agentlobby_background_98_23.setOrigin(0, 0);

		// agentlobby_background_98_24
		const agentlobby_background_98_24 = this.add.sprite(1067, 306.3, "agentlobby", "agentlobby_background_98_24_idle_0001");
		agentlobby_background_98_24.setOrigin(0, 0);

		// agentlobby_background_98_25
		const agentlobby_background_98_25 = this.add.sprite(1402.2, 197, "agentlobby", "agentlobby_background_98_25_idle_0001");
		agentlobby_background_98_25.setOrigin(0, 0);

		// agentlobby_background_98_26
		const agentlobby_background_98_26 = this.add.sprite(1178, 199.3, "agentlobby", "agentlobby_background_98_26_idle_0001");
		agentlobby_background_98_26.setOrigin(0, 0);

		// agentlobby_tv
		const agentlobby_tv = this.add.image(552.8, 123, "agentlobby", "agentlobby_tv_idle_0001");
		agentlobby_tv.setOrigin(0, 0);

		// agentlobby_tv_2
		const agentlobby_tv_2 = this.add.image(856, 132, "agentlobby", "agentlobby_tv_2_idle_0001");
		agentlobby_tv_2.setOrigin(0, 0);

		// agentlobby_tv_2_cover
		const agentlobby_tv_2_cover = this.add.image(851.8, 128, "agentlobby", "agentlobby_tv_2_cover_idle_0001");
		agentlobby_tv_2_cover.setOrigin(0, 0);

		// agentlobby_tv_3
		const agentlobby_tv_3 = this.add.image(870, 132, "agentlobby", "agentlobby_tv_3_idle_0001");
		agentlobby_tv_3.setOrigin(0, 0);

		// agentlobby_tv_3_cover
		const agentlobby_tv_3_cover = this.add.image(865.8, 128, "agentlobby", "agentlobby_tv_3_cover_idle_0001");
		agentlobby_tv_3_cover.setOrigin(0, 0);

		// agentlobby_tv_4
		const agentlobby_tv_4 = this.add.image(884, 132, "agentlobby", "agentlobby_tv_4_idle_0001");
		agentlobby_tv_4.setOrigin(0, 0);

		// agentlobby_tv_4_cover
		const agentlobby_tv_4_cover = this.add.image(879.8, 128, "agentlobby", "agentlobby_tv_4_cover_idle_0001");
		agentlobby_tv_4_cover.setOrigin(0, 0);

		// agentlobby_tv_5
		const agentlobby_tv_5 = this.add.image(898, 132, "agentlobby", "agentlobby_tv_5_idle_0001");
		agentlobby_tv_5.setOrigin(0, 0);

		// agentlobby_tv_5_cover
		const agentlobby_tv_5_cover = this.add.image(893.8, 128, "agentlobby", "agentlobby_tv_5_cover_idle_0001");
		agentlobby_tv_5_cover.setOrigin(0, 0);

		// agentlobby_tv_6
		const agentlobby_tv_6 = this.add.image(912, 132, "agentlobby", "agentlobby_tv_6_idle_0001");
		agentlobby_tv_6.setOrigin(0, 0);

		// agentlobby_tv_6_cover
		const agentlobby_tv_6_cover = this.add.image(907.8, 128, "agentlobby", "agentlobby_tv_6_cover_idle_0001");
		agentlobby_tv_6_cover.setOrigin(0, 0);

		// agentlobby_tv_7
		const agentlobby_tv_7 = this.add.image(926, 132, "agentlobby", "agentlobby_tv_7_idle_0001");
		agentlobby_tv_7.setOrigin(0, 0);

		// agentlobby_tv_7_cover
		const agentlobby_tv_7_cover = this.add.image(921.8, 128, "agentlobby", "agentlobby_tv_7_cover_idle_0001");
		agentlobby_tv_7_cover.setOrigin(0, 0);

		// agentlobby_tv_8
		const agentlobby_tv_8 = this.add.image(940, 132, "agentlobby", "agentlobby_tv_8_idle_0001");
		agentlobby_tv_8.setOrigin(0, 0);

		// agentlobby_tv_8_cover
		const agentlobby_tv_8_cover = this.add.image(935.8, 128, "agentlobby", "agentlobby_tv_8_cover_idle_0001");
		agentlobby_tv_8_cover.setOrigin(0, 0);

		// agentlobby_tv_9
		const agentlobby_tv_9 = this.add.image(954, 132, "agentlobby", "agentlobby_tv_9_idle_0001");
		agentlobby_tv_9.setOrigin(0, 0);

		// agentlobby_tv_9_cover
		const agentlobby_tv_9_cover = this.add.image(949.8, 128, "agentlobby", "agentlobby_tv_9_cover_idle_0001");
		agentlobby_tv_9_cover.setOrigin(0, 0);

		// agentlobby_tv_10
		const agentlobby_tv_10 = this.add.image(654.5, 206.5, "agentlobby", "agentlobby_tv_10_idle_0001");
		agentlobby_tv_10.setOrigin(0, 0);

		// agentlobby_tv_10_cover
		const agentlobby_tv_10_cover = this.add.image(649.8, 202, "agentlobby", "agentlobby_tv_10_cover_idle_0001");
		agentlobby_tv_10_cover.setOrigin(0, 0);

		// agentlobby_tv_11
		const agentlobby_tv_11 = this.add.image(622.5, 200.5, "agentlobby", "agentlobby_tv_11_idle_0001");
		agentlobby_tv_11.setOrigin(0, 0);

		// agentlobby_tv_11_cover
		const agentlobby_tv_11_cover = this.add.image(617.8, 196, "agentlobby", "agentlobby_tv_11_cover_idle_0001");
		agentlobby_tv_11_cover.setOrigin(0, 0);

		// agentlobby_tv_12
		const agentlobby_tv_12 = this.add.image(590.5, 206.5, "agentlobby", "agentlobby_tv_12_idle_0001");
		agentlobby_tv_12.setOrigin(0, 0);

		// agentlobby_tv_12_cover
		const agentlobby_tv_12_cover = this.add.image(585.8, 202, "agentlobby", "agentlobby_tv_12_cover_idle_0001");
		agentlobby_tv_12_cover.setOrigin(0, 0);

		// agentlobby_tv_13
		const agentlobby_tv_13 = this.add.image(558.5, 200.5, "agentlobby", "agentlobby_tv_13_idle_0001");
		agentlobby_tv_13.setOrigin(0, 0);

		// agentlobby_tv_13_cover
		const agentlobby_tv_13_cover = this.add.image(553.8, 196, "agentlobby", "agentlobby_tv_13_cover_idle_0001");
		agentlobby_tv_13_cover.setOrigin(0, 0);

		// agentlobby_tv_14
		const agentlobby_tv_14 = this.add.image(654.5, 206.5, "agentlobby", "agentlobby_tv_14_idle_0001");
		agentlobby_tv_14.setOrigin(0, 0);

		// agentlobby_tv_14_cover
		const agentlobby_tv_14_cover = this.add.image(649.8, 202, "agentlobby", "agentlobby_tv_14_cover_idle_0001");
		agentlobby_tv_14_cover.setOrigin(0, 0);

		// agentlobby_tv_15
		const agentlobby_tv_15 = this.add.image(622.5, 200.5, "agentlobby", "agentlobby_tv_15_idle_0001");
		agentlobby_tv_15.setOrigin(0, 0);

		// agentlobby_tv_15_cover
		const agentlobby_tv_15_cover = this.add.image(617.8, 196, "agentlobby", "agentlobby_tv_15_cover_idle_0001");
		agentlobby_tv_15_cover.setOrigin(0, 0);

		// agentlobby_tv_16
		const agentlobby_tv_16 = this.add.image(590.5, 206.5, "agentlobby", "agentlobby_tv_16_idle_0001");
		agentlobby_tv_16.setOrigin(0, 0);

		// agentlobby_tv_16_cover
		const agentlobby_tv_16_cover = this.add.image(585.8, 202, "agentlobby", "agentlobby_tv_16_cover_idle_0001");
		agentlobby_tv_16_cover.setOrigin(0, 0);

		// agentlobby_tv_17
		const agentlobby_tv_17 = this.add.image(558.5, 200.5, "agentlobby", "agentlobby_tv_17_idle_0001");
		agentlobby_tv_17.setOrigin(0, 0);

		// agentlobby_tv_17_cover
		const agentlobby_tv_17_cover = this.add.image(553.8, 196, "agentlobby", "agentlobby_tv_17_cover_idle_0001");
		agentlobby_tv_17_cover.setOrigin(0, 0);

		// agentlobby_tv_18
		const agentlobby_tv_18 = this.add.image(594, 166, "agentlobby", "agentlobby_tv_18_idle_0001");
		agentlobby_tv_18.setOrigin(0, 0);

		// agentlobby_tv_18_cover
		const agentlobby_tv_18_cover = this.add.image(589.8, 162, "agentlobby", "agentlobby_tv_18_cover_idle_0001");
		agentlobby_tv_18_cover.setOrigin(0, 0);

		// agentlobby_tv_19
		const agentlobby_tv_19 = this.add.image(605, 168.5, "agentlobby", "agentlobby_tv_19_idle_0001");
		agentlobby_tv_19.setOrigin(0, 0);

		// agentlobby_tv_19_cover
		const agentlobby_tv_19_cover = this.add.image(600.8, 164, "agentlobby", "agentlobby_tv_19_cover_idle_0001");
		agentlobby_tv_19_cover.setOrigin(0, 0);

		// agentlobby_tv_20
		const agentlobby_tv_20 = this.add.image(612.6001, 167.5002, "agentlobby", "agentlobby_tv_20_idle_0001");
		agentlobby_tv_20.setOrigin(0, 0);

		// agentlobby_tv_20_cover
		const agentlobby_tv_20_cover = this.add.image(607.8, 163, "agentlobby", "agentlobby_tv_20_cover_idle_0001");
		agentlobby_tv_20_cover.setOrigin(0, 0);

		// agentlobby_tv_21
		const agentlobby_tv_21 = this.add.image(624, 166, "agentlobby", "agentlobby_tv_21_idle_0001");
		agentlobby_tv_21.setOrigin(0, 0);

		// agentlobby_tv_21_cover
		const agentlobby_tv_21_cover = this.add.image(619.8, 162, "agentlobby", "agentlobby_tv_21_cover_idle_0001");
		agentlobby_tv_21_cover.setOrigin(0, 0);

		// agentlobby_tv_22
		const agentlobby_tv_22 = this.add.image(635, 168.5, "agentlobby", "agentlobby_tv_22_idle_0001");
		agentlobby_tv_22.setOrigin(0, 0);

		// agentlobby_tv_22_cover
		const agentlobby_tv_22_cover = this.add.image(630.8, 164, "agentlobby", "agentlobby_tv_22_cover_idle_0001");
		agentlobby_tv_22_cover.setOrigin(0, 0);

		// agentlobby_tv_23
		const agentlobby_tv_23 = this.add.image(644, 166, "agentlobby", "agentlobby_tv_23_idle_0001");
		agentlobby_tv_23.setOrigin(0, 0);

		// agentlobby_tv_23_cover
		const agentlobby_tv_23_cover = this.add.image(639.8, 162, "agentlobby", "agentlobby_tv_23_cover_idle_0001");
		agentlobby_tv_23_cover.setOrigin(0, 0);

		// agentlobby_tv_24
		const agentlobby_tv_24 = this.add.image(654.6001, 167.5002, "agentlobby", "agentlobby_tv_24_idle_0001");
		agentlobby_tv_24.setOrigin(0, 0);

		// agentlobby_tv_24_cover
		const agentlobby_tv_24_cover = this.add.image(649.8, 163, "agentlobby", "agentlobby_tv_24_cover_idle_0001");
		agentlobby_tv_24_cover.setOrigin(0, 0);

		// agentlobby_tv_25
		const agentlobby_tv_25 = this.add.image(665, 168.5, "agentlobby", "agentlobby_tv_25_idle_0001");
		agentlobby_tv_25.setOrigin(0, 0);

		// agentlobby_tv_25_cover
		const agentlobby_tv_25_cover = this.add.image(660.8, 164, "agentlobby", "agentlobby_tv_25_cover_idle_0001");
		agentlobby_tv_25_cover.setOrigin(0, 0);

		// agentlobby_tv_26
		const agentlobby_tv_26 = this.add.image(674, 166, "agentlobby", "agentlobby_tv_26_idle_0001");
		agentlobby_tv_26.setOrigin(0, 0);

		// agentlobby_tv_26_cover
		const agentlobby_tv_26_cover = this.add.image(669.8, 162, "agentlobby", "agentlobby_tv_26_cover_idle_0001");
		agentlobby_tv_26_cover.setOrigin(0, 0);

		// agentlobby_tv_27
		const agentlobby_tv_27 = this.add.image(684.6001, 167.5002, "agentlobby", "agentlobby_tv_27_idle_0001");
		agentlobby_tv_27.setOrigin(0, 0);

		// agentlobby_tv_27_cover
		const agentlobby_tv_27_cover = this.add.image(679.8, 163, "agentlobby", "agentlobby_tv_27_cover_idle_0001");
		agentlobby_tv_27_cover.setOrigin(0, 0);

		// agentlobby_tv_28
		const agentlobby_tv_28 = this.add.sprite(592, 138, "agentlobby", "agentlobby_tv_28_idle_0001");
		agentlobby_tv_28.setOrigin(0, 0);

		// agentlobby_tv_28_cover
		const agentlobby_tv_28_cover = this.add.image(587.8, 134, "agentlobby", "agentlobby_tv_28_cover_idle_0001");
		agentlobby_tv_28_cover.setOrigin(0, 0);

		// agentlobby_tv_29
		const agentlobby_tv_29 = this.add.sprite(602, 138, "agentlobby", "agentlobby_tv_29_idle_0001");
		agentlobby_tv_29.setOrigin(0, 0);

		// agentlobby_tv_29_cover
		const agentlobby_tv_29_cover = this.add.image(597.8, 134, "agentlobby", "agentlobby_tv_29_cover_idle_0001");
		agentlobby_tv_29_cover.setOrigin(0, 0);

		// agentlobby_tv_30
		const agentlobby_tv_30 = this.add.sprite(612, 138, "agentlobby", "agentlobby_tv_30_idle_0001");
		agentlobby_tv_30.setOrigin(0, 0);

		// agentlobby_tv_30_cover
		const agentlobby_tv_30_cover = this.add.image(607.8, 134, "agentlobby", "agentlobby_tv_30_cover_idle_0001");
		agentlobby_tv_30_cover.setOrigin(0, 0);

		// agentlobby_tv_31
		const agentlobby_tv_31 = this.add.sprite(622, 138, "agentlobby", "agentlobby_tv_31_idle_0001");
		agentlobby_tv_31.setOrigin(0, 0);

		// agentlobby_tv_31_cover
		const agentlobby_tv_31_cover = this.add.image(617.8, 134, "agentlobby", "agentlobby_tv_31_cover_idle_0001");
		agentlobby_tv_31_cover.setOrigin(0, 0);

		// agentlobby_tv_32
		const agentlobby_tv_32 = this.add.sprite(632, 138, "agentlobby", "agentlobby_tv_32_idle_0001");
		agentlobby_tv_32.setOrigin(0, 0);

		// agentlobby_tv_32_cover
		const agentlobby_tv_32_cover = this.add.image(627.8, 134, "agentlobby", "agentlobby_tv_32_cover_idle_0001");
		agentlobby_tv_32_cover.setOrigin(0, 0);

		// agentlobby_tv_33
		const agentlobby_tv_33 = this.add.sprite(642, 138, "agentlobby", "agentlobby_tv_33_idle_0001");
		agentlobby_tv_33.setOrigin(0, 0);

		// agentlobby_tv_33_cover
		const agentlobby_tv_33_cover = this.add.image(637.8, 134, "agentlobby", "agentlobby_tv_33_cover_idle_0001");
		agentlobby_tv_33_cover.setOrigin(0, 0);

		// agentlobby_tv_34
		const agentlobby_tv_34 = this.add.sprite(652, 138, "agentlobby", "agentlobby_tv_34_idle_0001");
		agentlobby_tv_34.setOrigin(0, 0);

		// agentlobby_tv_34_cover
		const agentlobby_tv_34_cover = this.add.image(647.8, 134, "agentlobby", "agentlobby_tv_34_cover_idle_0001");
		agentlobby_tv_34_cover.setOrigin(0, 0);

		// agentlobby_tv_35
		const agentlobby_tv_35 = this.add.sprite(662, 138, "agentlobby", "agentlobby_tv_35_idle_0001");
		agentlobby_tv_35.setOrigin(0, 0);

		// agentlobby_tv_35_cover
		const agentlobby_tv_35_cover = this.add.image(657.8, 134, "agentlobby", "agentlobby_tv_35_cover_idle_0001");
		agentlobby_tv_35_cover.setOrigin(0, 0);

		// agentlobby_tv_36
		const agentlobby_tv_36 = this.add.sprite(672, 138, "agentlobby", "agentlobby_tv_36_idle_0001");
		agentlobby_tv_36.setOrigin(0, 0);

		// agentlobby_tv_36_cover
		const agentlobby_tv_36_cover = this.add.image(667.8, 134, "agentlobby", "agentlobby_tv_36_cover_idle_0001");
		agentlobby_tv_36_cover.setOrigin(0, 0);

		// agentlobby_sys_def
		const agentlobby_sys_def = this.add.image(218.5, 66, "agentlobby", "agentlobby_sys_def_idle_0001");
		agentlobby_sys_def.setOrigin(0, 0);

		// agentlobby_sys_def_2
		const agentlobby_sys_def_2 = this.add.sprite(392.175, 73.875, "agentlobby", "agentlobby_sys_def_2_idle_0001");
		agentlobby_sys_def_2.setOrigin(0, 0);

		// agentlobby_sys_def_2_cover
		const agentlobby_sys_def_2_cover = this.add.image(387.5, 69, "agentlobby", "agentlobby_sys_def_2_cover_idle_0001");
		agentlobby_sys_def_2_cover.setOrigin(0, 0);

		// agentlobby_sys_def_3
		const agentlobby_sys_def_3 = this.add.sprite(345.3, 77, "agentlobby", "agentlobby_sys_def_3_idle_0001");
		agentlobby_sys_def_3.setOrigin(0, 0);

		// agentlobby_sys_def_3_cover
		const agentlobby_sys_def_3_cover = this.add.image(340.5, 77, "agentlobby", "agentlobby_sys_def_3_cover_idle_0001");
		agentlobby_sys_def_3_cover.setOrigin(0, 0);

		// agentlobby_sys_def_4
		const agentlobby_sys_def_4 = this.add.sprite(217.5, -335, "agentlobby", "agentlobby_sys_def_4_idle_0001");
		agentlobby_sys_def_4.setOrigin(0, 0);

		// agentlobby_sys_def_btn
		const agentlobby_sys_def_btn = this.add.image(218.5, 66, "agentlobby", "Shape_187");
		agentlobby_sys_def_btn.setOrigin(0, 0);
		agentlobby_sys_def_btn.alpha = 0.001;

		// agentlobby_spy_drills
		const agentlobby_spy_drills = this.add.image(-2, 70.6, "agentlobby", "agentlobby_spy_drills_idle_0001");
		agentlobby_spy_drills.setOrigin(0, 0);

		// agentlobby_spy_drills_2_2
		const agentlobby_spy_drills_2_2 = this.add.sprite(101.0307, 26.0822, "agentlobby", "agentlobby_spy_drills_2_2_idle_0001");
		agentlobby_spy_drills_2_2.setOrigin(0, 0);

		// agentlobby_spy_drills_2_2_cover
		const agentlobby_spy_drills_2_2_cover = this.add.image(96, 70.6, "agentlobby", "agentlobby_spy_drills_2_2_cover_idle_0001");
		agentlobby_spy_drills_2_2_cover.setOrigin(0, 0);

		// agentlobby_spy_drills_3
		const agentlobby_spy_drills_3 = this.add.sprite(126.4828, 64.366, "agentlobby", "agentlobby_spy_drills_3_idle_0001");
		agentlobby_spy_drills_3.setOrigin(0, 0);

		// agentlobby_spy_drills_3_cover
		const agentlobby_spy_drills_3_cover = this.add.image(122, 70.6, "agentlobby", "agentlobby_spy_drills_3_cover_idle_0001");
		agentlobby_spy_drills_3_cover.setOrigin(0, 0);

		// agentlobby_spy_drills_4
		const agentlobby_spy_drills_4 = this.add.sprite(-3, -330.4, "agentlobby", "agentlobby_spy_drills_4_idle_0001");
		agentlobby_spy_drills_4.setOrigin(0, 0);

		// agentlobby_spy_drills_btn
		const agentlobby_spy_drills_btn = this.add.image(-2, 70.6, "agentlobby", "Shape_232");
		agentlobby_spy_drills_btn.setOrigin(0, 0);
		agentlobby_spy_drills_btn.alpha = 0.001;

		// agentlobby_background_263
		const agentlobby_background_263 = this.add.image(-136.6, -41.5, "agentlobby", "DefineSprite_263");
		agentlobby_background_263.setOrigin(0, 0);

		// agentlobby_background_286
		const agentlobby_background_286 = this.add.image(-64, -1.8, "agentlobby", "agentlobby_background_286_idle_0001");
		agentlobby_background_286.setOrigin(0, 0);

		// agentlobby_background_286_2
		const agentlobby_background_286_2 = this.add.sprite(202, 20, "agentlobby", "agentlobby_background_286_2_idle_0001");
		agentlobby_background_286_2.setOrigin(0, 0);

		// agentlobby_background_286_3
		const agentlobby_background_286_3 = this.add.image(157.5318, 11.6367, "agentlobby", "agentlobby_background_286_3_idle_0001");
		agentlobby_background_286_3.setOrigin(0, 0);

		// agentlobby_background_286_4
		const agentlobby_background_286_4 = this.add.image(142.8562, 15.0487, "agentlobby", "agentlobby_background_286_4_idle_0001");
		agentlobby_background_286_4.setOrigin(0, 0);

		// agentlobby_background_286_5
		const agentlobby_background_286_5 = this.add.image(129.9318, 22.2367, "agentlobby", "agentlobby_background_286_5_idle_0001");
		agentlobby_background_286_5.setOrigin(0, 0);

		// agentlobby_background_286_6
		const agentlobby_background_286_6 = this.add.sprite(85.5668, -0.2724, "agentlobby", "agentlobby_background_286_6_idle_0001");
		agentlobby_background_286_6.setOrigin(0, 0);

		// agentlobby_background_286_7
		const agentlobby_background_286_7 = this.add.image(102.4318, 32.7367, "agentlobby", "agentlobby_background_286_7_idle_0001");
		agentlobby_background_286_7.setOrigin(0, 0);

		// agentlobby_background_286_8
		const agentlobby_background_286_8 = this.add.image(86.4423, 33.3156, "agentlobby", "agentlobby_background_286_8_idle_0001");
		agentlobby_background_286_8.setOrigin(0, 0);

		// agentlobby_background_286_9
		const agentlobby_background_286_9 = this.add.sprite(-48.6181, 34.8287, "agentlobby", "agentlobby_background_286_9_idle_0001");
		agentlobby_background_286_9.setOrigin(0, 0);

		// agentlobby_background_286_10
		const agentlobby_background_286_10 = this.add.sprite(-29.7181, 30.1769, "agentlobby", "agentlobby_background_286_10_idle_0001");
		agentlobby_background_286_10.setOrigin(0, 0);

		// agentlobby_background_286_11
		const agentlobby_background_286_11 = this.add.sprite(-10.9181, 25.6276, "agentlobby", "agentlobby_background_286_11_idle_0001");
		agentlobby_background_286_11.setOrigin(0, 0);

		// agentlobby_background_286_12
		const agentlobby_background_286_12 = this.add.sprite(7.9819, 21.0769, "agentlobby", "agentlobby_background_286_12_idle_0001");
		agentlobby_background_286_12.setOrigin(0, 0);

		// agentlobby_background_286_13
		const agentlobby_background_286_13 = this.add.sprite(26.8819, 16.4253, "agentlobby", "agentlobby_background_286_13_idle_0001");
		agentlobby_background_286_13.setOrigin(0, 0);

		// agentlobby_background_286_14
		const agentlobby_background_286_14 = this.add.sprite(45.7819, 11.8725, "agentlobby", "agentlobby_background_286_14_idle_0001");
		agentlobby_background_286_14.setOrigin(0, 0);

		// agentlobby_exit
		const agentlobby_exit = this.add.sprite(1207, 107.7, "agentlobby", "DefineSprite_296/DefineSprite_296_0001");
		agentlobby_exit.setOrigin(0, 0);

		// agentlobby_agent_lobby_btn
		const agentlobby_agent_lobby_btn = this.add.image(1207, 112, "agentlobby", "Shape_292");
		agentlobby_agent_lobby_btn.setOrigin(0, 0);
		agentlobby_agent_lobby_btn.alpha = 0.001;

		// agentlobby_background_345
		const agentlobby_background_345 = this.add.image(-128.1, -41.5, "agentlobby", "DefineSprite_345");
		agentlobby_background_345.setOrigin(0, 0);

		// agentlobby_352
		const agentlobby_352 = this.add.image(-9.5, 498, "agentlobby", "DefineSprite_352");
		agentlobby_352.setOrigin(0, 0);

		// agentlobby_369
		const agentlobby_369 = this.add.image(275.1, 98.2, "agentlobby", "DefineSprite_369");
		agentlobby_369.setOrigin(0, 0);

		// agentlobby_378
		const agentlobby_378 = this.add.image(951.6, 96.7, "agentlobby", "DefineSprite_378");
		agentlobby_378.setOrigin(0, 0);

		// agentlobby_380
		const agentlobby_380 = this.add.image(549.1, 278.1, "agentlobby", "DefineSprite_380");
		agentlobby_380.setOrigin(0, 0);

		// agentlobby_382
		const agentlobby_382 = this.add.image(519.8, 338.4, "agentlobby", "DefineSprite_382");
		agentlobby_382.setOrigin(0, 0);

		// agentlobby_384
		const agentlobby_384 = this.add.image(484.7, 410.8, "agentlobby", "DefineSprite_384");
		agentlobby_384.setOrigin(0, 0);

		// agentlobby_380_2
		const agentlobby_380_2 = this.add.image(971.7, 278.1, "agentlobby", "DefineSprite_380");
		agentlobby_380_2.setOrigin(0, 0);
		agentlobby_380_2.scaleX = -1;
		agentlobby_380_2.scaleY = 1.0016;

		// agentlobby_382_2
		const agentlobby_382_2 = this.add.image(1001, 338.4, "agentlobby", "DefineSprite_382");
		agentlobby_382_2.setOrigin(0, 0);
		agentlobby_382_2.scaleX = -1.0034;
		agentlobby_382_2.scaleY = 1.0014;

		// agentlobby_384_2
		const agentlobby_384_2 = this.add.image(1036.1, 410.8, "agentlobby", "DefineSprite_384");
		agentlobby_384_2.setOrigin(0, 0);
		agentlobby_384_2.scaleX = -1.003;
		agentlobby_384_2.scaleY = 1.0041;

		// agentlobby_386
		const agentlobby_386 = this.add.image(619.6, 308, "agentlobby", "DefineSprite_386");
		agentlobby_386.setOrigin(0, 0);

		// agentlobby_missions
		const agentlobby_missions = this.add.image(936.1, 332.7, "agentlobby", "agentlobby_missions_idle_0001");
		agentlobby_missions.setOrigin(0, 0);

		// agentlobby_missions_2
		const agentlobby_missions_2 = this.add.sprite(1111.3, 332.7, "agentlobby", "agentlobby_missions_2_idle_0001");
		agentlobby_missions_2.setOrigin(0, 0);

		// agentlobby_missions_2_cover
		const agentlobby_missions_2_cover = this.add.image(1483.6, 585.1, "agentlobby", "agentlobby_missions_2_cover_idle_0001");
		agentlobby_missions_2_cover.setOrigin(0, 0);

		// agentlobby_433
		const agentlobby_433 = this.add.image(-92.9, 395.3, "agentlobby", "DefineSprite_433");
		agentlobby_433.setOrigin(0, 0);

		// agentlobby_349
		const agentlobby_349 = this.add.image(28.6421, 629.0407, "agentlobby", "DefineSprite_349");
		agentlobby_349.setOrigin(0, 0);
		agentlobby_349.scaleX = -1.1235;
		agentlobby_349.scaleY = 1.1318;
		agentlobby_349.angle = -22.9835;

		// agentlobby_349_2
		const agentlobby_349_2 = this.add.image(17.929, 640.13, "agentlobby", "DefineSprite_349");
		agentlobby_349_2.setOrigin(0, 0);
		agentlobby_349_2.scaleX = 1.1235;
		agentlobby_349_2.scaleY = 1.1318;
		agentlobby_349_2.angle = -22.9835;

		// agentlobby_349_3
		const agentlobby_349_3 = this.add.image(34.0421, 641.9407, "agentlobby", "DefineSprite_349");
		agentlobby_349_3.setOrigin(0, 0);
		agentlobby_349_3.scaleX = -1.1235;
		agentlobby_349_3.scaleY = 1.1318;
		agentlobby_349_3.angle = -22.9835;

		// agentlobby_351
		const agentlobby_351 = this.add.image(23.7967, 652.774, "agentlobby", "DefineSprite_351");
		agentlobby_351.setOrigin(0, 0);
		agentlobby_351.scaleX = 1.2269;
		agentlobby_351.scaleY = 1.1235;
		agentlobby_351.angle = -22.9835;

		// agentlobby_349_4
		const agentlobby_349_4 = this.add.image(159.3186, 525.3739, "agentlobby", "DefineSprite_349");
		agentlobby_349_4.setOrigin(0, 0);
		agentlobby_349_4.scaleX = -1.1234;
		agentlobby_349_4.scaleY = 1.1317;
		agentlobby_349_4.angle = -21.9658;

		// agentlobby_349_5
		const agentlobby_349_5 = this.add.image(148.4316, 536.1826, "agentlobby", "DefineSprite_349");
		agentlobby_349_5.setOrigin(0, 0);
		agentlobby_349_5.scaleX = 1.1234;
		agentlobby_349_5.scaleY = 1.1317;
		agentlobby_349_5.angle = -21.9658;

		// agentlobby_349_6
		const agentlobby_349_6 = this.add.image(164.5186, 538.3739, "agentlobby", "DefineSprite_349");
		agentlobby_349_6.setOrigin(0, 0);
		agentlobby_349_6.scaleX = -1.1234;
		agentlobby_349_6.scaleY = 1.1317;
		agentlobby_349_6.angle = -21.9658;

		// agentlobby_349_7
		const agentlobby_349_7 = this.add.image(153.5316, 549.1826, "agentlobby", "DefineSprite_349");
		agentlobby_349_7.setOrigin(0, 0);
		agentlobby_349_7.scaleX = 1.1234;
		agentlobby_349_7.scaleY = 1.1317;
		agentlobby_349_7.angle = -21.9658;

		// agentlobby_349_8
		const agentlobby_349_8 = this.add.image(169.8186, 551.2739, "agentlobby", "DefineSprite_349");
		agentlobby_349_8.setOrigin(0, 0);
		agentlobby_349_8.scaleX = -1.1234;
		agentlobby_349_8.scaleY = 1.1317;
		agentlobby_349_8.angle = -21.9658;

		// agentlobby_349_9
		const agentlobby_349_9 = this.add.image(158.8316, 562.1826, "agentlobby", "DefineSprite_349");
		agentlobby_349_9.setOrigin(0, 0);
		agentlobby_349_9.scaleX = 1.1234;
		agentlobby_349_9.scaleY = 1.1317;
		agentlobby_349_9.angle = -21.9658;

		// agentlobby_349_10
		const agentlobby_349_10 = this.add.image(175.0186, 564.2739, "agentlobby", "DefineSprite_349");
		agentlobby_349_10.setOrigin(0, 0);
		agentlobby_349_10.scaleX = -1.1234;
		agentlobby_349_10.scaleY = 1.1317;
		agentlobby_349_10.angle = -21.9658;

		// agentlobby_349_11
		const agentlobby_349_11 = this.add.image(164.1316, 575.1826, "agentlobby", "DefineSprite_349");
		agentlobby_349_11.setOrigin(0, 0);
		agentlobby_349_11.scaleX = 1.1234;
		agentlobby_349_11.scaleY = 1.1317;
		agentlobby_349_11.angle = -21.9658;

		// agentlobby_349_12
		const agentlobby_349_12 = this.add.image(180.2186, 577.2739, "agentlobby", "DefineSprite_349");
		agentlobby_349_12.setOrigin(0, 0);
		agentlobby_349_12.scaleX = -1.1234;
		agentlobby_349_12.scaleY = 1.1317;
		agentlobby_349_12.angle = -21.9658;

		// agentlobby_351_2
		const agentlobby_351_2 = this.add.image(169.702, 587.9332, "agentlobby", "DefineSprite_351");
		agentlobby_351_2.setOrigin(0, 0);
		agentlobby_351_2.scaleX = 1.2268;
		agentlobby_351_2.scaleY = 1.1234;
		agentlobby_351_2.angle = -21.9658;

		// agentlobby_437
		const agentlobby_437 = this.add.image(130.2, 766.5, "agentlobby", "DefineSprite_437");
		agentlobby_437.setOrigin(0, 0);

		// agentlobby_442
		const agentlobby_442 = this.add.sprite(226.4, 711.8, "agentlobby", "DefineSprite_442/DefineSprite_442_0001");
		agentlobby_442.setOrigin(0, 0);
		agentlobby_442.scaleX = 1.0159;
		agentlobby_442.scaleY = 0.9502;
		agentlobby_442.angle = 31.5;

		// agentlobby_444
		const agentlobby_444 = this.add.image(196.7, 697.5, "agentlobby", "DefineSprite_444");
		agentlobby_444.setOrigin(0, 0);

		// agentlobby_447
		const agentlobby_447 = this.add.image(149.9, 808.2, "agentlobby", "DefineSprite_447");
		agentlobby_447.setOrigin(0, 0);

		// agentlobby_449
		const agentlobby_449 = this.add.image(1069.3, 624.2, "agentlobby", "DefineSprite_449");
		agentlobby_449.setOrigin(0, 0);

		// agentlobby_472
		const agentlobby_472 = this.add.image(878.1, 532.5, "agentlobby", "DefineSprite_472");
		agentlobby_472.setOrigin(0, 0);

		// agentlobby_476
		const agentlobby_476 = this.add.image(1477.1, 598, "agentlobby", "DefineSprite_476");
		agentlobby_476.setOrigin(0, 0);

		// agentlobby_478
		const agentlobby_478 = this.add.image(1425.8, 705.1, "agentlobby", "DefineSprite_478");
		agentlobby_478.setOrigin(0, 0);

		// agentlobby_480
		const agentlobby_480 = this.add.image(1430.9, 725, "agentlobby", "DefineSprite_480");
		agentlobby_480.setOrigin(0, 0);

		// agentlobby_496
		const agentlobby_496 = this.add.image(1207.4, 758.8, "agentlobby", "DefineSprite_496");
		agentlobby_496.setOrigin(0, 0);

		// agentlobby_498
		const agentlobby_498 = this.add.image(28.6, 564.3, "agentlobby", "DefineSprite_498");
		agentlobby_498.setOrigin(0, 0);

		// agentlobby_500
		const agentlobby_500 = this.add.image(76.1, 535.3, "agentlobby", "DefineSprite_500");
		agentlobby_500.setOrigin(0, 0);

		// agentlobby_502
		const agentlobby_502 = this.add.image(125.2, 520.4, "agentlobby", "DefineSprite_502");
		agentlobby_502.setOrigin(0, 0);

		// agentlobby_504
		const agentlobby_504 = this.add.image(174.6, 504.8, "agentlobby", "DefineSprite_504");
		agentlobby_504.setOrigin(0, 0);

		// agentlobby_506
		const agentlobby_506 = this.add.image(224, 488.6, "agentlobby", "DefineSprite_506");
		agentlobby_506.setOrigin(0, 0);

		// agentlobby_508
		const agentlobby_508 = this.add.image(268.2, 509, "agentlobby", "DefineSprite_508");
		agentlobby_508.setOrigin(0, 0);

		// agentlobby_510
		const agentlobby_510 = this.add.image(312.4, 529.9, "agentlobby", "DefineSprite_510");
		agentlobby_510.setOrigin(0, 0);

		// agentlobby_512
		const agentlobby_512 = this.add.image(356.4, 550.7, "agentlobby", "DefineSprite_512");
		agentlobby_512.setOrigin(0, 0);

		// agentlobby_514
		const agentlobby_514 = this.add.image(400.5, 571.6, "agentlobby", "DefineSprite_514");
		agentlobby_514.setOrigin(0, 0);

		// agentlobby_516
		const agentlobby_516 = this.add.image(444.5, 598, "agentlobby", "DefineSprite_516");
		agentlobby_516.setOrigin(0, 0);

		// agentlobby_518
		const agentlobby_518 = this.add.image(-4, 468.8, "agentlobby", "DefineSprite_518");
		agentlobby_518.setOrigin(0, 0);

		// agentlobby_522
		const agentlobby_522 = this.add.image(227.1, 483.3, "agentlobby", "DefineSprite_522");
		agentlobby_522.setOrigin(0, 0);

		// agentlobby_foreground_524
		const agentlobby_foreground_524 = this.add.image(-121.5, 682.9, "agentlobby", "DefineSprite_524");
		agentlobby_foreground_524.setOrigin(0, 0);

		// agentlobby_block
		const agentlobby_block = this.add.image(0, 0, "agentlobby", "DefineSprite_527");
		agentlobby_block.setOrigin(0, 0);
		agentlobby_block.visible = false;

		// agentlobby_spy_drills_2
		const agentlobby_spy_drills_2 = this.add.image(88.4, 288, "agentlobby", "DefineSprite_529");
		agentlobby_spy_drills_2.setOrigin(0, 0);
		agentlobby_spy_drills_2.visible = false;

		// agentlobby_system_defender
		const agentlobby_system_defender = this.add.image(236.4, 288, "agentlobby", "DefineSprite_531");
		agentlobby_system_defender.setOrigin(0, 0);
		agentlobby_system_defender.visible = false;

		// agentlobby_agent_lobby
		const agentlobby_agent_lobby = this.add.image(1180, 288, "agentlobby", "DefineSprite_533");
		agentlobby_agent_lobby.setOrigin(0, 0);
		agentlobby_agent_lobby.visible = false;

		// agentlobby_missions_trigger
		const agentlobby_missions_trigger = this.add.image(1251.7, 569.6, "agentlobby", "DefineSprite_535");
		agentlobby_missions_trigger.setOrigin(0, 0);
		agentlobby_missions_trigger.visible = false;

		// agentlobby_seat_meeting02_btn
		const agentlobby_seat_meeting02_btn = this.add.image(866, 312, "agentlobby", "Shape_537");
		agentlobby_seat_meeting02_btn.setOrigin(0, 0);
		agentlobby_seat_meeting02_btn.alpha = 0.001;

		// agentlobby_seat_meeting04_btn
		const agentlobby_seat_meeting04_btn = this.add.image(886, 384, "agentlobby", "Shape_537");
		agentlobby_seat_meeting04_btn.setOrigin(0, 0);
		agentlobby_seat_meeting04_btn.alpha = 0.001;

		// agentlobby_seat_meeting06_btn
		const agentlobby_seat_meeting06_btn = this.add.image(908, 458, "agentlobby", "Shape_537");
		agentlobby_seat_meeting06_btn.setOrigin(0, 0);
		agentlobby_seat_meeting06_btn.alpha = 0.001;

		// agentlobby_seat_meeting01_btn
		const agentlobby_seat_meeting01_btn = this.add.image(574, 312, "agentlobby", "Shape_537");
		agentlobby_seat_meeting01_btn.setOrigin(0, 0);
		agentlobby_seat_meeting01_btn.alpha = 0.001;

		// agentlobby_seat_meeting03_btn
		const agentlobby_seat_meeting03_btn = this.add.image(554, 384, "agentlobby", "Shape_537");
		agentlobby_seat_meeting03_btn.setOrigin(0, 0);
		agentlobby_seat_meeting03_btn.alpha = 0.001;

		// agentlobby_seat_meeting05_btn
		const agentlobby_seat_meeting05_btn = this.add.image(532, 458, "agentlobby", "Shape_537");
		agentlobby_seat_meeting05_btn.setOrigin(0, 0);
		agentlobby_seat_meeting05_btn.alpha = 0.001;

		// agentlobby_seat_prison02_btn
		const agentlobby_seat_prison02_btn = this.add.image(154, 542, "agentlobby", "Shape_537");
		agentlobby_seat_prison02_btn.setOrigin(0, 0);
		agentlobby_seat_prison02_btn.alpha = 0.001;

		// agentlobby_seat_prison01_btn
		const agentlobby_seat_prison01_btn = this.add.image(24, 596, "agentlobby", "Shape_537");
		agentlobby_seat_prison01_btn.setOrigin(0, 0);
		agentlobby_seat_prison01_btn.alpha = 0.001;

		// agentlobby_seat_security01_btn
		const agentlobby_seat_security01_btn = this.add.image(160, 820, "agentlobby", "Shape_537");
		agentlobby_seat_security01_btn.setOrigin(0, 0);
		agentlobby_seat_security01_btn.alpha = 0.001;

		// agentlobby_missions_btn
		const agentlobby_missions_btn = this.add.image(1290, 332.7, "agentlobby", "Shape_539");
		agentlobby_missions_btn.setOrigin(0, 0);
		agentlobby_missions_btn.alpha = 0.001;

		// agentlobby_epf_catalog_icon
		const agentlobby_epf_catalog_icon = this.add.image(1368.7, 713.7, "agentlobby", "Shape_555");
		agentlobby_epf_catalog_icon.setOrigin(0, 0);
		agentlobby_epf_catalog_icon.alpha = 0.001;

		// agentlobby_epf_catalog_icon_up
		const agentlobby_epf_catalog_icon_up = this.add.image(1374.9, 719.7, "agentlobby", "Shape_542");
		agentlobby_epf_catalog_icon_up.setOrigin(0, 0);

		// agentlobby_epf_catalog_icon_over
		const agentlobby_epf_catalog_icon_over = this.add.image(1322.5328, 661.0225, "agentlobby", "DefineSprite_553");
		agentlobby_epf_catalog_icon_over.setOrigin(0, 0);
		agentlobby_epf_catalog_icon_over.visible = false;

		// agentlobby_epf_catalog_icon_down
		const agentlobby_epf_catalog_icon_down = this.add.image(1382.7, 727.3, "agentlobby", "Shape_554");
		agentlobby_epf_catalog_icon_down.setOrigin(0, 0);
		agentlobby_epf_catalog_icon_down.visible = false;

		// agentlobby_epf_handbook_icon
		const agentlobby_epf_handbook_icon = this.add.image(1358.2422, 816.0547, "agentlobby", "Shape_561");
		agentlobby_epf_handbook_icon.setOrigin(0, 0);
		agentlobby_epf_handbook_icon.scaleX = 1.0009;
		agentlobby_epf_handbook_icon.scaleY = 0.999;
		agentlobby_epf_handbook_icon.alpha = 0.001;

		// agentlobby_epf_handbook_icon_up
		const agentlobby_epf_handbook_icon_up = this.add.image(1358.2422, 816.0547, "agentlobby", "Shape_557");
		agentlobby_epf_handbook_icon_up.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_up_2
		const agentlobby_epf_handbook_icon_up_2 = this.add.image(1362.2456, 836.0352, "agentlobby", "Shape_558");
		agentlobby_epf_handbook_icon_up_2.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_2.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_2.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_up_3
		const agentlobby_epf_handbook_icon_up_3 = this.add.image(1366.7494, 848.0234, "agentlobby", "Shape_558");
		agentlobby_epf_handbook_icon_up_3.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_3.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_3.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_down_over
		const agentlobby_epf_handbook_icon_down_over = this.add.image(1329.3175, 816.1546, "agentlobby", "Shape_560");
		agentlobby_epf_handbook_icon_down_over.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_down_over.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_down_over.scaleY = 0.999;
		agentlobby_epf_handbook_icon_down_over.visible = false;

		// agentlobby_epf_handbook_icon_up_4
		const agentlobby_epf_handbook_icon_up_4 = this.add.image(1371.2533, 860.0117, "agentlobby", "Shape_558");
		agentlobby_epf_handbook_icon_up_4.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_4.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_4.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_up_5
		const agentlobby_epf_handbook_icon_up_5 = this.add.image(1376.3576, 872, "agentlobby", "Shape_558");
		agentlobby_epf_handbook_icon_up_5.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_5.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_5.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_up_6
		const agentlobby_epf_handbook_icon_up_6 = this.add.image(1381.7622, 883.6886, "agentlobby", "Shape_558");
		agentlobby_epf_handbook_icon_up_6.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_6.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_6.scaleY = 0.999;

		// agentlobby_epf_handbook_icon_up_7
		const agentlobby_epf_handbook_icon_up_7 = this.add.image(1400.5783, 835.3358, "agentlobby", "Shape_559");
		agentlobby_epf_handbook_icon_up_7.setOrigin(0, 0);
		agentlobby_epf_handbook_icon_up_7.scaleX = 1.0009;
		agentlobby_epf_handbook_icon_up_7.scaleY = 0.999;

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

		agentlobby_background_98_2.play("agentlobby_background_98_2_idle_play");
		agentlobby_background_98_3.play("agentlobby_background_98_3_idle_play");
		agentlobby_background_98_4.play("agentlobby_background_98_4_idle_play");
		agentlobby_background_98_5.play("agentlobby_background_98_5_idle_play");
		agentlobby_background_98_6.play("agentlobby_background_98_6_idle_play");
		agentlobby_background_98_7.play("agentlobby_background_98_7_idle_play");
		agentlobby_background_98_8.play("agentlobby_background_98_8_idle_play");
		agentlobby_background_98_9.play("agentlobby_background_98_9_idle_play");
		agentlobby_background_98_10.play("agentlobby_background_98_10_idle_play");
		agentlobby_background_98_11.play("agentlobby_background_98_11_idle_play");
		agentlobby_background_98_12.play("agentlobby_background_98_12_idle_play");
		agentlobby_background_98_13.play("agentlobby_background_98_13_idle_play");
		agentlobby_background_98_14.play("agentlobby_background_98_14_idle_play");
		agentlobby_background_98_15.play("agentlobby_background_98_15_idle_play");
		agentlobby_background_98_16.play("agentlobby_background_98_16_idle_play");
		agentlobby_background_98_17.play("agentlobby_background_98_17_idle_play");
		agentlobby_background_98_18.play("agentlobby_background_98_18_idle_play");
		agentlobby_background_98_19.play("agentlobby_background_98_19_idle_play");
		agentlobby_background_98_20.play("agentlobby_background_98_20_idle_play");
		agentlobby_background_98_21.play("agentlobby_background_98_21_idle_play");
		agentlobby_background_98_22.play("agentlobby_background_98_22_idle_play");
		agentlobby_background_98_23.play("agentlobby_background_98_23_idle_play");
		agentlobby_background_98_24.play("agentlobby_background_98_24_idle_play");
		agentlobby_background_98_25.play("agentlobby_background_98_25_idle_play");
		agentlobby_background_98_26.play("agentlobby_background_98_26_idle_play");
		this.tweens.add({ targets: agentlobby_tv_2, x: [856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_3, x: [870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_4, x: [884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_5, x: [898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_6, x: [912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_7, x: [926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_8, x: [940, 939, 938, 937, 936, 935, 934, 933, 932, 931, 930, 929, 928, 927, 926, 925, 924, 923, 922, 921, 920, 919, 918, 917, 916, 915, 914, 913, 912, 911, 910, 909, 908, 907, 906, 905, 904, 903, 902, 901, 900, 899, 898, 897, 896, 895, 894, 893, 892, 891, 890, 889, 888, 887, 886, 885, 884, 883, 882, 881, 880, 879, 878, 877, 876, 875, 874, 873, 872, 871, 870, 869, 868, 867, 866, 865, 864, 863, 862, 861, 860, 859, 858, 857, 856, 855, 854, 853, 852, 851, 850, 849, 848, 847, 846, 845, 844, 843, 842, 954, 953, 952, 951, 950, 949, 948, 947, 946, 945, 944, 943, 942, 941, 940], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_9, x: [954, 841], duration: 4708, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_10, x: [654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_11, x: [622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_12, x: [590.5, 591.5, 592.5, 593.5, 594.5, 595.5, 596.5, 597.5, 598.5, 599.5, 600.5, 601.5, 602.5, 603.5, 604.5, 605.5, 606.5, 607.5, 608.5, 609.5, 610.5, 611.5, 612.5, 613.5, 614.5, 615.5, 616.5, 617.5, 618.5, 619.5, 620.5, 621.5, 622.5, 623.5, 624.5, 625.5, 626.5, 627.5, 628.5, 629.5, 630.5, 631.5, 632.5, 633.5, 634.5, 635.5, 636.5, 637.5, 638.5, 639.5, 640.5, 641.5, 642.5, 643.5, 644.5, 645.5, 646.5, 647.5, 648.5, 649.5, 650.5, 651.5, 652.5, 653.5, 654.5, 655.5, 656.5, 657.5, 658.5, 659.5, 660.5, 661.5, 662.5, 663.5, 664.5, 665.5, 666.5, 667.5, 668.5, 669.5, 670.5, 671.5, 672.5, 673.5, 674.5, 675.5, 676.5, 677.5, 678.5, 679.5, 680.5, 681.5, 682.5, 683.5, 684.5, 685.5, 558.5, 559.5, 560.5, 561.5, 562.5, 563.5, 564.5, 565.5, 566.5, 567.5, 568.5, 569.5, 570.5, 571.5, 572.5, 573.5, 574.5, 575.5, 576.5, 577.5, 578.5, 579.5, 580.5, 581.5, 582.5, 583.5, 584.5, 585.5, 586.5, 587.5, 588.5, 589.5, 590.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_13, x: [558.5, 686.5], duration: 5333, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_14, x: [654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_15, x: [622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_16, x: [590.5, 592.5, 594.5, 596.5, 598.5, 600.5, 602.5, 604.5, 606.5, 608.5, 610.5, 612.5, 614.5, 616.5, 618.5, 620.5, 622.5, 624.5, 626.5, 628.5, 630.5, 632.5, 634.5, 636.5, 638.5, 640.5, 642.5, 644.5, 646.5, 648.5, 650.5, 652.5, 654.5, 656.5, 658.5, 660.5, 662.5, 664.5, 666.5, 668.5, 670.5, 672.5, 674.5, 676.5, 678.5, 680.5, 682.5, 684.5, 558.5, 560.5, 562.5, 564.5, 566.5, 568.5, 570.5, 572.5, 574.5, 576.5, 578.5, 580.5, 582.5, 584.5, 586.5, 588.5, 590.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_17, x: [558.5, 686.5], duration: 2667, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_18, x: [594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_19, x: [605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_20, x: [612.6, 611.6, 610.6, 609.6, 608.6, 607.6, 606.6, 605.6, 604.6, 603.6, 602.6, 601.6, 600.6, 599.6, 598.6, 597.6, 596.6, 595.6, 594.6, 593.6, 592.6, 591.6, 590.6, 589.6, 588.6, 587.6, 586.6, 585.6, 684.6, 683.6, 682.6, 681.6, 680.6, 679.6, 678.6, 677.6, 676.6, 675.6, 674.6, 673.6, 672.6, 671.6, 670.6, 669.6, 668.6, 667.6, 666.6, 665.6, 664.6, 663.6, 662.6, 661.6, 660.6, 659.6, 658.6, 657.6, 656.6, 655.6, 654.6, 653.6, 652.6, 651.6, 650.6, 649.6, 648.6, 647.6, 646.6, 645.6, 644.6, 643.6, 642.6, 641.6, 640.6, 639.6, 638.6, 637.6, 636.6, 635.6, 634.6, 633.6, 632.6, 631.6, 630.6, 629.6, 628.6, 627.6, 626.6, 625.6, 624.6, 623.6, 622.6, 621.6, 620.6, 619.6, 618.6, 617.6, 616.6, 615.6, 614.6, 613.6, 612.6], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_21, x: [624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_22, x: [635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_23, x: [644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_24, x: [654.6, 653.6, 652.6, 651.6, 650.6, 649.6, 648.6, 647.6, 646.6, 645.6, 644.6, 643.6, 642.6, 641.6, 640.6, 639.6, 638.6, 637.6, 636.6, 635.6, 634.6, 633.6, 632.6, 631.6, 630.6, 629.6, 628.6, 627.6, 626.6, 625.6, 624.6, 623.6, 622.6, 621.6, 620.6, 619.6, 618.6, 617.6, 616.6, 615.6, 614.6, 613.6, 612.6, 611.6, 610.6, 609.6, 608.6, 607.6, 606.6, 605.6, 604.6, 603.6, 602.6, 601.6, 600.6, 599.6, 598.6, 597.6, 596.6, 595.6, 594.6, 593.6, 592.6, 591.6, 590.6, 589.6, 588.6, 587.6, 586.6, 585.6, 684.6, 683.6, 682.6, 681.6, 680.6, 679.6, 678.6, 677.6, 676.6, 675.6, 674.6, 673.6, 672.6, 671.6, 670.6, 669.6, 668.6, 667.6, 666.6, 665.6, 664.6, 663.6, 662.6, 661.6, 660.6, 659.6, 658.6, 657.6, 656.6, 655.6, 654.6], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_25, x: [665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 685, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674, 673, 672, 671, 670, 669, 668, 667, 666, 665], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_26, x: [674, 673, 672, 671, 670, 669, 668, 667, 666, 665, 664, 663, 662, 661, 660, 659, 658, 657, 656, 655, 654, 653, 652, 651, 650, 649, 648, 647, 646, 645, 644, 643, 642, 641, 640, 639, 638, 637, 636, 635, 634, 633, 632, 631, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 617, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 605, 604, 603, 602, 601, 600, 599, 598, 597, 596, 595, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 684, 683, 682, 681, 680, 679, 678, 677, 676, 675, 674], duration: 4167, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_tv_27, x: [684.6, 584.6], duration: 4167, repeat: -1, interpolation: "linear" });
		agentlobby_tv_28.play("agentlobby_tv_28_idle_play");
		agentlobby_tv_29.play("agentlobby_tv_29_idle_play");
		agentlobby_tv_30.play("agentlobby_tv_30_idle_play");
		agentlobby_tv_31.play("agentlobby_tv_31_idle_play");
		agentlobby_tv_32.play("agentlobby_tv_32_idle_play");
		agentlobby_tv_33.play("agentlobby_tv_33_idle_play");
		agentlobby_tv_34.play("agentlobby_tv_34_idle_play");
		agentlobby_tv_35.play("agentlobby_tv_35_idle_play");
		agentlobby_tv_36.play("agentlobby_tv_36_idle_play");
		agentlobby_sys_def_2.play("agentlobby_sys_def_2_idle_play");
		agentlobby_sys_def_3.play("agentlobby_sys_def_3_idle_play");
		agentlobby_sys_def_4.play("agentlobby_sys_def_4_idle_play");
		agentlobby_spy_drills_2_2.play("agentlobby_spy_drills_2_2_idle_play");
		agentlobby_spy_drills_3.play("agentlobby_spy_drills_3_idle_play");
		agentlobby_spy_drills_4.play("agentlobby_spy_drills_4_idle_play");
		agentlobby_background_286_2.play("agentlobby_background_286_2_idle_play");
		this.tweens.add({ targets: agentlobby_background_286_3, x: [157.53, 158.65, 159.86, 160.97, 162.09, 163.3, 164.42, 165.54, 166.74, 167.86, 168.98, 170.18, 171.3, 88.67, 89.79, 90.99, 92.11, 93.23, 94.44, 95.56, 96.68, 97.88, 99, 100.12, 101.32, 102.44, 103.56, 104.77, 105.89, 107, 108.21, 109.33, 110.45, 111.65, 112.77, 113.89, 115.1, 116.22, 117.33, 118.54, 119.66, 120.78, 121.98, 123.1, 124.22, 125.43, 126.54, 127.66, 128.87, 129.99, 131.11, 132.31, 133.43, 134.55, 135.75, 136.87, 137.99, 139.2, 140.32, 141.44, 142.64, 143.76, 144.88, 146.08, 147.2, 148.32, 149.53, 150.65, 151.76, 152.97, 154.09, 155.21, 156.41, 157.53], y: [11.64, 11.21, 10.74, 10.32, 9.89, 9.42, 8.99, 8.56, 8.1, 7.67, 7.24, 6.78, 6.35, 38.07, 37.64, 37.18, 36.75, 36.32, 35.86, 35.43, 35, 34.53, 34.1, 33.68, 33.21, 32.78, 32.35, 31.89, 31.46, 31.03, 30.57, 30.14, 29.71, 29.25, 28.82, 28.39, 27.93, 27.5, 27.07, 26.6, 26.17, 25.75, 25.28, 24.85, 24.42, 23.96, 23.53, 23.1, 22.64, 22.21, 21.78, 21.32, 20.89, 20.46, 20, 19.57, 19.14, 18.67, 18.24, 17.82, 17.35, 16.92, 16.49, 16.03, 15.6, 15.17, 14.71, 14.28, 13.85, 13.39, 12.96, 12.53, 12.07, 11.64], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_background_286_4, x: [142.86, 143.98, 145.18, 146.3, 147.42, 148.62, 149.74, 150.86, 152.07, 153.19, 154.3, 155.51, 156.63, 157.75, 158.95, 160.07, 161.19, 162.4, 163.51, 164.63, 165.84, 166.96, 168.08, 169.28, 170.4, 87.77, 88.89, 90.09, 91.21, 92.33, 93.53, 94.65, 95.77, 96.98, 98.1, 99.22, 100.42, 101.54, 102.66, 103.86, 104.98, 106.1, 107.31, 108.43, 109.54, 110.75, 111.87, 112.99, 114.19, 115.31, 116.43, 117.64, 118.75, 119.87, 121.08, 122.2, 123.32, 124.52, 125.64, 126.76, 127.96, 129.08, 130.2, 131.41, 132.53, 133.65, 134.85, 135.97, 137.09, 138.29, 139.41, 140.53, 141.74, 142.86], y: [15.05, 14.62, 14.16, 13.73, 13.3, 12.83, 12.41, 11.98, 11.51, 11.08, 10.65, 10.19, 9.76, 9.33, 8.87, 8.44, 8.01, 7.55, 7.12, 6.69, 6.23, 5.8, 5.37, 4.91, 4.48, 36.2, 35.77, 35.3, 34.87, 34.44, 33.98, 33.55, 33.12, 32.66, 32.23, 31.8, 31.34, 30.91, 30.48, 30.02, 29.59, 29.16, 28.69, 28.27, 27.84, 27.37, 26.94, 26.51, 26.05, 25.62, 25.19, 24.73, 24.3, 23.87, 23.41, 22.98, 22.55, 22.09, 21.66, 21.23, 20.76, 20.34, 19.91, 19.44, 19.01, 18.58, 18.12, 17.69, 17.26, 16.8, 16.37, 15.94, 15.48, 15.05], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_background_286_5, x: [129.93, 131.05, 132.26, 133.37, 134.49, 135.7, 136.82, 137.94, 139.14, 140.26, 141.38, 142.58, 143.7, 144.82, 146.03, 147.15, 148.27, 149.47, 150.59, 151.71, 152.91, 154.03, 155.15, 156.36, 157.48, 158.6, 159.8, 160.92, 162.04, 163.24, 164.36, 165.48, 166.69, 167.81, 168.92, 170.13, 171.25, 88.62, 89.73, 90.94, 92.06, 93.18, 94.38, 95.5, 96.62, 97.83, 98.94, 100.06, 101.27, 102.39, 103.51, 104.71, 105.83, 106.95, 108.15, 109.27, 110.39, 111.6, 112.72, 113.84, 115.04, 116.16, 117.28, 118.48, 119.6, 120.72, 121.93, 123.05, 124.16, 125.37, 126.49, 127.61, 128.81, 129.93], y: [22.24, 21.81, 21.34, 20.92, 20.49, 20.02, 19.59, 19.16, 18.7, 18.27, 17.84, 17.38, 16.95, 16.52, 16.06, 15.63, 15.2, 14.74, 14.31, 13.88, 13.41, 12.99, 12.56, 12.09, 11.66, 11.23, 10.77, 10.34, 9.91, 9.45, 9.02, 8.59, 8.13, 7.7, 7.27, 6.81, 6.38, 38.1, 37.67, 37.2, 36.77, 36.35, 35.88, 35.45, 35.02, 34.56, 34.13, 33.7, 33.24, 32.81, 32.38, 31.92, 31.49, 31.06, 30.6, 30.17, 29.74, 29.27, 28.84, 28.42, 27.95, 27.52, 27.09, 26.63, 26.2, 25.77, 25.31, 24.88, 24.45, 23.99, 23.56, 23.13, 22.67, 22.24], duration: 3042, repeat: -1, interpolation: "linear" });
		agentlobby_background_286_6.play("agentlobby_background_286_6_idle_play");
		this.tweens.add({ targets: agentlobby_background_286_7, x: [102.43, 103.55, 104.76, 105.87, 106.99, 108.2, 109.32, 110.44, 111.64, 112.76, 113.88, 115.08, 116.2, 117.32, 118.53, 119.65, 120.77, 121.97, 123.09, 124.21, 125.41, 126.53, 127.65, 128.86, 129.98, 131.1, 132.3, 133.42, 134.54, 135.74, 136.86, 137.98, 139.19, 140.31, 141.42, 142.63, 143.75, 144.87, 146.07, 147.19, 148.31, 149.52, 150.63, 151.75, 152.96, 154.08, 155.2, 156.4, 157.52, 158.64, 159.84, 160.96, 162.08, 163.29, 164.41, 165.53, 166.73, 167.85, 168.97, 170.17, 171.29, 88.66, 89.78, 90.98, 92.1, 93.22, 94.43, 95.55, 96.66, 97.87, 98.99, 100.11, 101.31, 102.43], y: [32.74, 32.31, 31.84, 31.42, 30.99, 30.52, 30.09, 29.66, 29.2, 28.77, 28.34, 27.88, 27.45, 27.02, 26.56, 26.13, 25.7, 25.24, 24.81, 24.38, 23.91, 23.49, 23.06, 22.59, 22.16, 21.73, 21.27, 20.84, 20.41, 19.95, 19.52, 19.09, 18.63, 18.2, 17.77, 17.31, 16.88, 16.45, 15.98, 15.56, 15.13, 14.66, 14.23, 13.8, 13.34, 12.91, 12.48, 12.02, 11.59, 11.16, 10.7, 10.27, 9.84, 9.38, 8.95, 8.52, 8.05, 7.63, 7.2, 6.73, 6.3, 38.02, 37.59, 37.13, 36.7, 36.27, 35.81, 35.38, 34.95, 34.49, 34.06, 33.63, 33.17, 32.74], duration: 3042, repeat: -1, interpolation: "linear" });
		this.tweens.add({ targets: agentlobby_background_286_8, x: [86.44, 87.56, 88.77, 89.89, 91, 92.21, 93.33, 94.45, 95.65, 96.77, 97.89, 99.1, 100.21, 101.33, 102.54, 103.66, 104.78, 105.98, 107.1, 108.22, 109.42, 110.54, 111.66, 112.87, 113.99, 115.11, 116.31, 117.43, 118.55, 119.75, 120.87, 121.99, 123.2, 124.32, 125.43, 126.64, 127.76, 128.88, 130.08, 131.2, 132.32, 133.53, 134.65, 135.76, 136.97, 138.09, 139.21, 140.41, 141.53, 142.65, 143.86, 144.97, 146.09, 147.3, 148.42, 149.54, 150.74, 151.86, 152.98, 154.18, 155.3, 156.42, 157.63, 158.75, 159.87, 161.07, 162.19, 163.31, 164.51, 165.63, 166.75, 167.96, 169.08, 170.19], y: [33.32, 32.89, 32.42, 31.99, 31.56, 31.1, 30.67, 30.24, 29.78, 29.35, 28.92, 28.46, 28.03, 27.6, 27.14, 26.71, 26.28, 25.82, 25.39, 24.96, 24.49, 24.06, 23.63, 23.17, 22.74, 22.31, 21.85, 21.42, 20.99, 20.53, 20.1, 19.67, 19.21, 18.78, 18.35, 17.89, 17.46, 17.03, 16.56, 16.13, 15.7, 15.24, 14.81, 14.38, 13.92, 13.49, 13.06, 12.6, 12.17, 11.74, 11.28, 10.85, 10.42, 9.96, 9.53, 9.1, 8.63, 8.2, 7.77, 7.31, 6.88, 6.45, 5.99, 5.56, 5.13, 4.67, 4.24, 3.81, 3.35, 2.92, 2.49, 2.03, 1.6, 1.17], duration: 3042, repeat: -1, interpolation: "linear" });
		agentlobby_background_286_9.play("agentlobby_background_286_9_idle_play");
		agentlobby_background_286_10.play("agentlobby_background_286_10_idle_play");
		agentlobby_background_286_11.play("agentlobby_background_286_11_idle_play");
		agentlobby_background_286_12.play("agentlobby_background_286_12_idle_play");
		agentlobby_background_286_13.play("agentlobby_background_286_13_idle_play");
		agentlobby_background_286_14.play("agentlobby_background_286_14_idle_play");
		agentlobby_442.play("agentlobby_442_animation_play");
		// Creating animations ends here

		// agentlobby_walking_trigger
		const agentlobby_walking_trigger = this.physics.add.sprite(760, 480, "agentlobby_walking_trigger");
		agentlobby_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "agentlobby_walking_trigger");
		this.triggers.push([agentlobby_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// agentlobby_agent_lobby_exit
		const agentlobby_agent_lobby_exit = this.physics.add.sprite(1180, 288, "agentlobby", "DefineSprite_533");
		agentlobby_agent_lobby_exit.setOrigin(0, 0);
		agentlobby_agent_lobby_exit.alpha = 0.001;
		this.triggers.push([agentlobby_agent_lobby_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_EVERYDAY_PHONING_FACILITY);
		}]);

		// TODO: missionsTrigger_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		agentlobby_sys_def_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobby_spy_drills_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobby_agent_lobby_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobby_seat_meeting02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_meeting04_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_meeting06_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_meeting01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_meeting03_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_meeting05_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_prison02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_prison01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_seat_security01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		agentlobby_missions_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobby_epf_catalog_icon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentlobby_epf_handbook_icon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, agentlobby_spy_drills_btn, "spydrills_hint", 134, 140);
		addHint(this, agentlobby_sys_def_btn, "systemdefend_hint", 352, 40);
		addHint(this, agentlobby_missions_btn, "missions_hint", 1320, 424);

		agentlobby_missions_btn.on("pointerover", () => {
			this.audioManager.play("agentlobby_sfx_PSA");
			agentlobby_missions_2.chain();
			agentlobby_missions_2.play("agentlobby_missions_2_missions_btn_over_play");
		});

		agentlobby_epf_catalog_icon.on("pointerover", () => {
			agentlobby_epf_catalog_icon_up.visible = false;
			agentlobby_epf_catalog_icon_over.visible = true;
		});

		agentlobby_epf_catalog_icon.on("pointerout", () => {
			agentlobby_epf_catalog_icon_up.visible = true;
			agentlobby_epf_catalog_icon_over.visible = false;
		});

		agentlobby_epf_handbook_icon.on("pointerover", () => {
			agentlobby_epf_handbook_icon_up.visible = false;
			agentlobby_epf_handbook_icon_up_2.visible = false;
			agentlobby_epf_handbook_icon_up_3.visible = false;
			agentlobby_epf_handbook_icon_up_4.visible = false;
			agentlobby_epf_handbook_icon_up_5.visible = false;
			agentlobby_epf_handbook_icon_up_6.visible = false;
			agentlobby_epf_handbook_icon_up_7.visible = false;
			agentlobby_epf_handbook_icon_down_over.visible = true;
		});

		agentlobby_epf_handbook_icon.on("pointerout", () => {
			agentlobby_epf_handbook_icon_up.visible = true;
			agentlobby_epf_handbook_icon_up_2.visible = true;
			agentlobby_epf_handbook_icon_up_3.visible = true;
			agentlobby_epf_handbook_icon_up_4.visible = true;
			agentlobby_epf_handbook_icon_up_5.visible = true;
			agentlobby_epf_handbook_icon_up_6.visible = true;
			agentlobby_epf_handbook_icon_up_7.visible = true;
			agentlobby_epf_handbook_icon_down_over.visible = false;
		});

		agentlobby_spy_drills_btn.on("pointerover", () => {
			agentlobby_spy_drills_4.chain();
			agentlobby_spy_drills_4.play("agentlobby_spy_drills_4_spy_drills_btn_over_in_play");
			agentlobby_spy_drills_4.chain({ key: "agentlobby_spy_drills_4_spy_drills_btn_over_play", startFrame: 0 });
		});

		agentlobby_spy_drills_btn.on("pointerout", () => {
			agentlobby_spy_drills_4.chain();
			agentlobby_spy_drills_4.play("agentlobby_spy_drills_4_spy_drills_btn_out_play");
			agentlobby_spy_drills_4.chain({ key: "agentlobby_spy_drills_4_idle_play", startFrame: 10 });
		});

		agentlobby_spy_drills_btn.on("pointerup", () => {
			// TODO: spyDrillsRelease()
		});

		agentlobby_sys_def_btn.on("pointerover", () => {
			agentlobby_sys_def_4.chain();
			agentlobby_sys_def_4.play("agentlobby_sys_def_4_sys_def_btn_over_in_play");
			agentlobby_sys_def_4.chain({ key: "agentlobby_sys_def_4_sys_def_btn_over_play", startFrame: 0 });
		});

		agentlobby_sys_def_btn.on("pointerout", () => {
			agentlobby_sys_def_4.chain();
			agentlobby_sys_def_4.play("agentlobby_sys_def_4_sys_def_btn_out_play");
			agentlobby_sys_def_4.chain({ key: "agentlobby_sys_def_4_idle_play", startFrame: 10 });
		});

		agentlobby_sys_def_btn.on("pointerup", () => {
			// TODO: systemDefenderRelease()
		});

		agentlobby_missions_btn.on("pointerout", () => {
			agentlobby_missions_2.chain();
			agentlobby_missions_2.play("agentlobby_missions_2_missions_btn_out_play");
			agentlobby_missions_2.chain({ key: "agentlobby_missions_2_idle_play", startFrame: 0 });
		});

		agentlobby_epf_catalog_icon.on("pointerup", () => {
			// TODO: openEPFCatalog()
		});

		agentlobby_epf_handbook_icon.on("pointerup", () => {
			// TODO: openEPFHandbook()
		});

		agentlobby_agent_lobby_btn.on("pointerover", () => {
			agentlobby_exit.play("agentlobby_exit_animation_play");
			this.audioManager.play("agentlobby_sound_294");
		});

		agentlobby_agent_lobby_btn.on("pointerout", () => {
			agentlobby_exit.play("agentlobby_exit_animation_2_play");
			this.audioManager.play("agentlobby_sound_295");
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
