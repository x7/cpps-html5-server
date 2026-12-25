import { PACKET_BUY_EPF_ITEM, PACKET_COMPLETE_DRILLS, PACKET_GET_EPF_PHONE, PACKET_PSA_REWARD, PACKET_ROLL_DRILLS } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_CATALOG_EPF, SCENE_GAME_SPY_DRILLS } from "../../../game/scenes/sceneNames.js";
import { receiveGearPurchase } from "../../../game/scenes/catalogs/epf/epfcatalogBuy.js";

export function sendGetPhonePacket() {
    sendGatewayPacket(PACKET_GET_EPF_PHONE);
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

export function sendCompleteDrillsPacket() {
    sendGatewayPacket(PACKET_COMPLETE_DRILLS);
}

export function receiveDrillsRolledPacket(response) {
    const { drills, medals } = parsePacket(response.body);
    getSceneManager().get(SCENE_GAME_SPY_DRILLS)?.receiveChallenge(drills, medals);
}
