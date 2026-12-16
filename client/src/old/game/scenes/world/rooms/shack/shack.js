import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_FOREST, SCENE_ROOM_MINE, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_RECYCLING_PLANT } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class MineShackScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_MINE_SHACK, "Mine Shack");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "shack",
			paths: ["assets/world/rooms/shack/shack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "shack_walking_trigger",
			paths: ["assets/world/rooms/shack/shack_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shack_sound_543",
			paths: ["assets/world/rooms/shack/shack_sound_543.mp3"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "shack_music",
			paths: ["assets/world/rooms/shack/shack_music.mp3"]
		});
	}

	createContent() {
		// shackBackground
		const shackBackground = this.add.image(-28.9027, -296, "shack", "shackBackgroundIdle0001");
		shackBackground.setOrigin(0, 0);

		// shack243
		const shack243 = this.add.image(-25.7, 128.4, "shack", "DefineShape_243");
		shack243.setOrigin(0, 0);

		// shack245
		const shack245 = this.add.image(555.05, 447.15, "shack", "DefineSprite_245");
		shack245.setOrigin(0, 0);
		shack245.setDepth(261307);

		// shack247
		const shack247 = this.add.image(444.75, 473, "shack", "DefineSprite_247");
		shack247.setOrigin(0, 0);
		shack247.setDepth(282257);

		// shack249
		const shack249 = this.add.image(1102.565, 362.2863, "shack", "DefineSprite_249");
		shack249.setOrigin(0, 0);
		shack249.scaleX = 1.0088;
		shack249.scaleY = 1.0006;
		shack249.setDepth(235568);

		// shackBarrel
		const shackBarrel = this.add.image(1185.5626, 414.5735, "shack", "DefineSprite_251");
		shackBarrel.setOrigin(0, 0);
		shackBarrel.scaleX = 0.9999;
		shackBarrel.scaleY = 0.4031;
		shackBarrel.setDepth(245623);

		// shack253
		const shack253 = this.add.image(1150.9987, 439.5063, "shack", "DefineSprite_253");
		shack253.setOrigin(0, 0);
		shack253.setDepth(250580);

		// shack255
		const shack255 = this.add.image(1420.2137, 684.1055, "shack", "DefineSprite_255");
		shack255.setOrigin(0, 0);
		shack255.setDepth(359718);

		// shack257
		const shack257 = this.add.image(1293.7, 331.9, "shack", "DefineSprite_257");
		shack257.setOrigin(0, 0);
		shack257.setDepth(153644);

		// shack259
		const shack259 = this.add.image(1262.5, 266.9, "shack", "DefineSprite_259");
		shack259.setOrigin(0, 0);
		shack259.setDepth(249643);

		// shackRecycle261
		const shackRecycle261 = this.add.image(239.1887, 364.6351, "shack", "DefineSprite_261");
		shackRecycle261.setOrigin(0, 0);
		shackRecycle261.scaleX = -0.4542;
		shackRecycle261.scaleY = 0.5002;
		shackRecycle261.angle = -3.0097;
		shackRecycle261.setDepth(135046);

		// shackRecycle262
		const shackRecycle262 = this.add.image(-25.7, 123, "shack", "Shape_262");
		shackRecycle262.setOrigin(0, 0);
		shackRecycle262.setDepth(135046);

		// shackRecycle265
		const shackRecycle265 = this.add.image(125.6043, 333.9412, "shack", "DefineSprite_265");
		shackRecycle265.setOrigin(0, 0);
		shackRecycle265.scaleX = 0.8294;
		shackRecycle265.scaleY = 0.8294;
		shackRecycle265.setDepth(135046);

		// shackRecycle266
		const shackRecycle266 = this.add.image(-28.5, 120.1, "shack", "Shape_266");
		shackRecycle266.setOrigin(0, 0);
		shackRecycle266.setDepth(135046);

		// shackRecycledoorBtn
		const shackRecycledoorBtn = this.add.image(5.8, 353.7, "shack", "Shape_271");
		shackRecycledoorBtn.setOrigin(0, 0);
		shackRecycledoorBtn.alpha = 0.001;
		shackRecycledoorBtn.setDepth(135046);

		// shackRecycledoorBtnUp
		const shackRecycledoorBtnUp = this.add.image(5.8, 353.7, "shack", "DefineSprite_268");
		shackRecycledoorBtnUp.setOrigin(0, 0);
		shackRecycledoorBtnUp.setDepth(135046);

		// shackRecycledoorBtnDownOver
		const shackRecycledoorBtnDownOver = this.add.image(5.8, 353, "shack", "DefineSprite_270");
		shackRecycledoorBtnDownOver.setOrigin(0, 0);
		shackRecycledoorBtnDownOver.visible = false;
		shackRecycledoorBtnDownOver.setDepth(135046);

		// shack282
		const shack282 = this.add.image(-4.9677, 464.5294, "shack", "DefineSprite_282");
		shack282.setOrigin(0, 0);
		shack282.scaleX = 1.089;
		shack282.scaleY = 0.9438;
		shack282.setDepth(322099);

		// shack289
		const shack289 = this.add.image(236.7941, 413.7579, "shack", "DefineSprite_289");
		shack289.setOrigin(0, 0);
		shack289.scaleX = -0.9848;
		shack289.scaleY = 1.0075;
		shack289.setDepth(231099);

		// shack291
		const shack291 = this.add.image(698.3, 528.6116, "shack", "DefineSprite_291");
		shack291.setOrigin(0, 0);
		shack291.scaleX = 0.9453;
		shack291.scaleY = 0.9452;
		shack291.setDepth(279409);

		// shack2912
		const shack2912 = this.add.image(787.9, 491.8854, "shack", "DefineSprite_291");
		shack2912.setOrigin(0, 0);
		shack2912.scaleX = 0.9037;
		shack2912.scaleY = 0.9036;
		shack2912.setDepth(279409);

		// shack2913
		const shack2913 = this.add.image(597, 565.3, "shack", "DefineSprite_291");
		shack2913.setOrigin(0, 0);
		shack2913.setDepth(279409);

		// shack296
		const shack296 = this.add.image(702.9193, 505.6502, "shack", "DefineSprite_296");
		shack296.setOrigin(0, 0);
		shack296.scaleX = 0.8857;
		shack296.scaleY = 0.8873;
		shack296.setDepth(279409);

		// shack299
		const shack299 = this.add.image(714.6646, 530.4, "shack", "DefineSprite_299");
		shack299.setOrigin(0, 0);
		shack299.scaleX = 0.8138;
		shack299.scaleY = 0.8779;
		shack299.setDepth(279409);

		// shack2992
		const shack2992 = this.add.image(589.0607, 579.7199, "shack", "DefineSprite_299");
		shack2992.setOrigin(0, 0);
		shack2992.scaleX = 1.0025;
		shack2992.scaleY = 0.9413;
		shack2992.angle = -3.0336;
		shack2992.setDepth(279409);

		// shack2962
		const shack2962 = this.add.image(584.5, 545.5, "shack", "DefineSprite_296");
		shack2962.setOrigin(0, 0);
		shack2962.setDepth(279409);

		// shack2892
		const shack2892 = this.add.image(1029.0412, 488.9579, "shack", "DefineSprite_289");
		shack2892.setOrigin(0, 0);
		shack2892.scaleX = -0.9848;
		shack2892.scaleY = 1.0075;
		shack2892.setDepth(268498);

		// shack306
		const shack306 = this.add.image(991.7906, 309.4071, "shack", "DefineSprite_306");
		shack306.setOrigin(0, 0);
		shack306.setDepth(241568);

		// shackHarvestShed
		const shackHarvestShed = this.add.image(1366.5421, 21.8737, "shack", "shackHarvestShedIdle0001");
		shackHarvestShed.setOrigin(0, 0);
		shackHarvestShed.scaleX = 0.9906;
		shackHarvestShed.scaleY = 0.9906;
		shackHarvestShed.setDepth(224659);

		// shackSprayPipe
		const shackSprayPipe = this.add.image(883.9, 541.6, "shack", "shackSprayPipeIdle0001");
		shackSprayPipe.setOrigin(0, 0);
		shackSprayPipe.setDepth(293500);

		// shackSprayPipe2
		const shackSprayPipe2 = this.add.image(1254, 666.3, "shack", "shackSprayPipe2Idle0001");
		shackSprayPipe2.setOrigin(0, 0);
		shackSprayPipe2.setDepth(341631);

		// shackPlant11
		const shackPlant11 = this.add.image(717.277, -213.6163, "shack", "shackPlant11Idle0001");
		shackPlant11.setOrigin(0, 0);
		shackPlant11.scaleX = 0.2447;
		shackPlant11.scaleY = 0.2447;
		shackPlant11.setDepth(298443);

		// shackPlant31
		const shackPlant31 = this.add.image(1144.6302, -220.6132, "shack", "shackPlant31Idle0001");
		shackPlant31.setOrigin(0, 0);
		shackPlant31.scaleX = 0.4919;
		shackPlant31.scaleY = 0.4919;
		shackPlant31.setDepth(327536);

		// shackPlant54
		const shackPlant54 = this.add.image(1380.5824, -72.1497, "shack", "shackPlant54Idle0001");
		shackPlant54.setOrigin(0, 0);
		shackPlant54.scaleX = 0.6;
		shackPlant54.scaleY = 0.6;
		shackPlant54.setDepth(438570);

		// shackPlant53
		const shackPlant53 = this.add.image(1442.8824, -109.5497, "shack", "shackPlant53Idle0001");
		shackPlant53.setOrigin(0, 0);
		shackPlant53.scaleX = 0.6;
		shackPlant53.scaleY = 0.6;
		shackPlant53.setDepth(420601);

		// shackPlant52
		const shackPlant52 = this.add.image(1488.9824, -175.5497, "shack", "shackPlant52Idle0001");
		shackPlant52.setOrigin(0, 0);
		shackPlant52.scaleX = 0.6;
		shackPlant52.scaleY = 0.6;
		shackPlant52.setDepth(387625);

		// shackPlant51
		const shackPlant51 = this.add.image(1546.1824, -221.9497, "shack", "shackPlant51Idle0001");
		shackPlant51.setOrigin(0, 0);
		shackPlant51.scaleX = 0.6;
		shackPlant51.scaleY = 0.6;
		shackPlant51.setDepth(364653);

		// shackPlant32
		const shackPlant32 = this.add.image(1098.8302, -174.0132, "shack", "shackPlant32Idle0001");
		shackPlant32.setOrigin(0, 0);
		shackPlant32.scaleX = 0.4919;
		shackPlant32.scaleY = 0.4919;
		shackPlant32.setDepth(350513);

		// shackPlant41
		const shackPlant41 = this.add.image(1378.3, -215.6, "shack", "shackPlant41Idle0001");
		shackPlant41.setOrigin(0, 0);
		shackPlant41.setDepth(341603);

		// shackPlant42
		const shackPlant42 = this.add.image(1330.2, -158.7, "shack", "shackPlant42Idle0001");
		shackPlant42.setOrigin(0, 0);
		shackPlant42.setDepth(369579);

		// shackPlant43
		const shackPlant43 = this.add.image(1250.6, -115.5, "shack", "shackPlant43Idle0001");
		shackPlant43.setOrigin(0, 0);
		shackPlant43.setDepth(391539);

		// shackPlant44
		const shackPlant44 = this.add.image(1196.9, -56.8, "shack", "shackPlant44Idle0001");
		shackPlant44.setOrigin(0, 0);
		shackPlant44.setDepth(420512);

		// shackPlant33
		const shackPlant33 = this.add.image(1054.0302, -127.5132, "shack", "shackPlant33Idle0001");
		shackPlant33.setOrigin(0, 0);
		shackPlant33.scaleX = 0.4919;
		shackPlant33.scaleY = 0.4919;
		shackPlant33.setDepth(373491);

		// shackPlant34
		const shackPlant34 = this.add.image(1000.2302, -70.3132, "shack", "shackPlant34Idle0001");
		shackPlant34.setOrigin(0, 0);
		shackPlant34.scaleX = 0.4919;
		shackPlant34.scaleY = 0.4919;
		shackPlant34.setDepth(402464);

		// shackPlant21
		const shackPlant21 = this.add.image(930.7915, -216.1028, "shack", "shackPlant21Idle0001");
		shackPlant21.setOrigin(0, 0);
		shackPlant21.scaleX = 0.6622;
		shackPlant21.scaleY = 0.6622;
		shackPlant21.setDepth(312499);

		// shackPlant22
		const shackPlant22 = this.add.image(883.1915, -167.0028, "shack", "shackPlant22Idle0001");
		shackPlant22.setOrigin(0, 0);
		shackPlant22.scaleX = 0.6622;
		shackPlant22.scaleY = 0.6622;
		shackPlant22.setDepth(336475);

		// shackPlant23
		const shackPlant23 = this.add.image(821.7915, -118.6028, "shack", "shackPlant23Idle0001");
		shackPlant23.setOrigin(0, 0);
		shackPlant23.scaleX = 0.6622;
		shackPlant23.scaleY = 0.6622;
		shackPlant23.setDepth(361445);

		// shackPlant24
		const shackPlant24 = this.add.image(764.9915, -76.0028, "shack", "shackPlant24Idle0001");
		shackPlant24.setOrigin(0, 0);
		shackPlant24.scaleX = 0.6622;
		shackPlant24.scaleY = 0.6622;
		shackPlant24.setDepth(382416);

		// shackPlant12
		const shackPlant12 = this.add.image(671.777, -171.5163, "shack", "shackPlant12Idle0001");
		shackPlant12.setOrigin(0, 0);
		shackPlant12.scaleX = 0.2447;
		shackPlant12.scaleY = 0.2447;
		shackPlant12.setDepth(319421);

		// shackPlant13
		const shackPlant13 = this.add.image(632.577, -141.5163, "shack", "shackPlant13Idle0001");
		shackPlant13.setOrigin(0, 0);
		shackPlant13.scaleX = 0.2447;
		shackPlant13.scaleY = 0.2447;
		shackPlant13.setDepth(334401);

		// shackPlant14
		const shackPlant14 = this.add.image(582.577, -95.1163, "shack", "shackPlant14Idle0001");
		shackPlant14.setOrigin(0, 0);
		shackPlant14.scaleX = 0.2447;
		shackPlant14.scaleY = 0.2447;
		shackPlant14.setDepth(357376);

		// shackForeground
		const shackForeground = this.add.image(1200.3662, 500.1068, "shack", "DefineSprite_494");
		shackForeground.setOrigin(0, 0);
		shackForeground.scaleX = 1.0003;
		shackForeground.setDepth(FOREGROUND_DEPTH);

		// shackDigArea
		const shackDigArea = this.add.image(649.7, 567.5, "shack", "DefineSprite_541");
		shackDigArea.setOrigin(0, 0);
		shackDigArea.visible = false;
		shackDigArea.visible = false;
		shackDigArea.setDepth(277320);

		// shackWaterfallnoise
		const shackWaterfallnoise = this.add.sprite(27, -179, "shack", "DefineSprite_544/DefineSprite_544_0001");
		shackWaterfallnoise.setOrigin(0, 0);

		// shackGrownoise
		const shackGrownoise = this.add.sprite(-183, -179.6, "shack", "DefineSprite_546/DefineSprite_546_0001");
		shackGrownoise.setOrigin(0, 0);

		// shackShrinknoise
		const shackShrinknoise = this.add.sprite(-183, -75.4, "shack", "DefineSprite_548/DefineSprite_548_0001");
		shackShrinknoise.setOrigin(0, 0);

		// shackWalkingTrigger
		const shackWalkingTrigger = this.add.image(756.5, 480, "shack_walking_trigger");
		shackWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 756.5, 480, "shack_walking_trigger");

		// shackMineExit
		const shackMineExit = this.add.image(666.439, 441.2767, "shack", "DefineSprite_496");
		shackMineExit.setOrigin(0, 0);
		shackMineExit.scaleX = 1.4869;
		shackMineExit.scaleY = 1.4931;
		shackMineExit.alpha = 0.001;
		this.triggers.push([shackMineExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_MINE, 1176, 572);
		}]);

		// shackRecycleExit
		const shackRecycleExit = this.add.image(-37.2855, 463.0129, "shack", "DefineSprite_496");
		shackRecycleExit.setOrigin(0, 0);
		shackRecycleExit.scaleX = 1.3003;
		shackRecycleExit.scaleY = 1.7073;
		shackRecycleExit.angle = -52.1276;
		shackRecycleExit.alpha = 0.001;
		this.triggers.push([shackRecycleExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_RECYCLING_PLANT, 240, 560);
		}]);

		// shackForestExit
		const shackForestExit = this.add.image(-9.4462, 958.4849, "shack", "DefineSprite_498");
		shackForestExit.setOrigin(0, 0);
		shackForestExit.scaleX = 1.3087;
		shackForestExit.scaleY = 1.6743;
		shackForestExit.angle = -44.819;
		shackForestExit.alpha = 0.001;
		this.triggers.push([shackForestExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_FOREST, 1340, 430);
		}]);

		// Creating animations starts here
		playSound(this, "shack_sound_543");
		// Creating animations ends here

		// Setting all interactives sprites starts here
		shackRecycledoorBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		shackRecycledoorBtn.on("pointerover", () => {
			shackRecycledoorBtnUp.visible = false;
			shackRecycledoorBtnDownOver.visible = true;
		});

		shackRecycledoorBtn.on("pointerout", () => {
			shackRecycledoorBtnUp.visible = true;
			shackRecycledoorBtnDownOver.visible = false;
		});

		shackRecycledoorBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(70, 450);
		});
		// All interactive events end here

		playMusic(this, "shack_music");

		super.createContent(760, 680);
	}
}
