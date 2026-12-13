import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_PROMPT, SCENE_GAME_SLED_RACING, SCENE_INTERFACE_WADDLE } from "../../sceneNames";

const WADDLES = {
    100: { game: "sled", pose: "bottom_left", seats: [[206, 478.8], [264.2, 527.8], [330.6, 570.4], [406, 600.8]], done: [[301, 438], [361, 458], [421, 490], [481, 530]] },
    101: { game: "sled", pose: "bottom_left", seats: [[539, 621.8], [632.4, 634.8], [726, 636.8]], done: [[581.4, 493.4], [665.4, 499.4], [747.4, 517.4]] },
    102: { game: "sled", pose: "down", seats: [[836, 636.8], [936, 630.8]], done: [[834.4, 557.6], [924.4, 549.6]] },
    103: { game: "sled", pose: "bottom_right", seats: [[1063.8, 619.6], [1144, 592.2]], done: [[1053.2, 508.8], [1125.2, 484.8]] }
};

const GAMES = {
    sled: { scene: SCENE_GAME_SLED_RACING, title: "Sled Racing", prompt: "Would you like to join this\nSled race?" }
};

export function setupWaddles(scene, seatImages) {
    scene.waddleSeats = seatImages;
    scene.waddles = {};
    scene.activeWaddle = null;

    scene.events.once("shutdown", () => {
        scene.waddleSeats = null;
        ClientPenguin.getClient().movementLocked = false;
        scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);
    });

    sendGetWaddlesPacket(scene.scene.key);
}

export function onWaddleTrigger(scene, id) {
    if(!isNewTriggerEntry(scene, `waddle${id}`)) {
        return;
    }

    const seats = scene.waddles[id];
    if(scene.activeWaddle != null || seats == null || !seats.includes(null)) {
        return;
    }

    scene.sceneManager.launch(SCENE_GAME_PROMPT, {
        message: GAMES[WADDLES[id].game].prompt,
        onConfirm: () => sendJoinWaddlePacket(id)
    });
}

export function updateWaddle(scene, id, seats) {
    scene.waddles[id] = seats;
    scene.waddleSeats[id].forEach((image, idx) => {
        image.visible = seats[idx] != null;
    });

    if(scene.sceneManager.isActive(SCENE_INTERFACE_WADDLE)) {
        scene.sceneManager.get(SCENE_INTERFACE_WADDLE).refresh();
    }
}

export function onJoinWaddle(scene, id, seat) {
    if(seat < 0) {
        return;
    }

    const waddle = WADDLES[id];
    const [x, y] = waddle.seats[seat];
    const penguin = ClientPenguin.getClient();
    scene.activeWaddle = { id, seat };
    walkToPoint(scene, x, y, () => {
        penguin.setPose(waddle.pose, true, true);
    });

    penguin.movementLocked = true;
    scene.sceneManager.launch(SCENE_INTERFACE_WADDLE, { room: scene, waddle: id });
}

export function leaveWaddle(scene) {
    const active = scene.activeWaddle;
    if(active == null) {
        return;
    }

    const [x, y] = WADDLES[active.id].done[active.seat];
    scene.activeWaddle = null;
    ClientPenguin.getClient().movementLocked = false;
    sendLeaveWaddlePacket();
    walkToPoint(scene, x, y);
}

export function onStartWaddle(scene, packet) {
    const info = GAMES[packet.game];
    scene.activeWaddle = null;
    ClientPenguin.getClient().movementLocked = false;
    scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);

    ClientPenguin.getClient().setCurrentRoom(null);
    scene.sceneManager.launch(info.scene, { room: scene.scene.key, waddle: packet.waddle, seat: packet.seat, players: packet.players });
}

export function getWaddleTitle(id) {
    return GAMES[WADDLES[id].game].title;
}
