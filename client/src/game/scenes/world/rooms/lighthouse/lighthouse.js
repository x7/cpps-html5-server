import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_CATALOG_LIGHTHOUSE, SCENE_ROOM_BEACH, SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";

const ROOM_SOUNDS = [
	"lighthouse_acousticGuitarTrack.mp3",
	"lighthouse_bassGuitarTrack.mp3",
	"lighthouse_drumTrack.mp3",
	"lighthouse_electricGuitarTrack.mp3",
	"lighthouse_sfx_DoorClose.mp3",
	"lighthouse_sfx_DoorOpen.mp3",
	"lighthouse_tromboneTrack.mp3",
	"lighthouse_tubaTrack.mp3"
];

export class LighthouseScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LIGHT_HOUSE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "lighthouse",
			paths: ["assets/world/rooms/lighthouse/lighthouse-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "lighthouse_walk_trigger",
			"paths": ["assets/world/rooms/lighthouse/lighthouse_walk_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/lighthouse/" + file]
			});
		}
	}

	createContent() {
		// lighthouse_background
		const lighthouse_background = this.add.image(-42, -17.1, "lighthouse", "DefineSprite_178");
		lighthouse_background.setOrigin(0, 0);
		lighthouse_background.visible = false;

		// lighthouse_background_14
		const lighthouse_background_14 = this.add.image(-42, 431, "lighthouse", "Shape_14");
		lighthouse_background_14.setOrigin(0, 0);

		// lighthouse_background_16
		const lighthouse_background_16 = this.add.image(819.7, 241.1, "lighthouse", "DefineSprite_16");
		lighthouse_background_16.setOrigin(0, 0);

		// lighthouse_background_17
		const lighthouse_background_17 = this.add.image(-12, -6, "lighthouse", "Shape_17");
		lighthouse_background_17.setOrigin(0, 0);

		// lighthouse_background_18
		const lighthouse_background_18 = this.add.image(649.7, 287.7, "lighthouse", "Shape_18");
		lighthouse_background_18.setOrigin(0, 0);

		// lighthouse_background_19
		const lighthouse_background_19 = this.add.image(528.9, 366.1, "lighthouse", "Shape_19");
		lighthouse_background_19.setOrigin(0, 0);

		// lighthouse_background_20
		const lighthouse_background_20 = this.add.image(580.6, 317.7, "lighthouse", "Shape_20");
		lighthouse_background_20.setOrigin(0, 0);

		// lighthouse_background_21
		const lighthouse_background_21 = this.add.image(526, 264.6, "lighthouse", "Shape_21");
		lighthouse_background_21.setOrigin(0, 0);

		// lighthouse_background_22
		const lighthouse_background_22 = this.add.image(140.1, 306.6, "lighthouse", "Shape_22");
		lighthouse_background_22.setOrigin(0, 0);

		// lighthouse_background_23
		const lighthouse_background_23 = this.add.image(67.7, -4.8, "lighthouse", "Shape_23");
		lighthouse_background_23.setOrigin(0, 0);

		// lighthouse_background_24
		const lighthouse_background_24 = this.add.image(2, 246.5, "lighthouse", "Shape_24");
		lighthouse_background_24.setOrigin(0, 0);

		// lighthouse_background_25
		const lighthouse_background_25 = this.add.image(250.4, 295.6, "lighthouse", "Shape_25");
		lighthouse_background_25.setOrigin(0, 0);

		// lighthouse_background_26
		const lighthouse_background_26 = this.add.image(258.9, 370.2, "lighthouse", "Shape_26");
		lighthouse_background_26.setOrigin(0, 0);

		// lighthouse_background_27
		const lighthouse_background_27 = this.add.image(403.8, 461.9, "lighthouse", "Shape_27");
		lighthouse_background_27.setOrigin(0, 0);

		// lighthouse_background_28
		const lighthouse_background_28 = this.add.image(873, 272.9, "lighthouse", "Shape_28");
		lighthouse_background_28.setOrigin(0, 0);

		// lighthouse_background_29
		const lighthouse_background_29 = this.add.image(1163.7, 447.4, "lighthouse", "Shape_29");
		lighthouse_background_29.setOrigin(0, 0);

		// lighthouse_background_30
		const lighthouse_background_30 = this.add.image(1179.5, 467, "lighthouse", "Shape_30");
		lighthouse_background_30.setOrigin(0, 0);

		// lighthouse_background_31
		const lighthouse_background_31 = this.add.image(1189.5, 485.1, "lighthouse", "Shape_31");
		lighthouse_background_31.setOrigin(0, 0);

		// lighthouse_background_32
		const lighthouse_background_32 = this.add.image(1202.3, 506.5, "lighthouse", "Shape_32");
		lighthouse_background_32.setOrigin(0, 0);

		// lighthouse_background_33
		const lighthouse_background_33 = this.add.image(1216.4, 525.2, "lighthouse", "Shape_33");
		lighthouse_background_33.setOrigin(0, 0);

		// lighthouse_background_34
		const lighthouse_background_34 = this.add.image(1145.8, 466.8, "lighthouse", "Shape_34");
		lighthouse_background_34.setOrigin(0, 0);

		// lighthouse_background_35
		const lighthouse_background_35 = this.add.image(1156.5, 483.6, "lighthouse", "Shape_35");
		lighthouse_background_35.setOrigin(0, 0);

		// lighthouse_background_36
		const lighthouse_background_36 = this.add.image(1168.6, 497.8, "lighthouse", "Shape_36");
		lighthouse_background_36.setOrigin(0, 0);

		// lighthouse_background_37
		const lighthouse_background_37 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouse_background_37.setOrigin(0, 0);

		// lighthouse_background_37_2
		const lighthouse_background_37_2 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouse_background_37_2.setOrigin(0, 0);

		// lighthouse_background_38
		const lighthouse_background_38 = this.add.image(1142.1, 443.5, "lighthouse", "Shape_38");
		lighthouse_background_38.setOrigin(0, 0);

		// lighthouse_background_39
		const lighthouse_background_39 = this.add.image(1162, 461.2, "lighthouse", "Shape_39");
		lighthouse_background_39.setOrigin(0, 0);

		// lighthouse_background_40
		const lighthouse_background_40 = this.add.image(1172.9, 477.3, "lighthouse", "Shape_40");
		lighthouse_background_40.setOrigin(0, 0);

		// lighthouse_background_41
		const lighthouse_background_41 = this.add.image(1179.8, 501, "lighthouse", "Shape_41");
		lighthouse_background_41.setOrigin(0, 0);

		// lighthouse_background_42
		const lighthouse_background_42 = this.add.image(1198.8, 517.7, "lighthouse", "Shape_42");
		lighthouse_background_42.setOrigin(0, 0);

		// lighthouse_background_41_2
		const lighthouse_background_41_2 = this.add.image(1210.6, 541, "lighthouse", "Shape_41");
		lighthouse_background_41_2.setOrigin(0, 0);

		// lighthouse_background_30_2
		const lighthouse_background_30_2 = this.add.image(1201.9, 541.8, "lighthouse", "Shape_30");
		lighthouse_background_30_2.setOrigin(0, 0);

		// lighthouse_background_29_2
		const lighthouse_background_29_2 = this.add.image(1232.1, 546.6, "lighthouse", "Shape_29");
		lighthouse_background_29_2.setOrigin(0, 0);

		// lighthouse_background_39_2
		const lighthouse_background_39_2 = this.add.image(1230.8, 558, "lighthouse", "Shape_39");
		lighthouse_background_39_2.setOrigin(0, 0);

		// lighthouse_background_31_2
		const lighthouse_background_31_2 = this.add.image(1216.2466, 558.3918, "lighthouse", "Shape_31");
		lighthouse_background_31_2.setOrigin(0, 0);
		lighthouse_background_31_2.scaleX = 0.9996;
		lighthouse_background_31_2.scaleY = 0.9996;
		lighthouse_background_31_2.angle = -6.0141;

		// lighthouse_background_29_3
		const lighthouse_background_29_3 = this.add.image(1247.7, 563, "lighthouse", "Shape_29");
		lighthouse_background_29_3.setOrigin(0, 0);

		// lighthouse_background_32_2
		const lighthouse_background_32_2 = this.add.image(1234, 578.3, "lighthouse", "Shape_32");
		lighthouse_background_32_2.setOrigin(0, 0);
		lighthouse_background_32_2.scaleX = 0.9998;
		lighthouse_background_32_2.scaleY = 0.9998;
		lighthouse_background_32_2.angle = 3.769;

		// lighthouse_background_38_2
		const lighthouse_background_38_2 = this.add.image(1242.5, 574.7, "lighthouse", "Shape_38");
		lighthouse_background_38_2.setOrigin(0, 0);

		// lighthouse_background_29_4
		const lighthouse_background_29_4 = this.add.image(1169.3, 533, "lighthouse", "Shape_29");
		lighthouse_background_29_4.setOrigin(0, 0);

		// lighthouse_background_38_3
		const lighthouse_background_38_3 = this.add.image(1162.9, 513.1, "lighthouse", "Shape_38");
		lighthouse_background_38_3.setOrigin(0, 0);

		// lighthouse_background_41_3
		const lighthouse_background_41_3 = this.add.image(1143.3971, 497.8668, "lighthouse", "Shape_41");
		lighthouse_background_41_3.setOrigin(0, 0);
		lighthouse_background_41_3.scaleX = 0.9995;
		lighthouse_background_41_3.scaleY = 0.9995;
		lighthouse_background_41_3.angle = -9.5667;

		// lighthouse_background_39_3
		const lighthouse_background_39_3 = this.add.image(1140.64, 473.8662, "lighthouse", "Shape_39");
		lighthouse_background_39_3.setOrigin(0, 0);
		lighthouse_background_39_3.scaleX = 0.9997;
		lighthouse_background_39_3.scaleY = 0.9997;
		lighthouse_background_39_3.angle = 6.0616;

		// lighthouse_background_42_2
		const lighthouse_background_42_2 = this.add.image(1213.9856, 571.2325, "lighthouse", "Shape_42");
		lighthouse_background_42_2.setOrigin(0, 0);
		lighthouse_background_42_2.scaleX = 0.9997;
		lighthouse_background_42_2.scaleY = 0.9997;
		lighthouse_background_42_2.angle = 4.5418;

		// lighthouse_background_42_3
		const lighthouse_background_42_3 = this.add.image(1128.9571, 458.7854, "lighthouse", "Shape_42");
		lighthouse_background_42_3.setOrigin(0, 0);
		lighthouse_background_42_3.scaleX = 0.9995;
		lighthouse_background_42_3.scaleY = 0.9995;
		lighthouse_background_42_3.angle = 8.0153;

		// lighthouse_background_39_4
		const lighthouse_background_39_4 = this.add.image(1198, 551.6, "lighthouse", "Shape_39");
		lighthouse_background_39_4.setOrigin(0, 0);

		// lighthouse_background_41_4
		const lighthouse_background_41_4 = this.add.image(1179, 536.2, "lighthouse", "Shape_41");
		lighthouse_background_41_4.setOrigin(0, 0);

		// lighthouse_background_29_5
		const lighthouse_background_29_5 = this.add.image(1148.7, 516.6, "lighthouse", "Shape_29");
		lighthouse_background_29_5.setOrigin(0, 0);
		lighthouse_background_29_5.scaleX = 1.1616;
		lighthouse_background_29_5.scaleY = 0.9948;
		lighthouse_background_29_5.angle = -1.2781;

		// lighthouse_background_32_3
		const lighthouse_background_32_3 = this.add.image(1136.4, 496.4, "lighthouse", "Shape_32");
		lighthouse_background_32_3.setOrigin(0, 0);
		lighthouse_background_32_3.scaleX = 0.786;
		lighthouse_background_32_3.scaleY = 1.1633;
		lighthouse_background_32_3.angle = -0.8643;

		// lighthouse_background_42_4
		const lighthouse_background_42_4 = this.add.image(1152.5571, 525.9854, "lighthouse", "Shape_42");
		lighthouse_background_42_4.setOrigin(0, 0);
		lighthouse_background_42_4.scaleX = 0.9995;
		lighthouse_background_42_4.scaleY = 0.9995;
		lighthouse_background_42_4.angle = 8.0153;

		// lighthouse_background_32_4
		const lighthouse_background_32_4 = this.add.image(1124.8, 483.1, "lighthouse", "Shape_32");
		lighthouse_background_32_4.setOrigin(0, 0);
		lighthouse_background_32_4.scaleX = 0.9998;
		lighthouse_background_32_4.scaleY = 0.9998;
		lighthouse_background_32_4.angle = 3.769;

		// lighthouse_background_36_2
		const lighthouse_background_36_2 = this.add.image(1183.4, 550.2, "lighthouse", "Shape_36");
		lighthouse_background_36_2.setOrigin(0, 0);
		lighthouse_background_36_2.scaleX = 1.0095;
		lighthouse_background_36_2.scaleY = 0.9906;
		lighthouse_background_36_2.angle = 7.8529;

		// lighthouse_background_42_5
		const lighthouse_background_42_5 = this.add.image(1165.4954, 546.9835, "lighthouse", "Shape_42");
		lighthouse_background_42_5.setOrigin(0, 0);
		lighthouse_background_42_5.scaleX = 0.9999;
		lighthouse_background_42_5.scaleY = 0.9999;
		lighthouse_background_42_5.angle = 2.5042;

		// lighthouse_background_31_3
		const lighthouse_background_31_3 = this.add.image(1197.5988, 573.6962, "lighthouse", "Shape_31");
		lighthouse_background_31_3.setOrigin(0, 0);
		lighthouse_background_31_3.scaleX = 1.0096;
		lighthouse_background_31_3.scaleY = 0.9899;
		lighthouse_background_31_3.angle = 3.9864;

		// lighthouse_background_40_2
		const lighthouse_background_40_2 = this.add.image(1179.0941, 567.0641, "lighthouse", "Shape_40");
		lighthouse_background_40_2.setOrigin(0, 0);
		lighthouse_background_40_2.scaleX = 0.9995;
		lighthouse_background_40_2.scaleY = 0.9995;
		lighthouse_background_40_2.angle = -0.8118;

		// lighthouse_background_29_6
		const lighthouse_background_29_6 = this.add.image(1155, 547.2, "lighthouse", "Shape_29");
		lighthouse_background_29_6.setOrigin(0, 0);
		lighthouse_background_29_6.scaleX = 0.9986;
		lighthouse_background_29_6.scaleY = 0.9986;
		lighthouse_background_29_6.angle = 1.7065;

		// lighthouse_background_37_3
		const lighthouse_background_37_3 = this.add.image(1134.6, 525.6, "lighthouse", "Shape_37");
		lighthouse_background_37_3.setOrigin(0, 0);
		lighthouse_background_37_3.scaleX = 0.9971;
		lighthouse_background_37_3.scaleY = 0.9971;
		lighthouse_background_37_3.angle = -4.6916;

		// lighthouse_background_31_4
		const lighthouse_background_31_4 = this.add.image(1133.5, 445.5, "lighthouse", "Shape_31");
		lighthouse_background_31_4.setOrigin(0, 0);

		// lighthouse_background_29_7
		const lighthouse_background_29_7 = this.add.image(1149.7, 429.4, "lighthouse", "Shape_29");
		lighthouse_background_29_7.setOrigin(0, 0);

		// lighthouse_background_39_5
		const lighthouse_background_39_5 = this.add.image(1131.6, 423.2, "lighthouse", "Shape_39");
		lighthouse_background_39_5.setOrigin(0, 0);

		// lighthouse_background_42_6
		const lighthouse_background_42_6 = this.add.image(1235.4418, 521.8734, "lighthouse", "Shape_42");
		lighthouse_background_42_6.setOrigin(0, 0);
		lighthouse_background_42_6.scaleX = 0.9991;
		lighthouse_background_42_6.scaleY = 0.9991;
		lighthouse_background_42_6.angle = 9.235;

		// lighthouse_background_39_6
		const lighthouse_background_39_6 = this.add.image(1254, 541.6, "lighthouse", "Shape_39");
		lighthouse_background_39_6.setOrigin(0, 0);

		// lighthouse_background_32_5
		const lighthouse_background_32_5 = this.add.image(1251.5, 532.5, "lighthouse", "Shape_32");
		lighthouse_background_32_5.setOrigin(0, 0);

		// lighthouse_background_41_5
		const lighthouse_background_41_5 = this.add.image(1211.7995, 504.9858, "lighthouse", "Shape_41");
		lighthouse_background_41_5.setOrigin(0, 0);
		lighthouse_background_41_5.scaleX = 0.9998;
		lighthouse_background_41_5.scaleY = 0.9998;
		lighthouse_background_41_5.angle = -4.0618;

		// lighthouse_background_37_4
		const lighthouse_background_37_4 = this.add.image(1234.2, 507.8, "lighthouse", "Shape_37");
		lighthouse_background_37_4.setOrigin(0, 0);

		// lighthouse_background_31_5
		const lighthouse_background_31_5 = this.add.image(1223.1, 486.7, "lighthouse", "Shape_31");
		lighthouse_background_31_5.setOrigin(0, 0);

		// lighthouse_background_38_4
		const lighthouse_background_38_4 = this.add.image(1199.7, 482.3, "lighthouse", "Shape_38");
		lighthouse_background_38_4.setOrigin(0, 0);

		// lighthouse_background_32_6
		const lighthouse_background_32_6 = this.add.image(1208.3, 469.3, "lighthouse", "Shape_32");
		lighthouse_background_32_6.setOrigin(0, 0);
		lighthouse_background_32_6.scaleX = 1.0093;
		lighthouse_background_32_6.scaleY = 0.9908;
		lighthouse_background_32_6.angle = 7.7645;

		// lighthouse_background_42_7
		const lighthouse_background_42_7 = this.add.image(1192.2231, 459.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_7.setOrigin(0, 0);
		lighthouse_background_42_7.scaleX = 0.9994;
		lighthouse_background_42_7.scaleY = 0.9994;
		lighthouse_background_42_7.angle = 10.7976;

		// lighthouse_background_31_6
		const lighthouse_background_31_6 = this.add.image(1198.0794, 448.2187, "lighthouse", "Shape_31");
		lighthouse_background_31_6.setOrigin(0, 0);
		lighthouse_background_31_6.scaleX = 1.0073;
		lighthouse_background_31_6.scaleY = 0.8771;
		lighthouse_background_31_6.angle = 2.7984;

		// lighthouse_background_41_6
		const lighthouse_background_41_6 = this.add.image(1172.6934, 449.9498, "lighthouse", "Shape_41");
		lighthouse_background_41_6.setOrigin(0, 0);
		lighthouse_background_41_6.scaleX = 0.9992;
		lighthouse_background_41_6.scaleY = 0.9992;
		lighthouse_background_41_6.angle = -14.5364;

		// lighthouse_background_30_3
		const lighthouse_background_30_3 = this.add.image(1183.9, 432.6, "lighthouse", "Shape_30");
		lighthouse_background_30_3.setOrigin(0, 0);

		// lighthouse_background_40_3
		const lighthouse_background_40_3 = this.add.image(1169.8941, 426.2641, "lighthouse", "Shape_40");
		lighthouse_background_40_3.setOrigin(0, 0);
		lighthouse_background_40_3.scaleX = 0.9995;
		lighthouse_background_40_3.scaleY = 0.9995;
		lighthouse_background_40_3.angle = -0.8118;

		// lighthouse_background_39_7
		const lighthouse_background_39_7 = this.add.image(1239.8972, 487.8191, "lighthouse", "Shape_39");
		lighthouse_background_39_7.setOrigin(0, 0);
		lighthouse_background_39_7.scaleX = 0.8934;
		lighthouse_background_39_7.scaleY = 0.9997;
		lighthouse_background_39_7.angle = -4.3277;

		// lighthouse_background_38_5
		const lighthouse_background_38_5 = this.add.image(1218.9, 463.5, "lighthouse", "Shape_38");
		lighthouse_background_38_5.setOrigin(0, 0);

		// lighthouse_background_41_7
		const lighthouse_background_41_7 = this.add.image(1200.6955, 453.8574, "lighthouse", "Shape_41");
		lighthouse_background_41_7.setOrigin(0, 0);
		lighthouse_background_41_7.scaleX = 1.0006;
		lighthouse_background_41_7.scaleY = 0.9983;
		lighthouse_background_41_7.angle = -12.2932;

		// lighthouse_background_31_7
		const lighthouse_background_31_7 = this.add.image(1225.686, 450.4989, "lighthouse", "Shape_31");
		lighthouse_background_31_7.setOrigin(0, 0);
		lighthouse_background_31_7.scaleX = 0.9993;
		lighthouse_background_31_7.scaleY = 0.9993;
		lighthouse_background_31_7.angle = 0.5731;

		// lighthouse_background_41_8
		const lighthouse_background_41_8 = this.add.image(1223, 593.4, "lighthouse", "Shape_41");
		lighthouse_background_41_8.setOrigin(0, 0);

		// lighthouse_background_33_2
		const lighthouse_background_33_2 = this.add.image(1245.3, 600.8, "lighthouse", "Shape_33");
		lighthouse_background_33_2.setOrigin(0, 0);
		lighthouse_background_33_2.scaleX = 0.9996;
		lighthouse_background_33_2.scaleY = 0.9996;
		lighthouse_background_33_2.angle = -6.3115;

		// lighthouse_background_38_6
		const lighthouse_background_38_6 = this.add.image(1192.9962, 586.4704, "lighthouse", "Shape_38");
		lighthouse_background_38_6.setOrigin(0, 0);
		lighthouse_background_38_6.scaleX = 0.9997;
		lighthouse_background_38_6.scaleY = 0.9997;
		lighthouse_background_38_6.angle = 5.7748;

		// lighthouse_background_30_4
		const lighthouse_background_30_4 = this.add.image(1215.5, 593, "lighthouse", "Shape_30");
		lighthouse_background_30_4.setOrigin(0, 0);

		// lighthouse_background_41_9
		const lighthouse_background_41_9 = this.add.image(1143.4, 564.6, "lighthouse", "Shape_41");
		lighthouse_background_41_9.setOrigin(0, 0);

		// lighthouse_background_38_7
		const lighthouse_background_38_7 = this.add.image(1241.4667, 608.4102, "lighthouse", "Shape_38");
		lighthouse_background_38_7.setOrigin(0, 0);
		lighthouse_background_38_7.scaleX = 0.9986;
		lighthouse_background_38_7.scaleY = 0.9986;
		lighthouse_background_38_7.angle = 17.4963;

		// lighthouse_background_29_8
		const lighthouse_background_29_8 = this.add.image(1227.1, 607.4, "lighthouse", "Shape_29");
		lighthouse_background_29_8.setOrigin(0, 0);
		lighthouse_background_29_8.scaleX = 1.1616;
		lighthouse_background_29_8.scaleY = 0.9948;
		lighthouse_background_29_8.angle = -1.2781;

		// lighthouse_background_29_9
		const lighthouse_background_29_9 = this.add.image(1262, 619.2, "lighthouse", "Shape_29");
		lighthouse_background_29_9.setOrigin(0, 0);
		lighthouse_background_29_9.scaleX = 0.9994;
		lighthouse_background_29_9.scaleY = 0.9994;
		lighthouse_background_29_9.angle = 10.2642;

		// lighthouse_background_42_8
		const lighthouse_background_42_8 = this.add.image(1262.4512, 596.2248, "lighthouse", "Shape_42");
		lighthouse_background_42_8.setOrigin(0, 0);
		lighthouse_background_42_8.scaleX = 0.9995;
		lighthouse_background_42_8.scaleY = 0.9995;
		lighthouse_background_42_8.angle = 8.5601;

		// lighthouse_background_42_9
		const lighthouse_background_42_9 = this.add.image(1276.975, 618.0272, "lighthouse", "Shape_42");
		lighthouse_background_42_9.setOrigin(0, 0);
		lighthouse_background_42_9.scaleX = 0.9986;
		lighthouse_background_42_9.scaleY = 0.9986;
		lighthouse_background_42_9.angle = 25.8289;

		// lighthouse_background_37_5
		const lighthouse_background_37_5 = this.add.image(1263, 577.8, "lighthouse", "Shape_37");
		lighthouse_background_37_5.setOrigin(0, 0);

		// lighthouse_background_29_10
		const lighthouse_background_29_10 = this.add.image(922.1, 303.4, "lighthouse", "Shape_29");
		lighthouse_background_29_10.setOrigin(0, 0);

		// lighthouse_background_30_5
		const lighthouse_background_30_5 = this.add.image(937.9, 323, "lighthouse", "Shape_30");
		lighthouse_background_30_5.setOrigin(0, 0);

		// lighthouse_background_31_8
		const lighthouse_background_31_8 = this.add.image(947.9, 341.1, "lighthouse", "Shape_31");
		lighthouse_background_31_8.setOrigin(0, 0);

		// lighthouse_background_32_7
		const lighthouse_background_32_7 = this.add.image(960.7, 362.5, "lighthouse", "Shape_32");
		lighthouse_background_32_7.setOrigin(0, 0);

		// lighthouse_background_33_3
		const lighthouse_background_33_3 = this.add.image(974.8, 381.2, "lighthouse", "Shape_33");
		lighthouse_background_33_3.setOrigin(0, 0);

		// lighthouse_background_34_2
		const lighthouse_background_34_2 = this.add.image(904.2, 322.8, "lighthouse", "Shape_34");
		lighthouse_background_34_2.setOrigin(0, 0);

		// lighthouse_background_35_2
		const lighthouse_background_35_2 = this.add.image(914.9, 339.6, "lighthouse", "Shape_35");
		lighthouse_background_35_2.setOrigin(0, 0);

		// lighthouse_background_36_3
		const lighthouse_background_36_3 = this.add.image(927, 353.8, "lighthouse", "Shape_36");
		lighthouse_background_36_3.setOrigin(0, 0);

		// lighthouse_background_37_6
		const lighthouse_background_37_6 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouse_background_37_6.setOrigin(0, 0);

		// lighthouse_background_37_7
		const lighthouse_background_37_7 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouse_background_37_7.setOrigin(0, 0);

		// lighthouse_background_38_8
		const lighthouse_background_38_8 = this.add.image(900.5, 299.5, "lighthouse", "Shape_38");
		lighthouse_background_38_8.setOrigin(0, 0);

		// lighthouse_background_39_8
		const lighthouse_background_39_8 = this.add.image(920.4, 317.2, "lighthouse", "Shape_39");
		lighthouse_background_39_8.setOrigin(0, 0);

		// lighthouse_background_40_4
		const lighthouse_background_40_4 = this.add.image(931.3, 333.3, "lighthouse", "Shape_40");
		lighthouse_background_40_4.setOrigin(0, 0);

		// lighthouse_background_41_10
		const lighthouse_background_41_10 = this.add.image(938.2, 357, "lighthouse", "Shape_41");
		lighthouse_background_41_10.setOrigin(0, 0);

		// lighthouse_background_42_10
		const lighthouse_background_42_10 = this.add.image(957.2, 373.7, "lighthouse", "Shape_42");
		lighthouse_background_42_10.setOrigin(0, 0);

		// lighthouse_background_41_11
		const lighthouse_background_41_11 = this.add.image(969, 397, "lighthouse", "Shape_41");
		lighthouse_background_41_11.setOrigin(0, 0);

		// lighthouse_background_30_6
		const lighthouse_background_30_6 = this.add.image(960.3, 397.8, "lighthouse", "Shape_30");
		lighthouse_background_30_6.setOrigin(0, 0);

		// lighthouse_background_29_11
		const lighthouse_background_29_11 = this.add.image(990.5, 402.6, "lighthouse", "Shape_29");
		lighthouse_background_29_11.setOrigin(0, 0);

		// lighthouse_background_39_9
		const lighthouse_background_39_9 = this.add.image(989.2, 414, "lighthouse", "Shape_39");
		lighthouse_background_39_9.setOrigin(0, 0);

		// lighthouse_background_31_9
		const lighthouse_background_31_9 = this.add.image(974.6466, 414.3918, "lighthouse", "Shape_31");
		lighthouse_background_31_9.setOrigin(0, 0);
		lighthouse_background_31_9.scaleX = 0.9996;
		lighthouse_background_31_9.scaleY = 0.9996;
		lighthouse_background_31_9.angle = -6.0141;

		// lighthouse_background_29_12
		const lighthouse_background_29_12 = this.add.image(1006.1, 419, "lighthouse", "Shape_29");
		lighthouse_background_29_12.setOrigin(0, 0);

		// lighthouse_background_32_8
		const lighthouse_background_32_8 = this.add.image(992.4, 434.3, "lighthouse", "Shape_32");
		lighthouse_background_32_8.setOrigin(0, 0);
		lighthouse_background_32_8.scaleX = 0.9998;
		lighthouse_background_32_8.scaleY = 0.9998;
		lighthouse_background_32_8.angle = 3.769;

		// lighthouse_background_38_9
		const lighthouse_background_38_9 = this.add.image(1000.9, 430.7, "lighthouse", "Shape_38");
		lighthouse_background_38_9.setOrigin(0, 0);

		// lighthouse_background_29_13
		const lighthouse_background_29_13 = this.add.image(927.7, 389, "lighthouse", "Shape_29");
		lighthouse_background_29_13.setOrigin(0, 0);

		// lighthouse_background_38_10
		const lighthouse_background_38_10 = this.add.image(921.3999, 368.5068, "lighthouse", "Shape_38");
		lighthouse_background_38_10.setOrigin(0, 0);
		lighthouse_background_38_10.angle = 0.5561;

		// lighthouse_background_41_12
		const lighthouse_background_41_12 = this.add.image(901.7971, 353.8668, "lighthouse", "Shape_41");
		lighthouse_background_41_12.setOrigin(0, 0);
		lighthouse_background_41_12.scaleX = 0.9995;
		lighthouse_background_41_12.scaleY = 0.9995;
		lighthouse_background_41_12.angle = -9.5667;

		// lighthouse_background_39_10
		const lighthouse_background_39_10 = this.add.image(899.04, 329.8662, "lighthouse", "Shape_39");
		lighthouse_background_39_10.setOrigin(0, 0);
		lighthouse_background_39_10.scaleX = 0.9997;
		lighthouse_background_39_10.scaleY = 0.9997;
		lighthouse_background_39_10.angle = 6.0616;

		// lighthouse_background_42_11
		const lighthouse_background_42_11 = this.add.image(972.3856, 427.2325, "lighthouse", "Shape_42");
		lighthouse_background_42_11.setOrigin(0, 0);
		lighthouse_background_42_11.scaleX = 0.9997;
		lighthouse_background_42_11.scaleY = 0.9997;
		lighthouse_background_42_11.angle = 4.5418;

		// lighthouse_background_42_12
		const lighthouse_background_42_12 = this.add.image(886.5571, 314.3854, "lighthouse", "Shape_42");
		lighthouse_background_42_12.setOrigin(0, 0);
		lighthouse_background_42_12.scaleX = 0.9995;
		lighthouse_background_42_12.scaleY = 0.9995;
		lighthouse_background_42_12.angle = 8.0153;

		// lighthouse_background_39_11
		const lighthouse_background_39_11 = this.add.image(956.4, 407.6, "lighthouse", "Shape_39");
		lighthouse_background_39_11.setOrigin(0, 0);

		// lighthouse_background_41_13
		const lighthouse_background_41_13 = this.add.image(937.4, 392.2, "lighthouse", "Shape_41");
		lighthouse_background_41_13.setOrigin(0, 0);

		// lighthouse_background_29_14
		const lighthouse_background_29_14 = this.add.image(906.5, 370.2, "lighthouse", "Shape_29");
		lighthouse_background_29_14.setOrigin(0, 0);
		lighthouse_background_29_14.scaleX = 1.1973;
		lighthouse_background_29_14.scaleY = 0.9651;
		lighthouse_background_29_14.angle = 9.1281;

		// lighthouse_background_42_13
		const lighthouse_background_42_13 = this.add.image(893.2354, 361.4111, "lighthouse", "Shape_42");
		lighthouse_background_42_13.setOrigin(0, 0);
		lighthouse_background_42_13.scaleX = 0.9991;
		lighthouse_background_42_13.scaleY = 0.9458;
		lighthouse_background_42_13.angle = 9.757;

		// lighthouse_background_32_9
		const lighthouse_background_32_9 = this.add.image(894, 351.2, "lighthouse", "Shape_32");
		lighthouse_background_32_9.setOrigin(0, 0);
		lighthouse_background_32_9.scaleX = 0.7943;
		lighthouse_background_32_9.scaleY = 1.2789;
		lighthouse_background_32_9.angle = 9.2213;

		// lighthouse_background_42_14
		const lighthouse_background_42_14 = this.add.image(910.9571, 381.9854, "lighthouse", "Shape_42");
		lighthouse_background_42_14.setOrigin(0, 0);
		lighthouse_background_42_14.scaleX = 0.9995;
		lighthouse_background_42_14.scaleY = 0.9995;
		lighthouse_background_42_14.angle = 8.0153;

		// lighthouse_background_36_4
		const lighthouse_background_36_4 = this.add.image(941.8, 407, "lighthouse", "Shape_36");
		lighthouse_background_36_4.setOrigin(0, 0);
		lighthouse_background_36_4.scaleX = 1.0042;
		lighthouse_background_36_4.scaleY = 0.9958;
		lighthouse_background_36_4.angle = 5.2232;

		// lighthouse_background_42_15
		const lighthouse_background_42_15 = this.add.image(923.8954, 402.9835, "lighthouse", "Shape_42");
		lighthouse_background_42_15.setOrigin(0, 0);
		lighthouse_background_42_15.scaleX = 0.9999;
		lighthouse_background_42_15.scaleY = 0.9999;
		lighthouse_background_42_15.angle = 2.5042;

		// lighthouse_background_31_10
		const lighthouse_background_31_10 = this.add.image(955.9988, 429.6962, "lighthouse", "Shape_31");
		lighthouse_background_31_10.setOrigin(0, 0);
		lighthouse_background_31_10.scaleX = 1.0096;
		lighthouse_background_31_10.scaleY = 0.9899;
		lighthouse_background_31_10.angle = 3.9864;

		// lighthouse_background_40_5
		const lighthouse_background_40_5 = this.add.image(937.4941, 423.0641, "lighthouse", "Shape_40");
		lighthouse_background_40_5.setOrigin(0, 0);
		lighthouse_background_40_5.scaleX = 0.9995;
		lighthouse_background_40_5.scaleY = 0.9995;
		lighthouse_background_40_5.angle = -0.8118;

		// lighthouse_background_29_15
		const lighthouse_background_29_15 = this.add.image(913.4, 403.2, "lighthouse", "Shape_29");
		lighthouse_background_29_15.setOrigin(0, 0);
		lighthouse_background_29_15.scaleX = 0.9986;
		lighthouse_background_29_15.scaleY = 0.9986;
		lighthouse_background_29_15.angle = 1.7065;

		// lighthouse_background_37_8
		const lighthouse_background_37_8 = this.add.image(891.1, 383.7, "lighthouse", "Shape_37");
		lighthouse_background_37_8.setOrigin(0, 0);
		lighthouse_background_37_8.scaleX = 0.9971;
		lighthouse_background_37_8.scaleY = 0.9029;
		lighthouse_background_37_8.angle = -4.6916;

		// lighthouse_background_41_14
		const lighthouse_background_41_14 = this.add.image(889.4, 398.2, "lighthouse", "Shape_41");
		lighthouse_background_41_14.setOrigin(0, 0);

		// lighthouse_background_31_11
		const lighthouse_background_31_11 = this.add.image(890.7, 298.1692, "lighthouse", "Shape_31");
		lighthouse_background_31_11.setOrigin(0, 0);
		lighthouse_background_31_11.scaleX = 1.0009;
		lighthouse_background_31_11.scaleY = 1.1912;
		lighthouse_background_31_11.angle = 2.4613;

		// lighthouse_background_29_16
		const lighthouse_background_29_16 = this.add.image(908.1, 285.4, "lighthouse", "Shape_29");
		lighthouse_background_29_16.setOrigin(0, 0);

		// lighthouse_background_39_12
		const lighthouse_background_39_12 = this.add.image(890.4, 278.4, "lighthouse", "Shape_39");
		lighthouse_background_39_12.setOrigin(0, 0);

		// lighthouse_background_42_16
		const lighthouse_background_42_16 = this.add.image(993.6556, 377.8082, "lighthouse", "Shape_42");
		lighthouse_background_42_16.setOrigin(0, 0);
		lighthouse_background_42_16.scaleX = 1.0507;
		lighthouse_background_42_16.scaleY = 0.9991;
		lighthouse_background_42_16.angle = 9.2355;

		// lighthouse_background_39_13
		const lighthouse_background_39_13 = this.add.image(1013.5781, 397.6, "lighthouse", "Shape_39");
		lighthouse_background_39_13.setOrigin(0, 0);
		lighthouse_background_39_13.scaleX = 0.7701;

		// lighthouse_background_32_10
		const lighthouse_background_32_10 = this.add.image(1010.2, 387.5, "lighthouse", "Shape_32");
		lighthouse_background_32_10.setOrigin(0, 0);
		lighthouse_background_32_10.scaleX = 1.0092;
		lighthouse_background_32_10.scaleY = 0.9902;
		lighthouse_background_32_10.angle = 1.5648;

		// lighthouse_background_37_9
		const lighthouse_background_37_9 = this.add.image(993, 364.6, "lighthouse", "Shape_37");
		lighthouse_background_37_9.setOrigin(0, 0);
		lighthouse_background_37_9.scaleY = 0.9385;

		// lighthouse_background_31_12
		const lighthouse_background_31_12 = this.add.image(981.5, 342.7, "lighthouse", "Shape_31");
		lighthouse_background_31_12.setOrigin(0, 0);

		// lighthouse_background_38_11
		const lighthouse_background_38_11 = this.add.image(958.1, 338.3, "lighthouse", "Shape_38");
		lighthouse_background_38_11.setOrigin(0, 0);

		// lighthouse_background_32_11
		const lighthouse_background_32_11 = this.add.image(966.7, 325.3, "lighthouse", "Shape_32");
		lighthouse_background_32_11.setOrigin(0, 0);
		lighthouse_background_32_11.scaleX = 1.0093;
		lighthouse_background_32_11.scaleY = 0.9908;
		lighthouse_background_32_11.angle = 7.7645;

		// lighthouse_background_42_17
		const lighthouse_background_42_17 = this.add.image(950.6231, 315.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_17.setOrigin(0, 0);
		lighthouse_background_42_17.scaleX = 0.9994;
		lighthouse_background_42_17.scaleY = 0.9994;
		lighthouse_background_42_17.angle = 10.7976;

		// lighthouse_background_31_13
		const lighthouse_background_31_13 = this.add.image(957.2794, 304.2187, "lighthouse", "Shape_31");
		lighthouse_background_31_13.setOrigin(0, 0);
		lighthouse_background_31_13.scaleX = 1.0073;
		lighthouse_background_31_13.scaleY = 0.8771;
		lighthouse_background_31_13.angle = 2.7984;

		// lighthouse_background_41_15
		const lighthouse_background_41_15 = this.add.image(931.0934, 305.9498, "lighthouse", "Shape_41");
		lighthouse_background_41_15.setOrigin(0, 0);
		lighthouse_background_41_15.scaleX = 0.9992;
		lighthouse_background_41_15.scaleY = 0.9992;
		lighthouse_background_41_15.angle = -14.5364;

		// lighthouse_background_39_14
		const lighthouse_background_39_14 = this.add.image(996.2972, 343.4191, "lighthouse", "Shape_39");
		lighthouse_background_39_14.setOrigin(0, 0);
		lighthouse_background_39_14.scaleX = 0.8934;
		lighthouse_background_39_14.scaleY = 0.9997;
		lighthouse_background_39_14.angle = -4.3277;

		// lighthouse_background_41_16
		const lighthouse_background_41_16 = this.add.image(970.1995, 360.9858, "lighthouse", "Shape_41");
		lighthouse_background_41_16.setOrigin(0, 0);
		lighthouse_background_41_16.scaleX = 0.9998;
		lighthouse_background_41_16.scaleY = 0.9998;
		lighthouse_background_41_16.angle = -4.0618;

		// lighthouse_background_38_12
		const lighthouse_background_38_12 = this.add.image(975.7, 320.3, "lighthouse", "Shape_38");
		lighthouse_background_38_12.setOrigin(0, 0);

		// lighthouse_background_41_17
		const lighthouse_background_41_17 = this.add.image(962.7986, 307.4764, "lighthouse", "Shape_41");
		lighthouse_background_41_17.setOrigin(0, 0);
		lighthouse_background_41_17.scaleY = 0.9978;
		lighthouse_background_41_17.angle = -6.7741;

		// lighthouse_background_41_18
		const lighthouse_background_41_18 = this.add.image(981.4, 449.4, "lighthouse", "Shape_41");
		lighthouse_background_41_18.setOrigin(0, 0);

		// lighthouse_background_33_4
		const lighthouse_background_33_4 = this.add.image(1003.7, 456.8, "lighthouse", "Shape_33");
		lighthouse_background_33_4.setOrigin(0, 0);
		lighthouse_background_33_4.scaleX = 0.9996;
		lighthouse_background_33_4.scaleY = 0.9996;
		lighthouse_background_33_4.angle = -6.3115;

		// lighthouse_background_38_13
		const lighthouse_background_38_13 = this.add.image(951.3962, 442.4704, "lighthouse", "Shape_38");
		lighthouse_background_38_13.setOrigin(0, 0);
		lighthouse_background_38_13.scaleX = 0.9997;
		lighthouse_background_38_13.scaleY = 0.9997;
		lighthouse_background_38_13.angle = 5.7748;

		// lighthouse_background_30_7
		const lighthouse_background_30_7 = this.add.image(973.9, 449, "lighthouse", "Shape_30");
		lighthouse_background_30_7.setOrigin(0, 0);

		// lighthouse_background_38_14
		const lighthouse_background_38_14 = this.add.image(999.8667, 464.4102, "lighthouse", "Shape_38");
		lighthouse_background_38_14.setOrigin(0, 0);
		lighthouse_background_38_14.scaleX = 0.9986;
		lighthouse_background_38_14.scaleY = 0.9986;
		lighthouse_background_38_14.angle = 17.4963;

		// lighthouse_background_29_17
		const lighthouse_background_29_17 = this.add.image(984.7, 464.6, "lighthouse", "Shape_29");
		lighthouse_background_29_17.setOrigin(0, 0);
		lighthouse_background_29_17.scaleX = 1.1616;
		lighthouse_background_29_17.scaleY = 0.9948;
		lighthouse_background_29_17.angle = -1.2781;

		// lighthouse_background_29_18
		const lighthouse_background_29_18 = this.add.image(1020.4, 475.2, "lighthouse", "Shape_29");
		lighthouse_background_29_18.setOrigin(0, 0);
		lighthouse_background_29_18.scaleX = 0.9994;
		lighthouse_background_29_18.scaleY = 0.9994;
		lighthouse_background_29_18.angle = 10.2642;

		// lighthouse_background_42_18
		const lighthouse_background_42_18 = this.add.image(1020.8512, 452.2248, "lighthouse", "Shape_42");
		lighthouse_background_42_18.setOrigin(0, 0);
		lighthouse_background_42_18.scaleX = 0.9995;
		lighthouse_background_42_18.scaleY = 0.9995;
		lighthouse_background_42_18.angle = 8.5601;

		// lighthouse_background_37_10
		const lighthouse_background_37_10 = this.add.image(1023.4, 434.2, "lighthouse", "Shape_37");
		lighthouse_background_37_10.setOrigin(0, 0);
		lighthouse_background_37_10.scaleY = 0.9692;

		// lighthouse_background_33_5
		const lighthouse_background_33_5 = this.add.image(998.4, 327.2, "lighthouse", "Shape_33");
		lighthouse_background_33_5.setOrigin(0, 0);
		lighthouse_background_33_5.scaleX = 1.0127;
		lighthouse_background_33_5.scaleY = 0.9874;
		lighthouse_background_33_5.angle = -9.0905;

		// lighthouse_background_42_19
		const lighthouse_background_42_19 = this.add.image(1011.6556, 362.2082, "lighthouse", "Shape_42");
		lighthouse_background_42_19.setOrigin(0, 0);
		lighthouse_background_42_19.scaleX = 1.0507;
		lighthouse_background_42_19.scaleY = 0.9991;
		lighthouse_background_42_19.angle = 9.2355;

		// lighthouse_background_38_15
		const lighthouse_background_38_15 = this.add.image(1017.7998, 414.8159, "lighthouse", "Shape_38");
		lighthouse_background_38_15.setOrigin(0, 0);
		lighthouse_background_38_15.angle = 1.3046;

		// lighthouse_background_31_14
		const lighthouse_background_31_14 = this.add.image(1026.0183, 404.7317, "lighthouse", "Shape_31");
		lighthouse_background_31_14.setOrigin(0, 0);
		lighthouse_background_31_14.scaleX = 1.0064;
		lighthouse_background_31_14.scaleY = 0.8764;
		lighthouse_background_31_14.angle = -12.9492;

		// lighthouse_background_29_19
		const lighthouse_background_29_19 = this.add.image(1012, 349.5, "lighthouse", "Shape_29");
		lighthouse_background_29_19.setOrigin(0, 0);
		lighthouse_background_29_19.scaleX = 1.1611;
		lighthouse_background_29_19.scaleY = 0.9944;
		lighthouse_background_29_19.angle = 6.523;

		// lighthouse_background_42_20
		const lighthouse_background_42_20 = this.add.image(920, 282.5, "lighthouse", "Shape_42");
		lighthouse_background_42_20.setOrigin(0, 0);

		// lighthouse_background_31_15
		const lighthouse_background_31_15 = this.add.image(938.2608, 285.997, "lighthouse", "Shape_31");
		lighthouse_background_31_15.setOrigin(0, 0);
		lighthouse_background_31_15.scaleX = 0.9988;
		lighthouse_background_31_15.scaleY = 0.9988;
		lighthouse_background_31_15.angle = -2.492;

		// lighthouse_background_29_20
		const lighthouse_background_29_20 = this.add.image(985.3, 309.4, "lighthouse", "Shape_29");
		lighthouse_background_29_20.setOrigin(0, 0);
		lighthouse_background_29_20.scaleX = 0.913;
		lighthouse_background_29_20.scaleY = 0.913;

		// lighthouse_background_29_21
		const lighthouse_background_29_21 = this.add.image(974.2, 285.2, "lighthouse", "Shape_29");
		lighthouse_background_29_21.setOrigin(0, 0);
		lighthouse_background_29_21.scaleX = 1.1604;
		lighthouse_background_29_21.scaleY = 1.0262;
		lighthouse_background_29_21.angle = 16.5558;

		// lighthouse_background_38_16
		const lighthouse_background_38_16 = this.add.image(952.6995, 282.2251, "lighthouse", "Shape_38");
		lighthouse_background_38_16.setOrigin(0, 0);
		lighthouse_background_38_16.scaleX = 0.9999;
		lighthouse_background_38_16.scaleY = 0.849;
		lighthouse_background_38_16.angle = 2.0578;

		// lighthouse_background_41_19
		const lighthouse_background_41_19 = this.add.image(866.3991, 296.1814, "lighthouse", "Shape_41");
		lighthouse_background_41_19.setOrigin(0, 0);
		lighthouse_background_41_19.scaleX = 0.9997;
		lighthouse_background_41_19.scaleY = 0.9997;
		lighthouse_background_41_19.angle = -5.3267;

		// lighthouse_background_38_17
		const lighthouse_background_38_17 = this.add.image(1025.4898, 380.4166, "lighthouse", "Shape_38");
		lighthouse_background_38_17.setOrigin(0, 0);
		lighthouse_background_38_17.scaleX = 0.9994;
		lighthouse_background_38_17.scaleY = 0.9994;
		lighthouse_background_38_17.angle = 9.5964;

		// lighthouse_background_32_12
		const lighthouse_background_32_12 = this.add.image(1030.3, 371.3, "lighthouse", "Shape_32");
		lighthouse_background_32_12.setOrigin(0, 0);
		lighthouse_background_32_12.scaleX = 1.0093;
		lighthouse_background_32_12.scaleY = 0.9908;
		lighthouse_background_32_12.angle = 7.7645;

		// lighthouse_background_29_22
		const lighthouse_background_29_22 = this.add.image(924.8, 264.9, "lighthouse", "Shape_29");
		lighthouse_background_29_22.setOrigin(0, 0);
		lighthouse_background_29_22.scaleX = 1.1605;
		lighthouse_background_29_22.scaleY = 0.9939;
		lighthouse_background_29_22.angle = 15.5303;

		// lighthouse_background_41_20
		const lighthouse_background_41_20 = this.add.image(903.2981, 266.173, "lighthouse", "Shape_41");
		lighthouse_background_41_20.setOrigin(0, 0);
		lighthouse_background_41_20.scaleX = 0.9995;
		lighthouse_background_41_20.scaleY = 0.9995;
		lighthouse_background_41_20.angle = -7.7725;

		// lighthouse_background_42_21
		const lighthouse_background_42_21 = this.add.image(1043.8472, 397.304, "lighthouse", "Shape_42");
		lighthouse_background_42_21.setOrigin(0, 0);
		lighthouse_background_42_21.scaleX = 0.9988;
		lighthouse_background_42_21.scaleY = 0.9988;
		lighthouse_background_42_21.angle = 15.2583;

		// lighthouse_background_29_23
		const lighthouse_background_29_23 = this.add.image(1045.7, 388.6, "lighthouse", "Shape_29");
		lighthouse_background_29_23.setOrigin(0, 0);

		// lighthouse_background_40_6
		const lighthouse_background_40_6 = this.add.image(1015.9012, 323.0985, "lighthouse", "Shape_40");
		lighthouse_background_40_6.setOrigin(0, 0);
		lighthouse_background_40_6.scaleX = 1.0939;
		lighthouse_background_40_6.scaleY = 1.102;
		lighthouse_background_40_6.angle = -0.5539;

		// lighthouse_background_42_22
		const lighthouse_background_42_22 = this.add.image(1000.2231, 301.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_22.setOrigin(0, 0);
		lighthouse_background_42_22.scaleX = 0.9994;
		lighthouse_background_42_22.scaleY = 0.9994;
		lighthouse_background_42_22.angle = 10.7976;

		// lighthouse_background_38_18
		const lighthouse_background_38_18 = this.add.image(987.8898, 284.4166, "lighthouse", "Shape_38");
		lighthouse_background_38_18.setOrigin(0, 0);
		lighthouse_background_38_18.scaleX = 0.9994;
		lighthouse_background_38_18.scaleY = 0.9994;
		lighthouse_background_38_18.angle = 9.5964;

		// lighthouse_background_31_16
		const lighthouse_background_31_16 = this.add.image(1015.5192, 306.276, "lighthouse", "Shape_31");
		lighthouse_background_31_16.setOrigin(0, 0);
		lighthouse_background_31_16.scaleX = 0.9143;
		lighthouse_background_31_16.scaleY = 1.5285;
		lighthouse_background_31_16.angle = -14.0395;

		// lighthouse_background_31_17
		const lighthouse_background_31_17 = this.add.image(1008.0265, 292.2055, "lighthouse", "Shape_31");
		lighthouse_background_31_17.setOrigin(0, 0);
		lighthouse_background_31_17.scaleX = 1.0054;
		lighthouse_background_31_17.scaleY = 0.8755;
		lighthouse_background_31_17.angle = 5.3214;

		// lighthouse_background_32_13
		const lighthouse_background_32_13 = this.add.image(991.1, 275.7, "lighthouse", "Shape_32");
		lighthouse_background_32_13.setOrigin(0, 0);
		lighthouse_background_32_13.scaleX = 1.0093;
		lighthouse_background_32_13.scaleY = 0.9908;
		lighthouse_background_32_13.angle = 7.7645;

		// lighthouse_background_38_19
		const lighthouse_background_38_19 = this.add.image(936.1962, 263.6704, "lighthouse", "Shape_38");
		lighthouse_background_38_19.setOrigin(0, 0);
		lighthouse_background_38_19.scaleX = 0.9997;
		lighthouse_background_38_19.scaleY = 0.9997;
		lighthouse_background_38_19.angle = 5.7748;

		// lighthouse_background_33_6
		const lighthouse_background_33_6 = this.add.image(949.2, 273.5, "lighthouse", "Shape_33");
		lighthouse_background_33_6.setOrigin(0, 0);
		lighthouse_background_33_6.scaleX = 1.003;
		lighthouse_background_33_6.scaleY = 0.9936;
		lighthouse_background_33_6.angle = -17.1862;

		// lighthouse_background_40_7
		const lighthouse_background_40_7 = this.add.image(1032.1, 348.9, "lighthouse", "Shape_40");
		lighthouse_background_40_7.setOrigin(0, 0);

		// lighthouse_background_31_18
		const lighthouse_background_31_18 = this.add.image(1035.1797, 329.1041, "lighthouse", "Shape_31");
		lighthouse_background_31_18.setOrigin(0, 0);
		lighthouse_background_31_18.scaleX = 1.0712;
		lighthouse_background_31_18.scaleY = 1.3041;
		lighthouse_background_31_18.angle = -8.8118;

		// lighthouse_background_39_15
		const lighthouse_background_39_15 = this.add.image(1051.4675, 368.7588, "lighthouse", "Shape_39");
		lighthouse_background_39_15.setOrigin(0, 0);
		lighthouse_background_39_15.scaleX = 0.7693;
		lighthouse_background_39_15.scaleY = 0.999;
		lighthouse_background_39_15.angle = 9.3233;

		// lighthouse_background_33_7
		const lighthouse_background_33_7 = this.add.image(1049.4, 356.1, "lighthouse", "Shape_33");
		lighthouse_background_33_7.setOrigin(0, 0);
		lighthouse_background_33_7.scaleX = 0.9998;
		lighthouse_background_33_7.scaleY = 0.9998;
		lighthouse_background_33_7.angle = -3.0453;

		// lighthouse_background_38_20
		const lighthouse_background_38_20 = this.add.image(1056.9, 384.7, "lighthouse", "Shape_38");
		lighthouse_background_38_20.setOrigin(0, 0);

		// lighthouse_background_32_14
		const lighthouse_background_32_14 = this.add.image(1064.8, 375.3, "lighthouse", "Shape_32");
		lighthouse_background_32_14.setOrigin(0, 0);
		lighthouse_background_32_14.scaleX = 0.9993;
		lighthouse_background_32_14.scaleY = 0.9993;
		lighthouse_background_32_14.angle = -12.2682;

		// lighthouse_background_29_24
		const lighthouse_background_29_24 = this.add.image(1080.1, 386.2, "lighthouse", "Shape_29");
		lighthouse_background_29_24.setOrigin(0, 0);

		// lighthouse_background_37_11
		const lighthouse_background_37_11 = this.add.image(1093.1, 404.6, "lighthouse", "Shape_37");
		lighthouse_background_37_11.setOrigin(0, 0);
		lighthouse_background_37_11.scaleX = 1.0033;
		lighthouse_background_37_11.scaleY = 0.8762;
		lighthouse_background_37_11.angle = 9.3598;

		// lighthouse_background_42_23
		const lighthouse_background_42_23 = this.add.image(1101.3962, 408.8665, "lighthouse", "Shape_42");
		lighthouse_background_42_23.setOrigin(0, 0);
		lighthouse_background_42_23.scaleX = 0.9999;
		lighthouse_background_42_23.scaleY = 0.9999;
		lighthouse_background_42_23.angle = 2.2722;

		// lighthouse_background_31_19
		const lighthouse_background_31_19 = this.add.image(878.7, 274.1692, "lighthouse", "Shape_31");
		lighthouse_background_31_19.setOrigin(0, 0);
		lighthouse_background_31_19.scaleX = 1.0009;
		lighthouse_background_31_19.scaleY = 1.1912;
		lighthouse_background_31_19.angle = 2.4613;

		// lighthouse_background_39_16
		const lighthouse_background_39_16 = this.add.image(867.6, 260.4, "lighthouse", "Shape_39");
		lighthouse_background_39_16.setOrigin(0, 0);

		// lighthouse_background_32_15
		const lighthouse_background_32_15 = this.add.image(893.5, 266.9, "lighthouse", "Shape_32");
		lighthouse_background_32_15.setOrigin(0, 0);

		// lighthouse_background_32_16
		const lighthouse_background_32_16 = this.add.image(1104.6, 431.9, "lighthouse", "Shape_32");
		lighthouse_background_32_16.setOrigin(0, 0);
		lighthouse_background_32_16.scaleX = 1.0092;
		lighthouse_background_32_16.scaleY = 0.9902;
		lighthouse_background_32_16.angle = 1.5648;

		// lighthouse_background_42_24
		const lighthouse_background_42_24 = this.add.image(875.6818, 343.0173, "lighthouse", "Shape_42");
		lighthouse_background_42_24.setOrigin(0, 0);
		lighthouse_background_42_24.scaleX = 1.0505;
		lighthouse_background_42_24.scaleY = 0.999;
		lighthouse_background_42_24.angle = 6.7332;

		// lighthouse_background_42_25
		const lighthouse_background_42_25 = this.add.image(982.7603, 475.0206, "lighthouse", "Shape_42");
		lighthouse_background_42_25.setOrigin(0, 0);
		lighthouse_background_42_25.scaleX = 1.1267;
		lighthouse_background_42_25.scaleY = 1.3571;
		lighthouse_background_42_25.angle = 9.986;

		// lighthouse_background_38_21
		const lighthouse_background_38_21 = this.add.image(865.8899, 327.2159, "lighthouse", "Shape_38");
		lighthouse_background_38_21.setOrigin(0, 0);
		lighthouse_background_38_21.scaleX = 0.9994;
		lighthouse_background_38_21.scaleY = 0.9994;
		lighthouse_background_38_21.angle = 9.5362;

		// lighthouse_background_34_3
		const lighthouse_background_34_3 = this.add.image(888.2, 334.7, "lighthouse", "Shape_34");
		lighthouse_background_34_3.setOrigin(0, 0);
		lighthouse_background_34_3.scaleX = 0.9991;
		lighthouse_background_34_3.scaleY = 0.8846;
		lighthouse_background_34_3.angle = 14.6163;

		// lighthouse_background_29_25
		const lighthouse_background_29_25 = this.add.image(871.6, 311.2, "lighthouse", "Shape_29");
		lighthouse_background_29_25.setOrigin(0, 0);
		lighthouse_background_29_25.scaleX = 1.1561;
		lighthouse_background_29_25.scaleY = 1.1406;
		lighthouse_background_29_25.angle = 10.2819;

		// lighthouse_background_40_8
		const lighthouse_background_40_8 = this.add.image(859.225, 304.6253, "lighthouse", "Shape_40");
		lighthouse_background_40_8.setOrigin(0, 0);
		lighthouse_background_40_8.scaleX = 0.8047;
		lighthouse_background_40_8.scaleY = 1.102;
		lighthouse_background_40_8.angle = -0.5541;

		// lighthouse_background_41_21
		const lighthouse_background_41_21 = this.add.image(868.1975, 383.1693, "lighthouse", "Shape_41");
		lighthouse_background_41_21.setOrigin(0, 0);
		lighthouse_background_41_21.scaleX = 0.9995;
		lighthouse_background_41_21.scaleY = 0.9995;
		lighthouse_background_41_21.angle = -8.8238;

		// lighthouse_background_29_26
		const lighthouse_background_29_26 = this.add.image(875.6, 363.1, "lighthouse", "Shape_29");
		lighthouse_background_29_26.setOrigin(0, 0);
		lighthouse_background_29_26.scaleX = 1.1611;
		lighthouse_background_29_26.scaleY = 0.9944;
		lighthouse_background_29_26.angle = 6.523;

		// lighthouse_background_40_9
		const lighthouse_background_40_9 = this.add.image(857.9104, 361.4109, "lighthouse", "Shape_40");
		lighthouse_background_40_9.setOrigin(0, 0);
		lighthouse_background_40_9.scaleX = 0.9595;
		lighthouse_background_40_9.scaleY = 0.8876;
		lighthouse_background_40_9.angle = -0.554;

		// lighthouse_background_42_26
		const lighthouse_background_42_26 = this.add.image(968.7682, 459.1532, "lighthouse", "Shape_42");
		lighthouse_background_42_26.setOrigin(0, 0);
		lighthouse_background_42_26.scaleX = 0.9983;
		lighthouse_background_42_26.scaleY = 0.9983;
		lighthouse_background_42_26.angle = 6.2056;

		// lighthouse_background_37_12
		const lighthouse_background_37_12 = this.add.image(925.6, 424.1, "lighthouse", "Shape_37");
		lighthouse_background_37_12.setOrigin(0, 0);
		lighthouse_background_37_12.scaleX = 0.7803;
		lighthouse_background_37_12.scaleY = 0.7323;
		lighthouse_background_37_12.angle = 3.5461;

		// lighthouse_background_29_27
		const lighthouse_background_29_27 = this.add.image(933.6, 444.5, "lighthouse", "Shape_29");
		lighthouse_background_29_27.setOrigin(0, 0);
		lighthouse_background_29_27.scaleX = 1.136;
		lighthouse_background_29_27.scaleY = 1.1613;
		lighthouse_background_29_27.angle = 2.0075;

		// lighthouse_background_33_8
		const lighthouse_background_33_8 = this.add.image(998.4, 488.4, "lighthouse", "Shape_33");
		lighthouse_background_33_8.setOrigin(0, 0);

		// lighthouse_background_41_22
		const lighthouse_background_41_22 = this.add.image(945.5997, 476.708, "lighthouse", "Shape_41");
		lighthouse_background_41_22.setOrigin(0, 0);
		lighthouse_background_41_22.scaleX = 0.9994;
		lighthouse_background_41_22.scaleY = 0.9994;
		lighthouse_background_41_22.angle = 2.2812;

		// lighthouse_background_31_20
		const lighthouse_background_31_20 = this.add.image(968.3, 482.7341, "lighthouse", "Shape_31");
		lighthouse_background_31_20.setOrigin(0, 0);
		lighthouse_background_31_20.scaleX = 0.9529;
		lighthouse_background_31_20.scaleY = 0.9529;

		// lighthouse_background_29_28
		const lighthouse_background_29_28 = this.add.image(951.7, 467, "lighthouse", "Shape_29");
		lighthouse_background_29_28.setOrigin(0, 0);
		lighthouse_background_29_28.scaleX = 0.913;
		lighthouse_background_29_28.scaleY = 0.913;

		// lighthouse_background_37_13
		const lighthouse_background_37_13 = this.add.image(870.5, 393.2, "lighthouse", "Shape_37");
		lighthouse_background_37_13.setOrigin(0, 0);
		lighthouse_background_37_13.scaleX = 1.0241;
		lighthouse_background_37_13.scaleY = 0.8937;
		lighthouse_background_37_13.angle = -8.9021;

		// lighthouse_background_43
		const lighthouse_background_43 = this.add.image(857.6, 268.5, "lighthouse", "Shape_43");
		lighthouse_background_43.setOrigin(0, 0);

		// lighthouse_background_28_2
		const lighthouse_background_28_2 = this.add.image(873, 272.9, "lighthouse", "Shape_28");
		lighthouse_background_28_2.setOrigin(0, 0);

		// lighthouse_background_29_29
		const lighthouse_background_29_29 = this.add.image(1163.7, 447.4, "lighthouse", "Shape_29");
		lighthouse_background_29_29.setOrigin(0, 0);

		// lighthouse_background_30_8
		const lighthouse_background_30_8 = this.add.image(1179.5, 467, "lighthouse", "Shape_30");
		lighthouse_background_30_8.setOrigin(0, 0);

		// lighthouse_background_31_21
		const lighthouse_background_31_21 = this.add.image(1189.5, 485.1, "lighthouse", "Shape_31");
		lighthouse_background_31_21.setOrigin(0, 0);

		// lighthouse_background_32_17
		const lighthouse_background_32_17 = this.add.image(1202.3, 506.5, "lighthouse", "Shape_32");
		lighthouse_background_32_17.setOrigin(0, 0);

		// lighthouse_background_33_9
		const lighthouse_background_33_9 = this.add.image(1216.4, 525.2, "lighthouse", "Shape_33");
		lighthouse_background_33_9.setOrigin(0, 0);

		// lighthouse_background_34_4
		const lighthouse_background_34_4 = this.add.image(1145.8, 466.8, "lighthouse", "Shape_34");
		lighthouse_background_34_4.setOrigin(0, 0);

		// lighthouse_background_35_3
		const lighthouse_background_35_3 = this.add.image(1156.5, 483.6, "lighthouse", "Shape_35");
		lighthouse_background_35_3.setOrigin(0, 0);

		// lighthouse_background_36_5
		const lighthouse_background_36_5 = this.add.image(1168.6, 497.8, "lighthouse", "Shape_36");
		lighthouse_background_36_5.setOrigin(0, 0);

		// lighthouse_background_37_14
		const lighthouse_background_37_14 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouse_background_37_14.setOrigin(0, 0);

		// lighthouse_background_37_15
		const lighthouse_background_37_15 = this.add.image(1186.2, 515.4, "lighthouse", "Shape_37");
		lighthouse_background_37_15.setOrigin(0, 0);

		// lighthouse_background_38_22
		const lighthouse_background_38_22 = this.add.image(1142.1, 443.5, "lighthouse", "Shape_38");
		lighthouse_background_38_22.setOrigin(0, 0);

		// lighthouse_background_39_17
		const lighthouse_background_39_17 = this.add.image(1162, 461.2, "lighthouse", "Shape_39");
		lighthouse_background_39_17.setOrigin(0, 0);

		// lighthouse_background_40_10
		const lighthouse_background_40_10 = this.add.image(1172.9, 477.3, "lighthouse", "Shape_40");
		lighthouse_background_40_10.setOrigin(0, 0);

		// lighthouse_background_41_23
		const lighthouse_background_41_23 = this.add.image(1179.8, 501, "lighthouse", "Shape_41");
		lighthouse_background_41_23.setOrigin(0, 0);

		// lighthouse_background_42_27
		const lighthouse_background_42_27 = this.add.image(1198.8, 517.7, "lighthouse", "Shape_42");
		lighthouse_background_42_27.setOrigin(0, 0);

		// lighthouse_background_41_24
		const lighthouse_background_41_24 = this.add.image(1210.6, 541, "lighthouse", "Shape_41");
		lighthouse_background_41_24.setOrigin(0, 0);

		// lighthouse_background_30_9
		const lighthouse_background_30_9 = this.add.image(1201.9, 541.8, "lighthouse", "Shape_30");
		lighthouse_background_30_9.setOrigin(0, 0);

		// lighthouse_background_29_30
		const lighthouse_background_29_30 = this.add.image(1232.1, 546.6, "lighthouse", "Shape_29");
		lighthouse_background_29_30.setOrigin(0, 0);

		// lighthouse_background_39_18
		const lighthouse_background_39_18 = this.add.image(1230.8, 558, "lighthouse", "Shape_39");
		lighthouse_background_39_18.setOrigin(0, 0);

		// lighthouse_background_31_22
		const lighthouse_background_31_22 = this.add.image(1216.2466, 558.3918, "lighthouse", "Shape_31");
		lighthouse_background_31_22.setOrigin(0, 0);
		lighthouse_background_31_22.scaleX = 0.9996;
		lighthouse_background_31_22.scaleY = 0.9996;
		lighthouse_background_31_22.angle = -6.0141;

		// lighthouse_background_29_31
		const lighthouse_background_29_31 = this.add.image(1247.7, 563, "lighthouse", "Shape_29");
		lighthouse_background_29_31.setOrigin(0, 0);

		// lighthouse_background_32_18
		const lighthouse_background_32_18 = this.add.image(1234, 578.3, "lighthouse", "Shape_32");
		lighthouse_background_32_18.setOrigin(0, 0);
		lighthouse_background_32_18.scaleX = 0.9998;
		lighthouse_background_32_18.scaleY = 0.9998;
		lighthouse_background_32_18.angle = 3.769;

		// lighthouse_background_38_23
		const lighthouse_background_38_23 = this.add.image(1242.5, 574.7, "lighthouse", "Shape_38");
		lighthouse_background_38_23.setOrigin(0, 0);

		// lighthouse_background_29_32
		const lighthouse_background_29_32 = this.add.image(1169.3, 533, "lighthouse", "Shape_29");
		lighthouse_background_29_32.setOrigin(0, 0);

		// lighthouse_background_38_24
		const lighthouse_background_38_24 = this.add.image(1162.9, 513.1, "lighthouse", "Shape_38");
		lighthouse_background_38_24.setOrigin(0, 0);

		// lighthouse_background_41_25
		const lighthouse_background_41_25 = this.add.image(1143.3971, 497.8668, "lighthouse", "Shape_41");
		lighthouse_background_41_25.setOrigin(0, 0);
		lighthouse_background_41_25.scaleX = 0.9995;
		lighthouse_background_41_25.scaleY = 0.9995;
		lighthouse_background_41_25.angle = -9.5667;

		// lighthouse_background_39_19
		const lighthouse_background_39_19 = this.add.image(1140.64, 473.8662, "lighthouse", "Shape_39");
		lighthouse_background_39_19.setOrigin(0, 0);
		lighthouse_background_39_19.scaleX = 0.9997;
		lighthouse_background_39_19.scaleY = 0.9997;
		lighthouse_background_39_19.angle = 6.0616;

		// lighthouse_background_42_28
		const lighthouse_background_42_28 = this.add.image(1213.9856, 571.2325, "lighthouse", "Shape_42");
		lighthouse_background_42_28.setOrigin(0, 0);
		lighthouse_background_42_28.scaleX = 0.9997;
		lighthouse_background_42_28.scaleY = 0.9997;
		lighthouse_background_42_28.angle = 4.5418;

		// lighthouse_background_42_29
		const lighthouse_background_42_29 = this.add.image(1128.9571, 458.7854, "lighthouse", "Shape_42");
		lighthouse_background_42_29.setOrigin(0, 0);
		lighthouse_background_42_29.scaleX = 0.9995;
		lighthouse_background_42_29.scaleY = 0.9995;
		lighthouse_background_42_29.angle = 8.0153;

		// lighthouse_background_39_20
		const lighthouse_background_39_20 = this.add.image(1198, 551.6, "lighthouse", "Shape_39");
		lighthouse_background_39_20.setOrigin(0, 0);

		// lighthouse_background_41_26
		const lighthouse_background_41_26 = this.add.image(1179, 536.2, "lighthouse", "Shape_41");
		lighthouse_background_41_26.setOrigin(0, 0);

		// lighthouse_background_29_33
		const lighthouse_background_29_33 = this.add.image(1148.7, 516.6, "lighthouse", "Shape_29");
		lighthouse_background_29_33.setOrigin(0, 0);
		lighthouse_background_29_33.scaleX = 1.1616;
		lighthouse_background_29_33.scaleY = 0.9948;
		lighthouse_background_29_33.angle = -1.2781;

		// lighthouse_background_32_19
		const lighthouse_background_32_19 = this.add.image(1136.4, 496.4, "lighthouse", "Shape_32");
		lighthouse_background_32_19.setOrigin(0, 0);
		lighthouse_background_32_19.scaleX = 0.786;
		lighthouse_background_32_19.scaleY = 1.1633;
		lighthouse_background_32_19.angle = -0.8643;

		// lighthouse_background_42_30
		const lighthouse_background_42_30 = this.add.image(1152.5571, 525.9854, "lighthouse", "Shape_42");
		lighthouse_background_42_30.setOrigin(0, 0);
		lighthouse_background_42_30.scaleX = 0.9995;
		lighthouse_background_42_30.scaleY = 0.9995;
		lighthouse_background_42_30.angle = 8.0153;

		// lighthouse_background_32_20
		const lighthouse_background_32_20 = this.add.image(1124.8, 483.1, "lighthouse", "Shape_32");
		lighthouse_background_32_20.setOrigin(0, 0);
		lighthouse_background_32_20.scaleX = 0.9998;
		lighthouse_background_32_20.scaleY = 0.9998;
		lighthouse_background_32_20.angle = 3.769;

		// lighthouse_background_36_6
		const lighthouse_background_36_6 = this.add.image(1183.4, 550.2, "lighthouse", "Shape_36");
		lighthouse_background_36_6.setOrigin(0, 0);
		lighthouse_background_36_6.scaleX = 1.0095;
		lighthouse_background_36_6.scaleY = 0.9906;
		lighthouse_background_36_6.angle = 7.8529;

		// lighthouse_background_42_31
		const lighthouse_background_42_31 = this.add.image(1165.4954, 546.9835, "lighthouse", "Shape_42");
		lighthouse_background_42_31.setOrigin(0, 0);
		lighthouse_background_42_31.scaleX = 0.9999;
		lighthouse_background_42_31.scaleY = 0.9999;
		lighthouse_background_42_31.angle = 2.5042;

		// lighthouse_background_31_23
		const lighthouse_background_31_23 = this.add.image(1197.5988, 573.6962, "lighthouse", "Shape_31");
		lighthouse_background_31_23.setOrigin(0, 0);
		lighthouse_background_31_23.scaleX = 1.0096;
		lighthouse_background_31_23.scaleY = 0.9899;
		lighthouse_background_31_23.angle = 3.9864;

		// lighthouse_background_40_11
		const lighthouse_background_40_11 = this.add.image(1179.0941, 567.0641, "lighthouse", "Shape_40");
		lighthouse_background_40_11.setOrigin(0, 0);
		lighthouse_background_40_11.scaleX = 0.9995;
		lighthouse_background_40_11.scaleY = 0.9995;
		lighthouse_background_40_11.angle = -0.8118;

		// lighthouse_background_29_34
		const lighthouse_background_29_34 = this.add.image(1155, 547.2, "lighthouse", "Shape_29");
		lighthouse_background_29_34.setOrigin(0, 0);
		lighthouse_background_29_34.scaleX = 0.9986;
		lighthouse_background_29_34.scaleY = 0.9986;
		lighthouse_background_29_34.angle = 1.7065;

		// lighthouse_background_37_16
		const lighthouse_background_37_16 = this.add.image(1134.6, 525.6, "lighthouse", "Shape_37");
		lighthouse_background_37_16.setOrigin(0, 0);
		lighthouse_background_37_16.scaleX = 0.9971;
		lighthouse_background_37_16.scaleY = 0.9971;
		lighthouse_background_37_16.angle = -4.6916;

		// lighthouse_background_31_24
		const lighthouse_background_31_24 = this.add.image(1133.5, 445.5, "lighthouse", "Shape_31");
		lighthouse_background_31_24.setOrigin(0, 0);

		// lighthouse_background_29_35
		const lighthouse_background_29_35 = this.add.image(1149.7, 429.4, "lighthouse", "Shape_29");
		lighthouse_background_29_35.setOrigin(0, 0);

		// lighthouse_background_39_21
		const lighthouse_background_39_21 = this.add.image(1131.6, 423.2, "lighthouse", "Shape_39");
		lighthouse_background_39_21.setOrigin(0, 0);

		// lighthouse_background_42_32
		const lighthouse_background_42_32 = this.add.image(1235.4418, 521.8734, "lighthouse", "Shape_42");
		lighthouse_background_42_32.setOrigin(0, 0);
		lighthouse_background_42_32.scaleX = 0.9991;
		lighthouse_background_42_32.scaleY = 0.9991;
		lighthouse_background_42_32.angle = 9.235;

		// lighthouse_background_39_22
		const lighthouse_background_39_22 = this.add.image(1254, 541.6, "lighthouse", "Shape_39");
		lighthouse_background_39_22.setOrigin(0, 0);

		// lighthouse_background_32_21
		const lighthouse_background_32_21 = this.add.image(1251.5, 532.5, "lighthouse", "Shape_32");
		lighthouse_background_32_21.setOrigin(0, 0);

		// lighthouse_background_41_27
		const lighthouse_background_41_27 = this.add.image(1211.7995, 504.9858, "lighthouse", "Shape_41");
		lighthouse_background_41_27.setOrigin(0, 0);
		lighthouse_background_41_27.scaleX = 0.9998;
		lighthouse_background_41_27.scaleY = 0.9998;
		lighthouse_background_41_27.angle = -4.0618;

		// lighthouse_background_37_17
		const lighthouse_background_37_17 = this.add.image(1234.2, 507.8, "lighthouse", "Shape_37");
		lighthouse_background_37_17.setOrigin(0, 0);

		// lighthouse_background_31_25
		const lighthouse_background_31_25 = this.add.image(1223.1, 486.7, "lighthouse", "Shape_31");
		lighthouse_background_31_25.setOrigin(0, 0);

		// lighthouse_background_38_25
		const lighthouse_background_38_25 = this.add.image(1199.7, 482.3, "lighthouse", "Shape_38");
		lighthouse_background_38_25.setOrigin(0, 0);

		// lighthouse_background_32_22
		const lighthouse_background_32_22 = this.add.image(1208.3, 469.3, "lighthouse", "Shape_32");
		lighthouse_background_32_22.setOrigin(0, 0);
		lighthouse_background_32_22.scaleX = 1.0093;
		lighthouse_background_32_22.scaleY = 0.9908;
		lighthouse_background_32_22.angle = 7.7645;

		// lighthouse_background_42_33
		const lighthouse_background_42_33 = this.add.image(1192.2231, 459.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_33.setOrigin(0, 0);
		lighthouse_background_42_33.scaleX = 0.9994;
		lighthouse_background_42_33.scaleY = 0.9994;
		lighthouse_background_42_33.angle = 10.7976;

		// lighthouse_background_31_26
		const lighthouse_background_31_26 = this.add.image(1198.0794, 448.2187, "lighthouse", "Shape_31");
		lighthouse_background_31_26.setOrigin(0, 0);
		lighthouse_background_31_26.scaleX = 1.0073;
		lighthouse_background_31_26.scaleY = 0.8771;
		lighthouse_background_31_26.angle = 2.7984;

		// lighthouse_background_41_28
		const lighthouse_background_41_28 = this.add.image(1172.6934, 449.9498, "lighthouse", "Shape_41");
		lighthouse_background_41_28.setOrigin(0, 0);
		lighthouse_background_41_28.scaleX = 0.9992;
		lighthouse_background_41_28.scaleY = 0.9992;
		lighthouse_background_41_28.angle = -14.5364;

		// lighthouse_background_30_10
		const lighthouse_background_30_10 = this.add.image(1183.9, 432.6, "lighthouse", "Shape_30");
		lighthouse_background_30_10.setOrigin(0, 0);

		// lighthouse_background_40_12
		const lighthouse_background_40_12 = this.add.image(1169.8941, 426.2641, "lighthouse", "Shape_40");
		lighthouse_background_40_12.setOrigin(0, 0);
		lighthouse_background_40_12.scaleX = 0.9995;
		lighthouse_background_40_12.scaleY = 0.9995;
		lighthouse_background_40_12.angle = -0.8118;

		// lighthouse_background_39_23
		const lighthouse_background_39_23 = this.add.image(1239.8972, 487.8191, "lighthouse", "Shape_39");
		lighthouse_background_39_23.setOrigin(0, 0);
		lighthouse_background_39_23.scaleX = 0.8934;
		lighthouse_background_39_23.scaleY = 0.9997;
		lighthouse_background_39_23.angle = -4.3277;

		// lighthouse_background_38_26
		const lighthouse_background_38_26 = this.add.image(1218.9, 463.5, "lighthouse", "Shape_38");
		lighthouse_background_38_26.setOrigin(0, 0);

		// lighthouse_background_41_29
		const lighthouse_background_41_29 = this.add.image(1200.6955, 453.8574, "lighthouse", "Shape_41");
		lighthouse_background_41_29.setOrigin(0, 0);
		lighthouse_background_41_29.scaleX = 1.0006;
		lighthouse_background_41_29.scaleY = 0.9983;
		lighthouse_background_41_29.angle = -12.2932;

		// lighthouse_background_31_27
		const lighthouse_background_31_27 = this.add.image(1225.686, 450.4989, "lighthouse", "Shape_31");
		lighthouse_background_31_27.setOrigin(0, 0);
		lighthouse_background_31_27.scaleX = 0.9993;
		lighthouse_background_31_27.scaleY = 0.9993;
		lighthouse_background_31_27.angle = 0.5731;

		// lighthouse_background_41_30
		const lighthouse_background_41_30 = this.add.image(1223, 593.4, "lighthouse", "Shape_41");
		lighthouse_background_41_30.setOrigin(0, 0);

		// lighthouse_background_33_10
		const lighthouse_background_33_10 = this.add.image(1245.3, 600.8, "lighthouse", "Shape_33");
		lighthouse_background_33_10.setOrigin(0, 0);
		lighthouse_background_33_10.scaleX = 0.9996;
		lighthouse_background_33_10.scaleY = 0.9996;
		lighthouse_background_33_10.angle = -6.3115;

		// lighthouse_background_38_27
		const lighthouse_background_38_27 = this.add.image(1192.9962, 586.4704, "lighthouse", "Shape_38");
		lighthouse_background_38_27.setOrigin(0, 0);
		lighthouse_background_38_27.scaleX = 0.9997;
		lighthouse_background_38_27.scaleY = 0.9997;
		lighthouse_background_38_27.angle = 5.7748;

		// lighthouse_background_30_11
		const lighthouse_background_30_11 = this.add.image(1215.5, 593, "lighthouse", "Shape_30");
		lighthouse_background_30_11.setOrigin(0, 0);

		// lighthouse_background_41_31
		const lighthouse_background_41_31 = this.add.image(1143.4, 564.6, "lighthouse", "Shape_41");
		lighthouse_background_41_31.setOrigin(0, 0);

		// lighthouse_background_38_28
		const lighthouse_background_38_28 = this.add.image(1241.4667, 608.4102, "lighthouse", "Shape_38");
		lighthouse_background_38_28.setOrigin(0, 0);
		lighthouse_background_38_28.scaleX = 0.9986;
		lighthouse_background_38_28.scaleY = 0.9986;
		lighthouse_background_38_28.angle = 17.4963;

		// lighthouse_background_29_36
		const lighthouse_background_29_36 = this.add.image(1227.1, 607.4, "lighthouse", "Shape_29");
		lighthouse_background_29_36.setOrigin(0, 0);
		lighthouse_background_29_36.scaleX = 1.1616;
		lighthouse_background_29_36.scaleY = 0.9948;
		lighthouse_background_29_36.angle = -1.2781;

		// lighthouse_background_29_37
		const lighthouse_background_29_37 = this.add.image(1262, 619.2, "lighthouse", "Shape_29");
		lighthouse_background_29_37.setOrigin(0, 0);
		lighthouse_background_29_37.scaleX = 0.9994;
		lighthouse_background_29_37.scaleY = 0.9994;
		lighthouse_background_29_37.angle = 10.2642;

		// lighthouse_background_42_34
		const lighthouse_background_42_34 = this.add.image(1262.4512, 596.2248, "lighthouse", "Shape_42");
		lighthouse_background_42_34.setOrigin(0, 0);
		lighthouse_background_42_34.scaleX = 0.9995;
		lighthouse_background_42_34.scaleY = 0.9995;
		lighthouse_background_42_34.angle = 8.5601;

		// lighthouse_background_42_35
		const lighthouse_background_42_35 = this.add.image(1276.975, 618.0272, "lighthouse", "Shape_42");
		lighthouse_background_42_35.setOrigin(0, 0);
		lighthouse_background_42_35.scaleX = 0.9986;
		lighthouse_background_42_35.scaleY = 0.9986;
		lighthouse_background_42_35.angle = 25.8289;

		// lighthouse_background_37_18
		const lighthouse_background_37_18 = this.add.image(1263, 577.8, "lighthouse", "Shape_37");
		lighthouse_background_37_18.setOrigin(0, 0);

		// lighthouse_background_29_38
		const lighthouse_background_29_38 = this.add.image(922.1, 303.4, "lighthouse", "Shape_29");
		lighthouse_background_29_38.setOrigin(0, 0);

		// lighthouse_background_30_12
		const lighthouse_background_30_12 = this.add.image(937.9, 323, "lighthouse", "Shape_30");
		lighthouse_background_30_12.setOrigin(0, 0);

		// lighthouse_background_31_28
		const lighthouse_background_31_28 = this.add.image(947.9, 341.1, "lighthouse", "Shape_31");
		lighthouse_background_31_28.setOrigin(0, 0);

		// lighthouse_background_32_23
		const lighthouse_background_32_23 = this.add.image(960.7, 362.5, "lighthouse", "Shape_32");
		lighthouse_background_32_23.setOrigin(0, 0);

		// lighthouse_background_33_11
		const lighthouse_background_33_11 = this.add.image(974.8, 381.2, "lighthouse", "Shape_33");
		lighthouse_background_33_11.setOrigin(0, 0);

		// lighthouse_background_34_5
		const lighthouse_background_34_5 = this.add.image(904.2, 322.8, "lighthouse", "Shape_34");
		lighthouse_background_34_5.setOrigin(0, 0);

		// lighthouse_background_35_4
		const lighthouse_background_35_4 = this.add.image(914.9, 339.6, "lighthouse", "Shape_35");
		lighthouse_background_35_4.setOrigin(0, 0);

		// lighthouse_background_36_7
		const lighthouse_background_36_7 = this.add.image(927, 353.8, "lighthouse", "Shape_36");
		lighthouse_background_36_7.setOrigin(0, 0);

		// lighthouse_background_37_19
		const lighthouse_background_37_19 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouse_background_37_19.setOrigin(0, 0);

		// lighthouse_background_37_20
		const lighthouse_background_37_20 = this.add.image(944.6, 371.4, "lighthouse", "Shape_37");
		lighthouse_background_37_20.setOrigin(0, 0);

		// lighthouse_background_38_29
		const lighthouse_background_38_29 = this.add.image(900.5, 299.5, "lighthouse", "Shape_38");
		lighthouse_background_38_29.setOrigin(0, 0);

		// lighthouse_background_39_24
		const lighthouse_background_39_24 = this.add.image(920.4, 317.2, "lighthouse", "Shape_39");
		lighthouse_background_39_24.setOrigin(0, 0);

		// lighthouse_background_40_13
		const lighthouse_background_40_13 = this.add.image(931.3, 333.3, "lighthouse", "Shape_40");
		lighthouse_background_40_13.setOrigin(0, 0);

		// lighthouse_background_41_32
		const lighthouse_background_41_32 = this.add.image(938.2, 357, "lighthouse", "Shape_41");
		lighthouse_background_41_32.setOrigin(0, 0);

		// lighthouse_background_42_36
		const lighthouse_background_42_36 = this.add.image(957.2, 373.7, "lighthouse", "Shape_42");
		lighthouse_background_42_36.setOrigin(0, 0);

		// lighthouse_background_41_33
		const lighthouse_background_41_33 = this.add.image(969, 397, "lighthouse", "Shape_41");
		lighthouse_background_41_33.setOrigin(0, 0);

		// lighthouse_background_30_13
		const lighthouse_background_30_13 = this.add.image(960.3, 397.8, "lighthouse", "Shape_30");
		lighthouse_background_30_13.setOrigin(0, 0);

		// lighthouse_background_29_39
		const lighthouse_background_29_39 = this.add.image(990.5, 402.6, "lighthouse", "Shape_29");
		lighthouse_background_29_39.setOrigin(0, 0);

		// lighthouse_background_39_25
		const lighthouse_background_39_25 = this.add.image(989.2, 414, "lighthouse", "Shape_39");
		lighthouse_background_39_25.setOrigin(0, 0);

		// lighthouse_background_31_29
		const lighthouse_background_31_29 = this.add.image(974.6466, 414.3918, "lighthouse", "Shape_31");
		lighthouse_background_31_29.setOrigin(0, 0);
		lighthouse_background_31_29.scaleX = 0.9996;
		lighthouse_background_31_29.scaleY = 0.9996;
		lighthouse_background_31_29.angle = -6.0141;

		// lighthouse_background_29_40
		const lighthouse_background_29_40 = this.add.image(1006.1, 419, "lighthouse", "Shape_29");
		lighthouse_background_29_40.setOrigin(0, 0);

		// lighthouse_background_32_24
		const lighthouse_background_32_24 = this.add.image(992.4, 434.3, "lighthouse", "Shape_32");
		lighthouse_background_32_24.setOrigin(0, 0);
		lighthouse_background_32_24.scaleX = 0.9998;
		lighthouse_background_32_24.scaleY = 0.9998;
		lighthouse_background_32_24.angle = 3.769;

		// lighthouse_background_38_30
		const lighthouse_background_38_30 = this.add.image(1000.9, 430.7, "lighthouse", "Shape_38");
		lighthouse_background_38_30.setOrigin(0, 0);

		// lighthouse_background_29_41
		const lighthouse_background_29_41 = this.add.image(927.7, 389, "lighthouse", "Shape_29");
		lighthouse_background_29_41.setOrigin(0, 0);

		// lighthouse_background_38_31
		const lighthouse_background_38_31 = this.add.image(921.3999, 368.5068, "lighthouse", "Shape_38");
		lighthouse_background_38_31.setOrigin(0, 0);
		lighthouse_background_38_31.angle = 0.5561;

		// lighthouse_background_41_34
		const lighthouse_background_41_34 = this.add.image(901.7971, 353.8668, "lighthouse", "Shape_41");
		lighthouse_background_41_34.setOrigin(0, 0);
		lighthouse_background_41_34.scaleX = 0.9995;
		lighthouse_background_41_34.scaleY = 0.9995;
		lighthouse_background_41_34.angle = -9.5667;

		// lighthouse_background_39_26
		const lighthouse_background_39_26 = this.add.image(899.04, 329.8662, "lighthouse", "Shape_39");
		lighthouse_background_39_26.setOrigin(0, 0);
		lighthouse_background_39_26.scaleX = 0.9997;
		lighthouse_background_39_26.scaleY = 0.9997;
		lighthouse_background_39_26.angle = 6.0616;

		// lighthouse_background_42_37
		const lighthouse_background_42_37 = this.add.image(972.3856, 427.2325, "lighthouse", "Shape_42");
		lighthouse_background_42_37.setOrigin(0, 0);
		lighthouse_background_42_37.scaleX = 0.9997;
		lighthouse_background_42_37.scaleY = 0.9997;
		lighthouse_background_42_37.angle = 4.5418;

		// lighthouse_background_42_38
		const lighthouse_background_42_38 = this.add.image(886.5571, 314.3854, "lighthouse", "Shape_42");
		lighthouse_background_42_38.setOrigin(0, 0);
		lighthouse_background_42_38.scaleX = 0.9995;
		lighthouse_background_42_38.scaleY = 0.9995;
		lighthouse_background_42_38.angle = 8.0153;

		// lighthouse_background_39_27
		const lighthouse_background_39_27 = this.add.image(956.4, 407.6, "lighthouse", "Shape_39");
		lighthouse_background_39_27.setOrigin(0, 0);

		// lighthouse_background_41_35
		const lighthouse_background_41_35 = this.add.image(937.4, 392.2, "lighthouse", "Shape_41");
		lighthouse_background_41_35.setOrigin(0, 0);

		// lighthouse_background_29_42
		const lighthouse_background_29_42 = this.add.image(906.5, 370.2, "lighthouse", "Shape_29");
		lighthouse_background_29_42.setOrigin(0, 0);
		lighthouse_background_29_42.scaleX = 1.1973;
		lighthouse_background_29_42.scaleY = 0.9651;
		lighthouse_background_29_42.angle = 9.1281;

		// lighthouse_background_42_39
		const lighthouse_background_42_39 = this.add.image(893.2354, 361.4111, "lighthouse", "Shape_42");
		lighthouse_background_42_39.setOrigin(0, 0);
		lighthouse_background_42_39.scaleX = 0.9991;
		lighthouse_background_42_39.scaleY = 0.9458;
		lighthouse_background_42_39.angle = 9.757;

		// lighthouse_background_32_25
		const lighthouse_background_32_25 = this.add.image(894, 351.2, "lighthouse", "Shape_32");
		lighthouse_background_32_25.setOrigin(0, 0);
		lighthouse_background_32_25.scaleX = 0.7943;
		lighthouse_background_32_25.scaleY = 1.2789;
		lighthouse_background_32_25.angle = 9.2213;

		// lighthouse_background_42_40
		const lighthouse_background_42_40 = this.add.image(910.9571, 381.9854, "lighthouse", "Shape_42");
		lighthouse_background_42_40.setOrigin(0, 0);
		lighthouse_background_42_40.scaleX = 0.9995;
		lighthouse_background_42_40.scaleY = 0.9995;
		lighthouse_background_42_40.angle = 8.0153;

		// lighthouse_background_36_8
		const lighthouse_background_36_8 = this.add.image(941.8, 407, "lighthouse", "Shape_36");
		lighthouse_background_36_8.setOrigin(0, 0);
		lighthouse_background_36_8.scaleX = 1.0042;
		lighthouse_background_36_8.scaleY = 0.9958;
		lighthouse_background_36_8.angle = 5.2232;

		// lighthouse_background_42_41
		const lighthouse_background_42_41 = this.add.image(923.8954, 402.9835, "lighthouse", "Shape_42");
		lighthouse_background_42_41.setOrigin(0, 0);
		lighthouse_background_42_41.scaleX = 0.9999;
		lighthouse_background_42_41.scaleY = 0.9999;
		lighthouse_background_42_41.angle = 2.5042;

		// lighthouse_background_31_30
		const lighthouse_background_31_30 = this.add.image(955.9988, 429.6962, "lighthouse", "Shape_31");
		lighthouse_background_31_30.setOrigin(0, 0);
		lighthouse_background_31_30.scaleX = 1.0096;
		lighthouse_background_31_30.scaleY = 0.9899;
		lighthouse_background_31_30.angle = 3.9864;

		// lighthouse_background_40_14
		const lighthouse_background_40_14 = this.add.image(937.4941, 423.0641, "lighthouse", "Shape_40");
		lighthouse_background_40_14.setOrigin(0, 0);
		lighthouse_background_40_14.scaleX = 0.9995;
		lighthouse_background_40_14.scaleY = 0.9995;
		lighthouse_background_40_14.angle = -0.8118;

		// lighthouse_background_29_43
		const lighthouse_background_29_43 = this.add.image(913.4, 403.2, "lighthouse", "Shape_29");
		lighthouse_background_29_43.setOrigin(0, 0);
		lighthouse_background_29_43.scaleX = 0.9986;
		lighthouse_background_29_43.scaleY = 0.9986;
		lighthouse_background_29_43.angle = 1.7065;

		// lighthouse_background_37_21
		const lighthouse_background_37_21 = this.add.image(891.1, 383.7, "lighthouse", "Shape_37");
		lighthouse_background_37_21.setOrigin(0, 0);
		lighthouse_background_37_21.scaleX = 0.9971;
		lighthouse_background_37_21.scaleY = 0.9029;
		lighthouse_background_37_21.angle = -4.6916;

		// lighthouse_background_41_36
		const lighthouse_background_41_36 = this.add.image(889.4, 398.2, "lighthouse", "Shape_41");
		lighthouse_background_41_36.setOrigin(0, 0);

		// lighthouse_background_31_31
		const lighthouse_background_31_31 = this.add.image(890.7, 298.1692, "lighthouse", "Shape_31");
		lighthouse_background_31_31.setOrigin(0, 0);
		lighthouse_background_31_31.scaleX = 1.0009;
		lighthouse_background_31_31.scaleY = 1.1912;
		lighthouse_background_31_31.angle = 2.4613;

		// lighthouse_background_29_44
		const lighthouse_background_29_44 = this.add.image(908.1, 285.4, "lighthouse", "Shape_29");
		lighthouse_background_29_44.setOrigin(0, 0);

		// lighthouse_background_39_28
		const lighthouse_background_39_28 = this.add.image(890.4, 278.4, "lighthouse", "Shape_39");
		lighthouse_background_39_28.setOrigin(0, 0);

		// lighthouse_background_42_42
		const lighthouse_background_42_42 = this.add.image(993.6556, 377.8082, "lighthouse", "Shape_42");
		lighthouse_background_42_42.setOrigin(0, 0);
		lighthouse_background_42_42.scaleX = 1.0507;
		lighthouse_background_42_42.scaleY = 0.9991;
		lighthouse_background_42_42.angle = 9.2355;

		// lighthouse_background_39_29
		const lighthouse_background_39_29 = this.add.image(1013.5781, 397.6, "lighthouse", "Shape_39");
		lighthouse_background_39_29.setOrigin(0, 0);
		lighthouse_background_39_29.scaleX = 0.7701;

		// lighthouse_background_32_26
		const lighthouse_background_32_26 = this.add.image(1010.2, 387.5, "lighthouse", "Shape_32");
		lighthouse_background_32_26.setOrigin(0, 0);
		lighthouse_background_32_26.scaleX = 1.0092;
		lighthouse_background_32_26.scaleY = 0.9902;
		lighthouse_background_32_26.angle = 1.5648;

		// lighthouse_background_37_22
		const lighthouse_background_37_22 = this.add.image(993, 364.6, "lighthouse", "Shape_37");
		lighthouse_background_37_22.setOrigin(0, 0);
		lighthouse_background_37_22.scaleY = 0.9385;

		// lighthouse_background_31_32
		const lighthouse_background_31_32 = this.add.image(981.5, 342.7, "lighthouse", "Shape_31");
		lighthouse_background_31_32.setOrigin(0, 0);

		// lighthouse_background_38_32
		const lighthouse_background_38_32 = this.add.image(958.1, 338.3, "lighthouse", "Shape_38");
		lighthouse_background_38_32.setOrigin(0, 0);

		// lighthouse_background_32_27
		const lighthouse_background_32_27 = this.add.image(966.7, 325.3, "lighthouse", "Shape_32");
		lighthouse_background_32_27.setOrigin(0, 0);
		lighthouse_background_32_27.scaleX = 1.0093;
		lighthouse_background_32_27.scaleY = 0.9908;
		lighthouse_background_32_27.angle = 7.7645;

		// lighthouse_background_42_43
		const lighthouse_background_42_43 = this.add.image(950.6231, 315.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_43.setOrigin(0, 0);
		lighthouse_background_42_43.scaleX = 0.9994;
		lighthouse_background_42_43.scaleY = 0.9994;
		lighthouse_background_42_43.angle = 10.7976;

		// lighthouse_background_31_33
		const lighthouse_background_31_33 = this.add.image(957.2794, 304.2187, "lighthouse", "Shape_31");
		lighthouse_background_31_33.setOrigin(0, 0);
		lighthouse_background_31_33.scaleX = 1.0073;
		lighthouse_background_31_33.scaleY = 0.8771;
		lighthouse_background_31_33.angle = 2.7984;

		// lighthouse_background_41_37
		const lighthouse_background_41_37 = this.add.image(931.0934, 305.9498, "lighthouse", "Shape_41");
		lighthouse_background_41_37.setOrigin(0, 0);
		lighthouse_background_41_37.scaleX = 0.9992;
		lighthouse_background_41_37.scaleY = 0.9992;
		lighthouse_background_41_37.angle = -14.5364;

		// lighthouse_background_39_30
		const lighthouse_background_39_30 = this.add.image(996.2972, 343.4191, "lighthouse", "Shape_39");
		lighthouse_background_39_30.setOrigin(0, 0);
		lighthouse_background_39_30.scaleX = 0.8934;
		lighthouse_background_39_30.scaleY = 0.9997;
		lighthouse_background_39_30.angle = -4.3277;

		// lighthouse_background_41_38
		const lighthouse_background_41_38 = this.add.image(970.1995, 360.9858, "lighthouse", "Shape_41");
		lighthouse_background_41_38.setOrigin(0, 0);
		lighthouse_background_41_38.scaleX = 0.9998;
		lighthouse_background_41_38.scaleY = 0.9998;
		lighthouse_background_41_38.angle = -4.0618;

		// lighthouse_background_38_33
		const lighthouse_background_38_33 = this.add.image(975.7, 320.3, "lighthouse", "Shape_38");
		lighthouse_background_38_33.setOrigin(0, 0);

		// lighthouse_background_41_39
		const lighthouse_background_41_39 = this.add.image(962.7986, 307.4764, "lighthouse", "Shape_41");
		lighthouse_background_41_39.setOrigin(0, 0);
		lighthouse_background_41_39.scaleY = 0.9978;
		lighthouse_background_41_39.angle = -6.7741;

		// lighthouse_background_41_40
		const lighthouse_background_41_40 = this.add.image(981.4, 449.4, "lighthouse", "Shape_41");
		lighthouse_background_41_40.setOrigin(0, 0);

		// lighthouse_background_33_12
		const lighthouse_background_33_12 = this.add.image(1003.7, 456.8, "lighthouse", "Shape_33");
		lighthouse_background_33_12.setOrigin(0, 0);
		lighthouse_background_33_12.scaleX = 0.9996;
		lighthouse_background_33_12.scaleY = 0.9996;
		lighthouse_background_33_12.angle = -6.3115;

		// lighthouse_background_38_34
		const lighthouse_background_38_34 = this.add.image(951.3962, 442.4704, "lighthouse", "Shape_38");
		lighthouse_background_38_34.setOrigin(0, 0);
		lighthouse_background_38_34.scaleX = 0.9997;
		lighthouse_background_38_34.scaleY = 0.9997;
		lighthouse_background_38_34.angle = 5.7748;

		// lighthouse_background_30_14
		const lighthouse_background_30_14 = this.add.image(973.9, 449, "lighthouse", "Shape_30");
		lighthouse_background_30_14.setOrigin(0, 0);

		// lighthouse_background_38_35
		const lighthouse_background_38_35 = this.add.image(999.8667, 464.4102, "lighthouse", "Shape_38");
		lighthouse_background_38_35.setOrigin(0, 0);
		lighthouse_background_38_35.scaleX = 0.9986;
		lighthouse_background_38_35.scaleY = 0.9986;
		lighthouse_background_38_35.angle = 17.4963;

		// lighthouse_background_29_45
		const lighthouse_background_29_45 = this.add.image(984.7, 464.6, "lighthouse", "Shape_29");
		lighthouse_background_29_45.setOrigin(0, 0);
		lighthouse_background_29_45.scaleX = 1.1616;
		lighthouse_background_29_45.scaleY = 0.9948;
		lighthouse_background_29_45.angle = -1.2781;

		// lighthouse_background_29_46
		const lighthouse_background_29_46 = this.add.image(1020.4, 475.2, "lighthouse", "Shape_29");
		lighthouse_background_29_46.setOrigin(0, 0);
		lighthouse_background_29_46.scaleX = 0.9994;
		lighthouse_background_29_46.scaleY = 0.9994;
		lighthouse_background_29_46.angle = 10.2642;

		// lighthouse_background_42_44
		const lighthouse_background_42_44 = this.add.image(1020.8512, 452.2248, "lighthouse", "Shape_42");
		lighthouse_background_42_44.setOrigin(0, 0);
		lighthouse_background_42_44.scaleX = 0.9995;
		lighthouse_background_42_44.scaleY = 0.9995;
		lighthouse_background_42_44.angle = 8.5601;

		// lighthouse_background_37_23
		const lighthouse_background_37_23 = this.add.image(1023.4, 434.2, "lighthouse", "Shape_37");
		lighthouse_background_37_23.setOrigin(0, 0);
		lighthouse_background_37_23.scaleY = 0.9692;

		// lighthouse_background_33_13
		const lighthouse_background_33_13 = this.add.image(998.4, 327.2, "lighthouse", "Shape_33");
		lighthouse_background_33_13.setOrigin(0, 0);
		lighthouse_background_33_13.scaleX = 1.0127;
		lighthouse_background_33_13.scaleY = 0.9874;
		lighthouse_background_33_13.angle = -9.0905;

		// lighthouse_background_42_45
		const lighthouse_background_42_45 = this.add.image(1011.6556, 362.2082, "lighthouse", "Shape_42");
		lighthouse_background_42_45.setOrigin(0, 0);
		lighthouse_background_42_45.scaleX = 1.0507;
		lighthouse_background_42_45.scaleY = 0.9991;
		lighthouse_background_42_45.angle = 9.2355;

		// lighthouse_background_38_36
		const lighthouse_background_38_36 = this.add.image(1017.7998, 414.8159, "lighthouse", "Shape_38");
		lighthouse_background_38_36.setOrigin(0, 0);
		lighthouse_background_38_36.angle = 1.3046;

		// lighthouse_background_31_34
		const lighthouse_background_31_34 = this.add.image(1026.0183, 404.7317, "lighthouse", "Shape_31");
		lighthouse_background_31_34.setOrigin(0, 0);
		lighthouse_background_31_34.scaleX = 1.0064;
		lighthouse_background_31_34.scaleY = 0.8764;
		lighthouse_background_31_34.angle = -12.9492;

		// lighthouse_background_29_47
		const lighthouse_background_29_47 = this.add.image(1012, 349.5, "lighthouse", "Shape_29");
		lighthouse_background_29_47.setOrigin(0, 0);
		lighthouse_background_29_47.scaleX = 1.1611;
		lighthouse_background_29_47.scaleY = 0.9944;
		lighthouse_background_29_47.angle = 6.523;

		// lighthouse_background_42_46
		const lighthouse_background_42_46 = this.add.image(920, 282.5, "lighthouse", "Shape_42");
		lighthouse_background_42_46.setOrigin(0, 0);

		// lighthouse_background_31_35
		const lighthouse_background_31_35 = this.add.image(938.2608, 285.997, "lighthouse", "Shape_31");
		lighthouse_background_31_35.setOrigin(0, 0);
		lighthouse_background_31_35.scaleX = 0.9988;
		lighthouse_background_31_35.scaleY = 0.9988;
		lighthouse_background_31_35.angle = -2.492;

		// lighthouse_background_29_48
		const lighthouse_background_29_48 = this.add.image(985.3, 309.4, "lighthouse", "Shape_29");
		lighthouse_background_29_48.setOrigin(0, 0);
		lighthouse_background_29_48.scaleX = 0.913;
		lighthouse_background_29_48.scaleY = 0.913;

		// lighthouse_background_29_49
		const lighthouse_background_29_49 = this.add.image(974.2, 285.2, "lighthouse", "Shape_29");
		lighthouse_background_29_49.setOrigin(0, 0);
		lighthouse_background_29_49.scaleX = 1.1604;
		lighthouse_background_29_49.scaleY = 1.0262;
		lighthouse_background_29_49.angle = 16.5558;

		// lighthouse_background_38_37
		const lighthouse_background_38_37 = this.add.image(952.6995, 282.2251, "lighthouse", "Shape_38");
		lighthouse_background_38_37.setOrigin(0, 0);
		lighthouse_background_38_37.scaleX = 0.9999;
		lighthouse_background_38_37.scaleY = 0.849;
		lighthouse_background_38_37.angle = 2.0578;

		// lighthouse_background_41_41
		const lighthouse_background_41_41 = this.add.image(866.3991, 296.1814, "lighthouse", "Shape_41");
		lighthouse_background_41_41.setOrigin(0, 0);
		lighthouse_background_41_41.scaleX = 0.9997;
		lighthouse_background_41_41.scaleY = 0.9997;
		lighthouse_background_41_41.angle = -5.3267;

		// lighthouse_background_38_38
		const lighthouse_background_38_38 = this.add.image(1025.4898, 380.4166, "lighthouse", "Shape_38");
		lighthouse_background_38_38.setOrigin(0, 0);
		lighthouse_background_38_38.scaleX = 0.9994;
		lighthouse_background_38_38.scaleY = 0.9994;
		lighthouse_background_38_38.angle = 9.5964;

		// lighthouse_background_32_28
		const lighthouse_background_32_28 = this.add.image(1030.3, 371.3, "lighthouse", "Shape_32");
		lighthouse_background_32_28.setOrigin(0, 0);
		lighthouse_background_32_28.scaleX = 1.0093;
		lighthouse_background_32_28.scaleY = 0.9908;
		lighthouse_background_32_28.angle = 7.7645;

		// lighthouse_background_29_50
		const lighthouse_background_29_50 = this.add.image(924.8, 264.9, "lighthouse", "Shape_29");
		lighthouse_background_29_50.setOrigin(0, 0);
		lighthouse_background_29_50.scaleX = 1.1605;
		lighthouse_background_29_50.scaleY = 0.9939;
		lighthouse_background_29_50.angle = 15.5303;

		// lighthouse_background_41_42
		const lighthouse_background_41_42 = this.add.image(903.2981, 266.173, "lighthouse", "Shape_41");
		lighthouse_background_41_42.setOrigin(0, 0);
		lighthouse_background_41_42.scaleX = 0.9995;
		lighthouse_background_41_42.scaleY = 0.9995;
		lighthouse_background_41_42.angle = -7.7725;

		// lighthouse_background_42_47
		const lighthouse_background_42_47 = this.add.image(1043.8472, 397.304, "lighthouse", "Shape_42");
		lighthouse_background_42_47.setOrigin(0, 0);
		lighthouse_background_42_47.scaleX = 0.9988;
		lighthouse_background_42_47.scaleY = 0.9988;
		lighthouse_background_42_47.angle = 15.2583;

		// lighthouse_background_29_51
		const lighthouse_background_29_51 = this.add.image(1045.7, 388.6, "lighthouse", "Shape_29");
		lighthouse_background_29_51.setOrigin(0, 0);

		// lighthouse_background_40_15
		const lighthouse_background_40_15 = this.add.image(1015.9012, 323.0985, "lighthouse", "Shape_40");
		lighthouse_background_40_15.setOrigin(0, 0);
		lighthouse_background_40_15.scaleX = 1.0939;
		lighthouse_background_40_15.scaleY = 1.102;
		lighthouse_background_40_15.angle = -0.5539;

		// lighthouse_background_42_48
		const lighthouse_background_42_48 = this.add.image(1000.2231, 301.5863, "lighthouse", "Shape_42");
		lighthouse_background_42_48.setOrigin(0, 0);
		lighthouse_background_42_48.scaleX = 0.9994;
		lighthouse_background_42_48.scaleY = 0.9994;
		lighthouse_background_42_48.angle = 10.7976;

		// lighthouse_background_38_39
		const lighthouse_background_38_39 = this.add.image(987.8898, 284.4166, "lighthouse", "Shape_38");
		lighthouse_background_38_39.setOrigin(0, 0);
		lighthouse_background_38_39.scaleX = 0.9994;
		lighthouse_background_38_39.scaleY = 0.9994;
		lighthouse_background_38_39.angle = 9.5964;

		// lighthouse_background_31_36
		const lighthouse_background_31_36 = this.add.image(1015.5192, 306.276, "lighthouse", "Shape_31");
		lighthouse_background_31_36.setOrigin(0, 0);
		lighthouse_background_31_36.scaleX = 0.9143;
		lighthouse_background_31_36.scaleY = 1.5285;
		lighthouse_background_31_36.angle = -14.0395;

		// lighthouse_background_31_37
		const lighthouse_background_31_37 = this.add.image(1008.0265, 292.2055, "lighthouse", "Shape_31");
		lighthouse_background_31_37.setOrigin(0, 0);
		lighthouse_background_31_37.scaleX = 1.0054;
		lighthouse_background_31_37.scaleY = 0.8755;
		lighthouse_background_31_37.angle = 5.3214;

		// lighthouse_background_32_29
		const lighthouse_background_32_29 = this.add.image(991.1, 275.7, "lighthouse", "Shape_32");
		lighthouse_background_32_29.setOrigin(0, 0);
		lighthouse_background_32_29.scaleX = 1.0093;
		lighthouse_background_32_29.scaleY = 0.9908;
		lighthouse_background_32_29.angle = 7.7645;

		// lighthouse_background_38_40
		const lighthouse_background_38_40 = this.add.image(936.1962, 263.6704, "lighthouse", "Shape_38");
		lighthouse_background_38_40.setOrigin(0, 0);
		lighthouse_background_38_40.scaleX = 0.9997;
		lighthouse_background_38_40.scaleY = 0.9997;
		lighthouse_background_38_40.angle = 5.7748;

		// lighthouse_background_33_14
		const lighthouse_background_33_14 = this.add.image(949.2, 273.5, "lighthouse", "Shape_33");
		lighthouse_background_33_14.setOrigin(0, 0);
		lighthouse_background_33_14.scaleX = 1.003;
		lighthouse_background_33_14.scaleY = 0.9936;
		lighthouse_background_33_14.angle = -17.1862;

		// lighthouse_background_40_16
		const lighthouse_background_40_16 = this.add.image(1032.1, 348.9, "lighthouse", "Shape_40");
		lighthouse_background_40_16.setOrigin(0, 0);

		// lighthouse_background_31_38
		const lighthouse_background_31_38 = this.add.image(1035.1797, 329.1041, "lighthouse", "Shape_31");
		lighthouse_background_31_38.setOrigin(0, 0);
		lighthouse_background_31_38.scaleX = 1.0712;
		lighthouse_background_31_38.scaleY = 1.3041;
		lighthouse_background_31_38.angle = -8.8118;

		// lighthouse_background_39_31
		const lighthouse_background_39_31 = this.add.image(1051.4675, 368.7588, "lighthouse", "Shape_39");
		lighthouse_background_39_31.setOrigin(0, 0);
		lighthouse_background_39_31.scaleX = 0.7693;
		lighthouse_background_39_31.scaleY = 0.999;
		lighthouse_background_39_31.angle = 9.3233;

		// lighthouse_background_33_15
		const lighthouse_background_33_15 = this.add.image(1049.4, 356.1, "lighthouse", "Shape_33");
		lighthouse_background_33_15.setOrigin(0, 0);
		lighthouse_background_33_15.scaleX = 0.9998;
		lighthouse_background_33_15.scaleY = 0.9998;
		lighthouse_background_33_15.angle = -3.0453;

		// lighthouse_background_38_41
		const lighthouse_background_38_41 = this.add.image(1056.9, 384.7, "lighthouse", "Shape_38");
		lighthouse_background_38_41.setOrigin(0, 0);

		// lighthouse_background_32_30
		const lighthouse_background_32_30 = this.add.image(1064.8, 375.3, "lighthouse", "Shape_32");
		lighthouse_background_32_30.setOrigin(0, 0);
		lighthouse_background_32_30.scaleX = 0.9993;
		lighthouse_background_32_30.scaleY = 0.9993;
		lighthouse_background_32_30.angle = -12.2682;

		// lighthouse_background_29_52
		const lighthouse_background_29_52 = this.add.image(1080.1, 386.2, "lighthouse", "Shape_29");
		lighthouse_background_29_52.setOrigin(0, 0);

		// lighthouse_background_37_24
		const lighthouse_background_37_24 = this.add.image(1093.1, 404.6, "lighthouse", "Shape_37");
		lighthouse_background_37_24.setOrigin(0, 0);
		lighthouse_background_37_24.scaleX = 1.0033;
		lighthouse_background_37_24.scaleY = 0.8762;
		lighthouse_background_37_24.angle = 9.3598;

		// lighthouse_background_42_49
		const lighthouse_background_42_49 = this.add.image(1101.3962, 408.8665, "lighthouse", "Shape_42");
		lighthouse_background_42_49.setOrigin(0, 0);
		lighthouse_background_42_49.scaleX = 0.9999;
		lighthouse_background_42_49.scaleY = 0.9999;
		lighthouse_background_42_49.angle = 2.2722;

		// lighthouse_background_31_39
		const lighthouse_background_31_39 = this.add.image(878.7, 274.1692, "lighthouse", "Shape_31");
		lighthouse_background_31_39.setOrigin(0, 0);
		lighthouse_background_31_39.scaleX = 1.0009;
		lighthouse_background_31_39.scaleY = 1.1912;
		lighthouse_background_31_39.angle = 2.4613;

		// lighthouse_background_39_32
		const lighthouse_background_39_32 = this.add.image(867.6, 260.4, "lighthouse", "Shape_39");
		lighthouse_background_39_32.setOrigin(0, 0);

		// lighthouse_background_32_31
		const lighthouse_background_32_31 = this.add.image(893.5, 266.9, "lighthouse", "Shape_32");
		lighthouse_background_32_31.setOrigin(0, 0);

		// lighthouse_background_32_32
		const lighthouse_background_32_32 = this.add.image(1104.6, 431.9, "lighthouse", "Shape_32");
		lighthouse_background_32_32.setOrigin(0, 0);
		lighthouse_background_32_32.scaleX = 1.0092;
		lighthouse_background_32_32.scaleY = 0.9902;
		lighthouse_background_32_32.angle = 1.5648;

		// lighthouse_background_42_50
		const lighthouse_background_42_50 = this.add.image(875.6818, 343.0173, "lighthouse", "Shape_42");
		lighthouse_background_42_50.setOrigin(0, 0);
		lighthouse_background_42_50.scaleX = 1.0505;
		lighthouse_background_42_50.scaleY = 0.999;
		lighthouse_background_42_50.angle = 6.7332;

		// lighthouse_background_42_51
		const lighthouse_background_42_51 = this.add.image(982.7603, 475.0206, "lighthouse", "Shape_42");
		lighthouse_background_42_51.setOrigin(0, 0);
		lighthouse_background_42_51.scaleX = 1.1267;
		lighthouse_background_42_51.scaleY = 1.3571;
		lighthouse_background_42_51.angle = 9.986;

		// lighthouse_background_38_42
		const lighthouse_background_38_42 = this.add.image(865.8899, 327.2159, "lighthouse", "Shape_38");
		lighthouse_background_38_42.setOrigin(0, 0);
		lighthouse_background_38_42.scaleX = 0.9994;
		lighthouse_background_38_42.scaleY = 0.9994;
		lighthouse_background_38_42.angle = 9.5362;

		// lighthouse_background_34_6
		const lighthouse_background_34_6 = this.add.image(888.2, 334.7, "lighthouse", "Shape_34");
		lighthouse_background_34_6.setOrigin(0, 0);
		lighthouse_background_34_6.scaleX = 0.9991;
		lighthouse_background_34_6.scaleY = 0.8846;
		lighthouse_background_34_6.angle = 14.6163;

		// lighthouse_background_29_53
		const lighthouse_background_29_53 = this.add.image(871.6, 311.2, "lighthouse", "Shape_29");
		lighthouse_background_29_53.setOrigin(0, 0);
		lighthouse_background_29_53.scaleX = 1.1561;
		lighthouse_background_29_53.scaleY = 1.1406;
		lighthouse_background_29_53.angle = 10.2819;

		// lighthouse_background_40_17
		const lighthouse_background_40_17 = this.add.image(859.225, 304.6253, "lighthouse", "Shape_40");
		lighthouse_background_40_17.setOrigin(0, 0);
		lighthouse_background_40_17.scaleX = 0.8047;
		lighthouse_background_40_17.scaleY = 1.102;
		lighthouse_background_40_17.angle = -0.5541;

		// lighthouse_background_41_43
		const lighthouse_background_41_43 = this.add.image(868.1975, 383.1693, "lighthouse", "Shape_41");
		lighthouse_background_41_43.setOrigin(0, 0);
		lighthouse_background_41_43.scaleX = 0.9995;
		lighthouse_background_41_43.scaleY = 0.9995;
		lighthouse_background_41_43.angle = -8.8238;

		// lighthouse_background_29_54
		const lighthouse_background_29_54 = this.add.image(875.6, 363.1, "lighthouse", "Shape_29");
		lighthouse_background_29_54.setOrigin(0, 0);
		lighthouse_background_29_54.scaleX = 1.1611;
		lighthouse_background_29_54.scaleY = 0.9944;
		lighthouse_background_29_54.angle = 6.523;

		// lighthouse_background_40_18
		const lighthouse_background_40_18 = this.add.image(857.9104, 361.4109, "lighthouse", "Shape_40");
		lighthouse_background_40_18.setOrigin(0, 0);
		lighthouse_background_40_18.scaleX = 0.9595;
		lighthouse_background_40_18.scaleY = 0.8876;
		lighthouse_background_40_18.angle = -0.554;

		// lighthouse_background_42_52
		const lighthouse_background_42_52 = this.add.image(968.7682, 459.1532, "lighthouse", "Shape_42");
		lighthouse_background_42_52.setOrigin(0, 0);
		lighthouse_background_42_52.scaleX = 0.9983;
		lighthouse_background_42_52.scaleY = 0.9983;
		lighthouse_background_42_52.angle = 6.2056;

		// lighthouse_background_37_25
		const lighthouse_background_37_25 = this.add.image(925.6, 424.1, "lighthouse", "Shape_37");
		lighthouse_background_37_25.setOrigin(0, 0);
		lighthouse_background_37_25.scaleX = 0.7803;
		lighthouse_background_37_25.scaleY = 0.7323;
		lighthouse_background_37_25.angle = 3.5461;

		// lighthouse_background_29_55
		const lighthouse_background_29_55 = this.add.image(933.6, 444.5, "lighthouse", "Shape_29");
		lighthouse_background_29_55.setOrigin(0, 0);
		lighthouse_background_29_55.scaleX = 1.136;
		lighthouse_background_29_55.scaleY = 1.1613;
		lighthouse_background_29_55.angle = 2.0075;

		// lighthouse_background_33_16
		const lighthouse_background_33_16 = this.add.image(998.4, 488.4, "lighthouse", "Shape_33");
		lighthouse_background_33_16.setOrigin(0, 0);

		// lighthouse_background_41_44
		const lighthouse_background_41_44 = this.add.image(945.5997, 476.708, "lighthouse", "Shape_41");
		lighthouse_background_41_44.setOrigin(0, 0);
		lighthouse_background_41_44.scaleX = 0.9994;
		lighthouse_background_41_44.scaleY = 0.9994;
		lighthouse_background_41_44.angle = 2.2812;

		// lighthouse_background_31_40
		const lighthouse_background_31_40 = this.add.image(968.3, 482.7341, "lighthouse", "Shape_31");
		lighthouse_background_31_40.setOrigin(0, 0);
		lighthouse_background_31_40.scaleX = 0.9529;
		lighthouse_background_31_40.scaleY = 0.9529;

		// lighthouse_background_29_56
		const lighthouse_background_29_56 = this.add.image(951.7, 467, "lighthouse", "Shape_29");
		lighthouse_background_29_56.setOrigin(0, 0);
		lighthouse_background_29_56.scaleX = 0.913;
		lighthouse_background_29_56.scaleY = 0.913;

		// lighthouse_background_37_26
		const lighthouse_background_37_26 = this.add.image(870.5, 393.2, "lighthouse", "Shape_37");
		lighthouse_background_37_26.setOrigin(0, 0);
		lighthouse_background_37_26.scaleX = 1.0241;
		lighthouse_background_37_26.scaleY = 0.8937;
		lighthouse_background_37_26.angle = -8.9021;

		// lighthouse_background_43_2
		const lighthouse_background_43_2 = this.add.image(857.6, 268.5, "lighthouse", "Shape_43");
		lighthouse_background_43_2.setOrigin(0, 0);

		// lighthouse_background_65
		const lighthouse_background_65 = this.add.image(228.8454, -9.2, "lighthouse", "DefineSprite_65");
		lighthouse_background_65.setOrigin(0, 0);
		lighthouse_background_65.visible = false;

		// lighthouse_background_65_48
		const lighthouse_background_65_48 = this.add.sprite(228.8454, -9.2, "lighthouse", "DefineSprite_48/DefineSprite_48_0001");
		lighthouse_background_65_48.setOrigin(0, 0);

		// lighthouse_background_66
		const lighthouse_background_66 = this.add.image(-21.5, -16.2, "lighthouse", "Shape_66");
		lighthouse_background_66.setOrigin(0, 0);

		// lighthouse_background_67
		const lighthouse_background_67 = this.add.image(1479.6, 564.3, "lighthouse", "Shape_67");
		lighthouse_background_67.setOrigin(0, 0);
		lighthouse_background_67.scaleX = 1.3133;
		lighthouse_background_67.scaleY = 0.9996;
		lighthouse_background_67.angle = 6.0654;

		// lighthouse_background_68
		const lighthouse_background_68 = this.add.image(1462.5, 507.8, "lighthouse", "Shape_68");
		lighthouse_background_68.setOrigin(0, 0);
		lighthouse_background_68.scaleX = 0.7998;
		lighthouse_background_68.scaleY = 1.2686;
		lighthouse_background_68.angle = 0.5017;

		// lighthouse_background_69
		const lighthouse_background_69 = this.add.image(1445.4, 454.8, "lighthouse", "Shape_69");
		lighthouse_background_69.setOrigin(0, 0);
		lighthouse_background_69.scaleX = 0.7895;
		lighthouse_background_69.scaleY = 0.8889;

		// lighthouse_background_70
		const lighthouse_background_70 = this.add.image(1426.3, 402.5, "lighthouse", "Shape_70");
		lighthouse_background_70.setOrigin(0, 0);
		lighthouse_background_70.scaleY = 0.8893;

		// lighthouse_background_69_2
		const lighthouse_background_69_2 = this.add.image(1412.6, 358.8, "lighthouse", "Shape_69");
		lighthouse_background_69_2.setOrigin(0, 0);
		lighthouse_background_69_2.scaleX = 0.6812;
		lighthouse_background_69_2.scaleY = 0.7247;

		// lighthouse_background_71
		const lighthouse_background_71 = this.add.image(1381.6, 318.7, "lighthouse", "Shape_71");
		lighthouse_background_71.setOrigin(0, 0);
		lighthouse_background_71.scaleX = 0.8904;
		lighthouse_background_71.scaleY = 0.6324;

		// lighthouse_background_68_2
		const lighthouse_background_68_2 = this.add.image(1350.4, 307.2, "lighthouse", "Shape_68");
		lighthouse_background_68_2.setOrigin(0, 0);
		lighthouse_background_68_2.scaleX = 0.6923;
		lighthouse_background_68_2.scaleY = 0.7015;

		// lighthouse_background_70_2
		const lighthouse_background_70_2 = this.add.image(1312.2, 299.5, "lighthouse", "Shape_70");
		lighthouse_background_70_2.setOrigin(0, 0);
		lighthouse_background_70_2.scaleX = 1.0051;
		lighthouse_background_70_2.scaleY = 0.5561;

		// lighthouse_background_67_2
		const lighthouse_background_67_2 = this.add.image(1277.8, 298.8, "lighthouse", "Shape_67");
		lighthouse_background_67_2.setOrigin(0, 0);
		lighthouse_background_67_2.scaleX = 1.332;
		lighthouse_background_67_2.scaleY = 0.45;

		// lighthouse_background_69_3
		const lighthouse_background_69_3 = this.add.image(1249, 295.8, "lighthouse", "Shape_69");
		lighthouse_background_69_3.setOrigin(0, 0);
		lighthouse_background_69_3.scaleX = 0.7809;
		lighthouse_background_69_3.scaleY = 0.4477;
		lighthouse_background_69_3.angle = 0.5206;

		// lighthouse_background_68_3
		const lighthouse_background_68_3 = this.add.image(1229.3, 267.4, "lighthouse", "Shape_68");
		lighthouse_background_68_3.setOrigin(0, 0);
		lighthouse_background_68_3.scaleX = 0.6716;
		lighthouse_background_68_3.scaleY = 0.6716;

		// lighthouse_background_70_3
		const lighthouse_background_70_3 = this.add.image(1206.7, 240.3, "lighthouse", "Shape_70");
		lighthouse_background_70_3.setOrigin(0, 0);
		lighthouse_background_70_3.scaleY = 0.5605;

		// lighthouse_background_70_4
		const lighthouse_background_70_4 = this.add.image(1179.6, 198, "lighthouse", "Shape_70");
		lighthouse_background_70_4.setOrigin(0, 0);
		lighthouse_background_70_4.scaleY = 0.5582;

		// lighthouse_background_71_2
		const lighthouse_background_71_2 = this.add.image(1157.9, 163, "lighthouse", "Shape_71");
		lighthouse_background_71_2.setOrigin(0, 0);
		lighthouse_background_71_2.scaleX = 0.8904;
		lighthouse_background_71_2.scaleY = 0.605;

		// lighthouse_background_71_3
		const lighthouse_background_71_3 = this.add.image(1128.4, 136.7, "lighthouse", "Shape_71");
		lighthouse_background_71_3.setOrigin(0, 0);
		lighthouse_background_71_3.scaleX = 0.7808;
		lighthouse_background_71_3.scaleY = 0.6053;

		// lighthouse_background_68_4
		const lighthouse_background_68_4 = this.add.image(1086.8, 124.3, "lighthouse", "Shape_68");
		lighthouse_background_68_4.setOrigin(0, 0);
		lighthouse_background_68_4.scaleX = 0.6903;
		lighthouse_background_68_4.scaleY = 0.7959;

		// lighthouse_background_68_5
		const lighthouse_background_68_5 = this.add.image(1039.8, 117.1, "lighthouse", "Shape_68");
		lighthouse_background_68_5.setOrigin(0, 0);
		lighthouse_background_68_5.scaleX = 0.6923;
		lighthouse_background_68_5.scaleY = 0.791;

		// lighthouse_background_70_5
		const lighthouse_background_70_5 = this.add.image(993.4, 111, "lighthouse", "Shape_70");
		lighthouse_background_70_5.setOrigin(0, 0);
		lighthouse_background_70_5.scaleY = 0.7785;

		// lighthouse_background_71_4
		const lighthouse_background_71_4 = this.add.image(950.2, 106.4, "lighthouse", "Shape_71");
		lighthouse_background_71_4.setOrigin(0, 0);
		lighthouse_background_71_4.scaleX = 0.7808;
		lighthouse_background_71_4.scaleY = 0.7368;

		// lighthouse_background_71_5
		const lighthouse_background_71_5 = this.add.image(911, 104.7, "lighthouse", "Shape_71");
		lighthouse_background_71_5.setOrigin(0, 0);
		lighthouse_background_71_5.scaleX = 0.7752;
		lighthouse_background_71_5.scaleY = 0.7119;

		// lighthouse_background_71_6
		const lighthouse_background_71_6 = this.add.image(868.7, 103.8, "lighthouse", "Shape_71");
		lighthouse_background_71_6.setOrigin(0, 0);
		lighthouse_background_71_6.scaleX = 0.8904;
		lighthouse_background_71_6.scaleY = 0.657;

		// lighthouse_background_68_6
		const lighthouse_background_68_6 = this.add.image(822.5, 101.1, "lighthouse", "Shape_68");
		lighthouse_background_68_6.setOrigin(0, 0);
		lighthouse_background_68_6.scaleX = 0.7949;
		lighthouse_background_68_6.scaleY = 0.7629;

		// lighthouse_background_71_7
		const lighthouse_background_71_7 = this.add.image(779.3, 95.2, "lighthouse", "Shape_71");
		lighthouse_background_71_7.setOrigin(0, 0);
		lighthouse_background_71_7.scaleX = 0.7808;
		lighthouse_background_71_7.scaleY = 0.7115;

		// lighthouse_background_71_8
		const lighthouse_background_71_8 = this.add.image(723.2, 91.9, "lighthouse", "Shape_71");
		lighthouse_background_71_8.setOrigin(0, 0);
		lighthouse_background_71_8.scaleX = 0.8904;
		lighthouse_background_71_8.scaleY = 0.7363;

		// lighthouse_background_70_6
		const lighthouse_background_70_6 = this.add.image(674.5, 92.7, "lighthouse", "Shape_70");
		lighthouse_background_70_6.setOrigin(0, 0);
		lighthouse_background_70_6.scaleY = 0.7502;
		lighthouse_background_70_6.angle = -0.5141;

		// lighthouse_background_68_7
		const lighthouse_background_68_7 = this.add.image(627.6, 91.4, "lighthouse", "Shape_68");
		lighthouse_background_68_7.setOrigin(0, 0);
		lighthouse_background_68_7.scaleX = 0.8203;
		lighthouse_background_68_7.scaleY = 0.848;
		lighthouse_background_68_7.angle = -3.517;

		// lighthouse_background_71_9
		const lighthouse_background_71_9 = this.add.image(581.8, 94.6, "lighthouse", "Shape_71");
		lighthouse_background_71_9.setOrigin(0, 0);
		lighthouse_background_71_9.scaleX = 0.9998;
		lighthouse_background_71_9.scaleY = 0.7117;
		lighthouse_background_71_9.angle = -2.7651;

		// lighthouse_background_70_7
		const lighthouse_background_70_7 = this.add.image(536.6, 95.4, "lighthouse", "Shape_70");
		lighthouse_background_70_7.setOrigin(0, 0);
		lighthouse_background_70_7.scaleX = 0.9997;
		lighthouse_background_70_7.scaleY = 0.7541;
		lighthouse_background_70_7.angle = -4.2811;

		// lighthouse_background_68_8
		const lighthouse_background_68_8 = this.add.image(492.5, 97.5, "lighthouse", "Shape_68");
		lighthouse_background_68_8.setOrigin(0, 0);
		lighthouse_background_68_8.scaleX = 0.844;
		lighthouse_background_68_8.scaleY = 0.8256;
		lighthouse_background_68_8.angle = -3.051;

		// lighthouse_background_71_10
		const lighthouse_background_71_10 = this.add.image(454.4, 100.2, "lighthouse", "Shape_71");
		lighthouse_background_71_10.setOrigin(0, 0);
		lighthouse_background_71_10.scaleX = 0.8902;
		lighthouse_background_71_10.scaleY = 0.689;
		lighthouse_background_71_10.angle = -3.7692;

		// lighthouse_background_68_9
		const lighthouse_background_68_9 = this.add.image(412.6, 105.6, "lighthouse", "Shape_68");
		lighthouse_background_68_9.setOrigin(0, 0);
		lighthouse_background_68_9.scaleX = 0.9419;
		lighthouse_background_68_9.scaleY = 0.7639;
		lighthouse_background_68_9.angle = -4.0046;

		// lighthouse_background_70_8
		const lighthouse_background_70_8 = this.add.image(369.6, 111.7, "lighthouse", "Shape_70");
		lighthouse_background_70_8.setOrigin(0, 0);
		lighthouse_background_70_8.scaleX = 1.0232;
		lighthouse_background_70_8.scaleY = 0.6642;
		lighthouse_background_70_8.angle = -4.033;

		// lighthouse_background_71_11
		const lighthouse_background_71_11 = this.add.image(328.4, 113.7, "lighthouse", "Shape_71");
		lighthouse_background_71_11.setOrigin(0, 0);
		lighthouse_background_71_11.scaleX = 0.7857;
		lighthouse_background_71_11.scaleY = 0.689;
		lighthouse_background_71_11.angle = -3.0438;

		// lighthouse_background_68_10
		const lighthouse_background_68_10 = this.add.image(285.7, 120.2, "lighthouse", "Shape_68");
		lighthouse_background_68_10.setOrigin(0, 0);
		lighthouse_background_68_10.scaleX = 0.7947;
		lighthouse_background_68_10.scaleY = 0.8213;
		lighthouse_background_68_10.angle = -4.5595;

		// lighthouse_background_67_3
		const lighthouse_background_67_3 = this.add.image(240.4, 127.9, "lighthouse", "Shape_67");
		lighthouse_background_67_3.setOrigin(0, 0);
		lighthouse_background_67_3.scaleX = 1.3224;
		lighthouse_background_67_3.scaleY = 0.6509;

		// lighthouse_background_68_11
		const lighthouse_background_68_11 = this.add.image(188.3, 140.3, "lighthouse", "Shape_68");
		lighthouse_background_68_11.setOrigin(0, 0);
		lighthouse_background_68_11.scaleX = 0.6925;
		lighthouse_background_68_11.scaleY = 0.5229;

		// lighthouse_background_72
		const lighthouse_background_72 = this.add.image(402.8, -4.3, "lighthouse", "Shape_72");
		lighthouse_background_72.setOrigin(0, 0);

		// lighthouse_background_73
		const lighthouse_background_73 = this.add.image(172.8, 91, "lighthouse", "Shape_73");
		lighthouse_background_73.setOrigin(0, 0);

		// lighthouse_background_74
		const lighthouse_background_74 = this.add.image(91.7, 229.5, "lighthouse", "Shape_74");
		lighthouse_background_74.setOrigin(0, 0);

		// lighthouse_background_75
		const lighthouse_background_75 = this.add.image(87.8, 325.4, "lighthouse", "Shape_75");
		lighthouse_background_75.setOrigin(0, 0);

		// lighthouse_background_80
		const lighthouse_background_80 = this.add.sprite(64.2, 246.5, "lighthouse", "DefineSprite_80/DefineSprite_80_0001");
		lighthouse_background_80.setOrigin(0, 0);

		// lighthouse_background_81
		const lighthouse_background_81 = this.add.image(678.5, 388.1, "lighthouse", "Shape_81");
		lighthouse_background_81.setOrigin(0, 0);

		// lighthouse_background_82
		const lighthouse_background_82 = this.add.image(901.4, 330.3, "lighthouse", "Shape_82");
		lighthouse_background_82.setOrigin(0, 0);

		// lighthouse_background_83
		const lighthouse_background_83 = this.add.image(977.1, 468.6, "lighthouse", "Shape_83");
		lighthouse_background_83.setOrigin(0, 0);

		// lighthouse_background_84
		const lighthouse_background_84 = this.add.image(995.1, 457.8, "lighthouse", "Shape_84");
		lighthouse_background_84.setOrigin(0, 0);

		// lighthouse_background_85
		const lighthouse_background_85 = this.add.image(1028, 344.5, "lighthouse", "Shape_85");
		lighthouse_background_85.setOrigin(0, 0);

		// lighthouse_background_135
		const lighthouse_background_135 = this.add.image(1238.7765, 380.0628, "lighthouse", "DefineSprite_135");
		lighthouse_background_135.setOrigin(0, 0);
		lighthouse_background_135.scaleX = 0.6001;
		lighthouse_background_135.scaleY = -0.6746;
		lighthouse_background_135.angle = 168.3992;

		// lighthouse_music_cat_obj_btn
		const lighthouse_music_cat_obj_btn = this.add.zone(1166.712, 544.5015, 193.7706, 300.0923);

		// lighthouse_music_cat_obj_btn_up
		const lighthouse_music_cat_obj_btn_up = this.add.image(1238.5659, 410.5077, "lighthouse", "DefineSprite_96");
		lighthouse_music_cat_obj_btn_up.setOrigin(0, 0);
		lighthouse_music_cat_obj_btn_up.scaleX = 0.6001;
		lighthouse_music_cat_obj_btn_up.scaleY = -0.6746;
		lighthouse_music_cat_obj_btn_up.angle = 168.3992;

		// lighthouse_music_cat_obj_btn_down_over
		const lighthouse_music_cat_obj_btn_down_over = this.add.image(1236.1903, 380.5937, "lighthouse", "DefineSprite_101");
		lighthouse_music_cat_obj_btn_down_over.setOrigin(0, 0);
		lighthouse_music_cat_obj_btn_down_over.scaleX = 0.6001;
		lighthouse_music_cat_obj_btn_down_over.scaleY = -0.6746;
		lighthouse_music_cat_obj_btn_down_over.angle = 168.3992;
		lighthouse_music_cat_obj_btn_down_over.visible = false;

		// lighthouse_music_cat_obj_btn_up_2
		const lighthouse_music_cat_obj_btn_up_2 = this.add.image(1249.6366, 530.9887, "lighthouse", "DefineSprite_100");
		lighthouse_music_cat_obj_btn_up_2.setOrigin(0, 0);
		lighthouse_music_cat_obj_btn_up_2.scaleX = 0.6001;
		lighthouse_music_cat_obj_btn_up_2.scaleY = -0.6746;
		lighthouse_music_cat_obj_btn_up_2.angle = 168.3992;

		// lighthouse_music_cat_obj_btn_down_over_2
		const lighthouse_music_cat_obj_btn_down_over_2 = this.add.image(1250.3095, 529.5003, "lighthouse", "DefineSprite_103");
		lighthouse_music_cat_obj_btn_down_over_2.setOrigin(0, 0);
		lighthouse_music_cat_obj_btn_down_over_2.scaleX = 0.6061;
		lighthouse_music_cat_obj_btn_down_over_2.scaleY = -0.6814;
		lighthouse_music_cat_obj_btn_down_over_2.angle = 168.3992;
		lighthouse_music_cat_obj_btn_down_over_2.visible = false;

		// lighthouse_background_136
		const lighthouse_background_136 = this.add.image(584.5, -7.6, "lighthouse", "Shape_136");
		lighthouse_background_136.setOrigin(0, 0);

		// lighthouse_background_146
		const lighthouse_background_146 = this.add.image(815.8, -16.2, "lighthouse", "DefineSprite_146");
		lighthouse_background_146.setOrigin(0, 0);

		// lighthouse_background_147
		const lighthouse_background_147 = this.add.image(1464, -1.8, "lighthouse", "Shape_147");
		lighthouse_background_147.setOrigin(0, 0);

		// lighthouse_background_148
		const lighthouse_background_148 = this.add.image(1233.9, 186.7, "lighthouse", "Shape_148");
		lighthouse_background_148.setOrigin(0, 0);

		// lighthouse_background_149
		const lighthouse_background_149 = this.add.image(1310.3, 63, "lighthouse", "Shape_149");
		lighthouse_background_149.setOrigin(0, 0);

		// lighthouse_background_150
		const lighthouse_background_150 = this.add.image(1420.6, 230.5, "lighthouse", "Shape_150");
		lighthouse_background_150.setOrigin(0, 0);

		// lighthouse_background_154
		const lighthouse_background_154 = this.add.image(1336.8, 235.5, "lighthouse", "DefineSprite_154");
		lighthouse_background_154.setOrigin(0, 0);

		// lighthouse_background_158
		const lighthouse_background_158 = this.add.image(1124.9, -17.1, "lighthouse", "DefineSprite_158");
		lighthouse_background_158.setOrigin(0, 0);

		// lighthouse_background_160
		const lighthouse_background_160 = this.add.image(635.6, 466.7, "lighthouse", "DefineSprite_160");
		lighthouse_background_160.setOrigin(0, 0);

		// lighthouse_background_165
		const lighthouse_background_165 = this.add.image(309.5, 293.8, "lighthouse", "DefineSprite_165");
		lighthouse_background_165.setOrigin(0, 0);
		lighthouse_background_165.visible = false;

		// lighthouse_background_165_161
		const lighthouse_background_165_161 = this.add.image(309.5, 293.8, "lighthouse", "Shape_161");
		lighthouse_background_165_161.setOrigin(0, 0);

		// lighthouse_background_165_164
		const lighthouse_background_165_164 = this.add.sprite(311.6, 294, "lighthouse", "DefineSprite_164/DefineSprite_164_0001");
		lighthouse_background_165_164.setOrigin(0, 0);

		// lighthouse_background_167
		const lighthouse_background_167 = this.add.image(-27.8, 511.5, "lighthouse", "DefineSprite_167");
		lighthouse_background_167.setOrigin(0, 0);

		// lighthouse_background_169
		const lighthouse_background_169 = this.add.image(425.7, 515, "lighthouse", "DefineSprite_169");
		lighthouse_background_169.setOrigin(0, 0);

		// lighthouse_background_171
		const lighthouse_background_171 = this.add.image(-22.8, 468.4, "lighthouse", "DefineSprite_171");
		lighthouse_background_171.setOrigin(0, 0);

		// lighthouse_background_173
		const lighthouse_background_173 = this.add.image(139.7, 767, "lighthouse", "DefineSprite_173");
		lighthouse_background_173.setOrigin(0, 0);

		// lighthouse_background_175
		const lighthouse_background_175 = this.add.image(-1, 745.7, "lighthouse", "DefineSprite_175");
		lighthouse_background_175.setOrigin(0, 0);

		// lighthouse_background_177
		const lighthouse_background_177 = this.add.image(331.5, 755.3, "lighthouse", "DefineSprite_177");
		lighthouse_background_177.setOrigin(0, 0);

		// lighthouse_beach_btn
		const lighthouse_beach_btn = this.add.image(390.7, 287.5, "lighthouse", "Shape_181");
		lighthouse_beach_btn.setOrigin(0, 0);
		lighthouse_beach_btn.alpha = 0.001;

		// lighthouse_beach_btn_up
		const lighthouse_beach_btn_up = this.add.image(391.2, 285.9, "lighthouse", "Shape_179");
		lighthouse_beach_btn_up.setOrigin(0, 0);

		// lighthouse_beach_btn_down_over
		const lighthouse_beach_btn_down_over = this.add.image(396.1, 291.9, "lighthouse", "Shape_180");
		lighthouse_beach_btn_down_over.setOrigin(0, 0);
		lighthouse_beach_btn_down_over.visible = false;

		// lighthouse_187
		const lighthouse_187 = this.add.image(595.4, 269, "lighthouse", "lighthouse_187_idle_0001");
		lighthouse_187.setOrigin(0, 0);

		// lighthouse_187_2
		const lighthouse_187_2 = this.add.sprite(621, 282.1, "lighthouse", "lighthouse_187_2_idle_0001");
		lighthouse_187_2.setOrigin(0, 0);

		// lighthouse_189
		const lighthouse_189 = this.add.image(14.3, -68.9, "lighthouse", "DefineSprite_189");
		lighthouse_189.setOrigin(0, 0);

		// lighthouse_191
		const lighthouse_191 = this.add.image(708.9, 605.0004, "lighthouse", "DefineSprite_191");
		lighthouse_191.setOrigin(0, 0);

		// lighthouse_191_2
		const lighthouse_191_2 = this.add.image(901, 618.1004, "lighthouse", "DefineSprite_191");
		lighthouse_191_2.setOrigin(0, 0);

		// lighthouse_191_3
		const lighthouse_191_3 = this.add.image(931.3, 702.1004, "lighthouse", "DefineSprite_191");
		lighthouse_191_3.setOrigin(0, 0);

		// lighthouse_193
		const lighthouse_193 = this.add.image(682.7, 740.3999, "lighthouse", "DefineSprite_193");
		lighthouse_193.setOrigin(0, 0);

		// lighthouse_193_2
		const lighthouse_193_2 = this.add.image(888.1, 839.2999, "lighthouse", "DefineSprite_193");
		lighthouse_193_2.setOrigin(0, 0);

		// lighthouse_195
		const lighthouse_195 = this.add.image(680.2, 710.5006, "lighthouse", "DefineSprite_195");
		lighthouse_195.setOrigin(0, 0);

		// lighthouse_195_2
		const lighthouse_195_2 = this.add.image(885.6, 808.2006, "lighthouse", "DefineSprite_195");
		lighthouse_195_2.setOrigin(0, 0);

		// lighthouse_197
		const lighthouse_197 = this.add.image(588.7, 817.8, "lighthouse", "DefineSprite_197");
		lighthouse_197.setOrigin(0, 0);

		// lighthouse_199
		const lighthouse_199 = this.add.image(579.5, 782.0258, "lighthouse", "DefineSprite_199");
		lighthouse_199.setOrigin(0, 0);

		// lighthouse_201
		const lighthouse_201 = this.add.image(320.5, 627.5, "lighthouse", "DefineSprite_201");
		lighthouse_201.setOrigin(0, 0);

		// lighthouse_203
		const lighthouse_203 = this.add.image(292.3, 563.2, "lighthouse", "DefineSprite_203");
		lighthouse_203.setOrigin(0, 0);

		// lighthouse_208
		const lighthouse_208 = this.add.image(311.4, 591.7, "lighthouse", "DefineSprite_208");
		lighthouse_208.setOrigin(0, 0);

		// lighthouse_211
		const lighthouse_211 = this.add.sprite(-58.2, 772.3, "lighthouse", "DefineSprite_211/DefineSprite_211_0001");
		lighthouse_211.setOrigin(0, 0);

		// lighthouse_drums_local
		const lighthouse_drums_local = this.add.sprite(67.2, 422.2, "lighthouse", "DefineSprite_261/DefineSprite_261_0001");
		lighthouse_drums_local.setOrigin(0, 0);

		// lighthouse_drum_btn
		const lighthouse_drum_btn = this.add.image(114, 425, "lighthouse", "Shape_234");
		lighthouse_drum_btn.setOrigin(0, 0);
		lighthouse_drum_btn.alpha = 0.001;

		// lighthouse_beacon
		const lighthouse_beacon = this.add.image(124.4, 143.1, "lighthouse", "DefineSprite_263");
		lighthouse_beacon.setOrigin(0, 0);
		lighthouse_beacon.visible = false;

		// lighthouse_beach
		const lighthouse_beach = this.add.image(402.1, 446.5, "lighthouse", "DefineSprite_265");
		lighthouse_beach.setOrigin(0, 0);
		lighthouse_beach.visible = false;

		// lighthouse_drums_trigger_clip
		const lighthouse_drums_trigger_clip = this.add.image(68, 424, "lighthouse", "DefineSprite_267");
		lighthouse_drums_trigger_clip.setOrigin(0, 0);
		lighthouse_drums_trigger_clip.visible = false;

		// lighthouse_music_cat_btn
		const lighthouse_music_cat_btn = this.add.zone(1420.9028, 894.2888, 140.0681, 105.6236);

		// lighthouse_music_cat_btn_up
		const lighthouse_music_cat_btn_up = this.add.image(1388.3363, 841.4769, "lighthouse", "Shape_275");
		lighthouse_music_cat_btn_up.setOrigin(0, 0);
		lighthouse_music_cat_btn_up.scaleX = 0.9161;
		lighthouse_music_cat_btn_up.scaleY = 0.9161;

		// lighthouse_music_cat_btn_down_over
		const lighthouse_music_cat_btn_down_over = this.add.image(1350.8688, 841.4769, "lighthouse", "Shape_278");
		lighthouse_music_cat_btn_down_over.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over.scaleX = 0.9161;
		lighthouse_music_cat_btn_down_over.scaleY = 0.9161;
		lighthouse_music_cat_btn_down_over.visible = false;

		// lighthouse_music_cat_btn_up_2
		const lighthouse_music_cat_btn_up_2 = this.add.image(1440.2778, 891.0367, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_2.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_2.scaleX = 0.1361;
		lighthouse_music_cat_btn_up_2.scaleY = 0.1361;
		lighthouse_music_cat_btn_up_2.angle = -33.0616;

		// lighthouse_music_cat_btn_down_over_2
		const lighthouse_music_cat_btn_down_over_2 = this.add.image(1410.8718, 870.2418, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_2.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_2.scaleX = 0.1174;
		lighthouse_music_cat_btn_down_over_2.scaleY = 0.1174;
		lighthouse_music_cat_btn_down_over_2.angle = -33.0599;
		lighthouse_music_cat_btn_down_over_2.visible = false;

		// lighthouse_music_cat_btn_up_3
		const lighthouse_music_cat_btn_up_3 = this.add.image(1426.9031, 903.5869, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_3.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_3.scaleX = 0.1347;
		lighthouse_music_cat_btn_up_3.scaleY = 0.1347;
		lighthouse_music_cat_btn_up_3.angle = -24.756;

		// lighthouse_music_cat_btn_down_over_3
		const lighthouse_music_cat_btn_down_over_3 = this.add.image(1428.5521, 860.5313, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_3.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_3.scaleX = 0.1146;
		lighthouse_music_cat_btn_down_over_3.scaleY = 0.1146;
		lighthouse_music_cat_btn_down_over_3.angle = -18.1211;
		lighthouse_music_cat_btn_down_over_3.visible = false;

		// lighthouse_music_cat_btn_up_4
		const lighthouse_music_cat_btn_up_4 = this.add.image(1408.0319, 900.0142, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_4.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_4.scaleX = 0.144;
		lighthouse_music_cat_btn_up_4.scaleY = 0.1413;
		lighthouse_music_cat_btn_up_4.angle = -4.9965;

		// lighthouse_music_cat_btn_down_over_4
		const lighthouse_music_cat_btn_down_over_4 = this.add.image(1441.7436, 880.5934, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_4.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_4.scaleX = 0.1601;
		lighthouse_music_cat_btn_down_over_4.scaleY = 0.1601;
		lighthouse_music_cat_btn_down_over_4.angle = -18.8906;
		lighthouse_music_cat_btn_down_over_4.visible = false;

		// lighthouse_music_cat_btn_up_5
		const lighthouse_music_cat_btn_up_5 = this.add.image(1454.5686, 880.0438, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_5.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_5.scaleX = 0.119;
		lighthouse_music_cat_btn_up_5.scaleY = 0.136;
		lighthouse_music_cat_btn_up_5.angle = -43.6012;

		// lighthouse_music_cat_btn_down_over_5
		const lighthouse_music_cat_btn_down_over_5 = this.add.image(1431.9415, 903.2205, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_5.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_5.scaleX = 0.1391;
		lighthouse_music_cat_btn_down_over_5.scaleY = 0.1391;
		lighthouse_music_cat_btn_down_over_5.angle = -16.6469;
		lighthouse_music_cat_btn_down_over_5.visible = false;

		// lighthouse_music_cat_btn_up_6
		const lighthouse_music_cat_btn_up_6 = this.add.image(1413.8032, 865.753, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_6.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_6.scaleX = 0.1107;
		lighthouse_music_cat_btn_up_6.scaleY = 0.1107;
		lighthouse_music_cat_btn_up_6.angle = -21.9344;

		// lighthouse_music_cat_btn_down_over_6
		const lighthouse_music_cat_btn_down_over_6 = this.add.image(1456.3092, 899.4646, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_6.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_6.scaleX = 0.1062;
		lighthouse_music_cat_btn_down_over_6.scaleY = 0.1062;
		lighthouse_music_cat_btn_down_over_6.angle = -17.8674;
		lighthouse_music_cat_btn_down_over_6.visible = false;

		// lighthouse_music_cat_btn_up_7
		const lighthouse_music_cat_btn_up_7 = this.add.image(1400.8865, 866.7607, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_7.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_7.scaleX = 0.1036;
		lighthouse_music_cat_btn_up_7.scaleY = 0.1036;
		lighthouse_music_cat_btn_up_7.angle = 0.0541;

		// lighthouse_music_cat_btn_down_over_7
		const lighthouse_music_cat_btn_down_over_7 = this.add.image(1422.1395, 886.8227, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_7.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_7.scaleX = 0.1174;
		lighthouse_music_cat_btn_down_over_7.scaleY = 0.1174;
		lighthouse_music_cat_btn_down_over_7.angle = -17.341;
		lighthouse_music_cat_btn_down_over_7.visible = false;

		// lighthouse_music_cat_btn_up_8
		const lighthouse_music_cat_btn_up_8 = this.add.image(1428.6437, 861.539, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_8.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_8.scaleX = 0.1095;
		lighthouse_music_cat_btn_up_8.scaleY = 0.1095;
		lighthouse_music_cat_btn_up_8.angle = -18.31;

		// lighthouse_music_cat_btn_down_over_8
		const lighthouse_music_cat_btn_down_over_8 = this.add.image(1443.3925, 861.2642, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_down_over_8.setOrigin(0, 0);
		lighthouse_music_cat_btn_down_over_8.scaleX = 0.1146;
		lighthouse_music_cat_btn_down_over_8.scaleY = 0.1146;
		lighthouse_music_cat_btn_down_over_8.angle = -9.6117;
		lighthouse_music_cat_btn_down_over_8.visible = false;

		// lighthouse_music_cat_btn_up_9
		const lighthouse_music_cat_btn_up_9 = this.add.image(1442.6596, 853.844, "lighthouse", "DefineSprite_277");
		lighthouse_music_cat_btn_up_9.setOrigin(0, 0);
		lighthouse_music_cat_btn_up_9.scaleX = 0.0967;
		lighthouse_music_cat_btn_up_9.scaleY = 0.0967;
		lighthouse_music_cat_btn_up_9.angle = -5.0235;

		// lighthouse_block
		const lighthouse_block = this.add.image(-2, -2, "lighthouse", "DefineSprite_282");
		lighthouse_block.setOrigin(0, 0);
		lighthouse_block.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_80_animation",
			"phaserAnimationKey": "lighthouse_background_80_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_80/DefineSprite_80_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_165_164_animation",
			"phaserAnimationKey": "lighthouse_background_165_164_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_164/DefineSprite_164_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_187_2_idle",
			"phaserAnimationKey": "lighthouse_187_2_idle_play",
			"textureKey": "lighthouse",
			"framePrefix": "lighthouse_187_2_idle_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_211_animation",
			"phaserAnimationKey": "lighthouse_211_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_211/DefineSprite_211_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "lighthouse_background_65_48_animation",
			"phaserAnimationKey": "lighthouse_background_65_48_animation_play",
			"textureKey": "lighthouse",
			"framePrefix": "DefineSprite_48/DefineSprite_48_",
			"frames": [...Array.from({ length: 25 }, (_, i) => String(i + 2).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		lighthouse_background_14.visible = true;
		lighthouse_background_16.visible = true;
		lighthouse_background_17.visible = true;
		lighthouse_background_18.visible = true;
		lighthouse_background_19.visible = true;
		lighthouse_background_20.visible = true;
		lighthouse_background_21.visible = true;
		lighthouse_background_22.visible = true;
		lighthouse_background_23.visible = true;
		lighthouse_background_24.visible = true;
		lighthouse_background_25.visible = true;
		lighthouse_background_26.visible = true;
		lighthouse_background_27.visible = true;
		lighthouse_background_28.visible = true;
		lighthouse_background_29.visible = true;
		lighthouse_background_30.visible = true;
		lighthouse_background_31.visible = true;
		lighthouse_background_32.visible = true;
		lighthouse_background_33.visible = true;
		lighthouse_background_34.visible = true;
		lighthouse_background_35.visible = true;
		lighthouse_background_36.visible = true;
		lighthouse_background_37.visible = true;
		lighthouse_background_37_2.visible = true;
		lighthouse_background_38.visible = true;
		lighthouse_background_39.visible = true;
		lighthouse_background_40.visible = true;
		lighthouse_background_41.visible = true;
		lighthouse_background_42.visible = true;
		lighthouse_background_41_2.visible = true;
		lighthouse_background_30_2.visible = true;
		lighthouse_background_29_2.visible = true;
		lighthouse_background_39_2.visible = true;
		lighthouse_background_31_2.visible = true;
		lighthouse_background_29_3.visible = true;
		lighthouse_background_32_2.visible = true;
		lighthouse_background_38_2.visible = true;
		lighthouse_background_29_4.visible = true;
		lighthouse_background_38_3.visible = true;
		lighthouse_background_41_3.visible = true;
		lighthouse_background_39_3.visible = true;
		lighthouse_background_42_2.visible = true;
		lighthouse_background_42_3.visible = true;
		lighthouse_background_39_4.visible = true;
		lighthouse_background_41_4.visible = true;
		lighthouse_background_29_5.visible = true;
		lighthouse_background_32_3.visible = true;
		lighthouse_background_42_4.visible = true;
		lighthouse_background_32_4.visible = true;
		lighthouse_background_36_2.visible = true;
		lighthouse_background_42_5.visible = true;
		lighthouse_background_31_3.visible = true;
		lighthouse_background_40_2.visible = true;
		lighthouse_background_29_6.visible = true;
		lighthouse_background_37_3.visible = true;
		lighthouse_background_31_4.visible = true;
		lighthouse_background_29_7.visible = true;
		lighthouse_background_39_5.visible = true;
		lighthouse_background_42_6.visible = true;
		lighthouse_background_39_6.visible = true;
		lighthouse_background_32_5.visible = true;
		lighthouse_background_41_5.visible = true;
		lighthouse_background_37_4.visible = true;
		lighthouse_background_31_5.visible = true;
		lighthouse_background_38_4.visible = true;
		lighthouse_background_32_6.visible = true;
		lighthouse_background_42_7.visible = true;
		lighthouse_background_31_6.visible = true;
		lighthouse_background_41_6.visible = true;
		lighthouse_background_30_3.visible = true;
		lighthouse_background_40_3.visible = true;
		lighthouse_background_39_7.visible = true;
		lighthouse_background_38_5.visible = true;
		lighthouse_background_41_7.visible = true;
		lighthouse_background_31_7.visible = true;
		lighthouse_background_41_8.visible = true;
		lighthouse_background_33_2.visible = true;
		lighthouse_background_38_6.visible = true;
		lighthouse_background_30_4.visible = true;
		lighthouse_background_41_9.visible = true;
		lighthouse_background_38_7.visible = true;
		lighthouse_background_29_8.visible = true;
		lighthouse_background_29_9.visible = true;
		lighthouse_background_42_8.visible = true;
		lighthouse_background_42_9.visible = true;
		lighthouse_background_37_5.visible = true;
		lighthouse_background_29_10.visible = true;
		lighthouse_background_30_5.visible = true;
		lighthouse_background_31_8.visible = true;
		lighthouse_background_32_7.visible = true;
		lighthouse_background_33_3.visible = true;
		lighthouse_background_34_2.visible = true;
		lighthouse_background_35_2.visible = true;
		lighthouse_background_36_3.visible = true;
		lighthouse_background_37_6.visible = true;
		lighthouse_background_37_7.visible = true;
		lighthouse_background_38_8.visible = true;
		lighthouse_background_39_8.visible = true;
		lighthouse_background_40_4.visible = true;
		lighthouse_background_41_10.visible = true;
		lighthouse_background_42_10.visible = true;
		lighthouse_background_41_11.visible = true;
		lighthouse_background_30_6.visible = true;
		lighthouse_background_29_11.visible = true;
		lighthouse_background_39_9.visible = true;
		lighthouse_background_31_9.visible = true;
		lighthouse_background_29_12.visible = true;
		lighthouse_background_32_8.visible = true;
		lighthouse_background_38_9.visible = true;
		lighthouse_background_29_13.visible = true;
		lighthouse_background_38_10.visible = true;
		lighthouse_background_41_12.visible = true;
		lighthouse_background_39_10.visible = true;
		lighthouse_background_42_11.visible = true;
		lighthouse_background_42_12.visible = true;
		lighthouse_background_39_11.visible = true;
		lighthouse_background_41_13.visible = true;
		lighthouse_background_29_14.visible = true;
		lighthouse_background_42_13.visible = true;
		lighthouse_background_32_9.visible = true;
		lighthouse_background_42_14.visible = true;
		lighthouse_background_36_4.visible = true;
		lighthouse_background_42_15.visible = true;
		lighthouse_background_31_10.visible = true;
		lighthouse_background_40_5.visible = true;
		lighthouse_background_29_15.visible = true;
		lighthouse_background_37_8.visible = true;
		lighthouse_background_41_14.visible = true;
		lighthouse_background_31_11.visible = true;
		lighthouse_background_29_16.visible = true;
		lighthouse_background_39_12.visible = true;
		lighthouse_background_42_16.visible = true;
		lighthouse_background_39_13.visible = true;
		lighthouse_background_32_10.visible = true;
		lighthouse_background_37_9.visible = true;
		lighthouse_background_31_12.visible = true;
		lighthouse_background_38_11.visible = true;
		lighthouse_background_32_11.visible = true;
		lighthouse_background_42_17.visible = true;
		lighthouse_background_31_13.visible = true;
		lighthouse_background_41_15.visible = true;
		lighthouse_background_39_14.visible = true;
		lighthouse_background_41_16.visible = true;
		lighthouse_background_38_12.visible = true;
		lighthouse_background_41_17.visible = true;
		lighthouse_background_41_18.visible = true;
		lighthouse_background_33_4.visible = true;
		lighthouse_background_38_13.visible = true;
		lighthouse_background_30_7.visible = true;
		lighthouse_background_38_14.visible = true;
		lighthouse_background_29_17.visible = true;
		lighthouse_background_29_18.visible = true;
		lighthouse_background_42_18.visible = true;
		lighthouse_background_37_10.visible = true;
		lighthouse_background_33_5.visible = true;
		lighthouse_background_42_19.visible = true;
		lighthouse_background_38_15.visible = true;
		lighthouse_background_31_14.visible = true;
		lighthouse_background_29_19.visible = true;
		lighthouse_background_42_20.visible = true;
		lighthouse_background_31_15.visible = true;
		lighthouse_background_29_20.visible = true;
		lighthouse_background_29_21.visible = true;
		lighthouse_background_38_16.visible = true;
		lighthouse_background_41_19.visible = true;
		lighthouse_background_38_17.visible = true;
		lighthouse_background_32_12.visible = true;
		lighthouse_background_29_22.visible = true;
		lighthouse_background_41_20.visible = true;
		lighthouse_background_42_21.visible = true;
		lighthouse_background_29_23.visible = true;
		lighthouse_background_40_6.visible = true;
		lighthouse_background_42_22.visible = true;
		lighthouse_background_38_18.visible = true;
		lighthouse_background_31_16.visible = true;
		lighthouse_background_31_17.visible = true;
		lighthouse_background_32_13.visible = true;
		lighthouse_background_38_19.visible = true;
		lighthouse_background_33_6.visible = true;
		lighthouse_background_40_7.visible = true;
		lighthouse_background_31_18.visible = true;
		lighthouse_background_39_15.visible = true;
		lighthouse_background_33_7.visible = true;
		lighthouse_background_38_20.visible = true;
		lighthouse_background_32_14.visible = true;
		lighthouse_background_29_24.visible = true;
		lighthouse_background_37_11.visible = true;
		lighthouse_background_42_23.visible = true;
		lighthouse_background_31_19.visible = true;
		lighthouse_background_39_16.visible = true;
		lighthouse_background_32_15.visible = true;
		lighthouse_background_32_16.visible = true;
		lighthouse_background_42_24.visible = true;
		lighthouse_background_42_25.visible = true;
		lighthouse_background_38_21.visible = true;
		lighthouse_background_34_3.visible = true;
		lighthouse_background_29_25.visible = true;
		lighthouse_background_40_8.visible = true;
		lighthouse_background_41_21.visible = true;
		lighthouse_background_29_26.visible = true;
		lighthouse_background_40_9.visible = true;
		lighthouse_background_42_26.visible = true;
		lighthouse_background_37_12.visible = true;
		lighthouse_background_29_27.visible = true;
		lighthouse_background_33_8.visible = true;
		lighthouse_background_41_22.visible = true;
		lighthouse_background_31_20.visible = true;
		lighthouse_background_29_28.visible = true;
		lighthouse_background_37_13.visible = true;
		lighthouse_background_43.visible = true;
		lighthouse_background_28_2.visible = true;
		lighthouse_background_29_29.visible = true;
		lighthouse_background_30_8.visible = true;
		lighthouse_background_31_21.visible = true;
		lighthouse_background_32_17.visible = true;
		lighthouse_background_33_9.visible = true;
		lighthouse_background_34_4.visible = true;
		lighthouse_background_35_3.visible = true;
		lighthouse_background_36_5.visible = true;
		lighthouse_background_37_14.visible = true;
		lighthouse_background_37_15.visible = true;
		lighthouse_background_38_22.visible = true;
		lighthouse_background_39_17.visible = true;
		lighthouse_background_40_10.visible = true;
		lighthouse_background_41_23.visible = true;
		lighthouse_background_42_27.visible = true;
		lighthouse_background_41_24.visible = true;
		lighthouse_background_30_9.visible = true;
		lighthouse_background_29_30.visible = true;
		lighthouse_background_39_18.visible = true;
		lighthouse_background_31_22.visible = true;
		lighthouse_background_29_31.visible = true;
		lighthouse_background_32_18.visible = true;
		lighthouse_background_38_23.visible = true;
		lighthouse_background_29_32.visible = true;
		lighthouse_background_38_24.visible = true;
		lighthouse_background_41_25.visible = true;
		lighthouse_background_39_19.visible = true;
		lighthouse_background_42_28.visible = true;
		lighthouse_background_42_29.visible = true;
		lighthouse_background_39_20.visible = true;
		lighthouse_background_41_26.visible = true;
		lighthouse_background_29_33.visible = true;
		lighthouse_background_32_19.visible = true;
		lighthouse_background_42_30.visible = true;
		lighthouse_background_32_20.visible = true;
		lighthouse_background_36_6.visible = true;
		lighthouse_background_42_31.visible = true;
		lighthouse_background_31_23.visible = true;
		lighthouse_background_40_11.visible = true;
		lighthouse_background_29_34.visible = true;
		lighthouse_background_37_16.visible = true;
		lighthouse_background_31_24.visible = true;
		lighthouse_background_29_35.visible = true;
		lighthouse_background_39_21.visible = true;
		lighthouse_background_42_32.visible = true;
		lighthouse_background_39_22.visible = true;
		lighthouse_background_32_21.visible = true;
		lighthouse_background_41_27.visible = true;
		lighthouse_background_37_17.visible = true;
		lighthouse_background_31_25.visible = true;
		lighthouse_background_38_25.visible = true;
		lighthouse_background_32_22.visible = true;
		lighthouse_background_42_33.visible = true;
		lighthouse_background_31_26.visible = true;
		lighthouse_background_41_28.visible = true;
		lighthouse_background_30_10.visible = true;
		lighthouse_background_40_12.visible = true;
		lighthouse_background_39_23.visible = true;
		lighthouse_background_38_26.visible = true;
		lighthouse_background_41_29.visible = true;
		lighthouse_background_31_27.visible = true;
		lighthouse_background_41_30.visible = true;
		lighthouse_background_33_10.visible = true;
		lighthouse_background_38_27.visible = true;
		lighthouse_background_30_11.visible = true;
		lighthouse_background_41_31.visible = true;
		lighthouse_background_38_28.visible = true;
		lighthouse_background_29_36.visible = true;
		lighthouse_background_29_37.visible = true;
		lighthouse_background_42_34.visible = true;
		lighthouse_background_42_35.visible = true;
		lighthouse_background_37_18.visible = true;
		lighthouse_background_29_38.visible = true;
		lighthouse_background_30_12.visible = true;
		lighthouse_background_31_28.visible = true;
		lighthouse_background_32_23.visible = true;
		lighthouse_background_33_11.visible = true;
		lighthouse_background_34_5.visible = true;
		lighthouse_background_35_4.visible = true;
		lighthouse_background_36_7.visible = true;
		lighthouse_background_37_19.visible = true;
		lighthouse_background_37_20.visible = true;
		lighthouse_background_38_29.visible = true;
		lighthouse_background_39_24.visible = true;
		lighthouse_background_40_13.visible = true;
		lighthouse_background_41_32.visible = true;
		lighthouse_background_42_36.visible = true;
		lighthouse_background_41_33.visible = true;
		lighthouse_background_30_13.visible = true;
		lighthouse_background_29_39.visible = true;
		lighthouse_background_39_25.visible = true;
		lighthouse_background_31_29.visible = true;
		lighthouse_background_29_40.visible = true;
		lighthouse_background_32_24.visible = true;
		lighthouse_background_38_30.visible = true;
		lighthouse_background_29_41.visible = true;
		lighthouse_background_38_31.visible = true;
		lighthouse_background_41_34.visible = true;
		lighthouse_background_39_26.visible = true;
		lighthouse_background_42_37.visible = true;
		lighthouse_background_42_38.visible = true;
		lighthouse_background_39_27.visible = true;
		lighthouse_background_41_35.visible = true;
		lighthouse_background_29_42.visible = true;
		lighthouse_background_42_39.visible = true;
		lighthouse_background_32_25.visible = true;
		lighthouse_background_42_40.visible = true;
		lighthouse_background_36_8.visible = true;
		lighthouse_background_42_41.visible = true;
		lighthouse_background_31_30.visible = true;
		lighthouse_background_40_14.visible = true;
		lighthouse_background_29_43.visible = true;
		lighthouse_background_37_21.visible = true;
		lighthouse_background_41_36.visible = true;
		lighthouse_background_31_31.visible = true;
		lighthouse_background_29_44.visible = true;
		lighthouse_background_39_28.visible = true;
		lighthouse_background_42_42.visible = true;
		lighthouse_background_39_29.visible = true;
		lighthouse_background_32_26.visible = true;
		lighthouse_background_37_22.visible = true;
		lighthouse_background_31_32.visible = true;
		lighthouse_background_38_32.visible = true;
		lighthouse_background_32_27.visible = true;
		lighthouse_background_42_43.visible = true;
		lighthouse_background_31_33.visible = true;
		lighthouse_background_41_37.visible = true;
		lighthouse_background_39_30.visible = true;
		lighthouse_background_41_38.visible = true;
		lighthouse_background_38_33.visible = true;
		lighthouse_background_41_39.visible = true;
		lighthouse_background_41_40.visible = true;
		lighthouse_background_33_12.visible = true;
		lighthouse_background_38_34.visible = true;
		lighthouse_background_30_14.visible = true;
		lighthouse_background_38_35.visible = true;
		lighthouse_background_29_45.visible = true;
		lighthouse_background_29_46.visible = true;
		lighthouse_background_42_44.visible = true;
		lighthouse_background_37_23.visible = true;
		lighthouse_background_33_13.visible = true;
		lighthouse_background_42_45.visible = true;
		lighthouse_background_38_36.visible = true;
		lighthouse_background_31_34.visible = true;
		lighthouse_background_29_47.visible = true;
		lighthouse_background_42_46.visible = true;
		lighthouse_background_31_35.visible = true;
		lighthouse_background_29_48.visible = true;
		lighthouse_background_29_49.visible = true;
		lighthouse_background_38_37.visible = true;
		lighthouse_background_41_41.visible = true;
		lighthouse_background_38_38.visible = true;
		lighthouse_background_32_28.visible = true;
		lighthouse_background_29_50.visible = true;
		lighthouse_background_41_42.visible = true;
		lighthouse_background_42_47.visible = true;
		lighthouse_background_29_51.visible = true;
		lighthouse_background_40_15.visible = true;
		lighthouse_background_42_48.visible = true;
		lighthouse_background_38_39.visible = true;
		lighthouse_background_31_36.visible = true;
		lighthouse_background_31_37.visible = true;
		lighthouse_background_32_29.visible = true;
		lighthouse_background_38_40.visible = true;
		lighthouse_background_33_14.visible = true;
		lighthouse_background_40_16.visible = true;
		lighthouse_background_31_38.visible = true;
		lighthouse_background_39_31.visible = true;
		lighthouse_background_33_15.visible = true;
		lighthouse_background_38_41.visible = true;
		lighthouse_background_32_30.visible = true;
		lighthouse_background_29_52.visible = true;
		lighthouse_background_37_24.visible = true;
		lighthouse_background_42_49.visible = true;
		lighthouse_background_31_39.visible = true;
		lighthouse_background_39_32.visible = true;
		lighthouse_background_32_31.visible = true;
		lighthouse_background_32_32.visible = true;
		lighthouse_background_42_50.visible = true;
		lighthouse_background_42_51.visible = true;
		lighthouse_background_38_42.visible = true;
		lighthouse_background_34_6.visible = true;
		lighthouse_background_29_53.visible = true;
		lighthouse_background_40_17.visible = true;
		lighthouse_background_41_43.visible = true;
		lighthouse_background_29_54.visible = true;
		lighthouse_background_40_18.visible = true;
		lighthouse_background_42_52.visible = true;
		lighthouse_background_37_25.visible = true;
		lighthouse_background_29_55.visible = true;
		lighthouse_background_33_16.visible = true;
		lighthouse_background_41_44.visible = true;
		lighthouse_background_31_40.visible = true;
		lighthouse_background_29_56.visible = true;
		lighthouse_background_37_26.visible = true;
		lighthouse_background_43_2.visible = true;
		lighthouse_background_65_48.visible = true;
		lighthouse_background_65_48.setFrame("DefineSprite_48/DefineSprite_48_0001");
		lighthouse_background_66.visible = true;
		lighthouse_background_67.visible = true;
		lighthouse_background_68.visible = true;
		lighthouse_background_69.visible = true;
		lighthouse_background_70.visible = true;
		lighthouse_background_69_2.visible = true;
		lighthouse_background_71.visible = true;
		lighthouse_background_68_2.visible = true;
		lighthouse_background_70_2.visible = true;
		lighthouse_background_67_2.visible = true;
		lighthouse_background_69_3.visible = true;
		lighthouse_background_68_3.visible = true;
		lighthouse_background_70_3.visible = true;
		lighthouse_background_70_4.visible = true;
		lighthouse_background_71_2.visible = true;
		lighthouse_background_71_3.visible = true;
		lighthouse_background_68_4.visible = true;
		lighthouse_background_68_5.visible = true;
		lighthouse_background_70_5.visible = true;
		lighthouse_background_71_4.visible = true;
		lighthouse_background_71_5.visible = true;
		lighthouse_background_71_6.visible = true;
		lighthouse_background_68_6.visible = true;
		lighthouse_background_71_7.visible = true;
		lighthouse_background_71_8.visible = true;
		lighthouse_background_70_6.visible = true;
		lighthouse_background_68_7.visible = true;
		lighthouse_background_71_9.visible = true;
		lighthouse_background_70_7.visible = true;
		lighthouse_background_68_8.visible = true;
		lighthouse_background_71_10.visible = true;
		lighthouse_background_68_9.visible = true;
		lighthouse_background_70_8.visible = true;
		lighthouse_background_71_11.visible = true;
		lighthouse_background_68_10.visible = true;
		lighthouse_background_67_3.visible = true;
		lighthouse_background_68_11.visible = true;
		lighthouse_background_72.visible = true;
		lighthouse_background_73.visible = true;
		lighthouse_background_74.visible = true;
		lighthouse_background_75.visible = true;
		lighthouse_background_80.visible = true;
		lighthouse_background_80.play("lighthouse_background_80_animation_play");
		lighthouse_background_81.visible = true;
		lighthouse_background_82.visible = true;
		lighthouse_background_83.visible = true;
		lighthouse_background_84.visible = true;
		lighthouse_background_85.visible = true;
		lighthouse_background_135.visible = true;
		lighthouse_background_136.visible = true;
		lighthouse_background_146.visible = true;
		lighthouse_background_147.visible = true;
		lighthouse_background_148.visible = true;
		lighthouse_background_149.visible = true;
		lighthouse_background_150.visible = true;
		lighthouse_background_154.visible = true;
		lighthouse_background_158.visible = true;
		lighthouse_background_160.visible = true;
		lighthouse_background_165_161.visible = true;
		lighthouse_background_165_164.visible = true;
		lighthouse_background_165_164.play("lighthouse_background_165_164_animation_play");
		lighthouse_background_167.visible = true;
		lighthouse_background_169.visible = true;
		lighthouse_background_171.visible = true;
		lighthouse_background_173.visible = true;
		lighthouse_background_175.visible = true;
		lighthouse_background_177.visible = true;
		lighthouse_background_65_48.visible = true;
		lighthouse_background_65_48.setFrame("DefineSprite_48/DefineSprite_48_0001");
		lighthouse_background_165_161.visible = true;
		lighthouse_background_165_164.visible = true;
		lighthouse_background_165_164.play("lighthouse_background_165_164_animation_play");
		lighthouse_187_2.play("lighthouse_187_2_idle_play");
		lighthouse_211.play("lighthouse_211_animation_play");
		// Creating animations ends here

		// lighthouse_walk_trigger
		const lighthouse_walk_trigger = this.physics.add.sprite(770, 316, "lighthouse_walk_trigger");
		lighthouse_walk_trigger.scaleX = 1.0260972554174463;
		lighthouse_walk_trigger.scaleY = 1.0956461013829624;
		lighthouse_walk_trigger.alpha = 0.001;
		lighthouse_walk_trigger.alphaTopLeft = 0.001;
		lighthouse_walk_trigger.alphaTopRight = 0.001;
		lighthouse_walk_trigger.alphaBottomLeft = 0.001;
		lighthouse_walk_trigger.alphaBottomRight = 0.001;
		lighthouse_walk_trigger.body.setSize(1520, 960, false);

		// lighthouse_beacon_trigger
		const lighthouse_beacon_trigger = this.add.ellipse(229, 183, 128, 128);
		lighthouse_beacon_trigger.scaleX = 0.9278195632706359;
		lighthouse_beacon_trigger.scaleY = 0.8705255332931107;
		lighthouse_beacon_trigger.alpha = 0.001;
		lighthouse_beacon_trigger.isFilled = true;
		this.physics.add.existing(lighthouse_beacon_trigger);

		// lighthouse_beach_trigger
		const lighthouse_beach_trigger = this.add.ellipse(425, 434, 128, 128);
		lighthouse_beach_trigger.scaleX = 0.9278195632706359;
		lighthouse_beach_trigger.scaleY = 0.4481710604790386;
		lighthouse_beach_trigger.alpha = 0.001;
		lighthouse_beach_trigger.isFilled = true;
		this.physics.add.existing(lighthouse_beach_trigger);

		this.collisionMap = this.createCollisionMap(this, 747, 320, "lighthouse_walk_trigger");

		// Setting triggers starts here
		this.triggers.push([lighthouse_walk_trigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([lighthouse_beacon_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACON);
		}]);

		this.triggers.push([lighthouse_beach_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACH);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		lighthouse_music_cat_obj_btn.setInteractive({ useHandCursor: true });
		lighthouse_beach_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthouse_drum_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		lighthouse_music_cat_btn.setInteractive({ useHandCursor: true });
		lighthouse_background_65_48.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		lighthouse_music_cat_obj_btn.on("pointerover", () => {
			lighthouse_music_cat_obj_btn_up.visible = false;
			lighthouse_music_cat_obj_btn_up_2.visible = false;
			lighthouse_music_cat_obj_btn_down_over.visible = true;
			lighthouse_music_cat_obj_btn_down_over_2.visible = true;
		});

		lighthouse_music_cat_obj_btn.on("pointerout", () => {
			lighthouse_music_cat_obj_btn_up.visible = true;
			lighthouse_music_cat_obj_btn_up_2.visible = true;
			lighthouse_music_cat_obj_btn_down_over.visible = false;
			lighthouse_music_cat_obj_btn_down_over_2.visible = false;
		});

		lighthouse_beach_btn.on("pointerover", () => {
			lighthouse_beach_btn_up.visible = false;
			lighthouse_beach_btn_down_over.visible = true;
			this.audioManager.play("lighthouse_sfx_DoorOpen");
		});

		lighthouse_beach_btn.on("pointerout", () => {
			lighthouse_beach_btn_up.visible = true;
			lighthouse_beach_btn_down_over.visible = false;
			this.audioManager.play("lighthouse_sfx_DoorClose");
		});

		lighthouse_music_cat_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthouse_music_cat_obj_btn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_LIGHTHOUSE);
		});

		lighthouse_music_cat_btn.on("pointerover", () => {
			lighthouse_music_cat_btn_up.visible = false;
			lighthouse_music_cat_btn_up_2.visible = false;
			lighthouse_music_cat_btn_up_3.visible = false;
			lighthouse_music_cat_btn_up_4.visible = false;
			lighthouse_music_cat_btn_up_5.visible = false;
			lighthouse_music_cat_btn_up_6.visible = false;
			lighthouse_music_cat_btn_up_7.visible = false;
			lighthouse_music_cat_btn_up_8.visible = false;
			lighthouse_music_cat_btn_up_9.visible = false;
			lighthouse_music_cat_btn_down_over.visible = true;
			lighthouse_music_cat_btn_down_over_2.visible = true;
			lighthouse_music_cat_btn_down_over_3.visible = true;
			lighthouse_music_cat_btn_down_over_4.visible = true;
			lighthouse_music_cat_btn_down_over_5.visible = true;
			lighthouse_music_cat_btn_down_over_6.visible = true;
			lighthouse_music_cat_btn_down_over_7.visible = true;
			lighthouse_music_cat_btn_down_over_8.visible = true;
		});

		lighthouse_music_cat_btn.on("pointerout", () => {
			lighthouse_music_cat_btn_up.visible = true;
			lighthouse_music_cat_btn_up_2.visible = true;
			lighthouse_music_cat_btn_up_3.visible = true;
			lighthouse_music_cat_btn_up_4.visible = true;
			lighthouse_music_cat_btn_up_5.visible = true;
			lighthouse_music_cat_btn_up_6.visible = true;
			lighthouse_music_cat_btn_up_7.visible = true;
			lighthouse_music_cat_btn_up_8.visible = true;
			lighthouse_music_cat_btn_up_9.visible = true;
			lighthouse_music_cat_btn_down_over.visible = false;
			lighthouse_music_cat_btn_down_over_2.visible = false;
			lighthouse_music_cat_btn_down_over_3.visible = false;
			lighthouse_music_cat_btn_down_over_4.visible = false;
			lighthouse_music_cat_btn_down_over_5.visible = false;
			lighthouse_music_cat_btn_down_over_6.visible = false;
			lighthouse_music_cat_btn_down_over_7.visible = false;
			lighthouse_music_cat_btn_down_over_8.visible = false;
		});

		lighthouse_background_65_48.on("pointerover", () => {
			lighthouse_background_65_48.play("lighthouse_background_65_48_animation_play");
		});

		lighthouse_background_65_48.on("pointerup", () => {
			onJoinRoomTrigger(SCENE_ROOM_BEACON);
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
