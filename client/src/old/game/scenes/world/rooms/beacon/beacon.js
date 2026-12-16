import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_BEACON, SCENE_ROOM_LIGHT_HOUSE, SCENE_CLOSEUP_TELESCOPE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class BeaconScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BEACON, "Beacon");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "beacon",
			paths: ["assets/world/rooms/beacon/beacon.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "beacon_walking_trigger",
			paths: ["assets/world/rooms/beacon/beacon_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "beacon_music",
			paths: ["assets/world/rooms/beacon/beacon_music.mp3"]
		});
	}

	createContent() {
		// beaconBackground12
		const beaconBackground12 = this.add.image(-24.2, -16, "beacon", "DefineSprite_12");
		beaconBackground12.setOrigin(0, 0);

		// beaconFloor
		const beaconFloor = this.add.sprite(32.9, 346.4, "beacon", "DefineSprite_17/DefineSprite_17_0001");
		beaconFloor.setOrigin(0, 0);
		beaconFloor.visible = false;

		// beaconFloorStates
		const beaconFloorStates = this.add.sprite(33, 346, "beacon", "beaconFloorStates0001");
		beaconFloorStates.setOrigin(0, 0);

		// beaconBackground44
		const beaconBackground44 = this.add.image(24.4, 268, "beacon", "DefineSprite_44");
		beaconBackground44.setOrigin(0, 0);

		// beaconStairs
		const beaconStairs = this.add.sprite(50.8, 566.7, "beacon", "DefineSprite_47/DefineSprite_47_0001");
		beaconStairs.setOrigin(0, 0);
		beaconStairs.visible = false;

		// beaconStairsStates
		const beaconStairsStates = this.add.sprite(51, 566, "beacon", "beaconStairsStates0001");
		beaconStairsStates.setOrigin(0, 0);

		// beaconJetpackBtn
		const beaconJetpackBtn = this.add.image(1184, 526.2, "beacon", "Shape_63");
		beaconJetpackBtn.setOrigin(0, 0);
		beaconJetpackBtn.alpha = 0.001;

		// beaconJetpackBtnStates
		const beaconJetpackBtnStates = this.add.sprite(1173, 468, "beacon", "beaconJetpackBtnStates0001");
		beaconJetpackBtnStates.setOrigin(0, 0);

		// beaconTelescope65
		const beaconTelescope65 = this.add.image(162.8, 202.8, "beacon", "Shape_65");
		beaconTelescope65.setOrigin(0, 0);

		// beaconTelescope67
		const beaconTelescope67 = this.add.image(218.0222, 274.4175, "beacon", "DefineSprite_67");
		beaconTelescope67.setOrigin(0, 0);
		beaconTelescope67.scaleX = 0.999;
		beaconTelescope67.scaleY = 0.999;
		beaconTelescope67.angle = -18.782;

		// beaconTelescope672
		const beaconTelescope672 = this.add.image(230.2952, 262.8634, "beacon", "DefineSprite_67");
		beaconTelescope672.setOrigin(0, 0);
		beaconTelescope672.scaleX = 0.9987;
		beaconTelescope672.scaleY = 0.9987;
		beaconTelescope672.angle = -26.5541;

		// beaconTelescope673
		const beaconTelescope673 = this.add.image(247.1124, 257.1524, "beacon", "DefineSprite_67");
		beaconTelescope673.setOrigin(0, 0);
		beaconTelescope673.scaleX = 0.9982;
		beaconTelescope673.scaleY = 0.9982;
		beaconTelescope673.angle = -19.0268;

		// beaconTelescope674
		const beaconTelescope674 = this.add.image(212.6164, 290.7665, "beacon", "DefineSprite_67");
		beaconTelescope674.setOrigin(0, 0);
		beaconTelescope674.scaleX = 0.9978;
		beaconTelescope674.scaleY = 0.9978;
		beaconTelescope674.angle = -16.0235;

		// beaconTelescope675
		const beaconTelescope675 = this.add.image(173, 272.8, "beacon", "DefineSprite_67");
		beaconTelescope675.setOrigin(0, 0);

		// beaconTelescope676
		const beaconTelescope676 = this.add.image(171.0222, 258.1175, "beacon", "DefineSprite_67");
		beaconTelescope676.setOrigin(0, 0);
		beaconTelescope676.scaleX = 0.999;
		beaconTelescope676.scaleY = 0.999;
		beaconTelescope676.angle = -18.782;

		// beaconTelescope677
		const beaconTelescope677 = this.add.image(175.8612, 239.7707, "beacon", "DefineSprite_67");
		beaconTelescope677.setOrigin(0, 0);
		beaconTelescope677.scaleX = 0.9986;
		beaconTelescope677.scaleY = 0.9986;
		beaconTelescope677.angle = -27.3282;

		// beaconTelescope678
		const beaconTelescope678 = this.add.image(184.5447, 224.6088, "beacon", "DefineSprite_67");
		beaconTelescope678.setOrigin(0, 0);
		beaconTelescope678.scaleX = 0.9982;
		beaconTelescope678.scaleY = 0.9982;
		beaconTelescope678.angle = -33.2846;

		// beaconTelescope679
		const beaconTelescope679 = this.add.image(195.0362, 213.3493, "beacon", "DefineSprite_67");
		beaconTelescope679.setOrigin(0, 0);
		beaconTelescope679.scaleX = 0.9982;
		beaconTelescope679.scaleY = 0.9982;
		beaconTelescope679.angle = -33.5689;

		// beaconTelescope6710
		const beaconTelescope6710 = this.add.image(249.3886, 319.9436, "beacon", "DefineSprite_67");
		beaconTelescope6710.setOrigin(0, 0);
		beaconTelescope6710.scaleX = 0.7655;
		beaconTelescope6710.scaleY = 0.7655;
		beaconTelescope6710.angle = -28.1037;

		// beaconTelescope6711
		const beaconTelescope6711 = this.add.image(255.3469, 307.8214, "beacon", "DefineSprite_67");
		beaconTelescope6711.setOrigin(0, 0);
		beaconTelescope6711.scaleX = 0.7658;
		beaconTelescope6711.scaleY = 0.7658;
		beaconTelescope6711.angle = -17.2154;

		// beaconTelescope6712
		const beaconTelescope6712 = this.add.image(267.6838, 302.4123, "beacon", "DefineSprite_67");
		beaconTelescope6712.setOrigin(0, 0);
		beaconTelescope6712.scaleX = 0.7656;
		beaconTelescope6712.scaleY = 0.7656;
		beaconTelescope6712.angle = -12.9749;

		// beaconTelescopeBtn
		const beaconTelescopeBtn = this.add.image(161.3, 203, "beacon", "Shape_68");
		beaconTelescopeBtn.setOrigin(0, 0);
		beaconTelescopeBtn.alpha = 0.001;

		// beaconLightlarge
		const beaconLightlarge = this.add.image(337.3, -64.8, "beacon", "beaconLightlargeIdle0001");
		beaconLightlarge.setOrigin(0, 0);
		beaconLightlarge.visible = false;
		beaconLightlarge.setDepth(266354);

		// beaconLightlarge2
		const beaconLightlarge2 = this.add.sprite(450.858, 421.7, "beacon", "beaconLightlarge2Idle0001");
		beaconLightlarge2.setOrigin(0, 0);
		beaconLightlarge2.visible = false;
		beaconLightlarge2.setDepth(266354);

		// beaconLightlarge2Cover
		const beaconLightlarge2Cover = this.add.image(372.9, 165.4, "beacon", "beaconLightlarge2CoverIdle0001");
		beaconLightlarge2Cover.setOrigin(0, 0);
		beaconLightlarge2Cover.visible = false;
		beaconLightlarge2Cover.setDepth(266354);

		// beaconSwitchBtn
		const beaconSwitchBtn = this.add.image(425.3, 428.9, "beacon", "Shape_103");
		beaconSwitchBtn.setOrigin(0, 0);
		beaconSwitchBtn.alpha = 0.001;
		beaconSwitchBtn.setDepth(266354);

		// beaconLampBack
		const beaconLampBack = this.add.sprite(398, 176, "beacon", "beaconLampBack0001");
		beaconLampBack.setOrigin(0, 0);
		beaconLampBack.setDepth(266354);

		// beaconLampSwitch
		const beaconLampSwitch = this.add.sprite(424, 410, "beacon", "beaconLampSwitch0001");
		beaconLampSwitch.setOrigin(0, 0);
		beaconLampSwitch.setDepth(266354);

		// beaconLampFront
		const beaconLampFront = this.add.sprite(337, 0, "beacon", "beaconLampFront0001");
		beaconLampFront.setOrigin(0, 0);
		beaconLampFront.setDepth(266354);

		// beacon165
		const beacon165 = this.add.image(106, 497.2, "beacon", "DefineSprite_165");
		beacon165.setOrigin(0, 0);
		beacon165.setDepth(282086);

		// beaconForeground170
		const beaconForeground170 = this.add.image(20.3, 594.5, "beacon", "DefineSprite_170");
		beaconForeground170.setOrigin(0, 0);
		beaconForeground170.setDepth(FOREGROUND_DEPTH);

		// beaconForeground1702
		const beaconForeground1702 = this.add.image(1337.6, 594.5, "beacon", "DefineSprite_170");
		beaconForeground1702.setOrigin(0, 0);
		beaconForeground1702.scaleX = -1.0031;
		beaconForeground1702.scaleY = 1.0003;
		beaconForeground1702.setDepth(FOREGROUND_DEPTH);

		// beaconForeground23
		const beaconForeground23 = this.add.image(702.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground23.setOrigin(0, 0);
		beaconForeground23.scaleX = 1.04;
		beaconForeground23.scaleY = 1.0015;
		beaconForeground23.setDepth(FOREGROUND_DEPTH);

		// beaconForeground232
		const beaconForeground232 = this.add.image(763.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground232.setOrigin(0, 0);
		beaconForeground232.scaleX = 1.04;
		beaconForeground232.scaleY = 1.0015;
		beaconForeground232.setDepth(FOREGROUND_DEPTH);

		// beaconForeground233
		const beaconForeground233 = this.add.image(824.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground233.setOrigin(0, 0);
		beaconForeground233.scaleX = 1.04;
		beaconForeground233.scaleY = 1.0015;
		beaconForeground233.setDepth(FOREGROUND_DEPTH);

		// beaconForeground234
		const beaconForeground234 = this.add.image(885.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground234.setOrigin(0, 0);
		beaconForeground234.scaleX = 1.04;
		beaconForeground234.scaleY = 1.0015;
		beaconForeground234.setDepth(FOREGROUND_DEPTH);

		// beaconForeground235
		const beaconForeground235 = this.add.image(946.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground235.setOrigin(0, 0);
		beaconForeground235.scaleX = 1.04;
		beaconForeground235.scaleY = 1.0015;
		beaconForeground235.setDepth(FOREGROUND_DEPTH);

		// beaconForeground236
		const beaconForeground236 = this.add.image(1007.6, 838.5, "beacon", "DefineSprite_23");
		beaconForeground236.setOrigin(0, 0);
		beaconForeground236.scaleX = 1.04;
		beaconForeground236.scaleY = 1.0015;
		beaconForeground236.setDepth(FOREGROUND_DEPTH);

		// beaconForeground237
		const beaconForeground237 = this.add.image(652, 838.5, "beacon", "DefineSprite_23");
		beaconForeground237.setOrigin(0, 0);
		beaconForeground237.scaleX = -1.04;
		beaconForeground237.scaleY = 1.0015;
		beaconForeground237.setDepth(FOREGROUND_DEPTH);

		// beaconForeground238
		const beaconForeground238 = this.add.image(591, 838.5, "beacon", "DefineSprite_23");
		beaconForeground238.setOrigin(0, 0);
		beaconForeground238.scaleX = -1.04;
		beaconForeground238.scaleY = 1.0015;
		beaconForeground238.setDepth(FOREGROUND_DEPTH);

		// beaconForeground239
		const beaconForeground239 = this.add.image(530, 838.5, "beacon", "DefineSprite_23");
		beaconForeground239.setOrigin(0, 0);
		beaconForeground239.scaleX = -1.04;
		beaconForeground239.scaleY = 1.0015;
		beaconForeground239.setDepth(FOREGROUND_DEPTH);

		// beaconForeground2310
		const beaconForeground2310 = this.add.image(469, 838.5, "beacon", "DefineSprite_23");
		beaconForeground2310.setOrigin(0, 0);
		beaconForeground2310.scaleX = -1.04;
		beaconForeground2310.scaleY = 1.0015;
		beaconForeground2310.setDepth(FOREGROUND_DEPTH);

		// beaconForeground2311
		const beaconForeground2311 = this.add.image(408, 838.5, "beacon", "DefineSprite_23");
		beaconForeground2311.setOrigin(0, 0);
		beaconForeground2311.scaleX = -1.04;
		beaconForeground2311.scaleY = 1.0015;
		beaconForeground2311.setDepth(FOREGROUND_DEPTH);

		// beaconForeground2312
		const beaconForeground2312 = this.add.image(347, 838.5, "beacon", "DefineSprite_23");
		beaconForeground2312.setOrigin(0, 0);
		beaconForeground2312.scaleX = -1.04;
		beaconForeground2312.scaleY = 1.0015;
		beaconForeground2312.setDepth(FOREGROUND_DEPTH);

		// beaconForeground172
		const beaconForeground172 = this.add.image(279.1, 837.7, "beacon", "DefineSprite_172");
		beaconForeground172.setOrigin(0, 0);
		beaconForeground172.setDepth(FOREGROUND_DEPTH);

		// beaconForeground32
		const beaconForeground32 = this.add.image(262, 803.2, "beacon", "DefineSprite_32");
		beaconForeground32.setOrigin(0, 0);
		beaconForeground32.setDepth(FOREGROUND_DEPTH);

		// beaconForeground322
		const beaconForeground322 = this.add.image(1064, 803.2, "beacon", "DefineSprite_32");
		beaconForeground322.setOrigin(0, 0);
		beaconForeground322.setDepth(FOREGROUND_DEPTH);

		// beaconForeground174
		const beaconForeground174 = this.add.image(30.4, 677, "beacon", "DefineSprite_174");
		beaconForeground174.setOrigin(0, 0);
		beaconForeground174.setDepth(FOREGROUND_DEPTH);

		// beaconWalkingTrigger
		const beaconWalkingTrigger = this.add.image(760, 480, "beacon_walking_trigger");
		beaconWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "beacon_walking_trigger");

		// beaconTelescopeTrigger
		const beaconTelescopeTrigger = this.add.image(213.9, 387.9, "beacon", "DefineSprite_177");
		beaconTelescopeTrigger.setOrigin(0, 0);
		beaconTelescopeTrigger.alpha = 0.001;
		this.triggers.push([beaconTelescopeTrigger, () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TELESCOPE);
		}]);

		// beaconLightExit
		const beaconLightExit = this.add.image(52.3, 566.9, "beacon", "DefineSprite_179");
		beaconLightExit.setOrigin(0, 0);
		beaconLightExit.alpha = 0.001;
		this.triggers.push([beaconLightExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_LIGHT_HOUSE, 1360, 730);
		}]);

		// beaconJetpackTrigger
		const beaconJetpackTrigger = this.add.image(1185.1, 524.8, "beacon", "DefineSprite_181");
		beaconJetpackTrigger.setOrigin(0, 0);
		beaconJetpackTrigger.alpha = 0.001;
		this.triggers.push([beaconJetpackTrigger, () => {
			onGameTrigger(this, "jetpack");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beaconJetpackBtnDownOverAnimation",
			"phaserAnimationKey": "beaconJetpackBtnDownOverAnimationPlay",
			"textureKey": "beacon",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beaconJetpackBtnStatesOver",
			"phaserAnimationKey": "beaconJetpackBtnStatesOverPlay",
			"textureKey": "beacon",
			"framePrefix": "beaconJetpackBtnStates",
			"frames": ["0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beaconLampSwitchOff",
			"phaserAnimationKey": "beaconLampSwitchOffPlay",
			"textureKey": "beacon",
			"framePrefix": "beaconLampSwitch",
			"frames": ["0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "beaconLampSwitchOn",
			"phaserAnimationKey": "beaconLampSwitchOnPlay",
			"textureKey": "beacon",
			"framePrefix": "beaconLampSwitch",
			"frames": ["0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		beaconJetpackBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beaconTelescopeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		beaconSwitchBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(beaconJetpackBtn, "jetpack_hint", 1326.9, 535.7);




		beaconTelescopeBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_TELESCOPE);
		});

		beaconJetpackBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1300, 620);
		});
		beaconJetpackBtn.on("pointerover", () => {
			beaconJetpackBtnStates.play("beaconJetpackBtnStatesOverPlay");
		});

		beaconJetpackBtn.on("pointerout", () => {
			beaconJetpackBtnStates.stop();
			beaconJetpackBtnStates.setFrame("beaconJetpackBtnStates0001");
		});

		let lightsOn = true;
		beaconSwitchBtn.on("pointerup", () => {
			lightsOn = !lightsOn;
			const frame = lightsOn ? "0001" : "0002";
			beaconLampBack.setFrame(`beaconLampBack${frame}`);
			beaconLampFront.setFrame(`beaconLampFront${frame}`);
			beaconFloorStates.setFrame(`beaconFloorStates${frame}`);
			beaconStairsStates.setFrame(`beaconStairsStates${frame}`);
			beaconLampSwitch.play(lightsOn ? "beaconLampSwitchOnPlay" : "beaconLampSwitchOffPlay");
		});
		// All interactive events end here

		playMusic(this, "beacon_music");

		super.createContent(720, 800);
	}
}
