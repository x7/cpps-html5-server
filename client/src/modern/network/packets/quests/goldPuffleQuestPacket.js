import { setNuggets } from "../../../game/quests/goldPuffleQuest.js";
import { handleGoldReveal } from "../../../game/quests/goldRevealHelper.js";
import { PACKET_GOLD_PUFFLE_QUEST } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendGoldPuffleQuestPacket(action) {
    sendGatewayPacket(PACKET_GOLD_PUFFLE_QUEST, { action });
}

function receiveGoldPuffleQuestPacket(response) {
    setNuggets(parsePacket(response.body).nuggets);
}

function receiveGoldRevealPacket(response) {
    handleGoldReveal(parsePacket(response.body).owner);
}

export const GOLD_PUFFLE_QUEST_QUEUES = {
    "gold_puffle_quest": receiveGoldPuffleQuestPacket,
    "gold_puffle_reveal": receiveGoldRevealPacket
};
