import { onWaddleTrigger, setupWaddles } from "../../waddles/waddleHelper.js";
import { showPrompt } from "../../../prompt/promptHelper.js";
import { ClientPenguin } from "../../../../penguin/clientPenguin.js";
import { SCENE_GAME_CARD_JITSU } from "../../../sceneNames.js";
import { getMatSeats } from "../../../../../../shared/game/scenes/waddle/waddleSeats.js";

const STARTER_DECK = 821;
const STARTER_DECK_PROMPT = "You need a deck of Cards to play.\nPlease see the Sensei first.";

const CARD_JITSU = {
	scene: SCENE_GAME_CARD_JITSU,
	title: "Card-Jitsu",
	prompt: "Would you like to play\nCard-Jitsu?",
	loading: "Loading Card-Jitsu"
};

const SEAT_DISTANCE_FROM_MIDDLE = 66;
const STEP_OFF_DISTANCE = 60;

export function setupMats(scene, matTriggers) {
	const waddles = {};
	for(const [id, matTrigger] of Object.entries(matTriggers)) {
		waddles[id] = { seats: getMatSeats(matTrigger, SEAT_DISTANCE_FROM_MIDDLE), stepOff: { x: 0, y: -STEP_OFF_DISTANCE } };
	}

	setupWaddles(scene, CARD_JITSU, waddles);
}

export function onCardWaddle(scene, id) {
	joinWithDeck(scene, id, STARTER_DECK, STARTER_DECK_PROMPT);
}

export function joinWithDeck(scene, id, deck, deckPrompt) {
	const hasDeck = ClientPenguin.getClient().getInventory().some((item) => Number(item.id) === deck);
	if(!hasDeck) {
		showPrompt("ok", deckPrompt);
		return;
	}

	onWaddleTrigger(scene, id);
}
