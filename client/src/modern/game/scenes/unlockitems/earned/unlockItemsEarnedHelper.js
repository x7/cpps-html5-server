import { loadCardArt } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js";
import { CLOTHING_ICONS, loadIcon } from "../../../penguin/penguinClothing.js";
import { addImage, frameName } from "../unlockItemsHelper.js";
import { getItemSpots } from "./earnedItemSpots.js";

const ICON_SIZE = 88;
const COIN_BAG_SIZE = 126;

const CHEST_Y = 582;
const RISE_HEIGHT = 254;
const RISE_TIME = 292;
const SPREAD_TIME = 333;

const COIN_STYLE = {
	fontFamily: "Arial",
	fontStyle: "bold",
	fontSize: "27.8px",
	color: "#420611",
	align: "center"
};

const AWARD_IMAGES = {
	item: loadItemIcon,
	card: loadCardIcon,
	puffle: getPuffleIcon,
	coins: (scene, coins) => ({ coins })
};

export async function showAwards(scene) {
	const puffles = scene.hasPuffleRoom ? scene.unnamedPuffles.map((kind) => ({ type: "puffle", value: kind })) : [];
	const earned = [...puffles, ...scene.awards];
	if(earned.length === 0) {
		return;
	}

	const spots = getItemSpots(scene, earned.length);
	const awards = earned.slice(0, spots.length);
	const icons = await Promise.all(awards.map(({ type, value }) => AWARD_IMAGES[type](scene, value)));
	if(!scene.sys.isActive()) {
		return;
	}

	icons.forEach((icon, position) => {
		addAward(scene, icon, spots[position]);
	});
}

function loadItemIcon(scene, itemId) {
	return new Promise((resolve) => {
		const onLoaded = (key) => resolve({ key, frame: `icons/${itemId}` });
		loadIcon(scene, itemId, CLOTHING_ICONS, onLoaded).then((found) => {
			if(!found) {
				resolve(null);
			}
		});
	});
}

function loadCardIcon(scene, cardId) {
	return new Promise((resolve) => {
		loadCardArt(scene, cardId, (key) => resolve({ key }));
	});
}

function getPuffleIcon(scene, kind) {
	return { key: "unlockitems", frame: frameName(`puffle/${kind}`) };
}

function addAward(scene, icon, spot) {
	const holder = addImage(scene, 0, 0, "holder");
	holder.setOrigin(0.5, 0.5);

	const container = scene.add.container(scene.scale.width / 2, CHEST_Y, [holder]);
	if(icon != null) {
		container.add(createAwardImage(scene, icon));
	}

	scene.awardLayer.add(container);
	scene.tweens.chain({
		targets: container,
		tweens: [
			{ y: CHEST_Y - RISE_HEIGHT, duration: RISE_TIME },
			{ ...spot, duration: SPREAD_TIME }
		]
	});
}

function createAwardImage(scene, icon) {
	if(icon.coins != null) {
		return createCoin(scene, icon.coins);
	}

	const image = scene.add.image(0, 0, icon.key, icon.frame);
	image.setScale(ICON_SIZE / Math.max(image.frame.cutWidth, image.frame.cutHeight));

	return image;
}

function createCoin(scene, coins) {
	const bag = addImage(scene, 0, 0, "coin");
	bag.setOrigin(0.5, 0.5);

	const label = scene.add.text(0, 7.7, String(coins), COIN_STYLE);
	label.setOrigin(0.5, 0);

	const coin = scene.add.container(0, 0, [bag, label]);
	coin.setScale(ICON_SIZE / COIN_BAG_SIZE);

	return coin;
}
