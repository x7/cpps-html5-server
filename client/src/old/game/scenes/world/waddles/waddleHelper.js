import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { closePrompt, showPrompt } from "../../prompt/promptHelper.js";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket.js";
import { SCENE_INTERFACE_WADDLE } from "../../sceneNames.js";
import { canJoinWaddle, launchWaddleGame, leaveSeat, prepareWaddles, takeSeat } from "../../../../../shared/game/scenes/waddle/waddleRoomHelper.js";

export function setupWaddles(scene, game, waddles, seatImages) {
    prepareWaddles(scene, { game, waddles, seatImages, widget: SCENE_INTERFACE_WADDLE });

    scene.events.once("shutdown", () => {
        scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);
    });

    sendGetWaddlesPacket(scene.scene.key);
}

export function onWaddleTrigger(scene, id) {
    if(!canJoinWaddle(scene, id)) {
        return;
    }

    showPrompt("question", scene.waddleGame.prompt, null, () => {
        closePrompt();
        sendJoinWaddlePacket(id);
    });
}

export function onJoinWaddle(scene, id, seat) {
    if(seat < 0) {
        return;
    }

    const seatSpot = takeSeat(scene, id, seat);
    scene.roomMouseMovement.locked = true;
    scene.roomMouseMovement.walkTo(seatSpot.x, seatSpot.y, () => {
        ClientPenguin.getClient().sitDown(seatSpot.facing);
    });
}

export function leaveWaddle(scene) {
    if(scene.activeWaddle == null) {
        return;
    }

    const leaveSpot = leaveSeat(scene);
    scene.roomMouseMovement.locked = false;
    sendLeaveWaddlePacket();
    scene.roomMouseMovement.walkTo(leaveSpot.x, leaveSpot.y, () => {});
}

export function onStartWaddle(scene, packet) {
    scene.roomMouseMovement.locked = false;
    ClientPenguin.getClient().setCurrentRoom(null);
    launchWaddleGame(scene, packet);
}
