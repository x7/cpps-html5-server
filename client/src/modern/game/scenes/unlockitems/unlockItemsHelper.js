import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { getSceneManager } from '../../../main.js';
import { displayLoading, removeLoading } from '../loading/loadingHelper.js';
import { SCENE_ERROR, SCENE_GOLDEN_CODE, SCENE_SERVER_SELECTION, SCENE_UNLOCK_ITEMS, SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_EARNED, SCENE_UNLOCK_ITEMS_ENTER_CODE, SCENE_UNLOCK_ITEMS_TREASURE_BOOK } from '../sceneNames.js';
import { displayError } from '../error/errorHelper.js';
import { sendBookQuestionPacket } from '../../../network/packets/penguin/redemptionPacket.js';
import { reloadToLogin } from "../../../../shared/game/login/loginRedirect.js";
import { showReward } from "../../../../shared/game/redemption/goldencode/goldenCodeReward.js";
import { addButtonStates } from "../../../../shared/game/scenes/buttonHelper.js";

const ATLAS = "unlockitems";
const SPINNER_ANIMATION = "unlock-items-spinner";
const REDEEM_AFTER_LOGIN = "redeemAfterLogin";
const WAITING_SCENES = [SCENE_UNLOCK_ITEMS_ENTER_CODE, SCENE_UNLOCK_ITEMS_CHOOSE_BOOK, SCENE_UNLOCK_ITEMS_BOOK_QUESTION, SCENE_UNLOCK_ITEMS_EARNED, SCENE_GOLDEN_CODE];

export function frameName(name) {
	return `unlock-items/${name}`;
}

export function loadUnlockItemsAssets(scene) {
	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.MULTIATLAS,
		name: ATLAS,
		paths: ["assets/unlockitems/unlockitems.json"]
	});

	scene.assetManager.load({
		scene: scene,
		type: ASSET_TYPES.BITMAP_FONT,
		name: "BurbankSmallBold",
		paths: ["assets/fonts/BurbankSmallBold.png", "assets/fonts/BurbankSmallBold.xml"]
	});
}

export function createAnimation(scene, key, name, frames, repeat) {
	if(scene.anims.exists(key)) {
		return;
	}

	scene.anims.create({
		key: key,
		frames: scene.anims.generateFrameNames(ATLAS, { prefix: frameName(name), start: frames[0], end: frames[1], zeroPad: 4 }),
		frameRate: 24,
		repeat: repeat
	});
}

export function addImage(scene, x, y, name) {
	const image = scene.add.image(x, y, ATLAS, frameName(name));
	image.setOrigin(0, 0);

	return image;
}

export function setupButton(button, name, onClick) {
	button.setInteractive({ pixelPerfect: true, useHandCursor: true });
	addButtonStates(button, frameName(name));
	button.on("pointerup", onClick);
}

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

export function logOutToUnlockItems() {
	sessionStorage.setItem(REDEEM_AFTER_LOGIN, "true");
	reloadToLogin();
}

export function takeSceneAfterLogin() {
	const wantsRedeem = sessionStorage.getItem(REDEEM_AFTER_LOGIN) != null;
	sessionStorage.removeItem(REDEEM_AFTER_LOGIN);

	if(wantsRedeem) {
		return { goToScene: SCENE_UNLOCK_ITEMS, goToSceneText: "Loading Unlock Items" };
	}

	return { goToScene: SCENE_SERVER_SELECTION, goToSceneText: "Loading Server Selection" };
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

export function showWait(scene) {
	if(scene.wait == null) {
		scene.wait = createWaitView(scene);
	}

	scene.wait.view.visible = true;
	scene.wait.spinner.play(SPINNER_ANIMATION);
	setInputsVisible(scene, false);
}

export function hideWait(scene) {
	scene.wait.view.visible = false;
	scene.wait.spinner.stop();
}

export function setInputsVisible(scene, visible) {
	scene.game.domContainer.style.display = visible ? "block" : "none";
}

export function showUnlockItemsError(scene, key) {
	setInputsVisible(scene, false);
	displayError({ key: key });

	getSceneManager().get(SCENE_ERROR).events.once("shutdown", () => {
		setInputsVisible(scene, true);
	});
}

function createWaitView(scene) {
	const block = addImage(scene, 0, 0, "background");
	block.setInteractive();

	const chest = addImage(scene, 0, 0, "chest0001");
	const badge = addImage(scene, 35, 34, "badge");

	createAnimation(scene, SPINNER_ANIMATION, "spinner", [1, 20], -1);
	const spinner = scene.add.sprite(719, 627, ATLAS, frameName("spinner0001"));
	spinner.setOrigin(0, 0);

	scene.events.once("shutdown", () => {
		scene.wait = null;
	});

	return { view: scene.add.container(0, 0, [block, chest, badge, spinner]), spinner: spinner };
}

export function getWaitingScene() {
	const sceneManager = getSceneManager();
	const waitingKey = WAITING_SCENES.find((sceneKey) => sceneManager.isActive(sceneKey) && sceneManager.get(sceneKey).wait?.view.visible);

	return waitingKey == null ? null : sceneManager.get(waitingKey);
}

export function requestBookQuestion(scene, bookId) {
	scene.bookId = bookId;
	showWait(scene);
	sendBookQuestionPacket(bookId);
}

export function handleBookQuestion(scene, packet) {
	hideWait(scene);

	if(!packet.success) {
		showUnlockItemsError(scene, packet.errorKey);
		return;
	}

	goToUnlockScene(scene, SCENE_UNLOCK_ITEMS_BOOK_QUESTION, { bookId: scene.bookId, question: packet.question });
}

export function handleRedeemResponse(scene, packet) {
	hideWait(scene);

	if(!packet.success) {
		showUnlockItemsError(scene, packet.errorKey);
		return;
	}

	if(packet.book != null) {
		goToUnlockScene(scene, SCENE_UNLOCK_ITEMS_TREASURE_BOOK, { code: scene.code, book: packet.book });
		return;
	}

	if(packet.golden != null) {
		goToUnlockScene(scene, SCENE_GOLDEN_CODE, { code: scene.code, ranks: packet.golden.ranks });
		return;
	}

	if(packet.goldenReward != null) {
		showReward(scene, packet.goldenReward);
		return;
	}

	goToUnlockScene(scene, SCENE_UNLOCK_ITEMS_EARNED, { awards: packet.awards, hasPuffleRoom: packet.puffleRoom });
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
		if(event.key !== "Enter" || onSubmit == null) {
			return;
		}

		event.preventDefault();
		onSubmit(input.node.value);
	});

	scene.events.once("shutdown", () => input.destroy());

	return input;
}
