import { PACKET_COMPLETE_DRILLS, PACKET_ROLL_DRILLS } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_SPY_DRILLS } from "../../../game/scenes/sceneNames.js";

export function sendRollDrillsPacket() {
    sendGatewayPacket(PACKET_ROLL_DRILLS);
}

export function sendCompleteDrillsPacket() {
    sendGatewayPacket(PACKET_COMPLETE_DRILLS);
}

export function receiveDrillsRolledPacket(response) {
    const { drills, medals } = parsePacket(response.body);
    getSceneManager().get(SCENE_GAME_SPY_DRILLS)?.receiveChallenge(drills, medals);
}
