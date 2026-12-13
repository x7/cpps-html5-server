import { SIT_PREFIX } from "../../../game/penguin/penguin.js";
import { PACKET_PLAY_ANIMATION } from "../../packetTypes.js";
import { getOtherPlayer, getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";

export function receivePlayAnimationPacket(response) {
    const packet = parsePacket(response.body);

    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    getRoom().movementManager.finishMovement(player);
    player.playAnimation(packet.animationKey);
}

export function sendPlayAnimationPacket(key) {
    sendGatewayPacket(PACKET_PLAY_ANIMATION, { "animationKey": key, "body": "", "overlay": "" });
}

export function sendSitPacket(pose) {
    sendPlayAnimationPacket(SIT_PREFIX + pose);
}
