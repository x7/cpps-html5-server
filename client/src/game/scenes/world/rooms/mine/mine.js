import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_CAVE, SCENE_ROOM_CAVE_MINE, SCENE_ROOM_MINE, SCENE_ROOM_MINE_SHACK } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { onGameTrigger } from "../../triggers/gameTrigger";

const ROOM_SOUNDS = [
	"mine_sfx_LightOff.mp3",
	"mine_sfx_LightOn.mp3",
	"mine_sfx_PhoneRing.mp3",
	"mine_sound_29.mp3"
];

export class MineScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_MINE);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "mine",
			paths: ["assets/world/rooms/mine/mine-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "mine_walking_trigger",
			paths: ["assets/world/rooms/mine/mine_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/mine/" + file]
			});
		}
	}

	createContent() {
		// mine_background_10
		const mine_background_10 = this.add.image(-20, -20, "mine", "DefineSprite_10");
		mine_background_10.setOrigin(0, 0);

		// mine_shack_btn
		const mine_shack_btn = this.add.image(697.4, 110, "mine", "Shape_14");
		mine_shack_btn.setOrigin(0, 0);
		mine_shack_btn.alpha = 0.001;

		// mine_shack_btn_up
		const mine_shack_btn_up = this.add.image(704.5, -231.5, "mine", "DefineSprite_13");
		mine_shack_btn_up.setOrigin(0, 0);

		// mine_shack_btn_down_over
		const mine_shack_btn_down_over = this.add.image(704.5, 108.5, "mine", "DefineSprite_13");
		mine_shack_btn_down_over.setOrigin(0, 0);
		mine_shack_btn_down_over.visible = false;

		// mine_cave_btn
		const mine_cave_btn = this.add.image(44, 121.5, "mine", "Shape_19");
		mine_cave_btn.setOrigin(0, 0);
		mine_cave_btn.alpha = 0.001;

		// mine_cave_btn_up
		const mine_cave_btn_up = this.add.image(-232.2, 147.8, "mine", "DefineSprite_18");
		mine_cave_btn_up.setOrigin(0, 0);

		// mine_cave_btn_down_over
		const mine_cave_btn_down_over = this.add.image(47.8, 147.8, "mine", "DefineSprite_18");
		mine_cave_btn_down_over.setOrigin(0, 0);
		mine_cave_btn_down_over.visible = false;

		// mine_cart_surfer_btn
		const mine_cart_surfer_btn = this.add.image(1016, 28, "mine", "Shape_31");
		mine_cart_surfer_btn.setOrigin(0, 0);
		mine_cart_surfer_btn.alpha = 0.001;

		// mine_cart_surfer_btn_down_over
		const mine_cart_surfer_btn_down_over = this.add.sprite(1180.6328, 205.4668, "mine", "DefineSprite_30/DefineSprite_30_0001");
		mine_cart_surfer_btn_down_over.setOrigin(0, 0);
		mine_cart_surfer_btn_down_over.visible = false;

		// mine_background_34
		const mine_background_34 = this.add.image(548, 27.5, "mine", "DefineSprite_34");
		mine_background_34.setOrigin(0, 0);

		// mine_puffle_rescue_wall
		const mine_puffle_rescue_wall = this.add.sprite(332, -158.5, "mine", "DefineSprite_62/DefineSprite_62_0001");
		mine_puffle_rescue_wall.setOrigin(0, 0);

		// mine_background_70
		const mine_background_70 = this.add.sprite(295.45, 180.2, "mine", "DefineSprite_70/DefineSprite_70_0001");
		mine_background_70.setOrigin(0, 0);

		// mine_puffle_rescue_btn
		const mine_puffle_rescue_btn = this.add.image(335.5, 25, "mine", "Shape_78");
		mine_puffle_rescue_btn.setOrigin(0, 0);
		mine_puffle_rescue_btn.alpha = 0.001;

		// mine_puffle_rescue_btn_up
		const mine_puffle_rescue_btn_up = this.add.image(361.8, 289.1, "mine", "DefineSprite_77");
		mine_puffle_rescue_btn_up.setOrigin(0, 0);

		// mine_puffle_rescue_btn_down_over
		const mine_puffle_rescue_btn_down_over = this.add.image(361.8, 289.1, "mine", "DefineSprite_77");
		mine_puffle_rescue_btn_down_over.setOrigin(0, 0);
		mine_puffle_rescue_btn_down_over.visible = false;

		// mine_rescue_table_81
		const mine_rescue_table_81 = this.add.image(299.7, 380.4, "mine", "DefineSprite_81");
		mine_rescue_table_81.setOrigin(0, 0);

		// mine_85
		const mine_85 = this.add.image(299.7, 408.5, "mine", "DefineSprite_85");
		mine_85.setOrigin(0, 0);

		// mine_87
		const mine_87 = this.add.image(-20, -20, "mine", "DefineSprite_87");
		mine_87.setOrigin(0, 0);

		// mine_90
		const mine_90 = this.add.image(-8, 552, "mine", "DefineSprite_90");
		mine_90.setOrigin(0, 0);

		// mine_92
		const mine_92 = this.add.image(228.5, 763, "mine", "DefineSprite_92");
		mine_92.setOrigin(0, 0);

		// mine_94
		const mine_94 = this.add.image(237.3, 431.2, "mine", "DefineSprite_94");
		mine_94.setOrigin(0, 0);

		// mine_96
		const mine_96 = this.add.image(300.5, 460.7, "mine", "DefineSprite_96");
		mine_96.setOrigin(0, 0);

		// mine_98
		const mine_98 = this.add.image(368.7, 521.4, "mine", "DefineSprite_98");
		mine_98.setOrigin(0, 0);

		// mine_100
		const mine_100 = this.add.image(413.8, 560.1, "mine", "DefineSprite_100");
		mine_100.setOrigin(0, 0);

		// mine_102
		const mine_102 = this.add.image(400.8, 781, "mine", "DefineSprite_102");
		mine_102.setOrigin(0, 0);

		// mine_104
		const mine_104 = this.add.image(446.8, 811.6, "mine", "DefineSprite_104");
		mine_104.setOrigin(0, 0);

		// mine_106
		const mine_106 = this.add.image(1058.1, 188.5, "mine", "DefineSprite_106");
		mine_106.setOrigin(0, 0);

		// mine_cart_sign
		const mine_cart_sign = this.add.image(873, -20, "mine", "mine_cart_sign_idle_0001");
		mine_cart_sign.setOrigin(0, 0);

		// mine_exit_cave_mine_126
		const mine_exit_cave_mine_126 = this.add.image(915.1, 337.1, "mine", "DefineSprite_126");
		mine_exit_cave_mine_126.setOrigin(0, 0);

		// mine_cave_mine_btn
		const mine_cave_mine_btn = this.add.image(1009, 554, "mine", "Shape_130");
		mine_cave_mine_btn.setOrigin(0, 0);
		mine_cave_mine_btn.alpha = 0.001;

		// mine_cave_mine_btn_up
		const mine_cave_mine_btn_up = this.add.image(1028.5, 976.6, "mine", "DefineSprite_129");
		mine_cave_mine_btn_up.setOrigin(0, 0);

		// mine_cave_mine_btn_down_over
		const mine_cave_mine_btn_down_over = this.add.image(1028.5, 576.6, "mine", "DefineSprite_129");
		mine_cave_mine_btn_down_over.setOrigin(0, 0);
		mine_cave_mine_btn_down_over.visible = false;

		// mine_134
		const mine_134 = this.add.image(890.7, 787, "mine", "DefineSprite_134");
		mine_134.setOrigin(0, 0);

		// mine_27
		const mine_27 = this.add.image(1074.4, 359.4, "mine", "DefineSprite_27");
		mine_27.setOrigin(0, 0);

		// mine_black_148
		const mine_black_148 = this.add.sprite(333, 369.7432, "mine", "DefineSprite_148/DefineSprite_148_0001");
		mine_black_148.setOrigin(0, 0);

		// mine_foreground_151
		const mine_foreground_151 = this.add.image(-22, -25, "mine", "DefineSprite_151");
		mine_foreground_151.setOrigin(0, 0);

		// mine_cart_btn
		const mine_cart_btn = this.add.image(1120, 360, "mine", "Shape_153");
		mine_cart_btn.setOrigin(0, 0);
		mine_cart_btn.alpha = 0.001;

		// mine_block
		const mine_block = this.add.image(0, 0, "mine", "DefineSprite_156");
		mine_block.setOrigin(0, 0);
		mine_block.visible = false;

		// mine_cave
		const mine_cave = this.add.image(80, 452, "mine", "DefineSprite_158");
		mine_cave.setOrigin(0, 0);
		mine_cave.visible = false;

		// mine_puffle_rescue
		const mine_puffle_rescue = this.add.image(398, 332, "mine", "DefineSprite_160");
		mine_puffle_rescue.setOrigin(0, 0);
		mine_puffle_rescue.visible = false;

		// mine_shack
		const mine_shack = this.add.image(688, 298, "mine", "DefineSprite_162");
		mine_shack.setOrigin(0, 0);
		mine_shack.visible = false;

		// mine_cart_surfer
		const mine_cart_surfer = this.add.image(1184, 420, "mine", "DefineSprite_164");
		mine_cart_surfer.setOrigin(0, 0);
		mine_cart_surfer.visible = false;

		// mine_cave_mine
		const mine_cave_mine = this.add.image(1126, 654, "mine", "DefineSprite_166");
		mine_cave_mine.setOrigin(0, 0);
		mine_cave_mine.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_cart_surfer_btn_down_over_animation",
			"phaserAnimationKey": "mine_cart_surfer_btn_down_over_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_30/DefineSprite_30_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_background_70_animation",
			"phaserAnimationKey": "mine_background_70_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_70/DefineSprite_70_",
			"frames": Array.from({ length: 14 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "mine_black_148_animation",
			"phaserAnimationKey": "mine_black_148_animation_play",
			"textureKey": "mine",
			"framePrefix": "DefineSprite_148/DefineSprite_148_",
			"frames": Array.from({ length: 67 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		mine_background_70.play("mine_background_70_animation_play");
		mine_black_148.play("mine_black_148_animation_play");
		// Creating animations ends here

		// mine_walking_trigger_png
		const mine_walking_trigger_png = this.physics.add.sprite(753, 471, "mine", "Trigger_mine_walking_trigger");
		mine_walking_trigger_png.alpha = 0.001;
		mine_walking_trigger_png.alphaTopLeft = 0.001;
		mine_walking_trigger_png.alphaTopRight = 0.001;
		mine_walking_trigger_png.alphaBottomLeft = 0.001;
		mine_walking_trigger_png.alphaBottomRight = 0.001;
		mine_walking_trigger_png.body.setSize(1520, 960, false);

		// mine_puffle_mine_shack_trigger
		const mine_puffle_mine_shack_trigger = this.physics.add.sprite(841, 256, "mine", "Trigger_mine_puffle_rescue_trigger");
		mine_puffle_mine_shack_trigger.alpha = 0.001;
		mine_puffle_mine_shack_trigger.alphaTopLeft = 0.001;
		mine_puffle_mine_shack_trigger.alphaTopRight = 0.001;
		mine_puffle_mine_shack_trigger.alphaBottomLeft = 0.001;
		mine_puffle_mine_shack_trigger.alphaBottomRight = 0.001;
		mine_puffle_mine_shack_trigger.body.setSize(228, 110, false);

		// mine_underground_pool_room_trigger
		const mine_underground_pool_room_trigger = this.physics.add.sprite(158, 454, "mine", "Trigger_mine_underground_pool_trigger");
		mine_underground_pool_room_trigger.alpha = 0.001;
		mine_underground_pool_room_trigger.alphaTopLeft = 0.001;
		mine_underground_pool_room_trigger.alphaTopRight = 0.001;
		mine_underground_pool_room_trigger.alphaBottomLeft = 0.001;
		mine_underground_pool_room_trigger.alphaBottomRight = 0.001;
		mine_underground_pool_room_trigger.body.setSize(190, 106, false);

		// mine_cavemine_trigger
		const mine_cavemine_trigger = this.physics.add.sprite(1360, 778, "mine", "Trigger_mine_cavemine_trigger");
		mine_cavemine_trigger.alpha = 0.001;
		mine_cavemine_trigger.alphaTopLeft = 0.001;
		mine_cavemine_trigger.alphaTopRight = 0.001;
		mine_cavemine_trigger.alphaBottomLeft = 0.001;
		mine_cavemine_trigger.alphaBottomRight = 0.001;
		mine_cavemine_trigger.body.setSize(266, 170, false);

		this.collisionMap = this.createCollisionMap(this, 753, 471, "mine_walking_trigger");

		// mine_puffle_rescue_game_trigger
		const mine_puffle_rescue_game_trigger = this.add.rectangle(512, 387, 228, 110);
		mine_puffle_rescue_game_trigger.alpha = 0.001;
		mine_puffle_rescue_game_trigger.isFilled = true;
		this.physics.add.existing(mine_puffle_rescue_game_trigger);

		// mine_cart_surfer_game_trigger
		const mine_cart_surfer_game_trigger = this.add.rectangle(1287, 472, 206, 104);
		mine_cart_surfer_game_trigger.alpha = 0.001;
		mine_cart_surfer_game_trigger.isFilled = true;
		this.physics.add.existing(mine_cart_surfer_game_trigger);

		// Setting triggers starts here
		this.triggers.push([mine_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([mine_puffle_mine_shack_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_MINE_SHACK);
		}]);

		this.triggers.push([mine_underground_pool_room_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE);
		}]);

		this.triggers.push([mine_cavemine_trigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE_MINE);
		}]);
		this.triggers.push([mine_puffle_rescue_game_trigger, () => {
			onGameTrigger(this, "mine_puffle_rescue_game_trigger");
		}]);

		this.triggers.push([mine_cart_surfer_game_trigger, () => {
			onGameTrigger(this, "mine_cart_surfer_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		mine_shack_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mine_cave_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mine_cart_surfer_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mine_puffle_rescue_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mine_cave_mine_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mine_cart_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, mine_cart_surfer_btn, "cart_hint", 1240, 264);
		addHint(this, mine_puffle_rescue_btn, "rescue_hint", 458, 136);

		mine_shack_btn.on("pointerover", () => {
			mine_shack_btn_up.visible = false;
			mine_shack_btn_down_over.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mine_shack_btn.on("pointerout", () => {
			mine_shack_btn_up.visible = true;
			mine_shack_btn_down_over.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});

		mine_cave_btn.on("pointerover", () => {
			mine_cave_btn_up.visible = false;
			mine_cave_btn_down_over.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mine_cave_btn.on("pointerout", () => {
			mine_cave_btn_up.visible = true;
			mine_cave_btn_down_over.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});

		mine_cart_surfer_btn.on("pointerover", () => {
			mine_cart_surfer_btn_down_over.visible = true;
			mine_cart_surfer_btn_down_over.play("mine_cart_surfer_btn_down_over_animation_play");
			this.audioManager.play("mine_sound_29");
			// TODO: cartRollOver()
		});

		mine_cart_surfer_btn.on("pointerout", () => {
			mine_cart_surfer_btn_down_over.visible = false;
			mine_cart_surfer_btn_down_over.stop();
			// TODO: cartRollOut()
		});

		mine_puffle_rescue_btn.on("pointerover", () => {
			mine_puffle_rescue_btn_up.visible = false;
			mine_puffle_rescue_btn_down_over.visible = true;
			this.audioManager.play("mine_sfx_PhoneRing");
			mine_puffle_rescue_wall.setFrame("DefineSprite_62/DefineSprite_62_0011");
		});

		mine_puffle_rescue_btn.on("pointerout", () => {
			mine_puffle_rescue_btn_up.visible = true;
			mine_puffle_rescue_btn_down_over.visible = false;
			mine_puffle_rescue_wall.setFrame("DefineSprite_62/DefineSprite_62_0001");
		});

		mine_cave_mine_btn.on("pointerover", () => {
			mine_cave_mine_btn_up.visible = false;
			mine_cave_mine_btn_down_over.visible = true;
			this.audioManager.play("mine_sfx_LightOn");
		});

		mine_cave_mine_btn.on("pointerout", () => {
			mine_cave_mine_btn_up.visible = true;
			mine_cave_mine_btn_down_over.visible = false;
			this.audioManager.play("mine_sfx_LightOff");
		});
		// All interactive events end here


		super.createContent(this);
	}

	update() {
		super.update();
	}
}
