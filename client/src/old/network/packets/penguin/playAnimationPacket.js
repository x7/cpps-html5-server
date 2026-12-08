import { isAction, isPose } from "../../../game/penguin/penguin.js";
import { PACKET_PLAY_ANIMATION } from "../../packetTypes.js";
import { getOtherPlayer, parsePacket, sendGatewayPacket } from "../packetUtil.js";

const SIT = "sit_";

export function receivePlayAnimationPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    const key = packet.animationKey;
    const pose = key.startsWith(SIT) ? key.slice(SIT.length) : null;
    if(pose != null && isPose(pose)) {
        player.sitDown(pose);
        return;
    }

    if(isAction(key)) {
        player.playAction(key);
    }
}

export function sendPlayAnimationPacket(key) {
    sendGatewayPacket(PACKET_PLAY_ANIMATION, { "animationKey": key, "body": "", "overlay": "" });
}

export function sendSitPacket(pose) {
    sendPlayAnimationPacket(SIT + pose);
}
