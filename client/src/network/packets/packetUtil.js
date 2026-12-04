import { ClientPenguin } from "../../game/penguin/clientPenguin";
import { roomManager } from "../../game/rooms/roomManager";
import { getSceneManager } from "../../main";
import { getManager } from "../network";
import { SERVER_VERIFY_PACKET } from "../topics";

// creates a packet to send to the server
export function createPacket(name, data) {
    const clientPenguin = ClientPenguin.getClient();
    const username = clientPenguin.getUsername();
    const id = clientPenguin.getId();
    const token = clientPenguin.getToken();

    data["penguin"] = { "username": username, "id": id };
    data["token"] = token;
    data["currentRoom"] = getSceneManager().getCurrentScene().scene.key;

    return JSON.stringify({ name, data });
}

export function parsePacket(packet) {
    return JSON.parse(packet);
}

export function sendGatewayPacket(type, data = {}) {
    data["packet_type"] = type;
    getManager().send(SERVER_VERIFY_PACKET, data);
}

// null when the packet is ours or the player isnt in our room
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
    const room = roomManager.getRoom();
    if(room == null) {
        return;
    }

    const player = room.getPlayerByUsername(username);
    if(player == null) {
        return;
    }

    room.removePlayer(player);
}
