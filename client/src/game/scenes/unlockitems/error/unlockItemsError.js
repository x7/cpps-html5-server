import { BaseScene } from '../../baseScene.js';
import { SCENE_UNLOCK_ITEMS_ERROR } from '../../sceneNames.js';
import { addImage, loadUnlockItemsAssets, setupButton } from '../unlockItemsHelper.js';

export class UnlockItemsErrorScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_ERROR);
	}

	init(data = {}) {
		this.message = data.message ?? "";
		this.parentScene = data.parentScene ?? null;
		data["launchScene"] = true;
		super.init(data);
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		this.game.domContainer.style.display = 'none';

		const blocker = addImage(this, 0, 0, "errorBlock");
		blocker.setInteractive();

		addImage(this, 406, 260, "errorPanel");

		const message = this.add.bitmapText(763, 384, "BurbankSmallBold", "", 36);
		message.setOrigin(0.5, 0);
		message.setMaxWidth(600);
		message.setCenterAlign();
		message.text = this.message;

		const ok = addImage(this, 601, 554, "errorButton");
		addImage(this, 742, 594, "errorButtonText");

		setupButton(ok, "errorButton", () => {
			this.close();
		});

		this.sceneManager.sendToTop(SCENE_UNLOCK_ITEMS_ERROR);
	}

	close() {
		this.game.domContainer.style.display = 'block';
		this.sceneManager.stop(SCENE_UNLOCK_ITEMS_ERROR);

		if(this.parentScene != null) {
			this.sceneManager.resume(this.parentScene);
		}
	}
}
