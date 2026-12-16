import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class LoungeScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_LOUNGE, "Lounge");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "lounge",
			paths: ["assets/world/rooms/lounge/lounge.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "lounge_walking_trigger",
			paths: ["assets/world/rooms/lounge/lounge_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "lounge_music",
			paths: ["assets/world/rooms/lounge/lounge_music.mp3"]
		});
	}

	createContent() {
		// loungeBackground
		const loungeBackground = this.add.image(3.8, 3.4, "lounge", "DefineSprite_15");
		loungeBackground.setOrigin(0, 0);

		// loungeThiniceBtn
		const loungeThiniceBtn = this.add.zone(626.1137, 379.979, 190.6274, 297.558);
		loungeThiniceBtn.setDepth(115265);

		// loungeThiniceBtnUp
		const loungeThiniceBtnUp = this.add.image(530.8, 231.2, "lounge", "Shape_16");
		loungeThiniceBtnUp.setOrigin(0, 0);
		loungeThiniceBtnUp.scaleX = 0.9147;
		loungeThiniceBtnUp.scaleY = 0.9147;
		loungeThiniceBtnUp.setDepth(115265);

		// loungeThiniceBtnDownOver
		const loungeThiniceBtnDownOver = this.add.sprite(530.8, 231.2, "lounge", "DefineSprite_21/DefineSprite_21_0001");
		loungeThiniceBtnDownOver.setOrigin(0, 0);
		loungeThiniceBtnDownOver.scaleX = 0.9147;
		loungeThiniceBtnDownOver.scaleY = 0.9147;
		loungeThiniceBtnDownOver.visible = false;
		loungeThiniceBtnDownOver.setDepth(115265);

		// loungeThiniceBtnUp2
		const loungeThiniceBtnUp2 = this.add.image(593.6853, 259.5853, "lounge", "Shape_17");
		loungeThiniceBtnUp2.setOrigin(0, 0);
		loungeThiniceBtnUp2.scaleX = 0.9147;
		loungeThiniceBtnUp2.scaleY = 0.9147;
		loungeThiniceBtnUp2.setDepth(115265);

		// loungeThiniceBtnUp3
		const loungeThiniceBtnUp3 = this.add.image(594.7853, 260.6853, "lounge", "Shape_17");
		loungeThiniceBtnUp3.setOrigin(0, 0);
		loungeThiniceBtnUp3.scaleX = 0.9147;
		loungeThiniceBtnUp3.scaleY = 0.9147;
		loungeThiniceBtnUp3.setDepth(115265);

		// loungeAstroBtn
		const loungeAstroBtn = this.add.zone(1026.95, 378, 224.5, 316.4);
		loungeAstroBtn.setDepth(110458);

		// loungeAstroBtnUp
		const loungeAstroBtnUp = this.add.image(950.2, 276, "lounge", "Shape_34");
		loungeAstroBtnUp.setOrigin(0, 0);
		loungeAstroBtnUp.setDepth(110458);

		// loungeAstroBtnDownOver
		const loungeAstroBtnDownOver = this.add.image(950.2, 278.1, "lounge", "Shape_39");
		loungeAstroBtnDownOver.setOrigin(0, 0);
		loungeAstroBtnDownOver.visible = false;
		loungeAstroBtnDownOver.setDepth(110458);

		// loungeAstroBtnDownOver2
		const loungeAstroBtnDownOver2 = this.add.image(975.9, 301.6, "lounge", "Shape_40");
		loungeAstroBtnDownOver2.setOrigin(0, 0);
		loungeAstroBtnDownOver2.visible = false;
		loungeAstroBtnDownOver2.setDepth(110458);

		// loungeAstroBtnDownOverUp
		const loungeAstroBtnDownOverUp = this.add.image(914.7, 219.8, "lounge", "Shape_35");
		loungeAstroBtnDownOverUp.setOrigin(0, 0);
		loungeAstroBtnDownOverUp.setDepth(110458);

		// loungeAstroBtnDownOverUp2
		const loungeAstroBtnDownOverUp2 = this.add.image(954.3, 259.5, "lounge", "Shape_36");
		loungeAstroBtnDownOverUp2.setOrigin(0, 0);
		loungeAstroBtnDownOverUp2.setDepth(110458);

		// loungeAstroBtnUp2
		const loungeAstroBtnUp2 = this.add.image(1106.3, 291.9, "lounge", "Shape_37");
		loungeAstroBtnUp2.setOrigin(0, 0);
		loungeAstroBtnUp2.setDepth(110458);

		// loungeAstroBtnDownOver3
		const loungeAstroBtnDownOver3 = this.add.image(1106.3, 291.9, "lounge", "Shape_41");
		loungeAstroBtnDownOver3.setOrigin(0, 0);
		loungeAstroBtnDownOver3.visible = false;
		loungeAstroBtnDownOver3.setDepth(110458);

		// loungeAstroBtnUp3
		const loungeAstroBtnUp3 = this.add.image(963.5, 356.9, "lounge", "Shape_38");
		loungeAstroBtnUp3.setOrigin(0, 0);
		loungeAstroBtnUp3.setDepth(110458);

		// loungeAstroBtnDownOver4
		const loungeAstroBtnDownOver4 = this.add.image(970.3, 356.9, "lounge", "Shape_42");
		loungeAstroBtnDownOver4.setOrigin(0, 0);
		loungeAstroBtnDownOver4.visible = false;
		loungeAstroBtnDownOver4.setDepth(110458);

		// loungeChair352
		const loungeChair352 = this.add.image(110.6, 605.6, "lounge", "DefineSprite_52");
		loungeChair352.setOrigin(0, 0);
		loungeChair352.setDepth(340086);

		// loungeChair152
		const loungeChair152 = this.add.image(210.6, 405.6, "lounge", "DefineSprite_52");
		loungeChair152.setOrigin(0, 0);
		loungeChair152.setDepth(240136);

		// loungeChair255
		const loungeChair255 = this.add.image(393.7, 393.8, "lounge", "DefineSprite_55");
		loungeChair255.setOrigin(0, 0);
		loungeChair255.setDepth(230219);

		// lounge58
		const lounge58 = this.add.image(278.1, 452.7, "lounge", "DefineSprite_58");
		lounge58.setOrigin(0, 0);
		lounge58.setDepth(270180);

		// loungeChair455
		const loungeChair455 = this.add.image(333.7, 593.8, "lounge", "DefineSprite_55");
		loungeChair455.setOrigin(0, 0);
		loungeChair455.setDepth(330189);

		// lounge61
		const lounge61 = this.add.image(183.5, 624.5, "lounge", "DefineSprite_61");
		lounge61.setOrigin(0, 0);
		lounge61.setDepth(380140);

		// loungeChair552
		const loungeChair552 = this.add.image(573.2, 644, "lounge", "DefineSprite_52");
		loungeChair552.setOrigin(0, 0);
		loungeChair552.setDepth(359317);

		// loungeChair652
		const loungeChair652 = this.add.image(900, 654.1, "lounge", "DefineSprite_52");
		loungeChair652.setOrigin(0, 0);
		loungeChair652.scaleX = -1.0036;
		loungeChair652.scaleY = 1.0019;
		loungeChair652.setDepth(364419);

		// lounge65
		const lounge65 = this.add.image(660.4, 701.1, "lounge", "DefineSprite_65");
		lounge65.setOrigin(0, 0);
		lounge65.setDepth(390365);

		// lounge66
		const lounge66 = this.add.image(1345.9, 497.7, "lounge", "DefineShape_66");
		lounge66.setOrigin(0, 0);
		lounge66.setDepth(313717);

		// lounge67
		const lounge67 = this.add.image(1321.1, 518.4, "lounge", "DefineShape_67");
		lounge67.setOrigin(0, 0);
		lounge67.setDepth(310670);

		// lounge68
		const lounge68 = this.add.image(1401.4, 560.9, "lounge", "DefineShape_68");
		lounge68.setOrigin(0, 0);
		lounge68.setDepth(343708);

		// lounge69
		const lounge69 = this.add.image(1493.1, 623.9, "lounge", "DefineShape_69");
		lounge69.setOrigin(0, 0);
		lounge69.setDepth(378755);

		// loungePlant
		const loungePlant = this.add.image(0, 255, "lounge", "DefineShape_70");
		loungePlant.setOrigin(0, 0);
		loungePlant.setDepth(352016);

		// loungeWalkingTrigger
		const loungeWalkingTrigger = this.add.image(760, 403, "lounge_walking_trigger");
		loungeWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 403, "lounge_walking_trigger");

		// loungeDanceExit
		const loungeDanceExit = this.add.image(1172.9, 563, "lounge", "DefineSprite_72");
		loungeDanceExit.setOrigin(0, 0);
		loungeDanceExit.alpha = 0.001;
		this.triggers.push([loungeDanceExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DANCE_CLUB, 1200, 792);
		}]);

		// loungeAstroTrigger
		const loungeAstroTrigger = this.add.image(874, 436, "lounge", "DefineSprite_74");
		loungeAstroTrigger.setOrigin(0, 0);
		loungeAstroTrigger.alpha = 0.001;
		this.triggers.push([loungeAstroTrigger, () => {
			onGameTrigger(this, "astro");
		}]);

		// loungeThiniceTrigger
		const loungeThiniceTrigger = this.add.image(522, 436, "lounge", "DefineSprite_74");
		loungeThiniceTrigger.setOrigin(0, 0);
		loungeThiniceTrigger.alpha = 0.001;
		this.triggers.push([loungeThiniceTrigger, () => {
			onGameTrigger(this, "thinice");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "loungeThiniceBtnDownOverAnimation",
			"phaserAnimationKey": "loungeThiniceBtnDownOverAnimationPlay",
			"textureKey": "lounge",
			"framePrefix": "DefineSprite_21/DefineSprite_21_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		loungeThiniceBtn.setInteractive({ useHandCursor: true });
		loungeAstroBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(loungeThiniceBtn, "thinice_hint", 610.8, 331.2);
		addHint(loungeAstroBtn, "astro_hint", 1026.9, 322);

		loungeThiniceBtn.on("pointerover", () => {
			loungeThiniceBtnUp.visible = false;
			loungeThiniceBtnUp2.visible = false;
			loungeThiniceBtnUp3.visible = false;
			loungeThiniceBtnDownOver.visible = true;
			loungeThiniceBtnDownOver.play("loungeThiniceBtnDownOverAnimationPlay");
		});

		loungeThiniceBtn.on("pointerout", () => {
			loungeThiniceBtnUp.visible = true;
			loungeThiniceBtnUp2.visible = true;
			loungeThiniceBtnUp3.visible = true;
			loungeThiniceBtnDownOver.visible = false;
			loungeThiniceBtnDownOver.stop();
		});

		loungeAstroBtn.on("pointerover", () => {
			loungeAstroBtnUp.visible = false;
			loungeAstroBtnUp2.visible = false;
			loungeAstroBtnUp3.visible = false;
			loungeAstroBtnDownOver.visible = true;
			loungeAstroBtnDownOver2.visible = true;
			loungeAstroBtnDownOver3.visible = true;
			loungeAstroBtnDownOver4.visible = true;
		});

		loungeAstroBtn.on("pointerout", () => {
			loungeAstroBtnUp.visible = true;
			loungeAstroBtnUp2.visible = true;
			loungeAstroBtnUp3.visible = true;
			loungeAstroBtnDownOver.visible = false;
			loungeAstroBtnDownOver2.visible = false;
			loungeAstroBtnDownOver3.visible = false;
			loungeAstroBtnDownOver4.visible = false;
		});

		loungeThiniceBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(672, 512);
		});

		loungeAstroBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(940, 520);
		});
		// All interactive events end here

		playMusic(this, "lounge_music");

		super.createContent(1120, 640);
	}
}
