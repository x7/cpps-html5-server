import { sendRedemptionPufflePacket } from "../../../../network/packets/penguin/redemptionPacket.js";
import { addNameInput } from "../../catalogs/adopt/nameInput.js";
import { REDEMPTION_CODE_ALREADY_REDEEMED, REDEMPTION_PUFFLES_MAX, REDEMPTION_PUFFLE_INVALID } from "../../error/errorTypes.js";
import { addImage, hideWait, setInputsVisible, setupButton, showUnlockItemsError, showWait } from "../unlockItemsHelper.js";

const MIDDLE_X = 751;
const BOX = { x: 473, y: 534, height: 186 };
const NAME_BOX = { x: 594, y: 603 };
const NEXT_BUTTON = { x: 579, y: 735 };
const LINE_SPACING = 5;

const NAME_INPUT = { x: 751, y: 633, width: 294, height: 54, fontSize: 26, align: "center", color: "#000000" };
const TITLE_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#ffffff" };
const TEXT_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#ffffff", align: "center", wordWrap: { width: 528 } };
const SHADOW_STYLE = { ...TEXT_STYLE, color: "#631416" };

const PUFFLE_ADDED = "Your new puffle has been added to your igloo.";
const MAX_PUFFLES = "You already have the max number of puffles.";
const OTHERS_ADDED = "All other items have been\nadded to your inventory.";

export function createPufflePanel(scene) {
	createNamingView(scene);
	createMessageView(scene);

	if(scene.unnamedPuffles.length == 0) {
		showView(scene, "congratsView");
		return;
	}

	if(!scene.hasPuffleRoom) {
		showMaxPuffles(scene);
		return;
	}

	showNaming(scene);
}

function createNamingView(scene) {
	const next = addImage(scene, NEXT_BUTTON.x, NEXT_BUTTON.y, "puffleNext");
	setupButton(next, "puffleNext", () => submitName(scene));

	scene.namingView = scene.add.container(0, 0, [
		addImage(scene, BOX.x, BOX.y, "puffleBox"),
		addImage(scene, NAME_BOX.x, NAME_BOX.y, "puffleNameBox"),
		addText(scene, 556, "Give your new puffle a name.", TEXT_STYLE),
		next,
		addText(scene, 757, "Next", SHADOW_STYLE),
		addText(scene, 755, "Next", TEXT_STYLE)
	]);

	scene.nameInput = addNameInput(scene, NAME_INPUT);
	scene.nameInput.node.addEventListener("input", () => {
		scene.nameInput.node.value = scene.nameInput.node.value.replace(/[^a-zA-Z]/g, "");
	});

	scene.nameInput.node.addEventListener("keydown", (event) => {
		if(event.key === "Enter") {
			event.preventDefault();
			submitName(scene);
		}
	});
}

function createMessageView(scene) {
	scene.messageTitle = addText(scene, 0, "Congratulations!", TITLE_STYLE);
	scene.messageText = addText(scene, 0, "", TEXT_STYLE);
	scene.messageView = scene.add.container(0, 0, [addImage(scene, BOX.x, BOX.y, "puffleBox"), scene.messageTitle, scene.messageText]);
}

function addText(scene, y, text, style) {
	const label = scene.add.text(MIDDLE_X, y, text, style);
	label.setOrigin(0.5, 0);

	return label;
}

function showView(scene, name) {
	for(const view of ["congratsView", "namingView", "messageView"]) {
		scene[view].visible = view === name;
	}

	scene.buttonsView.visible = name !== "namingView";
	scene.nameInput.setVisible(name === "namingView");
}

function showNaming(scene) {
	showView(scene, "namingView");
	scene.nameInput.node.value = "";
	scene.nameInput.node.focus();
}

function showMessage(scene, title, text) {
	const { messageTitle, messageText } = scene;
	messageTitle.setText(title);
	messageText.setText(text);

	const titleHeight = title === "" ? 0 : messageTitle.height + LINE_SPACING;
	messageTitle.y = BOX.y + (BOX.height - titleHeight - messageText.height) / 2;
	messageText.y = messageTitle.y + titleHeight;
	showView(scene, "messageView");
}

function showMaxPuffles(scene) {
	const hasOtherAwards = scene.awards.length > 0;
	showMessage(scene, hasOtherAwards ? "Congratulations!" : "", hasOtherAwards ? `${MAX_PUFFLES}\n${OTHERS_ADDED}` : MAX_PUFFLES);
}

function submitName(scene) {
	const name = scene.nameInput.node.value;
	if(name.length === 0) {
		showUnlockItemsError(scene, REDEMPTION_PUFFLE_INVALID);
		return;
	}

	showWait(scene);
	sendRedemptionPufflePacket(scene.unnamedPuffles[0], name);
}

export function handlePuffleResponse(scene, packet) {
	hideWait(scene);
	setInputsVisible(scene, true);

	if(!packet.success) {
		showNameError(scene, packet.errorKey);
		return;
	}

	scene.unnamedPuffles.shift();
	if(scene.unnamedPuffles.length > 0) {
		showNaming(scene);
		return;
	}

	showMessage(scene, "Congratulations!", PUFFLE_ADDED);
}

function showNameError(scene, errorKey) {
	if(errorKey === REDEMPTION_PUFFLES_MAX) {
		showMaxPuffles(scene);
		return;
	}

	if(errorKey === REDEMPTION_CODE_ALREADY_REDEEMED) {
		showView(scene, "congratsView");
	}

	showUnlockItemsError(scene, errorKey);
}
