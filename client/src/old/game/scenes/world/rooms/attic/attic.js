import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_ROOM_ATTIC, SCENE_ROOM_SKI_LODGE } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { addHint } from '../../../hintHelper.js';
import { preloadTables } from '../../../../../../shared/game/tables/roomTables.js';
import { onTableClick, setupTables } from '../../tables/tableHelper.js';

export class AtticScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_ATTIC, "Lodge Attic");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "attic",
			paths: ["assets/world/rooms/attic/attic.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "attic_walking_trigger",
			paths: ["assets/world/rooms/attic/attic_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "attic_music",
			paths: ["assets/world/rooms/attic/attic_music.mp3"]
		});

		preloadTables(this);
	}

	createContent() {
		// atticBackground
		const atticBackground = this.add.image(-12.5, -6.5, "attic", "DefineSprite_24");
		atticBackground.setOrigin(0, 0);

		// atticTable2002
		const atticTable2002 = this.add.sprite(678.9, 546.4, "attic", "DefineSprite_39/DefineSprite_39_0001");
		atticTable2002.setOrigin(0, 0);
		atticTable2002.visible = false;
		atticTable2002.scaleX = -0.7417;
		atticTable2002.scaleY = 0.7486;
		atticTable2002.setDepth(316300);

		// atticTable200States
		const atticTable200States = this.add.sprite(527, 544, "attic", "atticTable200States0001");
		atticTable200States.setOrigin(0, 0);
		atticTable200States.setDepth(316300);

		// atticGameBtn
		const atticGameBtn = this.add.image(637.3, 546.7, "attic", "Shape_31");
		atticGameBtn.setOrigin(0, 0);
		atticGameBtn.scaleX = -2;
		atticGameBtn.scaleY = 2;
		atticGameBtn.alpha = 0.001;
		atticGameBtn.setDepth(316300);

		// atticTable2022
		const atticTable2022 = this.add.sprite(507, 664.8324, "attic", "DefineSprite_44/DefineSprite_44_0001");
		atticTable2022.setOrigin(0, 0);
		atticTable2022.visible = false;
		atticTable2022.scaleX = -0.775;
		atticTable2022.scaleY = 0.7576;
		atticTable2022.setDepth(386240);

		// atticTable202States
		const atticTable202States = this.add.sprite(370, 681, "attic", "atticTable202States0001");
		atticTable202States.setOrigin(0, 0);
		atticTable202States.setDepth(386240);

		// atticGameBtn2
		const atticGameBtn2 = this.add.image(481.3, 678.7, "attic", "Shape_31");
		atticGameBtn2.setOrigin(0, 0);
		atticGameBtn2.scaleX = -2;
		atticGameBtn2.scaleY = 2;
		atticGameBtn2.alpha = 0.001;
		atticGameBtn2.setDepth(386240);

		// atticTable2042
		const atticTable2042 = this.add.sprite(1230.9, 713.2711, "attic", "DefineSprite_47/DefineSprite_47_0001");
		atticTable2042.setOrigin(0, 0);
		atticTable2042.visible = false;
		atticTable2042.scaleX = -0.9537;
		atticTable2042.scaleY = 0.8119;
		atticTable2042.setDepth(406570);

		// atticTable204States
		const atticTable204States = this.add.sprite(1064, 720, "attic", "atticTable204States0001");
		atticTable204States.setOrigin(0, 0);
		atticTable204States.setDepth(406570);

		// atticGameBtn3
		const atticGameBtn3 = this.add.image(1181.3, 718.7, "attic", "Shape_31");
		atticGameBtn3.setOrigin(0, 0);
		atticGameBtn3.scaleX = -2;
		atticGameBtn3.scaleY = 2;
		atticGameBtn3.alpha = 0.001;
		atticGameBtn3.setDepth(406570);

		// atticTable2012
		const atticTable2012 = this.add.sprite(935, 484.8324, "attic", "DefineSprite_50/DefineSprite_50_0001");
		atticTable2012.setOrigin(0, 0);
		atticTable2012.visible = false;
		atticTable2012.scaleX = -0.8098;
		atticTable2012.scaleY = 0.8507;
		atticTable2012.setDepth(296430);

		// atticTable201States
		const atticTable201States = this.add.sprite(786, 501, "attic", "atticTable201States0001");
		atticTable201States.setOrigin(0, 0);
		atticTable201States.setDepth(296430);

		// atticGameBtn4
		const atticGameBtn4 = this.add.image(897.3, 498.7, "attic", "Shape_31");
		atticGameBtn4.setOrigin(0, 0);
		atticGameBtn4.scaleX = -2;
		atticGameBtn4.scaleY = 2;
		atticGameBtn4.alpha = 0.001;
		atticGameBtn4.setDepth(296430);

		// atticTable2032
		const atticTable2032 = this.add.sprite(875, 664.8324, "attic", "DefineSprite_50/DefineSprite_50_0001");
		atticTable2032.setOrigin(0, 0);
		atticTable2032.visible = false;
		atticTable2032.scaleX = -0.8098;
		atticTable2032.scaleY = 0.8507;
		atticTable2032.setDepth(386400);

		// atticTable203States
		const atticTable203States = this.add.sprite(726, 681, "attic", "atticTable203States0001");
		atticTable203States.setOrigin(0, 0);
		atticTable203States.setDepth(386400);

		// atticGameBtn5
		const atticGameBtn5 = this.add.image(837.3, 678.7, "attic", "Shape_31");
		atticGameBtn5.setOrigin(0, 0);
		atticGameBtn5.scaleX = -2;
		atticGameBtn5.scaleY = 2;
		atticGameBtn5.alpha = 0.001;
		atticGameBtn5.setDepth(386400);

		// attic52
		const attic52 = this.add.image(135.7, 441.8, "attic", "DefineSprite_52");
		attic52.setOrigin(0, 0);
		attic52.setDepth(298111);

		// attic58
		const attic58 = this.add.image(1258.9813, 475.5438, "attic", "attic58Idle0001");
		attic58.setOrigin(0, 0);
		attic58.setDepth(313683);

		// attic57
		const attic57 = this.add.image(1256.9, 475.3, "attic", "Shape_56");
		attic57.setOrigin(0, 0);
		attic57.alpha = 0.001;
		attic57.setDepth(313683);

		// atticForeground
		const atticForeground = this.add.image(-5.5, 237.4, "attic", "DefineSprite_64");
		atticForeground.setOrigin(0, 0);
		atticForeground.setDepth(FOREGROUND_DEPTH);

		// atticWalkingTrigger
		const atticWalkingTrigger = this.add.image(760, 480.1, "attic_walking_trigger");
		atticWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480.1, "attic_walking_trigger");

		// atticLodgeExit
		const atticLodgeExit = this.add.image(1049.9, 576, "attic", "DefineSprite_28");
		atticLodgeExit.setOrigin(0, 0);
		atticLodgeExit.alpha = 0.001;
		this.triggers.push([atticLodgeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_SKI_LODGE, 1146, 562);
		}]);

		// Setting all interactives sprites starts here
		atticGameBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn2.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn3.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn4.setInteractive({ pixelPerfect: true, useHandCursor: true });
		atticGameBtn5.setInteractive({ pixelPerfect: true, useHandCursor: true });
		attic57.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(atticGameBtn, "four_hint", 597.3, 530.7);
		addHint(atticGameBtn2, "four_hint", 441.3, 662.7);
		addHint(atticGameBtn3, "four_hint", 1141.3, 702.7);
		addHint(atticGameBtn4, "four_hint", 857.3, 482.7);
		addHint(atticGameBtn5, "four_hint", 797.3, 662.7);

		atticGameBtn.on("pointerover", () => {
			atticTable200States.setFrame("atticTable200States0002");
		});

		atticGameBtn.on("pointerout", () => {
			atticTable200States.setFrame("atticTable200States0001");
		});

		atticGameBtn4.on("pointerover", () => {
			atticTable201States.setFrame("atticTable201States0002");
		});

		atticGameBtn4.on("pointerout", () => {
			atticTable201States.setFrame("atticTable201States0001");
		});

		atticGameBtn2.on("pointerover", () => {
			atticTable202States.setFrame("atticTable202States0002");
		});

		atticGameBtn2.on("pointerout", () => {
			atticTable202States.setFrame("atticTable202States0001");
		});

		atticGameBtn5.on("pointerover", () => {
			atticTable203States.setFrame("atticTable203States0002");
		});

		atticGameBtn5.on("pointerout", () => {
			atticTable203States.setFrame("atticTable203States0001");
		});

		atticGameBtn3.on("pointerover", () => {
			atticTable204States.setFrame("atticTable204States0002");
		});

		atticGameBtn3.on("pointerout", () => {
			atticTable204States.setFrame("atticTable204States0001");
		});

		atticGameBtn.on("pointerup", () => {
			onTableClick(this, 200);
		});

		atticGameBtn4.on("pointerup", () => {
			onTableClick(this, 201);
		});

		atticGameBtn2.on("pointerup", () => {
			onTableClick(this, 202);
		});

		atticGameBtn5.on("pointerup", () => {
			onTableClick(this, 203);
		});

		atticGameBtn3.on("pointerup", () => {
			onTableClick(this, 204);
		});
		// All interactive events end here

		setupTables(this, "old_attic", { 200: atticTable200States, 201: atticTable201States, 202: atticTable202States, 203: atticTable203States, 204: atticTable204States }, "four");

		playMusic(this, "attic_music");

		super.createContent(966, 560);
	}
}
