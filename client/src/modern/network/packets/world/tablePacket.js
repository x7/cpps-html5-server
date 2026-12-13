import { PACKET_GET_TABLES, PACKET_JOIN_TABLE, PACKET_LEAVE_TABLE, PACKET_TABLE_MOVE } from "../../packetTypes.js";
import { isCurrentRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { roomManager } from "../../../game/rooms/roomManager";
import { getRoomScene } from "../../../../shared/game/igloo/iglooHelper.js";
import { createTableGameQueues, onJoinTable, updateRoomTable } from "../../../../shared/game/tables/roomTables.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_TREASURE_HUNT } from "../../../game/scenes/sceneNames.js";

const GAME_SCENES = [SCENE_GAME_FIND_FOUR, SCENE_GAME_MANCALA, SCENE_GAME_TREASURE_HUNT];

function getTableRoom(packet) {
    const room = roomManager.getRoom();
    if(room == null || (packet.room != null && !isCurrentRoom(packet))) {
        return null;
    }

    const scene = getSceneManager().get(getRoomScene(room.getRoomName()));
    if(scene?.roomTables == null) {
        return null;
    }

    return scene;
}

export function receiveGetTablesPacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    for(const [id, count] of Object.entries(packet.tables)) {
        updateRoomTable(room, id, count);
    }
}

export function receiveUpdateTablePacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    updateRoomTable(room, packet.table, packet.count);
}

export function receiveJoinTablePacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    onJoinTable(room, packet);
}

function getGameScene() {
    const sceneManager = getSceneManager();
    const key = GAME_SCENES.find((name) => sceneManager.isActive(name));
    if(key == null) {
        return null;
    }

    return sceneManager.get(key);
}

export const TABLE_QUEUES = {
    "get_tables": receiveGetTablesPacket,
    "join_table": receiveJoinTablePacket,
    ...createTableGameQueues(getGameScene, parsePacket)
};

export function sendGetTablesPacket(room) {
    sendGatewayPacket(PACKET_GET_TABLES, { "room": room });
}

export function sendJoinTablePacket(table) {
    sendGatewayPacket(PACKET_JOIN_TABLE, { "table": table });
}

export function sendLeaveTablePacket() {
    sendGatewayPacket(PACKET_LEAVE_TABLE);
}

export function sendTableMovePacket(move) {
    sendGatewayPacket(PACKET_TABLE_MOVE, { "move": move });
}
