import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { EVERYDAY_PHONING_FACILITY_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { enterCommandRoom, onBecomeAgentTrigger, phoneRelease, phoneRollOut, phoneRollOver, secretDoorRelease, setupAgentState, setupPhoneScreen } from "./everydayphoningfacilityHelper";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"everydayphoningfacility_sfxSideDoorClose.mp3",
	"everydayphoningfacility_sfxSideDoorOpen.mp3",
	"everydayphoningfacility_sound_167.mp3",
	"everydayphoningfacility_sound_193.mp3",
	"everydayphoningfacility_sound_194.mp3",
	"everydayphoningfacility_sound_195.mp3",
	"everydayphoningfacility_sound_196.mp3",
	"everydayphoningfacility_sound_197.mp3",
	"everydayphoningfacility_sound_218.mp3",
	"everydayphoningfacility_sound_219.mp3",
	"everydayphoningfacility_sound_220.mp3",
	"everydayphoningfacility_sound_221.mp3",
	"everydayphoningfacility_sound_222.mp3",
	"everydayphoningfacility_sound_226.mp3",
	"everydayphoningfacility_sound_236.mp3",
	"everydayphoningfacility_sound_240.mp3",
	"everydayphoningfacility_sound_243.mp3",
	"everydayphoningfacility_sound_244.mp3",
	"everydayphoningfacility_sound_245.mp3",
	"everydayphoningfacility_sound_451.mp3"
];

export class EverydayPhoningFacilityScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_EVERYDAY_PHONING_FACILITY);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "everydayphoningfacility",
			paths: ["assets/world/rooms/everydayphoningfacility/everydayphoningfacility.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "everydayphoningfacility-hit-triggers",
			paths: ["assets/world/rooms/everydayphoningfacility/everydayphoningfacility-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "everydayphoningfacility-agent",
			paths: ["assets/world/rooms/everydayphoningfacility/everydayphoningfacility-agent.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "everydayphoningfacility_walking_trigger",
			paths: ["assets/world/rooms/everydayphoningfacility/everydayphoningfacility_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/everydayphoningfacility/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": EVERYDAY_PHONING_FACILITY_ROOM_MUSIC,
			"paths": [`assets/world/rooms/everydayphoningfacility/${EVERYDAY_PHONING_FACILITY_ROOM_MUSIC}.mp3`]
		});
	}

	createContent() {
		// everydayphoningfacilityBlock
		const everydayphoningfacilityBlock = this.add.image(0, 0, "everydayphoningfacility", "DefineSprite_23");
		everydayphoningfacilityBlock.setOrigin(0, 0);
		everydayphoningfacilityBlock.visible = false;

		// everydayphoningfacilityVillage
		const everydayphoningfacilityVillage = this.add.image(40, 366, "everydayphoningfacility", "DefineSprite_25");
		everydayphoningfacilityVillage.setOrigin(0, 0);
		everydayphoningfacilityVillage.visible = false;

		// everydayphoningfacilityAgentCommand
		const everydayphoningfacilityAgentCommand = this.add.image(650, 278.1, "everydayphoningfacility", "DefineSprite_27");
		everydayphoningfacilityAgentCommand.setOrigin(0, 0);
		everydayphoningfacilityAgentCommand.visible = false;

		// everydayphoningfacilityBecomeAgent
		const everydayphoningfacilityBecomeAgent = this.add.image(990, 360, "everydayphoningfacility", "DefineSprite_29");
		everydayphoningfacilityBecomeAgent.setOrigin(0, 0);
		everydayphoningfacilityBecomeAgent.visible = false;

		// everydayphoningfacilitySecretDoor02
		const everydayphoningfacilitySecretDoor02 = this.add.image(535.6, 43.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_idle_0001");
		everydayphoningfacilitySecretDoor02.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor022
		const everydayphoningfacilitySecretDoor022 = this.add.sprite(756.4, 80.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_2_idle_0001");
		everydayphoningfacilitySecretDoor022.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor023
		const everydayphoningfacilitySecretDoor023 = this.add.sprite(781.4, 80.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_3_idle_0001");
		everydayphoningfacilitySecretDoor023.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor024
		const everydayphoningfacilitySecretDoor024 = this.add.sprite(806.4, 79.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_4_idle_0001");
		everydayphoningfacilitySecretDoor024.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor025
		const everydayphoningfacilitySecretDoor025 = this.add.sprite(831.4, 77.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_5_idle_0001");
		everydayphoningfacilitySecretDoor025.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor026
		const everydayphoningfacilitySecretDoor026 = this.add.sprite(856.4, 75.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_6_idle_0001");
		everydayphoningfacilitySecretDoor026.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor027
		const everydayphoningfacilitySecretDoor027 = this.add.sprite(881.4, 72.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_7_idle_0001");
		everydayphoningfacilitySecretDoor027.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor028
		const everydayphoningfacilitySecretDoor028 = this.add.sprite(906.4, 67.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_8_idle_0001");
		everydayphoningfacilitySecretDoor028.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor029
		const everydayphoningfacilitySecretDoor029 = this.add.sprite(931.4, 62.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_9_idle_0001");
		everydayphoningfacilitySecretDoor029.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0210
		const everydayphoningfacilitySecretDoor0210 = this.add.sprite(581.4, 62.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_10_idle_0001");
		everydayphoningfacilitySecretDoor0210.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0211
		const everydayphoningfacilitySecretDoor0211 = this.add.sprite(606.4, 67.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_11_idle_0001");
		everydayphoningfacilitySecretDoor0211.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0212
		const everydayphoningfacilitySecretDoor0212 = this.add.sprite(631.4, 72.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_12_idle_0001");
		everydayphoningfacilitySecretDoor0212.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0213
		const everydayphoningfacilitySecretDoor0213 = this.add.sprite(656.4, 75.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_13_idle_0001");
		everydayphoningfacilitySecretDoor0213.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0214
		const everydayphoningfacilitySecretDoor0214 = this.add.sprite(681.4, 77.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_14_idle_0001");
		everydayphoningfacilitySecretDoor0214.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0215
		const everydayphoningfacilitySecretDoor0215 = this.add.sprite(706.4, 79.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_15_idle_0001");
		everydayphoningfacilitySecretDoor0215.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0216
		const everydayphoningfacilitySecretDoor0216 = this.add.sprite(731.4, 80.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_16_idle_0001");
		everydayphoningfacilitySecretDoor0216.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0217
		const everydayphoningfacilitySecretDoor0217 = this.add.sprite(550, 72, "everydayphoningfacility", "everydayphoningfacility_secret_door02_17_idle_0001");
		everydayphoningfacilitySecretDoor0217.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0218
		const everydayphoningfacilitySecretDoor0218 = this.add.sprite(595.6, -209.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_18_idle_0001");
		everydayphoningfacilitySecretDoor0218.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0219
		const everydayphoningfacilitySecretDoor0219 = this.add.sprite(697, -206.3, "everydayphoningfacility", "everydayphoningfacility_secret_door02_19_idle_0001");
		everydayphoningfacilitySecretDoor0219.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0220
		const everydayphoningfacilitySecretDoor0220 = this.add.sprite(820, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_20_idle_0001");
		everydayphoningfacilitySecretDoor0220.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0221
		const everydayphoningfacilitySecretDoor0221 = this.add.sprite(691.5, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_21_idle_0001");
		everydayphoningfacilitySecretDoor0221.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0222
		const everydayphoningfacilitySecretDoor0222 = this.add.sprite(691.5, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_22_idle_0001");
		everydayphoningfacilitySecretDoor0222.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0222Cover
		const everydayphoningfacilitySecretDoor0222Cover = this.add.image(535.6, 43.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_22_cover_idle_0001");
		everydayphoningfacilitySecretDoor0222Cover.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0223
		const everydayphoningfacilitySecretDoor0223 = this.add.sprite(695.0584, -147.6148, "everydayphoningfacility", "everydayphoningfacility_secret_door02_23_idle_0001");
		everydayphoningfacilitySecretDoor0223.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0224
		const everydayphoningfacilitySecretDoor0224 = this.add.sprite(696.7, 108, "everydayphoningfacility", "everydayphoningfacility_secret_door02_24_idle_0001");
		everydayphoningfacilitySecretDoor0224.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0225
		const everydayphoningfacilitySecretDoor0225 = this.add.sprite(728, 99.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_25_idle_0001");
		everydayphoningfacilitySecretDoor0225.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0226
		const everydayphoningfacilitySecretDoor0226 = this.add.sprite(759.9529, 100, "everydayphoningfacility", "everydayphoningfacility_secret_door02_26_idle_0001");
		everydayphoningfacilitySecretDoor0226.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0227
		const everydayphoningfacilitySecretDoor0227 = this.add.sprite(727.9602, 131.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_27_idle_0001");
		everydayphoningfacilitySecretDoor0227.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0228
		const everydayphoningfacilitySecretDoor0228 = this.add.sprite(760, 132, "everydayphoningfacility", "everydayphoningfacility_secret_door02_28_idle_0001");
		everydayphoningfacilitySecretDoor0228.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0229
		const everydayphoningfacilitySecretDoor0229 = this.add.sprite(695.9529, 132, "everydayphoningfacility", "everydayphoningfacility_secret_door02_29_idle_0001");
		everydayphoningfacilitySecretDoor0229.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0230
		const everydayphoningfacilitySecretDoor0230 = this.add.sprite(792, 131.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_30_idle_0001");
		everydayphoningfacilitySecretDoor0230.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0231
		const everydayphoningfacilitySecretDoor0231 = this.add.sprite(728, 163.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_31_idle_0001");
		everydayphoningfacilitySecretDoor0231.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0232
		const everydayphoningfacilitySecretDoor0232 = this.add.sprite(759.9602, 163.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_32_idle_0001");
		everydayphoningfacilitySecretDoor0232.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0233
		const everydayphoningfacilitySecretDoor0233 = this.add.sprite(695.9529, 164, "everydayphoningfacility", "everydayphoningfacility_secret_door02_33_idle_0001");
		everydayphoningfacilitySecretDoor0233.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0234
		const everydayphoningfacilitySecretDoor0234 = this.add.sprite(791.9514, 163.9999, "everydayphoningfacility", "everydayphoningfacility_secret_door02_34_idle_0001");
		everydayphoningfacilitySecretDoor0234.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0235
		const everydayphoningfacilitySecretDoor0235 = this.add.sprite(712, 196, "everydayphoningfacility", "everydayphoningfacility_secret_door02_35_idle_0001");
		everydayphoningfacilitySecretDoor0235.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0236
		const everydayphoningfacilitySecretDoor0236 = this.add.sprite(743.9602, 195.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_36_idle_0001");
		everydayphoningfacilitySecretDoor0236.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0237
		const everydayphoningfacilitySecretDoor0237 = this.add.sprite(776, 196, "everydayphoningfacility", "everydayphoningfacility_secret_door02_37_idle_0001");
		everydayphoningfacilitySecretDoor0237.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0238
		const everydayphoningfacilitySecretDoor0238 = this.add.sprite(744, 227.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_38_idle_0001");
		everydayphoningfacilitySecretDoor0238.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor0238Cover
		const everydayphoningfacilitySecretDoor0238Cover = this.add.image(550, 140, "everydayphoningfacility", "everydayphoningfacility_secret_door02_38_cover_idle_0001");
		everydayphoningfacilitySecretDoor0238Cover.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor02FirstTime
		const everydayphoningfacilitySecretDoor02FirstTime = this.add.sprite(0, 0, "everydayphoningfacility-agent", "door02/1");
		everydayphoningfacilitySecretDoor02FirstTime.setOrigin(0, 0);
		everydayphoningfacilitySecretDoor02FirstTime.visible = false;

		// everydayphoningfacilityPhoneWall
		const everydayphoningfacilityPhoneWall = this.add.sprite(986, -170, "everydayphoningfacility", "DefineSprite_107/DefineSprite_107_0001");
		everydayphoningfacilityPhoneWall.setOrigin(0, 0);

		// everydayphoningfacilityBackground128
		const everydayphoningfacilityBackground128 = this.add.image(-121, -21, "everydayphoningfacility", "DefineSprite_128");
		everydayphoningfacilityBackground128.setOrigin(0, 0);

		// everydayphoningfacilityPhone
		const everydayphoningfacilityPhone = this.add.image(984.5, 110.5, "everydayphoningfacility", "everydayphoningfacility_phone_idle_0001");
		everydayphoningfacilityPhone.setOrigin(0, 0);

		// everydayphoningfacilityPhone2
		const everydayphoningfacilityPhone2 = this.add.sprite(1024.8, 268.5, "everydayphoningfacility", "everydayphoningfacility_phone_2_idle_0001");
		everydayphoningfacilityPhone2.setOrigin(0, 0);

		// everydayphoningfacilityPhone3
		const everydayphoningfacilityPhone3 = this.add.sprite(1022.1818, 322.1, "everydayphoningfacility", "everydayphoningfacility_phone_3_idle_0001");
		everydayphoningfacilityPhone3.setOrigin(0, 0);

		// everydayphoningfacilityPhone4
		const everydayphoningfacilityPhone4 = this.add.sprite(1031.8054, 267.6329, "everydayphoningfacility", "everydayphoningfacility_phone_4_idle_0001");
		everydayphoningfacilityPhone4.setOrigin(0, 0);

		// everydayphoningfacilityPhoneOff
		const everydayphoningfacilityPhoneOff = this.add.image(0, 0, "everydayphoningfacility-agent", "phoneOff");
		everydayphoningfacilityPhoneOff.setOrigin(0, 0);
		everydayphoningfacilityPhoneOff.visible = false;

		// everydayphoningfacilityPhoneBtn
		const everydayphoningfacilityPhoneBtn = this.add.zone(1075.8, 272.65, 184.8, 325.3);

		// everydayphoningfacilityPhoneBtnUp
		const everydayphoningfacilityPhoneBtnUp = this.add.image(984.5, -349.5, "everydayphoningfacility", "DefineSprite_162");
		everydayphoningfacilityPhoneBtnUp.setOrigin(0, 0);

		// everydayphoningfacilityPhoneBtnDownOver
		const everydayphoningfacilityPhoneBtnDownOver = this.add.image(984.5, 110.5, "everydayphoningfacility", "DefineSprite_162");
		everydayphoningfacilityPhoneBtnDownOver.setOrigin(0, 0);
		everydayphoningfacilityPhoneBtnDownOver.visible = false;

		// everydayphoningfacilitySecretDoor01
		const everydayphoningfacilitySecretDoor01 = this.add.image(526.9, 264.1, "everydayphoningfacility", "everydayphoningfacility_secret_door01_idle_0001");
		everydayphoningfacilitySecretDoor01.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor012
		const everydayphoningfacilitySecretDoor012 = this.add.sprite(518.3221, 152.8954, "everydayphoningfacility", "everydayphoningfacility_secret_door01_2_idle_0001");
		everydayphoningfacilitySecretDoor012.setOrigin(0, 0);

		// everydayphoningfacilitySecretDoor01FirstTime
		const everydayphoningfacilitySecretDoor01FirstTime = this.add.sprite(0, 0, "everydayphoningfacility-agent", "door01/1");
		everydayphoningfacilitySecretDoor01FirstTime.setOrigin(0, 0);
		everydayphoningfacilitySecretDoor01FirstTime.visible = false;

		// everydayphoningfacilitySecretDoorBtn
		const everydayphoningfacilitySecretDoorBtn = this.add.image(540, 44, "everydayphoningfacility", "Shape_191");
		everydayphoningfacilitySecretDoorBtn.setOrigin(0, 0);
		everydayphoningfacilitySecretDoorBtn.alpha = 0.001;

		// everydayphoningfacilityPhoneScreen
		const everydayphoningfacilityPhoneScreen = this.add.sprite(1063.6, 200, "everydayphoningfacility", "phoneScreen/phoneScreen0001");
		everydayphoningfacilityPhoneScreen.setOrigin(0, 0);

		// everydayphoningfacilityExitVillageBtn
		const everydayphoningfacilityExitVillageBtn = this.add.image(6, 120.9, "everydayphoningfacility", "Shape_268");
		everydayphoningfacilityExitVillageBtn.setOrigin(0, 0);
		everydayphoningfacilityExitVillageBtn.alpha = 0.001;

		// everydayphoningfacilityExitVillageBtnUp
		const everydayphoningfacilityExitVillageBtnUp = this.add.image(-172.9, 135.5, "everydayphoningfacility", "DefineSprite_260");
		everydayphoningfacilityExitVillageBtnUp.setOrigin(0, 0);
		everydayphoningfacilityExitVillageBtnUp.setDepth(200130);

		// everydayphoningfacilityExitVillageBtnDownOver
		const everydayphoningfacilityExitVillageBtnDownOver = this.add.image(27.1, 135.5, "everydayphoningfacility", "DefineSprite_260");
		everydayphoningfacilityExitVillageBtnDownOver.setOrigin(0, 0);
		everydayphoningfacilityExitVillageBtnDownOver.visible = false;
		everydayphoningfacilityExitVillageBtnDownOver.setDepth(200130);

		// everydayphoningfacilityExitVillageBtnUp2
		const everydayphoningfacilityExitVillageBtnUp2 = this.add.image(27.1, 135.5, "everydayphoningfacility", "DefineSprite_267");
		everydayphoningfacilityExitVillageBtnUp2.setOrigin(0, 0);
		everydayphoningfacilityExitVillageBtnUp2.setDepth(200130);

		// everydayphoningfacilityExitVillageBtnDownOver2
		const everydayphoningfacilityExitVillageBtnDownOver2 = this.add.image(-172.9, 135.5, "everydayphoningfacility", "DefineSprite_267");
		everydayphoningfacilityExitVillageBtnDownOver2.setOrigin(0, 0);
		everydayphoningfacilityExitVillageBtnDownOver2.visible = false;
		everydayphoningfacilityExitVillageBtnDownOver2.setDepth(200130);

		// everydayphoningfacilityStairs272
		const everydayphoningfacilityStairs272 = this.add.image(5.5, 121, "everydayphoningfacility", "DefineSprite_272");
		everydayphoningfacilityStairs272.setOrigin(0, 0);
		everydayphoningfacilityStairs272.setDepth(200130);

		// everydayphoningfacility275
		const everydayphoningfacility275 = this.add.image(434.2, 560.5, "everydayphoningfacility", "DefineSprite_275");
		everydayphoningfacility275.setOrigin(0, 0);
		everydayphoningfacility275.setDepth(357242);

		// everydayphoningfacility286
		const everydayphoningfacility286 = this.add.sprite(460.9, 589.2, "everydayphoningfacility", "DefineSprite_286/DefineSprite_286_0001");
		everydayphoningfacility286.setOrigin(0, 0);
		everydayphoningfacility286.setDepth(357242);

		// everydayphoningfacility288
		const everydayphoningfacility288 = this.add.image(445.6, 571.1, "everydayphoningfacility", "DefineSprite_288");
		everydayphoningfacility288.setOrigin(0, 0);
		everydayphoningfacility288.setDepth(357242);

		// everydayphoningfacility291
		const everydayphoningfacility291 = this.add.image(165.6, 622, "everydayphoningfacility", "DefineSprite_291");
		everydayphoningfacility291.setOrigin(0, 0);
		everydayphoningfacility291.setDepth(333129);

		// everydayphoningfacility293
		const everydayphoningfacility293 = this.add.image(23.2, 448.9, "everydayphoningfacility", "DefineSprite_293");
		everydayphoningfacility293.setOrigin(0, 0);
		everydayphoningfacility293.setDepth(275072);

		// everydayphoningfacility296
		const everydayphoningfacility296 = this.add.image(87.3, 472, "everydayphoningfacility", "DefineSprite_296");
		everydayphoningfacility296.setOrigin(0, 0);
		everydayphoningfacility296.setDepth(306079);

		// everydayphoningfacility304
		const everydayphoningfacility304 = this.add.image(-4.8, 412.1, "everydayphoningfacility", "DefineSprite_304");
		everydayphoningfacility304.setOrigin(0, 0);
		everydayphoningfacility304.setDepth(316005);

		// everydayphoningfacility308
		const everydayphoningfacility308 = this.add.image(1289.6, 356.6, "everydayphoningfacility", "DefineSprite_308");
		everydayphoningfacility308.setOrigin(0, 0);
		everydayphoningfacility308.setDepth(224689);

		// everydayphoningfacility310
		const everydayphoningfacility310 = this.add.image(1386.3, 381.5, "everydayphoningfacility", "DefineSprite_310");
		everydayphoningfacility310.setOrigin(0, 0);
		everydayphoningfacility310.setDepth(255717);

		// everydayphoningfacility327
		const everydayphoningfacility327 = this.add.image(1035.3, 335.8, "everydayphoningfacility", "DefineSprite_327");
		everydayphoningfacility327.setOrigin(0, 0);
		everydayphoningfacility327.setDepth(244586);

		// everydayphoningfacility329
		const everydayphoningfacility329 = this.add.image(1209.9, 484, "everydayphoningfacility", "DefineSprite_329");
		everydayphoningfacility329.setOrigin(0, 0);
		everydayphoningfacility329.setDepth(278672);

		// everydayphoningfacility331
		const everydayphoningfacility331 = this.add.image(1105.5, 565.9, "everydayphoningfacility", "DefineSprite_331");
		everydayphoningfacility331.setOrigin(0, 0);
		everydayphoningfacility331.setDepth(287580);

		// everydayphoningfacility333
		const everydayphoningfacility333 = this.add.image(1082.1, 541.4, "everydayphoningfacility", "DefineSprite_333");
		everydayphoningfacility333.setOrigin(0, 0);
		everydayphoningfacility333.setDepth(305562);

		// everydayphoningfacility335
		const everydayphoningfacility335 = this.add.image(561.7, 311.4, "everydayphoningfacility", "DefineSprite_335");
		everydayphoningfacility335.setOrigin(0, 0);
		everydayphoningfacility335.setDepth(178305);

		// everydayphoningfacility337
		const everydayphoningfacility337 = this.add.image(723.7, 323.6, "everydayphoningfacility", "DefineSprite_337");
		everydayphoningfacility337.setOrigin(0, 0);
		everydayphoningfacility337.setDepth(185383);

		// everydayphoningfacility339
		const everydayphoningfacility339 = this.add.image(454.4, 280.3, "everydayphoningfacility", "DefineSprite_339");
		everydayphoningfacility339.setOrigin(0, 0);
		everydayphoningfacility339.setDepth(194257);

		// everydayphoningfacility341
		const everydayphoningfacility341 = this.add.image(547.1, 373.9, "everydayphoningfacility", "DefineSprite_341");
		everydayphoningfacility341.setOrigin(0, 0);
		everydayphoningfacility341.setDepth(229367);

		// everydayphoningfacility343
		const everydayphoningfacility343 = this.add.image(630.6, 637.8, "everydayphoningfacility", "DefineSprite_343");
		everydayphoningfacility343.setOrigin(0, 0);
		everydayphoningfacility343.setDepth(343341);

		// everydayphoningfacility345
		const everydayphoningfacility345 = this.add.image(698.2, 692.7, "everydayphoningfacility", "DefineSprite_345");
		everydayphoningfacility345.setOrigin(0, 0);
		everydayphoningfacility345.setDepth(378376);

		// everydayphoningfacility347
		const everydayphoningfacility347 = this.add.image(804, 640.2, "everydayphoningfacility", "DefineSprite_347");
		everydayphoningfacility347.setOrigin(0, 0);
		everydayphoningfacility347.setDepth(344426);

		// everydayphoningfacility349
		const everydayphoningfacility349 = this.add.image(1141.1, 646, "everydayphoningfacility", "DefineSprite_349");
		everydayphoningfacility349.setOrigin(0, 0);
		everydayphoningfacility349.setDepth(348595);

		// everydayphoningfacility351
		const everydayphoningfacility351 = this.add.image(1068.9, 680, "everydayphoningfacility", "DefineSprite_351");
		everydayphoningfacility351.setOrigin(0, 0);
		everydayphoningfacility351.setDepth(367559);

		// everydayphoningfacilityWorkersDesks377
		const everydayphoningfacilityWorkersDesks377 = this.add.image(168.5, 517.3, "everydayphoningfacility", "DefineSprite_377");
		everydayphoningfacilityWorkersDesks377.setOrigin(0, 0);
		everydayphoningfacilityWorkersDesks377.setDepth(365380);

		// everydayphoningfacilityClock
		const everydayphoningfacilityClock = this.add.image(1384.1436, 678.6436, "everydayphoningfacility", "everydayphoningfacility_clock_idle_0001");
		everydayphoningfacilityClock.setOrigin(0, 0);
		everydayphoningfacilityClock.angle = 29.9999;
		everydayphoningfacilityClock.setDepth(365380);

		// everydayphoningfacilityClock2
		const everydayphoningfacilityClock2 = this.add.sprite(1384.8132, 681.1426, "everydayphoningfacility", "everydayphoningfacility_clock_2_idle_0001");
		everydayphoningfacilityClock2.setOrigin(0, 0);
		everydayphoningfacilityClock2.angle = 29.9999;
		everydayphoningfacilityClock2.setDepth(365380);

		// everydayphoningfacilityClock3
		const everydayphoningfacilityClock3 = this.add.sprite(1386.1383, 686.0883, "everydayphoningfacility", "everydayphoningfacility_clock_3_idle_0001");
		everydayphoningfacilityClock3.setOrigin(0, 0);
		everydayphoningfacilityClock3.angle = 29.9999;
		everydayphoningfacilityClock3.setDepth(365380);

		// everydayphoningfacilityClock3Cover
		const everydayphoningfacilityClock3Cover = this.add.image(1388.5359, 695.0359, "everydayphoningfacility", "everydayphoningfacility_clock_3_cover_idle_0001");
		everydayphoningfacilityClock3Cover.setOrigin(0, 0);
		everydayphoningfacilityClock3Cover.angle = 29.9999;
		everydayphoningfacilityClock3Cover.setDepth(365380);

		// everydayphoningfacilityWorkersDesks388
		const everydayphoningfacilityWorkersDesks388 = this.add.sprite(1395.6, 648.8, "everydayphoningfacility", "DefineSprite_388/DefineSprite_388_0001");
		everydayphoningfacilityWorkersDesks388.setOrigin(0, 0);
		everydayphoningfacilityWorkersDesks388.setDepth(365380);

		// everydayphoningfacilityForeground396
		const everydayphoningfacilityForeground396 = this.add.image(-122.5, -22.5, "everydayphoningfacility", "DefineSprite_396");
		everydayphoningfacilityForeground396.setOrigin(0, 0);
		everydayphoningfacilityForeground396.setDepth(900001);

		// everydayphoningfacilityTv
		const everydayphoningfacilityTv = this.add.image(393.5, -21.5, "everydayphoningfacility", "everydayphoningfacility_tv_idle_0001");
		everydayphoningfacilityTv.setOrigin(0, 0);
		everydayphoningfacilityTv.setDepth(900001);

		// everydayphoningfacilityTv2
		const everydayphoningfacilityTv2 = this.add.sprite(310, -121, "everydayphoningfacility", "everydayphoningfacility_tv_2_idle_0001");
		everydayphoningfacilityTv2.setOrigin(0, 0);
		everydayphoningfacilityTv2.setDepth(900001);

		// everydayphoningfacilityTv3
		const everydayphoningfacilityTv3 = this.add.sprite(408, 67.9503, "everydayphoningfacility", "everydayphoningfacility_tv_3_idle_0001");
		everydayphoningfacilityTv3.setOrigin(0, 0);
		everydayphoningfacilityTv3.setDepth(900001);

		// everydayphoningfacilityTv4
		const everydayphoningfacilityTv4 = this.add.sprite(439.9602, 75.9537, "everydayphoningfacility", "everydayphoningfacility_tv_4_idle_0001");
		everydayphoningfacilityTv4.setOrigin(0, 0);
		everydayphoningfacilityTv4.setDepth(900001);

		// everydayphoningfacilityTv5
		const everydayphoningfacilityTv5 = this.add.sprite(471.9529, 80, "everydayphoningfacility", "everydayphoningfacility_tv_5_idle_0001");
		everydayphoningfacilityTv5.setOrigin(0, 0);
		everydayphoningfacilityTv5.setDepth(900001);

		// everydayphoningfacilityTv6
		const everydayphoningfacilityTv6 = this.add.sprite(504, 84, "everydayphoningfacility", "everydayphoningfacility_tv_6_idle_0001");
		everydayphoningfacilityTv6.setOrigin(0, 0);
		everydayphoningfacilityTv6.setDepth(900001);

		// everydayphoningfacilityTv7
		const everydayphoningfacilityTv7 = this.add.sprite(407.9529, 100, "everydayphoningfacility", "everydayphoningfacility_tv_7_idle_0001");
		everydayphoningfacilityTv7.setOrigin(0, 0);
		everydayphoningfacilityTv7.setDepth(900001);

		// everydayphoningfacilityTv8
		const everydayphoningfacilityTv8 = this.add.sprite(440, 107.9503, "everydayphoningfacility", "everydayphoningfacility_tv_8_idle_0001");
		everydayphoningfacilityTv8.setOrigin(0, 0);
		everydayphoningfacilityTv8.setDepth(900001);

		// everydayphoningfacilityTv9
		const everydayphoningfacilityTv9 = this.add.sprite(471.9602, 111.9537, "everydayphoningfacility", "everydayphoningfacility_tv_9_idle_0001");
		everydayphoningfacilityTv9.setOrigin(0, 0);
		everydayphoningfacilityTv9.setDepth(900001);

		// everydayphoningfacilityTv10
		const everydayphoningfacilityTv10 = this.add.sprite(504, 115.9503, "everydayphoningfacility", "everydayphoningfacility_tv_10_idle_0001");
		everydayphoningfacilityTv10.setOrigin(0, 0);
		everydayphoningfacilityTv10.setDepth(900001);

		// everydayphoningfacilityTv11
		const everydayphoningfacilityTv11 = this.add.sprite(407.9602, 131.9537, "everydayphoningfacility", "everydayphoningfacility_tv_11_idle_0001");
		everydayphoningfacilityTv11.setOrigin(0, 0);
		everydayphoningfacilityTv11.setDepth(900001);

		// everydayphoningfacilityTv12
		const everydayphoningfacilityTv12 = this.add.sprite(440, 140, "everydayphoningfacility", "everydayphoningfacility_tv_12_idle_0001");
		everydayphoningfacilityTv12.setOrigin(0, 0);
		everydayphoningfacilityTv12.setDepth(900001);

		// everydayphoningfacilityTv13
		const everydayphoningfacilityTv13 = this.add.sprite(471.9529, 144, "everydayphoningfacility", "everydayphoningfacility_tv_13_idle_0001");
		everydayphoningfacilityTv13.setOrigin(0, 0);
		everydayphoningfacilityTv13.setDepth(900001);

		// everydayphoningfacilityTv14
		const everydayphoningfacilityTv14 = this.add.sprite(504, 148.0001, "everydayphoningfacility", "everydayphoningfacility_tv_14_idle_0001");
		everydayphoningfacilityTv14.setOrigin(0, 0);
		everydayphoningfacilityTv14.setDepth(900001);

		// everydayphoningfacilityTv14Cover
		const everydayphoningfacilityTv14Cover = this.add.image(393.5, -21.5, "everydayphoningfacility", "everydayphoningfacility_tv_14_cover_idle_0001");
		everydayphoningfacilityTv14Cover.setOrigin(0, 0);
		everydayphoningfacilityTv14Cover.setDepth(900001);

		// everydayphoningfacilityTvBtn
		const everydayphoningfacilityTvBtn = this.add.image(395, 70.1, "everydayphoningfacility", "Shape_445");
		everydayphoningfacilityTvBtn.setOrigin(0, 0);
		everydayphoningfacilityTvBtn.alpha = 0.001;
		everydayphoningfacilityTvBtn.setDepth(900001);

		// everydayphoningfacilityChairReception01Btn
		const everydayphoningfacilityChairReception01Btn = this.add.image(564, 356, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairReception01Btn.setOrigin(0, 0);
		everydayphoningfacilityChairReception01Btn.scaleY = 0.75;
		everydayphoningfacilityChairReception01Btn.alpha = 0.001;

		// everydayphoningfacilityChairReception02Btn
		const everydayphoningfacilityChairReception02Btn = this.add.image(724, 368, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairReception02Btn.setOrigin(0, 0);
		everydayphoningfacilityChairReception02Btn.scaleY = 0.75;
		everydayphoningfacilityChairReception02Btn.alpha = 0.001;

		// everydayphoningfacilityChairClient01Btn
		const everydayphoningfacilityChairClient01Btn = this.add.image(1064, 482, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairClient01Btn.setOrigin(0, 0);
		everydayphoningfacilityChairClient01Btn.scaleX = 1.25;
		everydayphoningfacilityChairClient01Btn.scaleY = 0.75;
		everydayphoningfacilityChairClient01Btn.alpha = 0.001;

		// everydayphoningfacilityChairClient02Btn
		const everydayphoningfacilityChairClient02Btn = this.add.image(1108, 568, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairClient02Btn.setOrigin(0, 0);
		everydayphoningfacilityChairClient02Btn.scaleX = 1.25;
		everydayphoningfacilityChairClient02Btn.scaleY = 0.75;
		everydayphoningfacilityChairClient02Btn.alpha = 0.001;

		// everydayphoningfacilityChairBossBtn
		const everydayphoningfacilityChairBossBtn = this.add.image(1298, 452, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairBossBtn.setOrigin(0, 0);
		everydayphoningfacilityChairBossBtn.scaleX = 1.5;
		everydayphoningfacilityChairBossBtn.scaleY = 0.75;
		everydayphoningfacilityChairBossBtn.alpha = 0.001;

		// everydayphoningfacilityChairWorker05Btn
		const everydayphoningfacilityChairWorker05Btn = this.add.image(1166, 692, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairWorker05Btn.setOrigin(0, 0);
		everydayphoningfacilityChairWorker05Btn.scaleY = 0.75;
		everydayphoningfacilityChairWorker05Btn.alpha = 0.001;

		// everydayphoningfacilityChairWorker04Btn
		const everydayphoningfacilityChairWorker04Btn = this.add.image(1071, 730, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairWorker04Btn.setOrigin(0, 0);
		everydayphoningfacilityChairWorker04Btn.scaleX = 1.125;
		everydayphoningfacilityChairWorker04Btn.scaleY = 0.75;
		everydayphoningfacilityChairWorker04Btn.alpha = 0.001;

		// everydayphoningfacilityChairWorker03Btn
		const everydayphoningfacilityChairWorker03Btn = this.add.image(815, 688, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairWorker03Btn.setOrigin(0, 0);
		everydayphoningfacilityChairWorker03Btn.scaleX = 1.125;
		everydayphoningfacilityChairWorker03Btn.scaleY = 0.75;
		everydayphoningfacilityChairWorker03Btn.alpha = 0.001;

		// everydayphoningfacilityChairWorker02Btn
		const everydayphoningfacilityChairWorker02Btn = this.add.image(709, 744, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairWorker02Btn.setOrigin(0, 0);
		everydayphoningfacilityChairWorker02Btn.scaleX = 1.125;
		everydayphoningfacilityChairWorker02Btn.scaleY = 0.75;
		everydayphoningfacilityChairWorker02Btn.alpha = 0.001;

		// everydayphoningfacilityChairWorker01Btn
		const everydayphoningfacilityChairWorker01Btn = this.add.image(625, 682, "everydayphoningfacility", "Shape_449");
		everydayphoningfacilityChairWorker01Btn.setOrigin(0, 0);
		everydayphoningfacilityChairWorker01Btn.scaleX = 1.125;
		everydayphoningfacilityChairWorker01Btn.scaleY = 0.75;
		everydayphoningfacilityChairWorker01Btn.alpha = 0.001;

		// everydayphoningfacility452
		const everydayphoningfacility452 = this.add.image(-120, -80, "everydayphoningfacility", "DefineSprite_452");
		everydayphoningfacility452.setOrigin(0, 0);

		// Setting instances starts here
		this.everydayphoningfacility_phoneScreen = everydayphoningfacilityPhoneScreen;
		this.everydayphoningfacility_phoneWall = everydayphoningfacilityPhoneWall;
		this.everydayphoningfacility_phoneOff = everydayphoningfacilityPhoneOff;
		this.everydayphoningfacility_phoneRinging = [everydayphoningfacilityPhone2, everydayphoningfacilityPhone3, everydayphoningfacilityPhone4];
		this.everydayphoningfacility_becomeAgent = everydayphoningfacilityBecomeAgent;
		this.everydayphoningfacility_secretDoorBtn = everydayphoningfacilitySecretDoorBtn;
		this.everydayphoningfacility_secretDoor01FirstTime = everydayphoningfacilitySecretDoor01FirstTime;
		this.everydayphoningfacility_secretDoor02FirstTime = everydayphoningfacilitySecretDoor02FirstTime;
		this.everydayphoningfacility_secretDoor01Parts = [everydayphoningfacilitySecretDoor01, everydayphoningfacilitySecretDoor012];
		this.everydayphoningfacility_secretDoor02Parts = [everydayphoningfacilitySecretDoor02, everydayphoningfacilitySecretDoor022, everydayphoningfacilitySecretDoor023, everydayphoningfacilitySecretDoor024, everydayphoningfacilitySecretDoor025, everydayphoningfacilitySecretDoor026, everydayphoningfacilitySecretDoor027, everydayphoningfacilitySecretDoor028, everydayphoningfacilitySecretDoor029, everydayphoningfacilitySecretDoor0210, everydayphoningfacilitySecretDoor0211, everydayphoningfacilitySecretDoor0212, everydayphoningfacilitySecretDoor0213, everydayphoningfacilitySecretDoor0214, everydayphoningfacilitySecretDoor0215, everydayphoningfacilitySecretDoor0216, everydayphoningfacilitySecretDoor0217, everydayphoningfacilitySecretDoor0218, everydayphoningfacilitySecretDoor0219, everydayphoningfacilitySecretDoor0220, everydayphoningfacilitySecretDoor0221, everydayphoningfacilitySecretDoor0222, everydayphoningfacilitySecretDoor0222Cover, everydayphoningfacilitySecretDoor0223, everydayphoningfacilitySecretDoor0224, everydayphoningfacilitySecretDoor0225, everydayphoningfacilitySecretDoor0226, everydayphoningfacilitySecretDoor0227, everydayphoningfacilitySecretDoor0228, everydayphoningfacilitySecretDoor0229, everydayphoningfacilitySecretDoor0230, everydayphoningfacilitySecretDoor0231, everydayphoningfacilitySecretDoor0232, everydayphoningfacilitySecretDoor0233, everydayphoningfacilitySecretDoor0234, everydayphoningfacilitySecretDoor0235, everydayphoningfacilitySecretDoor0236, everydayphoningfacilitySecretDoor0237, everydayphoningfacilitySecretDoor0238, everydayphoningfacilitySecretDoor0238Cover];
		// Setting instances ends here

		// Creating animations starts here

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_open",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_open_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "phoneScreen/phoneScreen",
			"frames": Array.from({ length: 35 }, (_, i) => String(i + 11).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_close",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_close_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "phoneScreen/phoneScreen",
			"frames": Array.from({ length: 95 }, (_, i) => String(i + 46).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_2_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_2_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_2_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_3_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_3_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_3_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_4_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_4_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_4_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_5_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_5_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_5_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_6_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_6_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_6_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_7_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_7_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_7_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_8_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_8_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_8_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_9_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_9_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_9_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_10_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_10_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_10_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_11_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_11_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_11_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_12_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_12_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_12_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_13_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_13_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_13_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_14_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_14_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_14_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_15_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_15_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_15_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_16_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_16_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_16_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_17_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_17_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_17_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_18_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_18_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_18_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_18_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_18_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_18_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_18_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_19_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_19_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_19_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_19_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_19_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_19_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_19_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_19_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_19_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_20_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_20_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_20_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_20_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_20_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_20_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_20_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_21_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_21_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_21_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_21_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_21_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_21_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_21_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_22_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_22_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_22_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_22_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_22_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_22_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_22_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_23_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_23_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_23_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_23_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_23_secret_door_btn_over_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_23_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_23_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_24_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_24_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_24_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_24_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_24_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_24_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_25_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_25_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_25_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_25_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_25_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_25_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_26_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_26_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_26_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_26_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_26_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_26_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_27_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_27_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_27_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_27_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_27_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_27_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_28_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_28_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_28_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_28_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_28_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_28_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_29_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_29_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_29_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_29_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_29_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_29_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_30_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_30_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_30_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_30_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_30_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_30_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_31_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_31_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_31_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_31_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_31_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_31_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_32_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_32_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_32_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_32_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_32_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_32_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_33_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_33_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_33_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_33_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_33_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_33_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_34_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_34_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_34_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_34_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_34_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_34_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_35_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_35_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_35_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_35_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_35_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_35_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_36_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_36_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_36_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_36_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_36_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_36_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_37_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_37_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_37_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_37_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_37_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_37_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_38_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_38_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_38_idle_",
			"frames": Array.from({ length: 150 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_38_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_38_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door02_38_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_wall_animation",
			"phaserAnimationKey": "everydayphoningfacility_phone_wall_animation_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "DefineSprite_107/DefineSprite_107_",
			"frames": Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_2_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_2_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_2_idle_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_3_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_3_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_3_idle_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_4_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_4_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_4_idle_",
			"frames": Array.from({ length: 90 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door01_2_idle",
			"phaserAnimationKey": "everydayphoningfacility_secret_door01_2_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door01_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_",
			"frames": Array.from({ length: 38 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door01_2_secret_door_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_secret_door01_2_secret_door_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_secret_door01_2_secret_door_btn_out_",
			"frames": Array.from({ length: 134 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_286_animation",
			"phaserAnimationKey": "everydayphoningfacility_286_animation_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "DefineSprite_286/DefineSprite_286_",
			"frames": Array.from({ length: 361 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_clock_2_idle",
			"phaserAnimationKey": "everydayphoningfacility_clock_2_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_clock_2_idle_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_clock_3_idle",
			"phaserAnimationKey": "everydayphoningfacility_clock_3_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_clock_3_idle_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_workers_desks_388_animation",
			"phaserAnimationKey": "everydayphoningfacility_workers_desks_388_animation_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "DefineSprite_388/DefineSprite_388_",
			"frames": Array.from({ length: 25 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_2_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_2_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_2_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_2_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_2_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_2_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_3_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_3_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_3_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_3_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_3_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_4_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_4_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_4_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_4_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_4_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_5_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_5_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_5_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_5_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_5_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_6_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_6_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_6_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_6_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_6_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_6_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_7_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_7_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_7_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_7_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_7_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_7_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_8_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_8_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_8_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_8_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_8_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_8_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_9_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_9_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_9_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_9_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_9_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_9_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_10_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_10_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_10_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_10_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_10_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_10_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_11_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_11_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_11_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_11_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_11_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_11_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_12_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_12_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_12_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_12_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_12_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_12_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_13_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_13_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_13_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_13_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_13_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_13_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_14_idle",
			"phaserAnimationKey": "everydayphoningfacility_tv_14_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_14_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_tv_14_tv_btn_up",
			"phaserAnimationKey": "everydayphoningfacility_tv_14_tv_btn_up_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_tv_14_tv_btn_up_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		everydayphoningfacilitySecretDoor022.play("everydayphoningfacility_secret_door02_2_idle_play");
		everydayphoningfacilitySecretDoor023.play("everydayphoningfacility_secret_door02_3_idle_play");
		everydayphoningfacilitySecretDoor024.play("everydayphoningfacility_secret_door02_4_idle_play");
		everydayphoningfacilitySecretDoor025.play("everydayphoningfacility_secret_door02_5_idle_play");
		everydayphoningfacilitySecretDoor026.play("everydayphoningfacility_secret_door02_6_idle_play");
		everydayphoningfacilitySecretDoor027.play("everydayphoningfacility_secret_door02_7_idle_play");
		everydayphoningfacilitySecretDoor028.play("everydayphoningfacility_secret_door02_8_idle_play");
		everydayphoningfacilitySecretDoor029.play("everydayphoningfacility_secret_door02_9_idle_play");
		everydayphoningfacilitySecretDoor0210.play("everydayphoningfacility_secret_door02_10_idle_play");
		everydayphoningfacilitySecretDoor0211.play("everydayphoningfacility_secret_door02_11_idle_play");
		everydayphoningfacilitySecretDoor0212.play("everydayphoningfacility_secret_door02_12_idle_play");
		everydayphoningfacilitySecretDoor0213.play("everydayphoningfacility_secret_door02_13_idle_play");
		everydayphoningfacilitySecretDoor0214.play("everydayphoningfacility_secret_door02_14_idle_play");
		everydayphoningfacilitySecretDoor0215.play("everydayphoningfacility_secret_door02_15_idle_play");
		everydayphoningfacilitySecretDoor0216.play("everydayphoningfacility_secret_door02_16_idle_play");
		everydayphoningfacilitySecretDoor0217.play("everydayphoningfacility_secret_door02_17_idle_play");
		everydayphoningfacilitySecretDoor0218.play("everydayphoningfacility_secret_door02_18_idle_play");
		everydayphoningfacilitySecretDoor0219.play("everydayphoningfacility_secret_door02_19_idle_play");
		everydayphoningfacilitySecretDoor0220.play("everydayphoningfacility_secret_door02_20_idle_play");
		everydayphoningfacilitySecretDoor0221.play("everydayphoningfacility_secret_door02_21_idle_play");
		everydayphoningfacilitySecretDoor0222.play("everydayphoningfacility_secret_door02_22_idle_play");
		everydayphoningfacilitySecretDoor0223.play("everydayphoningfacility_secret_door02_23_idle_play");
		everydayphoningfacilitySecretDoor0224.play("everydayphoningfacility_secret_door02_24_idle_play");
		everydayphoningfacilitySecretDoor0225.play("everydayphoningfacility_secret_door02_25_idle_play");
		everydayphoningfacilitySecretDoor0226.play("everydayphoningfacility_secret_door02_26_idle_play");
		everydayphoningfacilitySecretDoor0227.play("everydayphoningfacility_secret_door02_27_idle_play");
		everydayphoningfacilitySecretDoor0228.play("everydayphoningfacility_secret_door02_28_idle_play");
		everydayphoningfacilitySecretDoor0229.play("everydayphoningfacility_secret_door02_29_idle_play");
		everydayphoningfacilitySecretDoor0230.play("everydayphoningfacility_secret_door02_30_idle_play");
		everydayphoningfacilitySecretDoor0231.play("everydayphoningfacility_secret_door02_31_idle_play");
		everydayphoningfacilitySecretDoor0232.play("everydayphoningfacility_secret_door02_32_idle_play");
		everydayphoningfacilitySecretDoor0233.play("everydayphoningfacility_secret_door02_33_idle_play");
		everydayphoningfacilitySecretDoor0234.play("everydayphoningfacility_secret_door02_34_idle_play");
		everydayphoningfacilitySecretDoor0235.play("everydayphoningfacility_secret_door02_35_idle_play");
		everydayphoningfacilitySecretDoor0236.play("everydayphoningfacility_secret_door02_36_idle_play");
		everydayphoningfacilitySecretDoor0237.play("everydayphoningfacility_secret_door02_37_idle_play");
		everydayphoningfacilitySecretDoor0238.play("everydayphoningfacility_secret_door02_38_idle_play");
		everydayphoningfacilityPhoneWall.play("everydayphoningfacility_phone_wall_animation_play");
		everydayphoningfacilityPhone2.play("everydayphoningfacility_phone_2_idle_play");
		everydayphoningfacilityPhone3.play("everydayphoningfacility_phone_3_idle_play");
		everydayphoningfacilityPhone4.play("everydayphoningfacility_phone_4_idle_play");
		everydayphoningfacility286.play("everydayphoningfacility_286_animation_play");
		everydayphoningfacilityClock2.play("everydayphoningfacility_clock_2_idle_play");
		everydayphoningfacilityClock3.play("everydayphoningfacility_clock_3_idle_play");
		everydayphoningfacilityWorkersDesks388.play("everydayphoningfacility_workers_desks_388_animation_play");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door01_first_time",
			"phaserAnimationKey": "everydayphoningfacility_secret_door01_first_time_play",
			"textureKey": "everydayphoningfacility-agent",
			"framePrefix": "door01/",
			"frames": Array.from({ length: 65 }, (_, i) => String(i + 1)),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_secret_door02_first_time",
			"phaserAnimationKey": "everydayphoningfacility_secret_door02_first_time_play",
			"textureKey": "everydayphoningfacility-agent",
			"framePrefix": "door02/",
			"frames": Array.from({ length: 65 }, (_, i) => String(i + 1)),
			"frameRate": 24,
			"repeat": 0
		});
		// Creating animations ends here

		// everydayphoningfacilityWalkingTrigger
		const everydayphoningfacilityWalkingTrigger = this.physics.add.sprite(760, 480, "everydayphoningfacility_walking_trigger");
		everydayphoningfacilityWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "everydayphoningfacility_walking_trigger");
		this.triggers.push([everydayphoningfacilityWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// everydayphoningfacilityVillageExit
		const everydayphoningfacilityVillageExit = this.add.image(145, 443, "everydayphoningfacility-hit-triggers", "everydayphoningfacilityVillageExit");
		everydayphoningfacilityVillageExit.visible = false;
		this.triggers.push([everydayphoningfacilityVillageExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 1140, 610);
		}]);

		// everydayphoningfacilityAgentCommandExit
		const everydayphoningfacilityAgentCommandExit = this.add.image(760, 319, "everydayphoningfacility-hit-triggers", "everydayphoningfacilityAgentCommandExit");
		everydayphoningfacilityAgentCommandExit.visible = false;
		this.triggers.push([everydayphoningfacilityAgentCommandExit, () => {
			enterCommandRoom(this);
		}]);

		this.triggers.push([everydayphoningfacilityBecomeAgent, () => {
			onBecomeAgentTrigger(this);
		}]);

		// Setting all interactives sprites starts here
		everydayphoningfacilityPhoneBtn.setInteractive({ useHandCursor: true });
		everydayphoningfacilitySecretDoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityExitVillageBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		everydayphoningfacilityTvBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairReception01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairReception02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairClient01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairClient02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairBossBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairWorker05Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairWorker04Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairWorker03Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairWorker02Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacilityChairWorker01Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		setupPhoneScreen(this, everydayphoningfacilityPhoneScreen);
		setupAgentState(this);

		everydayphoningfacilityPhoneBtn.on("pointerover", () => {
			phoneRollOver(this, everydayphoningfacilityPhoneScreen);
			everydayphoningfacilityPhoneBtnUp.visible = false;
			everydayphoningfacilityPhoneBtnDownOver.visible = true;
		});

		everydayphoningfacilityPhoneBtn.on("pointerout", () => {
			phoneRollOut(this, everydayphoningfacilityPhoneScreen);
			everydayphoningfacilityPhoneBtnUp.visible = true;
			everydayphoningfacilityPhoneBtnDownOver.visible = false;
		});

		everydayphoningfacilityExitVillageBtn.on("pointerover", () => {
			everydayphoningfacilityExitVillageBtnUp.visible = false;
			everydayphoningfacilityExitVillageBtnUp2.visible = false;
			everydayphoningfacilityExitVillageBtnDownOver.visible = true;
			everydayphoningfacilityExitVillageBtnDownOver2.visible = true;
			this.audioManager.play("everydayphoningfacility_sfxSideDoorOpen");
		});

		everydayphoningfacilityExitVillageBtn.on("pointerout", () => {
			everydayphoningfacilityExitVillageBtnUp.visible = true;
			everydayphoningfacilityExitVillageBtnUp2.visible = true;
			everydayphoningfacilityExitVillageBtnDownOver.visible = false;
			everydayphoningfacilityExitVillageBtnDownOver2.visible = false;
			this.audioManager.play("everydayphoningfacility_sfxSideDoorClose");
		});

		everydayphoningfacilityTvBtn.on("pointerup", () => {
			everydayphoningfacilityTv2.chain();
			everydayphoningfacilityTv2.play("everydayphoningfacility_tv_2_tv_btn_up_play");
			everydayphoningfacilityTv2.chain({ key: "everydayphoningfacility_tv_2_idle_play", startFrame: 0 });
			everydayphoningfacilityTv3.chain();
			everydayphoningfacilityTv3.play("everydayphoningfacility_tv_3_tv_btn_up_play");
			everydayphoningfacilityTv3.chain({ key: "everydayphoningfacility_tv_3_idle_play", startFrame: 0 });
			everydayphoningfacilityTv4.chain();
			everydayphoningfacilityTv4.play("everydayphoningfacility_tv_4_tv_btn_up_play");
			everydayphoningfacilityTv4.chain({ key: "everydayphoningfacility_tv_4_idle_play", startFrame: 0 });
			everydayphoningfacilityTv5.chain();
			everydayphoningfacilityTv5.play("everydayphoningfacility_tv_5_tv_btn_up_play");
			everydayphoningfacilityTv5.chain({ key: "everydayphoningfacility_tv_5_idle_play", startFrame: 0 });
			everydayphoningfacilityTv6.chain();
			everydayphoningfacilityTv6.play("everydayphoningfacility_tv_6_tv_btn_up_play");
			everydayphoningfacilityTv6.chain({ key: "everydayphoningfacility_tv_6_idle_play", startFrame: 0 });
			everydayphoningfacilityTv7.chain();
			everydayphoningfacilityTv7.play("everydayphoningfacility_tv_7_tv_btn_up_play");
			everydayphoningfacilityTv7.chain({ key: "everydayphoningfacility_tv_7_idle_play", startFrame: 0 });
			everydayphoningfacilityTv8.chain();
			everydayphoningfacilityTv8.play("everydayphoningfacility_tv_8_tv_btn_up_play");
			everydayphoningfacilityTv8.chain({ key: "everydayphoningfacility_tv_8_idle_play", startFrame: 0 });
			everydayphoningfacilityTv9.chain();
			everydayphoningfacilityTv9.play("everydayphoningfacility_tv_9_tv_btn_up_play");
			everydayphoningfacilityTv9.chain({ key: "everydayphoningfacility_tv_9_idle_play", startFrame: 0 });
			everydayphoningfacilityTv10.chain();
			everydayphoningfacilityTv10.play("everydayphoningfacility_tv_10_tv_btn_up_play");
			everydayphoningfacilityTv10.chain({ key: "everydayphoningfacility_tv_10_idle_play", startFrame: 0 });
			everydayphoningfacilityTv11.chain();
			everydayphoningfacilityTv11.play("everydayphoningfacility_tv_11_tv_btn_up_play");
			everydayphoningfacilityTv11.chain({ key: "everydayphoningfacility_tv_11_idle_play", startFrame: 0 });
			everydayphoningfacilityTv12.chain();
			everydayphoningfacilityTv12.play("everydayphoningfacility_tv_12_tv_btn_up_play");
			everydayphoningfacilityTv12.chain({ key: "everydayphoningfacility_tv_12_idle_play", startFrame: 0 });
			everydayphoningfacilityTv13.chain();
			everydayphoningfacilityTv13.play("everydayphoningfacility_tv_13_tv_btn_up_play");
			everydayphoningfacilityTv13.chain({ key: "everydayphoningfacility_tv_13_idle_play", startFrame: 0 });
			everydayphoningfacilityTv14.chain();
			everydayphoningfacilityTv14.play("everydayphoningfacility_tv_14_tv_btn_up_play");
			everydayphoningfacilityTv14.chain({ key: "everydayphoningfacility_tv_14_idle_play", startFrame: 0 });
		});

		everydayphoningfacilitySecretDoorBtn.on("pointerover", () => {
			if(!this.isEpfAgent || this.secretDoorFirstTime) {
				return;
			}

			// only opens from rest, hovering back mid way doesn't start it over
			if(everydayphoningfacilitySecretDoor012.anims.currentAnim && everydayphoningfacilitySecretDoor012.anims.currentAnim.key !== "everydayphoningfacility_secret_door01_2_idle_play") {
				return;
			}

			everydayphoningfacilitySecretDoor0218.chain();
			everydayphoningfacilitySecretDoor0218.play("everydayphoningfacility_secret_door02_18_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0218.chain({ key: "everydayphoningfacility_secret_door02_18_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor0219.chain();
			everydayphoningfacilitySecretDoor0219.play("everydayphoningfacility_secret_door02_19_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0219.chain({ key: "everydayphoningfacility_secret_door02_19_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor0220.chain();
			everydayphoningfacilitySecretDoor0220.play("everydayphoningfacility_secret_door02_20_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0220.chain({ key: "everydayphoningfacility_secret_door02_20_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor0221.chain();
			everydayphoningfacilitySecretDoor0221.play("everydayphoningfacility_secret_door02_21_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0221.chain({ key: "everydayphoningfacility_secret_door02_21_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor0222.chain();
			everydayphoningfacilitySecretDoor0222.play("everydayphoningfacility_secret_door02_22_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0222.chain({ key: "everydayphoningfacility_secret_door02_22_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor0223.chain();
			everydayphoningfacilitySecretDoor0223.play("everydayphoningfacility_secret_door02_23_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor0223.chain({ key: "everydayphoningfacility_secret_door02_23_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacilitySecretDoor012.chain();
			everydayphoningfacilitySecretDoor012.play("everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play");
			everydayphoningfacilitySecretDoor012.chain({ key: "everydayphoningfacility_secret_door01_2_secret_door_btn_over_play", startFrame: 0 });
		});

		everydayphoningfacilitySecretDoorBtn.on("pointerout", () => {
			if(!this.isEpfAgent || this.secretDoorFirstTime) {
				return;
			}

			const doorAnim = everydayphoningfacilitySecretDoor012.anims.currentAnim ? everydayphoningfacilitySecretDoor012.anims.currentAnim.key : "";
			// the opening plays out first, like flash
			if(everydayphoningfacilitySecretDoor012.anims.isPlaying && doorAnim === "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play") {
				everydayphoningfacilitySecretDoor012.once("animationcomplete", () => {
					everydayphoningfacilitySecretDoorBtn.emit("pointerout");
				});

				return;
			}

			// only an open door closes, a finished opening counts as open
			if(doorAnim !== "everydayphoningfacility_secret_door01_2_secret_door_btn_over_play" && doorAnim !== "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play") {
				return;
			}

			everydayphoningfacilitySecretDoor0218.chain();
			everydayphoningfacilitySecretDoor0218.play("everydayphoningfacility_secret_door02_18_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0218.chain({ key: "everydayphoningfacility_secret_door02_18_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0220.chain();
			everydayphoningfacilitySecretDoor0220.play("everydayphoningfacility_secret_door02_20_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0220.chain({ key: "everydayphoningfacility_secret_door02_20_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0221.chain();
			everydayphoningfacilitySecretDoor0221.play("everydayphoningfacility_secret_door02_21_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0221.chain({ key: "everydayphoningfacility_secret_door02_21_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0222.chain();
			everydayphoningfacilitySecretDoor0222.play("everydayphoningfacility_secret_door02_22_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0222.chain({ key: "everydayphoningfacility_secret_door02_22_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0223.chain();
			everydayphoningfacilitySecretDoor0223.play("everydayphoningfacility_secret_door02_23_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0223.chain({ key: "everydayphoningfacility_secret_door02_23_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0224.chain();
			everydayphoningfacilitySecretDoor0224.play("everydayphoningfacility_secret_door02_24_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0224.chain({ key: "everydayphoningfacility_secret_door02_24_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0225.chain();
			everydayphoningfacilitySecretDoor0225.play("everydayphoningfacility_secret_door02_25_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0225.chain({ key: "everydayphoningfacility_secret_door02_25_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0226.chain();
			everydayphoningfacilitySecretDoor0226.play("everydayphoningfacility_secret_door02_26_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0226.chain({ key: "everydayphoningfacility_secret_door02_26_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0227.chain();
			everydayphoningfacilitySecretDoor0227.play("everydayphoningfacility_secret_door02_27_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0227.chain({ key: "everydayphoningfacility_secret_door02_27_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0228.chain();
			everydayphoningfacilitySecretDoor0228.play("everydayphoningfacility_secret_door02_28_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0228.chain({ key: "everydayphoningfacility_secret_door02_28_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0229.chain();
			everydayphoningfacilitySecretDoor0229.play("everydayphoningfacility_secret_door02_29_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0229.chain({ key: "everydayphoningfacility_secret_door02_29_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0230.chain();
			everydayphoningfacilitySecretDoor0230.play("everydayphoningfacility_secret_door02_30_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0230.chain({ key: "everydayphoningfacility_secret_door02_30_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0231.chain();
			everydayphoningfacilitySecretDoor0231.play("everydayphoningfacility_secret_door02_31_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0231.chain({ key: "everydayphoningfacility_secret_door02_31_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0232.chain();
			everydayphoningfacilitySecretDoor0232.play("everydayphoningfacility_secret_door02_32_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0232.chain({ key: "everydayphoningfacility_secret_door02_32_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0233.chain();
			everydayphoningfacilitySecretDoor0233.play("everydayphoningfacility_secret_door02_33_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0233.chain({ key: "everydayphoningfacility_secret_door02_33_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0234.chain();
			everydayphoningfacilitySecretDoor0234.play("everydayphoningfacility_secret_door02_34_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0234.chain({ key: "everydayphoningfacility_secret_door02_34_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0235.chain();
			everydayphoningfacilitySecretDoor0235.play("everydayphoningfacility_secret_door02_35_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0235.chain({ key: "everydayphoningfacility_secret_door02_35_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0236.chain();
			everydayphoningfacilitySecretDoor0236.play("everydayphoningfacility_secret_door02_36_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0236.chain({ key: "everydayphoningfacility_secret_door02_36_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0237.chain();
			everydayphoningfacilitySecretDoor0237.play("everydayphoningfacility_secret_door02_37_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0237.chain({ key: "everydayphoningfacility_secret_door02_37_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor0238.chain();
			everydayphoningfacilitySecretDoor0238.play("everydayphoningfacility_secret_door02_38_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor0238.chain({ key: "everydayphoningfacility_secret_door02_38_idle_play", startFrame: 134 });
			everydayphoningfacilitySecretDoor012.chain();
			everydayphoningfacilitySecretDoor012.play("everydayphoningfacility_secret_door01_2_secret_door_btn_out_play");
			everydayphoningfacilitySecretDoor012.chain({ key: "everydayphoningfacility_secret_door01_2_idle_play", startFrame: 0 });
		});

		everydayphoningfacilitySecretDoorBtn.on("pointerup", (pointer) => {
			secretDoorRelease(this, pointer);
		});

		everydayphoningfacilityPhoneBtn.on("pointerup", (pointer) => {
			phoneRelease(this, pointer);
		});

		everydayphoningfacilityChairReception01Btn.on("pointerup", () => {
			walkToPoint(this, 604, 380);
		});

		everydayphoningfacilityChairReception02Btn.on("pointerup", () => {
			walkToPoint(this, 766, 396);
		});

		everydayphoningfacilityChairClient01Btn.on("pointerup", () => {
			walkToPoint(this, 1112, 504);
		});

		everydayphoningfacilityChairClient02Btn.on("pointerup", () => {
			walkToPoint(this, 1154, 592);
		});

		everydayphoningfacilityChairBossBtn.on("pointerup", () => {
			walkToPoint(this, 1376, 480);
		});

		everydayphoningfacilityChairWorker01Btn.on("pointerup", () => {
			walkToPoint(this, 670, 716);
		});

		everydayphoningfacilityChairWorker02Btn.on("pointerup", () => {
			walkToPoint(this, 754, 772);
		});

		everydayphoningfacilityChairWorker03Btn.on("pointerup", () => {
			walkToPoint(this, 862, 720);
		});

		everydayphoningfacilityChairWorker04Btn.on("pointerup", () => {
			walkToPoint(this, 1120, 760);
		});

		everydayphoningfacilityChairWorker05Btn.on("pointerup", () => {
			walkToPoint(this, 1206, 722);
		});

		everydayphoningfacilityExitVillageBtn.on("pointerup", () => {
			walkToPoint(this, 160, 460);
		});
		// All interactive events end here

		this.audioManager.play(EVERYDAY_PHONING_FACILITY_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
