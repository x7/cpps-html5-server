import { addFriend, addFriendRequest, updateIgnored, removeFriend, setFoundPlayer, setFriendList, setFriendStatus } from "../../../game/scenes/interfaces/friends/friendsHelper";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { PACKET_FIND_BUDDY, PACKET_MODERATOR_PLAYER, PACKET_IGNORE_ADD, PACKET_IGNORE_REMOVE, PACKET_REPORT_PLAYER, PACKET_FIND_PLAYER, PACKET_FRIEND_ACCEPT, PACKET_FRIEND_BEST, PACKET_FRIEND_REJECT, PACKET_FRIEND_REMOVE, PACKET_FRIEND_REQUEST, PACKET_GET_FRIENDS } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";
import { ClientPenguin } from "../../../game/penguin/clientPenguin";
import { getSceneManager } from "../../../main";
import { SCENE_GAME_PROMPT } from "../../../game/scenes/sceneNames";
import { getFindMessage } from "../../../../shared/game/friends/findHelper.js";
import { getDisplayName } from "../../../../shared/game/penguin/displayNames.js";
import { openModeratorTab, showModeratorTab } from "../../../../shared/game/moderator/moderatorTab.js";

const MAX_FRIENDS = 100;

export function sendGetFriendsPacket() {
    sendGatewayPacket(PACKET_GET_FRIENDS);
}

export function sendFriendRequestPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_REQUEST, { "target": username });
}

export function sendFriendAcceptPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_ACCEPT, { "target": username });
}

export function sendFriendRejectPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_REJECT, { "target": username });
}

export function sendFriendRemovePacket(username) {
    sendGatewayPacket(PACKET_FRIEND_REMOVE, { "target": username });
}

export function sendFriendBestPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_BEST, { "target": username });
}

export function sendFindPlayerPacket(name) {
    sendGatewayPacket(PACKET_FIND_PLAYER, { "target": name });
}

export function receiveFriendsPacket(response) {
    const packet = parsePacket(response.body);
    setFriendList(packet.friends, packet.pending, packet.ignored);
}

export function sendIgnorePacket(username, add) {
    sendGatewayPacket(add ? PACKET_IGNORE_ADD : PACKET_IGNORE_REMOVE, { "target": username });
}

export function sendReportPacket(username, reason) {
    sendGatewayPacket(PACKET_REPORT_PLAYER, { "target": username, "reason": reason });
}

export function receiveIgnoreUpdatePacket(response) {
    updateIgnored(parsePacket(response.body));
}

export function receiveFriendRequestPacket(response) {
    addFriendRequest(parsePacket(response.body));
}

export function receiveFriendAddPacket(response) {
    addFriend(parsePacket(response.body));
}

export function receiveFriendRemovePacket(response) {
    removeFriend(parsePacket(response.body).username);
}

export function receiveFriendOnlinePacket(response) {
    setFriendStatus(parsePacket(response.body));
}

export function sendFindBuddyPacket(username) {
    sendGatewayPacket(PACKET_FIND_BUDDY, { "target": username });
}

export function receiveFindBuddyPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.found === false) {
        return;
    }

    const myUsername = ClientPenguin.getClient().getUsername();
    const message = getFindMessage(packet, getDisplayName(packet.username), myUsername);
    getSceneManager().launch(SCENE_GAME_PROMPT, { message: message, type: "ok" });
}

export function receiveFindPlayerPacket(response) {
    setFoundPlayer(parsePacket(response.body));
}

export function receiveFriendErrorPacket(response) {
    displayError({ key: parsePacket(response.body).errorKey, replacements: { "%number%": MAX_FRIENDS } });
}

export function sendModeratorPlayerPacket(username) {
    openModeratorTab("modern");
    sendGatewayPacket(PACKET_MODERATOR_PLAYER, { "target": username });
}

export function receiveModeratorPlayerPacket(response) {
    showModeratorTab(parsePacket(response.body).id);
}
