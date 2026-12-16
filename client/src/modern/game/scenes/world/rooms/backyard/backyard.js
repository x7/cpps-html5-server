import { ASSET_TYPES } from "../../../../../../shared/game/assets/assetTypes";
import { addButtonStates } from "../../../../../../shared/game/scenes/buttonHelper";
import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_BACKYARD } from "../../../sceneNames";
import { onWalkingTrigger } from "../../triggers/walkingTrigger";
import { addHint } from "../../../hintHelper";
import { getBackyardSpots, leaveBackyard, showBackyardInfo, showFirstBackyardInfo } from "./backyardHelper";
import { createRoomPuffles } from "../../../../puffles/puffleRoomHelper";
import { getRoomOwner } from "../../../../../../shared/game/igloo/iglooHelper";
import { ClientPenguin } from "../../../../penguin/clientPenguin";

export class BackyardScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_BACKYARD);
	}

	init(data) {
		super.init(data);
		this.roomPuffles = data.puffles;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "backyard",
			paths: ["assets/world/rooms/backyard/backyard.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "backyardicons",
			paths: ["assets/world/rooms/backyard/backyardicons.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "backyard_walking_trigger",
			paths: ["assets/world/rooms/backyard/backyard_walking_trigger.png"]
		});
	}

	createContent() {
		// backyardBackground
		const backyardBackground = this.add.image(-122, -35.5, "backyard", "DefineSprite_54");
		backyardBackground.setOrigin(0, 0);

		// backyardForeground
		const backyardForeground = this.add.image(-120, 758, "backyard", "DefineSprite_58");
		backyardForeground.setOrigin(0, 0);

		// backyardGate
		const backyardGate = this.add.image(152, 650.7, "backyard", "Shape_79");
		backyardGate.setOrigin(0, 0);
		backyardGate.setDepth(441000);
		backyardGate.alpha = 0.001;

		// backyardGateDownOverUp
		const backyardGateDownOverUp = this.add.image(-4, 671.4, "backyard", "DefineSprite_64");
		backyardGateDownOverUp.setOrigin(0, 0);
		backyardGateDownOverUp.setDepth(420000);

		// backyardGateDownOverUp2
		const backyardGateDownOverUp2 = this.add.image(89.1, 624, "backyard", "DefineSprite_66");
		backyardGateDownOverUp2.setOrigin(0, 0);
		backyardGateDownOverUp2.setDepth(420001);

		// backyardGateUp
		const backyardGateUp = this.add.image(151.7, 650, "backyard", "DefineSprite_70");
		backyardGateUp.setOrigin(0, 0);
		backyardGateUp.setDepth(441000);

		// backyardGateDownOver
		const backyardGateDownOver = this.add.image(151.7, 630.3, "backyard", "DefineSprite_78");
		backyardGateDownOver.setOrigin(0, 0);
		backyardGateDownOver.setDepth(441000);
		backyardGateDownOver.visible = false;

		// backyardGateDownOverUp3
		const backyardGateDownOverUp3 = this.add.image(147.3, 729.4, "backyard", "DefineSprite_76");
		backyardGateDownOverUp3.setOrigin(0, 0);
		backyardGateDownOverUp3.setDepth(491000);

		// backyardGateDownOverUp4
		const backyardGateDownOverUp4 = this.add.image(368.3311, 675.3168, "backyard", "DefineSprite_66");
		backyardGateDownOverUp4.setOrigin(0, 0);
		backyardGateDownOverUp4.setDepth(491001);
		backyardGateDownOverUp4.scaleX = 1.1649;
		backyardGateDownOverUp4.scaleY = 1.1296;
		backyardGateDownOverUp4.angle = 14.9328;

		// backyardBlock
		const backyardBlock = this.add.image(0, 0, "backyard", "DefineSprite_87");
		backyardBlock.setOrigin(0, 0);
		backyardBlock.visible = false;

		// backyardPetArea
		const backyardPetArea = this.add.image(182.0095, 320, "backyard", "DefineSprite_89");
		backyardPetArea.setOrigin(0, 0);
		backyardPetArea.scaleX = 0.9738;
		backyardPetArea.visible = false;

		// backyardIglooIcon
		const backyardIglooIcon = this.add.image(1375, 717, "backyardicons", "backyardicons/IglooIcon");
		backyardIglooIcon.setOrigin(0, 0);
		backyardIglooIcon.setDepth(900002);

		// backyardInfoIcon
		const backyardInfoIcon = this.add.image(1371, 825, "backyardicons", "backyardicons/InfoIcon");
		backyardInfoIcon.setOrigin(0, 0);
		backyardInfoIcon.setDepth(900002);

		// backyardWalkingTrigger
		const backyardWalkingTrigger = this.physics.add.sprite(760, 480, "backyard_walking_trigger");
		backyardWalkingTrigger.alpha = 0.001;

		// backyardExitTrigger
		const backyardExitTrigger = this.add.image(172, 660, "backyard", "DefineSprite_84");
		backyardExitTrigger.setOrigin(0, 0);
		backyardExitTrigger.visible = false;

		this.collisionMap = createCollisionMap(this, 760, 480, "backyard_walking_trigger");
		this.floorSpots = getBackyardSpots(backyardPetArea);

		// Setting triggers starts here
		this.triggers.push([backyardWalkingTrigger, () => {
			onWalkingTrigger(this);
		}]);
		this.triggers.push([backyardExitTrigger, () => {
			leaveBackyard(this);
		}]);
		// Setting triggers ends here

		// Setting all interactives sprites starts here
		backyardGate.setInteractive({ pixelPerfect: true, useHandCursor: true });
		backyardIglooIcon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		backyardInfoIcon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		backyardGate.on("pointerover", () => {
			backyardGateUp.visible = false;
			backyardGateDownOver.visible = true;
		});

		backyardGate.on("pointerout", () => {
			backyardGateUp.visible = true;
			backyardGateDownOver.visible = false;
		});

		backyardGate.on("pointerup", () => {
			this.roomMouseMovementManager.movePlayer(290, 750);
		});

		addButtonStates(backyardIglooIcon, "backyardicons/IglooIcon");
		addHint(this, backyardIglooIcon, "w.rooms.hint.backyardfromigloo", 1428, 693.4);

		backyardIglooIcon.on("pointerup", () => {
			leaveBackyard(this);
		});

		addButtonStates(backyardInfoIcon, "backyardicons/InfoIcon");
		addHint(this, backyardInfoIcon, "w.rooms.hint.backyardinfo", 1424, 801.4);

		backyardInfoIcon.on("pointerup", () => {
			showBackyardInfo(this);
		});
		// All interactive events end here

		super.createContent(this);

		showFirstBackyardInfo(this);
		createRoomPuffles(this, getRoomOwner(ClientPenguin.getClient().getCurrentRoom()), this.roomPuffles);
	}

	update() {
		super.update();
	}
}
