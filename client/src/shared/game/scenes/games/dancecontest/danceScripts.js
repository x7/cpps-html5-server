import { getText } from "../timeline/timelineGameHelper.js";
import { getClip } from "../timeline/player/missingClip.js";
import { startMusic } from "./danceHelper.js";
import { PENGUIN_PARTS } from "./danceMoves.js";
import { clickMenu, clickOption, loadNextMenu } from "./danceMenu.js";
import { QUALITY_LOW, QUALITY_MEDIUM, QUALITY_HIGH, DIRECTION_LEFT, DIRECTION_RIGHT } from "./danceAnim.js";
import { createEngine, destroy, enterFrame, getQualityMode, handleSongSelect, setQualityMode, setSong, startSong } from "./danceGame.js";
import { showStats } from "./danceResults.js";
import { SONGS } from "./danceSongs.js";
import movieNames from "../../../gamedata/games/dancecontest/movieNames.json";

const RECORDS_SHOWN = 4;
const FIRST_MEMBER_SONG = 3;

function colourPenguin(clip, game, parts) {
    for(const part of parts) {
        getClip(clip, `penguin_mc.${part}`).setTint(game.bodyColor);
    }
}

function colourBothArms(clip, game) {
    colourPenguin(clip, game, ["body_mc", "frontArm_mc", "backArm_mc"]);
}

function colourFrontArm(clip, game) {
    colourPenguin(clip, game, ["body_mc", "frontArm_mc"]);
}

const PENGUIN_SCRIPTS = {
    "bothArmDances:1": colourBothArms,
    "frontArmDances:1": colourFrontArm,
    "randomFaces:1": (clip) => clip.gotoAndStop(Math.ceil(Math.random() * 1000) % 5),
    "puffleBonus:end": (clip) => {
        getClip(clip, "label.puffleBonus").text = "";
    },
    "stats:1": (clip, game) => {
        showStats(clip, game.engine);
        colourBothArms(clip, game);
        getClip(clip, "penguin_mc").gotoAndStop(1);
        for(const part of PENGUIN_PARTS) {
            getClip(clip, `penguin_mc.${part}`).gotoAndStop(1);
        }
    }
};

function showNoteResult(textKey) {
    return (clip) => {
        getClip(clip, "resultPopup").text = getText(clip, textKey).toUpperCase();
    };
}

const NOTE_SCRIPTS = {
    "arrows:26": (clip) => {
        clip.gotoAndStop("hold");
        clip.play();
    },
    "noteResult:2": showNoteResult("game_note_perfect"),
    "noteResult:17": showNoteResult("game_note_great"),
    "noteResult:32": showNoteResult("game_note_good"),
    "noteResult:47": showNoteResult("game_note_almost"),
    "noteResult:62": showNoteResult("game_note_boo"),
    "noteResult:77": showNoteResult("game_note_miss"),
    "streakPopup:1": (clip) => {
        getClip(clip, "tween.message").text = "";
    }
};

function showNextMenu(clip, game) {
    loadNextMenu(game.engine.menu);
}

const MENU_SCRIPTS = {
    "menuBackground:1": (clip) => {
        getClip(clip, "hitarea").useHandCursor = false;
    },
    "hostEnters:end": showNextMenu,
    "hostTalks:end": (clip) => {
        clip.gotoAndStop("talkFinish");
        clip.play();
    },
    "hostLeaves:end": (clip, game) => startSong(game.engine),
    "hostWalksToLesson:end": showNextMenu,
    "hostWalksBack:end": showNextMenu,
    "hostWalksAway:end": showNextMenu,

    "timingLesson:58": showNextMenu,
    "timingLesson:end": showNextMenu,
    "twoNotesLesson:58": showNextMenu,
    "twoNotesLesson:end": showNextMenu,
    "holdingLesson:67": showNextMenu,
    "holdingLesson:161": showNextMenu,
    "comboLesson:85": showNextMenu,
    "comboLesson:222": showNextMenu,
    "comboLesson:252": showNextMenu,
    "comboLesson:282": showNextMenu,
    "comboLesson:end": showNextMenu
};

function showRecords(firstRecord) {
    return (clip, game) => {
        const { currentSong } = game.engine;
        getClip(clip, "badge").visible = currentSong >= FIRST_MEMBER_SONG;
        for(let position = 0; position < RECORDS_SHOWN; position++) {
            const song = SONGS[(currentSong + firstRecord + position) % SONGS.length];
            getClip(clip, `disk${RECORDS_SHOWN - position}_mc.label_mc`).setTint(song.recordColour);
        }
    };
}

function showMovingRecords() {
    const scripts = {};
    for(let frame = 1; frame <= 12; frame++) {
        scripts[`recordsMovingRight:${frame}`] = showRecords(1);
        scripts[`recordsMovingLeft:${frame}`] = showRecords(2);
    }

    return scripts;
}

const SONG_SCRIPTS = {
    "records:1": showRecords(1),
    "songChooser:1": (clip, game) => {
        setSong(game.engine, 1);
        getClip(clip, "songLabel").text = getText(clip, "menu_song_item_1");
    },
    "dancingFriends:1": (clip) => clip.gotoAndPlay(Math.floor(Math.random() * 25) + 1),
    "dancingFriends:71": (clip) => {
        if(Math.floor(Math.random() * 10) < 7) {
            clip.gotoAndPlay(1);
        }
    },

    // TODO: posters and member text only have the english frame here
    "posters:1": (clip) => {
        getClip(clip, "partyPoster").gotoAndStop(1);
        getClip(clip, "rockPoster").gotoAndStop(1);
    },
    "memberBadge:1": (clip) => getClip(clip, "memberText").gotoAndStop(1)
};

function showQuality(clip, game) {
    const quality = getQualityMode(game.engine);
    if(quality === QUALITY_LOW) {
        return;
    }

    getClip(clip, "movie").gotoAndStop(quality === QUALITY_HIGH ? "high" : "low");
}

export const FRAME_SCRIPTS = {
    "root:1": (root) => root.gotoAndStop(3),
    "root:2": (root) => root.gotoAndPlay(1),
    "root:3": (root, game) => {
        game.engine = createEngine(game.scene, getClip(root, "gameMC"));
        startMusic(game.scene, true);
        root.onEnterFrame = () => enterFrame(game.engine);
        root.stop();
    },
    ...PENGUIN_SCRIPTS,
    ...NOTE_SCRIPTS,
    ...MENU_SCRIPTS,
    ...SONG_SCRIPTS,
    ...showMovingRecords(),
    "qualityButtons:1": showQuality,
    "qualityButtons:end": showQuality
};

function qualityButton(quality, label) {
    return (clip, game) => {
        setQualityMode(game.engine, quality);
        clip.gotoAndStop(label);
    };
}

function pickOption(clip, game, option) {
    clickOption(game.engine.menu, Number(option.name.replace("item", "")));
}

function clickButton(button) {
    return (clip, game) => {
        clickMenu(game.engine.menu, button);
    };
}

export const BUTTON_SCRIPTS = {
    menuBackground: clickButton("screen"),
    secretDifficulty: clickButton("secret"),
    continueButtons: clickButton("continue"),
    nextSong: (clip, game) => handleSongSelect(game.engine, DIRECTION_RIGHT),
    previousSong: (clip, game) => handleSongSelect(game.engine, DIRECTION_LEFT),
    mediumQuality: qualityButton(QUALITY_MEDIUM, "low"),
    lowQuality: qualityButton(QUALITY_LOW, "low"),
    highQuality: qualityButton(QUALITY_HIGH, "high"),
    exit: (clip, game) => destroy(game.engine),
    option: pickOption
};

export const MOUSE_CLIPS = movieNames.buttons.option.map(String);
