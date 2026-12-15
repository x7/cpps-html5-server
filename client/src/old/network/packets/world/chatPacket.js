import { PACKET_PLAYER_CHAT } from "../../packetTypes.js";
import { isIgnored } from '../../../../shared/game/friends/ignoreList.js';
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";

export function receiveChatPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null || isIgnored(player.getUsername())) {
        return;
    }

    if(packet.emoji != "") {
        player.showEmote(Number(packet.emoji));
        return;
    }

    player.showChat(packet.message);
}

export function receiveBannedMessagePacket(response) {
    const packet = parsePacket(response.body);
    const speaker = getOtherPlayer({ penguin: { username: packet.username } }) ?? ClientPenguin.getClient();
    speaker.showBannedChat(packet.message.split("|").join(" "));
}

export function sendChatPacket(message, emoji = "") {
    sendGatewayPacket(PACKET_PLAYER_CHAT, { "message": message, "emoji": String(emoji) });
}
