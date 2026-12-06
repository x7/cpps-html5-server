import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createChestBackground, frameName, goToUnlockScene, loadUnlockItemsAssets } from '../unlockItemsHelper.js';

export class UnlockItemsScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS);
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		const chest = createChestBackground(this, {
			chestFrame: "chest0001",
			onBookTab: () => goToUnlockScene(this, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK),
			onCodeTab: () => goToUnlockScene(this, SCENE_UNLOCK_ITEMS_ENTER_CODE)
		});

		addImage(this, 460, 553, "panel");
		addImage(this, 527, 506, "startText");

		if(!this.anims.exists("unlock-items-chest-open")) {
			this.anims.create({
				key: "unlock-items-chest-open",
				frames: this.anims.generateFrameNames("unlockitems", { prefix: frameName("chest"), start: 2, end: 26, zeroPad: 4 }),
				frameRate: 24,
				repeat: 0
			});
		}

		chest.play("unlock-items-chest-open");
	}
}
