import { ClientPenguin } from "../../../penguin/clientPenguin";
import { sendGetWaddlesPacket, sendJoinWaddlePacket, sendLeaveWaddlePacket } from "../../../../network/packets/world/waddlePacket";
import { isNewTriggerEntry } from "../triggers/triggerHelper";
import { walkToPoint } from "../walkHelper";
import { SCENE_GAME_PROMPT, SCENE_GAME_CARD_JITSU, SCENE_GAME_SLED_RACING, SCENE_INTERFACE_WADDLE } from "../../sceneNames";
import { launchLoadingScene } from "../../../../../shared/game/scenes/loadingHelper";

const WADDLES = {
    100: { game: "sled", pose: "bottom_left", seats: [[206, 478.8], [264.2, 527.8], [330.6, 570.4], [406, 600.8]], done: [[301, 438], [361, 458], [421, 490], [481, 530]] },
    101: { game: "sled", pose: "bottom_left", seats: [[539, 621.8], [632.4, 634.8], [726, 636.8]], done: [[581.4, 493.4], [665.4, 499.4], [747.4, 517.4]] },
    102: { game: "sled", pose: "down", seats: [[836, 636.8], [936, 630.8]], done: [[834.4, 557.6], [924.4, 549.6]] },
    103: { game: "sled", pose: "bottom_right", seats: [[1063.8, 619.6], [1144, 592.2]], done: [[1053.2, 508.8], [1125.2, 484.8]] },
    200: { game: "card", pose: ["right", "left"], seats: [[392.4, 654], [514.7, 654.6]], done: [[433.5, 605.1], [518.1, 605.8]] },
    201: { game: "card", pose: ["right", "left"], seats: [[1005.3, 654], [1127.6, 654.6]], done: [[1046.4, 605.1], [1131, 605.8]] },
    202: { game: "card", pose: ["right", "left"], seats: [[359.9, 742.5], [482.2, 743.1]], done: [[337.3, 810.5], [449.9, 811.2]] },
    203: { game: "card", pose: ["right", "left"], seats: [[1037.8, 742.5], [1160.1, 743.1]], done: [[1015.2, 810.5], [1127.8, 811.2]] }
};

const GAMES = {
    sled: { scene: SCENE_GAME_SLED_RACING, title: "Sled Racing", prompt: "Would you like to join this\nSled race?" },
    card: { scene: SCENE_GAME_CARD_JITSU, title: "Card-Jitsu", prompt: "Would you like to play\nCard-Jitsu?", loading: "Loading Card-Jitsu" }
};

export function setupWaddles(scene, seatImages) {
    scene.waddleSeats = seatImages;
    scene.waddles = {};
    scene.activeWaddle = null;
    scene.leftForGame = false;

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
    (scene.waddleSeats[id] ?? []).forEach((image, idx) => {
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
        penguin.setPose(getSeatPose(waddle, seat), true, true);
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
    finishSeatWalk(scene);
    scene.activeWaddle = null;
    ClientPenguin.getClient().movementLocked = false;
    scene.sceneManager.stop(SCENE_INTERFACE_WADDLE);

    scene.leftForGame = true;
    ClientPenguin.getClient().setCurrentRoom(null);
    if(info.loading != null) {
        launchLoadingScene(scene.sceneManager, info.loading);
    }

    scene.sceneManager.launch(info.scene, { room: scene.scene.key, waddle: packet.waddle, seat: packet.seat, mode: packet.mode, players: packet.players });
}

// last player in starts before reaching the seat, sit them now so the mat trigger doesn't fire
function finishSeatWalk(scene) {
    const penguin = ClientPenguin.getClient();
    const walk = scene.movementManager.getWalk(penguin);
    if(walk == null) {
        return;
    }

    penguin.setX(walk.x);
    penguin.setY(walk.y);
    scene.movementManager.cancelMovement(penguin);
    walk.onArrive?.();
}

export function getWaddleTitle(id) {
    return GAMES[WADDLES[id].game].title;
}

function getSeatPose(waddle, seat) {
    if(Array.isArray(waddle.pose)) {
        return waddle.pose[seat];
    }

    return waddle.pose;
}
