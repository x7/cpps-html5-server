import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getSceneManager } from "../../../main";
import { SCENE_INTERFACE_PLAYER_CARD } from "../../../game/scenes/sceneNames";
import { PACKET_UPDATE_CLOTHING } from "../../packetTypes";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil";

export function sendUpdateClothingPacket(slot, itemId) {
    sendGatewayPacket(PACKET_UPDATE_CLOTHING, { "slot": slot, "item_id": itemId });
}

export function receiveUpdateClothingPacket(response) {
    const packet = parsePacket(response.body);
    const client = ClientPenguin.getClient();
    let player = getOtherPlayer(packet);
    if(packet.penguin.username === client.getUsername()) {
        player = client;
    }

    if(player == null) {
        return;
    }

    player.setItem(packet.slot, packet.item_id);
    refreshPlayerCard(player.getUsername());
}

function refreshPlayerCard(username) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_INTERFACE_PLAYER_CARD)) {
        return;
    }

    const playerCard = sceneManager.get(SCENE_INTERFACE_PLAYER_CARD);
    if(playerCard.username !== username) {
        return;
    }

    playerCard.refreshPaperDoll();
}
