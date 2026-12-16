import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { SCENE_UNLOCK_ITEMS_EARNED, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, closeUnlockItems, createAnimation, createChestBackground, goToUnlockScene, loadUnlockItemsAssets, setupButton } from '../unlockItemsHelper.js';
import { showAwards } from "./unlockItemsEarnedHelper.js";

export class UnlockItemsEarnedScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_EARNED);
	}

	init(data) {
		super.init(data);
		this.awards = data.awards ?? [];
		this.coins = data.coins ?? 0;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);
	}

	createContent() {
		createChestBackground(this, { chestFrame: "chestOpen" });

		createAnimation(this, "unlock-items-dust", "dust", [1, 30], -1);
		const dust = this.add.sprite(477, 285, "unlockitems", "unlock-items/dust0001");
		dust.setOrigin(0, 0);
		dust.play("unlock-items-dust");

		this.awardLayer = this.add.container(0, 0);
		showAwards(this);

		addImage(this, 470, 530, "congrats");
		const another = addImage(this, 502, 732, "earnedAnother");
		const play = addImage(this, 762, 732, "earnedPlay");
		addImage(this, 521, 757, "earnedText");

		setupButton(another, "earnedAnother", () => {
			goToUnlockScene(this, SCENE_UNLOCK_ITEMS_ENTER_CODE);
		});

		setupButton(play, "earnedPlay", () => {
			closeUnlockItems(this);
		});
	}
}
