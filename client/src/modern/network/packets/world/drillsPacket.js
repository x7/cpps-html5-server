import { PACKET_BUY_EPF_ITEM, PACKET_FINISH_DRILL, PACKET_GET_EPF_PHONE, PACKET_MISSION_ROOM, PACKET_PSA_REWARD, PACKET_ROLL_DRILLS, PACKET_START_DRILL } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_CATALOG_EPF, SCENE_GAME_SPY_DRILLS } from "../../../game/scenes/sceneNames.js";
import { receiveGearPurchase } from "../../../game/scenes/catalogs/epf/epfcatalogBuy.js";

export function sendGetPhonePacket() {
    sendGatewayPacket(PACKET_GET_EPF_PHONE);
}

export function sendMissionRoomPacket(mission, room) {
    sendGatewayPacket(PACKET_MISSION_ROOM, { "mission": mission, "room": room });
}

export function sendPsaRewardPacket(mission, extraTask) {
    sendGatewayPacket(PACKET_PSA_REWARD, { "mission": mission, "extra": extraTask });
}

export function sendBuyEpfItemPacket(itemId, confirm) {
    sendGatewayPacket(PACKET_BUY_EPF_ITEM, { "item_id": itemId, "confirm": confirm });
}

export function receiveBuyEpfItemPacket(response) {
    receiveGearPurchase(getSceneManager().get(SCENE_CATALOG_EPF), parsePacket(response.body));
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
