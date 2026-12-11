import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { CLOTHING_ICONS, loadIcon } from '../../../penguin/penguinClothing.js';
import { SCENE_UNLOCK_ITEMS_EARNED, SCENE_UNLOCK_ITEMS_ENTER_CODE } from '../../sceneNames.js';
import { addImage, closeUnlockItems, createAnimation, createChestBackground, goToUnlockScene, loadUnlockItemsAssets, setupButton } from '../unlockItemsHelper.js';

const THUMB_SIZE = 88;
const COIN_SIZE = 126;
const RISE_TIME = 292;
const SPREAD_TIME = 333;

const EVEN_ITEMS = {
	start: [753.4, 582.3],
	rise: [753.2, 328.3],
	slots: [
		[684, 268.2], [834.8, 268.2], [533.2, 268.2], [985.6, 268.2], [684, 110.5], [834.8, 110.5], [533.2, 110.5], [985.6, 110.5],
		[382.4, 268.2], [1136.4, 268.2], [382.4, 110.5], [1136.4, 110.5], [231.3, 268.2], [1287, 268.2], [80.4, 268.2], [1438.6, 268.2],
		[684, 427.3], [834.8, 427.3], [533.2, 427.3], [985.6, 427.3], [382.4, 427.3], [1136.4, 427.3], [231.7, 427.3], [1287.2, 427.3],
		[80.4, 427.1], [1438.6, 426.4]
	]
};

const ODD_ITEMS = {
	start: [753.3, 595],
	rise: [753.3, 328],
	slots: [
		[760.3, 277.4], [596.1, 277.4], [924.5, 277.4], [431.9, 277.4], [1088.8, 277.4], [677.5, 111.3], [864.4, 111.3], [490.6, 111.3],
		[1051.3, 111.3], [303.7, 111.3], [1238.2, 111.3], [267.6, 277.4], [1253, 277.4], [103.3, 277.4], [1417.1, 277.4], [683.1, 436],
		[832.4, 436], [533.8, 436], [981.6, 436], [384.6, 436], [1130.9, 436], [235.3, 436], [1280.2, 436], [85.9, 436],
		[1430.2, 436]
	]
};

const COIN_STYLE = { fontFamily: "Arial", fontStyle: "bold", fontSize: "27.8px", color: "#420611", align: "center" };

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
		this.showAwards();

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

	async showAwards() {
		const list = [...this.awards];
		if(this.coins > 0) {
			list.push("c" + this.coins);
		}

		const layout = list.length % 2 == 0 ? EVEN_ITEMS : ODD_ITEMS;
		const awards = list.slice(0, layout.slots.length);
		const icons = await Promise.all(awards.map((award) => this.loadAwardIcon(award)));
		if(!this.sys.isActive()) {
			return;
		}

		icons.forEach((icon, idx) => {
			this.addAward(icon, layout, layout.slots[idx]);
		});
	}

	loadAwardIcon(award) {
		if(typeof award == "string") {
			return Promise.resolve(null);
		}

		return new Promise((resolve) => {
			loadIcon(this, award, CLOTHING_ICONS, (key) => resolve({ key: key, frame: `icons/${award}` })).then((found) => {
				if(!found) {
					resolve(null);
				}
			});
		});
	}

	addAward(icon, layout, slot) {
		const holder = addImage(this, 0, 0, "holder");
		holder.setOrigin(0.5, 0.5);

		const container = this.add.container(layout.start[0], layout.start[1], [holder, this.createAwardImage(icon)]);
		this.awardLayer.add(container);
		this.tweens.chain({
			targets: container,
			tweens: [
				{ x: layout.rise[0], y: layout.rise[1], duration: RISE_TIME },
				{ x: slot[0], y: slot[1], duration: SPREAD_TIME }
			]
		});
	}

	createAwardImage(icon) {
		if(icon == null) {
			return this.createCoin();
		}

		const image = this.add.image(0, 0, icon.key, icon.frame);
		image.setScale(THUMB_SIZE / Math.max(image.frame.cutWidth, image.frame.cutHeight));

		return image;
	}

	createCoin() {
		const bag = addImage(this, 0, 0, "coin");
		bag.setOrigin(0.5, 0.5);

		const label = this.add.text(0, 7.7, String(this.coins), COIN_STYLE);
		label.setOrigin(0.5, 0);

		const coin = this.add.container(0, 0, [bag, label]);
		coin.setScale(THUMB_SIZE / COIN_SIZE);

		return coin;
	}
}
