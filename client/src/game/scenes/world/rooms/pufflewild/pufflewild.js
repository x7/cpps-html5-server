import { createAnimation } from "../../../../../animations/animations";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_LODGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PUFFLE_WILD_ROOM_MUSIC } from "../../../../audio/audioConstants";

const ROOM_SOUNDS = [
	"pufflewild_sfx_bush_0.mp3",
	"pufflewild_sfx_bush_1.mp3",
	"pufflewild_sfx_bush_2.mp3",
	"pufflewild_sfx_bush_3.mp3",
	"pufflewild_sfx_bush_4.mp3"
];

export class PuffleWildScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PUFFLE_WILD);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "pufflewild",
			paths: ["assets/world/rooms/pufflewild/pufflewild-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "pufflewild_walking_trigger",
			paths: ["assets/world/rooms/pufflewild/pufflewild_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/pufflewild/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": PUFFLE_WILD_ROOM_MUSIC,
			"paths": ["assets/world/rooms/pufflewild/pufflewild_music.mp3"]
		});
	}

	createContent() {
		// pufflewild_block
		const pufflewild_block = this.add.image(-67, 0, "pufflewild", "DefineSprite_80");
		pufflewild_block.setOrigin(0, 0);
		pufflewild_block.visible = false;

		// pufflewild_background
		const pufflewild_background = this.add.image(-414, -250.2, "pufflewild", "DefineSprite_150");
		pufflewild_background.setOrigin(0, 0);

		// pufflewild_155
		const pufflewild_155 = this.add.image(-19.5, -241.1, "pufflewild", "DefineSprite_155");
		pufflewild_155.setOrigin(0, 0);

		// pufflewild_157
		const pufflewild_157 = this.add.image(158.3, -0.9, "pufflewild", "DefineSprite_157");
		pufflewild_157.setOrigin(0, 0);

		// pufflewild_159
		const pufflewild_159 = this.add.image(739.8, -80.1, "pufflewild", "DefineSprite_159");
		pufflewild_159.setOrigin(0, 0);
		pufflewild_159.alpha = 0.738;

		// pufflewild_164
		const pufflewild_164 = this.add.image(1024.9, -246.6, "pufflewild", "DefineSprite_164");
		pufflewild_164.setOrigin(0, 0);

		// pufflewild_166
		const pufflewild_166 = this.add.image(828.8, -10.2, "pufflewild", "DefineSprite_166");
		pufflewild_166.setOrigin(0, 0);

		// pufflewild_fg_bush_c
		const pufflewild_fg_bush_c = this.add.sprite(443.8, 155.7, "pufflewild", "DefineSprite_169/DefineSprite_169_0001");
		pufflewild_fg_bush_c.setOrigin(0, 0);

		// pufflewild_fg_bush_i
		const pufflewild_fg_bush_i = this.add.sprite(533.1, 147.2, "pufflewild", "DefineSprite_172/DefineSprite_172_0001");
		pufflewild_fg_bush_i.setOrigin(0, 0);

		// pufflewild_fg_bush_b
		const pufflewild_fg_bush_b = this.add.sprite(540.1, 143.5, "pufflewild", "DefineSprite_174/DefineSprite_174_0001");
		pufflewild_fg_bush_b.setOrigin(0, 0);

		// pufflewild_fg_bush_h
		const pufflewild_fg_bush_h = this.add.sprite(631.8, 86.13, "pufflewild", "DefineSprite_177/DefineSprite_177_0001");
		pufflewild_fg_bush_h.setOrigin(0, 0);
		pufflewild_fg_bush_h.scaleY = 0.9901;

		// pufflewild_179
		const pufflewild_179 = this.add.image(444.9, 225, "pufflewild", "DefineSprite_179");
		pufflewild_179.setOrigin(0, 0);

		// pufflewild_181
		const pufflewild_181 = this.add.image(218.6, -83.8, "pufflewild", "DefineSprite_181");
		pufflewild_181.setOrigin(0, 0);
		pufflewild_181.alpha = 0.641;

		// pufflewild_184
		const pufflewild_184 = this.add.image(267.6, -143.2, "pufflewild", "DefineSprite_184");
		pufflewild_184.setOrigin(0, 0);
		pufflewild_184.setTint(0xdadada);

		// pufflewild_187
		const pufflewild_187 = this.add.image(239.1, 247.6, "pufflewild", "DefineSprite_187");
		pufflewild_187.setOrigin(0, 0);
		pufflewild_187.setTint(0xfefefe);

		// pufflewild_fg_bush_f
		const pufflewild_fg_bush_f = this.add.sprite(904.1, 190.6, "pufflewild", "DefineSprite_191/DefineSprite_191_0001");
		pufflewild_fg_bush_f.setOrigin(0, 0);

		// pufflewild_fg_bush_d
		const pufflewild_fg_bush_d = this.add.sprite(912.1, 254.5, "pufflewild", "DefineSprite_194/DefineSprite_194_0001");
		pufflewild_fg_bush_d.setOrigin(0, 0);

		// pufflewild_196
		const pufflewild_196 = this.add.image(938.3, 262.3, "pufflewild", "DefineSprite_196");
		pufflewild_196.setOrigin(0, 0);

		// pufflewild_198
		const pufflewild_198 = this.add.image(819.8, 258.2, "pufflewild", "DefineSprite_198");
		pufflewild_198.setOrigin(0, 0);

		// pufflewild_fg_bush_e
		const pufflewild_fg_bush_e = this.add.sprite(757.7, 131.8, "pufflewild", "DefineSprite_200/DefineSprite_200_0001");
		pufflewild_fg_bush_e.setOrigin(0, 0);

		// pufflewild_202
		const pufflewild_202 = this.add.image(494.4, 204.3, "pufflewild", "DefineSprite_202");
		pufflewild_202.setOrigin(0, 0);

		// pufflewild_204
		const pufflewild_204 = this.add.image(1326.1, 314.5, "pufflewild", "DefineSprite_204");
		pufflewild_204.setOrigin(0, 0);
		pufflewild_204.setTint(0xd0d0d0);

		// pufflewild_207
		const pufflewild_207 = this.add.image(1344.5, 177, "pufflewild", "DefineSprite_207");
		pufflewild_207.setOrigin(0, 0);
		pufflewild_207.setTint(0xd0d0d0);

		// pufflewild_210
		const pufflewild_210 = this.add.image(1237.8, 421.5, "pufflewild", "DefineSprite_210");
		pufflewild_210.setOrigin(0, 0);
		pufflewild_210.setTint(0xeaeaea);

		// pufflewild_213
		const pufflewild_213 = this.add.image(1040.1, 579.4, "pufflewild", "DefineSprite_213");
		pufflewild_213.setOrigin(0, 0);
		pufflewild_213.setTint(0xf4f4f4);

		// pufflewild_215
		const pufflewild_215 = this.add.image(1165.8, 527.4, "pufflewild", "DefineSprite_215");
		pufflewild_215.setOrigin(0, 0);

		// pufflewild_219
		const pufflewild_219 = this.add.image(216.2, 741.8, "pufflewild", "DefineSprite_219");
		pufflewild_219.setOrigin(0, 0);

		// pufflewild_221
		const pufflewild_221 = this.add.image(364.4, 749.4, "pufflewild", "DefineSprite_221");
		pufflewild_221.setOrigin(0, 0);
		pufflewild_221.setTint(0xd0d0d0);

		// pufflewild_224
		const pufflewild_224 = this.add.image(503.5, 606.7, "pufflewild", "DefineSprite_224");
		pufflewild_224.setOrigin(0, 0);

		// pufflewild_226
		const pufflewild_226 = this.add.image(-105.4, 350.4, "pufflewild", "DefineSprite_226");
		pufflewild_226.setOrigin(0, 0);
		pufflewild_226.setTint(0xcecece);

		// pufflewild_228
		const pufflewild_228 = this.add.image(-98.5, 369.5, "pufflewild", "DefineSprite_228");
		pufflewild_228.setOrigin(0, 0);

		// pufflewild_230
		const pufflewild_230 = this.add.image(63.9, 514.5, "pufflewild", "DefineSprite_230");
		pufflewild_230.setOrigin(0, 0);

		// pufflewild_sasquatch_watching
		const pufflewild_sasquatch_watching = this.add.sprite(833.5, 196.2, "pufflewild", "DefineSprite_257/DefineSprite_257_0001");
		pufflewild_sasquatch_watching.setOrigin(0, 0);
		pufflewild_sasquatch_watching.visible = false;

		// pufflewild_deer_puffle
		const pufflewild_deer_puffle = this.add.image(508.2, -226.6, "pufflewild", "pufflewild_deer_puffle_idle_0001");
		pufflewild_deer_puffle.setOrigin(0, 0);
		pufflewild_deer_puffle.visible = false;

		// pufflewild_deer_puffle_2
		const pufflewild_deer_puffle_2 = this.add.sprite(523.2, 319.8, "pufflewild", "pufflewild_deer_puffle_2_idle_0001");
		pufflewild_deer_puffle_2.setOrigin(0, 0);
		pufflewild_deer_puffle_2.visible = false;

		// pufflewild_raccoon_puffle
		const pufflewild_raccoon_puffle = this.add.image(591.9301, -222.5, "pufflewild", "pufflewild_raccoon_puffle_idle_0001");
		pufflewild_raccoon_puffle.setOrigin(0, 0);
		pufflewild_raccoon_puffle.visible = false;

		// pufflewild_raccoon_puffle_2
		const pufflewild_raccoon_puffle_2 = this.add.sprite(596.9301, 261.2185, "pufflewild", "pufflewild_raccoon_puffle_2_idle_0001");
		pufflewild_raccoon_puffle_2.setOrigin(0, 0);
		pufflewild_raccoon_puffle_2.visible = false;

		// pufflewild_bunny_puffle
		const pufflewild_bunny_puffle = this.add.image(813.3, -221.7, "pufflewild", "pufflewild_bunny_puffle_idle_0001");
		pufflewild_bunny_puffle.setOrigin(0, 0);
		pufflewild_bunny_puffle.visible = false;

		// pufflewild_bunny_puffle_2
		const pufflewild_bunny_puffle_2 = this.add.sprite(871.0301, 259.9208, "pufflewild", "pufflewild_bunny_puffle_2_idle_0001");
		pufflewild_bunny_puffle_2.setOrigin(0, 0);
		pufflewild_bunny_puffle_2.visible = false;

		// pufflewild_unicorn_puffle
		const pufflewild_unicorn_puffle = this.add.image(941.6301, -219.5, "pufflewild", "pufflewild_unicorn_puffle_idle_0001");
		pufflewild_unicorn_puffle.setOrigin(0, 0);
		pufflewild_unicorn_puffle.visible = false;

		// pufflewild_unicorn_puffle_2
		const pufflewild_unicorn_puffle_2 = this.add.sprite(947.6301, 320.9888, "pufflewild", "pufflewild_unicorn_puffle_2_idle_0001");
		pufflewild_unicorn_puffle_2.setOrigin(0, 0);
		pufflewild_unicorn_puffle_2.visible = false;

		// pufflewild_items
		const pufflewild_items = this.add.sprite(677.5, -321.9, "pufflewild", "DefineSprite_527/DefineSprite_527_0001");
		pufflewild_items.setOrigin(0, 0);
		pufflewild_items.visible = false;

		// pufflewild_items_411
		const pufflewild_items_411 = this.add.sprite(720.2972, 282.7, "pufflewild", "DefineSprite_411/DefineSprite_411_0001");
		pufflewild_items_411.setOrigin(0, 0);
		pufflewild_items_411.visible = false;

		// pufflewild_items_418
		const pufflewild_items_418 = this.add.sprite(711.2, 264.6, "pufflewild", "DefineSprite_418/DefineSprite_418_0001");
		pufflewild_items_418.setOrigin(0, 0);
		pufflewild_items_418.visible = false;

		// pufflewild_items_426
		const pufflewild_items_426 = this.add.sprite(714, 279.8, "pufflewild", "DefineSprite_426/DefineSprite_426_0001");
		pufflewild_items_426.setOrigin(0, 0);
		pufflewild_items_426.visible = false;

		// pufflewild_items_433
		const pufflewild_items_433 = this.add.sprite(723.3, 290.6, "pufflewild", "DefineSprite_433/DefineSprite_433_0001");
		pufflewild_items_433.setOrigin(0, 0);
		pufflewild_items_433.visible = false;

		// pufflewild_items_442
		const pufflewild_items_442 = this.add.sprite(725.4001, 289.1671, "pufflewild", "DefineSprite_442/DefineSprite_442_0001");
		pufflewild_items_442.setOrigin(0, 0);
		pufflewild_items_442.scaleX = 0.6838;
		pufflewild_items_442.scaleY = 0.6838;
		pufflewild_items_442.visible = false;

		// pufflewild_items_450
		const pufflewild_items_450 = this.add.sprite(716.2, 307.5, "pufflewild", "DefineSprite_450/DefineSprite_450_0001");
		pufflewild_items_450.setOrigin(0, 0);
		pufflewild_items_450.visible = false;

		// pufflewild_items_466
		const pufflewild_items_466 = this.add.sprite(684.3, 236.4, "pufflewild", "DefineSprite_466/DefineSprite_466_0001");
		pufflewild_items_466.setOrigin(0, 0);
		pufflewild_items_466.visible = false;

		// pufflewild_items_477
		const pufflewild_items_477 = this.add.sprite(685.5, 280.9, "pufflewild", "DefineSprite_477/DefineSprite_477_0001");
		pufflewild_items_477.setOrigin(0, 0);
		pufflewild_items_477.visible = false;

		// pufflewild_items_489
		const pufflewild_items_489 = this.add.sprite(710.2, 280.5, "pufflewild", "DefineSprite_489/DefineSprite_489_0001");
		pufflewild_items_489.setOrigin(0, 0);
		pufflewild_items_489.visible = false;

		// pufflewild_items_501
		const pufflewild_items_501 = this.add.sprite(677.5012, 301.0926, "pufflewild", "DefineSprite_501/DefineSprite_501_0001");
		pufflewild_items_501.setOrigin(0, 0);
		pufflewild_items_501.angle = -0.0009;
		pufflewild_items_501.visible = false;

		// pufflewild_items_511
		const pufflewild_items_511 = this.add.sprite(733.8, 267.8, "pufflewild", "DefineSprite_511/DefineSprite_511_0001");
		pufflewild_items_511.setOrigin(0, 0);
		pufflewild_items_511.visible = false;

		// pufflewild_items_518
		const pufflewild_items_518 = this.add.sprite(709.8, 285.7, "pufflewild", "DefineSprite_518/DefineSprite_518_0001");
		pufflewild_items_518.setOrigin(0, 0);
		pufflewild_items_518.visible = false;

		// pufflewild_items_526
		const pufflewild_items_526 = this.add.sprite(716.4, 262.2, "pufflewild", "DefineSprite_526/DefineSprite_526_0001");
		pufflewild_items_526.setOrigin(0, 0);
		pufflewild_items_526.visible = false;

		// pufflewild_items_400
		const pufflewild_items_400 = this.add.image(718.9, -321.9, "pufflewild", "Shape_400");
		pufflewild_items_400.setOrigin(0, 0);

		// pufflewild_sasquatch
		const pufflewild_sasquatch = this.add.image(704.3, -219.8, "pufflewild", "pufflewild_sasquatch_idle_0001");
		pufflewild_sasquatch.setOrigin(0, 0);
		pufflewild_sasquatch.visible = false;

		// pufflewild_foreground
		const pufflewild_foreground = this.add.image(-414, 66, "pufflewild", "DefineSprite_573");
		pufflewild_foreground.setOrigin(0, 0);

		// pufflewild_576
		const pufflewild_576 = this.add.image(618.8, 299, "pufflewild", "DefineSprite_576");
		pufflewild_576.setOrigin(0, 0);

		// pufflewild_bottom_exit
		const pufflewild_bottom_exit = this.add.image(466.2255, 850.5453, "pufflewild", "DefineSprite_578");
		pufflewild_bottom_exit.setOrigin(0, 0);
		pufflewild_bottom_exit.scaleX = 1.0003;
		pufflewild_bottom_exit.scaleY = 0.8626;
		pufflewild_bottom_exit.visible = false;

		// pufflewild_nav_button1
		const pufflewild_nav_button1 = this.add.image(564.2, 718.2, "pufflewild", "Shape_580");
		pufflewild_nav_button1.setOrigin(0, 0);
		pufflewild_nav_button1.alpha = 0.001;

		// pufflewild_587
		const pufflewild_587 = this.add.image(-1.5, -81.5, "pufflewild", "pufflewild_587_idle_0001");
		pufflewild_587.setOrigin(0, 0);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflewild_deer_puffle_2_idle",
			"phaserAnimationKey": "pufflewild_deer_puffle_2_idle_play",
			"textureKey": "pufflewild",
			"framePrefix": "pufflewild_deer_puffle_2_idle_",
			"frames": Array.from({ length: 113 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflewild_raccoon_puffle_2_idle",
			"phaserAnimationKey": "pufflewild_raccoon_puffle_2_idle_play",
			"textureKey": "pufflewild",
			"framePrefix": "pufflewild_raccoon_puffle_2_idle_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflewild_bunny_puffle_2_idle",
			"phaserAnimationKey": "pufflewild_bunny_puffle_2_idle_play",
			"textureKey": "pufflewild",
			"framePrefix": "pufflewild_bunny_puffle_2_idle_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pufflewild_unicorn_puffle_2_idle",
			"phaserAnimationKey": "pufflewild_unicorn_puffle_2_idle_play",
			"textureKey": "pufflewild",
			"framePrefix": "pufflewild_unicorn_puffle_2_idle_",
			"frames": Array.from({ length: 140 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		pufflewild_deer_puffle_2.play("pufflewild_deer_puffle_2_idle_play");
		pufflewild_raccoon_puffle_2.play("pufflewild_raccoon_puffle_2_idle_play");
		pufflewild_bunny_puffle_2.play("pufflewild_bunny_puffle_2_idle_play");
		pufflewild_unicorn_puffle_2.play("pufflewild_unicorn_puffle_2_idle_play");
		pufflewild_items_411.visible = false;
		pufflewild_items_418.visible = false;
		pufflewild_items_426.visible = false;
		pufflewild_items_433.visible = false;
		pufflewild_items_442.visible = false;
		pufflewild_items_450.visible = false;
		pufflewild_items_466.visible = false;
		pufflewild_items_477.visible = false;
		pufflewild_items_489.visible = false;
		pufflewild_items_501.visible = false;
		pufflewild_items_511.visible = false;
		pufflewild_items_518.visible = false;
		pufflewild_items_526.visible = false;
		pufflewild_items_400.visible = true;
		// Creating animations ends here

		// pufflewild_walking_trigger
		const pufflewild_walking_trigger = this.physics.add.sprite(726.5, 495.5, "pufflewild_walking_trigger");
		pufflewild_walking_trigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 726.5, 495.5, "pufflewild_walking_trigger");
		this.triggers.push([pufflewild_walking_trigger, () => {
			onWalkingTrigger(this);
		}]);

		// pufflewild_bottom_exit_exit
		const pufflewild_bottom_exit_exit = this.physics.add.sprite(466.2255, 850.5453, "pufflewild", "DefineSprite_578");
		pufflewild_bottom_exit_exit.setOrigin(0, 0);
		pufflewild_bottom_exit_exit.alpha = 0.001;
		this.triggers.push([pufflewild_bottom_exit_exit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_LODGE);
		}]);

		// Setting all interactives sprites starts here
		pufflewild_nav_button1.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		this.audioManager.play(PUFFLE_WILD_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
