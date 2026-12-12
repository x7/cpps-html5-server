import Phaser from "phaser";
import { mc, localeText, localeReplaced, getTimer } from "./danceHelper.js";
import { attachMovie, createEmptyMovieClip, removeMovieClip } from "./danceClip.js";
import { RESULT_PERFECT, RESULT_GREAT, RESULT_GOOD, RESULT_ALMOST, RESULT_BOO, RESULT_MISS } from "./danceNotes.js";
import { MILLIS_PER_BAR, SONG_LENGTH_MILLIS, getNoteHitPercentage } from "./danceSongs.js";

const COLOUR_WHITE = 15724527;
const COLOUR_OFF_WHITE = 14277081;
const COLOUR_GREEN = 13434675;
const COLOUR_YELLOW = 16776960;
const COLOUR_LIGHT_ORANGE = 16763904;
const COLOUR_DARK_ORANGE = 16746512;
const COLOUR_RED = 16730931;
const COLOUR_MAGENTA = 14287066;
const COLOUR_PURPLE = 8026836;
const COLOUR_DARKBLUE = 5932468;

export const QUALITY_LOW = 0;
export const QUALITY_MEDIUM = 1;
export const QUALITY_HIGH = 2;

const RATING_BAD = 0;
const RATING_OK = 1;
const RATING_GREAT = 2;

const SPECIAL_NONE = 0;
const SPECIAL_PUFFLESPIN = 4;
const SPECIAL_COMBO_LOST = 5;

export const DIRECTION_LEFT = 0;
export const DIRECTION_RIGHT = 1;

const HUD_SHOW_TIME = 2500;
export const TOTAL_DANCE_FRAMES = 48;
const MULTIPLIER_LIMIT = 10;
const PUFFLEDANCE_SPECIAL = 5;
const LIGHT_TRAIL_ALPHA = 0.45;
const LIGHT_TRAIL_FADE = 0.05;

// multiplier -> [light3, ambience + light1, light2]
const LIGHT_COLOURS = {
    1: [COLOUR_OFF_WHITE, COLOUR_WHITE, COLOUR_OFF_WHITE],
    2: [COLOUR_WHITE, COLOUR_GREEN, COLOUR_YELLOW],
    3: [COLOUR_GREEN, COLOUR_YELLOW, COLOUR_LIGHT_ORANGE],
    4: [COLOUR_YELLOW, COLOUR_LIGHT_ORANGE, COLOUR_DARK_ORANGE],
    5: [COLOUR_LIGHT_ORANGE, COLOUR_DARK_ORANGE, COLOUR_RED],
    6: [COLOUR_DARK_ORANGE, COLOUR_RED, COLOUR_DARK_ORANGE],
    8: [COLOUR_DARK_ORANGE, COLOUR_RED, COLOUR_MAGENTA],
    10: [COLOUR_MAGENTA, COLOUR_PURPLE, COLOUR_DARKBLUE]
};

// floor(combo / 10) -> multiplier frame and text colour
const COMBO_STYLES = [[1, COLOUR_WHITE], [2, COLOUR_GREEN], [3, COLOUR_YELLOW], [4, COLOUR_LIGHT_ORANGE], [5, COLOUR_DARK_ORANGE], [6, COLOUR_RED], [7, COLOUR_MAGENTA], [8, COLOUR_PURPLE]];

const POPUPS = {
    [RESULT_PERFECT]: "perfectPopup",
    [RESULT_GREAT]: "greatPopup",
    [RESULT_GOOD]: "okPopup",
    [RESULT_ALMOST]: "almostPopup",
    [RESULT_MISS]: "missPopup",
    [RESULT_BOO]: "booPopup"
};

const RATING_LABELS = ["danceBad", "danceOK", "danceGreat"];
const PUFFLE_POINTS = [1, 2, 5];

const PENGUIN_PARTS = ["eyes_mc", "beak_mc", "face_mc", "frontArm_mc", "frontArmLines_mc", "backArm_mc", "backArmLines_mc", "body_mc", "bodyLines_mc", "shadow_mc", "feet_mc", "rightFoot_mc", "leftFoot_mc"];

export function createAnimation(engine) {
    const movie = engine.movie;
    const anim = {
        engine: engine,
        movie: movie,
        specialMove: SPECIAL_NONE,
        lastColour: 1,
        loopAgain: false,
        showHUD: true,
        hasPurplePuffle: engine.scene.hasPurplePuffle(),
        qualityMode: QUALITY_HIGH,
        dancingPenguin: mc(movie, "background.dancer"),
        lightBuffer: null,
        animationTimeMillis: 0,
        timePerFrameMillis: 0,
        hideHUDTimeMillis: getTimer() + HUD_SHOW_TIME * 2
    };

    const score = mc(movie, "score");
    mc(score, "multiplier").gotoAndStop("inactive");
    clearScoreTexts(score);
    setMultiplayerScoreVisibility(anim, false);

    return anim;
}

function clearScoreTexts(score) {
    for(const name of ["streakLabel", "streakValue", "score", "scoreValue"]) {
        mc(score, name).text = "";
    }
}

export function setQualityMode(anim, quality) {
    anim.qualityMode = quality;
    mc(anim.movie, "background.lights").visible = quality === QUALITY_HIGH;
}

export function handleSongSelect(anim, direction) {
    const song = anim.engine.currentSong;
    const chooser = mc(anim.movie, "menus.howtoplay.song.chooser");
    const labels = [DIRECTION_LEFT, DIRECTION_RIGHT];
    chooser.gotoAndPlay(["animateLeft", "animateRight"][labels.indexOf(direction)]);

    // the original recolours the old records here, the chooser frame scripts redo it on the new ones
    mc(anim.movie, "menus.howtoplay.song.songLabel").text = localeText(`menu_song_item_${song}`);
}

export function startAnimation(anim, timePerFrame) {
    anim.timePerFrameMillis = timePerFrame;
    anim.animationTimeMillis = 0;
    anim.specialMove = SPECIAL_NONE;
    updateCurrentRating(anim, RATING_OK, 0);
}

function setLightColours(anim, colours) {
    const lights = mc(anim.movie, "background.lights");
    mc(lights, "ambience").setRGB(colours[1]);
    mc(lights, "animation.light1").setRGB(colours[1]);
    mc(lights, "animation.light2").setRGB(colours[2]);
    mc(lights, "animation.light3").setRGB(colours[0]);
}

export function endAnimation(anim) {
    const background = mc(anim.movie, "background");
    const score = mc(anim.movie, "score");
    mc(background, "crowd").gotoAndStop(1);
    if(mc(background, "discoBall").currentFrame !== 1) {
        mc(background, "discoBall").gotoAndPlay("NoteStreakLost");
    }

    mc(score, "multiplier").gotoAndStop("inactive");
    clearScoreTexts(score);
    mc(score, "streakPopup").gotoAndStop("inactive");
    setMultiplayerScoreVisibility(anim, false);
    for(let i = 1; i <= 10; i++) {
        mc(score, `combo.light${i}`).gotoAndStop(1);
    }

    setLightColours(anim, [COLOUR_WHITE, COLOUR_WHITE, COLOUR_WHITE]);
    mc(background, "speakerLeft").gotoAndStop("inactive");
    mc(background, "speakerRight").gotoAndStop("inactive");
    mc(background, "lights").gotoAndStop("inactive");
}

export function updateHUD(anim, mouseY) {
    const now = getTimer();
    const qualityBtn = mc(anim.movie, "qualityBtn");
    if(mouseY < 50 && !anim.showHUD) {
        anim.showHUD = true;
        qualityBtn.gotoAndStop("fadeIn");
    }

    if(mouseY < 50) {
        anim.hideHUDTimeMillis = now + HUD_SHOW_TIME;
    }

    if(anim.showHUD && now > anim.hideHUDTimeMillis) {
        anim.showHUD = false;
        qualityBtn.gotoAndStop("fadeOut");
    }
}

function frameAt(total, fraction) {
    return Math.round(total * fraction);
}

export function updateBackground(anim) {
    const engine = anim.engine;
    const lights = mc(anim.movie, "background.lights");
    if(anim.qualityMode !== QUALITY_HIGH) {
        lights.visible = false;
        return;
    }

    lights.visible = true;
    const bar = MILLIS_PER_BAR[engine.currentSong];
    const elapsed = engine.elapsedTimeMillis;
    const speakerFrame = frameAt(mc(anim.movie, "background.speakerLeft.animation").totalFrames, elapsed % (bar / 2) / bar * 2);
    mc(anim.movie, "background.speakerLeft.animation").gotoAndStop(speakerFrame);
    mc(anim.movie, "background.speakerRight.animation").gotoAndStop(speakerFrame);

    const animation = mc(lights, "animation");
    animation.gotoAndStop(frameAt(animation.totalFrames, elapsed % (bar * 2) / bar / 2));
    setLightColours(anim, LIGHT_COLOURS[engine.currentMultiplier]);
    drawLightTrail(anim, lights, animation);
}

// BitmapData trail: draw the light animation at 45% then fade the whole buffer by 5%
function drawLightTrail(anim, lights, animation) {
    const buffer = lightBuffer(anim);
    // lights on "inactive" has no animation, the trail just fades out
    if(!animation.removed) {
        const inner = animation.inner;
        inner.setScale(2);
        inner.setAlpha(LIGHT_TRAIL_ALPHA);
        buffer.draw(inner, 0, 0);
        inner.setScale(1);
        inner.setAlpha(1);
    }

    buffer.erase(anim.fadeRect, 0, 0);
    buffer.render();
    if(mc(lights, "buffer").removed) {
        createEmptyMovieClip(lights, "buffer", 100).inner.add(buffer);
    }
}

function lightBuffer(anim) {
    const scene = anim.engine.scene;
    if(anim.lightBuffer == null || anim.lightBuffer.scene == null) {
        anim.lightBuffer = scene.make.renderTexture({ x: 0, y: 0, width: 1520, height: 960, add: false });
        anim.lightBuffer.setOrigin(0, 0);
        anim.lightBuffer.setScale(0.5);
    }

    if(anim.fadeRect == null) {
        anim.fadeRect = new Phaser.GameObjects.Rectangle(scene, 0, 0, 1520, 960, 0xffffff, LIGHT_TRAIL_FADE);
        anim.fadeRect.setOrigin(0, 0);
    }

    return anim.lightBuffer;
}

export function updateDancefloor(anim) {
    const engine = anim.engine;
    const slow = anim.qualityMode !== QUALITY_HIGH;
    let colour = Math.round(engine.currentTimeMillis / (slow ? 2000 : 500)) % 3;
    if(colour === anim.lastColour) {
        return;
    }

    anim.lastColour = colour;
    const frames = dancefloorFrames(engine);
    const floor = mc(anim.movie, "background.dancefloor");
    for(let col = 0; col < 6; col++) {
        for(let row = 0; row < 5; row++) {
            colour = nextFloorColour(colour, frames.length);
            mc(floor, `light${row}${col}`).gotoAndStop(frames[colour]);
        }
    }
}

function nextFloorColour(colour, count) {
    let ret = colour <= count ? colour + 1 : 0;
    if(Math.floor(Math.random() * 10) % 4 === 0) {
        ret = ret <= count ? ret + 1 : 0;
    }

    return ret;
}

function dancefloorFrames(engine) {
    const multiplier = engine.currentMultiplier;
    const limit = engine.isDancing ? Math.min(multiplier, 6) : 6;
    if(limit < 6) {
        return [multiplier, multiplier + 1, multiplier + 2];
    }

    const ret = [];
    for(let i = 0; i < limit; i++) {
        ret.push(Math.round(Math.random() * 1000) % limit + 2);
    }

    return ret;
}

function dancer(anim) {
    return mc(anim.dancingPenguin, "dancer");
}

function puffle(anim) {
    return mc(anim.dancingPenguin, "puffle");
}

export function updateDancer(anim, rating) {
    const engine = anim.engine;
    if(engine.elapsedTimeMillis >= SONG_LENGTH_MILLIS[engine.currentSong]) {
        return;
    }

    if(dancer(anim).removed) {
        startFirstDance(anim);
    }

    // catch up one dance frame per call, recursively like the original
    while(engine.elapsedTimeMillis > anim.animationTimeMillis + anim.timePerFrameMillis) {
        anim.animationTimeMillis += anim.timePerFrameMillis;
        if(!stepDancer(anim, rating)) {
            return;
        }
    }
}

function startFirstDance(anim) {
    const move = `danceOK${Math.ceil(Math.random() * 4)}`;
    const clip = attachMovie(anim.dancingPenguin, move, "dancer", 1);
    clip.gotoAndStop(1);
    if(anim.hasPurplePuffle && puffle(anim).removed) {
        attachMovie(anim.dancingPenguin, "puffle", "puffle", 2).gotoAndStop(1);
    }

    if(anim.hasPurplePuffle) {
        puffle(anim).visible = true;
    }

    clip.gotoAndStop(clip.totalFrames / 4 + 1);
    anim.loopAgain = true;
}

// returns false when the dancer stopped for good
function stepDancer(anim, rating) {
    const clip = dancer(anim);
    if(clip.currentFrame < clip.totalFrames) {
        updateDancerFrame(anim, clip.currentFrame);
        return true;
    }

    if(anim.loopAgain) {
        anim.loopAgain = false;
        updateDancerFrame(anim, 0);

        return false;
    }

    anim.loopAgain = true;
    removeMovieClip(clip);
    if(!anim.engine.isPlayingGame) {
        puffle(anim).visible = false;
        anim.engine.isDancing = false;

        return false;
    }

    startNextDance(anim, rating);

    return true;
}

function pickMove(rating, pick, flip) {
    const terrible = `danceTerrible${pick % 2 + 1}`;
    const moves = [[terrible, `danceBad${pick}`], [`danceBad${pick}`, `danceOK${pick}`], [`danceOK${pick}`, `danceGreat${pick}`]];

    return moves[rating][flip ? 0 : 1];
}

function pickPuffleDance(rating) {
    const ranges = [[2, 1], [3, 1], [4, 2]];
    const [span, base] = ranges[rating];

    return Math.floor(Math.random() * span) + base;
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

function chooseMove(anim, rating, pick) {
    const engine = anim.engine;
    const song = engine.currentSong;
    let move = pickMove(rating, pick, Math.floor(Math.random() * 10) % 2 === 0);
    if(anim.specialMove === SPECIAL_COMBO_LOST) {
        move = `danceTerrible${pick % 2 + 1}`;
    }

    if(anim.specialMove !== SPECIAL_NONE && anim.specialMove !== SPECIAL_COMBO_LOST) {
        move = `danceSpecial${anim.specialMove}`;
    }

    if(engine.elapsedTimeMillis >= SONG_LENGTH_MILLIS[song] - MILLIS_PER_BAR[song] * 2) {
        move = endingMove(engine);
    }

    return move;
}

function startNextDance(anim, rating) {
    const engine = anim.engine;
    const pick = Math.ceil(Math.random() * 4);
    const move = chooseMove(anim, rating, pick);
    const puffleDance = pickPuffleDance(rating);
    if(anim.hasPurplePuffle) {
        puffle(anim).visible = true;
    }

    const clip = attachMovie(anim.dancingPenguin, move, "dancer", 1);
    clip.gotoAndStop(1);
    const special = anim.specialMove !== SPECIAL_NONE;
    if(special) {
        specialBonus(anim, clip);
        anim.specialMove = SPECIAL_NONE;
    }

    if(!special && anim.hasPurplePuffle) {
        showPuffleBonus(mc(puffle(anim), "puffleBonus"), PUFFLE_POINTS[rating], engine);
    }

    // the special puffle frame gets overwritten right away, same as the original
    if(anim.hasPurplePuffle) {
        puffle(anim).gotoAndStop(puffleDance);
    }
}

function showPuffleBonus(bonus, points, engine) {
    mc(bonus, "label.puffleBonus").text = `+${points}`;
    bonus.gotoAndPlay(1);
    engine.currentScore += points;
}

function specialBonus(anim, clip) {
    if(anim.specialMove === SPECIAL_PUFFLESPIN) {
        puffle(anim).visible = false;
        showPuffleBonus(mc(clip, "puffleBonus"), 100, anim.engine);

        return;
    }

    if(anim.hasPurplePuffle) {
        puffle(anim).gotoAndStop(PUFFLEDANCE_SPECIAL);
        showPuffleBonus(mc(puffle(anim), "puffleBonus"), 50, anim.engine);
    }
}

function updateDancerFrame(anim, target) {
    const frame = target + 1;
    const clip = dancer(anim);
    clip.gotoAndStop(frame);
    for(const part of PENGUIN_PARTS) {
        mc(clip, `penguin_mc.${part}`).gotoAndStop(frame);
    }

    if(anim.hasPurplePuffle) {
        updatePuffleFrame(anim, clip, frame);
    }
}

function updatePuffleFrame(anim, clip, frame) {
    const body = mc(puffle(anim), "puffle_mc");
    const extended = frame === 1 ? body.totalFrames > TOTAL_DANCE_FRAMES : body.currentFrame > TOTAL_DANCE_FRAMES;
    body.gotoAndStop(extended ? TOTAL_DANCE_FRAMES + frame : frame);
    mc(clip, "penguin_mc.puffle_mc").gotoAndStop(frame);
}

export function hideDancer(anim) {
    removeMovieClip(dancer(anim));
    puffle(anim).visible = false;
    anim.engine.isDancing = false;
}

export function updateNoteBonus(anim, type, value, score) {
    const popup = mc(anim.movie, `score.noteHoldPopup${type}`);
    popup.gotoAndPlay(2);
    mc(popup, "bonus").text = `+${value}`;
    mc(anim.movie, "score.score").text = `${localeText("ui_score")}:`;
    mc(anim.movie, "score.scoreValue").text = score;
}

function playStreak(score, cadenceFrame) {
    const popup = mc(score, "streakPopup");
    popup.gotoAndPlay("animation");
    mc(popup, "cadence").gotoAndStop(cadenceFrame);
}

function isStreak(count) {
    return (count >= 100 && count % 100 === 0) || count === 25 || count === 50 || count === 75;
}

function handleStreak(anim, score, count) {
    if(count === 75) {
        if(anim.hasPurplePuffle) {
            anim.specialMove = SPECIAL_PUFFLESPIN;
        }

        startDiscoBall(anim, score);

        return;
    }

    const streaks = {
        25: [1, Math.round(Math.random() * 100) % 2 === 0 ? "25NoteStreak1" : "25NoteStreak2"],
        50: [2, "50NoteStreak"]
    };

    const [special, frame] = streaks[count] ?? [3, "100NoteStreak"];
    anim.specialMove = special;
    playStreak(score, frame);
    mc(score, "streakPopup.tween.message").text = localeReplaced("ui_noteCombo", [count]).toUpperCase();
}

function startDiscoBall(anim, score) {
    if(anim.qualityMode !== QUALITY_HIGH) {
        return;
    }

    const ball = mc(anim.movie, "background.discoBall");
    if(ball.currentFrame === 1) {
        ball.gotoAndPlay("75NoteStreak");
    }

    mc(score, "streakPopup").gotoAndStop(1);
}

export function updateNoteCombo(anim, result, count, comboLost, currentScore, rating) {
    const score = mc(anim.movie, "score");
    if(POPUPS[result] != null) {
        mc(score, "notePopup").gotoAndPlay(POPUPS[result]);
    }

    if(isStreak(count)) {
        handleStreak(anim, score, count);
    }

    if(comboLost) {
        anim.specialMove = SPECIAL_COMBO_LOST;
        playStreak(score, "NoteStreakLost");
        mc(score, "streakPopup.tween.message").text = localeText("ui_noteComboLost").toUpperCase();
    }

    const [multiplierFrame, colour] = COMBO_STYLES[Math.min(Math.floor(count / MULTIPLIER_LIMIT), 7)];
    const shown = count >= 10;
    mc(score, "streakLabel").text = shown ? localeText("ui_combo").toUpperCase() : "";
    mc(score, "streakValue").text = shown ? count : "";
    mc(score, "multiplier").gotoAndStop(multiplierFrame);
    mc(score, "streakLabel").setTextFormat({ color: colour });
    mc(score, "streakValue").setTextFormat({ color: colour });
    mc(score, "score").text = `${localeText("ui_score")}:`;
    mc(score, "scoreValue").text = currentScore;

    const lit = count % MULTIPLIER_LIMIT;
    for(let i = 1; i <= 10; i++) {
        mc(score, `combo.light${i}`).gotoAndStop(i <= lit ? multiplierFrame + 1 : multiplierFrame);
    }

    mc(score, "streakPopup.cadence.speedLines").visible = anim.qualityMode === QUALITY_HIGH;
    updateCurrentRating(anim, rating, count);
}

function updateCurrentRating(anim, rating, count) {
    const background = mc(anim.movie, "background");
    const label = RATING_LABELS[rating];
    if(label != null) {
        mc(background, "speakerLeft").gotoAndStop(label);
        mc(background, "speakerRight").gotoAndStop(label);
        mc(background, "lights").gotoAndStop(label);
    }

    let crowd = 1;
    if(count > 15) {
        crowd = 2;
    }

    if(count > 35) {
        crowd = 3;
    }

    mc(background, "crowd").gotoAndStop(crowd);
}

// no multiplayer server here, so the name list just stays hidden
export function setMultiplayerScoreVisibility(anim, visible) {
    const score = mc(anim.movie, "score");
    mc(score, "multiplayerLabel").text = visible ? localeText("ui_allScores") : "";
    mc(score, "multiplayerNames").visible = visible;
}
