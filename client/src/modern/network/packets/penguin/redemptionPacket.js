import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getWaitingScene, handleBookQuestion, handleRedeemResponse } from "../../../game/scenes/unlockitems/unlockItemsHelper";
import { getManager } from "../../network";
import { PACKET_GET_BOOK_QUESTION, PACKET_REDEEM_CODE, PACKET_SEND_BOOK_ANSWER } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function subscribeRedemptionPackets() {
    const username = ClientPenguin.getClient().getUsername();
    getManager().subscribeUserQueue(username, "redemption", receiveRedeemPacket);
    getManager().subscribeUserQueue(username, "book_question", receiveBookQuestionPacket);
}

export function isWaitingForRedemption() {
    return getWaitingScene() != null;
}

export function receiveRedeemPacket(response) {
    receiveRedemptionPacket(response, handleRedeemResponse);
}

export function receiveBookQuestionPacket(response) {
    receiveRedemptionPacket(response, handleBookQuestion);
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
    const scene = getWaitingScene();
    if(scene == null) {
        return;
    }

    handler(scene, packet);
}
