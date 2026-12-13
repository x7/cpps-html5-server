import { PACKET_GET_WADDLES, PACKET_JOIN_WADDLE, PACKET_LEAVE_SLED, PACKET_LEAVE_WADDLE, PACKET_SLED_MOVE, PACKET_SLED_READY } from "../../packetTypes.js";
import { isCurrentRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { onJoinWaddle, onStartWaddle, updateWaddle } from "../../../game/scenes/world/waddles/waddleHelper.js";
import { getSceneManager } from "../../../main.js";
import { roomManager } from "../../../game/rooms/roomManager";
import { getRoomScene } from "../../../../shared/game/igloo/iglooHelper.js";
import { SCENE_GAME_SLED_RACING } from "../../../game/scenes/sceneNames.js";

export function receiveGetWaddlesPacket(response) {
    const packet = parsePacket(response.body);
    const room = getWaddleRoom();
    if(room == null || !isCurrentRoom(packet)) {
        return;
    }

    for(const [id, seats] of Object.entries(packet.waddles)) {
        updateWaddle(room, Number(id), seats);
    }
}

export function receiveUpdateWaddlePacket(response) {
    const packet = parsePacket(response.body);
    const room = getWaddleRoom();
    if(room == null || !isCurrentRoom(packet)) {
        return;
    }

    updateWaddle(room, packet.waddle, packet.seats);
}

export function receiveJoinWaddlePacket(response) {
    const packet = parsePacket(response.body);
    const room = getWaddleRoom();
    if(room == null) {
        return;
    }

    onJoinWaddle(room, packet.waddle, packet.seat);
}

export function receiveStartWaddlePacket(response) {
    const room = getWaddleRoom();
    if(room == null) {
        return;
    }

    onStartWaddle(room, parsePacket(response.body));
}

export function receiveSledMovePacket(response) {
    getSledScene()?.receiveMove(parsePacket(response.body));
}

export function receiveSledStartPacket() {
    getSledScene()?.startCountdown();
}

function getWaddleRoom() {
    const room = roomManager.getRoom();
    if(room == null) {
        return null;
    }

    const scene = getSceneManager().get(getRoomScene(room.getRoomName()));
    if(scene?.waddleSeats == null) {
        return null;
    }

    return scene;
}

function getSledScene() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_GAME_SLED_RACING)) {
        return null;
    }

    return sceneManager.get(SCENE_GAME_SLED_RACING);
}

export const WADDLE_QUEUES = {
    "get_waddles": receiveGetWaddlesPacket,
    "join_waddle": receiveJoinWaddlePacket,
    "start_waddle": receiveStartWaddlePacket,
    "sled_move": receiveSledMovePacket,
    "sled_start": receiveSledStartPacket
};

export function sendGetWaddlesPacket(room) {
    sendGatewayPacket(PACKET_GET_WADDLES, { "room": room });
}

export function sendJoinWaddlePacket(waddle) {
    sendGatewayPacket(PACKET_JOIN_WADDLE, { "waddle": waddle });
}

export function sendLeaveWaddlePacket() {
    sendGatewayPacket(PACKET_LEAVE_WADDLE);
}

export function sendSledMovePacket(code, y, time) {
    sendGatewayPacket(PACKET_SLED_MOVE, { "code": code, "y": y, "time": time });
}

export function sendSledReadyPacket() {
    sendGatewayPacket(PACKET_SLED_READY);
}

export function sendLeaveSledPacket() {
    sendGatewayPacket(PACKET_LEAVE_SLED);
}
