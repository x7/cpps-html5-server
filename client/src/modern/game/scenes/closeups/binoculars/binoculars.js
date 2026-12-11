import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CLOSEUP_BINOCULARS } from "../../sceneNames";
import { playRandomBoat } from "../../../../../shared/game/scenes/closeups/binocularsHelper";

export class BinocularsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_BINOCULARS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "binoculars",
			paths: ["assets/closeups/binoculars/binoculars.json"]
		});
	}

	createContent() {
		// binocularsBlocker
		const binocularsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		binocularsBlocker.setOrigin(0, 0);

		// binocularsView
		const binocularsView = this.add.image(168, 61, "binoculars", "binoculars/view");
		binocularsView.setOrigin(0, 0);

		// binocularsBoats
		const binocularsBoats = this.add.sprite(-419.5, -9, "binoculars", "binoculars/boats/0001");
		binocularsBoats.setOrigin(0, 0);

		// binocularsSparkle1
		const binocularsSparkle1 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle1/0001");
		binocularsSparkle1.setOrigin(0, 0);

		// binocularsSparkle4
		const binocularsSparkle4 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle4/0001");
		binocularsSparkle4.setOrigin(0, 0);

		// binocularsSparkle7
		const binocularsSparkle7 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle7/0001");
		binocularsSparkle7.setOrigin(0, 0);

		// binocularsSparkle10
		const binocularsSparkle10 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle10/0001");
		binocularsSparkle10.setOrigin(0, 0);

		// binocularsSparkle13
		const binocularsSparkle13 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle13/0001");
		binocularsSparkle13.setOrigin(0, 0);

		// binocularsSparkle16
		const binocularsSparkle16 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle16/0001");
		binocularsSparkle16.setOrigin(0, 0);

		// binocularsSparkle19
		const binocularsSparkle19 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle19/0001");
		binocularsSparkle19.setOrigin(0, 0);

		// binocularsSparkle22
		const binocularsSparkle22 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle22/0001");
		binocularsSparkle22.setOrigin(0, 0);

		// binocularsSparkle25
		const binocularsSparkle25 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle25/0001");
		binocularsSparkle25.setOrigin(0, 0);

		// binocularsSparkle28
		const binocularsSparkle28 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle28/0001");
		binocularsSparkle28.setOrigin(0, 0);

		// binocularsSparkle30
		const binocularsSparkle30 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle30/0001");
		binocularsSparkle30.setOrigin(0, 0);

		// binocularsSparkle32
		const binocularsSparkle32 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle32/0001");
		binocularsSparkle32.setOrigin(0, 0);

		// binocularsSparkle34
		const binocularsSparkle34 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle34/0001");
		binocularsSparkle34.setOrigin(0, 0);

		// binocularsMask
		const binocularsMask = this.add.image(0, 0, "binoculars", "binoculars/mask");
		binocularsMask.setOrigin(0, 0);

		// binocularsCloseButton
		const binocularsCloseButton = this.add.image(1435, 21, "binoculars", "binoculars/close");
		binocularsCloseButton.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_boat1",
			"phaserAnimationKey": "binoculars_boat1_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/boats/",
			"frames": Array.from({ length: 81 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_boat2",
			"phaserAnimationKey": "binoculars_boat2_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/boats/",
			"frames": Array.from({ length: 92 }, (_, i) => String(i + 83).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_fish1",
			"phaserAnimationKey": "binoculars_fish1_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/boats/",
			"frames": Array.from({ length: 47 }, (_, i) => String(i + 175).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_1",
			"phaserAnimationKey": "binoculars_sparkle_1_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle1/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_4",
			"phaserAnimationKey": "binoculars_sparkle_4_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle4/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_7",
			"phaserAnimationKey": "binoculars_sparkle_7_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle7/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_10",
			"phaserAnimationKey": "binoculars_sparkle_10_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle10/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_13",
			"phaserAnimationKey": "binoculars_sparkle_13_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle13/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_16",
			"phaserAnimationKey": "binoculars_sparkle_16_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle16/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_19",
			"phaserAnimationKey": "binoculars_sparkle_19_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle19/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_22",
			"phaserAnimationKey": "binoculars_sparkle_22_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle22/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_25",
			"phaserAnimationKey": "binoculars_sparkle_25_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle25/",
			"frames": Array.from({ length: 72 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_28",
			"phaserAnimationKey": "binoculars_sparkle_28_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle28/",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_30",
			"phaserAnimationKey": "binoculars_sparkle_30_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle30/",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_32",
			"phaserAnimationKey": "binoculars_sparkle_32_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle32/",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "binoculars_sparkle_34",
			"phaserAnimationKey": "binoculars_sparkle_34_play",
			"textureKey": "binoculars",
			"framePrefix": "binoculars/sparkle34/",
			"frames": Array.from({ length: 57 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});
		// Creating animations ends here

		binocularsSparkle1.play("binoculars_sparkle_1_play");
		binocularsSparkle4.play({ key: "binoculars_sparkle_4_play", startFrame: 40 });
		binocularsSparkle7.play({ key: "binoculars_sparkle_7_play", startFrame: 12 });
		binocularsSparkle10.play({ key: "binoculars_sparkle_10_play", startFrame: 20 });
		binocularsSparkle13.play({ key: "binoculars_sparkle_13_play", startFrame: 30 });
		binocularsSparkle16.play({ key: "binoculars_sparkle_16_play", startFrame: 26 });
		binocularsSparkle19.play({ key: "binoculars_sparkle_19_play", startFrame: 40 });
		binocularsSparkle22.play({ key: "binoculars_sparkle_22_play", startFrame: 12 });
		binocularsSparkle25.play({ key: "binoculars_sparkle_25_play", startFrame: 20 });
		binocularsSparkle28.play("binoculars_sparkle_28_play");
		binocularsSparkle30.play({ key: "binoculars_sparkle_30_play", startFrame: 4 });
		binocularsSparkle32.play("binoculars_sparkle_32_play");
		binocularsSparkle34.play({ key: "binoculars_sparkle_34_play", startFrame: 16 });

		// Setting all interactives sprites starts here
		binocularsBlocker.setInteractive();
		binocularsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		binocularsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_BINOCULARS);
		});

		binocularsBoats.on("animationcomplete", () => {
			binocularsBoats.setFrame("binoculars/boats/0001");
		});
		// All interactive events end here

		this.time.addEvent({
			delay: 9000,
			loop: true,
			callback: () => {
				playRandomBoat(binocularsBoats);
			}
		});

		this.sceneManager.sendToTop(SCENE_CLOSEUP_BINOCULARS);
	}
}
