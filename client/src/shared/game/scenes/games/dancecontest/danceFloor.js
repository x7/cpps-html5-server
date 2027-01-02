import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { getJudgesOpinion, getRandomTipText, startSong } from "./danceGame.js";
import { getTimer } from "./danceHelper.js";
import { createSeededRandom } from "../../../minigames/seededRandom.js";
import { loadMenu, updateSpeechBubble } from "./danceMenus.js";
import { setMultiplayerScoreVisibility } from "./danceNotes.js";

const KEY_SEND_TIME = 3000;
const MAX_UNSENT_KEYS = 100;
const MAX_DANCERS = 15;
const MAX_NAME_LENGTH = 12;
const NAME_HEIGHT = 31.25;

const DIFFICULTY_TEXTS = [
    "menu_difficulty_current_easy",
    "menu_difficulty_current_medium",
    "menu_difficulty_current_hard",
    "menu_difficulty_current_expert"
];

export function createFloor(state = null) {
    return { state: state, song: 0, songTime: 0, random: Math.random, seed: 0, keys: [], scores: [], sendTime: 0, tip: null };
}

export function isMultiplayer(engine) {
    return engine.floor.state != null;
}

export function joinFloor(engine) {
    engine.floor = createFloor("connecting");
    engine.scene.sendDanceContest({ "action": "join" });
    loadMenu(engine.menu, "connecting");
}

export function leaveFloor(engine) {
    if(!isMultiplayer(engine)) {
        return;
    }

    engine.floor = createFloor();
    engine.scene.sendDanceContest({ "action": "leave" });
}

// the server works out the score from these
export function recordKey(engine, type, down) {
    if(engine.floor.state === "dancing") {
        engine.floor.keys.push([engine.elapsedTimeMillis, type, down]);
    }
}

export function sendKeys(engine) {
    const { seed, keys } = engine.floor;
    if(keys.length === 0) {
        return;
    }

    engine.floor.keys = [];
    engine.scene.sendDanceContest({ "action": "keys", "seed": seed, "difficulty": engine.currentDifficulty, "keys": keys });
}

export function updateFloor(engine) {
    const { floor } = engine;
    if(floor.state === "queueing") {
        updateSpeechBubble(engine.menu);
        return;
    }

    if(floor.state !== "dancing" || !engine.isPlayingGame) {
        return;
    }

    if(engine.elapsedTimeMillis > floor.sendTime + KEY_SEND_TIME) {
        floor.sendTime += KEY_SEND_TIME;
        sendKeys(engine);
    }

    // too many in one packet and the server closes the connection
    if(floor.keys.length >= MAX_UNSENT_KEYS) {
        sendKeys(engine);
    }
}

// messages from the server

const FLOOR_ACTIONS = {
    full: (engine) => {
        engine.floor = createFloor();
        loadMenu(engine.menu, "floorFull");
    },
    queued: (engine, { song, wait }) => {
        Object.assign(engine.floor, { state: "queueing", song: song, songTime: getTimer() + wait });
        loadMenu(engine.menu, "waiting");
    },
    start: (engine, { song, seed }) => {
        engine.floor = createFloor("dancing");
        engine.floor.seed = seed;
        engine.floor.random = createSeededRandom(seed);
        engine.currentSong = song;
        loadMenu(engine.menu, "startSong");
        startSong(engine);
    },
    scores: (engine, { scores }) => {
        if(engine.isPlayingGame) {
            updateScores(engine, scores);
            setMultiplayerScoreVisibility(engine.animation, true);
        }
    },
    finish: (engine, { scores }) => {
        updateScores(engine, scores);
        if(engine.menu.currentMenu === "winner") {
            updateSpeechBubble(engine.menu);
        }
    }
};

export function receiveFloor(engine, packet) {
    if(!engine.closed && isMultiplayer(engine)) {
        FLOOR_ACTIONS[packet.action]?.(engine, packet);
    }
}

// scores

function updateScores(engine, scores) {
    engine.floor.scores = [...scores].sort((first, second) => second.score - first.score);

    const list = getClip(engine.movie, "score.multiplayerNames");
    getClip(list, "background").height = scores.length * NAME_HEIGHT + 12.5;
    for(let position = 0; position < MAX_DANCERS; position++) {
        showScore(engine, getClip(list, `item${position + 1}`), engine.floor.scores[position]);
    }
}

function showScore(engine, item, dancer) {
    item.visible = dancer != null;
    if(dancer == null) {
        return;
    }

    item.gotoAndStop(isOwnScore(engine, dancer) ? 2 : 1);
    getClip(item, "label").text = `${dancer.name.substring(0, MAX_NAME_LENGTH)}: ${dancer.score}`;
}

function isOwnScore(engine, dancer) {
    return dancer.username === engine.scene.getUsername();
}

// speech bubbles

export function getDifficultyOption(engine) {
    const option = getText(engine, "menu_difficulty_change").slice(0, -1);

    return `${option} ${getText(engine, DIFFICULTY_TEXTS[engine.currentDifficulty])}`;
}

export function getWaitingText(engine) {
    const { floor } = engine;
    const wait = Math.max(0, floor.songTime - getTimer());
    const seconds = Math.round(wait / 1000);
    const waiting = getText(engine, "menu_multiplayer_waiting", getText(engine, `menu_song_item_${floor.song}`), formatWait(engine, wait));
    if(seconds < 32 || Math.round(seconds / 10) % 2 === 0) {
        floor.tip = null;
        return `${getText(engine, "menu_multiplayer_joingame")} ${waiting}`;
    }

    floor.tip = floor.tip ?? getRandomTipText(engine);

    return `${waiting} ${floor.tip}`;
}

function formatWait(engine, wait) {
    if(wait <= 5000) {
        return getText(engine, "menu_multiplayer_waiting_now");
    }

    if(wait < 60000) {
        return getText(engine, "menu_multiplayer_waiting_about_n_secs", Math.round(wait / 1000));
    }

    const halfMinutes = Math.min(Math.floor(wait / 30000), 5);
    if(halfMinutes === 2) {
        return getText(engine, "menu_multiplayer_waiting_one_minute");
    }

    return getText(engine, "menu_multiplayer_waiting_about_n_mins", `${Math.floor(halfMinutes / 2)}${halfMinutes % 2 === 1 ? "½" : ""}`);
}

export function getWinnerText(engine) {
    const [winner] = engine.floor.scores;
    if(winner == null) {
        return getJudgesOpinion(engine);
    }

    if(isOwnScore(engine, winner)) {
        return getText(engine, "menu_multiplayer_postgame", getText(engine, "menu_multiplayer_postgame_you"), winner.score);
    }

    const result = getText(engine, "menu_multiplayer_postgame", winner.name, winner.score);

    return `${result} ${getText(engine, "menu_multiplayer_postgame_score", engine.currentScore)}`;
}
