import { ClientPenguin } from '../../../game/penguin/clientPenguin.js';
import { addBuddyAccepted, addBuddyRequest, refreshBuddyViews, showBuddyOnline } from '../../../game/scenes/interfaces/buddy/buddyHelper.js';
import { showPrompt } from '../../../game/scenes/prompt/promptHelper.js';
import { getErrorText } from '../../../game/scenes/error/errorHelper.js';
import { PACKET_FRIEND_ACCEPT, PACKET_FRIEND_REMOVE, PACKET_FRIEND_REQUEST, PACKET_GET_FRIENDS } from '../../packetTypes.js';
import { parsePacket, sendGatewayPacket } from '../packetUtil.js';

export function sendGetFriendsPacket() {
    sendGatewayPacket(PACKET_GET_FRIENDS);
}

export function sendFriendRequestPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_REQUEST, { "target": username });
}

export function sendFriendAcceptPacket(username) {
    sendGatewayPacket(PACKET_FRIEND_ACCEPT, { "target": username });
}

export function sendFriendRemovePacket(username) {
    sendGatewayPacket(PACKET_FRIEND_REMOVE, { "target": username });
}

export function receiveFriendsPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setBuddies(packet.friends);
    refreshBuddyViews();
}

export function receiveFriendRequestPacket(response) {
    const packet = parsePacket(response.body);
    addBuddyRequest(packet.username);
}

export function receiveFriendAddPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().addBuddy({ username: packet.username, online: packet.online });
    if(packet.accepted) {
        addBuddyAccepted(packet.username);
    }

    refreshBuddyViews();
}

export function receiveFriendRemovePacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().removeBuddy(packet.username);
    refreshBuddyViews();
}

export function receiveFriendOnlinePacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setBuddyOnline(packet.username, packet.online);
    if(packet.online) {
        showBuddyOnline(packet.username);
    }

    refreshBuddyViews();
}

export function receiveFriendErrorPacket(response) {
    const packet = parsePacket(response.body);
    showPrompt("warn", getErrorText(packet.errorKey));
}
