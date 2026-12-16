import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_COVE, SCENE_ROOM_COVE, SCENE_ROOM_FOREST, SCENE_CLOSEUP_BINOCULARS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class CoveScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_COVE, "Cove");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "cove",
			paths: ["assets/world/rooms/cove/cove.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "cove_music",
			paths: ["assets/world/rooms/cove/cove_music.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "cove_walking_trigger",
			paths: ["assets/world/rooms/cove/cove_walking_trigger.png"]
		});
	}

	createContent() {
		// cove16
		const cove16 = this.add.image(967, 529.2, "cove", "DefineShape_16");
		cove16.setOrigin(0, 0);

		// coveBackground
		const coveBackground = this.add.image(-7, -14.6, "cove", "DefineSprite_49");
		coveBackground.setOrigin(0, 0);

		// cove51
		const cove51 = this.add.image(1251, 666.4, "cove", "DefineSprite_51");
		cove51.setOrigin(0, 0);
		cove51.setDepth(347644);

		// cove53
		const cove53 = this.add.image(1355.5, 595.8, "cove", "DefineSprite_53");
		cove53.setOrigin(0, 0);
		cove53.setDepth(342728);

		// cove57
		const cove57 = this.add.image(-9.5, 7.5, "cove", "DefineSprite_57");
		cove57.setOrigin(0, 0);
		cove57.setDepth(196109);

		// cove60
		const cove60 = this.add.image(108.5, 286.1, "cove", "DefineSprite_60");
		cove60.setOrigin(0, 0);
		cove60.setDepth(242133);

		// coveWavesBtn
		const coveWavesBtn = this.add.image(1154.9, 350, "cove", "Shape_66");
		coveWavesBtn.setOrigin(0, 0);
		coveWavesBtn.alpha = 0.001;
		coveWavesBtn.setDepth(213661);

		// coveWavesBtnDownOverUp
		const coveWavesBtnDownOverUp = this.add.image(1193.4, 336.5, "cove", "Shape_61");
		coveWavesBtnDownOverUp.setOrigin(0, 0);
		coveWavesBtnDownOverUp.setDepth(213661);

		// coveWavesBtnDownOverUp2
		const coveWavesBtnDownOverUp2 = this.add.image(1307, 390.12, "cove", "Shape_62");
		coveWavesBtnDownOverUp2.setOrigin(0, 0);
		coveWavesBtnDownOverUp2.setDepth(213661);

		// coveWavesBtnDownOverUp3
		const coveWavesBtnDownOverUp3 = this.add.image(1199.3, 419.1, "cove", "Shape_63");
		coveWavesBtnDownOverUp3.setOrigin(0, 0);
		coveWavesBtnDownOverUp3.setDepth(213661);

		// coveWavesBtnDownOverUp4
		const coveWavesBtnDownOverUp4 = this.add.image(1210.4004, 388.941, "cove", "Shape_64");
		coveWavesBtnDownOverUp4.setOrigin(0, 0);
		coveWavesBtnDownOverUp4.setDepth(213661);

		// coveWavesBtnDownOver
		const coveWavesBtnDownOver = this.add.image(1197.3, 360, "cove", "Shape_65");
		coveWavesBtnDownOver.setOrigin(0, 0);
		coveWavesBtnDownOver.visible = false;
		coveWavesBtnDownOver.setDepth(213661);

		// cove70
		const cove70 = this.add.image(1290.8, 478.5, "cove", "DefineSprite_70");
		cove70.setOrigin(0, 0);
		cove70.setDepth(246654);

		// cove72
		const cove72 = this.add.image(1339.1, 352.8, "cove", "DefineSprite_72");
		cove72.setOrigin(0, 0);
		cove72.setDepth(272717);

		// cove74
		const cove74 = this.add.image(1384.8, 352.7, "cove", "DefineSprite_74");
		cove74.setOrigin(0, 0);
		cove74.setDepth(280729);

		// cove76
		const cove76 = this.add.image(1470, 549.6, "cove", "DefineSprite_76");
		cove76.setOrigin(0, 0);
		cove76.setDepth(289748);

		// cove80
		const cove80 = this.add.image(988.5, 250.4, "cove", "DefineSprite_80");
		cove80.setOrigin(0, 0);
		cove80.setDepth(244549);

		// cove82
		const cove82 = this.add.image(402.4, 832.8, "cove", "DefineSprite_82");
		cove82.setOrigin(0, 0);
		cove82.setDepth(443232);

		// coveChairFront83
		const coveChairFront83 = this.add.image(604.9, 248.5, "cove", "Shape_83");
		coveChairFront83.setOrigin(0, 0);
		coveChairFront83.setDepth(142319);

		// coveBinocularsBtn
		const coveBinocularsBtn = this.add.image(579, 229.6, "cove", "Shape_90");
		coveBinocularsBtn.setOrigin(0, 0);
		coveBinocularsBtn.alpha = 0.001;
		coveBinocularsBtn.setDepth(142319);

		// coveBinocularsBtnDownOver
		const coveBinocularsBtnDownOver = this.add.image(577.3, 228.4, "cove", "Shape_89");
		coveBinocularsBtnDownOver.setOrigin(0, 0);
		coveBinocularsBtnDownOver.visible = false;
		coveBinocularsBtnDownOver.setDepth(142319);

		// coveBinocularsBtnDownOverUp
		const coveBinocularsBtnDownOverUp = this.add.image(580.3, 231.4, "cove", "Shape_84");
		coveBinocularsBtnDownOverUp.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp.setDepth(142319);

		// coveBinocularsBtnDownOverUp2
		const coveBinocularsBtnDownOverUp2 = this.add.image(581.8, 232.9, "cove", "Shape_85");
		coveBinocularsBtnDownOverUp2.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp2.setDepth(142319);

		// coveBinocularsBtnDownOverUp3
		const coveBinocularsBtnDownOverUp3 = this.add.image(601.7, 237.8, "cove", "Shape_85");
		coveBinocularsBtnDownOverUp3.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp3.setDepth(142319);

		// coveBinocularsBtnDownOverUp4
		const coveBinocularsBtnDownOverUp4 = this.add.image(602.5, 237.3, "cove", "Shape_86");
		coveBinocularsBtnDownOverUp4.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp4.setDepth(142319);

		// coveBinocularsBtnDownOverUp5
		const coveBinocularsBtnDownOverUp5 = this.add.image(632.1, 237.3, "cove", "DefineSprite_88");
		coveBinocularsBtnDownOverUp5.setOrigin(0, 0);
		coveBinocularsBtnDownOverUp5.setDepth(142319);

		// cove105
		const cove105 = this.add.sprite(344.35, 499.25, "cove", "DefineSprite_105/DefineSprite_105_0001");
		cove105.setOrigin(0, 0);
		cove105.setDepth(299213);

		// coveCoveCatObjBtn
		const coveCoveCatObjBtn = this.add.image(1003.6997, 358.7684, "cove", "Shape_114");
		coveCoveCatObjBtn.setOrigin(0, 0);
		coveCoveCatObjBtn.scaleX = 0.9989;
		coveCoveCatObjBtn.scaleY = 0.9989;
		coveCoveCatObjBtn.angle = -8.7492;
		coveCoveCatObjBtn.alpha = 0.001;
		coveCoveCatObjBtn.setDepth(406543);

		// coveCoveCatObjBtnUp
		const coveCoveCatObjBtnUp = this.add.image(1009.4261, 357.8872, "cove", "Shape_106");
		coveCoveCatObjBtnUp.setOrigin(0, 0);
		coveCoveCatObjBtnUp.scaleX = 0.9989;
		coveCoveCatObjBtnUp.scaleY = 0.9989;
		coveCoveCatObjBtnUp.angle = -8.7492;
		coveCoveCatObjBtnUp.setDepth(406543);

		// coveCoveCatObjBtnDownOver
		const coveCoveCatObjBtnDownOver = this.add.sprite(1009.0462, 355.4189, "cove", "DefineSprite_113/DefineSprite_113_0001");
		coveCoveCatObjBtnDownOver.setOrigin(0, 0);
		coveCoveCatObjBtnDownOver.scaleX = 0.9989;
		coveCoveCatObjBtnDownOver.scaleY = 0.9989;
		coveCoveCatObjBtnDownOver.angle = -8.7492;
		coveCoveCatObjBtnDownOver.visible = false;
		coveCoveCatObjBtnDownOver.setDepth(406543);

		// coveCoveCatObjBtnDownOverUp
		const coveCoveCatObjBtnDownOverUp = this.add.image(1026.1796, 351.1649, "cove", "Shape_107");
		coveCoveCatObjBtnDownOverUp.setOrigin(0, 0);
		coveCoveCatObjBtnDownOverUp.scaleX = 0.9989;
		coveCoveCatObjBtnDownOverUp.scaleY = 0.9989;
		coveCoveCatObjBtnDownOverUp.angle = -8.7492;
		coveCoveCatObjBtnDownOverUp.setDepth(406543);

		// cove117
		const cove117 = this.add.image(1111.3, 674, "cove", "DefineShape_117");
		cove117.setOrigin(0, 0);

		// cove119
		const cove119 = this.add.image(483.4, 640.7, "cove", "Merged_119");
		cove119.setOrigin(0, 0);
		cove119.setDepth(330554);

		// coveForeground
		const coveForeground = this.add.image(483.6, 938, "cove", "DefineSprite_151");
		coveForeground.setOrigin(0, 0);
		coveForeground.setDepth(474501);

		// coveForeground2
		const coveForeground2 = this.add.image(-17, 205, "cove", "coveForeground2Idle0001");
		coveForeground2.setOrigin(0, 0);
		coveForeground2.setDepth(FOREGROUND_DEPTH);

		// coveCoveCatBtn
		const coveCoveCatBtn = this.add.zone(1440.35, 890.5, 125.3, 107.8);
		coveCoveCatBtn.setDepth(FOREGROUND_DEPTH);

		// coveCoveCatBtnUp
		const coveCoveCatBtnUp = this.add.image(1383, 842.2, "cove", "Shape_160");
		coveCoveCatBtnUp.setOrigin(0, 0);
		coveCoveCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// coveCoveCatBtnDownOver
		const coveCoveCatBtnDownOver = this.add.image(1377.7, 837.7, "cove", "Shape_161");
		coveCoveCatBtnDownOver.setOrigin(0, 0);
		coveCoveCatBtnDownOver.visible = false;
		coveCoveCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// coveWalkingTrigger
		const coveWalkingTrigger = this.add.image(760, 480, "cove_walking_trigger");
		coveWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "cove_walking_trigger");

		// coveForestExit
		const coveForestExit = this.add.image(377.7, 280.6, "cove", "DefineSprite_166");
		coveForestExit.setOrigin(0, 0);
		coveForestExit.alpha = 0.001;
		this.triggers.push([coveForestExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_FOREST, 1190, 750);
		}]);

		// coveWavesTrigger
		const coveWavesTrigger = this.add.image(1154.9, 350, "cove", "DefineSprite_168");
		coveWavesTrigger.setOrigin(0, 0);
		coveWavesTrigger.alpha = 0.001;
		this.triggers.push([coveWavesTrigger, () => {
			onGameTrigger(this, "waves");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "cove105Animation",
			"phaserAnimationKey": "cove105AnimationPlay",
			"textureKey": "cove",
			"framePrefix": "DefineSprite_105/DefineSprite_105_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "coveCoveCatObjBtnDownOverAnimation",
			"phaserAnimationKey": "coveCoveCatObjBtnDownOverAnimationPlay",
			"textureKey": "cove",
			"framePrefix": "DefineSprite_113/DefineSprite_113_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		cove105.play("cove105AnimationPlay");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		coveWavesBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coveBinocularsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coveCoveCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		coveCoveCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(coveWavesBtn, "waves_hint", 1323.4, 380.2);

		coveWavesBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1260, 500);
		});

		coveBinocularsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_BINOCULARS);
		});

		coveCoveCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});

		coveCoveCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_COVE);
		});

		coveWavesBtn.on("pointerover", () => {
			coveWavesBtnDownOver.visible = true;
		});

		coveWavesBtn.on("pointerout", () => {
			coveWavesBtnDownOver.visible = false;
		});

		coveBinocularsBtn.on("pointerover", () => {
			coveBinocularsBtnDownOver.visible = true;
		});

		coveBinocularsBtn.on("pointerout", () => {
			coveBinocularsBtnDownOver.visible = false;
		});

		coveCoveCatObjBtn.on("pointerover", () => {
			coveCoveCatObjBtnUp.visible = false;
			coveCoveCatObjBtnDownOver.visible = true;
			coveCoveCatObjBtnDownOver.play("coveCoveCatObjBtnDownOverAnimationPlay");
		});

		coveCoveCatObjBtn.on("pointerout", () => {
			coveCoveCatObjBtnUp.visible = true;
			coveCoveCatObjBtnDownOver.visible = false;
			coveCoveCatObjBtnDownOver.stop();
		});

		coveCoveCatBtn.on("pointerover", () => {
			coveCoveCatBtnUp.visible = false;
			coveCoveCatBtnDownOver.visible = true;
		});

		coveCoveCatBtn.on("pointerout", () => {
			coveCoveCatBtnUp.visible = true;
			coveCoveCatBtnDownOver.visible = false;
		});
		// All interactive events end here

		playMusic(this, "cove_music");

		super.createContent(840, 480);
	}
}
