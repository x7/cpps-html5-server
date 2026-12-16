const HALF_SCREEN = 500;
const ELEMENT_ORDER = ["f", "w", "s"];
const WIN_COLUMN_WIDTH = 50;
const WIN_CARD_OVERLAP = 15;
const POWER_SPACING = 40;

export const RING_CENTER = { x: 380, y: 240 };
export const CARD_OFFSCREEN = { x: 375, y: 500 };

export const HANDS = [{ x: 50, y: 385 }, { x: 710, y: 385 }];
export const PICKED_CARDS = [{ x: 225, y: 150 }, { x: 425, y: 150 }];

const POWER_SLOTS = {
    top: [{ x: 205, y: 35 }, { x: 475, y: 35 }, { x: 358, y: 60 }],
    pick: [{ x: 250, y: 110 }, { x: 450, y: 110 }]
};

export const FRONT_CARD_SPACING = 75;
export const BACK_CARD_SPACING = 35;
export const CARD_SCALE = 0.28;
export const PICKED_CARD_SCALE = 0.4;
export const CARD_BACK_SCALE = 0.15;
export const ROUND_SECONDS = 20;

export function getWinPileSpot(seat, element, cardsInPile) {
    const column = ELEMENT_ORDER.indexOf(element);

    return {
        x: 50 + seat * HALF_SCREEN + column * WIN_COLUMN_WIDTH,
        y: 25 + cardsInPile * WIN_CARD_OVERLAP
    };
}

export function getWinPileDepth(seat, position) {
    return 1000 + seat * 100 - position;
}

export function getWinningCardSpot(seat, position) {
    const firstX = seat === 0 ? 45 : 570;

    return { x: firstX + position * WIN_COLUMN_WIDTH, y: 170 };
}

export function getPowerSpot(slot, position) {
    const start = POWER_SLOTS[slot.name][slot.seat];
    const direction = slot.name === "top" ? 1 : -1;

    return { x: start.x, y: start.y + direction * POWER_SPACING * position };
}
