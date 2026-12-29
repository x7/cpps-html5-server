import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getOpenPlayerCard } from "../../../game/scenes/interfaces/playercard/playerCardHelper";
import { setInventoryItems } from "../../../game/scenes/interfaces/playercard/inventoryHelper";
import { setCompletedMissions } from "../../../game/scenes/interfaces/psamissions/psamissionsHelper";
import { getOpenScene } from "../../../game/scenes/sceneHelper";
import { SCENE_INTERFACE_PSA_MISSIONS } from "../../../game/scenes/sceneNames";
import { PACKET_GET_INVENTORY } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendGetInventoryPacket() {
    sendGatewayPacket(PACKET_GET_INVENTORY);
}

export function receiveInventoryPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    client.setInventory(packet.items);

    const missions = getOpenScene(SCENE_INTERFACE_PSA_MISSIONS);
    if(missions != null) {
        setCompletedMissions(missions, packet.items);
    }

    const playerCard = getOpenPlayerCard(client.getUsername());
    if(playerCard == null || !playerCard.isMine) {
        return;
    }

    setInventoryItems(playerCard, packet.items);
}
