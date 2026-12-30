import { loadClothingTexture } from "../../../shared/game/penguin/clothingHelper.js";
import { roomManager } from "../rooms/roomManager";

const PUFFLE_COLOURS = {
    0: "blue",
    1: "pink",
    2: "black",
    3: "green",
    4: "purple",
    5: "red",
    6: "yellow",
    7: "white",
    8: "orange",
    9: "brown",
    10: "rainbow",
    11: "gold",
    1006: "blue1006",
    1007: "orange1007",
    1008: "green1008",
    1009: "orange1009",
    1010: "pink1010",
    1011: "blue1011",
    1012: "green1012",
    1013: "pink1013",
    1014: "white1014",
    1015: "red1015",
    1016: "blue1016",
    1017: "black1017",
    1018: "red1018",
    1019: "purple1019",
    1020: "yellow1020"
};

export const TREASURE_COINS = 0;
export const TREASURE_FOOD = 1;
export const TREASURE_FURNITURE = 2;
export const TREASURE_CLOTHING = 3;
export const TREASURE_NUGGETS = 4;

export function getCareIconFrame(asset) {
    return `care_icons/${asset.replace(".swf", "")}`;
}

function getPuffleKind(puffle) {
    if(puffle.subtype > 0) {
        return puffle.subtype;
    }

    return puffle.type;
}

export function isWildPuffle(puffle) {
    return puffle.subtype > 0;
}

export function getPuffleColour(puffle) {
    return PUFFLE_COLOURS[getPuffleKind(puffle)] ?? PUFFLE_COLOURS[0];
}

export function getPuffleBaseColour(puffle) {
    return PUFFLE_COLOURS[puffle.type] ?? PUFFLE_COLOURS[0];
}

export function getPuffleTexture(folder, colour) {
    return `puffle_${folder}_${colour}`;
}

export function loadPuffleSprite(scene, folder, colour, callback) {
    const path = `assets/puffles/${folder}`;
    loadClothingTexture(scene, getPuffleTexture(folder, colour), `${path}/${colour}.json`, path, callback);
}

export function loadPuffleJson(scene, key, url, callback) {
    if(scene.cache.json.exists(key)) {
        callback(scene.cache.json.get(key));
        return;
    }

    scene.load.once(`filecomplete-json-${key}`, () => callback(scene.cache.json.get(key)));
    scene.load.json(key, url);
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}

export function getRoomPlayer(username) {
    return roomManager.getRoom()?.getPlayerByUsername(username);
}

export function updateWalkingPuffle(owner, stats) {
    const penguin = getRoomPlayer(owner);
    const puffle = penguin?.walkingPuffle?.puffle;
    if(puffle?.id !== stats.id) {
        return null;
    }

    const before = { ...puffle };
    Object.assign(puffle, stats);

    return { penguin, before };
}

const myPuffles = { puffles: [], items: {}, digReadyAt: 0 };

export function setMyPuffles(packet) {
    myPuffles.puffles = packet.puffles;
    myPuffles.items = packet.items;
    setDigCooldown(packet.digCooldown);
}

export function setDigCooldown(seconds) {
    myPuffles.digReadyAt = Date.now() + seconds * 1000;
}

export function getDigCooldown() {
    return Math.max(0, Math.ceil((myPuffles.digReadyAt - Date.now()) / 1000));
}

export function getMyPuffles() {
    return myPuffles.puffles;
}

export function getMyPuffle(puffleId) {
    for(const puffle of myPuffles.puffles) {
        if(puffle.id === puffleId) {
            return puffle;
        }
    }

    return null;
}

export function getMyWalkingPuffle() {
    for(const puffle of myPuffles.puffles) {
        if(puffle.walking) {
            return puffle;
        }
    }

    return null;
}

export function updateMyPuffle(puffle) {
    removeMyPuffle(puffle.id);
    myPuffles.puffles.push(puffle);
}

export function removeMyPuffle(puffleId) {
    myPuffles.puffles = myPuffles.puffles.filter((puffle) => puffle.id !== puffleId);
}

export function getCareItems() {
    return myPuffles.items;
}

export function setCareItems(items) {
    myPuffles.items = items;
}
