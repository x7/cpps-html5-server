import { getClip } from "../timeline/player/missingClip.js";
import { getText, playSound, stopMusic } from "../timeline/timelineGameHelper.js";
import { applyQuality, createAnimation, DIRECTION_LEFT, endAnimation, QUALITY_MEDIUM, showSong, startAnimation, updateHUD } from "./danceAnim.js";
import { getTimer, startMusic } from "./danceHelper.js";
import { updateBackground, updateDancefloor } from "./danceLights.js";
import { createMenu, loadMenu } from "./danceMenu.js";
import { removeDancer, TOTAL_DANCE_FRAMES, updateDancer } from "./danceMoves.js";
import { createNoteManager, destroyNotes, hideNotes, initNotes, RESULT_MISS, updateNotes } from "./danceNotes.js";
import { createNoteBreakdown, handleScoreUpdate, MAX_RATING, normalisedRating } from "./danceScore.js";
import { DIFFICULTY_EASY, DIFFICULTY_EXPERT, DIFFICULTY_HARD, DIFFICULTY_MEDIUM, getBeatLength, getCoinsWon, getSongNotes, SONGS } from "./danceSongs.js";

const FPS_FRAME_TIME = 50;
const LOW_FPS_LIMIT = 8;
const SONG_VOLUME = 0.85;
const APPLAUSE_VOLUME = 0.33;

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

    if(getTimer() > engine.frameTimer + FPS_FRAME_TIME) {
        engine.frameTimer += FPS_FRAME_TIME;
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

    updateDancefloor(engine.animation);
    updateHUD(engine.animation, engine.scene.gameState.mouseY);
}

function updateDancing(engine) {
    if(engine.isPlayingGame) {
        const missed = updateNotes(engine.notes, engine.elapsedTimeMillis);
        for(let i = 0; i < missed.length; i++) {
            handleScoreUpdate(engine, RESULT_MISS);
        }
    }

    if(engine.isPlayingGame && engine.elapsedTimeMillis > SONGS[engine.currentSong].lengthMillis) {
        endSong(engine);
    }

    updateDancer(engine.animation, normalisedRating(engine));
    updateBackground(engine.animation);
}

export function playApplause(engine) {
    playSound(engine.scene, "applause", APPLAUSE_VOLUME);
}

export function setDifficulty(engine, difficulty) {
    engine.currentDifficulty = difficulty;
}

export function setSong(engine, song) {
    engine.currentSong = song;
}

export function startSong(engine) {
    if(engine.isPlayingGame) {
        return;
    }

    destroyNotes(engine.notes);
    const notes = getSongNotes(engine.scene, engine.currentSong, engine.currentDifficulty);
    initNotes(engine.notes, notes, NOTE_TIME_ON_SCREEN[engine.currentDifficulty]);
    engine.keyPresses = [];
    startAnimation(engine.animation, SONGS[engine.currentSong].millisPerBar / TOTAL_DANCE_FRAMES);

    engine.startTimeMillis = getTimer();
    engine.currentTimeMillis = engine.startTimeMillis;
    engine.elapsedTimeMillis = 0;
    engine.startTimeMillis += getStartDelay(engine.currentSong);

    engine.currentRating = MAX_RATING / 2;
    engine.consecutiveNotes = 0;
    engine.currentMultiplier = 1;
    engine.currentScore = 0;
    engine.statsLongestChain = 0;
    engine.statsNotesHit = 0;
    engine.statsNoteBreakdown = createNoteBreakdown();
    engine.statsTotalNotes = notes.length;

    stopMusic(engine.scene);
    engine.song = playSound(engine.scene, `song${engine.currentSong + 1}`, SONG_VOLUME);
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
    loadMenu(engine.menu, "songFinished");
    engine.isPlayingGame = false;
}

export function getRandomTipText(engine) {
    return getText(engine, TIPS[Math.floor(Math.random() * TIPS.length)]);
}

export function hideDancer(engine) {
    removeDancer(engine.animation);
}

export function handleSongSelect(engine, direction) {
    const step = direction === DIRECTION_LEFT ? -1 : 1;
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
    if(average < LOW_FPS_LIMIT) {
        applyQuality(engine.animation, QUALITY_MEDIUM);
        getClip(engine.movie, "qualityBtn").gotoAndStop("fadeIn");
    }

    engine.qualityFrameTicksLast = engine.qualityFrameTicks;
}

export function destroy(engine) {
    if(engine.closed) {
        return;
    }

    engine.closed = true;
    engine.song?.stop();
    stopMusic(engine.scene);
    const score = engine.totalScore;
    engine.totalScore = 0;
    engine.scene.sendGameOver(score);
}
