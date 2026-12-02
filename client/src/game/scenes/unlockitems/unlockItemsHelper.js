import { ASSET_TYPES } from '../../assets/assetTypes.js';
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';
import { SCENE_SERVER_SELECTION, SCENE_UNLOCK_ITEMS_ERROR } from '../sceneNames.js';

const ATLAS = "unlockitems";

export function frameName(name) {
	return `unlock-items/${name}`;
}

export function loadUnlockItemsAssets(scene) {
	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.PACK,
		name: ATLAS,
		paths: ["assets/unlockitems/unlockitems-pack.json"]
	});

	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.BITMAP_FONT,
		name: "BurbankSmallBold",
		paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
	});
}

export function addImage(scene, x, y, name) {
	const image = scene.add.image(x, y, ATLAS, frameName(name));
	image.setOrigin(0, 0);

	return image;
}

// swaps to the Over / Down frames like a flash button
export function setupButton(button, name, onClick) {
	button.setInteractive({ pixelPerfect: true, useHandCursor: true });

	button.on("pointerover", () => {
		button.setFrame(frameName(`${name}Over`));
	});

	button.on("pointerout", () => {
		button.setFrame(frameName(name));
	});

	button.on("pointerdown", () => {
		button.setFrame(frameName(`${name}Down`));
	});

	button.on("pointerup", () => {
		button.setFrame(frameName(`${name}Over`));
		onClick();
	});
}
s
export function createChestBackground(scene, { chestFrame = "chest0026", onBookTab = null, onCodeTab = null } = {}) {
	addImage(scene, 0, 0, "background");
	const chest = scene.add.sprite(0, 0, ATLAS, frameName(chestFrame));
	chest.setOrigin(0, 0);
	addImage(scene, 35, 34, "badge");

	const close = addImage(scene, 1444, 15, "close1");
	close.setInteractive({ pixelPerfect: true, useHandCursor: true });

	close.on("pointerover", () => {
		close.setFrame(frameName("close2"));
	});

	close.on("pointerout", () => {
		close.setFrame(frameName("close1"));
	});

	close.on("pointerdown", () => {
		close.setFrame(frameName("close3"));
	});

	close.on("pointerup", () => {
		closeUnlockItems(scene);
	});

	if(onBookTab == null) {
		return chest;
	}

	const bookTab = addImage(scene, 459, 477, "bookTab");
	const codeTab = addImage(scene, 756, 477, "codeTab");
	setupButton(bookTab, "bookTab", onBookTab);
	setupButton(codeTab, "codeTab", onCodeTab);

	return chest;
}

export function goToUnlockScene(scene, sceneKey, data = {}) {
	scene.sceneManager.start(sceneKey, data);
}

export function closeUnlockItems(scene) {
	const key = scene.scene.key;
	displayLoading(key, "Loading Server Selection");
	removeLoading({
		currentScene: key,
		goToScene: SCENE_SERVER_SELECTION,
		goToSceneText: null,
		callback: null
	});
}

export function showUnlockItemsError(scene, message) {
	scene.sceneManager.pause(scene.scene.key);
	scene.sceneManager.launch(SCENE_UNLOCK_ITEMS_ERROR, { message: message, parentScene: scene.scene.key });
}

export function createTextInput(scene, x, y, { maxLength = 16, pattern = null, onSubmit = null } = {}) {
	const style = `
		box-sizing: border-box;
		width: 300px;
		height: 50px;
		font-size: 30px;
		font-family: Arial, sans-serif;
		font-weight: bold;
		text-align: center;
		color: #000000;
		background: transparent;
		border: none;
		outline: none;
		box-shadow: none;
	`;

	// the login screen hides the dom layer when it leaves
	scene.game.domContainer.style.display = 'block';

	const input = scene.add.dom(x, y, 'input', style);
	input.node.type = 'text';
	input.node.autocomplete = 'off';
	input.node.spellcheck = false;
	input.node.maxLength = maxLength;

	input.node.addEventListener("input", () => {
		if(pattern == null) {
			return;
		}

		input.node.value = input.node.value.replace(pattern, "");
	});

	input.node.addEventListener("keydown", (event) => {
		if(event.key != "Enter" || onSubmit == null) {
			return;
		}

		event.preventDefault();
		onSubmit(input.node.value);
	});

	scene.events.once("shutdown", () => input.destroy());

	return input;
}
