const LOWEST_CARD_WINS = 1;
const OWN_CARD_PLUS_TWO = 2;
const OPPONENT_CARD_MINUS_TWO = 3;

const BLOCKED_ELEMENTS = {
    13: "s",
    14: "f",
    15: "w"
};

export function isLowestWins(type) {
    return type === LOWEST_CARD_WINS;
}

export function isValueChange(type) {
    return type === OWN_CARD_PLUS_TWO || type === OPPONENT_CARD_MINUS_TWO;
}

export function isDiscard(type) {
    const discardsOne = type >= 4 && type <= 12;
    const discardsColour = type >= 19 && type <= 24;

    return discardsOne || discardsColour;
}

export function isBlock(type) {
    return getBlockedElement(type) != null;
}

export function getBlockedElement(type) {
    return BLOCKED_ELEMENTS[type];
}

export function isSwap(type) {
    return type >= 16 && type <= 18;
}

export function startsNextRound(type) {
    return isLowestWins(type) || isValueChange(type) || isBlock(type);
}
