import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_ASTRO_BARRIER, SCENE_GAME_BITS_AND_BOLTS, SCENE_GAME_THIN_ICE, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { LOUNGE_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "lounge",
			paths: ["assets/world/rooms/lounge/lounge.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lounge-hit-triggers",
			paths: ["assets/world/rooms/lounge/lounge-hit-triggers.json"]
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
		// loungeBackground
		const loungeBackground = this.add.image(-18.7, -7.8, "lounge", "lounge_background_idle_0001");
		loungeBackground.setOrigin(0, 0);

		// loungeBackground2
		const loungeBackground2 = this.add.sprite(590.431, 719.4934, "lounge", "lounge_background_2_idle_0001");
		loungeBackground2.setOrigin(0, 0);

		// loungeBackground2Cover
		const loungeBackground2Cover = this.add.image(586.3, 715.2, "lounge", "lounge_background_2_cover_idle_0001");
		loungeBackground2Cover.setOrigin(0, 0);

		// loungeBackground3
		const loungeBackground3 = this.add.sprite(639.2959, 759.1982, "lounge", "lounge_background_3_idle_0001");
		loungeBackground3.setOrigin(0, 0);

		// loungeBackground3Cover
		const loungeBackground3Cover = this.add.image(634.3, 754.2, "lounge", "lounge_background_3_cover_idle_0001");
		loungeBackground3Cover.setOrigin(0, 0);

		// loungeBackground4
		const loungeBackground4 = this.add.sprite(719.3959, 743.6982, "lounge", "lounge_background_4_idle_0001");
		loungeBackground4.setOrigin(0, 0);

		// loungeBackground4Cover
		const loungeBackground4Cover = this.add.image(715.3, 739.2, "lounge", "lounge_background_4_cover_idle_0001");
		loungeBackground4Cover.setOrigin(0, 0);

		// loungeBackground5
		const loungeBackground5 = this.add.sprite(681.2959, 802.0982, "lounge", "lounge_background_5_idle_0001");
		loungeBackground5.setOrigin(0, 0);

		// loungeBackground5Cover
		const loungeBackground5Cover = this.add.image(676.3, 797.2, "lounge", "lounge_background_5_cover_idle_0001");
		loungeBackground5Cover.setOrigin(0, 0);

		// loungeBackground6
		const loungeBackground6 = this.add.sprite(761.8959, 770.1982, "lounge", "lounge_background_6_idle_0001");
		loungeBackground6.setOrigin(0, 0);

		// loungeBackground6Cover
		const loungeBackground6Cover = this.add.image(757.3, 765.2, "lounge", "lounge_background_6_cover_idle_0001");
		loungeBackground6Cover.setOrigin(0, 0);

		// loungeBackground7
		const loungeBackground7 = this.add.sprite(792.0959, 817.8982, "lounge", "lounge_background_7_idle_0001");
		loungeBackground7.setOrigin(0, 0);

		// loungeBackground7Cover
		const loungeBackground7Cover = this.add.image(787.3, 813.2, "lounge", "lounge_background_7_cover_idle_0001");
		loungeBackground7Cover.setOrigin(0, 0);

		// loungeBackground8
		const loungeBackground8 = this.add.sprite(807.2959, 749.4982, "lounge", "lounge_background_8_idle_0001");
		loungeBackground8.setOrigin(0, 0);

		// loungeBackground8Cover
		const loungeBackground8Cover = this.add.image(802.3, 745.2, "lounge", "lounge_background_8_cover_idle_0001");
		loungeBackground8Cover.setOrigin(0, 0);

		// loungeBackground9
		const loungeBackground9 = this.add.sprite(883.3, -192.5, "lounge", "lounge_background_9_idle_0001");
		loungeBackground9.setOrigin(0, 0);
		loungeBackground9.visible = false;

		// loungeBackground9Cover
		const loungeBackground9Cover = this.add.image(878.7, 21.5678, "lounge", "lounge_background_9_cover_idle_0001");
		loungeBackground9Cover.setOrigin(0, 0);

		// loungeBackground11
		const loungeBackground11 = this.add.sprite(878.7973, 150.8876, "lounge", "lounge_background_11_idle_0001");
		loungeBackground11.setOrigin(0, 0);

		// loungeBackground11Cover
		const loungeBackground11Cover = this.add.image(874.7, 146.5678, "lounge", "lounge_background_11_cover_idle_0001");
		loungeBackground11Cover.setOrigin(0, 0);

		// loungeBackground12
		const loungeBackground12 = this.add.sprite(878.7757, 203.1607, "lounge", "lounge_background_12_idle_0001");
		loungeBackground12.setOrigin(0, 0);

		// loungeBackground12Cover
		const loungeBackground12Cover = this.add.image(874.7, 198.5678, "lounge", "lounge_background_12_cover_idle_0001");
		loungeBackground12Cover.setOrigin(0, 0);

		// loungeBackground13
		const loungeBackground13 = this.add.sprite(875.1, -195.3, "lounge", "lounge_background_13_idle_0001");
		loungeBackground13.setOrigin(0, 0);
		loungeBackground13.visible = false;

		// loungeBackground13Cover
		const loungeBackground13Cover = this.add.image(870.7, 21.5678, "lounge", "lounge_background_13_cover_idle_0001");
		loungeBackground13Cover.setOrigin(0, 0);

		// loungeBackground15
		const loungeBackground15 = this.add.sprite(870.5973, 148.0876, "lounge", "lounge_background_15_idle_0001");
		loungeBackground15.setOrigin(0, 0);

		// loungeBackground15Cover
		const loungeBackground15Cover = this.add.image(865.7, 143.5678, "lounge", "lounge_background_15_cover_idle_0001");
		loungeBackground15Cover.setOrigin(0, 0);

		// loungeBackground16
		const loungeBackground16 = this.add.sprite(870.5757, 200.3607, "lounge", "lounge_background_16_idle_0001");
		loungeBackground16.setOrigin(0, 0);

		// loungeBackground16Cover
		const loungeBackground16Cover = this.add.image(865.7, 195.5678, "lounge", "lounge_background_16_cover_idle_0001");
		loungeBackground16Cover.setOrigin(0, 0);

		// loungeBackground17
		const loungeBackground17 = this.add.sprite(773, -165.6, "lounge", "lounge_background_17_idle_0001");
		loungeBackground17.setOrigin(0, 0);
		loungeBackground17.visible = false;

		// loungeBackground17Cover
		const loungeBackground17Cover = this.add.image(768.7, 21.5678, "lounge", "lounge_background_17_cover_idle_0001");
		loungeBackground17Cover.setOrigin(0, 0);

		// loungeBackground19
		const loungeBackground19 = this.add.sprite(768.4973, 177.7876, "lounge", "lounge_background_19_idle_0001");
		loungeBackground19.setOrigin(0, 0);

		// loungeBackground19Cover
		const loungeBackground19Cover = this.add.image(763.7, 173.5678, "lounge", "lounge_background_19_cover_idle_0001");
		loungeBackground19Cover.setOrigin(0, 0);

		// loungeBackground20
		const loungeBackground20 = this.add.sprite(768.4757, 230.0607, "lounge", "lounge_background_20_idle_0001");
		loungeBackground20.setOrigin(0, 0);

		// loungeBackground20Cover
		const loungeBackground20Cover = this.add.image(763.7, 225.5678, "lounge", "lounge_background_20_cover_idle_0001");
		loungeBackground20Cover.setOrigin(0, 0);

		// loungeBackground21
		const loungeBackground21 = this.add.sprite(774.9, -165.3, "lounge", "lounge_background_21_idle_0001");
		loungeBackground21.setOrigin(0, 0);
		loungeBackground21.visible = false;

		// loungeBackground21Cover
		const loungeBackground21Cover = this.add.image(770.7, 21.5678, "lounge", "lounge_background_21_cover_idle_0001");
		loungeBackground21Cover.setOrigin(0, 0);

		// loungeBackground23
		const loungeBackground23 = this.add.sprite(770.3973, 178.0876, "lounge", "lounge_background_23_idle_0001");
		loungeBackground23.setOrigin(0, 0);

		// loungeBackground23Cover
		const loungeBackground23Cover = this.add.image(765.7, 173.5678, "lounge", "lounge_background_23_cover_idle_0001");
		loungeBackground23Cover.setOrigin(0, 0);

		// loungeBackground24
		const loungeBackground24 = this.add.sprite(770.3757, 230.3607, "lounge", "lounge_background_24_idle_0001");
		loungeBackground24.setOrigin(0, 0);

		// loungeBackground24Cover
		const loungeBackground24Cover = this.add.image(765.7, 225.5678, "lounge", "lounge_background_24_cover_idle_0001");
		loungeBackground24Cover.setOrigin(0, 0);

		// loungeBackground25
		const loungeBackground25 = this.add.sprite(717.9, -165.6, "lounge", "lounge_background_25_idle_0001");
		loungeBackground25.setOrigin(0, 0);
		loungeBackground25.visible = false;

		// loungeBackground25Cover
		const loungeBackground25Cover = this.add.image(713.7, 21.5678, "lounge", "lounge_background_25_cover_idle_0001");
		loungeBackground25Cover.setOrigin(0, 0);

		// loungeBackground27
		const loungeBackground27 = this.add.sprite(713.3973, 177.7876, "lounge", "lounge_background_27_idle_0001");
		loungeBackground27.setOrigin(0, 0);

		// loungeBackground27Cover
		const loungeBackground27Cover = this.add.image(708.7, 173.5678, "lounge", "lounge_background_27_cover_idle_0001");
		loungeBackground27Cover.setOrigin(0, 0);

		// loungeBackground28
		const loungeBackground28 = this.add.sprite(713.3757, 230.0607, "lounge", "lounge_background_28_idle_0001");
		loungeBackground28.setOrigin(0, 0);

		// loungeBackground28Cover
		const loungeBackground28Cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_28_cover_idle_0001");
		loungeBackground28Cover.setOrigin(0, 0);

		// loungeBackground29
		const loungeBackground29 = this.add.sprite(717.9, -165.3, "lounge", "lounge_background_29_idle_0001");
		loungeBackground29.setOrigin(0, 0);
		loungeBackground29.visible = false;

		// loungeBackground29Cover
		const loungeBackground29Cover = this.add.image(713.7, 21.5678, "lounge", "lounge_background_29_cover_idle_0001");
		loungeBackground29Cover.setOrigin(0, 0);

		// loungeBackground31
		const loungeBackground31 = this.add.sprite(713.3973, 178.0876, "lounge", "lounge_background_31_idle_0001");
		loungeBackground31.setOrigin(0, 0);

		// loungeBackground31Cover
		const loungeBackground31Cover = this.add.image(708.7, 173.5678, "lounge", "lounge_background_31_cover_idle_0001");
		loungeBackground31Cover.setOrigin(0, 0);

		// loungeBackground32
		const loungeBackground32 = this.add.sprite(713.3757, 230.3607, "lounge", "lounge_background_32_idle_0001");
		loungeBackground32.setOrigin(0, 0);

		// loungeBackground32Cover
		const loungeBackground32Cover = this.add.image(708.7, 225.5678, "lounge", "lounge_background_32_cover_idle_0001");
		loungeBackground32Cover.setOrigin(0, 0);

		// loungeBackground33
		const loungeBackground33 = this.add.sprite(609.9, -192.6, "lounge", "lounge_background_33_idle_0001");
		loungeBackground33.setOrigin(0, 0);
		loungeBackground33.visible = false;

		// loungeBackground33Cover
		const loungeBackground33Cover = this.add.image(605.7, 21.5678, "lounge", "lounge_background_33_cover_idle_0001");
		loungeBackground33Cover.setOrigin(0, 0);

		// loungeBackground35
		const loungeBackground35 = this.add.sprite(605.3973, 150.7876, "lounge", "lounge_background_35_idle_0001");
		loungeBackground35.setOrigin(0, 0);

		// loungeBackground35Cover
		const loungeBackground35Cover = this.add.image(600.7, 146.5678, "lounge", "lounge_background_35_cover_idle_0001");
		loungeBackground35Cover.setOrigin(0, 0);

		// loungeBackground36
		const loungeBackground36 = this.add.sprite(605.3757, 203.0607, "lounge", "lounge_background_36_idle_0001");
		loungeBackground36.setOrigin(0, 0);

		// loungeBackground36Cover
		const loungeBackground36Cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_36_cover_idle_0001");
		loungeBackground36Cover.setOrigin(0, 0);

		// loungeBackground37
		const loungeBackground37 = this.add.sprite(609.9, -192.6, "lounge", "lounge_background_37_idle_0001");
		loungeBackground37.setOrigin(0, 0);
		loungeBackground37.visible = false;

		// loungeBackground37Cover
		const loungeBackground37Cover = this.add.image(605.7, 21.5678, "lounge", "lounge_background_37_cover_idle_0001");
		loungeBackground37Cover.setOrigin(0, 0);

		// loungeBackground39
		const loungeBackground39 = this.add.sprite(605.3973, 150.7876, "lounge", "lounge_background_39_idle_0001");
		loungeBackground39.setOrigin(0, 0);

		// loungeBackground39Cover
		const loungeBackground39Cover = this.add.image(600.7, 146.5678, "lounge", "lounge_background_39_cover_idle_0001");
		loungeBackground39Cover.setOrigin(0, 0);

		// loungeBackground40
		const loungeBackground40 = this.add.sprite(605.3757, 203.0607, "lounge", "lounge_background_40_idle_0001");
		loungeBackground40.setOrigin(0, 0);

		// loungeBackground40Cover
		const loungeBackground40Cover = this.add.image(600.7, 198.5678, "lounge", "lounge_background_40_cover_idle_0001");
		loungeBackground40Cover.setOrigin(0, 0);

		// loungeBackground41
		const loungeBackground41 = this.add.sprite(884.4, -281.3, "lounge", "lounge_background_41_idle_0001");
		loungeBackground41.setOrigin(0, 0);
		loungeBackground41.visible = false;

		// loungeBackground41Cover
		const loungeBackground41Cover = this.add.image(879.7, 21.5678, "lounge", "lounge_background_41_cover_idle_0001");
		loungeBackground41Cover.setOrigin(0, 0);

		// loungeBackground43
		const loungeBackground43 = this.add.sprite(878.6129, 162.336, "lounge", "lounge_background_43_idle_0001");
		loungeBackground43.setOrigin(0, 0);

		// loungeBackground43Cover
		const loungeBackground43Cover = this.add.image(873.7, 157.5678, "lounge", "lounge_background_43_cover_idle_0001");
		loungeBackground43Cover.setOrigin(0, 0);

		// loungeBackground44
		const loungeBackground44 = this.add.sprite(878.585, 229.9012, "lounge", "lounge_background_44_idle_0001");
		loungeBackground44.setOrigin(0, 0);

		// loungeBackground44Cover
		const loungeBackground44Cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_44_cover_idle_0001");
		loungeBackground44Cover.setOrigin(0, 0);

		// loungeBackground45
		const loungeBackground45 = this.add.sprite(884.4, -281.3, "lounge", "lounge_background_45_idle_0001");
		loungeBackground45.setOrigin(0, 0);
		loungeBackground45.visible = false;

		// loungeBackground45Cover
		const loungeBackground45Cover = this.add.image(879.7, 21.5678, "lounge", "lounge_background_45_cover_idle_0001");
		loungeBackground45Cover.setOrigin(0, 0);

		// loungeBackground47
		const loungeBackground47 = this.add.sprite(878.6129, 162.336, "lounge", "lounge_background_47_idle_0001");
		loungeBackground47.setOrigin(0, 0);

		// loungeBackground47Cover
		const loungeBackground47Cover = this.add.image(873.7, 157.5678, "lounge", "lounge_background_47_cover_idle_0001");
		loungeBackground47Cover.setOrigin(0, 0);

		// loungeBackground48
		const loungeBackground48 = this.add.sprite(878.585, 229.9012, "lounge", "lounge_background_48_idle_0001");
		loungeBackground48.setOrigin(0, 0);

		// loungeBackground48Cover
		const loungeBackground48Cover = this.add.image(873.7, 225.5678, "lounge", "lounge_background_48_cover_idle_0001");
		loungeBackground48Cover.setOrigin(0, 0);

		// loungeBackground49
		const loungeBackground49 = this.add.sprite(788.4, -281.3, "lounge", "lounge_background_49_idle_0001");
		loungeBackground49.setOrigin(0, 0);
		loungeBackground49.visible = false;

		// loungeBackground49Cover
		const loungeBackground49Cover = this.add.image(783.7, 21.5678, "lounge", "lounge_background_49_cover_idle_0001");
		loungeBackground49Cover.setOrigin(0, 0);

		// loungeBackground51
		const loungeBackground51 = this.add.sprite(782.6129, 162.336, "lounge", "lounge_background_51_idle_0001");
		loungeBackground51.setOrigin(0, 0);

		// loungeBackground51Cover
		const loungeBackground51Cover = this.add.image(777.7, 157.5678, "lounge", "lounge_background_51_cover_idle_0001");
		loungeBackground51Cover.setOrigin(0, 0);

		// loungeBackground52
		const loungeBackground52 = this.add.sprite(782.585, 229.9012, "lounge", "lounge_background_52_idle_0001");
		loungeBackground52.setOrigin(0, 0);

		// loungeBackground52Cover
		const loungeBackground52Cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_52_cover_idle_0001");
		loungeBackground52Cover.setOrigin(0, 0);

		// loungeBackground53
		const loungeBackground53 = this.add.sprite(788.4, -281.3, "lounge", "lounge_background_53_idle_0001");
		loungeBackground53.setOrigin(0, 0);
		loungeBackground53.visible = false;

		// loungeBackground53Cover
		const loungeBackground53Cover = this.add.image(783.7, 21.5678, "lounge", "lounge_background_53_cover_idle_0001");
		loungeBackground53Cover.setOrigin(0, 0);

		// loungeBackground55
		const loungeBackground55 = this.add.sprite(782.6129, 162.336, "lounge", "lounge_background_55_idle_0001");
		loungeBackground55.setOrigin(0, 0);

		// loungeBackground55Cover
		const loungeBackground55Cover = this.add.image(777.7, 157.5678, "lounge", "lounge_background_55_cover_idle_0001");
		loungeBackground55Cover.setOrigin(0, 0);

		// loungeBackground56
		const loungeBackground56 = this.add.sprite(782.585, 229.9012, "lounge", "lounge_background_56_idle_0001");
		loungeBackground56.setOrigin(0, 0);

		// loungeBackground56Cover
		const loungeBackground56Cover = this.add.image(777.7, 225.5678, "lounge", "lounge_background_56_cover_idle_0001");
		loungeBackground56Cover.setOrigin(0, 0);

		// loungeBackground57
		const loungeBackground57 = this.add.sprite(690.8, -281.3, "lounge", "lounge_background_57_idle_0001");
		loungeBackground57.setOrigin(0, 0);
		loungeBackground57.visible = false;

		// loungeBackground57Cover
		const loungeBackground57Cover = this.add.image(686.7, 21.5678, "lounge", "lounge_background_57_cover_idle_0001");
		loungeBackground57Cover.setOrigin(0, 0);

		// loungeBackground59
		const loungeBackground59 = this.add.sprite(685.0129, 162.336, "lounge", "lounge_background_59_idle_0001");
		loungeBackground59.setOrigin(0, 0);

		// loungeBackground59Cover
		const loungeBackground59Cover = this.add.image(680.7, 157.5678, "lounge", "lounge_background_59_cover_idle_0001");
		loungeBackground59Cover.setOrigin(0, 0);

		// loungeBackground60
		const loungeBackground60 = this.add.sprite(684.985, 229.9012, "lounge", "lounge_background_60_idle_0001");
		loungeBackground60.setOrigin(0, 0);

		// loungeBackground60Cover
		const loungeBackground60Cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_60_cover_idle_0001");
		loungeBackground60Cover.setOrigin(0, 0);

		// loungeBackground61
		const loungeBackground61 = this.add.sprite(690.8, -281.3, "lounge", "lounge_background_61_idle_0001");
		loungeBackground61.setOrigin(0, 0);
		loungeBackground61.visible = false;

		// loungeBackground61Cover
		const loungeBackground61Cover = this.add.image(686.7, 21.5678, "lounge", "lounge_background_61_cover_idle_0001");
		loungeBackground61Cover.setOrigin(0, 0);

		// loungeBackground63
		const loungeBackground63 = this.add.sprite(685.0129, 162.336, "lounge", "lounge_background_63_idle_0001");
		loungeBackground63.setOrigin(0, 0);

		// loungeBackground63Cover
		const loungeBackground63Cover = this.add.image(680.7, 157.5678, "lounge", "lounge_background_63_cover_idle_0001");
		loungeBackground63Cover.setOrigin(0, 0);

		// loungeBackground64
		const loungeBackground64 = this.add.sprite(684.985, 229.9012, "lounge", "lounge_background_64_idle_0001");
		loungeBackground64.setOrigin(0, 0);

		// loungeBackground64Cover
		const loungeBackground64Cover = this.add.image(680.7, 225.5678, "lounge", "lounge_background_64_cover_idle_0001");
		loungeBackground64Cover.setOrigin(0, 0);

		// loungeBackground65
		const loungeBackground65 = this.add.sprite(598.4, -281.7, "lounge", "lounge_background_65_idle_0001");
		loungeBackground65.setOrigin(0, 0);
		loungeBackground65.visible = false;

		// loungeBackground65Cover
		const loungeBackground65Cover = this.add.image(593.7, 21.5678, "lounge", "lounge_background_65_cover_idle_0001");
		loungeBackground65Cover.setOrigin(0, 0);

		// loungeBackground67
		const loungeBackground67 = this.add.sprite(592.6129, 161.936, "lounge", "lounge_background_67_idle_0001");
		loungeBackground67.setOrigin(0, 0);

		// loungeBackground67Cover
		const loungeBackground67Cover = this.add.image(587.7, 157.5678, "lounge", "lounge_background_67_cover_idle_0001");
		loungeBackground67Cover.setOrigin(0, 0);

		// loungeBackground68
		const loungeBackground68 = this.add.sprite(592.585, 229.5012, "lounge", "lounge_background_68_idle_0001");
		loungeBackground68.setOrigin(0, 0);

		// loungeBackground68Cover
		const loungeBackground68Cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_68_cover_idle_0001");
		loungeBackground68Cover.setOrigin(0, 0);

		// loungeBackground69
		const loungeBackground69 = this.add.sprite(598.4, -281.7, "lounge", "lounge_background_69_idle_0001");
		loungeBackground69.setOrigin(0, 0);
		loungeBackground69.visible = false;

		// loungeBackground69Cover
		const loungeBackground69Cover = this.add.image(593.7, 21.5678, "lounge", "lounge_background_69_cover_idle_0001");
		loungeBackground69Cover.setOrigin(0, 0);

		// loungeBackground71
		const loungeBackground71 = this.add.sprite(592.6129, 161.936, "lounge", "lounge_background_71_idle_0001");
		loungeBackground71.setOrigin(0, 0);

		// loungeBackground71Cover
		const loungeBackground71Cover = this.add.image(587.7, 157.5678, "lounge", "lounge_background_71_cover_idle_0001");
		loungeBackground71Cover.setOrigin(0, 0);

		// loungeBackground72
		const loungeBackground72 = this.add.sprite(592.585, 229.5012, "lounge", "lounge_background_72_idle_0001");
		loungeBackground72.setOrigin(0, 0);

		// loungeBackground72Cover
		const loungeBackground72Cover = this.add.image(587.7, 224.5678, "lounge", "lounge_background_72_cover_idle_0001");
		loungeBackground72Cover.setOrigin(0, 0);

		// loungeBackground73
		const loungeBackground73 = this.add.sprite(907.1, -76.5, "lounge", "lounge_background_73_idle_0001");
		loungeBackground73.setOrigin(0, 0);
		loungeBackground73.visible = false;

		// loungeBackground73Cover
		const loungeBackground73Cover = this.add.image(902.7, 21.5678, "lounge", "lounge_background_73_cover_idle_0001");
		loungeBackground73Cover.setOrigin(0, 0);

		// loungeBackground75
		const loungeBackground75 = this.add.sprite(902.5973, 266.8876, "lounge", "lounge_background_75_idle_0001");
		loungeBackground75.setOrigin(0, 0);

		// loungeBackground75Cover
		const loungeBackground75Cover = this.add.image(897.7, 262.5678, "lounge", "lounge_background_75_cover_idle_0001");
		loungeBackground75Cover.setOrigin(0, 0);

		// loungeBackground76
		const loungeBackground76 = this.add.sprite(902.5757, 319.1607, "lounge", "lounge_background_76_idle_0001");
		loungeBackground76.setOrigin(0, 0);

		// loungeBackground76Cover
		const loungeBackground76Cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_76_cover_idle_0001");
		loungeBackground76Cover.setOrigin(0, 0);

		// loungeBackground77
		const loungeBackground77 = this.add.sprite(907.1, -76.4, "lounge", "lounge_background_77_idle_0001");
		loungeBackground77.setOrigin(0, 0);
		loungeBackground77.visible = false;

		// loungeBackground77Cover
		const loungeBackground77Cover = this.add.image(902.7, 21.5678, "lounge", "lounge_background_77_cover_idle_0001");
		loungeBackground77Cover.setOrigin(0, 0);

		// loungeBackground79
		const loungeBackground79 = this.add.sprite(902.5973, 266.9876, "lounge", "lounge_background_79_idle_0001");
		loungeBackground79.setOrigin(0, 0);

		// loungeBackground79Cover
		const loungeBackground79Cover = this.add.image(897.7, 262.5678, "lounge", "lounge_background_79_cover_idle_0001");
		loungeBackground79Cover.setOrigin(0, 0);

		// loungeBackground80
		const loungeBackground80 = this.add.sprite(902.5757, 319.2607, "lounge", "lounge_background_80_idle_0001");
		loungeBackground80.setOrigin(0, 0);

		// loungeBackground80Cover
		const loungeBackground80Cover = this.add.image(897.7, 314.5678, "lounge", "lounge_background_80_cover_idle_0001");
		loungeBackground80Cover.setOrigin(0, 0);

		// loungeBackground81
		const loungeBackground81 = this.add.sprite(577.3, -76.5, "lounge", "lounge_background_81_idle_0001");
		loungeBackground81.setOrigin(0, 0);
		loungeBackground81.visible = false;

		// loungeBackground81Cover
		const loungeBackground81Cover = this.add.image(572.7, 21.5678, "lounge", "lounge_background_81_cover_idle_0001");
		loungeBackground81Cover.setOrigin(0, 0);

		// loungeBackground83
		const loungeBackground83 = this.add.sprite(572.7973, 266.8876, "lounge", "lounge_background_83_idle_0001");
		loungeBackground83.setOrigin(0, 0);

		// loungeBackground83Cover
		const loungeBackground83Cover = this.add.image(568.7, 262.5678, "lounge", "lounge_background_83_cover_idle_0001");
		loungeBackground83Cover.setOrigin(0, 0);

		// loungeBackground84
		const loungeBackground84 = this.add.sprite(572.7757, 319.1607, "lounge", "lounge_background_84_idle_0001");
		loungeBackground84.setOrigin(0, 0);

		// loungeBackground84Cover
		const loungeBackground84Cover = this.add.image(568.7, 314.5678, "lounge", "lounge_background_84_cover_idle_0001");
		loungeBackground84Cover.setOrigin(0, 0);

		// loungeBackground85
		const loungeBackground85 = this.add.sprite(577.1, -76.4, "lounge", "lounge_background_85_idle_0001");
		loungeBackground85.setOrigin(0, 0);
		loungeBackground85.visible = false;

		// loungeBackground85Cover
		const loungeBackground85Cover = this.add.image(572.7, 21.5678, "lounge", "lounge_background_85_cover_idle_0001");
		loungeBackground85Cover.setOrigin(0, 0);

		// loungeBackground87
		const loungeBackground87 = this.add.sprite(572.5973, 266.9876, "lounge", "lounge_background_87_idle_0001");
		loungeBackground87.setOrigin(0, 0);

		// loungeBackground87Cover
		const loungeBackground87Cover = this.add.image(567.7, 262.5678, "lounge", "lounge_background_87_cover_idle_0001");
		loungeBackground87Cover.setOrigin(0, 0);

		// loungeBackground88
		const loungeBackground88 = this.add.sprite(572.5757, 319.2607, "lounge", "lounge_background_88_idle_0001");
		loungeBackground88.setOrigin(0, 0);

		// loungeBackground88Cover
		const loungeBackground88Cover = this.add.image(567.7, 314.5678, "lounge", "lounge_background_88_cover_idle_0001");
		loungeBackground88Cover.setOrigin(0, 0);

		// loungeBackground89
		const loungeBackground89 = this.add.sprite(715.5, -49.8, "lounge", "lounge_background_89_idle_0001");
		loungeBackground89.setOrigin(0, 0);
		loungeBackground89.visible = false;

		// loungeBackground89Cover
		const loungeBackground89Cover = this.add.image(710.7, 21.5678, "lounge", "lounge_background_89_cover_idle_0001");
		loungeBackground89Cover.setOrigin(0, 0);

		// loungeBackground91
		const loungeBackground91 = this.add.sprite(675.64, 102.5016, "lounge", "lounge_background_91_idle_0001");
		loungeBackground91.setOrigin(0, 0);

		// loungeBackground91Cover
		const loungeBackground91Cover = this.add.image(670.7, 97.5678, "lounge", "lounge_background_91_cover_idle_0001");
		loungeBackground91Cover.setOrigin(0, 0);

		// loungeBackground92
		const loungeBackground92 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_92_idle_0001");
		loungeBackground92.setOrigin(0, 0);

		// loungeBackground92Cover
		const loungeBackground92Cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_92_cover_idle_0001");
		loungeBackground92Cover.setOrigin(0, 0);

		// loungeBackground93
		const loungeBackground93 = this.add.sprite(715.5, -49.8, "lounge", "lounge_background_93_idle_0001");
		loungeBackground93.setOrigin(0, 0);
		loungeBackground93.visible = false;

		// loungeBackground93Cover
		const loungeBackground93Cover = this.add.image(710.7, 21.5678, "lounge", "lounge_background_93_cover_idle_0001");
		loungeBackground93Cover.setOrigin(0, 0);

		// loungeBackground95
		const loungeBackground95 = this.add.sprite(675.64, 102.5016, "lounge", "lounge_background_95_idle_0001");
		loungeBackground95.setOrigin(0, 0);

		// loungeBackground95Cover
		const loungeBackground95Cover = this.add.image(670.7, 97.5678, "lounge", "lounge_background_95_cover_idle_0001");
		loungeBackground95Cover.setOrigin(0, 0);

		// loungeBackground96
		const loungeBackground96 = this.add.sprite(675.64, 271.5016, "lounge", "lounge_background_96_idle_0001");
		loungeBackground96.setOrigin(0, 0);

		// loungeBackground96Cover
		const loungeBackground96Cover = this.add.image(670.7, 266.5678, "lounge", "lounge_background_96_cover_idle_0001");
		loungeBackground96Cover.setOrigin(0, 0);

		// loungeBackground97
		const loungeBackground97 = this.add.sprite(687.4449, 264.6956, "lounge", "lounge_background_97_idle_0001");
		loungeBackground97.setOrigin(0, 0);

		// loungeBackground97Cover
		const loungeBackground97Cover = this.add.image(682.7, 260.5678, "lounge", "lounge_background_97_cover_idle_0001");
		loungeBackground97Cover.setOrigin(0, 0);

		// loungeBackground98
		const loungeBackground98 = this.add.sprite(586.8, 117.7, "lounge", "lounge_background_98_idle_0001");
		loungeBackground98.setOrigin(0, 0);

		// loungeBackground98Cover
		const loungeBackground98Cover = this.add.image(582.7, 113.5678, "lounge", "lounge_background_98_cover_idle_0001");
		loungeBackground98Cover.setOrigin(0, 0);

		// loungeBackground99
		const loungeBackground99 = this.add.sprite(598.5, 117.7, "lounge", "lounge_background_99_idle_0001");
		loungeBackground99.setOrigin(0, 0);
		loungeBackground99.visible = false;

		// loungeBackground99Cover
		const loungeBackground99Cover = this.add.image(593.7, 113.5678, "lounge", "lounge_background_99_cover_idle_0001");
		loungeBackground99Cover.setOrigin(0, 0);

		// loungeBackground100
		const loungeBackground100 = this.add.sprite(610.3, 117.7, "lounge", "lounge_background_100_idle_0001");
		loungeBackground100.setOrigin(0, 0);

		// loungeBackground100Cover
		const loungeBackground100Cover = this.add.image(605.7, 113.5678, "lounge", "lounge_background_100_cover_idle_0001");
		loungeBackground100Cover.setOrigin(0, 0);

		// loungeBackground101
		const loungeBackground101 = this.add.sprite(913.9, 117.7, "lounge", "lounge_background_101_idle_0001");
		loungeBackground101.setOrigin(0, 0);

		// loungeBackground101Cover
		const loungeBackground101Cover = this.add.image(909.7, 113.5678, "lounge", "lounge_background_101_cover_idle_0001");
		loungeBackground101Cover.setOrigin(0, 0);

		// loungeBackground102
		const loungeBackground102 = this.add.sprite(925.6, 117.7, "lounge", "lounge_background_102_idle_0001");
		loungeBackground102.setOrigin(0, 0);
		loungeBackground102.visible = false;

		// loungeBackground102Cover
		const loungeBackground102Cover = this.add.image(920.7, 113.5678, "lounge", "lounge_background_102_cover_idle_0001");
		loungeBackground102Cover.setOrigin(0, 0);

		// loungeBackground103
		const loungeBackground103 = this.add.sprite(937.4, 117.7, "lounge", "lounge_background_103_idle_0001");
		loungeBackground103.setOrigin(0, 0);

		// loungeBackground103Cover
		const loungeBackground103Cover = this.add.image(932.7, 113.5678, "lounge", "lounge_background_103_cover_idle_0001");
		loungeBackground103Cover.setOrigin(0, 0);

		// loungeBackground104
		const loungeBackground104 = this.add.sprite(1210.731, 87.631, "lounge", "lounge_background_104_idle_0001");
		loungeBackground104.setOrigin(0, 0);

		// loungeBackground104Cover
		const loungeBackground104Cover = this.add.image(1206.7, 83.5678, "lounge", "lounge_background_104_cover_idle_0001");
		loungeBackground104Cover.setOrigin(0, 0);

		// loungeBackground105
		const loungeBackground105 = this.add.sprite(1196.8838, 32.5755, "lounge", "lounge_background_105_idle_0001");
		loungeBackground105.setOrigin(0, 0);

		// loungeBackground105Cover
		const loungeBackground105Cover = this.add.image(1192.7, 28.5678, "lounge", "lounge_background_105_cover_idle_0001");
		loungeBackground105Cover.setOrigin(0, 0);

		// loungeBackground106
		const loungeBackground106 = this.add.sprite(293.931, 87.631, "lounge", "lounge_background_106_idle_0001");
		loungeBackground106.setOrigin(0, 0);

		// loungeBackground106Cover
		const loungeBackground106Cover = this.add.image(289.7, 83.5678, "lounge", "lounge_background_106_cover_idle_0001");
		loungeBackground106Cover.setOrigin(0, 0);

		// loungeBackground107
		const loungeBackground107 = this.add.sprite(286.0838, 32.5755, "lounge", "lounge_background_107_idle_0001");
		loungeBackground107.setOrigin(0, 0);

		// loungeBackground107Cover
		const loungeBackground107Cover = this.add.image(281.7, 28.5678, "lounge", "lounge_background_107_cover_idle_0001");
		loungeBackground107Cover.setOrigin(0, 0);

		// loungeBackground159
		const loungeBackground159 = this.add.image(519, 394.4, "lounge", "Shape_158");
		loungeBackground159.setOrigin(0, 0);
		loungeBackground159.alpha = 0.001;

		// loungeBackground159DownOverUp
		const loungeBackground159DownOverUp = this.add.image(519, 394.4, "lounge", "Shape_158");
		loungeBackground159DownOverUp.setOrigin(0, 0);

		// loungeBackground1592
		const loungeBackground1592 = this.add.image(1015.9, 394.4, "lounge", "Shape_158");
		loungeBackground1592.setOrigin(0, 0);
		loungeBackground1592.scaleY = -1;
		loungeBackground1592.angle = 180;
		loungeBackground1592.alpha = 0.001;

		// loungeBackground1592DownOverUp
		const loungeBackground1592DownOverUp = this.add.image(1015.9, 394.4, "lounge", "Shape_158");
		loungeBackground1592DownOverUp.setOrigin(0, 0);
		loungeBackground1592DownOverUp.scaleY = -1;
		loungeBackground1592DownOverUp.angle = 180;

		// loungeChair1341
		const loungeChair1341 = this.add.image(105.8631, 699.2163, "lounge", "Shape_341");
		loungeChair1341.setOrigin(0, 0);
		loungeChair1341.scaleX = 1.1215;
		loungeChair1341.scaleY = 1.1215;
		loungeChair1341.setDepth(376077);

		// loungeChairButton
		const loungeChairButton = this.add.image(122.1249, 738.2447, "lounge", "Shape_342");
		loungeChairButton.setOrigin(0, 0);
		loungeChairButton.scaleX = 1.1215;
		loungeChairButton.scaleY = 1.1215;
		loungeChairButton.alpha = 0.001;
		loungeChairButton.setDepth(376077);

		// loungeChair3345
		const loungeChair3345 = this.add.image(292.5, 644.8, "lounge", "Shape_345");
		loungeChair3345.setOrigin(0, 0);
		loungeChair3345.setDepth(351171);

		// loungeChairButton2
		const loungeChairButton2 = this.add.image(290.9, 691.3, "lounge", "Shape_346");
		loungeChairButton2.setOrigin(0, 0);
		loungeChairButton2.alpha = 0.001;
		loungeChairButton2.setDepth(351171);

		// loungeChair4349
		const loungeChair4349 = this.add.image(366.7, 817.6, "lounge", "Shape_349");
		loungeChair4349.setOrigin(0, 0);
		loungeChair4349.setDepth(415206);

		// loungeChairButton3
		const loungeChairButton3 = this.add.image(362.8, 816.4, "lounge", "Shape_350");
		loungeChairButton3.setOrigin(0, 0);
		loungeChairButton3.alpha = 0.001;

		// loungeChair2353
		const loungeChair2353 = this.add.image(237.2, 845.2, "lounge", "Shape_353");
		loungeChair2353.setOrigin(0, 0);
		loungeChair2353.scaleY = -1;
		loungeChair2353.angle = 180;
		loungeChair2353.setDepth(430098);

		// loungeChairButton4
		const loungeChairButton4 = this.add.image(235.9, 846.5, "lounge", "Shape_354");
		loungeChairButton4.setOrigin(0, 0);
		loungeChairButton4.scaleY = -1;
		loungeChairButton4.angle = 180;
		loungeChairButton4.alpha = 0.001;
		loungeChairButton4.setDepth(430098);

		// lounge375
		const lounge375 = this.add.image(168.4, 699.8, "lounge", "DefineSprite_375");
		lounge375.setOrigin(0, 0);
		lounge375.setDepth(428136);

		// lounge377
		const lounge377 = this.add.image(209.3, 836.6, "lounge", "DefineSprite_377");
		lounge377.setOrigin(0, 0);
		lounge377.scaleX = 1.0096;
		lounge377.scaleY = -1.0019;
		lounge377.angle = 180;
		lounge377.setDepth(454086);

		// lounge379
		const lounge379 = this.add.image(412.5, 787.7, "lounge", "DefineSprite_379");
		lounge379.setOrigin(0, 0);
		lounge379.setDepth(447215);

		// lounge385
		const lounge385 = this.add.image(255.6, 153.9, "lounge", "DefineSprite_385");
		lounge385.setOrigin(0, 0);
		lounge385.setDepth(191180);

		// loungeScreenButtonUp
		const loungeScreenButtonUp = this.add.sprite(195.5, 349.9, "lounge", "DefineSprite_388/DefineSprite_388_0001");
		loungeScreenButtonUp.setOrigin(0, 0);
		loungeScreenButtonUp.setDepth(204118);

		// loungeScreenButtonDownOver
		const loungeScreenButtonDownOver = this.add.image(195.5, 349.9, "lounge", "Shape_390");
		loungeScreenButtonDownOver.setOrigin(0, 0);
		loungeScreenButtonDownOver.visible = false;
		loungeScreenButtonDownOver.setDepth(204118);

		// loungeScreenButtonDownOver2
		const loungeScreenButtonDownOver2 = this.add.image(155.9, 353.7, "lounge", "Shape_391");
		loungeScreenButtonDownOver2.setOrigin(0, 0);
		loungeScreenButtonDownOver2.visible = false;
		loungeScreenButtonDownOver2.setDepth(204118);

		// loungeScreenButtonUp2
		const loungeScreenButtonUp2 = this.add.image(155.9, 353.7, "lounge", "Shape_389");
		loungeScreenButtonUp2.setOrigin(0, 0);
		loungeScreenButtonUp2.setDepth(204118);

		// loungeBitsBoltsMachine
		const loungeBitsBoltsMachine = this.add.sprite(119.7, 246.1, "lounge", "DefineSprite_428/DefineSprite_428_0001");
		loungeBitsBoltsMachine.setOrigin(0, 0);
		loungeBitsBoltsMachine.setDepth(204118);

		// loungeScreenButton
		const loungeScreenButton = this.add.zone(220.95, 390.8, 130.1, 79.4);

		// loungeVendingMachine
		const loungeVendingMachine = this.add.sprite(7, 381.4, "lounge", "DefineSprite_438/DefineSprite_438_0001");
		loungeVendingMachine.setOrigin(0, 0);
		loungeVendingMachine.setDepth(304029);

		// lounge442
		const lounge442 = this.add.image(64.8153, 613.683, "lounge", "DefineSprite_442");
		lounge442.setOrigin(0, 0);
		lounge442.scaleX = 1.0002;
		lounge442.scaleY = -1.0026;
		lounge442.angle = 180;
		lounge442.setTint(0xd0d0d0);
		lounge442.setDepth(336013);

		// lounge448
		const lounge448 = this.add.image(285, 471.5, "lounge", "DefineSprite_448");
		lounge448.setOrigin(0, 0);
		lounge448.setDepth(237157);

		// loungeScreenButton2Up
		const loungeScreenButton2Up = this.add.sprite(1152.5851, 230.3724, "lounge", "DefineSprite_451/DefineSprite_451_0001");
		loungeScreenButton2Up.setOrigin(0, 0);
		loungeScreenButton2Up.scaleX = 0.9881;
		loungeScreenButton2Up.scaleY = 0.988;
		loungeScreenButton2Up.angle = 24.6067;
		loungeScreenButton2Up.setDepth(153589);

		// loungeScreenButton2DownOver
		const loungeScreenButton2DownOver = this.add.image(1144.2, 236.9, "lounge", "Shape_453");
		loungeScreenButton2DownOver.setOrigin(0, 0);
		loungeScreenButton2DownOver.visible = false;
		loungeScreenButton2DownOver.setDepth(153589);

		// loungeScreenButton2DownOver2
		const loungeScreenButton2DownOver2 = this.add.image(1248.2, 225.2, "lounge", "Shape_454");
		loungeScreenButton2DownOver2.setOrigin(0, 0);
		loungeScreenButton2DownOver2.visible = false;
		loungeScreenButton2DownOver2.setDepth(153589);

		// loungeScreenButton2Up2
		const loungeScreenButton2Up2 = this.add.image(1248.2, 225.2, "lounge", "Shape_452");
		loungeScreenButton2Up2.setOrigin(0, 0);
		loungeScreenButton2Up2.setDepth(153589);

		// loungeThinIceMachine
		const loungeThinIceMachine = this.add.sprite(1063.8, 140.4, "lounge", "DefineSprite_467/DefineSprite_467_0001");
		loungeThinIceMachine.setOrigin(0, 0);
		loungeThinIceMachine.setDepth(153589);

		// loungeScreenButton2
		const loungeScreenButton2 = this.add.zone(1201.75, 266.75, 115.9, 83.1);

		// loungeScreenButton3Up
		const loungeScreenButton3Up = this.add.sprite(1194.9, 318.6, "lounge", "DefineSprite_471/DefineSprite_471_0001");
		loungeScreenButton3Up.setOrigin(0, 0);
		loungeScreenButton3Up.setDepth(193633);

		// loungeScreenButton3DownOver
		const loungeScreenButton3DownOver = this.add.image(1194.9, 318.6, "lounge", "DefineSprite_470");
		loungeScreenButton3DownOver.setOrigin(0, 0);
		loungeScreenButton3DownOver.visible = false;
		loungeScreenButton3DownOver.setDepth(193633);

		// loungeScreenButton3Up2
		const loungeScreenButton3Up2 = this.add.image(1341, 367.9, "lounge", "Shape_472");
		loungeScreenButton3Up2.setOrigin(0, 0);
		loungeScreenButton3Up2.setDepth(193633);

		// loungeScreenButton3DownOver2
		const loungeScreenButton3DownOver2 = this.add.image(1341, 367.9, "lounge", "Shape_473");
		loungeScreenButton3DownOver2.setOrigin(0, 0);
		loungeScreenButton3DownOver2.visible = false;
		loungeScreenButton3DownOver2.setDepth(193633);

		// loungeAstroMachine
		const loungeAstroMachine = this.add.sprite(1159.4, 272.6, "lounge", "DefineSprite_484/DefineSprite_484_0001");
		loungeAstroMachine.setOrigin(0, 0);
		loungeAstroMachine.setDepth(193633);

		// loungeScreenButton3
		const loungeScreenButton3 = this.add.zone(1277.75, 371.7, 146.7, 81.2);

		// lounge486
		const lounge486 = this.add.image(1159.7, 445.6, "lounge", "DefineSprite_486");
		lounge486.setOrigin(0, 0);
		lounge486.setDepth(227594);

		// lounge493
		const lounge493 = this.add.image(1286.8, 533.3, "lounge", "DefineSprite_493");
		lounge493.setOrigin(0, 0);
		lounge493.setDepth(314701);

		// lounge495
		const lounge495 = this.add.image(1073, 362.2, "lounge", "DefineSprite_495");
		lounge495.setOrigin(0, 0);
		lounge495.setDepth(185551);

		// loungeChair5349
		const loungeChair5349 = this.add.image(1159.4, 820.9, "lounge", "Shape_349");
		loungeChair5349.setOrigin(0, 0);
		loungeChair5349.scaleY = -1;
		loungeChair5349.angle = 180;
		loungeChair5349.setDepth(417556);

		// loungeChairButton5
		const loungeChairButton5 = this.add.image(1163.3, 819.7, "lounge", "Shape_350");
		loungeChairButton5.setOrigin(0, 0);
		loungeChairButton5.scaleY = -1;
		loungeChairButton5.angle = 180;
		loungeChairButton5.alpha = 0.001;

		// lounge3792
		const lounge3792 = this.add.image(1113.6, 791, "lounge", "DefineSprite_379");
		lounge3792.setOrigin(0, 0);
		lounge3792.scaleX = 1.0022;
		lounge3792.scaleY = -1.0016;
		lounge3792.angle = 180;
		lounge3792.setDepth(448547);

		// loungeChair8341
		const loungeChair8341 = this.add.image(1411.3369, 706.9163, "lounge", "Shape_341");
		loungeChair8341.setOrigin(0, 0);
		loungeChair8341.scaleX = 1.1215;
		loungeChair8341.scaleY = -1.1215;
		loungeChair8341.angle = 180;
		loungeChair8341.setDepth(380681);

		// loungeChairButton6
		const loungeChairButton6 = this.add.image(1395.0751, 745.9447, "lounge", "Shape_342");
		loungeChairButton6.setOrigin(0, 0);
		loungeChairButton6.scaleX = 1.1215;
		loungeChairButton6.scaleY = -1.1215;
		loungeChairButton6.angle = 180;
		loungeChairButton6.alpha = 0.001;
		loungeChairButton6.setDepth(380681);

		// loungeChair6345
		const loungeChair6345 = this.add.image(1230.3, 654.7, "lounge", "Shape_345");
		loungeChair6345.setOrigin(0, 0);
		loungeChair6345.scaleY = -1;
		loungeChair6345.angle = 180;
		loungeChair6345.setDepth(356589);

		// loungeChairButton7
		const loungeChairButton7 = this.add.image(1231.9, 701.2, "lounge", "Shape_346");
		loungeChairButton7.setOrigin(0, 0);
		loungeChairButton7.scaleY = -1;
		loungeChairButton7.angle = 180;
		loungeChairButton7.alpha = 0.001;
		loungeChairButton7.setDepth(356589);

		// lounge501
		const lounge501 = this.add.image(1355, 712.6, "lounge", "DefineSprite_501");
		lounge501.setOrigin(0, 0);
		lounge501.scaleX = 1.0019;
		lounge501.scaleY = -1.0051;
		lounge501.angle = 180;
		lounge501.setDepth(427625);

		// loungeChair7353
		const loungeChair7353 = this.add.image(1286.2, 837.9, "lounge", "Shape_353");
		loungeChair7353.setOrigin(0, 0);
		loungeChair7353.setDepth(426662);

		// loungeChairButton8
		const loungeChairButton8 = this.add.image(1287.5, 839.2, "lounge", "Shape_354");
		loungeChairButton8.setOrigin(0, 0);
		loungeChairButton8.alpha = 0.001;
		loungeChairButton8.setDepth(314701);

		// lounge3772
		const lounge3772 = this.add.image(1314.1, 829.3, "lounge", "DefineSprite_377");
		lounge3772.setOrigin(0, 0);
		lounge3772.setDepth(451675);

		// lounge503
		const lounge503 = this.add.image(737.4, 450.8, "lounge", "DefineSprite_503");
		lounge503.setOrigin(0, 0);
		lounge503.setDepth(233246);

		// lounge5032
		const lounge5032 = this.add.image(685.0178, 450.8, "lounge", "DefineSprite_503");
		lounge5032.setOrigin(0, 0);
		lounge5032.scaleY = 1.0139;
		lounge5032.setDepth(233246);

		// lounge5033
		const lounge5033 = this.add.image(635.2861, 450.8, "lounge", "DefineSprite_503");
		lounge5033.setOrigin(0, 0);
		lounge5033.scaleY = 1.0139;
		lounge5033.setDepth(233246);

		// lounge5034
		const lounge5034 = this.add.image(587.5292, 450.8, "lounge", "DefineSprite_503");
		lounge5034.setOrigin(0, 0);
		lounge5034.scaleY = 1.0139;
		lounge5034.setDepth(233246);

		// lounge5035
		const lounge5035 = this.add.image(799.3, 450.8, "lounge", "DefineSprite_503");
		lounge5035.setOrigin(0, 0);
		lounge5035.scaleY = -1.0139;
		lounge5035.angle = 180;
		lounge5035.setDepth(233246);

		// lounge5036
		const lounge5036 = this.add.image(851.9822, 450.8, "lounge", "DefineSprite_503");
		lounge5036.setOrigin(0, 0);
		lounge5036.scaleY = -1.0139;
		lounge5036.angle = 180;
		lounge5036.setDepth(233246);

		// lounge5037
		const lounge5037 = this.add.image(901.7139, 450.8, "lounge", "DefineSprite_503");
		lounge5037.setOrigin(0, 0);
		lounge5037.scaleY = -1.0139;
		lounge5037.angle = 180;
		lounge5037.setDepth(233246);

		// lounge5038
		const lounge5038 = this.add.image(949.4708, 450.8, "lounge", "DefineSprite_503");
		lounge5038.setOrigin(0, 0);
		lounge5038.scaleY = -1.0139;
		lounge5038.angle = 180;
		lounge5038.setDepth(233246);

		// lounge505
		const lounge505 = this.add.image(909.9, 365.7, "lounge", "DefineSprite_505");
		lounge505.setOrigin(0, 0);
		lounge505.scaleX = 1.0333;
		lounge505.scaleY = -1.0085;
		lounge505.angle = 180;
		lounge505.setDepth(233246);

		// lounge5052
		const lounge5052 = this.add.image(926.2, 390.3, "lounge", "DefineSprite_505");
		lounge5052.setOrigin(0, 0);
		lounge5052.scaleX = 1.0333;
		lounge5052.scaleY = -1.0085;
		lounge5052.angle = 180;
		lounge5052.setDepth(233246);

		// lounge5053
		const lounge5053 = this.add.image(625.7, 365.7, "lounge", "DefineSprite_505");
		lounge5053.setOrigin(0, 0);
		lounge5053.scaleX = 1.0333;
		lounge5053.scaleY = 1.0085;
		lounge5053.setDepth(233246);

		// lounge5054
		const lounge5054 = this.add.image(609.4, 390.3, "lounge", "DefineSprite_505");
		lounge5054.setOrigin(0, 0);
		lounge5054.scaleX = 1.0333;
		lounge5054.scaleY = 1.0085;
		lounge5054.setDepth(233246);

		// lounge507
		const lounge507 = this.add.image(575.5, 361.4, "lounge", "DefineSprite_507");
		lounge507.setOrigin(0, 0);
		lounge507.setDepth(233246);

		// lounge5072
		const lounge5072 = this.add.image(961.4, 361.4, "lounge", "DefineSprite_507");
		lounge5072.setOrigin(0, 0);
		lounge5072.scaleX = 1.0036;
		lounge5072.scaleY = -1.0052;
		lounge5072.angle = 180;
		lounge5072.setDepth(233246);

		// loungeForeground
		const loungeForeground = this.add.sprite(325.8, -69.1, "lounge", "DefineSprite_676/DefineSprite_676_0001");
		loungeForeground.setOrigin(0, 0);
		loungeForeground.setDepth(900001);

		// loungeDanceTrigger
		const loungeDanceTrigger = this.add.image(1293.7, 605.1, "lounge", "DefineSprite_678");
		loungeDanceTrigger.setOrigin(0, 0);
		loungeDanceTrigger.visible = false;

		// loungeBitsTrigger
		const loungeBitsTrigger = this.add.image(216.4, 421.6, "lounge", "DefineSprite_680");
		loungeBitsTrigger.setOrigin(0, 0);
		loungeBitsTrigger.visible = false;

		// loungeAstroTrigger
		const loungeAstroTrigger = this.add.image(1153.7, 388, "lounge", "DefineSprite_682");
		loungeAstroTrigger.setOrigin(0, 0);
		loungeAstroTrigger.visible = false;

		// loungeThinIceTrigger
		const loungeThinIceTrigger = this.add.image(1060, 318.5, "lounge", "DefineSprite_684");
		loungeThinIceTrigger.setOrigin(0, 0);
		loungeThinIceTrigger.visible = false;

		// loungeBlock
		const loungeBlock = this.add.image(-3.3, 0, "lounge", "DefineSprite_687");
		loungeBlock.setOrigin(0, 0);
		loungeBlock.visible = false;

		// loungeSnowballBlock
		const loungeSnowballBlock = this.add.image(539.6, 149, "lounge", "DefineSprite_689");
		loungeSnowballBlock.setOrigin(0, 0);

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

		loungeBackground2.play("lounge_background_2_idle_play");
		loungeBackground3.play("lounge_background_3_idle_play");
		loungeBackground4.play("lounge_background_4_idle_play");
		loungeBackground5.play("lounge_background_5_idle_play");
		loungeBackground6.play("lounge_background_6_idle_play");
		loungeBackground7.play("lounge_background_7_idle_play");
		loungeBackground8.play("lounge_background_8_idle_play");
		loungeBackground104.play("lounge_background_104_idle_play");
		loungeBackground105.play("lounge_background_105_idle_play");
		loungeBackground106.play("lounge_background_106_idle_play");
		loungeBackground107.play("lounge_background_107_idle_play");
		loungeScreenButtonUp.play("lounge_screen_button_up_animation_play");
		loungeScreenButton2Up.play("lounge_screen_button_2_up_animation_play");
		loungeScreenButton3Up.play("lounge_screen_button_3_up_animation_play");
		// Creating animations ends here

		// loungeWalkingTriggerPng1
		const loungeWalkingTriggerPng1 = this.physics.add.sprite(760, 480, "lounge_walk_trigger");
		loungeWalkingTriggerPng1.alpha = 0.001;
		loungeWalkingTriggerPng1.alphaTopLeft = 0.001;
		loungeWalkingTriggerPng1.alphaTopRight = 0.001;
		loungeWalkingTriggerPng1.alphaBottomLeft = 0.001;
		loungeWalkingTriggerPng1.alphaBottomRight = 0.001;

		// loungeExitTriggerPng
		const loungeExitTriggerPng = this.add.image(1406, 748, "lounge-hit-triggers", "loungeExitTriggerPng");
		loungeExitTriggerPng.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "lounge_walk_trigger");

		// loungeThinIceGameTrigger
		const loungeThinIceGameTrigger = this.add.image(1131, 385, "lounge-hit-triggers", "loungeThinIceGameTrigger");
		loungeThinIceGameTrigger.visible = false;

		// loungeAstroGameTrigger
		const loungeAstroGameTrigger = this.add.image(1230, 462, "lounge-hit-triggers", "loungeAstroGameTrigger");
		loungeAstroGameTrigger.visible = false;

		// loungeBitsGameTrigger
		const loungeBitsGameTrigger = this.add.image(293, 499, "lounge-hit-triggers", "loungeBitsGameTrigger");
		loungeBitsGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([loungeWalkingTriggerPng1, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([loungeExitTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB, 1370, 580);
		}]);
		this.triggers.push([loungeThinIceGameTrigger, () => {
			onGamePromptTrigger(this, "lounge_thin_ice_game_trigger", "Would you like to play Thin Ice?", SCENE_GAME_THIN_ICE);
		}]);

		this.triggers.push([loungeAstroGameTrigger, () => {
			onGamePromptTrigger(this, "lounge_astro_game_trigger", "Would you like to play Astro Barrier?", SCENE_GAME_ASTRO_BARRIER);
		}]);

		this.triggers.push([loungeBitsGameTrigger, () => {
			onGamePromptTrigger(this, "lounge_bits_game_trigger", "Would you like to play Bits & Bolts?", SCENE_GAME_BITS_AND_BOLTS);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		loungeBackground159.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeBackground1592.setInteractive({ pixelPerfect: true, useHandCursor: true });
		loungeChairButton.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton2.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton3.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton4.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeScreenButton.setInteractive({ useHandCursor: true });
		loungeScreenButton2.setInteractive({ useHandCursor: true });
		loungeScreenButton3.setInteractive({ useHandCursor: true });
		loungeChairButton5.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton6.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton7.setInteractive({ pixelPerfect: true, useHandCursor: false });
		loungeChairButton8.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, loungeScreenButton, "bitsandbolts", 237.9, 352.6);
		addHint(this, loungeScreenButton2, "thinice_hint", 1178.8, 251.5);
		addHint(this, loungeScreenButton3, "astro_hint", 1267.1, 330.6);

		loungeScreenButton.on("pointerover", () => {
			loungeScreenButtonUp.visible = false;
			loungeScreenButtonUp2.visible = false;
			loungeScreenButtonDownOver.visible = true;
			loungeScreenButtonDownOver2.visible = true;
		});

		loungeScreenButton.on("pointerout", () => {
			loungeScreenButtonUp.visible = true;
			loungeScreenButtonUp2.visible = true;
			loungeScreenButtonDownOver.visible = false;
			loungeScreenButtonDownOver2.visible = false;
		});

		loungeScreenButton2.on("pointerover", () => {
			loungeScreenButton2Up.visible = false;
			loungeScreenButton2Up2.visible = false;
			loungeScreenButton2DownOver.visible = true;
			loungeScreenButton2DownOver2.visible = true;
		});

		loungeScreenButton2.on("pointerout", () => {
			loungeScreenButton2Up.visible = true;
			loungeScreenButton2Up2.visible = true;
			loungeScreenButton2DownOver.visible = false;
			loungeScreenButton2DownOver2.visible = false;
		});

		loungeScreenButton3.on("pointerover", () => {
			loungeScreenButton3Up.visible = false;
			loungeScreenButton3Up2.visible = false;
			loungeScreenButton3DownOver.visible = true;
			loungeScreenButton3DownOver2.visible = true;
		});

		loungeScreenButton3.on("pointerout", () => {
			loungeScreenButton3Up.visible = true;
			loungeScreenButton3Up2.visible = true;
			loungeScreenButton3DownOver.visible = false;
			loungeScreenButton3DownOver2.visible = false;
		});
		loungeChairButton.on("pointerup", () => {
			walkToPoint(this, 160, 760);
		});

		loungeScreenButton.on("pointerup", () => {
			walkToPoint(this, 320, 490);
		});

		loungeScreenButton2.on("pointerup", () => {
			walkToPoint(this, 1100, 380);
		});

		loungeScreenButton3.on("pointerup", () => {
			walkToPoint(this, 1190, 460);
		});
		// All interactive events end here

		this.audioManager.play(LOUNGE_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
