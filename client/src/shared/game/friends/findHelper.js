import findMessages from "./findMessages.json";
import { getMinigameByRoom } from "../minigames/minigames.js";

const IGLOO_PREFIXES = ["igloo:", "backyard:"];

// packet is the find_buddy reply { username, location, roomName }
export function getFindMessage(packet, name, myUsername) {
    return getFindTemplate(packet, myUsername).replace("%name%", name);
}

function getFindTemplate(packet, myUsername) {
    const location = packet.location;
    if(findMessages.rooms[location]) {
        return findMessages.rooms[location];
    }

    const owner = getIglooOwner(location);
    if(owner != null) {
        return findMessages.igloos[getIglooKey(owner, packet.username, myUsername)];
    }

    if(packet.roomName) {
        return `%name% is in the ${packet.roomName}`;
    }

    return getGameTemplate(location);
}

function getGameTemplate(location) {
    const minigame = getMinigameByRoom(Number(location));
    const key = minigame?.logo ?? location;
    if(findMessages.games[key]) {
        return findMessages.games[key];
    }

    if(minigame != null) {
        return `%name% is playing ${minigame.name}`;
    }

    return findMessages.hidden;
}

function getIglooOwner(location) {
    const prefix = IGLOO_PREFIXES.find((entry) => location.startsWith(entry));
    if(prefix == null) {
        return null;
    }

    return location.substring(prefix.length).toLowerCase();
}

function getIglooKey(owner, username, myUsername) {
    if(owner === myUsername.toLowerCase()) {
        return "yours";
    }

    if(owner === username.toLowerCase()) {
        return "theirs";
    }

    return "other";
}
