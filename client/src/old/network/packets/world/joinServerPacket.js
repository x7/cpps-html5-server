import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { displayError } from "../../../game/scenes/error/errorHelper.js";
import { hideLoading } from "../../../game/scenes/loading/loadingHelper.js";
import { SCENE_ROOM_TOWN } from "../../../game/scenes/sceneNames.js";
import { getSceneManager } from "../../../main.js";
import { PACKET_JOIN_SERVER, PACKET_PLAYER_ACTIVE } from "../../packetTypes.js";
import { parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { watchActivity } from "../../../../shared/network/playerActivity.js";
import { sendJoinRoomPacket } from "./joinRoomPacket.js";
import { sendGetFriendsPacket } from "../friends/friendPacket.js";
import { sendGetStampsPacket } from "../penguin/stampPacket.js";
import { sendGetInventoryPacket } from "../penguin/inventoryPacket.js";
import { sendGetMailPacket } from "../penguin/mailPacket.js";
import { setIglooLocked } from "../../../../shared/game/igloo/iglooEditorHelper.js";

let joiningServer = false;

export function receiveJoinServerPacket(response) {
    joiningServer = false;
    const packet = parsePacket(response.body);
    if(packet.success) {
        const client = ClientPenguin.getClient();
        client.setServerName(packet.server_name);
        client.setSafeChat(packet.safe_chat);
        client.setAge(packet.age);
        client.setModerator(packet.moderator);
        setIglooLocked(packet.igloo_locked);
        watchActivity(() => sendGatewayPacket(PACKET_PLAYER_ACTIVE));

        sendGetInventoryPacket();
        sendGetFriendsPacket();
        sendGetStampsPacket(client.getUsername());
        sendGetMailPacket();
        sendJoinRoomPacket(SCENE_ROOM_TOWN);
        return;
    }

    hideLoading(getSceneManager().getCurrentScene(), () => {
        displayError({ key: packet.errorKey });
    });
}

export function isJoiningServer() {
    return joiningServer;
}

export function sendJoinServerPacket(serverId) {
    joiningServer = true;
    sendGatewayPacket(PACKET_JOIN_SERVER, { "server_id": serverId });
}
