import { stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText, localizeText, random } from "../movie/moviePlayer.js";
import { blowDots, dotTick } from "./aquagrabberCreatures.js";
import { TASK_STAMPS } from "./aquagrabberHelper.js";

const CONSOLE = "art.consoleGeneral.console";
const KRAKEN_WAIT = 300;
const FISH_WAIT = 480;

function up(clip, count) {
    let result = clip;
    for(let i = 0; i < count && result != null; i++) {
        result = result.parent;
    }

    return result;
}

function consoleOf(menu) {
    return menu.child(CONSOLE);
}

function setVisible(clip, visible) {
    if(clip != null) {
        clip.visible = visible;
    }
}

function showTask(console, locked) {
    setVisible(console.child("selectedlight"), !locked);
    setVisible(console.child("selectedlight_locked"), locked);
    setVisible(console.child("smallscreens.task"), !locked);
    setVisible(console.child("smallscreens.task_locked"), locked);
}

function setTask(scene, menu) {
    const vars = menu.vars;
    const console = consoleOf(menu);
    showTask(console, false);
    vars.taskN = 1;
    let index = 1;
    while(scene.hasStamp(vars.tasks[index - 1])) {
        vars.taskN = index + 1;
        console?.child("lights.light" + index).gotoAndStop("open");
        index++;
    }

    for(index = vars.taskN + 1; index < 6; index++) {
        console.child("lights.light" + index).gotoAndStop("locked");
    }

    if(scene.hasStamp(vars.tasks[4])) {
        vars.taskN = 1;
    }

    menu.parent.vars["l" + vars.levelNum + "challengeMode"] = vars.taskN;
    console.child("smallscreens.task").gotoAndStop("task" + vars.taskN);
    console.child("smallscreens.task_locked").gotoAndStop("task" + vars.taskN);
    console.child("selectedlight").gotoAndStop(vars.taskN);
    console.child("lights.light" + vars.taskN).gotoAndStop("open");
}

function tasksBefore(scene, vars) {
    for(let index = 1; index < vars.taskN; index++) {
        if(!scene.hasStamp(vars.tasks[index - 1])) {
            return false;
        }
    }

    return true;
}

function moveTask(scene, menu, step) {
    const vars = menu.vars;
    const console = consoleOf(menu);
    vars.taskN += step;
    const open = tasksBefore(scene, vars);
    if(open) {
        menu.parent.vars["l" + vars.levelNum + "challengeMode"] += step;
        console.child("smallscreens.task").gotoAndStop("task" + vars.taskN);
        showTask(console, false);
        console.child("selectedlight").gotoAndStop(vars.taskN);
    }

    if(!open) {
        console.child("smallscreens.task_locked").gotoAndStop("task" + vars.taskN);
        showTask(console, true);
        console.child("selectedlight_locked").gotoAndStop(vars.taskN);
    }

    updateGraphics(menu);
}

function updateGraphics(menu) {
    const levelNumber = menu.vars.levelNum;
    const console = consoleOf(menu);
    menu.child("art.particles").gotoAndStop(levelNumber);
    console.child("playbtn").gotoAndStop(levelNumber);
    console.child("smallscreens.map").gotoAndStop(levelNumber);
    console.child("smallscreens.task.art").gotoAndStop(levelNumber);
    console.child("smallscreens.task_locked.art").gotoAndStop(levelNumber);
}

const MENU_BUTTON_PATHS = [
    "level1btn",
    "level2btn",
    `${CONSOLE}.playbtn`,
    `${CONSOLE}.smallscreens.instructionsbtn`,
    `${CONSOLE}.smallscreens.taskupbtn`,
    `${CONSOLE}.smallscreens.taskdownbtn`
];

function instructions(menu, frame, shift) {
    menu.child("instructions").gotoAndStop(frame);
    for(const path of MENU_BUTTON_PATHS) {
        const clip = menu.child(path);
        if(clip != null) {
            clip.y += shift;
        }
    }
}

function chooseLevel(scene, menu, levelNumber) {
    const vars = menu.vars;
    const art = menu.child("art");
    vars.tasks = TASK_STAMPS[levelNumber];
    art.child("level1").gotoAndStop(levelNumber == 1 ? "highlite" : "normal");
    art.child("level2").gotoAndStop(levelNumber == 2 ? "highlite" : "normal");
    consoleOf(menu).child("headlights").gotoAndStop("level" + levelNumber);
    vars.levelNum = levelNumber;
    menu.parent.vars.levelNum = levelNumber;
    setTask(scene, menu);
    updateGraphics(menu);
}

function floatBubble(menu, side, first) {
    const vars = menu.vars;
    const timer = "timeN" + side;
    if(vars[timer] < vars.maxTime) {
        vars[timer]++;
        return;
    }

    vars[timer] = 0;
    const pick = random(6) + first;
    const recent = vars["recent" + side];
    if(recent.includes(pick)) {
        return;
    }

    recent.unshift(pick);
    recent.length = 4;
    menu.child("art.bubble" + pick)?.gotoAndPlay("float");
}

function krakenTick(scene, menu, game) {
    const vars = menu.vars;
    if(vars.krakenWait > 0) {
        vars.krakenWait--;
    }

    if(vars.krakenWait != 1) {
        return;
    }

    menu.child("art.kraken").gotoAndStop(random(2) + 2);
    if(!game.hasPuffle) {
        return;
    }

    const puffle = menu.child("puffle");
    puffle.vars.nervous = true;
    scene.time.delayedCall(11000, () => puffle.gotoAndStop("animate"));
}

function fishTick(menu) {
    const vars = menu.vars;
    if(vars.fishOn != true) {
        return;
    }

    if(vars.fishWait > 0) {
        vars.fishWait--;
        return;
    }

    vars.fishWait = FISH_WAIT;
    const fishes = menu.child("art.fishes");
    fishes.gotoAndStop("hide");
    fishes.gotoAndStop("show");
    for(let i = 0; i < 3; i++) {
        setVisible(fishes.child("fish" + (random(6) + 1)), false);
    }
}

function menuTick(scene, menu) {
    floatBubble(menu, "L", 1);
    floatBubble(menu, "R", 6);
    krakenTick(scene, menu, menu.parent.vars);
    fishTick(menu);
}

function titleScreen(scene, menu) {
    const game = menu.parent.vars;
    const vars = menu.vars;
    menu.stop();
    stopMusic(scene);
    menu.child("art.title").load("title");
    menu.child("puffle").gotoAndStop(game.hasPuffle == true ? "show" : "hide");
    Object.assign(vars, {
        levelNum: game.levelNum,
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
    Object.assign(vars, {
        setTask: () => setTask(scene, menu),
        taskUp: () => vars.taskN < 5 && moveTask(scene, menu, 1),
        taskDown: () => vars.taskN > 1 && moveTask(scene, menu, -1),
        instructionsOn: () => instructions(menu, "show", 1000),
        instructionsOff: () => instructions(menu, "hide", -1000),
        chooseClamWaters: () => chooseLevel(scene, menu, 1),
        chooseSodaSeas: () => chooseLevel(scene, menu, 2),
        updateGraphics: () => updateGraphics(menu)
    });
    chooseLevel(scene, menu, vars.levelNum == 2 ? 2 : 1);
    menu.child("puffle").vars.nervous = false;
    menu.onEnterFrame = () => menuTick(scene, menu);
}

function loadingScreen(scene, clip) {
    const menu = clip.parent;
    const vars = menu.vars;
    clip.child("levelbuttons")?.gotoAndStop(vars.levelNum);
    clip.child("loadingConsole")?.gotoAndStop(vars.levelNum);
    clip.child("levelbuttons.title.movingTitle.titlesplash.title")?.load("title");
    while(!scene.hasStamp(vars.tasks[vars.taskN - 1]) && vars.taskN > 1) {
        vars.taskN--;
    }

    menu.parent.vars["l" + vars.levelNum + "challengeMode"] = vars.taskN;

    const console = clip.child("loadingConsole.level.console");
    setVisible(console.child("selectedlight_locked"), false);
    setVisible(console.child("smallscreens.task_locked"), false);
    console.child("smallscreens.task").gotoAndStop("task" + vars.taskN);
    console.child("smallscreens.task.art").gotoAndStop(vars.levelNum);
    console.child("selectedlight").gotoAndStop(vars.taskN);
    console.child("smallscreens.map").gotoAndStop(vars.levelNum);
    let index = 1;
    while(scene.hasStamp(vars.tasks[index - 1])) {
        console?.child("lights.light" + index).gotoAndStop("open");
        index++;
    }

    if(index < 6) {
        console.child("lights.light" + index).gotoAndStop("open");
    }

    for(const name of ["title", "level1", "level2"]) {
        setVisible(clip.child(name), false);
    }
}

function startPressed(scene, clip) {
    const menu = up(clip, 4);
    const game = up(clip, 5);
    if(menu?.vars.busyLoading !== false) {
        return;
    }

    menu.vars.busyLoading = true;
    const puffle = menu.child("puffle");
    puffle.vars.nervous = false;
    if(game.vars.hasPuffle) {
        puffle.gotoAndStop("animate");
    }

    game.vars["loadLevel" + menu.vars.levelNum]?.();
    up(clip, 3).gotoAndStop("loading");
}

function playButton(scene, field, button) {
    return (clip) => {
        localizeText(clip.child(field), getLocaleText("interface_startgame_content"), "center");
        const target = clip.child(button);
        if(target != null) {
            target.onRelease = () => startPressed(scene, clip);
        }

        clip.stop();
    };
}

function taskButtons(clip) {
    const menu = up(clip, 3);
    const press = (name) => () => {
        if(menu?.vars.busyLoading === false) {
            menu.vars[name]();
        }
    };
    const down = clip.child("smallscreens.taskdownbtn") ?? clip.child("taskdownbtn");
    const upButton = clip.child("smallscreens.taskupbtn") ?? clip.child("taskupbtn");
    if(down != null) {
        down.onRelease = press("taskDown");
    }

    if(upButton != null) {
        upButton.onRelease = press("taskUp");
    }
}

function instructionsButton(clip) {
    localizeText(clip.child("labelFinish"), getLocaleText("interface_instructions_content"));
    const menu = up(clip, 5);
    const button = clip.child("instructionsbtn");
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
        localizeText(clip.child(name), getLocaleText(id));
    }

    if(clip.movie.root.vars.l2s6 == true) {
        clip.child("pic3.item")?.gotoAndStop("mullet");
    }
}

function levelName(id) {
    return (clip) => clip.child("labelFinish").setText(getLocaleText(id));
}

function showKrakenOnRadar(spot, light) {
    return (clip) => {
        if(up(clip, 5)?.vars.krakenOnRadar == spot) {
            clip.child(light).gotoAndStop("show");
        }
    };
}

function loadingDots(clip) {
    clip.stop();
    const vars = clip.vars;
    Object.assign(vars, { hideBubbles: false, dotN: 1, blowOutward: true });
    const levelNumber = clip.parent.parent.vars.levelNum;
    if(levelNumber == 1) {
        vars.wind = 2;
        clip.x -= 100;
    }

    if(levelNumber == 2) {
        vars.wind = -2;
        clip.x += 100;
    }

    clip.onEnterFrame = () => blowDots(clip, 6, -5, vars.wind, "dotloading");
}

function randomStart(range, first) {
    return (clip) => {
        if(clip.vars.firstPlay == 1) {
            clip.gotoAndPlay(random(range) + 2);
            return;
        }

        if(first != null) {
            clip.gotoAndPlay(random(first) + 2);
        }
    };
}

function blink(clip) {
    clip.vars.doubleBlink = random(3) + 1;
    clip.gotoAndPlay(random(50) + 1);
}

function blinkEnd(clip) {
    if(clip.vars.doubleBlink == 1) {
        clip.gotoAndStop("doubleBlink");
        clip.play();
        clip.vars.doubleBlink = 0;
        return;
    }

    clip.gotoAndStop("gap");
    clip.play();
}

export function MENU_FRAMES(scene) {
    const krakenInMiddle = showKrakenOnRadar("middle", "bleepM");
    const krakenOnRight = showKrakenOnRadar("right", "bleepR");
    const krakenFarRight = showKrakenOnRadar("farRight", "bleepRfar");
    const krakenOnLeft = showKrakenOnRadar("left", "bleepL");
    const krakenFarLeft = showKrakenOnRadar("farLeft", "bleepLfar");

    return {
        "radar:1": krakenInMiddle,
        "radar:7": krakenOnRight,
        "radar:12": krakenFarRight,
        "radar:36": krakenFarLeft,
        "radar:41": krakenOnLeft,
        "radar:46": krakenInMiddle,
        "radar:52": krakenOnRight,
        "radar:56": krakenFarRight,
        "radar:80": krakenFarLeft,
        "radar:85": krakenOnLeft,
        "titlescreens:1": (clip) => titleScreen(scene, clip),
        "titleArt:2": (clip) => loadingScreen(scene, clip),
        "playButton:1": playButton(scene, "labelFinish", "startButton"),
        "playButton:2": playButton(scene, "labelFinish2", "memberStartButton"),
        "titleConsole:1": taskButtons,
        "instructionsButton:1": instructionsButton,
        "instructions:1": instructionsText,
        "levelOneLabel:1": levelName("map_levelName_one"),
        "levelTwoLabel:1": levelName("map_levelName_two"),
        "loadingText:1": loadingDots,
        "titleDot:1": (clip) => {
            clip.stop();
            clip.vars.addedMotionX = 0;
            clip.onEnterFrame = () => dotTick(clip, true);
        },
        "titleParticles:2": randomStart(48, 24),
        "titlePuffle:2": randomStart(30),
        "introPuffle:2": randomStart(30),
        "puffleEyes:1": blink,
        "puffleEyes:99": blinkEnd,
        "swimmingPuffle:33": (clip) => {
            if(!clip.parent.vars.nervous) {
                clip.gotoAndStop("swim");
                clip.play();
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
    chooseClamWaters: { release: menuButton("chooseClamWaters") },
    chooseSodaSeas: { release: menuButton("chooseSodaSeas") },
    closeInstructions: { release: (clip) => clip.parent.parent.vars.instructionsOff?.() }
};
