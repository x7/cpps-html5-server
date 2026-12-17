import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";
import { launchWaddleGame } from "../../../../../shared/game/scenes/waddle/waddleRoomHelper.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getColorTint } from "../../../penguin/penguinClothing";

const CARD_SPOTS = {
	2: [
		{ x: -132, y: -87, card: "slanted" },
		{ x: 117, y: 92, card: "slanted", flipped: true }
	],
	3: [
		{ x: -132, y: -87, card: "slanted" },
		{ x: 135, y: -82, card: "slanted", flipped: true },
		{ x: 1, y: 113, card: "slanted", versusCard: "bottom", flipped: true }
	],
	4: [
		{ x: 6, y: -112, card: "top" },
		{ x: 151, y: -1, card: "slanted", flipped: true },
		{ x: 5, y: 113, card: "bottom", flipped: true },
		{ x: -145, y: -1, card: "slanted" }
	]
};

export function createCards(scene) {
	const seats = scene.room.waddleSetups[scene.waddle].seats;

	return CARD_SPOTS[seats.length].map((spot) => createCard(scene, spot));
}

function createCard(scene, spot) {
	const paper = scene.add.image(0, 0, "cardwaddle", `${spot.card}/paper`);
	const body = scene.add.image(0, 0, "cardwaddle", `${spot.card}/body`);
	const face = scene.add.sprite(0, 0, "cardwaddle", `${spot.card}/lines`);
	const waitingPenguin = scene.add.sprite(0, 0, "cardwaddle", `${spot.card}/waiting:0`);
	playAnimation(waitingPenguin, `${spot.card}/waiting`, 20, -1);

	const art = scene.add.container(spot.x, spot.y, [paper, body, face, waitingPenguin]);
	if(spot.flipped) {
		art.scaleX = -1;
	}

	const name = scene.add.text(spot.x, spot.y + 44, "", {
		fontFamily: "cpCCComicrazy",
		fontSize: "17px",
		color: "#ffffff",
		stroke: "#000000",
		strokeThickness: 5
	});
	name.setOrigin(0.5);

	if(spot.card === "slanted") {
		body.setFrame("calm/body");
		playAnimation(face, "calm/lines", 147, -1);
	}

	return { spot, art, paper, body, face, waitingPenguin, name };
}

function playAnimation(sprite, name, frameCount, repeat) {
	const frames = sprite.scene.anims.generateFrameNames("cardwaddle", { prefix: `${name}:`, start: 0, end: frameCount - 1 });
	sprite.anims.create({ key: `cardwaddle/${name}`, frames, frameRate: 24, repeat });
	sprite.play(`cardwaddle/${name}`);
}

export function refreshCards(scene) {
	const players = getWaitingPlayers(scene);
	scene.cards.forEach((card, idx) => {
		showPlayer(card, players[idx]);
	});
}

// your own penguin always gets the first card
function getWaitingPlayers(scene) {
	const client = ClientPenguin.getClient();
	const seats = scene.room.waddles[scene.waddle] ?? [];
	const ownSeat = scene.room.activeWaddle?.seat;
	const others = seats.filter((player, seat) => seat !== ownSeat);

	return [{ displayName: getDisplayName(client.getUsername()), color: client.getColor() }, ...others];
}

function showPlayer(card, player) {
	const isWaiting = player == null;
	card.waitingPenguin.visible = isWaiting;
	card.body.visible = !isWaiting;
	card.face.visible = !isWaiting;
	card.name.setText(player?.displayName ?? "");
	if(!isWaiting) {
		card.body.setTint(getColorTint(player.color));
	}
}

export function showVersus(scene) {
	const { players } = scene.room.waddleStart;
	scene.windowBackground.setFrame(`background/versus${players.length}`);
	scene.versusText.visible = true;
	scene.closeButton.visible = false;
	scene.cards.forEach((card, idx) => {
		showFightingCard(card);
		showPlayer(card, players[idx]);
	});

	playFlash(scene.flash);
	scene.time.delayedCall(4000, () => {
		launchWaddleGame(scene.room, scene.room.waddleStart);
	});
}

function showFightingCard({ spot, paper, body, face }) {
	const card = spot.versusCard ?? spot.card;
	face.stop();
	paper.setFrame(`${card}/paper`);
	body.setFrame(`${card}/body`);
	face.setFrame(`${card}/lines`);
}

function playFlash(flash) {
	flash.visible = true;
	playAnimation(flash, "flash", 15, 0);
	flash.once("animationcomplete", () => {
		flash.visible = false;
	});
}
