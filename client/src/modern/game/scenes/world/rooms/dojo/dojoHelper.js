import { onWaddleTrigger, setupWaddles } from "../../waddles/waddleHelper";
import { isNewTriggerEntry } from "../../triggers/triggerHelper";
import { displayError } from "../../../error/errorHelper";
import { SCENE_GAME_CARD_JITSU, SCENE_INTERFACE_CARD_WADDLE } from "../../../sceneNames.js";
import { BOTTOM_LEFT_MAT, BOTTOM_RIGHT_MAT } from "../../../../../../shared/game/scenes/waddle/waddleIds.js";
import { getMatSeats } from "../../../../../../shared/game/scenes/waddle/waddleSeats.js";
import { isMember, showMembersOnly } from "../../../../../../shared/game/membership/membership.js";
import { blendStones } from "../../../../../../shared/game/scenes/ninjaStones.js";
import { getRoomDepth } from "../../../../../../shared/game/roomDepth.js";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";

const STARTER_DECK_PROMPT = "You need a deck of Cards to play.\nPlease see the Sensei first.";

const CARD_JITSU = {
	scene: SCENE_GAME_CARD_JITSU,
	widget: SCENE_INTERFACE_CARD_WADDLE,
	prompt: "Would you like to play\nCard-Jitsu?",
	loading: "Loading Card-Jitsu"
};

const SEAT_DISTANCE_FROM_MIDDLE = 61;
const SEAT_HEIGHT = 12;
const STEP_OFF_DISTANCE = 60;
const BOTTOM_MATS = [BOTTOM_LEFT_MAT, BOTTOM_RIGHT_MAT];

const GLOW_DEPTH_IN_ROW = 400;
const GLOW_SPACING = 6;
const STONE_GLOWS = {
	fire: { top: 684, count: 17 },
	water: { top: 654, count: 10 }
};

export function joinMemberDojo(scene, room, x, y, popup) {
    if(isMember()) {
        onJoinRoomTrigger(room, x, y);
        return;
    }

    if(isNewTriggerEntry(scene, room)) {
        showMembersOnly(scene, popup);
    }
}

export function setupMats(scene, matTriggers) {
	const waddles = {};
	for(const [id, matTrigger] of Object.entries(matTriggers)) {
		waddles[id] = { seats: getMatSeats(matTrigger, SEAT_DISTANCE_FROM_MIDDLE, SEAT_HEIGHT), stepOff: getStepOff(Number(id)) };
	}

	setupWaddles(scene, CARD_JITSU, waddles);
}

function getStepOff(id) {
	if(BOTTOM_MATS.includes(id)) {
		return { x: 0, y: STEP_OFF_DISTANCE };
	}

	return { x: 0, y: -STEP_OFF_DISTANCE };
}

export function onCardWaddle(scene, id, deckPrompt = STARTER_DECK_PROMPT) {
	if(scene.hasDeck) {
		onWaddleTrigger(scene, id);
		return;
	}

	if(isNewTriggerEntry(scene, `waddle${id}`)) {
		displayError({ errorMessage: deckPrompt });
	}
}

export function createStoneGlows(scene, suit) {
	const { top, count } = STONE_GLOWS[suit];
	const light = scene.add.image(10, 10, "dojoglow", `dojo/${suit}Light`);
	light.setOrigin(0, 0);
	light.setDepth(1);
	light.visible = false;

	const glows = [];
	for(let idx = 0; idx < count; idx++) {
		const glow = scene.add.image(10, 10, "dojoglow", `dojo/${suit}Glow${String(idx + 1).padStart(2, "0")}`);
		glow.setOrigin(0, 0);
		glow.setDepth(getRoomDepth(top + idx * GLOW_SPACING, GLOW_DEPTH_IN_ROW));
		glow.visible = false;
		glows.push(glow);
	}

	blendStones(scene, [light], glows);

	return [light, ...glows];
}
