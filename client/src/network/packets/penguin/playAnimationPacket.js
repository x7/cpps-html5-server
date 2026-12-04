import { getOtherPlayer, parsePacket } from "../packetUtil";

export function receivePlayAnimationPacket(response) {
    const packet = parsePacket(response.body);
    if(packet.animationKey.startsWith("penguin_waddle_")) {
        return;
    }

    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    player.playAnimation(packet.animationKey, packet.body, packet.overlay, null);
}
