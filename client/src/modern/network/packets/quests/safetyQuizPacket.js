import { setSafetyQuizReward } from "../../../game/scenes/interfaces/safetyquiz/safetyquizHelper";
import { PACKET_SAFETY_QUIZ } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendSafetyQuizPacket(collect, answers = []) {
    sendGatewayPacket(PACKET_SAFETY_QUIZ, { "collect": collect, "answers": answers });
}

function receiveSafetyQuizPacket(response) {
    const packet = parsePacket(response.body);
    setSafetyQuizReward(packet.collected);
}

export const SAFETY_QUIZ_QUEUES = {
    "safety_quiz": receiveSafetyQuizPacket
};
