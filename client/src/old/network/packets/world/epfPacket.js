import { PACKET_BUY_EPF_ITEM, PACKET_FINISH_DRILL, PACKET_GET_EPF_PHONE, PACKET_MISSION_ROOM, PACKET_PSA_REWARD, PACKET_ROLL_DRILLS, PACKET_START_DRILL, PACKET_SET_FIELD_OP_STATUS } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_SPY_DRILLS, SCENE_INTERFACE_EPF_PHONE } from "../../../game/scenes/sceneNames.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { onFieldOpChanged } from "../../../game/scenes/interfaces/epfphone/epfphoneFieldOps.js";
import { receiveGearBought } from "../../../game/scenes/interfaces/epfphone/epfphoneAgent.js";

export function sendGetPhonePacket() {
    sendGatewayPacket(PACKET_GET_EPF_PHONE);
}

export function sendMissionRoomPacket(mission, room) {
    sendGatewayPacket(PACKET_MISSION_ROOM, { "mission": mission, "room": room });
}

export function sendPsaRewardPacket(mission, extraTask) {
    sendGatewayPacket(PACKET_PSA_REWARD, { "mission": mission, "extra": extraTask });
}

export function sendBuyEpfItemPacket(itemId) {
    sendGatewayPacket(PACKET_BUY_EPF_ITEM, { "item_id": itemId, "confirm": true });
}

export function receiveBuyEpfItemPacket(response) {
    receiveGearBought(getSceneManager().get(SCENE_INTERFACE_EPF_PHONE), parsePacket(response.body));
}

export function sendFieldOpPacket(action, data = {}) {
    sendGatewayPacket(PACKET_SET_FIELD_OP_STATUS, { ...data, "action": action });
}

export function receiveFieldOpPacket(response) {
    const { fieldOp, medals, careerMedals, puzzle, attempt } = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    client.setFieldOp(fieldOp);
    client.setEpfMedals(medals, careerMedals);
    onFieldOpChanged(puzzle, attempt);
}

export function sendRollDrillsPacket() {
    sendGatewayPacket(PACKET_ROLL_DRILLS);
}

export function sendStartDrillPacket(drill, attempt) {
    sendGatewayPacket(PACKET_START_DRILL, { "drill": drill, "attempt": attempt });
}

export function receiveDrillStartedPacket(response) {
    const { puzzle, attempt } = parsePacket(response.body);
    getSceneManager().get(SCENE_GAME_SPY_DRILLS)?.receivePuzzle(puzzle, attempt);
}

export function sendFinishDrillPacket(drill, moves) {
    sendGatewayPacket(PACKET_FINISH_DRILL, { "drill": drill, "moves": moves });
}

export function receiveDrillsRolledPacket(response) {
    const { drills, medals } = parsePacket(response.body);
    getSceneManager().get(SCENE_GAME_SPY_DRILLS)?.receiveChallenge(drills, medals);
}
