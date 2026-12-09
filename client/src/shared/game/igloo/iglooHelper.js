const IGLOO_PREFIX = "igloo:";

export const SCENE_ROOM_IGLOO = "IglooScene";

export function getIglooRoom(username) {
    return IGLOO_PREFIX + username;
}

export function getRoomScene(room) {
    if(room != null && room.startsWith(IGLOO_PREFIX)) {
        return SCENE_ROOM_IGLOO;
    }

    return room;
}
