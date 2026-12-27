import { PACKET_GET_WADDLES, PACKET_JOIN_WADDLE, PACKET_LEAVE_SLED, PACKET_LEAVE_WADDLE, PACKET_SLED_MOVE, PACKET_SLED_READY, PACKET_CARD_READY, PACKET_CARD_MOVE, PACKET_LEAVE_CARD, PACKET_GET_NINJA, PACKET_JOIN_MATCH, PACKET_LEAVE_MATCH, PACKET_VISIT_SENSEI, PACKET_JOIN_SENSEI, PACKET_FIRE_READY, PACKET_FIRE_MOVE, PACKET_LEAVE_FIRE, PACKET_GET_FIRE_DECK, PACKET_WATER_READY, PACKET_WATER_MOVE, PACKET_LEAVE_WATER, PACKET_GET_WATER_DECK, PACKET_GET_SNOW_INFO, PACKET_JOIN_SNOW, PACKET_SNOW_READY, PACKET_SNOW_MOVE, PACKET_LEAVE_SNOW } from "../../packetTypes.js";
import { getRoom, isCurrentRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { onJoinWaddle, onStartWaddle } from "../../../game/scenes/world/waddles/waddleHelper.js";
import { updateWaddle } from "../../../../shared/game/scenes/waddle/waddleRoomHelper.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_CARD_JITSU, SCENE_GAME_CARD_JITSU_FIRE, SCENE_GAME_CARD_JITSU_SNOW, SCENE_GAME_CARD_JITSU_WATER, SCENE_GAME_FIRE_SENSEI, SCENE_GAME_SENSEI, SCENE_GAME_SLED_RACING, SCENE_GAME_WATER_SENSEI, SCENE_INTERFACE_NINJA_PROGRESS, SCENE_ROOM_DOJO, SCENE_ROOM_FIRE_DOJO, SCENE_ROOM_SNOW_DOJO, SCENE_ROOM_WATER_DOJO } from "../../../game/scenes/sceneNames.js";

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

export function receiveCardFirePacket(response) {
    getActiveScene(SCENE_GAME_CARD_JITSU_FIRE)?.receive(parsePacket(response.body));
}

export function receiveCardWaterPacket(response) {
    getActiveScene(SCENE_GAME_CARD_JITSU_WATER)?.receive(parsePacket(response.body));
}

export function receiveCardSnowPacket(response) {
    getActiveScene(SCENE_GAME_CARD_JITSU_SNOW)?.receive(parsePacket(response.body));
}

export function receiveCardMatchPacket(response) {
    const packet = parsePacket(response.body);
    getActiveScene(SCENE_GAME_SENSEI)?.receiveMatch(packet);
    getActiveScene(SCENE_GAME_FIRE_SENSEI)?.receiveMatch(packet);
    getActiveScene(SCENE_GAME_WATER_SENSEI)?.receiveMatch(packet);
}

export function receiveGetNinjaPacket(response) {
    const packet = parsePacket(response.body);
    getActiveScene(SCENE_INTERFACE_NINJA_PROGRESS)?.onNinjaData?.(packet);
    getActiveScene(SCENE_GAME_SENSEI)?.onNinjaData(packet);
    getActiveScene(SCENE_GAME_FIRE_SENSEI)?.onNinjaData(packet);
    getActiveScene(SCENE_GAME_WATER_SENSEI)?.onNinjaData(packet);
    getActiveScene(SCENE_ROOM_DOJO)?.onNinjaData(packet);
    getActiveScene(SCENE_ROOM_FIRE_DOJO)?.onNinjaData(packet);
    getActiveScene(SCENE_ROOM_WATER_DOJO)?.onNinjaData(packet);
    getActiveScene(SCENE_ROOM_SNOW_DOJO)?.onNinjaData(packet);
}

function getWaddleRoom() {
    const room = getRoom();

    return room?.waddleGame == null ? null : room;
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
    "card_fire": receiveCardFirePacket,
    "card_water": receiveCardWaterPacket,
    "card_snow": receiveCardSnowPacket,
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

export function sendVisitSenseiPacket() {
    sendGatewayPacket(PACKET_VISIT_SENSEI);
}

export function sendJoinSenseiPacket() {
    sendGatewayPacket(PACKET_JOIN_SENSEI);
}

export function sendFireReadyPacket() {
    sendGatewayPacket(PACKET_FIRE_READY);
}

export function sendFireMovePacket(choice, value) {
    sendGatewayPacket(PACKET_FIRE_MOVE, { "choice": choice, "value": value });
}

export function sendLeaveFirePacket() {
    sendGatewayPacket(PACKET_LEAVE_FIRE);
}

export function sendGetFireDeckPacket() {
    sendGatewayPacket(PACKET_GET_FIRE_DECK);
}

export function sendWaterReadyPacket() {
    sendGatewayPacket(PACKET_WATER_READY);
}

export function sendWaterMovePacket(choice, value) {
    sendGatewayPacket(PACKET_WATER_MOVE, { "choice": choice, "value": value });
}

export function sendLeaveWaterPacket() {
    sendGatewayPacket(PACKET_LEAVE_WATER);
}

export function sendGetWaterDeckPacket() {
    sendGatewayPacket(PACKET_GET_WATER_DECK);
}

export function sendGetSnowInfoPacket() {
    sendGatewayPacket(PACKET_GET_SNOW_INFO);
}

export function sendJoinSnowPacket(element, tusk) {
    sendGatewayPacket(PACKET_JOIN_SNOW, { "element": element, "tusk": tusk });
}

export function sendSnowReadyPacket() {
    sendGatewayPacket(PACKET_SNOW_READY);
}

export function sendSnowMovePacket(choice, details) {
    sendGatewayPacket(PACKET_SNOW_MOVE, { "choice": choice, ...details });
}

export function sendLeaveSnowPacket() {
    sendGatewayPacket(PACKET_LEAVE_SNOW);
}
