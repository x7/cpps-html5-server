import { getSceneManager } from "../../../main";
import { getOtherPlayer, parsePacket } from "../packetUtil";

export function receiveStopAnimationPacket(response) {
    const packet = parsePacket(response.body);
    const player = getOtherPlayer(packet);
    if(player == null) {
        return;
    }

    // still walking, the move finishing will stop it
    const scene = getSceneManager().getCurrentScene();
    if(scene.movementManager != null && scene.movementManager.isMoving(player)) {
        return;
    }

    player.stopAnimation();
}
