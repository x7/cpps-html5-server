import { getTime } from "./pufflescapeClock.js";
import { showFinalScore } from "./pufflescapeFinalScreen.js";
import { showWinScore } from "./pufflescapeWinScreen.js";

const COUNTDOWN_TIME = 3000;
const COLLECTABLE_COINS = 15;
const HARD_COLLECTABLE_COINS = 75;
const CHALLENGE_BONUS = 3;
const HARD_COLLECTABLE_STAMP = 427;
const CHALLENGE_STAMP = 429;
const FULL_CHALLENGE_STAMP = 430;

export function updateLevelScore(game) {
    const { name, startTime, isChallenge, collectedCount, collectedHardCount, totalCollectables } = game.currentLevel;
    const countdown = isChallenge ? COUNTDOWN_TIME : 0;
    updateScore(game, name, {
        normalCollectables: collectedCount,
        totalNormalCollectables: totalCollectables,
        hardCollectable: collectedHardCount === 1,
        timeToComplete: getTime(game) - startTime - countdown
    });
}

export function updateScore(game, name, score) {
    const { levelIcons, levelSelect } = game.ui;
    const showScore = name === "LevelFinal1" ? showFinalScore : showWinScore;
    levelIcons[name].updateScore(score);
    showScore(game, score);
    addStamps(game, score);
    levelSelect.coins = countCoins(Object.values(levelIcons));
}

function addStamps({ currentLevel, stamps }, { normalCollectables, totalNormalCollectables, hardCollectable }) {
    if(!currentLevel.isChallenge && hardCollectable) {
        stamps.add(HARD_COLLECTABLE_STAMP);
    }

    if(currentLevel.isChallenge && normalCollectables === totalNormalCollectables) {
        stamps.add(FULL_CHALLENGE_STAMP);
    }

    if(currentLevel.isChallenge && normalCollectables > 0) {
        stamps.add(CHALLENGE_STAMP);
    }
}

function countCoins(icons) {
    let coins = 0;
    for(const { isChallenge, score } of icons) {
        const bonus = isChallenge ? CHALLENGE_BONUS : 1;
        const hardCoins = score.hardCollectable ? HARD_COLLECTABLE_COINS : 0;
        coins += (score.normalCollectables * COLLECTABLE_COINS + hardCoins) * bonus;
    }

    return coins;
}
