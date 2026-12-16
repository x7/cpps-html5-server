import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap } from '../roomSceneHelper.js';
import { SCENE_ROOM_ICE_RINK, SCENE_ROOM_SNOW_FORTS } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';

export class IceRinkScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ICE_RINK, "Ice Rink");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "rink",
			paths: ["assets/world/rooms/rink/rink.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "rink_walking_trigger",
			paths: ["assets/world/rooms/rink/rink_walking_trigger.png"]
		});
	}

	createContent() {
		// rinkBackground
		const rinkBackground = this.add.image(-20.9, -4.1, "rink", "rinkBackgroundIdle0001");
		rinkBackground.setOrigin(0, 0);

		// rink36
		const rink36 = this.add.image(300.1, 177.9, "rink", "DefineSprite_36");
		rink36.setOrigin(0, 0);
		rink36.setDepth(145264);

		// rinkBoundingBox
		const rinkBoundingBox = this.add.image(120, 174, "rink", "DefineSprite_38");
		rinkBoundingBox.setOrigin(0, 0);
		rinkBoundingBox.visible = false;
		rinkBoundingBox.setDepth(240397);

		// rinkPuck
		const rinkPuck = this.add.image(776, 463, "rink", "DefineSprite_40");
		rinkPuck.setOrigin(0, 0);
		rinkPuck.setDepth(240397);

		// rinkP9
		const rinkP9 = this.add.image(326, 336, "rink", "DefineSprite_42");
		rinkP9.setOrigin(0, 0);
		rinkP9.visible = false;
		rinkP9.setDepth(240397);

		// rinkP1
		const rinkP1 = this.add.image(1318, 438, "rink", "DefineSprite_42");
		rinkP1.setOrigin(0, 0);
		rinkP1.visible = false;
		rinkP1.setDepth(240397);

		// rinkP8
		const rinkP8 = this.add.image(222, 442, "rink", "DefineSprite_42");
		rinkP8.setOrigin(0, 0);
		rinkP8.visible = false;
		rinkP8.setDepth(240397);

		// rinkP7
		const rinkP7 = this.add.image(208, 582, "rink", "DefineSprite_42");
		rinkP7.setOrigin(0, 0);
		rinkP7.visible = false;
		rinkP7.setDepth(240397);

		// rinkP6
		const rinkP6 = this.add.image(308, 670, "rink", "DefineSprite_42");
		rinkP6.setOrigin(0, 0);
		rinkP6.visible = false;
		rinkP6.setDepth(240397);

		// rinkP5
		const rinkP5 = this.add.image(450, 726, "rink", "DefineSprite_42");
		rinkP5.setOrigin(0, 0);
		rinkP5.visible = false;
		rinkP5.setDepth(240397);

		// rinkP4
		const rinkP4 = this.add.image(1142, 722, "rink", "DefineSprite_42");
		rinkP4.setOrigin(0, 0);
		rinkP4.visible = false;
		rinkP4.setDepth(240397);

		// rinkP3
		const rinkP3 = this.add.image(1268, 656, "rink", "DefineSprite_42");
		rinkP3.setOrigin(0, 0);
		rinkP3.visible = false;
		rinkP3.setDepth(240397);

		// rinkP2
		const rinkP2 = this.add.image(1340, 568, "rink", "DefineSprite_42");
		rinkP2.setOrigin(0, 0);
		rinkP2.visible = false;
		rinkP2.setDepth(240397);

		// rinkP10
		const rinkP10 = this.add.image(504, 296, "rink", "DefineSprite_42");
		rinkP10.setOrigin(0, 0);
		rinkP10.visible = false;
		rinkP10.setDepth(240397);

		// rinkP0
		const rinkP0 = this.add.image(1230, 340, "rink", "DefineSprite_42");
		rinkP0.setOrigin(0, 0);
		rinkP0.visible = false;
		rinkP0.setDepth(240397);

		// rinkP11
		const rinkP11 = this.add.image(1074, 297, "rink", "DefineSprite_42");
		rinkP11.setOrigin(0, 0);
		rinkP11.visible = false;
		rinkP11.setDepth(240397);

		// rinkNetBlockLeft
		const rinkNetBlockLeft = this.add.image(203.1, 452.9724, "rink", "DefineSprite_43");
		rinkNetBlockLeft.setOrigin(0, 0);
		rinkNetBlockLeft.visible = false;
		rinkNetBlockLeft.scaleX = 1.0087;
		rinkNetBlockLeft.scaleY = 0.5298;
		rinkNetBlockLeft.setDepth(240397);

		// rinkNetBlockRight
		const rinkNetBlockRight = this.add.image(1255.1, 452.9724, "rink", "DefineSprite_43");
		rinkNetBlockRight.setOrigin(0, 0);
		rinkNetBlockRight.visible = false;
		rinkNetBlockRight.scaleX = 1.0087;
		rinkNetBlockRight.scaleY = 0.5298;
		rinkNetBlockRight.setDepth(240397);

		// rinkFortsBtn
		const rinkFortsBtn = this.add.image(730.5, 193.6, "rink", "Shape_49");
		rinkFortsBtn.setOrigin(0, 0);
		rinkFortsBtn.alpha = 0.001;
		rinkFortsBtn.setDepth(139390);

		// rinkFortsBtnStates
		const rinkFortsBtnStates = this.add.sprite(736, 217, "rink", "rinkFortsBtnStates0001");
		rinkFortsBtnStates.setOrigin(0, 0);
		rinkFortsBtnStates.setDepth(139390);

		// rink53
		const rink53 = this.add.image(283, 392.2, "rink", "DefineSprite_53");
		rink53.setOrigin(0, 0);
		rink53.setDepth(222146);

		// rink532
		const rink532 = this.add.image(1273, 392.2, "rink", "DefineSprite_53");
		rink532.setOrigin(0, 0);
		rink532.scaleX = -1;
		rink532.scaleY = 1.0108;
		rink532.setDepth(222632);

		// rink55
		const rink55 = this.add.image(219.1, 386.4, "rink", "DefineSprite_55");
		rink55.setOrigin(0, 0);
		rink55.setDepth(252136);

		// rink552
		const rink552 = this.add.image(1336.9, 386.4, "rink", "DefineSprite_55");
		rink552.setOrigin(0, 0);
		rink552.scaleX = -1.0011;
		rink552.scaleY = 1.0019;
		rink552.setDepth(252642);

		// rinkForeground
		const rinkForeground = this.add.image(-2, 163.6, "rink", "DefineSprite_61");
		rinkForeground.setOrigin(0, 0);
		rinkForeground.setDepth(FOREGROUND_DEPTH);

		// rinkWalkingTrigger
		const rinkWalkingTrigger = this.add.image(760, 480, "rink_walking_trigger");
		rinkWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "rink_walking_trigger");

		// rinkFortsExit
		const rinkFortsExit = this.add.image(706.8949, 165.5733, "rink", "DefineSprite_63");
		rinkFortsExit.setOrigin(0, 0);
		rinkFortsExit.scaleY = 0.628;
		rinkFortsExit.alpha = 0.001;
		this.triggers.push([rinkFortsExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SNOW_FORTS, 560, 400);
		}]);

		// Setting all interactives sprites starts here
		rinkFortsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here


		rinkFortsBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(760, 200);
		});
		rinkFortsBtn.on("pointerover", () => {
			rinkFortsBtnStates.setFrame("rinkFortsBtnStates0002");
		});

		rinkFortsBtn.on("pointerout", () => {
			rinkFortsBtnStates.setFrame("rinkFortsBtnStates0001");
		});
		// All interactive events end here

		super.createContent(780, 560);
	}
}
