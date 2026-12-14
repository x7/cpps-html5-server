import { PACKET_GET_WADDLES, PACKET_JOIN_WADDLE, PACKET_LEAVE_SLED, PACKET_LEAVE_WADDLE, PACKET_SLED_MOVE, PACKET_SLED_READY, PACKET_CARD_READY, PACKET_CARD_MOVE, PACKET_LEAVE_CARD, PACKET_GET_NINJA, PACKET_JOIN_MATCH, PACKET_LEAVE_MATCH, PACKET_JOIN_SENSEI } from "../../packetTypes.js";
import { isCurrentRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { onJoinWaddle, onStartWaddle, updateWaddle } from "../../../game/scenes/world/waddles/waddleHelper.js";
import { getSceneManager } from "../../../main.js";
import { roomManager } from "../../../game/rooms/roomManager";
import { getRoomScene } from "../../../../shared/game/igloo/iglooHelper.js";
import { SCENE_GAME_CARD_JITSU, SCENE_GAME_SENSEI, SCENE_GAME_SLED_RACING, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO } from "../../../game/scenes/sceneNames.js";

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
    getActiveScene(SCENE_GAME_SLED_RACING)?.receiveMove(parsePacket(response.body));
}

export function receiveSledStartPacket() {
    getActiveScene(SCENE_GAME_SLED_RACING)?.startCountdown();
}

export function receiveCardJitsuPacket(response) {
    getActiveScene(SCENE_GAME_CARD_JITSU)?.receive(parsePacket(response.body));
}

export function receiveCardMatchPacket(response) {
    getActiveScene(SCENE_GAME_SENSEI)?.receiveMatch(parsePacket(response.body));
}

export function receiveGetNinjaPacket(response) {
    const packet = parsePacket(response.body);
    getActiveScene(SCENE_INTERFACE_NINJA_PROGRESS)?.onNinjaData?.(packet);
    getActiveScene(SCENE_GAME_SENSEI)?.onNinjaData(packet);
    getActiveScene(SCENE_ROOM_DOJO)?.onNinjaData(packet);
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

function getActiveScene(key) {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(key)) {
        return null;
    }

    return sceneManager.get(key);
}

export const WADDLE_QUEUES = {
    "get_waddles": receiveGetWaddlesPacket,
    "join_waddle": receiveJoinWaddlePacket,
    "start_waddle": receiveStartWaddlePacket,
    "sled_move": receiveSledMovePacket,
    "sled_start": receiveSledStartPacket,
    "card_jitsu": receiveCardJitsuPacket,
    "card_match": receiveCardMatchPacket,
    "get_ninja": receiveGetNinjaPacket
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

export function sendCardReadyPacket() {
    sendGatewayPacket(PACKET_CARD_READY);
}

export function sendCardMovePacket(instr, value) {
    sendGatewayPacket(PACKET_CARD_MOVE, { "instr": instr, "value": value });
}

export function sendLeaveCardPacket() {
    sendGatewayPacket(PACKET_LEAVE_CARD);
}

export function sendGetNinjaPacket(check = false) {
    sendGatewayPacket(PACKET_GET_NINJA, { "check": check });
}

export function sendJoinMatchPacket() {
    sendGatewayPacket(PACKET_JOIN_MATCH);
}

export function sendLeaveMatchPacket() {
    sendGatewayPacket(PACKET_LEAVE_MATCH);
}

export function sendJoinSenseiPacket() {
    sendGatewayPacket(PACKET_JOIN_SENSEI);
}
