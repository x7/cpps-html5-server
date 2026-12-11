import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, createAnimation, createChestBackground, goToUnlockScene, loadUnlockItemsAssets } from '../unlockItemsHelper.js';
import { subscribeRedemptionPackets } from '../../../../network/packets/penguin/redemptionPacket.js';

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

		createAnimation(this, "unlock-items-chest-open", "chest", [2, 26], 0);
		chest.play("unlock-items-chest-open");
		subscribeRedemptionPackets();
	}
}
