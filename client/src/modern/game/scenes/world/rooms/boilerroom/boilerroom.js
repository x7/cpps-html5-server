import { createAnimation } from "../../../../../../shared/animations/animations";
import { addHint } from "../../../hintHelper";
import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_INTERFACE_NEWS_ARCHIVE, SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_CAVE, SCENE_ROOM_DANCE_CLUB } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { walkToPoint } from "../../walkHelper";

const ROOM_SOUNDS = [
	"boilerroom_sfx_DoorClose.mp3",
	"boilerroom_sfx_DoorOpen.mp3",
	"boilerroom_sound_60.mp3",
	"boilerroom_sound_61.mp3"
];

export class BoilerRoomScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BOILER_ROOM);
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "boilerroom",
			paths: ["assets/world/rooms/boilerroom/boilerroom.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "boilerroom-hit-triggers",
			paths: ["assets/world/rooms/boilerroom/boilerroom-hit-triggers.json"]
		});

		this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "boiler_room_walking_trigger",
			"paths": ["assets/world/rooms/boilerroom/boiler_room_walking_trigger.png"]
		});

		for(const file of ROOM_SOUNDS) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.AUDIO,
				name: file.replace(/\.\w+$/, ""),
				paths: ["assets/world/rooms/boilerroom/" + file]
			});
		}
	}

	createContent() {
		// boilerroomBlock
		const boilerroomBlock = this.add.image(0, 0, "boilerroom", "DefineSprite_23");
		boilerroomBlock.setOrigin(0, 0);
		boilerroomBlock.visible = false;

		// boilerroomBackground
		const boilerroomBackground = this.add.image(-4.0002, -6.9991, "boilerroom", "DefineSprite_40");
		boilerroomBackground.setOrigin(0, 0);
		boilerroomBackground.scaleY = 0.9998;

		// boilerroomDance
		const boilerroomDance = this.add.image(937.2131, 499.5983, "boilerroom", "DefineSprite_42");
		boilerroomDance.setOrigin(0, 0);
		boilerroomDance.scaleX = 3.9996;
		boilerroomDance.scaleY = 0.4285;
		boilerroomDance.visible = false;

		// boilerroomCave
		const boilerroomCave = this.add.image(469.0124, 493.9597, "boilerroom", "DefineSprite_44");
		boilerroomCave.setOrigin(0, 0);
		boilerroomCave.visible = false;

		// boilerroom51
		const boilerroom51 = this.add.sprite(239.9, 126.9, "boilerroom", "DefineSprite_51/DefineSprite_51_0001");
		boilerroom51.setOrigin(0, 0);
		boilerroom51.setDepth(104130);

		// boilerroomCab3
		const boilerroomCab3 = this.add.sprite(735.1926, 479.3111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab3.setOrigin(0, 0);
		boilerroomCab3.setDepth(228437);

		// boilerroomCab2
		const boilerroomCab2 = this.add.sprite(738.2926, 404.6111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab2.setOrigin(0, 0);
		boilerroomCab2.setDepth(228437);

		// boilerroomCab1
		const boilerroomCab1 = this.add.sprite(740.9926, 329.8111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab1.setOrigin(0, 0);
		boilerroomCab1.setDepth(228437);

		// boilerroomCab6
		const boilerroomCab6 = this.add.sprite(851.1926, 479.3111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab6.setOrigin(0, 0);
		boilerroomCab6.setDepth(228437);

		// boilerroomCab5
		const boilerroomCab5 = this.add.sprite(854.2926, 404.6111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab5.setOrigin(0, 0);
		boilerroomCab5.setDepth(228437);

		// boilerroomCab4
		const boilerroomCab4 = this.add.sprite(856.9926, 329.8111, "boilerroom", "DefineSprite_62/DefineSprite_62_0001");
		boilerroomCab4.setOrigin(0, 0);

		// boilerroomDanceBtn
		const boilerroomDanceBtn = this.add.image(965.9, -1.1, "boilerroom", "Shape_64");
		boilerroomDanceBtn.setOrigin(0, 0);
		boilerroomDanceBtn.alpha = 0.001;

		// boilerroomCaveBtn
		const boilerroomCaveBtn = this.add.image(511.1789, 166.4673, "boilerroom", "Shape_75");
		boilerroomCaveBtn.setOrigin(0, 0);
		boilerroomCaveBtn.scaleX = 0.408;
		boilerroomCaveBtn.scaleY = 0.408;
		boilerroomCaveBtn.alpha = 0.001;

		// boilerroomCaveBtnDownOverUp
		const boilerroomCaveBtnDownOverUp = this.add.image(502.8151, 165.0393, "boilerroom", "Shape_66");
		boilerroomCaveBtnDownOverUp.setOrigin(0, 0);
		boilerroomCaveBtnDownOverUp.scaleX = 0.408;
		boilerroomCaveBtnDownOverUp.scaleY = 0.408;

		// boilerroomCaveBtnUp
		const boilerroomCaveBtnUp = this.add.image(524.1937, 189.1515, "boilerroom", "Shape_67");
		boilerroomCaveBtnUp.setOrigin(0, 0);
		boilerroomCaveBtnUp.scaleX = 0.408;
		boilerroomCaveBtnUp.scaleY = 0.408;

		// boilerroomCaveBtnDownOver
		const boilerroomCaveBtnDownOver = this.add.image(526.7233, 195.5569, "boilerroom", "Shape_72");
		boilerroomCaveBtnDownOver.setOrigin(0, 0);
		boilerroomCaveBtnDownOver.scaleX = 0.408;
		boilerroomCaveBtnDownOver.scaleY = 0.408;
		boilerroomCaveBtnDownOver.visible = false;

		// boilerroomCaveBtnDownOver2
		const boilerroomCaveBtnDownOver2 = this.add.image(565.4256, 364.1261, "boilerroom", "DefineSprite_74");
		boilerroomCaveBtnDownOver2.setOrigin(0, 0);
		boilerroomCaveBtnDownOver2.scaleX = 0.1703;
		boilerroomCaveBtnDownOver2.scaleY = 0.1735;
		boilerroomCaveBtnDownOver2.angle = 32.2108;
		boilerroomCaveBtnDownOver2.visible = false;

		// boilerroomCaveBtnDownOverUp2
		const boilerroomCaveBtnDownOverUp2 = this.add.image(525.5605, 219.8323, "boilerroom", "DefineSprite_69");
		boilerroomCaveBtnDownOverUp2.setOrigin(0, 0);
		boilerroomCaveBtnDownOverUp2.scaleX = 0.204;
		boilerroomCaveBtnDownOverUp2.scaleY = 0.204;

		// boilerroomCaveBtnUp2
		const boilerroomCaveBtnUp2 = this.add.image(599.0802, 358.2631, "boilerroom", "DefineSprite_71");
		boilerroomCaveBtnUp2.setOrigin(0, 0);
		boilerroomCaveBtnUp2.scaleX = 0.204;
		boilerroomCaveBtnUp2.scaleY = 0.204;

		// boilerroomArchivesBtn
		const boilerroomArchivesBtn = this.add.zone(1427.5, 853.75, 96, 107.5);
		boilerroomArchivesBtn.setDepth(950000);

		// boilerroomArchivesBtnUp
		const boilerroomArchivesBtnUp = this.add.image(1379.5, 810.2, "boilerroom", "Shape_77");
		boilerroomArchivesBtnUp.setOrigin(0, 0);
		boilerroomArchivesBtnUp.setDepth(950000);

		// boilerroomArchivesBtnDownOver
		const boilerroomArchivesBtnDownOver = this.add.image(1379.5, 800, "boilerroom", "Shape_79");
		boilerroomArchivesBtnDownOver.setOrigin(0, 0);
		boilerroomArchivesBtnDownOver.visible = false;
		boilerroomArchivesBtnDownOver.setDepth(950000);

		// boilerroomArchivesBtnDownOverUp
		const boilerroomArchivesBtnDownOverUp = this.add.image(1383.5, 814.2, "boilerroom", "Shape_78");
		boilerroomArchivesBtnDownOverUp.setOrigin(0, 0);
		boilerroomArchivesBtnDownOverUp.setDepth(950000);

		// boilerroomArchivesBtnDownOver2
		const boilerroomArchivesBtnDownOver2 = this.add.image(1395.8, 804, "boilerroom", "Shape_80");
		boilerroomArchivesBtnDownOver2.setOrigin(0, 0);
		boilerroomArchivesBtnDownOver2.visible = false;
		boilerroomArchivesBtnDownOver2.setDepth(950000);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_51_animation",
			"phaserAnimationKey": "boilerroom_51_animation_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_51/DefineSprite_51_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_cab1_animation",
			"phaserAnimationKey": "boilerroom_cab1_animation_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": Array.from({ length: 4 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "boilerroom_cab1_animation_2",
			"phaserAnimationKey": "boilerroom_cab1_animation_2_play",
			"textureKey": "boilerroom",
			"framePrefix": "DefineSprite_62/DefineSprite_62_",
			"frames": [...Array.from({ length: 4 }, (_, i) => String(i + 6).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 1).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		boilerroom51.play("boilerroom_51_animation_play");
		// Creating animations ends here

		// boilerRoomWalkingTrigger
		const boilerRoomWalkingTrigger = this.physics.add.sprite(760, 480, "boiler_room_walking_trigger");
		boilerRoomWalkingTrigger.alpha = 0.001;
		boilerRoomWalkingTrigger.alphaTopLeft = 0.001;
		boilerRoomWalkingTrigger.alphaTopRight = 0.001;
		boilerRoomWalkingTrigger.alphaBottomLeft = 0.001;
		boilerRoomWalkingTrigger.alphaBottomRight = 0.001;

		// boilerRoomDanceClubTrigger
		const boilerRoomDanceClubTrigger = this.add.image(1068, 548, "boilerroom-hit-triggers", "boilerRoomDanceClubTrigger");
		boilerRoomDanceClubTrigger.visible = false;

		// boilerRoomCaveTrigger
		const boilerRoomCaveTrigger = this.add.image(579, 553, "boilerroom-hit-triggers", "boilerRoomCaveTrigger");
		boilerRoomCaveTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "boiler_room_walking_trigger");

		// Setting triggers starts here
		this.triggers.push([boilerRoomWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);

		this.triggers.push([boilerRoomDanceClubTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB, 980, 450);
		}]);

		this.triggers.push([boilerRoomCaveTrigger, () => {
			onJoinRoomTrigger(SCENE_ROOM_CAVE, 328, 646);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		boilerroomDanceBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerroomCaveBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		boilerroomArchivesBtn.setInteractive({ useHandCursor: true });
		boilerroomCab1.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(this, boilerroomCab1, "archives_hint", 807.2, 320.6);

		boilerroomCaveBtn.on("pointerover", () => {
			boilerroomCaveBtnUp.visible = false;
			boilerroomCaveBtnUp2.visible = false;
			boilerroomCaveBtnDownOver.visible = true;
			boilerroomCaveBtnDownOver2.visible = true;
			this.audioManager.play("boilerroom_sfx_DoorOpen");
		});

		boilerroomCaveBtn.on("pointerout", () => {
			boilerroomCaveBtnUp.visible = true;
			boilerroomCaveBtnUp2.visible = true;
			boilerroomCaveBtnDownOver.visible = false;
			boilerroomCaveBtnDownOver2.visible = false;
			this.audioManager.play("boilerroom_sfx_DoorClose");
		});

		boilerroomArchivesBtn.on("pointerover", () => {
			boilerroomArchivesBtnUp.visible = false;
			boilerroomArchivesBtnDownOver.visible = true;
			boilerroomArchivesBtnDownOver2.visible = true;
		});

		boilerroomArchivesBtn.on("pointerout", () => {
			boilerroomArchivesBtnUp.visible = true;
			boilerroomArchivesBtnDownOver.visible = false;
			boilerroomArchivesBtnDownOver2.visible = false;
		});

		boilerroomCab1.on("pointerover", () => {
			boilerroomCab1.play("boilerroom_cab1_animation_play");
			this.audioManager.play("boilerroom_sound_60");
		});

		boilerroomCab1.on("pointerout", () => {
			boilerroomCab1.play("boilerroom_cab1_animation_2_play");
			this.audioManager.play("boilerroom_sound_61");
		});
		boilerroomDanceBtn.on("pointerup", () => {
			walkToPoint(this, 1042, 560);
		});

		boilerroomCaveBtn.on("pointerup", () => {
			walkToPoint(this, 600, 554);
		});

		boilerroomCab1.on("pointerup", () => {
			walkToPoint(this, 824, 604);
			this.sceneManager.launch(SCENE_INTERFACE_NEWS_ARCHIVE);
		});

		boilerroomArchivesBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NEWS_ARCHIVE);
		});
		// All interactive events end here

		super.createContent(this);
	}

	update() {
		super.update();
	}
}
