import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { SCENE_CATALOG_TREASURE_BOOK, SCENE_UNLOCK_ITEMS_ENTER_CODE } from "../../sceneNames.js";
import { createAnimation, frameName, goToUnlockScene } from "../unlockItemsHelper.js";

const CHEST_ATLAS = "unlockitemsopenchest";
const OPEN_ANIMATION = "unlock-items-chest-lid";
const DUST_ANIMATION = "unlock-items-dust";

const FRAME_TIME = 1000 / 24;
const SMALL_CHEST_SCALE = 0.831;
const CHEST_FRONT_Y = 457;

const BOOK_IN_CHEST = { scale: 0.3199, x: 171.05, y: 230.6 };
const BOOK_OUT = { scale: 0.3199, x: 171.05, y: 56.7 };
const BOOK_RESTING = { scale: 0.3199, x: 171.05, y: 59.3 };
const BOOK_SHRUNK = { scale: 0.3037, x: 176.95, y: 62.75 };
const BOOK_BIG = { scale: 1.09, x: -122.3, y: -33.75 };
const BOOK_OPENED = { scale: 0.998, x: -88.55, y: -13.2 };

const CHEST_POSITION = { scale: 0.954, x: 102.9, y: 24.05 };

export function loadTreasureBookAssets(scene) {
	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.MULTIATLAS,
		name: CHEST_ATLAS,
		paths: ["assets/unlockitems/openchest.json"]
	});

	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.MULTIATLAS,
		name: "treasurebook",
		paths: ["/shared/assets/catalogs/treasurebook/treasurebook.json"]
	});
}

export function createBook(scene) {
	const book = scene.add.image(0, 0, "treasurebook", "treasurebook/cover");
	book.setOrigin(0, 0);
	book.visible = false;

	const { scale, x, y } = getBookSpot(BOOK_IN_CHEST);
	book.setScale(scale);
	book.setPosition(x, y);

	return book;
}

// positions are the ones from the original chest animation
function getBookSpot({ scale, x, y }) {
	const ratio = scale / BOOK_OPENED.scale;
	const toScreen = (position, offset) => (position * CHEST_POSITION.scale + offset) * 2;

	return {
		scale: ratio,
		x: toScreen(x, CHEST_POSITION.x) - ratio * toScreen(BOOK_OPENED.x, CHEST_POSITION.x),
		y: toScreen(y, CHEST_POSITION.y) - ratio * toScreen(BOOK_OPENED.y, CHEST_POSITION.y)
	};
}

export function openChest(scene) {
	scene.tweens.add({
		targets: scene.chest,
		scale: SMALL_CHEST_SCALE,
		duration: 14 * FRAME_TIME,
		ease: "Quad.easeOut",
		onComplete: () => playLid(scene)
	});
}

function playLid(scene) {
	if(!scene.anims.exists(OPEN_ANIMATION)) {
		scene.anims.create({
			key: OPEN_ANIMATION,
			frames: scene.anims.generateFrameNames(CHEST_ATLAS, { prefix: frameName("open"), start: 1, end: 7 }),
			frameRate: 24
		});
	}

	scene.chest.setScale(1);
	scene.chest.play(OPEN_ANIMATION);
	scene.chest.once("animationcomplete", () => showOpenChest(scene));
}

function showOpenChest(scene) {
	const { chest, chestFront, dust } = scene;
	chest.setTexture("unlockitems", frameName("chestOpen"));

	createAnimation(scene, DUST_ANIMATION, "dust", [1, 30], -1);
	dust.visible = true;
	dust.play(DUST_ANIMATION);

	chestFront.visible = true;
	chestFront.setCrop(0, CHEST_FRONT_Y, 1520, 960 - CHEST_FRONT_Y);
	scene.time.delayedCall(8 * FRAME_TIME, () => flyBookOut(scene));
}

function flyBookOut(scene) {
	const { bookCover } = scene;
	const moveTo = (spot, frames, ease = "Linear") => ({ ...getBookSpot(spot), duration: frames * FRAME_TIME, ease: ease });
	bookCover.visible = true;

	scene.tweens.chain({
		targets: bookCover,
		tweens: [
			moveTo(BOOK_OUT, 13, "Quad.easeOut"),
			moveTo(BOOK_RESTING, 1),
			{ ...moveTo(BOOK_SHRUNK, 1), delay: 4 * FRAME_TIME },
			{ ...moveTo(BOOK_BIG, 15, "Quad.easeOut"), onStart: () => scene.children.bringToTop(bookCover) },
			moveTo(BOOK_OPENED, 1)
		],
		onComplete: () => openBook(scene)
	});
}

function openBook(scene) {
	scene.sceneManager.launch(SCENE_CATALOG_TREASURE_BOOK, {
		book: scene.book,
		onPicked: (cart) => goToUnlockScene(scene, SCENE_UNLOCK_ITEMS_ENTER_CODE, { picks: { code: scene.code, cart: cart } }),
		onQuit: () => goToUnlockScene(scene, SCENE_UNLOCK_ITEMS_ENTER_CODE)
	});
}
