import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getWaitingScene, handleBookQuestion, handleRedeemResponse } from "../../../game/scenes/unlockitems/unlockItemsHelper";
import { handlePuffleResponse } from "../../../game/scenes/unlockitems/earned/pufflePanel";
import { getManager } from "../../network";
import { PACKET_GET_BOOK_QUESTION, PACKET_NAME_REDEMPTION_PUFFLE, PACKET_PICK_BOOK_ITEMS, PACKET_PICK_GOLDEN_REWARD, PACKET_REDEEM_CODE, PACKET_SEND_BOOK_ANSWER } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function subscribeRedemptionPackets() {
    const username = ClientPenguin.getClient().getUsername();
    getManager().subscribeUserQueue(username, "redemption", receiveRedeemPacket);
    getManager().subscribeUserQueue(username, "redemption_puffle", receiveRedemptionPufflePacket);
    getManager().subscribeUserQueue(username, "book_question", receiveBookQuestionPacket);
}

export function isWaitingForRedemption() {
    return getWaitingScene() != null;
}

export function receiveRedeemPacket(response) {
    receiveRedemptionPacket(response, handleRedeemResponse);
}

export function receiveRedemptionPufflePacket(response) {
    receiveRedemptionPacket(response, handlePuffleResponse);
}

export function receiveBookQuestionPacket(response) {
    receiveRedemptionPacket(response, handleBookQuestion);
}

export function sendRedeemCodePacket(code) {
    sendGatewayPacket(PACKET_REDEEM_CODE, { "code": code });
}

export function sendPickBookItemsPacket(code, { items, puffles, coinBags }) {
    sendGatewayPacket(PACKET_PICK_BOOK_ITEMS, { "code": code, "items": items, "puffles": puffles, "coin_bags": coinBags });
}

export function sendPickGoldenRewardPacket(code, choice) {
    sendGatewayPacket(PACKET_PICK_GOLDEN_REWARD, { "code": code, "choice": choice });
}

export function sendRedemptionPufflePacket(kind, name) {
    sendGatewayPacket(PACKET_NAME_REDEMPTION_PUFFLE, { "kind": kind, "name": name });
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
