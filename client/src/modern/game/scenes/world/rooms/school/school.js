import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_SCHOOL } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { SCHOOL_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"school_sfx_DoorClose.mp3",
	"school_sfx_DoorOpen.mp3",
	"school_sfx_LockerClose.mp3",
	"school_sfx_LockerOpen.mp3"
];

export class SchoolScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_SCHOOL);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "school",
			paths: ["assets/world/rooms/school/school.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "school-hit-triggers",
			paths: ["assets/world/rooms/school/school-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "school_walking_trigger",
			paths: ["assets/world/rooms/school/school_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/school/" + file]
			});
		}

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SCHOOL_ROOM_MUSIC,
			paths: ["assets/world/rooms/school/school_music.mp3"]
		});
	}

	createContent() {
		// schoolBackground
		const schoolBackground = this.add.image(-47.8, -69.3594, "school", "school_background_idle_0001");
		schoolBackground.setOrigin(0, 0);

		// school96
		const school96 = this.add.image(901.5, 331.6, "school", "DefineShape_96");
		school96.setOrigin(0, 0);
		school96.scaleX = 0.8333;
		school96.scaleY = 0.98;

		// school98
		const school98 = this.add.image(273.4, 320.1, "school", "DefineSprite_98");
		school98.setOrigin(0, 0);
		school98.setDepth(191190);

		// school100
		const school100 = this.add.image(368.1, 416.4, "school", "DefineSprite_100");
		school100.setOrigin(0, 0);
		school100.setDepth(209211);

		// school102
		const school102 = this.add.image(359.7, 375, "school", "DefineSprite_102");
		school102.setOrigin(0, 0);
		school102.setDepth(227202);

		// school1002
		const school1002 = this.add.image(250.1, 416.4, "school", "DefineSprite_100");
		school1002.setOrigin(0, 0);
		school1002.setDepth(209152);

		// school1022
		const school1022 = this.add.image(241.7, 375, "school", "DefineSprite_102");
		school1022.setOrigin(0, 0);
		school1022.setDepth(227143);

		// school104
		const school104 = this.add.image(651.7, 218, "school", "DefineSprite_104");
		school104.setOrigin(0, 0);
		school104.setDepth(143348);

		// school108
		const school108 = this.add.image(577.9, 246.3, "school", "DefineSprite_108");
		school108.setOrigin(0, 0);
		school108.setDepth(160319);

		// school112
		const school112 = this.add.image(578.7, 334.4, "school", "DefineSprite_112");
		school112.setOrigin(0, 0);
		school112.setDepth(191339);

		// school114
		const school114 = this.add.image(676.3, 407.2, "school", "DefineSprite_114");
		school114.setOrigin(0, 0);
		school114.setDepth(209363);

		// school116
		const school116 = this.add.image(571, 414.3, "school", "DefineSprite_116");
		school116.setOrigin(0, 0);
		school116.scaleX = 0.9427;
		school116.scaleY = 0.9483;
		school116.setDepth(210306);

		// school118
		const school118 = this.add.image(567.8, 382.7, "school", "DefineSprite_118");
		school118.setOrigin(0, 0);
		school118.scaleX = 0.9404;
		school118.scaleY = 0.941;
		school118.setDepth(231304);

		// school120
		const school120 = this.add.image(695.7, 376.9, "school", "DefineSprite_120");
		school120.setOrigin(0, 0);
		school120.setDepth(230372);

		// school125
		const school125 = this.add.image(552.3, 437, "school", "DefineSprite_125");
		school125.setOrigin(0, 0);
		school125.setDepth(244332);

		// school1162
		const school1162 = this.add.image(566.9, 528.8, "school", "DefineSprite_116");
		school1162.setOrigin(0, 0);
		school1162.scaleX = 0.9427;
		school1162.scaleY = 0.9483;
		school1162.setDepth(267304);

		// school1182
		const school1182 = this.add.image(564.4, 496.1, "school", "DefineSprite_118");
		school1182.setOrigin(0, 0);
		school1182.scaleX = 0.9404;
		school1182.scaleY = 0.941;
		school1182.setDepth(288303);

		// school1163
		const school1163 = this.add.image(769.554, 528.9842, "school", "DefineSprite_116");
		school1163.setOrigin(0, 0);
		school1163.scaleX = 1.0069;
		school1163.scaleY = -0.9673;
		school1163.angle = 180;
		school1163.setDepth(267362);

		// school1183
		const school1183 = this.add.image(771.5472, 495.5834, "school", "DefineSprite_118");
		school1183.setOrigin(0, 0);
		school1183.scaleX = 1.0045;
		school1183.scaleY = -0.9598;
		school1183.angle = 180;
		school1183.setDepth(289363);

		// school128
		const school128 = this.add.image(183.5, 455.4, "school", "DefineSprite_128");
		school128.setOrigin(0, 0);
		school128.setDepth(242162);

		// school130
		const school130 = this.add.image(181.7, 539.2, "school", "DefineSprite_130");
		school130.setOrigin(0, 0);
		school130.setDepth(272122);

		// school132
		const school132 = this.add.image(1014.6803, 535.5001, "school", "DefineSprite_132");
		school132.setOrigin(0, 0);
		school132.setDepth(277532);

		// school134
		const school134 = this.add.image(1254.5704, 426.9805, "school", "DefineSprite_134");
		school134.setOrigin(0, 0);
		school134.setDepth(252660);

		// school136
		const school136 = this.add.image(1016.8402, 498.2507, "school", "DefineSprite_136");
		school136.setOrigin(0, 0);
		school136.setDepth(297522);

		// school138
		const school138 = this.add.image(1197.4, 221, "school", "DefineSprite_138");
		school138.setOrigin(0, 0);
		school138.setDepth(128620);

		// schoolCafeteriaCounter
		const schoolCafeteriaCounter = this.add.image(1204.7, 226.1, "school", "DefineSprite_143");
		schoolCafeteriaCounter.setOrigin(0, 0);
		schoolCafeteriaCounter.setDepth(163664);

		// school1342
		const school1342 = this.add.image(1141.3704, 297.8805, "school", "DefineSprite_134");
		school1342.setOrigin(0, 0);
		school1342.setDepth(187603);

		// school145
		const school145 = this.add.image(1041.9, 219.2, "school", "DefineSprite_145");
		school145.setOrigin(0, 0);
		school145.setDepth(146545);

		// school1003
		const school1003 = this.add.image(320.2, 533.7, "school", "DefineSprite_100");
		school1003.setOrigin(0, 0);
		school1003.setDepth(267187);

		// school1023
		const school1023 = this.add.image(311.6, 492.1, "school", "DefineSprite_102");
		school1023.setOrigin(0, 0);
		school1023.setDepth(285178);

		// schoolCafeteriaLight147
		const schoolCafeteriaLight147 = this.add.sprite(1200.2, 130.9, "school", "DefineSprite_147/DefineSprite_147_0001");
		schoolCafeteriaLight147.setOrigin(0, 0);
		schoolCafeteriaLight147.setDepth(200685);

		// schoolOverheadLight
		const schoolOverheadLight = this.add.sprite(1236.4, 49.3, "school", "DefineSprite_156/DefineSprite_156_0001");
		schoolOverheadLight.setOrigin(0, 0);
		schoolOverheadLight.setDepth(200685);

		// schoolBob165
		const schoolBob165 = this.add.image(-89.8, -23.2, "school", "DefineSprite_165");
		schoolBob165.setOrigin(0, 0);
		schoolBob165.setDepth(322680);

		// schoolDoorrightBtn
		const schoolDoorrightBtn = this.add.zone(1479.7, 560.4, 172.2, 512.6);

		// schoolDoorrightBtnDownOverUp
		const schoolDoorrightBtnDownOverUp = this.add.image(1393.6, 304.1, "school", "Shape_166");
		schoolDoorrightBtnDownOverUp.setOrigin(0, 0);
		schoolDoorrightBtnDownOverUp.setDepth(322680);

		// schoolDoorrightBtnUp
		const schoolDoorrightBtnUp = this.add.image(1426.6, 438.5, "school", "DefineSprite_168");
		schoolDoorrightBtnUp.setOrigin(0, 0);
		schoolDoorrightBtnUp.setDepth(322680);

		// schoolDoorrightBtnDownOver
		const schoolDoorrightBtnDownOver = this.add.image(1441.9, 452.4, "school", "DefineSprite_171");
		schoolDoorrightBtnDownOver.setOrigin(0, 0);
		schoolDoorrightBtnDownOver.visible = false;
		schoolDoorrightBtnDownOver.setDepth(322680);

		// schoolDoorrightBtnDownOverUp2
		const schoolDoorrightBtnDownOverUp2 = this.add.image(1477.5, 497.7, "school", "Shape_169");
		schoolDoorrightBtnDownOverUp2.setOrigin(0, 0);
		schoolDoorrightBtnDownOverUp2.setDepth(322680);

		// schoolDoorleftBtn
		const schoolDoorleftBtn = this.add.zone(48, 560.3, 172.2, 512.6);

		// schoolDoorleftBtnDownOverUp
		const schoolDoorleftBtnDownOverUp = this.add.image(134.1, 304, "school", "Shape_166");
		schoolDoorleftBtnDownOverUp.setOrigin(0, 0);
		schoolDoorleftBtnDownOverUp.scaleY = -1;
		schoolDoorleftBtnDownOverUp.angle = 180;
		schoolDoorleftBtnDownOverUp.setDepth(322680);

		// schoolDoorleftBtnUp
		const schoolDoorleftBtnUp = this.add.image(101.1, 438.4, "school", "DefineSprite_168");
		schoolDoorleftBtnUp.setOrigin(0, 0);
		schoolDoorleftBtnUp.scaleY = -1;
		schoolDoorleftBtnUp.angle = 180;
		schoolDoorleftBtnUp.setDepth(322680);

		// schoolDoorleftBtnDownOver
		const schoolDoorleftBtnDownOver = this.add.image(85.8, 452.3, "school", "DefineSprite_171");
		schoolDoorleftBtnDownOver.setOrigin(0, 0);
		schoolDoorleftBtnDownOver.scaleY = -1;
		schoolDoorleftBtnDownOver.angle = 180;
		schoolDoorleftBtnDownOver.visible = false;
		schoolDoorleftBtnDownOver.setDepth(322680);

		// schoolDoorleftBtnDownOverUp2
		const schoolDoorleftBtnDownOverUp2 = this.add.image(50.2, 497.6, "school", "Shape_169");
		schoolDoorleftBtnDownOverUp2.setOrigin(0, 0);
		schoolDoorleftBtnDownOverUp2.scaleY = -1;
		schoolDoorleftBtnDownOverUp2.angle = 180;
		schoolDoorleftBtnDownOverUp2.setDepth(322680);

		// school175
		const school175 = this.add.image(866.5, 250.5, "school", "DefineSprite_175");
		school175.setOrigin(0, 0);
		school175.setDepth(159451);

		// school1343
		const school1343 = this.add.image(1058.7296, 293.4805, "school", "DefineSprite_134");
		school1343.setOrigin(0, 0);
		school1343.scaleX = 1.0066;
		school1343.scaleY = -1.0034;
		school1343.angle = 180;
		school1343.setDepth(185496);

		// school186
		const school186 = this.add.image(1005.2, 324.9, "school", "DefineSprite_186");
		school186.setOrigin(0, 0);
		school186.setDepth(198548);

		// school188
		const school188 = this.add.image(1110.7, 467.1, "school", "DefineSprite_188");
		school188.setOrigin(0, 0);
		school188.setDepth(266646);

		// schoolWallDivider190
		const schoolWallDivider190 = this.add.image(538.9, -15.5, "school", "DefineSprite_190");
		schoolWallDivider190.setOrigin(0, 0);
		schoolWallDivider190.setDepth(316276);

		// schoolTeamribbon
		const schoolTeamribbon = this.add.sprite(814, 273.9, "school", "DefineSprite_195/DefineSprite_195_0001");
		schoolTeamribbon.setOrigin(0, 0);
		schoolTeamribbon.setDepth(316276);

		// schoolTeamframe
		const schoolTeamframe = this.add.sprite(815.7, 387, "school", "DefineSprite_200/DefineSprite_200_0001");
		schoolTeamframe.setOrigin(0, 0);
		schoolTeamframe.setDepth(316276);

		// schoolLockermc1
		const schoolLockermc1 = this.add.sprite(114.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc1.setOrigin(0, 0);
		schoolLockermc1.setDepth(900001);

		// schoolLockermc2
		const schoolLockermc2 = this.add.sprite(234.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc2.setOrigin(0, 0);
		schoolLockermc2.setDepth(900001);

		// schoolLockermc3
		const schoolLockermc3 = this.add.sprite(354.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc3.setOrigin(0, 0);
		schoolLockermc3.setDepth(900001);

		// schoolLockermc4
		const schoolLockermc4 = this.add.sprite(474.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc4.setOrigin(0, 0);
		schoolLockermc4.setDepth(900001);

		// schoolLockermc5
		const schoolLockermc5 = this.add.sprite(594.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc5.setOrigin(0, 0);
		schoolLockermc5.setDepth(900001);

		// schoolLockermc10
		const schoolLockermc10 = this.add.sprite(1401.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc10.setOrigin(0, 0);
		schoolLockermc10.scaleY = -1;
		schoolLockermc10.angle = 180;
		schoolLockermc10.setDepth(900001);

		// schoolLockermc9
		const schoolLockermc9 = this.add.sprite(1281.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc9.setOrigin(0, 0);
		schoolLockermc9.scaleY = -1;
		schoolLockermc9.angle = 180;
		schoolLockermc9.setDepth(900001);

		// schoolLockermc8
		const schoolLockermc8 = this.add.sprite(1161.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc8.setOrigin(0, 0);
		schoolLockermc8.scaleY = -1;
		schoolLockermc8.angle = 180;
		schoolLockermc8.setDepth(900001);

		// schoolLockermc7
		const schoolLockermc7 = this.add.sprite(1041.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc7.setOrigin(0, 0);
		schoolLockermc7.scaleY = -1;
		schoolLockermc7.angle = 180;
		schoolLockermc7.setDepth(900001);

		// schoolLockermc6
		const schoolLockermc6 = this.add.sprite(921.4, 768.8, "school", "DefineSprite_219/DefineSprite_219_0001");
		schoolLockermc6.setOrigin(0, 0);
		schoolLockermc6.scaleY = -1;
		schoolLockermc6.angle = 180;
		schoolLockermc6.setDepth(900001);

		// schoolForeground226
		const schoolForeground226 = this.add.image(-89.1, -26.4, "school", "DefineSprite_226");
		schoolForeground226.setOrigin(0, 0);
		schoolForeground226.setDepth(900001);

		// schoolLocker1Btn
		const schoolLocker1Btn = this.add.image(63.5, 814, "school", "Shape_227");
		schoolLocker1Btn.setOrigin(0, 0);
		schoolLocker1Btn.alpha = 0.001;
		schoolLocker1Btn.setDepth(900001);

		// schoolLocker2Btn
		const schoolLocker2Btn = this.add.image(177.5, 814, "school", "Shape_227");
		schoolLocker2Btn.setOrigin(0, 0);
		schoolLocker2Btn.alpha = 0.001;
		schoolLocker2Btn.setDepth(900001);

		// schoolLocker3Btn
		const schoolLocker3Btn = this.add.image(299.4, 814, "school", "Shape_227");
		schoolLocker3Btn.setOrigin(0, 0);
		schoolLocker3Btn.alpha = 0.001;
		schoolLocker3Btn.setDepth(900001);

		// schoolLocker4Btn
		const schoolLocker4Btn = this.add.image(419.4, 814, "school", "Shape_227");
		schoolLocker4Btn.setOrigin(0, 0);
		schoolLocker4Btn.alpha = 0.001;
		schoolLocker4Btn.setDepth(900001);

		// schoolLocker5Btn
		const schoolLocker5Btn = this.add.image(535.4, 814, "school", "Shape_227");
		schoolLocker5Btn.setOrigin(0, 0);
		schoolLocker5Btn.alpha = 0.001;
		schoolLocker5Btn.setDepth(900001);

		// schoolLocker10Btn
		const schoolLocker10Btn = this.add.image(1447.9, 814, "school", "Shape_227");
		schoolLocker10Btn.setOrigin(0, 0);
		schoolLocker10Btn.scaleY = -1;
		schoolLocker10Btn.angle = 180;
		schoolLocker10Btn.alpha = 0.001;
		schoolLocker10Btn.setDepth(900001);

		// schoolLocker9Btn
		const schoolLocker9Btn = this.add.image(1333.9, 814, "school", "Shape_227");
		schoolLocker9Btn.setOrigin(0, 0);
		schoolLocker9Btn.scaleY = -1;
		schoolLocker9Btn.angle = 180;
		schoolLocker9Btn.alpha = 0.001;
		schoolLocker9Btn.setDepth(900001);

		// schoolLocker8Btn
		const schoolLocker8Btn = this.add.image(1212, 814, "school", "Shape_227");
		schoolLocker8Btn.setOrigin(0, 0);
		schoolLocker8Btn.scaleY = -1;
		schoolLocker8Btn.angle = 180;
		schoolLocker8Btn.alpha = 0.001;
		schoolLocker8Btn.setDepth(900001);

		// schoolLocker7Btn
		const schoolLocker7Btn = this.add.image(1092, 814, "school", "Shape_227");
		schoolLocker7Btn.setOrigin(0, 0);
		schoolLocker7Btn.scaleY = -1;
		schoolLocker7Btn.angle = 180;
		schoolLocker7Btn.alpha = 0.001;
		schoolLocker7Btn.setDepth(900001);

		// schoolLocker6Btn
		const schoolLocker6Btn = this.add.image(976, 814, "school", "Shape_227");
		schoolLocker6Btn.setOrigin(0, 0);
		schoolLocker6Btn.scaleY = -1;
		schoolLocker6Btn.angle = 180;
		schoolLocker6Btn.alpha = 0.001;
		schoolLocker6Btn.setDepth(900001);

		// schoolBlock
		const schoolBlock = this.add.image(0, 0, "school", "DefineSprite_231");
		schoolBlock.setOrigin(0, 0);
		schoolBlock.visible = false;

		// schoolShack
		const schoolShack = this.add.image(1371.9, 610, "school", "DefineSprite_233");
		schoolShack.setOrigin(0, 0);
		schoolShack.visible = false;

		// schoolRink
		const schoolRink = this.add.image(144, 614, "school", "DefineSprite_233");
		schoolRink.setOrigin(0, 0);
		schoolRink.scaleY = -1.0043;
		schoolRink.angle = 180;
		schoolRink.visible = false;

		// schoolLight
		const schoolLight = this.add.image(1205.9, 262, "school", "DefineSprite_235");
		schoolLight.setOrigin(0, 0);
		schoolLight.visible = false;

		// schoolLocker1
		const schoolLocker1 = this.add.image(85.2, 765, "school", "DefineSprite_237");
		schoolLocker1.setOrigin(0, 0);
		schoolLocker1.visible = false;

		// schoolLocker2
		const schoolLocker2 = this.add.image(204.2, 765, "school", "DefineSprite_237");
		schoolLocker2.setOrigin(0, 0);
		schoolLocker2.visible = false;

		// schoolLocker3
		const schoolLocker3 = this.add.image(320.1, 765, "school", "DefineSprite_237");
		schoolLocker3.setOrigin(0, 0);
		schoolLocker3.visible = false;

		// schoolLocker4
		const schoolLocker4 = this.add.image(440.1, 765, "school", "DefineSprite_237");
		schoolLocker4.setOrigin(0, 0);
		schoolLocker4.visible = false;

		// schoolLocker5
		const schoolLocker5 = this.add.image(561.1, 765, "school", "DefineSprite_237");
		schoolLocker5.setOrigin(0, 0);
		schoolLocker5.visible = false;

		// schoolLocker9
		const schoolLocker9 = this.add.image(1312.6, 770, "school", "DefineSprite_237");
		schoolLocker9.setOrigin(0, 0);
		schoolLocker9.scaleX = 1.0066;
		schoolLocker9.scaleY = -1.0057;
		schoolLocker9.angle = 180;
		schoolLocker9.visible = false;

		// schoolLocker8
		const schoolLocker8 = this.add.image(1190.7, 765, "school", "DefineSprite_237");
		schoolLocker8.setOrigin(0, 0);
		schoolLocker8.scaleX = 1.0066;
		schoolLocker8.scaleY = -1.0057;
		schoolLocker8.angle = 180;
		schoolLocker8.visible = false;

		// schoolLocker7
		const schoolLocker7 = this.add.image(1070.7, 765, "school", "DefineSprite_237");
		schoolLocker7.setOrigin(0, 0);
		schoolLocker7.scaleX = 1.0066;
		schoolLocker7.scaleY = -1.0057;
		schoolLocker7.angle = 180;
		schoolLocker7.visible = false;

		// schoolLocker6
		const schoolLocker6 = this.add.image(949.7, 765, "school", "DefineSprite_237");
		schoolLocker6.setOrigin(0, 0);
		schoolLocker6.scaleX = 1.0066;
		schoolLocker6.scaleY = -1.0057;
		schoolLocker6.angle = 180;
		schoolLocker6.visible = false;

		// schoolLocker62
		const schoolLocker62 = this.add.image(949.7, 765, "school", "DefineSprite_237");
		schoolLocker62.setOrigin(0, 0);
		schoolLocker62.scaleX = 1.0066;
		schoolLocker62.scaleY = -1.0057;
		schoolLocker62.angle = 180;
		schoolLocker62.visible = false;

		// schoolWalkingTriggerPng
		const schoolWalkingTriggerPng = this.physics.add.sprite(760, 480, "school_walking_trigger");
		schoolWalkingTriggerPng.alpha = 0.001;
		schoolWalkingTriggerPng.alphaTopLeft = 0.001;
		schoolWalkingTriggerPng.alphaTopRight = 0.001;
		schoolWalkingTriggerPng.alphaBottomLeft = 0.001;
		schoolWalkingTriggerPng.alphaBottomRight = 0.001;

		// schoolLeftSideDoorTriggerPng
		const schoolLeftSideDoorTriggerPng = this.add.image(45, 720, "school-hit-triggers", "schoolLeftSideDoorTriggerPng");
		schoolLeftSideDoorTriggerPng.visible = false;

		// schoolRightSideDoorTriggerPng
		const schoolRightSideDoorTriggerPng = this.add.image(1471, 716, "school-hit-triggers", "schoolRightSideDoorTriggerPng");
		schoolRightSideDoorTriggerPng.visible = false;

		this.collisionMap = this.createCollisionMap(this, 760, 480, "school_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([schoolWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([schoolLeftSideDoorTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_ICE_RINK, 1280, 300);
		}]);

		this.triggers.push([schoolRightSideDoorTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK, 500, 480);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		schoolDoorrightBtn.setInteractive({ useHandCursor: true });
		schoolDoorleftBtn.setInteractive({ useHandCursor: true });
		schoolLocker1Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker2Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker3Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker4Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker5Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker10Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker9Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker8Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker7Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		schoolLocker6Btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		schoolDoorrightBtn.on("pointerover", () => {
			schoolDoorrightBtnUp.visible = false;
			schoolDoorrightBtnDownOver.visible = true;
			this.audioManager.play("school_sfx_DoorOpen");
		});

		schoolDoorrightBtn.on("pointerout", () => {
			schoolDoorrightBtnUp.visible = true;
			schoolDoorrightBtnDownOver.visible = false;
			this.audioManager.play("school_sfx_DoorClose");
		});

		schoolDoorleftBtn.on("pointerover", () => {
			schoolDoorleftBtnUp.visible = false;
			schoolDoorleftBtnDownOver.visible = true;
			this.audioManager.play("school_sfx_DoorOpen");
		});

		schoolDoorleftBtn.on("pointerout", () => {
			schoolDoorleftBtnUp.visible = true;
			schoolDoorleftBtnDownOver.visible = false;
			this.audioManager.play("school_sfx_DoorClose");
		});
		schoolDoorleftBtn.on("pointerup", () => {
			walkToPoint(this, 88, 732);
		});

		schoolDoorrightBtn.on("pointerup", () => {
			walkToPoint(this, 1432, 732);
		});

		schoolLocker1Btn.on("pointerup", () => {
			walkToPoint(this, 140, 824);
		});

		schoolLocker2Btn.on("pointerup", () => {
			walkToPoint(this, 250, 824);
		});

		schoolLocker3Btn.on("pointerup", () => {
			walkToPoint(this, 374, 824);
		});

		schoolLocker4Btn.on("pointerup", () => {
			walkToPoint(this, 496, 824);
		});

		schoolLocker5Btn.on("pointerup", () => {
			walkToPoint(this, 612, 824);
		});

		schoolLocker6Btn.on("pointerup", () => {
			walkToPoint(this, 900, 824);
		});

		schoolLocker7Btn.on("pointerup", () => {
			walkToPoint(this, 1012, 824);
		});

		schoolLocker8Btn.on("pointerup", () => {
			walkToPoint(this, 1132, 824);
		});

		schoolLocker9Btn.on("pointerup", () => {
			walkToPoint(this, 1260, 824);
		});

		schoolLocker10Btn.on("pointerup", () => {
			walkToPoint(this, 1364, 824);
		});
		// All interactive events end here

		this.audioManager.play(SCHOOL_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
