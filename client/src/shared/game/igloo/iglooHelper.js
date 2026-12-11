const IGLOO_PREFIX = "igloo:";
const BACKYARD_PREFIX = "backyard:";

export const SCENE_ROOM_IGLOO = "IglooScene";
export const SCENE_ROOM_BACKYARD = "BackyardScene";

const PLAYER_ROOM_SCENES = {
    [IGLOO_PREFIX]: SCENE_ROOM_IGLOO,
    [BACKYARD_PREFIX]: SCENE_ROOM_BACKYARD
};

export function getIglooRoom(username) {
    return IGLOO_PREFIX + username;
}

export function getBackyardRoom(username) {
    return BACKYARD_PREFIX + username;
}

export function getRoomScene(room) {
    const prefix = Object.keys(PLAYER_ROOM_SCENES).find((key) => room?.startsWith(key));
    if(prefix == null) {
        return room;
    }

    return PLAYER_ROOM_SCENES[prefix];
}

export function isOwnIgloo(penguin) {
    return penguin.getCurrentRoom() === getIglooRoom(penguin.getUsername());
}

export function getRoomOwner(room) {
    return room.substring(room.indexOf(":") + 1);
}
