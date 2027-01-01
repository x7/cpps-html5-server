import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { getAwardList } from '../../../../../shared/game/redemption/awardList.js';
import { SCENE_UNLOCK_ITEMS_EARNED, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, closeUnlockItems, createAnimation, createChestBackground, goToUnlockScene, loadUnlockItemsAssets, setupButton } from '../unlockItemsHelper.js';
import { createPufflePanel } from "./pufflePanel.js";
import { showAwards } from "./unlockItemsEarnedHelper.js";

export class UnlockItemsEarnedScene extends BaseScene {
	constructor() {
		super(SCENE_UNLOCK_ITEMS_EARNED);
	}

	init(data) {
		super.init(data);
		this.awards = getAwardList(data.awards);
		this.unnamedPuffles = [...data.awards.puffles];
		this.hasPuffleRoom = data.hasPuffleRoom;
	}

	preloadContent() {
		loadUnlockItemsAssets(this);

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});
	}

	createContent() {
		createChestBackground(this, { chestFrame: "chestOpen" });

		createAnimation(this, "unlock-items-dust", "dust", [1, 30], -1);
		const dust = this.add.sprite(477, 285, "unlockitems", "unlock-items/dust0001");
		dust.setOrigin(0, 0);
		dust.play("unlock-items-dust");

		this.awardLayer = this.add.container(0, 0);
		showAwards(this);

		this.congratsView = addImage(this, 470, 530, "congrats");
		const another = addImage(this, 502, 732, "earnedAnother");
		const play = addImage(this, 762, 732, "earnedPlay");
		const buttonText = addImage(this, 521, 757, "earnedText");
		this.buttonsView = this.add.container(0, 0, [another, play, buttonText]);

		setupButton(another, "earnedAnother", () => {
			goToUnlockScene(this, SCENE_UNLOCK_ITEMS_ENTER_CODE);
		});

		setupButton(play, "earnedPlay", () => {
			closeUnlockItems(this);
		});

		createPufflePanel(this);
	}
}
