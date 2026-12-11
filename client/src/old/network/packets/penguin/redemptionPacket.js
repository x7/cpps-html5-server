import { getSceneManager } from "../../../main.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { handleBookQuestion, handleRedeemResponse } from "../../../game/scenes/redemption/redemptionHelper.js";
import { SCENE_REDEMPTION } from "../../../game/scenes/sceneNames.js";
import { getManager, OLD_USER } from "../../network.js";
import { PACKET_GET_BOOK_QUESTION, PACKET_REDEEM_CODE, PACKET_SEND_BOOK_ANSWER } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function subscribeRedemptionPackets() {
    const user = OLD_USER + ClientPenguin.getClient().getUsername();
    getManager().subscribeUserQueue(user, "redemption", (response) => receiveRedemptionPacket(response, handleRedeemResponse));
    getManager().subscribeUserQueue(user, "book_question", (response) => receiveRedemptionPacket(response, handleBookQuestion));
}

export function sendRedeemCodePacket(code) {
    sendGatewayPacket(PACKET_REDEEM_CODE, { "code": code });
}

export function sendBookQuestionPacket(bookId) {
    sendGatewayPacket(PACKET_GET_BOOK_QUESTION, { "book_id": bookId });
}

export function sendBookAnswerPacket(bookId, questionId, answer) {
    sendGatewayPacket(PACKET_SEND_BOOK_ANSWER, { "book_id": bookId, "question_id": questionId, "answer": answer });
}

function receiveRedemptionPacket(response, handler) {
    const packet = parsePacket(response.body);
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_REDEMPTION)) {
        return;
    }

    handler(sceneManager.get(SCENE_REDEMPTION), packet);
}
