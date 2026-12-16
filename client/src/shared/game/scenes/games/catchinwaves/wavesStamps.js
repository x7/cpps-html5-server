export const STAMPS = {
    firstTrick: 93,
    puffleSurfin: 94,
    easyFlip: 95,
    easyTube: 96,
    easyGrind: 97,
    graduate: 98,
    trickStar: 99,
    podiumPuffle: 100,
    flipStar: 101,
    easyJump: 102,
    superTube: 103,
    easySpin: 104,
    superSpin: 105,
    superGrind: 106,
    maxGrind: 107,
    firstPlace: 108,
    maxFlips: 109,
    highJump: 110,
    maxTube: 111,
    maxSpin: 112,
    shark: 113,
    survivor: 114
};

// TODO: stamps only last for this game, nothing gets sent to the server yet
export function earnStamp(game, stamp) {
    game.stamps.add(stamp);
}

export function earnStampsFor(game, amount, rewards) {
    for(const { atLeast, stamp } of rewards) {
        if(amount >= atLeast) {
            earnStamp(game, stamp);
        }
    }
}
