import { setIntroQuests } from "../../../game/quests/introQuests.js";
import { PACKET_INTRO_QUESTS } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendIntroQuestsPacket(action, quest = 0) {
    sendGatewayPacket(PACKET_INTRO_QUESTS, { action, quest });
}

function receiveIntroQuestsPacket(response) {
    setIntroQuests(parsePacket(response.body));
}

export const INTRO_QUESTS_QUEUES = {
    "intro_quests": receiveIntroQuestsPacket
};
