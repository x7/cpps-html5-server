import { ClientPenguin } from "../../game/penguin/clientPenguin";
import { roomManager } from "../../game/rooms/roomManager";
import { getSceneManager } from "../../main";
import { getManager } from "../network";
import { SERVER_VERIFY_PACKET } from "../topics";
import { getRoomScene } from "../../../shared/game/igloo/iglooHelper";
import { rememberDisplayNames } from "../../../shared/game/penguin/displayNames.js";

export function createPacket(name, data) {
    const clientPenguin = ClientPenguin.getClient();
    const username = clientPenguin.getUsername();
    const id = clientPenguin.getId();
    const token = clientPenguin.getToken();

    data["penguin"] = { "username": username, "id": id };
    data["token"] = token;
    data["currentRoom"] = getCurrentRoomId();

    return JSON.stringify({ name, data });
}

export function getCurrentRoomId() {
    const key = getSceneManager().getCurrentScene().scene.key;
    const room = ClientPenguin.getClient().getCurrentRoom();
    if(getRoomScene(room) === key) {
        return room;
    }

    return key;
}

export function parsePacket(packet) {
    const data = JSON.parse(packet);
    rememberDisplayNames(data);

    return data;
}

export function sendGatewayPacket(type, data = {}) {
    data["packet_type"] = type;
    getManager().send(SERVER_VERIFY_PACKET, data);
}

export function getOtherPlayer(packet) {
    const username = packet.penguin.username;
    if(username === ClientPenguin.getClient().getUsername()) {
        return null;
    }

    const room = roomManager.getRoom();
    if(room == null) {
        return null;
    }

    return room.getPlayerByUsername(username);
}

export function removePlayerByUsername(username) {
    roomManager.getRoom()?.removeByUsername(username);
}

export function isCurrentRoom(packet) {
    return packet.room != null && packet.room === roomManager.getRoom()?.getRoomName();
}

export function getWaitingPlayer(packet) {
    return roomManager.getRoom()?.getWaiting(packet.penguin.username) ?? null;
}
