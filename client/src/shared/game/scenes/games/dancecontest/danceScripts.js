import Phaser from "phaser";
import symbols from "../../../gamedata/games/dancecontest/symbols.json";
import { getClip } from "../timeline/player/missingClip.js";
import { getText } from "../timeline/timelineGameHelper.js";
import { createEngine, destroy, enterFrame, getQualityMode, handleSongSelect, setQualityMode, setSong, startSong, showStats } from "./danceGame.js";
import { COLOURS, FIRST_MEMBER_SONG, SONGS, startMusic } from "./danceHelper.js";
import { clickMenu, clickOption, loadNextMenu } from "./danceMenus.js";
import { PENGUIN_PARTS } from "./danceMoves.js";
import { isMember } from "../../../membership/membership.js";

const LIGHT_COLOURS = {
    1: [COLOURS.offWhite, COLOURS.white, COLOURS.offWhite],
    2: [COLOURS.white, COLOURS.green, COLOURS.yellow],
    3: [COLOURS.green, COLOURS.yellow, COLOURS.lightOrange],
    4: [COLOURS.yellow, COLOURS.lightOrange, COLOURS.darkOrange],
    5: [COLOURS.lightOrange, COLOURS.darkOrange, COLOURS.red],
    6: [COLOURS.darkOrange, COLOURS.red, COLOURS.darkOrange],
    8: [COLOURS.darkOrange, COLOURS.red, COLOURS.magenta],
    10: [COLOURS.magenta, COLOURS.purple, COLOURS.darkBlue]
};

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
        getClip(clip, "badge").visible = !isMember() && currentSong >= FIRST_MEMBER_SONG;
        for(let position = 0; position < 4; position++) {
            const song = SONGS[(currentSong + firstRecord + position) % SONGS.length];
            getClip(clip, `disk${4 - position}_mc.label_mc`).setTint(song.recordColour);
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
    if(quality === "low") {
        return;
    }

    getClip(clip, "movie").gotoAndStop(quality === "high" ? "high" : "low");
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
    nextSong: (clip, game) => handleSongSelect(game.engine, "right"),
    previousSong: (clip, game) => handleSongSelect(game.engine, "left"),
    mediumQuality: qualityButton("medium", "low"),
    lowQuality: qualityButton("low", "low"),
    highQuality: qualityButton("high", "high"),
    exit: (clip, game) => destroy(game.engine),
    option: pickOption
};

export const MOUSE_CLIPS = symbols.buttons.option.map(String);

export function setLightColours(animation, colours) {
    const lights = getClip(animation.movie, "background.lights");
    getClip(lights, "ambience").setTint(colours[1]);
    getClip(lights, "animation.light1").setTint(colours[1]);
    getClip(lights, "animation.light2").setTint(colours[2]);
    getClip(lights, "animation.light3").setTint(colours[0]);
}

function frameAt(total, fraction) {
    return Math.round(total * fraction);
}

export function updateBackground(animation) {
    const engine = animation.engine;
    const lights = getClip(animation.movie, "background.lights");
    if(animation.qualityMode !== "high") {
        lights.visible = false;
        return;
    }

    lights.visible = true;
    const bar = SONGS[engine.currentSong].millisPerBar;
    const elapsed = engine.elapsedTimeMillis;
    const speakerFrame = frameAt(getClip(animation.movie, "background.speakerLeft.animation").totalFrames, elapsed % (bar / 2) / bar * 2);
    getClip(animation.movie, "background.speakerLeft.animation").gotoAndStop(speakerFrame);
    getClip(animation.movie, "background.speakerRight.animation").gotoAndStop(speakerFrame);

    const beams = getClip(lights, "animation");
    beams.gotoAndStop(frameAt(beams.totalFrames, elapsed % (bar * 2) / bar / 2));
    setLightColours(animation, LIGHT_COLOURS[engine.currentMultiplier]);
    drawLightTrail(animation, lights, beams);
}

function drawLightTrail(animation, lights, beams) {
    const buffer = lightBuffer(animation);
    if(!beams.removed) {
        const inner = beams.inner;
        inner.setScale(2);
        inner.setAlpha(0.45);
        buffer.draw(inner, 0, 0);
        inner.setScale(1);
        inner.setAlpha(1);
    }

    buffer.erase(animation.fadeRect, 0, 0);
    buffer.render();
    if(getClip(lights, "buffer").removed) {
        lights.createEmpty("buffer", 100).inner.add(buffer);
    }
}

function lightBuffer(animation) {
    const scene = animation.engine.scene;
    if(animation.lightBuffer == null || animation.lightBuffer.scene == null) {
        animation.lightBuffer = scene.make.renderTexture({ x: 0, y: 0, width: scene.scale.width, height: scene.scale.height, add: false });
        animation.lightBuffer.setOrigin(0, 0);
        animation.lightBuffer.setScale(0.5);
    }

    if(animation.fadeRect == null) {
        animation.fadeRect = new Phaser.GameObjects.Rectangle(scene, 0, 0, scene.scale.width, scene.scale.height, 0xffffff, 0.05);
        animation.fadeRect.setOrigin(0, 0);
    }

    return animation.lightBuffer;
}

export function updateDancefloor(animation) {
    const engine = animation.engine;
    const slow = animation.qualityMode !== "high";
    let colour = Math.round(engine.currentTimeMillis / (slow ? 2000 : 500)) % 3;
    if(colour === animation.lastColour) {
        return;
    }

    animation.lastColour = colour;
    const frames = dancefloorFrames(engine);
    const floor = getClip(animation.movie, "background.dancefloor");
    for(let column = 0; column < 6; column++) {
        for(let row = 0; row < 5; row++) {
            colour = nextFloorColour(colour, frames.length);
            getClip(floor, `light${row}${column}`).gotoAndStop(frames[colour]);
        }
    }
}

function nextFloorColour(colour, count) {
    let result = colour <= count ? colour + 1 : 0;
    if(Math.floor(Math.random() * 10) % 4 === 0) {
        result = result <= count ? result + 1 : 0;
    }

    return result;
}

function dancefloorFrames(engine) {
    const multiplier = engine.currentMultiplier;
    const limit = engine.isDancing ? Math.min(multiplier, 6) : 6;
    if(limit < 6) {
        return [multiplier, multiplier + 1, multiplier + 2];
    }

    const result = [];
    for(let i = 0; i < limit; i++) {
        result.push(Math.round(Math.random() * 1000) % limit + 2);
    }

    return result;
}
