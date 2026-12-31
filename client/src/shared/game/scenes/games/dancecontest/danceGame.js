import { getClip } from "../timeline/player/missingClip.js";
import { getText, playSound, stopMusic } from "../timeline/timelineGameHelper.js";
import { getTimer, startMusic, DIFFICULTY_EASY, DIFFICULTY_EXPERT, DIFFICULTY_HARD, DIFFICULTY_MEDIUM, getBeatLength, getCoinsWon, getSongNotes, SONGS, getNoteHitPercentage } from "./danceHelper.js";
import { createFloor, isMultiplayer, leaveFloor, sendKeys, updateFloor } from "./danceFloor.js";
import { createMenu, loadMenu } from "./danceMenus.js";
import { applyQuality, createAnimation, endAnimation, showSong, startAnimation, updateHUD, removeDancer, TOTAL_DANCE_FRAMES, updateDancer } from "./danceMoves.js";
import { createNoteManager, destroyNotes, hideNotes, initNotes, updateNotes, getMultiplier, updateNoteBonus, updateNoteCombo } from "./danceNotes.js";
import { updateBackground, updateDancefloor } from "./danceScripts.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

const NOTE_TIME_ON_SCREEN = {
    [DIFFICULTY_EASY]: 4000,
    [DIFFICULTY_MEDIUM]: 2500,
    [DIFFICULTY_HARD]: 1750,
    [DIFFICULTY_EXPERT]: 1500
};

const TIPS = [
    "menu_tip_multiplier",
    "menu_tip_longnotes",
    "menu_tip_dances",
    "menu_tip_lights",
    "menu_tip_multiplier_light",
    "menu_tip_practice",
    "menu_tip_expert_mode",
    "menu_tip_note_combos"
];

const MAX_RATING = 30;

const NOTE_SCORES = {
    perfect: { points: 10, ratingChange: 1, keepsCombo: true },
    great: { points: 5, ratingChange: 1, keepsCombo: true },
    good: { points: 2, ratingChange: 0, keepsCombo: true },
    almost: { points: 1, ratingChange: -2, keepsCombo: false },
    miss: { points: 0, ratingChange: -5, keepsCombo: false },
    boo: { points: 0, ratingChange: -5, keepsCombo: false }
};

export function createEngine(scene, movie) {
    const engine = {
        scene: scene,
        movie: movie,
        currentRating: 0,
        consecutiveNotes: 0,
        currentMultiplier: 1,
        currentScore: 0,
        totalScore: 0,
        statsLongestChain: 0,
        statsNotesHit: 0,
        statsTotalNotes: 0,
        statsNoteBreakdown: createNoteBreakdown(),
        currentSong: 1,
        currentDifficulty: DIFFICULTY_MEDIUM,
        isPlayingGame: false,
        isDancing: false,
        frameTimer: 0,
        startTimeMillis: undefined,
        currentTimeMillis: 0,
        elapsedTimeMillis: 0,
        keyPresses: [],
        keysDown: {},
        autoQuality: true,
        qualityFrameTicks: 0,
        qualityFrameTicksLast: 0,
        qualityCheckTime: getTimer() + 1000,
        lastFPS: 20,
        song: null,
        floor: createFloor(),
        closed: false
    };

    engine.animation = createAnimation(engine);
    engine.notes = createNoteManager(getClip(movie, "arrows"));
    engine.menu = createMenu(engine, getClip(movie, "menus"));
    loadMenu(engine.menu, "enter");

    return engine;
}

export function enterFrame(engine) {
    if(engine.closed) {
        return;
    }

    if(getTimer() > engine.frameTimer + 50) {
        engine.frameTimer += 50;
        update(engine);
    }

    if(getTimer() >= engine.qualityCheckTime) {
        engine.qualityCheckTime += 1000;
        updateQualityMode(engine);
    }
}

function update(engine) {
    engine.currentTimeMillis = getTimer();
    engine.elapsedTimeMillis = engine.currentTimeMillis - engine.startTimeMillis;
    engine.qualityFrameTicks++;
    if(engine.isDancing) {
        updateDancing(engine);
    }

    updateFloor(engine);
    updateDancefloor(engine.animation);
    updateHUD(engine.animation, engine.scene.gameState.mouseY);
}

function updateDancing(engine) {
    if(engine.isPlayingGame) {
        const missed = updateNotes(engine.notes, engine.elapsedTimeMillis);
        for(let i = 0; i < missed.length; i++) {
            handleScoreUpdate(engine, "miss");
        }
    }

    if(engine.isPlayingGame && engine.elapsedTimeMillis > SONGS[engine.currentSong].lengthMillis) {
        endSong(engine);
    }

    updateDancer(engine.animation, normalisedRating(engine));
    updateBackground(engine.animation);
}

export function playApplause(engine) {
    playSound(engine.scene, "applause", 0.33);
}

export function setDifficulty(engine, difficulty) {
    engine.currentDifficulty = difficulty;
}

export function setSong(engine, song) {
    engine.currentSong = song;
}

export function startSong(engine) {
    if(engine.isPlayingGame || (isMultiplayer(engine) && engine.floor.state !== "dancing")) {
        return;
    }

    destroyNotes(engine.notes);
    const notes = getSongNotes(engine.scene, engine.currentSong, engine.currentDifficulty, engine.floor.random);
    initNotes(engine.notes, notes, NOTE_TIME_ON_SCREEN[engine.currentDifficulty]);
    engine.keyPresses = [];
    startAnimation(engine.animation, SONGS[engine.currentSong].millisPerBar / TOTAL_DANCE_FRAMES);

    const startDelay = getStartDelay(engine.currentSong);
    engine.currentTimeMillis = getTimer();
    engine.startTimeMillis = engine.currentTimeMillis + startDelay;
    engine.elapsedTimeMillis = -startDelay;

    engine.currentRating = MAX_RATING / 2;
    engine.consecutiveNotes = 0;
    engine.currentMultiplier = 1;
    engine.currentScore = 0;
    engine.statsLongestChain = 0;
    engine.statsNotesHit = 0;
    engine.statsNoteBreakdown = createNoteBreakdown();
    engine.statsTotalNotes = notes.length;

    stopMusic(engine.scene);
    engine.song = playSound(engine.scene, `song${engine.currentSong + 1}`, 0.85);
    engine.isPlayingGame = true;
    engine.isDancing = true;
}

function getStartDelay(songId) {
    const beatLength = getBeatLength(SONGS[songId]);
    const delays = {
        3: beatLength / 16,
        4: beatLength / 16,
        5: beatLength / 24
    };

    return delays[songId] ?? 0;
}

function endSong(engine) {
    engine.totalScore += getCoinsWon(engine.currentScore);
    startMusic(engine.scene, false);
    playApplause(engine);
    endAnimation(engine.animation);
    hideNotes(engine.notes);
    engine.isPlayingGame = false;
    if(!isMultiplayer(engine)) {
        loadMenu(engine.menu, "songFinished");
        return;
    }

    sendKeys(engine);
    engine.floor.state = "finished";
    loadMenu(engine.menu, "roundFinished");
}

export function getRandomTipText(engine) {
    return getText(engine, TIPS[Math.floor(Math.random() * TIPS.length)]);
}

export function hideDancer(engine) {
    removeDancer(engine.animation);
}

export function handleSongSelect(engine, direction) {
    const step = direction === "left" ? -1 : 1;
    engine.currentSong = (engine.currentSong + step + SONGS.length) % SONGS.length;
    showSong(engine.animation, direction);
}

export function setQualityMode(engine, quality) {
    engine.autoQuality = false;
    applyQuality(engine.animation, quality);
}

export function getQualityMode(engine) {
    return engine.animation.qualityMode;
}

function updateQualityMode(engine) {
    if(!engine.isPlayingGame || !engine.autoQuality) {
        return;
    }

    const ticks = engine.qualityFrameTicks - engine.qualityFrameTicksLast;
    const average = (ticks + engine.lastFPS * 4) / 5;
    engine.lastFPS = ticks;
    if(average < 8) {
        applyQuality(engine.animation, "medium");
        getClip(engine.movie, "qualityBtn").gotoAndStop("fadeIn");
    }

    engine.qualityFrameTicksLast = engine.qualityFrameTicks;
}

export function destroy(engine) {
    if(engine.closed) {
        return;
    }

    leaveFloor(engine);
    engine.closed = true;
    engine.song?.stop();
    stopMusic(engine.scene);
    const score = engine.totalScore;
    engine.totalScore = 0;
    engine.scene.sendGameOver(score);
}

export function getPostGameStatsSpeechBubble(engine) {
    const percent = `${getNoteHitPercentage(engine)}%`;
    const lines = [
        getText(engine, "menu_singleplayer_rating"),
        getText(engine, "menu_multiplayer_postgame_score", engine.currentScore),
        getText(engine, "menu_singleplayer_rating_note_percent", percent),
        getText(engine, "menu_singleplayer_rating_biggest_combo", engine.statsLongestChain)
    ];

    return lines.join("\n");
}

function ratingKey(engine, percent) {
    const breakdown = engine.statsNoteBreakdown;
    if(percent < 50) {
        return "menu_singleplayer_rating_D";
    }

    if(percent < 75) {
        return "menu_singleplayer_rating_C";
    }

    if(percent < 100) {
        return "menu_singleplayer_rating_B";
    }

    if(breakdown.perfect === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AAA";
    }

    if(breakdown.perfect + breakdown.great === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AA";
    }

    return "menu_singleplayer_rating_A";
}

export function showStats(clip, engine) {
    const rating = getText(engine, ratingKey(engine, getNoteHitPercentage(engine)));
    getClip(clip, "overallRating").text = `${rating}\n`.toUpperCase();
    for(const [result, count] of Object.entries(engine.statsNoteBreakdown)) {
        getClip(clip, `${result}Notes`).text = `${getText(engine, `game_note_${result}`)}: ${count}`.toUpperCase();
    }
}

function levelUpText(engine, percent) {
    const difficulty = engine.currentDifficulty;
    if(percent >= 85 && percent < 95 && difficulty !== DIFFICULTY_EXPERT && difficulty !== DIFFICULTY_HARD) {
        return ` ${getText(engine, "menu_singleplayer_level_up")}`;
    }

    if(percent < 95) {
        return "";
    }

    const keys = { [DIFFICULTY_HARD]: "menu_singleplayer_level_up_hard", [DIFFICULTY_EXPERT]: "menu_singleplayer_level_up_expert" };

    return ` ${getText(engine, keys[difficulty] ?? "menu_singleplayer_level_up")}`;
}

function resultKey(percent) {
    if(percent < 66) {
        return "menu_singleplayer_result_bad";
    }

    if(percent < 85) {
        return "menu_singleplayer_result_OK";
    }

    return percent < 95 ? "menu_singleplayer_result_great" : "menu_singleplayer_result_awesome";
}

export function getJudgesOpinion(engine) {
    const percent = getNoteHitPercentage(engine);
    const coins = getText(engine, "menu_singleplayer_coinswon", getCoinsWon(engine.currentScore));

    return `${getText(engine, resultKey(percent))} ${coins}${levelUpText(engine, percent)}`;
}

function createNoteBreakdown() {
    return Object.fromEntries(Object.keys(NOTE_SCORES).map((result) => [result, 0]));
}

function normalisedRating(engine) {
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
    const score = points * engine.currentMultiplier * getDifficultyBonus(engine);
    engine.currentScore += score;
    trackEarned("note", score);
    updateNoteCombo(engine.animation, result, engine.consecutiveNotes, comboLost, engine.currentScore, normalisedRating(engine));
}

export function handleHoldBonus(engine, type, result, length) {
    const holdPoints = NOTE_SCORES[result]?.points ?? 0;
    const points = Math.round(holdPoints * engine.currentMultiplier * length / 500) * getDifficultyBonus(engine);
    if(points <= 0) {
        return;
    }

    engine.currentScore += points;
    trackEarned("hold", points);
    updateNoteBonus(engine.animation, type, points, engine.currentScore);
}
