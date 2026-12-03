import { createAnimation } from "../../../../../animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE, SCENE_ROOM_TOWN } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { DANCE_CLUB_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGameTrigger } from "../../triggers/gameTrigger";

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
			type: ASSET_TYPES.PACK,
			name: "dance_club",
			paths: ["assets/world/rooms/danceclub/dance_club-pack.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "danceclub_walking_trigger",
			"paths": ["assets/world/rooms/danceclub/danceclub_walking_trigger.png"]
		});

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
		// danceclub_block
		const danceclub_block = this.add.image(0, 0, "dance_club", "DefineSprite_46");
		danceclub_block.setOrigin(0, 0);
		danceclub_block.visible = false;

		// danceclub_lounge_btn
		const danceclub_lounge_btn = this.add.image(1259.8, 175.4, "dance_club", "Shape_53");
		danceclub_lounge_btn.setOrigin(0, 0);
		danceclub_lounge_btn.alpha = 0.001;

		// danceclub_lounge_btn_up
		const danceclub_lounge_btn_up = this.add.image(1276.3, 213.2, "dance_club", "Shape_47");
		danceclub_lounge_btn_up.setOrigin(0, 0);

		// danceclub_lounge_btn_down_over
		const danceclub_lounge_btn_down_over = this.add.image(1276.3, 213.2, "dance_club", "Shape_51");
		danceclub_lounge_btn_down_over.setOrigin(0, 0);
		danceclub_lounge_btn_down_over.visible = false;

		// danceclub_lounge_btn_down_over_up
		const danceclub_lounge_btn_down_over_up = this.add.image(1331.5, 208.7, "dance_club", "DefineSprite_49");
		danceclub_lounge_btn_down_over_up.setOrigin(0, 0);

		// danceclub_lounge_btn_up_2
		const danceclub_lounge_btn_up_2 = this.add.image(1276, 213.2, "dance_club", "Shape_50");
		danceclub_lounge_btn_up_2.setOrigin(0, 0);

		// danceclub_lounge_btn_down_over_2
		const danceclub_lounge_btn_down_over_2 = this.add.image(1276, 213.2, "dance_club", "Shape_52");
		danceclub_lounge_btn_down_over_2.setOrigin(0, 0);
		danceclub_lounge_btn_down_over_2.visible = false;

		// danceclub_town_btn
		const danceclub_town_btn = this.add.image(83.5, 170.9, "dance_club", "Shape_60");
		danceclub_town_btn.setOrigin(0, 0);
		danceclub_town_btn.alpha = 0.001;

		// danceclub_town_btn_down_over_up
		const danceclub_town_btn_down_over_up = this.add.image(107.1, 208.2, "dance_club", "Shape_55");
		danceclub_town_btn_down_over_up.setOrigin(0, 0);

		// danceclub_town_btn_up
		const danceclub_town_btn_up = this.add.image(95.5, 195.7, "dance_club", "DefineSprite_57");
		danceclub_town_btn_up.setOrigin(0, 0);

		// danceclub_town_btn_down_over
		const danceclub_town_btn_down_over = this.add.sprite(63.8551, -98.704, "dance_club", "DefineSprite_59/DefineSprite_59_0001");
		danceclub_town_btn_down_over.setOrigin(0, 0);
		danceclub_town_btn_down_over.scaleX = 0.9996;
		danceclub_town_btn_down_over.visible = false;

		// danceclub_background_71
		const danceclub_background_71 = this.add.sprite(260.5, 487.7, "dance_club", "DefineSprite_71/DefineSprite_71_0001");
		danceclub_background_71.setOrigin(0, 0);

		// danceclub_background_104
		const danceclub_background_104 = this.add.image(-125, -120, "dance_club", "DefineSprite_104");
		danceclub_background_104.setOrigin(0, 0);

		// danceclub_background_109
		const danceclub_background_109 = this.add.sprite(1066.7, 16, "dance_club", "DefineSprite_109/DefineSprite_109_0001");
		danceclub_background_109.setOrigin(0, 0);

		// danceclub_background_118
		const danceclub_background_118 = this.add.sprite(269.8, 21.7, "dance_club", "DefineSprite_118/DefineSprite_118_0001");
		danceclub_background_118.setOrigin(0, 0);

		// danceclub_121
		const danceclub_121 = this.add.image(109.2, 487.2, "dance_club", "DefineSprite_121");
		danceclub_121.setOrigin(0, 0);

		// danceclub_123
		const danceclub_123 = this.add.image(1378.9, 617.5, "dance_club", "DefineSprite_123");
		danceclub_123.setOrigin(0, 0);

		// danceclub_127
		const danceclub_127 = this.add.image(1364.4, 728.4, "dance_club", "DefineSprite_127");
		danceclub_127.setOrigin(0, 0);

		// danceclub_129
		const danceclub_129 = this.add.image(1300.9, 795.2, "dance_club", "DefineSprite_129");
		danceclub_129.setOrigin(0, 0);

		// danceclub_131
		const danceclub_131 = this.add.image(1262.6, 792.9, "dance_club", "DefineSprite_131");
		danceclub_131.setOrigin(0, 0);

		// danceclub_133
		const danceclub_133 = this.add.image(-42.3, 556.8, "dance_club", "DefineSprite_133");
		danceclub_133.setOrigin(0, 0);

		// danceclub_135
		const danceclub_135 = this.add.image(379.1, 278.4, "dance_club", "DefineSprite_135");
		danceclub_135.setOrigin(0, 0);

		// danceclub_135_2
		const danceclub_135_2 = this.add.image(1002.1, 282, "dance_club", "DefineSprite_135");
		danceclub_135_2.setOrigin(0, 0);
		danceclub_135_2.scaleX = 1.0042;
		danceclub_135_2.scaleY = -1.0053;
		danceclub_135_2.angle = 180;

		// danceclub_boiler_btn
		const danceclub_boiler_btn = this.add.image(978.5, 244.6, "dance_club", "Shape_144");
		danceclub_boiler_btn.setOrigin(0, 0);
		danceclub_boiler_btn.alpha = 0.001;

		// danceclub_boiler_btn_down_over_up
		const danceclub_boiler_btn_down_over_up = this.add.image(976.9, 218.1, "dance_club", "DefineSprite_137");
		danceclub_boiler_btn_down_over_up.setOrigin(0, 0);

		// danceclub_boiler_btn_down_over_up_2
		const danceclub_boiler_btn_down_over_up_2 = this.add.sprite(992.4763, 259.7923, "dance_club", "DefineSprite_142/DefineSprite_142_0001");
		danceclub_boiler_btn_down_over_up_2.setOrigin(0, 0);

		// danceclub_boiler_btn_down_over
		const danceclub_boiler_btn_down_over = this.add.image(912.5, 243.2, "dance_club", "Shape_143");
		danceclub_boiler_btn_down_over.setOrigin(0, 0);
		danceclub_boiler_btn_down_over.visible = false;

		// danceclub_dance_btn
		const danceclub_dance_btn = this.add.image(1071.2, 130.1, "dance_club", "Shape_194");
		danceclub_dance_btn.setOrigin(0, 0);
		danceclub_dance_btn.alpha = 0.001;

		// danceclub_dance_btn_up
		const danceclub_dance_btn_up = this.add.sprite(1112.125, 133.6404, "dance_club", "DefineSprite_174/DefineSprite_174_0001");
		danceclub_dance_btn_up.setOrigin(0, 0);
		danceclub_dance_btn_up.scaleX = 1.0426;
		danceclub_dance_btn_up.scaleY = 1.0426;

		// danceclub_dance_btn_down_over
		const danceclub_dance_btn_down_over = this.add.image(1121.4, 122.5, "dance_club", "Shape_183");
		danceclub_dance_btn_down_over.setOrigin(0, 0);
		danceclub_dance_btn_down_over.visible = false;

		// danceclub_dance_btn_down_over_2
		const danceclub_dance_btn_down_over_2 = this.add.sprite(1108.2095, 126.0178, "dance_club", "DefineSprite_174/DefineSprite_174_0001");
		danceclub_dance_btn_down_over_2.setOrigin(0, 0);
		danceclub_dance_btn_down_over_2.scaleX = 1.101;
		danceclub_dance_btn_down_over_2.scaleY = 1.101;
		danceclub_dance_btn_down_over_2.visible = false;

		// danceclub_dance_btn_up_2
		const danceclub_dance_btn_up_2 = this.add.image(1073.9, 345.7285, "dance_club", "DefineSprite_182");
		danceclub_dance_btn_up_2.setOrigin(0, 0);

		// danceclub_dance_btn_down_over_3
		const danceclub_dance_btn_down_over_3 = this.add.image(1073.9, 320.4263, "dance_club", "DefineSprite_193");
		danceclub_dance_btn_down_over_3.setOrigin(0, 0);
		danceclub_dance_btn_down_over_3.visible = false;

		// danceclub_corner_211
		const danceclub_corner_211 = this.add.image(1073.6, -26.3, "dance_club", "DefineSprite_211");
		danceclub_corner_211.setOrigin(0, 0);

		// danceclub_corner_214
		const danceclub_corner_214 = this.add.sprite(1089.2, 50.9, "dance_club", "DefineSprite_214/DefineSprite_214_0001");
		danceclub_corner_214.setOrigin(0, 0);

		// danceclub_puffle
		const danceclub_puffle = this.add.sprite(1007.6, 123.8, "dance_club", "DefineSprite_244/DefineSprite_244_0001");
		danceclub_puffle.setOrigin(0, 0);

		// danceclub_puffle_btn
		const danceclub_puffle_btn = this.add.image(1013.7, 187.1, "dance_club", "Shape_245");
		danceclub_puffle_btn.setOrigin(0, 0);
		danceclub_puffle_btn.alpha = 0.001;

		// danceclub_249
		const danceclub_249 = this.add.image(1124.1, 443.1, "dance_club", "DefineSprite_249");
		danceclub_249.setOrigin(0, 0);

		// danceclub_251
		const danceclub_251 = this.add.image(281.5, 241.1, "dance_club", "DefineSprite_251");
		danceclub_251.setOrigin(0, 0);

		// danceclub_142
		const danceclub_142 = this.add.sprite(390.5237, 282.7923, "dance_club", "DefineSprite_142/DefineSprite_142_0001");
		danceclub_142.setOrigin(0, 0);
		danceclub_142.scaleX = 1.0022;
		danceclub_142.scaleY = -1.0073;
		danceclub_142.angle = 180;

		// danceclub_254
		const danceclub_254 = this.add.image(235.6, 390, "dance_club", "DefineSprite_254");
		danceclub_254.setOrigin(0, 0);

		// danceclub_256
		const danceclub_256 = this.add.image(1479.6, 741.4, "dance_club", "DefineSprite_256");
		danceclub_256.setOrigin(0, 0);

		// danceclub_dj_btn
		const danceclub_dj_btn = this.add.image(512.2, 300.6, "dance_club", "Shape_273");
		danceclub_dj_btn.setOrigin(0, 0);
		danceclub_dj_btn.alpha = 0.001;

		// danceclub_dj_btn_up
		const danceclub_dj_btn_up = this.add.image(513.6, 300.7, "dance_club", "DefineSprite_265");
		danceclub_dj_btn_up.setOrigin(0, 0);

		// danceclub_dj_btn_down_over
		const danceclub_dj_btn_down_over = this.add.image(499.3, 291.7, "dance_club", "Shape_266");
		danceclub_dj_btn_down_over.setOrigin(0, 0);
		danceclub_dj_btn_down_over.visible = false;

		// danceclub_dj_btn_down_over_2
		const danceclub_dj_btn_down_over_2 = this.add.image(504.3445, 296.125, "dance_club", "DefineSprite_272");
		danceclub_dj_btn_down_over_2.setOrigin(0, 0);
		danceclub_dj_btn_down_over_2.scaleX = 1.05;
		danceclub_dj_btn_down_over_2.scaleY = 1.05;
		danceclub_dj_btn_down_over_2.visible = false;

		// danceclub_foreground_305
		const danceclub_foreground_305 = this.add.image(-206.4, 26.1, "dance_club", "DefineSprite_305");
		danceclub_foreground_305.setOrigin(0, 0);

		// danceclub_tvscreen_mc
		const danceclub_tvscreen_mc = this.add.sprite(441.7, -53, "dance_club", "danceclub_tvscreen_mc_idle_0001");
		danceclub_tvscreen_mc.setOrigin(0, 0);

		// danceclub_lounge
		const danceclub_lounge = this.add.image(1269.9, 440, "dance_club", "DefineSprite_343");
		danceclub_lounge.setOrigin(0, 0);
		danceclub_lounge.visible = false;

		// danceclub_town
		const danceclub_town = this.add.image(133.4, 424.4, "dance_club", "DefineSprite_345");
		danceclub_town.setOrigin(0, 0);
		danceclub_town.visible = false;

		// danceclub_boiler
		const danceclub_boiler = this.add.image(970, 309.6, "dance_club", "DefineSprite_347");
		danceclub_boiler.setOrigin(0, 0);
		danceclub_boiler.visible = false;

		// danceclub_dancing
		const danceclub_dancing = this.add.image(1048.3, 356.5, "dance_club", "DefineSprite_349");
		danceclub_dancing.setOrigin(0, 0);
		danceclub_dancing.visible = false;

		// danceclub_mixmaster
		const danceclub_mixmaster = this.add.image(600, 320, "dance_club", "DefineSprite_350");
		danceclub_mixmaster.setOrigin(0, 0);
		danceclub_mixmaster.visible = false;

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

		danceclub_background_71.play("danceclub_background_71_animation_play");
		danceclub_background_109.play("danceclub_background_109_animation_play");
		danceclub_background_118.play("danceclub_background_118_animation_play");
		danceclub_boiler_btn_down_over_up_2.play("danceclub_boiler_btn_down_over_up_2_animation_play");
		danceclub_corner_214.play("danceclub_corner_214_animation_play");
		danceclub_puffle.play("danceclub_puffle_animation_play");
		danceclub_142.play("danceclub_142_animation_play");
		danceclub_tvscreen_mc.play("danceclub_tvscreen_mc_idle_play");
		// Creating animations ends here

		// danceclub_walking_trigger_png
		const danceclub_walking_trigger_png = this.physics.add.sprite(758, 479, "dance_club", "Trigger_danceclub_walking_trigger");
		danceclub_walking_trigger_png.alpha = 0.001;
		danceclub_walking_trigger_png.alphaTopLeft = 0.001;
		danceclub_walking_trigger_png.alphaTopRight = 0.001;
		danceclub_walking_trigger_png.alphaBottomLeft = 0.001;
		danceclub_walking_trigger_png.alphaBottomRight = 0.001;
		danceclub_walking_trigger_png.body.setSize(1520, 960, false);

		// danceclub_town_trigger_png
		const danceclub_town_trigger_png = this.physics.add.sprite(194, 466, "dance_club", "Trigger_danceclub_town_trigger");
		danceclub_town_trigger_png.alpha = 0.001;
		danceclub_town_trigger_png.alphaTopLeft = 0.001;
		danceclub_town_trigger_png.alphaTopRight = 0.001;
		danceclub_town_trigger_png.alphaBottomLeft = 0.001;
		danceclub_town_trigger_png.alphaBottomRight = 0.001;
		danceclub_town_trigger_png.body.setSize(139, 139, false);

		// danceclub_lounge_trigger_png
		const danceclub_lounge_trigger_png = this.physics.add.sprite(1297, 442, "dance_club", "Trigger_danceclub_lounge_trigger");
		danceclub_lounge_trigger_png.alpha = 0.001;
		danceclub_lounge_trigger_png.alphaTopLeft = 0.001;
		danceclub_lounge_trigger_png.alphaTopRight = 0.001;
		danceclub_lounge_trigger_png.alphaBottomLeft = 0.001;
		danceclub_lounge_trigger_png.alphaBottomRight = 0.001;
		danceclub_lounge_trigger_png.body.setSize(160, 80, false);

		// danceclub_cave_trigger_png
		const danceclub_cave_trigger_png = this.physics.add.sprite(993, 365, "dance_club", "Trigger_danceclub_cave_trigger");
		danceclub_cave_trigger_png.scaleX = 0.7990584340272201;
		danceclub_cave_trigger_png.scaleY = 0.9018012689198701;
		danceclub_cave_trigger_png.alpha = 0.001;
		danceclub_cave_trigger_png.alphaTopLeft = 0.001;
		danceclub_cave_trigger_png.alphaTopRight = 0.001;
		danceclub_cave_trigger_png.alphaBottomLeft = 0.001;
		danceclub_cave_trigger_png.alphaBottomRight = 0.001;
		danceclub_cave_trigger_png.body.setSize(120, 109, false);

		this.collisionMap = this.createCollisionMap(this, 758, 479, "danceclub_walking_trigger", null);

		// danceclub_mixmaster_game_trigger
		const danceclub_mixmaster_game_trigger = this.add.rectangle(695, 350, 190, 60);
		danceclub_mixmaster_game_trigger.alpha = 0.001;
		danceclub_mixmaster_game_trigger.isFilled = true;
		this.physics.add.existing(danceclub_mixmaster_game_trigger);

		// danceclub_dancing_game_trigger
		const danceclub_dancing_game_trigger = this.add.rectangle(1135.4, 423.2, 174.3, 133.5);
		danceclub_dancing_game_trigger.alpha = 0.001;
		danceclub_dancing_game_trigger.isFilled = true;
		this.physics.add.existing(danceclub_dancing_game_trigger);

		// Setting triggers starts here
		this.triggers.push([danceclub_walking_trigger_png, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([danceclub_town_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_TOWN);
		}]);

		this.triggers.push([danceclub_lounge_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_LOUNGE);
		}]);

		this.triggers.push([danceclub_cave_trigger_png, () => {
			onJoinRoomTrigger(SCENE_ROOM_BOILER_ROOM);
		}]);
		this.triggers.push([danceclub_mixmaster_game_trigger, () => {
			onGameTrigger(this, "danceclub_mixmaster_game_trigger");
		}]);

		this.triggers.push([danceclub_dancing_game_trigger, () => {
			onGameTrigger(this, "danceclub_dancing_game_trigger");
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		danceclub_lounge_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclub_town_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclub_boiler_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclub_dance_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceclub_puffle_btn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		danceclub_dj_btn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, danceclub_dj_btn, "mixmaster_hint", 696, 390);
		addHint(this, danceclub_dance_btn, "dancing_hint", 1174, 322);

		danceclub_lounge_btn.on("pointerover", () => {
			danceclub_lounge_btn_up.visible = false;
			danceclub_lounge_btn_up_2.visible = false;
			danceclub_lounge_btn_down_over.visible = true;
			danceclub_lounge_btn_down_over_2.visible = true;
			this.audioManager.play("dance_club_sfx_LightOn");
		});

		danceclub_lounge_btn.on("pointerout", () => {
			danceclub_lounge_btn_up.visible = true;
			danceclub_lounge_btn_up_2.visible = true;
			danceclub_lounge_btn_down_over.visible = false;
			danceclub_lounge_btn_down_over_2.visible = false;
			this.audioManager.play("dance_club_sfx_LightOff");
		});

		danceclub_town_btn.on("pointerover", () => {
			danceclub_town_btn_up.visible = false;
			danceclub_town_btn_down_over.visible = true;
			danceclub_town_btn_down_over.play("danceclub_town_btn_down_over_animation_play");
			this.audioManager.play("dance_club_sound_58");
		});

		danceclub_town_btn.on("pointerout", () => {
			danceclub_town_btn_up.visible = true;
			danceclub_town_btn_down_over.visible = false;
			danceclub_town_btn_down_over.stop();
		});

		danceclub_boiler_btn.on("pointerover", () => {
			danceclub_boiler_btn_down_over.visible = true;
			this.audioManager.play("dance_club_sfx_SpeakerOpen");
		});

		danceclub_boiler_btn.on("pointerout", () => {
			danceclub_boiler_btn_down_over.visible = false;
			this.audioManager.play("dance_club_sfx_SpeakerClose");
		});

		danceclub_dance_btn.on("pointerover", () => {
			danceclub_dance_btn_up.visible = false;
			danceclub_dance_btn_up_2.visible = false;
			danceclub_dance_btn_down_over.visible = true;
			danceclub_dance_btn_down_over_2.visible = true;
			danceclub_dance_btn_down_over_2.setFrame("DefineSprite_174/DefineSprite_174_0001");
			danceclub_dance_btn_down_over_3.visible = true;
			// TODO: showDancingHint()
		});

		danceclub_dance_btn.on("pointerout", () => {
			danceclub_dance_btn_up.visible = true;
			danceclub_dance_btn_up_2.visible = true;
			danceclub_dance_btn_down_over.visible = false;
			danceclub_dance_btn_down_over_2.visible = false;
			danceclub_dance_btn_down_over_2.stop();
			danceclub_dance_btn_down_over_3.visible = false;
			// TODO: hideDancingHint()
		});

		danceclub_dj_btn.on("pointerover", () => {
			danceclub_dj_btn_up.visible = false;
			danceclub_dj_btn_down_over.visible = true;
			danceclub_dj_btn_down_over_2.visible = true;
			// TODO: showMixMasterHint()
		});

		danceclub_dj_btn.on("pointerout", () => {
			danceclub_dj_btn_up.visible = true;
			danceclub_dj_btn_down_over.visible = false;
			danceclub_dj_btn_down_over_2.visible = false;
			// TODO: hideMixMasterHint()
		});

		danceclub_puffle_btn.on("pointerover", () => {
			danceclub_puffle.chain();
			danceclub_puffle.play("danceclub_puffle_animation_2_play");
			danceclub_puffle.chain("danceclub_puffle_animation_play");
		});
		// All interactive events end here

		this.audioManager.play(DANCE_CLUB_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
