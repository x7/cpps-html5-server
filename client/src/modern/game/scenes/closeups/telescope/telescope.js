import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_TELESCOPE } from "../../sceneNames";

export class TelescopeScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_TELESCOPE);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "telescope",
			paths: ["assets/closeups/telescope/telescope.json"]
		});
	}

	createContent() {
		// telescopeBlocker
		const telescopeBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		telescopeBlocker.setOrigin(0, 0);

		// telescopeView
		const telescopeView = this.add.image(352, 46, "telescope", "telescope/view");
		telescopeView.setOrigin(0, 0);

		// telescopeGlint2
		const telescopeGlint2 = this.add.sprite(682, 348.6, "telescope", "telescope/glint/0001");
		telescopeGlint2.scaleX = 0.5;
		telescopeGlint2.scaleY = 0.5;

		// telescopeGlint4
		const telescopeGlint4 = this.add.sprite(602.5, 356.5, "telescope", "telescope/glint/0001");
		telescopeGlint4.scaleX = 0.75;
		telescopeGlint4.scaleY = 0.75;

		// telescopeGlint6
		const telescopeGlint6 = this.add.sprite(696, 342.7, "telescope", "telescope/glint/0001");
		telescopeGlint6.scaleX = 0.5;
		telescopeGlint6.scaleY = 0.5;

		// telescopeGlint8
		const telescopeGlint8 = this.add.sprite(710.3, 349.9, "telescope", "telescope/glint/0001");
		telescopeGlint8.scaleX = 0.5;
		telescopeGlint8.scaleY = 0.5;

		// telescopeGlint10
		const telescopeGlint10 = this.add.sprite(720.5, 341.5, "telescope", "telescope/glint/0001");
		telescopeGlint10.scaleX = 0.5;
		telescopeGlint10.scaleY = 0.5;

		// telescopeGlint12
		const telescopeGlint12 = this.add.sprite(743.1, 350.5, "telescope", "telescope/glint/0001");
		telescopeGlint12.scaleX = 0.5;
		telescopeGlint12.scaleY = 0.5;

		// telescopeGlint14
		const telescopeGlint14 = this.add.sprite(734.6, 342.8, "telescope", "telescope/glint/0001");
		telescopeGlint14.scaleX = 0.5;
		telescopeGlint14.scaleY = 0.5;

		// telescopeGlint16
		const telescopeGlint16 = this.add.sprite(760.6, 340.8, "telescope", "telescope/glint/0001");
		telescopeGlint16.scaleX = 0.5;
		telescopeGlint16.scaleY = 0.5;

		// telescopeGlint18
		const telescopeGlint18 = this.add.sprite(770.6, 348.3, "telescope", "telescope/glint/0001");
		telescopeGlint18.scaleX = 0.5;
		telescopeGlint18.scaleY = 0.5;

		// telescopeGlint20
		const telescopeGlint20 = this.add.sprite(787.3, 340.5, "telescope", "telescope/glint/0001");
		telescopeGlint20.scaleX = 0.5;
		telescopeGlint20.scaleY = 0.5;

		// telescopeGlint22
		const telescopeGlint22 = this.add.sprite(797.9, 347.5, "telescope", "telescope/glint/0001");
		telescopeGlint22.scaleX = 0.5;
		telescopeGlint22.scaleY = 0.5;

		// telescopeGlint24
		const telescopeGlint24 = this.add.sprite(805.6, 341.3, "telescope", "telescope/glint/0001");
		telescopeGlint24.scaleX = 0.5;
		telescopeGlint24.scaleY = 0.5;

		// telescopeGlint26
		const telescopeGlint26 = this.add.sprite(839.3, 342, "telescope", "telescope/glint/0001");
		telescopeGlint26.scaleX = 0.5;
		telescopeGlint26.scaleY = 0.5;

		// telescopeGlint28
		const telescopeGlint28 = this.add.sprite(823.8, 344.8, "telescope", "telescope/glint/0001");
		telescopeGlint28.scaleX = 0.5;
		telescopeGlint28.scaleY = 0.5;

		// telescopeGlint30
		const telescopeGlint30 = this.add.sprite(906.3, 345.3, "telescope", "telescope/glint/0001");
		telescopeGlint30.scaleX = 0.5;
		telescopeGlint30.scaleY = 0.5;

		// telescopeGlint32
		const telescopeGlint32 = this.add.sprite(554.5, 363.9, "telescope", "telescope/glint/0001");
		telescopeGlint32.scaleX = 0.75;
		telescopeGlint32.scaleY = 0.75;

		// telescopeGlint34
		const telescopeGlint34 = this.add.sprite(527.9, 367.9, "telescope", "telescope/glint/0001");
		telescopeGlint34.scaleX = 0.75;
		telescopeGlint34.scaleY = 0.75;

		// telescopeGlint36
		const telescopeGlint36 = this.add.sprite(744.8, 361.8, "telescope", "telescope/glint/0001");
		telescopeGlint36.scaleX = 0.75;
		telescopeGlint36.scaleY = 0.75;

		// telescopeGlint38
		const telescopeGlint38 = this.add.sprite(763.4, 368.4, "telescope", "telescope/glint/0001");
		telescopeGlint38.scaleX = 0.75;
		telescopeGlint38.scaleY = 0.75;

		// telescopeGlint40
		const telescopeGlint40 = this.add.sprite(810.2, 364.7, "telescope", "telescope/glint/0001");
		telescopeGlint40.scaleX = 0.75;
		telescopeGlint40.scaleY = 0.75;

		// telescopeGlint42
		const telescopeGlint42 = this.add.sprite(928.4, 358.8, "telescope", "telescope/glint/0001");
		telescopeGlint42.scaleX = 0.75;
		telescopeGlint42.scaleY = 0.75;

		// telescopeGlint44
		const telescopeGlint44 = this.add.sprite(968.4, 370.1, "telescope", "telescope/glint/0001");
		telescopeGlint44.scaleX = 0.75;
		telescopeGlint44.scaleY = 0.75;

		// telescopeGlint46
		const telescopeGlint46 = this.add.sprite(624.3, 343, "telescope", "telescope/glint/0001");
		telescopeGlint46.scaleX = 0.5;
		telescopeGlint46.scaleY = 0.5;

		// telescopeGlint48
		const telescopeGlint48 = this.add.sprite(914.7, 345.6, "telescope", "telescope/glint/0001");
		telescopeGlint48.scaleX = 0.5;
		telescopeGlint48.scaleY = 0.5;

		// telescopeGlint50
		const telescopeGlint50 = this.add.sprite(595.6, 348.4, "telescope", "telescope/glint/0001");
		telescopeGlint50.scaleX = 0.5;
		telescopeGlint50.scaleY = 0.5;

		// telescopeGlint52
		const telescopeGlint52 = this.add.sprite(609.1, 346.3, "telescope", "telescope/glint/0001");
		telescopeGlint52.scaleX = 0.5;
		telescopeGlint52.scaleY = 0.5;

		// telescopeGlint54
		const telescopeGlint54 = this.add.sprite(652.6, 343.5, "telescope", "telescope/glint/0001");
		telescopeGlint54.scaleX = 0.5;
		telescopeGlint54.scaleY = 0.5;

		// telescopeGlint56
		const telescopeGlint56 = this.add.sprite(669.6, 349.5, "telescope", "telescope/glint/0001");
		telescopeGlint56.scaleX = 0.5;
		telescopeGlint56.scaleY = 0.5;

		// telescopeGlint58
		const telescopeGlint58 = this.add.sprite(638.5, 348.8, "telescope", "telescope/glint/0001");
		telescopeGlint58.scaleX = 0.5;
		telescopeGlint58.scaleY = 0.5;

		// telescopeGlint60
		const telescopeGlint60 = this.add.sprite(684.8, 344.1, "telescope", "telescope/glint/0001");
		telescopeGlint60.scaleX = 0.5;
		telescopeGlint60.scaleY = 0.5;

		// telescopeGlint62
		const telescopeGlint62 = this.add.sprite(856.1, 360.5, "telescope", "telescope/glint/0001");
		telescopeGlint62.scaleX = 0.75;
		telescopeGlint62.scaleY = 0.75;

		// telescopeGlint64
		const telescopeGlint64 = this.add.sprite(856, 371.6, "telescope", "telescope/glint/0001");
		telescopeGlint64.scaleX = 0.75;
		telescopeGlint64.scaleY = 0.75;

		// telescopeGlint66
		const telescopeGlint66 = this.add.sprite(877.4, 364.9, "telescope", "telescope/glint/0001");
		telescopeGlint66.scaleX = 0.75;
		telescopeGlint66.scaleY = 0.75;

		// telescopeGlint68
		const telescopeGlint68 = this.add.sprite(835.8, 366.2, "telescope", "telescope/glint/0001");
		telescopeGlint68.scaleX = 0.75;
		telescopeGlint68.scaleY = 0.75;

		// telescopeGlint70
		const telescopeGlint70 = this.add.sprite(819.8, 360.7, "telescope", "telescope/glint/0001");
		telescopeGlint70.scaleX = 0.75;
		telescopeGlint70.scaleY = 0.75;

		// telescopeGlint72
		const telescopeGlint72 = this.add.sprite(892.4, 343.7, "telescope", "telescope/glint/0001");
		telescopeGlint72.scaleX = 0.5;
		telescopeGlint72.scaleY = 0.5;

		// telescopeGlint74
		const telescopeGlint74 = this.add.sprite(902.7, 350, "telescope", "telescope/glint/0001");
		telescopeGlint74.scaleX = 0.5;
		telescopeGlint74.scaleY = 0.5;

		// telescopeGlint76
		const telescopeGlint76 = this.add.sprite(873.1, 342.4, "telescope", "telescope/glint/0001");
		telescopeGlint76.scaleX = 0.5;
		telescopeGlint76.scaleY = 0.5;

		// telescopeGlint78
		const telescopeGlint78 = this.add.sprite(885.5, 348, "telescope", "telescope/glint/0001");
		telescopeGlint78.scaleX = 0.5;
		telescopeGlint78.scaleY = 0.5;

		// telescopeGlint80
		const telescopeGlint80 = this.add.sprite(857.1, 341.7, "telescope", "telescope/glint/0001");
		telescopeGlint80.scaleX = 0.5;
		telescopeGlint80.scaleY = 0.5;

		// telescopeGlint82
		const telescopeGlint82 = this.add.sprite(705.5, 342, "telescope", "telescope/glint/0001");
		telescopeGlint82.scaleX = 0.5;
		telescopeGlint82.scaleY = 0.5;

		// telescopeGlint84
		const telescopeGlint84 = this.add.sprite(668.8, 359.7, "telescope", "telescope/glint/0001");
		telescopeGlint84.scaleX = 0.75;
		telescopeGlint84.scaleY = 0.75;

		// telescopeGlint86
		const telescopeGlint86 = this.add.sprite(692.4, 357.4, "telescope", "telescope/glint/0001");
		telescopeGlint86.scaleX = 0.75;
		telescopeGlint86.scaleY = 0.75;

		// telescopeGlint88
		const telescopeGlint88 = this.add.sprite(682.7, 365, "telescope", "telescope/glint/0001");
		telescopeGlint88.scaleX = 0.75;
		telescopeGlint88.scaleY = 0.75;

		// telescopeGlint90
		const telescopeGlint90 = this.add.sprite(646.4, 359.3, "telescope", "telescope/glint/0001");
		telescopeGlint90.scaleX = 0.75;
		telescopeGlint90.scaleY = 0.75;

		// telescopeGlint92
		const telescopeGlint92 = this.add.sprite(608.7, 363.6, "telescope", "telescope/glint/0001");
		telescopeGlint92.scaleX = 0.75;
		telescopeGlint92.scaleY = 0.75;

		// telescopeGlint94
		const telescopeGlint94 = this.add.sprite(588.4, 361.9, "telescope", "telescope/glint/0001");
		telescopeGlint94.scaleX = 0.75;
		telescopeGlint94.scaleY = 0.75;

		// telescopeGlint96
		const telescopeGlint96 = this.add.sprite(724.5, 347.6, "telescope", "telescope/glint/0001");
		telescopeGlint96.scaleX = 0.5;
		telescopeGlint96.scaleY = 0.5;

		// telescopeGlint98
		const telescopeGlint98 = this.add.sprite(745.5, 343.2, "telescope", "telescope/glint/0001");
		telescopeGlint98.scaleX = 0.5;
		telescopeGlint98.scaleY = 0.5;

		// telescopeGlint100
		const telescopeGlint100 = this.add.sprite(752.5, 350.2, "telescope", "telescope/glint/0001");
		telescopeGlint100.scaleX = 0.5;
		telescopeGlint100.scaleY = 0.5;

		// telescopeGlint102
		const telescopeGlint102 = this.add.sprite(843.1, 345.5, "telescope", "telescope/glint/0001");
		telescopeGlint102.scaleX = 0.5;
		telescopeGlint102.scaleY = 0.5;

		// telescopeGlint104
		const telescopeGlint104 = this.add.sprite(824.1, 343.2, "telescope", "telescope/glint/0001");
		telescopeGlint104.scaleX = 0.5;
		telescopeGlint104.scaleY = 0.5;

		// telescopeGlint106
		const telescopeGlint106 = this.add.sprite(801.8, 348.9, "telescope", "telescope/glint/0001");
		telescopeGlint106.scaleX = 0.5;
		telescopeGlint106.scaleY = 0.5;

		// telescopeGlint108
		const telescopeGlint108 = this.add.sprite(739.5, 347.3, "telescope", "telescope/glint/0001");
		telescopeGlint108.scaleX = 0.5;
		telescopeGlint108.scaleY = 0.5;

		// telescopeGlint110
		const telescopeGlint110 = this.add.sprite(730.1, 340.6, "telescope", "telescope/glint/0001");
		telescopeGlint110.scaleX = 0.5;
		telescopeGlint110.scaleY = 0.5;

		// telescopeGlint112
		const telescopeGlint112 = this.add.sprite(750.4, 341, "telescope", "telescope/glint/0001");
		telescopeGlint112.scaleX = 0.5;
		telescopeGlint112.scaleY = 0.5;

		// telescopeGlint114
		const telescopeGlint114 = this.add.sprite(771.7, 341.3, "telescope", "telescope/glint/0001");
		telescopeGlint114.scaleX = 0.5;
		telescopeGlint114.scaleY = 0.5;

		// telescopeGlint116
		const telescopeGlint116 = this.add.sprite(758, 346.1, "telescope", "telescope/glint/0001");
		telescopeGlint116.scaleX = 0.5;
		telescopeGlint116.scaleY = 0.5;

		// telescopeGlint118
		const telescopeGlint118 = this.add.sprite(787.1, 344.6, "telescope", "telescope/glint/0001");
		telescopeGlint118.scaleX = 0.5;
		telescopeGlint118.scaleY = 0.5;

		// telescopeGlint120
		const telescopeGlint120 = this.add.sprite(798.7, 341, "telescope", "telescope/glint/0001");
		telescopeGlint120.scaleX = 0.5;
		telescopeGlint120.scaleY = 0.5;

		// telescopeGlint122
		const telescopeGlint122 = this.add.sprite(816.9, 344.6, "telescope", "telescope/glint/0001");
		telescopeGlint122.scaleX = 0.5;
		telescopeGlint122.scaleY = 0.5;

		// telescopeGlint124
		const telescopeGlint124 = this.add.sprite(635, 361.3, "telescope", "telescope/glint/0001");
		telescopeGlint124.scaleX = 0.75;
		telescopeGlint124.scaleY = 0.75;

		// telescopeGlint126
		const telescopeGlint126 = this.add.sprite(832.7, 341.4, "telescope", "telescope/glint/0001");
		telescopeGlint126.scaleX = 0.5;
		telescopeGlint126.scaleY = 0.5;

		// telescopeGlint128
		const telescopeGlint128 = this.add.sprite(655.6, 354.9, "telescope", "telescope/glint/0001");
		telescopeGlint128.scaleX = 0.75;
		telescopeGlint128.scaleY = 0.75;

		// telescopeGlint130
		const telescopeGlint130 = this.add.sprite(660.8, 365, "telescope", "telescope/glint/0001");
		telescopeGlint130.scaleX = 0.75;
		telescopeGlint130.scaleY = 0.75;

		// telescopeGlint132
		const telescopeGlint132 = this.add.sprite(674.2, 353.5, "telescope", "telescope/glint/0001");
		telescopeGlint132.scaleX = 0.75;
		telescopeGlint132.scaleY = 0.75;

		// telescopeGlint134
		const telescopeGlint134 = this.add.sprite(699.8, 362.2, "telescope", "telescope/glint/0001");
		telescopeGlint134.scaleX = 0.75;
		telescopeGlint134.scaleY = 0.75;

		// telescopeGlint136
		const telescopeGlint136 = this.add.sprite(797, 367.6, "telescope", "telescope/glint/0001");
		telescopeGlint136.scaleX = 0.75;
		telescopeGlint136.scaleY = 0.75;

		// telescopeGlint138
		const telescopeGlint138 = this.add.sprite(715.1, 356.3, "telescope", "telescope/glint/0001");
		telescopeGlint138.scaleX = 0.75;
		telescopeGlint138.scaleY = 0.75;

		// telescopeGlint140
		const telescopeGlint140 = this.add.sprite(583.8, 346.9, "telescope", "telescope/glint/0001");
		telescopeGlint140.scaleX = 0.5;
		telescopeGlint140.scaleY = 0.5;

		// telescopeGlint142
		const telescopeGlint142 = this.add.sprite(603.4, 351.9, "telescope", "telescope/glint/0001");
		telescopeGlint142.scaleX = 0.5;
		telescopeGlint142.scaleY = 0.5;

		// telescopeGlint144
		const telescopeGlint144 = this.add.sprite(577, 354.9, "telescope", "telescope/glint/0001");
		telescopeGlint144.scaleX = 0.5;
		telescopeGlint144.scaleY = 0.5;

		// telescopeGlint146
		const telescopeGlint146 = this.add.sprite(697.3, 347.3, "telescope", "telescope/glint/0001");
		telescopeGlint146.scaleX = 0.5;
		telescopeGlint146.scaleY = 0.5;

		// telescopeGlint148
		const telescopeGlint148 = this.add.sprite(916.3, 354.9, "telescope", "telescope/glint/0001");
		telescopeGlint148.scaleX = 0.5;
		telescopeGlint148.scaleY = 0.5;

		// telescopeGlint150
		const telescopeGlint150 = this.add.sprite(931.9, 360.6, "telescope", "telescope/glint/0001");
		telescopeGlint150.scaleX = 0.5;
		telescopeGlint150.scaleY = 0.5;

		// telescopeGlint152
		const telescopeGlint152 = this.add.sprite(926.9, 348.3, "telescope", "telescope/glint/0001");
		telescopeGlint152.scaleX = 0.5;
		telescopeGlint152.scaleY = 0.5;

		// telescopeGlint154
		const telescopeGlint154 = this.add.sprite(807.4, 361.3, "telescope", "telescope/glint/0001");
		telescopeGlint154.scaleX = 0.75;
		telescopeGlint154.scaleY = 0.75;

		// telescopeGlint156
		const telescopeGlint156 = this.add.sprite(834.2, 357, "telescope", "telescope/glint/0001");
		telescopeGlint156.scaleX = 0.75;
		telescopeGlint156.scaleY = 0.75;

		// telescopeGlint158
		const telescopeGlint158 = this.add.sprite(819.9, 368, "telescope", "telescope/glint/0001");
		telescopeGlint158.scaleX = 0.75;
		telescopeGlint158.scaleY = 0.75;

		// telescopeGlint160
		const telescopeGlint160 = this.add.sprite(848.2, 367.6, "telescope", "telescope/glint/0001");
		telescopeGlint160.scaleX = 0.75;
		telescopeGlint160.scaleY = 0.75;

		// telescopeGlint162
		const telescopeGlint162 = this.add.sprite(868.7, 361.3, "telescope", "telescope/glint/0001");
		telescopeGlint162.scaleX = 0.75;
		telescopeGlint162.scaleY = 0.75;

		// telescopeMover
		const telescopeMover = this.add.sprite(0, 0, "telescope", "telescope/mover/0001");
		telescopeMover.setOrigin(0, 0);

		// telescopeMask
		const telescopeMask = this.add.image(0, 0, "telescope", "telescope/mask");
		telescopeMask.setOrigin(0, 0);

		// telescopeCloseButton
		const telescopeCloseButton = this.add.image(1109, 69, "telescope", "telescope/close");
		telescopeCloseButton.setOrigin(0, 0);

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

		telescopeGlint2.play("telescope_glint_play");
		telescopeGlint4.play("telescope_glint_play");
		telescopeGlint6.play("telescope_glint_play");
		telescopeGlint8.play("telescope_glint_play");
		telescopeGlint10.play("telescope_glint_play");
		telescopeGlint12.play("telescope_glint_play");
		telescopeGlint14.play("telescope_glint_play");
		telescopeGlint16.play("telescope_glint_play");
		telescopeGlint18.play("telescope_glint_play");
		telescopeGlint20.play("telescope_glint_play");
		telescopeGlint22.play("telescope_glint_play");
		telescopeGlint24.play("telescope_glint_play");
		telescopeGlint26.play("telescope_glint_play");
		telescopeGlint28.play("telescope_glint_play");
		telescopeGlint30.play("telescope_glint_play");
		telescopeGlint32.play("telescope_glint_play");
		telescopeGlint34.play("telescope_glint_play");
		telescopeGlint36.play("telescope_glint_play");
		telescopeGlint38.play("telescope_glint_play");
		telescopeGlint40.play("telescope_glint_play");
		telescopeGlint42.play("telescope_glint_play");
		telescopeGlint44.play("telescope_glint_play");
		telescopeGlint46.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint48.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint50.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint52.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint54.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint56.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint58.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint60.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint62.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint64.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint66.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint68.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint70.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint72.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint74.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint76.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint78.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint80.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint82.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint84.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint86.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint88.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint90.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint92.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint94.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint96.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint98.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint100.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint102.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint104.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint106.play({ key: "telescope_glint_play", startFrame: 51 });
		telescopeGlint108.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint110.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint112.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint114.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint116.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint118.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint120.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint122.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint124.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint126.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint128.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint130.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint132.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint134.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint136.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint138.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint140.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint142.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint144.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint146.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint148.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint150.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint152.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint154.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint156.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint158.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint160.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeGlint162.play({ key: "telescope_glint_play", startFrame: 26 });
		telescopeMover.play("telescope_mover_play");

		// Setting all interactives sprites starts here
		telescopeBlocker.setInteractive();
		telescopeCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		telescopeCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_TELESCOPE);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CLOSEUP_TELESCOPE);
	}
}
