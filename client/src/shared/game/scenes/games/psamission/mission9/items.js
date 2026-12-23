import { COMMON_ITEMS } from "../missionItems.js";

export const ITEMS = {
    ...COMMON_ITEMS,
    transmitter1: 11,
    transmitter2: 12,
    transmitter3: 13,
    flatDuck: 14,
    patchedDuck: 15,
    duck: 16,
    trackingDuck: 17,
    pump: 18,
    gum: 19,
    kitePlans: 20,
    sticks: 21,
    string: 22,
    kiteFrame: 23,
    kite: 24,
    trackingKite: 25,
    binoculars: 27,
    camera: 28,
    lostPhone: 29,
    redChip: 31,
    yellowChip: 32
};

export const TRANSMITTERS = [ITEMS.transmitter1, ITEMS.transmitter2, ITEMS.transmitter3];
export const CHIPS = [ITEMS.redChip, ITEMS.yellowChip];
export const CHIP_PILES = [30, 33, 34, 35, 36, 37, 38];
export const FULL_CHIP_PILE = CHIP_PILES.at(-1);
