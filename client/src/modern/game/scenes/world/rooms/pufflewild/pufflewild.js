import { createAnimation } from "../../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKI_VILLAGE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { PUFFLE_WILD_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { walkToPoint } from "../../walkHelper";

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
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflewild",
			paths: ["assets/world/rooms/pufflewild/pufflewild.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pufflewild-hit-triggers",
			paths: ["assets/world/rooms/pufflewild/pufflewild-hit-triggers.json"]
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
		// pufflewildBlock
		const pufflewildBlock = this.add.image(-67, 0, "pufflewild", "DefineSprite_80");
		pufflewildBlock.setOrigin(0, 0);
		pufflewildBlock.visible = false;

		// pufflewildBackground
		const pufflewildBackground = this.add.image(-414, -250.2, "pufflewild", "DefineSprite_150");
		pufflewildBackground.setOrigin(0, 0);

		// pufflewild155
		const pufflewild155 = this.add.image(-19.5, -241.1, "pufflewild", "DefineSprite_155");
		pufflewild155.setOrigin(0, 0);
		pufflewild155.setDepth(161082);

		// pufflewild157
		const pufflewild157 = this.add.image(158.3, -0.9, "pufflewild", "DefineSprite_157");
		pufflewild157.setOrigin(0, 0);
		pufflewild157.setDepth(94180);

		// pufflewild159
		const pufflewild159 = this.add.image(739.8, -80.1, "pufflewild", "DefineSprite_159");
		pufflewild159.setOrigin(0, 0);
		pufflewild159.alpha = 0.738;
		pufflewild159.setDepth(171517);

		// pufflewild164
		const pufflewild164 = this.add.image(1024.9, -246.6, "pufflewild", "DefineSprite_164");
		pufflewild164.setOrigin(0, 0);
		pufflewild164.setDepth(26568);

		// pufflewild166
		const pufflewild166 = this.add.image(828.8, -10.2, "pufflewild", "DefineSprite_166");
		pufflewild166.setOrigin(0, 0);

		// pufflewildFgBushC
		const pufflewildFgBushC = this.add.sprite(443.8, 155.7, "pufflewild", "DefineSprite_169/DefineSprite_169_0001");
		pufflewildFgBushC.setOrigin(0, 0);
		pufflewildFgBushC.setDepth(43262);

		// pufflewildFgBushI
		const pufflewildFgBushI = this.add.sprite(533.1, 147.2, "pufflewild", "DefineSprite_172/DefineSprite_172_0001");
		pufflewildFgBushI.setOrigin(0, 0);
		pufflewildFgBushI.setDepth(61300);

		// pufflewildFgBushB
		const pufflewildFgBushB = this.add.sprite(540.1, 143.5, "pufflewild", "DefineSprite_174/DefineSprite_174_0001");
		pufflewildFgBushB.setOrigin(0, 0);
		pufflewildFgBushB.setDepth(99379);

		// pufflewildFgBushH
		const pufflewildFgBushH = this.add.sprite(631.8, 86.13, "pufflewild", "DefineSprite_177/DefineSprite_177_0001");
		pufflewildFgBushH.setOrigin(0, 0);
		pufflewildFgBushH.scaleY = 0.9901;
		pufflewildFgBushH.setDepth(104384);

		// pufflewild179
		const pufflewild179 = this.add.image(444.9, 225, "pufflewild", "DefineSprite_179");
		pufflewild179.setOrigin(0, 0);
		pufflewild179.setDepth(102259);

		// pufflewild181
		const pufflewild181 = this.add.image(218.6, -83.8, "pufflewild", "DefineSprite_181");
		pufflewild181.setOrigin(0, 0);
		pufflewild181.alpha = 0.641;
		pufflewild181.setDepth(97342);

		// pufflewild184
		const pufflewild184 = this.add.image(267.6, -143.2, "pufflewild", "DefineSprite_184");
		pufflewild184.setOrigin(0, 0);
		pufflewild184.setTint(0xdadada);
		pufflewild184.setDepth(111213);

		// pufflewild187
		const pufflewild187 = this.add.image(239.1, 247.6, "pufflewild", "DefineSprite_187");
		pufflewild187.setOrigin(0, 0);
		pufflewild187.setTint(0xfefefe);
		pufflewild187.setDepth(116212);

		// pufflewildFgBushF
		const pufflewildFgBushF = this.add.sprite(904.1, 190.6, "pufflewild", "DefineSprite_191/DefineSprite_191_0001");
		pufflewildFgBushF.setOrigin(0, 0);
		pufflewildFgBushF.setDepth(71486);

		// pufflewildFgBushD
		const pufflewildFgBushD = this.add.sprite(912.1, 254.5, "pufflewild", "DefineSprite_194/DefineSprite_194_0001");
		pufflewildFgBushD.setOrigin(0, 0);
		pufflewildFgBushD.setDepth(115473);

		// pufflewild196
		const pufflewild196 = this.add.image(938.3, 262.3, "pufflewild", "DefineSprite_196");
		pufflewild196.setOrigin(0, 0);
		pufflewild196.setDepth(164525);

		// pufflewild198
		const pufflewild198 = this.add.image(819.8, 258.2, "pufflewild", "DefineSprite_198");
		pufflewild198.setOrigin(0, 0);
		pufflewild198.setDepth(124426);

		// pufflewildFgBushE
		const pufflewildFgBushE = this.add.sprite(757.7, 131.8, "pufflewild", "DefineSprite_200/DefineSprite_200_0001");
		pufflewildFgBushE.setOrigin(0, 0);
		pufflewildFgBushE.setDepth(107427);

		// pufflewild202
		const pufflewild202 = this.add.image(494.4, 204.3, "pufflewild", "DefineSprite_202");
		pufflewild202.setOrigin(0, 0);
		pufflewild202.setDepth(128380);

		// pufflewild204
		const pufflewild204 = this.add.image(1326.1, 314.5, "pufflewild", "DefineSprite_204");
		pufflewild204.setOrigin(0, 0);
		pufflewild204.setTint(0xd0d0d0);
		pufflewild204.setDepth(190708);

		// pufflewild207
		const pufflewild207 = this.add.image(1344.5, 177, "pufflewild", "DefineSprite_207");
		pufflewild207.setOrigin(0, 0);
		pufflewild207.setTint(0xd0d0d0);
		pufflewild207.setDepth(233781);

		// pufflewild210
		const pufflewild210 = this.add.image(1237.8, 421.5, "pufflewild", "DefineSprite_210");
		pufflewild210.setOrigin(0, 0);
		pufflewild210.setTint(0xeaeaea);
		pufflewild210.setDepth(312669);

		// pufflewild213
		const pufflewild213 = this.add.image(1040.1, 579.4, "pufflewild", "DefineSprite_213");
		pufflewild213.setOrigin(0, 0);
		pufflewild213.setTint(0xf4f4f4);
		pufflewild213.setDepth(286604);

		// pufflewild215
		const pufflewild215 = this.add.image(1165.8, 527.4, "pufflewild", "DefineSprite_215");
		pufflewild215.setOrigin(0, 0);
		pufflewild215.setDepth(337628);

		// pufflewild219
		const pufflewild219 = this.add.image(216.2, 741.8, "pufflewild", "DefineSprite_219");
		pufflewild219.setOrigin(0, 0);
		pufflewild219.setDepth(411178);

		// pufflewild221
		const pufflewild221 = this.add.image(364.4, 749.4, "pufflewild", "DefineSprite_221");
		pufflewild221.setOrigin(0, 0);
		pufflewild221.setTint(0xd0d0d0);
		pufflewild221.setDepth(444241);

		// pufflewild224
		const pufflewild224 = this.add.image(503.5, 606.7, "pufflewild", "DefineSprite_224");
		pufflewild224.setOrigin(0, 0);
		pufflewild224.setDepth(302254);

		// pufflewild226
		const pufflewild226 = this.add.image(-105.4, 350.4, "pufflewild", "DefineSprite_226");
		pufflewild226.setOrigin(0, 0);
		pufflewild226.setTint(0xcecece);
		pufflewild226.setDepth(316060);

		// pufflewild228
		const pufflewild228 = this.add.image(-98.5, 369.5, "pufflewild", "DefineSprite_228");
		pufflewild228.setOrigin(0, 0);
		pufflewild228.setDepth(316060);

		// pufflewild230
		const pufflewild230 = this.add.image(63.9, 514.5, "pufflewild", "DefineSprite_230");
		pufflewild230.setOrigin(0, 0);
		pufflewild230.setDepth(316060);

		// pufflewildSasquatchWatching
		const pufflewildSasquatchWatching = this.add.sprite(833.5, 196.2, "pufflewild", "DefineSprite_257/DefineSprite_257_0001");
		pufflewildSasquatchWatching.setOrigin(0, 0);
		pufflewildSasquatchWatching.visible = false;
		pufflewildSasquatchWatching.setDepth(112428);

		// pufflewildDeerPuffle
		const pufflewildDeerPuffle = this.add.image(508.2, -226.6, "pufflewild", "pufflewild_deer_puffle_idle_0001");
		pufflewildDeerPuffle.setOrigin(0, 0);
		pufflewildDeerPuffle.visible = false;
		pufflewildDeerPuffle.setDepth(248272);

		// pufflewildDeerPuffle2
		const pufflewildDeerPuffle2 = this.add.sprite(523.2, 319.8, "pufflewild", "pufflewild_deer_puffle_2_idle_0001");
		pufflewildDeerPuffle2.setOrigin(0, 0);
		pufflewildDeerPuffle2.visible = false;
		pufflewildDeerPuffle2.setDepth(248272);

		// pufflewildRaccoonPuffle
		const pufflewildRaccoonPuffle = this.add.image(591.9301, -222.5, "pufflewild", "pufflewild_raccoon_puffle_idle_0001");
		pufflewildRaccoonPuffle.setOrigin(0, 0);
		pufflewildRaccoonPuffle.visible = false;
		pufflewildRaccoonPuffle.setDepth(241329);

		// pufflewildRaccoonPuffle2
		const pufflewildRaccoonPuffle2 = this.add.sprite(596.9301, 261.2185, "pufflewild", "pufflewild_raccoon_puffle_2_idle_0001");
		pufflewildRaccoonPuffle2.setOrigin(0, 0);
		pufflewildRaccoonPuffle2.visible = false;
		pufflewildRaccoonPuffle2.setDepth(241329);

		// pufflewildBunnyPuffle
		const pufflewildBunnyPuffle = this.add.image(813.3, -221.7, "pufflewild", "pufflewild_bunny_puffle_idle_0001");
		pufflewildBunnyPuffle.setOrigin(0, 0);
		pufflewildBunnyPuffle.visible = false;
		pufflewildBunnyPuffle.setDepth(250431);

		// pufflewildBunnyPuffle2
		const pufflewildBunnyPuffle2 = this.add.sprite(871.0301, 259.9208, "pufflewild", "pufflewild_bunny_puffle_2_idle_0001");
		pufflewildBunnyPuffle2.setOrigin(0, 0);
		pufflewildBunnyPuffle2.visible = false;
		pufflewildBunnyPuffle2.setDepth(250431);

		// pufflewildUnicornPuffle
		const pufflewildUnicornPuffle = this.add.image(941.6301, -219.5, "pufflewild", "pufflewild_unicorn_puffle_idle_0001");
		pufflewildUnicornPuffle.setOrigin(0, 0);
		pufflewildUnicornPuffle.visible = false;
		pufflewildUnicornPuffle.setDepth(247494);

		// pufflewildUnicornPuffle2
		const pufflewildUnicornPuffle2 = this.add.sprite(947.6301, 320.9888, "pufflewild", "pufflewild_unicorn_puffle_2_idle_0001");
		pufflewildUnicornPuffle2.setOrigin(0, 0);
		pufflewildUnicornPuffle2.visible = false;
		pufflewildUnicornPuffle2.setDepth(247494);

		// pufflewildItems
		const pufflewildItems = this.add.sprite(677.5, -321.9, "pufflewild", "DefineSprite_527/DefineSprite_527_0001");
		pufflewildItems.setOrigin(0, 0);
		pufflewildItems.visible = false;
		pufflewildItems.setDepth(166427);

		// pufflewildItems411
		const pufflewildItems411 = this.add.sprite(720.2972, 282.7, "pufflewild", "DefineSprite_411/DefineSprite_411_0001");
		pufflewildItems411.setOrigin(0, 0);
		pufflewildItems411.visible = false;
		pufflewildItems411.setDepth(166427);

		// pufflewildItems418
		const pufflewildItems418 = this.add.sprite(711.2, 264.6, "pufflewild", "DefineSprite_418/DefineSprite_418_0001");
		pufflewildItems418.setOrigin(0, 0);
		pufflewildItems418.visible = false;
		pufflewildItems418.setDepth(166427);

		// pufflewildItems426
		const pufflewildItems426 = this.add.sprite(714, 279.8, "pufflewild", "DefineSprite_426/DefineSprite_426_0001");
		pufflewildItems426.setOrigin(0, 0);
		pufflewildItems426.visible = false;
		pufflewildItems426.setDepth(166427);

		// pufflewildItems433
		const pufflewildItems433 = this.add.sprite(723.3, 290.6, "pufflewild", "DefineSprite_433/DefineSprite_433_0001");
		pufflewildItems433.setOrigin(0, 0);
		pufflewildItems433.visible = false;
		pufflewildItems433.setDepth(166427);

		// pufflewildItems442
		const pufflewildItems442 = this.add.sprite(725.4001, 289.1671, "pufflewild", "DefineSprite_442/DefineSprite_442_0001");
		pufflewildItems442.setOrigin(0, 0);
		pufflewildItems442.scaleX = 0.6838;
		pufflewildItems442.scaleY = 0.6838;
		pufflewildItems442.visible = false;
		pufflewildItems442.setDepth(166427);

		// pufflewildItems450
		const pufflewildItems450 = this.add.sprite(716.2, 307.5, "pufflewild", "DefineSprite_450/DefineSprite_450_0001");
		pufflewildItems450.setOrigin(0, 0);
		pufflewildItems450.visible = false;
		pufflewildItems450.setDepth(166427);

		// pufflewildItems466
		const pufflewildItems466 = this.add.sprite(684.3, 236.4, "pufflewild", "DefineSprite_466/DefineSprite_466_0001");
		pufflewildItems466.setOrigin(0, 0);
		pufflewildItems466.visible = false;
		pufflewildItems466.setDepth(166427);

		// pufflewildItems477
		const pufflewildItems477 = this.add.sprite(685.5, 280.9, "pufflewild", "DefineSprite_477/DefineSprite_477_0001");
		pufflewildItems477.setOrigin(0, 0);
		pufflewildItems477.visible = false;
		pufflewildItems477.setDepth(166427);

		// pufflewildItems489
		const pufflewildItems489 = this.add.sprite(710.2, 280.5, "pufflewild", "DefineSprite_489/DefineSprite_489_0001");
		pufflewildItems489.setOrigin(0, 0);
		pufflewildItems489.visible = false;
		pufflewildItems489.setDepth(166427);

		// pufflewildItems501
		const pufflewildItems501 = this.add.sprite(677.5012, 301.0926, "pufflewild", "DefineSprite_501/DefineSprite_501_0001");
		pufflewildItems501.setOrigin(0, 0);
		pufflewildItems501.angle = -0.0009;
		pufflewildItems501.visible = false;
		pufflewildItems501.setDepth(166427);

		// pufflewildItems511
		const pufflewildItems511 = this.add.sprite(733.8, 267.8, "pufflewild", "DefineSprite_511/DefineSprite_511_0001");
		pufflewildItems511.setOrigin(0, 0);
		pufflewildItems511.visible = false;
		pufflewildItems511.setDepth(166427);

		// pufflewildItems518
		const pufflewildItems518 = this.add.sprite(709.8, 285.7, "pufflewild", "DefineSprite_518/DefineSprite_518_0001");
		pufflewildItems518.setOrigin(0, 0);
		pufflewildItems518.visible = false;
		pufflewildItems518.setDepth(166427);

		// pufflewildItems526
		const pufflewildItems526 = this.add.sprite(716.4, 262.2, "pufflewild", "DefineSprite_526/DefineSprite_526_0001");
		pufflewildItems526.setOrigin(0, 0);
		pufflewildItems526.visible = false;
		pufflewildItems526.setDepth(166427);

		// pufflewildItems400
		const pufflewildItems400 = this.add.image(718.9, -321.9, "pufflewild", "Shape_400");
		pufflewildItems400.setOrigin(0, 0);
		pufflewildItems400.setDepth(166427);

		// pufflewildSasquatch
		const pufflewildSasquatch = this.add.image(704.3, -219.8, "pufflewild", "pufflewild_sasquatch_idle_0001");
		pufflewildSasquatch.setOrigin(0, 0);
		pufflewildSasquatch.visible = false;
		pufflewildSasquatch.setDepth(179328);

		// pufflewildForeground
		const pufflewildForeground = this.add.image(-414, 66, "pufflewild", "DefineSprite_573");
		pufflewildForeground.setOrigin(0, 0);
		pufflewildForeground.setDepth(900001);

		// pufflewild576
		const pufflewild576 = this.add.image(618.8, 299, "pufflewild", "DefineSprite_576");
		pufflewild576.setOrigin(0, 0);
		pufflewild576.setDepth(221375);

		// pufflewildBottomExit
		const pufflewildBottomExit = this.add.image(466.2255, 850.5453, "pufflewild", "DefineSprite_578");
		pufflewildBottomExit.setOrigin(0, 0);
		pufflewildBottomExit.scaleX = 1.0003;
		pufflewildBottomExit.scaleY = 0.8626;
		pufflewildBottomExit.visible = false;

		// pufflewildNavButton1
		const pufflewildNavButton1 = this.add.image(564.2, 718.2, "pufflewild", "Shape_580");
		pufflewildNavButton1.setOrigin(0, 0);
		pufflewildNavButton1.alpha = 0.001;

		// pufflewild587
		const pufflewild587 = this.add.image(-1.5, -81.5, "pufflewild", "pufflewild_587_idle_0001");
		pufflewild587.setOrigin(0, 0);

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

		pufflewildDeerPuffle2.play("pufflewild_deer_puffle_2_idle_play");
		pufflewildRaccoonPuffle2.play("pufflewild_raccoon_puffle_2_idle_play");
		pufflewildBunnyPuffle2.play("pufflewild_bunny_puffle_2_idle_play");
		pufflewildUnicornPuffle2.play("pufflewild_unicorn_puffle_2_idle_play");
		pufflewildItems411.visible = false;
		pufflewildItems418.visible = false;
		pufflewildItems426.visible = false;
		pufflewildItems433.visible = false;
		pufflewildItems442.visible = false;
		pufflewildItems450.visible = false;
		pufflewildItems466.visible = false;
		pufflewildItems477.visible = false;
		pufflewildItems489.visible = false;
		pufflewildItems501.visible = false;
		pufflewildItems511.visible = false;
		pufflewildItems518.visible = false;
		pufflewildItems526.visible = false;
		pufflewildItems400.visible = true;
		// Creating animations ends here

		// pufflewildWalkingTrigger
		const pufflewildWalkingTrigger = this.physics.add.sprite(760, 480, "pufflewild_walking_trigger");
		pufflewildWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "pufflewild_walking_trigger");
		this.triggers.push([pufflewildWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		// pufflewildBottomExitExit
		const pufflewildBottomExitExit = this.add.image(744, 906, "pufflewild-hit-triggers", "pufflewildBottomExitExit");
		pufflewildBottomExitExit.visible = false;
		this.triggers.push([pufflewildBottomExitExit, () => {
			onJoinRoomTrigger(SCENE_ROOM_SKI_VILLAGE, 700, 440);
		}]);

		// Setting all interactives sprites starts here
		pufflewildNavButton1.setInteractive({ pixelPerfect: true, useHandCursor: false });
		// Setting all interactives sprites ends here

		// All interactive events start here
		pufflewildNavButton1.on("pointerup", () => {
			walkToPoint(this, 790, 872);
		});
		// All interactive events end here

		this.audioManager.play(PUFFLE_WILD_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
