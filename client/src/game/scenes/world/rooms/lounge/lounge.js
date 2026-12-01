import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { LOUNGE_ROOM_MUSIC } from "../../../../audio/audioConstants";

export class LoungeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LOUNGE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "lounge",
			paths: ["assets/world/rooms/lounge/lounge-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "lounge_walk_trigger",
			"paths": ["assets/world/rooms/lounge/lounge_walking_trigger.png"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": LOUNGE_ROOM_MUSIC,
			"paths": ["assets/world/rooms/lounge/lounge_room_music.mp3"]
		});
	}

	createContent() {
		// lounge_background
		const lounge_background = this.add.image(-18.7, -7.8, "lounge", "lounge_background_idle_0001");
		lounge_background.setOrigin(0, 0);

		// lounge_background_2
		const lounge_background_2 = this.add.sprite(590.431, 719.4934, "lounge", "lounge_background_2_idle_0001");
		lounge_background_2.setOrigin(0, 0);

		// lounge_background_2_cover
		const lounge_background_2_cover = this.add.image(586.3, 715.2, "lounge", "lounge_background_2_cover_idle_0001");
		lounge_background_2_cover.setOrigin(0, 0);

		// lounge_background_3
		const lounge_background_3 = this.add.sprite(639.2959, 759.1982, "lounge", "lounge_background_3_idle_0001");
		lounge_background_3.setOrigin(0, 0);

		// lounge_background_3_cover
		const lounge_background_3_cover = this.add.image(634.3, 754.2, "lounge", "lounge_background_3_cover_idle_0001");
		lounge_background_3_cover.setOrigin(0, 0);

		// lounge_background_4
		const lounge_background_4 = this.add.sprite(719.3959, 743.6982, "lounge", "lounge_background_4_idle_0001");
		lounge_background_4.setOrigin(0, 0);

		// lounge_background_4_cover
		const lounge_background_4_cover = this.add.image(715.3, 739.2, "lounge", "lounge_background_4_cover_idle_0001");
		lounge_background_4_cover.setOrigin(0, 0);

		// lounge_background_5
		const lounge_background_5 = this.add.sprite(681.2959, 802.0982, "lounge", "lounge_background_5_idle_0001");
		lounge_background_5.setOrigin(0, 0);

		// lounge_background_5_cover
		const lounge_background_5_cover = this.add.image(676.3, 797.2, "lounge", "lounge_background_5_cover_idle_0001");
		lounge_background_5_cover.setOrigin(0, 0);

		// lounge_background_6
		const lounge_background_6 = this.add.sprite(761.8959, 770.1982, "lounge", "lounge_background_6_idle_0001");
		lounge_background_6.setOrigin(0, 0);

		// lounge_background_6_cover
		const lounge_background_6_cover = this.add.image(757.3, 765.2, "lounge", "lounge_background_6_cover_idle_0001");
		lounge_background_6_cover.setOrigin(0, 0);

		// lounge_background_7
		const lounge_background_7 = this.add.sprite(792.0959, 817.8982, "lounge", "lounge_background_7_idle_0001");
		lounge_background_7.setOrigin(0, 0);

		// lounge_background_7_cover
		const lounge_background_7_cover = this.add.image(787.3, 813.2, "lounge", "lounge_background_7_cover_idle_0001");
		lounge_background_7_cover.setOrigin(0, 0);

		// lounge_background_8
		const lounge_background_8 = this.add.sprite(807.2959, 749.4982, "lounge", "lounge_background_8_idle_0001");
		lounge_background_8.setOrigin(0, 0);

		// lounge_background_8_cover
		const lounge_background_8_cover = this.add.image(802.3, 745.2, "lounge", "lounge_background_8_cover_idle_0001");
		lounge_background_8_cover.setOrigin(0, 0);

		// lounge_background_9
		const lounge_background_9 = this.add.sprite(883.3, -192.5, "lounge", "lounge_background_9_idle_0001");
		lounge_background_9.setOrigin(0, 0);

		// lounge_background_9_cover
		const lounge_background_9_cover = this.add.image(878.7, 21.5678, "lounge", "lounge_background_9_cover_idle_0001");
		lounge_background_9_cover.setOrigin(0, 0);

		// lounge_background_10
		const lounge_background_10 = this.add.sprite(878.7265, 203.0995, "lounge", "lounge_background_10_idle_0001");
		lounge_background_10.setOrigin(0, 0);

		// lounge_background_10_cover
		const lounge_background_10_cover = this.add.image(874.7, 198.5678, "lounge", "lounge_background_10_cover_idle_0001");
		lounge_background_10_cover.setOrigin(0, 0);

		// lounge_background_11
		const lounge_background_11 = this.add.sprite(878.7973, 150.8876, "lounge", "lounge_background_11_idle_0001");
		lounge_background_11.setOrigin(0, 0);

		// lounge_background_11_cover
		const lounge_background_11_cover = this.add.image(874.7, 146.5678, "lounge", "lounge_background_11_cover_idle_0001");
		lounge_background_11_cover.setOrigin(0, 0);

		// lounge_background_12
		const lounge_background_12 = this.add.sprite(878.7757, 203.1607, "lounge", "lounge_background_12_idle_0001");
		lounge_background_12.setOrigin(0, 0);

		// lounge_background_12_cover
		const lounge_background_12_cover = this.add.image(874.7, 198.5678, "lounge", "lounge_background_12_cover_idle_0001");
		lounge_background_12_cover.setOrigin(0, 0);

		// lounge_background_13
		const lounge_background_13 = this.add.sprite(875.1, -195.3, "lounge", "lounge_background_13_idle_0001");
		lounge_background_13.setOrigin(0, 0);

		// lounge_background_13_cover
		const lounge_background_13_cover = this.add.image(870.7, 21.5678, "lounge", "lounge_background_13_cover_idle_0001");
		lounge_background_13_cover.setOrigin(0, 0);

		// lounge_background_14
		const lounge_background_14 = this.add.sprite(870.5265, 200.2995, "lounge", "lounge_background_14_idle_0001");
		lounge_background_14.setOrigin(0, 0);

		// lounge_background_14_cover
		const lounge_background_14_cover = this.add.image(865.7, 195.5678, "lounge", "lounge_background_14_cover_idle_0001");
		lounge_background_14_cover.setOrigin(0, 0);

		// lounge_background_15
		const lounge_background_15 = this.add.sprite(870.5973, 148.0876, "lounge", "lounge_background_15_idle_0001");
		lounge_background_15.setOrigin(0, 0);

		// lounge_background_15_cover
		const lounge_background_15_cover = this.add.image(865.7, 143.5678, "lounge", "lounge_background_15_cover_idle_0001");
		lounge_background_15_cover.setOrigin(0, 0);

		// lounge_background_16
		const lounge_background_16 = this.add.sprite(870.5757, 200.3607, "lounge", "lounge_background_16_idle_0001");
		lounge_background_16.setOrigin(0, 0);

		// lounge_background_16_cover
		const lounge_background_16_cover = this.add.image(865.7, 195.5678, "lounge", "lounge_background_16_cover_idle_0001");
		lounge_background_16_cover.setOrigin(0, 0);

		// lounge_background_17
		const lounge_background_17 = this.add.sprite(773, -165.6, "lounge", "lounge_background_17_idle_0001");
		lounge_background_17.setOrigin(0, 0);

		// lounge_background_17_cover
		const lounge_background_17_cover = this.add.image(768.7, 21.5678, "lounge", "lounge_background_17_cover_idle_0001");
		lounge_background_17_cover.setOrigin(0, 0);

		// lounge_background_18
		const lounge_background_18 = this.add.sprite(768.4265, 229.9995, "lounge", "lounge_background_18_idle_0001");
		lounge_background_18.setOrigin(0, 0);

		// lounge_background_18_cover
		const lounge_background_18_cover = this.add.image(763.7, 225.5678, "lounge", "lounge_background_18_cover_idle_0001");
		lounge_background_18_cover.setOrigin(0, 0);

		// lounge_background_19
		const lounge_background_19 = this.add.sprite(768.4973, 177.7876, "lounge", "lounge_background_19_idle_0001");
		lounge_background_19.setOrigin(0, 0);

		// lounge_background_19_cover
		const lounge_background_19_cover = this.add.image(763.7, 173.5678, "lounge", "lounge_background_19_cover_idle_0001");
		lounge_background_19_cover.setOrigin(0, 0);

		// lounge_background_20
		const lounge_background_20 = this.add.sprite(768.4757, 230.0607, "lounge", "lounge_background_20_idle_0001");
		lounge_background_20.setOrigin(0, 0);

		// lounge_background_20_cover
		const lounge_background_20_cover = this.add.image(763.7, 225.5678, "lounge", "lounge_background_20_cover_idle_0001");
		lounge_background_20_cover.setOrigin(0, 0);

		// lounge_background_21
		const lounge_background_21 = this.add.sprite(774.9, -165.3, "lounge", "lounge_background_21_idle_0001");
		lounge_background_21.setOrigin(0, 0);

		// lounge_background_21_cover
		const lounge_background_21_cover = this.add.image(770.7, 21.5678, "lounge", "lounge_background_21_cover_idle_0001");
		lounge_background_21_cover.setOrigin(0, 0);

		// lounge_background_22
		const lounge_background_22 = this.add.sprite(770.3265, 230.2995, "lounge", "lounge_background_22_idle_0001");
		lounge_background_22.setOrigin(0, 0);

		// lounge_background_22_cover
		const lounge_background_22_cover = this.add.image(765.7, 225.5678, "lounge", "lounge_background_22_cover_idle_0001");
		lounge_background_22_cover.setOrigin(0, 0);

		// lounge_background_23
		const lounge_background_23 = this.add.sprite(770.3973, 178.0876, "lounge", "lounge_background_23_idle_0001");
		lounge_background_23.setOrigin(0, 0);

		// lounge_background_23_cover
		const lounge_background_23_cover = this.add.image(765.7, 173.5678, "lounge", "lounge_background_23_cover_idle_0001");
		lounge_background_23_cover.setOrigin(0, 0);

		// lounge_background_24
		const lounge_background_24 = this.add.sprite(770.3757, 230.3607, "lounge", "lounge_background_24_idle_0001");
		lounge_background_24.setOrigin(0, 0);

		// lounge_background_24_cover
		const lounge_background_24_cover = this.add.image(765.7, 225.5678, "lounge", "lounge_background_24_cover_idle_0001");
		lounge_background_24_cover.setOrigin(0, 0);

		// lounge_background_25
		const lounge_background_25 = this.add.sprite(717.9, -165.6, "lounge", "lounge_background_25_idle_0001");
		lounge_background_25.setOrigin(0, 0);

		// lounge_background_25_cover
		const lounge_background_25_cover = this.add.image(713.7, 21.5678, "lounge", "lounge_background_25_cover_idle_0001");
		lounge_background_25_cover.setOrigin(0, 0);

		// lounge_background_26
		const lounge_background_26 = this.add.sprite(713.3265, 229.9995, "lounge", "lounge_background_26_idle_0001");
		lounge_background_26.setOrigin(0, 0);

		// lounge_background_26_cover
		const lounge_background_26_cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_26_cover_idle_0001");
		lounge_background_26_cover.setOrigin(0, 0);

		// lounge_background_27
		const lounge_background_27 = this.add.sprite(713.3973, 177.7876, "lounge", "lounge_background_27_idle_0001");
		lounge_background_27.setOrigin(0, 0);

		// lounge_background_27_cover
		const lounge_background_27_cover = this.add.image(708.7, 173.5678, "lounge", "lounge_background_27_cover_idle_0001");
		lounge_background_27_cover.setOrigin(0, 0);

		// lounge_background_28
		const lounge_background_28 = this.add.sprite(713.3757, 230.0607, "lounge", "lounge_background_28_idle_0001");
		lounge_background_28.setOrigin(0, 0);

		// lounge_background_28_cover
		const lounge_background_28_cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_28_cover_idle_0001");
		lounge_background_28_cover.setOrigin(0, 0);

		// lounge_background_29
		const lounge_background_29 = this.add.sprite(717.9, -165.3, "lounge", "lounge_background_29_idle_0001");
		lounge_background_29.setOrigin(0, 0);

		// lounge_background_29_cover
		const lounge_background_29_cover = this.add.image(713.7, 21.5678, "lounge", "lounge_background_29_cover_idle_0001");
		lounge_background_29_cover.setOrigin(0, 0);

		// lounge_background_30
		const lounge_background_30 = this.add.sprite(713.3265, 230.2995, "lounge", "lounge_background_30_idle_0001");
		lounge_background_30.setOrigin(0, 0);

		// lounge_background_30_cover
		const lounge_background_30_cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_30_cover_idle_0001");
		lounge_background_30_cover.setOrigin(0, 0);

		// lounge_background_31
		const lounge_background_31 = this.add.sprite(713.3973, 178.0876, "lounge", "lounge_background_31_idle_0001");
		lounge_background_31.setOrigin(0, 0);

		// lounge_background_31_cover
		const lounge_background_31_cover = this.add.image(708.7, 173.5678, "lounge", "lounge_background_31_cover_idle_0001");
		lounge_background_31_cover.setOrigin(0, 0);

		// lounge_background_32
		const lounge_background_32 = this.add.sprite(713.3757, 230.3607, "lounge", "lounge_background_32_idle_0001");
		lounge_background_32.setOrigin(0, 0);

		// lounge_background_32_cover
		const lounge_background_32_cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_32_cover_idle_0001");
		lounge_background_32_cover.setOrigin(0, 0);

		// lounge_background_33
		const lounge_background_33 = this.add.sprite(609.9, -192.6, "lounge", "lounge_background_33_idle_0001");
		lounge_background_33.setOrigin(0, 0);

		// lounge_background_33_cover
		const lounge_background_33_cover = this.add.image(605.7, 21.5678, "lounge", "lounge_background_33_cover_idle_0001");
		lounge_background_33_cover.setOrigin(0, 0);

		// lounge_background_34
		const lounge_background_34 = this.add.sprite(605.3265, 202.9995, "lounge", "lounge_background_34_idle_0001");
		lounge_background_34.setOrigin(0, 0);

		// lounge_background_34_cover
		const lounge_background_34_cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_34_cover_idle_0001");
		lounge_background_34_cover.setOrigin(0, 0);

		// lounge_background_35
		const lounge_background_35 = this.add.sprite(605.3973, 150.7876, "lounge", "lounge_background_35_idle_0001");
		lounge_background_35.setOrigin(0, 0);

		// lounge_background_35_cover
		const lounge_background_35_cover = this.add.image(600.7, 146.5678, "lounge", "lounge_background_35_cover_idle_0001");
		lounge_background_35_cover.setOrigin(0, 0);

		// lounge_background_36
		const lounge_background_36 = this.add.sprite(605.3757, 203.0607, "lounge", "lounge_background_36_idle_0001");
		lounge_background_36.setOrigin(0, 0);

		// lounge_background_36_cover
		const lounge_background_36_cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_36_cover_idle_0001");
		lounge_background_36_cover.setOrigin(0, 0);

		// lounge_background_37
		const lounge_background_37 = this.add.sprite(609.9, -192.6, "lounge", "lounge_background_37_idle_0001");
		lounge_background_37.setOrigin(0, 0);

		// lounge_background_37_cover
		const lounge_background_37_cover = this.add.image(605.7, 21.5678, "lounge", "lounge_background_37_cover_idle_0001");
		lounge_background_37_cover.setOrigin(0, 0);

		// lounge_background_38
		const lounge_background_38 = this.add.sprite(605.3265, 202.9995, "lounge", "lounge_background_38_idle_0001");
		lounge_background_38.setOrigin(0, 0);

		// lounge_background_38_cover
		const lounge_background_38_cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_38_cover_idle_0001");
		lounge_background_38_cover.setOrigin(0, 0);

		// lounge_background_39
		const lounge_background_39 = this.add.sprite(605.3973, 150.7876, "lounge", "lounge_background_39_idle_0001");
		lounge_background_39.setOrigin(0, 0);

		// lounge_background_39_cover
		const lounge_background_39_cover = this.add.image(600.7, 146.5678, "lounge", "lounge_background_39_cover_idle_0001");
		lounge_background_39_cover.setOrigin(0, 0);

		// lounge_background_40
		const lounge_background_40 = this.add.sprite(605.3757, 203.0607, "lounge", "lounge_background_40_idle_0001");
		lounge_background_40.setOrigin(0, 0);

		// lounge_background_40_cover
		const lounge_background_40_cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_40_cover_idle_0001");
		lounge_background_40_cover.setOrigin(0, 0);

		// lounge_background_41
		const lounge_background_41 = this.add.sprite(884.4, -281.3, "lounge", "lounge_background_41_idle_0001");
		lounge_background_41.setOrigin(0, 0);

		// lounge_background_41_cover
		const lounge_background_41_cover = this.add.image(879.7, 21.5678, "lounge", "lounge_background_41_cover_idle_0001");
		lounge_background_41_cover.setOrigin(0, 0);

		// lounge_background_42
		const lounge_background_42 = this.add.sprite(878.5217, 229.8222, "lounge", "lounge_background_42_idle_0001");
		lounge_background_42.setOrigin(0, 0);

		// lounge_background_42_cover
		const lounge_background_42_cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_42_cover_idle_0001");
		lounge_background_42_cover.setOrigin(0, 0);

		// lounge_background_43
		const lounge_background_43 = this.add.sprite(878.6129, 162.336, "lounge", "lounge_background_43_idle_0001");
		lounge_background_43.setOrigin(0, 0);

		// lounge_background_43_cover
		const lounge_background_43_cover = this.add.image(873.7, 157.5678, "lounge", "lounge_background_43_cover_idle_0001");
		lounge_background_43_cover.setOrigin(0, 0);

		// lounge_background_44
		const lounge_background_44 = this.add.sprite(878.585, 229.9012, "lounge", "lounge_background_44_idle_0001");
		lounge_background_44.setOrigin(0, 0);

		// lounge_background_44_cover
		const lounge_background_44_cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_44_cover_idle_0001");
		lounge_background_44_cover.setOrigin(0, 0);

		// lounge_background_45
		const lounge_background_45 = this.add.sprite(884.4, -281.3, "lounge", "lounge_background_45_idle_0001");
		lounge_background_45.setOrigin(0, 0);

		// lounge_background_45_cover
		const lounge_background_45_cover = this.add.image(879.7, 21.5678, "lounge", "lounge_background_45_cover_idle_0001");
		lounge_background_45_cover.setOrigin(0, 0);

		// lounge_background_46
		const lounge_background_46 = this.add.sprite(878.5217, 229.8222, "lounge", "lounge_background_46_idle_0001");
		lounge_background_46.setOrigin(0, 0);

		// lounge_background_46_cover
		const lounge_background_46_cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_46_cover_idle_0001");
		lounge_background_46_cover.setOrigin(0, 0);

		// lounge_background_47
		const lounge_background_47 = this.add.sprite(878.6129, 162.336, "lounge", "lounge_background_47_idle_0001");
		lounge_background_47.setOrigin(0, 0);

		// lounge_background_47_cover
		const lounge_background_47_cover = this.add.image(873.7, 157.5678, "lounge", "lounge_background_47_cover_idle_0001");
		lounge_background_47_cover.setOrigin(0, 0);

		// lounge_background_48
		const lounge_background_48 = this.add.sprite(878.585, 229.9012, "lounge", "lounge_background_48_idle_0001");
		lounge_background_48.setOrigin(0, 0);

		// lounge_background_48_cover
		const lounge_background_48_cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_48_cover_idle_0001");
		lounge_background_48_cover.setOrigin(0, 0);

		// lounge_background_49
		const lounge_background_49 = this.add.sprite(788.4, -281.3, "lounge", "lounge_background_49_idle_0001");
		lounge_background_49.setOrigin(0, 0);

		// lounge_background_49_cover
		const lounge_background_49_cover = this.add.image(783.7, 21.5678, "lounge", "lounge_background_49_cover_idle_0001");
		lounge_background_49_cover.setOrigin(0, 0);

		// lounge_background_50
		const lounge_background_50 = this.add.sprite(782.5217, 229.8222, "lounge", "lounge_background_50_idle_0001");
		lounge_background_50.setOrigin(0, 0);

		// lounge_background_50_cover
		const lounge_background_50_cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_50_cover_idle_0001");
		lounge_background_50_cover.setOrigin(0, 0);

		// lounge_background_51
		const lounge_background_51 = this.add.sprite(782.6129, 162.336, "lounge", "lounge_background_51_idle_0001");
		lounge_background_51.setOrigin(0, 0);

		// lounge_background_51_cover
		const lounge_background_51_cover = this.add.image(777.7, 157.5678, "lounge", "lounge_background_51_cover_idle_0001");
		lounge_background_51_cover.setOrigin(0, 0);

		// lounge_background_52
		const lounge_background_52 = this.add.sprite(782.585, 229.9012, "lounge", "lounge_background_52_idle_0001");
		lounge_background_52.setOrigin(0, 0);

		// lounge_background_52_cover
		const lounge_background_52_cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_52_cover_idle_0001");
		lounge_background_52_cover.setOrigin(0, 0);

		// lounge_background_53
		const lounge_background_53 = this.add.sprite(788.4, -281.3, "lounge", "lounge_background_53_idle_0001");
		lounge_background_53.setOrigin(0, 0);

		// lounge_background_53_cover
		const lounge_background_53_cover = this.add.image(783.7, 21.5678, "lounge", "lounge_background_53_cover_idle_0001");
		lounge_background_53_cover.setOrigin(0, 0);

		// lounge_background_54
		const lounge_background_54 = this.add.sprite(782.5217, 229.8222, "lounge", "lounge_background_54_idle_0001");
		lounge_background_54.setOrigin(0, 0);

		// lounge_background_54_cover
		const lounge_background_54_cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_54_cover_idle_0001");
		lounge_background_54_cover.setOrigin(0, 0);

		// lounge_background_55
		const lounge_background_55 = this.add.sprite(782.6129, 162.336, "lounge", "lounge_background_55_idle_0001");
		lounge_background_55.setOrigin(0, 0);

		// lounge_background_55_cover
		const lounge_background_55_cover = this.add.image(777.7, 157.5678, "lounge", "lounge_background_55_cover_idle_0001");
		lounge_background_55_cover.setOrigin(0, 0);

		// lounge_background_56
		const lounge_background_56 = this.add.sprite(782.585, 229.9012, "lounge", "lounge_background_56_idle_0001");
		lounge_background_56.setOrigin(0, 0);

		// lounge_background_56_cover
		const lounge_background_56_cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_56_cover_idle_0001");
		lounge_background_56_cover.setOrigin(0, 0);

		// lounge_background_57
		const lounge_background_57 = this.add.sprite(690.8, -281.3, "lounge", "lounge_background_57_idle_0001");
		lounge_background_57.setOrigin(0, 0);

		// lounge_background_57_cover
		const lounge_background_57_cover = this.add.image(686.7, 21.5678, "lounge", "lounge_background_57_cover_idle_0001");
		lounge_background_57_cover.setOrigin(0, 0);

		// lounge_background_58
		const lounge_background_58 = this.add.sprite(684.9217, 229.8222, "lounge", "lounge_background_58_idle_0001");
		lounge_background_58.setOrigin(0, 0);

		// lounge_background_58_cover
		const lounge_background_58_cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_58_cover_idle_0001");
		lounge_background_58_cover.setOrigin(0, 0);

		// lounge_background_59
		const lounge_background_59 = this.add.sprite(685.0129, 162.336, "lounge", "lounge_background_59_idle_0001");
		lounge_background_59.setOrigin(0, 0);

		// lounge_background_59_cover
		const lounge_background_59_cover = this.add.image(680.7, 157.5678, "lounge", "lounge_background_59_cover_idle_0001");
		lounge_background_59_cover.setOrigin(0, 0);

		// lounge_background_60
		const lounge_background_60 = this.add.sprite(684.985, 229.9012, "lounge", "lounge_background_60_idle_0001");
		lounge_background_60.setOrigin(0, 0);

		// lounge_background_60_cover
		const lounge_background_60_cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_60_cover_idle_0001");
		lounge_background_60_cover.setOrigin(0, 0);

		// lounge_background_61
		const lounge_background_61 = this.add.sprite(690.8, -281.3, "lounge", "lounge_background_61_idle_0001");
		lounge_background_61.setOrigin(0, 0);

		// lounge_background_61_cover
		const lounge_background_61_cover = this.add.image(686.7, 21.5678, "lounge", "lounge_background_61_cover_idle_0001");
		lounge_background_61_cover.setOrigin(0, 0);

		// lounge_background_62
		const lounge_background_62 = this.add.sprite(684.9217, 229.8222, "lounge", "lounge_background_62_idle_0001");
		lounge_background_62.setOrigin(0, 0);

		// lounge_background_62_cover
		const lounge_background_62_cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_62_cover_idle_0001");
		lounge_background_62_cover.setOrigin(0, 0);

		// lounge_background_63
		const lounge_background_63 = this.add.sprite(685.0129, 162.336, "lounge", "lounge_background_63_idle_0001");
		lounge_background_63.setOrigin(0, 0);

		// lounge_background_63_cover
		const lounge_background_63_cover = this.add.image(680.7, 157.5678, "lounge", "lounge_background_63_cover_idle_0001");
		lounge_background_63_cover.setOrigin(0, 0);

		// lounge_background_64
		const lounge_background_64 = this.add.sprite(684.985, 229.9012, "lounge", "lounge_background_64_idle_0001");
		lounge_background_64.setOrigin(0, 0);

		// lounge_background_64_cover
		const lounge_background_64_cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_64_cover_idle_0001");
		lounge_background_64_cover.setOrigin(0, 0);

		// lounge_background_65
		const lounge_background_65 = this.add.sprite(598.4, -281.7, "lounge", "lounge_background_65_idle_0001");
		lounge_background_65.setOrigin(0, 0);

		// lounge_background_65_cover
		const lounge_background_65_cover = this.add.image(593.7, 21.5678, "lounge", "lounge_background_65_cover_idle_0001");
		lounge_background_65_cover.setOrigin(0, 0);

		// lounge_background_66
		const lounge_background_66 = this.add.sprite(592.5217, 229.4222, "lounge", "lounge_background_66_idle_0001");
		lounge_background_66.setOrigin(0, 0);

		// lounge_background_66_cover
		const lounge_background_66_cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_66_cover_idle_0001");
		lounge_background_66_cover.setOrigin(0, 0);

		// lounge_background_67
		const lounge_background_67 = this.add.sprite(592.6129, 161.936, "lounge", "lounge_background_67_idle_0001");
		lounge_background_67.setOrigin(0, 0);

		// lounge_background_67_cover
		const lounge_background_67_cover = this.add.image(587.7, 157.5678, "lounge", "lounge_background_67_cover_idle_0001");
		lounge_background_67_cover.setOrigin(0, 0);

		// lounge_background_68
		const lounge_background_68 = this.add.sprite(592.585, 229.5012, "lounge", "lounge_background_68_idle_0001");
		lounge_background_68.setOrigin(0, 0);

		// lounge_background_68_cover
		const lounge_background_68_cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_68_cover_idle_0001");
		lounge_background_68_cover.setOrigin(0, 0);

		// lounge_background_69
		const lounge_background_69 = this.add.sprite(598.4, -281.7, "lounge", "lounge_background_69_idle_0001");
		lounge_background_69.setOrigin(0, 0);

		// lounge_background_69_cover
		const lounge_background_69_cover = this.add.image(593.7, 21.5678, "lounge", "lounge_background_69_cover_idle_0001");
		lounge_background_69_cover.setOrigin(0, 0);

		// lounge_background_70
		const lounge_background_70 = this.add.sprite(592.5217, 229.4222, "lounge", "lounge_background_70_idle_0001");
		lounge_background_70.setOrigin(0, 0);

		// lounge_background_70_cover
		const lounge_background_70_cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_70_cover_idle_0001");
		lounge_background_70_cover.setOrigin(0, 0);

		// lounge_background_71
		const lounge_background_71 = this.add.sprite(592.6129, 161.936, "lounge", "lounge_background_71_idle_0001");
		lounge_background_71.setOrigin(0, 0);

		// lounge_background_71_cover
		const lounge_background_71_cover = this.add.image(587.7, 157.5678, "lounge", "lounge_background_71_cover_idle_0001");
		lounge_background_71_cover.setOrigin(0, 0);

		// lounge_background_72
		const lounge_background_72 = this.add.sprite(592.585, 229.5012, "lounge", "lounge_background_72_idle_0001");
		lounge_background_72.setOrigin(0, 0);

		// lounge_background_72_cover
		const lounge_background_72_cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_72_cover_idle_0001");
		lounge_background_72_cover.setOrigin(0, 0);

		// lounge_background_73
		const lounge_background_73 = this.add.sprite(907.1, -76.5, "lounge", "lounge_background_73_idle_0001");
		lounge_background_73.setOrigin(0, 0);

		// lounge_background_73_cover
		const lounge_background_73_cover = this.add.image(902.7, 21.5678, "lounge", "lounge_background_73_cover_idle_0001");
		lounge_background_73_cover.setOrigin(0, 0);

		// lounge_background_74
		const lounge_background_74 = this.add.sprite(902.5265, 319.0995, "lounge", "lounge_background_74_idle_0001");
		lounge_background_74.setOrigin(0, 0);

		// lounge_background_74_cover
		const lounge_background_74_cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_74_cover_idle_0001");
		lounge_background_74_cover.setOrigin(0, 0);

		// lounge_background_75
		const lounge_background_75 = this.add.sprite(902.5973, 266.8876, "lounge", "lounge_background_75_idle_0001");
		lounge_background_75.setOrigin(0, 0);

		// lounge_background_75_cover
		const lounge_background_75_cover = this.add.image(897.7, 262.5678, "lounge", "lounge_background_75_cover_idle_0001");
		lounge_background_75_cover.setOrigin(0, 0);

		// lounge_background_76
		const lounge_background_76 = this.add.sprite(902.5757, 319.1607, "lounge", "lounge_background_76_idle_0001");
		lounge_background_76.setOrigin(0, 0);

		// lounge_background_76_cover
		const lounge_background_76_cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_76_cover_idle_0001");
		lounge_background_76_cover.setOrigin(0, 0);

		// lounge_background_77
		const lounge_background_77 = this.add.sprite(907.1, -76.4, "lounge", "lounge_background_77_idle_0001");
		lounge_background_77.setOrigin(0, 0);

		// lounge_background_77_cover
		const lounge_background_77_cover = this.add.image(902.7, 21.5678, "lounge", "lounge_background_77_cover_idle_0001");
		lounge_background_77_cover.setOrigin(0, 0);

		// lounge_background_78
		const lounge_background_78 = this.add.sprite(902.5265, 319.1995, "lounge", "lounge_background_78_idle_0001");
		lounge_background_78.setOrigin(0, 0);

		// lounge_background_78_cover
		const lounge_background_78_cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_78_cover_idle_0001");
		lounge_background_78_cover.setOrigin(0, 0);

		// lounge_background_79
		const lounge_background_79 = this.add.sprite(902.5973, 266.9876, "lounge", "lounge_background_79_idle_0001");
		lounge_background_79.setOrigin(0, 0);

		// lounge_background_79_cover
		const lounge_background_79_cover = this.add.image(897.7, 262.5678, "lounge", "lounge_background_79_cover_idle_0001");
		lounge_background_79_cover.setOrigin(0, 0);

		// lounge_background_80
		const lounge_background_80 = this.add.sprite(902.5757, 319.2607, "lounge", "lounge_background_80_idle_0001");
		lounge_background_80.setOrigin(0, 0);

		// lounge_background_80_cover
		const lounge_background_80_cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_80_cover_idle_0001");
		lounge_background_80_cover.setOrigin(0, 0);

		// lounge_background_81
		const lounge_background_81 = this.add.sprite(577.3, -76.5, "lounge", "lounge_background_81_idle_0001");
		lounge_background_81.setOrigin(0, 0);

		// lounge_background_81_cover
		const lounge_background_81_cover = this.add.image(572.7, 21.5678, "lounge", "lounge_background_81_cover_idle_0001");
		lounge_background_81_cover.setOrigin(0, 0);

		// lounge_background_82
		const lounge_background_82 = this.add.sprite(572.7265, 319.0995, "lounge", "lounge_background_82_idle_0001");
		lounge_background_82.setOrigin(0, 0);

		// lounge_background_82_cover
		const lounge_background_82_cover = this.add.image(568.7, 314.5678, "lounge", "lounge_background_82_cover_idle_0001");
		lounge_background_82_cover.setOrigin(0, 0);

		// lounge_background_83
		const lounge_background_83 = this.add.sprite(572.7973, 266.8876, "lounge", "lounge_background_83_idle_0001");
		lounge_background_83.setOrigin(0, 0);

		// lounge_background_83_cover
		const lounge_background_83_cover = this.add.image(568.7, 262.5678, "lounge", "lounge_background_83_cover_idle_0001");
		lounge_background_83_cover.setOrigin(0, 0);

		// lounge_background_84
		const lounge_background_84 = this.add.sprite(572.7757, 319.1607, "lounge", "lounge_background_84_idle_0001");
		lounge_background_84.setOrigin(0, 0);

		// lounge_background_84_cover
		const lounge_background_84_cover = this.add.image(568.7, 314.5678, "lounge", "lounge_background_84_cover_idle_0001");
		lounge_background_84_cover.setOrigin(0, 0);

		// lounge_background_85
		const lounge_background_85 = this.add.sprite(577.1, -76.4, "lounge", "lounge_background_85_idle_0001");
		lounge_background_85.setOrigin(0, 0);

		// lounge_background_85_cover
		const lounge_background_85_cover = this.add.image(572.7, 21.5678, "lounge", "lounge_background_85_cover_idle_0001");
		lounge_background_85_cover.setOrigin(0, 0);

		// lounge_background_86
		const lounge_background_86 = this.add.sprite(572.5265, 319.1995, "lounge", "lounge_background_86_idle_0001");
		lounge_background_86.setOrigin(0, 0);

		// lounge_background_86_cover
		const lounge_background_86_cover = this.add.image(567.7, 314.5678, "lounge", "lounge_background_86_cover_idle_0001");
		lounge_background_86_cover.setOrigin(0, 0);

		// lounge_background_87
		const lounge_background_87 = this.add.sprite(572.5973, 266.9876, "lounge", "lounge_background_87_idle_0001");
		lounge_background_87.setOrigin(0, 0);

		// lounge_background_87_cover
		const lounge_background_87_cover = this.add.image(567.7, 262.5678, "lounge", "lounge_background_87_cover_idle_0001");
		lounge_background_87_cover.setOrigin(0, 0);

		// lounge_background_88
		const lounge_background_88 = this.add.sprite(572.5757, 319.2607, "lounge", "lounge_background_88_idle_0001");
		lounge_background_88.setOrigin(0, 0);

		// lounge_background_88_cover
		const lounge_background_88_cover = this.add.image(567.7, 314.5678, "lounge", "lounge_background_88_cover_idle_0001");
		lounge_background_88_cover.setOrigin(0, 0);

		// lounge_background_89
		const lounge_background_89 = this.add.sprite(715.5, -49.8, "lounge", "lounge_background_89_idle_0001");
		lounge_background_89.setOrigin(0, 0);

		// lounge_background_89_cover
		const lounge_background_89_cover = this.add.image(710.7, 21.5678, "lounge", "lounge_background_89_cover_idle_0001");
		lounge_background_89_cover.setOrigin(0, 0);

		// lounge_background_90
		const lounge_background_90 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_90_idle_0001");
		lounge_background_90.setOrigin(0, 0);

		// lounge_background_90_cover
		const lounge_background_90_cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_90_cover_idle_0001");
		lounge_background_90_cover.setOrigin(0, 0);

		// lounge_background_91
		const lounge_background_91 = this.add.sprite(675.64, 102.5016, "lounge", "lounge_background_91_idle_0001");
		lounge_background_91.setOrigin(0, 0);

		// lounge_background_91_cover
		const lounge_background_91_cover = this.add.image(670.7, 97.5678, "lounge", "lounge_background_91_cover_idle_0001");
		lounge_background_91_cover.setOrigin(0, 0);

		// lounge_background_92
		const lounge_background_92 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_92_idle_0001");
		lounge_background_92.setOrigin(0, 0);

		// lounge_background_92_cover
		const lounge_background_92_cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_92_cover_idle_0001");
		lounge_background_92_cover.setOrigin(0, 0);

		// lounge_background_93
		const lounge_background_93 = this.add.sprite(715.5, -49.8, "lounge", "lounge_background_93_idle_0001");
		lounge_background_93.setOrigin(0, 0);

		// lounge_background_93_cover
		const lounge_background_93_cover = this.add.image(710.7, 21.5678, "lounge", "lounge_background_93_cover_idle_0001");
		lounge_background_93_cover.setOrigin(0, 0);

		// lounge_background_94
		const lounge_background_94 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_94_idle_0001");
		lounge_background_94.setOrigin(0, 0);

		// lounge_background_94_cover
		const lounge_background_94_cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_94_cover_idle_0001");
		lounge_background_94_cover.setOrigin(0, 0);

		// lounge_background_95
		const lounge_background_95 = this.add.sprite(675.64, 102.5016, "lounge", "lounge_background_95_idle_0001");
		lounge_background_95.setOrigin(0, 0);

		// lounge_background_95_cover
		const lounge_background_95_cover = this.add.image(670.7, 97.5678, "lounge", "lounge_background_95_cover_idle_0001");
		lounge_background_95_cover.setOrigin(0, 0);

		// lounge_background_96
		const lounge_background_96 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_96_idle_0001");
		lounge_background_96.setOrigin(0, 0);

		// lounge_background_96_cover
		const lounge_background_96_cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_96_cover_idle_0001");
		lounge_background_96_cover.setOrigin(0, 0);

		// lounge_background_97
		const lounge_background_97 = this.add.sprite(687.4449, 264.6956, "lounge", "lounge_background_97_idle_0001");
		lounge_background_97.setOrigin(0, 0);

		// lounge_background_97_cover
		const lounge_background_97_cover = this.add.image(682.7, 260.5678, "lounge", "lounge_background_97_cover_idle_0001");
		lounge_background_97_cover.setOrigin(0, 0);

		// lounge_background_98
		const lounge_background_98 = this.add.sprite(586.8, 117.7, "lounge", "lounge_background_98_idle_0001");
		lounge_background_98.setOrigin(0, 0);

		// lounge_background_98_cover
		const lounge_background_98_cover = this.add.image(582.7, 113.5678, "lounge", "lounge_background_98_cover_idle_0001");
		lounge_background_98_cover.setOrigin(0, 0);

		// lounge_background_99
		const lounge_background_99 = this.add.sprite(598.5, 117.7, "lounge", "lounge_background_99_idle_0001");
		lounge_background_99.setOrigin(0, 0);

		// lounge_background_99_cover
		const lounge_background_99_cover = this.add.image(593.7, 113.5678, "lounge", "lounge_background_99_cover_idle_0001");
		lounge_background_99_cover.setOrigin(0, 0);

		// lounge_background_100
		const lounge_background_100 = this.add.sprite(610.3, 117.7, "lounge", "lounge_background_100_idle_0001");
		lounge_background_100.setOrigin(0, 0);

		// lounge_background_100_cover
		const lounge_background_100_cover = this.add.image(605.7, 113.5678, "lounge", "lounge_background_100_cover_idle_0001");
		lounge_background_100_cover.setOrigin(0, 0);

		// lounge_background_101
		const lounge_background_101 = this.add.sprite(913.9, 117.7, "lounge", "lounge_background_101_idle_0001");
		lounge_background_101.setOrigin(0, 0);

		// lounge_background_101_cover
		const lounge_background_101_cover = this.add.image(909.7, 113.5678, "lounge", "lounge_background_101_cover_idle_0001");
		lounge_background_101_cover.setOrigin(0, 0);

		// lounge_background_102
		const lounge_background_102 = this.add.sprite(925.6, 117.7, "lounge", "lounge_background_102_idle_0001");
		lounge_background_102.setOrigin(0, 0);

		// lounge_background_102_cover
		const lounge_background_102_cover = this.add.image(920.7, 113.5678, "lounge", "lounge_background_102_cover_idle_0001");
		lounge_background_102_cover.setOrigin(0, 0);

		// lounge_background_103
		const lounge_background_103 = this.add.sprite(937.4, 117.7, "lounge", "lounge_background_103_idle_0001");
		lounge_background_103.setOrigin(0, 0);

		// lounge_background_103_cover
		const lounge_background_103_cover = this.add.image(932.7, 113.5678, "lounge", "lounge_background_103_cover_idle_0001");
		lounge_background_103_cover.setOrigin(0, 0);

		// lounge_background_104
		const lounge_background_104 = this.add.sprite(1210.731, 87.631, "lounge", "lounge_background_104_idle_0001");
		lounge_background_104.setOrigin(0, 0);

		// lounge_background_104_cover
		const lounge_background_104_cover = this.add.image(1206.7, 83.5678, "lounge", "lounge_background_104_cover_idle_0001");
		lounge_background_104_cover.setOrigin(0, 0);

		// lounge_background_105
		const lounge_background_105 = this.add.sprite(1196.8838, 32.5755, "lounge", "lounge_background_105_idle_0001");
		lounge_background_105.setOrigin(0, 0);

		// lounge_background_105_cover
		const lounge_background_105_cover = this.add.image(1192.7, 28.5678, "lounge", "lounge_background_105_cover_idle_0001");
		lounge_background_105_cover.setOrigin(0, 0);

		// lounge_background_106
		const lounge_background_106 = this.add.sprite(293.931, 87.631, "lounge", "lounge_background_106_idle_0001");
		lounge_background_106.setOrigin(0, 0);

		// lounge_background_106_cover
		const lounge_background_106_cover = this.add.image(289.7, 83.5678, "lounge", "lounge_background_106_cover_idle_0001");
		lounge_background_106_cover.setOrigin(0, 0);

		// lounge_background_107
		const lounge_background_107 = this.add.sprite(286.0838, 32.5755, "lounge", "lounge_background_107_idle_0001");
		lounge_background_107.setOrigin(0, 0);

		// lounge_background_107_cover
		const lounge_background_107_cover = this.add.image(281.7, 28.5678, "lounge", "lounge_background_107_cover_idle_0001");
		lounge_background_107_cover.setOrigin(0, 0);

		// lounge_background_159
		const lounge_background_159 = this.add.image(519, 394.4, "lounge", "Shape_158");
		lounge_background_159.setOrigin(0, 0);
		lounge_background_159.alpha = 0.001;

		// lounge_background_159_down_over_up
		const lounge_background_159_down_over_up = this.add.image(519, 394.4, "lounge", "Shape_158");
		lounge_background_159_down_over_up.setOrigin(0, 0);

		// lounge_background_159_2
		const lounge_background_159_2 = this.add.image(1015.9, 394.4, "lounge", "Shape_158");
		lounge_background_159_2.setOrigin(0, 0);
		lounge_background_159_2.scaleY = -1;
		lounge_background_159_2.angle = 180;
		lounge_background_159_2.alpha = 0.001;

		// lounge_background_159_2_down_over_up
		const lounge_background_159_2_down_over_up = this.add.image(1015.9, 394.4, "lounge", "Shape_158");
		lounge_background_159_2_down_over_up.setOrigin(0, 0);
		lounge_background_159_2_down_over_up.scaleY = -1;
		lounge_background_159_2_down_over_up.angle = 180;

		// lounge_chair1_341
		const lounge_chair1_341 = this.add.image(105.8631, 699.2163, "lounge", "Shape_341");
		lounge_chair1_341.setOrigin(0, 0);
		lounge_chair1_341.scaleX = 1.1215;
		lounge_chair1_341.scaleY = 1.1215;

		// lounge_chair_button
		const lounge_chair_button = this.add.image(122.1249, 738.2447, "lounge", "Shape_342");
		lounge_chair_button.setOrigin(0, 0);
		lounge_chair_button.scaleX = 1.1215;
		lounge_chair_button.scaleY = 1.1215;
		lounge_chair_button.alpha = 0.001;

		// lounge_chair3_345
		const lounge_chair3_345 = this.add.image(292.5, 644.8, "lounge", "Shape_345");
		lounge_chair3_345.setOrigin(0, 0);

		// lounge_chair_button_2
		const lounge_chair_button_2 = this.add.image(290.9, 691.3, "lounge", "Shape_346");
		lounge_chair_button_2.setOrigin(0, 0);
		lounge_chair_button_2.alpha = 0.001;

		// lounge_chair4_349
		const lounge_chair4_349 = this.add.image(366.7, 817.6, "lounge", "Shape_349");
		lounge_chair4_349.setOrigin(0, 0);

		// lounge_chair_button_3
		const lounge_chair_button_3 = this.add.image(362.8, 816.4, "lounge", "Shape_350");
		lounge_chair_button_3.setOrigin(0, 0);
		lounge_chair_button_3.alpha = 0.001;

		// lounge_chair2_353
		const lounge_chair2_353 = this.add.image(237.2, 845.2, "lounge", "Shape_353");
		lounge_chair2_353.setOrigin(0, 0);
		lounge_chair2_353.scaleY = -1;
		lounge_chair2_353.angle = 180;

		// lounge_chair_button_4
		const lounge_chair_button_4 = this.add.image(235.9, 846.5, "lounge", "Shape_354");
		lounge_chair_button_4.setOrigin(0, 0);
		lounge_chair_button_4.scaleY = -1;
		lounge_chair_button_4.angle = 180;
		lounge_chair_button_4.alpha = 0.001;

		// lounge_375
		const lounge_375 = this.add.image(168.4, 699.8, "lounge", "DefineSprite_375");
		lounge_375.setOrigin(0, 0);

		// lounge_377
		const lounge_377 = this.add.image(209.3, 836.6, "lounge", "DefineSprite_377");
		lounge_377.setOrigin(0, 0);
		lounge_377.scaleX = 1.0096;
		lounge_377.scaleY = -1.0019;
		lounge_377.angle = 180;

		// lounge_379
		const lounge_379 = this.add.image(412.5, 787.7, "lounge", "DefineSprite_379");
		lounge_379.setOrigin(0, 0);

		// lounge_385
		const lounge_385 = this.add.image(255.6, 153.9, "lounge", "DefineSprite_385");
		lounge_385.setOrigin(0, 0);

		// lounge_screen_button_up
		const lounge_screen_button_up = this.add.sprite(195.5, 349.9, "lounge", "DefineSprite_388/DefineSprite_388_0001");
		lounge_screen_button_up.setOrigin(0, 0);

		// lounge_screen_button_down_over
		const lounge_screen_button_down_over = this.add.image(195.5, 349.9, "lounge", "Shape_390");
		lounge_screen_button_down_over.setOrigin(0, 0);
		lounge_screen_button_down_over.visible = false;

		// lounge_screen_button_down_over_2
		const lounge_screen_button_down_over_2 = this.add.image(155.9, 353.7, "lounge", "Shape_391");
		lounge_screen_button_down_over_2.setOrigin(0, 0);
		lounge_screen_button_down_over_2.visible = false;

		// lounge_screen_button_up_2
		const lounge_screen_button_up_2 = this.add.image(155.9, 353.7, "lounge", "Shape_389");
		lounge_screen_button_up_2.setOrigin(0, 0);

		// lounge_bits_bolts_machine
		const lounge_bits_bolts_machine = this.add.sprite(119.7, 246.1, "lounge", "DefineSprite_428/DefineSprite_428_0001");
		lounge_bits_bolts_machine.setOrigin(0, 0);

		// lounge_screen_button
		const lounge_screen_button = this.add.zone(220.95, 390.8, 130.1, 79.4);

		// lounge_vending_machine
		const lounge_vending_machine = this.add.sprite(7, 381.4, "lounge", "DefineSprite_438/DefineSprite_438_0001");
		lounge_vending_machine.setOrigin(0, 0);

		// lounge_442
		const lounge_442 = this.add.image(64.8153, 613.683, "lounge", "DefineSprite_442");
		lounge_442.setOrigin(0, 0);
		lounge_442.scaleX = 1.0002;
		lounge_442.scaleY = -1.0026;
		lounge_442.angle = 180;
		lounge_442.setTint(0xd0d0d0);

		// lounge_448
		const lounge_448 = this.add.image(285, 471.5, "lounge", "DefineSprite_448");
		lounge_448.setOrigin(0, 0);

		// lounge_screen_button_2_up
		const lounge_screen_button_2_up = this.add.sprite(1152.5851, 230.3724, "lounge", "DefineSprite_451/DefineSprite_451_0001");
		lounge_screen_button_2_up.setOrigin(0, 0);
		lounge_screen_button_2_up.scaleX = 0.9881;
		lounge_screen_button_2_up.scaleY = 0.988;
		lounge_screen_button_2_up.angle = 24.6067;

		// lounge_screen_button_2_down_over
		const lounge_screen_button_2_down_over = this.add.image(1144.2, 236.9, "lounge", "Shape_453");
		lounge_screen_button_2_down_over.setOrigin(0, 0);
		lounge_screen_button_2_down_over.visible = false;

		// lounge_screen_button_2_down_over_2
		const lounge_screen_button_2_down_over_2 = this.add.image(1248.2, 225.2, "lounge", "Shape_454");
		lounge_screen_button_2_down_over_2.setOrigin(0, 0);
		lounge_screen_button_2_down_over_2.visible = false;

		// lounge_screen_button_2_up_2
		const lounge_screen_button_2_up_2 = this.add.image(1248.2, 225.2, "lounge", "Shape_452");
		lounge_screen_button_2_up_2.setOrigin(0, 0);

		// lounge_thin_ice_machine
		const lounge_thin_ice_machine = this.add.sprite(1063.8, 140.4, "lounge", "DefineSprite_467/DefineSprite_467_0001");
		lounge_thin_ice_machine.setOrigin(0, 0);

		// lounge_screen_button_2
		const lounge_screen_button_2 = this.add.zone(1201.75, 266.75, 115.9, 83.1);

		// lounge_screen_button_3_up
		const lounge_screen_button_3_up = this.add.sprite(1194.9, 318.6, "lounge", "DefineSprite_471/DefineSprite_471_0001");
		lounge_screen_button_3_up.setOrigin(0, 0);

		// lounge_screen_button_3_down_over
		const lounge_screen_button_3_down_over = this.add.image(1194.9, 318.6, "lounge", "DefineSprite_470");
		lounge_screen_button_3_down_over.setOrigin(0, 0);
		lounge_screen_button_3_down_over.visible = false;

		// lounge_screen_button_3_up_2
		const lounge_screen_button_3_up_2 = this.add.image(1341, 367.9, "lounge", "Shape_472");
		lounge_screen_button_3_up_2.setOrigin(0, 0);

		// lounge_screen_button_3_down_over_2
		const lounge_screen_button_3_down_over_2 = this.add.image(1341, 367.9, "lounge", "Shape_473");
		lounge_screen_button_3_down_over_2.setOrigin(0, 0);
		lounge_screen_button_3_down_over_2.visible = false;

		// lounge_astro_machine
		const lounge_astro_machine = this.add.sprite(1159.4, 272.6, "lounge", "DefineSprite_484/DefineSprite_484_0001");
		lounge_astro_machine.setOrigin(0, 0);

		// lounge_screen_button_3
		const lounge_screen_button_3 = this.add.zone(1277.75, 371.7, 146.7, 81.2);

		// lounge_486
		const lounge_486 = this.add.image(1159.7, 445.6, "lounge", "DefineSprite_486");
		lounge_486.setOrigin(0, 0);

		// lounge_493
		const lounge_493 = this.add.image(1286.8, 533.3, "lounge", "DefineSprite_493");
		lounge_493.setOrigin(0, 0);

		// lounge_495
		const lounge_495 = this.add.image(1073, 362.2, "lounge", "DefineSprite_495");
		lounge_495.setOrigin(0, 0);

		// lounge_chair5_349
		const lounge_chair5_349 = this.add.image(1159.4, 820.9, "lounge", "Shape_349");
		lounge_chair5_349.setOrigin(0, 0);
		lounge_chair5_349.scaleY = -1;
		lounge_chair5_349.angle = 180;

		// lounge_chair_button_5
		const lounge_chair_button_5 = this.add.image(1163.3, 819.7, "lounge", "Shape_350");
		lounge_chair_button_5.setOrigin(0, 0);
		lounge_chair_button_5.scaleY = -1;
		lounge_chair_button_5.angle = 180;
		lounge_chair_button_5.alpha = 0.001;

		// lounge_379_2
		const lounge_379_2 = this.add.image(1113.6, 791, "lounge", "DefineSprite_379");
		lounge_379_2.setOrigin(0, 0);
		lounge_379_2.scaleX = 1.0022;
		lounge_379_2.scaleY = -1.0016;
		lounge_379_2.angle = 180;

		// lounge_chair8_341
		const lounge_chair8_341 = this.add.image(1411.3369, 706.9163, "lounge", "Shape_341");
		lounge_chair8_341.setOrigin(0, 0);
		lounge_chair8_341.scaleX = 1.1215;
		lounge_chair8_341.scaleY = -1.1215;
		lounge_chair8_341.angle = 180;

		// lounge_chair_button_6
		const lounge_chair_button_6 = this.add.image(1395.0751, 745.9447, "lounge", "Shape_342");
		lounge_chair_button_6.setOrigin(0, 0);
		lounge_chair_button_6.scaleX = 1.1215;
		lounge_chair_button_6.scaleY = -1.1215;
		lounge_chair_button_6.angle = 180;
		lounge_chair_button_6.alpha = 0.001;

		// lounge_chair6_345
		const lounge_chair6_345 = this.add.image(1230.3, 654.7, "lounge", "Shape_345");
		lounge_chair6_345.setOrigin(0, 0);
		lounge_chair6_345.scaleY = -1;
		lounge_chair6_345.angle = 180;

		// lounge_chair_button_7
		const lounge_chair_button_7 = this.add.image(1231.9, 701.2, "lounge", "Shape_346");
		lounge_chair_button_7.setOrigin(0, 0);
		lounge_chair_button_7.scaleY = -1;
		lounge_chair_button_7.angle = 180;
		lounge_chair_button_7.alpha = 0.001;

		// lounge_501
		const lounge_501 = this.add.image(1355, 712.6, "lounge", "DefineSprite_501");
		lounge_501.setOrigin(0, 0);
		lounge_501.scaleX = 1.0019;
		lounge_501.scaleY = -1.0051;
		lounge_501.angle = 180;

		// lounge_chair7_353
		const lounge_chair7_353 = this.add.image(1286.2, 837.9, "lounge", "Shape_353");
		lounge_chair7_353.setOrigin(0, 0);

		// lounge_chair_button_8
		const lounge_chair_button_8 = this.add.image(1287.5, 839.2, "lounge", "Shape_354");
		lounge_chair_button_8.setOrigin(0, 0);
		lounge_chair_button_8.alpha = 0.001;

		// lounge_377_2
		const lounge_377_2 = this.add.image(1314.1, 829.3, "lounge", "DefineSprite_377");
		lounge_377_2.setOrigin(0, 0);

		// lounge_503
		const lounge_503 = this.add.image(737.4, 450.8, "lounge", "DefineSprite_503");
		lounge_503.setOrigin(0, 0);

		// lounge_503_2
		const lounge_503_2 = this.add.image(685.0178, 450.8, "lounge", "DefineSprite_503");
		lounge_503_2.setOrigin(0, 0);
		lounge_503_2.scaleY = 1.0139;

		// lounge_503_3
		const lounge_503_3 = this.add.image(635.2861, 450.8, "lounge", "DefineSprite_503");
		lounge_503_3.setOrigin(0, 0);
		lounge_503_3.scaleY = 1.0139;

		// lounge_503_4
		const lounge_503_4 = this.add.image(587.5292, 450.8, "lounge", "DefineSprite_503");
		lounge_503_4.setOrigin(0, 0);
		lounge_503_4.scaleY = 1.0139;

		// lounge_503_5
		const lounge_503_5 = this.add.image(799.3, 450.8, "lounge", "DefineSprite_503");
		lounge_503_5.setOrigin(0, 0);
		lounge_503_5.scaleY = -1.0139;
		lounge_503_5.angle = 180;

		// lounge_503_6
		const lounge_503_6 = this.add.image(851.9822, 450.8, "lounge", "DefineSprite_503");
		lounge_503_6.setOrigin(0, 0);
		lounge_503_6.scaleY = -1.0139;
		lounge_503_6.angle = 180;

		// lounge_503_7
		const lounge_503_7 = this.add.image(901.7139, 450.8, "lounge", "DefineSprite_503");
		lounge_503_7.setOrigin(0, 0);
		lounge_503_7.scaleY = -1.0139;
		lounge_503_7.angle = 180;

		// lounge_503_8
		const lounge_503_8 = this.add.image(949.4708, 450.8, "lounge", "DefineSprite_503");
		lounge_503_8.setOrigin(0, 0);
		lounge_503_8.scaleY = -1.0139;
		lounge_503_8.angle = 180;

		// lounge_505
		const lounge_505 = this.add.image(909.9, 365.7, "lounge", "DefineSprite_505");
		lounge_505.setOrigin(0, 0);
		lounge_505.scaleX = 1.0333;
		lounge_505.scaleY = -1.0085;
		lounge_505.angle = 180;

		// lounge_505_2
		const lounge_505_2 = this.add.image(926.2, 390.3, "lounge", "DefineSprite_505");
		lounge_505_2.setOrigin(0, 0);
		lounge_505_2.scaleX = 1.0333;
		lounge_505_2.scaleY = -1.0085;
		lounge_505_2.angle = 180;

		// lounge_505_3
		const lounge_505_3 = this.add.image(625.7, 365.7, "lounge", "DefineSprite_505");
		lounge_505_3.setOrigin(0, 0);
		lounge_505_3.scaleX = 1.0333;
		lounge_505_3.scaleY = 1.0085;

		// lounge_505_4
		const lounge_505_4 = this.add.image(609.4, 390.3, "lounge", "DefineSprite_505");
		lounge_505_4.setOrigin(0, 0);
		lounge_505_4.scaleX = 1.0333;
		lounge_505_4.scaleY = 1.0085;

		// lounge_507
		const lounge_507 = this.add.image(575.5, 361.4, "lounge", "DefineSprite_507");
		lounge_507.setOrigin(0, 0);

		// lounge_507_2
		const lounge_507_2 = this.add.image(961.4, 361.4, "lounge", "DefineSprite_507");
		lounge_507_2.setOrigin(0, 0);
		lounge_507_2.scaleX = 1.0036;
		lounge_507_2.scaleY = -1.0052;
		lounge_507_2.angle = 180;

		// lounge_foreground
		const lounge_foreground = this.add.sprite(325.8, -69.1, "lounge", "DefineSprite_676/DefineSprite_676_0001");
		lounge_foreground.setOrigin(0, 0);

		// lounge_dance_trigger
		const lounge_dance_trigger = this.add.image(1293.7, 605.1, "lounge", "DefineSprite_678");
		lounge_dance_trigger.setOrigin(0, 0);
		lounge_dance_trigger.visible = false;

		// lounge_bits_trigger
		const lounge_bits_trigger = this.add.image(216.4, 421.6, "lounge", "DefineSprite_680");
		lounge_bits_trigger.setOrigin(0, 0);
		lounge_bits_trigger.visible = false;

		// lounge_astro_trigger
		const lounge_astro_trigger = this.add.image(1153.7, 388, "lounge", "DefineSprite_682");
		lounge_astro_trigger.setOrigin(0, 0);
		lounge_astro_trigger.visible = false;

		// lounge_thin_ice_trigger
		const lounge_thin_ice_trigger = this.add.image(1060, 318.5, "lounge", "DefineSprite_684");
		lounge_thin_ice_trigger.setOrigin(0, 0);
		lounge_thin_ice_trigger.visible = false;

		// lounge_block
		const lounge_block = this.add.image(-3.3, 0, "lounge", "DefineSprite_687");
		lounge_block.setOrigin(0, 0);
		lounge_block.visible = false;

		// lounge_snowball_block
		const lounge_snowball_block = this.add.image(539.6, 149, "lounge", "DefineSprite_689");
		lounge_snowball_block.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_2_idle",
			"phaserAnimationKey": "lounge_background_2_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_2_idle_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_3_idle",
			"phaserAnimationKey": "lounge_background_3_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_3_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_4_idle",
			"phaserAnimationKey": "lounge_background_4_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_4_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_5_idle",
			"phaserAnimationKey": "lounge_background_5_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_5_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_6_idle",
			"phaserAnimationKey": "lounge_background_6_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_6_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_7_idle",
			"phaserAnimationKey": "lounge_background_7_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_7_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_8_idle",
			"phaserAnimationKey": "lounge_background_8_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_8_idle_",
			"frames": Array.from({ length: 194 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_9_idle",
			"phaserAnimationKey": "lounge_background_9_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_9_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_10_idle",
			"phaserAnimationKey": "lounge_background_10_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_10_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_11_idle",
			"phaserAnimationKey": "lounge_background_11_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_11_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_12_idle",
			"phaserAnimationKey": "lounge_background_12_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_12_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_13_idle",
			"phaserAnimationKey": "lounge_background_13_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_13_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_14_idle",
			"phaserAnimationKey": "lounge_background_14_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_14_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_15_idle",
			"phaserAnimationKey": "lounge_background_15_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_15_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_16_idle",
			"phaserAnimationKey": "lounge_background_16_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_16_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_17_idle",
			"phaserAnimationKey": "lounge_background_17_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_17_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_18_idle",
			"phaserAnimationKey": "lounge_background_18_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_18_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_19_idle",
			"phaserAnimationKey": "lounge_background_19_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_19_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_20_idle",
			"phaserAnimationKey": "lounge_background_20_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_20_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_21_idle",
			"phaserAnimationKey": "lounge_background_21_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_21_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_22_idle",
			"phaserAnimationKey": "lounge_background_22_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_22_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_23_idle",
			"phaserAnimationKey": "lounge_background_23_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_23_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_24_idle",
			"phaserAnimationKey": "lounge_background_24_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_24_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_25_idle",
			"phaserAnimationKey": "lounge_background_25_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_25_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_26_idle",
			"phaserAnimationKey": "lounge_background_26_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_26_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_27_idle",
			"phaserAnimationKey": "lounge_background_27_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_27_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_28_idle",
			"phaserAnimationKey": "lounge_background_28_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_28_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_29_idle",
			"phaserAnimationKey": "lounge_background_29_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_29_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_30_idle",
			"phaserAnimationKey": "lounge_background_30_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_30_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_31_idle",
			"phaserAnimationKey": "lounge_background_31_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_31_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_32_idle",
			"phaserAnimationKey": "lounge_background_32_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_32_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_33_idle",
			"phaserAnimationKey": "lounge_background_33_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_33_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_34_idle",
			"phaserAnimationKey": "lounge_background_34_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_34_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_35_idle",
			"phaserAnimationKey": "lounge_background_35_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_35_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_36_idle",
			"phaserAnimationKey": "lounge_background_36_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_36_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_37_idle",
			"phaserAnimationKey": "lounge_background_37_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_37_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_38_idle",
			"phaserAnimationKey": "lounge_background_38_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_38_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_39_idle",
			"phaserAnimationKey": "lounge_background_39_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_39_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_40_idle",
			"phaserAnimationKey": "lounge_background_40_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_40_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_41_idle",
			"phaserAnimationKey": "lounge_background_41_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_41_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_42_idle",
			"phaserAnimationKey": "lounge_background_42_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_42_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_43_idle",
			"phaserAnimationKey": "lounge_background_43_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_43_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_44_idle",
			"phaserAnimationKey": "lounge_background_44_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_44_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_45_idle",
			"phaserAnimationKey": "lounge_background_45_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_45_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_46_idle",
			"phaserAnimationKey": "lounge_background_46_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_46_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_47_idle",
			"phaserAnimationKey": "lounge_background_47_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_47_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_48_idle",
			"phaserAnimationKey": "lounge_background_48_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_48_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_49_idle",
			"phaserAnimationKey": "lounge_background_49_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_49_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_50_idle",
			"phaserAnimationKey": "lounge_background_50_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_50_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_51_idle",
			"phaserAnimationKey": "lounge_background_51_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_51_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_52_idle",
			"phaserAnimationKey": "lounge_background_52_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_52_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_53_idle",
			"phaserAnimationKey": "lounge_background_53_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_53_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_54_idle",
			"phaserAnimationKey": "lounge_background_54_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_54_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_55_idle",
			"phaserAnimationKey": "lounge_background_55_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_55_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_56_idle",
			"phaserAnimationKey": "lounge_background_56_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_56_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_57_idle",
			"phaserAnimationKey": "lounge_background_57_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_57_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_58_idle",
			"phaserAnimationKey": "lounge_background_58_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_58_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_59_idle",
			"phaserAnimationKey": "lounge_background_59_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_59_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_60_idle",
			"phaserAnimationKey": "lounge_background_60_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_60_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_61_idle",
			"phaserAnimationKey": "lounge_background_61_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_61_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_62_idle",
			"phaserAnimationKey": "lounge_background_62_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_62_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_63_idle",
			"phaserAnimationKey": "lounge_background_63_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_63_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_64_idle",
			"phaserAnimationKey": "lounge_background_64_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_64_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_65_idle",
			"phaserAnimationKey": "lounge_background_65_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_65_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_66_idle",
			"phaserAnimationKey": "lounge_background_66_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_66_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_67_idle",
			"phaserAnimationKey": "lounge_background_67_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_67_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_68_idle",
			"phaserAnimationKey": "lounge_background_68_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_68_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_69_idle",
			"phaserAnimationKey": "lounge_background_69_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_69_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_70_idle",
			"phaserAnimationKey": "lounge_background_70_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_70_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_71_idle",
			"phaserAnimationKey": "lounge_background_71_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_71_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_72_idle",
			"phaserAnimationKey": "lounge_background_72_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_72_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_73_idle",
			"phaserAnimationKey": "lounge_background_73_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_73_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_74_idle",
			"phaserAnimationKey": "lounge_background_74_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_74_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_75_idle",
			"phaserAnimationKey": "lounge_background_75_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_75_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_76_idle",
			"phaserAnimationKey": "lounge_background_76_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_76_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_77_idle",
			"phaserAnimationKey": "lounge_background_77_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_77_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_78_idle",
			"phaserAnimationKey": "lounge_background_78_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_78_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_79_idle",
			"phaserAnimationKey": "lounge_background_79_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_79_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_80_idle",
			"phaserAnimationKey": "lounge_background_80_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_80_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_81_idle",
			"phaserAnimationKey": "lounge_background_81_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_81_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_82_idle",
			"phaserAnimationKey": "lounge_background_82_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_82_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_83_idle",
			"phaserAnimationKey": "lounge_background_83_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_83_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_84_idle",
			"phaserAnimationKey": "lounge_background_84_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_84_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_85_idle",
			"phaserAnimationKey": "lounge_background_85_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_85_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_86_idle",
			"phaserAnimationKey": "lounge_background_86_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_86_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_87_idle",
			"phaserAnimationKey": "lounge_background_87_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_87_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_88_idle",
			"phaserAnimationKey": "lounge_background_88_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_88_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_89_idle",
			"phaserAnimationKey": "lounge_background_89_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_89_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_90_idle",
			"phaserAnimationKey": "lounge_background_90_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_90_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_91_idle",
			"phaserAnimationKey": "lounge_background_91_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_91_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_92_idle",
			"phaserAnimationKey": "lounge_background_92_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_92_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_93_idle",
			"phaserAnimationKey": "lounge_background_93_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_93_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_94_idle",
			"phaserAnimationKey": "lounge_background_94_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_94_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_95_idle",
			"phaserAnimationKey": "lounge_background_95_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_95_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_96_idle",
			"phaserAnimationKey": "lounge_background_96_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_96_idle_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_97_idle",
			"phaserAnimationKey": "lounge_background_97_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_97_idle_",
			"frames": Array.from({ length: 8 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_98_idle",
			"phaserAnimationKey": "lounge_background_98_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_98_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_99_idle",
			"phaserAnimationKey": "lounge_background_99_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_99_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_100_idle",
			"phaserAnimationKey": "lounge_background_100_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_100_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_101_idle",
			"phaserAnimationKey": "lounge_background_101_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_101_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_102_idle",
			"phaserAnimationKey": "lounge_background_102_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_102_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_103_idle",
			"phaserAnimationKey": "lounge_background_103_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_103_idle_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_104_idle",
			"phaserAnimationKey": "lounge_background_104_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_104_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_105_idle",
			"phaserAnimationKey": "lounge_background_105_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_105_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_106_idle",
			"phaserAnimationKey": "lounge_background_106_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_106_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_background_107_idle",
			"phaserAnimationKey": "lounge_background_107_idle_play",
			"textureKey": "lounge",
			"framePrefix": "lounge_background_107_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_screen_button_up_animation",
			"phaserAnimationKey": "lounge_screen_button_up_animation_play",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_388/DefineSprite_388_",
			"frames": Array.from({ length: 17 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_screen_button_2_up_animation",
			"phaserAnimationKey": "lounge_screen_button_2_up_animation_play",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_451/DefineSprite_451_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lounge_screen_button_3_up_animation",
			"phaserAnimationKey": "lounge_screen_button_3_up_animation_play",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_471/DefineSprite_471_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		lounge_background_2.play("lounge_background_2_idle_play");
		lounge_background_3.play("lounge_background_3_idle_play");
		lounge_background_4.play("lounge_background_4_idle_play");
		lounge_background_5.play("lounge_background_5_idle_play");
		lounge_background_6.play("lounge_background_6_idle_play");
		lounge_background_7.play("lounge_background_7_idle_play");
		lounge_background_8.play("lounge_background_8_idle_play");
		lounge_background_9.play("lounge_background_9_idle_play");
		lounge_background_10.play("lounge_background_10_idle_play");
		lounge_background_11.play("lounge_background_11_idle_play");
		lounge_background_12.play("lounge_background_12_idle_play");
		lounge_background_13.play("lounge_background_13_idle_play");
		lounge_background_14.play("lounge_background_14_idle_play");
		lounge_background_15.play("lounge_background_15_idle_play");
		lounge_background_16.play("lounge_background_16_idle_play");
		lounge_background_17.play("lounge_background_17_idle_play");
		lounge_background_18.play("lounge_background_18_idle_play");
		lounge_background_19.play("lounge_background_19_idle_play");
		lounge_background_20.play("lounge_background_20_idle_play");
		lounge_background_21.play("lounge_background_21_idle_play");
		lounge_background_22.play("lounge_background_22_idle_play");
		lounge_background_23.play("lounge_background_23_idle_play");
		lounge_background_24.play("lounge_background_24_idle_play");
		lounge_background_25.play("lounge_background_25_idle_play");
		lounge_background_26.play("lounge_background_26_idle_play");
		lounge_background_27.play("lounge_background_27_idle_play");
		lounge_background_28.play("lounge_background_28_idle_play");
		lounge_background_29.play("lounge_background_29_idle_play");
		lounge_background_30.play("lounge_background_30_idle_play");
		lounge_background_31.play("lounge_background_31_idle_play");
		lounge_background_32.play("lounge_background_32_idle_play");
		lounge_background_33.play("lounge_background_33_idle_play");
		lounge_background_34.play("lounge_background_34_idle_play");
		lounge_background_35.play("lounge_background_35_idle_play");
		lounge_background_36.play("lounge_background_36_idle_play");
		lounge_background_37.play("lounge_background_37_idle_play");
		lounge_background_38.play("lounge_background_38_idle_play");
		lounge_background_39.play("lounge_background_39_idle_play");
		lounge_background_40.play("lounge_background_40_idle_play");
		lounge_background_41.play("lounge_background_41_idle_play");
		lounge_background_42.play("lounge_background_42_idle_play");
		lounge_background_43.play("lounge_background_43_idle_play");
		lounge_background_44.play("lounge_background_44_idle_play");
		lounge_background_45.play("lounge_background_45_idle_play");
		lounge_background_46.play("lounge_background_46_idle_play");
		lounge_background_47.play("lounge_background_47_idle_play");
		lounge_background_48.play("lounge_background_48_idle_play");
		lounge_background_49.play("lounge_background_49_idle_play");
		lounge_background_50.play("lounge_background_50_idle_play");
		lounge_background_51.play("lounge_background_51_idle_play");
		lounge_background_52.play("lounge_background_52_idle_play");
		lounge_background_53.play("lounge_background_53_idle_play");
		lounge_background_54.play("lounge_background_54_idle_play");
		lounge_background_55.play("lounge_background_55_idle_play");
		lounge_background_56.play("lounge_background_56_idle_play");
		lounge_background_57.play("lounge_background_57_idle_play");
		lounge_background_58.play("lounge_background_58_idle_play");
		lounge_background_59.play("lounge_background_59_idle_play");
		lounge_background_60.play("lounge_background_60_idle_play");
		lounge_background_61.play("lounge_background_61_idle_play");
		lounge_background_62.play("lounge_background_62_idle_play");
		lounge_background_63.play("lounge_background_63_idle_play");
		lounge_background_64.play("lounge_background_64_idle_play");
		lounge_background_65.play("lounge_background_65_idle_play");
		lounge_background_66.play("lounge_background_66_idle_play");
		lounge_background_67.play("lounge_background_67_idle_play");
		lounge_background_68.play("lounge_background_68_idle_play");
		lounge_background_69.play("lounge_background_69_idle_play");
		lounge_background_70.play("lounge_background_70_idle_play");
		lounge_background_71.play("lounge_background_71_idle_play");
		lounge_background_72.play("lounge_background_72_idle_play");
		lounge_background_73.play("lounge_background_73_idle_play");
		lounge_background_74.play("lounge_background_74_idle_play");
		lounge_background_75.play("lounge_background_75_idle_play");
		lounge_background_76.play("lounge_background_76_idle_play");
		lounge_background_77.play("lounge_background_77_idle_play");
		lounge_background_78.play("lounge_background_78_idle_play");
		lounge_background_79.play("lounge_background_79_idle_play");
		lounge_background_80.play("lounge_background_80_idle_play");
		lounge_background_81.play("lounge_background_81_idle_play");
		lounge_background_82.play("lounge_background_82_idle_play");
		lounge_background_83.play("lounge_background_83_idle_play");
		lounge_background_84.play("lounge_background_84_idle_play");
		lounge_background_85.play("lounge_background_85_idle_play");
		lounge_background_86.play("lounge_background_86_idle_play");
		lounge_background_87.play("lounge_background_87_idle_play");
		lounge_background_88.play("lounge_background_88_idle_play");
		lounge_background_89.play("lounge_background_89_idle_play");
		lounge_background_90.play("lounge_background_90_idle_play");
		lounge_background_91.play("lounge_background_91_idle_play");
		lounge_background_92.play("lounge_background_92_idle_play");
		lounge_background_93.play("lounge_background_93_idle_play");
		lounge_background_94.play("lounge_background_94_idle_play");
		lounge_background_95.play("lounge_background_95_idle_play");
		lounge_background_96.play("lounge_background_96_idle_play");
		lounge_background_97.play("lounge_background_97_idle_play");
		lounge_background_98.play("lounge_background_98_idle_play");
		lounge_background_99.play("lounge_background_99_idle_play");
		lounge_background_100.play("lounge_background_100_idle_play");
		lounge_background_101.play("lounge_background_101_idle_play");
		lounge_background_102.play("lounge_background_102_idle_play");
		lounge_background_103.play("lounge_background_103_idle_play");
		lounge_background_104.play("lounge_background_104_idle_play");
		lounge_background_105.play("lounge_background_105_idle_play");
		lounge_background_106.play("lounge_background_106_idle_play");
		lounge_background_107.play("lounge_background_107_idle_play");
		lounge_screen_button_up.play("lounge_screen_button_up_animation_play");
		lounge_screen_button_2_up.play("lounge_screen_button_2_up_animation_play");
		lounge_screen_button_3_up.play("lounge_screen_button_3_up_animation_play");
		// Creating animations ends here

		// lounge_walking_trigger_png_1
		const lounge_walking_trigger_png_1 = this.physics.add.sprite(762, 382, "lounge_walk_trigger");
		lounge_walking_trigger_png_1.scaleX = 1.0214264858570925;
		lounge_walking_trigger_png_1.scaleY = 1.4591998114303781;
		lounge_walking_trigger_png_1.alpha = 0.001;
		lounge_walking_trigger_png_1.alphaTopLeft = 0.001;
		lounge_walking_trigger_png_1.alphaTopRight = 0.001;
		lounge_walking_trigger_png_1.alphaBottomLeft = 0.001;
		lounge_walking_trigger_png_1.alphaBottomRight = 0.001;
		lounge_walking_trigger_png_1.body.setSize(1523, 806, false);

		// lounge_exit_trigger_png
		const lounge_exit_trigger_png = this.physics.add.sprite(1434, 745, "lounge", "Trigger_lounge_exit_trigger");
		lounge_exit_trigger_png.alpha = 0.001;
		lounge_exit_trigger_png.alphaTopLeft = 0.001;
		lounge_exit_trigger_png.alphaTopRight = 0.001;
		lounge_exit_trigger_png.alphaBottomLeft = 0.001;
		lounge_exit_trigger_png.alphaBottomRight = 0.001;
		lounge_exit_trigger_png.body.setSize(225, 284, false);

		this.collisionMap = this.createCollisionMap(this, 762, 382, "lounge_walk_trigger");

		// Setting triggers starts here
		this.triggers.push([lounge_walking_trigger_png_1, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([lounge_exit_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		lounge_background_159.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lounge_background_159_2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lounge_chair_button.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_2.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_3.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_4.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_screen_button.setInteractive({ useHandCursor: true });
		lounge_screen_button_2.setInteractive({ useHandCursor: true });
		lounge_screen_button_3.setInteractive({ useHandCursor: true });
		lounge_chair_button_5.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_6.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_7.setInteractive({ pixelPerfect: true, useHandCursor: false });
		lounge_chair_button_8.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		lounge_screen_button.on("pointerover", () => {
			lounge_screen_button_up.visible = false;
			lounge_screen_button_up_2.visible = false;
			lounge_screen_button_down_over.visible = true;
			lounge_screen_button_down_over_2.visible = true;
		});

		lounge_screen_button.on("pointerout", () => {
			lounge_screen_button_up.visible = true;
			lounge_screen_button_up_2.visible = true;
			lounge_screen_button_down_over.visible = false;
			lounge_screen_button_down_over_2.visible = false;
		});

		lounge_screen_button_2.on("pointerover", () => {
			lounge_screen_button_2_up.visible = false;
			lounge_screen_button_2_up_2.visible = false;
			lounge_screen_button_2_down_over.visible = true;
			lounge_screen_button_2_down_over_2.visible = true;
		});

		lounge_screen_button_2.on("pointerout", () => {
			lounge_screen_button_2_up.visible = true;
			lounge_screen_button_2_up_2.visible = true;
			lounge_screen_button_2_down_over.visible = false;
			lounge_screen_button_2_down_over_2.visible = false;
		});

		lounge_screen_button_3.on("pointerover", () => {
			lounge_screen_button_3_up.visible = false;
			lounge_screen_button_3_up_2.visible = false;
			lounge_screen_button_3_down_over.visible = true;
			lounge_screen_button_3_down_over_2.visible = true;
		});

		lounge_screen_button_3.on("pointerout", () => {
			lounge_screen_button_3_up.visible = true;
			lounge_screen_button_3_up_2.visible = true;
			lounge_screen_button_3_down_over.visible = false;
			lounge_screen_button_3_down_over_2.visible = false;
		});
		// All interactive events end here

		this.audioManager.play(LOUNGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
