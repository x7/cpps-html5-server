import { createAnimation } from "../../../../animations/animations";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_TELESCOPE } from "../../sceneNames";

export class TelescopeScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TELESCOPE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "telescope",
			paths: ["assets/closeups/telescope/telescope-pack.json"]
		});
	}

	createContent() {
		// telescope_blocker
		const telescope_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		telescope_blocker.setOrigin(0, 0);

		// telescope_view
		const telescope_view = this.add.image(352, 46, "telescope", "telescope/view");
		telescope_view.setOrigin(0, 0);

		// telescope_glint_2
		const telescope_glint_2 = this.add.sprite(682, 348.6, "telescope", "telescope/glint/0001");
		telescope_glint_2.scaleX = 0.5;
		telescope_glint_2.scaleY = 0.5;

		// telescope_glint_4
		const telescope_glint_4 = this.add.sprite(602.5, 356.5, "telescope", "telescope/glint/0001");
		telescope_glint_4.scaleX = 0.75;
		telescope_glint_4.scaleY = 0.75;

		// telescope_glint_6
		const telescope_glint_6 = this.add.sprite(696, 342.7, "telescope", "telescope/glint/0001");
		telescope_glint_6.scaleX = 0.5;
		telescope_glint_6.scaleY = 0.5;

		// telescope_glint_8
		const telescope_glint_8 = this.add.sprite(710.3, 349.9, "telescope", "telescope/glint/0001");
		telescope_glint_8.scaleX = 0.5;
		telescope_glint_8.scaleY = 0.5;

		// telescope_glint_10
		const telescope_glint_10 = this.add.sprite(720.5, 341.5, "telescope", "telescope/glint/0001");
		telescope_glint_10.scaleX = 0.5;
		telescope_glint_10.scaleY = 0.5;

		// telescope_glint_12
		const telescope_glint_12 = this.add.sprite(743.1, 350.5, "telescope", "telescope/glint/0001");
		telescope_glint_12.scaleX = 0.5;
		telescope_glint_12.scaleY = 0.5;

		// telescope_glint_14
		const telescope_glint_14 = this.add.sprite(734.6, 342.8, "telescope", "telescope/glint/0001");
		telescope_glint_14.scaleX = 0.5;
		telescope_glint_14.scaleY = 0.5;

		// telescope_glint_16
		const telescope_glint_16 = this.add.sprite(760.6, 340.8, "telescope", "telescope/glint/0001");
		telescope_glint_16.scaleX = 0.5;
		telescope_glint_16.scaleY = 0.5;

		// telescope_glint_18
		const telescope_glint_18 = this.add.sprite(770.6, 348.3, "telescope", "telescope/glint/0001");
		telescope_glint_18.scaleX = 0.5;
		telescope_glint_18.scaleY = 0.5;

		// telescope_glint_20
		const telescope_glint_20 = this.add.sprite(787.3, 340.5, "telescope", "telescope/glint/0001");
		telescope_glint_20.scaleX = 0.5;
		telescope_glint_20.scaleY = 0.5;

		// telescope_glint_22
		const telescope_glint_22 = this.add.sprite(797.9, 347.5, "telescope", "telescope/glint/0001");
		telescope_glint_22.scaleX = 0.5;
		telescope_glint_22.scaleY = 0.5;

		// telescope_glint_24
		const telescope_glint_24 = this.add.sprite(805.6, 341.3, "telescope", "telescope/glint/0001");
		telescope_glint_24.scaleX = 0.5;
		telescope_glint_24.scaleY = 0.5;

		// telescope_glint_26
		const telescope_glint_26 = this.add.sprite(839.3, 342, "telescope", "telescope/glint/0001");
		telescope_glint_26.scaleX = 0.5;
		telescope_glint_26.scaleY = 0.5;

		// telescope_glint_28
		const telescope_glint_28 = this.add.sprite(823.8, 344.8, "telescope", "telescope/glint/0001");
		telescope_glint_28.scaleX = 0.5;
		telescope_glint_28.scaleY = 0.5;

		// telescope_glint_30
		const telescope_glint_30 = this.add.sprite(906.3, 345.3, "telescope", "telescope/glint/0001");
		telescope_glint_30.scaleX = 0.5;
		telescope_glint_30.scaleY = 0.5;

		// telescope_glint_32
		const telescope_glint_32 = this.add.sprite(554.5, 363.9, "telescope", "telescope/glint/0001");
		telescope_glint_32.scaleX = 0.75;
		telescope_glint_32.scaleY = 0.75;

		// telescope_glint_34
		const telescope_glint_34 = this.add.sprite(527.9, 367.9, "telescope", "telescope/glint/0001");
		telescope_glint_34.scaleX = 0.75;
		telescope_glint_34.scaleY = 0.75;

		// telescope_glint_36
		const telescope_glint_36 = this.add.sprite(744.8, 361.8, "telescope", "telescope/glint/0001");
		telescope_glint_36.scaleX = 0.75;
		telescope_glint_36.scaleY = 0.75;

		// telescope_glint_38
		const telescope_glint_38 = this.add.sprite(763.4, 368.4, "telescope", "telescope/glint/0001");
		telescope_glint_38.scaleX = 0.75;
		telescope_glint_38.scaleY = 0.75;

		// telescope_glint_40
		const telescope_glint_40 = this.add.sprite(810.2, 364.7, "telescope", "telescope/glint/0001");
		telescope_glint_40.scaleX = 0.75;
		telescope_glint_40.scaleY = 0.75;

		// telescope_glint_42
		const telescope_glint_42 = this.add.sprite(928.4, 358.8, "telescope", "telescope/glint/0001");
		telescope_glint_42.scaleX = 0.75;
		telescope_glint_42.scaleY = 0.75;

		// telescope_glint_44
		const telescope_glint_44 = this.add.sprite(968.4, 370.1, "telescope", "telescope/glint/0001");
		telescope_glint_44.scaleX = 0.75;
		telescope_glint_44.scaleY = 0.75;

		// telescope_glint_46
		const telescope_glint_46 = this.add.sprite(624.3, 343, "telescope", "telescope/glint/0001");
		telescope_glint_46.scaleX = 0.5;
		telescope_glint_46.scaleY = 0.5;

		// telescope_glint_48
		const telescope_glint_48 = this.add.sprite(914.7, 345.6, "telescope", "telescope/glint/0001");
		telescope_glint_48.scaleX = 0.5;
		telescope_glint_48.scaleY = 0.5;

		// telescope_glint_50
		const telescope_glint_50 = this.add.sprite(595.6, 348.4, "telescope", "telescope/glint/0001");
		telescope_glint_50.scaleX = 0.5;
		telescope_glint_50.scaleY = 0.5;

		// telescope_glint_52
		const telescope_glint_52 = this.add.sprite(609.1, 346.3, "telescope", "telescope/glint/0001");
		telescope_glint_52.scaleX = 0.5;
		telescope_glint_52.scaleY = 0.5;

		// telescope_glint_54
		const telescope_glint_54 = this.add.sprite(652.6, 343.5, "telescope", "telescope/glint/0001");
		telescope_glint_54.scaleX = 0.5;
		telescope_glint_54.scaleY = 0.5;

		// telescope_glint_56
		const telescope_glint_56 = this.add.sprite(669.6, 349.5, "telescope", "telescope/glint/0001");
		telescope_glint_56.scaleX = 0.5;
		telescope_glint_56.scaleY = 0.5;

		// telescope_glint_58
		const telescope_glint_58 = this.add.sprite(638.5, 348.8, "telescope", "telescope/glint/0001");
		telescope_glint_58.scaleX = 0.5;
		telescope_glint_58.scaleY = 0.5;

		// telescope_glint_60
		const telescope_glint_60 = this.add.sprite(684.8, 344.1, "telescope", "telescope/glint/0001");
		telescope_glint_60.scaleX = 0.5;
		telescope_glint_60.scaleY = 0.5;

		// telescope_glint_62
		const telescope_glint_62 = this.add.sprite(856.1, 360.5, "telescope", "telescope/glint/0001");
		telescope_glint_62.scaleX = 0.75;
		telescope_glint_62.scaleY = 0.75;

		// telescope_glint_64
		const telescope_glint_64 = this.add.sprite(856, 371.6, "telescope", "telescope/glint/0001");
		telescope_glint_64.scaleX = 0.75;
		telescope_glint_64.scaleY = 0.75;

		// telescope_glint_66
		const telescope_glint_66 = this.add.sprite(877.4, 364.9, "telescope", "telescope/glint/0001");
		telescope_glint_66.scaleX = 0.75;
		telescope_glint_66.scaleY = 0.75;

		// telescope_glint_68
		const telescope_glint_68 = this.add.sprite(835.8, 366.2, "telescope", "telescope/glint/0001");
		telescope_glint_68.scaleX = 0.75;
		telescope_glint_68.scaleY = 0.75;

		// telescope_glint_70
		const telescope_glint_70 = this.add.sprite(819.8, 360.7, "telescope", "telescope/glint/0001");
		telescope_glint_70.scaleX = 0.75;
		telescope_glint_70.scaleY = 0.75;

		// telescope_glint_72
		const telescope_glint_72 = this.add.sprite(892.4, 343.7, "telescope", "telescope/glint/0001");
		telescope_glint_72.scaleX = 0.5;
		telescope_glint_72.scaleY = 0.5;

		// telescope_glint_74
		const telescope_glint_74 = this.add.sprite(902.7, 350, "telescope", "telescope/glint/0001");
		telescope_glint_74.scaleX = 0.5;
		telescope_glint_74.scaleY = 0.5;

		// telescope_glint_76
		const telescope_glint_76 = this.add.sprite(873.1, 342.4, "telescope", "telescope/glint/0001");
		telescope_glint_76.scaleX = 0.5;
		telescope_glint_76.scaleY = 0.5;

		// telescope_glint_78
		const telescope_glint_78 = this.add.sprite(885.5, 348, "telescope", "telescope/glint/0001");
		telescope_glint_78.scaleX = 0.5;
		telescope_glint_78.scaleY = 0.5;

		// telescope_glint_80
		const telescope_glint_80 = this.add.sprite(857.1, 341.7, "telescope", "telescope/glint/0001");
		telescope_glint_80.scaleX = 0.5;
		telescope_glint_80.scaleY = 0.5;

		// telescope_glint_82
		const telescope_glint_82 = this.add.sprite(705.5, 342, "telescope", "telescope/glint/0001");
		telescope_glint_82.scaleX = 0.5;
		telescope_glint_82.scaleY = 0.5;

		// telescope_glint_84
		const telescope_glint_84 = this.add.sprite(668.8, 359.7, "telescope", "telescope/glint/0001");
		telescope_glint_84.scaleX = 0.75;
		telescope_glint_84.scaleY = 0.75;

		// telescope_glint_86
		const telescope_glint_86 = this.add.sprite(692.4, 357.4, "telescope", "telescope/glint/0001");
		telescope_glint_86.scaleX = 0.75;
		telescope_glint_86.scaleY = 0.75;

		// telescope_glint_88
		const telescope_glint_88 = this.add.sprite(682.7, 365, "telescope", "telescope/glint/0001");
		telescope_glint_88.scaleX = 0.75;
		telescope_glint_88.scaleY = 0.75;

		// telescope_glint_90
		const telescope_glint_90 = this.add.sprite(646.4, 359.3, "telescope", "telescope/glint/0001");
		telescope_glint_90.scaleX = 0.75;
		telescope_glint_90.scaleY = 0.75;

		// telescope_glint_92
		const telescope_glint_92 = this.add.sprite(608.7, 363.6, "telescope", "telescope/glint/0001");
		telescope_glint_92.scaleX = 0.75;
		telescope_glint_92.scaleY = 0.75;

		// telescope_glint_94
		const telescope_glint_94 = this.add.sprite(588.4, 361.9, "telescope", "telescope/glint/0001");
		telescope_glint_94.scaleX = 0.75;
		telescope_glint_94.scaleY = 0.75;

		// telescope_glint_96
		const telescope_glint_96 = this.add.sprite(724.5, 347.6, "telescope", "telescope/glint/0001");
		telescope_glint_96.scaleX = 0.5;
		telescope_glint_96.scaleY = 0.5;

		// telescope_glint_98
		const telescope_glint_98 = this.add.sprite(745.5, 343.2, "telescope", "telescope/glint/0001");
		telescope_glint_98.scaleX = 0.5;
		telescope_glint_98.scaleY = 0.5;

		// telescope_glint_100
		const telescope_glint_100 = this.add.sprite(752.5, 350.2, "telescope", "telescope/glint/0001");
		telescope_glint_100.scaleX = 0.5;
		telescope_glint_100.scaleY = 0.5;

		// telescope_glint_102
		const telescope_glint_102 = this.add.sprite(843.1, 345.5, "telescope", "telescope/glint/0001");
		telescope_glint_102.scaleX = 0.5;
		telescope_glint_102.scaleY = 0.5;

		// telescope_glint_104
		const telescope_glint_104 = this.add.sprite(824.1, 343.2, "telescope", "telescope/glint/0001");
		telescope_glint_104.scaleX = 0.5;
		telescope_glint_104.scaleY = 0.5;

		// telescope_glint_106
		const telescope_glint_106 = this.add.sprite(801.8, 348.9, "telescope", "telescope/glint/0001");
		telescope_glint_106.scaleX = 0.5;
		telescope_glint_106.scaleY = 0.5;

		// telescope_glint_108
		const telescope_glint_108 = this.add.sprite(739.5, 347.3, "telescope", "telescope/glint/0001");
		telescope_glint_108.scaleX = 0.5;
		telescope_glint_108.scaleY = 0.5;

		// telescope_glint_110
		const telescope_glint_110 = this.add.sprite(730.1, 340.6, "telescope", "telescope/glint/0001");
		telescope_glint_110.scaleX = 0.5;
		telescope_glint_110.scaleY = 0.5;

		// telescope_glint_112
		const telescope_glint_112 = this.add.sprite(750.4, 341, "telescope", "telescope/glint/0001");
		telescope_glint_112.scaleX = 0.5;
		telescope_glint_112.scaleY = 0.5;

		// telescope_glint_114
		const telescope_glint_114 = this.add.sprite(771.7, 341.3, "telescope", "telescope/glint/0001");
		telescope_glint_114.scaleX = 0.5;
		telescope_glint_114.scaleY = 0.5;

		// telescope_glint_116
		const telescope_glint_116 = this.add.sprite(758, 346.1, "telescope", "telescope/glint/0001");
		telescope_glint_116.scaleX = 0.5;
		telescope_glint_116.scaleY = 0.5;

		// telescope_glint_118
		const telescope_glint_118 = this.add.sprite(787.1, 344.6, "telescope", "telescope/glint/0001");
		telescope_glint_118.scaleX = 0.5;
		telescope_glint_118.scaleY = 0.5;

		// telescope_glint_120
		const telescope_glint_120 = this.add.sprite(798.7, 341, "telescope", "telescope/glint/0001");
		telescope_glint_120.scaleX = 0.5;
		telescope_glint_120.scaleY = 0.5;

		// telescope_glint_122
		const telescope_glint_122 = this.add.sprite(816.9, 344.6, "telescope", "telescope/glint/0001");
		telescope_glint_122.scaleX = 0.5;
		telescope_glint_122.scaleY = 0.5;

		// telescope_glint_124
		const telescope_glint_124 = this.add.sprite(635, 361.3, "telescope", "telescope/glint/0001");
		telescope_glint_124.scaleX = 0.75;
		telescope_glint_124.scaleY = 0.75;

		// telescope_glint_126
		const telescope_glint_126 = this.add.sprite(832.7, 341.4, "telescope", "telescope/glint/0001");
		telescope_glint_126.scaleX = 0.5;
		telescope_glint_126.scaleY = 0.5;

		// telescope_glint_128
		const telescope_glint_128 = this.add.sprite(655.6, 354.9, "telescope", "telescope/glint/0001");
		telescope_glint_128.scaleX = 0.75;
		telescope_glint_128.scaleY = 0.75;

		// telescope_glint_130
		const telescope_glint_130 = this.add.sprite(660.8, 365, "telescope", "telescope/glint/0001");
		telescope_glint_130.scaleX = 0.75;
		telescope_glint_130.scaleY = 0.75;

		// telescope_glint_132
		const telescope_glint_132 = this.add.sprite(674.2, 353.5, "telescope", "telescope/glint/0001");
		telescope_glint_132.scaleX = 0.75;
		telescope_glint_132.scaleY = 0.75;

		// telescope_glint_134
		const telescope_glint_134 = this.add.sprite(699.8, 362.2, "telescope", "telescope/glint/0001");
		telescope_glint_134.scaleX = 0.75;
		telescope_glint_134.scaleY = 0.75;

		// telescope_glint_136
		const telescope_glint_136 = this.add.sprite(797, 367.6, "telescope", "telescope/glint/0001");
		telescope_glint_136.scaleX = 0.75;
		telescope_glint_136.scaleY = 0.75;

		// telescope_glint_138
		const telescope_glint_138 = this.add.sprite(715.1, 356.3, "telescope", "telescope/glint/0001");
		telescope_glint_138.scaleX = 0.75;
		telescope_glint_138.scaleY = 0.75;

		// telescope_glint_140
		const telescope_glint_140 = this.add.sprite(583.8, 346.9, "telescope", "telescope/glint/0001");
		telescope_glint_140.scaleX = 0.5;
		telescope_glint_140.scaleY = 0.5;

		// telescope_glint_142
		const telescope_glint_142 = this.add.sprite(603.4, 351.9, "telescope", "telescope/glint/0001");
		telescope_glint_142.scaleX = 0.5;
		telescope_glint_142.scaleY = 0.5;

		// telescope_glint_144
		const telescope_glint_144 = this.add.sprite(577, 354.9, "telescope", "telescope/glint/0001");
		telescope_glint_144.scaleX = 0.5;
		telescope_glint_144.scaleY = 0.5;

		// telescope_glint_146
		const telescope_glint_146 = this.add.sprite(697.3, 347.3, "telescope", "telescope/glint/0001");
		telescope_glint_146.scaleX = 0.5;
		telescope_glint_146.scaleY = 0.5;

		// telescope_glint_148
		const telescope_glint_148 = this.add.sprite(916.3, 354.9, "telescope", "telescope/glint/0001");
		telescope_glint_148.scaleX = 0.5;
		telescope_glint_148.scaleY = 0.5;

		// telescope_glint_150
		const telescope_glint_150 = this.add.sprite(931.9, 360.6, "telescope", "telescope/glint/0001");
		telescope_glint_150.scaleX = 0.5;
		telescope_glint_150.scaleY = 0.5;

		// telescope_glint_152
		const telescope_glint_152 = this.add.sprite(926.9, 348.3, "telescope", "telescope/glint/0001");
		telescope_glint_152.scaleX = 0.5;
		telescope_glint_152.scaleY = 0.5;

		// telescope_glint_154
		const telescope_glint_154 = this.add.sprite(807.4, 361.3, "telescope", "telescope/glint/0001");
		telescope_glint_154.scaleX = 0.75;
		telescope_glint_154.scaleY = 0.75;

		// telescope_glint_156
		const telescope_glint_156 = this.add.sprite(834.2, 357, "telescope", "telescope/glint/0001");
		telescope_glint_156.scaleX = 0.75;
		telescope_glint_156.scaleY = 0.75;

		// telescope_glint_158
		const telescope_glint_158 = this.add.sprite(819.9, 368, "telescope", "telescope/glint/0001");
		telescope_glint_158.scaleX = 0.75;
		telescope_glint_158.scaleY = 0.75;

		// telescope_glint_160
		const telescope_glint_160 = this.add.sprite(848.2, 367.6, "telescope", "telescope/glint/0001");
		telescope_glint_160.scaleX = 0.75;
		telescope_glint_160.scaleY = 0.75;

		// telescope_glint_162
		const telescope_glint_162 = this.add.sprite(868.7, 361.3, "telescope", "telescope/glint/0001");
		telescope_glint_162.scaleX = 0.75;
		telescope_glint_162.scaleY = 0.75;

		// telescope_mover
		const telescope_mover = this.add.sprite(0, 0, "telescope", "telescope/mover/0001");
		telescope_mover.setOrigin(0, 0);

		// telescope_mask
		const telescope_mask = this.add.image(0, 0, "telescope", "telescope/mask");
		telescope_mask.setOrigin(0, 0);

		// telescope_close_button
		const telescope_close_button = this.add.image(1109, 69, "telescope", "telescope/close");
		telescope_close_button.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "telescope_glint",
			"phaserAnimationKey": "telescope_glint_play",
			"textureKey": "telescope",
			"framePrefix": "telescope/glint/",
			"frames": Array.from({ length: 75 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "telescope_mover",
			"phaserAnimationKey": "telescope_mover_play",
			"textureKey": "telescope",
			"framePrefix": "telescope/mover/",
			"frames": Array.from({ length: 500 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});
		// Creating animations ends here

		telescope_glint_2.play("telescope_glint_play");
		telescope_glint_4.play("telescope_glint_play");
		telescope_glint_6.play("telescope_glint_play");
		telescope_glint_8.play("telescope_glint_play");
		telescope_glint_10.play("telescope_glint_play");
		telescope_glint_12.play("telescope_glint_play");
		telescope_glint_14.play("telescope_glint_play");
		telescope_glint_16.play("telescope_glint_play");
		telescope_glint_18.play("telescope_glint_play");
		telescope_glint_20.play("telescope_glint_play");
		telescope_glint_22.play("telescope_glint_play");
		telescope_glint_24.play("telescope_glint_play");
		telescope_glint_26.play("telescope_glint_play");
		telescope_glint_28.play("telescope_glint_play");
		telescope_glint_30.play("telescope_glint_play");
		telescope_glint_32.play("telescope_glint_play");
		telescope_glint_34.play("telescope_glint_play");
		telescope_glint_36.play("telescope_glint_play");
		telescope_glint_38.play("telescope_glint_play");
		telescope_glint_40.play("telescope_glint_play");
		telescope_glint_42.play("telescope_glint_play");
		telescope_glint_44.play("telescope_glint_play");
		telescope_glint_46.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_48.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_50.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_52.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_54.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_56.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_58.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_60.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_62.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_64.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_66.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_68.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_70.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_72.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_74.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_76.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_78.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_80.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_82.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_84.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_86.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_88.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_90.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_92.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_94.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_96.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_98.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_100.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_102.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_104.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_106.play({ key: "telescope_glint_play", startFrame: 51 });
		telescope_glint_108.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_110.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_112.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_114.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_116.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_118.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_120.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_122.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_124.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_126.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_128.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_130.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_132.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_134.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_136.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_138.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_140.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_142.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_144.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_146.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_148.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_150.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_152.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_154.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_156.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_158.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_160.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_glint_162.play({ key: "telescope_glint_play", startFrame: 26 });
		telescope_mover.play("telescope_mover_play");

		// Setting all interactives sprites starts here
		telescope_blocker.setInteractive();
		telescope_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		telescope_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TELESCOPE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TELESCOPE);
	}
}
