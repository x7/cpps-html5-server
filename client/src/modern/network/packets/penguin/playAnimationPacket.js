import { getSceneManager } from "../../../main";
import { getOtherPlayer, getWaitingPlayer, parsePacket } from "../packetUtil";

const POSE_PREFIXES = ["penguin_idle_look_", "penguin_sitting_look_"];

export function receivePlayAnimationPacket(response) {
    const packet = parsePacket(response.body);
    const key = packet.animationKey;
    if(key.startsWith("penguin_waddle_")) {
        return;
    }

    const animation = { animationKey: key, body: packet.body, overlay: packet.overlay };
    const waiting = getWaitingPlayer(packet);
    if(waiting != null) {
        waiting.animation = animation;
        return;
    }

    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    const movementManager = getSceneManager().getCurrentScene().movementManager;
    if(isPose(key) && movementManager?.playAfterWalk(player, animation)) {
        return;
    }

    movementManager?.stopForEmote(player);
    player.playAnimation(key, packet.body, packet.overlay, null);
}

function isPose(key) {
    return POSE_PREFIXES.some((prefix) => key.startsWith(prefix));
}
