import levelData from "../../../gamedata/games/thinice/levels.json";

export const TILES = {
    outside: 1,
    ice: 2,
    floor: 3,
    thickIce: 4,
    exit: 5,
    key: 6,
    coinBag: 7,
    keyOnFloor: 8,
    keyOnThickIce: 9,
    warp: 11,
    sinkHole: 12,
    hiddenPath: 13,
    secretSwitch: 14,
    secretDoor: 15,
    wall: 20,
    lock: 21,
    water: 22
};

export const UNDER_KEY = {
    [TILES.key]: TILES.ice,
    [TILES.keyOnFloor]: TILES.floor,
    [TILES.keyOnThickIce]: TILES.thickIce
};

export const TILE_ANIMATIONS = {
    [TILES.key]: "thinice_tile6_play",
    [TILES.keyOnFloor]: "thinice_tile8_play",
    [TILES.keyOnThickIce]: "thinice_tile9_play",
    [TILES.water]: "thinice_water_play"
};

export function getTile(symbol) {
    return TILES[levelData.legend[symbol]];
}
