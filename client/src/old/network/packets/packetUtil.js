import { ClientPenguin } from "../../game/penguin/clientPenguin.js";
import { getSceneManager } from "../../main.js";
import { getManager } from "../network.js";
import { SERVER_VERIFY_PACKET } from "../topics.js";
import { getIglooRoom, getRoomScene } from "../../../shared/game/igloo/iglooHelper.js";
import { SCENE_ROOM_IGLOO } from "../../game/scenes/sceneNames.js";
import { rememberDisplayNames } from "../../../shared/game/penguin/displayNames.js";
import { removePlayer } from "../../game/scenes/world/rooms/roomSceneHelper.js";

export function createPacket(name, data) {
    const client = ClientPenguin.getClient();

    data["penguin"] = { "username": client.getUsername(), "id": client.getId() };
    data["token"] = client.getToken();
    data["currentRoom"] = client.getCurrentRoom();

    return JSON.stringify({ name: name, data: data });
}

export function parsePacket(packet) {
    const data = JSON.parse(packet);
    rememberDisplayNames(data);

    return data;
}

export function sendGatewayPacket(type, data = {}) {
    const manager = getManager();
    if(manager == null) {
        return;
    }

    data["packet_type"] = type;
    manager.send(SERVER_VERIFY_PACKET, data);
}

export function getRoom() {
    const room = getSceneManager().get(getRoomScene(ClientPenguin.getClient().getCurrentRoom()));
    if(room == null || (room.players == null && room.waitingPlayers == null)) {
        return null;
    }

    return room;
}

export function getOtherPlayer(packet) {
    const username = packet.penguin.username;
    if(username === ClientPenguin.getClient().getUsername()) {
        return null;
    }

    return getRoom()?.players.get(username) ?? null;
}

export function removePlayerByUsername(username) {
    const room = getRoom();
    if(room != null) {
        removePlayer(room, username);
    }
}

export function getOwnerIgloo(owner) {
    const sceneManager = getSceneManager();
    if(ClientPenguin.getClient().getCurrentRoom() !== getIglooRoom(owner) || !sceneManager.isActive(SCENE_ROOM_IGLOO)) {
        return null;
    }

    return sceneManager.get(SCENE_ROOM_IGLOO);
}
