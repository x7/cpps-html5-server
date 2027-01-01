import { getSceneManager } from "../../../main.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { handleBookQuestion } from "../../../game/scenes/redemption/redemptionHelper.js";
import { handlePuffleResponse, handleRedeemResponse } from "../../../game/scenes/redemption/redemptionRewards.js";
import { SCENE_REDEMPTION } from "../../../game/scenes/sceneNames.js";
import { getManager, OLD_USER } from "../../network.js";
import { PACKET_GET_BOOK_QUESTION, PACKET_NAME_REDEMPTION_PUFFLE, PACKET_PICK_BOOK_ITEMS, PACKET_PICK_GOLDEN_REWARD, PACKET_REDEEM_CODE, PACKET_SEND_BOOK_ANSWER } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function subscribeRedemptionPackets() {
    const user = OLD_USER + ClientPenguin.getClient().getUsername();
    getManager().subscribeUserQueue(user, "redemption", receiveRedeemPacket);
    getManager().subscribeUserQueue(user, "redemption_puffle", receiveRedemptionPufflePacket);
    getManager().subscribeUserQueue(user, "book_question", receiveBookQuestionPacket);
}

export function isWaitingForRedemption() {
    const scene = getSceneManager().get(SCENE_REDEMPTION);

    return getSceneManager().isActive(SCENE_REDEMPTION) && scene.waitView.visible;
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
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_REDEMPTION)) {
        return;
    }

    handler(sceneManager.get(SCENE_REDEMPTION), packet);
}
