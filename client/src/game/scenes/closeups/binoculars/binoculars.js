import { createAnimation } from "../../../../animations/animations";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { BaseScene } from "../../baseScene";
import { SCENE_CLOSEUP_BINOCULARS } from "../../sceneNames";
import { playRandomBoat } from "./binocularsHelper";

export class BinocularsScene extends BaseScene {
	constructor() {
		super(SCENE_CLOSEUP_BINOCULARS);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "binoculars",
			paths: ["assets/closeups/binoculars/binoculars-pack.json"]
		});
	}

	createContent() {
		// binoculars_blocker
		const binoculars_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		binoculars_blocker.setOrigin(0, 0);

		// binoculars_view
		const binoculars_view = this.add.image(168, 61, "binoculars", "binoculars/view");
		binoculars_view.setOrigin(0, 0);

		// binoculars_boats
		const binoculars_boats = this.add.sprite(-419.5, -9, "binoculars", "binoculars/boats/0001");
		binoculars_boats.setOrigin(0, 0);

		// binoculars_sparkle_1
		const binoculars_sparkle_1 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle1/0001");
		binoculars_sparkle_1.setOrigin(0, 0);

		// binoculars_sparkle_4
		const binoculars_sparkle_4 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle4/0001");
		binoculars_sparkle_4.setOrigin(0, 0);

		// binoculars_sparkle_7
		const binoculars_sparkle_7 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle7/0001");
		binoculars_sparkle_7.setOrigin(0, 0);

		// binoculars_sparkle_10
		const binoculars_sparkle_10 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle10/0001");
		binoculars_sparkle_10.setOrigin(0, 0);

		// binoculars_sparkle_13
		const binoculars_sparkle_13 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle13/0001");
		binoculars_sparkle_13.setOrigin(0, 0);

		// binoculars_sparkle_16
		const binoculars_sparkle_16 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle16/0001");
		binoculars_sparkle_16.setOrigin(0, 0);

		// binoculars_sparkle_19
		const binoculars_sparkle_19 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle19/0001");
		binoculars_sparkle_19.setOrigin(0, 0);

		// binoculars_sparkle_22
		const binoculars_sparkle_22 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle22/0001");
		binoculars_sparkle_22.setOrigin(0, 0);

		// binoculars_sparkle_25
		const binoculars_sparkle_25 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle25/0001");
		binoculars_sparkle_25.setOrigin(0, 0);

		// binoculars_sparkle_28
		const binoculars_sparkle_28 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle28/0001");
		binoculars_sparkle_28.setOrigin(0, 0);

		// binoculars_sparkle_30
		const binoculars_sparkle_30 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle30/0001");
		binoculars_sparkle_30.setOrigin(0, 0);

		// binoculars_sparkle_32
		const binoculars_sparkle_32 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle32/0001");
		binoculars_sparkle_32.setOrigin(0, 0);

		// binoculars_sparkle_34
		const binoculars_sparkle_34 = this.add.sprite(-15.5, -9, "binoculars", "binoculars/sparkle34/0001");
		binoculars_sparkle_34.setOrigin(0, 0);

		// binoculars_mask
		const binoculars_mask = this.add.image(0, 0, "binoculars", "binoculars/mask");
		binoculars_mask.setOrigin(0, 0);

		// binoculars_close_button
		const binoculars_close_button = this.add.image(1435, 21, "binoculars", "binoculars/close");
		binoculars_close_button.setOrigin(0, 0);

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

		binoculars_sparkle_1.play("binoculars_sparkle_1_play");
		binoculars_sparkle_4.play({ key: "binoculars_sparkle_4_play", startFrame: 40 });
		binoculars_sparkle_7.play({ key: "binoculars_sparkle_7_play", startFrame: 12 });
		binoculars_sparkle_10.play({ key: "binoculars_sparkle_10_play", startFrame: 20 });
		binoculars_sparkle_13.play({ key: "binoculars_sparkle_13_play", startFrame: 30 });
		binoculars_sparkle_16.play({ key: "binoculars_sparkle_16_play", startFrame: 26 });
		binoculars_sparkle_19.play({ key: "binoculars_sparkle_19_play", startFrame: 40 });
		binoculars_sparkle_22.play({ key: "binoculars_sparkle_22_play", startFrame: 12 });
		binoculars_sparkle_25.play({ key: "binoculars_sparkle_25_play", startFrame: 20 });
		binoculars_sparkle_28.play("binoculars_sparkle_28_play");
		binoculars_sparkle_30.play({ key: "binoculars_sparkle_30_play", startFrame: 4 });
		binoculars_sparkle_32.play("binoculars_sparkle_32_play");
		binoculars_sparkle_34.play({ key: "binoculars_sparkle_34_play", startFrame: 16 });

		// Setting all interactives sprites starts here
		binoculars_blocker.setInteractive();
		binoculars_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		binoculars_close_button.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CLOSEUP_BINOCULARS);
		});

		binoculars_boats.on("animationcomplete", () => {
			binoculars_boats.setFrame("binoculars/boats/0001");
		});
		// All interactive events end here

		this.time.addEvent({
			delay: 9000,
			loop: true,
			callback: () => {
				playRandomBoat(binoculars_boats);
			}
		});

		this.sceneManager.sendToTop(SCENE_CLOSEUP_BINOCULARS);
	}
}
