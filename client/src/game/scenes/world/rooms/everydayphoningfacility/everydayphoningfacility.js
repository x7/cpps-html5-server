import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_AGENT_LOBBY, SCENE_ROOM_EVERYDAY_PHONING_FACILITY, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "everydayphoningfacility",
			paths: ["assets/world/rooms/everydayphoningfacility/everydayphoningfacility-pack.json"]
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
	}

	createContent() {
		// everydayphoningfacility_block
		const everydayphoningfacility_block = this.add.image(0, 0, "everydayphoningfacility", "DefineSprite_23");
		everydayphoningfacility_block.setOrigin(0, 0);
		everydayphoningfacility_block.visible = false;

		// everydayphoningfacility_village
		const everydayphoningfacility_village = this.add.image(40, 366, "everydayphoningfacility", "DefineSprite_25");
		everydayphoningfacility_village.setOrigin(0, 0);
		everydayphoningfacility_village.visible = false;

		// everydayphoningfacility_agent_command
		const everydayphoningfacility_agent_command = this.add.image(650, 278.1, "everydayphoningfacility", "DefineSprite_27");
		everydayphoningfacility_agent_command.setOrigin(0, 0);
		everydayphoningfacility_agent_command.visible = false;

		// everydayphoningfacility_become_agent
		const everydayphoningfacility_become_agent = this.add.image(990, 360, "everydayphoningfacility", "DefineSprite_29");
		everydayphoningfacility_become_agent.setOrigin(0, 0);
		everydayphoningfacility_become_agent.visible = false;

		// everydayphoningfacility_secret_door02
		const everydayphoningfacility_secret_door02 = this.add.image(535.6, 43.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_idle_0001");
		everydayphoningfacility_secret_door02.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_2
		const everydayphoningfacility_secret_door02_2 = this.add.sprite(756.4, 80.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_2_idle_0001");
		everydayphoningfacility_secret_door02_2.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_3
		const everydayphoningfacility_secret_door02_3 = this.add.sprite(781.4, 80.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_3_idle_0001");
		everydayphoningfacility_secret_door02_3.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_4
		const everydayphoningfacility_secret_door02_4 = this.add.sprite(806.4, 79.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_4_idle_0001");
		everydayphoningfacility_secret_door02_4.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_5
		const everydayphoningfacility_secret_door02_5 = this.add.sprite(831.4, 77.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_5_idle_0001");
		everydayphoningfacility_secret_door02_5.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_6
		const everydayphoningfacility_secret_door02_6 = this.add.sprite(856.4, 75.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_6_idle_0001");
		everydayphoningfacility_secret_door02_6.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_7
		const everydayphoningfacility_secret_door02_7 = this.add.sprite(881.4, 72.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_7_idle_0001");
		everydayphoningfacility_secret_door02_7.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_8
		const everydayphoningfacility_secret_door02_8 = this.add.sprite(906.4, 67.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_8_idle_0001");
		everydayphoningfacility_secret_door02_8.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_9
		const everydayphoningfacility_secret_door02_9 = this.add.sprite(931.4, 62.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_9_idle_0001");
		everydayphoningfacility_secret_door02_9.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_10
		const everydayphoningfacility_secret_door02_10 = this.add.sprite(581.4, 62.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_10_idle_0001");
		everydayphoningfacility_secret_door02_10.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_11
		const everydayphoningfacility_secret_door02_11 = this.add.sprite(606.4, 67.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_11_idle_0001");
		everydayphoningfacility_secret_door02_11.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_12
		const everydayphoningfacility_secret_door02_12 = this.add.sprite(631.4, 72.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_12_idle_0001");
		everydayphoningfacility_secret_door02_12.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_13
		const everydayphoningfacility_secret_door02_13 = this.add.sprite(656.4, 75.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_13_idle_0001");
		everydayphoningfacility_secret_door02_13.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_14
		const everydayphoningfacility_secret_door02_14 = this.add.sprite(681.4, 77.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_14_idle_0001");
		everydayphoningfacility_secret_door02_14.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_15
		const everydayphoningfacility_secret_door02_15 = this.add.sprite(706.4, 79.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_15_idle_0001");
		everydayphoningfacility_secret_door02_15.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_16
		const everydayphoningfacility_secret_door02_16 = this.add.sprite(731.4, 80.4, "everydayphoningfacility", "everydayphoningfacility_secret_door02_16_idle_0001");
		everydayphoningfacility_secret_door02_16.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_17
		const everydayphoningfacility_secret_door02_17 = this.add.sprite(550, 72, "everydayphoningfacility", "everydayphoningfacility_secret_door02_17_idle_0001");
		everydayphoningfacility_secret_door02_17.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_18
		const everydayphoningfacility_secret_door02_18 = this.add.sprite(595.6, -209.9, "everydayphoningfacility", "everydayphoningfacility_secret_door02_18_idle_0001");
		everydayphoningfacility_secret_door02_18.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_19
		const everydayphoningfacility_secret_door02_19 = this.add.sprite(697, -206.3, "everydayphoningfacility", "everydayphoningfacility_secret_door02_19_idle_0001");
		everydayphoningfacility_secret_door02_19.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_20
		const everydayphoningfacility_secret_door02_20 = this.add.sprite(820, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_20_idle_0001");
		everydayphoningfacility_secret_door02_20.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_21
		const everydayphoningfacility_secret_door02_21 = this.add.sprite(691.5, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_21_idle_0001");
		everydayphoningfacility_secret_door02_21.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_22
		const everydayphoningfacility_secret_door02_22 = this.add.sprite(691.5, 1.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_22_idle_0001");
		everydayphoningfacility_secret_door02_22.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_22_cover
		const everydayphoningfacility_secret_door02_22_cover = this.add.image(535.6, 43.5, "everydayphoningfacility", "everydayphoningfacility_secret_door02_22_cover_idle_0001");
		everydayphoningfacility_secret_door02_22_cover.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_23
		const everydayphoningfacility_secret_door02_23 = this.add.sprite(695.0584, -147.6148, "everydayphoningfacility", "everydayphoningfacility_secret_door02_23_idle_0001");
		everydayphoningfacility_secret_door02_23.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_24
		const everydayphoningfacility_secret_door02_24 = this.add.sprite(696.7, 108, "everydayphoningfacility", "everydayphoningfacility_secret_door02_24_idle_0001");
		everydayphoningfacility_secret_door02_24.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_25
		const everydayphoningfacility_secret_door02_25 = this.add.sprite(728, 99.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_25_idle_0001");
		everydayphoningfacility_secret_door02_25.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_26
		const everydayphoningfacility_secret_door02_26 = this.add.sprite(759.9529, 100, "everydayphoningfacility", "everydayphoningfacility_secret_door02_26_idle_0001");
		everydayphoningfacility_secret_door02_26.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_27
		const everydayphoningfacility_secret_door02_27 = this.add.sprite(727.9602, 131.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_27_idle_0001");
		everydayphoningfacility_secret_door02_27.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_28
		const everydayphoningfacility_secret_door02_28 = this.add.sprite(760, 132, "everydayphoningfacility", "everydayphoningfacility_secret_door02_28_idle_0001");
		everydayphoningfacility_secret_door02_28.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_29
		const everydayphoningfacility_secret_door02_29 = this.add.sprite(695.9529, 132, "everydayphoningfacility", "everydayphoningfacility_secret_door02_29_idle_0001");
		everydayphoningfacility_secret_door02_29.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_30
		const everydayphoningfacility_secret_door02_30 = this.add.sprite(792, 131.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_30_idle_0001");
		everydayphoningfacility_secret_door02_30.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_31
		const everydayphoningfacility_secret_door02_31 = this.add.sprite(728, 163.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_31_idle_0001");
		everydayphoningfacility_secret_door02_31.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_32
		const everydayphoningfacility_secret_door02_32 = this.add.sprite(759.9602, 163.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_32_idle_0001");
		everydayphoningfacility_secret_door02_32.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_33
		const everydayphoningfacility_secret_door02_33 = this.add.sprite(695.9529, 164, "everydayphoningfacility", "everydayphoningfacility_secret_door02_33_idle_0001");
		everydayphoningfacility_secret_door02_33.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_34
		const everydayphoningfacility_secret_door02_34 = this.add.sprite(791.9514, 163.9999, "everydayphoningfacility", "everydayphoningfacility_secret_door02_34_idle_0001");
		everydayphoningfacility_secret_door02_34.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_35
		const everydayphoningfacility_secret_door02_35 = this.add.sprite(712, 196, "everydayphoningfacility", "everydayphoningfacility_secret_door02_35_idle_0001");
		everydayphoningfacility_secret_door02_35.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_36
		const everydayphoningfacility_secret_door02_36 = this.add.sprite(743.9602, 195.9537, "everydayphoningfacility", "everydayphoningfacility_secret_door02_36_idle_0001");
		everydayphoningfacility_secret_door02_36.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_37
		const everydayphoningfacility_secret_door02_37 = this.add.sprite(776, 196, "everydayphoningfacility", "everydayphoningfacility_secret_door02_37_idle_0001");
		everydayphoningfacility_secret_door02_37.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_38
		const everydayphoningfacility_secret_door02_38 = this.add.sprite(744, 227.9503, "everydayphoningfacility", "everydayphoningfacility_secret_door02_38_idle_0001");
		everydayphoningfacility_secret_door02_38.setOrigin(0, 0);

		// everydayphoningfacility_secret_door02_38_cover
		const everydayphoningfacility_secret_door02_38_cover = this.add.image(550, 140, "everydayphoningfacility", "everydayphoningfacility_secret_door02_38_cover_idle_0001");
		everydayphoningfacility_secret_door02_38_cover.setOrigin(0, 0);

		// everydayphoningfacility_phone_wall
		const everydayphoningfacility_phone_wall = this.add.sprite(986, -170, "everydayphoningfacility", "DefineSprite_107/DefineSprite_107_0001");
		everydayphoningfacility_phone_wall.setOrigin(0, 0);

		// everydayphoningfacility_background_128
		const everydayphoningfacility_background_128 = this.add.image(-121, -21, "everydayphoningfacility", "DefineSprite_128");
		everydayphoningfacility_background_128.setOrigin(0, 0);

		// everydayphoningfacility_phone
		const everydayphoningfacility_phone = this.add.image(984.5, 110.5, "everydayphoningfacility", "everydayphoningfacility_phone_idle_0001");
		everydayphoningfacility_phone.setOrigin(0, 0);

		// everydayphoningfacility_phone_2
		const everydayphoningfacility_phone_2 = this.add.sprite(1024.8, 268.5, "everydayphoningfacility", "everydayphoningfacility_phone_2_idle_0001");
		everydayphoningfacility_phone_2.setOrigin(0, 0);

		// everydayphoningfacility_phone_3
		const everydayphoningfacility_phone_3 = this.add.sprite(1022.1818, 322.1, "everydayphoningfacility", "everydayphoningfacility_phone_3_idle_0001");
		everydayphoningfacility_phone_3.setOrigin(0, 0);

		// everydayphoningfacility_phone_4
		const everydayphoningfacility_phone_4 = this.add.sprite(1031.8054, 267.6329, "everydayphoningfacility", "everydayphoningfacility_phone_4_idle_0001");
		everydayphoningfacility_phone_4.setOrigin(0, 0);

		// everydayphoningfacility_phone_btn
		const everydayphoningfacility_phone_btn = this.add.zone(1075.8, 272.65, 184.8, 325.3);

		// everydayphoningfacility_phone_btn_up
		const everydayphoningfacility_phone_btn_up = this.add.image(984.5, -349.5, "everydayphoningfacility", "DefineSprite_162");
		everydayphoningfacility_phone_btn_up.setOrigin(0, 0);

		// everydayphoningfacility_phone_btn_down_over
		const everydayphoningfacility_phone_btn_down_over = this.add.image(984.5, 110.5, "everydayphoningfacility", "DefineSprite_162");
		everydayphoningfacility_phone_btn_down_over.setOrigin(0, 0);
		everydayphoningfacility_phone_btn_down_over.visible = false;

		// everydayphoningfacility_secret_door01
		const everydayphoningfacility_secret_door01 = this.add.image(526.9, 264.1, "everydayphoningfacility", "everydayphoningfacility_secret_door01_idle_0001");
		everydayphoningfacility_secret_door01.setOrigin(0, 0);

		// everydayphoningfacility_secret_door01_2
		const everydayphoningfacility_secret_door01_2 = this.add.sprite(518.3221, 152.8954, "everydayphoningfacility", "everydayphoningfacility_secret_door01_2_idle_0001");
		everydayphoningfacility_secret_door01_2.setOrigin(0, 0);

		// everydayphoningfacility_secret_door_btn
		const everydayphoningfacility_secret_door_btn = this.add.image(540, 44, "everydayphoningfacility", "Shape_191");
		everydayphoningfacility_secret_door_btn.setOrigin(0, 0);
		everydayphoningfacility_secret_door_btn.alpha = 0.001;

		// everydayphoningfacility_phone_screen
		const everydayphoningfacility_phone_screen = this.add.sprite(1063.9956, 199.9, "everydayphoningfacility", "everydayphoningfacility_phone_screen_idle_0001");
		everydayphoningfacility_phone_screen.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_3
		const everydayphoningfacility_phone_screen_3 = this.add.sprite(1111.9529, 200, "everydayphoningfacility", "everydayphoningfacility_phone_screen_3_idle_0001");
		everydayphoningfacility_phone_screen_3.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_4
		const everydayphoningfacility_phone_screen_4 = this.add.sprite(1144, 200, "everydayphoningfacility", "everydayphoningfacility_phone_screen_4_idle_0001");
		everydayphoningfacility_phone_screen_4.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_5
		const everydayphoningfacility_phone_screen_5 = this.add.sprite(1112, 231.9503, "everydayphoningfacility", "everydayphoningfacility_phone_screen_5_idle_0001");
		everydayphoningfacility_phone_screen_5.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_6
		const everydayphoningfacility_phone_screen_6 = this.add.sprite(1143.9602, 231.9537, "everydayphoningfacility", "everydayphoningfacility_phone_screen_6_idle_0001");
		everydayphoningfacility_phone_screen_6.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_7
		const everydayphoningfacility_phone_screen_7 = this.add.sprite(1111.9602, 263.9537, "everydayphoningfacility", "everydayphoningfacility_phone_screen_7_idle_0001");
		everydayphoningfacility_phone_screen_7.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_8
		const everydayphoningfacility_phone_screen_8 = this.add.sprite(1144, 264, "everydayphoningfacility", "everydayphoningfacility_phone_screen_8_idle_0001");
		everydayphoningfacility_phone_screen_8.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_9
		const everydayphoningfacility_phone_screen_9 = this.add.sprite(1111.9529, 296, "everydayphoningfacility", "everydayphoningfacility_phone_screen_9_idle_0001");
		everydayphoningfacility_phone_screen_9.setOrigin(0, 0);

		// everydayphoningfacility_phone_screen_10
		const everydayphoningfacility_phone_screen_10 = this.add.sprite(1144, 295.9503, "everydayphoningfacility", "everydayphoningfacility_phone_screen_10_idle_0001");
		everydayphoningfacility_phone_screen_10.setOrigin(0, 0);

		// everydayphoningfacility_exit_village_btn
		const everydayphoningfacility_exit_village_btn = this.add.image(6, 120.9, "everydayphoningfacility", "Shape_268");
		everydayphoningfacility_exit_village_btn.setOrigin(0, 0);
		everydayphoningfacility_exit_village_btn.alpha = 0.001;

		// everydayphoningfacility_exit_village_btn_up
		const everydayphoningfacility_exit_village_btn_up = this.add.image(-172.9, 135.5, "everydayphoningfacility", "DefineSprite_260");
		everydayphoningfacility_exit_village_btn_up.setOrigin(0, 0);

		// everydayphoningfacility_exit_village_btn_down_over
		const everydayphoningfacility_exit_village_btn_down_over = this.add.image(27.1, 135.5, "everydayphoningfacility", "DefineSprite_260");
		everydayphoningfacility_exit_village_btn_down_over.setOrigin(0, 0);
		everydayphoningfacility_exit_village_btn_down_over.visible = false;

		// everydayphoningfacility_exit_village_btn_up_2
		const everydayphoningfacility_exit_village_btn_up_2 = this.add.image(27.1, 135.5, "everydayphoningfacility", "DefineSprite_267");
		everydayphoningfacility_exit_village_btn_up_2.setOrigin(0, 0);

		// everydayphoningfacility_exit_village_btn_down_over_2
		const everydayphoningfacility_exit_village_btn_down_over_2 = this.add.image(-172.9, 135.5, "everydayphoningfacility", "DefineSprite_267");
		everydayphoningfacility_exit_village_btn_down_over_2.setOrigin(0, 0);
		everydayphoningfacility_exit_village_btn_down_over_2.visible = false;

		// everydayphoningfacility_stairs_272
		const everydayphoningfacility_stairs_272 = this.add.image(5.5, 121, "everydayphoningfacility", "DefineSprite_272");
		everydayphoningfacility_stairs_272.setOrigin(0, 0);

		// everydayphoningfacility_275
		const everydayphoningfacility_275 = this.add.image(434.2, 560.5, "everydayphoningfacility", "DefineSprite_275");
		everydayphoningfacility_275.setOrigin(0, 0);

		// everydayphoningfacility_286
		const everydayphoningfacility_286 = this.add.sprite(460.9, 589.2, "everydayphoningfacility", "DefineSprite_286/DefineSprite_286_0001");
		everydayphoningfacility_286.setOrigin(0, 0);

		// everydayphoningfacility_288
		const everydayphoningfacility_288 = this.add.image(445.6, 571.1, "everydayphoningfacility", "DefineSprite_288");
		everydayphoningfacility_288.setOrigin(0, 0);

		// everydayphoningfacility_291
		const everydayphoningfacility_291 = this.add.image(165.6, 622, "everydayphoningfacility", "DefineSprite_291");
		everydayphoningfacility_291.setOrigin(0, 0);

		// everydayphoningfacility_293
		const everydayphoningfacility_293 = this.add.image(23.2, 448.9, "everydayphoningfacility", "DefineSprite_293");
		everydayphoningfacility_293.setOrigin(0, 0);

		// everydayphoningfacility_296
		const everydayphoningfacility_296 = this.add.image(87.3, 472, "everydayphoningfacility", "DefineSprite_296");
		everydayphoningfacility_296.setOrigin(0, 0);

		// everydayphoningfacility_304
		const everydayphoningfacility_304 = this.add.image(-4.8, 412.1, "everydayphoningfacility", "DefineSprite_304");
		everydayphoningfacility_304.setOrigin(0, 0);

		// everydayphoningfacility_308
		const everydayphoningfacility_308 = this.add.image(1289.6, 356.6, "everydayphoningfacility", "DefineSprite_308");
		everydayphoningfacility_308.setOrigin(0, 0);

		// everydayphoningfacility_310
		const everydayphoningfacility_310 = this.add.image(1386.3, 381.5, "everydayphoningfacility", "DefineSprite_310");
		everydayphoningfacility_310.setOrigin(0, 0);

		// everydayphoningfacility_327
		const everydayphoningfacility_327 = this.add.image(1035.3, 335.8, "everydayphoningfacility", "DefineSprite_327");
		everydayphoningfacility_327.setOrigin(0, 0);

		// everydayphoningfacility_329
		const everydayphoningfacility_329 = this.add.image(1209.9, 484, "everydayphoningfacility", "DefineSprite_329");
		everydayphoningfacility_329.setOrigin(0, 0);

		// everydayphoningfacility_331
		const everydayphoningfacility_331 = this.add.image(1105.5, 565.9, "everydayphoningfacility", "DefineSprite_331");
		everydayphoningfacility_331.setOrigin(0, 0);

		// everydayphoningfacility_333
		const everydayphoningfacility_333 = this.add.image(1082.1, 541.4, "everydayphoningfacility", "DefineSprite_333");
		everydayphoningfacility_333.setOrigin(0, 0);

		// everydayphoningfacility_335
		const everydayphoningfacility_335 = this.add.image(561.7, 311.4, "everydayphoningfacility", "DefineSprite_335");
		everydayphoningfacility_335.setOrigin(0, 0);

		// everydayphoningfacility_337
		const everydayphoningfacility_337 = this.add.image(723.7, 323.6, "everydayphoningfacility", "DefineSprite_337");
		everydayphoningfacility_337.setOrigin(0, 0);

		// everydayphoningfacility_339
		const everydayphoningfacility_339 = this.add.image(454.4, 280.3, "everydayphoningfacility", "DefineSprite_339");
		everydayphoningfacility_339.setOrigin(0, 0);

		// everydayphoningfacility_341
		const everydayphoningfacility_341 = this.add.image(547.1, 373.9, "everydayphoningfacility", "DefineSprite_341");
		everydayphoningfacility_341.setOrigin(0, 0);

		// everydayphoningfacility_343
		const everydayphoningfacility_343 = this.add.image(630.6, 637.8, "everydayphoningfacility", "DefineSprite_343");
		everydayphoningfacility_343.setOrigin(0, 0);

		// everydayphoningfacility_345
		const everydayphoningfacility_345 = this.add.image(698.2, 692.7, "everydayphoningfacility", "DefineSprite_345");
		everydayphoningfacility_345.setOrigin(0, 0);

		// everydayphoningfacility_347
		const everydayphoningfacility_347 = this.add.image(804, 640.2, "everydayphoningfacility", "DefineSprite_347");
		everydayphoningfacility_347.setOrigin(0, 0);

		// everydayphoningfacility_349
		const everydayphoningfacility_349 = this.add.image(1141.1, 646, "everydayphoningfacility", "DefineSprite_349");
		everydayphoningfacility_349.setOrigin(0, 0);

		// everydayphoningfacility_351
		const everydayphoningfacility_351 = this.add.image(1068.9, 680, "everydayphoningfacility", "DefineSprite_351");
		everydayphoningfacility_351.setOrigin(0, 0);

		// everydayphoningfacility_workers_desks_377
		const everydayphoningfacility_workers_desks_377 = this.add.image(168.5, 517.3, "everydayphoningfacility", "DefineSprite_377");
		everydayphoningfacility_workers_desks_377.setOrigin(0, 0);

		// everydayphoningfacility_clock
		const everydayphoningfacility_clock = this.add.image(1384.1436, 678.6436, "everydayphoningfacility", "everydayphoningfacility_clock_idle_0001");
		everydayphoningfacility_clock.setOrigin(0, 0);
		everydayphoningfacility_clock.angle = 29.9999;

		// everydayphoningfacility_clock_2
		const everydayphoningfacility_clock_2 = this.add.sprite(1384.8132, 681.1426, "everydayphoningfacility", "everydayphoningfacility_clock_2_idle_0001");
		everydayphoningfacility_clock_2.setOrigin(0, 0);
		everydayphoningfacility_clock_2.angle = 29.9999;

		// everydayphoningfacility_clock_3
		const everydayphoningfacility_clock_3 = this.add.sprite(1386.1383, 686.0883, "everydayphoningfacility", "everydayphoningfacility_clock_3_idle_0001");
		everydayphoningfacility_clock_3.setOrigin(0, 0);
		everydayphoningfacility_clock_3.angle = 29.9999;

		// everydayphoningfacility_clock_3_cover
		const everydayphoningfacility_clock_3_cover = this.add.image(1388.5359, 695.0359, "everydayphoningfacility", "everydayphoningfacility_clock_3_cover_idle_0001");
		everydayphoningfacility_clock_3_cover.setOrigin(0, 0);
		everydayphoningfacility_clock_3_cover.angle = 29.9999;

		// everydayphoningfacility_workers_desks_388
		const everydayphoningfacility_workers_desks_388 = this.add.sprite(1395.6, 648.8, "everydayphoningfacility", "DefineSprite_388/DefineSprite_388_0001");
		everydayphoningfacility_workers_desks_388.setOrigin(0, 0);

		// everydayphoningfacility_foreground_396
		const everydayphoningfacility_foreground_396 = this.add.image(-122.5, -22.5, "everydayphoningfacility", "DefineSprite_396");
		everydayphoningfacility_foreground_396.setOrigin(0, 0);

		// everydayphoningfacility_tv
		const everydayphoningfacility_tv = this.add.image(393.5, -21.5, "everydayphoningfacility", "everydayphoningfacility_tv_idle_0001");
		everydayphoningfacility_tv.setOrigin(0, 0);

		// everydayphoningfacility_tv_2
		const everydayphoningfacility_tv_2 = this.add.sprite(310, -121, "everydayphoningfacility", "everydayphoningfacility_tv_2_idle_0001");
		everydayphoningfacility_tv_2.setOrigin(0, 0);

		// everydayphoningfacility_tv_3
		const everydayphoningfacility_tv_3 = this.add.sprite(408, 67.9503, "everydayphoningfacility", "everydayphoningfacility_tv_3_idle_0001");
		everydayphoningfacility_tv_3.setOrigin(0, 0);

		// everydayphoningfacility_tv_4
		const everydayphoningfacility_tv_4 = this.add.sprite(439.9602, 75.9537, "everydayphoningfacility", "everydayphoningfacility_tv_4_idle_0001");
		everydayphoningfacility_tv_4.setOrigin(0, 0);

		// everydayphoningfacility_tv_5
		const everydayphoningfacility_tv_5 = this.add.sprite(471.9529, 80, "everydayphoningfacility", "everydayphoningfacility_tv_5_idle_0001");
		everydayphoningfacility_tv_5.setOrigin(0, 0);

		// everydayphoningfacility_tv_6
		const everydayphoningfacility_tv_6 = this.add.sprite(504, 84, "everydayphoningfacility", "everydayphoningfacility_tv_6_idle_0001");
		everydayphoningfacility_tv_6.setOrigin(0, 0);

		// everydayphoningfacility_tv_7
		const everydayphoningfacility_tv_7 = this.add.sprite(407.9529, 100, "everydayphoningfacility", "everydayphoningfacility_tv_7_idle_0001");
		everydayphoningfacility_tv_7.setOrigin(0, 0);

		// everydayphoningfacility_tv_8
		const everydayphoningfacility_tv_8 = this.add.sprite(440, 107.9503, "everydayphoningfacility", "everydayphoningfacility_tv_8_idle_0001");
		everydayphoningfacility_tv_8.setOrigin(0, 0);

		// everydayphoningfacility_tv_9
		const everydayphoningfacility_tv_9 = this.add.sprite(471.9602, 111.9537, "everydayphoningfacility", "everydayphoningfacility_tv_9_idle_0001");
		everydayphoningfacility_tv_9.setOrigin(0, 0);

		// everydayphoningfacility_tv_10
		const everydayphoningfacility_tv_10 = this.add.sprite(504, 115.9503, "everydayphoningfacility", "everydayphoningfacility_tv_10_idle_0001");
		everydayphoningfacility_tv_10.setOrigin(0, 0);

		// everydayphoningfacility_tv_11
		const everydayphoningfacility_tv_11 = this.add.sprite(407.9602, 131.9537, "everydayphoningfacility", "everydayphoningfacility_tv_11_idle_0001");
		everydayphoningfacility_tv_11.setOrigin(0, 0);

		// everydayphoningfacility_tv_12
		const everydayphoningfacility_tv_12 = this.add.sprite(440, 140, "everydayphoningfacility", "everydayphoningfacility_tv_12_idle_0001");
		everydayphoningfacility_tv_12.setOrigin(0, 0);

		// everydayphoningfacility_tv_13
		const everydayphoningfacility_tv_13 = this.add.sprite(471.9529, 144, "everydayphoningfacility", "everydayphoningfacility_tv_13_idle_0001");
		everydayphoningfacility_tv_13.setOrigin(0, 0);

		// everydayphoningfacility_tv_14
		const everydayphoningfacility_tv_14 = this.add.sprite(504, 148.0001, "everydayphoningfacility", "everydayphoningfacility_tv_14_idle_0001");
		everydayphoningfacility_tv_14.setOrigin(0, 0);

		// everydayphoningfacility_tv_14_cover
		const everydayphoningfacility_tv_14_cover = this.add.image(393.5, -21.5, "everydayphoningfacility", "everydayphoningfacility_tv_14_cover_idle_0001");
		everydayphoningfacility_tv_14_cover.setOrigin(0, 0);

		// everydayphoningfacility_tv_btn
		const everydayphoningfacility_tv_btn = this.add.image(395, 70.1, "everydayphoningfacility", "Shape_445");
		everydayphoningfacility_tv_btn.setOrigin(0, 0);
		everydayphoningfacility_tv_btn.alpha = 0.001;

		// everydayphoningfacility_chair_reception01_btn
		const everydayphoningfacility_chair_reception01_btn = this.add.image(564, 356, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_reception01_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_reception01_btn.scaleY = 0.75;
		everydayphoningfacility_chair_reception01_btn.alpha = 0.001;

		// everydayphoningfacility_chair_reception02_btn
		const everydayphoningfacility_chair_reception02_btn = this.add.image(724, 368, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_reception02_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_reception02_btn.scaleY = 0.75;
		everydayphoningfacility_chair_reception02_btn.alpha = 0.001;

		// everydayphoningfacility_chair_client01_btn
		const everydayphoningfacility_chair_client01_btn = this.add.image(1064, 482, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_client01_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_client01_btn.scaleX = 1.25;
		everydayphoningfacility_chair_client01_btn.scaleY = 0.75;
		everydayphoningfacility_chair_client01_btn.alpha = 0.001;

		// everydayphoningfacility_chair_client02_btn
		const everydayphoningfacility_chair_client02_btn = this.add.image(1108, 568, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_client02_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_client02_btn.scaleX = 1.25;
		everydayphoningfacility_chair_client02_btn.scaleY = 0.75;
		everydayphoningfacility_chair_client02_btn.alpha = 0.001;

		// everydayphoningfacility_chair_boss_btn
		const everydayphoningfacility_chair_boss_btn = this.add.image(1298, 452, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_boss_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_boss_btn.scaleX = 1.5;
		everydayphoningfacility_chair_boss_btn.scaleY = 0.75;
		everydayphoningfacility_chair_boss_btn.alpha = 0.001;

		// everydayphoningfacility_chair_worker05_btn
		const everydayphoningfacility_chair_worker05_btn = this.add.image(1166, 692, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_worker05_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_worker05_btn.scaleY = 0.75;
		everydayphoningfacility_chair_worker05_btn.alpha = 0.001;

		// everydayphoningfacility_chair_worker04_btn
		const everydayphoningfacility_chair_worker04_btn = this.add.image(1071, 730, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_worker04_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_worker04_btn.scaleX = 1.125;
		everydayphoningfacility_chair_worker04_btn.scaleY = 0.75;
		everydayphoningfacility_chair_worker04_btn.alpha = 0.001;

		// everydayphoningfacility_chair_worker03_btn
		const everydayphoningfacility_chair_worker03_btn = this.add.image(815, 688, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_worker03_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_worker03_btn.scaleX = 1.125;
		everydayphoningfacility_chair_worker03_btn.scaleY = 0.75;
		everydayphoningfacility_chair_worker03_btn.alpha = 0.001;

		// everydayphoningfacility_chair_worker02_btn
		const everydayphoningfacility_chair_worker02_btn = this.add.image(709, 744, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_worker02_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_worker02_btn.scaleX = 1.125;
		everydayphoningfacility_chair_worker02_btn.scaleY = 0.75;
		everydayphoningfacility_chair_worker02_btn.alpha = 0.001;

		// everydayphoningfacility_chair_worker01_btn
		const everydayphoningfacility_chair_worker01_btn = this.add.image(625, 682, "everydayphoningfacility", "Shape_449");
		everydayphoningfacility_chair_worker01_btn.setOrigin(0, 0);
		everydayphoningfacility_chair_worker01_btn.scaleX = 1.125;
		everydayphoningfacility_chair_worker01_btn.scaleY = 0.75;
		everydayphoningfacility_chair_worker01_btn.alpha = 0.001;

		// everydayphoningfacility_452
		const everydayphoningfacility_452 = this.add.image(-120, -80, "everydayphoningfacility", "DefineSprite_452");
		everydayphoningfacility_452.setOrigin(0, 0);

		// Creating animations starts here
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
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_out",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_phone_btn_out_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_phone_btn_out_",
			"frames": Array.from({ length: 95 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_3_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_3_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_3_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_3_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_3_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_3_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_3_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_3_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_3_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_4_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_4_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_4_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_4_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_4_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_4_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_4_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_4_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_4_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_5_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_5_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_5_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_5_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_5_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_5_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_5_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_5_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_5_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_6_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_6_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_6_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_6_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_6_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_6_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_6_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_6_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_6_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_7_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_7_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_7_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_7_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_7_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_7_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_7_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_7_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_7_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_8_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_8_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_8_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_8_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_8_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_8_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_8_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_8_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_8_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_9_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_9_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_9_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_9_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_9_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_9_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_9_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_9_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_9_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_10_idle",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_10_idle_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_10_idle_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_10_phone_btn_over_in",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_10_phone_btn_over_in_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_10_phone_btn_over_in_",
			"frames": Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "everydayphoningfacility_phone_screen_10_phone_btn_over",
			"phaserAnimationKey": "everydayphoningfacility_phone_screen_10_phone_btn_over_play",
			"textureKey": "everydayphoningfacility",
			"framePrefix": "everydayphoningfacility_phone_screen_10_phone_btn_over_",
			"frames": Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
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

		everydayphoningfacility_secret_door02_2.play("everydayphoningfacility_secret_door02_2_idle_play");
		everydayphoningfacility_secret_door02_3.play("everydayphoningfacility_secret_door02_3_idle_play");
		everydayphoningfacility_secret_door02_4.play("everydayphoningfacility_secret_door02_4_idle_play");
		everydayphoningfacility_secret_door02_5.play("everydayphoningfacility_secret_door02_5_idle_play");
		everydayphoningfacility_secret_door02_6.play("everydayphoningfacility_secret_door02_6_idle_play");
		everydayphoningfacility_secret_door02_7.play("everydayphoningfacility_secret_door02_7_idle_play");
		everydayphoningfacility_secret_door02_8.play("everydayphoningfacility_secret_door02_8_idle_play");
		everydayphoningfacility_secret_door02_9.play("everydayphoningfacility_secret_door02_9_idle_play");
		everydayphoningfacility_secret_door02_10.play("everydayphoningfacility_secret_door02_10_idle_play");
		everydayphoningfacility_secret_door02_11.play("everydayphoningfacility_secret_door02_11_idle_play");
		everydayphoningfacility_secret_door02_12.play("everydayphoningfacility_secret_door02_12_idle_play");
		everydayphoningfacility_secret_door02_13.play("everydayphoningfacility_secret_door02_13_idle_play");
		everydayphoningfacility_secret_door02_14.play("everydayphoningfacility_secret_door02_14_idle_play");
		everydayphoningfacility_secret_door02_15.play("everydayphoningfacility_secret_door02_15_idle_play");
		everydayphoningfacility_secret_door02_16.play("everydayphoningfacility_secret_door02_16_idle_play");
		everydayphoningfacility_secret_door02_17.play("everydayphoningfacility_secret_door02_17_idle_play");
		everydayphoningfacility_secret_door02_18.play("everydayphoningfacility_secret_door02_18_idle_play");
		everydayphoningfacility_secret_door02_19.play("everydayphoningfacility_secret_door02_19_idle_play");
		everydayphoningfacility_secret_door02_20.play("everydayphoningfacility_secret_door02_20_idle_play");
		everydayphoningfacility_secret_door02_21.play("everydayphoningfacility_secret_door02_21_idle_play");
		everydayphoningfacility_secret_door02_22.play("everydayphoningfacility_secret_door02_22_idle_play");
		everydayphoningfacility_secret_door02_23.play("everydayphoningfacility_secret_door02_23_idle_play");
		everydayphoningfacility_secret_door02_24.play("everydayphoningfacility_secret_door02_24_idle_play");
		everydayphoningfacility_secret_door02_25.play("everydayphoningfacility_secret_door02_25_idle_play");
		everydayphoningfacility_secret_door02_26.play("everydayphoningfacility_secret_door02_26_idle_play");
		everydayphoningfacility_secret_door02_27.play("everydayphoningfacility_secret_door02_27_idle_play");
		everydayphoningfacility_secret_door02_28.play("everydayphoningfacility_secret_door02_28_idle_play");
		everydayphoningfacility_secret_door02_29.play("everydayphoningfacility_secret_door02_29_idle_play");
		everydayphoningfacility_secret_door02_30.play("everydayphoningfacility_secret_door02_30_idle_play");
		everydayphoningfacility_secret_door02_31.play("everydayphoningfacility_secret_door02_31_idle_play");
		everydayphoningfacility_secret_door02_32.play("everydayphoningfacility_secret_door02_32_idle_play");
		everydayphoningfacility_secret_door02_33.play("everydayphoningfacility_secret_door02_33_idle_play");
		everydayphoningfacility_secret_door02_34.play("everydayphoningfacility_secret_door02_34_idle_play");
		everydayphoningfacility_secret_door02_35.play("everydayphoningfacility_secret_door02_35_idle_play");
		everydayphoningfacility_secret_door02_36.play("everydayphoningfacility_secret_door02_36_idle_play");
		everydayphoningfacility_secret_door02_37.play("everydayphoningfacility_secret_door02_37_idle_play");
		everydayphoningfacility_secret_door02_38.play("everydayphoningfacility_secret_door02_38_idle_play");
		everydayphoningfacility_phone_wall.play("everydayphoningfacility_phone_wall_animation_play");
		everydayphoningfacility_phone_2.play("everydayphoningfacility_phone_2_idle_play");
		everydayphoningfacility_phone_3.play("everydayphoningfacility_phone_3_idle_play");
		everydayphoningfacility_phone_4.play("everydayphoningfacility_phone_4_idle_play");
		everydayphoningfacility_286.play("everydayphoningfacility_286_animation_play");
		everydayphoningfacility_clock_2.play("everydayphoningfacility_clock_2_idle_play");
		everydayphoningfacility_clock_3.play("everydayphoningfacility_clock_3_idle_play");
		everydayphoningfacility_workers_desks_388.play("everydayphoningfacility_workers_desks_388_animation_play");
		// Creating animations ends here

		// everydayphoningfacility_walking_trigger
		const everydayphoningfacility_walking_trigger = this.physics.add.sprite(760, 480, "everydayphoningfacility_walking_trigger");
		everydayphoningfacility_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 480, "everydayphoningfacility_walking_trigger");
		this.triggers.push([everydayphoningfacility_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// everydayphoningfacility_village_exit
		const everydayphoningfacility_village_exit = this.physics.add.sprite(40, 366, "everydayphoningfacility", "DefineSprite_25");
		everydayphoningfacility_village_exit.setOrigin(0, 0);
		everydayphoningfacility_village_exit.alpha = 0.001;
		this.triggers.push([everydayphoningfacility_village_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE);
		}]);

		// everydayphoningfacility_agent_command_exit
		const everydayphoningfacility_agent_command_exit = this.physics.add.sprite(650, 278.1, "everydayphoningfacility", "DefineSprite_27");
		everydayphoningfacility_agent_command_exit.setOrigin(0, 0);
		everydayphoningfacility_agent_command_exit.alpha = 0.001;
		this.triggers.push([everydayphoningfacility_agent_command_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_AGENT_LOBBY);
		}]);

		// TODO: becomeAgent_mc doesn't go anywhere yet

		// Setting all interactives sprites starts here
		everydayphoningfacility_phone_btn.setInteractive({ useHandCursor: true });
		everydayphoningfacility_secret_door_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_exit_village_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		everydayphoningfacility_tv_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_reception01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_reception02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_client01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_client02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_boss_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_worker05_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_worker04_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_worker03_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_worker02_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		everydayphoningfacility_chair_worker01_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		everydayphoningfacility_phone_btn.on("pointerover", () => {
			everydayphoningfacility_phone_btn_up.visible = false;
			everydayphoningfacility_phone_btn_down_over.visible = true;
			everydayphoningfacility_phone_screen.chain();
			everydayphoningfacility_phone_screen.play("everydayphoningfacility_phone_screen_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen.chain({ key: "everydayphoningfacility_phone_screen_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_3.chain();
			everydayphoningfacility_phone_screen_3.play("everydayphoningfacility_phone_screen_3_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_3.chain({ key: "everydayphoningfacility_phone_screen_3_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_4.chain();
			everydayphoningfacility_phone_screen_4.play("everydayphoningfacility_phone_screen_4_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_4.chain({ key: "everydayphoningfacility_phone_screen_4_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_5.chain();
			everydayphoningfacility_phone_screen_5.play("everydayphoningfacility_phone_screen_5_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_5.chain({ key: "everydayphoningfacility_phone_screen_5_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_6.chain();
			everydayphoningfacility_phone_screen_6.play("everydayphoningfacility_phone_screen_6_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_6.chain({ key: "everydayphoningfacility_phone_screen_6_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_7.chain();
			everydayphoningfacility_phone_screen_7.play("everydayphoningfacility_phone_screen_7_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_7.chain({ key: "everydayphoningfacility_phone_screen_7_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_8.chain();
			everydayphoningfacility_phone_screen_8.play("everydayphoningfacility_phone_screen_8_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_8.chain({ key: "everydayphoningfacility_phone_screen_8_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_9.chain();
			everydayphoningfacility_phone_screen_9.play("everydayphoningfacility_phone_screen_9_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_9.chain({ key: "everydayphoningfacility_phone_screen_9_phone_btn_over_play", startFrame: 0 });
			everydayphoningfacility_phone_screen_10.chain();
			everydayphoningfacility_phone_screen_10.play("everydayphoningfacility_phone_screen_10_phone_btn_over_in_play");
			everydayphoningfacility_phone_screen_10.chain({ key: "everydayphoningfacility_phone_screen_10_phone_btn_over_play", startFrame: 0 });
		});

		everydayphoningfacility_phone_btn.on("pointerout", () => {
			everydayphoningfacility_phone_btn_up.visible = true;
			everydayphoningfacility_phone_btn_down_over.visible = false;
			everydayphoningfacility_phone_screen.chain();
			everydayphoningfacility_phone_screen.play("everydayphoningfacility_phone_screen_phone_btn_out_play");
			everydayphoningfacility_phone_screen.chain({ key: "everydayphoningfacility_phone_screen_idle_play", startFrame: 0 });
		});

		everydayphoningfacility_exit_village_btn.on("pointerover", () => {
			everydayphoningfacility_exit_village_btn_up.visible = false;
			everydayphoningfacility_exit_village_btn_up_2.visible = false;
			everydayphoningfacility_exit_village_btn_down_over.visible = true;
			everydayphoningfacility_exit_village_btn_down_over_2.visible = true;
			this.audioManager.play("everydayphoningfacility_sfxSideDoorOpen");
		});

		everydayphoningfacility_exit_village_btn.on("pointerout", () => {
			everydayphoningfacility_exit_village_btn_up.visible = true;
			everydayphoningfacility_exit_village_btn_up_2.visible = true;
			everydayphoningfacility_exit_village_btn_down_over.visible = false;
			everydayphoningfacility_exit_village_btn_down_over_2.visible = false;
			this.audioManager.play("everydayphoningfacility_sfxSideDoorClose");
		});

		everydayphoningfacility_tv_btn.on("pointerup", () => {
			everydayphoningfacility_tv_2.chain();
			everydayphoningfacility_tv_2.play("everydayphoningfacility_tv_2_tv_btn_up_play");
			everydayphoningfacility_tv_2.chain({ key: "everydayphoningfacility_tv_2_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_3.chain();
			everydayphoningfacility_tv_3.play("everydayphoningfacility_tv_3_tv_btn_up_play");
			everydayphoningfacility_tv_3.chain({ key: "everydayphoningfacility_tv_3_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_4.chain();
			everydayphoningfacility_tv_4.play("everydayphoningfacility_tv_4_tv_btn_up_play");
			everydayphoningfacility_tv_4.chain({ key: "everydayphoningfacility_tv_4_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_5.chain();
			everydayphoningfacility_tv_5.play("everydayphoningfacility_tv_5_tv_btn_up_play");
			everydayphoningfacility_tv_5.chain({ key: "everydayphoningfacility_tv_5_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_6.chain();
			everydayphoningfacility_tv_6.play("everydayphoningfacility_tv_6_tv_btn_up_play");
			everydayphoningfacility_tv_6.chain({ key: "everydayphoningfacility_tv_6_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_7.chain();
			everydayphoningfacility_tv_7.play("everydayphoningfacility_tv_7_tv_btn_up_play");
			everydayphoningfacility_tv_7.chain({ key: "everydayphoningfacility_tv_7_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_8.chain();
			everydayphoningfacility_tv_8.play("everydayphoningfacility_tv_8_tv_btn_up_play");
			everydayphoningfacility_tv_8.chain({ key: "everydayphoningfacility_tv_8_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_9.chain();
			everydayphoningfacility_tv_9.play("everydayphoningfacility_tv_9_tv_btn_up_play");
			everydayphoningfacility_tv_9.chain({ key: "everydayphoningfacility_tv_9_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_10.chain();
			everydayphoningfacility_tv_10.play("everydayphoningfacility_tv_10_tv_btn_up_play");
			everydayphoningfacility_tv_10.chain({ key: "everydayphoningfacility_tv_10_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_11.chain();
			everydayphoningfacility_tv_11.play("everydayphoningfacility_tv_11_tv_btn_up_play");
			everydayphoningfacility_tv_11.chain({ key: "everydayphoningfacility_tv_11_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_12.chain();
			everydayphoningfacility_tv_12.play("everydayphoningfacility_tv_12_tv_btn_up_play");
			everydayphoningfacility_tv_12.chain({ key: "everydayphoningfacility_tv_12_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_13.chain();
			everydayphoningfacility_tv_13.play("everydayphoningfacility_tv_13_tv_btn_up_play");
			everydayphoningfacility_tv_13.chain({ key: "everydayphoningfacility_tv_13_idle_play", startFrame: 0 });
			everydayphoningfacility_tv_14.chain();
			everydayphoningfacility_tv_14.play("everydayphoningfacility_tv_14_tv_btn_up_play");
			everydayphoningfacility_tv_14.chain({ key: "everydayphoningfacility_tv_14_idle_play", startFrame: 0 });
		});

		everydayphoningfacility_secret_door_btn.on("pointerover", () => {
			// only opens from rest, hovering back mid way doesn't start it over
			if(everydayphoningfacility_secret_door01_2.anims.currentAnim && everydayphoningfacility_secret_door01_2.anims.currentAnim.key !== "everydayphoningfacility_secret_door01_2_idle_play") {
				return;
			}

			everydayphoningfacility_secret_door02_18.chain();
			everydayphoningfacility_secret_door02_18.play("everydayphoningfacility_secret_door02_18_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_18.chain({ key: "everydayphoningfacility_secret_door02_18_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door02_19.chain();
			everydayphoningfacility_secret_door02_19.play("everydayphoningfacility_secret_door02_19_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_19.chain({ key: "everydayphoningfacility_secret_door02_19_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door02_20.chain();
			everydayphoningfacility_secret_door02_20.play("everydayphoningfacility_secret_door02_20_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_20.chain({ key: "everydayphoningfacility_secret_door02_20_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door02_21.chain();
			everydayphoningfacility_secret_door02_21.play("everydayphoningfacility_secret_door02_21_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_21.chain({ key: "everydayphoningfacility_secret_door02_21_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door02_22.chain();
			everydayphoningfacility_secret_door02_22.play("everydayphoningfacility_secret_door02_22_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_22.chain({ key: "everydayphoningfacility_secret_door02_22_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door02_23.chain();
			everydayphoningfacility_secret_door02_23.play("everydayphoningfacility_secret_door02_23_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door02_23.chain({ key: "everydayphoningfacility_secret_door02_23_secret_door_btn_over_play", startFrame: 0 });
			everydayphoningfacility_secret_door01_2.chain();
			everydayphoningfacility_secret_door01_2.play("everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play");
			everydayphoningfacility_secret_door01_2.chain({ key: "everydayphoningfacility_secret_door01_2_secret_door_btn_over_play", startFrame: 0 });
		});

		everydayphoningfacility_secret_door_btn.on("pointerout", () => {
			const doorAnim = everydayphoningfacility_secret_door01_2.anims.currentAnim ? everydayphoningfacility_secret_door01_2.anims.currentAnim.key : "";
			// the opening plays out first, like flash
			if(everydayphoningfacility_secret_door01_2.anims.isPlaying && doorAnim === "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play") {
				everydayphoningfacility_secret_door01_2.once("animationcomplete", () => {
					everydayphoningfacility_secret_door_btn.emit("pointerout");
				});

				return;
			}

			// only an open door closes, a finished opening counts as open
			if(doorAnim !== "everydayphoningfacility_secret_door01_2_secret_door_btn_over_play" && doorAnim !== "everydayphoningfacility_secret_door01_2_secret_door_btn_over_in_play") {
				return;
			}

			everydayphoningfacility_secret_door02_18.chain();
			everydayphoningfacility_secret_door02_18.play("everydayphoningfacility_secret_door02_18_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_18.chain({ key: "everydayphoningfacility_secret_door02_18_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_20.chain();
			everydayphoningfacility_secret_door02_20.play("everydayphoningfacility_secret_door02_20_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_20.chain({ key: "everydayphoningfacility_secret_door02_20_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_21.chain();
			everydayphoningfacility_secret_door02_21.play("everydayphoningfacility_secret_door02_21_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_21.chain({ key: "everydayphoningfacility_secret_door02_21_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_22.chain();
			everydayphoningfacility_secret_door02_22.play("everydayphoningfacility_secret_door02_22_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_22.chain({ key: "everydayphoningfacility_secret_door02_22_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_23.chain();
			everydayphoningfacility_secret_door02_23.play("everydayphoningfacility_secret_door02_23_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_23.chain({ key: "everydayphoningfacility_secret_door02_23_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_24.chain();
			everydayphoningfacility_secret_door02_24.play("everydayphoningfacility_secret_door02_24_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_24.chain({ key: "everydayphoningfacility_secret_door02_24_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_25.chain();
			everydayphoningfacility_secret_door02_25.play("everydayphoningfacility_secret_door02_25_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_25.chain({ key: "everydayphoningfacility_secret_door02_25_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_26.chain();
			everydayphoningfacility_secret_door02_26.play("everydayphoningfacility_secret_door02_26_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_26.chain({ key: "everydayphoningfacility_secret_door02_26_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_27.chain();
			everydayphoningfacility_secret_door02_27.play("everydayphoningfacility_secret_door02_27_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_27.chain({ key: "everydayphoningfacility_secret_door02_27_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_28.chain();
			everydayphoningfacility_secret_door02_28.play("everydayphoningfacility_secret_door02_28_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_28.chain({ key: "everydayphoningfacility_secret_door02_28_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_29.chain();
			everydayphoningfacility_secret_door02_29.play("everydayphoningfacility_secret_door02_29_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_29.chain({ key: "everydayphoningfacility_secret_door02_29_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_30.chain();
			everydayphoningfacility_secret_door02_30.play("everydayphoningfacility_secret_door02_30_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_30.chain({ key: "everydayphoningfacility_secret_door02_30_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_31.chain();
			everydayphoningfacility_secret_door02_31.play("everydayphoningfacility_secret_door02_31_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_31.chain({ key: "everydayphoningfacility_secret_door02_31_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_32.chain();
			everydayphoningfacility_secret_door02_32.play("everydayphoningfacility_secret_door02_32_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_32.chain({ key: "everydayphoningfacility_secret_door02_32_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_33.chain();
			everydayphoningfacility_secret_door02_33.play("everydayphoningfacility_secret_door02_33_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_33.chain({ key: "everydayphoningfacility_secret_door02_33_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_34.chain();
			everydayphoningfacility_secret_door02_34.play("everydayphoningfacility_secret_door02_34_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_34.chain({ key: "everydayphoningfacility_secret_door02_34_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_35.chain();
			everydayphoningfacility_secret_door02_35.play("everydayphoningfacility_secret_door02_35_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_35.chain({ key: "everydayphoningfacility_secret_door02_35_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_36.chain();
			everydayphoningfacility_secret_door02_36.play("everydayphoningfacility_secret_door02_36_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_36.chain({ key: "everydayphoningfacility_secret_door02_36_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_37.chain();
			everydayphoningfacility_secret_door02_37.play("everydayphoningfacility_secret_door02_37_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_37.chain({ key: "everydayphoningfacility_secret_door02_37_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door02_38.chain();
			everydayphoningfacility_secret_door02_38.play("everydayphoningfacility_secret_door02_38_secret_door_btn_out_play");
			everydayphoningfacility_secret_door02_38.chain({ key: "everydayphoningfacility_secret_door02_38_idle_play", startFrame: 134 });
			everydayphoningfacility_secret_door01_2.chain();
			everydayphoningfacility_secret_door01_2.play("everydayphoningfacility_secret_door01_2_secret_door_btn_out_play");
			everydayphoningfacility_secret_door01_2.chain({ key: "everydayphoningfacility_secret_door01_2_idle_play", startFrame: 0 });
		});

		everydayphoningfacility_secret_door_btn.on("pointerup", () => {
			// TODO: secretDoorRelease()
		});

		everydayphoningfacility_phone_btn.on("pointerup", () => {
			// TODO: phoneRelease()
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
