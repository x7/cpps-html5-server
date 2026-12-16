import { getMultiplier, updateNoteBonus, updateNoteCombo } from "./danceCombo.js";
import { RESULT_ALMOST, RESULT_BOO, RESULT_GOOD, RESULT_GREAT, RESULT_MISS, RESULT_PERFECT } from "./danceNotes.js";
import { DIFFICULTY_EXPERT } from "./danceSongs.js";

export const MAX_RATING = 30;

const NOTE_SCORES = {
    [RESULT_PERFECT]: { points: 10, ratingChange: 1, keepsCombo: true },
    [RESULT_GREAT]: { points: 5, ratingChange: 1, keepsCombo: true },
    [RESULT_GOOD]: { points: 2, ratingChange: 0, keepsCombo: true },
    [RESULT_ALMOST]: { points: 1, ratingChange: -2, keepsCombo: false },
    [RESULT_MISS]: { points: 0, ratingChange: -5, keepsCombo: false },
    [RESULT_BOO]: { points: 0, ratingChange: -5, keepsCombo: false }
};

export function createNoteBreakdown() {
    return Object.keys(NOTE_SCORES).map(() => 0);
}

export function normalisedRating(engine) {
    return Math.floor(engine.currentRating / (MAX_RATING / 3));
}

function getDifficultyBonus(engine) {
    return engine.currentDifficulty === DIFFICULTY_EXPERT ? 2 : 1;
}

export function handleScoreUpdate(engine, result) {
    const { points, ratingChange, keepsCombo } = NOTE_SCORES[result];
    const comboLost = !keepsCombo && engine.consecutiveNotes > 50;
    engine.currentRating += ratingChange;
    engine.consecutiveNotes = keepsCombo ? engine.consecutiveNotes + 1 : 0;
    engine.statsNoteBreakdown[result]++;
    engine.statsLongestChain = Math.max(engine.statsLongestChain, engine.consecutiveNotes);
    if(engine.consecutiveNotes > 0) {
        engine.statsNotesHit++;
    }

    engine.currentRating = Math.max(0, Math.min(engine.currentRating, MAX_RATING - 1));
    engine.currentMultiplier = getMultiplier(engine.consecutiveNotes);
    engine.currentScore += points * engine.currentMultiplier * getDifficultyBonus(engine);
    updateNoteCombo(engine.animation, result, engine.consecutiveNotes, comboLost, engine.currentScore, normalisedRating(engine));
}

export function handleHoldBonus(engine, type, result, length) {
    const holdPoints = NOTE_SCORES[result]?.points ?? 0;
    const points = Math.round(holdPoints * engine.currentMultiplier * length / 500) * getDifficultyBonus(engine);
    if(points <= 0) {
        return;
    }

    engine.currentScore += points;
    updateNoteBonus(engine.animation, type, points, engine.currentScore);
}
