import { ClientPenguin } from '../../../game/penguin/clientPenguin.js';
import { addBuddyAccepted, addBuddyRequest, refreshBuddyViews, showBuddyOnline } from '../../../game/scenes/interfaces/buddy/buddyHelper.js';
import { closePrompt, showPrompt } from '../../../game/scenes/prompt/promptHelper.js';
import { getErrorText } from '../../../game/scenes/error/errorHelper.js';
import { PACKET_FIND_BUDDY, PACKET_MODERATOR_PLAYER, PACKET_IGNORE_ADD, PACKET_IGNORE_REMOVE, PACKET_REPORT_PLAYER, PACKET_FRIEND_ACCEPT, PACKET_FRIEND_REMOVE, PACKET_FRIEND_REQUEST, PACKET_GET_FRIENDS } from '../../packetTypes.js';
import { parsePacket, sendGatewayPacket } from '../packetUtil.js';
import { getFindMessage } from '../../../../shared/game/friends/findHelper.js';
import { getDisplayName } from '../../../../shared/game/penguin/displayNames.js';
import { setIgnored, setIgnoredList } from '../../../../shared/game/friends/ignoreList.js';
import { openModeratorTab, showModeratorTab } from '../../../../shared/game/moderator/moderatorTab.js';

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

export function sendFindBuddyPacket(username) {
    sendGatewayPacket(PACKET_FIND_BUDDY, { "target": username });
}

export function receiveFindBuddyPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.found === false) {
        closePrompt();
        return;
    }

    const myUsername = ClientPenguin.getClient().getUsername();
    showPrompt("ok", getFindMessage(packet, getDisplayName(packet.username), myUsername));
}

export function receiveFriendsPacket(response) {
    const packet = parsePacket(response.body);
    ClientPenguin.getClient().setBuddies(packet.friends);
    setIgnoredList(packet.ignored);
    refreshBuddyViews();
}

export function sendIgnorePacket(username, add) {
    sendGatewayPacket(add ? PACKET_IGNORE_ADD : PACKET_IGNORE_REMOVE, { "target": username });
}

export function sendReportPacket(username, reason) {
    sendGatewayPacket(PACKET_REPORT_PLAYER, { "target": username, "reason": reason });
}

export function receiveIgnoreUpdatePacket(response) {
    const packet = parsePacket(response.body);
    setIgnored(packet.username, packet.ignored);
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

export function sendModeratorPlayerPacket(username) {
    openModeratorTab("old");
    sendGatewayPacket(PACKET_MODERATOR_PLAYER, { "target": username });
}

export function receiveModeratorPlayerPacket(response) {
    showModeratorTab(parsePacket(response.body).id);
}
