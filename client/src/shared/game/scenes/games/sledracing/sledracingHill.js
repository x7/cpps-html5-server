import hillData from '../../../gamedata/games/sledracing/hills.json';

export const FINISH_GROUND = "F";

const LEVEL_GROUND = ".";
const LOWER_GROUND = "abcdefgh";
const DEFAULT_WADDLE = 103;
const HILL_LENGTH = 18000;
const SQUARE_SIZE = 20;
const ROWS_PER_TILE = 10;
const HEIGHT_STEP = 10;
const LEVEL_ROWS = Array(ROWS_PER_TILE).fill(LEVEL_GROUND.repeat(ROWS_PER_TILE));

export function getHill(waddle) {
    return hillData.hills[waddle] ?? hillData.hills[DEFAULT_WADDLE];
}

export function getTileRows(tile) {
    return hillData.tiles[tile] ?? LEVEL_ROWS;
}

export function getGroundAt(ground, { x, y }, row) {
    if(y > HILL_LENGTH) {
        return FINISH_GROUND;
    }

    return ground[row]?.[Math.round(x / SQUARE_SIZE)] ?? LEVEL_GROUND;
}

export function getGroundHeight(ground) {
    if(ground === LEVEL_GROUND) {
        return 0;
    }

    const steps = LOWER_GROUND.includes(ground) ? -(LOWER_GROUND.indexOf(ground) + 1) : Number(ground);

    return steps * HEIGHT_STEP;
}
