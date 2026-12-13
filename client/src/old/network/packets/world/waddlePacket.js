import { PACKET_GET_WADDLES, PACKET_JOIN_WADDLE, PACKET_LEAVE_SLED, PACKET_LEAVE_WADDLE, PACKET_SLED_MOVE, PACKET_SLED_READY } from "../../packetTypes.js";
import { getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { onJoinWaddle, onStartWaddle, updateWaddle } from "../../../game/scenes/world/waddles/waddleHelper.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_SLED_RACING } from "../../../game/scenes/sceneNames.js";

export function receiveGetWaddlesPacket(response) {
    const packet = parsePacket(response.body);
    const room = getRoom();
    if(room == null || packet.room !== ClientPenguin.getClient().getCurrentRoom()) {
        return;
    }

    for(const [id, seats] of Object.entries(packet.waddles)) {
        updateWaddle(room, Number(id), seats);
    }
}

export function receiveUpdateWaddlePacket(response) {
    const packet = parsePacket(response.body);
    const room = getRoom();
    if(room == null || packet.room !== ClientPenguin.getClient().getCurrentRoom()) {
        return;
    }

    updateWaddle(room, packet.waddle, packet.seats);
}

export function receiveJoinWaddlePacket(response) {
    const packet = parsePacket(response.body);
    const room = getRoom();
    if(room == null) {
        return;
    }

    onJoinWaddle(room, packet.waddle, packet.seat);
}

export function receiveStartWaddlePacket(response) {
    const packet = parsePacket(response.body);
    const room = getRoom();
    if(room == null) {
        return;
    }

    onStartWaddle(room, packet);
}

export function receiveSledMovePacket(response) {
    getSledScene()?.receiveMove(parsePacket(response.body));
}

export function receiveSledStartPacket() {
    getSledScene()?.startCountdown();
}

function getSledScene() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_GAME_SLED_RACING)) {
        return null;
    }

    return sceneManager.get(SCENE_GAME_SLED_RACING);
}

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
