import { uiData } from "./pufflerescueData.js";
import { createSound, groupKey, loadGroups, startMusicById, stopAllSounds } from "./pufflerescueHelper.js";
import { createPartScripts } from "./pufflerescueParts.js";
import { moveBy, named, placeAt, resetTint, scaleTo } from "./pufflerescueClips.js";
import {
    attachMovie,
    createEmptyMovieClip,
    createMovie,
    createMovieView,
    getDepth,
    getLocaleText,
    getTextWidth,
    getX,
    getY,
    gotoAndPlay,
    gotoAndStop,
    listGroups,
    loadMovie,
    random,
    releaseGroup,
    removeMovieClip,
    renderMovie,
    runQueue,
    setAlpha,
    setColorTransform,
    setRotation,
    setText,
    setX,
    setXScale,
    setY,
    stop,
    swapDepths,
    tickMovie
} from "./pufflerescueMovie.js";

const INTROS = { snow: "iceIntro", temple: "caveIntro", volcanoe: "underwaterIntro" };
const MUSIC = { iceIntro: 119, caveIntro: 120, underwaterIntro: 121 };
const STYLES = { snow: "skier", temple: "indy", volcanoe: "jet" };
const INTRO_BACKDROPS = { snow: "#309ad3" };

// moves
const MOVES = [
    { code: 38, dx: 0, dy: -1, name: "up", homeCheck: true, bumpStill: false, landStill: true, indyRiding: false },
    { code: 40, dx: 0, dy: 1, name: "down", homeCheck: false, bumpStill: false, landStill: false, indyRiding: false },
    { code: 37, dx: -1, dy: 0, name: "left", homeCheck: false, bumpStill: true, landStill: true, indyRiding: true, scale: -100 },
    { code: 39, dx: 1, dy: 0, name: "right", homeCheck: false, bumpStill: true, landStill: true, indyRiding: true, scale: 100 }
];

const SKY_CONDITIONS = {
    1: (g) => g.coinballoononeDone === false,
    2: (g) => g.coinballoononeDone === true && g.coinballoontwoDone === false,
    3: (g) => g.coinballoontwoDone === true && g.coinballoonthreeDone === false
};

const TEMPLE_BAGS = {
    goal3: [["one", 12, 25], ["two", 12, 9], ["three", 2, 21]],
    goal2: [["one", 3, 25], ["two", 3, 9]],
    rest: [["one", 3, 9]]
};

const LIGHTUP_BALLOONS = [[225, 225], [625, 325], [1025, 375]];

export function resetGameState(scene) {
    scene.gameState = {
        keyListeners: [],
        stamps: [],
        windowShown: false,
        gameAlreadyEnded: false
    };
}

export function startMovie(scene, parent) {
    const engine = createEngine(scene);
    const parts = createPartScripts(scene, engine);
    const scripts = {
        frames: Object.assign(createFrameScripts(scene, engine), parts.frames),
        clipEvents: createClipEvents(scene, engine),
        buttons: createButtonActions(scene, engine),
        ops: {},
        playSound: (name) => {
            createSound(scene, name).start();
        }
    };

    scene.engine = engine;
    const movie = createMovie(scene, scripts, scene.gameState);
    movie.view = createMovieView(scene, parent);

    return movie;
}

export function tick(scene) {
    tickMovie(scene.movie);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}

export function keyDown(scene) {
    for(const listener of scene.gameState.keyListeners) {
        listener();
    }
}

// atlas groups

function releaseGroups(scene, keep) {
    for(const group of listGroups()) {
        if(keep.includes(group) || !scene.textures.exists(groupKey(group))) {
            continue;
        }

        releaseGroup(scene.movie, group);
    }
}

export function releaseAllGroups(scene) {
    releaseGroups(scene, []);
}

function loadTheme(scene, theme, done) {
    const groups = uiData.themeGroups[theme] ?? [];
    loadGroups(scene, groups, () => {
        releaseGroups(scene, uiData.commonGroups.concat(groups));
        done();
    });
}

export function loadMissing(scene) {
    const view = scene.movie.view;
    if(view.missing.size === 0 || scene.waiting) {
        return;
    }

    const groups = [...view.missing];
    releaseGroups(scene, uiData.commonGroups.concat([...view.used], groups));
    scene.waiting = true;
    loadGroups(scene, groups, () => {
        scene.waiting = false;
        render(scene);
    });
}

// clip helpers

function rootClip(scene) {
    return scene.movie.root;
}

function holder(scene) {
    return named(rootClip(scene), "gameplayHolder");
}

function playerClip(scene) {
    return named(holder(scene), "player");
}

function tileAt(scene, col, row) {
    return named(holder(scene), `environment.tiles.t_${col}_${row}`);
}

function isDown(scene, code) {
    return scene.keys[code].isDown;
}

function sendStamp(scene, id) {
    // TODO: stamps are only collected here, nothing saves them yet
    scene.gameState.stamps.push(id);
}

// shell

function showWindow(scene, coins) {
    const g = scene.gameState;
    if(g.windowShown) {
        return;
    }

    g.windowShown = true;
    scene.sendGameOver(coins);
}

function handleEndGame(scene) {
    scene.gameState.gameAlreadyEnded = true;
}

// engine

function createEngine(scene) {
    const g = () => scene.gameState;

    return {
        findAngle: (fromX, fromY, toX, toY) => findAngle(g(), fromX, fromY, toX, toY),
        findDistance: (fromX, fromY, toX, toY) => findDistance(g(), fromX, fromY, toX, toY),
        findMotionFromAngle: (angle, strength) => findMotionFromAngle(g(), angle, strength),
        scaleText: (target, maxWidth) => scaleText(g(), target, maxWidth),
        updateColor: (target, skipTint) => updateColor(target, skipTint),
        getInfo: (offsetX, offsetY, name) => getInfo(scene, offsetX, offsetY, name),
        achievementUnlocked: (name, posX, posY) => achievementUnlocked(scene, name, posX, posY),
        buildNextLevel: () => buildNextLevel(scene),
        dieReset: () => dieReset(scene),
        forceLeft: () => forceSide(scene, -1),
        forceRight: () => forceSide(scene, 1),
        showPoints: (x, y) => showPoints(scene, x, y),
        showGlow: () => showGlow(scene),
        showSaved: () => showSaved(scene),
        centerOnTile: () => snapToTile(scene),
        waterCheck: () => waterCheck(scene),
        root: () => rootClip(scene),
        holder: () => holder(scene),
        player: () => playerClip(scene),
        tileAt: (col, row) => tileAt(scene, col, row),
        isRoot: (clip) => clip != null && clip === rootClip(scene),
        sendStamp: (id) => sendStamp(scene, id)
    };
}

// math

function findAngle(g, fromX, fromY, toX, toY) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    g.Angle = Math.round(angle / Math.PI * 180);
}

function findDistance(g, fromX, fromY, toX, toY) {
    const x = Math.round(toX - fromX);
    const y = Math.round(toY - fromY);
    g.Distance = Math.round(Math.sqrt(x * x + y * y));
}

function findMotionFromAngle(g, angle, strength) {
    g.pushX = Math.cos(angle * 0.017453292519943295) * strength;
    g.pushY = Math.sin(angle * 0.017453292519943295) * strength;
}

function scaleText(g, target, maxWidth) {
    const width = getTextWidth(target);
    if(width > maxWidth) {
        g.restrictScale = 100 * (maxWidth / width);
        return;
    }

    g.restrictScale = 100;
}

function trackMoves(g) {
    if(g.levelDone === false) {
        g.movesMade++;
    }
}

// root timeline

function createFrameScripts(scene, engine) {
    const wrap = (handler) => (clip) => handler(scene, clip);
    const intro = (clip) => {
        stop(clip);
        startMusicById(scene, MUSIC[clip.sprite]);
    };
    const dropPopup = (clip) => {
        removeMovieClip(named(clip.parent?.parent, "popup"));
    };

    return {
        "root:1": wrap(menuFrame),
        "root:3": wrap(introFrame),
        "root:6": wrap(gameplayFrame),
        "iceIntro:1": intro,
        "caveIntro:1": intro,
        "underwaterIntro:1": intro,
        "I106:1": (clip) => introLabel(scene, clip),
        "C112:1": (clip) => introLabel(scene, clip),
        "U114:1": (clip) => introLabel(scene, clip),
        "I149:1": dropPopup,
        "C172:1": dropPopup,
        "U168:1": dropPopup,
        "830:1": wrap(climateSelectionFrame),
        "768:1": wrap(seaButtonFrame),
        "767:2": (clip) => {
            stop(clip);
            localeLabel(scene, clip, 4, "play_txt", "play_txt", 70);
        },
        "770:2": (clip) => {
            stop(clip);
            localeLabel(scene, clip, 3, "instructions_txt", "instructions_txt", 87);
        },
        "793:1": (clip) => localeLabel(scene, clip, 4, "instructions_txt", "instructions_txt", 150),
        "801:1": (clip) => localeLabel(scene, clip, 4, "back_txt", "back_txt", 40),
        "587:1": (clip) => {
            const text = getLocaleText("goodJob_txt", false).replace("%0", scene.gameState.myPlayerNickname);
            fitLabel(scene, clip, 4, "goodJob_txt", text, 340);
        },
        "589:1": (clip) => localeLabel(scene, clip, 4, "pressAnyKey_txt", "pressAnyKey_txt", 340),
        "598:1": (clip) => localeLabel(scene, clip, 4, "getCoins_txt", "enter_txt", 80),
        "616:1": (clip) => localeLabel(scene, clip, 4, "gameOver_txt", "secretEntrance_txt", 340),
        "645:1": (clip) => {
            const id = scene.gameState.totalPuffles > 0 ? "getCoins_txt" : "exit_txt";
            localeLabel(scene, clip, 4, "getCoins_txt", id, 80);
        },
        "647:1": (clip) => localeLabel(scene, clip, 4, "gameOver_txt", rescueRating(scene.gameState.totalPuffles), 340),
        "590:1": wrap(stageCompleteInfo),
        "617:1": (clip) => {
            gameOverInfo(scene, clip);
            gotoAndStop(named(clip, "coinart"), scene.gameState.coinsEarned + 1);
        },
        "648:1": wrap(gameOverInfo),
        "650:1": (clip) => {
            const g = scene.gameState;
            g.coinsEarned = Math.round(g.scoreN / 10);
            handleEndGame(scene);
        },
        "593:24": wrap(stageCompleteFrame),
        "2241:1": wrap(hudFrame),
        "528:1": (clip) => {
            const checked = { true: "on", false: "off" };
            const state = checked[scene.gameState.showAchievements];
            if(state != null) {
                gotoAndStop(named(clip, "checkbox"), state);
            }
        },
        "638:1": () => stopAllSounds(scene),
        "639:1": () => stopAllSounds(scene),
        "640:1": () => stopAllSounds(scene),
        "638:242": wrap(introPopupDone),
        "639:242": wrap(introPopupDone),
        "640:242": wrap(introPopupDone)
    };
}

function menuFrame(scene, clip) {
    const g = scene.gameState;
    stop(clip);
    stopAllSounds(scene);
    setBackdrop(scene);
    g.myPlayerNickname = scene.getPlayerName();
    const hud = createEmptyMovieClip(clip, "hud", 100);
    attachMovie(hud, "popup_climateSelection", "popup", 100);
    g.initialSetup = false;
}

function introFrame(scene, clip) {
    const g = scene.gameState;
    const hud = named(clip, "hud");
    const popupIntro = createEmptyMovieClip(hud, "popupIntro", 101);
    const media = INTROS[g.theme];
    setBackdrop(scene, INTRO_BACKDROPS[g.theme]);
    if(media != null) {
        loadTheme(scene, g.theme, () => {
            loadMovie(popupIntro, media);
            runQueue(scene.movie);
        });
    }

    const skip = attachMovie(hud, "btnskip", "btnskip", 102);
    placeAt(skip, 740, 460);
}

function setBackdrop(scene, color) {
    scene.cameras.main.setBackgroundColor(color ?? uiData.background);
}

function introPopupDone(scene, clip) {
    stopAllSounds(scene);
    gotoAndStop(clip.parent?.parent, "gameplay");
}

function introLabel(scene, clip) {
    stop(clip);
    localeLabel(scene, clip, 6, "instructions_txt", "instructions_txt", 87);
}

function localeLabel(scene, clip, depth, field, textId, maxWidth) {
    fitLabel(scene, clip, depth, field, getLocaleText(textId, false), maxWidth);
}

// labels
function fitLabel(scene, clip, depth, field, text, maxWidth) {
    const label = named(clip, field);
    setText(label, text);
    let host = clip;
    for(let i = 0; i < depth; i++) {
        host = host?.parent;
    }

    if(host !== rootClip(scene)) {
        return;
    }

    scaleText(scene.gameState, label, maxWidth);
    scaleTo(clip, scene.gameState.restrictScale);
}

function rescueRating(total) {
    if(total > 29) {
        return "epicRescue_txt";
    }

    if(total > 14) {
        return "amazingRescue_txt";
    }

    if(total > 0) {
        return "greatRescue_txt";
    }

    return "niceTry_txt";
}

function stageCompleteInfo(scene, clip) {
    const g = scene.gameState;
    stop(clip);
    gotoAndStop(named(clip, "borderart"), g.playerStyle);
    gotoAndStop(named(clip, "puffles"), g.playerStyle);
    gotoAndStop(named(clip, "puffles.art"), g.pufflesSaved);
}

function gameOverInfo(scene, clip) {
    const g = scene.gameState;
    setText(named(clip, "displayScore"), String(g.scoreN));
    setText(named(clip, "points_txt"), getLocaleText("points_txt", false));
    gotoAndStop(named(clip, "borderart"), g.playerStyle);
    gotoAndStop(named(clip, "puffles"), g.playerStyle);
    gotoAndStop(named(clip, "puffles.art"), g.totalPuffles + 1);
}

function stageCompleteFrame(scene, clip) {
    stop(clip);
    clip.vars.done = false;
    scene.gameState.keyListeners.push(() => {
        clip.vars.done = true;
    });
    clip.onEnterFrame = () => {
        if(clip.vars.done !== true) {
            return;
        }

        buildNextLevel(scene);
        removeMovieClip(clip);
    };
}

function hudFrame(scene, clip) {
    setText(named(clip, "level_txt"), getLocaleText("level_txt", false));
    setText(named(clip, "points_txt"), getLocaleText("points_txt", false));
    stop(clip);
    gotoAndStop(named(clip, "borderart4"), scene.gameState.playerStyle);
}

// climate selection menu

function climateSelectionFrame(scene, clip) {
    const vars = clip.vars;
    const buttons = named(clip, "btnsholder");
    const logo = named(clip, "logoHolder");
    const instructionText = named(clip, "instructiontxt");
    clip.onEnterFrame = () => menuDrips(clip);
    loadMovie(logo, "logo");
    stop(clip);
    vars.instructionsUp = false;
    vars.timeN = 30;
    for(const name of ["play1", "play2", "play3"]) {
        const play = named(buttons, name);
        buttons.vars[`${name}GroundX`] = getX(play);
        buttons.vars[`${name}GroundY`] = getY(play);
        buttons.vars[`${name}Down`] = false;
    }

    buttons.vars.instructiontxtGroundX = getX(instructionText);
    buttons.vars.instructiontxtGroundY = getY(instructionText);
    buttons.vars.instructiontxtDown = false;
    vars.logoGroundX = getX(logo);
    vars.logoGroundY = getY(logo);
    scaleTo(logo, 36);
}

function menuDrips(clip) {
    const vars = clip.vars;
    if(vars.timeN <= 0) {
        vars.timeN = 100;
        drip(clip);

        return;
    }

    vars.timeN--;
    if((vars.timeN === 80 || vars.timeN === 50) && random(2) === 0) {
        drip(clip);
    }
}

function drip(clip) {
    gotoAndPlay(named(clip, `drip${random(6) + 1}`), "playsound");
}

function seaButtonFrame(scene, clip) {
    const vars = clip.vars;
    const play3 = () => named(clip, "play3");
    const over = () => {
        setY(play3(), vars.play3GroundY - 5);
        setX(play3(), vars.play3GroundX - 2);
    };
    const out = () => {
        setY(play3(), vars.play3GroundY);
        setX(play3(), vars.play3GroundX);
    };

    stop(clip);
    vars.isMember = false;
    const sea = named(clip, "sea");
    if(sea == null) {
        return;
    }

    // TODO: the members check is skipped, everyone gets the volcano
    sea.onRelease = () => {
        chooseTheme(scene, "volcanoe");
        over();
        vars.play3Down = false;
    };
    sea.onPress = () => {
        out();
        vars.play3Down = true;
    };
    sea.onRollOver = over;
    sea.onRollOut = out;
}

function chooseTheme(scene, theme) {
    scene.gameState.theme = theme;
    gotoAndStop(rootClip(scene), "intro");
}

// level setup

function variantMatches(g, when) {
    const checks = {
        goal3: () => g.puffleSavedGoal > 2,
        goal2: () => g.puffleSavedGoal > 1,
        keypin: () => g.hasKeyPin === true,
        rest: () => true
    };

    return checks[when]();
}

function defineLevelMap(scene) {
    const g = scene.gameState;
    const levels = uiData.levels[g.theme]?.[g.levelN];
    if(levels == null) {
        return;
    }

    if(g.theme === "volcanoe") {
        g.zoomBottombit = false;
        g.zoomParts = g.levelN === 3;
    }

    const variant = levels.find((entry) => variantMatches(g, entry.when));
    if(g.theme === "volcanoe" && g.levelN === 1 && variant.when === "rest") {
        g.zoomBottombit = true;
        g.zoomParts = true;
    }

    g.levelMap = variant.levelMap.map((row) => row.slice());
    g.partsMap = variant.partsMap.map((row) => row.slice());
    g.partsMap2 = variant.partsMap2.map((row) => row.slice());
    g.homeX = variant.homeX;
    g.homeY = variant.homeY;
    levelExtras(scene, `${g.theme}${g.levelN}`, variant.when);
}

function levelExtras(scene, level, when) {
    const g = scene.gameState;
    const balloons = named(holder(scene), "aboveHolder.balloonHolder");
    if(level === "snow1") {
        g.tilesCrackedN = 0;
        return;
    }

    if(level === "snow2" && when === "goal3" && g.secretpuzzle1Done === true && g.secretpuzzle2Done === false) {
        g.levelMap[4][5] = 21;
        placeAt(attachMovie(balloons, "secretkeyballoon", "secretkeyballoon", 1), 275, 700);

        return;
    }

    if(level === "snow3" && when === "goal3" && g.secretpuzzle2Done === true && g.secretpuzzle3Done === false) {
        g.secretlightupballoonsON = 0;
        for(let i = 0; i < LIGHTUP_BALLOONS.length; i++) {
            const balloon = attachMovie(balloons, "secretlightupballoon", `secretlightupballoon${i + 1}`, i + 1);
            placeAt(balloon, LIGHTUP_BALLOONS[i][0], LIGHTUP_BALLOONS[i][1]);
        }

        return;
    }

    if(level === "temple2") {
        placeCoinBags(g, TEMPLE_BAGS[when]);
    }
}

function placeCoinBags(g, bags) {
    for(const [name, row, col] of bags) {
        if(g[`runforgold${name}Done`] !== false) {
            continue;
        }

        g.partsMap[row][col] = 27;
        g[`coinbag${name}X`] = g.tileSize * col;
        g[`coinbag${name}Y`] = g.tileSize * row;
    }
}

function fadeCam(scene) {
    attachMovie(named(rootClip(scene), "fader"), "fadebox", "fadebox", 1);
}

function generateSnow(scene) {
    const sky = named(rootClip(scene), "sky");
    const width = 760;
    const height = 480;
    let idx = 0;
    while(idx < 292) {
        idx++;
        const flake = attachMovie(sky, "snowflake", `snowflake${idx}`, idx);
        placeAt(flake, random(width) + 1, random(height) + 1);
        Object.assign(flake.vars, {
            motionX: 0,
            motionY: 0,
            spreadX: width,
            spreadY: height,
            targetX: random(width) + 1,
            targetY: random(height) + 1
        });
        idx++;
    }
}

function resetCam(scene) {
    const gameplay = holder(scene);
    const player = playerClip(scene);
    placeAt(gameplay, 380 - getX(player), 240 - getY(player));
}

function attachRow(parent, exportName, value, col, row, depth, tileSize, scaled) {
    const clip = attachMovie(parent, exportName, `t_${col}_${row}`, depth);
    placeAt(clip, col * tileSize, row * tileSize);
    if(scaled) {
        scaleTo(clip, 101);
    }

    gotoAndStop(clip, value);
    clip.vars.thread = depth % 2 === 0 ? "odd" : "even";

    return clip;
}

function buildEnvironment(scene) {
    const g = scene.gameState;
    const gameplay = holder(scene);
    g.columnes = g.levelMap[0].length;
    g.rows = g.levelMap.length;
    const environment = createEmptyMovieClip(gameplay, "environment", 1);
    createEmptyMovieClip(environment, "bottombit", 1);
    const tiles = createEmptyMovieClip(environment, "tiles", 2);
    const parts = createEmptyMovieClip(environment, "parts", 3);
    const buoys = createEmptyMovieClip(environment, "buoys", 4);
    createEmptyMovieClip(environment, "particles", 5);
    const upper = createEmptyMovieClip(gameplay, "environmentUpper", 3);
    createEmptyMovieClip(upper, "tiles", 1);
    const upperParts = createEmptyMovieClip(upper, "parts", 2);

    let depth = 0;
    for(let col = 0; col < g.columnes; col++) {
        for(let row = 0; row < g.rows; row++) {
            depth++;
            const tile = attachRow(tiles, `tile${g.theme}`, g.levelMap[row][col], col, row, depth, g.tileSize, true);
            Object.assign(tile.vars, { occupied: false, occupieLine: false, idN: depth });
        }
    }

    g.partN = 0;
    placeParts(scene, g.partsMap, parts, false);
    g.partN = 0;
    const second = g.theme === "snow" && g.levelN === 3 ? buoys : upperParts;
    placeParts(scene, g.partsMap2, second, true);
}

function placeParts(scene, map, parent, scaled) {
    const g = scene.gameState;
    for(let col = 0; col < g.columnes; col++) {
        for(let row = 0; row < g.rows; row++) {
            const value = map[row]?.[col];
            if(!(value > 0)) {
                continue;
            }

            g.partN++;
            attachRow(parent, `parts${g.theme}`, value, col, row, g.partN, g.tileSize, scaled);
        }
    }
}

function resetPlayer(scene) {
    const g = scene.gameState;
    g.carryN = 0;
    g.checkPointX = g.homeX;
    g.checkPointY = g.homeY;
    const player = attachMovie(holder(scene), "player", "player", 2);
    gotoAndStop(player, g.playerStyle);
    placeAt(player, g.checkPointX * g.tileSize, g.checkPointY * g.tileSize);
    g.playerReady = true;
    g.playerRiding = false;
    g.playerTarget = undefined;
    g.playerTargetOffsetX = 0;
    g.playerTargetOffsety = 0;
    g.platformPause = false;
    if(g.playerStyle === "indy") {
        g.launchpadActive = false;
    }

    if(g.playerStyle === "jet") {
        g.hasFlew = false;
    }
}

function tileIndex(g, value, offset) {
    return Math.floor((value + g.tileSize / 2) / g.tileSize + offset);
}

function getInfo(scene, offsetX, offsetY, name) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const col = tileIndex(g, getX(player), offsetX);
    const row = tileIndex(g, getY(player), offsetY);
    g.gotVar = tileAt(scene, col, row)?.vars[name];
}

function showSaved(scene) {
    const g = scene.gameState;
    const display = named(rootClip(scene), "hud.hud_display");
    gotoAndStop(named(display, "puffles.puffles"), g.pufflesSaved + 1);
    for(let i = 1; i <= 3; i++) {
        gotoAndStop(named(display, `puffles.puffles.puffle${i}`), g.theme);
    }
}

function refreshHud(scene) {
    const g = scene.gameState;
    const display = named(rootClip(scene), "hud.hud_display");
    gotoAndStop(named(display, "lives"), g.lives + 1);
    showSaved(scene);
    gotoAndStop(named(display, "puffles.holders"), g.puffleSavedGoal + 1);
}

function buildNextLevel(scene) {
    const g = scene.gameState;
    g[`platformSpeedOnLevelStart${g.levelN}`] = g[`platformSpeed${g.levelN}`];
    if(g.lives < 5) {
        g.lives++;
        if(g.lives === 5 && g.almostLost === true) {
            achievementUnlocked(scene, "madcomeback", 0, 0);
        }
    }

    if(g.theme === "volcanoe" && g.lives >= 5) {
        const endurance = { 9: "endurance1", 19: "endurance2", 29: "endurance3" };
        if(endurance[g.stageN] != null) {
            achievementUnlocked(scene, endurance[g.stageN], 0, 0);
        }
    }

    g.levelN++;
    if(g.levelN > g.totalLevels) {
        g.levelN = 1;
    }

    g.stageN++;
    if(g.theme === "volcanoe") {
        speedRun(scene);
    }

    if(g.theme === "snow") {
        minimalist(scene);
    }

    const gameplay = holder(scene);
    placeAt(gameplay, 0, 0);
    g.camMotionX = 0;
    g.camMotionY = 0;
    g.levelDone = false;
    g.pufflesSaved = 0;
    g.puffleSavedGoal = g[`puffleSavedGoal${g.levelN}`];
    createEmptyMovieClip(named(gameplay, "aboveHolder"), "balloonHolder", 1);
    createEmptyMovieClip(gameplay, "particles", 10);
    defineLevelMap(scene);
    buildEnvironment(scene);
    if(g.theme === "snow") {
        generateSnow(scene);
    }

    resetPlayer(scene);
    resetCam(scene);
    fadeCam(scene);
    refreshHud(scene);
    addSkyAchievements(scene);
}

function speedRun(scene) {
    const g = scene.gameState;
    if(g.secondsN <= 30) {
        g.fastRuns++;
        const runs = { 5: "speedDemon1", 10: "speedDemon2", 20: "speedDemon3" };
        if(runs[g.fastRuns] != null) {
            achievementUnlocked(scene, runs[g.fastRuns], 0, 0);
        }
    }

    g.frameTimerN = 0;
    g.secondsN = 0;
}

function minimalist(scene) {
    const g = scene.gameState;
    const limits = { 4: [70, "minimalist1"], 7: [160, "minimalist2"], 10: [270, "minimalist3"] };
    const limit = limits[g.stageN];
    if(limit != null && g.movesMade <= limit[0]) {
        achievementUnlocked(scene, limit[1], 0, 0);
    }
}

function addSkyAchievements(scene) {
    const g = scene.gameState;
    if(g.theme !== "volcanoe" || g.stageN < 7) {
        return;
    }

    const check = SKY_CONDITIONS[g.levelN];
    if(check == null || !check(g)) {
        return;
    }

    g.zoomParts = true;
    const parts = named(holder(scene), "environment.parts");
    const balloons = named(holder(scene), "aboveHolder.balloonHolder");
    let depth = 2000;
    for(const item of uiData.skyBalloons[g.levelN]) {
        const balloon = attachMovie(parts, item.export, `${item.export}${depth}`, depth);
        placeAt(balloon, item.x, item.y);
        scaleTo(balloon, 100);
        const twin = attachMovie(balloons, `${item.export}twin`, `twin${depth}`, depth);
        placeAt(twin, getX(balloon), getY(balloon));
        scaleTo(twin, 100);
        if(balloon != null) {
            balloon.vars.twin = twin;
            Object.assign(balloon.vars, item.vars);
        }

        if(item.facing != null) {
            balloon.vars.facingD = item.facing;
            gotoAndStop(named(balloon, "art.art"), item.facing);
        }

        depth++;
    }
}

function dieReset(scene) {
    const g = scene.gameState;
    const hud = named(rootClip(scene), "hud");
    if(g.lives <= 0) {
        placeAt(attachMovie(hud, "popup_gameover", "popup", 10), 380, 240);
        return;
    }

    g.lives--;
    if(g.lives === 0) {
        g.almostLost = true;
    }

    gotoAndStop(named(hud, "hud_display.lives"), g.lives + 1);
    const player = playerClip(scene);
    gotoAndStop(player, g.playerStyle);
    gotoAndStop(named(player, "art"), "still");
    g.playerDirection = "up";
    placeAt(player, g.checkPointX * g.tileSize, g.checkPointY * g.tileSize);
    setAlpha(player, 100);
    g.playerReady = true;
    g.playerRiding = false;
    g.playerTargetOffsetX = 0;
    g.playerTargetOffsety = 0;
    g.platformPause = false;
    showGlow(scene);
    if(g.playerStyle === "jet") {
        g.hasFlew = false;
        g.playerMotionZ = 0;
        g.playerPosZ = 100;
        scaleTo(named(player, "art"), g.playerPosZ);
    }
}

function showGlow(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const glow = attachMovie(named(holder(scene), "particles"), "glow", "glow", 1);
    placeAt(glow, getX(player) + g.tileSize / 2, getY(player) + g.tileSize / 2);
}

function showPoints(scene, x, y) {
    const player = playerClip(scene);
    const poof = attachMovie(named(holder(scene), "particles"), "popup_pts", "poof", 2);
    placeAt(poof, x ?? getX(player) + 25, y ?? getY(player) + 25);
}

// colour

function easeLight(light, goal, limit) {
    if(light > goal) {
        for(let threshold = Math.min(limit, 80); threshold >= 10; threshold -= 10) {
            if(light - threshold > goal) {
                return light - (threshold / 10 + 1);
            }
        }

        return light - 1 > goal ? light - 1 : goal;
    }

    for(let threshold = limit; threshold >= 10; threshold -= 10) {
        if(light + threshold < goal) {
            return light + (threshold / 10 + 1);
        }
    }

    return light + 1 < goal ? light + 1 : goal;
}

function stepChannel(vars, name) {
    const goal = vars[`${name}G`];
    if(vars[name] > goal) {
        vars[name]--;
        return true;
    }

    if(vars[name] < goal) {
        vars[name]++;
        return true;
    }

    return false;
}

function updateColor(target, skipTint) {
    if(target == null) {
        return;
    }

    const vars = target.vars;
    let changed = false;
    if(vars.tintLight > vars.tintLightG || vars.tintLight < vars.tintLightG) {
        const next = easeLight(vars.tintLight, vars.tintLightG, 190);
        changed = next !== vars.tintLightG;
        vars.tintLight = next;
    }

    for(const channel of ["tintRed", "tintGreen", "tintBlue"]) {
        if(stepChannel(vars, channel)) {
            changed = true;
        }
    }

    if(skipTint !== true) {
        const light = Number.isFinite(vars.tintLight) ? vars.tintLight : 0;
        setColorTransform(target, {
            ra: vars.tintRed ?? 100,
            rb: light,
            ga: vars.tintGreen ?? 100,
            gb: light,
            ba: vars.tintBlue ?? 100,
            bb: light
        });
    }

    if(changed === false) {
        vars.tinting = false;
    }
}

// achievements

function achievementUnlocked(scene, name, posX, posY) {
    const g = scene.gameState;
    const info = uiData.achievements[name];
    if(g.achievementMode !== true || info == null) {
        return;
    }

    if(info.theme != null && g.theme !== info.theme) {
        return;
    }

    if(g[info.flag] !== false) {
        return;
    }

    if(info.badge) {
        const badge = attachMovie(named(holder(scene), "aboveHolder"), "secretbadge", "secretbadge", 100);
        placeAt(badge, posX, posY);
    }

    if(info.points > 0) {
        g.scoreN += info.points;
        g.pts = `+ ${info.points}`;
        showPoints(scene);
    }

    g[info.flag] = true;
    g.achievementdescrip = info.text;
    if(info.stamp != null) {
        sendStamp(scene, info.stamp);
    }

    if(name === "lightupballoons") {
        for(let i = 1; i <= 3; i++) {
            gotoAndStop(named(holder(scene), `aboveHolder.balloonHolder.secretlightupballoon${i}`), "shrinkaway");
        }
    }
}

// moving onto tiles

function snapToTile(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    setX(player, tileIndex(g, getX(player), 0) * g.tileSize);
    setY(player, tileIndex(g, getY(player), 0) * g.tileSize);
    g.playerTargetOffsetX = 0;
    g.playerTargetOffsety = 0;
}

function enterGround(scene, move) {
    const g = scene.gameState;
    if(g.launchpadActive === true) {
        return;
    }

    const player = playerClip(scene);
    const art = named(player, "art");
    g.playerReady = false;
    moveBy(player, move.dx * g.tileSize, move.dy * g.tileSize);
    trackMoves(g);
    if(g.playerStyle === "jet") {
        g.hasFlew = true;
    }

    if(move.dx !== 1 || g.playerRiding === false) {
        snapToTile(scene);
    }

    if(move.scale != null) {
        setXScale(art, move.scale);
    }

    g.playerDirection = move.name;
    gotoAndStop(art, "still");
    gotoAndStop(art, "land");
    g.playerRiding = false;
    getInfo(scene, 0, 0, "unstable");
    if(g.gotVar === true) {
        gotoAndStop(named(currentTile(scene), "art"), "crack");
    }

    getInfo(scene, 0, 0, "checkpoint");
    if(g.gotVar === true) {
        landOnCheckpoint(scene);
    }

    currentTile(scene)?.vars.onEnterTile?.();
}

function currentTile(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);

    return tileAt(scene, tileIndex(g, getX(player), 0), tileIndex(g, getY(player), 0));
}

function landOnCheckpoint(scene) {
    const g = scene.gameState;
    if(g.playerStyle === "jet" && !(g.playerPosZ < 110)) {
        return;
    }

    setCheckpoint(scene);
    if(g.playerStyle === "jet") {
        g.hasFlew = false;
    }
}

function setCheckpoint(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    g.checkPointX = Math.floor(getX(player) / g.tileSize);
    g.checkPointY = Math.floor(getY(player) / g.tileSize);
    showGlow(scene);
}

function fallInWater(scene, art) {
    const g = scene.gameState;
    gotoAndStop(art, "still");
    gotoAndStop(art, "fallwater");
    g.platformPause = true;
    g.playerRiding = false;
}

function waterCheck(scene) {
    const g = scene.gameState;
    getInfo(scene, 0, 0, "behaves");
    if(g.gotVar !== "water") {
        return;
    }

    getInfo(scene, 0, 0, "occupied");
    if(g.gotVar !== true) {
        g.playerReady = false;
        snapToTile(scene);
        fallInWater(scene, named(playerClip(scene), "art"));
    }
}

function checkpointCheck(scene) {
    const g = scene.gameState;
    getInfo(scene, 0, 0, "checkpoint");
    if(g.gotVar !== true || !(g.playerPosZ < 110)) {
        return;
    }

    setCheckpoint(scene);
    getInfo(scene, 0, 0, "finishpoint");
    if(g.gotVar === true) {
        currentTile(scene)?.vars.onEnterTile?.();
    }

    g.hasFlew = false;
}

// gameplay frame

function gameplayFrame(scene, clip) {
    const g = scene.gameState;
    setBackdrop(scene);
    clip.onEnterFrame = () => mainLoop(scene);
    stop(clip);
    g.hasKeyPin = scene.hasItem(7016);
    if(random(20) === random(20)) {
        g.hasKeyPin = false;
    }

    g.achievementMode = true;
    g.qacheatsMode = false;
    g.showAchievements = false;
    if(g.initialSetup !== true) {
        firstSetup(scene, clip);
    }

    g.frameN = 0;
}

function firstSetup(scene, clip) {
    const g = scene.gameState;
    removeMovieClip(named(clip, "hud.btnskip"));
    for(const info of Object.values(uiData.achievements)) {
        g[info.flag] = false;
    }

    g.totalLevels = 3;
    for(let i = 1; i <= 9; i++) {
        g[`platformSpeed${i}`] = 2;
        g[`platformSpeedOnLevelStart${i}`] = 2;
        g[`puffleSavedGoal${i}`] = 1;
    }

    Object.assign(g, {
        platformPause: false,
        lives: 3,
        levelN: 1,
        stageN: 1,
        pufflesSaved: 0,
        camMotionX: 0,
        camMotionY: 0,
        scoreN: 0,
        scoreD: 0,
        pufflePoints: 0,
        coinsEarned: 0,
        playerDirection: "up",
        threadN: 1,
        thread2N: 1,
        levelDone: false,
        totalPuffles: 0,
        movesMade: 0,
        secondsN: 0,
        frameTimerN: 0,
        fastRuns: 0
    });
    g.puffleSavedGoal = g[`puffleSavedGoal${g.levelN}`];
    defineLevelMap(scene);
    const gameplay = createEmptyMovieClip(clip, "gameplayHolder", 2);
    const bg = attachMovie(clip, "bg", "bg", 1);
    gotoAndStop(bg, g.theme);
    resetTint(gameplay, 0);
    resetTint(bg, 0);

    const hud = named(clip, "hud");
    const display = attachMovie(hud, "hud_display", "hud_display", 1);
    gotoAndStop(named(display, "lives"), g.lives + 1);
    gotoAndStop(named(display, "puffles.holders"), g.puffleSavedGoal + 1);
    createEmptyMovieClip(gameplay, "particles", 10);
    const above = createEmptyMovieClip(gameplay, "aboveHolder", 20);
    createEmptyMovieClip(above, "balloonHolder", 1);
    createEmptyMovieClip(clip, "sky", 50);
    createEmptyMovieClip(clip, "fader", 90);
    g.tileSize = 50;
    buildEnvironment(scene);
    g.playerStyle = STYLES[g.theme];
    themeSetup(scene);
    resetPlayer(scene);
    resetCam(scene);
    fadeCam(scene);
    g.initialSetup = true;
}

function themeSetup(scene) {
    const g = scene.gameState;
    if(g.theme === "snow") {
        generateSnow(scene);
        return;
    }

    if(g.theme === "temple") {
        Object.assign(g, { flashLightN: -2, snowballN: 100, launchpadActive: false, batN: 0 });
        return;
    }

    if(g.theme === "volcanoe") {
        Object.assign(g, {
            smokeN: 100,
            emitterLX: 0,
            emitterLY: 0,
            emitterRX: 0,
            emitterRY: 0,
            playerMotionZ: 0,
            playerPosZ: 100,
            camZoomX: g.homeX * g.tileSize + 25,
            camZoomY: g.homeY * g.tileSize + 25,
            playerAbove: false,
            hasFlew: false,
            balloonList: []
        });
        g.camZoomZ = 200 - g.playerPosZ;
    }
}

function mainLoop(scene) {
    const g = scene.gameState;
    if(g.levelDone === false) {
        g.frameN++;
        g.thread = g.frameN % 2 === 0 ? "odd" : "even";
        g.frameTimerN++;
        g.secondsN = Math.round(g.frameTimerN / 24);
    }

    g.threadN++;
    if(g.threadN > 2) {
        g.threadN = 1;
    }

    g.thread2N++;
    if(g.thread2N > 5) {
        g.thread2N = 1;
    }

    if(g.playerReady === true) {
        readInput(scene);
    }

    if(g.playerRiding === true) {
        followTarget(scene);
    }

    moveCamera(scene);
    if(holder(scene).vars.tinting === true) {
        updateColor(holder(scene));
    }

    const bg = named(rootClip(scene), "bg");
    if(bg?.vars.tinting === true) {
        updateColor(bg);
    }

    countScore(g);
    if(g.theme === "temple") {
        g.flashLightN = g.flashLightN > -1 ? g.flashLightN - 0.002 : -1;
        return;
    }

    if(g.theme === "volcanoe") {
        volcanoFrame(scene);
    }
}

function readInput(scene) {
    const g = scene.gameState;
    for(const move of MOVES) {
        if(isDown(scene, move.code)) {
            tryMove(scene, move);
            return;
        }
    }

    if(g.thread2N !== 5) {
        return;
    }

    waterCheck(scene);
    if(g.playerStyle === "jet" && g.hasFlew === true) {
        checkpointCheck(scene);
    }
}

function tryMove(scene, move) {
    const g = scene.gameState;
    const player = playerClip(scene);
    getInfo(scene, move.dx, move.dy, "behaves");
    if(g.playerStyle === "jet" && g.gotVar == null) {
        const away = getX(player) !== g.homeX * 50 || getY(player) !== g.homeY * 50;
        if(!move.homeCheck || away) {
            g.gotVar = "ground";
        }
    }

    if(g.gotVar === "ground") {
        enterGround(scene, move);
        return;
    }

    if(g.gotVar === "water") {
        enterWater(scene, move);
        return;
    }

    if(g.playerStyle === "jet") {
        jetBlocked(scene, move);
        return;
    }

    blocked(scene, move);
}

function jetBlocked(scene, move) {
    const g = scene.gameState;
    if(g.gotVar === "wall" && g.playerPosZ >= 110) {
        enterGround(scene, move);
        return;
    }

    const art = named(playerClip(scene), "art");
    g.playerReady = false;
    if(move.scale != null) {
        setXScale(art, move.scale);
    }

    g.playerDirection = move.name;
    if(move.bumpStill) {
        gotoAndStop(art, "still");
    }

    gotoAndStop(art, "land");
    gotoAndPlay(named(art, "art"), "bump");
}

function blocked(scene, move) {
    const g = scene.gameState;
    const art = named(playerClip(scene), "art");
    g.playerReady = false;
    if(move.scale != null) {
        setXScale(art, move.scale);
    }

    g.playerDirection = move.name;
    if(move.landStill) {
        gotoAndStop(art, "still");
    }

    gotoAndStop(art, "land");
    if(g.playerStyle !== "indy" || (move.indyRiding && g.playerRiding !== false)) {
        return;
    }

    getInfo(scene, 0, 0, "behaves");
    if(g.gotVar === "water") {
        gotoAndStop(art, "fallwater");
    }
}

function enterWater(scene, move) {
    const g = scene.gameState;
    getInfo(scene, move.dx, move.dy, "occupied");
    if(move.dx !== 0 && g.playerRiding === true && g.playerTarget?.vars.solidFloater === false) {
        g.gotVar = false;
    }

    if(g.gotVar === false) {
        jumpIntoWater(scene, move);
        return;
    }

    if(move.dx === 0) {
        hopVertical(scene, move);
        return;
    }

    hopHorizontal(scene, move);
}

function jumpIntoWater(scene, move) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const art = named(player, "art");
    if(move.dx === 0 && g.playerRiding === true && sideStep(scene, move)) {
        return;
    }

    g.playerReady = false;
    moveBy(player, move.dx * g.tileSize, move.dy * g.tileSize);
    trackMoves(g);
    if(move.dx === 0 || (g.playerStyle !== "skier" && g.playerStyle !== "indy")) {
        snapToTile(scene);
    }

    if(move.scale != null) {
        setXScale(art, move.scale);
    }

    g.playerDirection = move.name;
    fallInWater(scene, art);
}

function sideStep(scene, move) {
    const g = scene.gameState;
    getInfo(scene, -1, move.dy, "behaves");
    const left = g.gotVar === "ground";
    getInfo(scene, 1, move.dy, "behaves");
    const right = g.gotVar === "ground";
    if(left === right) {
        return false;
    }

    moveBy(playerClip(scene), left ? -g.tileSize : g.tileSize, 0);
    enterGround(scene, move);

    return true;
}

function pickNearerFloe(scene, offsetX, offsetY) {
    const g = scene.gameState;
    const player = playerClip(scene);
    getInfo(scene, offsetX, offsetY, "occupieLine");
    if(g.gotVar !== true) {
        return;
    }

    findDistance(g, getX(player), getY(player), getX(g.playerTarget), getY(g.playerTarget));
    const current = g.Distance;
    getInfo(scene, offsetX, offsetY, "nextoccupee");
    findDistance(g, getX(player), getY(player), getX(g.gotVar), getY(g.gotVar));
    if(g.Distance < current) {
        g.playerTarget = g.gotVar;
    }
}

function stepAlong(scene, dx, dy) {
    const g = scene.gameState;
    const player = playerClip(scene);
    moveBy(player, dx * g.tileSize, dy * g.tileSize);
    g.playerTargetOffsetX = getX(player) - getX(g.playerTarget);
    g.playerTargetOffsety = getY(player) - getY(g.playerTarget);
}

function boardFloe(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    placeAt(player, getX(g.playerTarget), getY(g.playerTarget));
    trackMoves(g);
    g.playerTargetOffsetX = 0;
    g.playerTargetOffsetY = 0;
    g.playerRiding = true;
}

function hopVertical(scene, move) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const art = named(player, "art");
    getInfo(scene, 0, move.dy, "occupee");
    let anim = "land";
    const oldMotion = g.playerTarget?.vars.motionX;
    g.playerTarget = g.gotVar;
    const sameFloe = g.playerRiding === true && oldMotion === g.playerTarget?.vars.motionX;
    if(sameFloe) {
        stepAlong(scene, 0, move.dy);
        trackMoves(g);
    }

    if(!sameFloe) {
        pickNearerFloe(scene, 0, move.dy);
        anim = landingTiming(scene, move);
        boardFloe(scene);
    }

    g.playerReady = false;
    g.playerDirection = move.name;
    gotoAndStop(art, "still");
    gotoAndStop(art, anim);
    gotoAndStop(named(g.tileBalanced, "art"), "show");
    g.tileBalanced = undefined;
}

function landingTiming(scene, move) {
    const g = scene.gameState;
    const target = g.playerTarget;
    const leftward = target?.vars.motionX < 0;
    getInfo(scene, leftward ? 1 : -1, move.dy, "occupee");
    if(g.gotVar !== target && g.gotVar != null) {
        return "land";
    }

    const gap = getX(playerClip(scene)) - getX(target);
    if(target?.vars.solidFloater === true) {
        return "land";
    }

    const names = leftward ? ["landlate", "landearly"] : ["landearly", "landlate"];
    if(gap > 35) {
        return names[0];
    }

    if(gap < -35) {
        return names[1];
    }

    return "land";
}

function hopHorizontal(scene, move) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const art = named(player, "art");
    getInfo(scene, move.dx, 0, "occupee");
    const oldMotion = g.playerTarget?.vars.motionY;
    g.playerTarget = g.gotVar;
    const sameFloe = g.playerRiding === true && oldMotion === g.playerTarget?.vars.motionY;
    if(sameFloe) {
        stepAlong(scene, move.dx, 0);
        trackMoves(g);
    }

    if(!sameFloe) {
        pickNearerFloe(scene, move.dx, 0);
        boardFloe(scene);
    }

    g.playerReady = false;
    setXScale(art, move.scale);
    g.playerDirection = move.name;
    gotoAndStop(art, "still");
    gotoAndStop(art, "land");
}

function followTarget(scene) {
    const g = scene.gameState;
    if(!Number.isFinite(g.playerTargetOffsetX)) {
        g.playerTargetOffsetX = 0;
    }

    if(!Number.isFinite(g.playerTargetOffsetY)) {
        g.playerTargetOffsetY = 0;
    }

    const player = playerClip(scene);
    setX(player, getX(g.playerTarget) + g.playerTargetOffsetX);
    setY(player, getY(g.playerTarget) + g.playerTargetOffsetY);
}

function moveCamera(scene) {
    const g = scene.gameState;
    const gameplay = holder(scene);
    const player = playerClip(scene);
    const goalX = 380 - getX(player);
    const goalY = 240 - getY(player);
    findDistance(g, getX(gameplay), getY(gameplay), goalX, goalY);
    if(g.Distance > 10) {
        findAngle(g, getX(gameplay), getY(gameplay), goalX, goalY);
        findMotionFromAngle(g, g.Angle, g.Distance / 40);
        g.camMotionX += g.pushX;
        g.camMotionY += g.pushY;
    }

    g.camMotionX *= 0.7;
    g.camMotionY *= 0.7;
    moveBy(gameplay, g.camMotionX, g.camMotionY);
    if(g.theme === "volcanoe") {
        return;
    }

    setX(gameplay, clampAxis(getX(gameplay), 0, g.levelMap[0].length * g.tileSize, 760));
    setY(gameplay, clampAxis(getY(gameplay), 50, g.levelMap.length * g.tileSize, 480));
}

function clampAxis(value, top, size, view) {
    if(value > top) {
        return top;
    }

    if(value - view < -size) {
        return -size + view;
    }

    return value;
}

function countScore(g) {
    if(!(g.scoreD < g.scoreN)) {
        return;
    }

    const steps = [[200, 50], [100, 10], [50, 6], [40, 5], [30, 4], [20, 3], [10, 2]];
    for(const [gap, step] of steps) {
        if(g.scoreD < g.scoreN - gap) {
            g.scoreD += step;
            return;
        }
    }

    g.scoreD++;
}

// volcano jet pack

function volcanoFrame(scene) {
    const g = scene.gameState;
    const smokeHolder = emitSmoke(scene);
    driftSmoke(g, named(smokeHolder, `smoke${g.smokeN}`));
    applyGravity(scene);
    g.playerMotionZ *= 0.98;
    g.playerPosZ += g.playerMotionZ;
    const player = playerClip(scene);
    if(g.playerPosZ < 20) {
        g.playerPosZ = 100;
        g.playerMotionZ = 0;
        g.playerReady = false;
        g.playerDirection = "up";
        fallInWater(scene, named(player, "art"));
    }

    if(g.playerPosZ > 140) {
        g.playerPosZ = 140;
        g.playerMotionZ = 0;
    }

    scaleTo(player, g.playerPosZ);
    layerPlayer(scene);
    zoomCamera(scene);
}

function emitSmoke(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const penguin = named(player, "art.art.penguin");
    if(!Number.isFinite(getX(named(penguin, "art.emitterL"))) || !(g.playerPosZ > 40)) {
        return null;
    }

    g.smokeN--;
    if(g.smokeN < 20) {
        g.smokeN = 100;
    }

    const smokeHolder = named(holder(scene), g.playerAbove === true ? "particles" : "environment.particles");
    if(g.threadN !== 1) {
        return smokeHolder;
    }

    const smoke = attachMovie(smokeHolder, "smoke", `smoke${g.smokeN}`, g.smokeN);
    const chain = [player, named(player, "art"), named(player, "art.art"), penguin, named(penguin, "art"), named(penguin, "art.emitter")];
    g.emitterLX = chain.reduce((sum, clip) => sum + getX(clip), 0);
    g.emitterLY = chain.reduce((sum, clip) => sum + getY(clip), 0);
    placeAt(smoke, g.emitterLX, g.emitterLY);
    scaleTo(smoke, g.playerPosZ);

    return smokeHolder;
}

function driftSmoke(g, smoke) {
    if(smoke == null) {
        return;
    }

    const speed = g.playerPosZ / 50;
    const wobble = () => (random(10) - 4) / 10;
    const motions = {
        left: () => [speed, wobble()],
        right: () => [-speed, wobble()],
        up: () => [wobble(), speed],
        down: () => [wobble(), -speed]
    };
    const motion = motions[g.playerDirection];
    if(motion == null) {
        return;
    }

    [smoke.vars.motionX, smoke.vars.motionY] = motion();
}

function applyGravity(scene) {
    const g = scene.gameState;
    getInfo(scene, 0, 0, "gravity");
    const gravity = g.gotVar ?? "down";
    const sink = () => {
        g.playerMotionZ -= 0.01 + 0.01 * g.carryN;
    };
    const floor = (level) => {
        if(g.playerPosZ < level) {
            g.playerMotionZ = 0;
            g.playerPosZ = level;

            return;
        }

        g.playerMotionZ -= 0.04;
    };
    const rules = {
        down: sink,
        up: () => {
            if(g.playerPosZ < 100) {
                g.playerMotionZ = 0;
                g.playerPosZ = 100;
            }

            g.playerMotionZ += 0.4;
            gotoAndStop(named(playerClip(scene), "art.art.penguin.art.art"), "neo");
        },
        weakup: () => {
            if(g.playerPosZ < 100) {
                g.playerPosZ += (100 - g.playerPosZ) / 10;
            }

            sink();
        },
        still: () => floor(100),
        cloudwall: () => floor(115)
    };

    rules[gravity]?.();
}

function layerPlayer(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const upper = named(holder(scene), "environmentUpper");
    const above = g.playerPosZ >= 110;
    if(g.playerAbove === above) {
        return;
    }

    g.playerAbove = above;
    const below = getDepth(player) < getDepth(upper);
    if(below === above) {
        swapDepths(player, upper);
    }
}

function easeZoom(g, name) {
    const value = g[name];
    const goal = g[`${name}Goal`];
    if(value + 1 < goal) {
        g[name] += (goal - value) / 6;
        return true;
    }

    if(value - 1 > goal) {
        g[name] -= (value - goal) / 6;
        return true;
    }

    return false;
}

function zoomCamera(scene) {
    const g = scene.gameState;
    const player = playerClip(scene);
    g.camZoomXGoal = getX(player) + 25;
    g.camZoomYGoal = getY(player) + 25;
    g.camZoomZGoal = 200 - g.playerPosZ + 20;
    const movedX = easeZoom(g, "camZoomX");
    const movedY = easeZoom(g, "camZoomY");
    const movedZ = easeZoom(g, "camZoomZ");
    if(!movedX && !movedY && !movedZ) {
        return;
    }

    const gameplay = holder(scene);
    const environment = named(gameplay, "environment");
    const upper = named(gameplay, "environmentUpper");
    const above = named(gameplay, "aboveHolder");
    for(const clip of [environment, upper, above]) {
        placeAt(clip, g.camZoomX, g.camZoomY);
        scaleTo(clip, g.camZoomZ);
    }

    const inner = [named(environment, "tiles"), named(environment, "particles"), named(upper, "parts"), named(above, "balloonHolder")];
    if(g.zoomParts === true) {
        inner.push(named(environment, "parts"));
    }

    if(g.zoomBottombit === true) {
        inner.push(named(environment, "bottombit"));
    }

    for(const clip of inner) {
        placeAt(clip, -g.camZoomX, -g.camZoomY);
    }
}

// forced pushes

function forceSide(scene, side) {
    const g = scene.gameState;
    const player = playerClip(scene);
    const stops = side < 0 ? [4, 9] : [4, 12];
    const row = tileIndex(g, getY(player), 0);
    let col = tileIndex(g, getX(player), -2 * side);
    let found = stops.includes(g.partsMap2[row]?.[col]);
    if(!found) {
        col = tileIndex(g, getX(player), -side);
        found = stops.includes(g.partsMap2[row]?.[col]);
    }

    if(!found) {
        return;
    }

    gotoAndStop(named(holder(scene), `environmentUpper.parts.t_${col}_${row}.art`), "bump");
    getInfo(scene, side, 0, "behaves");
    if(g.gotVar !== "water") {
        return;
    }

    getInfo(scene, side, 0, "occupied");
    if(g.gotVar === false) {
        g.playerReady = false;
        moveBy(player, side * g.tileSize, 0);
        snapToTile(scene);
        const art = named(player, "art");
        gotoAndStop(art, "still");
        gotoAndStop(art, "fallwater");
        g.playerRiding = false;

        return;
    }

    getInfo(scene, side, 0, "occupee");
    const oldMotion = g.playerTarget?.vars.motionY;
    g.playerTarget = g.gotVar;
    if(g.playerRiding === true && oldMotion === g.playerTarget?.vars.motionY) {
        stepAlong(scene, side, 0);
        return;
    }

    pickNearerFloe(scene, side, 0);
    placeAt(player, getX(g.playerTarget), getY(g.playerTarget));
    g.playerTargetOffsetX = 0;
    g.playerTargetOffsetY = 0;
    g.playerRiding = true;
}

// clip events and buttons

function createClipEvents(scene, engine) {
    return {
        "593:24:52": {
            press: (clip) => {
                buildNextLevel(scene);
                removeMovieClip(clip.parent);
            }
        }
    };
}

function createButtonActions(scene, engine) {
    const shift = (name, offset) => (clip) => {
        const host = clip.parent;
        setY(named(host, name), host.vars[`${name}GroundY`] + offset);
    };

    return {
        b765: {
            release: (clip) => {
                chooseTheme(scene, "snow");
                shift("play1", -5)(clip);
                clip.parent.vars.play1Down = false;
            },
            press: (clip) => {
                shift("play1", 0)(clip);
                clip.parent.vars.play1Down = true;
            },
            rollOver: shift("play1", -5),
            rollOut: shift("play1", 0)
        },
        b730: {
            // TODO: the members check is skipped, everyone gets the temple
            release: (clip) => {
                chooseTheme(scene, "temple");
                shift("play2", -5)(clip);
                clip.parent.vars.play2Down = false;
            },
            press: (clip) => {
                shift("play2", 0)(clip);
                clip.parent.vars.play2Down = true;
            },
            rollOver: shift("play2", -7),
            rollOut: shift("play2", 0)
        },
        b711: {
            release: (clip) => showInstructions(scene, clip),
            press: (clip) => {
                const host = clip.parent;
                setY(named(host.parent, "instructiontxt"), host.vars.instructiontxtGroundY);
                host.vars.instructiontxtDown = true;
            },
            rollOver: (clip) => setY(named(clip.parent.parent, "instructiontxt"), clip.parent.vars.instructiontxtGroundY - 3),
            rollOut: (clip) => setY(named(clip.parent.parent, "instructiontxt"), clip.parent.vars.instructiontxtGroundY)
        },
        b799: {
            release: (clip) => hideInstructions(clip)
        },
        b2250: {
            release: (clip) => gotoAndPlay(named(clip.parent?.parent, "popupIntro.art"), "endScene")
        },
        b2238: {
            release: () => {
                const g = scene.gameState;
                g.coinsEarned = Math.round(g.scoreN);
                handleEndGame(scene);
                showWindow(scene, g.coinsEarned);
            }
        },
        b641: {
            release: () => showWindow(scene, scene.gameState.scoreD)
        },
        b596: {
            release: () => showWindow(scene, scene.gameState.coinsEarned)
        },
        b776: {
            enabled: (clip) => clip.parent?.vars.instructionsUp !== true,
            release: () => {
                showWindow(scene, 0);
                handleEndGame(scene);
            }
        }
    };
}

function showInstructions(scene, clip) {
    const host = clip.parent;
    const popup = host.parent;
    if(popup.vars.instructionsUp === false) {
        popup.vars.instructionsUp = true;
        gotoAndStop(named(popup, "instructionspopup"), "show");
        gotoAndStop(host, "hide");
        const logo = named(popup, "logoHolder");
        placeAt(logo, 148, 88);
        scaleTo(logo, 32);
        setRotation(logo, -5);
    }

    setY(named(popup, "instructiontxt"), host.vars.instructiontxtGroundY);
    host.vars.instructiontxtDown = false;
}

function hideInstructions(clip) {
    const host = clip.parent;
    const popup = host.parent;
    const logo = named(popup, "logoHolder");
    placeAt(logo, popup.vars.logoGroundX, popup.vars.logoGroundY);
    scaleTo(logo, 36);
    setRotation(logo, 0);
    popup.vars.instructionsUp = false;
    const buttons = named(popup, "btnsholder");
    gotoAndStop(buttons, "show");
    for(const name of ["play1", "play2", "play3"]) {
        gotoAndStop(named(buttons, name), 2);
    }

    gotoAndStop(host, "hide");
}
