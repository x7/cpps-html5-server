import { DOWN, LEFT, RIGHT, UP } from "../keys.js";
import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { recordKey } from "./danceFloor.js";
import { handleHoldBonus, handleScoreUpdate } from "./danceGame.js";
import { COLOURS, SONGS, getNoteHitPercentage, getTimer } from "./danceHelper.js";
import { pressMenuKey } from "./danceMenus.js";
import { setMultiplayerScoreVisibility, updateCurrentRating, getClosestValidNote, getNoteHoldLength, getNotePressResult, handleNotePress, handleNoteReleaseEvent } from "./danceNotes.js";
import { setLightColours } from "./danceScripts.js";

export const TOTAL_DANCE_FRAMES = 48;
const RATINGS = [
    { worseMove: "danceTerrible", betterMove: "danceBad", pufflePoints: 1, firstPuffleDance: 1, puffleDances: 2 },
    { worseMove: "danceBad", betterMove: "danceOK", pufflePoints: 2, firstPuffleDance: 1, puffleDances: 3 },
    { worseMove: "danceOK", betterMove: "danceGreat", pufflePoints: 5, firstPuffleDance: 2, puffleDances: 4 }
];

export const PENGUIN_PARTS = [
    "eyes_mc",
    "beak_mc",
    "face_mc",
    "frontArm_mc",
    "frontArmLines_mc",
    "backArm_mc",
    "backArmLines_mc",
    "body_mc",
    "bodyLines_mc",
    "shadow_mc",
    "feet_mc",
    "rightFoot_mc",
    "leftFoot_mc"
];

const HUD_SHOW_TIME = 2500;
const NOTE_KEYS = [LEFT, RIGHT, UP, DOWN];

function dancer(animation) {
    return getClip(animation.dancingPenguin, "dancer");
}

function puffle(animation) {
    return getClip(animation.dancingPenguin, "puffle");
}

export function updateDancer(animation, rating) {
    const engine = animation.engine;
    if(engine.elapsedTimeMillis >= SONGS[engine.currentSong].lengthMillis) {
        return;
    }

    if(dancer(animation).removed) {
        startFirstDance(animation);
    }

    while(engine.elapsedTimeMillis > animation.animationTimeMillis + animation.timePerFrameMillis) {
        animation.animationTimeMillis += animation.timePerFrameMillis;
        if(!stepDancer(animation, rating)) {
            return;
        }
    }
}

function startFirstDance(animation) {
    const move = `danceOK${Math.ceil(Math.random() * 4)}`;
    const clip = animation.dancingPenguin.attach(move, "dancer", 1);
    clip.gotoAndStop(1);
    if(animation.hasPurplePuffle && puffle(animation).removed) {
        animation.dancingPenguin.attach("puffle", "puffle", 2).gotoAndStop(1);
    }

    if(animation.hasPurplePuffle) {
        puffle(animation).visible = true;
    }

    clip.gotoAndStop(clip.totalFrames / 4 + 1);
    animation.loopAgain = true;
}

function stepDancer(animation, rating) {
    const clip = dancer(animation);
    if(clip.currentFrame < clip.totalFrames) {
        updateDancerFrame(animation, clip.currentFrame);
        return true;
    }

    if(animation.loopAgain) {
        animation.loopAgain = false;
        updateDancerFrame(animation, 0);

        return false;
    }

    animation.loopAgain = true;
    clip.remove();
    if(!animation.engine.isPlayingGame) {
        puffle(animation).visible = false;
        animation.engine.isDancing = false;

        return false;
    }

    startNextDance(animation, rating);

    return true;
}

function pickMove(rating, pick, isWorse) {
    const { worseMove, betterMove } = RATINGS[rating];
    const move = isWorse ? worseMove : betterMove;

    return move === "danceTerrible" ? pickTerribleMove(pick) : move + pick;
}

function pickTerribleMove(pick) {
    return `danceTerrible${pick % 2 + 1}`;
}

function pickPuffleDance(rating) {
    const { firstPuffleDance, puffleDances } = RATINGS[rating];

    return Math.floor(Math.random() * puffleDances) + firstPuffleDance;
}

function endingMove(engine) {
    const percent = getNoteHitPercentage(engine);
    if(percent < 50) {
        return "danceEnd4";
    }

    if(percent < 75) {
        return "danceEnd3";
    }

    return percent <= 99 ? "danceEnd2" : "danceEnd1";
}

function chooseMove(animation, rating, pick) {
    const engine = animation.engine;
    const song = SONGS[engine.currentSong];
    const isWorse = Math.floor(Math.random() * 10) % 2 === 0;
    if(engine.elapsedTimeMillis >= song.lengthMillis - song.millisPerBar * 2) {
        return endingMove(engine);
    }

    if(animation.specialMove === "comboLost") {
        return pickTerribleMove(pick);
    }

    return animation.specialMove ?? pickMove(rating, pick, isWorse);
}

function startNextDance(animation, rating) {
    const engine = animation.engine;
    const pick = Math.ceil(Math.random() * 4);
    const move = chooseMove(animation, rating, pick);
    const puffleDance = pickPuffleDance(rating);
    if(animation.hasPurplePuffle) {
        puffle(animation).visible = true;
    }

    const clip = animation.dancingPenguin.attach(move, "dancer", 1);
    clip.gotoAndStop(1);
    const special = animation.specialMove != null;
    if(special) {
        specialBonus(animation, clip);
        animation.specialMove = null;
    }

    if(!special && animation.hasPurplePuffle) {
        showPuffleBonus(getClip(puffle(animation), "puffleBonus"), RATINGS[rating].pufflePoints, engine);
    }

    if(animation.hasPurplePuffle) {
        puffle(animation).gotoAndStop(puffleDance);
    }
}

function showPuffleBonus(bonus, points, engine) {
    getClip(bonus, "label.puffleBonus").text = `+${points}`;
    bonus.gotoAndPlay(1);
    engine.currentScore += points;
}

function specialBonus(animation, clip) {
    if(animation.specialMove === "danceSpecial4") {
        puffle(animation).visible = false;
        showPuffleBonus(getClip(clip, "puffleBonus"), 100, animation.engine);

        return;
    }

    if(animation.hasPurplePuffle) {
        puffle(animation).gotoAndStop(5);
        showPuffleBonus(getClip(puffle(animation), "puffleBonus"), 50, animation.engine);
    }
}

function updateDancerFrame(animation, target) {
    const frame = target + 1;
    const clip = dancer(animation);
    clip.gotoAndStop(frame);
    for(const part of PENGUIN_PARTS) {
        getClip(clip, `penguin_mc.${part}`).gotoAndStop(frame);
    }

    if(animation.hasPurplePuffle) {
        updatePuffleFrame(animation, clip, frame);
    }
}

function updatePuffleFrame(animation, clip, frame) {
    const body = getClip(puffle(animation), "puffle_mc");
    const extended = frame === 1 ? body.totalFrames > TOTAL_DANCE_FRAMES : body.currentFrame > TOTAL_DANCE_FRAMES;
    body.gotoAndStop(extended ? TOTAL_DANCE_FRAMES + frame : frame);
    getClip(clip, "penguin_mc.puffle_mc").gotoAndStop(frame);
}

export function removeDancer(animation) {
    dancer(animation).remove();
    puffle(animation).visible = false;
    animation.engine.isDancing = false;
}

export function createAnimation(engine) {
    const movie = engine.movie;
    const animation = {
        engine: engine,
        movie: movie,
        specialMove: null,
        lastColour: 1,
        loopAgain: false,
        showHUD: true,
        hasPurplePuffle: engine.scene.hasPurplePuffle(),
        qualityMode: "high",
        dancingPenguin: getClip(movie, "background.dancer"),
        lightBuffer: null,
        animationTimeMillis: 0,
        timePerFrameMillis: 0,
        hideHUDTimeMillis: getTimer() + HUD_SHOW_TIME * 2
    };

    const score = getClip(movie, "score");
    getClip(score, "multiplier").gotoAndStop("inactive");
    clearScoreTexts(score);
    setMultiplayerScoreVisibility(animation, false);

    return animation;
}

function clearScoreTexts(score) {
    for(const name of ["streakLabel", "streakValue", "score", "scoreValue"]) {
        getClip(score, name).text = "";
    }
}

export function applyQuality(animation, quality) {
    animation.qualityMode = quality;
    getClip(animation.movie, "background.lights").visible = quality === "high";
}

export function showSong(animation, direction) {
    const song = animation.engine.currentSong;
    const chooser = getClip(animation.movie, "menus.howtoplay.song.chooser");
    chooser.gotoAndPlay(direction === "left" ? "animateLeft" : "animateRight");
    getClip(animation.movie, "menus.howtoplay.song.songLabel").text = getText(animation.movie, `menu_song_item_${song}`);
}

export function startAnimation(animation, timePerFrame) {
    animation.timePerFrameMillis = timePerFrame;
    animation.animationTimeMillis = 0;
    animation.specialMove = null;
    updateCurrentRating(animation, 1, 0);
}

export function endAnimation(animation) {
    const background = getClip(animation.movie, "background");
    const score = getClip(animation.movie, "score");
    getClip(background, "crowd").gotoAndStop(1);
    if(getClip(background, "discoBall").currentFrame !== 1) {
        getClip(background, "discoBall").gotoAndPlay("NoteStreakLost");
    }

    getClip(score, "multiplier").gotoAndStop("inactive");
    clearScoreTexts(score);
    getClip(score, "streakPopup").gotoAndStop("inactive");
    setMultiplayerScoreVisibility(animation, false);
    for(let i = 1; i <= 10; i++) {
        getClip(score, `combo.light${i}`).gotoAndStop(1);
    }

    setLightColours(animation, [COLOURS.white, COLOURS.white, COLOURS.white]);
    getClip(background, "speakerLeft").gotoAndStop("inactive");
    getClip(background, "speakerRight").gotoAndStop("inactive");
    getClip(background, "lights").gotoAndStop("inactive");
}

export function updateHUD(animation, mouseY) {
    const now = getTimer();
    const qualityButton = getClip(animation.movie, "qualityBtn");
    if(mouseY < 50 && !animation.showHUD) {
        animation.showHUD = true;
        qualityButton.gotoAndStop("fadeIn");
    }

    if(mouseY < 50) {
        animation.hideHUDTimeMillis = now + HUD_SHOW_TIME;
    }

    if(animation.showHUD && now > animation.hideHUDTimeMillis) {
        animation.showHUD = false;
        qualityButton.gotoAndStop("fadeOut");
    }
}

export function handleKeyDown(engine, code) {
    if(engine.closed) {
        return;
    }

    if(!engine.isPlayingGame) {
        pressMenuKey(engine.menu, code);
        return;
    }

    const type = NOTE_KEYS.indexOf(code);
    if(type < 0 || engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = true;
    recordKey(engine, type, true);
    const closest = getClosestValidNote(engine.notes, type, engine.elapsedTimeMillis);
    const result = handleNotePress(engine.notes, type, engine.elapsedTimeMillis, closest);
    if(result == null) {
        return;
    }

    engine.keyPresses.push(closest);
    handleScoreUpdate(engine, result);
}

export function handleKeyUp(engine, code) {
    const type = NOTE_KEYS.indexOf(code);
    if(!engine.isPlayingGame || type < 0 || !engine.keysDown[code]) {
        return;
    }

    engine.keysDown[code] = false;
    recordKey(engine, type, false);

    for(let index = engine.keyPresses.length - 1; index > 0; index--) {
        const note = engine.keyPresses[index];
        if(note.noteType === type && releaseNote(engine, note)) {
            break;
        }
    }
}

function releaseNote(engine, note) {
    let release = note.autoReleased;
    note.autoReleased = false;
    if(note.releaseTime == null && note.noteDuration > 0) {
        release = true;
    }

    if(!release) {
        return false;
    }

    handleNoteReleaseEvent(note, engine.elapsedTimeMillis);
    handleHoldBonus(engine, note.noteType, getNotePressResult(note), getNoteHoldLength(note));

    return true;
}
