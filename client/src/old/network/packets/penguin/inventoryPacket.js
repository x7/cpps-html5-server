import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/cardPlayer.js";
import { drawInventory } from "../../../game/scenes/interfaces/playercard/inventoryHelper.js";
import { refreshPuffleToy } from "../../../game/scenes/interfaces/puffle/puffleWidgetHelper.js";
import { refreshTourForm } from "../../../game/scenes/closeups/tourguide/tourFormHelper.js";
import { PACKET_GET_INVENTORY } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function sendGetInventoryPacket() {
    sendGatewayPacket(PACKET_GET_INVENTORY);
}

export function receiveInventoryPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setInventory(packet.items);
    ClientPenguin.getClient().setCareItems(packet.careItems);
    refreshPuffleToy();
    refreshTourForm();

    const card = getOpenPlayerCard();
    if(card != null) {
        drawInventory(card);
    }
}
