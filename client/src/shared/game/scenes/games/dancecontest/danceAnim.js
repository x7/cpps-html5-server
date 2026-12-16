import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { setMultiplayerScoreVisibility, updateCurrentRating } from "./danceCombo.js";
import { getTimer } from "./danceHelper.js";
import { COLOUR_WHITE, setLightColours } from "./danceLights.js";
import { SPECIAL_NONE } from "./danceMoves.js";

export const QUALITY_LOW = 0;
export const QUALITY_MEDIUM = 1;
export const QUALITY_HIGH = 2;
const RATING_OK = 1;
export const DIRECTION_LEFT = 0;
export const DIRECTION_RIGHT = 1;
const HUD_SHOW_TIME = 2500;

export function createAnimation(engine) {
    const movie = engine.movie;
    const animation = {
        engine: engine,
        movie: movie,
        specialMove: SPECIAL_NONE,
        lastColour: 1,
        loopAgain: false,
        showHUD: true,
        hasPurplePuffle: engine.scene.hasPurplePuffle(),
        qualityMode: QUALITY_HIGH,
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
    getClip(animation.movie, "background.lights").visible = quality === QUALITY_HIGH;
}

export function showSong(animation, direction) {
    const song = animation.engine.currentSong;
    const chooser = getClip(animation.movie, "menus.howtoplay.song.chooser");
    chooser.gotoAndPlay(direction === DIRECTION_LEFT ? "animateLeft" : "animateRight");
    getClip(animation.movie, "menus.howtoplay.song.songLabel").text = getText(animation.movie, `menu_song_item_${song}`);
}

export function startAnimation(animation, timePerFrame) {
    animation.timePerFrameMillis = timePerFrame;
    animation.animationTimeMillis = 0;
    animation.specialMove = SPECIAL_NONE;
    updateCurrentRating(animation, RATING_OK, 0);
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

    setLightColours(animation, [COLOUR_WHITE, COLOUR_WHITE, COLOUR_WHITE]);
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
