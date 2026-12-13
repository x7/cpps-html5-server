import { PACKET_GET_TABLES, PACKET_JOIN_TABLE, PACKET_LEAVE_TABLE, PACKET_TABLE_MOVE } from "../../packetTypes.js";
import { getRoom, parsePacket, sendGatewayPacket } from "../packetUtil.js";
import { ClientPenguin } from "../../../game/penguin/clientPenguin.js";
import { createFourGameQueues, onJoinFourTable, updateFourTable } from "../../../../shared/game/tables/fourTables.js";
import { getSceneManager } from "../../../main.js";
import { SCENE_GAME_FIND_FOUR } from "../../../game/scenes/sceneNames.js";

function getTableRoom(packet) {
    const room = getRoom();
    if(room?.fourTables == null) {
        return null;
    }

    if(packet.room != null && packet.room !== ClientPenguin.getClient().getCurrentRoom()) {
        return null;
    }

    return room;
}

export function receiveGetTablesPacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    for(const [id, count] of Object.entries(packet.tables)) {
        updateFourTable(room, id, count);
    }
}

export function receiveUpdateTablePacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    updateFourTable(room, packet.table, packet.count);
}

export function receiveJoinTablePacket(response) {
    const packet = parsePacket(response.body);
    const room = getTableRoom(packet);
    if(room == null) {
        return;
    }

    onJoinFourTable(room, packet);
}

function getFourScene() {
    const sceneManager = getSceneManager();
    if(!sceneManager.isActive(SCENE_GAME_FIND_FOUR)) {
        return null;
    }

    return sceneManager.get(SCENE_GAME_FIND_FOUR);
}

export const TABLE_QUEUES = {
    "get_tables": receiveGetTablesPacket,
    "join_table": receiveJoinTablePacket,
    ...createFourGameQueues(getFourScene, parsePacket)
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

export function sendTableMovePacket(column) {
    sendGatewayPacket(PACKET_TABLE_MOVE, { "column": column });
}
