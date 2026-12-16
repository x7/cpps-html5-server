import { getClip } from "../timeline/player/missingClip.js";
import { getNoteHitPercentage, SONGS } from "./danceSongs.js";

export const SPECIAL_NONE = 0;
export const SPECIAL_PUFFLESPIN = 4;
export const SPECIAL_COMBO_LOST = 5;
export const TOTAL_DANCE_FRAMES = 48;
const PUFFLEDANCE_SPECIAL = 5;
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
    let move = pickMove(rating, pick, Math.floor(Math.random() * 10) % 2 === 0);
    if(animation.specialMove === SPECIAL_COMBO_LOST) {
        move = pickTerribleMove(pick);
    }

    if(animation.specialMove !== SPECIAL_NONE && animation.specialMove !== SPECIAL_COMBO_LOST) {
        move = `danceSpecial${animation.specialMove}`;
    }

    if(engine.elapsedTimeMillis >= song.lengthMillis - song.millisPerBar * 2) {
        move = endingMove(engine);
    }

    return move;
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
    const special = animation.specialMove !== SPECIAL_NONE;
    if(special) {
        specialBonus(animation, clip);
        animation.specialMove = SPECIAL_NONE;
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
    if(animation.specialMove === SPECIAL_PUFFLESPIN) {
        puffle(animation).visible = false;
        showPuffleBonus(getClip(clip, "puffleBonus"), 100, animation.engine);

        return;
    }

    if(animation.hasPurplePuffle) {
        puffle(animation).gotoAndStop(PUFFLEDANCE_SPECIAL);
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
