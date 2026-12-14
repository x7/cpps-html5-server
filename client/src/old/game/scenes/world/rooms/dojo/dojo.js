import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { SCENE_ROOM_DOJO, SCENE_ROOM_DOJO_COURTYARD, SCENE_CLOSEUP_NINJA_BELTS, SCENE_CLOSEUP_DOJO_INSTRUCTIONS, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_GAME_SENSEI } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { onWaddleTrigger, setupWaddles } from '../../waddles/waddleHelper.js';
import { showPrompt } from '../../../prompt/promptHelper.js';
import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { sendGetInventoryPacket } from '../../../../../network/packets/penguin/inventoryPacket.js';
import { addHint } from '../../../hintHelper.js';

const STARTER_DECK = 821;
const STARTER_DECK_PROMPT = "You need a deck of Cards to play.\nPlease see the Sensei first.";

export class DojoScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DOJO, "Dojo");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dojo",
			paths: ["assets/world/rooms/dojo/dojo.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dojo_walking_trigger",
			paths: ["assets/world/rooms/dojo/dojo_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dojo_music",
			paths: ["assets/world/rooms/dojo/dojo_music.mp3"]
		});
	}

	createContent() {
		// dojo6
		const dojo6 = this.add.image(470.8, 440.3, "dojo", "DefineShape_6");
		dojo6.setOrigin(0, 0);

		// dojoBackground
		const dojoBackground = this.add.image(-4, -2, "dojo", "dojoBackgroundIdle0001");
		dojoBackground.setOrigin(0, 0);

		// dojoInstructionsBtn
		const dojoInstructionsBtn = this.add.image(631.9587, 376, "dojo", "Shape_23");
		dojoInstructionsBtn.setOrigin(0, 0);
		dojoInstructionsBtn.scaleX = 0.999;
		dojoInstructionsBtn.alpha = 0.001;

		// dojoInstructionsBtnDownOver
		const dojoInstructionsBtnDownOver = this.add.image(631.2594, 374.5, "dojo", "Shape_22");
		dojoInstructionsBtnDownOver.setOrigin(0, 0);
		dojoInstructionsBtnDownOver.scaleX = 0.999;
		dojoInstructionsBtnDownOver.visible = false;

		// dojoInstructionsBtnDownOverUp
		const dojoInstructionsBtnDownOverUp = this.add.image(634.7559, 378, "dojo", "DefineSprite_16");
		dojoInstructionsBtnDownOverUp.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp.scaleX = 0.999;

		// dojoInstructionsBtnDownOverUp2
		const dojoInstructionsBtnDownOverUp2 = this.add.image(640.0506, 385, "dojo", "Shape_17");
		dojoInstructionsBtnDownOverUp2.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp2.scaleX = 0.999;

		// dojoInstructionsBtnDownOverUp3
		const dojoInstructionsBtnDownOverUp3 = this.add.image(734.3555, 383.2, "dojo", "DefineSprite_19");
		dojoInstructionsBtnDownOverUp3.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp3.scaleX = 0.999;

		// dojoInstructionsBtnDownOverUp4
		const dojoInstructionsBtnDownOverUp4 = this.add.image(734.3555, 525.6, "dojo", "DefineSprite_19");
		dojoInstructionsBtnDownOverUp4.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp4.scaleX = 0.999;
		dojoInstructionsBtnDownOverUp4.scaleY = -1;

		// dojoInstructionsBtnDownOverUp5
		const dojoInstructionsBtnDownOverUp5 = this.add.image(638.5521, 390.3, "dojo", "DefineSprite_19");
		dojoInstructionsBtnDownOverUp5.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp5.scaleY = 0.999;
		dojoInstructionsBtnDownOverUp5.angle = -90;

		// dojoInstructionsBtnDownOverUp6
		const dojoInstructionsBtnDownOverUp6 = this.add.image(638.1525, 519.3, "dojo", "DefineSprite_19");
		dojoInstructionsBtnDownOverUp6.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp6.scaleY = -0.999;
		dojoInstructionsBtnDownOverUp6.angle = 90;

		// dojoInstructionsBtnDownOverUp7
		const dojoInstructionsBtnDownOverUp7 = this.add.image(673.4169, 509.7, "dojo", "DefineSprite_21");
		dojoInstructionsBtnDownOverUp7.setOrigin(0, 0);
		dojoInstructionsBtnDownOverUp7.scaleX = 0.999;

		// dojoInstructionsArt
		const dojoInstructionsArt = this.add.sprite(648, 382, "dojo", "dojoInstructionsArt0001");
		dojoInstructionsArt.setOrigin(0, 0);

		// dojoPosterBtn
		const dojoPosterBtn = this.add.image(513.9, 376, "dojo", "Shape_23");
		dojoPosterBtn.setOrigin(0, 0);
		dojoPosterBtn.alpha = 0.001;

		// dojoPosterBtnDownOver
		const dojoPosterBtnDownOver = this.add.image(513.2, 374.5, "dojo", "Shape_22");
		dojoPosterBtnDownOver.setOrigin(0, 0);
		dojoPosterBtnDownOver.visible = false;

		// dojoPosterBtnDownOverUp
		const dojoPosterBtnDownOverUp = this.add.image(516.7, 378, "dojo", "DefineSprite_39");
		dojoPosterBtnDownOverUp.setOrigin(0, 0);

		// dojoPosterArt
		const dojoPosterArt = this.add.sprite(534, 382, "dojo", "dojoPosterArt0001");
		dojoPosterArt.setOrigin(0, 0);

		// dojoMapBtn
		const dojoMapBtn = this.add.zone(409.05, 505.1761, 104.1, 169.9521);
		dojoMapBtn.setDepth(248203);

		// dojoMapBtnStates
		const dojoMapBtnStates = this.add.sprite(357, 420, "dojo", "dojoMapBtnStates0001");
		dojoMapBtnStates.setOrigin(0, 0);
		dojoMapBtnStates.setDepth(248203);

		// dojo61
		const dojo61 = this.add.image(1198.9, 452.7, "dojo", "DefineSprite_61");
		dojo61.setOrigin(0, 0);
		dojo61.setDepth(284625);

		// dojo77
		const dojo77 = this.add.image(918.4, 438.7, "dojo", "DefineSprite_77");
		dojo77.setOrigin(0, 0);
		dojo77.visible = false;
		dojo77.setDepth(284476);

		// dojo7762
		const dojo7762 = this.add.image(918.4, 540.2, "dojo", "Shape_62");
		dojo7762.setOrigin(0, 0);
		dojo7762.setDepth(284476);

		// dojo7775
		const dojo7775 = this.add.sprite(935, 438.7, "dojo", "DefineSprite_75/DefineSprite_75_0001");
		dojo7775.setOrigin(0, 0);
		dojo7775.visible = false;
		dojo7775.setDepth(284476);

		// dojo777565
		const dojo777565 = this.add.sprite(935, 547, "dojo", "DefineSprite_65/DefineSprite_65_0001");
		dojo777565.setOrigin(0, 0);
		dojo777565.setDepth(284476);

		// dojo777571
		const dojo777571 = this.add.sprite(936.7598, 438.7, "dojo", "DefineSprite_71/DefineSprite_71_0001");
		dojo777571.setOrigin(0, 0);
		dojo777571.setDepth(284476);

		// dojo777574
		const dojo777574 = this.add.sprite(937.6875, 521.35, "dojo", "DefineSprite_74/DefineSprite_74_0001");
		dojo777574.setOrigin(0, 0);
		dojo777574.setDepth(284476);

		// dojo7776
		const dojo7776 = this.add.image(926.8, 551.1, "dojo", "Shape_76");
		dojo7776.setOrigin(0, 0);
		dojo7776.setDepth(284476);

		// dojoSensei
		const dojoSensei = this.add.sprite(965, 372.7, "dojo", "DefineSprite_110/DefineSprite_110_0001");
		dojoSensei.setOrigin(0, 0);
		dojoSensei.visible = false;
		dojoSensei.setDepth(251548);

		// dojoSenseiAnim
		const dojoSenseiAnim = this.add.sprite(973, 372, "dojo", "dojoSenseiAnim0001");
		dojoSenseiAnim.setOrigin(0, 0);
		dojoSenseiAnim.setDepth(251548);

		// dojoGameBtn
		const dojoGameBtn = this.add.image(229.8, 775.4183, "dojo", "Shape_127");
		dojoGameBtn.setOrigin(0, 0);
		dojoGameBtn.scaleY = 1.0009;
		dojoGameBtn.alpha = 0.001;
		dojoGameBtn.setDepth(377178);

		// dojoGameBtnStates
		const dojoGameBtnStates = this.add.sprite(222, 772, "dojo", "dojoGameBtnStates0001");
		dojoGameBtnStates.setOrigin(0, 0);
		dojoGameBtnStates.setDepth(377178);

		// dojoGameBtn2
		const dojoGameBtn2 = this.add.image(1062, 774.4183, "dojo", "Shape_134");
		dojoGameBtn2.setOrigin(0, 0);
		dojoGameBtn2.scaleY = 1.0009;
		dojoGameBtn2.alpha = 0.001;
		dojoGameBtn2.setDepth(377594);

		// dojoGameBtn2States
		const dojoGameBtn2States = this.add.sprite(1054, 770, "dojo", "dojoGameBtn2States0001");
		dojoGameBtn2States.setOrigin(0, 0);
		dojoGameBtn2States.setDepth(377594);

		// dojoGameBtn3
		const dojoGameBtn3 = this.add.image(516.4, 674.6183, "dojo", "Shape_139");
		dojoGameBtn3.setOrigin(0, 0);
		dojoGameBtn3.scaleY = 1.0009;
		dojoGameBtn3.alpha = 0.001;
		dojoGameBtn3.setDepth(327308);

		// dojoGameBtn3States
		const dojoGameBtn3States = this.add.sprite(509, 671, "dojo", "dojoGameBtn3States0001");
		dojoGameBtn3States.setOrigin(0, 0);
		dojoGameBtn3States.setDepth(327308);

		// dojoGameBtn4
		const dojoGameBtn4 = this.add.image(829.9, 674.6183, "dojo", "Shape_144");
		dojoGameBtn4.setOrigin(0, 0);
		dojoGameBtn4.scaleY = 1.0009;
		dojoGameBtn4.alpha = 0.001;
		dojoGameBtn4.setDepth(327464);

		// dojoGameBtn4States
		const dojoGameBtn4States = this.add.sprite(822, 671, "dojo", "dojoGameBtn4States0001");
		dojoGameBtn4States.setOrigin(0, 0);
		dojoGameBtn4States.setDepth(327464);

		// dojoCardsBtn
		const dojoCardsBtn = this.add.image(1340, 817, "dojo", "cardIconHit");
		dojoCardsBtn.setOrigin(0, 0);
		dojoCardsBtn.alpha = 0.001;
		dojoCardsBtn.setDepth(FOREGROUND_DEPTH);

		// dojoCardsBtnUp
		const dojoCardsBtnUp = this.add.image(1348, 818, "dojo", "cardIconUp");
		dojoCardsBtnUp.setOrigin(0, 0);
		dojoCardsBtnUp.setDepth(FOREGROUND_DEPTH);

		// dojoCardsBtnOver
		const dojoCardsBtnOver = this.add.image(1342, 816, "dojo", "cardIconOver");
		dojoCardsBtnOver.setOrigin(0, 0);
		dojoCardsBtnOver.visible = false;
		dojoCardsBtnOver.setDepth(FOREGROUND_DEPTH);

		// dojoSenseiBtn
		const dojoSenseiBtn = this.add.zone(965.0, 391.5, 246.5, 217.0);
		dojoSenseiBtn.setOrigin(0, 0);

		// dojoWalkingTrigger
		const dojoWalkingTrigger = this.add.image(760, 354.5, "dojo_walking_trigger");
		dojoWalkingTrigger.alpha = 0.001;
		this.collisionMap = this.createCollisionMap(this, 760, 354.5, "dojo_walking_trigger");

		// dojoDojoextExit
		const dojoDojoextExit = this.add.image(329.93, 470, "dojo", "DefineSprite_148");
		dojoDojoextExit.setOrigin(0, 0);
		dojoDojoextExit.scaleY = 0.6019;
		dojoDojoextExit.alpha = 0.001;
		this.triggers.push([dojoDojoextExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_DOJO_COURTYARD, 780, 640);
		}]);

		// dojoSenseiTrigger
		const dojoSenseiTrigger = this.add.image(944.7858, 567.4, "dojo", "DefineSprite_150");
		dojoSenseiTrigger.setOrigin(0, 0);
		dojoSenseiTrigger.alpha = 0.001;
		this.triggers.push([dojoSenseiTrigger, () => {
			if(!this.sceneManager.isActive(SCENE_GAME_SENSEI)) {
				onGameTrigger(this, "sensei");
			}
		}]);

		// dojoWaddle200Trigger
		const dojoWaddle200Trigger = this.add.image(511.45, 645, "dojo", "DefineSprite_152");
		dojoWaddle200Trigger.setOrigin(0, 0);
		dojoWaddle200Trigger.alpha = 0.001;
		this.triggers.push([dojoWaddle200Trigger, () => {
			this.onCardWaddle(200);
		}]);

		// dojoWaddle201Trigger
		const dojoWaddle201Trigger = this.add.image(825.58, 644.9, "dojo", "DefineSprite_154");
		dojoWaddle201Trigger.setOrigin(0, 0);
		dojoWaddle201Trigger.alpha = 0.001;
		this.triggers.push([dojoWaddle201Trigger, () => {
			this.onCardWaddle(201);
		}]);

		// dojoWaddle202Trigger
		const dojoWaddle202Trigger = this.add.image(229.92, 746.2, "dojo", "DefineSprite_156");
		dojoWaddle202Trigger.setOrigin(0, 0);
		dojoWaddle202Trigger.alpha = 0.001;
		this.triggers.push([dojoWaddle202Trigger, () => {
			this.onCardWaddle(202);
		}]);

		// dojoWaddle203Trigger
		const dojoWaddle203Trigger = this.add.image(1044.9, 745.9, "dojo", "DefineSprite_158");
		dojoWaddle203Trigger.setOrigin(0, 0);
		dojoWaddle203Trigger.alpha = 0.001;
		this.triggers.push([dojoWaddle203Trigger, () => {
			this.onCardWaddle(203);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo777565Animation",
			"phaserAnimationKey": "dojo777565AnimationPlay",
			"textureKey": "dojo",
			"framePrefix": "DefineSprite_65/DefineSprite_65_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo777571Animation",
			"phaserAnimationKey": "dojo777571AnimationPlay",
			"textureKey": "dojo",
			"framePrefix": "DefineSprite_71/DefineSprite_71_",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojo777574Animation",
			"phaserAnimationKey": "dojo777574AnimationPlay",
			"textureKey": "dojo",
			"framePrefix": "DefineSprite_74/DefineSprite_74_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		dojo7762.visible = true;
		dojo777565.visible = true;
		dojo777565.play("dojo777565AnimationPlay");
		dojo777571.visible = true;
		dojo777571.play("dojo777571AnimationPlay");
		dojo777574.visible = true;
		dojo777574.play("dojo777574AnimationPlay");
		dojo7776.visible = true;
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoSenseiAnimIntro",
			"phaserAnimationKey": "dojoSenseiAnimIntroPlay",
			"textureKey": "dojo",
			"framePrefix": "dojoSenseiAnim",
			"frames": ["0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019"],
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "dojoSenseiAnimOutro",
			"phaserAnimationKey": "dojoSenseiAnimOutroPlay",
			"textureKey": "dojo",
			"framePrefix": "dojoSenseiAnim",
			"frames": ["0032", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0001"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		dojoInstructionsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoPosterBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoMapBtn.setInteractive({ useHandCursor: true });
		dojoGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoCardsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dojoSenseiBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		dojoCardsBtn.on("pointerover", () => {
			dojoCardsBtnUp.visible = false;
			dojoCardsBtnOver.visible = true;
		});

		dojoCardsBtn.on("pointerout", () => {
			dojoCardsBtnUp.visible = true;
			dojoCardsBtnOver.visible = false;
		});

		dojoCardsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_INTERFACE_NINJA_PROGRESS);
		});

		addHint(dojoGameBtn, "card_hint", 357.3, 756.6);
		addHint(dojoGameBtn2, "card_hint", 1189.3, 756.1);
		addHint(dojoGameBtn3, "card_hint", 616.4, 649.1);
		addHint(dojoGameBtn4, "card_hint", 929.4, 649.1);

		dojoInstructionsBtn.on("pointerover", () => {
			dojoInstructionsBtnDownOver.visible = true;
		});

		dojoInstructionsBtn.on("pointerout", () => {
			dojoInstructionsBtnDownOver.visible = false;
		});

		dojoPosterBtn.on("pointerover", () => {
			dojoPosterBtnDownOver.visible = true;
		});

		dojoPosterBtn.on("pointerout", () => {
			dojoPosterBtnDownOver.visible = false;
		});











		dojoMapBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(400, 570);
		});

		dojoPosterBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_NINJA_BELTS);
		});

		dojoInstructionsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CLOSEUP_DOJO_INSTRUCTIONS);
		});

		dojoGameBtn3.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(620, 650);
		});

		dojoGameBtn4.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(920, 650);
		});

		dojoGameBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(380, 750);
		});

		dojoGameBtn2.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1160, 750);
		});
		dojoMapBtn.on("pointerover", () => {
			dojoMapBtnStates.setFrame("dojoMapBtnStates0002");
		});

		dojoMapBtn.on("pointerout", () => {
			dojoMapBtnStates.setFrame("dojoMapBtnStates0001");
		});

		dojoGameBtn.on("pointerover", () => {
			dojoGameBtnStates.setFrame("dojoGameBtnStates0002");
		});

		dojoGameBtn.on("pointerout", () => {
			dojoGameBtnStates.setFrame("dojoGameBtnStates0001");
		});

		dojoGameBtn2.on("pointerover", () => {
			dojoGameBtn2States.setFrame("dojoGameBtn2States0002");
		});

		dojoGameBtn2.on("pointerout", () => {
			dojoGameBtn2States.setFrame("dojoGameBtn2States0001");
		});

		dojoGameBtn3.on("pointerover", () => {
			dojoGameBtn3States.setFrame("dojoGameBtn3States0002");
		});

		dojoGameBtn3.on("pointerout", () => {
			dojoGameBtn3States.setFrame("dojoGameBtn3States0001");
		});

		dojoGameBtn4.on("pointerover", () => {
			dojoGameBtn4States.setFrame("dojoGameBtn4States0002");
		});

		dojoGameBtn4.on("pointerout", () => {
			dojoGameBtn4States.setFrame("dojoGameBtn4States0001");
		});

		dojoSenseiBtn.on("pointerover", () => {
			dojoSenseiAnim.play("dojoSenseiAnimIntroPlay");
		});

		dojoSenseiBtn.on("pointerout", () => {
			dojoSenseiAnim.play("dojoSenseiAnimOutroPlay");
		});

		dojoSenseiBtn.on("pointerdown", () => {
			dojoSenseiAnim.stop();
			dojoSenseiAnim.setFrame("dojoSenseiAnim0019");
			this.roomMouseMovement.movePlayer(1100, 640);
		});
		// All interactive events end here

		this.playMusic("dojo_music");

		setupWaddles(this, {});
		sendGetInventoryPacket();

		super.createContent(400, 680);
	}

	onCardWaddle(id) {
		const hasDeck = ClientPenguin.getClient().getInventory().some((item) => Number(item.id) === STARTER_DECK);
		if(!hasDeck) {
			showPrompt("ok", STARTER_DECK_PROMPT);
			return;
		}

		onWaddleTrigger(this, id);
	}
}
