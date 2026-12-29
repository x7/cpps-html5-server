import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_GAME_DANCE_CONTEST, SCENE_GAME_SOUND_STUDIO, SCENE_INTERFACE_DANCE_MUSIC, SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DANCE_CLUB_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";
import { StageScreen } from "./stageScreen.js";

const ROOM_SOUNDS = [
	"dance_club_sfx_LightOff.mp3",
	"dance_club_sfx_LightOn.mp3",
	"dance_club_sfx_SpeakerClose.mp3",
	"dance_club_sfx_SpeakerOpen.mp3",
	"dance_club_sound_58.mp3"
];

export class DanceclubScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DANCE_CLUB);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dance_club",
			paths: ["assets/world/rooms/danceclub/dance_club.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "danceclub-hit-triggers",
			paths: ["assets/world/rooms/danceclub/danceclub-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "danceclub_walking_trigger",
			"paths": ["assets/world/rooms/danceclub/danceclub_walking_trigger.png"]
		});

		StageScreen.preload(this);

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/danceclub/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": DANCE_CLUB_ROOM_MUSIC,
			"paths": ["assets/world/rooms/danceclub/danceclub_room_music.mp3"]
		});
	}

	createContent() {
		// danceclubBlock
		const danceclubBlock = this.add.image(0, 0, "dance_club", "DefineSprite_46");
		danceclubBlock.setOrigin(0, 0);
		danceclubBlock.visible = false;

		// danceclubLoungeBtn
		const danceclubLoungeBtn = this.add.image(1259.8, 175.4, "dance_club", "Shape_53");
		danceclubLoungeBtn.setOrigin(0, 0);
		danceclubLoungeBtn.alpha = 0.001;

		// danceclubLoungeBtnUp
		const danceclubLoungeBtnUp = this.add.image(1276.3, 213.2, "dance_club", "Shape_47");
		danceclubLoungeBtnUp.setOrigin(0, 0);

		// danceclubLoungeBtnDownOver
		const danceclubLoungeBtnDownOver = this.add.image(1276.3, 213.2, "dance_club", "Shape_51");
		danceclubLoungeBtnDownOver.setOrigin(0, 0);
		danceclubLoungeBtnDownOver.visible = false;

		// danceclubLoungeBtnDownOverUp
		const danceclubLoungeBtnDownOverUp = this.add.image(1331.5, 208.7, "dance_club", "DefineSprite_49");
		danceclubLoungeBtnDownOverUp.setOrigin(0, 0);

		// danceclubLoungeBtnUp2
		const danceclubLoungeBtnUp2 = this.add.image(1276, 213.2, "dance_club", "Shape_50");
		danceclubLoungeBtnUp2.setOrigin(0, 0);

		// danceclubLoungeBtnDownOver2
		const danceclubLoungeBtnDownOver2 = this.add.image(1276, 213.2, "dance_club", "Shape_52");
		danceclubLoungeBtnDownOver2.setOrigin(0, 0);
		danceclubLoungeBtnDownOver2.visible = false;

		// danceclubTownBtn
		const danceclubTownBtn = this.add.image(83.5, 170.9, "dance_club", "Shape_60");
		danceclubTownBtn.setOrigin(0, 0);
		danceclubTownBtn.alpha = 0.001;

		// danceclubTownBtnDownOverUp
		const danceclubTownBtnDownOverUp = this.add.image(107.1, 208.2, "dance_club", "Shape_55");
		danceclubTownBtnDownOverUp.setOrigin(0, 0);

		// danceclubTownBtnUp
		const danceclubTownBtnUp = this.add.image(95.5, 195.7, "dance_club", "DefineSprite_57");
		danceclubTownBtnUp.setOrigin(0, 0);

		// danceclubTownBtnDownOver
		const danceclubTownBtnDownOver = this.add.sprite(63.8551, -98.704, "dance_club", "DefineSprite_59/DefineSprite_59_0001");
		danceclubTownBtnDownOver.setOrigin(0, 0);
		danceclubTownBtnDownOver.scaleX = 0.9996;
		danceclubTownBtnDownOver.visible = false;

		// danceclubBackground71
		const danceclubBackground71 = this.add.sprite(260.5, 487.7, "dance_club", "DefineSprite_71/DefineSprite_71_0001");
		danceclubBackground71.setOrigin(0, 0);

		// danceclubBackground104
		const danceclubBackground104 = this.add.image(-125, -120, "dance_club", "DefineSprite_104");
		danceclubBackground104.setOrigin(0, 0);

		// danceclubBackground109
		const danceclubBackground109 = this.add.sprite(1066.7, 16, "dance_club", "DefineSprite_109/DefineSprite_109_0001");
		danceclubBackground109.setOrigin(0, 0);

		// danceclubBackground118
		const danceclubBackground118 = this.add.sprite(269.8, 21.7, "dance_club", "DefineSprite_118/DefineSprite_118_0001");
		danceclubBackground118.setOrigin(0, 0);

		// danceclub121
		const danceclub121 = this.add.image(109.2, 487.2, "dance_club", "DefineSprite_121");
		danceclub121.setOrigin(0, 0);
		danceclub121.setDepth(288079);

		// danceclub123
		const danceclub123 = this.add.image(1378.9, 617.5, "dance_club", "DefineSprite_123");
		danceclub123.setOrigin(0, 0);
		danceclub123.setDepth(342723);

		// danceclub127
		const danceclub127 = this.add.image(1364.4, 728.4, "dance_club", "DefineSprite_127");
		danceclub127.setOrigin(0, 0);
		danceclub127.setDepth(386714);

		// danceclub129
		const danceclub129 = this.add.image(1300.9, 795.2, "dance_club", "DefineSprite_129");
		danceclub129.setOrigin(0, 0);
		danceclub129.setDepth(402671);

		// danceclub131
		const danceclub131 = this.add.image(1262.6, 792.9, "dance_club", "DefineSprite_131");
		danceclub131.setOrigin(0, 0);
		danceclub131.setDepth(436651);

		// danceclub133
		const danceclub133 = this.add.image(-42.3, 556.8, "dance_club", "DefineSprite_133");
		danceclub133.setOrigin(0, 0);
		danceclub133.setDepth(303058);

		// danceclub135
		const danceclub135 = this.add.image(379.1, 278.4, "dance_club", "DefineSprite_135");
		danceclub135.setOrigin(0, 0);
		danceclub135.setDepth(153207);

		// danceclub1352
		const danceclub1352 = this.add.image(1002.1, 282, "dance_club", "DefineSprite_135");
		danceclub1352.setOrigin(0, 0);
		danceclub1352.scaleX = 1.0042;
		danceclub1352.scaleY = -1.0053;
		danceclub1352.angle = 180;
		danceclub1352.setDepth(154483);

		// danceclubBoilerBtn
		const danceclubBoilerBtn = this.add.image(978.5, 244.6, "dance_club", "Shape_144");
		danceclubBoilerBtn.setOrigin(0, 0);
		danceclubBoilerBtn.alpha = 0.001;
		danceclubBoilerBtn.setDepth(187612);

		// danceclubBoilerBtnDownOverUp
		const danceclubBoilerBtnDownOverUp = this.add.image(976.9, 218.1, "dance_club", "DefineSprite_137");
		danceclubBoilerBtnDownOverUp.setOrigin(0, 0);
		danceclubBoilerBtnDownOverUp.setDepth(187612);

		// danceclubBoilerBtnDownOverUp2
		const danceclubBoilerBtnDownOverUp2 = this.add.sprite(992.4763, 259.7923, "dance_club", "DefineSprite_142/DefineSprite_142_0001");
		danceclubBoilerBtnDownOverUp2.setOrigin(0, 0);
		danceclubBoilerBtnDownOverUp2.setDepth(187612);

		// danceclubBoilerBtnDownOver
		const danceclubBoilerBtnDownOver = this.add.image(912.5, 243.2, "dance_club", "Shape_143");
		danceclubBoilerBtnDownOver.setOrigin(0, 0);
		danceclubBoilerBtnDownOver.setDepth(187612);
		danceclubBoilerBtnDownOver.visible = false;

		// danceclubDanceBtn
		const danceclubDanceBtn = this.add.image(1071.2, 130.1, "dance_club", "Shape_194");
		danceclubDanceBtn.setOrigin(0, 0);
		danceclubDanceBtn.alpha = 0.001;

		// danceclubDanceBtnUp
		const danceclubDanceBtnUp = this.add.image(1112.125, 133.6404, "dance_club", "DefineSprite_174_skewed");
		danceclubDanceBtnUp.setOrigin(0, 0);
		danceclubDanceBtnUp.scaleX = 1.0426;
		danceclubDanceBtnUp.scaleY = 1.0426;

		// danceclubDanceBtnDownOver
		const danceclubDanceBtnDownOver = this.add.image(1121.4, 122.5, "dance_club", "Shape_183");
		danceclubDanceBtnDownOver.setOrigin(0, 0);
		danceclubDanceBtnDownOver.visible = false;

		// danceclubDanceBtnDownOver2
		const danceclubDanceBtnDownOver2 = this.add.image(1108.2095, 126.0178, "dance_club", "DefineSprite_174_skewed");
		danceclubDanceBtnDownOver2.setOrigin(0, 0);
		danceclubDanceBtnDownOver2.scaleX = 1.101;
		danceclubDanceBtnDownOver2.scaleY = 1.101;
		danceclubDanceBtnDownOver2.visible = false;

		// danceclubDanceBtnUp2
		const danceclubDanceBtnUp2 = this.add.image(1073.9, 345.7285, "dance_club", "DefineSprite_182");
		danceclubDanceBtnUp2.setOrigin(0, 0);

		// danceclubDanceBtnDownOver3
		const danceclubDanceBtnDownOver3 = this.add.sprite(1073.9, 320.4263, "dance_club", "DefineSprite_193/DefineSprite_193_0001");
		danceclubDanceBtnDownOver3.setOrigin(0, 0);
		danceclubDanceBtnDownOver3.visible = false;

		// danceclubCorner211
		const danceclubCorner211 = this.add.image(1073.6, -26.3, "dance_club", "DefineSprite_211");
		danceclubCorner211.setOrigin(0, 0);
		danceclubCorner211.setDepth(187612);

		// danceclubCorner214
		const danceclubCorner214 = this.add.sprite(1089.2, 50.9, "dance_club", "DefineSprite_214/DefineSprite_214_0001");
		danceclubCorner214.setOrigin(0, 0);
		danceclubCorner214.setDepth(187612);

		// danceclubPuffle
		const danceclubPuffle = this.add.sprite(1007.6, 123.8, "dance_club", "DefineSprite_244/DefineSprite_244_0001");
		danceclubPuffle.setOrigin(0, 0);
		danceclubPuffle.setDepth(187612);

		// danceclubPuffleBtn
		const danceclubPuffleBtn = this.add.image(1013.7, 187.1, "dance_club", "Shape_245");
		danceclubPuffleBtn.setOrigin(0, 0);
		danceclubPuffleBtn.alpha = 0.001;
		danceclubPuffleBtn.setDepth(187612);

		// danceclub249
		const danceclub249 = this.add.image(1124.1, 443.1, "dance_club", "DefineSprite_249");
		danceclub249.setOrigin(0, 0);
		danceclub249.setDepth(239588);

		// danceclub251
		const danceclub251 = this.add.image(281.5, 241.1, "dance_club", "DefineSprite_251");
		danceclub251.setOrigin(0, 0);
		danceclub251.setDepth(186171);

		// danceclub142
		const danceclub142 = this.add.sprite(390.5237, 282.7923, "dance_club", "DefineSprite_142/DefineSprite_142_0001");
		danceclub142.setOrigin(0, 0);
		danceclub142.scaleX = 1.0022;
		danceclub142.scaleY = -1.0073;
		danceclub142.angle = 180;
		danceclub142.setDepth(186171);

		// danceclub254
		const danceclub254 = this.add.image(235.6, 390, "dance_club", "DefineSprite_254");
		danceclub254.setOrigin(0, 0);
		danceclub254.setDepth(213139);

		// danceclub256
		const danceclub256 = this.add.image(1479.6, 741.4, "dance_club", "DefineSprite_256");
		danceclub256.setOrigin(0, 0);
		danceclub256.setDepth(387752);

		// danceclubDjBtn
		const danceclubDjBtn = this.add.image(512.2, 300.6, "dance_club", "Shape_273");
		danceclubDjBtn.setOrigin(0, 0);
		danceclubDjBtn.alpha = 0.001;
		danceclubDjBtn.setDepth(178346);

		// danceclubDjBtnUp
		const danceclubDjBtnUp = this.add.image(513.6, 300.7, "dance_club", "DefineSprite_265");
		danceclubDjBtnUp.setOrigin(0, 0);
		danceclubDjBtnUp.setDepth(178346);

		// danceclubDjBtnDownOver
		const danceclubDjBtnDownOver = this.add.image(499.3, 291.7, "dance_club", "Shape_266");
		danceclubDjBtnDownOver.setOrigin(0, 0);
		danceclubDjBtnDownOver.visible = false;
		danceclubDjBtnDownOver.setDepth(178346);

		// danceclubDjBtnDownOver2
		const danceclubDjBtnDownOver2 = this.add.image(504.3445, 296.125, "dance_club", "DefineSprite_272");
		danceclubDjBtnDownOver2.setOrigin(0, 0);
		danceclubDjBtnDownOver2.scaleX = 1.05;
		danceclubDjBtnDownOver2.scaleY = 1.05;
		danceclubDjBtnDownOver2.visible = false;
		danceclubDjBtnDownOver2.setDepth(178346);

		// danceclubForeground305
		const danceclubForeground305 = this.add.image(-206.4, 26.1, "dance_club", "DefineSprite_305");
		danceclubForeground305.setOrigin(0, 0);
		danceclubForeground305.setDepth(900001);

		// danceclubTvscreenMc
		const danceclubTvscreenMc = this.add.sprite(441.7, -53, "dance_club", "danceclub_tvscreen_mc_idle_0001");
		danceclubTvscreenMc.setOrigin(0, 0);
		danceclubTvscreenMc.setDepth(900001);
		this.stageScreen = new StageScreen(this);

		// danceclubLounge
		const danceclubLounge = this.add.image(1269.9, 440, "dance_club", "DefineSprite_343");
		danceclubLounge.setOrigin(0, 0);
		danceclubLounge.visible = false;
		danceclubLounge.setDepth(900001);

		// danceclubTown
		const danceclubTown = this.add.image(133.4, 424.4, "dance_club", "DefineSprite_345");
		danceclubTown.setOrigin(0, 0);
		danceclubTown.visible = false;
		danceclubTown.setDepth(900001);

		// danceclubBoiler
		const danceclubBoiler = this.add.image(970, 309.6, "dance_club", "DefineSprite_347");
		danceclubBoiler.setOrigin(0, 0);
		danceclubBoiler.visible = false;
		danceclubBoiler.setDepth(900001);

		// danceclubDancing
		const danceclubDancing = this.add.image(1048.3, 356.5, "dance_club", "DefineSprite_349");
		danceclubDancing.setOrigin(0, 0);
		danceclubDancing.visible = false;
		danceclubDancing.setDepth(900001);

		// danceclubMixmaster
		const danceclubMixmaster = this.add.image(600, 320, "dance_club", "DefineSprite_350");
		danceclubMixmaster.setOrigin(0, 0);
		danceclubMixmaster.visible = false;
		danceclubMixmaster.setDepth(900001);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_town_btn_down_over_animation",
			"phaserAnimationKey": "danceclub_town_btn_down_over_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_59/DefineSprite_59_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_dance_btn_down_over_3_animation",
			"phaserAnimationKey": "danceclub_dance_btn_down_over_3_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_193/DefineSprite_193_",
			"frames": Array.from({ length: 55 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_background_71_animation",
			"phaserAnimationKey": "danceclub_background_71_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_71/DefineSprite_71_",
			"frames": Array.from({ length: 36 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_background_109_animation",
			"phaserAnimationKey": "danceclub_background_109_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_109/DefineSprite_109_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_background_118_animation",
			"phaserAnimationKey": "danceclub_background_118_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_118/DefineSprite_118_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_boiler_btn_down_over_up_2_animation",
			"phaserAnimationKey": "danceclub_boiler_btn_down_over_up_2_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_142/DefineSprite_142_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_corner_214_animation",
			"phaserAnimationKey": "danceclub_corner_214_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_214/DefineSprite_214_",
			"frames": Array.from({ length: 24 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_puffle_animation",
			"phaserAnimationKey": "danceclub_puffle_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_244/DefineSprite_244_",
			"frames": Array.from({ length: 187 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_142_animation",
			"phaserAnimationKey": "danceclub_142_animation_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_142/DefineSprite_142_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_tvscreen_mc_idle",
			"phaserAnimationKey": "danceclub_tvscreen_mc_idle_play",
			"textureKey": "dance_club",
			"framePrefix": "danceclub_tvscreen_mc_idle_",
			"frames": Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceclub_puffle_animation_2",
			"phaserAnimationKey": "danceclub_puffle_animation_2_play",
			"textureKey": "dance_club",
			"framePrefix": "DefineSprite_244/DefineSprite_244_",
			"frames": Array.from({ length: 29 }, (_, i) => String(i + 188).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		danceclubBackground71.play("danceclub_background_71_animation_play");
		danceclubBackground109.play("danceclub_background_109_animation_play");
		danceclubBackground118.play("danceclub_background_118_animation_play");
		danceclubBoilerBtnDownOverUp2.play("danceclub_boiler_btn_down_over_up_2_animation_play");
		danceclubCorner214.play("danceclub_corner_214_animation_play");
		danceclubPuffle.play("danceclub_puffle_animation_play");
		danceclub142.play("danceclub_142_animation_play");
		danceclubTvscreenMc.play("danceclub_tvscreen_mc_idle_play");
		// Creating animations ends here

		// danceclubWalkingTriggerPng
		const danceclubWalkingTriggerPng = this.physics.add.sprite(760, 480, "dance_club", "Trigger_danceclub_walking_trigger");
		danceclubWalkingTriggerPng.alpha = 0.001;
		danceclubWalkingTriggerPng.alphaTopLeft = 0.001;
		danceclubWalkingTriggerPng.alphaTopRight = 0.001;
		danceclubWalkingTriggerPng.alphaBottomLeft = 0.001;
		danceclubWalkingTriggerPng.alphaBottomRight = 0.001;
		danceclubWalkingTriggerPng.body.setSize(1520, 960, true);

		// danceclubTownTriggerPng
		const danceclubTownTriggerPng = this.add.image(203, 494, "danceclub-hit-triggers", "danceclubTownTriggerPng");
		danceclubTownTriggerPng.visible = false;

		// danceclubLoungeTriggerPng
		const danceclubLoungeTriggerPng = this.add.image(1350, 480, "danceclub-hit-triggers", "danceclubLoungeTriggerPng");
		danceclubLoungeTriggerPng.visible = false;

		// danceclubCaveTriggerPng
		const danceclubCaveTriggerPng = this.add.image(1031, 364, "danceclub-hit-triggers", "danceclubCaveTriggerPng");
		danceclubCaveTriggerPng.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "danceclub_walking_trigger", null);

		// danceclubMixmasterGameTrigger
		const danceclubMixmasterGameTrigger = this.add.image(695, 350, "danceclub-hit-triggers", "danceclubMixmasterGameTrigger");
		danceclubMixmasterGameTrigger.visible = false;

		// danceclubDancingGameTrigger
		const danceclubDancingGameTrigger = this.add.image(1136, 423, "danceclub-hit-triggers", "danceclubDancingGameTrigger");
		danceclubDancingGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([danceclubWalkingTriggerPng, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([danceclubTownTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN, 850, 500);
		}]);

		this.triggers.push([danceclubLoungeTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_LOUNGE, 1130, 610);
		}]);

		this.triggers.push([danceclubCaveTriggerPng, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOILER_ROOM, 1120, 640);
		}]);
		this.triggers.push([danceclubMixmasterGameTrigger, () => {
			onGamePromptTrigger(this, "danceclub_mixmaster_game_trigger", "Would you like to play SoundStudio?", SCENE_GAME_SOUND_STUDIO);
		}]);

		this.triggers.push([danceclubDancingGameTrigger, () => {
			onGamePromptTrigger(this, "danceclub_dancing_game_trigger", "Would you like to dance?", SCENE_GAME_DANCE_CONTEST);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		danceclubLoungeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclubTownBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclubBoilerBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclubDanceBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclubPuffleBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		danceclubDjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, danceclubDjBtn, "mixmaster_hint", 696, 390);
		addHint(this, danceclubDanceBtn, "dancing_hint", 1174, 322);

		danceclubLoungeBtn.on("pointerover", () => {
			danceclubLoungeBtnUp.visible = false;
			danceclubLoungeBtnUp2.visible = false;
			danceclubLoungeBtnDownOver.visible = true;
			danceclubLoungeBtnDownOver2.visible = true;
			this.audioManager.play("dance_club_sfx_LightOn");
		});

		danceclubLoungeBtn.on("pointerout", () => {
			danceclubLoungeBtnUp.visible = true;
			danceclubLoungeBtnUp2.visible = true;
			danceclubLoungeBtnDownOver.visible = false;
			danceclubLoungeBtnDownOver2.visible = false;
			this.audioManager.play("dance_club_sfx_LightOff");
		});

		danceclubTownBtn.on("pointerover", () => {
			danceclubTownBtnUp.visible = false;
			danceclubTownBtnDownOver.visible = true;
			danceclubTownBtnDownOver.play("danceclub_town_btn_down_over_animation_play");
			this.audioManager.play("dance_club_sound_58");
		});

		danceclubTownBtn.on("pointerout", () => {
			danceclubTownBtnUp.visible = true;
			danceclubTownBtnDownOver.visible = false;
			danceclubTownBtnDownOver.stop();
		});

		danceclubBoilerBtn.on("pointerover", () => {
			danceclubBoilerBtnDownOver.visible = true;
			this.audioManager.play("dance_club_sfx_SpeakerOpen");
		});

		danceclubBoilerBtn.on("pointerout", () => {
			danceclubBoilerBtnDownOver.visible = false;
			this.audioManager.play("dance_club_sfx_SpeakerClose");
		});

		danceclubDanceBtn.on("pointerover", () => {
			danceclubDanceBtnUp.visible = false;
			danceclubDanceBtnUp2.visible = false;
			danceclubDanceBtnDownOver.visible = true;
			danceclubDanceBtnDownOver2.visible = true;
			danceclubDanceBtnDownOver3.visible = true;
			danceclubDanceBtnDownOver3.play("danceclub_dance_btn_down_over_3_animation_play");
		});

		danceclubDanceBtn.on("pointerout", () => {
			danceclubDanceBtnUp.visible = true;
			danceclubDanceBtnUp2.visible = true;
			danceclubDanceBtnDownOver.visible = false;
			danceclubDanceBtnDownOver2.visible = false;
			danceclubDanceBtnDownOver3.visible = false;
			danceclubDanceBtnDownOver3.stop();
		});

		danceclubDjBtn.on("pointerover", () => {
			danceclubDjBtnUp.visible = false;
			danceclubDjBtnDownOver.visible = true;
			danceclubDjBtnDownOver2.visible = true;
		});

		danceclubDjBtn.on("pointerout", () => {
			danceclubDjBtnUp.visible = true;
			danceclubDjBtnDownOver.visible = false;
			danceclubDjBtnDownOver2.visible = false;
		});

		danceclubPuffleBtn.on("pointerover", () => {
			danceclubPuffle.chain();
			danceclubPuffle.play("danceclub_puffle_animation_2_play");
			danceclubPuffle.chain("danceclub_puffle_animation_play");
		});
		danceclubTownBtn.on("pointerup", () => {
			walkToPoint(this, 220, 490);
		});

		danceclubLoungeBtn.on("pointerup", () => {
			walkToPoint(this, 1350, 510);
		});

		danceclubBoilerBtn.on("pointerup", () => {
			walkToPoint(this, 1010, 380);
		});

		danceclubDanceBtn.on("pointerup", () => {
			walkToPoint(this, 1090, 440);
		});

		danceclubDjBtn.on("pointerup", () => {
			walkToPoint(this, 700, 330);
		});
		// All interactive events end here

		this.audioManager.play(DANCE_CLUB_ROOM_MUSIC);

		super.createContent(this);
		this.sceneManager.launch(SCENE_INTERFACE_DANCE_MUSIC);
	}

	update() {
		super.update();
	}
}
