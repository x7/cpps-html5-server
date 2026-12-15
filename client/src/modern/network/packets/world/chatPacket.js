import { PACKET_PLAYER_CHAT } from "../../packetTypes";
import { isIgnored } from "../../../../shared/game/friends/ignoreList.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil";

export function receiveChatPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null || isIgnored(player.getUsername())) {
        return;
    }

    if(packet.emoji != "") {
        player.sendChatEmoji(packet.emoji);
        return;
    }

    player.sendChat(packet.message);
}

export function sendChatPacket(message, emoji = "") {
    sendGatewayPacket(PACKET_PLAYER_CHAT, { "message": message, "emoji": emoji });
}
