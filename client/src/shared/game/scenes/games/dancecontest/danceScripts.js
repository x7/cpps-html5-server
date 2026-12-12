import { mc, localeText, startMusic } from "./danceHelper.js";
import * as engineApi from "./danceGame.js";
import { QUALITY_LOW, QUALITY_MEDIUM, QUALITY_HIGH, DIRECTION_LEFT, DIRECTION_RIGHT } from "./danceAnim.js";

// dance sprites that colour both arms, the rest only colour the front one
const BOTH_ARMS = ["140", "225", "380", "655", "803", "885", "996", "1269", "1398", "1488", "1729", "1933", "1997", "2049", "2115", "2193", "2290"];
const FRONT_ARM = ["1131", "1347", "2336", "2422", "2565"];
const RANDOM_FRAME = ["513", "872", "943", "1122", "1215"];
const NOTE_PRESS = ["2582", "2592", "2594", "2596"];
const MENU_STEPS = { "3334": [58, 121], "3339": [58, 121], "3342": [67, 161], "3352": [85, 222, 252, 282, 292] };
const POPUP_TEXTS = { 2: "game_note_perfect", 17: "game_note_great", 32: "game_note_good", 47: "game_note_almost", 62: "game_note_boo", 77: "game_note_miss" };
const RECORD_COLOURS = [15615044, 3394815, 3394560, 16764159, 11362246, 16776960];
const PENGUIN_PARTS = ["eyes_mc", "beak_mc", "face_mc", "frontArm_mc", "frontArmLines_mc", "backArm_mc", "backArmLines_mc", "body_mc", "bodyLines_mc", "shadow_mc", "feet_mc", "rightFoot_mc", "leftFoot_mc"];

const CLIP_SCRIPTS = {};

function addScript(key, frame, script) {
    if(CLIP_SCRIPTS[key] == null) {
        CLIP_SCRIPTS[key] = {};
    }

    CLIP_SCRIPTS[key][frame] = script;
}

function engineOf(game) {
    return game.engine;
}

function colourPenguin(clip, game, parts) {
    for(const part of parts) {
        mc(clip, `penguin_mc.${part}`).setRGB(game.bodyColor);
    }
}

function rootScripts() {
    addScript("root", 1, (root) => root.gotoAndStop(3));
    addScript("root", 2, (root) => root.gotoAndPlay(1));
    addScript("root", 3, (root, game) => {
        game.engine = engineApi.createEngine(game.scene, mc(root, "gameMC"));
        startMusic(game.scene, true);
        root.onEnterFrame = () => engineApi.enterFrame(game.engine);
        root.stop();
    });
}

function penguinScripts() {
    for(const key of BOTH_ARMS) {
        addScript(key, 1, (clip, game) => colourPenguin(clip, game, ["body_mc", "frontArm_mc", "backArm_mc"]));
    }

    for(const key of FRONT_ARM) {
        addScript(key, 1, (clip, game) => colourPenguin(clip, game, ["body_mc", "frontArm_mc"]));
    }

    for(const key of RANDOM_FRAME) {
        addScript(key, 1, (clip) => clip.gotoAndStop(Math.ceil(Math.random() * 1000) % 5));
    }

    addScript("24", 20, (clip) => {
        mc(clip, "label.puffleBonus").text = "";
    });

    // stats screen penguin
    addScript("3362", 1, (clip, game) => {
        const stats = engineApi.getPostGameStatsBreakdown(engineOf(game));
        const fields = ["perfectNotes", "greatNotes", "goodNotes", "almostNotes", "booNotes", "missNotes"];
        mc(clip, "overallRating").text = stats[6];
        fields.forEach((name, idx) => {
            mc(clip, name).text = stats[idx];
        });

        colourPenguin(clip, game, ["body_mc", "frontArm_mc", "backArm_mc"]);
        mc(clip, "penguin_mc").gotoAndStop(1);
        for(const part of PENGUIN_PARTS) {
            mc(clip, `penguin_mc.${part}`).gotoAndStop(1);
        }
    });
}

function noteScripts() {
    for(const key of NOTE_PRESS) {
        addScript(key, 26, (clip) => {
            clip.gotoAndStop("hold");
            clip.play();
        });
    }

    for(const [frame, key] of Object.entries(POPUP_TEXTS)) {
        addScript("3024", Number(frame), (clip) => {
            mc(clip, "resultPopup").text = localeText(key).toUpperCase();
        });
    }

    addScript("3097", 1, (clip) => {
        mc(clip, "tween.message").text = "";
    });
}

function menuScripts() {
    addScript("3101", 1, (clip) => {
        mc(clip, "hitarea").useHandCursor = false;
    });

    // host walk on / off, then the menu the host was told about
    for(const [key, frame] of [["3224", 48], ["3315", 35]]) {
        addScript(key, frame, (clip, game) => engineApi.loadMenu(engineOf(game), clip.parent.vars.nextMenu));
    }

    addScript("3238", 169, (clip) => {
        clip.gotoAndStop("talkFinish");
        clip.play();
    });

    addScript("3287", 61, (clip, game) => engineApi.startSong(engineOf(game)));

    // MENU_HELP_ON_COMPLETE is never set, so this is loadMenu(undefined)
    addScript("3301", 28, (clip, game) => engineApi.loadMenu(engineOf(game), undefined));
    addScript("3314", 24, (clip, game) => engineApi.loadMenu(engineOf(game), 102));

    for(const [key, frames] of Object.entries(MENU_STEPS)) {
        for(const frame of frames) {
            addScript(key, frame, (clip, game) => engineApi.loadMenu(engineOf(game), undefined));
        }
    }
}

// slot offset: 3431 and 3437 start one record on, 3436 two
function recordScript(offset) {
    return (clip, game) => {
        const song = engineOf(game).currentSong;
        mc(clip, "badge").visible = song >= 3;
        let slot = song + offset;
        for(let i = 3; i >= 0; i--) {
            slot = slot % RECORD_COLOURS.length;
            mc(clip, `disk${i + 1}_mc.label_mc`).setRGB(RECORD_COLOURS[slot]);
            slot++;
        }
    };
}

function chooserScripts() {
    addScript("3431", 1, recordScript(1));
    for(let frame = 1; frame <= 12; frame++) {
        addScript("3437", frame, recordScript(1));
        addScript("3436", frame, recordScript(2));
    }

    addScript("3440", 1, (clip, game) => {
        engineApi.setSong(engineOf(game), 1);
        mc(clip, "songLabel").text = localeText("menu_song_item_1");
    });

    // crowd member idle
    addScript("3478", 1, (clip) => clip.gotoAndPlay(Math.floor(Math.random() * 25) + 1));
    addScript("3478", 71, (clip) => {
        if(Math.floor(Math.random() * 10) < 7) {
            clip.gotoAndPlay(1);
        }
    });

    // TODO: posters and member text only have the english frame here
    addScript("2614", 1, (clip) => {
        mc(clip, "partyPoster").gotoAndStop(1);
        mc(clip, "rockPoster").gotoAndStop(1);
    });

    addScript("3429", 1, (clip) => mc(clip, "memberText").gotoAndStop(1));
}

function qualityScripts() {
    const show = (clip, game) => {
        const quality = engineApi.getQualityMode(engineOf(game));
        const labels = { [QUALITY_MEDIUM]: "low", [QUALITY_HIGH]: "high" };
        if(labels[quality] != null) {
            mc(clip, "movie").gotoAndStop(labels[quality]);
        }
    };

    for(const key of ["3521", "3522"]) {
        addScript(key, 1, show);
        addScript(key, 10, show);
    }
}

rootScripts();
penguinScripts();
noteScripts();
menuScripts();
chooserScripts();
qualityScripts();

export function runFrameScript(scene, clip, frame) {
    const def = clip.def;
    if(def.stops != null && def.stops.includes(frame)) {
        clip.stop();
    }

    const script = CLIP_SCRIPTS[clip.key]?.[frame];
    if(script != null) {
        script(clip, scene.gameState);
    }
}

function qualityButton(quality, label) {
    return (button, game) => {
        engineApi.setQualityMode(engineOf(game), quality);
        button.parent.gotoAndStop(label);
    };
}

const BUTTON_SCRIPTS = {
    "3100": (button, game) => engineApi.handleButtonClick(engineOf(game), undefined),
    "3325": (button, game) => engineApi.handleButtonClick(engineOf(game), 5),
    "3354": (button, game) => engineApi.handleButtonClick(engineOf(game), 1),
    "3374": (button, game) => engineApi.handleButtonClick(engineOf(game), 1),
    "3375": (button, game) => engineApi.handleSongSelect(engineOf(game), DIRECTION_RIGHT),
    "3376": (button, game) => engineApi.handleSongSelect(engineOf(game), DIRECTION_LEFT),
    "3517": qualityButton(QUALITY_MEDIUM, "low"),
    "3518": qualityButton(QUALITY_LOW, "low"),
    "3519": qualityButton(QUALITY_HIGH, "high"),
    // closeBtn.onRelease from the AnimationEngine
    "3527": (button, game) => engineApi.destroy(engineOf(game))
};

export function runButtonScript(scene, button) {
    BUTTON_SCRIPTS[button.key]?.(button, scene.gameState);
}

// clips with on(rollOver) / on(rollOut) / on(release) handlers
export const MOUSE_CLIPS = ["3321", "3069"];

export function runClipMouse(scene, clip, event) {
    if(event === "over") {
        clip.gotoAndStop(2);
        return;
    }

    if(event === "out") {
        clip.gotoAndStop(1);
        return;
    }

    // menu items call handleButtonClick with their number
    const idx = Number(String(clip.name).replace("item", ""));
    engineApi.handleButtonClick(engineOf(scene.gameState), idx);
}
