import { showUnlockItemsError, showWait } from "../unlockItemsHelper.js";
import { REDEMPTION_WRONG_BOOK_ANSWER } from "../../error/errorTypes.js";
import { sendBookAnswerPacket } from "../../../../network/packets/penguin/redemptionPacket.js";

const QUESTION_TEXT = "What word is on page %0, %1 %2 from the left on line %3?";

export function getQuestionText(scene) {
	const words = scene.question.word === 1 ? "word" : "words";
	const values = [scene.question.page, scene.question.word, words, scene.question.line];

	return QUESTION_TEXT.replace(/%(\d)/g, (_, valueIndex) => values[valueIndex]);
}

export function submitAnswer(scene, answer) {
	const text = answer.trim().toLowerCase();
	if(text.length === 0) {
		showUnlockItemsError(scene, REDEMPTION_WRONG_BOOK_ANSWER);
		return;
	}

	showWait(scene);
	sendBookAnswerPacket(scene.bookId, scene.question.id, text);
}
