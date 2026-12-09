import { PACKET_PLAYER_CHAT } from "../../packetTypes.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { markChatLogBlocked } from "../../../game/scenes/interfaces/chatlog/chatLogHelper.js";

export function receiveChatPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null) {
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
    markChatLogBlocked(packet.message.split("|").join(" "));
}

export function sendChatPacket(message, emoji = "") {
    sendGatewayPacket(PACKET_PLAYER_CHAT, { "message": message, "emoji": String(emoji) });
}
