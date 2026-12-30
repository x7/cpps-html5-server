import { getSceneManager } from "../../../main";
import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { removeLoading } from "../../../game/scenes/loading/loadingHelper";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { SCENE_ROOM_TOWN } from "../../../game/scenes/sceneNames";
import { PACKET_JOIN_SERVER, PACKET_PLAYER_ACTIVE } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";
import { watchActivity } from "../../../../shared/network/playerActivity.js";
import { sendJoinRoomPacket } from "./joinRoomPacket";
import { sendGetFriendsPacket } from "../friends/friendPacket";
import { sendGetStampsPacket } from "../penguin/stampPacket";
import { sendGetInventoryPacket } from "../penguin/inventoryPacket";
import { sendGetMailPacket } from "../penguin/mailPacket";
import { sendPufflePacket } from "../puffle/pufflePacket";
import { sendGoldPuffleQuestPacket } from "../quests/goldPuffleQuestPacket.js";
import { sendIntroQuestsPacket } from "../quests/introQuestsPacket.js";
import { sendSafetyQuizPacket } from "../quests/safetyQuizPacket";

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
        watchActivity(() => sendGatewayPacket(PACKET_PLAYER_ACTIVE));
        sendGetInventoryPacket();
        sendGetFriendsPacket();
        sendGetStampsPacket(client.getUsername());
        sendGetMailPacket();
        sendPufflePacket("list");
        sendGoldPuffleQuestPacket("get");
        sendIntroQuestsPacket("get");
        sendSafetyQuizPacket(false);
        sendJoinRoomPacket(SCENE_ROOM_TOWN);
        return;
    }

    removeLoading({
        currentScene: getSceneManager().getCurrentScene(),
        goToScene: null,
        goToSceneText: null,
        callback: () => {
            displayError({ key: packet.errorKey });
        }
    });
}

export function isJoiningServer() {
    return joiningServer;
}

export function sendJoinServerPacket(serverId) {
    joiningServer = true;
    sendGatewayPacket(PACKET_JOIN_SERVER, { "server_id": serverId });
}
