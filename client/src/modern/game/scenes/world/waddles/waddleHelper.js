import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_PROMPT, SCENE_INTERFACE_WADDLE } from "../../sceneNames";
import { canJoinWaddle, launchWaddleGame, leaveSeat, prepareWaddles, takeSeat } from "../../../../../shared/game/scenes/waddle/waddleRoomHelper.js";

export function setupWaddles(scene, game, waddles, seatImages) {
    prepareWaddles(scene, { game, waddles, seatImages, widget: game.widget ?? SCENE_INTERFACE_WADDLE });
    scene.waddleStart = null;

    scene.events.once("shutdown", () => {
        scene.waddleGame = null;
        ClientPenguin.getClient().movementLocked = false;
        scene.sceneManager.stop(scene.waddleWidget);
    });

    sendGetWaddlesPacket(scene.scene.key);
}

export function onWaddleTrigger(scene, id) {
    if(!isNewTriggerEntry(scene, `waddle${id}`) || !canJoinWaddle(scene, id)) {
        return;
    }

    scene.sceneManager.launch(SCENE_GAME_PROMPT, {
        message: scene.waddleGame.prompt,
        onConfirm: () => sendJoinWaddlePacket(id)
    });
}

export function onJoinWaddle(scene, id, seat) {
    if(seat < 0) {
        return;
    }

    const penguin = ClientPenguin.getClient();
    const seatSpot = takeSeat(scene, id, seat);
    walkToPoint(scene, seatSpot.x, seatSpot.y, () => {
        penguin.setPose(seatSpot.facing, true, true);
    });

    penguin.movementLocked = true;
}

export function leaveWaddle(scene) {
    if(scene.activeWaddle == null) {
        return;
    }

    const leaveSpot = leaveSeat(scene);
    ClientPenguin.getClient().movementLocked = false;
    sendLeaveWaddlePacket();
    walkToPoint(scene, leaveSpot.x, leaveSpot.y);
}

export function onStartWaddle(scene, packet) {
    const penguin = ClientPenguin.getClient();
    finishSeatWalk(scene, penguin);
    penguin.movementLocked = false;
    penguin.setCurrentRoom(null);
    if(scene.activeWaddle == null || scene.waddleGame.widget == null) {
        launchWaddleGame(scene, packet);
        return;
    }

    // the card window shows who's fighting first, then starts the game
    scene.waddleStart = packet;
    if(scene.sceneManager.isActive(scene.waddleWidget)) {
        scene.sceneManager.get(scene.waddleWidget).showVersus();
    }
}

function finishSeatWalk(scene, penguin) {
    const walk = scene.movementManager.getWalk(penguin);
    if(walk == null) {
        return;
    }

    penguin.setX(walk.x);
    penguin.setY(walk.y);
    scene.movementManager.cancelMovement(penguin);
    walk.onArrive?.();
}
