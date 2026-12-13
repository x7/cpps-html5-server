import { stopMusic } from "./aquagrabberHelper.js";
import { CHALLENGE_STAMPS } from "./aquagrabberLevels.js";
import { getLocaleText, gotoAndPlay, gotoAndStop, loadMovie, localizeText, play, random, setText, stop } from "./aquagrabberMovie.js";
import { blowDots, dotTick } from "./aquagrabberSodaSeas.js";
import { kid } from "./aquagrabberWorld.js";

const KRAKEN_WAIT = 300;
const FISH_WAIT = 480;

function up(clip, count) {
    let ret = clip;
    for(let i = 0; i < count && ret != null; i++) {
        ret = ret.parent;
    }

    return ret;
}

function consoleOf(menu) {
    return kid(menu, "art.consoleGeneral.console");
}

function setVisible(clip, visible) {
    if(clip != null) {
        clip.visible = visible;
    }
}

function showTask(console, locked) {
    setVisible(kid(console, "selectedlight"), !locked);
    setVisible(kid(console, "selectedlight_locked"), locked);
    setVisible(kid(console, "smallscreens.task"), !locked);
    setVisible(kid(console, "smallscreens.task_locked"), locked);
}

// challenge picker on the title screen

function setTask(scene, menu) {
    const v = menu.vars;
    const console = consoleOf(menu);
    showTask(console, false);
    v.taskN = 1;
    let idx = 1;
    while(scene.hasStamp(v.tasks[idx])) {
        v.taskN = idx + 1;
        gotoAndStop(kid(console, "lights.light" + idx), "open");
        idx++;
    }

    for(idx = v.taskN + 1; idx < 6; idx++) {
        gotoAndStop(kid(console, "lights.light" + idx), "locked");
    }

    if(scene.hasStamp(v.tasks[5])) {
        v.taskN = 1;
    }

    menu.parent.vars["l" + v.levelNum + "challengeMode"] = v.taskN;
    gotoAndStop(kid(console, "smallscreens.task"), "task" + v.taskN);
    gotoAndStop(kid(console, "smallscreens.task_locked"), "task" + v.taskN);
    gotoAndStop(kid(console, "selectedlight"), v.taskN);
    gotoAndStop(kid(console, "lights.light" + v.taskN), "open");
}

function tasksBefore(scene, v) {
    for(let idx = 1; idx < v.taskN; idx++) {
        if(!scene.hasStamp(v.tasks[idx])) {
            return false;
        }
    }

    return true;
}

function moveTask(scene, menu, step) {
    const v = menu.vars;
    const console = consoleOf(menu);
    v.taskN += step;
    const open = tasksBefore(scene, v);
    if(open) {
        menu.parent.vars["l" + v.levelNum + "challengeMode"] += step;
        gotoAndStop(kid(console, "smallscreens.task"), "task" + v.taskN);
        showTask(console, false);
        gotoAndStop(kid(console, "selectedlight"), v.taskN);
    }

    if(!open) {
        gotoAndStop(kid(console, "smallscreens.task_locked"), "task" + v.taskN);
        showTask(console, true);
        gotoAndStop(kid(console, "selectedlight_locked"), v.taskN);
    }

    updateGraphics(menu);
}

function updateGraphics(menu) {
    const levelNum = menu.vars.levelNum;
    const console = consoleOf(menu);
    gotoAndStop(kid(menu, "art.particles"), levelNum);
    gotoAndStop(kid(console, "playbtn"), levelNum);
    gotoAndStop(kid(console, "smallscreens.map"), levelNum);
    gotoAndStop(kid(console, "smallscreens.task.art"), levelNum);
    gotoAndStop(kid(console, "smallscreens.task_locked.art"), levelNum);
}

const SHIFTED = ["level1btn", "level2btn", "art.consoleGeneral.console.playbtn", "art.consoleGeneral.console.smallscreens.instructionsbtn", "art.consoleGeneral.console.smallscreens.taskupbtn", "art.consoleGeneral.console.smallscreens.taskdownbtn"];

// the instructions just push every button off the screen
function instructions(menu, frame, shift) {
    gotoAndStop(kid(menu, "instructions"), frame);
    for(const path of SHIFTED) {
        const clip = kid(menu, path);
        if(clip != null) {
            clip._y += shift;
        }
    }
}

function chooseLevel(scene, menu, levelNum) {
    const v = menu.vars;
    const art = kid(menu, "art");
    v.tasks = CHALLENGE_STAMPS[levelNum];
    gotoAndStop(kid(art, "level1"), levelNum == 1 ? "highlite" : "normal");
    gotoAndStop(kid(art, "level2"), levelNum == 2 ? "highlite" : "normal");
    gotoAndStop(kid(consoleOf(menu), "headlights"), "level" + levelNum);
    v.levelNum = levelNum;
    menu.parent.vars.levelNum = levelNum;
    setTask(scene, menu);
    updateGraphics(menu);
}

// background bubbles never repeat one of the last four
function floatBubble(menu, side, first) {
    const v = menu.vars;
    const timer = "timeN" + side;
    if(v[timer] < v.maxTime) {
        v[timer]++;
        return;
    }

    v[timer] = 0;
    const pick = random(6) + first;
    const recent = v["recent" + side];
    if(recent.includes(pick)) {
        return;
    }

    recent.unshift(pick);
    recent.length = 4;
    gotoAndPlay(kid(menu, "art.bubble" + pick), "float");
}

function krakenTick(scene, menu, g) {
    const v = menu.vars;
    if(v.krakenWait > 0) {
        v.krakenWait--;
    }

    if(v.krakenWait != 1) {
        return;
    }

    gotoAndStop(kid(menu, "art.kraken"), random(2) + 2);
    if(!g.hasPuffle) {
        return;
    }

    const puffle = kid(menu, "puffle");
    puffle.vars.nervous = true;
    scene.time.delayedCall(11000, () => gotoAndStop(puffle, "animate"));
}

function fishTick(menu) {
    const v = menu.vars;
    if(v.fishOn != true) {
        return;
    }

    if(v.fishWait > 0) {
        v.fishWait--;
        return;
    }

    v.fishWait = FISH_WAIT;
    const fishes = kid(menu, "art.fishes");
    gotoAndStop(fishes, "hide");
    gotoAndStop(fishes, "show");
    for(let i = 0; i < 3; i++) {
        setVisible(kid(fishes, "fish" + (random(6) + 1)), false);
    }
}

function menuTick(scene, menu) {
    floatBubble(menu, "L", 1);
    floatBubble(menu, "R", 6);
    krakenTick(scene, menu, menu.parent.vars);
    fishTick(menu);
}

function titleScreen(scene, menu) {
    const g = menu.parent.vars;
    const v = menu.vars;
    stop(menu);
    stopMusic(scene);
    loadMovie(kid(menu, "art.title"), "title");
    gotoAndStop(kid(menu, "puffle"), g.hasPuffle == true ? "show" : "hide");
    Object.assign(v, {
        levelNum: g.levelNum,
        taskN: 1,
        busyLoading: false,
        timeNL: 0,
        timeNR: 6,
        maxTime: 12,
        recentL: [],
        recentR: [],
        krakenWait: KRAKEN_WAIT,
        fishWait: 120,
        fishOn: true,
        krakenOnRadar: "gone"
    });
    Object.assign(v, {
        setTask: () => setTask(scene, menu),
        taskUp: () => v.taskN < 5 && moveTask(scene, menu, 1),
        taskDown: () => v.taskN > 1 && moveTask(scene, menu, -1),
        instructionsOn: () => instructions(menu, "show", 1000),
        instructionsOff: () => instructions(menu, "hide", -1000),
        chooseClamWaters: () => chooseLevel(scene, menu, 1),
        chooseSodaSeas: () => chooseLevel(scene, menu, 2),
        updateGraphics: () => updateGraphics(menu)
    });
    chooseLevel(scene, menu, v.levelNum == 2 ? 2 : 1);
    kid(menu, "puffle").vars.nervous = false;
    menu.onEnterFrame = () => menuTick(scene, menu);
}

// loading screen with the console lights

function loadingScreen(scene, clip) {
    const menu = clip.parent;
    const v = menu.vars;
    gotoAndStop(kid(clip, "levelbuttons"), v.levelNum);
    gotoAndStop(kid(clip, "loadingConsole"), v.levelNum);
    loadMovie(kid(clip, "levelbuttons.title.movingTitle.titlesplash.title"), "title");
    // a locked (red) challenge falls back to the last open (green) one
    while(!scene.hasStamp(v.tasks[v.taskN - 1]) && v.taskN > 1) {
        v.taskN--;
    }

    menu.parent.vars["l" + v.levelNum + "challengeMode"] = v.taskN;

    const console = kid(clip, "loadingConsole.level.console");
    setVisible(kid(console, "selectedlight_locked"), false);
    setVisible(kid(console, "smallscreens.task_locked"), false);
    gotoAndStop(kid(console, "smallscreens.task"), "task" + v.taskN);
    gotoAndStop(kid(console, "smallscreens.task.art"), v.levelNum);
    gotoAndStop(kid(console, "selectedlight"), v.taskN);
    gotoAndStop(kid(console, "smallscreens.map"), v.levelNum);
    let idx = 1;
    while(scene.hasStamp(v.tasks[idx])) {
        gotoAndStop(kid(console, "lights.light" + idx), "open");
        idx++;
    }

    if(idx < 6) {
        gotoAndStop(kid(console, "lights.light" + idx), "open");
    }

    for(const name of ["title", "level1", "level2"]) {
        setVisible(kid(clip, name), false);
    }
}

// play button, the second frame is the members one

function startPressed(scene, clip) {
    const menu = up(clip, 4);
    const game = up(clip, 5);
    if(menu?.vars.busyLoading !== false) {
        return;
    }

    menu.vars.busyLoading = true;
    const puffle = kid(menu, "puffle");
    puffle.vars.nervous = false;
    if(game.vars.hasPuffle) {
        gotoAndStop(puffle, "animate");
    }

    game.vars["loadLevel" + menu.vars.levelNum]?.();
    gotoAndStop(up(clip, 3), "loading");
}

function playButton(scene, field, button) {
    return (clip) => {
        localizeText(kid(clip, field), getLocaleText("interface_startgame_content"), "center");
        const target = kid(clip, button);
        if(target != null) {
            target.onRelease = () => startPressed(scene, clip);
        }

        stop(clip);
    };
}

function taskButtons(clip) {
    const menu = up(clip, 3);
    const press = (name) => () => {
        if(menu?.vars.busyLoading === false) {
            menu.vars[name]();
        }
    };
    const down = kid(clip, "smallscreens.taskdownbtn") ?? kid(clip, "taskdownbtn");
    const upBtn = kid(clip, "smallscreens.taskupbtn") ?? kid(clip, "taskupbtn");
    if(down != null) {
        down.onRelease = press("taskDown");
    }

    if(upBtn != null) {
        upBtn.onRelease = press("taskUp");
    }
}

function instructionsButton(clip) {
    localizeText(kid(clip, "labelFinish"), getLocaleText("interface_instructions_content"));
    const menu = up(clip, 5);
    const button = kid(clip, "instructionsbtn");
    if(button == null) {
        return;
    }

    button.onRelease = () => {
        if(menu?.vars.busyLoading === false) {
            menu.vars.instructionsOn();
        }
    };
}

const INSTRUCTION_TEXT = {
    net_content: "instructions_net_content",
    air_content: "instructions_air_content",
    move_content: "instructions_move_content",
    claw_content: "instructions_claw_content",
    net_txt: "instructions_net",
    air_txt: "instructions_air",
    move_txt: "instructions_move",
    claw_txt: "instructions_claw"
};

function instructionsText(clip) {
    for(const [name, id] of Object.entries(INSTRUCTION_TEXT)) {
        localizeText(kid(clip, name), getLocaleText(id));
    }

    if(clip.movie.root.vars.l2s6 == true) {
        gotoAndStop(kid(clip, "pic3.item"), "mullet");
    }
}

function levelName(id) {
    return (clip) => setText(kid(clip, "labelFinish"), getLocaleText(id));
}

// little kraken blip on the radar screen
function radarBlip(spot, light) {
    return (clip) => {
        if(up(clip, 5)?.vars.krakenOnRadar == spot) {
            gotoAndStop(kid(clip, light), "show");
        }
    };
}

const RADAR = {
    1: ["middle", "bleepM"],
    7: ["right", "bleepR"],
    12: ["farRight", "bleepRfar"],
    36: ["farLeft", "bleepLfar"],
    41: ["left", "bleepL"],
    46: ["middle", "bleepM"],
    52: ["right", "bleepR"],
    56: ["farRight", "bleepRfar"],
    80: ["farLeft", "bleepLfar"],
    85: ["left", "bleepL"]
};

function loadingDots(clip) {
    stop(clip);
    const v = clip.vars;
    Object.assign(v, { hideBubbles: false, dotN: 1, blowOutward: true });
    const levelNum = clip.parent.parent.vars.levelNum;
    if(levelNum == 1) {
        v.wind = 2;
        clip._x -= 100;
    }

    if(levelNum == 2) {
        v.wind = -2;
        clip._x += 100;
    }

    clip.onEnterFrame = () => blowDots(clip, 6, -5, v.wind, "dotloading");
}

function randomStart(range, first) {
    return (clip) => {
        if(clip.vars.firstPlay == 1) {
            gotoAndPlay(clip, random(range) + 2);
            return;
        }

        if(first != null) {
            gotoAndPlay(clip, random(first) + 2);
        }
    };
}

function blink(clip) {
    clip.vars.doubleBlink = random(3) + 1;
    gotoAndPlay(clip, random(50) + 1);
}

function blinkEnd(clip) {
    if(clip.vars.doubleBlink == 1) {
        gotoAndStop(clip, "doubleBlink");
        play(clip);
        clip.vars.doubleBlink = 0;
        return;
    }

    gotoAndStop(clip, "gap");
    play(clip);
}

export function MENU_FRAMES(scene) {
    const radar = Object.fromEntries(Object.entries(RADAR).map(([frame, [spot, light]]) => [`T357:${frame}`, radarBlip(spot, light)]));

    return {
        ...radar,
        "titlescreens:1": (clip) => titleScreen(scene, clip),
        "T596:2": (clip) => loadingScreen(scene, clip),
        "T577:1": playButton(scene, "labelFinish", "startButton"),
        "T577:2": playButton(scene, "labelFinish2", "memberStartButton"),
        "T578:1": taskButtons,
        "T383:1": instructionsButton,
        "T722:1": instructionsText,
        "T155:1": levelName("map_levelName_one"),
        "T159:1": levelName("map_levelName_one"),
        "T168:1": levelName("map_levelName_two"),
        "T173:1": levelName("map_levelName_two"),
        "T583:1": loadingDots,
        "T5:1": (clip) => {
            stop(clip);
            clip.vars.addedMotionX = 0;
            clip.onEnterFrame = () => dotTick(clip, true);
        },
        "T14:2": randomStart(48, 24),
        "T204:2": randomStart(30),
        "TI30:2": randomStart(30),
        "T611:1": blink,
        "T611:99": blinkEnd,
        "T631:33": (clip) => {
            if(!clip.parent.vars.nervous) {
                gotoAndStop(clip, "swim");
                play(clip);
            }
        }
    };
}

function menuButton(name) {
    return (clip) => {
        const menu = clip.parent;
        if(menu.vars.busyLoading == false) {
            menu.vars[name]();
        }
    };
}

export const MENU_BUTTONS = {
    Tb635: { release: menuButton("chooseClamWaters") },
    Tb636: { release: menuButton("chooseSodaSeas") },
    Tb727: { release: (clip) => clip.parent.parent.vars.instructionsOff?.() }
};
