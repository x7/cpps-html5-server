import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_CLOSEUP_TELESCOPE, SCENE_GAME_JET_PACK_ADVENTURE, SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { BEACON_ROOM_MUSIC } from "../../../../audio/audioConstants";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"beacon_sfx_PlatformClose.mp3",
	"beacon_sfx_PlatformOpen.mp3",
	"beacon_sfx_Telescope.mp3"
];

export class BeaconScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACON);
	}

	init(data) {
		super.init(data);
		this.lightOn = true;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beacon",
			paths: ["assets/world/rooms/beacon/beacon.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beacon-hit-triggers",
			paths: ["assets/world/rooms/beacon/beacon-hit-triggers.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beacon_walking_trigger",
			paths: ["assets/world/rooms/beacon/beacon_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/beacon/" + file]
			});
		}

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.AUDIO,
			"name": BEACON_ROOM_MUSIC,
			"paths": ["assets/world/rooms/beacon/beacon_room_music.mp3"]
		});
	}

	createContent() {
		// beaconWeatherEffects
		const beaconWeatherEffects = this.add.image(-1520, -160, "beacon", "DefineSprite_187");
		beaconWeatherEffects.setOrigin(0, 0);

		// beaconBackground188
		const beaconBackground188 = this.add.image(-22.2, 425.8, "beacon", "Shape_188");
		beaconBackground188.setOrigin(0, 0);

		// beaconBackground193
		const beaconBackground193 = this.add.sprite(32.9, 346.4, "beacon", "DefineSprite_193/DefineSprite_193_0001");
		beaconBackground193.setOrigin(0, 0);

		// beaconBackground220
		const beaconBackground220 = this.add.image(24.4, 268, "beacon", "DefineSprite_220");
		beaconBackground220.setOrigin(0, 0);

		// beaconBackground223
		const beaconBackground223 = this.add.sprite(50.8, 566.7, "beacon", "DefineSprite_223/DefineSprite_223_0001");
		beaconBackground223.setOrigin(0, 0);

		// beaconJetpackBtn
		const beaconJetpackBtn = this.add.image(1184, 526.2, "beacon", "Shape_239");
		beaconJetpackBtn.setOrigin(0, 0);
		beaconJetpackBtn.alpha = 0.001;

		// beaconJetpackBtnUp
		const beaconJetpackBtnUp = this.add.image(1173.2, 503, "beacon", "DefineSprite_229");
		beaconJetpackBtnUp.setOrigin(0, 0);

		// beaconJetpackBtnDownOver
		const beaconJetpackBtnDownOver = this.add.sprite(1173.2, 468.7, "beacon", "DefineSprite_238/DefineSprite_238_0001");
		beaconJetpackBtnDownOver.setOrigin(0, 0);
		beaconJetpackBtnDownOver.visible = false;

		// beaconBackground246
		const beaconBackground246 = this.add.image(161.3, 202.8, "beacon", "DefineSprite_246");
		beaconBackground246.setOrigin(0, 0);

		// beaconTelescopeBtn
		const beaconTelescopeBtn = this.add.image(161.3, 203, "beacon", "Shape_244");
		beaconTelescopeBtn.setOrigin(0, 0);
		beaconTelescopeBtn.alpha = 0.001;

		// beaconLightlarge
		const beaconLightlarge = this.add.sprite(337.3, -29, "beacon", "DefineSprite_337/DefineSprite_337_0001");
		beaconLightlarge.setOrigin(0, 0);
		beaconLightlarge.visible = false;
		beaconLightlarge.setDepth(266354);

		// beaconLightlarge264
		const beaconLightlarge264 = this.add.image(398.1, 176.4, "beacon", "DefineSprite_264");
		beaconLightlarge264.setOrigin(0, 0);
		beaconLightlarge264.setDepth(266354);

		// beaconLightlarge332
		const beaconLightlarge332 = this.add.image(398.1, 176.4, "beacon", "DefineSprite_332");
		beaconLightlarge332.setOrigin(0, 0);
		beaconLightlarge332.visible = false;
		beaconLightlarge332.setDepth(266354);

		// beaconLightlarge305
		const beaconLightlarge305 = this.add.sprite(423.9, 409.2671, "beacon", "DefineSprite_305/DefineSprite_305_0001");
		beaconLightlarge305.setOrigin(0, 0);
		beaconLightlarge305.setDepth(266354);

		// beaconSwitchBtn
		const beaconSwitchBtn = this.add.image(425.3, 428.9, "beacon", "Shape_279");
		beaconSwitchBtn.setOrigin(0, 0);
		beaconSwitchBtn.alpha = 0.001;
		beaconSwitchBtn.setDepth(266354);

		// beaconLightlarge319
		const beaconLightlarge319 = this.add.image(372.9, 165.4, "beacon", "DefineSprite_319");
		beaconLightlarge319.setOrigin(0, 0);
		beaconLightlarge319.setDepth(266354);

		// beaconLightlarge336
		const beaconLightlarge336 = this.add.image(372.9, 165.4, "beacon", "DefineSprite_336");
		beaconLightlarge336.setOrigin(0, 0);
		beaconLightlarge336.visible = false;
		beaconLightlarge336.setDepth(266354);

		// beaconLightlarge321
		const beaconLightlarge321 = this.add.image(337.3, -29, "beacon", "DefineSprite_321");
		beaconLightlarge321.setOrigin(0, 0);
		beaconLightlarge321.setDepth(266354);

		// beacon339
		const beacon339 = this.add.image(106, 497.2, "beacon", "DefineSprite_339");
		beacon339.setOrigin(0, 0);
		beacon339.setDepth(282086);

		// beacon348
		const beacon348 = this.add.image(20.3, 604.5, "beacon", "DefineSprite_348");
		beacon348.setOrigin(0, 0);
		beacon348.setDepth(435020);

		// beaconInterface
		const beaconInterface = this.add.image(239, -81, "beacon", "DefineSprite_350");
		beaconInterface.setOrigin(0, 0);
		beaconInterface.setDepth(900002);

		// beaconTelescope
		const beaconTelescope = this.add.image(213.9, 387.9, "beacon", "DefineSprite_352");
		beaconTelescope.setOrigin(0, 0);
		beaconTelescope.visible = false;

		// beaconLight
		const beaconLight = this.add.image(52.3, 566.9, "beacon", "DefineSprite_354");
		beaconLight.setOrigin(0, 0);
		beaconLight.visible = false;

		// beaconJetpack
		const beaconJetpack = this.add.image(1185.1, 524.8, "beacon", "DefineSprite_356");
		beaconJetpack.setOrigin(0, 0);
		beaconJetpack.visible = false;

		// beaconBlock
		const beaconBlock = this.add.image(0, 0, "beacon", "DefineSprite_359");
		beaconBlock.setOrigin(0, 0);
		beaconBlock.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_jetpack_btn_down_over_animation",
			"phaserAnimationKey": "beacon_jetpack_btn_down_over_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_238/DefineSprite_238_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_lightlarge_305_off_animation",
			"phaserAnimationKey": "beacon_lightlarge_305_off_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_305/DefineSprite_305_",
			"frames": Array.from({ length: 15 }, (_, i) => String(i + 5).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beacon_lightlarge_305_on_animation",
			"phaserAnimationKey": "beacon_lightlarge_305_on_animation_play",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_305/DefineSprite_305_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 20).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		beaconLightlarge264.visible = true;
		beaconLightlarge332.visible = false;
		beaconLightlarge305.visible = true;
		beaconLightlarge319.visible = true;
		beaconLightlarge336.visible = false;
		beaconLightlarge321.visible = true;
		// Creating animations ends here

		// beaconWalkingTrigger
		const beaconWalkingTrigger = this.physics.add.sprite(760, 480, "beacon_walking_trigger");
		beaconWalkingTrigger.alpha = 0.001;
		beaconWalkingTrigger.alphaTopLeft = 0.001;
		beaconWalkingTrigger.alphaTopRight = 0.001;
		beaconWalkingTrigger.alphaBottomLeft = 0.001;
		beaconWalkingTrigger.alphaBottomRight = 0.001;

		// beaconLightHouseTrigger
		const beaconLightHouseTrigger = this.add.image(148, 634, "beacon-hit-triggers", "beaconLightHouseTrigger");
		beaconLightHouseTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "beacon_walking_trigger");

		// beaconJetpackGameTrigger
		const beaconJetpackGameTrigger = this.add.image(1329, 591, "beacon-hit-triggers", "beaconJetpackGameTrigger");
		beaconJetpackGameTrigger.visible = false;

		// Setting triggers starts here
		this.triggers.push([beaconWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		
		this.triggers.push([beaconLightHouseTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_LIGHT_HOUSE, 1360, 730);
		}]);
		this.triggers.push([beaconJetpackGameTrigger, () => {
			onGamePromptTrigger(this, "beacon_jetpack_game_trigger", "Would you like to play\nJet Pack Adventure?", SCENE_GAME_JET_PACK_ADVENTURE);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		beaconJetpackBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beaconTelescopeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beaconSwitchBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, beaconJetpackBtn, "jetpack_hint", 1326.9, 535.7);

		beaconJetpackBtn.on("pointerover", () => {
			beaconJetpackBtnUp.visible = false;
			beaconJetpackBtnDownOver.visible = true;
			beaconJetpackBtnDownOver.play("beacon_jetpack_btn_down_over_animation_play");
			this.audioManager.play("beacon_sfx_PlatformOpen");
		});

		beaconJetpackBtn.on("pointerout", () => {
			beaconJetpackBtnUp.visible = true;
			beaconJetpackBtnDownOver.visible = false;
			beaconJetpackBtnDownOver.stop();
			this.audioManager.play("beacon_sfx_PlatformClose");
		});

		beaconTelescopeBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TELESCOPE);
		});

		beaconSwitchBtn.on("pointerup", () => {
			this.lightOn = !this.lightOn;
			beaconLightlarge264.visible = this.lightOn;
			beaconLightlarge332.visible = !this.lightOn;
			beaconLightlarge319.visible = this.lightOn;
			beaconLightlarge336.visible = !this.lightOn;

			if(this.lightOn) {
				beaconLightlarge305.play("beacon_lightlarge_305_on_animation_play");
				return;
			}

			beaconLightlarge305.play("beacon_lightlarge_305_off_animation_play");
		});
		beaconJetpackBtn.on("pointerup", () => {
			walkToPoint(this, 1300, 620);
		});
		// All interactive events end here

		this.audioManager.play(BEACON_ROOM_MUSIC);

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
