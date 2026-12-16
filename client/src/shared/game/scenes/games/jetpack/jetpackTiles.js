export const TILES = {
    empty: 1,
    fuel: 2,
    coin: 3,
    bigCoin: 4,
    life: 5,
    windLeft: 6,
    windRight: 7,
    coinInLeftWind: 10,
    coinInRightWind: 11,
    ledge: 14,
    firstDanger: 15
};

const WIND_SPEED = 8;

export function getWind(tile) {
    if(tile === TILES.windLeft || tile === TILES.coinInLeftWind) {
        return -WIND_SPEED;
    }

    if(tile === TILES.windRight || tile === TILES.coinInRightWind) {
        return WIND_SPEED;
    }

    return 0;
}

export function getCollectedTile(tile) {
    if(tile === TILES.coinInLeftWind) {
        return { tile: TILES.windLeft, frame: TILES.windLeft };
    }

    if(tile === TILES.coinInRightWind) {
        return { tile: TILES.windRight, frame: TILES.windLeft };
    }

    return { tile: TILES.empty, frame: TILES.empty };
}

export function canCollect(tile) {
    return [TILES.fuel, TILES.coin, TILES.bigCoin, TILES.life, TILES.coinInLeftWind, TILES.coinInRightWind].includes(tile);
}
