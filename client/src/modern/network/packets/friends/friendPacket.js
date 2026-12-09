import { addFriend, addFriendRequest, removeFriend, setFoundPlayer, setFriendList, setFriendStatus } from "../../../game/scenes/interfaces/friends/friendsHelper";
import { displayError } from "../../../game/scenes/error/errorHelper";
import { PACKET_FIND_PLAYER, PACKET_FRIEND_ACCEPT, PACKET_FRIEND_BEST, PACKET_FRIEND_REJECT, PACKET_FRIEND_REMOVE, PACKET_FRIEND_REQUEST, PACKET_GET_FRIENDS } from "../../packetTypes";
import { parsePacket, sendGatewayPacket } from "../packetUtil";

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
    setFriendList(packet.friends, packet.pending);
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

export function receiveFindPlayerPacket(response) {
    setFoundPlayer(parsePacket(response.body));
}

export function receiveFriendErrorPacket(response) {
    displayError({ key: parsePacket(response.body).errorKey });
}
