import { mc, localeText, localeReplaced, getTimer, playSound, startMusic, stopMusic } from "./danceHelper.js";
import * as notes from "./danceNotes.js";
import * as anim from "./danceAnim.js";
import * as menus from "./danceMenu.js";
import { MILLIS_PER_BAR, SONG_LENGTH_MILLIS, TOTAL_SONGS, getSongData, getNoteHitPercentage, getCoinsWon } from "./danceSongs.js";

export const DIFFICULTY_EASY = 0;
export const DIFFICULTY_MEDIUM = 1;
export const DIFFICULTY_HARD = 2;
export const DIFFICULTY_EXPERT = 3;

const SONG_LOAD_OK = 0;
const FPS_FRAME_TIME = 50;
const LOW_FPS_LIMIT = 8;
const MAX_RATING = 30;
const MULTIPLIER_LIMIT = 10;
const MULTIPLIERS = [1, 2, 3, 4, 5, 6, 8, 10];
const TIME_ON_SCREEN = [4000, 2500, 1750, 1500];
const SONG_VOLUME = 0.85;
const APPLAUSE_VOLUME = 0.33;
const FAKE_SERVER_DELAY = 1500;

const KEY_TYPES = { 37: notes.TYPE_LEFT, 39: notes.TYPE_RIGHT, 38: notes.TYPE_UP, 40: notes.TYPE_DOWN };

// [points, rating change, keeps the combo]
const NOTE_SCORES = {
    [notes.RESULT_PERFECT]: [10, 1, true],
    [notes.RESULT_GREAT]: [5, 1, true],
    [notes.RESULT_GOOD]: [2, 0, true],
    [notes.RESULT_ALMOST]: [1, -2, false],
    [notes.RESULT_MISS]: [0, -5, false],
    [notes.RESULT_BOO]: [0, -5, false]
};

const HOLD_POINTS = { [notes.RESULT_PERFECT]: 10, [notes.RESULT_GREAT]: 5, [notes.RESULT_GOOD]: 2, [notes.RESULT_ALMOST]: 1 };

const TIP_KEYS = ["menu_tip_multiplier", "menu_tip_longnotes", "menu_tip_dances", "menu_tip_lights", "menu_tip_multiplier_light", "menu_tip_practice", "menu_tip_expert_mode", "menu_tip_note_combos"];

const STAT_KEYS = ["game_note_perfect", "game_note_great", "game_note_good", "game_note_almost", "game_note_boo", "game_note_miss"];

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
        statsNoteBreakdown: [0, 0, 0, 0, 0, 0],
        currentSong: 1,
        currentDifficulty: DIFFICULTY_MEDIUM,
        randomTip: 1,
        // songs come with the page, so they're all loaded
        loadedSongs: TOTAL_SONGS,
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
        netState: 0,
        song: null,
        closed: false
    };

    engine.anim = anim.createAnimation(engine);
    engine.notes = notes.createNoteManager(mc(movie, "arrows"));
    engine.menu = menus.createMenu(engine, mc(movie, "menus"));
    menus.loadMenu(engine.menu, menus.MENU_WELCOME_INTRO);

    return engine;
}

// GenericGameEngine.enterFrameHandler: one update per frame at most, 20 per second target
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

    anim.updateDancefloor(engine.anim);
    anim.updateHUD(engine.anim, engine.scene.gameState.mouseY);
}

function updateDancing(engine) {
    if(engine.isPlayingGame) {
        const missed = notes.updateNotes(engine.notes, engine.elapsedTimeMillis);
        for(let i = 0; i < missed.length; i++) {
            handleScoreUpdate(engine, notes.RESULT_MISS);
        }
    }

    if(engine.isPlayingGame && engine.elapsedTimeMillis > SONG_LENGTH_MILLIS[engine.currentSong]) {
        endSong(engine);
    }

    anim.updateDancer(engine.anim, normalisedRating(engine));
    anim.updateBackground(engine.anim);
}

function normalisedRating(engine) {
    return Math.floor(engine.currentRating / (MAX_RATING / 3));
}

export function allSongsLoaded(engine) {
    if(engine.loadedSongs < 0) {
        return 1;
    }

    return engine.loadedSongs >= TOTAL_SONGS ? SONG_LOAD_OK : 2;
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

    notes.destroyNotes(engine.notes);
    const data = getSongData(engine.currentSong, engine.currentDifficulty);
    notes.initNotes(engine.notes, data[0], data[1], data[2], TIME_ON_SCREEN[engine.currentDifficulty]);
    engine.keyPresses = [];
    anim.startAnimation(engine.anim, MILLIS_PER_BAR[engine.currentSong] / anim.TOTAL_DANCE_FRAMES);

    engine.startTimeMillis = getTimer();
    engine.currentTimeMillis = engine.startTimeMillis;
    engine.elapsedTimeMillis = 0;
    engine.startTimeMillis += songOffset(engine.currentSong);

    engine.currentRating = MAX_RATING / 2;
    engine.consecutiveNotes = 0;
    engine.currentMultiplier = 1;
    engine.currentScore = 0;
    engine.statsLongestChain = 0;
    engine.statsNotesHit = 0;
    engine.statsNoteBreakdown = [0, 0, 0, 0, 0, 0];
    engine.statsTotalNotes = data[0].length;

    stopMusic(engine.scene);
    engine.song = playSound(engine.scene, `song${engine.currentSong + 1}`, SONG_VOLUME);
    // the original passes Number.MAX_VALUE here, it just falls through to the warning
    engine.isPlayingGame = true;
    engine.isDancing = true;
}

// songs 4, 5 and 6 have their notes nudged
function songOffset(song) {
    const quarter = MILLIS_PER_BAR[song] / 4;
    const offsets = { 5: quarter / 24, 3: quarter / 16, 4: quarter / 16 };

    return offsets[song] ?? 0;
}

function endSong(engine) {
    engine.totalScore += getCoinsWon(engine.currentScore);
    startMusic(engine.scene, false);
    playApplause(engine);
    anim.endAnimation(engine.anim);
    notes.hideNotes(engine.notes);
    menus.loadMenu(engine.menu, menus.MENU_SINGLEPLAYER_POSTGAME_INTRO);
    engine.isPlayingGame = false;
}

function handleScoreUpdate(engine, result) {
    const [points, ratingChange, keepCombo] = NOTE_SCORES[result];
    const comboLost = !keepCombo && engine.consecutiveNotes > 50;
    engine.currentRating += ratingChange;
    engine.consecutiveNotes = keepCombo ? engine.consecutiveNotes + 1 : 0;
    engine.statsNoteBreakdown[result]++;
    engine.statsLongestChain = Math.max(engine.statsLongestChain, engine.consecutiveNotes);
    if(engine.consecutiveNotes > 0) {
        engine.statsNotesHit++;
    }

    engine.currentRating = Math.max(0, Math.min(engine.currentRating, MAX_RATING - 1));
    engine.currentMultiplier = MULTIPLIERS[Math.min(Math.floor(engine.consecutiveNotes / MULTIPLIER_LIMIT), 7)];
    const scale = engine.currentDifficulty === DIFFICULTY_EXPERT ? 2 : 1;
    engine.currentScore += points * engine.currentMultiplier * scale;
    anim.updateNoteCombo(engine.anim, result, engine.consecutiveNotes, comboLost, engine.currentScore, normalisedRating(engine));
}

// All interactive events start here
export function handleKeyDown(engine, code) {
    if(engine.closed) {
        return;
    }

    if(!engine.isPlayingGame) {
        menuKey(engine, code);
        return;
    }

    const type = KEY_TYPES[code];
    if(type == null || engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = true;
    const closest = notes.getClosestValidNote(engine.notes, type, engine.elapsedTimeMillis);
    const result = notes.handleNotePress(engine.notes, type, engine.elapsedTimeMillis, closest);
    if(result === notes.RESULT_UNKNOWN) {
        return;
    }

    engine.keyPresses.push(closest);
    handleScoreUpdate(engine, result);
}

function menuKey(engine, code) {
    if(!menus.KEY_MENUS.includes(engine.menu.currentMenu) || KEY_TYPES[code] == null) {
        return;
    }

    menus.handleClick(engine.menu, code);
}

export function handleKeyUp(engine, code) {
    const type = KEY_TYPES[code];
    if(!engine.isPlayingGame || type == null || !engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = false;

    // index 0 is never checked, same as the original loop
    for(let idx = engine.keyPresses.length - 1; idx > 0; idx--) {
        const note = engine.keyPresses[idx];
        if(note.noteType === type && releaseNote(engine, note)) {
            break;
        }
    }
}
// All interactive events end here

function releaseNote(engine, note) {
    let release = note.autoReleased;
    note.autoReleased = false;
    if(notes.getNoteReleaseResult(note) === notes.RESULT_NOT_PRESSED && note.noteDuration > 0) {
        release = true;
    }

    if(!release) {
        return false;
    }

    notes.handleNoteReleaseEvent(note, engine.elapsedTimeMillis);
    handleHoldBonus(engine, note.noteType, notes.getNotePressResult(note), notes.getNoteHoldLength(note));

    return true;
}

function handleHoldBonus(engine, type, result, length) {
    if(length <= 0 || HOLD_POINTS[result] == null) {
        return;
    }

    let points = Math.round(HOLD_POINTS[result] * engine.currentMultiplier * length / 500);
    if(engine.currentDifficulty === DIFFICULTY_EXPERT) {
        points *= 2;
    }

    if(points <= 0) {
        return;
    }

    engine.currentScore += points;
    anim.updateNoteBonus(engine.anim, type, points, engine.currentScore);
}

export function getPostGameStatsSpeechBubble(engine) {
    const percent = `${getNoteHitPercentage(engine)}%`;
    const lines = [
        localeText("menu_singleplayer_rating"),
        localeReplaced("menu_multiplayer_postgame_score", [engine.currentScore]),
        localeReplaced("menu_singleplayer_rating_note_percent", [percent]),
        localeReplaced("menu_singleplayer_rating_biggest_combo", [engine.statsLongestChain])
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

    if(breakdown[notes.RESULT_PERFECT] === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AAA";
    }

    if(breakdown[notes.RESULT_PERFECT] + breakdown[notes.RESULT_GREAT] === engine.statsTotalNotes) {
        return "menu_singleplayer_rating_AA";
    }

    return "menu_singleplayer_rating_A";
}

export function getPostGameStatsBreakdown(engine) {
    const ret = STAT_KEYS.map((key, idx) => `${localeText(key)}: ${engine.statsNoteBreakdown[idx]}`);
    ret.push(`${localeText(ratingKey(engine, getNoteHitPercentage(engine)))}\n`);

    return ret.map((line) => line.toUpperCase());
}

function levelUpText(engine, percent) {
    const difficulty = engine.currentDifficulty;
    if(percent >= 85 && percent < 95 && difficulty !== DIFFICULTY_EXPERT && difficulty !== DIFFICULTY_HARD) {
        return ` ${localeText("menu_singleplayer_level_up")}`;
    }

    if(percent < 95) {
        return "";
    }

    const keys = { [DIFFICULTY_HARD]: "menu_singleplayer_level_up_hard", [DIFFICULTY_EXPERT]: "menu_singleplayer_level_up_expert" };

    return ` ${localeText(keys[difficulty] ?? "menu_singleplayer_level_up")}`;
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
    const coins = localeReplaced("menu_singleplayer_coinswon", [getCoinsWon(engine.currentScore)]);

    return `${localeText(resultKey(percent))} ${coins}${levelUpText(engine, percent)}`;
}

export function getRandomTipText(engine, random) {
    if(random || engine.randomTip == null) {
        engine.randomTip = Math.floor(Math.random() * TIP_KEYS.length);
    }

    return localeText(TIP_KEYS[engine.randomTip]);
}

export function handleButtonClick(engine, id) {
    if(engine.closed) {
        return;
    }

    menus.handleClick(engine.menu, id);
}

export function loadMenu(engine, id) {
    menus.loadMenu(engine.menu, id);
}

export function hideDancer(engine) {
    anim.hideDancer(engine.anim);
}

export function handleSongSelect(engine, direction) {
    const step = direction === anim.DIRECTION_LEFT ? -1 : 1;
    engine.currentSong = (engine.currentSong + step + TOTAL_SONGS) % TOTAL_SONGS;
    anim.handleSongSelect(engine.anim, direction);
}

export function setQualityMode(engine, quality) {
    engine.autoQuality = false;
    anim.setQualityMode(engine.anim, quality);
}

export function getQualityMode(engine) {
    return engine.anim.qualityMode;
}

function updateQualityMode(engine) {
    if(!engine.isPlayingGame || !engine.autoQuality) {
        return;
    }

    // the original shift loop copies the newest sample over the other 4
    const ticks = engine.qualityFrameTicks - engine.qualityFrameTicksLast;
    const average = (ticks + engine.lastFPS * 4) / 5;
    engine.lastFPS = ticks;
    if(average < LOW_FPS_LIMIT) {
        anim.setQualityMode(engine.anim, anim.QUALITY_MEDIUM);
        mc(engine.movie, "qualityBtn").gotoAndStop("fadeIn");
    }

    engine.qualityFrameTicksLast = engine.qualityFrameTicks;
}

// TODO: no multiplayer server, so the queue always answers "room full"
export function joinMultiplayerServer(engine) {
    engine.netState = 1;
    engine.scene.time.delayedCall(FAKE_SERVER_DELAY, () => {
        if(engine.netState !== 1 || engine.menu.currentMenu !== menus.MENU_MULTIPLAYER_CONNECTING) {
            return;
        }

        engine.netState = 0;
        menus.loadMenu(engine.menu, menus.ERROR_CODE_ROOM_FULL);
    });
}

export function leaveMultiplayerServer(engine) {
    engine.netState = 0;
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
